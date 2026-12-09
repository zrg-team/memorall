import { $ as e, A as t, C as n, Ct as r, Dt as i, Et as a, H as o, I as s, M as c, P as l, R as u, S as d, T as f, U as p, V as m, W as h, X as g, _, _t as v, a as y, at as b, b as x, c as S, ct as C, d as w, f as T, g as E, gt as D, ht as O, i as ee, j as te, l as ne, m as re, mt as ie, n as ae, nt as k, o as oe, p as A, q as se, r as ce, rt as le, s as ue, tt as j, u as de, ut as fe, v as pe, vt as me, wt as he, xt as ge, yt as _e } from "./tables-DrY4hmEu.js";
import { A as M, C as ve, D as ye, E as be, I as N, L as xe, M as Se, P as Ce, R as P, T as we, V as Te, _ as F, a as Ee, c as I, d as De, f as Oe, g as L, h as R, i as ke, j as z, m as Ae, n as je, o as Me, p as Ne, r as Pe, s as Fe, t as Ie, u as B, v as Le, w as Re, x as ze, z as Be } from "./refs-C5vhAR3V.js";
import { A as Ve, B as He, C as Ue, D as We, G as Ge, H as Ke, K as qe, L as Je, N as Ye, O as Xe, R as Ze, T as Qe, U as $e, W as et, d as tt, f as nt, g as rt, i as it, l as at, n as ot, o as st, r as ct, s as lt, u as ut, v as dt, x as ft } from "./format-7BXKyAOf.js";
import { S as pt, _ as mt, a as ht, b as gt, c as V, d as _t, f as vt, g as yt, h as bt, i as xt, l as H, m as St, n as Ct, o as wt, p as Tt, r as Et, s as Dt, t as Ot, u as kt, v as At, x as jt, y as Mt } from "./xlfn-DxN2MbLH.js";
import { C as Nt, E as Pt, a as Ft, b as It, c as Lt, d as Rt, f as zt, h as Bt, i as Vt, l as Ht, m as Ut, n as Wt, o as Gt, r as Kt, s as qt, t as Jt, u as Yt, w as Xt, x as Zt } from "./native-pivots-CsNqmP54.js";
import { n as Qt } from "./native-pivot-cache-Ds0OryI7.js";
import { a as $t, i as en, o as tn } from "./native-pivot-layout-DxgbSQ6K.js";
import { A as nn, B as rn, C as an, D as on, F as sn, G as cn, H as ln, I as un, J as dn, K as fn, L as pn, M as mn, N as hn, O as gn, P as _n, R as vn, S as yn, U as bn, V as xn, W as Sn, Y as Cn, _ as wn, a as Tn, c as En, d as Dn, f as On, g as kn, h as An, i as jn, j as Mn, k as Nn, l as Pn, m as Fn, o as In, p as Ln, q as Rn, s as zn, u as Bn, w as Vn, x as Hn, y as Un, z as U } from "./native-pivot-commit-BV20z2Yo.js";
import { a as Wn } from "./xlsx-data-model-ByurzHh4.js";
import { a as Gn, c as Kn, d as qn, i as W, l as Jn, n as Yn, r as Xn, u as Zn } from "./xlsx-export-styles-JTrzYxKs.js";
import { h as Qn } from "./data-model-evaluate-Dx9ZczWf.js";
import { i as $n, r as er, t as tr } from "./drawingml-color-B0CBHJRv.js";
import { t as nr } from "./sha2-CsvHyaDc.js";
import { C as rr, E as ir, S as ar, T as or, _ as sr, a as cr, g as lr, h as ur, i as dr, m as fr, n as pr, o as mr, p as hr, r as gr, s as _r, u as vr, w as yr, x as br, y as xr } from "./validation-BYiGOo7H.js";
import { a as Sr, i as Cr } from "./xlsx-filter-uDfM8Ftl.js";
import { n as wr, t as Tr } from "./print-settings-BwRpGzU-.js";
//#region src/core/formula/evaluator.js
var Er = /* @__PURE__ */ new Set([
	"TRUE",
	"FALSE",
	"PI",
	"NOW",
	"TODAY",
	"RAND",
	"NA",
	"ROW",
	"COLUMN",
	"SHEET",
	"SHEETS"
]), Dr = {
	OFFSET: [3, 4],
	ADDRESS: [2, 3],
	INDIRECT: [1],
	XLOOKUP: [3, 5],
	XMATCH: [3],
	LOOKUP: [2],
	SUMIF: [2],
	AVERAGEIF: [2],
	HYPERLINK: [1],
	SHEETS: [0],
	SPARKLINE: [1, 2],
	SEQUENCE: [
		1,
		2,
		3
	],
	RANDARRAY: [
		0,
		1,
		2,
		3,
		4
	],
	SORT: [1, 2],
	FILTER: [2],
	TAKE: [1, 2],
	EXPAND: [1, 2],
	TEXTBEFORE: [2],
	TEXTAFTER: [2],
	TRIMRANGE: [1, 2],
	SPLIT: [2, 3],
	GROUPBY: [4, 5],
	PIVOTBY: [
		5,
		6,
		7,
		8
	],
	REDUCE: [0],
	SCAN: [0],
	NUMBERVALUE: [1, 2],
	COMPLEX: [2],
	PROB: [3],
	"BINOM.DIST.RANGE": [3],
	"BETA.DIST": [4, 5],
	"BETA.INV": [3, 4],
	RATE: [5],
	IRR: [1],
	XIRR: [2],
	DDB: [4],
	DB: [4],
	VDB: [5],
	ACCRINT: [4],
	ACCRINTM: [3],
	TREND: [1, 2],
	GROWTH: [1, 2],
	LINEST: [1],
	LOGEST: [1],
	NETWORKDAYS: [2],
	WORKDAY: [2],
	"NETWORKDAYS.INTL": [2],
	"WORKDAY.INTL": [2],
	ISBETWEEN: [2, 3],
	IMAGE: [1, 2],
	EPOCHTODATE: [1],
	DCOUNT: [1],
	DCOUNTA: [1]
};
function Or(e, t) {
	return Dr[e]?.includes(t) ? void 0 : Et;
}
function kr(e, t, n, r = !1) {
	if (e === "&") {
		let e = bt(t);
		if (H(e)) return e;
		let r = bt(n);
		return H(r) ? r : e.length + r.length > 32767 ? V("#VALUE!") : e + r;
	}
	if (e === "=" || e === "<>" || e === "<" || e === ">" || e === "<=" || e === ">=") {
		let r = vt(t);
		if (H(r)) return r;
		let i = vt(n);
		if (H(i)) return i;
		if (e === "=" || e === "<>") {
			let t = r == null && typeof i != "string" && typeof i != "boolean" && (i == null || i === 0) || i == null && typeof r != "string" && typeof r != "boolean" && r === 0 || r == null && i == null || r != null && i != null && typeof r == typeof i && Dt(r, i) === 0 || r == null && i === "" || i == null && r === "" || r == null && i === !1 || i == null && r === !1;
			return e === "=" ? t : !t;
		}
		let a = Dt(r, i);
		return e === "<" ? a < 0 : e === ">" ? a > 0 : e === "<=" ? a <= 0 : a >= 0;
	}
	let i = St(t);
	if (H(i)) return i;
	let a = St(n);
	if (H(a)) return a;
	let o;
	switch (e) {
		case "+":
			o = r ? mt(i, i + a) : i + a;
			break;
		case "-":
			o = r ? mt(i, i - a) : i - a;
			break;
		case "*":
			o = At(i * a);
			break;
		case "/":
			if (Math.abs(a) < yt) return V("#DIV/0!");
			o = At(i / a);
			break;
		case "^": return _t(i, a, !0);
		default: return V("#VALUE!");
	}
	return Number.isFinite(o) ? o : V("#NUM!");
}
function Ar(e) {
	let t = e.ref;
	if (!t || t.kind !== "range") return e.values;
	let n = t.r2 - t.r1 + 1, r = t.c2 - t.c1 + 1, i = e.values.length, a = e.values[0]?.length || 0;
	if (i === n && a === r) return e.values;
	let o = Array(n), s = i < n ? Object.freeze(Array(r).fill(null)) : null;
	for (let t = 0; t < n; t++) {
		let n = e.values[t];
		if (!n) {
			o[t] = s;
			continue;
		}
		if (n.length === r) {
			o[t] = n;
			continue;
		}
		let i = Array(r);
		for (let e = 0; e < r; e++) i[e] = n[e] ?? null;
		o[t] = i;
	}
	return o;
}
var jr = (e) => kt(e) && (e.ref ? e.ref.kind === "cols" : !!e.tall), Mr = (e) => kt(e) && (e.ref ? e.ref.kind === "rows" : !!e.wide);
function Nr(e) {
	return kt(e) ? e.ref ? [e.ref.r2 - e.ref.r1 + 1, e.ref.c2 - e.ref.c1 + 1] : e.extent ? e.extent : [e.values.length, e.values[0]?.length || 0] : null;
}
function Pr(e, t, n, r, i) {
	let a = {
		range: !0,
		values: e
	}, o = e.length, s = e[0]?.length || 0;
	return (t > o || n > s) && (a.extent = [Math.max(t, o), Math.max(n, s)]), r && (a.tall = !0), i && (a.wide = !0), a;
}
function Fr(e, t, n) {
	let r = kt(e) ? Ar(e) : [[e]], i = kt(t) ? Ar(t) : [[t]], a = r.length, o = r[0]?.length || 0, s = i.length, c = i[0]?.length || 0, l = jr(e), u = jr(t), d = Mr(e), f = Mr(t), p = a === 1 && !l, m = s === 1 && !u, h = o === 1 && !d, g = c === 1 && !f, _ = p ? s : m ? a : Math.max(a, s), v = h ? c : g ? o : Math.max(o, c);
	if (zr + _ * v > 4e6) return zr = Lr + 1, V("#NUM!");
	zr += _ * v;
	let y = [];
	for (let e = 0; e < _; e++) {
		let t = [];
		for (let _ = 0; _ < v; _++) {
			let v = r[p ? 0 : e]?.[h ? 0 : _], y = i[m ? 0 : e]?.[g ? 0 : _], b = !p && !l && e >= a || !h && !d && _ >= o || !m && !u && e >= s || !g && !f && _ >= c;
			t.push(b ? V("#N/A") : n(v ?? null, y ?? null));
		}
		y.push(t);
	}
	let b = Nr(e), x = Nr(t), S = (e, t, n, r) => t ? x?.[e] ?? r : n ? b?.[e] ?? r : Math.max(b?.[e] ?? r, x?.[e] ?? r);
	return Pr(y, S(0, p, m, _), S(1, h, g, v), l || u, d || f);
}
var Ir = (e) => kt(e) && (e.values.length > 1 || (e.values[0]?.length || 0) > 1), Lr = 4e6, Rr = 1e5, zr = 0;
function Br() {
	zr = 0;
}
function Vr(e) {
	let t = zr;
	zr = 0;
	try {
		return e();
	} finally {
		zr = t;
	}
}
function Hr(e) {
	if (e === Et) return null;
	if (typeof e == "number") return Number.isFinite(e) ? e : V("#NUM!");
	let t = kt(e) && !e.ref && !e.areas?.every((e) => e.ref);
	if (t && (zr += e.values.length * (e.values[0]?.length || 0), zr > 4e6)) return V("#NUM!");
	let n = (e) => typeof e == "number" && !Number.isFinite(e) || e === Et;
	return t && e.values.some((e) => e.some(n)) ? {
		...e,
		values: e.values.map((e) => e.map((e) => e === Et ? null : n(e) ? V("#NUM!") : e))
	} : e;
}
var Ur = Symbol("not taken");
function Wr(e, t) {
	let n = Ar(e);
	if (zr + n.length * (n[0]?.length || 0) > 4e6) return zr = 4000001, V("#NUM!");
	let r = n.map((e) => e.map((e) => t(e ?? null))), i = Nr(e);
	return Pr(r, i?.[0] ?? r.length, i?.[1] ?? (r[0]?.length || 0), jr(e), Mr(e));
}
function Gr(e, t, n) {
	let r = t.map((e) => kt(e) ? Ar(e) : null), i = t.map(jr), a = t.map(Mr), o = 1, s = 1, c = 1, l = 1;
	if (r.forEach((e, n) => {
		if (!e) return;
		let r = e.length, u = e[0]?.length || 0, d = Nr(t[n]);
		(r !== 1 || i[n]) && (o = o === 1 ? r : Math.max(o, r), c = Math.max(c, d?.[0] ?? r)), (u !== 1 || a[n]) && (s = s === 1 ? u : Math.max(s, u), l = Math.max(l, d?.[1] ?? u));
	}), zr + o * s > 4e6) return zr = 4000001, V("#NUM!");
	let u = Array(o);
	for (let c = 0; c < o; c++) {
		let o = Array(s);
		for (let l = 0; l < s; l++) {
			let s = Array(t.length), u;
			for (let n = 0; n < t.length && u === void 0; n++) {
				let o = r[n];
				if (!o) {
					s[n] = t[n];
					continue;
				}
				let d = o.length, f = o[0]?.length || 0, p = d === 1 && !i[n], m = f === 1 && !a[n];
				if (!p && !i[n] && c >= d || !m && !a[n] && l >= f) {
					u = V("#N/A");
					break;
				}
				let h = o[p ? 0 : c]?.[m ? 0 : l] ?? null;
				!e.tolerant && H(h) && (u = h), s[n] = h;
			}
			o[l] = u === void 0 ? vt(e.fn(s, n)) : u;
		}
		u[c] = o;
	}
	return Pr(u, c, l, i.some(Boolean), a.some(Boolean));
}
function Kr(e) {
	let t = e.ref;
	if (t?.kind === "range" && (t.r2 - t.r1 + 1) * (t.c2 - t.c1 + 1) > 4e6) return e;
	let n = Ar(e);
	return n === e.values ? e : (zr += n.length * (n[0]?.length || 0), {
		...e,
		values: n
	});
}
function qr(e, t, n) {
	return e.lift && t.some(Ir) ? Gr(e, t, n) : !e.refArgs && (t = t.map((e) => kt(e) && e.ref ? Kr(e) : e), zr > 4e6) ? V("#NUM!") : e.fn(t, n);
}
function Jr(e, t) {
	if (e.sheet && !t.sheetExists(e.sheet)) return V("#REF!");
	if (!e.spill) return e;
	let n = t.getSpillRange ? t.getSpillRange(e) : null;
	if (!n) return V("#REF!");
	let r = n.r1 === n.r2 && n.c1 === n.c2;
	return {
		...e,
		spill: !1,
		kind: r ? "cell" : "range",
		r1: n.r1,
		c1: n.c1,
		r2: n.r2,
		c2: n.c2
	};
}
function Yr(e, t) {
	let n = Jr(e, t);
	if (H(n)) return n;
	if (t.referenceMode && !n.sheetEnd) {
		n = {
			...n,
			sheet: n.sheet || t.currentSheet
		};
		let e;
		return {
			range: !0,
			get values() {
				return e ??= n.kind === "cell" ? [[t.getValue(n.sheet, n.r1, n.c1)]] : t.getRangeValues(n);
			},
			ref: n
		};
	}
	return n.kind === "cell" && !n.sheetEnd ? {
		range: !0,
		values: [[t.getValue(n.sheet, n.r1, n.c1)]],
		ref: n
	} : ri({
		type: "ref",
		ref: n
	}, t);
}
function Xr(e) {
	e = e.map((e) => {
		let t;
		return {
			range: !0,
			ref: e.ref,
			get values() {
				if (t) return t;
				if (zr > 4e6) return t = [[V("#NUM!")]];
				let n = e.values;
				for (let e of n) zr += e.length;
				return t = zr > 4e6 ? [[V("#NUM!")]] : n;
			}
		};
	});
	let t;
	return {
		range: !0,
		areas: e,
		get values() {
			if (t) return t;
			let n = e.map((e) => e.values);
			return t = zr > 4e6 ? [[V("#NUM!")]] : n.flatMap((e) => e.flatMap((e) => e.map((e) => [e ?? null])));
		}
	};
}
function Zr(e, t, n) {
	if (H(e)) return e;
	if (H(t)) return t;
	let r = (e) => kt(e) && !e.sheetSpan ? e.areas || [e] : null, i = r(e), a = r(t);
	if (!i || !a || !i.every((e) => e.ref && !e.ref.sheetEnd) || !a.every((e) => e.ref && !e.ref.sheetEnd)) return V("#VALUE!");
	let o = i[0]?.ref.sheet || n.currentSheet, s = (e) => String(e.ref.sheet || n.currentSheet).toLowerCase() === String(o).toLowerCase();
	if (!i.every(s) || !a.every(s)) return V("#VALUE!");
	if (zr += i.length * a.length, zr > 4e6) return V("#NUM!");
	let c = [];
	for (let e of i) for (let t of a) {
		let r = Math.max(e.ref.r1, t.ref.r1), i = Math.min(e.ref.r2, t.ref.r2), a = Math.max(e.ref.c1, t.ref.c1), s = Math.min(e.ref.c2, t.ref.c2);
		if (r > i || a > s) continue;
		if (c.length >= Rr) return V("#NUM!");
		let l = r === i && a === s ? "cell" : r === 0 && i === 1048575 ? "cols" : a === 0 && s === 16383 ? "rows" : "range";
		c.push(Yr({
			sheet: o,
			kind: l,
			r1: r,
			c1: a,
			r2: i,
			c2: s,
			absR1: !1,
			absC1: !1,
			absR2: !1,
			absC2: !1
		}, n));
	}
	return c.length ? c.length === 1 ? c[0] : Xr(c) : V("#NULL!");
}
function Qr(e, t) {
	return e.type === "ref" ? Yr(e.ref, t) : ri(e, t);
}
function $r(e) {
	return e.omitted ? 0 : e();
}
function ei(e, t, n, r) {
	if (e === "IF" && n.length) {
		let e = n[0]();
		if (Ir(e)) {
			let t = !n[1] || $r(n[1]), r = n[2] ? $r(n[2]) : !1, i = Fr(e, t, (e, t) => {
				let n = Tt(e);
				return H(n) ? n : n ? t : Ur;
			});
			return H(i) ? i : Fr(i, r, (e, t) => e === Ur ? t : e);
		}
		n[0] = () => e;
	}
	if (e === "IFS" && n.length) for (let e = 0; e + 1 < n.length; e += 2) {
		let t = n[e]();
		if (!Ir(t)) {
			n[e] = () => t;
			let r = Tt(t);
			if (H(r) || r) break;
			continue;
		}
		let r = null;
		for (let i = e; i + 1 < n.length; i += 2) {
			let a = Fr(i === e ? t : n[i](), $r(n[i + 1]), (e, t) => {
				let n = Tt(e);
				return H(n) ? n : n ? t : Ur;
			});
			if (H(a)) return a;
			if (r = r ? Fr(r, a, (e, t) => e === Ur ? t : e) : a, H(r)) return r;
		}
		return {
			range: !0,
			values: r.values.map((e) => e.map((e) => e === Ur ? V("#N/A") : e))
		};
	}
	if (e === "SWITCH" && n.length) {
		let e = n[0]();
		if (Ir(e)) {
			let r = Fr(e, null, (e) => H(e) ? e : Ur);
			if (H(r)) return r;
			let i = 1;
			for (; i + 1 < n.length; i += 2) {
				let a = n[i](), o = $r(n[i + 1]), s = Fr(e, a, (e, n) => H(e) ? e : H(n) ? n : t.matches(e, n));
				if (H(s)) return s;
				let c = Fr(s, o, (e, t) => e === !0 ? t : e === !1 ? Ur : e);
				if (H(c)) return c;
				if (r = Fr(r, c, (e, t) => e === Ur ? t : e), H(r)) return r;
			}
			let a = i < n.length ? $r(n[i]) : V("#N/A");
			return Fr(r, a, (e, t) => e === Ur ? t : e);
		}
		n[0] = () => e;
	}
	if ((e === "IFERROR" || e === "IFNA") && n.length) {
		let t = n[0]();
		if (kt(t)) {
			let r = (t) => H(t) && (e === "IFERROR" || t.error === "#N/A");
			return t.values.some((e) => e.some(r)) ? Fr(t, n[1] ? $r(n[1]) : "", (e, t) => r(e) ? t : e) : t;
		}
		n[0] = () => t;
	}
	return t.fn(n, r);
}
function ti(e, t, n) {
	if (e.native?.lazy) {
		let r = e.native, i = t.map((e) => () => r.refArgs ? Qr(e, n) : ri(e, n));
		return ei(e.name, r, i, n);
	}
	let r = e.native ? (t) => Or(e.name, t) : () => void 0, i = gt(e, t.map((e, t) => e.type === "empty" ? r(t) : Qr(e, n)));
	return e.native ? Hr(i) : i;
}
function ni(e, t) {
	return ri(e, t, !0);
}
function ri(e, t, n = !1) {
	switch (e.type) {
		case "num": return e.value;
		case "str": return e.value;
		case "bool": return e.value;
		case "err": return V(e.value);
		case "empty": return null;
		case "array": {
			let n = [];
			for (let r of e.rows) {
				let e = [];
				for (let n of r) {
					let r = vt(ri(n, t));
					e.push(r === void 0 ? null : r);
				}
				n.push(e);
			}
			return {
				range: !0,
				values: n
			};
		}
		case "ref": {
			if (t.referenceMode && !e.ref.sheetEnd) return Yr(e.ref, t);
			let n = Jr(e.ref, t);
			if (H(n)) return n;
			if (n.sheetEnd) {
				let e = t.sheetsBetween?.(n.sheet, n.sheetEnd);
				if (!e) return V("#REF!");
				let r = e.filter((e) => t.isWorksheet?.(e) !== !1).map((e) => {
					let r = {
						...n,
						sheet: e
					};
					return delete r.sheetEnd, t.referenceMode ? Yr(r, t) : n.kind === "cell" ? {
						range: !0,
						values: [[t.getValue(e, n.r1, n.c1) ?? null]],
						ref: r
					} : {
						range: !0,
						values: t.getRangeValues(r),
						ref: r
					};
				});
				if (t.referenceMode) {
					let t = Xr(r);
					return t.sheetSpan = e, t;
				}
				return {
					range: !0,
					values: r.flatMap((e) => e.values.flatMap((e) => e.map((e) => [e ?? null]))),
					areas: r,
					sheetSpan: e
				};
			}
			return n.kind === "cell" ? t.getValue(n.sheet, n.r1, n.c1) : {
				range: !0,
				values: t.getRangeValues(n),
				ref: n
			};
		}
		case "union": {
			let n = [];
			for (let r of e.parts) {
				if (r.type === "err") return ri(r, t);
				if (![
					"ref",
					"tref",
					"union",
					"range",
					"intersection",
					"call",
					"apply"
				].includes(r.type)) return V("#VALUE!");
				let e = ri(r, t);
				if (H(e)) return e;
				if (t.referenceMode) {
					if (!kt(e) || e.sheetSpan || !(e.areas || [e]).every((e) => e.ref && !e.ref.sheetEnd)) return V("#VALUE!");
					n.push(...e.areas || [e]);
					continue;
				}
				if (!kt(e)) {
					if (r.type !== "ref") return V("#VALUE!");
					let i = Jr(r.ref, t);
					n.push({
						range: !0,
						values: [[e ?? null]],
						ref: H(i) ? void 0 : i
					});
					continue;
				}
				e.areas ? n.push(...e.areas) : n.push(e);
			}
			return t.referenceMode ? Xr(n) : {
				range: !0,
				values: n.flatMap((e) => e.values.flatMap((e) => e.map((e) => [e ?? null]))),
				areas: n
			};
		}
		case "intersection": {
			let n = {
				...t,
				referenceMode: !0
			}, r = [], i = e;
			for (; i.type === "intersection";) r.push(i.right), i = i.left;
			let a = Qr(i, n);
			for (let e = r.length - 1; e >= 0 && !H(a); e--) a = Zr(a, Qr(r[e], n), n);
			return a;
		}
		case "range": {
			let n = {
				...t,
				referenceMode: !0
			}, r = Qr(e.left, n);
			if (H(r)) return r;
			let i = Qr(e.right, n);
			if (H(i)) return i;
			if (!kt(r) || !r.ref || r.ref.sheetEnd || !kt(i) || !i.ref || i.ref.sheetEnd) return V("#VALUE!");
			let a = r.ref.sheet || t.currentSheet, o = i.ref.sheet || t.currentSheet;
			if (String(a).toLowerCase() !== String(o).toLowerCase()) return V("#VALUE!");
			let s = Math.min(r.ref.r1, i.ref.r1), c = Math.max(r.ref.r2, i.ref.r2), l = Math.min(r.ref.c1, i.ref.c1), u = Math.max(r.ref.c2, i.ref.c2), d = s === c && l === u;
			return Yr({
				sheet: r.ref.sheet || i.ref.sheet || null,
				kind: d ? "cell" : "range",
				r1: s,
				c1: l,
				r2: c,
				c2: u,
				absR1: !1,
				absC1: !1,
				absR2: !1,
				absC2: !1
			}, t);
		}
		case "apply": {
			let n = ri(e.fn, t);
			return H(n) ? n : jt(n) ? ti(n, e.args, t) : V("#VALUE!");
		}
		case "tref": {
			let n = t.resolveTableRef ? t.resolveTableRef(e.table, e.spec) : V("#NAME?");
			return H(n) ? n : Yr(n, t);
		}
		case "unary": {
			let n = ri(e.arg, t);
			if (e.op === "@") return oi(n, t);
			if (e.op === "+") return n;
			let r = (e) => {
				let t = St(e);
				return H(t) || Mt(t) ? t : -t;
			};
			return Hr(Ir(n) ? Wr(n, r) : r(n));
		}
		case "percent": {
			let n = ri(e.arg, t), r = (e) => {
				let t = St(e);
				return H(t) ? t : At(t / 100);
			};
			return Hr(Ir(n) ? Wr(n, r) : r(n));
		}
		case "binary": {
			let r = [], i = e;
			for (; i.type === "binary";) r.push(i), i = i.left;
			let a = ri(i, t);
			for (let i = r.length - 1; i >= 0; i--) {
				let { op: o, right: s } = r[i], c = ri(s, t), l = n && i === 0 && !e.parenthesized;
				a = Ir(a) || Ir(c) ? Fr(a, c, (e, t) => kr(o, e, t, l)) : kr(o, a, c, l);
			}
			return a;
		}
		case "call": {
			if (zr > 4e6) return V("#NUM!");
			let n = e.sheet ? t.nameContext?.(e.sheet) : t;
			if (!n) return V("#REF!");
			let r = e.sheet ? void 0 : t.locals?.get(e.name);
			if (r !== void 0) {
				if (e.bare) return r;
				if (jt(r)) return ti(r, e.args, t);
				if (!xt[e.name]) return V("#VALUE!");
			}
			if (!e.sheet && !e.bare && e.name === "LET") return si(e, t);
			if (!e.sheet && !e.bare && e.name === "LAMBDA") return ci(e, t);
			if (!e.sheet && !e.bare && e.name === "ISOMITTED") {
				let n = ii(e.args[0]);
				return !n || e.args.length !== 1 ? V("#VALUE!") : !!t.omitted?.has(n);
			}
			let i = e.sheet ? void 0 : xt[e.name];
			if (e.bare) {
				let t = n.getNamedRef?.(e.name);
				if (t) return Yr(t, n);
			}
			let a = e.bare || !i ? n.getNamedFormula?.(e.name) : null;
			if (a) {
				let r = a?.type === "call" && a.name === "LAMBDA" ? t.nameDepth || 0 : (t.nameDepth || 0) + 1;
				if (r > 64) return V("#CYCLE!");
				let i = ni(a, {
					...n,
					locals: void 0,
					omitted: void 0,
					nameDepth: r
				});
				return e.bare ? i : jt(i) ? ti(i, e.args, t) : H(i) ? i : V("#VALUE!");
			}
			if (!e.sheet && e.bare && t.resolveTableRef) {
				let n = t.resolveTableRef(e.name, "");
				if (n && !H(n)) return Yr(n, t);
				if (H(n) && n.error !== "#NAME?") return n;
			}
			if (!i) return V("#NAME?");
			if (e.bare && !Er.has(e.name)) return {
				lambda: !0,
				native: i,
				name: e.name,
				params: [],
				ctx: t
			};
			if (i.lazy) {
				let n = e.args.map((e) => {
					let n = () => i.refArgs ? Qr(e, t) : ri(e, t);
					return e.type === "empty" && (n.omitted = !0), n;
				});
				return ei(e.name, i, n, t);
			}
			let o = [];
			for (let n = 0; n < e.args.length; n++) {
				let r = e.args[n];
				if (r.type === "empty") {
					o.push(Or(e.name, n));
					continue;
				}
				if (i.refArgs && r.type === "ref" && !r.ref.sheetEnd) {
					if (t.referenceMode) {
						o.push(Yr(r.ref, t));
						continue;
					}
					let e = Jr(r.ref, t);
					if (H(e)) return e;
					let n;
					o.push({
						range: !0,
						get values() {
							return n ??= t.getRangeValues(e);
						},
						ref: e
					});
					continue;
				}
				let a = ri(r, t);
				if (!i.tolerant && H(a)) return a;
				o.push(a);
			}
			return Hr(qr(i, o, t));
		}
		default: return V("#VALUE!");
	}
}
function ii(e) {
	return e && e.type === "call" && e.bare && !e.sheet ? e.name : null;
}
function ai(e) {
	let t = ii(e);
	return t ? {
		name: t,
		optional: !1
	} : e && e.type === "tref" && e.table === null && /^[\p{L}_\\][\p{L}\p{M}\p{N}_.\\?]*$/u.test(e.spec.trim()) ? {
		name: ye(e.spec.trim()),
		optional: !0
	} : null;
}
function oi(e, t) {
	if (!kt(e)) return e;
	let n = e.ref;
	if (!n) return e.values[0]?.[0] ?? null;
	let r = Math.max(n.r2 - n.r1 + 1, e.values.length), i = Math.max(n.c2 - n.c1 + 1, e.values[0]?.length || 0);
	if (r === 1 && i === 1) return e.values[0]?.[0] ?? null;
	let a = t.cell;
	if (!a) return V("#VALUE!");
	if (i === 1) {
		let t = a.r - n.r1;
		return t >= 0 && t < r ? e.values[t]?.[0] ?? null : V("#VALUE!");
	}
	if (r === 1) {
		let t = a.c - n.c1;
		return t >= 0 && t < i ? e.values[0]?.[t] ?? null : V("#VALUE!");
	}
	return V("#VALUE!");
}
function si(e, t) {
	let n = e.args;
	if (n.length < 3 || n.length % 2 == 0) return V("#VALUE!");
	let r = new Map(t.locals || []), i = {
		...t,
		locals: r
	};
	for (let e = 0; e + 1 < n.length - 1; e += 2) {
		let t = ii(n[e]);
		if (!t) return V("#VALUE!");
		let a = n[e + 1].type === "empty" ? null : Qr(n[e + 1], i);
		r.set(t, a);
	}
	return Qr(n[n.length - 1], i);
}
function ci(e, t) {
	let n = e.args;
	if (!n.length) return V("#VALUE!");
	let r = [], i = [];
	for (let e = 0; e < n.length - 1; e++) {
		let t = ai(n[e]);
		if (!t) return V("#VALUE!");
		r.push(t.name), t.optional && i.push(t.name);
	}
	return {
		lambda: !0,
		params: r,
		optional: i,
		body: n[n.length - 1],
		ctx: t
	};
}
pt.evaluate = (e, t) => e.type === "ref" ? Yr(e.ref, t) : ni(e, t), pt.callLazy = ei, pt.callNative = qr;
function li(e) {
	return !e || typeof e != "object" ? !1 : (e._vol === void 0 && (e._vol = ui(e)), e._vol);
}
function ui(e) {
	if (!e || typeof e != "object") return !1;
	if (e.type === "call") return xt[e.name]?.volatile ? !0 : e.args.some(ui);
	if (e.type === "binary") return ui(e.left) || ui(e.right);
	if (e.type === "apply") return ui(e.fn) || e.args.some(ui);
	if (e.type === "unary" || e.type === "percent") return ui(e.arg);
	if (e.type === "array") return e.rows.some((e) => e.some(ui));
	if (e.type === "union") return e.parts.some(ui);
	if (e.type === "intersection") {
		let t = e;
		for (; t.type === "intersection";) {
			if (ui(t.right)) return !0;
			t = t.left;
		}
		return ui(t);
	}
	return e.type === "range" ? ui(e.left) || ui(e.right) : !1;
}
//#endregion
//#region src/core/drawing-cell-anchor.js
var di = (e) => e && Number.isInteger(e.r) && e.r >= 0 && e.r <= 1048575 && Number.isInteger(e.c) && e.c >= 0 && e.c <= 16383 && Number.isFinite(e.dx) && Number.isFinite(e.dy) ? {
	r: e.r,
	c: e.c,
	dx: e.dx,
	dy: e.dy
} : null;
function fi(e) {
	let t = di(e?.from), n = di(e?.to), r = e?.box ?? [
		0,
		0,
		1,
		1
	];
	return !t || !n || !Array.isArray(r) || r.length !== 4 || !r.every(Number.isFinite) || r[2] < 0 || r[3] < 0 ? null : {
		from: t,
		to: n,
		...["oneCell", "absolute"].includes(e.editAs) ? { editAs: e.editAs } : {},
		...r.some((e, t) => e !== [
			0,
			0,
			1,
			1
		][t]) ? { box: [...r] } : {}
	};
}
function pi(e, t) {
	let n = t === "row", r = n ? e.rowHeights : e.colWidths, i = n ? e.defaultRowHeight : e.defaultColWidth, a = n ? /* @__PURE__ */ new Set([...e.hiddenRows, ...e.filterHidden]) : e.hiddenCols, o = new Map(r);
	for (let e of a) o.set(e, 0);
	let s = [...o].sort((e, t) => e[0] - t[0]), c = 0, l = s.map(([e, t]) => [e, c += t - i]);
	return (e) => {
		let t = 0, n = l.length;
		for (; t < n;) {
			let r = t + n >>> 1;
			l[r][0] < e ? t = r + 1 : n = r;
		}
		return e * i + (t ? l[t - 1][1] : 0);
	};
}
var mi = (e) => ({
	col: pi(e, "col"),
	row: pi(e, "row")
});
function hi(e, t, n = mi(e)) {
	let { from: r, to: i } = t;
	return {
		anchor: {
			r: r.r,
			c: r.c
		},
		dx: r.dx,
		dy: r.dy,
		w: Math.max(0, n.col(i.c) - n.col(r.c) + i.dx - r.dx),
		h: Math.max(0, n.row(i.r) - n.row(r.r) + i.dy - r.dy)
	};
}
function gi(e, t, n) {
	if (!t.cellAnchor || t.cellAnchor.editAs || t.anchorMode === "absolute") return t;
	let r = hi(e, t.cellAnchor, n), [i, a, o, s] = t.cellAnchor.box ?? [
		0,
		0,
		1,
		1
	], c = {
		dx: r.dx + i * r.w,
		dy: r.dy + a * r.h,
		w: o * r.w,
		h: s * r.h
	};
	return t.anchor.r === r.anchor.r && t.anchor.c === r.anchor.c && Object.keys(c).every((e) => t[e] === c[e]) ? t : {
		...t,
		anchor: r.anchor,
		...c
	};
}
function _i(e, t, n) {
	if (!t.cellAnchor?.editAs) return t.cellAnchor;
	n ??= mi(e);
	let r = hi(e, t.cellAnchor, n), [i, a, o, s] = t.cellAnchor.box ?? [
		0,
		0,
		1,
		1
	];
	return Math.abs(n.col(r.anchor.c) + r.dx + i * r.w - n.col(t.anchor.c) - t.dx) < 1 / 9525 && Math.abs(n.row(r.anchor.r) + r.dy + a * r.h - n.row(t.anchor.r) - t.dy) < 1 / 9525 && Math.abs(o * r.w - t.w) < 1 / 9525 && Math.abs(s * r.h - t.h) < 1 / 9525 ? t.cellAnchor : null;
}
function vi(e) {
	if (!e.charts.some((e) => e.cellAnchor)) return;
	let t = mi(e), n = e.charts.map((n) => gi(e, n, t));
	n.some((t, n) => t !== e.charts[n]) && (e.charts = n);
}
function yi(e, t, n) {
	let r = 0, i = t === "row" ? je : Ie;
	for (; r < i;) {
		let t = Math.ceil((r + i) / 2);
		e(t) <= n ? r = t : i = t - 1;
	}
	return [r, n - e(r)];
}
function bi(e, t) {
	if (t.cellAnchor?.editAs || !t.cellAnchor || t.anchorMode === "absolute") return t;
	let n = mi(e), r = n.col(t.anchor.c) + t.dx, i = n.row(t.anchor.r) + t.dy, [a, o] = yi(n.col, "col", r + t.w), [s, c] = yi(n.row, "row", i + t.h);
	return {
		...t,
		cellAnchor: {
			from: {
				...t.anchor,
				dx: t.dx,
				dy: t.dy
			},
			to: {
				r: s,
				c: a,
				dx: o,
				dy: c
			}
		}
	};
}
function xi(e, t) {
	return !e.cellAnchor || e.anchorMode === "absolute" ? {} : { cellAnchor: {
		...e.cellAnchor,
		from: t({ ...e.cellAnchor.from }),
		to: t({ ...e.cellAnchor.to })
	} };
}
//#endregion
//#region src/core/external-visibility.js
function Si(e) {
	if (e == null) return;
	let t = () => {
		throw Error("Invalid external workbook cache: visibility");
	};
	(typeof e != "object" || Array.isArray(e)) && t();
	let n = {};
	for (let [r, i] of [
		["hiddenRows", 1048576],
		["filteredRows", 1048576],
		["hiddenCols", 16384]
	]) {
		let a = e[r] ?? [];
		(!Array.isArray(a) || a.length > i || a.some((e) => !Number.isInteger(e) || e < 0 || e >= i)) && t();
		let o = [...new Set(a)].sort((e, t) => e - t);
		o.length && (n[r] = o);
	}
	return Object.keys(n).length ? n : void 0;
}
//#endregion
//#region src/core/fixed-arrays.js
function Ci(e) {
	return !e || typeof e != "object" || Array.isArray(e) || !Number.isInteger(e.rows) || !Number.isInteger(e.cols) || e.rows < 1 || e.rows > 1048576 || e.cols < 1 || e.cols > 16384 ? null : {
		rows: e.rows,
		cols: e.cols
	};
}
function wi(e, t, n) {
	if (!e?.range) return e?.lambda ? { error: "#CALC!" } : e ?? 0;
	let r = e.values, i = r.length, a = r[0]?.length || 0, o = i === 1 ? 0 : t, s = a === 1 ? 0 : n;
	return o < i && s < a ? r[o]?.[s] ?? 0 : { error: "#N/A" };
}
var Ti = class {
	constructor(e) {
		this.ranges = [];
		for (let [t, n] of e) {
			if (typeof n?.f != "string") continue;
			let e = Ci(n.array);
			if (!e) continue;
			let [r, i] = t.split(",").map(Number);
			!Number.isInteger(r) || !Number.isInteger(i) || r < 0 || i < 0 || r + e.rows > 1048576 || i + e.cols > 16384 || this.ranges.push({
				key: t,
				r,
				c: i,
				...e,
				r1: r,
				c1: i,
				r2: r + e.rows - 1,
				c2: i + e.cols - 1
			});
		}
		this.ranges.sort((e, t) => e.r - t.r || e.c - t.c), this.ends = [];
		let t = -1;
		for (let e of this.ranges) this.ends.push(t = Math.max(t, e.r2));
	}
	get size() {
		return this.ranges.length;
	}
	*overlapping({ r1: e, c1: t, r2: n, c2: r }) {
		let i = 0, a = this.ranges.length;
		for (; i < a;) {
			let e = i + a >>> 1;
			this.ranges[e].r1 <= n ? i = e + 1 : a = e;
		}
		for (let n = i - 1; n >= 0 && this.ends[n] >= e; n--) {
			let i = this.ranges[n];
			i.r2 >= e && i.c1 <= r && i.c2 >= t && (yield i);
		}
	}
	at(e, t) {
		return this.overlapping({
			r1: e,
			c1: t,
			r2: e,
			c2: t
		}).next().value ?? null;
	}
	*cells(e) {
		for (let t of this.overlapping(e)) {
			let n = Math.max(t.r1, e.r1), r = Math.min(t.r2, e.r2), i = Math.max(t.c1, e.c1), a = Math.min(t.c2, e.c2);
			for (let e = n; e <= r; e++) for (let n = i; n <= a; n++) (e !== t.r || n !== t.c) && (yield `${e},${n}`);
		}
	}
};
//#endregion
//#region src/core/workbook-location.js
function Ei(e, t) {
	if (!t || /^[a-z][\w+.-]*:/i.test(e)) return e;
	if (/^[a-z][\w+.-]*:/i.test(t)) return new URL(e, t).href;
	if (t.startsWith("//")) return new URL(e, `https:${t}`).href.slice(6);
	if (e.startsWith("/")) return e;
	let [, n, r = ""] = /^([^?#]*)([\s\S]*)$/.exec(e), i = t.split(/[?#]/, 1)[0], a = n ? i.slice(0, i.lastIndexOf("/") + 1) + n : i, o = a.startsWith("/"), s = [];
	for (let e of a.split("/")) !e || e === "." || (e === ".." ? s.length && s.at(-1) !== ".." ? s.pop() : o || s.push(e) : s.push(e));
	let c = !n && !r.startsWith("?") && t.match(/\?[^#]*/)?.[0] || "";
	return (o ? "/" : "") + s.join("/") + (a.endsWith("/") && s.length ? "/" : "") + c + r;
}
//#endregion
//#region src/core/external-workbooks.js
var Di = (e) => {
	throw Error(`Invalid external workbook cache: ${e}`);
};
function Oi(e) {
	let t = e?.externalResult;
	if (!t || typeof e.f != "string" || typeof t.formula != "string") return null;
	if (t.formula !== e.f) {
		if (t.formula.length > 8192 || e.f.length > 8192) return null;
		try {
			if (I(t.formula, (e) => e) !== I(e.f, (e) => e)) return null;
		} catch {
			return null;
		}
	}
	let n = (e) => e == null || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e) || typeof e == "string" && e.length <= 32767 || typeof e == "object" && !Array.isArray(e) && Object.keys(e).length === 1 && typeof e.error == "string" && e.error.length <= 64, r = (e) => e && typeof e == "object" ? { error: e.error } : e ?? null;
	if (!n(t.value)) return null;
	let i = {
		formula: e.f,
		value: r(t.value)
	};
	if (t.context != null) {
		let e = t.context;
		if (typeof e != "object" || Array.isArray(e)) return null;
		for (let [t, n] of Object.entries(e)) if (t === "r" || t === "c") {
			if (!Number.isInteger(n) || n < 0 || n >= (t === "r" ? 1048576 : 16384)) return null;
		} else if (t === "sources") {
			if (!Array.isArray(n) || n.length > 1048576) return null;
			let e = 0;
			if (n.some((t) => typeof t != "string" || !t || t.length > 32767 || (e += t.length) > 67108864)) return null;
		} else if (t === "locale") {
			if (!ct.some(([e]) => e === n)) return null;
		} else if (t === "compatibilityVersion") {
			if (!Number.isInteger(n) || n < 1 || n > 4294967295) return null;
		} else if (t === "count" || t === "index") {
			if (!Number.isSafeInteger(n) || n < 1) return null;
		} else if (t === "sheetName") {
			if (typeof n != "string" || n.length > 32767) return null;
		} else if (![
			"order",
			"names",
			"inputs"
		].includes(t) || typeof n != "string" || !/^[a-f0-9]{64}$/.test(n)) return null;
		i.context = {
			...e,
			...e.sources ? { sources: [...e.sources] } : {}
		};
	}
	if (t.array != null) {
		let e = Ci(t.array), a = t.array.cells;
		if (!e || !a || typeof a != "object" || Array.isArray(a)) return null;
		let o = Object.entries(a);
		if (o.length > 1048576) return null;
		let s = {}, c = 0;
		for (let [t, i] of o) {
			if (!/^(0|[1-9]\d*),(0|[1-9]\d*)$/.test(t) || t === "0,0" || !n(i)) return null;
			let [a, o] = t.split(",").map(Number);
			if (a >= e.rows || o >= e.cols || (c += typeof i == "string" ? i.length : 0) > 67108864) return null;
			s[t] = r(i);
		}
		i.array = {
			...e,
			cells: s
		};
	}
	return i;
}
function ki(e) {
	if (!e.array) return e.value;
	let { rows: t, cols: n, cells: r } = e.array, i = [];
	i.length = t, i[0] = [], i[0].length = n, i[0][0] = e.value;
	for (let [e, t] of Object.entries(r)) {
		let [n, r] = e.split(",").map(Number);
		i[n] || (i[n] = []), i[n][r] = t;
	}
	return {
		range: !0,
		values: i
	};
}
function Ai(e, t) {
	if (e?.f == null) return e;
	let n = t(e.f), r = Oi(e);
	return {
		...e,
		f: n,
		...r ? { externalResult: {
			...r,
			formula: n
		} } : {}
	};
}
function ji(e) {
	if (e == null) return null;
	(typeof e != "object" || e.version !== 1 || !Array.isArray(e.books) || e.books.length > 1024) && Di("books");
	let t = 0, n = 0, r = 0, i = (e, t = 32767) => ((typeof e != "string" || e.length > t || (n += e.length) > 67108864) && Di("text limit"), e);
	return {
		version: 1,
		books: e.books.map((e) => {
			(!e || typeof e != "object") && Di("book"), e.relationships != null && (!Array.isArray(e.relationships) || e.relationships.length > 1024) && Di("relationships");
			let n = /* @__PURE__ */ new Set(), a = (e.relationships || []).map((e) => {
				(!e || typeof e != "object") && Di("relationship");
				let t = i(e.id), r = i(e.type), a = i(e.target);
				return (!t || n.has(t) || !r.trim() || !a.trim()) && Di("relationship"), n.add(t), {
					id: t,
					type: r,
					target: a
				};
			}), o = a.length ? { relationships: a } : {};
			if (e.kind === "dde" || e.kind === "ole") {
				e.kind === "dde" && a.length && Di("DDE relationships");
				let t = i(e.xml, 16777216);
				t.trim() || Di("missing link XML");
				let n = e.kind === "ole" ? i(e.target) : null;
				return n != null && !n.trim() && Di("missing target"), {
					kind: e.kind,
					xml: t,
					...o,
					...n == null ? {} : { target: n },
					sheets: [],
					names: []
				};
			}
			e.kind != null && Di("link kind");
			let s = i(e.target);
			s.trim() || Di("missing target"), (!Array.isArray(e.sheets) || e.sheets.length > 65536) && Di("sheets");
			let c = /* @__PURE__ */ new Set(), l = e.sheets.map((e) => {
				(!e || typeof e != "object") && Di("sheet");
				let n = i(e.name);
				(!n || c.has(L(n))) && Di("sheet name"), c.add(L(n));
				let a = null;
				if (e.cells != null) {
					(typeof e.cells != "object" || Array.isArray(e.cells)) && Di("cells"), a = {};
					for (let [n, r] of Object.entries(e.cells)) {
						(++t > 1048576 || !/^(0|[1-9]\d*),(0|[1-9]\d*)$/.test(n)) && Di("cell limit or coordinate");
						let [e, o] = n.split(",").map(Number);
						(e >= 1048576 || o >= 16384) && Di("cell bounds"), r == null || typeof r == "boolean" || typeof r == "number" && Number.isFinite(r) ? a[n] = r : typeof r == "string" ? a[n] = i(r) : typeof r == "object" && Object.keys(r).length === 1 && typeof r.error == "string" ? a[n] = { error: i(r.error, 64) } : Di("cell value");
					}
				}
				let o = Si(e.visibility);
				return o && (r += Object.values(o).reduce((e, t) => e + t.length, 0)) > 4194304 && Di("visibility limit"), {
					name: n,
					cells: a,
					...o ? { visibility: o } : {},
					...e.refreshError === !0 ? { refreshError: !0 } : {}
				};
			});
			e.names != null && (!Array.isArray(e.names) || e.names.length > 65536) && Di("names");
			let u = /* @__PURE__ */ new Set();
			return {
				target: s,
				sheets: l,
				names: (e.names || []).map((e) => {
					(!e || typeof e != "object") && Di("name");
					let t = i(e.name), n = JSON.stringify([e.sheet ?? null, L(t)]);
					return (!t || u.has(n)) && Di("duplicate or empty name"), u.add(n), e.sheet != null && (!Number.isInteger(e.sheet) || e.sheet < 0 || e.sheet >= l.length) && Di("name scope"), {
						name: t,
						ref: i(e.ref),
						...e.sheet == null ? {} : { sheet: e.sheet }
					};
				}),
				...o,
				...e.xml == null ? {} : { xml: i(e.xml, 16777216) }
			};
		})
	};
}
function Mi(e, t) {
	let n = /^\[([1-9]\d*)\]([\s\S]*)$/.exec(t || "");
	if (!n) return null;
	let r = Number(n[1]) - 1, i = e?.books[r];
	if (!i) return null;
	if (!n[2]) return {
		index: r,
		book: i,
		sheet: null
	};
	let a = i.sheets.find((e) => L(e.name) === L(n[2]));
	return a ? {
		index: r,
		book: i,
		sheet: a
	} : null;
}
function Ni(e, t) {
	let n = Mi(e, t);
	return n?.sheet ? n : null;
}
function Pi(e, t) {
	let n = Mi(e, t);
	if (!n) return /* @__PURE__ */ new Map();
	let { book: r, index: i, sheet: a } = n, o = a ? r.sheets.indexOf(a) : -1, s = /* @__PURE__ */ new Map(), c = (e) => we(e) ? `[${i + 1}]` : e && e !== "#REF!" && !e.startsWith("[") ? `[${i + 1}]${e}` : e, l = r.names || [], u = [...l.filter((e) => e.sheet == null), ...l.filter((e) => e.sheet === o)], d = new Set(u.map((e) => e.name.toUpperCase()));
	for (let e of u) {
		let t = !1, n = I(Ot(e.ref.replace(/^=/, ""), d), (e) => ((e.kind !== "cols" && (!e.absR1 || !e.absR2) || e.kind !== "rows" && (!e.absC1 || !e.absC2)) && (t = !0), {
			...e,
			sheet: c(e.sheet || a?.name || "#REF!")
		}), (e) => `${De(c(e.sheet))}!${e.value}`);
		s.set(e.name.toLowerCase(), {
			name: e.name,
			ref: n,
			...t ? { relative: !0 } : {}
		});
	}
	return s;
}
function Fi(e, t, n) {
	let r = Ni(e, t);
	if (!r) return null;
	let i = /^\[([1-9]\d*)\]([\s\S]+)$/.exec(n || "");
	if (i && Number(i[1]) !== r.index + 1) return null;
	let a = i ? i[2] : n, o = r.book.sheets.indexOf(r.sheet), s = r.book.sheets.findIndex((e) => L(e.name) === L(a));
	return s < 0 ? null : {
		index: r.index,
		sheets: r.book.sheets.slice(Math.min(o, s), Math.max(o, s) + 1)
	};
}
function Ii(e, t) {
	let n;
	try {
		n = be(e);
	} catch {
		return !1;
	}
	let r = !1;
	for (let e of n) {
		if (!Re(e)) continue;
		let n = /^\[([1-9]\d*)\]/.exec(e.sheet);
		if (!n || !t?.books[Number(n[1]) - 1]) return !1;
		r = !0;
	}
	return r;
}
function Li(e, t) {
	let n;
	try {
		n = be(e);
	} catch {
		return !1;
	}
	let r = !1;
	for (let e of n) {
		if (!Re(e)) continue;
		r = !0;
		let n = Mi(t, e.sheet);
		if (!n) return !1;
		if (e.type === "name") {
			if (!Pi(t, e.sheet).has(e.value.toLowerCase()) || n.book.sheets.some((e) => e.cells == null || e.refreshError)) return !1;
			continue;
		}
		if (e.type !== "ref" || !n.sheet || n.sheet.cells == null || n.sheet.refreshError || !B(e.text, e.sheet)) return !1;
		if (e.sheetEnd) {
			let n = Fi(t, e.sheet, e.sheetEnd);
			if (!n || n.sheets.some((e) => e.cells == null || e.refreshError)) return !1;
		}
	}
	return r;
}
function Ri(e, t) {
	return !t || !e.includes("[") ? e : zi(e, (e) => e + t);
}
function zi(e, t) {
	let n = (e) => typeof e == "string" ? e.replace(/^\[([1-9]\d*)\]/, (e, n) => `[${t(Number(n))}]`) : e;
	return I(e, (e) => ({
		...e,
		sheet: n(e.sheet),
		...e.sheetEnd ? { sheetEnd: n(e.sheetEnd) } : {}
	}), (e) => {
		let t = n(e.sheet);
		return t === e.sheet ? null : `${De(t)}!${e.value}`;
	});
}
function Bi(e, t) {
	return t ? ji({
		version: 1,
		books: [...e?.books || [], ...t.books.map((t) => t.names?.length ? {
			...t,
			names: t.names.map((t) => ({
				...t,
				ref: Ri(t.ref, e?.books.length || 0)
			}))
		} : t)]
	}) : e;
}
function Vi(e, t) {
	return !e || !t ? e : {
		...e,
		books: e.books.map((e) => e.kind === "dde" ? e : {
			...e,
			target: Ei(e.target, t),
			...e.relationships ? { relationships: e.relationships.map((e) => ({
				...e,
				target: Ei(e.target, t)
			})) } : {}
		})
	};
}
//#endregion
//#region src/core/chart-linked-text.js
var Hi = [
	"title",
	"xTitle",
	"yTitle",
	"y2Title"
], Ui = [...Hi, ...Array.from({ length: 60 }, (e, t) => `name:${t}`)];
function Wi(e) {
	if (!e || typeof e != "object") return null;
	let t = Ui.filter((t) => Object.hasOwn(e, t)).map((t) => [t, e[t]]).filter(([, e]) => e && typeof e.source == "string" && e.source.length > 0 && e.source.length <= 65536).map(([e, t]) => [e, {
		source: t.source,
		...typeof t.format == "string" && t.format && t.format.length <= 8192 ? { format: t.format } : {},
		...Number.isFinite(t.value) && typeof t.text == "string" ? {
			value: t.value,
			text: t.text.slice(0, 32767)
		} : {}
	}]).filter(([, e]) => e.format || e.text != null);
	return t.length ? Object.fromEntries(t) : null;
}
function Gi(e, t, n) {
	let r = n && e.rangeFromText(t, n);
	if (!r) return null;
	let { sheetId: i, range: { r1: a, c1: o } } = r, s = e.sheet(i), c = s.externalCache && Mi(e.externalWorkbooks, s.name), l = c && typeof c.book.target == "string" ? JSON.stringify([
		c.book.target,
		c.sheet?.name,
		a,
		o
	]) : null, u = e.getValue(i, a, o);
	return {
		source: l,
		value: u,
		text: e.getDisplay(i, a, o, u),
		format: Xe(e.styleAt(i, a, o) || {})
	};
}
function Ki(e, t) {
	return !e.source || !Number.isFinite(e.value) || t?.source !== e.source ? e.text : t.format ? rt(e.value, ft(t.format)) : t.value === e.value ? t.text : e.text;
}
function qi(e, t, n, r, i, a) {
	if (!n.linkedText?.[r]) return a;
	let o = Gi(e, t, i);
	return o?.source && Number.isFinite(o.value) ? Ki(o, n.linkedText?.[r]) : a;
}
function Ji(e) {
	return [...Hi.filter((t) => e[`${t}Ref`]).map((t) => [t, e[`${t}Ref`]]), ...(e.sourceRefs || []).flatMap((e, t) => e.nameRef ? [[`name:${t}`, e.nameRef]] : [])];
}
function Yi(e, t, n, r) {
	for (let [i, a] of Ji(n)) {
		let o = Gi(e, t, a), s = r[i];
		if (!o?.source || !Number.isFinite(o.value) || typeof s != "string") continue;
		let c = n.linkedText?.[i];
		n.linkedText ||= {}, n.linkedText[i] = {
			source: o.source,
			...c?.source === o.source && c.format ? { format: c.format } : {},
			value: o.value,
			text: s.slice(0, 32767)
		};
	}
}
function Xi(e, t, n, r, i) {
	let a = new Map(Ji(n));
	for (let [o, s] of Ji(i)) {
		let c = Gi(e, t, a.get(o)), l = Gi(r, r.activeSheetId, s);
		if (!c || !l?.source || !Number.isFinite(c.value) || c.value !== l.value) continue;
		let u = n.linkedText?.[o], d = c.source ? u?.source === c.source ? u.format : null : c.format;
		i.linkedText = {
			...i.linkedText,
			[o]: {
				source: l.source,
				...d ? { format: d } : {},
				value: l.value,
				text: Ki(c, u)
			}
		};
	}
}
//#endregion
//#region src/core/scroll-control.js
function Zi(e) {
	let t = (e, t) => Number.isFinite(Number(e)) ? Number(e) : t, n = (e, n) => Math.max(0, Math.min(3e4, Math.round(t(e, n)))), r = n(e.min, 0), i = Math.max(r, n(e.max, 100)), a = {
		r: Math.max(0, Math.min(1048575, Math.trunc(t(e.anchor.r, 0)))),
		c: Math.max(0, Math.min(16383, Math.trunc(t(e.anchor.c, 0))))
	};
	return {
		id: e.id,
		type: "scroll",
		anchor: a,
		range: {
			r1: a.r,
			c1: a.c,
			r2: a.r,
			c2: a.c
		},
		dx: t(e.dx, 0),
		dy: t(e.dy, 0),
		w: Math.max(1, t(e.w, 160)),
		h: Math.max(1, t(e.h, 20)),
		...e.anchorMode === "absolute" ? { anchorMode: "absolute" } : {},
		title: typeof e.title == "string" ? e.title.slice(0, 200) : "",
		description: typeof e.description == "string" ? e.description.slice(0, 8192) : "",
		linkRef: typeof e.linkRef == "string" ? e.linkRef.slice(0, 8192).replace(/^=/, "") : "",
		min: r,
		max: i,
		value: Math.max(r, Math.min(i, n(e.value, r))),
		...e.scrollWidth != null && Number.isFinite(Number(e.scrollWidth)) ? { scrollWidth: Math.max(0, Math.min(4294967295, Math.round(Number(e.scrollWidth)))) } : {},
		step: n(e.step, 1),
		page: n(e.page, 10),
		horizontal: e.horizontal !== !1,
		print: e.print !== !1,
		border: !1,
		...e.disabled ? { disabled: !0 } : {}
	};
}
function Qi(e, t, n) {
	if (!n.linkRef) return null;
	let r = e.rangeFromText(t, n.linkRef);
	return !r || r.range.r1 !== r.range.r2 || r.range.c1 !== r.range.c2 ? null : r;
}
function $i(e, t, n) {
	let r = Qi(e, t, n), i = r ? e.getValue(r.sheetId, r.range.r1, r.range.c1) : n.value;
	return Math.max(n.min, Math.min(n.max, typeof i == "number" && Number.isFinite(i) ? Math.round(i) : n.value));
}
//#endregion
//#region src/core/slicer-format.js
var ea = () => {
	throw Error("Invalid stored slicer paint");
}, ta = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e), na = [
	"thin",
	"medium",
	"thick",
	"dashed",
	"dotted",
	"double"
], ra = (e, t, n) => typeof e == "number" && Number.isFinite(e) && e >= t && e <= n, ia = (e) => {
	(!e || typeof e != "object" || Array.isArray(e)) && ea();
	let t = {};
	e.bg != null && (t.bg = a(e.bg), t.bg || ea()), e.bc != null && (ta(e.bc) || ea(), t.bc = e.bc), e.color != null && (t.color = et(e.color), t.color || ea());
	for (let n of [
		"bold",
		"italic",
		"strike",
		"bl",
		"br",
		"bt",
		"bb",
		"bh",
		"bv"
	]) e[n] != null && (typeof e[n] != "boolean" && ea(), t[n] = e[n]);
	e.font != null && ((typeof e.font != "string" || e.font.length > 1024 || !nt(e.font)) && ea(), t.font = e.font), e.size != null && (ra(e.size, 0, 409) || ea(), t.size = e.size), e.underline != null && ([
		"none",
		"single",
		"double"
	].includes(e.underline) || ea(), t.underline = e.underline), e.bs != null && (na.includes(e.bs) || ea(), t.bs = e.bs);
	for (let n of [
		"bl",
		"br",
		"bt",
		"bb",
		"bh",
		"bv"
	]) {
		let r = `${n}Border`, i = e[r];
		i === null ? t[r] = null : i !== void 0 && ((!na.includes(i?.bs) || i.bc != null && !ta(i.bc)) && ea(), t[r] = {
			bs: i.bs,
			bc: i.bc || null
		});
	}
	if (e.gradient != null) {
		let n = e.gradient;
		(!Array.isArray(n.stops) || !n.stops.length || n.stops.length > 4096) && ea();
		let r = n.stops.map((e, t) => ((!ra(e?.position, 0, 1) || !ta(e.color) || t && e.position < n.stops[t - 1].position) && ea(), {
			position: e.position,
			color: e.color
		}));
		n.type === "linear" ? (ra(n.degree, -Number.MAX_VALUE, Number.MAX_VALUE) || ea(), t.gradient = {
			type: n.type,
			degree: n.degree,
			stops: r
		}) : n.type === "path" ? ((![
			"left",
			"right",
			"top",
			"bottom"
		].every((e) => ra(n[e], 0, 1)) || n.left > n.right || n.top > n.bottom) && ea(), t.gradient = {
			type: n.type,
			left: n.left,
			right: n.right,
			top: n.top,
			bottom: n.bottom,
			stops: r
		}) : ea();
	}
	return t;
};
function aa(e) {
	if (e == null) return null;
	(typeof e != "object" || Array.isArray(e)) && ea();
	let t = {
		frame: {},
		items: {}
	}, n = ["selected", "unselected"].flatMap((e) => ["Data", "NoData"].flatMap((t) => {
		let n = `${e}ItemWith${t}`;
		return [n, `hovered${n[0].toUpperCase()}${n.slice(1)}`];
	}));
	for (let [r, i] of [["frame", ["wholeTable", "headerRow"]], ["items", n]]) {
		e[r] != null && (typeof e[r] != "object" || Array.isArray(e[r])) && ea();
		for (let n of i) e[r]?.[n] != null && (t[r][n] = ia(e[r][n]));
	}
	return t;
}
//#endregion
//#region src/core/sheet-filters.js
var oa = (e, t) => !!e?.range && !!t?.range && [
	"r1",
	"r2",
	"c1",
	"c2"
].every((n) => e.range[n] === t.range[n]), sa = (e) => e?.range && [
	e.range.r1,
	e.range.c1,
	e.range.r2,
	e.range.c2
].join(","), G = (e) => e ? [e.filter, ...Array.isArray(e.otherFilters) ? e.otherFilters : []].filter(Boolean) : [], ca = (e, t) => t && (e.tables || []).find((e) => e.headerRow !== !1 && e.range.r1 === t.range.r1 && e.range.c1 === t.range.c1 && e.range.c2 === t.range.c2 && e.range.r2 - Number(e.totalsRow) === t.range.r2), la = (e) => e ? {
	...e,
	range: { ...e.range },
	criteria: { ...e.criteria },
	...e.hiddenButtons ? { hiddenButtons: [...e.hiddenButtons] } : {}
} : null;
function ua(e, t) {
	if (e.filter = e.filter ? t(e.filter) : null, e.otherFilters = (e.otherFilters || []).map(t).filter(Boolean), e.sheetViews?.length && (e.sheetViews = e.sheetViews.map((e) => ({
		...e,
		filter: e.filter ? t(e.filter) : null,
		otherFilters: (e.otherFilters || []).map(t).filter(Boolean)
	}))), e.personalView) {
		let n = e.personalView.saved;
		e.personalView = {
			...e.personalView,
			saved: {
				filter: n.filter ? t(n.filter) : null,
				otherFilters: (n.otherFilters || []).map(t).filter(Boolean)
			}
		};
	}
}
var da = (e, t) => t?.caseSensitive === !1 && typeof e == "string" ? e.toLowerCase() : e;
//#endregion
//#region src/core/native-pivot-slicer-availability.js
function fa(e, t, n, { maxWork: r = 1048576 } = {}) {
	if (!Array.isArray(e) || !Number.isSafeInteger(r) || r < 0) throw Error("Invalid slicer availability options");
	let i = e.map(Pt), a = Xt(i, t, n), o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = 0;
	for (let [d, f] of i.entries()) {
		let i = a.get(f), p = t.caches.find((e) => e.key === i.cacheKey), m = /* @__PURE__ */ new Map();
		for (let e of i.reports) {
			if (u += f.items.length, u > r) throw Error("Slicer availability work limit exceeded");
			if (e.sheet == null) throw Error("Non-worksheet slicer availability is not implemented");
			let a = n.find((t) => t.name === e.sheet), l = t.tables.find((t) => t.owner === a.id && L(j(t.name)) === L(e.name));
			s.has(l) || s.set(l, en(l, p));
			let d = s.get(l);
			if (d.sourceType !== "worksheet" || d.hasCalculatedItems) throw Error("External or calculated-item slicer availability is not implemented");
			let h = Nn(d).filter((e) => e.field !== i.field.index);
			o.has(p) || o.set(p, new nn(Qt(p)));
			let g = o.get(p), _ = h.map((e) => [e.field, [...new Set(e.items)].sort((e, t) => e - t)]);
			_.sort((e, t) => e[0] - t[0] || JSON.stringify(e[1]).localeCompare(JSON.stringify(t[1])));
			let v = JSON.stringify([
				p.key,
				i.field.index,
				_
			]);
			if (!c.has(v)) {
				if (u += g.cache.records.length + i.field.items.length, u > r) throw Error("Slicer availability work limit exceeded");
				c.set(v, g.memberCounts(i.field.index, h));
			}
			let y = c.get(v);
			m.set(l, f.items.map((e) => ({
				...e,
				records: y[e.index],
				hidden: !f.showMissing && i.field.unused[e.index] || f.hideItemsWithNoData && y[e.index] === 0,
				noData: f.crossFilter !== "none" && y[e.index] === 0,
				available: f.crossFilter === "none" || y[e.index] > 0
			})));
		}
		l.set(e[d], m);
	}
	return l;
}
//#endregion
//#region src/core/timeline.js
var pa = [
	["years", "YEARS"],
	["quarters", "QUARTERS"],
	["months", "MONTHS"],
	["days", "DAYS"]
], ma = {
	w: 336,
	h: 140
};
function ha(e) {
	let t = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?)?Z?$/.exec(String(e ?? "").trim());
	if (!t) return null;
	let [n, r, i, a, o, s] = t.slice(1).map((e) => Number(e ?? 0)), c = Date.UTC(n, r - 1, i, a, o, s);
	if (!Number.isFinite(c)) return null;
	let l = c / 864e5 + 25569;
	return l < 61 ? l - 1 : l;
}
function ga(e) {
	if (!e?.anchor || typeof e.field != "string" || !e.field || typeof e.report?.name != "string") return null;
	let t = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : t, n = {
		r: Math.max(0, Math.min(1048575, Math.trunc(t(e.anchor.r, 0)))),
		c: Math.max(0, Math.min(16383, Math.trunc(t(e.anchor.c, 0))))
	}, r = t(e.start, null), i = t(e.end, null);
	return {
		id: e.id,
		type: "timeline",
		anchor: n,
		range: {
			r1: n.r,
			c1: n.c,
			r2: n.r,
			c2: n.c
		},
		report: {
			owner: e.report.owner == null ? null : String(e.report.owner),
			name: e.report.name
		},
		field: e.field,
		level: pa.some(([t]) => t === e.level) ? e.level : "months",
		...r != null && i != null && r <= i ? {
			start: r,
			end: i
		} : {
			start: null,
			end: null
		},
		title: typeof e.title == "string" ? e.title.slice(0, 32767) : e.field,
		dx: t(e.dx, 0),
		dy: t(e.dy, 0),
		w: Math.max(0, t(e.w, ma.w)),
		h: Math.max(0, t(e.h, ma.h)),
		...e.anchorMode === "absolute" ? { anchorMode: "absolute" } : {},
		showHeader: e.showHeader !== !1,
		showSelectionLabel: e.showSelectionLabel !== !1,
		showTimeLevel: e.showTimeLevel !== !1,
		showHorizontalScrollbar: e.showHorizontalScrollbar !== !1,
		lockedPosition: e.lockedPosition === !0,
		print: e.print !== !1
	};
}
//#endregion
//#region src/core/slicer.js
function _a(e, t) {
	return typeof t?.pivotCache == "string" && e.nativePivots?.slicers?.find((e) => L(e.name) === L(t.pivotCache)) || null;
}
var va = /* @__PURE__ */ new WeakMap();
function ya(e, t) {
	let n = _a(e, t);
	if (!n) return null;
	let r = va.get(e.nativePivots);
	if (r || (r = /* @__PURE__ */ new Map(), va.set(e.nativePivots, r)), !r.has(n)) {
		let t = Pt(n), i = Xt([t], e.nativePivots, e.sheets).get(t), a = null;
		if (t.crossFilter === "none" && t.hideItemsWithNoData) {
			let t = [...fa([n], e.nativePivots, e.sheets).get(n).values()];
			if (!t.length || t.some((e) => e.some((e, n) => e.hidden !== t[0][n].hidden))) throw Error("Shared slicer visibility across different report contexts is not implemented");
			a = new Set(t[0].filter((e) => e.hidden).map((e) => e.index));
		}
		r.set(n, {
			state: t,
			field: i.field,
			hidden: a
		});
	}
	let { state: i, field: a, hidden: o } = r.get(n), s = a.numFmtId == null ? null : e.nativePivots.formats[a.numFmtId];
	return i.items.map((e) => {
		let t = a.items[e.index], n = t.caption == null && t.type === "date" ? ha(t.value) : null;
		if (t.caption == null && t.type === "date" && n == null) throw Error("Native slicer date member is invalid");
		if (t.caption == null && n == null && a.numFmtId != null && a.numFmtId !== 0 && typeof s != "string") throw Error("Native slicer member number format is unavailable");
		let r = t.caption ?? (t.type === "blank" ? "" : n == null ? rt(t.value, s == null ? {} : {
			fmt: "custom",
			code: s
		}) : rt(n, {
			fmt: "custom",
			code: typeof s == "string" && s ? s : "m/d/yyyy"
		}));
		return {
			key: e.index,
			value: r,
			selected: e.selected,
			available: !e.noData,
			hidden: o ? o.has(e.index) : !i.showMissing && a.unused[e.index] || i.hideItemsWithNoData && e.noData
		};
	});
}
function ba(e, t) {
	return `${e}[${ne({
		rows: "data",
		cols: [t, t]
	})}]`;
}
function xa(e, t) {
	if (typeof t?.tableRef != "string") return null;
	let n;
	try {
		n = be(t.tableRef);
	} catch {
		return null;
	}
	if (n.length !== 1 || n[0].type !== "tref" || !n[0].table) return null;
	let { table: r, spec: i } = n[0], a = oe(i);
	if (!a || a.rows !== "data" || !a.cols || a.cols[0] !== a.cols[1]) return null;
	let o = e.tableByName(r);
	if (!o) return null;
	let { sheet: s } = o, c = de(o.table, e.tableColumns(s.id, o.table), i);
	if (c.error || c.c1 !== c.c2) return null;
	let l = e.filtersForSheet(s.id).find((e) => ca(s, e)?.id === o.table.id);
	return l ? {
		sheetId: s.id,
		table: o.table,
		col: c.c1,
		filter: l
	} : null;
}
function Sa(e, t) {
	if (t?.pivotCache != null) return ya(e, t);
	let n = xa(e, t);
	if (!n) return null;
	let { sheetId: r, col: i, filter: a } = n, o = e.filterValues(r, i, a, {
		withState: !0,
		caseSensitive: !1
	});
	return t.hideItemsWithNoData && (o = o.map((e) => ({
		...e,
		hidden: !e.available
	}))), t.crossFilter === "none" && (o = o.map((e) => ({
		...e,
		available: !0
	}))), t.sortOrder === "descending" && (o = o.filter((e) => e.value !== "").reverse().concat(o.filter((e) => e.value === ""))), t.crossFilter === "showItemsWithDataAtTop" && o.sort((e, t) => Number(t.available) - Number(e.available)), o;
}
function Ca(e) {
	if (!e?.anchor) return null;
	let t = e.pivotCache != null;
	if (t ? typeof e.pivotCache != "string" || !e.pivotCache || e.pivotCache.length > 8192 || e.tableRef != null : typeof e.tableRef != "string" || !e.tableRef || e.tableRef.length > 8192) return null;
	let n = {};
	for (let [t, r] of [["nativeName", 32767], ["nativeCacheName", 255]]) if (e[t] != null) {
		if (typeof e[t] != "string" || !e[t] || e[t].length > r * 2 || [...e[t]].length > r || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ud800-\udfff\ufffe\uffff]/u.test(e[t])) throw Error("Invalid stored slicer name");
		n[t] = e[t];
	}
	let r = (e, t) => typeof e == "number" && Number.isFinite(e) ? e : t, i = {
		r: Math.max(0, Math.min(1048575, Math.trunc(r(e.anchor.r, 0)))),
		c: Math.max(0, Math.min(16383, Math.trunc(r(e.anchor.c, 0))))
	};
	return {
		id: e.id,
		type: "slicer",
		anchor: i,
		...n,
		range: {
			r1: i.r,
			c1: i.c,
			r2: i.r,
			c2: i.c
		},
		...e.paint == null ? {} : { paint: aa(e.paint) },
		...t ? { pivotCache: e.pivotCache } : { tableRef: e.tableRef },
		title: typeof e.title == "string" ? e.title.slice(0, 32767) : "",
		description: typeof e.description == "string" ? e.description.slice(0, 32767) : "",
		dx: r(e.dx, 0),
		dy: r(e.dy, 0),
		w: Math.max(0, r(e.w, 160)),
		h: Math.max(0, r(e.h, 200)),
		...e.anchorMode === "absolute" ? { anchorMode: "absolute" } : {},
		columnCount: Math.max(1, Math.min(2e4, Math.trunc(r(e.columnCount, 1)))),
		rowHeight: Math.max(0, Math.min(4294967295, Math.trunc(r(e.rowHeight, 190500)))),
		startItem: Math.max(0, Math.min(4294967295, Math.trunc(r(e.startItem, 0)))),
		showCaption: e.showCaption !== !1,
		lockedPosition: e.lockedPosition === !0,
		print: e.print !== !1,
		hidden: e.hidden === !0,
		sortOrder: e.sortOrder === "descending" ? "descending" : "ascending",
		customListSort: e.customListSort !== !1,
		hideItemsWithNoData: e.hideItemsWithNoData === !0,
		crossFilter: ["none", "showItemsWithNoData"].includes(e.crossFilter) ? e.crossFilter : "showItemsWithDataAtTop"
	};
}
//#endregion
//#region src/core/drawingml-style.js
var wa = (e, t) => e?.children?.find((e) => e.name === t), Ta = (e, t = [], n = {}) => ({
	name: e,
	attrs: n,
	children: t
}), Ea = /* @__PURE__ */ new Set([
	"noFill",
	"solidFill",
	"gradFill",
	"blipFill",
	"pattFill",
	"grpFill"
]), Da = /* @__PURE__ */ new Set([
	"srgbClr",
	"schemeClr",
	"sysClr",
	"prstClr",
	"scrgbClr",
	"hslClr"
]), Oa = [
	Ea,
	Da,
	/* @__PURE__ */ new Set(["prstDash", "custDash"]),
	/* @__PURE__ */ new Set([
		"round",
		"bevel",
		"miter"
	]),
	/* @__PURE__ */ new Set(["effectLst", "effectDag"]),
	/* @__PURE__ */ new Set(["lin", "path"])
], ka = (e) => {
	let t = Oa.findIndex((t) => t.has(e.name));
	return t < 0 ? e.name : `choice${t}`;
}, Aa = /* @__PURE__ */ new Set([
	"gsLst",
	"custDash",
	"effectLst",
	"effectDag",
	"scene3d",
	"sp3d",
	"extLst",
	...Da
]), ja = {
	spPr: [
		"xfrm",
		"prstGeom",
		"custGeom",
		...Ea,
		"ln",
		"effectLst",
		"effectDag",
		"scene3d",
		"sp3d",
		"extLst"
	],
	ln: [
		...Ea,
		"prstDash",
		"custDash",
		"round",
		"bevel",
		"miter",
		"headEnd",
		"tailEnd",
		"extLst"
	],
	gradFill: [
		"gsLst",
		"lin",
		"path",
		"tileRect",
		"extLst"
	]
};
function Ma(e, t) {
	if (!e) return t;
	if (!t || e.name !== t.name || Aa.has(e.name)) return e;
	let n = [...e.children];
	for (let e of t.children) {
		let t = n.findIndex((t) => ka(t) === ka(e));
		t < 0 ? n.push(e) : n[t] = Ma(n[t], e);
	}
	let r = ja[e.name];
	return r && n.sort((e, t) => {
		let n = (e) => {
			let t = r.indexOf(e.name);
			return t < 0 ? r.length : t;
		};
		return n(e) - n(t);
	}), {
		...e,
		attrs: {
			...t.attrs,
			...e.attrs
		},
		children: n
	};
}
function Na(e, t) {
	let n = 1e4, r = (e, t, i = 0) => {
		if (!e || i > 24 || --n < 0) throw Error("Invalid DrawingML style");
		if (e.name === "schemeClr" && e.attrs.val === "phClr") {
			if (!t || t.name === "schemeClr" && t.attrs.val === "phClr") throw Error("Unresolved style color");
			return {
				...t,
				attrs: { ...t.attrs },
				children: [...t.children, ...e.children].map((e) => r(e, null, i + 1))
			};
		}
		return {
			...e,
			attrs: { ...e.attrs },
			children: e.children.map((e) => r(e, t, i + 1))
		};
	}, i = (e, n, i = 1) => {
		let a = Number(e.attrs.idx);
		if (!Number.isInteger(a) || a < i) throw Error("Invalid style index");
		let o = wa(t, n)?.children[a - i];
		if (!o) throw Error("Missing style matrix entry");
		return r(o, e.children.find((e) => Da.has(e.name)));
	}, a = (e, t = 0) => {
		if (t > 24 || --n < 0) throw Error("Invalid DrawingML shape");
		if (e.name === "grpSp") return {
			...e,
			children: e.children.map((e) => [
				"sp",
				"cxnSp",
				"grpSp"
			].includes(e.name) ? a(e, t + 1) : e)
		};
		if (!["sp", "cxnSp"].includes(e.name)) return e;
		let r = wa(e, "style");
		if (!r) return e;
		let o = [];
		for (let e of r.children) {
			let t = Number(e.attrs.idx);
			e.name === "fillRef" ? o.push(t === 0 || t === 1e3 ? Ta("noFill") : i(e, t > 1e3 ? "bgFillStyleLst" : "fillStyleLst", t > 1e3 ? 1001 : 1)) : e.name === "lnRef" ? o.push(t === 0 ? Ta("ln", [Ta("noFill")]) : i(e, "lnStyleLst")) : e.name === "effectRef" && t !== 0 && o.push(...i(e, "effectStyleLst").children);
		}
		let s = Ma(wa(e, "spPr") || Ta("spPr"), Ta("spPr", o)), c = e.children.filter((e) => e.name !== "spPr");
		c.push(s);
		let l = [
			"nvSpPr",
			"spPr",
			"style",
			"txBody",
			"extLst"
		];
		return c.sort((e, t) => l.indexOf(e.name) - l.indexOf(t.name)), {
			...e,
			children: c
		};
	};
	return a(e);
}
//#endregion
//#region src/core/drawingml-accessibility.js
var Pa = "{C183D7F6-B498-43B3-948B-1728B52AA6E4}", Fa = "http://schemas.microsoft.com/office/drawing/2017/decorative", Ia = (e, t) => e?.children?.find((e) => e.name === t);
function La(e) {
	let t = e?.children?.find((e) => [
		"nvSpPr",
		"nvCxnSpPr",
		"nvGrpSpPr",
		"nvPicPr",
		"nvGraphicFramePr"
	].includes(e.name));
	return !!Ia(Ia(t, "cNvPr"), "extLst")?.children.some((e) => e.name === "ext" && e.attrs.uri?.toUpperCase() === Pa && ["1", "true"].includes(Ia(e, "decorative")?.attrs.val?.trim()));
}
function Ra(e) {
	return e === !0 ? W("a:extLst", {}, W("a:ext", { uri: Pa }, W("adec:decorative", {
		"xmlns:adec": Fa,
		val: 1
	}))) : "";
}
function za(e) {
	return e.decorative === !0 ? null : e.description ?? e.title;
}
//#endregion
//#region src/core/drawingml-native.js
var Ba = (e, t) => e?.children.find((e) => e.name === t), Va = (e, t = {}, n = []) => ({
	name: e,
	attrs: t,
	children: n
}), Ha = (e) => typeof e == "string" && /^[a-f0-9]{64}:\d+$/.test(e);
function Ua(e, t) {
	let n = e?.children.find((e) => [
		"nvSpPr",
		"nvCxnSpPr",
		"nvGrpSpPr",
		"nvPicPr",
		"nvGraphicFramePr"
	].includes(e.name)), r = Ba(n, "cNvPr")?.attrs.id;
	return t && /^\d+$/.test(r || "") ? `${t}:${r}` : void 0;
}
var Wa = new Set("sp cxnSp grpSp spPr grpSpPr xfrm off ext chOff chExt prstGeom custGeom avLst gdLst gd ahLst ahXY ahPolar pos cxnLst cxn rect pathLst path moveTo lnTo cubicBezTo quadBezTo arcTo close pt solidFill noFill srgbClr alpha ln prstDash custDash ds round bevel miter headEnd tailEnd txBody bodyPr lstStyle p pPr defRPr r rPr endParaRPr t br latin ea cs sym lnSpc spcAft spcBef spcPct spcPts buNone buChar buAutoNum buSzPct buSzPts buSzTx buFont buFontTx buClr buClrTx tabLst tab normAutofit noAutofit spAutoFit".split(" "));
for (let e = 1; e <= 9; e++) Wa.add(`lvl${e}pPr`);
Wa.add("alphaMod"), Wa.add("alphaOff"), Wa.add("effectLst");
function Ga(e) {
	if (!e || !Array.isArray(e.viewport) || e.viewport.length !== 4 || !e.viewport.every((e) => Number.isFinite(e) && Math.abs(e) <= 0xe8d4a51000) || e.viewport[2] <= 0 || e.viewport[3] <= 0) return null;
	let t = 0, n = 0, r = (e, i = 0) => {
		if (!e || !Wa.has(e.name) || i > 24 || ++t > 1e4 || !Array.isArray(e.children)) throw 0;
		let a = {};
		for (let [t, r] of Object.entries(e.attrs || {})) {
			if (!/^[A-Za-z][A-Za-z0-9]*$/.test(t) && !(t === "xml:space" && ["default", "preserve"].includes(r)) || !["string", "number"].includes(typeof r) || String(r).length > 1e3) throw 0;
			n += t.length + String(r).length, a[t] = r;
		}
		let o = e.text == null ? "" : String(e.text);
		if ((n += o.length) > 1e6) throw 0;
		let s = ["start", "end"].flatMap((t) => {
			let n = e.name === "cxnSp" && e.connections?.[t];
			return Ha(n?.target) && Number.isInteger(n.index) && n.index >= 0 && n.index <= 4294967295 ? [[t, {
				target: n.target,
				index: n.index
			}]] : [];
		});
		return {
			...Va(e.name, a, e.children.map((e) => r(e, i + 1))),
			...o ? { text: o } : {},
			...Ha(e.key) ? { key: e.key } : {},
			...s.length ? { connections: Object.fromEntries(s) } : {},
			...[
				"sp",
				"cxnSp",
				"grpSp"
			].includes(e.name) && e.decorative === !0 ? { decorative: !0 } : {}
		};
	};
	try {
		let t = r(e.node);
		return [
			"sp",
			"cxnSp",
			"grpSp"
		].includes(t.name) ? {
			node: t,
			viewport: [...e.viewport]
		} : null;
	} catch {
		return null;
	}
}
function Ka(e, t, { fill: n, font: r, textSize: i, formatScheme: a, scope: o }) {
	let s = (e) => {
		let t = e.children.filter((e) => [
			"alpha",
			"alphaMod",
			"alphaOff"
		].includes(e.name)), r = n({ children: [Va("solidFill", {}, [{
			...e,
			children: e.children.filter((e) => !t.includes(e))
		}])] });
		if (r === "none") return Va("srgbClr", { val: "000000" }, [Va("alpha", { val: 0 })]);
		if (!/^#[\da-f]{6}([\da-f]{2})?$/i.test(r || "")) throw 0;
		return Va("srgbClr", { val: r.slice(1, 7) }, t.map((e) => Va(e.name, { ...e.attrs })));
	}, c = (e, t = 0) => {
		if (t > 24) throw 0;
		if ([
			"srgbClr",
			"schemeClr",
			"sysClr",
			"prstClr"
		].includes(e.name)) return s(e);
		if (!Wa.has(e.name)) throw 0;
		let n = Object.fromEntries(Object.entries(e.attrs).filter(([e]) => e !== "xmlns" && !e.startsWith("xmlns:")));
		if ([
			"latin",
			"ea",
			"cs"
		].includes(e.name) && n.typeface?.startsWith("+") && (n.typeface = tt(r(n.typeface)), !n.typeface || n.typeface.startsWith("+"))) throw 0;
		return {
			...Va(e.name, n, e.children.map((e) => c(e, t + 1))),
			...e.text ? { text: e.text } : {}
		};
	}, l = (e) => {
		if (![
			"sp",
			"cxnSp",
			"grpSp"
		].includes(e.name) || e.attrs.macro || e.attrs.textlink) throw 0;
		let t = Ba(e, "style");
		if (t?.children.some((e) => ![
			"fontRef",
			"fillRef",
			"lnRef",
			"effectRef"
		].includes(e.name))) throw 0;
		let n = e.children.filter((e) => ![
			"nvSpPr",
			"nvCxnSpPr",
			"nvGrpSpPr",
			"style",
			"extLst"
		].includes(e.name)).map((e) => [
			"sp",
			"cxnSp",
			"grpSp"
		].includes(e.name) ? l(e) : c(e)), a = Va(e.name, {}, n), u = Ba(a, "txBody"), d = Ua(e, o);
		if (d && (a.key = d), e.name === "cxnSp" && o) {
			let t = Ba(Ba(e, "nvCxnSpPr"), "cNvCxnSpPr"), n = ["start", "end"].flatMap((e) => {
				let n = Ba(t, e === "start" ? "stCxn" : "endCxn");
				return n ? [[e, {
					target: `${o}:${n.attrs.id}`,
					index: Number(n.attrs.idx)
				}]] : [];
			});
			n.length && (a.connections = Object.fromEntries(n));
		}
		La(e) && (a.decorative = !0);
		let f = Ba(t, "fontRef");
		if (u) {
			let e = tt(r(f?.attrs.idx === "major" ? "+mj-lt" : "+mn-lt", "arial")), t = f?.children[0] ? s(f.children[0]) : Va("srgbClr", { val: "000000" }), n = Ba(u, "lstStyle") || Va("lstStyle");
			Ba(u, "lstStyle") || u.children.splice(1, 0, n);
			for (let r = 1; r <= 9; r++) {
				let a = Ba(n, `lvl${r}pPr`);
				a || (a = Va(`lvl${r}pPr`), n.children.push(a));
				let o = Ba(a, "defRPr");
				o || (o = Va("defRPr"), a.children.push(o)), o.attrs.sz ??= Math.round(i * 75), !Ba(o, "solidFill") && !Ba(o, "noFill") && o.children.push(Va("solidFill", {}, [t])), Ba(o, "latin") || o.children.push(Va("latin", { typeface: e }));
			}
		}
		return a;
	};
	try {
		let n = l(Na(e, a)), r = Ba(Ba(n, n.name === "grpSp" ? "grpSpPr" : "spPr"), "xfrm");
		if (r) for (let e of [
			"rot",
			"flipH",
			"flipV"
		]) delete r.attrs[e];
		return Ga({
			node: n,
			viewport: t
		});
	} catch {
		return null;
	}
}
function qa(e, t, n, r, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map()) {
	let o = Ga(e.nativeDrawing);
	if (!o) return null;
	let { node: s, viewport: [c, l, u, d] } = o;
	delete s.decorative;
	let f = {
		rot: Math.round((e.rotation || 0) * 6e4),
		flipH: Number(!!e.flipH),
		flipV: Number(!!e.flipV)
	}, p = Va("ext", {
		cx: Math.round(e.w * 9525),
		cy: Math.round(e.h * 9525)
	}), m = s, h = s.name === "sp" ? Ba(s, "spPr") : null, g = Ba(h, "xfrm"), _ = Ba(h, "custGeom") || Ba(h, "prstGeom"), v = Ba(g, "off")?.attrs, y = Ba(g, "ext")?.attrs;
	if (h && !Ba(s, "txBody") && v && y && +v.x === c && +v.y === l && +y.cx === u && +y.cy === d && (_?.name === "custGeom" ? !Ba(_, "gdLst")?.children.length : [
		"rect",
		"ellipse",
		"line"
	].includes(_?.attrs.prst))) g.attrs = Object.fromEntries(Object.entries(f).filter(([, e]) => e)), g.children = [Va("off", {
		x: 0,
		y: 0
	}), p], m = s;
	else if (s.name === "grpSp") {
		let e = Ba(Ba(s, "grpSpPr"), "xfrm"), t = Ba(e, "off")?.attrs, n = Ba(e, "ext")?.attrs, r = Ba(e, "chOff")?.attrs, i = Ba(e, "chExt")?.attrs;
		if (!t || !r || !(n?.cx > 0 && n?.cy > 0 && i?.cx > 0 && i?.cy > 0)) return null;
		let a = Number(i.cx) / n.cx, o = Number(i.cy) / n.cy;
		e.attrs = f, e.children = [
			Va("off", {
				x: 0,
				y: 0
			}),
			p,
			Va("chOff", {
				x: Math.round(Number(r.x) + (c - t.x) * a),
				y: Math.round(Number(r.y) + (l - t.y) * o)
			}),
			Va("chExt", {
				cx: Math.round(u * a),
				cy: Math.round(d * o)
			})
		];
	} else m = Va("grpSp", {}, [Va("grpSpPr", {}, [Va("xfrm", f, [
		Va("off", {
			x: 0,
			y: 0
		}),
		p,
		Va("chOff", {
			x: Math.round(c),
			y: Math.round(l)
		}),
		Va("chExt", {
			cx: Math.round(u),
			cy: Math.round(d)
		})
	])]), s]);
	let b = (o, s = !1) => {
		if ([
			"sp",
			"cxnSp",
			"grpSp"
		].includes(o.name)) {
			let c = o.name === "grpSp", l = s ? t : i.get(o.key) ?? n(), u = ["start", "end"].map((e) => {
				let t = o.connections?.[e], n = t && (i.get(t.target) ?? a.get(t.target));
				return n == null ? "" : W(e === "start" ? "a:stCxn" : "a:endCxn", {
					id: n,
					idx: t.index
				});
			}).join(""), d = W(c ? "xdr:nvGrpSpPr" : o.name === "cxnSp" ? "xdr:nvCxnSpPr" : "xdr:nvSpPr", {}, W("xdr:cNvPr", {
				id: l,
				name: s ? e.title || "Shape" : `Shape ${l}`,
				descr: s ? za(e) : null
			}, (s && r ? W("a:hlinkClick", { "r:id": r }) : "") + Ra(s ? e.decorative : o.decorative)) + W(c ? "xdr:cNvGrpSpPr" : o.name === "cxnSp" ? "xdr:cNvCxnSpPr" : "xdr:cNvSpPr", {}, u || void 0));
			return W(`xdr:${o.name}`, {}, d + o.children.map((e) => b(e)).join(""));
		}
		let c = [
			"spPr",
			"grpSpPr",
			"txBody"
		].includes(o.name) ? "xdr" : "a", l = o.children.map((e) => b(e)).join("") + Gn(o.text || "");
		return W(`${c}:${o.name}`, o.attrs, l || void 0);
	};
	return b(m, !0);
}
//#endregion
//#region src/core/picture-format.js
var Ja = (e, t, n) => Math.min(n, Math.max(t, e)), Ya = (e, t = 4) => Math.round(e * 10 ** t) / 10 ** t, Xa = (e) => typeof e == "number" && Number.isFinite(e), Za = /^#[0-9a-f]{6}$/i;
function Qa(e) {
	let t = {}, n = Xa(e?.adjust?.brightness) ? Ya(Ja(e.adjust.brightness, -1, 1)) : 0, r = Xa(e?.adjust?.contrast) ? Ya(Ja(e.adjust.contrast, -1, 1)) : 0;
	return (n || r) && (t.adjust = {
		brightness: n,
		contrast: r
	}), e?.recolor === "grayscale" && (t.recolor = "grayscale"), Xa(e?.transparency) && e.transparency > 0 && (t.transparency = Ya(Ja(e.transparency, 0, 1), 3)), e?.outline && Xa(e.outline.width) && e.outline.width > 0 && Za.test(e.outline.color || "") && (t.outline = {
		width: Ya(Ja(e.outline.width, .25, 64), 2),
		color: e.outline.color.toLowerCase()
	}), ["roundRect", "ellipse"].includes(e?.shape) && (t.shape = e.shape), e?.shadow === !0 && (t.shadow = !0), e?.lockAspect === !1 && (t.lockAspect = !1), t;
}
var $a = (e, t) => Math.round(Math.min(e, t) * .12 * 100) / 100, eo = (e) => e * Math.PI / 180, to = (e, t, n) => Math.max(t, Math.min(n, e));
function no(e, t = 1, n = []) {
	for (let r of e.children) n.push({
		node: r,
		depth: t
	}), no(r, t + 1, n);
	return n;
}
var ro = (e) => [{
	text: e.text,
	level: 0,
	item: e.i
}], io = (e, t = 1) => no(e).map(({ node: e, depth: n }) => ({
	text: e.text,
	level: t + n - 1,
	bullet: !0,
	item: e.i
})), ao = (e) => [...ro(e), ...io(e)], oo = (e) => e.some((e) => e.children.length), K = (e, t, n, r, i, a = {}) => ({
	kind: e,
	x: t,
	y: n,
	w: r,
	h: i,
	role: "node",
	...a
}), q = (e, t, n, r, i, a, o, s = {}) => K(e, t, n, r, i, {
	item: a.i,
	ci: o,
	paras: ao(a),
	...s
}), so = (e, t = {}) => {
	let n = e.map((e) => e[0]), r = e.map((e) => e[1]), i = Math.min(...n), a = Math.min(...r);
	return {
		kind: "line",
		role: "line",
		points: e,
		x: i,
		y: a,
		w: Math.max(...n) - i,
		h: Math.max(...r) - a,
		...t
	};
};
function co(e, t, n, r = 1.6, i = .12) {
	let a = null;
	for (let o = 1; o <= e; o++) {
		let s = Math.ceil(e / o), c = t / (o + (o - 1) * i), l = n / (s + (s - 1) * i), u = Math.min(l, c / r), d = Math.min(c, u * r * 1.35), f = d * u;
		(!a || f > a.score + 1e-6) && (a = {
			cols: o,
			rows: s,
			w: d,
			h: u,
			score: f
		});
	}
	return {
		...a,
		gap: Math.min(a.w, a.h) * i * 1.4
	};
}
function lo(e, t, n, r, i, a, o) {
	let s = co(e, r, i, a, o), c = n + (i - (s.rows * s.h + (s.rows - 1) * s.gap)) / 2, l = [];
	for (let n = 0; n < e; n++) {
		let i = Math.floor(n / s.cols), a = n % s.cols, o = Math.min(s.cols, e - i * s.cols), u = t + (r - (o * s.w + (o - 1) * s.gap)) / 2;
		l.push({
			x: u + a * (s.w + s.gap),
			y: c + i * (s.h + s.gap),
			w: s.w,
			h: s.h
		});
	}
	return l;
}
function uo(e, t) {
	return lo(e.length, t.x, t.y, t.w, t.h, 1.6, .1).map((t, n) => q("rect", t.x, t.y, t.w, t.h, e[n], n));
}
function fo(e, t) {
	let n = e.length, r = .28, i = .58, a = e.reduce((e, t) => e + 1 + (t.children.length ? .3 + no(t).length * i : 0), 0) + (n - 1) * r, o = Math.min(t.h / a, t.w * .22), s = t.y + (t.h - a * o) / 2, c = [];
	return e.forEach((e, n) => {
		let a = no(e).length;
		a && c.push(K("rect", t.x + o * .25, s + o * .7, t.w - o * .5, o * (.3 + a * i) + o * .3, {
			role: "sub",
			ci: n,
			paras: io(e),
			valign: "top",
			align: "left",
			text: {
				x: t.x + o * .55,
				y: s + o * 1.08,
				w: t.w - o * 1.1,
				h: o * (a * i + .1)
			}
		})), c.push(q("roundRect", t.x, s, t.w, o, e, n, {
			paras: ro(e),
			align: "left",
			adj: { r: .3 }
		})), s += o * (1 + (a ? .3 + a * i : 0)) + o * r;
	}), c;
}
function po(e, t) {
	let n = e.length, r = oo(e), i = t.w * .025, a = (t.w - i * (n - 1)) / n, o = r ? Math.min(t.h * .3, a * .62) : Math.min(t.h, a * .75), s = r ? t.y : t.y + (t.h - o) / 2, c = [];
	return e.forEach((e, n) => {
		let l = t.x + n * (a + i);
		c.push(q("rect", l, s, a, o, e, n, { paras: ro(e) })), r && c.push(K("rect", l, s + o, a, t.y + t.h - s - o, {
			role: "sub",
			ci: n,
			paras: io(e, 1),
			align: "left",
			valign: "top"
		}));
	}), c;
}
function mo(e, t) {
	let n = e.length, r = t.w * .04, i = (t.w - r * (n - 1)) / n, a = Math.min(i * .86, t.h * .42), o = [];
	return e.forEach((e, n) => {
		let s = t.x + n * (i + r), c = t.y + a * .55;
		o.push(K("roundRect", s, c, i, t.y + t.h - c, {
			role: "sub",
			ci: n,
			adj: { r: .1 },
			paras: io(e, 1),
			align: "left",
			valign: "top",
			text: {
				x: s + i * .08,
				y: t.y + a * 1.08,
				w: i * .84,
				h: t.y + t.h - (t.y + a * 1.08) - i * .05
			}
		})), o.push(q("ellipse", s + (i - a) / 2, t.y, a, a, e, n, { paras: ro(e) }));
	}), o;
}
function ho(e, t) {
	let n = e.map((e) => Math.max(1, no(e).length * .75)), r = n.reduce((e, t) => e + t, 0), i = [], a = t.y;
	return e.forEach((e, o) => {
		let s = t.h * n[o] / r;
		i.push(so([[t.x, a], [t.x + t.w, a]], {
			ci: o,
			weight: o ? 1.25 : 3
		}));
		let c = no(e).length, l = c ? t.w * .32 : t.w;
		i.push(K("rect", t.x, a, l, s, {
			role: "text",
			item: e.i,
			ci: o,
			paras: ro(e),
			align: "left",
			valign: "top",
			fit: "title"
		})), c && i.push(K("rect", t.x + l, a, t.w - l, s, {
			role: "text",
			ci: o,
			paras: io(e, 1),
			align: "left",
			valign: "top"
		})), a += s;
	}), i;
}
function go(e, t) {
	let n = e.length, r = t.h * .035, i = e.map((e) => 1 + no(e).length * .55), a = i.reduce((e, t) => e + t, 0), o = t.h - r * (n - 1), s = [], c = t.y;
	return e.forEach((e, n) => {
		let l = o * i[n] / a, u = Math.min(t.w * .035, 14);
		s.push(K("rect", t.x, c, t.w, l, {
			role: "sub",
			ci: n
		})), s.push(K("rect", t.x, c, u, l, {
			role: "node",
			ci: n,
			item: e.i
		})), s.push(K("rect", t.x + u, c, t.w - u, l, {
			role: "text",
			item: e.i,
			ci: n,
			paras: ao(e),
			align: "left",
			valign: "middle",
			fit: "title"
		})), c += l + r;
	}), s;
}
function _o(e, t) {
	let n = e.length, r = Math.min(t.w * .24, t.h / n * 1.25), i = r * .28, a = (t.h - i) / n, o = [];
	return e.forEach((e, n) => {
		let s = t.y + n * a;
		e.children.length && o.push(K("roundRect", t.x + r + t.w * .02, s + i * .45, t.w - r - t.w * .02, a - i * .15, {
			role: "sub",
			ci: n,
			adj: { r: .08 },
			paras: io(e, 1),
			align: "left",
			valign: "middle"
		})), o.push(q("downChevron", t.x, s, r, a + i, e, n, {
			paras: ro(e),
			adj: { depth: i },
			text: {
				x: t.x + r * .06,
				y: s + i,
				w: r * .88,
				h: a - i
			}
		}));
	}), o;
}
function vo(e, t) {
	let n = e.length, r = .34, i = t.w / (n + (n - 1) * r), a = Math.min(t.h, i * (oo(e) ? 1.1 : .66)), o = t.y + (t.h - a) / 2, s = [];
	return e.forEach((e, c) => {
		let l = t.x + c * i * 1.34;
		if (s.push(q("roundRect", l, o, i, a, e, c, { adj: { r: .08 } })), c < n - 1) {
			let e = i * r * .62, t = Math.min(a * .38, e * 1.25);
			s.push(K("rightArrow", l + i + (i * r - e) / 2, o + (a - t) / 2, e, t, {
				role: "conn",
				ci: c,
				adj: { shaft: .55 }
			}));
		}
	}), s;
}
function yo(e, t) {
	let n = e.length, r = t.w * .02, i = (t.w - r * (n - 1)) / n, a = [];
	return e.forEach((e, o) => {
		let s = t.h * (.38 + .62 * ((o + 1) / n)), c = t.x + o * (i + r), l = t.y + t.h - s;
		a.push(q("rect", c, l, i, s, e, o, {
			valign: "top",
			text: {
				x: c + i * .08,
				y: l + i * .1,
				w: i * .84,
				h: s - i * .14
			}
		}));
	}), a;
}
function bo(e, t) {
	let n = e.length, r = oo(e), i = t.w / n, a = 0, o = 0, s = 0;
	for (let e = 0; e < 3; e++) a = r ? Math.min(t.h * .36, i * .55) : Math.min(t.h, i * .58), o = a * .5, s = o * .14, i = (t.w + (n - 1) * (o - s)) / n;
	let c = r ? t.y : t.y + (t.h - a) / 2, l = [];
	return e.forEach((e, n) => {
		let r = t.x + n * (i - o + s);
		l.push(q("chevron", r, c, i, a, e, n, {
			paras: ro(e),
			adj: { depth: o },
			text: {
				x: r + o * .95,
				y: c,
				w: Math.max(i - o * 1.9, i * .3),
				h: a
			}
		})), e.children.length && l.push(K("rect", r + o * .4, c + a + t.h * .04, i - o * .9, t.y + t.h - (c + a + t.h * .04), {
			role: "text",
			ci: n,
			paras: io(e, 1),
			align: "left",
			valign: "top"
		}));
	}), l;
}
function xo(e, t) {
	let n = e.length, r = .42, i = t.h / (n + (n - 1) * r), a = Math.min(t.w, i * (oo(e) ? 5 : 3.6)), o = t.x + (t.w - a) / 2, s = [];
	return e.forEach((e, c) => {
		let l = t.y + c * i * 1.42;
		if (s.push(q("roundRect", o, l, a, i, e, c, { adj: { r: .12 } })), c < n - 1) {
			let e = i * r * .7, t = Math.min(a * .3, e * 1.3);
			s.push(K("downArrow", o + (a - t) / 2, l + i + (i * r - e) / 2, t, e, {
				role: "conn",
				ci: c,
				adj: { shaft: .55 }
			}));
		}
	}), s;
}
function So(e, t) {
	let n = e.length, r = Math.min(t.h, t.w * .5), i = t.y + (t.h - r) / 2, a = Math.min(t.w * .45, r * .6), o = [K("rightArrow", t.x, i, t.w, r, {
		role: "deco",
		ci: 0,
		adj: { shaft: .62 }
	})], s = r * .62, c = t.w - a * .75 - t.w * .03, l = c * .035, u = (c - l * (n - 1)) / n, d = s * .78, f = i + (r - d) / 2;
	return e.forEach((e, n) => o.push(q("roundRect", t.x + t.w * .03 + n * (u + l), f, u, d, e, n, { adj: { r: .14 } }))), o;
}
function Co(e, t) {
	let n = e.length, r = t.y + t.h / 2, i = Math.min(t.h * .07, 18), a = [K("rightArrow", t.x, r - i, t.w, i * 2, {
		role: "conn",
		ci: 0,
		adj: { shaft: .5 }
	})], o = (t.w - i * 2.2) / n, s = Math.min(i * 1.5, o * .4), c = Math.min(o * 1.9, t.w * .45), l = t.h / 2 - s / 2 - t.h * .06;
	return e.forEach((e, n) => {
		let i = t.x + o * (n + .5), u = n % 2 == 0, d = u ? t.y : r + s / 2 + t.h * .06, f = to(i - c / 2, t.x, t.x + t.w - c);
		a.push(so(u ? [[i, r - s / 2], [i, d + l]] : [[i, r + s / 2], [i, d]], { ci: n })), a.push(K("rect", f, d, c, l, {
			role: "text",
			item: e.i,
			ci: n,
			paras: ao(e),
			valign: u ? "bottom" : "top"
		})), a.push(K("ellipse", i - s / 2, r - s / 2, s, s, {
			role: "node",
			item: e.i,
			ci: n
		}));
	}), a;
}
function wo(e, t) {
	let n = e.length, r = .32, i = .38, a = null;
	for (let e = 1; e <= n; e++) {
		let o = Math.ceil(n / e), s = Math.min(t.h / (o + (o - 1) * i), t.w / (e + (e - 1) * r) * .64), c = Math.min(t.w / (e + (e - 1) * r), s * 2.2);
		(!a || c * s > a.score) && (a = {
			cols: e,
			rows: o,
			w: c,
			h: s,
			score: c * s
		});
	}
	let { cols: o, rows: s, w: c, h: l } = a, u = c * r, d = l * i, f = t.y + (t.h - (s * l + (s - 1) * d)) / 2, p = [], m = (e) => ({
		x: t.x + e % o * (c + u),
		y: f + Math.floor(e / o) * (l + d)
	});
	return e.forEach((e, t) => {
		let r = m(t);
		if (p.push(q("roundRect", r.x, r.y, c, l, e, t, { adj: { r: .1 } })), t === n - 1) return;
		let i = m(t + 1);
		if (i.y === r.y) {
			let e = u * .6, n = Math.min(l * .36, e * 1.2);
			p.push(K("rightArrow", r.x + c + (u - e) / 2, r.y + (l - n) / 2, e, n, {
				role: "conn",
				ci: t,
				adj: { shaft: .55 }
			}));
		} else {
			let e = r.y + l + d / 2;
			p.push(so([
				[r.x + c / 2, r.y + l],
				[r.x + c / 2, e],
				[i.x + c / 2, e],
				[i.x + c / 2, i.y]
			], {
				ci: t,
				arrow: !0,
				weight: 2
			}));
		}
	}), p;
}
var To = (e, t = -90) => Array.from({ length: e }, (n, r) => t + 360 * r / e);
function Eo(e, t, n, r, i, a, o, s = {}) {
	let c = [], l = r + i / 2;
	for (let u = 0; u < e; u++) {
		let d = o[u] + a, f = (u === e - 1 ? o[0] + 360 : o[u + 1]) - a;
		f - d < 4 || c.push(K("arcArrow", t - l, n - l, l * 2, l * 2, {
			role: "conn",
			ci: u,
			adj: {
				a0: d,
				a1: f,
				inner: (r - i / 2) / l
			},
			...s
		}));
	}
	return c;
}
function Do(e, t) {
	let n = e.length, r = t.x + t.w / 2, i = t.y + t.h / 2, a = Math.min(t.w, t.h);
	if (n === 1) return [q("ellipse", r - a / 2, i - a / 2, a, a, e[0], 0)];
	let o = Math.min(2 * Math.sin(Math.PI / n) * .62, .9), s = a / 2 / (1 + o / 2), c = o * s, l = To(n), u = Math.asin(Math.min(1, c / 2 / s)) * 180 / Math.PI + 4, d = Eo(n, r, i, s, s * .13, u, l);
	return l.forEach((t, n) => d.push(q("ellipse", r + s * Math.cos(eo(t)) - c / 2, i + s * Math.sin(eo(t)) - c / 2, c, c, e[n], n))), d;
}
function Oo(e) {
	return e[0].children.length ? {
		hub: e[0],
		spokes: e[0].children,
		hubParas: ro(e[0])
	} : {
		hub: e[0],
		spokes: e.slice(1),
		hubParas: ro(e[0])
	};
}
function ko(e, t) {
	let { hub: n, spokes: r, hubParas: i } = Oo(e), a = r.length, o = t.x + t.w / 2, s = t.y + t.h / 2, c = Math.min(t.w, t.h);
	if (!a) return [q("ellipse", o - c / 2, s - c / 2, c, c, n, 0, { paras: i })];
	let l = Math.min(c * .3, c / 2 * 2 * Math.sin(Math.PI / Math.max(a, 2)) * .62), u = c / 2 - l / 2, d = Math.min(u * .95, (u - l / 2) * 1.6), f = [K("ellipse", o - u, s - u, u * 2, u * 2, {
		role: "ring",
		ci: 0
	})], p = To(a);
	return p.forEach((e, t) => {
		let n = Math.cos(eo(e)), r = Math.sin(eo(e));
		f.push(so([[o + n * d / 2, s + r * d / 2], [o + n * (u - l / 2), s + r * (u - l / 2)]], {
			ci: t + 1,
			weight: 1.5
		}));
	}), f.push(q("ellipse", o - d / 2, s - d / 2, d, d, n, 0, { paras: i })), p.forEach((e, t) => f.push(q("ellipse", o + u * Math.cos(eo(e)) - l / 2, s + u * Math.sin(eo(e)) - l / 2, l, l, r[t], t + 1))), f;
}
function Ao(e, t) {
	let n = e.length, r = t.x + t.w / 2, i = t.y + t.h / 2, a = Math.min(t.w, t.h) / 2;
	if (n === 1) return [q("ellipse", r - a, i - a, a * 2, a * 2, e[0], 0)];
	let o = 360 / n, s = Math.min(3, o * .06), c = [];
	return e.forEach((e, t) => {
		let l = -90 + t * o + s / 2, u = l + o - s, d = (l + u) / 2, f = a * (n === 2 ? .5 : .58), p = Math.min(a * .8, 2 * f * Math.sin(eo(Math.min(o, 160) / 2)) * .9), m = a * .5;
		c.push(q("sector", r - a, i - a, a * 2, a * 2, e, t, {
			adj: {
				a0: l,
				a1: u,
				inner: 0
			},
			text: {
				x: r + f * Math.cos(eo(d)) - p / 2,
				y: i + f * Math.sin(eo(d)) - m / 2,
				w: p,
				h: m
			}
		}));
	}), c;
}
function jo(e, t) {
	let n = e.length, r = t.x + t.w / 2, i = t.y + t.h / 2, a = Math.min(t.w, t.h);
	if (n === 1) return [K("rect", t.x, t.y, t.w, t.h, {
		role: "text",
		item: e[0].i,
		ci: 0,
		paras: ao(e[0])
	})];
	let o = Math.min(a * .3, a / 2 * 2 * Math.sin(Math.PI / n) * .7), s = Math.min(t.w / 2 - o * .65, t.h / 2 - o / 2), c = To(n), l = Math.asin(Math.min(1, o * .5 / s)) * 180 / Math.PI + 3, u = Eo(n, r, i, s, s * .09, l, c);
	return c.forEach((t, n) => u.push(K("rect", r + s * Math.cos(eo(t)) - o * .65, i + s * Math.sin(eo(t)) - o / 2, o * 1.3, o, {
		role: "text",
		item: e[n].i,
		ci: n,
		paras: ao(e[n])
	}))), u;
}
function Mo(e, t) {
	let n = e.length, r = t.x + t.w / 2, i = t.y + t.h / 2, a = Math.min(t.w, t.h), o = Math.min(a * .42, n > 1 ? a / 2 * 2 * Math.sin(Math.PI / n) * .78 : a * .5), s = o * .6, c = Math.min(t.w / 2 - o / 2, t.h / 2 - s / 2) - a * .02, l = To(n), u = n > 1 ? Math.asin(Math.min(1, o * .42 / c)) * 180 / Math.PI : 0, d = n > 1 ? Eo(n, r, i, c, c * .24, u, l, { role: "deco" }) : [K("ellipse", r - c, i - c, c * 2, c * 2, {
		role: "ring",
		ci: 0
	})];
	return l.forEach((t, n) => d.push(q("roundRect", r + c * Math.cos(eo(t)) - o / 2, i + c * Math.sin(eo(t)) - s / 2, o, s, e[n], n, { adj: { r: .18 } }))), d;
}
var No = (e) => e.children.length ? e.children.reduce((e, t) => e + No(t), 0) : 1, Po = (e) => 1 + (e.children.length ? Math.max(...e.children.map(Po)) : 0);
function Fo(e, t) {
	let n = 0, r = (e, i, a) => {
		let o = n;
		if (!e.children.length) n += 1;
		else for (let t of e.children) r(t, i + 1, e);
		t(e, o, n, i, a);
	};
	e.forEach((e) => r(e, 0, null));
}
function Io(e, t, n) {
	let r = e.reduce((e, t) => e + No(t), 0), i = Math.max(...e.map(Po)), a = n ? t.h : t.w, o = n ? t.w : t.h, s = a / r, c = o / i, l = n ? {
		w: Math.min(c * .72, s * 2.6),
		h: Math.min(s * .78, c * .5)
	} : {
		w: Math.min(s * .86, c * 2.1),
		h: Math.min(c * .6, s * .66)
	}, u = /* @__PURE__ */ new Map(), d = [], f = [];
	return Fo(e, (e, r, i, a) => {
		let o = (r + i) / 2 * s, d = (a + .5) * c, f = n ? t.x + d - l.w / 2 : t.x + o - l.w / 2, p = n ? t.y + o - l.h / 2 : t.y + d - l.h / 2;
		u.set(e, {
			x: f,
			y: p,
			...l
		});
	}), Fo(e, (e, t, r, i, a) => {
		let o = u.get(e), s = i === 0 ? 0 : i;
		if (d.push(q("rect", o.x, o.y, o.w, o.h, e, s, {
			paras: ro(e),
			fit: i ? "levels" : "level0"
		})), !a) return;
		let c = u.get(a);
		if (n) {
			let e = (c.x + c.w + o.x) / 2;
			f.push(so([
				[c.x + c.w, c.y + c.h / 2],
				[e, c.y + c.h / 2],
				[e, o.y + o.h / 2],
				[o.x, o.y + o.h / 2]
			], { ci: i }));
		} else {
			let e = (c.y + c.h + o.y) / 2;
			f.push(so([
				[c.x + c.w / 2, c.y + c.h],
				[c.x + c.w / 2, e],
				[o.x + o.w / 2, e],
				[o.x + o.w / 2, o.y]
			], { ci: i }));
		}
	}), [...f, ...d];
}
var Lo = (e, t) => Io(e, t, !1), Ro = (e, t) => Io(e, t, !0);
function zo(e, t) {
	let n = e.length, r = t.w * .03, i = (t.w - r * (n - 1)) / n, a = Math.max(1, ...e.map((e) => no(e).length)), o = t.h / (1.3 + a * 1.25), s = [];
	return e.forEach((e, n) => {
		let a = t.x + n * (i + r), c = o * 1.3;
		s.push(q("roundRect", a, t.y, i, c * .92, e, n, {
			paras: ro(e),
			adj: { r: .15 }
		}));
		let l = no(e), u = a + i * .08, d = null;
		l.forEach(({ node: e, depth: r }, l) => {
			let f = t.y + c + o * .25 + l * o * 1.25, p = i * .16 * r, m = a + p, h = i - p;
			s.push(so([[u + i * .16 * (r - 1), f + o / 2], [m, f + o / 2]], { ci: n })), s.push(q("roundRect", m, f, h, o, e, n, {
				role: "sub",
				paras: ro(e),
				adj: { r: .15 }
			})), d = f + o / 2;
		}), d != null && s.unshift(so([[u, t.y + c * .92], [u, d]], { ci: n }));
	}), s;
}
function Bo(e, t) {
	let n = e.reduce((e, t) => e + No(t), 0), r = Math.max(...e.map(Po)), i = Math.min(t.w, t.h) * .025, a = (t.w + i) / n, o = (t.h + i) / r, s = [];
	return Fo(e, (e, n, r, c) => {
		s.push(q("rect", t.x + n * a, t.y + c * o, (r - n) * a - i, o - i, e, c, {
			paras: ro(e),
			fit: `level${Math.min(c, 2)}`
		}));
	}), s.sort((e, t) => e.y - t.y || e.x - t.x);
}
function Vo(e, t) {
	let n = e.length, r = t.x + t.w / 2, i = t.y + t.h / 2;
	if (n === 1) {
		let n = Math.min(t.w, t.h);
		return [q("ellipse", r - n / 2, i - n / 2, n, n, e[0], 0, { opacity: .72 })];
	}
	let a = To(n, n === 2 ? 180 : -90), o = 2 * Math.sin(Math.PI / n), s = a.map((e) => [Math.cos(eo(e)), Math.sin(eo(e))]), c = Math.min(...s.map((e) => e[0] - o)), l = Math.max(...s.map((e) => e[0] + o)), u = Math.min(...s.map((e) => e[1] - o)), d = Math.max(...s.map((e) => e[1] + o)), f = Math.min(t.w / (l - c), t.h / (d - u)), p = r - (c + l) / 2 * f, m = i - (u + d) / 2 * f, h = o * f;
	return e.map((e, t) => {
		let [n, r] = s[t], i = p + n * f, a = m + r * f, o = i + n * h * .32, c = a + r * h * .32, l = h * 1.15, u = h * .8;
		return q("ellipse", i - h, a - h, h * 2, h * 2, e, t, {
			opacity: .72,
			text: {
				x: o - l / 2,
				y: c - u / 2,
				w: l,
				h: u
			}
		});
	});
}
function Ho(e, t) {
	let { hub: n, spokes: r, hubParas: i } = Oo(e), a = r.length, o = t.x + t.w / 2, s = t.y + t.h / 2, c = Math.min(t.w, t.h);
	if (!a) return [q("ellipse", o - c / 2, s - c / 2, c, c, n, 0, {
		paras: i,
		opacity: .72
	})];
	let l = Math.min(c * .2, c / 2 * Math.sin(Math.PI / Math.max(a, 3)) * .95), u = c / 2 - l, d = u * .62, f = [q("ellipse", o - d, s - d, d * 2, d * 2, n, 0, {
		paras: i,
		opacity: .72
	})];
	return To(a).forEach((e, t) => f.push(q("ellipse", o + u * Math.cos(eo(e)) - l, s + u * Math.sin(eo(e)) - l, l * 2, l * 2, r[t], t + 1, { opacity: .72 }))), f;
}
function Uo(e, t) {
	let n = e.length, r = Math.min(t.h, t.w * .48), i = r / 2, a = t.x + i, o = t.y + t.h / 2, s = [], c = t.x + r + t.w * .06, l = t.x + t.w - c, u = t.h / n;
	return e.forEach((e, t) => {
		let r = i * (1 - t / n);
		s.push(K("ellipse", a - r, o - r, r * 2, r * 2, {
			role: "node",
			item: e.i,
			ci: t
		}));
	}), e.forEach((e, r) => {
		let d = (i * (1 - r / n) + i * (1 - (r + 1) / n)) / 2, f = t.y + u * (r + .5), p = to(f - o, -d * .92, d * .92), m = a + Math.sqrt(Math.max(0, d * d - p * p)) * (r === n - 1 ? 0 : 1), h = o + p;
		s.push(so([[m, h], [c - t.w * .015, f]], { ci: r })), s.push(K("rect", c, t.y + u * r, l, u, {
			role: "text",
			item: e.i,
			ci: r,
			paras: ao(e),
			align: "left"
		}));
	}), s;
}
function Wo(e, t) {
	let n = t.w * .03, r = (t.w - n) / 2, i = Math.min(t.h, r * .75), a = t.y + (t.h - i) / 2;
	return e.slice(0, 2).map((e, o) => q(o ? "rightArrow" : "leftArrow", t.x + o * (r + n), a, r, i, e, o, {
		adj: { shaft: .68 },
		text: {
			x: t.x + o * (r + n) + (o ? r * .06 : r * .3),
			y: a + i * .18,
			w: r * .64,
			h: i * .64
		}
	}));
}
function Go(e, t) {
	let [n, r] = e, i = (e) => e ? 1 + e.children.length : 0, a = to((i(r) - i(n)) * 6, -18, 18), o = t.x + t.w / 2, s = t.w * .12, c = t.h * .2, l = t.w * .84, u = Math.max(4, t.h * .035), d = t.y + t.h - c, f = [];
	f.push(K("triangle", o - s / 2, d, s, c, {
		role: "deco",
		ci: 0
	})), f.push(K("rect", o - l / 2, d - u, l, u, {
		role: "deco",
		ci: 0,
		rot: a
	}));
	let p = t.h * .17, m = t.w * .38, h = Math.cos(eo(a)), g = Math.sin(eo(a));
	return [n, r].forEach((e, n) => {
		if (!e) return;
		let r = n ? 1 : -1;
		f.push(q("roundRect", n ? t.x + t.w - m : t.x, t.y, m, p, e, n, {
			paras: ro(e),
			adj: { r: .15 }
		}));
		let i = o + r * h * l * .3, s = d - u / 2 + r * g * l * .3, c = t.w * .3, _ = s - (t.y + p * 1.2), v = Math.min(t.h * .12, _ / Math.max(1, e.children.length) - 2);
		e.children.forEach((e, t) => {
			let r = u / 2 + v * (t + .5) + t * 2, o = i + g * r, l = s - h * r;
			f.push(q("rect", o - c / 2, l - v / 2, c, v, e, n, {
				role: "sub",
				paras: ao(e),
				rot: a
			}));
		});
	}), f;
}
function Ko(e, t) {
	let n = e.length;
	if (n === 1) {
		let n = Math.min(t.w, t.h);
		return [q("ellipse", t.x + (t.w - n) / 2, t.y + (t.h - n) / 2, n, n, e[0], 0)];
	}
	let r = Math.min(t.h, t.w / (n + (n - 1) * .66)), i = r * .5, a = r * .08, o = n * r + (n - 1) * (i + 2 * a), s = t.x + (t.w - o) / 2, c = t.y + (t.h - r) / 2, l = [];
	return e.forEach((e, t) => {
		l.push(q("ellipse", s, c, r, r, e, t)), s += r + a, t < n - 1 && (l.push(K(t === n - 2 ? "equal" : "plus", s, c + (r - i) / 2, i, i, {
			role: "conn",
			ci: t
		})), s += i + a);
	}), l;
}
function qo(e, t = 1.5) {
	let n = Math.min(e.w, e.h) * .03, r = (e.w - n) / 2, i = (e.h - n) / 2;
	r = Math.min(r, i * t), i = Math.min(i, r * 1.2);
	let a = e.x + (e.w - (r * 2 + n)) / 2, o = e.y + (e.h - (i * 2 + n)) / 2;
	return {
		g: n,
		cw: r,
		ch: i,
		x0: a,
		y0: o,
		cells: [
			0,
			1,
			2,
			3
		].map((e) => ({
			x: a + e % 2 * (r + n),
			y: o + Math.floor(e / 2) * (i + n),
			w: r,
			h: i
		}))
	};
}
function Jo(e, t) {
	return qo(t).cells.slice(0, e.length).map((t, n) => q("roundRect", t.x, t.y, t.w, t.h, e[n], n, { adj: { r: .1 } }));
}
function Yo(e, t) {
	let n = e[0], r = n.children.length ? n.children : e.slice(1), i = qo(t, 1.35), a = [];
	i.cells.forEach((e, t) => {
		let n = r[t];
		a.push(n ? q("rect", e.x, e.y, e.w, e.h, n, t + 1, { text: {
			x: e.x + e.w * (t % 2 ? .3 : .06),
			y: e.y + e.h * (t < 2 ? .06 : .3),
			w: e.w * .64,
			h: e.h * .64
		} }) : K("rect", e.x, e.y, e.w, e.h, {
			role: "deco",
			ci: t + 1
		}));
	});
	let o = (i.cw * 2 + i.g) * .42, s = (i.ch * 2 + i.g) * .26, c = i.x0 + i.cw + i.g / 2, l = i.y0 + i.ch + i.g / 2;
	return a.push(q("roundRect", c - o / 2, l - s / 2, o, s, n, 0, {
		paras: ro(n),
		adj: { r: .2 }
	})), a;
}
function Xo(e, t) {
	let n = t.x + t.w / 2, r = t.y + t.h / 2, i = Math.min(t.w, t.h) * .07, a = [];
	a.push(K("leftRightArrow", t.x, r - i, t.w, i * 2, {
		role: "conn",
		ci: 0,
		adj: { shaft: .45 }
	})), a.push(K("upDownArrow", n - i, t.y, i * 2, t.h, {
		role: "conn",
		ci: 0,
		adj: { shaft: .45 }
	}));
	let o = i * 1.4, s = t.w / 2 - o - t.w * .04, c = t.h / 2 - o - t.h * .04;
	return e.slice(0, 4).forEach((e, t) => {
		let i = t % 2 ? n + o : n - o - s, l = t < 2 ? r - o - c : r + o;
		a.push(q("roundRect", i, l, s, c, e, t, { adj: { r: .1 } }));
	}), a;
}
function Zo(e, t) {
	let n = oo(e.slice(0, 4)), r = n ? Math.min(t.h, t.w * .5) : Math.min(t.w, t.h), i = r / 2, a = t.x + t.w / 2, o = t.y + t.h / 2, s = [], c = [
		180,
		270,
		90,
		0
	];
	return e.slice(0, 4).forEach((e, c) => {
		if (n && e.children.length) {
			let n = (t.w - r) / 2 - t.w * .02, l = t.h / 2 - t.h * .02, u = c % 2 ? a + i + t.w * .02 : t.x, d = c < 2 ? t.y : o + t.h * .02;
			s.push(K("roundRect", u, d, n, l, {
				role: "sub",
				ci: c,
				adj: { r: .08 },
				paras: io(e, 1),
				align: "left",
				valign: c < 2 ? "top" : "bottom"
			}));
		}
	}), e.slice(0, 4).forEach((e, t) => {
		let n = c[t] + 1.5, r = c[t] + 88.5, l = eo((n + r) / 2), u = i * .55, d = i * .62, f = i * .46;
		s.push(q("sector", a - i, o - i, i * 2, i * 2, e, t, {
			paras: ro(e),
			adj: {
				a0: n,
				a1: r,
				inner: 0
			},
			text: {
				x: a + u * Math.cos(l) - d / 2,
				y: o + u * Math.sin(l) - f / 2,
				w: d,
				h: f
			}
		}));
	}), s;
}
function Qo(e, t, n) {
	let r = e.length, i = Math.min(t.h, t.w / 1.15), a = i * 1.15, o = t.x + (t.w - a) / 2, s = t.y + (t.h - i) / 2, c = i * .02, l = (i - c * (r - 1)) / r;
	return e.map((e, t) => {
		let r = t * (l + c), u = r + l, d = (e) => n ? a * (1 - e / i) : a * e / i, f = d(r), p = d(u), m = Math.max(f, p), h = Math.min(f, p), g = o + (a - m) / 2, _ = s + r, v = (m - h) / 2, y = h < 1, b = n ? y ? "invTriangle" : "invTrapezoid" : y ? "triangle" : "trapezoid", x = y ? m * .56 : (m + h) / 2 * .86;
		return q(b, g, _, m, l, e, t, {
			adj: { inset: v },
			fit: y ? "apex" : "band",
			text: {
				x: g + (m - x) / 2,
				y: y ? _ + l * (n ? .04 : .4) : _,
				w: x,
				h: y ? l * .56 : l
			}
		});
	});
}
var $o = (e, t) => Qo(e, t, !1), es = (e, t) => Qo(e, t, !0);
function ts(e, t) {
	let n = e.length, r = Math.min(t.h, t.w * .6), i = r * 1.1, a = t.x + (t.w - Math.max(i, t.w * .9)) / 2, o = t.y + (t.h - r) / 2, s = [K("triangle", a, o, i, r, {
		role: "deco",
		ci: 0
	})], c = r * .04, l = o + r * .22, u = (o + r - l - c * (n - 1)) / n, d = a + i / 2, f = t.x + t.w - d;
	return e.forEach((e, t) => s.push(q("roundRect", d, l + t * (u + c), f, u, e, t, {
		role: "sub",
		adj: { r: .2 }
	}))), s;
}
function ns(e, t) {
	let n = e.length, r = Math.max(1, Math.ceil(Math.sqrt(n))), i = Math.min(t.h, t.w / 1.15), a = i * 1.15, o = t.x + (t.w - a) / 2, s = t.y + (t.h - i) / 2, c = i / r, l = a / r, u = Math.min(c, l) * .04, d = [], f = 0;
	for (let t = 0; t < r; t++) {
		let n = 2 * t + 1, r = o + a / 2 - l * (t + 1) / 2;
		for (let i = 0; i < n; i++) {
			let n = i % 2 == 0, a = r + i * l / 2, o = s + t * c, p = e[f++], m = {
				x: a + u,
				y: o + u,
				w: l - 2 * u,
				h: c - 2 * u
			}, h = n ? {
				x: m.x + m.w * .22,
				y: m.y + m.h * .42,
				w: m.w * .56,
				h: m.h * .52
			} : {
				x: m.x + m.w * .22,
				y: m.y + m.h * .06,
				w: m.w * .56,
				h: m.h * .52
			};
			d.push(p ? q(n ? "triangle" : "invTriangle", m.x, m.y, m.w, m.h, p, f - 1, { text: h }) : K(n ? "triangle" : "invTriangle", m.x, m.y, m.w, m.h, {
				role: "deco",
				ci: f - 1
			}));
		}
	}
	return d;
}
var rs = [
	"Idea one",
	"Idea two",
	"Idea three"
], is = (e, t = 2) => e.flatMap((e, n) => [{
	text: e,
	level: 0
}, ...Array.from({ length: t }, (e, t) => ({
	text: `Point ${n + 1}.${t + 1}`,
	level: 1
}))]), as = (e) => e.map((e) => ({
	text: e,
	level: 0
})), os = () => [
	{
		text: "Director",
		level: 0
	},
	{
		text: "Design",
		level: 1
	},
	{
		text: "Research",
		level: 2
	},
	{
		text: "Visual",
		level: 2
	},
	{
		text: "Engineering",
		level: 1
	},
	{
		text: "Platform",
		level: 2
	},
	{
		text: "Apps",
		level: 2
	},
	{
		text: "Operations",
		level: 1
	}
], ss = [
	{
		id: "blockList",
		name: "Block List",
		category: "list",
		build: uo,
		sample: () => as([
			"Planning",
			"Budget",
			"People",
			"Tools",
			"Review"
		]),
		description: "Equal blocks in rows, for items that need no order. Sub-items list inside their block."
	},
	{
		id: "verticalBulletList",
		name: "Stacked Headings",
		category: "list",
		build: fo,
		sample: () => is(["Goals", "Approach"]),
		description: "Wide headings down the page, each over a panel listing its sub-items."
	},
	{
		id: "horizontalBulletList",
		name: "Column Headings",
		category: "list",
		build: po,
		sample: () => is(rs),
		description: "A heading for each column with its sub-items listed beneath."
	},
	{
		id: "stackedList",
		name: "Badge Columns",
		category: "list",
		build: mo,
		sample: () => is([
			"Plan",
			"Do",
			"Check"
		]),
		description: "A round badge crowns each column of sub-items."
	},
	{
		id: "linedList",
		name: "Ruled List",
		category: "list",
		build: ho,
		sample: () => is(["Summary", "Details"]),
		description: "Text on ruled lines: each heading on the left, its sub-items to the right."
	},
	{
		id: "accentList",
		name: "Accent Bar List",
		category: "list",
		build: go,
		sample: () => is([
			"First topic",
			"Second topic",
			"Third topic"
		], 1),
		description: "Rows of text, each marked by a coloured bar at its edge."
	},
	{
		id: "verticalChevronList",
		name: "Chevron Rows",
		category: "list",
		build: _o,
		sample: () => is([
			"Stage 1",
			"Stage 2",
			"Stage 3"
		], 1),
		description: "Downward chevrons, one per row, with the sub-items beside them."
	},
	{
		id: "basicProcess",
		name: "Steps",
		category: "process",
		build: vo,
		sample: () => as([
			"Plan",
			"Build",
			"Test",
			"Launch"
		]),
		description: "Boxes joined by arrows, for steps taken in order."
	},
	{
		id: "stepUpProcess",
		name: "Rising Steps",
		category: "process",
		build: yo,
		sample: () => as([
			"Start",
			"Grow",
			"Scale",
			"Lead"
		]),
		description: "Columns that climb from left to right, for progress or growth."
	},
	{
		id: "chevronProcess",
		name: "Chevron Steps",
		category: "process",
		build: bo,
		sample: () => is([
			"Discover",
			"Define",
			"Deliver"
		], 1),
		description: "Chevrons that point the way, with sub-items listed under each."
	},
	{
		id: "verticalProcess",
		name: "Downward Steps",
		category: "process",
		build: xo,
		sample: () => as([
			"Request",
			"Review",
			"Approve"
		]),
		description: "Boxes from top to bottom joined by arrows."
	},
	{
		id: "continuousArrow",
		name: "Arrow Track",
		category: "process",
		build: So,
		sample: () => as([
			"Phase 1",
			"Phase 2",
			"Phase 3"
		]),
		description: "Steps laid along one broad arrow, for continuous progress."
	},
	{
		id: "timeline",
		name: "Timeline",
		category: "process",
		build: Co,
		sample: () => as([
			"Q1 Kickoff",
			"Q2 Beta",
			"Q3 Launch",
			"Q4 Review"
		]),
		description: "Milestones on a line, their labels above and below in turn."
	},
	{
		id: "bendingProcess",
		name: "Winding Steps",
		category: "process",
		build: wo,
		sample: () => as([
			"One",
			"Two",
			"Three",
			"Four",
			"Five",
			"Six"
		]),
		description: "Many steps in rows that wrap, read like lines of text."
	},
	{
		id: "basicCycle",
		name: "Cycle",
		category: "cycle",
		build: Do,
		sample: () => as([
			"Research",
			"Design",
			"Build",
			"Review"
		]),
		description: "Circles round a ring with curved arrows: a repeating sequence."
	},
	{
		id: "radialCycle",
		name: "Hub and Spokes",
		category: "cycle",
		build: ko,
		sample: () => [{
			text: "Customer",
			level: 0
		}, ...as([
			"Sales",
			"Support",
			"Product",
			"Billing"
		]).map((e) => ({
			...e,
			level: 1
		}))],
		description: "A central item with related items round it. The first item is the hub; its sub-items are the spokes."
	},
	{
		id: "segmentedCycle",
		name: "Segmented Circle",
		category: "cycle",
		build: Ao,
		sample: () => as([
			"Plan",
			"Act",
			"Measure"
		]),
		description: "Wedges of one circle, for the parts of a whole that repeat."
	},
	{
		id: "textCycle",
		name: "Text Cycle",
		category: "cycle",
		build: jo,
		sample: () => as([
			"Listen",
			"Learn",
			"Improve",
			"Share"
		]),
		description: "Words round a circle linked by thin arrows, with room for more text."
	},
	{
		id: "blockCycle",
		name: "Ring Cycle",
		category: "cycle",
		build: Mo,
		sample: () => as([
			"Collect",
			"Analyse",
			"Decide",
			"Act"
		]),
		description: "Labels sit on a broad ring of arrows that turns continuously."
	},
	{
		id: "orgChart",
		name: "Organization Chart",
		category: "hierarchy",
		build: Lo,
		sample: os,
		description: "Who reports to whom, from the top down. Sub-items become the boxes below."
	},
	{
		id: "horizontalHierarchy",
		name: "Sideways Tree",
		category: "hierarchy",
		build: Ro,
		sample: os,
		description: "A tree that branches from left to right, for decisions and breakdowns."
	},
	{
		id: "hierarchyList",
		name: "Tree List",
		category: "hierarchy",
		build: zo,
		sample: () => is(["Team A", "Team B"], 3),
		description: "Headings across the top with their sub-items in indented boxes below."
	},
	{
		id: "tableHierarchy",
		name: "Stacked Tree",
		category: "hierarchy",
		build: Bo,
		sample: os,
		description: "Each item spans the items beneath it, like a table of levels."
	},
	{
		id: "basicVenn",
		name: "Overlapping Circles",
		category: "relationship",
		build: Vo,
		sample: () => as([
			"People",
			"Process",
			"Tools"
		]),
		description: "Circles that overlap, for ideas that share ground."
	},
	{
		id: "radialVenn",
		name: "Centre Overlap",
		category: "relationship",
		build: Ho,
		sample: () => [{
			text: "Core",
			level: 0
		}, ...as([
			"Speed",
			"Quality",
			"Cost"
		]).map((e) => ({
			...e,
			level: 1
		}))],
		description: "Circles that overlap a central one. The first item is the centre."
	},
	{
		id: "target",
		name: "Target",
		category: "relationship",
		build: Uo,
		sample: () => as([
			"Market",
			"Segment",
			"Customer"
		]),
		description: "Rings that close in on a centre, each labelled to the side."
	},
	{
		id: "opposingArrows",
		name: "Opposing Arrows",
		category: "relationship",
		build: Wo,
		maxRoots: 2,
		sample: () => as(["Supply", "Demand"]),
		description: "Two arrows pointing apart, for opposing forces or choices. Shows two items."
	},
	{
		id: "balance",
		name: "Balance",
		category: "relationship",
		build: Go,
		maxRoots: 2,
		sample: () => [
			{
				text: "Pros",
				level: 0
			},
			{
				text: "Faster",
				level: 1
			},
			{
				text: "Cheaper",
				level: 1
			},
			{
				text: "Cons",
				level: 0
			},
			{
				text: "Riskier",
				level: 1
			}
		],
		description: "A beam that tips toward the side with more sub-items. Shows two items."
	},
	{
		id: "equation",
		name: "Equation",
		category: "relationship",
		build: Ko,
		sample: () => as([
			"Idea",
			"Effort",
			"Result"
		]),
		description: "Items that add up to a result: the last item follows the equals sign."
	},
	{
		id: "basicMatrix",
		name: "Quadrants",
		category: "matrix",
		build: Jo,
		maxRoots: 4,
		sample: () => as([
			"Strengths",
			"Weaknesses",
			"Opportunities",
			"Threats"
		]),
		description: "Four blocks in a square. Shows four items."
	},
	{
		id: "titledMatrix",
		name: "Titled Quadrants",
		category: "matrix",
		build: Yo,
		sample: () => [{
			text: "Priorities",
			level: 0
		}, ...as([
			"Urgent",
			"Important",
			"Later",
			"Drop"
		]).map((e) => ({
			...e,
			level: 1
		}))],
		description: "Four quadrants round a title. The first item is the title; its sub-items fill the quadrants."
	},
	{
		id: "gridMatrix",
		name: "Axis Grid",
		category: "matrix",
		build: Xo,
		maxRoots: 4,
		sample: () => as([
			"High value",
			"Quick win",
			"Low value",
			"Hard work"
		]),
		description: "Four boxes placed by two crossing axes. Shows four items."
	},
	{
		id: "cycleMatrix",
		name: "Quartered Circle",
		category: "matrix",
		build: Zo,
		maxRoots: 4,
		sample: () => is([
			"North",
			"East",
			"West",
			"South"
		], 1),
		description: "A circle in four parts, with sub-items in the corners. Shows four items."
	},
	{
		id: "basicPyramid",
		name: "Pyramid",
		category: "pyramid",
		build: $o,
		sample: () => as([
			"Vision",
			"Strategy",
			"Tactics",
			"Tasks"
		]),
		description: "Levels from a narrow top to a broad base."
	},
	{
		id: "invertedPyramid",
		name: "Funnel Pyramid",
		category: "pyramid",
		build: es,
		sample: () => as([
			"Visitors",
			"Leads",
			"Customers"
		]),
		description: "Levels from a broad top narrowing downward."
	},
	{
		id: "pyramidList",
		name: "Pyramid Labels",
		category: "pyramid",
		build: ts,
		sample: () => as([
			"Foundation",
			"Growth",
			"Excellence"
		]),
		description: "A pyramid with a labelled box for each level across it."
	},
	{
		id: "segmentedPyramid",
		name: "Tiled Pyramid",
		category: "pyramid",
		build: ns,
		sample: () => as([
			"A",
			"B",
			"C",
			"D"
		]),
		description: "A pyramid of triangle tiles, one for each item."
	}
], cs = (e) => ss.find((t) => t.id === e) || null, ls = "basicProcess", us = .5522847498, ds = (e) => e * Math.PI / 180;
function fs(e, t, n, r, i, a) {
	let o = [], s = Math.max(1, Math.ceil(Math.abs(a) / 90 - 1e-9)), c = a / s;
	for (let a = 0; a < s; a++) {
		let s = ds(i + c * a), l = ds(i + c * (a + 1)), u = 4 / 3 * Math.tan((l - s) / 4), [d, f] = [Math.cos(s), Math.sin(s)], [p, m] = [Math.cos(l), Math.sin(l)];
		o.push([
			"C",
			e + n * (d - u * f),
			t + r * (f + u * d),
			e + n * (p + u * m),
			t + r * (m - u * p),
			e + n * p,
			t + r * m
		]);
	}
	return o;
}
var ps = (e) => [
	["M", ...e[0]],
	...e.slice(1).map((e) => ["L", ...e]),
	["Z"]
];
function ms(e, t) {
	let n = e / 2, r = t / 2, i = n * us, a = r * us;
	return [
		[
			"M",
			e,
			r
		],
		[
			"C",
			e,
			r + a,
			n + i,
			t,
			n,
			t
		],
		[
			"C",
			n - i,
			t,
			0,
			r + a,
			0,
			r
		],
		[
			"C",
			0,
			r - a,
			n - i,
			0,
			n,
			0
		],
		[
			"C",
			n + i,
			0,
			e,
			r - a,
			e,
			r
		],
		["Z"]
	];
}
function hs(e, t, n = .12) {
	let r = Math.max(0, Math.min(n * Math.min(e, t), e / 2, t / 2));
	if (!r) return ps([
		[0, 0],
		[e, 0],
		[e, t],
		[0, t]
	]);
	let i = r * .4477152502;
	return [
		[
			"M",
			r,
			0
		],
		[
			"L",
			e - r,
			0
		],
		[
			"C",
			e - i,
			0,
			e,
			i,
			e,
			r
		],
		[
			"L",
			e,
			t - r
		],
		[
			"C",
			e,
			t - i,
			e - i,
			t,
			e - r,
			t
		],
		[
			"L",
			r,
			t
		],
		[
			"C",
			i,
			t,
			0,
			t - i,
			0,
			t - r
		],
		[
			"L",
			0,
			r
		],
		[
			"C",
			0,
			i,
			i,
			0,
			r,
			0
		],
		["Z"]
	];
}
function gs(e, t, n, r, i = 0) {
	let a = e / 2, o = t / 2, s = e / 2, c = t / 2, l = r - n, u = [a + s * Math.cos(ds(n)), o + c * Math.sin(ds(n))];
	if (!i) return [
		[
			"M",
			a,
			o
		],
		["L", ...u],
		...fs(a, o, s, c, n, l),
		["Z"]
	];
	let d = s * i, f = c * i;
	return [
		["M", ...u],
		...fs(a, o, s, c, n, l),
		[
			"L",
			a + d * Math.cos(ds(r)),
			o + f * Math.sin(ds(r))
		],
		...fs(a, o, d, f, r, -l),
		["Z"]
	];
}
function _s(e, t, n, r, i = .75) {
	let a = e / 2, o = t / 2, s = e / 2, c = s * i, l = (s + c) / 2, u = s - c, d = Math.sign(r - n) || 1, f = r - Math.min(Math.abs(r - n) / 2, u * 1.25 / l * (180 / Math.PI)) * d, p = u * .45, m = (e, t) => [a + e * Math.cos(ds(t)), o + e * Math.sin(ds(t))];
	return [
		["M", ...m(s, n)],
		...fs(a, o, s, s, n, f - n),
		["L", ...m(s + p, f)],
		["L", ...m(l, r)],
		["L", ...m(c - p, f)],
		["L", ...m(c, f)],
		...fs(a, o, c, c, f, n - f),
		["Z"]
	];
}
function vs(e, t, n, r = {}) {
	switch (e) {
		case "rect": return ps([
			[0, 0],
			[t, 0],
			[t, n],
			[0, n]
		]);
		case "roundRect": return hs(t, n, r.r ?? .12);
		case "ellipse": return ms(t, n);
		case "diamond": return ps([
			[t / 2, 0],
			[t, n / 2],
			[t / 2, n],
			[0, n / 2]
		]);
		case "hexagon": {
			let e = Math.min(t * .25, n * .5);
			return ps([
				[e, 0],
				[t - e, 0],
				[t, n / 2],
				[t - e, n],
				[e, n],
				[0, n / 2]
			]);
		}
		case "octagon": {
			let e = Math.min(t, n) * .29;
			return ps([
				[e, 0],
				[t - e, 0],
				[t, e],
				[t, n - e],
				[t - e, n],
				[e, n],
				[0, n - e],
				[0, e]
			]);
		}
		case "triangle": return ps([
			[t / 2, 0],
			[t, n],
			[0, n]
		]);
		case "invTriangle": return ps([
			[0, 0],
			[t, 0],
			[t / 2, n]
		]);
		case "trapezoid": {
			let e = Math.min(t / 2, r.inset ?? t * .2);
			return ps([
				[e, 0],
				[t - e, 0],
				[t, n],
				[0, n]
			]);
		}
		case "invTrapezoid": {
			let e = Math.min(t / 2, r.inset ?? t * .2);
			return ps([
				[0, 0],
				[t, 0],
				[t - e, n],
				[e, n]
			]);
		}
		case "chevron": {
			let e = Math.min(r.depth ?? n * .5, t * .45);
			return ps([
				[0, 0],
				[t - e, 0],
				[t, n / 2],
				[t - e, n],
				[0, n],
				[e, n / 2]
			]);
		}
		case "homePlate": {
			let e = Math.min(r.depth ?? n * .5, t * .45);
			return ps([
				[0, 0],
				[t - e, 0],
				[t, n / 2],
				[t - e, n],
				[0, n]
			]);
		}
		case "downChevron": {
			let e = Math.min(r.depth ?? t * .3, n * .45);
			return ps([
				[0, 0],
				[t / 2, e],
				[t, 0],
				[t, n - e],
				[t / 2, n],
				[0, n - e]
			]);
		}
		case "rightArrow": {
			let e = Math.min(t * .45, n * .6), i = n * (1 - (r.shaft ?? .5)) / 2;
			return ps([
				[0, i],
				[t - e, i],
				[t - e, 0],
				[t, n / 2],
				[t - e, n],
				[t - e, n - i],
				[0, n - i]
			]);
		}
		case "leftArrow": {
			let e = Math.min(t * .45, n * .6), i = n * (1 - (r.shaft ?? .5)) / 2;
			return ps([
				[t, i],
				[e, i],
				[e, 0],
				[0, n / 2],
				[e, n],
				[e, n - i],
				[t, n - i]
			]);
		}
		case "downArrow": {
			let e = Math.min(n * .45, t * .6), i = t * (1 - (r.shaft ?? .5)) / 2;
			return ps([
				[i, 0],
				[t - i, 0],
				[t - i, n - e],
				[t, n - e],
				[t / 2, n],
				[0, n - e],
				[i, n - e]
			]);
		}
		case "upArrow": {
			let e = Math.min(n * .45, t * .6), i = t * (1 - (r.shaft ?? .5)) / 2;
			return ps([
				[i, n],
				[t - i, n],
				[t - i, e],
				[t, e],
				[t / 2, 0],
				[0, e],
				[i, e]
			]);
		}
		case "leftRightArrow": {
			let e = Math.min(t * .3, n * .6), i = n * (1 - (r.shaft ?? .5)) / 2;
			return ps([
				[0, n / 2],
				[e, 0],
				[e, i],
				[t - e, i],
				[t - e, 0],
				[t, n / 2],
				[t - e, n],
				[t - e, n - i],
				[e, n - i],
				[e, n]
			]);
		}
		case "upDownArrow": {
			let e = Math.min(n * .3, t * .6), i = t * (1 - (r.shaft ?? .5)) / 2;
			return ps([
				[t / 2, 0],
				[t, e],
				[t - i, e],
				[t - i, n - e],
				[t, n - e],
				[t / 2, n],
				[0, n - e],
				[i, n - e],
				[i, e],
				[0, e]
			]);
		}
		case "plus": {
			let e = Math.min(t, n) * .3, r = (t - e) / 2, i = (n - e) / 2;
			return ps([
				[r, 0],
				[r + e, 0],
				[r + e, i],
				[t, i],
				[t, i + e],
				[r + e, i + e],
				[r + e, n],
				[r, n],
				[r, i + e],
				[0, i + e],
				[0, i],
				[r, i]
			]);
		}
		case "equal": {
			let e = n * .3, r = n * .16, i = (n - 2 * e - r) / 2;
			return [...ps([
				[0, i],
				[t, i],
				[t, i + e],
				[0, i + e]
			]), ...ps([
				[0, i + e + r],
				[t, i + e + r],
				[t, n - i],
				[0, n - i]
			])];
		}
		case "sector": return gs(t, n, r.a0 ?? 0, r.a1 ?? 90, r.inner ?? 0);
		case "arcArrow": return _s(t, n, r.a0 ?? 0, r.a1 ?? 90, r.inner ?? .75);
		default: return ps([
			[0, 0],
			[t, 0],
			[t, n],
			[0, n]
		]);
	}
}
var ys = /* @__PURE__ */ new Set([
	"chevron",
	"homePlate",
	"rightArrow",
	"leftArrow"
]), bs = [
	["rect", "Rectangle"],
	["roundRect", "Rounded Rectangle"],
	["ellipse", "Oval"],
	["diamond", "Diamond"],
	["hexagon", "Hexagon"],
	["octagon", "Octagon"],
	["triangle", "Triangle"],
	["trapezoid", "Trapezoid"],
	["chevron", "Chevron"],
	["homePlate", "Pentagon Arrow"],
	["rightArrow", "Right Arrow"],
	["downArrow", "Down Arrow"]
], xs = 1e3, Ss = /^#[0-9a-f]{6}$/i;
function Cs(e) {
	let t = -1;
	return e.map((e) => {
		let n = Math.max(0, Math.min(6, t + 1, e.level | 0));
		return t = n, n === e.level ? e : {
			...e,
			level: n
		};
	});
}
function ws(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	for (let n of [
		"fill",
		"line",
		"color"
	]) typeof e[n] == "string" && (Ss.test(e[n]) || e[n] === "none") && (t[n] = e[n].toLowerCase());
	let n = Number(e.scale);
	return Number.isFinite(n) && Math.abs(n - 1) > 1e-6 && (t.scale = Math.max(.4, Math.min(2.5, Math.round(n * 100) / 100))), bs.some(([t]) => t === e.shape) && (t.shape = e.shape), Object.keys(t).length ? t : null;
}
function Ts(e) {
	return Cs((Array.isArray(e) ? e.slice(0, 300) : []).filter((e) => e && typeof e == "object").map((e) => {
		let t = ws(e.fmt);
		return {
			text: String(e.text ?? "").replace(/[\r\n\t]+/g, " ").slice(0, xs),
			level: Number.isInteger(e.level) ? e.level : 0,
			...t ? { fmt: t } : {}
		};
	}));
}
function Es(e) {
	let t = {
		layout: cs(e?.layout) ? e.layout : ls,
		items: Ts(e?.items),
		colors: Bs(e?.colors) ? e.colors : zs,
		style: Vs.some((t) => t.id === e?.style) ? e.style : "flat"
	};
	e?.rtl === !0 && (t.rtl = !0);
	let n = e?.fallback;
	if (n && typeof n == "object" && typeof n.src == "string" && n.src.startsWith("data:image/svg+xml;base64,") && n.src.length <= 8e6) {
		let e = Ga(n.nativeDrawing), r = Array.isArray(n.pad) && n.pad.length === 2 && n.pad.every((e) => Number.isFinite(e) && e >= 0 && e < 1) ? { pad: [...n.pad] } : {};
		t.fallback = {
			src: n.src,
			...r,
			...e ? { nativeDrawing: e } : {}
		};
	}
	return typeof e?.sourceLayout == "string" && e.sourceLayout.length <= 300 && (t.sourceLayout = e.sourceLayout), t;
}
function Ds(e) {
	let t = [], n = [];
	return e.forEach((e, r) => {
		let i = {
			i: r,
			text: e.text,
			level: e.level,
			children: []
		};
		for (; n.length && n.at(-1).level >= e.level;) n.pop();
		(n.length ? n.at(-1).children : t).push(i), n.push(i);
	}), t;
}
function Os(e) {
	let t = cs(e.layout), n = (e) => e.children.length ? `${e.text || "empty"} (${e.children.map(n).join(", ")})` : e.text || "empty", r = Ds(e.items || []);
	return `${t?.name || "SmartArt"} diagram${r.length ? `: ${r.map(n).join("; ")}` : " with no items"}`;
}
function ks(e = Je.theme) {
	let t = (t) => Ss.test(e?.[t] || "") ? e[t].toLowerCase() : Je.theme[t];
	return {
		lt1: t(0),
		dk1: t(1),
		lt2: t(2),
		dk2: t(3),
		accents: [
			4,
			5,
			6,
			7,
			8,
			9
		].map(t)
	};
}
var As = (e) => [
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16)), js = (e) => `#${e.map((e) => Math.round(Math.max(0, Math.min(255, e))).toString(16).padStart(2, "0")).join("")}`, Ms = (e, t, n) => js(As(e).map((e, r) => e + (As(t)[r] - e) * n)), Ns = (e, t) => Ms(e, "#ffffff", t), Ps = (e, t) => Ms(e, "#000000", t);
function Fs(e) {
	let [t, n, r] = As(e).map((e) => (e /= 255, e <= .03928 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4));
	return .2126 * t + .7152 * n + .0722 * r;
}
var Is = (e, t) => Fs(e) > .42 ? t.dk1 : t.lt1, Ls = (e, t, n, r, i) => ({
	id: e,
	name: t,
	group: n,
	mode: r,
	base: i
}), Rs = [
	Ls("dark", "Dark", "Primary", "fill", (e, t, n) => n.dk2),
	Ls("darkLight", "Dark, light fill", "Primary", "light", (e, t, n) => n.dk2),
	Ls("darkOutline", "Dark outline", "Primary", "outline", (e, t, n) => n.dk1),
	Ls("colorful1", "Colorful", "Colorful", "fill", (e, t, n) => n.accents[e % 6]),
	Ls("colorful2", "Colorful from Accent 2", "Colorful", "fill", (e, t, n) => n.accents[(e + 1) % 6]),
	Ls("colorfulOdd", "Colorful, Accents 1, 3, 5", "Colorful", "fill", (e, t, n) => n.accents[[
		0,
		2,
		4
	][e % 3]]),
	Ls("colorfulEven", "Colorful, Accents 2, 4, 6", "Colorful", "fill", (e, t, n) => n.accents[[
		1,
		3,
		5
	][e % 3]]),
	...[
		"Accent 1",
		"Accent 2",
		"Accent 3",
		"Accent 4",
		"Accent 5",
		"Accent 6"
	].flatMap((e, t) => [
		Ls(`accent${t + 1}`, e, e, "fill", (e, n, r) => r.accents[t]),
		Ls(`accent${t + 1}Range`, `${e}, shaded range`, e, "fill", (e, n, r) => {
			let i = n > 1 ? e / (n - 1) : 0;
			return i < .35 ? Ms(Ps(r.accents[t], .28), r.accents[t], i / .35) : Ms(r.accents[t], Ns(r.accents[t], .5), (i - .35) / .65);
		}),
		Ls(`accent${t + 1}Light`, `${e}, light fill`, e, "light", (e, n, r) => r.accents[t]),
		Ls(`accent${t + 1}Outline`, `${e}, outline`, e, "outline", (e, n, r) => r.accents[t])
	])
], zs = "accent1", Bs = (e) => Rs.find((t) => t.id === e) || null, Vs = [
	{
		id: "flat",
		name: "Flat",
		description: "Solid colour with a thin light edge"
	},
	{
		id: "subtle",
		name: "Soft Shadow",
		description: "Solid colour lifted by a soft shadow",
		shadow: {
			dy: 1.5,
			blur: 1.4,
			alpha: .32
		},
		noLine: !0
	},
	{
		id: "moderate",
		name: "Gentle Gradient",
		description: "A light-to-full gradient with a soft shadow",
		gradient: [.32, 0],
		shadow: {
			dy: 1.5,
			blur: 1.6,
			alpha: .28
		}
	},
	{
		id: "intense",
		name: "Deep Gradient",
		description: "A strong gradient, a darker edge and a deeper shadow",
		gradient: [.4, -.22],
		shadow: {
			dy: 3,
			blur: 2.6,
			alpha: .4
		},
		lineShade: .32
	},
	{
		id: "polished",
		name: "Glossy",
		description: "A bright sheen over the top half",
		gloss: !0,
		noLine: !0,
		shadow: {
			dy: 1,
			blur: 1.2,
			alpha: .25
		}
	},
	{
		id: "outlined",
		name: "Bold Outline",
		description: "A heavy darker outline round every shape",
		lineWidth: 3,
		lineShade: .38
	}
];
function Hs(e, t, n, r) {
	let i = Bs(t.colors) || Bs("accent1"), a = i.base(e.ci ?? 0, Math.max(1, r), n), o = i.mode, s;
	switch (e.role) {
		case "node":
			s = o === "fill" ? {
				fill: a,
				line: n.lt1,
				lineWidth: 1.5,
				text: Is(a, n)
			} : o === "light" ? {
				fill: Ns(a, .74),
				line: Ns(a, .3),
				lineWidth: 1.25,
				text: n.dk1
			} : {
				fill: n.lt1,
				line: a,
				lineWidth: 2,
				text: n.dk1
			};
			break;
		case "sub":
			s = {
				fill: Ns(a, .86),
				fillOpacity: .94,
				line: Ns(a, .25),
				lineWidth: 1.25,
				text: n.dk1
			};
			break;
		case "conn":
			s = {
				fill: Ns(a, o === "fill" ? .4 : .55),
				line: null,
				text: n.dk1
			};
			break;
		case "deco":
			s = {
				fill: Ns(a, .7),
				line: null,
				text: n.dk1
			};
			break;
		case "line":
			s = {
				fill: null,
				line: o === "outline" ? a : Ps(a, .08),
				lineWidth: e.weight ?? 1.5
			};
			break;
		case "ring":
			s = {
				fill: null,
				line: Ns(a, .45),
				lineWidth: 1.5
			};
			break;
		default: s = {
			fill: null,
			line: null,
			text: n.dk1
		};
	}
	e.opacity != null && s.fill && (s.fillOpacity = e.opacity);
	let c = e.item != null && [
		"node",
		"sub",
		"text"
	].includes(e.role) ? t.items?.[e.item]?.fmt : null;
	c?.fill && (s.fill = c.fill === "none" ? null : c.fill), c?.line && (s.line = c.line === "none" ? null : c.line, s.lineWidth ||= 1.5), c?.color && c.color !== "none" && (s.text = c.color);
	let l = Vs.find((e) => e.id === t.style) || Vs[0];
	return s.fill && [
		"node",
		"sub",
		"conn",
		"deco"
	].includes(e.role) && (l.gradient && e.role !== "sub" && (s.gradient = l.gradient.map((e) => e >= 0 ? Ns(s.fill, e) : Ps(s.fill, -e))), l.gloss && e.role !== "sub" && (s.gloss = [
		Ns(s.fill, .55),
		s.fill,
		Ps(s.fill, .1)
	]), l.shadow && e.role !== "deco" && (s.shadow = l.shadow), l.noLine && e.role === "node" && o === "fill" && !c?.line && (s.line = null), l.lineShade && s.line !== null && !c?.line && (s.line = Ps(o === "outline" ? a : s.fill, l.lineShade)), l.lineWidth && s.line && (s.lineWidth = o === "outline" ? l.lineWidth + .5 : l.lineWidth)), s;
}
var Us = [
	278,
	278,
	355,
	556,
	556,
	889,
	667,
	191,
	333,
	333,
	389,
	584,
	278,
	333,
	278,
	278,
	556,
	556,
	556,
	556,
	556,
	556,
	556,
	556,
	556,
	556,
	278,
	278,
	584,
	584,
	584,
	556,
	1015,
	667,
	667,
	722,
	722,
	667,
	611,
	778,
	722,
	278,
	500,
	667,
	556,
	833,
	722,
	778,
	667,
	778,
	722,
	667,
	611,
	722,
	667,
	944,
	667,
	667,
	611,
	278,
	278,
	278,
	469,
	556,
	333,
	556,
	556,
	500,
	556,
	556,
	278,
	556,
	556,
	222,
	222,
	500,
	222,
	833,
	556,
	556,
	556,
	556,
	333,
	500,
	278,
	556,
	500,
	722,
	500,
	500,
	500,
	334,
	260,
	334,
	584
];
function Ws(e) {
	let t = e.codePointAt(0);
	return t >= 32 && t < 127 ? Us[t - 32] / 1e3 : t >= 11904 ? 1 : .6;
}
var Gs = (e, t) => [...String(e)].reduce((e, t) => e + Ws(t), 0) * t;
function Ks(e, t, n) {
	let r = String(e).split(/\s+/).filter(Boolean);
	if (!r.length) return {
		lines: [""],
		broke: !1
	};
	let i = [], a = "", o = !1;
	for (let e of r) {
		let r = a ? `${a} ${e}` : e;
		if (Gs(r, n) <= t) {
			a = r;
			continue;
		}
		for (a &&= (i.push(a), ""); Gs(e, n) > t && e.length > 1;) {
			o = !0;
			let r = e.length - 1;
			for (; r > 1 && Gs(e.slice(0, r), n) > t;) r--;
			i.push(e.slice(0, r)), e = e.slice(r);
		}
		a = e;
	}
	return a && i.push(a), {
		lines: i,
		broke: o
	};
}
var qs = 1.2, Js = .2;
function Ys(e, t, n) {
	let r = t.level > 0 && e.some((e) => e.level === 0) ? n * .82 : n;
	return {
		size: r,
		indent: t.bullet ? r * (.9 + Math.max(0, t.level - 1) * .9) : 0,
		bulletX: t.bullet ? r * (.15 + Math.max(0, t.level - 1) * .9) : null
	};
}
function Xs(e, t, n, r = "center", i = "middle") {
	let a = [], o = 0, s = !1;
	e.forEach((r, i) => {
		let { size: c, indent: l, bulletX: u } = Ys(e, r, n);
		i && (o += c * Js);
		let d = Ks(r.text, Math.max(1, t.w - l), c);
		s ||= d.broke, d.lines.forEach((e, t) => {
			a.push({
				text: e,
				size: c,
				y: o + c * .92,
				indent: l,
				...t === 0 && u != null ? { bulletX: u } : {},
				item: r.item,
				para: i
			}), o += c * qs;
		});
	});
	let c = o, l = i === "top" ? t.y : i === "bottom" ? t.y + t.h - c : t.y + (t.h - c) / 2;
	for (let e of a) {
		e.y += l;
		let n = e.bulletX != null || e.indent ? "left" : r;
		e.anchor = n === "left" ? "start" : n === "right" ? "end" : "middle", e.x = n === "left" ? t.x + e.indent : n === "right" ? t.x + t.w : t.x + t.w / 2, e.bulletX != null && (e.bulletX += t.x);
	}
	return {
		lines: a,
		height: c,
		fits: c <= t.h + .5 && !s
	};
}
function Zs(e) {
	if (e.text) return e.text;
	let t = Math.max(3, Math.min(e.w, e.h) * .1);
	if (e.kind === "ellipse") return {
		x: e.x + e.w * .15,
		y: e.y + e.h * .15,
		w: e.w * .7,
		h: e.h * .7
	};
	if (e.kind === "diamond") return {
		x: e.x + e.w * .25,
		y: e.y + e.h * .25,
		w: e.w * .5,
		h: e.h * .5
	};
	if (e.kind === "triangle") return {
		x: e.x + e.w * .25,
		y: e.y + e.h * .45,
		w: e.w * .5,
		h: e.h * .5
	};
	if (e.kind === "hexagon" || e.kind === "octagon") return {
		x: e.x + e.w * .18,
		y: e.y + t,
		w: e.w * .64,
		h: e.h - 2 * t
	};
	if (e.kind === "chevron" || e.kind === "homePlate") {
		let n = Math.min(e.h * .5, e.w * .45);
		return {
			x: e.x + n * .9,
			y: e.y + t,
			w: Math.max(4, e.w - n * 1.8),
			h: e.h - 2 * t
		};
	}
	return {
		x: e.x + t,
		y: e.y + t,
		w: Math.max(1, e.w - 2 * t),
		h: Math.max(1, e.h - 2 * t)
	};
}
var Qs = 6;
function $s(e, t) {
	let n = Zs(e);
	if (!(n.w > 2 && n.h > 2)) return Qs;
	if (Xs(e.paras, n, t, e.align, e.valign).fits) return t;
	let r = Qs, i = t;
	if (!Xs(e.paras, n, r, e.align, e.valign).fits) return r;
	for (; i - r > .5;) {
		let t = (r + i) / 2;
		Xs(e.paras, n, t, e.align, e.valign).fits ? r = t : i = t;
	}
	return Math.floor(r * 2) / 2;
}
function ec(e, t, n) {
	let r = cs(e.layout) || cs("basicProcess"), i = e.items || [], a = Ds(i), o = r.maxRoots ? a.slice(0, r.maxRoots) : a, s = Math.max(2, Math.min(t, n) * .03), c = {
		x: s,
		y: s,
		w: t - 2 * s,
		h: n - 2 * s
	}, l = o.length && c.w > 6 && c.h > 6 ? r.build(o, c) : [];
	l = l.filter((e) => [
		e.x,
		e.y,
		e.w,
		e.h
	].every(Number.isFinite) && e.w >= 0 && e.h >= 0), l = l.map((e) => {
		let t = e.item != null && e.role === "node" ? i[e.item]?.fmt : null;
		if (!t) return e;
		let n = e;
		if (t.shape && e.kind !== "line" && (n = {
			...n,
			kind: t.shape,
			adj: {},
			...["sector", "arcArrow"].includes(e.kind) ? { text: null } : {}
		}), t.scale) {
			let r = t.scale, i = e.x + e.w / 2, a = e.y + e.h / 2, o = (e) => e && {
				x: i + (e.x - i) * r,
				y: a + (e.y - a) * r,
				w: e.w * r,
				h: e.h * r
			};
			n = {
				...n,
				...o(n),
				...n.text ? { text: o(n.text) } : {},
				...n.adj?.depth ? { adj: {
					...n.adj,
					depth: n.adj.depth * r
				} } : {}
			};
		}
		return n;
	}), e.rtl && (l = l.map((e) => tc(e, t)));
	let u = /* @__PURE__ */ new Map();
	for (let t of l) {
		if (!t.paras?.length) continue;
		t.align ||= "center", t.valign ||= "middle", e.rtl && t.align === "left" && (t.align = "right");
		let r = t.paras.every((e) => e.bullet), i = t.fit || (r ? "bullets" : t.role), a = $s(t, t.maxSize ?? Math.max(10, Math.min(r || t.role === "sub" ? 24 : 32, n * (r || t.role === "sub" ? .075 : .1))));
		u.set(i, Math.min(u.get(i) ?? Infinity, a)), t.fitKey = i;
	}
	for (let t of l) if (t.paras?.length && (t.fontSize = u.get(t.fitKey), t.textBox = Zs(t), t.lines = Xs(t.paras, t.textBox, t.fontSize, t.align, t.valign).lines, e.rtl)) for (let e of t.lines) e.bulletX != null && (e.anchor = "end", e.x = t.textBox.x + t.textBox.w - e.indent, e.bulletX = t.textBox.x + t.textBox.w - (e.bulletX - t.textBox.x));
	return {
		shapes: l,
		shown: o.length,
		hidden: a.length - o.length,
		colorPlaces: 1 + Math.max(0, ...l.map((e) => e.ci ?? 0))
	};
}
function tc(e, t) {
	let n = {
		...e,
		x: t - e.x - e.w
	};
	return e.text && (n.text = {
		...e.text,
		x: t - e.text.x - e.text.w
	}), e.points && (n.points = e.points.map(([e, n]) => [t - e, n])), e.rot && (n.rot = -e.rot), e.kind === "rightArrow" ? n.kind = "leftArrow" : e.kind === "leftArrow" ? n.kind = "rightArrow" : ys.has(e.kind) && (n.flipH = !e.flipH), (e.kind === "sector" || e.kind === "arcArrow") && (n.adj = {
		...e.adj,
		a0: 180 - e.adj.a0,
		a1: 180 - e.adj.a1
	}), n;
}
function nc(e) {
	return e.kind === "line" ? e.points.map((t, n) => [
		n ? "L" : "M",
		t[0] - e.x,
		t[1] - e.y
	]) : vs(e.kind, e.w, e.h, e.adj || {});
}
//#endregion
//#region src/core/chart-special.js
var rc = /* @__PURE__ */ new Set(["treemap", "sunburst"]);
function ic(e) {
	let t = [], n = [];
	for (let r of e) {
		let e = r.map((e) => e == null ? "" : String(e).trim()), i = -1;
		e.forEach((e, t) => {
			e && (i = t);
		});
		let a = [];
		for (let t = 0; t <= i; t++) a.push(e[t] || n[t] || "");
		t.push(a), a.length && (n = a);
	}
	return t;
}
function ac(e, t) {
	let n = {
		name: "",
		value: 0,
		depth: 0,
		children: [],
		rows: [],
		path: []
	};
	e.forEach((e, r) => {
		let i = t[r];
		if (!e.length || !(typeof i == "number" && Number.isFinite(i) && i > 0)) return;
		let a = n;
		for (let [t, n] of e.entries()) {
			let r = a.children.find((e) => e.name === n && !e.own);
			r || (r = {
				name: n,
				value: 0,
				depth: t + 1,
				children: [],
				rows: [],
				path: e.slice(0, t + 1),
				parent: a
			}, a.children.push(r)), r.value += i, a = r;
		}
		a.rows.push(r), a.ownValue = (a.ownValue || 0) + i;
	}), n.value = n.children.reduce((e, t) => e + t.value, 0);
	let r = (e) => {
		e.children.length && e.ownValue && e.children.push({
			name: e.name,
			value: e.ownValue,
			depth: e.depth + 1,
			children: [],
			rows: e.rows,
			path: [...e.path, e.name],
			parent: e,
			own: !0
		}), e.children.sort((e, t) => t.value - e.value), e.children.forEach(r);
	};
	return r(n), n;
}
function oc(e) {
	let t = [], n = (e) => {
		for (let r of e.children) t.push(r), n(r);
	};
	return n(e), t;
}
var sc = (e) => Math.max(0, ...oc(e).map((e) => e.depth));
function cc(e) {
	let t = e;
	for (; t.parent && t.parent.depth > 0;) t = t.parent;
	return t;
}
function lc(e, t) {
	let n = Array(e.length), r = e.reduce((e, t) => e + Math.max(0, t), 0);
	if (!r || t.w <= 0 || t.h <= 0) return e.map(() => ({
		x: t.x,
		y: t.y,
		w: 0,
		h: 0
	}));
	let i = t.w * t.h / r, a = e.map((e, t) => ({
		i: t,
		area: Math.max(0, e) * i
	})), { x: o, y: s, w: c, h: l } = t, u = (e, t) => {
		let n = e.reduce((e, t) => e + t.area, 0);
		if (!n) return Infinity;
		let r = 0, i = Infinity;
		for (let t of e) r = Math.max(r, t.area), i = Math.min(i, t.area);
		return Math.max(t * t * r / (n * n), n * n / (t * t * Math.max(i, 1e-12)));
	}, d = (e) => {
		let t = e.reduce((e, t) => e + t.area, 0);
		if (c >= l) {
			let r = l ? t / l : 0, i = s;
			for (let t of e) {
				let e = r ? t.area / r : 0;
				n[t.i] = {
					x: o,
					y: i,
					w: r,
					h: e
				}, i += e;
			}
			o += r, c -= r;
		} else {
			let r = c ? t / c : 0, i = o;
			for (let t of e) {
				let e = r ? t.area / r : 0;
				n[t.i] = {
					x: i,
					y: s,
					w: e,
					h: r
				}, i += e;
			}
			s += r, l -= r;
		}
	}, f = [];
	for (let e of a) {
		let t = Math.min(c, l);
		!f.length || u([...f, e], t) <= u(f, t) ? f.push(e) : (d(f), f = [e]);
	}
	return f.length && d(f), n;
}
function uc(e, t, { labels: n = "overlapping", bannerHeight: r = 16, gap: i = 1 } = {}) {
	let a = [], o = (e, t) => {
		let s = e.children;
		if (!s.length) return;
		let c = lc(s.map((e) => e.value), t);
		s.forEach((e, t) => {
			let s = c[t], l = {
				x: s.x + i / 2,
				y: s.y + i / 2,
				w: Math.max(0, s.w - i),
				h: Math.max(0, s.h - i)
			}, u = n === "banner" && e.children.length && l.h > r * 2 ? r : 0;
			a.push({
				node: e,
				...l,
				header: u
			}), e.children.length && o(e, {
				x: l.x,
				y: l.y + u,
				w: l.w,
				h: Math.max(0, l.h - u)
			});
		});
	};
	return o(e, t), a;
}
function dc(e) {
	let t = [], n = (e, r, i) => {
		let a = r, o = e.children.reduce((e, t) => e + t.value, 0) || 1;
		for (let s of e.children) {
			let e = (i - r) * s.value / o;
			t.push({
				node: s,
				depth: s.depth,
				a0: a,
				a1: a + e
			}), n(s, a, a + e), a += e;
		}
	};
	return n(e, 0, Math.PI * 2), t;
}
function fc(e, t, n = "exclusive") {
	let r = e.length;
	if (!r) return null;
	let i = n === "inclusive" ? (r - 1) * t + 1 : (r + 1) * t, a = Math.min(r, Math.max(1, i)), o = Math.floor(a), s = a - o;
	return o >= r ? e[r - 1] : e[o - 1] + s * (e[o] - e[o - 1]);
}
function pc(e, t = "exclusive") {
	let n = e.filter((e) => typeof e == "number" && Number.isFinite(e)).sort((e, t) => e - t);
	if (!n.length) return null;
	let r = fc(n, .25, t), i = fc(n, .5, t), a = fc(n, .75, t), o = a - r, s = r - 1.5 * o, c = a + 1.5 * o, l = n.filter((e) => e >= s && e <= c), u = 0;
	for (let e of n) u += e;
	return {
		n: n.length,
		min: n[0],
		max: n[n.length - 1],
		q1: r,
		median: i,
		q3: a,
		mean: u / n.length,
		low: l.length ? Math.min(l[0], r) : r,
		high: l.length ? Math.max(l[l.length - 1], a) : a,
		outliers: n.filter((e) => e < s || e > c),
		inner: l
	};
}
function mc(e) {
	let t = e.sourceLayout ? e.sourceLayout.categoryLine != null : e.series.some((e) => e.categories?.some((e, t) => e !== String(t + 1))), n = [], r = /* @__PURE__ */ new Map(), i = e.categories.map((e) => {
		let i = t ? String(e ?? "") : "";
		return r.has(i) || (r.set(i, n.length), n.push(i)), r.get(i);
	});
	return {
		categories: n,
		series: e.series.map((e) => {
			let t = n.map(() => []);
			return e.values.forEach((e, n) => {
				typeof e == "number" && Number.isFinite(e) && i[n] != null && t[i[n]].push(e);
			}), {
				name: e.name,
				style: e.style,
				groups: t
			};
		})
	};
}
var hc = Object.freeze({
	hlc: [
		"high",
		"low",
		"close"
	],
	ohlc: [
		"open",
		"high",
		"low",
		"close"
	],
	vhlc: [
		"volume",
		"high",
		"low",
		"close"
	],
	vohlc: [
		"volume",
		"open",
		"high",
		"low",
		"close"
	]
}), gc = {
	volume: "Volume",
	open: "Open",
	high: "High",
	low: "Low",
	close: "Close"
};
function _c(e, t = "hlc") {
	let n = hc[t] || hc.hlc;
	if (e.series.length < n.length) return { missing: n.map((e) => gc[e]) };
	let r = {
		kind: t,
		categories: e.categories,
		names: {},
		styles: {}
	};
	return n.forEach((t, n) => {
		let i = e.series[n];
		r[t] = i.values, r.names[t] = i.name, r.styles[t] = i.style ?? e.valueStyle ?? null;
	}), r;
}
function vc(e) {
	let t = e.categories.length;
	return {
		rows: t,
		cols: e.series.length,
		z: Array.from({ length: t }, (t, n) => e.series.map((e) => Number.isFinite(e.values[n]) ? e.values[n] : null)),
		rowNames: e.categories,
		colNames: e.series.map((e) => e.name)
	};
}
function yc(e, t, { min: n = null, max: r = null, step: i = null, niceScale: a, limit: o = 24 } = {}) {
	let s = a(n ?? e, r ?? t, 6);
	n != null && (s.min = n), r != null && (s.max = r), i > 0 && (s.step = i), (!(s.max > s.min) || !(s.step > 0)) && (s = {
		min: Number.isFinite(e) ? e : 0,
		max: (Number.isFinite(e) ? e : 0) + 1,
		step: 1
	}), (s.max - s.min) / s.step > o && (s.step = (s.max - s.min) / o);
	let c = [];
	for (let e = 0; s.min + e * s.step < s.max - s.step * 1e-9 && e < o; e++) c.push({
		lo: s.min + e * s.step,
		hi: Math.min(s.max, s.min + (e + 1) * s.step)
	});
	return {
		...s,
		bands: c
	};
}
function bc(e) {
	let t = [];
	for (let n = 0; n + 1 < e.rows; n++) for (let r = 0; r + 1 < e.cols; r++) {
		let i = (t, n) => e.z[t][n] == null ? null : [
			t,
			n,
			e.z[t][n]
		], a = i(n, r), o = i(n, r + 1), s = i(n + 1, r), c = i(n + 1, r + 1);
		a && o && c && t.push([
			a,
			o,
			c
		]), a && c && s && t.push([
			a,
			c,
			s
		]), !a && o && s && c && t.push([
			o,
			c,
			s
		]), !c && a && o && s && t.push([
			a,
			o,
			s
		]);
	}
	return t;
}
function xc(e, t, n) {
	let r = (e) => n === "above" ? e[2] >= t : e[2] <= t, i = [];
	for (let n = 0; n < e.length; n++) {
		let a = e[n], o = e[(n + 1) % e.length], s = r(a), c = r(o);
		if (s && i.push(a), s !== c && o[2] !== a[2]) {
			let e = (t - a[2]) / (o[2] - a[2]);
			i.push([
				a[0] + e * (o[0] - a[0]),
				a[1] + e * (o[1] - a[1]),
				t
			]);
		}
	}
	return i;
}
function Sc(e, t, n) {
	let r = xc(e, t, "above");
	return r.length < 3 ? null : (r = xc(r, n, "below"), r.length >= 3 ? r : null);
}
function Cc(e, t) {
	let n = [];
	for (let r = 0; r < 3; r++) {
		let i = e[r], a = e[(r + 1) % 3];
		if ((i[2] - t) * (a[2] - t) < 0 || i[2] === t && a[2] !== t) {
			let e = (t - i[2]) / (a[2] - i[2]);
			n.push([i[0] + e * (a[0] - i[0]), i[1] + e * (a[1] - i[1])]);
		}
	}
	return n.length >= 2 ? [n[0], n[1]] : null;
}
//#endregion
//#region src/core/charts.js
var wc = [
	"auto",
	"circle",
	"dash",
	"diamond",
	"dot",
	"none",
	"plus",
	"square",
	"star",
	"triangle",
	"x"
], Tc = Object.freeze({
	solid: [],
	dot: [1, 3],
	dash: [4, 3],
	lgDash: [8, 3],
	dashDot: [
		4,
		3,
		1,
		3
	],
	lgDashDot: [
		8,
		3,
		1,
		3
	],
	lgDashDotDot: [
		8,
		3,
		1,
		3,
		1,
		3
	],
	sysDash: [3, 1],
	sysDot: [1, 1],
	sysDashDot: [
		3,
		1,
		1,
		1
	],
	sysDashDotDot: [
		3,
		1,
		1,
		1,
		1,
		1
	]
}), Ec = Object.freeze({
	hundreds: 100,
	thousands: 1e3,
	tenThousands: 1e4,
	hundredThousands: 1e5,
	millions: 1e6,
	tenMillions: 1e7,
	hundredMillions: 1e8,
	billions: 1e9,
	trillions: 0xe8d4a51000
}), Dc = [
	["column", "Column"],
	["bar", "Bar"],
	["line", "Line"],
	["area", "Area"],
	["pie", "Pie"],
	["donut", "Donut"],
	["scatter", "Scatter"],
	["combo", "Combo"],
	["histogram", "Histogram"],
	["waterfall", "Waterfall"],
	["radar", "Radar"],
	["bubble", "Bubble"],
	["treemap", "Treemap"],
	["sunburst", "Sunburst"],
	["boxWhisker", "Box & Whisker"],
	["funnel", "Funnel"],
	["stock", "Stock"],
	["surface", "Surface"]
];
function Oc(e) {
	return Math.min(500, 25 * Math.max(1, e));
}
var kc = 4e3, Ac = 32767;
function jc(e, t, n) {
	if (!n.textRef) return n.text;
	let r = e.rangeFromText(t, n.textRef), i = "#REF!";
	return r && (i = e.getDisplay(r.sheetId, r.range.r1, r.range.c1)), `${n.textPrefix || ""}${i}${n.textSuffix || ""}`;
}
function Mc(e, t, n) {
	return Object.fromEntries([
		"title",
		"xTitle",
		"yTitle",
		"y2Title"
	].filter((e) => n[`${e}Ref`]).map((r) => {
		let i = e.rangeFromText(t, n[`${r}Ref`]);
		return [r, qi(e, t, n, r, n[`${r}Ref`], i ? e.getDisplay(i.sheetId, i.range.r1, i.range.c1) : "#REF!")];
	}));
}
function Nc(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	if (Pc.test(e.outline || "")) {
		t.outline = e.outline.toLowerCase();
		let n = Number(e.outlineWidth);
		t.outlineWidth = Number.isFinite(n) && n > 0 && n <= 10 ? n : 1;
	}
	return Pc.test(e.shadow || "") && (t.shadow = e.shadow.toLowerCase()), Pc.test(e.glow || "") && (t.glow = e.glow.toLowerCase()), Object.keys(t).length ? t : null;
}
var Pc = /^#[0-9a-f]{6}$/i;
function Fc(e) {
	let t = e && typeof e == "object" ? e : {}, n = Number(t.size);
	return {
		size: Number.isFinite(n) && n >= 6 && n <= 400 ? n : 13,
		...typeof t.font == "string" && ut(tt(t.font), { literal: !0 }) ? { font: ut(tt(t.font), { literal: !0 }) } : {},
		...Array.isArray(t.padding) && t.padding.length === 4 && t.padding.every((e) => Number.isFinite(e) && e >= 0 && e <= 1e3) ? { padding: [...t.padding] } : {},
		bold: !!t.bold,
		italic: !!t.italic,
		color: typeof t.color == "string" && Pc.test(t.color) ? t.color.toLowerCase() : null,
		bg: typeof t.bg == "string" && /^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(t.bg) ? t.bg.toLowerCase() : null,
		align: [
			"left",
			"center",
			"right"
		].includes(t.align) ? t.align : "left",
		valign: [
			"top",
			"middle",
			"bottom"
		].includes(t.valign) ? t.valign : "top",
		border: t.border !== !1,
		...Nc(t.effects) ? { effects: Nc(t.effects) } : {},
		...[
			1,
			2,
			3
		].includes(t.effectRef) ? { effectRef: t.effectRef } : {}
	};
}
function Ic(e) {
	let t = Lc(e);
	if (!t) return null;
	let n = typeof e.name == "string" ? e.name.trim().slice(0, 255) : "";
	return n ? t.name = n : delete t.name, e.hidden === !0 ? t.hidden = !0 : t.type !== "slicer" && delete t.hidden, typeof e.group == "string" && /^[\w{}-]{1,64}$/.test(e.group) ? t.group = e.group : delete t.group, t.type === "text" && (Number.isFinite(e.rotation) && e.rotation % 360 && (t.rotation = (e.rotation % 360 + 360) % 360), e.flipH === !0 && (t.flipH = !0), e.flipV === !0 && (t.flipV = !0)), t;
}
function Lc(e) {
	if (!e || !e.anchor) return null;
	if (e.type === "scroll") return Zi(e);
	if (e.type === "slicer") return Ca(e);
	if (e.type === "timeline") return ga(e);
	let t = (e, t) => Number.isFinite(Number(e)) ? Number(e) : t, n = (e.anchorMode !== "absolute" || e.cellAnchor?.editAs === "absolute") && fi(e.cellAnchor), r = {
		...n ? { cellAnchor: n } : {},
		...Ha(e.drawingKey) ? { drawingKey: e.drawingKey } : {},
		...e.anchorMode === "absolute" ? { anchorMode: "absolute" } : {},
		...e.decorative === !0 ? { decorative: !0 } : {},
		...typeof e.description == "string" && e.description ? { description: e.description.slice(0, Ac) } : {},
		...typeof e.hyperlink == "string" && e.hyperlink && e.hyperlink.length <= 32767 ? {
			hyperlink: e.hyperlink,
			...typeof e.hyperlinkTooltip == "string" ? { hyperlinkTooltip: e.hyperlinkTooltip.slice(0, 1024) } : {}
		} : {}
	};
	if (e.type === "image") {
		if (typeof e.src != "string" || !/^data:image\/[a-z0-9.+-]+;base64,/i.test(e.src)) return null;
		let n = {
			r: Math.max(0, t(e.anchor.r, 0) | 0),
			c: Math.max(0, t(e.anchor.c, 0) | 0)
		}, i = e.drawingShape && Ga(e.nativeDrawing);
		return {
			id: e.id,
			type: "image",
			...r,
			src: e.src,
			...er(e.srcRect) ? { srcRect: er(e.srcRect) } : {},
			...er(e.fillRect) ? { fillRect: er(e.fillRect) } : {},
			...typeof e.nativeSrc == "string" && e.nativeSrc.length <= 224e5 && e.nativeSrc.startsWith("data:image/x-emf;base64,") && e.src.startsWith("data:image/svg+xml;base64,") ? { nativeSrc: e.nativeSrc } : {},
			range: {
				r1: n.r,
				c1: n.c,
				r2: n.r,
				c2: n.c
			},
			title: typeof e.title == "string" ? e.title.slice(0, 200) : "",
			anchor: n,
			dx: t(e.dx, 0),
			dy: t(e.dy, 0),
			w: Math.max(e.drawingShape ? 1 / 9525 : e.nativeSize ? 1 : 24, t(e.w, 240)),
			h: Math.max(e.drawingShape ? 1 / 9525 : e.nativeSize ? 1 : 24, t(e.h, 160)),
			...e.drawingShape ? { drawingShape: !0 } : {},
			...i ? { nativeDrawing: i } : {},
			...e.nativeSize ? { nativeSize: !0 } : {},
			...e.flipH ? { flipH: !0 } : {},
			...e.flipV ? { flipV: !0 } : {},
			...Number.isFinite(e.rotation) && e.rotation % 360 ? { rotation: (e.rotation % 360 + 360) % 360 } : {},
			...e.border === !1 ? { border: !1 } : {},
			...Qa(e),
			...typeof e.pictureRef == "string" && e.pictureRef.trim() && e.pictureRef.length <= 8192 ? { pictureRef: e.pictureRef.trim().replace(/^=/, "") } : {}
		};
	}
	if (e.type === "smartart") {
		let n = {
			r: Math.max(0, t(e.anchor.r, 0) | 0),
			c: Math.max(0, t(e.anchor.c, 0) | 0)
		}, i = e.nativeSize ? 1 : 60;
		return {
			id: e.id,
			type: "smartart",
			...r,
			...Es(e),
			...e.nativeSize ? { nativeSize: !0 } : {},
			range: {
				r1: n.r,
				c1: n.c,
				r2: n.r,
				c2: n.c
			},
			title: typeof e.title == "string" ? e.title.slice(0, 200) : "",
			anchor: n,
			dx: t(e.dx, 0),
			dy: t(e.dy, 0),
			w: Math.max(i, t(e.w, 480)),
			h: Math.max(i, t(e.h, 300))
		};
	}
	if (e.type === "text") {
		let n = {
			r: Math.max(0, t(e.anchor.r, 0) | 0),
			c: Math.max(0, t(e.anchor.c, 0) | 0)
		}, i = typeof e.text == "string" ? e.text.slice(0, kc) : "", a = Fc(e.style), o = e.nativeSize || !i.trim() && a.bg && !a.border ? 1 : 40;
		return {
			id: e.id,
			type: "text",
			...r,
			text: i,
			...typeof e.equation == "string" && e.equation.trim() ? { equation: e.equation.slice(0, kc) } : {},
			...e.nativeSize ? { nativeSize: !0 } : {},
			...typeof e.textRef == "string" && e.textRef.length <= 8192 ? {
				textRef: e.textRef,
				textPrefix: typeof e.textPrefix == "string" ? e.textPrefix.slice(0, kc) : "",
				textSuffix: typeof e.textSuffix == "string" ? e.textSuffix.slice(0, kc) : ""
			} : {},
			style: a,
			range: {
				r1: n.r,
				c1: n.c,
				r2: n.r,
				c2: n.c
			},
			title: "",
			anchor: n,
			dx: t(e.dx, 0),
			dy: t(e.dy, 0),
			w: Math.max(o, t(e.w, 220)),
			h: Math.max(o, t(e.h, 80))
		};
	}
	if (!e.range || !["r1", "r2"].every((t) => Number.isInteger(e.range[t]) && e.range[t] >= 0 && e.range[t] <= 1048575) || !["c1", "c2"].every((t) => Number.isInteger(e.range[t]) && e.range[t] >= 0 && e.range[t] <= 16383)) return null;
	let i = Dc.some(([t]) => t === e.type) ? e.type : "column", a = Wi(e.linkedText);
	return {
		id: e.id,
		type: i,
		...r,
		range: N(e.range),
		...typeof e.description == "string" ? { description: e.description.slice(0, Ac) } : {},
		title: typeof e.title == "string" ? e.title.slice(0, 200) : "",
		anchor: {
			r: Math.max(0, t(e.anchor.r, 0) | 0),
			c: Math.max(0, t(e.anchor.c, 0) | 0)
		},
		dx: t(e.dx, 0),
		dy: t(e.dy, 0),
		w: Math.max(n ? 0 : 160, t(e.w, 480)),
		h: Math.max(n ? 0 : e.appearance ? 24 : 120, t(e.h, 300)),
		seriesIn: e.seriesIn === "cols" || e.seriesIn === "rows" ? e.seriesIn : "auto",
		headers: e.headers === !0 || e.headers === !1 ? e.headers : "auto",
		legend: e.legend !== !1,
		stacked: !!e.stacked,
		stack100: !!e.stack100,
		trendline: !!e.trendline,
		labels: !!e.labels,
		xTitle: typeof e.xTitle == "string" ? e.xTitle.slice(0, 80) : "",
		yTitle: typeof e.yTitle == "string" ? e.yTitle.slice(0, 80) : "",
		y2Title: typeof e.y2Title == "string" ? e.y2Title.slice(0, 80) : "",
		...Object.fromEntries([
			"titleRef",
			"xTitleRef",
			"yTitleRef",
			"y2TitleRef"
		].filter((t) => typeof e[t] == "string" && e[t].trim()).map((t) => [t, e[t].trim().slice(0, 8192)])),
		...e.pivotSource && typeof e.pivotSource.name == "string" && e.pivotSource.name ? { pivotSource: {
			name: e.pivotSource.name.slice(0, 32767),
			standalone: e.pivotSource.standalone === !0,
			formatId: Number.isInteger(e.pivotSource.formatId) && e.pivotSource.formatId >= 0 && e.pivotSource.formatId <= 4294967295 ? e.pivotSource.formatId : 0
		} } : {},
		...a ? { linkedText: a } : {},
		colors: Kc(e.colors),
		legendPos: e.legendPos === "top" || e.legendPos === "right" ? e.legendPos : "bottom",
		gridlines: e.gridlines !== !1,
		smooth: !!e.smooth,
		secondaryAxis: !!e.secondaryAxis,
		...i === "combo" && e.pareto && e.sourceRefs?.length === 1 ? { pareto: !0 } : {},
		yMin: Number.isFinite(e.yMin) && (!Number.isFinite(e.yMax) || e.yMin < e.yMax) ? e.yMin : null,
		yMax: Number.isFinite(e.yMax) && (!Number.isFinite(e.yMin) || e.yMin < e.yMax) ? e.yMax : null,
		bins: Number.isInteger(e.bins) && e.bins >= 2 && e.bins <= 100 ? e.bins : null,
		includeHidden: !!e.includeHidden,
		...Rc(i, e),
		...Array.isArray(e.sourceRefs) && e.sourceRefs.length ? { sourceRefs: e.sourceRefs.slice(0, 60).map((e) => ({
			...Object.fromEntries([
				"name",
				"nameRef",
				"categories",
				"values",
				"sizes",
				"labels",
				"categoryFormat",
				"valueFormat",
				"sizeFormat",
				"labelFormat",
				"categoryMode"
			].map((t) => [t, typeof e?.[t] == "string" ? e[t].slice(0, t === "name" ? 32767 : 8192) : ""])),
			...typeof e?.pivotName == "string" ? { pivotName: e.pivotName.slice(0, 32767) } : {},
			...Object.fromEntries([
				"categoryPointFormats",
				"valuePointFormats",
				"sizePointFormats",
				"labelPointFormats"
			].filter((t) => Array.isArray(e?.[t])).map((t) => [t, e[t].slice(0, 5e3).map((e) => typeof e == "string" ? e.slice(0, 8192) : null)])),
			...Object.fromEntries(["categoryDisplayCache", "labelDisplayCache"].filter((t) => Array.isArray(e?.[t])).map((t) => [t, e[t].slice(0, 5e3).map((e) => e && Number.isFinite(e.value) && typeof e.source == "string" && e.source.length <= 65536 && typeof e.text == "string" ? {
				value: e.value,
				source: e.source,
				text: e.text.slice(0, 32767)
			} : null)])),
			...e?.literal && typeof e.literal == "object" ? { literal: Object.fromEntries([
				"categories",
				"values",
				"sizes"
			].filter((t) => Array.isArray(e.literal[t])).map((t) => [t, e.literal[t].slice(0, 5e3).map((e) => Number.isFinite(e) ? e : t === "categories" && typeof e == "string" ? e.slice(0, 512) : null)])) } : {}
		})) } : {},
		...e.appearance ? { appearance: zc(e.appearance) } : {}
	};
}
function Rc(e, t) {
	let n = {}, r = (e, t, n) => Number.isFinite(e) && e >= t && e <= n;
	if ((e === "pie" || e === "donut") && r(t.explosion, 0, 400) && t.explosion > 0 && (n.explosion = t.explosion), e === "pie" && t.ofPie && typeof t.ofPie == "object") {
		let e = t.ofPie;
		n.ofPie = {
			kind: e.kind === "bar" ? "bar" : "pie",
			split: Number.isInteger(e.split) && e.split >= 1 && e.split <= 1e3 ? e.split : 3,
			secondSize: r(e.secondSize, 5, 200) ? e.secondSize : 75,
			gap: r(e.gap, 0, 500) ? e.gap : 100
		};
	}
	if (e === "boxWhisker") {
		let e = t.box && typeof t.box == "object" ? t.box : {};
		n.box = {
			quartiles: e.quartiles === "inclusive" ? "inclusive" : "exclusive",
			meanMarkers: e.meanMarkers !== !1,
			meanLine: !!e.meanLine,
			innerPoints: !!e.innerPoints,
			outliers: e.outliers !== !1,
			gapWidth: r(e.gapWidth, 0, 500) ? e.gapWidth : 100
		};
	}
	return e === "treemap" && (n.treemapLabels = ["banner", "none"].includes(t.treemapLabels) ? t.treemapLabels : "overlapping"), e === "stock" && (n.stock = Object.hasOwn(hc, t.stock) ? t.stock : "hlc"), e === "surface" && (n.surfaceView = [
		"wireframe3d",
		"contour",
		"wireframeContour"
	].includes(t.surfaceView) ? t.surfaceView : "surface3d"), n;
}
function zc(e) {
	let t = Array.isArray(e.seriesTypes) && e.seriesTypes.length > 0 && e.seriesTypes.every((e) => [
		"area",
		"column",
		"line",
		"scatter"
	].includes(e)), n = (e) => (Number.isFinite(e?.markerSize) ? e.markerSize : 5) * (e?.markerSizeUnit === "pt" ? 1 : e?.markerSizeUnit === "px" || t ? 3 / 4 : 1), r = (e) => typeof e == "string" && Pc.test(e) ? e.toLowerCase() : null, i = (e, t, n, r) => Number.isFinite(e) ? Math.max(t, Math.min(n, e)) : r, a = (e) => Number.isFinite(e) && e >= -2147483648 / 6e4 && e <= 2147483647 / 6e4 ? e : 0, o = (e) => ({
		font: ut(tt(e?.font), { literal: !0 }) || "arial",
		size: i(e?.size, 6, 96, 16),
		color: r(e?.color) || "#000000",
		...e?.bold ? { bold: !0 } : {},
		...e?.italic ? { italic: !0 } : {}
	}), s = (e) => [
		"ctr",
		"t",
		"b",
		"l",
		"r"
	].includes(e) ? e : null, c = (e) => e && Number.isFinite(e.x) && Number.isFinite(e.y) ? {
		x: i(e.x, 0, 1, 0),
		y: i(e.y, 0, 1, 0),
		w: i(e.w, .01, 1, null),
		h: i(e.h, .01, 1, null)
	} : null, l = (e) => (Array.isArray(e) ? e : []).slice(0, 5e3).filter((e) => Number.isInteger(e?.index) && e.index >= 0 && e.index < 5e3), u = (e) => e === "none" ? "none" : r(e), d = (e) => e === "none" ? "none" : typeof e == "string" && /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(e) ? e.toLowerCase() : null, f = (e, t) => {
		let n = Object.fromEntries((t ? ["w", "h"] : [
			"x",
			"y",
			"w",
			"h"
		]).filter((t) => Number.isFinite(e?.extensionLayout?.[t])).map((t) => [t, e.extensionLayout[t]]));
		return Object.keys(n).length ? { extensionLayout: n } : {};
	}, p = (e, t = !1) => ({
		style: o(e?.style),
		category: !!e?.category,
		value: !!e?.value,
		percent: !!e?.percent,
		series: !!e?.series,
		hidden: !!e?.hidden,
		leaderLines: !!e?.leaderLines,
		position: [
			"ctr",
			"inEnd",
			"outEnd",
			"bestFit"
		].includes(e?.position) ? e.position : "bestFit",
		separator: typeof e?.separator == "string" ? e.separator.slice(0, 100) : ", ",
		numberFormat: typeof e?.numberFormat == "string" ? e.numberFormat.slice(0, 512) : "",
		...f(e, t),
		...Array.isArray(e?.content) ? { content: e.content.slice(0, 100).filter((e) => [
			"text",
			"category",
			"value",
			"percent",
			"series"
		].includes(e?.kind)).map((e) => ({
			kind: e.kind,
			...e.kind === "text" ? { text: typeof e.text == "string" ? e.text.slice(0, 1e3) : "" } : {}
		})) } : {}
	}), m = (e) => e && Array.isArray(e.stops) ? {
		angle: i(e.angle, 0, 360, 90),
		...typeof e.scaled == "boolean" ? { scaled: e.scaled } : {},
		stops: e.stops.slice(0, 32).filter((e) => Number.isFinite(e?.offset) && r(e?.color)).map((e) => ({
			offset: i(e.offset, 0, 1, 0),
			color: r(e.color),
			opacity: i(e.opacity, 0, 1, 1)
		})).sort((e, t) => e.offset - t.offset)
	} : null, h = (e) => ({
		width: i(e?.width, .25, 20, 2),
		...typeof e?.smooth == "boolean" ? { smooth: e.smooth } : {},
		...e?.visible === !1 ? { visible: !1 } : {},
		...r(e?.color) ? { color: r(e.color) } : {},
		...Object.hasOwn(Tc, e?.dash) && e.dash !== "solid" ? { dash: e.dash } : {},
		...wc.includes(e?.markerSymbol) ? { markerSymbol: e.markerSymbol } : {},
		marker: e?.marker !== !1,
		markerSize: i(n(e), 2, 72, 5),
		markerSizeUnit: "pt",
		markerFill: d(e?.markerFill),
		markerStroke: d(e?.markerStroke)
	});
	return {
		...e.radar && typeof e.radar == "object" ? { radar: {
			style: [
				"standard",
				"marker",
				"filled"
			].includes(e.radar.style) ? e.radar.style : "standard",
			blanks: [
				"gap",
				"span",
				"zero"
			].includes(e.radar.blanks) ? e.radar.blanks : "gap",
			series: (Array.isArray(e.radar.series) ? e.radar.series : []).slice(0, 60).map((e) => ({
				fill: d(e?.fill),
				gradient: m(e?.gradient),
				stroke: d(e?.stroke),
				dash: Object.hasOwn(Tc, e?.dash) ? e.dash : null,
				markerSymbol: wc.includes(e?.markerSymbol) ? e.markerSymbol : "circle"
			}))
		} } : {},
		...e.textStyle && typeof e.textStyle == "object" ? { textStyle: o(e.textStyle) } : {},
		...typeof e.roundedCorners == "boolean" ? { roundedCorners: e.roundedCorners } : {},
		...e.excelLayout === !0 ? { excelLayout: !0 } : {},
		...d(e.borderColor) ? { borderColor: d(e.borderColor) } : {},
		...Number.isFinite(e.borderWidth) ? { borderWidth: i(e.borderWidth, 0, 20, 1) } : {},
		...e.lineDefault && typeof e.lineDefault == "object" ? { lineDefault: h(e.lineDefault) } : {},
		...[
			"gap",
			"zero",
			"span"
		].includes(e.blanks) ? { blanks: e.blanks } : {},
		...Object.fromEntries(["titleBox", "legendBox"].filter((t) => e[t] && typeof e[t] == "object").map((t) => [t, {
			fill: u(e[t].fill),
			stroke: u(e[t].stroke)
		}])),
		...e.effects && typeof e.effects == "object" ? { effects: Object.fromEntries(Object.entries(e.effects).slice(0, 200).filter(([e, t]) => /^(chartArea|plotArea|title|legend|series:\d{1,2})$/.test(e) && t && typeof t == "object").map(([e, t]) => [e, {
			shadow: t.shadow === !0,
			glow: r(t.glow)
		}]).filter(([, e]) => e.shadow || e.glow)) } : {},
		background: e.background === "none" ? "none" : r(e.background) || "#ffffff",
		border: e.border !== !1,
		plot: c(e.plot),
		title: c(e.title),
		legend: c(e.legend),
		...Object.fromEntries([
			"xUnits",
			"yUnits",
			"y2Units"
		].flatMap((t) => {
			let n = e[t], r = Object.hasOwn(Ec, n?.builtIn) ? n.builtIn : null, s = r ? Ec[r] : n?.divisor;
			return Number.isFinite(s) && s > 0 ? [[t, {
				builtIn: r,
				divisor: i(s, 1e-100, 1e100, 1),
				label: typeof n?.label == "string" ? n.label.slice(0, 512) : "",
				style: o(n?.style),
				layout: c(n?.layout),
				rotation: a(n?.rotation)
			}]] : [];
		})),
		legendPos: [
			"top",
			"right",
			"bottom"
		].includes(e.legendPos) ? e.legendPos : "bottom",
		legendHidden: (Array.isArray(e.legendHidden) ? e.legendHidden : []).slice(0, 60).filter((e) => Number.isInteger(e) && e >= 0 && e < 60),
		titleStyle: o(e.titleStyle),
		legendStyle: o(e.legendStyle),
		xStyle: o(e.xStyle),
		yStyle: o(e.yStyle),
		...e.dataTable && typeof e.dataTable == "object" ? { dataTable: {
			horizontal: !!e.dataTable.horizontal,
			vertical: !!e.dataTable.vertical,
			outline: !!e.dataTable.outline,
			keys: !!e.dataTable.keys,
			style: o(e.dataTable.style),
			fill: u(e.dataTable.fill) || "none",
			stroke: u(e.dataTable.stroke) || "#000000",
			width: i(e.dataTable.width, 0, 20, 1)
		} } : {},
		...Array.isArray(e.annotations) ? { annotations: e.annotations.slice(0, 100).filter((e) => c(e?.box)).map((e) => ({
			box: c(e.box),
			text: typeof e.text == "string" ? e.text.slice(0, 4e3) : "",
			style: o(e.style),
			align: ["center", "right"].includes(e.align) ? e.align : "left",
			fill: u(e.fill) || "none",
			stroke: u(e.stroke) || "none"
		})) } : {},
		hideXAxis: !!e.hideXAxis,
		hideYAxis: !!e.hideYAxis,
		hideY2Axis: !!e.hideY2Axis,
		reverseCategories: !!e.reverseCategories,
		valueTicks: !!e.valueTicks,
		reverseValues: e.reverseValues === !0,
		reverseSecondaryValues: e.reverseSecondaryValues === !0,
		...e.axisStyles && typeof e.axisStyles == "object" ? { axisStyles: Object.fromEntries([
			"x",
			"y",
			"y2"
		].filter((t) => e.axisStyles[t] && typeof e.axisStyles[t] == "object").map((t) => {
			let n = e.axisStyles[t];
			return [t, {
				color: d(n.color),
				width: i(n.width, 0, 100, null),
				dash: Object.hasOwn(Tc, n.dash) ? n.dash : null,
				majorTick: [
					"none",
					"in",
					"out",
					"cross"
				].includes(n.majorTick) ? n.majorTick : null,
				minorTick: [
					"none",
					"in",
					"out",
					"cross"
				].includes(n.minorTick) ? n.minorTick : null,
				minorUnit: Number.isFinite(n.minorUnit) && n.minorUnit > 0 ? n.minorUnit : null,
				minorTimeUnit: [
					"days",
					"months",
					"years"
				].includes(n.minorTimeUnit) ? n.minorTimeUnit : null,
				tickSkip: Number.isInteger(n.tickSkip) && n.tickSkip > 0 && n.tickSkip <= 4294967295 ? n.tickSkip : null
			}];
		})) } : {},
		...Object.fromEntries(["xGridlines", "y2Gridlines"].filter((t) => typeof e[t] == "boolean").map((t) => [t, e[t]])),
		...e.gridlineStyles && typeof e.gridlineStyles == "object" ? { gridlineStyles: Object.fromEntries([
			"x",
			"y",
			"y2"
		].filter((t) => e.gridlineStyles[t] && typeof e.gridlineStyles[t] == "object").map((t) => [t, {
			color: d(e.gridlineStyles[t].color),
			width: i(e.gridlineStyles[t].width, 0, 100, null)
		}])) } : {},
		yPosition: [
			"l",
			"r",
			"t",
			"b"
		].includes(e.yPosition) ? e.yPosition : null,
		...e.axisCrossings && typeof e.axisCrossings == "object" ? { axisCrossings: Object.fromEntries([
			"x",
			"y",
			"y2"
		].filter((t) => Number.isFinite(e.axisCrossings[t]) || [
			"autoZero",
			"min",
			"max"
		].includes(e.axisCrossings[t])).map((t) => [t, e.axisCrossings[t]])) } : {},
		xLabelPosition: [
			"high",
			"low",
			"none"
		].includes(e.xLabelPosition) ? e.xLabelPosition : "nextTo",
		yLabelPosition: [
			"high",
			"low",
			"none"
		].includes(e.yLabelPosition) ? e.yLabelPosition : "nextTo",
		y2LabelPosition: [
			"high",
			"low",
			"none"
		].includes(e.y2LabelPosition) ? e.y2LabelPosition : "nextTo",
		plotFill: d(e.plotFill) || "none",
		plotStroke: d(e.plotStroke),
		plotStrokeWidth: i(e.plotStrokeWidth, 0, 100, null),
		plotStrokeDash: Object.hasOwn(Tc, e.plotStrokeDash) ? e.plotStrokeDash : null,
		pointColors: (Array.isArray(e.pointColors) ? e.pointColors : []).slice(0, 60).map((e) => (Array.isArray(e) ? e : []).slice(0, 5e3).filter((e) => Number.isInteger(e?.index) && e.index >= 0 && e.index < 5e3 && (r(e.color) || e.color === "none")).map((e) => ({
			index: e.index,
			color: r(e.color) || "none"
		}))),
		...Array.isArray(e.bars) ? { bars: e.bars.slice(0, 60).map((e) => e && typeof e == "object" ? {
			...typeof e.invertIfNegative == "boolean" ? { invertIfNegative: e.invertIfNegative } : {},
			...e.gradient ? { gradient: m({
				...e.gradient,
				scaled: e.gradient.scaled === !0
			}) } : {},
			negativeColor: r(e.negativeColor),
			stroke: u(e.stroke),
			strokeWidth: i(e.strokeWidth, 0, 100, null),
			strokeDash: Object.hasOwn(Tc, e.strokeDash) ? e.strokeDash : null,
			points: l(e.points).map((e) => ({
				index: e.index,
				...e.shape === !0 ? { shape: !0 } : {},
				...e.gradient ? { gradient: m({
					...e.gradient,
					scaled: e.gradient.scaled === !0
				}) } : {},
				...typeof e.invertIfNegative == "boolean" ? { invertIfNegative: e.invertIfNegative } : {},
				stroke: u(e.stroke),
				strokeWidth: i(e.strokeWidth, 0, 100, null),
				strokeDash: Object.hasOwn(Tc, e.strokeDash) ? e.strokeDash : null
			}))
		} : null) } : {},
		...e.pie && typeof e.pie == "object" ? { pie: {
			holeSize: i(e.pie.holeSize, 10, 90, 50),
			firstSliceAngle: i(e.pie.firstSliceAngle, 0, 360, 0),
			color: u(e.pie.color),
			varyColors: e.pie.varyColors !== !1,
			stroke: u(e.pie.stroke),
			strokeWidth: i(e.pie.strokeWidth, 0, 20, 1),
			points: l(e.pie.points).map((e) => ({
				index: e.index,
				stroke: u(e.stroke),
				strokeWidth: i(e.strokeWidth, 0, 20, null)
			})),
			labels: {
				...p(e.pie.labels),
				points: l(e.pie.labels?.points).map((e) => ({
					...p(e, !0),
					index: e.index,
					dx: i(e.dx, -1, 1, 0),
					dy: i(e.dy, -1, 1, 0)
				}))
			}
		} } : {},
		...e.bubble && typeof e.bubble == "object" ? { bubble: {
			scale: i(e.bubble.scale, 0, 300, 100),
			sizeRepresents: e.bubble.sizeRepresents === "w" ? "w" : "area",
			showNegative: !!e.bubble.showNegative,
			xGrid: !!e.bubble.xGrid,
			xGridColor: r(e.bubble.xGridColor),
			yGridColor: r(e.bubble.yGridColor),
			xAxisColor: u(e.bubble.xAxisColor),
			yAxisColor: u(e.bubble.yAxisColor),
			series: (Array.isArray(e.bubble.series) ? e.bubble.series : []).slice(0, 60).map((e) => ({
				gradient: m(e?.gradient),
				stroke: u(e?.stroke) || "none",
				strokeWidth: i(e?.strokeWidth, 0, 20, 1),
				labels: {
					style: o(e?.labels?.style),
					value: !!e?.labels?.value,
					size: !!e?.labels?.size,
					category: !!e?.labels?.category,
					series: !!e?.labels?.series,
					position: s(e?.labels?.position) || "ctr",
					points: l(e?.labels?.points).map((e) => ({
						index: e.index,
						hidden: !!e.hidden
					}))
				},
				errors: (Array.isArray(e?.errors) ? e.errors : []).slice(0, 2).filter((e) => ["x", "y"].includes(e?.axis) && [
					"stdErr",
					"stdDev",
					"percentage",
					"fixedVal"
				].includes(e?.type)).map((e) => ({
					axis: e.axis,
					type: e.type,
					direction: ["plus", "minus"].includes(e.direction) ? e.direction : "both",
					value: i(e.value, 0, 1e100, 1),
					caps: e.caps !== !1,
					color: r(e.color) || "#000000",
					width: i(e.width, 0, 20, 1)
				}))
			}))
		} } : {},
		dateAxis: !!e.dateAxis,
		xStep: i(e.xStep, 1e-6, 1e6, null),
		yStep: i(e.yStep, 1e-6, 1e100, null),
		categoryBetween: e.categoryBetween == null ? !t : !!e.categoryBetween,
		xTimeUnit: ["months", "years"].includes(e.xTimeUnit) ? e.xTimeUnit : "days",
		xRotation: a(e.xRotation),
		xBaseTimeUnit: ["months", "years"].includes(e.xBaseTimeUnit) ? e.xBaseTimeUnit : "days",
		xRotationAuto: e.xRotationAuto !== !1,
		xWrap: e.xWrap === "none" ? "none" : "square",
		...Number.isInteger(e.xLabelSkip) && e.xLabelSkip >= 1 && e.xLabelSkip <= 4294967295 ? { xLabelSkip: e.xLabelSkip } : {},
		xMin: i(e.xMin, -1e100, 1e100, null),
		xMax: i(e.xMax, -1e100, 1e100, null),
		...e.xSourceLinked === !0 ? { xSourceLinked: !0 } : {},
		xFormat: typeof e.xFormat == "string" ? e.xFormat.slice(0, 512) : "",
		yFormat: typeof e.yFormat == "string" ? e.yFormat.slice(0, 512) : "",
		gapWidth: i(e.gapWidth, 0, 500, 150),
		overlap: i(e.overlap, -100, 100, 0),
		...Array.isArray(e.valueLabels) ? { valueLabels: e.valueLabels.slice(0, 60).map((e) => ({
			show: !!e?.show,
			style: o(e?.style),
			position: [
				"ctr",
				"inBase",
				"inEnd",
				"outEnd",
				"t",
				"b",
				"l",
				"r"
			].includes(e?.position) ? e.position : null,
			numberFormat: typeof e?.numberFormat == "string" ? e.numberFormat.slice(0, 512) : "",
			hidden: (Array.isArray(e?.hidden) ? e.hidden : []).filter((e) => Number.isInteger(e) && e >= 0 && e < 5e3).slice(0, 5e3),
			...Array.isArray(e?.points) ? { points: l(e.points).map((e) => ({
				index: e.index,
				...e.style && typeof e.style == "object" ? { style: {
					...e.style.font ? { font: o(e.style).font } : {},
					...Number.isFinite(e.style.size) ? { size: i(e.style.size, 6, 96, 16) } : {},
					...r(e.style.color) ? { color: r(e.style.color) } : {},
					...Object.fromEntries(["bold", "italic"].filter((t) => typeof e.style[t] == "boolean").map((t) => [t, e.style[t]]))
				} } : {},
				...Object.fromEntries(["show", "hidden"].filter((t) => typeof e[t] == "boolean").map((t) => [t, e[t]])),
				...[
					"ctr",
					"inBase",
					"inEnd",
					"outEnd"
				].includes(e.position) ? { position: e.position } : {},
				...typeof e.numberFormat == "string" ? { numberFormat: e.numberFormat.slice(0, 512) } : {}
			})) } : {}
		})) } : {},
		y2Min: i(e.y2Min, -1e100, 1e100, null),
		y2Max: i(e.y2Max, -1e100, 1e100, null),
		y2Step: i(e.y2Step, 1e-6, 1e100, null),
		y2Style: o(e.y2Style),
		y2Format: typeof e.y2Format == "string" ? e.y2Format.slice(0, 512) : "",
		...t ? {
			seriesTypes: e.seriesTypes.slice(0, 60),
			...Array.isArray(e.seriesGroups) && e.seriesGroups.length === e.seriesTypes.length ? { seriesGroups: e.seriesGroups.slice(0, 60).map((e, t) => ({
				id: Number.isInteger(e?.id) && e.id >= 0 && e.id < 60 ? e.id : t,
				grouping: [
					"standard",
					"clustered",
					"stacked",
					"percentStacked"
				].includes(e?.grouping) ? e.grouping : "standard"
			})) } : {},
			dataLabels: (Array.isArray(e.dataLabels) ? e.dataLabels : []).slice(0, 60).map((e) => ({
				style: o(e?.style),
				position: s(e?.position) || "ctr",
				...typeof e?.showRange == "boolean" ? { showRange: e.showRange } : {},
				points: (Array.isArray(e?.points) ? e.points : []).slice(0, 5e3).filter((e) => Number.isInteger(e?.index) && e.index >= 0 && e.index < 5e3).map((e) => ({
					index: e.index,
					position: s(e.position),
					hidden: !!e.hidden,
					...typeof e.showRange == "boolean" ? { showRange: e.showRange } : {},
					dx: i(e.dx, -1, 1, 0),
					dy: i(e.dy, -1, 1, 0)
				}))
			}))
		} : {},
		lines: (Array.isArray(e.lines) ? e.lines : []).slice(0, 60).map(h)
	};
}
function Bc(e, t) {
	for (let n of [
		"tableRef",
		"linkRef",
		"textRef",
		"pictureRef",
		"titleRef",
		"xTitleRef",
		"yTitleRef",
		"y2TitleRef"
	]) if (e[n]) {
		let r = t(e[n]);
		r !== e[n] && (e = {
			...e,
			[n]: r
		});
	}
	if (!e.sourceRefs) return e;
	let n = !1, r = e.sourceRefs.map((e) => {
		let r = { ...e };
		for (let i of [
			"nameRef",
			"categories",
			"values",
			"sizes",
			"labels"
		]) e[i] && (r[i] = t(e[i]), n ||= r[i] !== e[i]);
		return r;
	});
	return n ? {
		...e,
		sourceRefs: r
	} : e;
}
function Vc(e, t, n, r, i) {
	let a = Math.min(Math.max(0, n | 0), Math.max(0, t - 1)), o = r;
	for (; a < t - 1 && o >= e(a);) o -= e(a), a++;
	let s = 0;
	for (let n = a; n < t && s < o + i; n++) s += e(n);
	for (s < o + i && (o -= o + i - s); o < 0 && a > 0;) a--, o += e(a);
	return {
		index: a,
		offset: Math.max(0, o)
	};
}
function Hc(e, t = null, n = null) {
	let r = e.filter((e) => typeof e == "number" && Number.isFinite(e));
	if (!r.length) return {
		categories: [],
		counts: []
	};
	let i = Infinity, a = -Infinity;
	for (let e of r) i = Math.min(i, e), a = Math.max(a, e);
	if (i === a) return {
		categories: [fl(i, n)],
		counts: [r.length]
	};
	if (t) return Uc(r, i, a, t, n);
	let o = Math.min(30, Math.max(3, Math.ceil(Math.log2(r.length) + 1))), { step: s } = cl(i, a, o), c = Math.floor(i / s) * s, l = Math.max(1, Math.ceil((a - c) / s - 1e-9));
	if (!Number.isFinite(l) || !Number.isFinite(c) || !Number.isFinite(c + l * s) || s <= 0) return Uc(r, i, a, o, n);
	let u = Array(l).fill(0);
	for (let e of r) u[Math.min(l - 1, Math.floor((e - c) / s + 1e-9))]++;
	return {
		categories: u.map((e, t) => `${fl(c + t * s, n, s)}–${fl(c + (t + 1) * s, n, s)}`),
		counts: u
	};
}
function Uc(e, t, n, r, i = null) {
	let a = [t];
	for (let e = 1; e < r; e++) {
		let i = t * (1 - e / r) + e / r * n;
		i > a[a.length - 1] && i < n && a.push(i);
	}
	a.push(n);
	let o = Array(a.length - 1).fill(0);
	for (let t of e) {
		let e = 0, n = a.length - 1;
		for (; e + 1 < n;) {
			let r = Math.floor((e + n) / 2);
			t >= a[r] ? e = r : n = r;
		}
		o[e]++;
	}
	let s = Number.isFinite(n - t) ? (n - t) / r : null, c = null;
	if (s >= 1e-6) {
		let e = Math.min(6, Math.max(0, -Math.floor(Math.log10(s) + 1e-9)) + 1), n = Math.max(ll(s, 6), ll(t, 6));
		c = n <= e + 1 ? n : e;
	}
	let l = (e) => {
		if (c == null) return fl(e, i, s);
		let t = Math.round(e * 10 ** c) / 10 ** c;
		return fl(t, i, 10 ** -ll(t, c));
	};
	return {
		categories: o.map((e, t) => `${l(a[t])}–${l(a[t + 1])}`),
		counts: o
	};
}
function Wc(e) {
	let t = 0, n = [];
	for (let r of e) {
		let e = typeof r == "number" && Number.isFinite(r) ? r : 0;
		n.push({
			from: t,
			to: t + e,
			delta: e,
			kind: e < 0 ? "decrease" : "increase"
		}), t += e;
	}
	return n.push({
		from: 0,
		to: t,
		delta: t,
		kind: "total"
	}), n;
}
var Gc = /^#[0-9a-f]{6}$/i;
function Kc(e) {
	if (!Array.isArray(e)) return [];
	let t = e.slice(0, 50).map((e) => typeof e == "string" && (Gc.test(e.trim()) || e.trim() === "none") ? e.trim().toLowerCase() : null);
	for (; t.length && t[t.length - 1] == null;) t.pop();
	return t;
}
var qc = (e) => typeof e == "number" && Number.isFinite(e), Jc = (e) => e == null || e === "", Yc = Object.freeze({
	v: null,
	text: "",
	dateLike: !1,
	dateKind: null,
	style: null
});
function Xc(e) {
	return !!e.includeHidden || !!e.pivotSource?.name;
}
function Zc(e, t, n, r) {
	let i = (e) => {
		let n = t.map((t) => t[e]).filter((e) => !Jc(e.v));
		return n.length > 0 && n.filter((e) => !qc(e.v) || e.dateLike).length >= n.length / 2;
	}, a = 0;
	for (; a < r - 1 && i(a);) a++;
	if (!a) return null;
	let o = a;
	for (; o < r - 1 && !t.some((e) => qc(e[o].v));) o++;
	let s = t.map((e) => qc(e[o].v) ? e[o].v : null), c = n ? e[0][o] : null, l = ic(t.map((e) => e.slice(0, a).map((e) => Jc(e.v) ? "" : e.text)));
	return {
		levelCount: a,
		column: o,
		levels: l,
		categories: l.map((e) => e.at(-1) || ""),
		series: [{
			name: c && !Jc(c.v) ? c.text : "Series 1",
			values: s,
			style: sl(t, o),
			...al(t.map((e) => e[o]))
		}]
	};
}
function Qc(e, t, n) {
	let r = e.sheet(t), i = {
		categories: [],
		series: [],
		x: null,
		sizes: null,
		hasHeaders: !1,
		orientation: "cols",
		valueStyle: null,
		xStyle: null,
		sizeStyle: null
	};
	if (!r) return i;
	if ((n.titleRef || n.xTitleRef || n.yTitleRef || n.y2TitleRef) && (i.titles = Mc(e, t, n)), n.sourceRefs?.length) {
		if (rc.has(n.type)) return el(e, t, n, i);
		let r = tl(e, t, n, i);
		return n.pareto ? $c(r) : r;
	}
	let a = N(n.range), o = Math.min(a.r2, r.rows - 1), s = Math.min(a.c2, r.cols - 1);
	if (o < a.r1 || s < a.c1) return i;
	let c = Xc(n), l = e.usedRange(t), u = Math.min(o, l?.r2 ?? -1), d = Math.min(s, l?.c2 ?? -1), f = !!(e.normalStyle || r.colStyles?.size || r.rowStyles?.size || r.styleResets?.length), p = [];
	for (let e = a.c1; e <= s; e++) (c || !r.hiddenCols.has(e)) && p.push(e);
	let m = [], h = [];
	for (let n = a.r1; n <= o; n++) {
		if (!c && e.isRowHidden(t, n)) continue;
		h.push(n);
		let i = [];
		for (let a of p) {
			if (n > u || a > d) {
				i.push(Yc);
				continue;
			}
			let o = e.getValue(t, n, a), s = e.getCell(t, n, a), c = !s || s.v == null && s.f == null ? e.spillAt(t, n, a) : null, l = c ? {
				...f ? e._lineStyle(r, n, a) : null,
				...c.style,
				...s?.s
			} : (f ? e.styleAt(t, n, a) : s?.s) || null, p = lt(l, qc(o) ? o : 0);
			i.push({
				v: H(o) ? null : o,
				text: e.getDisplay(t, n, a, o),
				dateLike: !!p,
				dateKind: p,
				style: l
			});
		}
		m.push(i);
	}
	if (!m.length || !m[0].length) return i;
	let g = m.length, _ = m[0].length, v = n.type === "stock" || rc.has(n.type), y = n.seriesIn === "rows" || n.seriesIn === "cols" ? n.seriesIn : g >= _ || v ? "cols" : "rows";
	y === "rows" && (m = m[0].map((e, t) => m.map((e) => e[t])));
	let b = m.length, x = m[0].length, S;
	if (n.headers === !0 || n.headers === !1) S = n.headers;
	else {
		let e = m[0], t = e.every((e) => Jc(e.v) || !qc(e.v) || e.dateLike), n = b > 1 && e.some((e, t) => m.slice(1).some((e) => qc(e[t].v)));
		S = b > 1 && t && n;
	}
	let C = S ? m.slice(1) : m;
	if (!C.length) return {
		...i,
		hasHeaders: S,
		orientation: y
	};
	let w = y === "rows" ? h : p, T = y === "rows" ? p : h;
	if (rc.has(n.type) && x >= 2) {
		let e = Zc(m, C, S, x);
		if (e) {
			let { levelCount: t, column: n } = e;
			return {
				...i,
				categories: e.categories,
				series: e.series,
				levels: e.levels,
				hasHeaders: S,
				orientation: y,
				valueStyle: e.series[0]?.style || null,
				sourceLayout: {
					orientation: y,
					categoryLine: w[0],
					levelLines: w.slice(0, t),
					nameLine: S ? T[0] : null,
					points: T.slice(+!!S),
					xLine: null,
					sizeLine: null,
					lines: [w[n]]
				}
			};
		}
	}
	let E = !1;
	if (x >= 2) {
		let e = C.map((e) => e[0]).filter((e) => !Jc(e.v)), t = e.filter((e) => !qc(e.v) || e.dateLike).length;
		E = e.length > 0 && t >= e.length / 2, (n.type === "scatter" || n.type === "bubble") && (E = !1);
	}
	let D = C.map((e, t) => E && e[0].text || `${t + 1}`), O = +!!E, ee = [], te = y === "rows" ? h : p, ne = y === "rows" ? p : h, re = [];
	for (let e = O; e < x; e++) {
		let t = C.map((t) => qc(t[e].v) ? t[e].v : null);
		if (t.every((e) => e === null) && x - O > 1) continue;
		let n = S ? m[0][e] : null, r = n && !Jc(n.v) ? n.text : `Series ${ee.length + 1}`;
		ee.push({
			name: r,
			values: t,
			style: sl(C, e),
			...al(C.map((t) => t[e]))
		}), re.push(te[e]);
	}
	let ie = (n.type === "scatter" || n.type === "bubble") && ee.length >= 2, ae = null, k = null, oe = null, A = null, se, ce = {
		orientation: y,
		categoryLine: E ? te[0] : null,
		nameLine: S ? ne[0] : null,
		points: ne.slice(+!!S),
		xLine: null,
		sizeLine: null,
		lines: re
	};
	ie && ({values: ae, style: k} = ee.shift(), ce.xLine = re.shift()), n.type === "bubble" && ee.length >= 2 && ({values: oe, style: A, pointStyles: se} = ee[1], ee.splice(1), ce.sizeLine = re[1], re.splice(1));
	let le = ee.find((e) => e.style)?.style || null;
	return {
		...i,
		categories: D,
		series: ee,
		x: ae,
		sizes: oe,
		hasHeaders: S,
		orientation: y,
		valueStyle: le,
		xStyle: k,
		sizeStyle: A,
		...se ? { sizePointStyles: se } : {},
		sourceLayout: ce,
		...n.appearance?.xFormat ? { categoryValues: C.map((e, t) => E && !Jc(e[0].v) ? e[0].v : t + 1) } : {}
	};
}
function $c(e) {
	let t = e.series[0];
	if (!t) return e;
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	t.values.forEach((a, o) => {
		Number.isFinite(a) && (n.has(e.categories[o]) || r.set(e.categories[o], e.categoryValues?.[o]), i.has(e.categories[o]) ? Xe(i.get(e.categories[o])) !== Xe(ol(t, o)) && i.set(e.categories[o], {}) : i.set(e.categories[o], ol(t, o)), n.set(e.categories[o], (n.get(e.categories[o]) || 0) + a));
	});
	let a = [...n].sort((e, t) => t[1] - e[1]), o = a.map(([e]) => e), s = a.map(([, e]) => e), c = s.reduce((e, t) => e + t, 0), l = 0, u = s.map((e) => (l += e, c ? l / c : null));
	return {
		...e,
		categories: o,
		...e.categoryValues ? { categoryValues: o.map((e) => r.get(e)) } : {},
		series: [{
			...t,
			categories: o,
			values: s,
			...t.pointStyles ? { pointStyles: o.map((e) => i.get(e)) } : {}
		}, {
			name: "Cumulative percent",
			categories: o,
			values: u,
			style: {
				fmt: "percent",
				dec: 0
			}
		}]
	};
}
function el(e, t, n, r) {
	let i = n.sourceRefs[0], a = i.categories && e.rangeFromText(t, i.categories), o = i.values && e.rangeFromText(t, i.values), s = Xc(n), c = (e) => e.range.r2 - e.range.r1 >= e.range.c2 - e.range.c1, l = i.literal?.values || [], u = o ? Math.min(5e3, c(o) ? o.range.r2 - o.range.r1 + 1 : o.range.c2 - o.range.c1 + 1) : a ? Math.min(5e3, c(a) ? a.range.r2 - a.range.r1 + 1 : a.range.c2 - a.range.c1 + 1) : l.length, d = (t, n, r = 0) => {
		let i = c(t), a = i ? t.range.r1 + n : t.range.r1 + r, o = i ? t.range.c1 + r : t.range.c1 + n, l = e.sheet(t.sheetId), u = !s && (l.hiddenCols.has(o) || e.isRowHidden(t.sheetId, a)), d = e.getValue(t.sheetId, a, o);
		return {
			hidden: u,
			v: H(d) ? null : d,
			text: e.getDisplay(t.sheetId, a, o, d),
			style: e.styleAt(t.sheetId, a, o)
		};
	}, f = a ? c(a) ? a.range.c2 - a.range.c1 + 1 : a.range.r2 - a.range.r1 + 1 : 1, p = [], m = [], h = [];
	for (let e = 0; e < u; e++) {
		let t = o ? d(o, e) : {
			v: l[e] ?? null,
			hidden: !1,
			style: null
		}, n = a ? Array.from({ length: Math.min(f, 32) }, (t, n) => d(a, e, n)) : [{
			v: i.literal?.categories?.[e] ?? "",
			text: String(i.literal?.categories?.[e] ?? ""),
			hidden: !1
		}];
		t.hidden || n.some((e) => e.hidden) || (p.push(n.map((e) => Jc(e.v) ? "" : e.text)), m.push(qc(t.v) ? t.v : null), h.push(t.style));
	}
	let g = ic(p), _ = i.nameRef && e.rangeFromText(t, i.nameRef), v = qi(e, t, n, "name:0", i.nameRef, _ ? e.getDisplay(_.sheetId, _.range.r1, _.range.c1) : void 0) || i.name || "Series1", y = i.valueFormat ? ft(i.valueFormat) : h.find((e, t) => e && qc(m[t])) || null;
	return {
		...r,
		categories: g.map((e) => e.at(-1) || ""),
		levels: g,
		series: [{
			name: v,
			values: m,
			style: y
		}],
		valueStyle: y
	};
}
function tl(e, t, n, r, i = null) {
	let a = /* @__PURE__ */ new Map(), o = (r) => {
		if (a.has(r)) return a.get(r);
		let i = r && e.rangeFromText(t, r);
		if (!i) {
			let n = [];
			try {
				let i = ve(r || "");
				if (i.type === "union") {
					let e = [], t = (n) => n.type === "union" ? n.parts.every(t) : n.type !== "ref" || n.ref.sheetEnd ? !1 : (e.push(Oe(n.ref)), !0);
					if (t(i)) {
						for (let t of e) if (n.push(...o(t).slice(0, 5e3 - n.length)), n.length >= 5e3) break;
					}
				} else if (i.type === "call" && i.bare && e.namedEntry(i.name, i.sheet || e.sheet(t).name)) {
					let r = Vr(() => ri(i, e.contextFor(t, 0, 0))), a = kt(r) ? r.values : [[r]];
					(a.length === 1 || a.every((e) => e.length === 1)) && (n = a.slice(0, 5e3).flat().slice(0, 5e3).map((e) => ({
						v: H(e) ? null : e,
						text: H(e) ? "" : rt(e),
						hidden: !1,
						style: null
					})));
				}
			} catch {}
			return a.set(r, n), n;
		}
		let { range: s, sheetId: c } = i, l = e.sheet(c);
		if (s.r1 !== s.r2 && s.c1 !== s.c2) return [];
		let u = s.r1 === s.r2, d = u ? s.c1 : s.r1, f = Math.min(u ? s.c2 : s.r2, d + 4999), p = [], m = l.externalCache && Mi(e.externalWorkbooks, l.name), h = m && typeof m.book.target == "string" ? [m.book.target, m.sheet?.name] : null;
		for (let t = d; t <= f; t++) {
			let r = u ? s.r1 : t, i = u ? t : s.c1, a = !Xc(n) && (l.hiddenCols.has(i) || e.isRowHidden(c, r)), o = a ? null : e.getValue(c, r, i);
			p.push({
				v: H(o) ? null : o,
				hidden: a,
				text: a ? "" : e.getDisplay(c, r, i, o),
				style: e.styleAt(c, r, i),
				externalCache: !!l.externalCache,
				...h ? { displaySource: JSON.stringify([
					...h,
					r,
					i
				]) } : {}
			});
		}
		return a.set(r, p), p;
	}, s = n.sourceRefs.slice(0, 60), c = n.type === "pie" || n.type === "donut", l = n.type === "combo" && n.appearance?.seriesTypes?.length === s.length, u = (e, t) => {
		let n = (n) => {
			let r = {
				categories: "category",
				values: "value",
				sizes: "size",
				labels: "label"
			}[t], i = e[`${r}PointFormats`]?.[n] || e[`${r}Format`];
			return i ? ft(i) : null;
		};
		return e[t] ? o(e[t]).map((r, i) => {
			let a = n(i), o = (t === "categories" ? e.categoryDisplayCache : t === "labels" ? e.labelDisplayCache : null)?.[i];
			return r.externalCache && !r.hidden && (!a || Xe(a) === "General") && o && o.value === r.v && o.source === r.displaySource ? {
				...r,
				text: o.text
			} : r.externalCache && a && typeof r.v == "number" ? {
				...r,
				style: a,
				text: r.hidden ? "" : rt(r.v, a)
			} : r;
		}) : (e.literal?.[t] || []).map((e, t) => {
			let r = n(t);
			return {
				v: e,
				text: e == null ? "" : typeof e == "number" && r ? rt(e, r) : String(e),
				hidden: !1,
				style: r
			};
		});
	}, d = n.type === "bubble", f = s.map((e) => u(e, "categories")), p = f[0], m = s.map((e) => u(e, "values")), h = d ? s.map((e) => u(e, "sizes")) : [], g = l ? s.map((e) => u(e, "labels")) : [], _ = Math.max(...f.map((e) => e.length), ...m.map((e) => e.length));
	for (; !c && (!l || n.appearance.seriesGroups) && _ && ![...f, ...m].some((e) => e[_ - 1]?.v != null && e[_ - 1]?.v !== "");) _--;
	let v = (e, t) => c && e.length ? e[t]?.text || "" : e[t]?.text || String(t + 1), y = Array.from({ length: _ }, (e, t) => t).filter((e) => l || d || !p[e]?.hidden && !m.every((t) => t[e]?.hidden)), b = s.map((r, i) => ({
		name: n.pivotSource && typeof r.pivotName == "string" ? r.pivotName : qi(e, t, n, `name:${i}`, r.nameRef, o(r.nameRef)[0]?.text) || r.name || `Series${i + 1}`,
		values: y.map((e) => !f[i][e]?.hidden && qc(m[i][e]?.v) ? m[i][e].v : null),
		...l ? {
			x: y.map((e) => (n.appearance.seriesTypes[i] === "scatter" ? r.categoryMode === "ordinal" : !n.appearance.dateAxis) ? e + 1 : qc(f[i][e]?.v) ? f[i][e].v : null),
			labels: y.map((e) => g[i][e]?.text || "")
		} : n.type === "scatter" || d || n.appearance?.dateAxis ? { x: y.map((e) => n.type === "scatter" && r.categoryMode === "ordinal" ? e + 1 : qc(f[i][e]?.v) ? f[i][e].v : null) } : {},
		categories: y.map((e) => v(f[i], e)),
		...r.categoryFormat || r.categoryPointFormats ? {
			categoryValues: y.map((e) => f[i][e]?.v ?? null),
			...r.categoryPointFormats ? { categoryPointFormats: y.map((e) => qc(f[i][e]?.v) ? Xe(f[i][e].style || {}) : r.categoryPointFormats[e] || null) } : {}
		} : {},
		style: r.valueFormat ? ft(r.valueFormat) : m[i].find((e) => qc(e.v))?.style || null,
		...al(y.map((e) => m[i][e]), "pointStyles", !!r.valuePointFormats),
		...d ? {
			sizes: y.map((e) => qc(h[i][e]?.v) ? h[i][e].v : null),
			sizeStyle: r.sizeFormat ? ft(r.sizeFormat) : h[i].find((e) => qc(e.v))?.style || null,
			...al(y.map((e) => h[i][e]), "sizePointStyles", !!r.sizePointFormats)
		} : {}
	}));
	if (i) {
		let e = (e) => {
			let t = new Set(e.filter((e) => qc(e.v)).map((e) => Xe(e.style || {})));
			return t.size === 1 ? [...t][0] : null;
		};
		s.forEach((t, n) => i.push({
			categoryCells: f[n],
			labelCells: g[n],
			labelFormat: l ? e(g[n]) || t.labelFormat : null,
			labelPointFormats: l && e(g[n]) == null ? g[n].map((e) => qc(e.v) ? Xe(e.style || {}) : null) : null,
			categoryFormat: e(f[n]) || t.categoryFormat,
			categoryPointFormats: e(f[n]) == null ? f[n].map((e) => qc(e.v) ? Xe(e.style || {}) : null) : null,
			valuePointFormats: al(m[n], "pointStyles", !!t.valuePointFormats).pointStyles?.map((e) => e ? Xe(e) : null),
			sizePointFormats: d ? al(h[n], "pointStyles", !!t.sizePointFormats).pointStyles?.map((e) => e ? Xe(e) : null) : null,
			valueFormat: (b[n].style ? Xe(b[n].style) : null) || t.valueFormat,
			sizeFormat: (b[n].sizeStyle ? Xe(b[n].sizeStyle) : null) || t.sizeFormat
		}));
	}
	let x = s[0].categoryFormat ? ft(s[0].categoryFormat) : p.find((e) => qc(e.v))?.style || null;
	return {
		...r,
		categories: y.map((e) => v(p, e)),
		series: b,
		...n.appearance?.xFormat ? { categoryValues: y.map((e) => Jc(p[e]?.v) ? e + 1 : p[e].v) } : {},
		x: n.type === "scatter" || d ? b[0]?.x || [] : n.appearance?.dateAxis ? y.map((e) => qc(p[e]?.v) ? p[e].v : null) : null,
		...d ? {
			sizes: b[0]?.sizes || [],
			sizeStyle: b[0]?.sizeStyle || null,
			...b[0]?.sizePointStyles ? { sizePointStyles: b[0].sizePointStyles } : {}
		} : {},
		xStyle: x,
		valueStyle: b[0]?.style || null
	};
}
function nl(e, t, n, r, i = "category") {
	if (!e.externalWorkbooks?.books.length || !n.sourceRefs?.length || !r.some(Array.isArray)) return;
	let a = [];
	tl(e, t, n, {}, a), n.sourceRefs.forEach((e, t) => {
		if (!Array.isArray(r[t])) return;
		let n = a[t]?.[`${i}Cells`]?.map((e, n) => e.externalCache && e.displaySource && Number.isFinite(e.v) && typeof r[t][n] == "string" ? {
			source: e.displaySource,
			value: e.v,
			text: r[t][n]
		} : null) || [];
		n.some(Boolean) && (e[`${i}DisplayCache`] = n);
	});
}
function rl(e, t, n, r, i = null) {
	if (!n.sourceRefs?.length || !r.sourceRefs?.length) return r;
	let a = !1, o = null, s = r.sourceRefs.map((r, s) => {
		let c = n.sourceRefs[s];
		if (!c) return r;
		let l = [
			["categories", "categoryFormat"],
			["values", "valueFormat"],
			["sizes", "sizeFormat"],
			["labels", "labelFormat"]
		].filter(([e, t]) => c[e] && c[e] !== r[e]), u = ["category", "label"].filter((e) => i && r[`${e}DisplayCache`]), d = u.length > 0;
		if (!l.length && !d) return r;
		o || (o = [], tl(e, t, n, {}, o));
		let f = r;
		for (let e of u) {
			let t = `${e}DisplayCache`, n = r[t].map((t, n) => {
				let r = o[s]?.[`${e}Cells`]?.[n];
				if (!t || t.value !== r?.v || t.source !== r?.displaySource) return t;
				let a = JSON.parse(r.displaySource);
				a[0] = Ei(a[0], i);
				let c = JSON.stringify(a);
				return c === t.source ? t : {
					...t,
					source: c
				};
			});
			n.some((e, n) => e !== r[t][n]) && (f = {
				...f,
				[t]: n
			}, a = !0);
		}
		for (let [, e] of l) {
			let t = o[s]?.[e];
			{
				f === r && (f = { ...r });
				let t = e.replace("Format", "PointFormats"), n = o[s]?.[t];
				n?.some(Boolean) ? f[t] = n : delete f[t], a = !0;
			}
			t && (f === r && (f = { ...r }), f[e] = t, a = !0);
		}
		return f;
	});
	return a ? {
		...r,
		sourceRefs: s
	} : r;
}
function il(e, t, n) {
	let r = Qc(e, t, {
		...n,
		pareto: !1
	}), i = {
		...n,
		...r.titles,
		sourceRefs: r.series.map((e, t) => {
			let i = n.sourceRefs?.[t] || {}, a = n.type === "scatter" || n.type === "bubble" || n.appearance?.dateAxis || n.type === "combo" && n.appearance?.seriesTypes?.[t] === "scatter", o = e.sizes || (n.type === "bubble" ? r.sizes : null), s = e.sizePointStyles || (n.type === "bubble" ? r.sizePointStyles : null);
			return {
				name: e.name,
				categoryFormat: i.categoryFormat || (a && r.xStyle ? Xe(r.xStyle) : void 0),
				valueFormat: (e.style ? Xe(e.style) : void 0) || i.valueFormat,
				...e.pointStyles ? { valuePointFormats: e.pointStyles.map((e) => e ? Xe(e) : null) } : {},
				...s ? { sizePointFormats: s.map((e) => e ? Xe(e) : null) } : {},
				sizeFormat: e.sizeStyle || r.sizeStyle ? Xe(e.sizeStyle || r.sizeStyle) : i.sizeFormat,
				literal: {
					categories: [...a ? e.x || r.x || [] : e.categories || r.categories],
					values: [...e.values],
					...o ? { sizes: [...o] } : {}
				}
			};
		})
	};
	for (let e of [
		"title",
		"xTitle",
		"yTitle",
		"y2Title"
	]) delete i[`${e}Ref`];
	return i;
}
function al(e, t = "pointStyles", n = !1) {
	let r = new Set(e.filter((e) => qc(e?.v)).map((e) => Xe(e.style || {})));
	return n || r.size > 1 ? { [t]: e.map((e) => qc(e?.v) ? e.style || {} : null) } : {};
}
function ol(e, t, n = null, r = "pointStyles") {
	let i = r === "sizePointStyles" ? e.sizeStyle : e.style;
	return e[r]?.[t] ?? (i === void 0 ? n : i);
}
function sl(e, t) {
	for (let n of e) {
		let e = n[t];
		if (!qc(e.v)) continue;
		let r = e.style?.fmt;
		if (e.dateLike) return {
			fmt: r,
			code: e.style.code,
			dateStyle: e.style.dateStyle || null,
			sec: !!e.style.sec,
			dateKind: e.dateKind
		};
		if (r === "currency" || r === "percent") return {
			fmt: r,
			cur: e.style.cur || null,
			dec: e.style.dec ?? null
		};
		if (r === "custom") return {
			fmt: r,
			code: e.style.code
		};
	}
	return null;
}
function cl(e, t, n = 5) {
	if (!Number.isFinite(e) || !Number.isFinite(t)) return {
		min: 0,
		max: 1,
		step: .25
	};
	t < e && ([e, t] = [t, e]), e === t && (e === 0 ? t = 1 : e > 0 ? e = 0 : t = 0);
	let r = Number.isFinite(t - e) ? (t - e) / Math.max(1, n) : (t / 2 - e / 2) / Math.max(1, n) * 2, i = Math.max(Number.MIN_VALUE, 10 ** Math.floor(Math.log10(r))), a = r / i, o = 1e-9, s = (a <= 1.000000001 ? 1 : a <= 2.000000001 ? 2 : a <= 5.000000001 ? 5 : 10) * i, c = Math.max(-Number.MAX_VALUE, Math.floor(e / s + o) * s), l = Math.min(Number.MAX_VALUE, Math.ceil(t / s - o) * s);
	return {
		min: c,
		max: l === c ? c + s : l,
		step: s
	};
}
function ll(e, t) {
	for (let n = 0; n < t; n++) if (Math.abs(Math.round(e * 10 ** n) / 10 ** n - e) <= 1e-9 * Math.max(1, Math.abs(e))) return n;
	return t;
}
var ul = /* @__PURE__ */ new Set([
	"date",
	"datetime",
	"time"
]);
function dl(e) {
	return ul.has(e?.fmt) ? e.fmt : e?.fmt === "custom" ? e.dateKind ?? lt(e) : null;
}
function fl(e, t = null, n = null) {
	if (!Number.isFinite(e)) return "";
	if (dl(t)) return rt(e, t.fmt === "custom" ? {
		fmt: "custom",
		code: t.code
	} : {
		fmt: t.fmt,
		dateStyle: t.dateStyle || void 0,
		sec: !!t.sec
	});
	let r = n > 0 && Number.isFinite(n) ? Math.min(6, Math.max(0, -Math.floor(Math.log10(n) + 1e-9))) : null, i = t?.fmt === "percent" ? 100 : 1, a = e * i, o = r != null && n * i < 1e-6;
	if (o || a !== 0 && Math.abs(a) < 1e-6) {
		if (a === 0) return i === 100 ? "0%" : rt(0, t?.fmt === "currency" ? {
			fmt: "currency",
			cur: t.cur || "USD",
			dec: 0
		} : {
			fmt: "number",
			dec: 0
		});
		let e = (e) => Math.floor(Math.log10(Math.abs(e)) + 1e-9), r = o ? Math.min(4, Math.max(0, e(a) - e(n * i))) : 2;
		return `${rt(a, {
			fmt: "scientific",
			dec: r
		}).replace(/(\.\d*?)0+E/, "$1E").replace(/\.E/, "E")}${i === 100 ? "%" : ""}`;
	}
	if (t?.fmt === "percent") {
		let t = e * 100, n = r == null ? +!Number.isInteger(Math.round(t * 100) / 100) : Math.max(0, r - 2, ll(t, 4));
		return rt(e, {
			fmt: "percent",
			dec: n
		});
	}
	let s = t?.fmt === "currency", c = (e, n) => rt(e, s ? {
		fmt: "currency",
		cur: t.cur || "USD",
		dec: n
	} : {
		fmt: "number",
		dec: n
	}), l = Math.abs(e);
	if (l >= 0x38d7ea4c68000) return rt(e, {
		fmt: "scientific",
		dec: 1
	}).replace(/\.0E/, "E");
	let u = (t) => Math.round(e / (t / 10)) / 10, d = (e, t) => `${c(e, 1).replace(/\.0(?=\D*$)/, "")}${t}`, f = [
		[0xe8d4a51000, "T"],
		[1e9, "B"],
		[1e6, "M"]
	];
	for (let [e, [t, n]] of f.entries()) {
		let r = f[e + 1]?.[0] ?? 1e3;
		if (l >= t || Math.abs(u(r)) >= 1e3) return d(u(t), n);
	}
	if (l >= 1e4) return d(u(1e3), "K");
	let p = r == null ? l >= 100 || Number.isInteger(e) ? 0 : l >= 1 ? 1 : 2 : Math.max(r, ll(e, 6));
	return c(Math.round(e * 10 ** p) / 10 ** p, p);
}
//#endregion
//#region src/core/reaches-out.js
var pl = /* @__PURE__ */ new Set([
	"IMPORTDATA",
	"IMPORTHTML",
	"IMPORTXML",
	"IMPORTRANGE",
	"WEBSERVICE",
	"AI",
	"TRANSLATE",
	"GOOGLETRANSLATE",
	"DETECTLANGUAGE",
	"IMAGE"
]), ml = /\b(?:IMPORTDATA|IMPORTHTML|IMPORTXML|IMPORTRANGE|WEBSERVICE|AI|TRANSLATE|GOOGLETRANSLATE|DETECTLANGUAGE)\s*\(|\bIMAGE\s*\((?!\s*"data:)/i, hl = /(?<![\w$.])(?:IMPORTDATA|IMPORTHTML|IMPORTXML|IMPORTRANGE|WEBSERVICE|AI|TRANSLATE|GOOGLETRANSLATE|DETECTLANGUAGE|IMAGE)(?![\w$.])/;
function gl(e) {
	for (; e?.type === "binary" && e.op === "&";) e = e.left;
	return e?.type === "str" && /^data:/i.test(e.value);
}
var _l = (e) => e.type === "call" && pl.has(e.name) && !(e.name === "IMAGE" && !e.bare && gl(e.args[0]));
function vl(e, t) {
	let n = [e];
	for (; n.length;) {
		let e = n.pop();
		if (t(e)) return !0;
		switch (e.type) {
			case "unary":
			case "percent":
				n.push(e.arg);
				break;
			case "binary":
			case "range":
			case "intersection":
				n.push(e.right, e.left);
				break;
			case "call":
			case "apply":
				for (let t = e.args.length - 1; t >= 0; t--) n.push(e.args[t]);
				e.type === "apply" && n.push(e.fn);
				break;
			case "array":
				for (let t = e.rows.length - 1; t >= 0; t--) for (let r = e.rows[t].length - 1; r >= 0; r--) n.push(e.rows[t][r]);
				break;
			case "union": for (let t = e.parts.length - 1; t >= 0; t--) n.push(e.parts[t]);
		}
	}
	return !1;
}
function yl(e) {
	let t = 0, n = !1;
	for (let r of e) if (r === "\"") n = !n;
	else if (n) continue;
	else r === "(" ? t++ : r === ")" && t--;
	return t > 0 ? e + ")".repeat(t) : null;
}
function bl(e) {
	let t = ye(e);
	if (ml.test(t)) return !0;
	if (!hl.test(t)) return !1;
	let n = e.replace(/^\s*=/, "");
	try {
		return vl(ve(n), _l);
	} catch (e) {
		if (e instanceof RangeError) return !0;
	}
	let r = yl(n);
	if (r) try {
		return vl(ve(r), _l);
	} catch {}
	return !0;
}
var xl = (e) => typeof e == "string" && bl(e);
//#endregion
//#region src/core/table-conversion-style.js
function Sl(e, t, r) {
	if (r.style === "none") return {
		regions: [],
		cells: []
	};
	let i = r.range, a = A(r), o = /* @__PURE__ */ new Set([
		i.r1,
		i.r1 + 1,
		i.r2,
		i.r2 + 1,
		a.dataStart,
		a.dataEnd,
		a.dataEnd + 1
	]), s = /* @__PURE__ */ new Set([
		i.c1,
		i.c1 + 1,
		i.c2,
		i.c2 + 1
	]), c = (e, t) => {
		e.add(t), e.add(t + 1);
	};
	for (let e of t.rowStyles.keys()) e >= i.r1 && e <= i.r2 && c(o, e);
	for (let e of t.colStyles.keys()) e >= i.c1 && e <= i.c2 && c(s, e);
	for (let e of t.styleResets) {
		let t = U(i, e.range);
		t && (o.add(t.r1), o.add(t.r2 + 1), s.add(t.c1), s.add(t.c2 + 1));
	}
	let l = [.../* @__PURE__ */ new Set([...t.hiddenRows, ...t.filterHidden])].filter((e) => e >= a.dataStart && e <= a.dataEnd).sort((e, t) => e - t), u = new Set(l), d = (e) => {
		if (u.has(e) || e < a.dataStart || e > a.dataEnd) return -1;
		let t = 0, n = l.length;
		for (; t < n;) {
			let r = t + n >>> 1;
			l[r] < e ? t = r + 1 : n = r;
		}
		return e - a.dataStart - t;
	};
	if (r.banded) {
		let e = r.customStyle?.firstRowStripe?.stripeSize || 1, t = r.customStyle?.secondRowStripe?.stripeSize || 1, n = null, i = 0;
		for (let r = a.dataStart; r <= a.dataEnd; r++) {
			let a = u.has(r) ? -1 : i++ % (e + t) < e ? 1 : 2;
			a !== n && o.add(r), n = a;
		}
	}
	let p = (r, i, a) => {
		let { coat: o, ...s } = e._tableStyleAt(t, r, i, a, d(r)) || {};
		return s.bg !== void 0 && n(a, e.nativeNormalFill) && delete s.bg, f(s);
	}, m = (e, t, n) => [...e].filter((e) => e >= t && e <= n + 1).sort((e, t) => e - t), h = m(o, i.r1, i.r2), g = m(s, i.c1, i.c2), _ = [];
	for (let n = 0; n < h.length - 1; n++) for (let r = 0; r < g.length - 1; r++) {
		let i = h[n], a = g[r], o = p(i, a, e._lineStyle(t, i, a) || null);
		Object.keys(o).length && _.push({
			range: {
				r1: i,
				r2: h[n + 1] - 1,
				c1: a,
				c2: g[r + 1] - 1
			},
			values: o
		});
	}
	let v = [];
	for (let [n, r] of t.cells) {
		let { r: a, c: o } = P(n);
		if (a < i.r1 || a > i.r2 || o < i.c1 || o > i.c2) continue;
		let s = p(a, o, e.styleAt(t.id, a, o));
		Object.keys(s).length && v.push({
			r: a,
			c: o,
			style: {
				...r.s,
				...s
			}
		});
	}
	return {
		regions: un(_, (e) => JSON.stringify(e.values)),
		cells: v
	};
}
//#endregion
//#region src/core/transpose-formula.js
function Cl(e, t, n, r, i, a, o) {
	if (e == null || !r) return e;
	let s = (e) => r.rows ? r.rows.indexOf(e) : e >= r.r && e < r.r + i ? e - r.r : -1, c = (e) => r.cols ? r.cols.indexOf(e) : e >= r.c && e < r.c + a ? e - r.c : -1;
	return I(e, (e) => {
		if (e.kind === "cols" || e.kind === "rows") return Le(e, n.r - t.r, n.c - t.c);
		let r = { ...e };
		for (let i of [1, 2]) {
			let a = e[`r${i}`], l = e[`c${i}`], u = e.sheet ? -1 : s(a), d = e.sheet ? -1 : c(l);
			if (u >= 0 && d >= 0) {
				r[`r${i}`] = o.r + d, r[`c${i}`] = o.c + u;
				continue;
			}
			e[`absR${i}`] || (r[`r${i}`] = n.r + (l - t.c)), e[`absC${i}`] || (r[`c${i}`] = n.c + (a - t.r));
		}
		return r.r1 > r.r2 && ([r.r1, r.r2, r.absR1, r.absR2] = [
			r.r2,
			r.r1,
			r.absR2,
			r.absR1
		]), r.c1 > r.c2 && ([r.c1, r.c2, r.absC1, r.absC2] = [
			r.c2,
			r.c1,
			r.absC2,
			r.absC1
		]), r.r1 < 0 || r.c1 < 0 || r.r2 > 1048575 || r.c2 > 16383 ? null : r;
	});
}
//#endregion
//#region src/core/external-provenance.js
var wl = class {
	constructor(e) {
		this.target = e;
	}
}, Tl = (e) => new wl(e);
function El(e) {
	let t = [], n = JSON.stringify(e, (e, n) => n instanceof wl ? (t.push(n.target), { externalSource: !0 }) : n && typeof n == "object" && !Array.isArray(n) ? Object.fromEntries(Object.keys(n).sort().map((e) => [e, n[e]])) : n);
	return {
		signature: Array.from(nr(new TextEncoder().encode(n)), (e) => e.toString(16).padStart(2, "0")).join(""),
		sources: t
	};
}
function Dl(e, t) {
	let n = [], r = (t) => {
		let r = Mi(e, t);
		return r ? typeof r.book.target == "string" ? (n.push(Tl(r.book.target)), JSON.stringify(["external", r.sheet?.name || ""])) : JSON.stringify([
			"external",
			r.book.kind,
			r.sheet?.name || ""
		]) : null;
	};
	return {
		formula: I(t, (e) => {
			let t = r(e.sheet);
			return t == null ? e : {
				...e,
				sheet: t,
				...e.sheetEnd?.startsWith("[") ? { sheetEnd: r(e.sheetEnd) || e.sheetEnd } : {}
			};
		}, (e) => {
			let t = r(e.sheet);
			return t == null ? null : `${De(t)}!${e.value}`;
		}),
		sources: n
	};
}
//#endregion
//#region src/core/formula/caller-context.js
var Ol = /* @__PURE__ */ new Set([
	"INDIRECT",
	"OFFSET",
	"SUMIF",
	"AVERAGEIF",
	"SUBTOTAL",
	"AGGREGATE",
	"AI"
]), kl = [
	"row",
	"col",
	"sheet",
	"index",
	"order",
	"count",
	"compatibility",
	"locale"
];
function Al(e, t, { expandAllNames: n = !1 } = {}) {
	let r = /* @__PURE__ */ new Set(), i = [], a = /* @__PURE__ */ new Set(), o = [], s = [], c = !e, l = !e, u = !1, d = e ? [{
		node: e,
		scope: null,
		nameScope: null,
		locals: /* @__PURE__ */ new Set()
	}] : [], f = (e, t) => {
		for (let n of e) t && n === "sheet" || r.add(t && n === "index" ? "order" : n);
	};
	for (e || f(kl); d.length;) {
		let { node: e, scope: p, nameScope: m, locals: h } = d.pop(), g = (e) => {
			for (let t of e) d.push({
				node: t,
				scope: p,
				nameScope: m,
				locals: h
			});
		};
		switch (e.type) {
			case "num":
			case "str":
			case "bool":
			case "err":
			case "empty": break;
			case "ref":
				o.push({
					...e.ref,
					sheet: e.ref.sheet || p
				}), !e.ref.sheet && !p && r.add("sheet"), e.ref.sheetEnd && !e.ref.sheet?.startsWith("[") && r.add("order");
				break;
			case "call": {
				if (e.sheet?.startsWith("[") && !we(e.sheet) && s.push({
					sheet: e.sheet,
					name: e.name
				}), !e.sheet && h.has(e.name) && (e.bare || !xt[e.name])) {
					g(e.args);
					break;
				}
				if (!e.sheet && !e.bare && (e.name === "LET" || e.name === "LAMBDA")) {
					let t = new Set(h), n = e.args, r = e.name === "LET" ? 2 : 1;
					for (let e = 0; e < n.length - 1; e += r) {
						let i = n[e];
						r === 2 && n[e + 1] && d.push({
							node: n[e + 1],
							scope: p,
							nameScope: m,
							locals: new Set(t)
						}), i?.type === "call" && i.bare && !i.sheet ? t.add(i.name) : (f(kl, p), c = !0);
					}
					n.length && d.push({
						node: n.at(-1),
						scope: p,
						nameScope: m,
						locals: t
					});
					break;
				}
				let o = !e.bare && !e.sheet && xt[e.name];
				if (o) o.volatile && f(kl, p), o.localeContext !== !1 && r.add("locale"), Ol.has(e.name) && (c = !0), [
					"CELL",
					"FORMULATEXT",
					"ISFORMULA"
				].includes(e.name) && (u = !0), e.name === "AI" && (l = !0), e.name === "CELL" && (e.args[0]?.type !== "str" || [
					"format",
					"color",
					"prefix",
					"protect",
					"width"
				].includes(e.args[0].value.toLowerCase())) && (c = l = !0), f(typeof o.callerContext == "function" ? o.callerContext(e.args) : o.callerContext || [], p);
				else {
					let o = e.sheet || m || p, s = e.sheet && !we(e.sheet) ? e.sheet : p, u = t?.(e.name, o);
					if (!u) f(kl, s), c = !0, l = !0;
					else {
						i.push(u.signature), !e.sheet && !m && !p && r.add("sheet"), u.relative && f(["row", "col"]);
						let t = JSON.stringify([u.key, s]);
						a.has(t) || (a.add(t), !n && a.size > 64 || !u.ast ? (f(kl, s), c = l = !0) : d.push({
							node: u.ast,
							scope: s,
							nameScope: u.nameScope ?? o,
							locals: /* @__PURE__ */ new Set()
						}));
					}
				}
				g(e.args);
				break;
			}
			case "unary":
				e.op === "@" ? f(["row", "col"]) : e.op !== "+" && r.add("locale"), g([e.arg]);
				break;
			case "percent":
				r.add("locale"), g([e.arg]);
				break;
			case "range":
				c = !0, g([e.left, e.right]);
				break;
			case "binary":
				[
					"=",
					"<>",
					"<",
					">",
					"<=",
					">="
				].includes(e.op) || r.add("locale"), g([e.left, e.right]);
				break;
			case "intersection":
				g([e.left, e.right]);
				break;
			case "union":
				g(e.parts);
				break;
			case "array":
				for (let t of e.rows) g(t);
				break;
			case "apply":
				g([e.fn, ...e.args]);
				break;
			case "tref":
				f(kl, p), c = !0, l = !0;
				break;
			default: f(kl, p), c = !0;
		}
	}
	return {
		flags: [...r],
		definitions: i,
		reads: o,
		externalNames: s,
		open: c,
		styles: l,
		referenceIdentity: u
	};
}
//#endregion
//#region src/core/external-formula-links.js
function jl(e, t) {
	let n = !1, r = !0, i = !0;
	for (let a of [...e.reads, ...e.externalNames]) {
		if (!a.sheet?.startsWith("[")) continue;
		n = !0;
		let e = /^\[([1-9]\d*)\]/.exec(a.sheet);
		if (!e || !t?.books[Number(e[1]) - 1]) {
			r = i = !1;
			continue;
		}
		let o = Mi(t, a.sheet);
		if (!o) {
			i = !1;
			continue;
		}
		if (a.name) (!Pi(t, a.sheet).has(a.name.toLowerCase()) || o.book.sheets.some((e) => e.cells == null || e.refreshError)) && (i = !1);
		else if ((!o.sheet || o.sheet.cells == null || o.sheet.refreshError) && (i = !1), a.sheetEnd) {
			let e = Fi(t, a.sheet, a.sheetEnd);
			(!e || e.sheets.some((e) => e.cells == null || e.refreshError)) && (i = !1);
		}
	}
	return {
		external: n,
		linked: n && r,
		cached: n && i
	};
}
function Ml(e, t) {
	let n = (e) => ({
		external: !1,
		linked: Ii(e, t),
		cached: Li(e, t)
	});
	if (!e.some((e) => e.ref.includes("["))) return (e) => e.includes("[") ? n(e) : {
		external: !1,
		linked: !1,
		cached: !1
	};
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = r;
		if (t.sheet) {
			let n = t.sheet.toLowerCase();
			i.has(n) || i.set(n, /* @__PURE__ */ new Map()), e = i.get(n);
		}
		e.set(t.name.toLowerCase(), t);
	}
	let o = (e) => {
		try {
			return ve(e);
		} catch {
			return null;
		}
	};
	return (e, s, c, l) => {
		let u = o(e);
		return u ? jl(Al(u, (e, n) => {
			let u = n || s, d = e.toLowerCase(), f = we(u) ? r.get(d) : u.startsWith("[") ? Pi(t, u).get(d) : i.get(u.toLowerCase())?.get(d) || r.get(d);
			return f ? (!f.relative && !a.has(f.ref) && a.set(f.ref, o(f.ref)), {
				key: `${u}|${d}`,
				ast: f.relative ? o(Ae(f.ref, c, l)) : a.get(f.ref)
			}) : null;
		}, { expandAllNames: !0 }), t) : n(e);
	};
}
//#endregion
//#region src/core/external-result-inputs.js
var Nl = [Symbol("external input contents"), Symbol("external input metadata")], Pl = Symbol("external input style readers"), Fl = Symbol("external input spill candidates"), Il = (e) => JSON.stringify(e, (e, t) => t && typeof t == "object" && !Array.isArray(t) ? Object.fromEntries(Object.keys(t).sort().map((e) => [e, t[e]])) : t), Ll = (e, t) => Dl(e.externalWorkbooks, t), Rl = (e, t, n = !1) => {
	if (!t) return null;
	let r = t.f == null ? { v: t.v ?? null } : {
		f: Ll(e, t.f),
		array: t.array,
		...e.iteration ? { seed: t.v } : {},
		saved: t.externalResult && {
			value: t.externalResult.value,
			array: t.externalResult.array
		}
	};
	return n && (r.s = t.s), r;
};
function zl(e, t) {
	let n = e._statsCache.get(Pl);
	n === void 0 && (n = e.sheets.some((t) => [...t.cells].some(([n, r]) => {
		if (r.f == null) return !1;
		let { r: i, c: a } = P(n);
		return e._externalDependencies(t, i, a, r.f).styles;
	})), e._statsCache.set(Pl, n)), t ||= n;
	let r = Nl[+t], i = e._statsCache.get(r);
	if (i) return i;
	let a = El({
		names: e.names.map((t) => ({
			...t,
			ref: Ll(e, t.ref)
		})),
		locale: dt(),
		external: e.externalWorkbooks?.books.map((e) => {
			let { signature: t, sources: n } = El({
				...e,
				...e.target ? { target: Tl(e.target) } : {},
				...e.relationships ? { relationships: e.relationships.map((e) => ({
					...e,
					target: Tl(e.target)
				})) } : {}
			});
			return {
				signature: t,
				sources: n.map(Tl)
			};
		}),
		async: [...e._asyncCache].sort(([e], [t]) => e.localeCompare(t)),
		externalAllowed: e.externalAllowed,
		compatibility: e.calculationCompatibility,
		iteration: e.iteration,
		sheets: e.sheets.map((n) => ({
			name: n.name,
			kind: n.kind,
			tables: n.tables,
			cells: [...n.cells].filter(([, e]) => t || e.f != null || e.v != null).map(([n, r]) => [n, Rl(e, r, t)]).sort(([e], [t]) => e.localeCompare(t)),
			hiddenRows: [...n.hiddenRows].sort((e, t) => e - t),
			filterHidden: [...n.filterHidden].sort((e, t) => e - t),
			...t ? {
				rowStyles: [...n.rowStyles].sort(([e], [t]) => e - t),
				colStyles: [...n.colStyles].sort(([e], [t]) => e - t),
				styleResets: n.styleResets,
				widths: [...n.colWidths].sort(([e], [t]) => e - t),
				defaultColWidth: n.defaultColWidth,
				nativeWidths: n.nativeWidths,
				protected: n.protected,
				normalFont: e.normalFont
			} : {}
		}))
	});
	return e._statsCache.set(r, a), a;
}
function Bl(e, t) {
	let n = e._statsCache.get(Fl);
	if (n || e._statsCache.set(Fl, n = /* @__PURE__ */ new Map()), n.has(t)) return n.get(t);
	let r = [];
	for (let [n, i] of t.cells) {
		if (i.f == null || i.array) continue;
		let a = e._astOrNull(i.f), o = !!i.externalResult?.array;
		try {
			o ||= !!a && e._isArrayCandidate(a, t.name);
		} catch (e) {
			if (!(e instanceof RangeError)) throw e;
			o = !0;
		}
		o && r.push(P(n));
	}
	return n.set(t, r), r;
}
function Vl(e, t, n, r, i, a) {
	let o = [{
		sheet: t,
		r: n,
		c: r,
		formula: i,
		profile: a
	}], s = /* @__PURE__ */ new Set(), c = [], l = !1, u = !1;
	for (; o.length;) {
		let t = o.pop(), n = `${t.sheet.id}|${t.r},${t.c}`;
		if (s.has(n)) continue;
		s.add(n);
		let r = t.profile || e._externalDependencies(t.sheet, t.r, t.c, t.formula);
		if (l ||= r.open, u ||= r.styles, t.profile !== a) {
			let n = e._externalCallerContext(t.sheet, t.r, t.c, t.formula, !1);
			delete n.sheetName, n.sources &&= n.sources.map(Tl), c.push([
				"caller",
				t.r,
				t.c,
				n
			]);
		}
		for (let t of r.externalNames) {
			let n = Mi(e.externalWorkbooks, t.sheet);
			if (!n || typeof n.book.target != "string") {
				l = !0;
				continue;
			}
			c.push([
				"external-name",
				Tl(n.book.target),
				n.sheet?.name || "",
				t.name.toLowerCase()
			]);
		}
		for (let n of r.reads) {
			if (n.sheet?.startsWith("[")) {
				let t = Mi(e.externalWorkbooks, n.sheet), r = n.sheetEnd ? Fi(e.externalWorkbooks, n.sheet, n.sheetEnd)?.sheets : t?.sheet && [t.sheet];
				if (!t || !r) {
					l = !0;
					continue;
				}
				for (let e of r) {
					if (e.cells == null) {
						c.push([
							"unavailable-external",
							Tl(t.book.target),
							e.name
						]);
						continue;
					}
					let r = [];
					if (n.r1 === n.r2 && n.c1 === n.c2) r.push([z(n.r1, n.c1), e.cells[z(n.r1, n.c1)] ?? null]);
					else for (let [t, i] of Object.entries(e.cells)) {
						let { r: e, c: a } = P(t);
						e >= n.r1 && e <= n.r2 && a >= n.c1 && a <= n.c2 && i != null && r.push([t, i]);
					}
					c.push([
						"external",
						Tl(t.book.target),
						e.name,
						!!e.refreshError,
						r.sort(([e], [t]) => e.localeCompare(t))
					]);
				}
				continue;
			}
			let r = n.sheetEnd ? e.sheetsBetween(n.sheet || t.sheet.name, n.sheetEnd) : [n.sheet || t.sheet.name];
			if (!r) {
				c.push(["missing-span", n]);
				continue;
			}
			for (let t of r) {
				let r = e.sheetByName(t);
				if (!r) {
					c.push(["missing-sheet", t]);
					continue;
				}
				if (r.externalCache) continue;
				let i = [], a = (t, n) => {
					!n || n.f == null && n.v == null || (i.push([t, Rl(e, n)]), n.f != null && o.push({
						sheet: r,
						...P(t),
						formula: n.f
					}));
				};
				if (n.r1 === n.r2 && n.c1 === n.c2) a(z(n.r1, n.c1), r.cells.get(z(n.r1, n.c1)));
				else for (let [e, t] of r.cells) {
					let { r, c: i } = P(e);
					r >= n.r1 && r <= n.r2 && i >= n.c1 && i <= n.c2 && a(e, t);
				}
				for (let t of e._fixedArrays(r).overlapping(n)) a(t.key, r.cells.get(t.key));
				(n.spill || Bl(e, r).some((e) => e.r <= n.r2 && e.c <= n.c2)) && (l = !0), c.push([
					"range",
					n.sheet || null,
					n.r1,
					n.c1,
					n.r2,
					n.c2,
					i.sort(([e], [t]) => e.localeCompare(t))
				]);
			}
		}
	}
	return l ? zl(e, u) : c.length ? El(c.every((e) => e[0] === "unavailable-external" || e[0] === "external-name") ? c : [
		dt(),
		e.calculationCompatibility,
		e.iteration,
		c
	]) : {
		signature: null,
		sources: []
	};
}
function Hl(e, t, n, r, i, a) {
	let o = [{
		r: i,
		c: a
	}], s = /* @__PURE__ */ new Set();
	for (; o.length;) {
		let i = o.pop(), a = z(i.r, i.c);
		if (s.has(a)) continue;
		s.add(a);
		let c = n.cells.get(a), l = r.cells.get(a);
		if (c?.f == null || l?.f == null) return !1;
		let u = e._externalDependencies(n, i.r, i.c, c.f);
		if (u.open || u.referenceIdentity) return !1;
		let d = e._externalCallerContext(n, i.r, i.c, c.f, !1), f = t._externalCallerContext(r, i.r, i.c, l.f, !1);
		if (delete d.sources, delete f.sources, Il(d) !== Il(f)) return !1;
		for (let t of u.reads) {
			if (t.sheet?.startsWith("[")) continue;
			let r = t.sheetEnd ? e.sheetsBetween(t.sheet || n.name, t.sheetEnd) : [t.sheet || n.name];
			if (!r) return !1;
			for (let i of r) {
				let r = e.sheetByName(i);
				if (!r) return !1;
				if (r !== n) continue;
				if (t.spill || Bl(e, n).some((e) => e.r <= t.r2 && e.c <= t.c2)) return !1;
				let a = (e, t) => {
					t?.f != null && o.push(P(e));
				};
				if (t.r1 === t.r2 && t.c1 === t.c2) a(z(t.r1, t.c1), n.cells.get(z(t.r1, t.c1)));
				else for (let [e, r] of n.cells) {
					let { r: n, c: i } = P(e);
					n >= t.r1 && n <= t.r2 && i >= t.c1 && i <= t.c2 && a(e, r);
				}
				for (let r of e._fixedArrays(n).overlapping(t)) a(r.key, n.cells.get(r.key));
			}
		}
	}
	return !0;
}
//#endregion
//#region src/core/external-workbook-sheet-copy.js
function Ul(e, t, n, r) {
	let i = new Set(r.map((e) => e.toLowerCase()));
	return ee(n, (n, r) => {
		if (!n || !i.has(n.toLowerCase()) || oe(r)?.rows !== "this") return null;
		let a = e.tableByName(n), o = A(a.table);
		if (o.empty) return "#VALUE!";
		let s = e.resolveTableRef(t.id, o.dataStart, a.table.range.c1, n, r);
		if (s.error) return s.error;
		let c = Oe({
			...s,
			kind: o.dataStart === o.dataEnd && s.c1 === s.c2 ? "cell" : "range",
			r1: o.dataStart,
			r2: o.dataEnd,
			absR1: !0,
			absR2: !0,
			absC1: !0,
			absC2: !0
		});
		return `IF(OR(ROW()<${o.dataStart + 1},ROW()>${o.dataEnd + 1}),#VALUE!,INDEX(${c},ROW()-${o.dataStart},0))`;
	});
}
function Wl(e) {
	if (typeof e == "string" && e.trim()) return;
	let t = /* @__PURE__ */ Error("Save the source spreadsheet before copying a sheet that references its other sheets.");
	throw t.code = "EXTERNAL_SOURCE_LOCATION_REQUIRED", t;
}
function Gl(e, t, { sourceWorkbook: n = null } = {}) {
	for (let t of e.externalWorkbooks?.books || []) t.kind !== "dde" && [t.target, ...(t.relationships || []).map((e) => e.target)].some((e) => !/^(?:[a-z][\w+.-]*:|\/)/i.test(e)) && Wl(n);
	let r = [...Vi(e.externalWorkbooks, n)?.books || []], i = /* @__PURE__ */ new Set(), a = r.length + 1, o = !1, s = e.sheets.filter((e) => e.id !== t.id).flatMap((e) => e.tables.map((e) => e.name)), c = (r, c = {
		r: 0,
		c: 0
	}) => {
		r = Ul(e, t, r, s);
		for (let n of s) r = e.structuredToA1(t.id, c.r, c.c, r, n, !0, { relativeRows: !!c.relativeRows });
		return I(r, (r) => {
			if (!r.sheet || r.sheet.startsWith("[")) return r;
			if (r.sheetEnd) {
				let o = e.sheetsBetween(r.sheet, r.sheetEnd);
				if (!o || o.every((e) => L(e) === L(t.name))) return r;
				Wl(n);
				for (let t of o) i.add(e.sheetByName(t));
				return {
					...r,
					sheet: `[${a}]${r.sheet}`
				};
			}
			if (L(r.sheet) === L(t.name)) return r;
			let o = e.sheetByName(r.sheet);
			return o ? (Wl(n), i.add(o), {
				...r,
				sheet: `[${a}]${o.name}`
			}) : r;
		}, (r) => {
			if (r.sheet.startsWith("[") || L(r.sheet) === L(t.name)) return null;
			let s = e.sheetByName(r.sheet);
			if (!s || !e.namedEntry(r.value, s.name)) return null;
			Wl(n), o = !0;
			for (let t of e.sheets) i.add(t);
			return `${De(`[${a}]${s.name}`)}!${r.value}`;
		});
	};
	return {
		rewrite: c,
		rewriteName: c,
		finish: () => {
			if (i.size) {
				let a = [], s = 0;
				for (let t of e.sheets.filter((e) => i.has(e))) {
					let n = {};
					e._ensureSpills(t);
					let r = /* @__PURE__ */ new Set([...t.cells.keys(), ...e._spills.get(t.id)?.cover.keys() || []]);
					for (let i of r) {
						let [r, a] = i.split(",").map(Number), o = e.getValue(t.id, r, a);
						if (o != null) {
							if (++s > 1048576) throw Error("The supporting-cell cache is too large to copy.");
							n[i] = o;
						}
					}
					a.push({
						name: t.name,
						cells: n,
						visibility: {
							hiddenRows: [...t.hiddenRows],
							hiddenCols: [...t.hiddenCols],
							filteredRows: [...t.filterHidden]
						}
					});
				}
				let c = o ? e.names.map((n) => {
					let r = n.sheet ? e.sheetByName(n.sheet) : t, i = Ul(e, r, n.ref, e.tableNames());
					for (let t of e.tableNames()) i = e.structuredToA1(r.id, 0, 0, i, t, !0);
					return n.relative || (i = I(i, (e) => ({
						...e,
						absR1: !0,
						absR2: !0,
						absC1: !0,
						absC2: !0
					}))), {
						name: n.name,
						ref: Ct(i),
						...n.sheet ? { sheet: a.findIndex((e) => L(e.name) === L(n.sheet)) } : {}
					};
				}) : [];
				r.push({
					target: n,
					sheets: a,
					names: c
				});
			}
			return r.length ? ji({
				version: 1,
				books: r
			}) : null;
		}
	};
}
//#endregion
//#region src/core/native-sparkline-data.js
function Kl(e, t, n, r) {
	if (!n) return null;
	try {
		let i = be(n), a = e.sheet(t);
		if (i.length !== 1) return e.formulaLocation(n, a.name, r);
		let o = i[0];
		if (o.type === "ref" && !o.sheetEnd) {
			let t = B(o.text, o.sheet || a.name);
			if (!t) return null;
			if (o.spill) {
				let n = e.sheetByName(t.sheet), r = n && e.spillRangeAt(n.id, t.r1, t.c1);
				return r ? {
					...t,
					...r
				} : null;
			}
			return t;
		}
		if (o.type === "name") return e.namedLocation(o.value, o.sheet || a.name, r);
		if (o.type === "tref") return e.formulaLocation(n, a.name, r);
	} catch {}
	return null;
}
function ql(e, t, n, r) {
	let i = (e) => e && !e.sheetEnd && (e.r1 === e.r2 || e.c1 === e.c2) ? Math.max(e.r2 - e.r1 + 1, e.c2 - e.c1 + 1) : null;
	return r.some((r) => {
		let a = B(r.ref), o = {
			r: a.r1,
			c: a.c1
		}, s = i(Kl(e, t, n, o)), c = i(Kl(e, t, r.formula, o));
		return s != null && c != null && s !== c;
	});
}
function Jl(e, t) {
	return Object.fromEntries([
		"Series",
		"Negative",
		"Axis",
		"Markers",
		"First",
		"Last",
		"High",
		"Low"
	].map((n) => [n.toLowerCase(), Yl(e[`color${n}`], t)]));
}
function Yl(e, t) {
	let n = (e?.theme == null ? e?.rgb ? `#${e.rgb.slice(-6)}` : e?.indexed == null ? null : t.indexed[e.indexed] : t.theme[e.theme]) || "#000000";
	return e?.tint ? `#${qe(n.slice(1), e.tint)}` : n.toLowerCase();
}
//#endregion
//#region src/core/native-sparklines.js
var Xl = [
	"dateAxis",
	"markers",
	"high",
	"low",
	"first",
	"last",
	"negative",
	"displayXAxis",
	"displayHidden",
	"rightToLeft"
], Zl = [
	"colorSeries",
	"colorNegative",
	"colorAxis",
	"colorMarkers",
	"colorFirst",
	"colorLast",
	"colorHigh",
	"colorLow"
], Ql = {
	type: [
		"line",
		"column",
		"stacked"
	],
	displayEmptyCellsAs: [
		"zero",
		"gap",
		"span"
	],
	minAxisType: [
		"individual",
		"group",
		"custom"
	],
	maxAxisType: [
		"individual",
		"group",
		"custom"
	]
}, $l = (e) => {
	throw Error(`Invalid native sparkline ${e}`);
}, eu = (e, t, n = -Infinity, r = Infinity) => {
	let i = String(e).trim();
	/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(i) || $l(t);
	let a = Number(i);
	return (!Number.isFinite(a) || a < n || a > r) && $l(t), a;
}, tu = (e, t, n) => (/^\+?\d+$/.test(String(e).trim()) || $l(t), eu(e, t, 0, n)), nu = (e, t) => {
	if (e === !0 || e === !1) return e;
	let n = String(e).trim();
	return [
		"0",
		"1",
		"false",
		"true"
	].includes(n) || $l(t), n === "1" || n === "true";
}, ru = (e) => ((typeof e != "string" || !e.trim() || e.length > 32767 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(e)) && $l("formula"), e);
function iu(e) {
	typeof e != "string" && $l("destination");
	let t = B(e.trim());
	return (!t || t.r1 !== t.r2 || t.c1 !== t.c2) && $l("destination"), Ce(t.c1) + (t.r1 + 1);
}
function au(e) {
	let t = {};
	return e.rgb != null && (/^[\da-f]{8}$/i.test(e.rgb) || $l("color rgb"), t.rgb = e.rgb.toUpperCase()), e.theme != null && (t.theme = tu(e.theme, "color theme", 11)), e.indexed != null && (t.indexed = tu(e.indexed, "color indexed", 4294967295)), e.tint != null && (t.tint = eu(e.tint, "color tint", -1, 1)), t;
}
function ou(e) {
	Array.isArray(e) || $l("groups");
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = e.map((e) => {
		(!e || typeof e != "object") && $l("group");
		let r = {};
		for (let [t, n] of Object.entries(Ql)) r[t] = e[t] ?? n[0], n.includes(r[t]) || $l(t);
		for (let t of Xl) r[t] = e[t] != null && nu(e[t], t);
		r.lineWeight = eu(e.lineWeight ?? .75, "lineWeight", 0, 1584);
		for (let [t, n] of [["manualMin", "minAxisType"], ["manualMax", "maxAxisType"]]) r[n] === "custom" && (r[t] = eu(e[t], t));
		for (let t of Zl) e[t] != null && (r[t] = au(e[t]));
		return e.dateFormula != null && (r.dateFormula = ru(e.dateFormula)), e.uid != null && (/^\{[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}\}$/i.test(e.uid) || $l("uid"), r.uid = e.uid.toUpperCase(), n.has(r.uid) && $l("duplicate uid"), n.add(r.uid)), (!Array.isArray(e.sparklines) || !e.sparklines.length) && $l("sparklines"), r.sparklines = e.sparklines.map((e) => {
			(!e || typeof e != "object") && $l("sparkline");
			let n = iu(e.ref);
			return t.has(n) && $l("duplicate destination"), t.add(n), {
				...e.formula == null ? {} : { formula: ru(e.formula) },
				ref: n
			};
		}), r;
	});
	return n.size && n.size !== r.length && $l("incomplete group identities"), r;
}
function su(e, t) {
	let n = !1, r = e.map((e) => {
		let r = e.dateFormula == null ? void 0 : t(e.dateFormula, e), i = r !== e.dateFormula, a = e.sparklines.map((e) => {
			let n = e.formula == null ? void 0 : t(e.formula, e);
			return n === e.formula ? e : (i = !0, {
				...e,
				formula: n
			});
		});
		return i ? (n = !0, {
			...e,
			...r == null ? {} : { dateFormula: r },
			sparklines: a
		}) : e;
	});
	return n ? r : e;
}
function cu(e, t) {
	let n = !1, r = e.flatMap((e) => {
		let r = !1, i = e.sparklines.flatMap((e) => {
			let n = t(B(e.ref));
			if (!n) return r = !0, [];
			let i = Ce(n.c1) + (n.r1 + 1);
			return i === e.ref ? [e] : (r = !0, [{
				...e,
				ref: i
			}]);
		});
		return r ? (n = !0, i.length ? [{
			...e,
			sparklines: i
		}] : []) : [e];
	});
	return n ? r : e;
}
var lu = (e) => (e || []).reduce((e, t) => e + 1 + t.sparklines.length, 0), uu = /* @__PURE__ */ new WeakMap();
function du(e, t, n) {
	let r = new Map(t.map((e, t) => [e, t])), i = new Map(n.map((e, t) => [e, t])), a = {
		groups: ou(e.sparklineGroups.flatMap((e) => {
			let t = e.sparklines.flatMap((e) => {
				let t = B(e.ref), n = r.get(t.r1), a = i.get(t.c1);
				return n == null || a == null ? [] : [{
					...e,
					ref: Se(n, a)
				}];
			});
			return t.length ? [{
				...e,
				sparklines: t
			}] : [];
		})),
		rows: [...t],
		cols: [...n],
		sheetName: e.name
	};
	return uu.set(a, e), a;
}
function fu(e, t, n) {
	if (!e || !Array.isArray(e.rows) || !Array.isArray(e.cols) || e.rows.length !== t || e.cols.length !== n || typeof e.sheetName != "string" || !e.sheetName || e.sheetName.length > 31) return null;
	let r = (e, t) => e.every((n, r) => Number.isInteger(n) && n >= 0 && n <= t && (r === 0 || n > e[r - 1]));
	if (!r(e.rows, 1048575) || !r(e.cols, 16383)) return null;
	try {
		let r = ou(e.groups);
		return r.some((e) => e.sparklines.some((e) => {
			let r = B(e.ref);
			return r.r1 >= t || r.c1 >= n;
		})) ? null : {
			groups: r,
			rows: [...e.rows],
			cols: [...e.cols],
			sheetName: e.sheetName
		};
	} catch {
		return null;
	}
}
function pu(e, t, n, r, i, a, o, s) {
	let c = fu(e, n, r);
	if (!c) return null;
	let l = uu.get(e) === t, u = (e) => {
		if (c.sheetName === t.name) return e;
		try {
			let t = be(e);
			if (t.length === 1 && t[0].type === "name" && !t[0].sheet) return `${De(c.sheetName)}!${e.trim()}`;
		} catch {}
		return I(e, (e) => e.sheet == null ? {
			...e,
			sheet: c.sheetName
		} : e);
	};
	return {
		groups: c.groups.map((e) => {
			let t = [];
			for (let l = 0; l < o.rows; l++) for (let d = 0; d < o.cols; d++) for (let o of e.sparklines) {
				let e = B(o.ref), f = i + l * n + (s ? e.c1 : e.r1), p = a + d * r + (s ? e.r1 : e.c1);
				f < 0 || p < 0 || f > 1048575 || p > 16383 || t.push({
					ref: Se(f, p),
					...o.formula == null ? {} : { formula: u(F(o.formula, f - c.rows[e.r1], p - c.cols[e.c1])) }
				});
			}
			return {
				...e,
				...e.dateFormula == null ? {} : { dateFormula: u(e.dateFormula) },
				sparklines: t
			};
		}),
		join: l
	};
}
var mu = ({ uid: e, sparklines: t, ...n }) => JSON.stringify(n);
function hu(e, t, n) {
	if (!t || !e.length && !t.groups.length) return e;
	let r = new Set(n.map((e) => Se(e.r, e.c))), i = e.map((e) => ({
		...e,
		sparklines: e.sparklines.filter((e) => !r.has(e.ref))
	}));
	for (let e of t.groups) {
		let n = e.sparklines.filter((e) => r.has(e.ref));
		if (!n.length) continue;
		let a = t.join && i.find((t) => t.uid === e.uid && mu(t) === mu(e));
		a ? a.sparklines.push(...n) : i.push({
			...e,
			uid: `{${crypto.randomUUID().toUpperCase()}}`,
			sparklines: n
		});
	}
	let a = i.filter((e) => e.sparklines.length);
	return JSON.stringify(e) === JSON.stringify(a) ? e : a;
}
//#endregion
//#region src/core/native-sparkline-import.js
function gu(e, t, n, r, i, a, o) {
	let s = e.sheet(t), c = i - n.r1, l = a - n.c1;
	if (!s.sparklineGroups.length && !r.sparklineGroups.length) return null;
	let u = Array.from({ length: n.r2 - n.r1 + 1 }, (e, t) => n.r1 + t), d = Array.from({ length: n.c2 - n.c1 + 1 }, (e, t) => n.c1 + t), f = du(s, u, d), p = (e) => I(e, (e) => {
		if (e.sheetEnd || e.sheet && e.sheet.toLowerCase() !== s.name.toLowerCase()) return e;
		let { sheet: t, ...n } = e;
		return n;
	}), m = (t, n) => {
		try {
			let r = be(t);
			if (r.length === 1 && r[0].type === "name") {
				let i = r[0], a = e.namedEntry(i.value, i.sheet || s.name), o = a && (a.relative ? Ae(a.ref, n.r, n.c) : a.ref), c = o && e.parseNamedRef(o);
				if (c && !c.sheetEnd && c.sheet?.toLowerCase() === s.name.toLowerCase()) return p(Oe(c));
				if (!i.sheet) return `${De(s.name)}!${t.trim()}`;
			}
		} catch {}
		return p(t);
	};
	return f.groups = f.groups.map((t) => {
		let n = B(t.sparklines[0].ref), r = {
			r: u[n.r1],
			c: d[n.c1]
		}, i = Jl(t, He(e.colorPalette)), a = Jl(t, He(o)), s = {};
		for (let [e, t] of Object.entries(i)) t !== a[e] && (s[`color${e[0].toUpperCase()}${e.slice(1)}`] = { rgb: `FF${t.slice(1).toUpperCase()}` });
		return {
			...t,
			...s,
			...t.dateFormula == null ? {} : { dateFormula: F(m(t.dateFormula, r), c, l) },
			sparklines: t.sparklines.map((e) => {
				let t = B(e.ref);
				return {
					...e,
					...e.formula == null ? {} : { formula: m(e.formula, {
						r: u[t.r1],
						c: d[t.c1]
					}) }
				};
			})
		};
	}), f.sheetName = r.name, f;
}
//#endregion
//#region src/core/packed-move-refs.js
function _u(e, t, n, r, i, a) {
	let o = new Map(n.map((e, t) => [e, t])), s = new Map(r.map((e, t) => [e, t])), c = !R(e, t), l = (e) => {
		if (e.sheetEnd || ["rows", "cols"].includes(e.kind)) return null;
		let t = o.get(e.r1), n = s.get(e.c1);
		return t == null || n == null || o.get(e.r2) - t !== e.r2 - e.r1 || s.get(e.c2) - n !== e.c2 - e.c1 ? null : {
			...e,
			r1: i + t,
			r2: i + t + e.r2 - e.r1,
			c1: a + n,
			c2: a + n + e.c2 - e.c1
		};
	};
	return {
		destinationCell: (e, t) => o.has(e) && s.has(t) ? {
			r: i + o.get(e),
			c: a + s.get(t)
		} : null,
		sourceCell: (e, t) => o.has(e) && s.has(t),
		targetCell: (e, t) => e >= i && e < i + n.length && t >= a && t < a + r.length,
		follow: (n, r) => I(n, (n) => {
			if (!R(n.sheet ?? r, e)) return n;
			let i = l(n);
			return i ? {
				...i,
				...n.sheet != null || c ? { sheet: t } : {}
			} : n;
		}),
		carry: (n) => I(n, (n) => {
			if (!R(n.sheet ?? e, e)) return n;
			let r = l(n);
			return r ? {
				...r,
				...n.sheet == null ? {} : { sheet: t }
			} : c && n.sheet == null ? {
				...n,
				sheet: e
			} : n;
		})
	};
}
//#endregion
//#region src/core/validation-paste.js
var vu = (e) => e.type === "formula" || e.type === "list" && e.relativeSource === !0 && dr(e.source), yu = (e) => ({
	...e,
	range: { ...e.range },
	...Array.isArray(e.source) ? { source: [...e.source] } : {},
	...e.colors ? { colors: { ...e.colors } } : {}
}), bu = (e, t, n = e.id) => ({
	...yu(e),
	id: n,
	range: t,
	...vu(e) ? { source: F(e.source, t.r1 - e.range.r1, t.c1 - e.range.c1) } : {}
});
function xu(e, t, n) {
	let r = (e, t, n) => {
		let r = e.findIndex((e) => e >= t && e <= n);
		if (r < 0) return null;
		let i = r;
		for (; i + 1 < e.length && e[i + 1] >= t && e[i + 1] <= n;) i++;
		return [r, i];
	};
	return e.flatMap((e) => {
		let i = r(t, e.range.r1, e.range.r2), a = r(n, e.range.c1, e.range.c2);
		return i && a ? [{
			rule: yu(e),
			range: {
				r1: i[0],
				c1: a[0],
				r2: i[1],
				c2: a[1]
			}
		}] : [];
	});
}
function Su(e, t, n, r, i, a, o = !1) {
	return Array.isArray(e) ? e.flatMap((e) => {
		let s = e.range, c = [], l = (t, n, a) => {
			if (o || s[t === "r" ? "r1" : "c1"] !== 0 || s[t === "r" ? "r2" : "c2"] !== n - 1) return !1;
			if (!vu(e.rule)) return !0;
			let c = t === "r" ? (a - 1) * n : 0, l = t === "c" ? (a - 1) * n : 0, u = F(e.rule.source, r + s.r1 - e.rule.range.r1, i + s.c1 - e.rule.range.c1);
			return !/#REF!/i.test(u) && F(u, c, l) === F(e.rule.source, r + s.r1 - e.rule.range.r1 + c, i + s.c1 - e.rule.range.c1 + l);
		}, u = l("r", t, a.rows), d = l("c", n, a.cols);
		for (let l = 0; l < (u ? 1 : a.rows); l++) for (let f = 0; f < (d ? 1 : a.cols); f++) {
			let p = r + l * t, m = i + f * n, h = o ? {
				r1: p + s.c1,
				c1: m + s.r1,
				r2: p + s.c2,
				c2: m + s.r2
			} : {
				r1: p + s.r1,
				c1: m + s.c1,
				r2: p + s.r2 + (u ? (a.rows - 1) * t : 0),
				c2: m + s.c2 + (d ? (a.cols - 1) * n : 0)
			};
			c.push(bu(e.rule, h));
		}
		return c;
	}) : null;
}
function Cu(e, t, n, r) {
	if (t === null || !n.length || !e.length && !t.length) return e;
	let i = sn(e.map((e, t) => ({
		range: e.range,
		rule: e,
		index: t
	})), n), a = un(i, (e) => e.index).sort((e, t) => e.index - t.index).map(({ rule: e, range: t }) => [
		"r1",
		"c1",
		"r2",
		"c2"
	].every((n) => t[n] === e.range[n]) ? e : bu(e, t, r())), o = Sn(n), s = t.flatMap((e) => o.map(({ range: t }) => U(e.range, t)).filter(Boolean).map((t) => bu(e, t, r())));
	return !s.length && a.length === e.length && a.every((t, n) => t === e[n]) ? e : [...a, ...s];
}
//#endregion
//#region src/core/conditional-move.js
var wu = /* @__PURE__ */ new Set([
	"dup",
	"unique",
	"top",
	"bottom",
	"scale",
	"databar",
	"icons"
]), Tu = (e, t) => e.r1 >= t.r1 && e.r2 <= t.r2 && e.c1 >= t.c1 && e.c2 <= t.c2, Eu = (e, t) => [
	"r1",
	"r2",
	"c1",
	"c2"
].every((n) => e[n] === t[n]), Du = (e, t) => ({
	r1: e.r1 + t.target.r1 - t.source.r1,
	r2: e.r2 + t.target.r1 - t.source.r1,
	c1: e.c1 + t.target.c1 - t.source.c1,
	c2: e.c2 + t.target.c1 - t.source.c1
}), Ou = (e) => un(e.map((e) => ({ range: e })), () => 0).map((e) => e.range), ku = (e, t) => e.every((e) => t.reduce((e, t) => cn(e, t), [{ range: e }]).length === 0);
function Au(e, t, n, r) {
	let i = (e) => {
		let t = [];
		for (let n = 0; n < e.length; n++) {
			let r = n;
			for (; n + 1 < e.length && e[n + 1] === e[n] + 1;) n++;
			t.push({
				lo: e[r],
				hi: e[n],
				offset: r
			});
		}
		return t;
	};
	return i(e).flatMap((e) => i(t).map((t) => ({
		source: {
			r1: e.lo,
			r2: e.hi,
			c1: t.lo,
			c2: t.hi
		},
		target: {
			r1: n + e.offset,
			r2: n + e.offset + e.hi - e.lo,
			c1: r + t.offset,
			c2: r + t.offset + t.hi - t.lo
		}
	})));
}
function ju(e, t, n, r, i) {
	let a = e.range, o = /* @__PURE__ */ new Set([a.r1, a.r2 + 1]), s = /* @__PURE__ */ new Set([a.c1, a.c2 + 1]), c = (e, t, n, r) => {
		t > n && t <= r && e.add(t);
	}, l = (e) => {
		c(o, e.r1, a.r1, a.r2), c(o, e.r2 + 1, a.r1, a.r2), c(s, e.c1, a.c1, a.c2), c(s, e.c2 + 1, a.c1, a.c2);
	};
	for (let e of i) t === n && U(a, e.source) && l(e.source), t === r && U(a, e.target) && l(e.target);
	let u = On(e);
	u && I(e[u], (e) => {
		if (e.sheetEnd || ["rows", "cols"].includes(e.kind) || !R(e.sheet || t.name, n.name)) return e;
		for (let t of i) {
			let n = { ...a }, r = !0;
			for (let i of ["r", "c"]) for (let o of [1, 2]) {
				let s = e[`${i}${o}`];
				if (e[`abs${i.toUpperCase()}${o}`]) (s < t.source[`${i}1`] || s > t.source[`${i}2`]) && (r = !1);
				else {
					let e = s - a[`${i}1`];
					n[`${i}1`] = Math.max(n[`${i}1`], t.source[`${i}1`] - e), n[`${i}2`] = Math.min(n[`${i}2`], t.source[`${i}2`] - e);
				}
			}
			r && n.r1 <= n.r2 && n.c1 <= n.c2 && l(n);
		}
		return e;
	});
	let d = [...o].sort((e, t) => e - t), f = [...s].sort((e, t) => e - t), p = [];
	for (let e = 0; e < d.length - 1; e++) for (let t = 0; t < f.length - 1; t++) p.push({
		r1: d[e],
		r2: d[e + 1] - 1,
		c1: f[t],
		c2: f[t + 1] - 1
	});
	return p;
}
function Mu(e, t, n, r, i, a) {
	let o = t !== n, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map();
	for (let t of e) for (let [e, n] of t.rules.entries()) if (wu.has(n.type)) {
		let r = n.statisticsRange || (["dup", "unique"].includes(n.type) ? n.duplicateRange : null), { id: i, range: a, ...o } = n, c = JSON.stringify([t.id, r ? o : e]);
		s.has(c) || s.set(c, {
			owner: t,
			rules: [],
			domain: r,
			paint: []
		}), s.get(c).rules.push(n), s.get(c).paint.push(n.range);
	}
	for (let e of s.values()) {
		let t = e.domain ? an(e.domain) : e.paint;
		if (!(!t?.length || t.some((t) => t.sheet && !R(t.sheet, e.owner.name))) && !(!ku(t, e.paint) || !ku(e.paint, t))) for (let t of e.rules) c.set(t, e);
	}
	let l = (e, i, a) => I(e, (e) => {
		if (e.sheetEnd || ["rows", "cols"].includes(e.kind) || !R(e.sheet || i.name, t.name)) return e;
		let s = r.find((t) => Tu(e, t.source));
		if (!s) return e;
		let c = {
			...e,
			...Du(e, s)
		};
		return (e.sheet != null || o && !a) && (c.sheet = n.name), c;
	}), u = new Map(e.map((e) => [e, []])), d = /* @__PURE__ */ new Map();
	for (let o of e) for (let [e, s] of o.rules.entries()) {
		let f = c.get(s), p = !1;
		for (let c of ju(s, o, t, n, r)) {
			let m = o === t ? r.find((e) => Tu(c, e.source)) : null;
			if (!m && o === n && r.some((e) => Tu(c, e.target))) continue;
			let h = m ? n : o, g = m ? Du(c, m) : c, _ = wn(s, c.r1 - s.range.r1, c.c1 - s.range.c1);
			if (_ = An(_, (e, t) => f && ["statisticsRange", "duplicateRange"].includes(t) ? e : l(e, o, !!m)), s.type === "bands" && (!Eu(c, s.range) || m)) {
				let e = an(s.bandOrigin || "")?.[0] || s.range;
				if (m) {
					let t = a(o, e, c.r1), n = s.header !== !1 && t === 0, r = (t - (s.header === !1 ? 0 : 1)) % 2 != 0;
					_ = {
						..._,
						header: n,
						bandOrigin: Vn([g]),
						...!n && r ? {
							color1: s.color2,
							color2: s.color1
						} : {}
					};
				} else _ = {
					..._,
					bandOrigin: s.bandOrigin || Vn([s.range])
				};
			}
			_ = {
				..._,
				range: g,
				id: p ? i() : s.id
			}, p = !0;
			let v = {
				rule: _,
				original: s,
				priority: e,
				moved: !!m,
				owner: o
			};
			if (u.get(h).push(v), f) {
				d.has(f) || d.set(f, /* @__PURE__ */ new Map());
				let e = d.get(f);
				e.has(h) || e.set(h, []), e.get(h).push(v);
			}
		}
	}
	for (let e of d.values()) for (let t of e.values()) {
		let e = Vn(Ou(t.map((e) => e.rule.range)));
		for (let n of t) {
			let r = n.original;
			(t.length > 1 || r.statisticsRange || !Eu(n.rule.range, r.range)) && (n.rule.statisticsRange = e), ["dup", "unique"].includes(r.type) && r.duplicateRange && (n.rule.duplicateRange = e);
		}
	}
	return new Map([...u].map(([e, t]) => {
		o && e === n && t.sort((e, t) => Number(t.moved) - Number(e.moved) || e.priority - t.priority);
		let r = t.map((e) => e.rule);
		return [e, r.length === e.rules.length && r.every((t, n) => Eu(t.range, e.rules[n].range) && Object.keys(t).every((r) => r === "range" || t[r] === e.rules[n][r])) ? e.rules : r];
	}));
}
//#endregion
//#region src/core/conditional-paste.js
var Nu = (e, t) => [
	"r1",
	"c1",
	"r2",
	"c2"
].every((n) => e[n] === t[n]), Pu = /* @__PURE__ */ new Set([
	"dup",
	"unique",
	"top",
	"bottom",
	"scale",
	"databar",
	"icons"
]), Fu = (e) => ({
	...e,
	range: { ...e.range },
	style: pe(e.style)
});
function Iu(e, t) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
	for (let t of e) if (["dup", "unique"].includes(t.type) && t.duplicateRange) {
		let e = JSON.stringify([
			t.type,
			t.duplicateRange,
			t.style,
			t.stopIfTrue
		]);
		n.has(e) || n.set(e, []), n.get(e).push(t);
	}
	let i = (e, t) => e.every((e) => {
		let n = [{ range: e }];
		for (let e of t) if (n = cn(n, e), !n.length) return !0;
		return !1;
	});
	for (let e of n.values()) {
		let n = an(e[0].duplicateRange);
		if (!n?.length || n.some((e) => e.sheet && e.sheet.toLowerCase() !== t?.toLowerCase())) continue;
		let a = e.map((e) => e.range);
		if (i(n, a) && i(a, n)) for (let t of e) r.add(t);
	}
	return r;
}
function Lu(e, t, n, r) {
	let i = Iu(e, r), a = (e, t, n) => {
		let r = e.findIndex((e) => e >= t && e <= n);
		if (r < 0) return null;
		let i = r;
		for (; i + 1 < e.length && e[i + 1] >= t && e[i + 1] <= n;) i++;
		return [r, i];
	};
	return e.flatMap((e) => {
		let r = a(t, e.range.r1, e.range.r2), o = a(n, e.range.c1, e.range.c2);
		return r && o ? [{
			...i.has(e) ? { nativeDuplicates: !0 } : {},
			rule: Fu(e),
			range: {
				r1: r[0],
				c1: o[0],
				r2: r[1],
				c2: o[1]
			},
			source: {
				r: t[r[0]],
				c: n[o[0]]
			}
		}] : [];
	});
}
function Ru(e, t, n, r, i, a, o = !1, s = null) {
	if (!Array.isArray(e)) return null;
	let c = [], l = /* @__PURE__ */ new Map();
	for (let [u, d] of e.entries()) {
		let e = d.range, f = (t, n, a) => {
			if (d.rule.pivotRuleIds?.length || o || d.rule.type === "bands" || e[t === "r" ? "r1" : "c1"] !== 0 || e[t === "r" ? "r2" : "c2"] !== n - 1) return !1;
			let s = t === "r" ? (a - 1) * n : 0, c = t === "c" ? (a - 1) * n : 0;
			return Dn(d.rule).every((t) => {
				if (["statisticsRange", "bandOrigin"].includes(t)) return !0;
				let n = d.rule[t];
				if (t !== On(d.rule)) return F(n, s, c) === n;
				let a = F(n, r + e.r1 - d.rule.range.r1, i + e.c1 - d.rule.range.c1);
				return !/#REF!/i.test(a) && F(a, s, c) === F(n, r + e.r1 - d.rule.range.r1 + s, i + e.c1 - d.rule.range.c1 + c);
			});
		}, p = f("r", t, a.rows), m = f("c", n, a.cols);
		for (let f = 0; f < (p ? 1 : a.rows); f++) for (let h = 0; h < (m ? 1 : a.cols); h++) {
			let g = r + f * t, _ = i + h * n, v = o ? {
				r1: g + e.c1,
				c1: _ + e.r1,
				r2: g + e.c2,
				c2: _ + e.r2
			} : {
				r1: g + e.r1,
				c1: _ + e.c1,
				r2: g + e.r2 + (p ? (a.rows - 1) * t : 0),
				c2: _ + e.c2 + (m ? (a.cols - 1) * n : 0)
			}, y = An(d.rule, (e, t) => {
				let n = t === On(d.rule) ? {
					r: d.rule.range.r1,
					c: d.rule.range.c1
				} : d.source;
				return F(e, v.r1 - n.r, v.c1 - n.c);
			}), b = {
				...Bt(Fu(y), s?.(f, h)),
				range: v
			};
			if (delete b.statisticsRange, delete b.bandOrigin, c.push(b), Pu.has(d.rule.type)) {
				let { id: e, range: t, ...n } = d.rule, r = JSON.stringify([d.rule.statisticsRange || d.nativeDuplicates ? n : u, d.nativeDuplicates]);
				l.has(r) || l.set(r, []), l.get(r).push({
					rule: b,
					native: d.nativeDuplicates === !0
				});
			}
		}
	}
	for (let e of l.values()) {
		let t = un(e.map(({ rule: e }) => ({ range: e.range })), () => 0).map((e) => e.range), n = Vn(t);
		for (let { rule: t, native: r } of e) (e.length > 1 || r) && (t.statisticsRange = n), r && (t.duplicateRange = n);
	}
	return c;
}
function zu(e, t, n = null, r = !1, i = null) {
	if (e.type === "bands") return {
		...e,
		bandOrigin: e.bandOrigin || Vn([e.range])
	};
	if (n && e.statisticsRange) {
		let r = (an(e.statisticsRange) || []).map((e) => ({ range: e })), a = [], o = [];
		for (let e of r) if (e.range.sheet && e.range.sheet.toLowerCase() !== i?.toLowerCase()) o.push(e);
		else {
			let { sheet: t, ...n } = e.range;
			a.push({ range: n });
		}
		t = [...un(sn(a, n), () => 0), ...o].map((e) => e.range);
	}
	let a = Vn(t);
	return Pu.has(e.type) ? {
		...e,
		statisticsRange: a,
		...r ? { duplicateRange: a } : {}
	} : e;
}
function Bu(e, t, n) {
	return {
		...Fu(wn(e, t.r1 - e.range.r1, t.c1 - e.range.c1)),
		id: n,
		range: t
	};
}
function Vu(e, t, n, r, i) {
	if (t === null || !n.length || !e.length && !t.length) return e;
	let a = Iu(e, i), o = e.map((e, t) => ({
		range: e.range,
		rule: e,
		index: t
	})), s = sn(o, n), c = un(s, (e) => e.index).sort((e, t) => e.index - t.index), l = /* @__PURE__ */ new Map();
	for (let e of c) l.has(e.index) || l.set(e.index, []), l.get(e.index).push(e.range);
	let u = c.map(({ rule: e, range: t, index: o }) => {
		let s = Nu(e.range, t), c = !s || e.statisticsRange || a.has(e) ? zu(a.has(e) ? {
			...e,
			statisticsRange: e.duplicateRange
		} : e, l.get(o), n, a.has(e), i) : e, u = c.statisticsRange === e.statisticsRange || a.has(e) && !e.statisticsRange && c.duplicateRange === e.duplicateRange;
		return s && u ? e : Bu(c, t, s ? e.id : r());
	});
	if (!t.length) return u.length === e.length && u.every((t, n) => t === e[n]) ? e : u;
	let d = Sn(n);
	return [...t.flatMap((e) => {
		let t = d.map(({ range: t }) => U(e.range, t)).filter(Boolean), n = e.statisticsRange && an(e.statisticsRange), i = n ? n.flatMap((e) => d.map(({ range: t }) => U(e, t)).filter(Boolean)) : t, a = Pu.has(e.type) && (i.length > 1 || n) ? {
			...e,
			statisticsRange: Vn(i),
			...e.statisticsRange && e.duplicateRange === e.statisticsRange ? { duplicateRange: Vn(i) } : {}
		} : e, o = e.type === "bands" && t.some((t) => !Nu(t, e.range)) ? zu(a, t) : a;
		return t.map((e) => Bu(o, e, r()));
	}), ...u];
}
//#endregion
//#region src/core/shared-borders.js
var Hu = {
	bt: "bb",
	bb: "bt",
	bl: "br",
	br: "bl"
}, Uu = {
	bt: "r1",
	bb: "r2",
	bl: "c1",
	br: "c2"
}, Wu = {
	dotted: 1,
	dashed: 2,
	solid: 3,
	double: 4
}, Gu = Symbol("displayBorderPriority");
function Ku(e, t) {
	return (e.priority || 0) - (t.priority || 0) || e.width - t.width || (Wu[e.style] || 0) - (Wu[t.style] || 0);
}
function qu(e, t, n) {
	let r = {};
	for (let i of Object.keys(Hu)) {
		let a = t && Object.hasOwn(t, i), o = e && Object.hasOwn(e, i), s = a ? t : o ? e : n;
		if (!s?.[i] && !a) continue;
		let c = s[i] ? s[`${i}Border`] || s : null, l = c ? st(c) : null;
		r[i] = {
			pen: c,
			priority: a ? 2 : o ? e[Gu]?.[i] ?? 1 : 0,
			width: l ? parseFloat(l.width) : 0,
			style: l?.style
		};
	}
	return r;
}
function Ju({ read: e, neighbor: t, mergeAt: n = () => null }) {
	let r = /* @__PURE__ */ new Map(), i = (t, i, a) => {
		let o = n(t, i);
		if (o && o[Uu[a]] !== (a === "bt" || a === "bb" ? t : i)) return null;
		let s = `${t},${i}`;
		if (!r.has(s)) {
			let { style: n, conditional: a, table: o } = e(t, i);
			r.set(s, qu(n, a, o));
		}
		return r.get(s)[a];
	};
	return (e, n, a, o, s) => {
		let c = qu(a, o, s), l = {};
		r.set(`${e},${n}`, c);
		for (let [r, a] of Object.entries(c)) {
			if (!a.pen) continue;
			let o = t(e, n, r), s = o && i(o[0], o[1], Hu[r]), c = s ? Ku(a, s) : 1;
			c < 0 || c === 0 && (r === "bb" || r === "br") || (l[r] = !0, l[`${r}Border`] = a.pen);
		}
		return l;
	};
}
//#endregion
//#region src/core/native-pivot-display.js
var Yu = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", Xu = /* @__PURE__ */ new WeakMap(), Zu = [
	"bt",
	"bb",
	"bl",
	"br"
], Qu = {
	align: null,
	valign: "bottom",
	wrap: !1,
	rot: 0,
	indent: 0
}, $u = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function ed(e) {
	let t = He(e.colorPalette);
	return {
		themes: {
			fontTheme: e.fontTheme,
			themeElements: { clrScheme: t.theme.map((e) => ({ rgb: e?.slice(1) })) },
			indexedColors: t.indexed.map((e) => e?.slice(1))
		},
		numberFormats: e.nativePivots?.formats
	};
}
function td(e, t, r = null) {
	let i = {
		...t,
		...e
	}, a = {}, o = Zn(i), s = Zn(t);
	for (let e of Object.keys(o)) (e === "color" ? !Ge(o[e], s[e]) : o[e] !== s[e]) && (a[e] = o[e]);
	let c = e && Object.hasOwn(e, "nativeFill") ? e.nativeFill : e && Object.hasOwn(e, "bg") ? null : r;
	if (n(e, r)) {
		let t = c && d(c, e?.bg) ? c : null;
		a.bg = t ? t.paint || "transparent" : e?.bg ?? "transparent", a.nativeFill = t;
	}
	let l = Kn(i), u = Kn(t);
	for (let e of Zu) (l[e] !== u[e] || !$u(l[`${e}Border`], u[`${e}Border`])) && (a[e] = l[e], a[`${e}Border`] = l[`${e}Border`]);
	for (let [e, n] of Object.entries(Qu)) (i[e] ?? n) !== (t?.[e] ?? n) && (a[e] = i[e] ?? n);
	if (!$u(qn(i), qn(t))) for (let e of it) a[e] = i[e] ?? null;
	return a;
}
function nd(e, t) {
	let n = { ...O(e.normalFont) };
	e.nativeNormalFill && Object.assign(n, {
		nativeFill: e.nativeNormalFill,
		bg: e.nativeNormalFill.paint || null
	});
	let r = e.nativeNormalStyle;
	if (!r) return n;
	let i = s(r.xf), a = l(i, "alignment", Yu);
	if (a.length > 1) throw Error("Invalid native Normal alignment");
	let o = r.border + (a[0] ? u(a[0]) : "");
	return Object.assign(n, hn(`<dxf xmlns="${Yu}">${o}</dxf>`, t.themes, t)), Object.assign(n, ft(r.numberFormat)), n;
}
function rd(e) {
	let t = e.nativePivots;
	if (!t?.tables?.length) return null;
	let n = Xu.get(e);
	if (n?.native === t && n.palette === e.colorPalette && n.fontTheme === e.fontTheme && n.normalFont === e.normalFont && n.normalFill === e.nativeNormalFill && n.normalXf === e.nativeNormalStyle?.xf && n.normalBorder === e.nativeNormalStyle?.border && n.normalFormat === e.nativeNormalStyle?.numberFormat) return n;
	n = {
		native: t,
		palette: e.colorPalette,
		fontTheme: e.fontTheme,
		normalFont: e.normalFont,
		normalFill: e.nativeNormalFill,
		normalXf: e.nativeNormalStyle?.xf,
		normalBorder: e.nativeNormalStyle?.border,
		normalFormat: e.nativeNormalStyle?.numberFormat,
		sheets: /* @__PURE__ */ new Map(),
		issues: [],
		normal: null
	};
	let r = ed(e), i = new Map(t.caches.map((e) => [e.key, e])), a;
	try {
		n.normal = nd(e, r);
	} catch (e) {
		a = e;
	}
	for (let e of t.tables) try {
		let o = gn(e, t), s = Cn(e, t);
		if (!o?.elements.some((e) => e.dxf) && !s.length) continue;
		if (a) throw a;
		let c = i.get(e.cache);
		if (!c) throw Error("Missing PivotTable cache");
		let l = en(e, c);
		if (l.pageFields.length && o?.elements.some((e) => e.dxf && ["pageFieldLabels", "pageFieldValues"].includes(e.type))) throw Error("Pivot style page-field region layout is not implemented");
		let u = mn([...on(l, o), ...dn(l, s)], r.themes, r);
		if (!u.length) continue;
		n.sheets.has(e.owner) || n.sheets.set(e.owner, []), n.sheets.get(e.owner).push({
			range: l.range,
			layers: u
		});
	} catch (t) {
		n.issues.push(Object.freeze({
			sheetId: e.owner,
			name: e.name,
			message: t.message
		}));
	}
	return Xu.set(e, n), n;
}
function id(e, t) {
	return !!rd(e)?.sheets.get(t)?.length;
}
function ad(e, t) {
	return (rd(e)?.issues || []).filter((e) => t == null || e.sheetId === t);
}
function od(e, t, n, r, i) {
	let a = rd(e), o = a?.sheets.get(t);
	if (!o?.length) return i;
	let s = i;
	return pn(o, n, r, (t) => {
		let o = Object.fromEntries(Zu.map((e) => [e, 0]));
		s = Mn(t.layers, n, r, {
			base: {
				...a.normal,
				...i
			},
			direct: td(i, a.normal, e.nativeNormalFill),
			borderPriorities: o
		}), s[Gu] = Object.freeze(o);
	}), s;
}
//#endregion
//#region src/core/border-regions.js
function sd(e, { color: t = void 0, style: n = void 0 } = {}) {
	let r = {
		bc: null,
		bs: null
	};
	for (let i of [
		"bt",
		"bb",
		"bl",
		"br"
	]) {
		r[i] = !!e?.[i];
		let a = e?.[`${i}Border`] || e;
		r[`${i}Border`] = r[i] ? {
			bs: n === void 0 ? a?.bs || "thin" : n || "thin",
			bc: t === void 0 ? a?.bc || null : t || null
		} : null;
	}
	return r;
}
var cd = (e) => e && (e.bt || e.bb || e.bl || e.br), ld = (e) => Object.fromEntries(_.filter((t) => Object.hasOwn(e, t)).map((t) => [t, e[t]]));
function ud(e, t, n) {
	let r = /* @__PURE__ */ new Set([t, n + 1]), i, a = () => {
		i && (r.add(i.first), r.add(i.last + 1));
	}, o = n - t + 1 < e.size ? Array.from({ length: n - t + 1 }, (n, r) => [t + r, e.get(t + r)]).filter(([, e]) => e) : [...e].filter(([e]) => e >= t && e <= n).sort(([e], [t]) => e - t);
	for (let [e, t] of o) {
		let n = ld(t);
		if (!Object.keys(n).length) continue;
		let r = JSON.stringify(n);
		i && i.last + 1 === e && i.signature === r ? i.last = e : (a(), i = {
			first: e,
			last: e,
			signature: r
		});
	}
	return a(), r;
}
function* dd(e, t, n, r, i, a = {}, o = sd) {
	let s = ud(e.rowStyles, t.r1, t.r2), c = ud(e.colStyles, t.c1, t.c2);
	for (let e of a.rows || []) e > t.r1 && e <= t.r2 && s.add(e);
	for (let e of a.cols || []) e > t.c1 && e <= t.c2 && c.add(e);
	vn(e.styleResets, t, (e) => {
		if (!e.keys.some((e) => _.includes(e))) return;
		let n = U(e.range, t);
		n && (s.add(n.r1), s.add(n.r2 + 1), c.add(n.c1), c.add(n.c2 + 1));
	});
	let l = [...s].sort((e, t) => e - t), u = [...c].sort((e, t) => e - t), d = /* @__PURE__ */ new Map();
	for (let e = 0; e < l.length - 1; e++) {
		let t = l[e], a = l[e + 1] - 1, s = /* @__PURE__ */ new Map(), c, f = () => {
			if (!c) return;
			let e = `${c.signature}:${c.range.c1},${c.range.c2}`, n = d.get(e);
			n && n.range.r2 + 1 === t ? (n.range.r2 = a, s.set(e, n), d.delete(e)) : s.set(e, c), c = null;
		};
		for (let e = 0; e < u.length - 1; e++) {
			let s = u[e], l = u[e + 1] - 1, d = i(n(t, s), t, s);
			if (!d) {
				f();
				continue;
			}
			let p = JSON.stringify(o(d));
			if (p === JSON.stringify(o(r(t, s)))) {
				f();
				continue;
			}
			c?.signature === p && c.range.c2 + 1 === s ? c.range.c2 = l : (f(), c = {
				range: {
					r1: t,
					c1: s,
					r2: a,
					c2: l
				},
				values: d,
				signature: p
			});
		}
		f();
		for (let { range: e, values: t } of d.values()) yield {
			range: e,
			values: t
		};
		d = s;
	}
	for (let { range: e, values: t } of d.values()) yield {
		range: e,
		values: t
	};
}
function* fd(e, t, n, r, i) {
	yield* dd(e, t, n, r, (e) => cd(e) ? sd(e, i) : null);
}
function pd(e, t, n, r, { wholeCols: i = !1, wholeRows: a = !1 } = {}) {
	let o = {
		bt: !i && n === t.r1,
		bb: !i && n === t.r2,
		bl: !(i && a) && r === t.c1,
		br: !a && r === t.c2
	};
	if (e === "all") return [
		"bt",
		"bb",
		"bl",
		"br"
	];
	if (e === "outer") return Object.keys(o).filter((e) => o[e]);
	if (e === "inner") return Object.keys(o).filter((e) => !o[e]);
	if (e === "horizontal") return ["bt", "bb"].filter((e) => !o[e]);
	if (e === "vertical") return ["bl", "br"].filter((e) => !o[e]);
	let s = {
		top: "bt",
		bottom: "bb",
		left: "bl",
		right: "br"
	}[e];
	return s && o[s] ? [s] : [];
}
function md(e) {
	let t = {
		bc: e?.bc || null,
		bs: e?.bs || "thin"
	};
	for (let n of [
		"bt",
		"bb",
		"bl",
		"br"
	]) {
		t[n] = !!e?.[n];
		let r = e?.[`${n}Border`];
		t[`${n}Border`] = r ? {
			bs: r.bs || "thin",
			bc: r.bc || null
		} : null;
	}
	return t;
}
function hd(e, t, n, r, i, a, o) {
	let s = pd(i, t, n, r, o);
	if (!s.length && [
		"top",
		"bottom",
		"left",
		"right"
	].includes(i)) return null;
	if (a.perSide || a.remove) {
		if (!s.length) return null;
		let t = ld(e || {});
		for (let n of s) {
			t[n] = !a.remove;
			let r = e?.[`${n}Border`] || e;
			t[`${n}Border`] = a.remove ? null : {
				bs: a.style === void 0 ? r?.bs || "thin" : a.style || "thin",
				bc: a.color === void 0 ? r?.bc || null : a.color || null
			};
		}
		return t;
	}
	let c = {
		...ld(e || {}),
		...Object.fromEntries(s.map((e) => [e, !0]))
	};
	if (cd(c)) {
		for (let [e, t] of [["bc", a.color], ["bs", a.style]]) if (t !== void 0) {
			!t || e === "bs" && t === "thin" ? delete c[e] : c[e] = t;
			for (let n of [
				"bt",
				"bb",
				"bl",
				"br"
			]) c[`${n}Border`] && (c[`${n}Border`] = {
				...c[`${n}Border`],
				[e]: t || (e === "bs" ? "thin" : null)
			});
		}
	} else delete c.bc, delete c.bs;
	return c;
}
function gd(e, t, n, r, i, a, o) {
	let s = hd(e, t, n, r, i, a, o);
	return s && (a.perSide || a.remove || cd(s)) ? md(s) : null;
}
//#endregion
//#region src/core/range-flags.js
function _d(e, t, n = null, r = null) {
	let i = n && new Set(n);
	return rn(e, t, (e) => {
		let t = i ? e.keys.filter((e) => !i.has(e)) : [];
		return t.length === e.keys.length ? [e] : [...t.length ? [{
			...e,
			keys: t
		}] : [], ...r ? fn(e.range, r).map((t) => ({
			...e,
			range: t
		})) : []];
	});
}
function vd(e) {
	let t = e.filter((e) => e.keys.length).map((e) => ({
		range: e.range,
		keys: [...new Set(e.keys)].sort()
	}));
	return un(t, (e) => e.keys.join(","));
}
var yd = (e, t, n, r, i, a = _n) => vd(Rn(e, t, n, r, i, a)), bd = (e, t, n, r) => vd(xn(e, t, n, r));
function xd(e, t) {
	return Array.isArray(e) ? vd(e.flatMap((e) => {
		let n = e?.range;
		if (!n || ![
			"r1",
			"r2",
			"c1",
			"c2"
		].every((e) => Number.isInteger(n[e])) || !Array.isArray(e.keys) || n.r1 < 0 || n.c1 < 0 || n.r2 > 1048575 || n.c2 > 16383 || n.r1 > n.r2 || n.c1 > n.c2) return [];
		let r = e.keys.filter((e) => t.includes(e));
		return r.length ? [{
			range: {
				r1: n.r1,
				c1: n.c1,
				r2: n.r2,
				c2: n.c2
			},
			keys: r
		}] : [];
	})) : [];
}
function Sd(e, t) {
	let n = sn(e, t);
	return n === e ? e : vd(n);
}
//#endregion
//#region src/core/ignored-errors.js
var Cd = [
	"calculatedColumn",
	"emptyCellReference",
	"evalError",
	"formula",
	"formulaRange",
	"listDataValidation",
	"numberStoredAsText",
	"twoDigitTextYear",
	"unlockedFormula"
], wd = (e) => xd(e, Cd), Td = [
	"font",
	"size",
	"bold",
	"italic",
	"underline",
	"strike",
	"color",
	"vertAlign",
	"outline",
	"shadow",
	"condense",
	"extend",
	"family",
	"charset",
	"scheme"
], Ed = [
	"bold",
	"italic",
	"strike",
	"outline",
	"shadow",
	"condense",
	"extend"
];
function Dd(e) {
	let t = {};
	if (!e || typeof e != "object" || Array.isArray(e)) return t;
	for (let n of Ed) typeof e[n] == "boolean" && (t[n] = e[n]);
	(typeof e.underline == "boolean" || [
		"none",
		"single",
		"double",
		"singleAccounting",
		"doubleAccounting"
	].includes(e.underline)) && (t.underline = e.underline), [
		"baseline",
		"superscript",
		"subscript"
	].includes(e.vertAlign) && (t.vertAlign = e.vertAlign);
	let n = typeof e.font == "string" && ut(nt(e.font, { fallbacks: !1 }));
	n && (t.font = n), Number.isFinite(e.size) && e.size > 0 && e.size <= 1636 / 3 && (t.size = e.size);
	let r = et(e.color);
	r && (t.color = r);
	for (let [n, r] of [["family", 5], ["charset", 255]]) Number.isInteger(e[n]) && e[n] >= 0 && e[n] <= r && (t[n] = e[n]);
	return [
		"major",
		"minor",
		"none"
	].includes(e.scheme) && (t.scheme = e.scheme), t;
}
function Od(e, t, n = t?.length) {
	if (!Array.isArray(e) || !e.length || e.length > 32767 || typeof t != "string") return null;
	let r = [], i = 0;
	for (let a of e) {
		if (!a || typeof a.text != "string" || !t.startsWith(a.text, i) || i + a.text.length > t.length) return null;
		let e = a.text.slice(0, Math.max(0, n - i));
		if (i += a.text.length, !e) continue;
		let o = Dd(a.s), s = r.at(-1);
		s && JSON.stringify(s.s || {}) === JSON.stringify(o) ? s.text += e : r.push({
			text: e,
			...Object.keys(o).length ? { s: o } : {}
		});
	}
	return i === t.length && r.some((e) => e.s) ? r : null;
}
function kd(e) {
	return Array.isArray(e) ? e.map((e) => typeof e?.text == "string" ? e.text : "").join("") : "";
}
function Ad(e, t, n) {
	let r = [], i = 0;
	for (let a of e || []) {
		let e = i + a.text.length;
		if (e > t && i < n && r.push({
			text: a.text.slice(Math.max(0, t - i), Math.min(a.text.length, n - i)),
			s: a.s
		}), i = e, i >= n) break;
	}
	return r;
}
function jd(e, t, n) {
	if (typeof t != "string" || typeof n != "string" || !Od(e, t)) return null;
	let r = 0, i = 0;
	for (; r < t.length && r < n.length && t[r] === n[r];) r++;
	for (r && /[\uD800-\uDBFF]/.test(t[r - 1]) && r--; i < t.length - r && i < n.length - r && t[t.length - i - 1] === n[n.length - i - 1];) i++;
	i && /[\uDC00-\uDFFF]/.test(t[t.length - i]) && i--;
	let a = n.slice(r, n.length - i), o = Ad(e, Math.max(0, r - 1), Math.max(1, r))[0]?.s;
	return Od([
		...Ad(e, 0, r),
		...a ? [{
			text: a,
			s: o
		}] : [],
		...Ad(e, t.length - i, t.length)
	], n);
}
function Md(e, t, n) {
	if (!e) return null;
	let r = Td.filter((e) => Object.hasOwn(n, e) || e === "scheme" && Object.hasOwn(n, "font"));
	return r.length ? Od(e.map((e) => {
		let t = { ...e.s };
		for (let e of r) delete t[e];
		return {
			text: e.text,
			s: t
		};
	}), t) : e;
}
//#endregion
//#region src/core/calculation-compatibility.js
var Nd = (e) => Number.isInteger(e) && e > 0 && e <= 4294967295;
function Pd(e, t = 2) {
	let n = Nd(e?.version) ? e.version : t, r = e?.warnBelowVersion;
	return {
		version: n,
		...Nd(r) && r <= n ? { warnBelowVersion: r } : {}
	};
}
//#endregion
//#region src/core/iteration.js
function Fd(e) {
	if (!e || ![
		!0,
		1,
		"1",
		"true"
	].includes(e.iterate)) return null;
	let t = (e) => typeof e == "number" || typeof e == "string" && e.trim() ? Number(e) : NaN, n = t(e.iterateCount), r = t(e.iterateDelta);
	return {
		iterate: !0,
		iterateCount: Number.isInteger(n) && n > 0 && n <= 32767 ? n : 100,
		iterateDelta: Number.isFinite(r) && r >= 0 ? r : .001
	};
}
var Id = (e, t, n) => typeof e == "number" && typeof t == "number" ? e === t || Math.abs(e - t) < n : e === t || e?.error != null && e.error === t?.error;
function Ld(e) {
	let t = [];
	for (let n of e.sheets) {
		let e = [];
		for (let [t, r] of n.cells) if (r.f != null) {
			let [i, a] = t.split(",").map(Number);
			e.push({
				sheet: n,
				r: i,
				c: a,
				cell: r,
				key: `${n.id}|${t}`
			});
		}
		e.sort((e, t) => e.r - t.r || e.c - t.c);
		for (let n of e) t.push(n);
	}
	let n = {
		members: /* @__PURE__ */ new Set(),
		dependents: /* @__PURE__ */ new Map(),
		discovery: !0,
		entries: new Map(t.map((e) => [e.key, e]))
	};
	e._iteration = n;
	let r = () => {
		e._rangeCache.clear(), e._rangeRuns.clear(), e._rangeCacheCells = 0;
	};
	try {
		e._cache.clear(), r(), e._spills.clear();
		for (let n of t) e._compute(n.sheet, n.r, n.c);
		if (!n.members.size) return;
		n.discovery = !1;
		let i = (e) => e.cell.v ?? 0;
		for (let t of n.members) e._cache.set(t, i(n.entries.get(t)));
		let a = e.hasVolatileFormulas() || [...e._spills.values()].some((e) => e.anchors.size), o = () => {
			let e = a ? new Set(t.map((e) => e.key)) : new Set(n.members);
			for (let t of e) for (let r of n.dependents.get(t) || []) e.add(r);
			return e;
		};
		for (let a = 0; a < e.iteration.iterateCount; a++) {
			let a = new Map([...n.members].map((t) => [t, e._cache.get(t)])), s = o();
			for (let t of s) n.members.has(t) || e._cache.delete(t);
			r(), e._spills.clear();
			for (let a of t) n.members.has(a.key) && (n.current = a.key, n.prior = e._cache.get(a.key) ?? i(a), e._cache.delete(a.key), r(), e._compute(a.sheet, a.r, a.c), n.current = null);
			for (let t of o()) n.members.has(t) || e._cache.delete(t);
			r();
			for (let n of t) e._compute(n.sheet, n.r, n.c);
			let c = a.size === n.members.size;
			for (let t of n.members) Id(a.get(t), e._cache.get(t), e.iteration.iterateDelta) || (c = !1);
			if (c) break;
		}
	} finally {
		for (let n of t) e._cache.has(n.key) && (n.cell.v = e._cache.get(n.key));
		e._iteration = null, e._iterationReady = !0, e._announceGrown();
	}
}
//#endregion
//#region src/core/split-panes.js
var Rd = 2e4, zd = (e) => Math.round(e * 15), Bd = (e) => e / 15, Vd = (e, t) => Number.isInteger(e) && e >= 0 && e <= t ? e : 0;
function Hd(e) {
	if (!e || typeof e != "object") return null;
	let t = (e) => Number.isFinite(e) && e > 0 ? Math.min(Rd, Math.round(e)) : 0, n = t(e.x), r = t(e.y);
	return !n && !r ? null : {
		x: n,
		y: r,
		r: Vd(e.r, je),
		c: Vd(e.c, Ie)
	};
}
function Ud(e, { topLeftCell: t, activePane: n } = {}) {
	let r = Hd(e);
	return r ? `<pane${[
		r.x ? ` xSplit="${zd(r.x + 0)}"` : "",
		r.y ? ` ySplit="${zd(r.y + 0)}"` : "",
		t ? ` topLeftCell="${t}"` : "",
		n ? ` activePane="${n}"` : "",
		" state=\"split\""
	].join("")}/>` : "";
}
function Wd(e, t, n) {
	let r = (e, t) => {
		let n = Number(e);
		return Number.isFinite(n) && n > 0 ? Math.max(0, Bd(n) - t) : 0;
	};
	return Hd({
		x: r(e, 0),
		y: r(t, 0),
		r: n?.r ?? 0,
		c: n?.c ?? 0
	});
}
function Gd(e, { left: t = !1, top: n = !1 } = {}) {
	let r = Hd(e);
	if (!r) return null;
	let i = !r.x || t, a = !r.y || n;
	return r.x && r.y ? `${a ? "top" : "bottom"}${i ? "Left" : "Right"}` : r.x ? i ? "topLeft" : "topRight" : a ? "topLeft" : "bottomLeft";
}
var Kd = /^\{[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}\}$/i, qd = /^[^\s@<>()",;:\\[\]]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i, Jd = /^[A-Za-z0-9_][A-Za-z0-9_.-]{0,63}$/, Yd = (e) => typeof e == "string" && e.length <= 254 && qd.test(e), Xd = (e) => typeof e == "string" && Jd.test(e) && !e.includes("@");
function Zd(e, t) {
	if (!e || typeof e != "object") return null;
	let n = Number(e.start), r = Number(e.length);
	if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 1 || n + r > t.length) return null;
	let i = typeof e.name == "string" && e.name.trim() ? e.name.trim().slice(0, 255) : t.slice(n, n + r).replace(/^@/, ""), a = {
		id: typeof e.id == "string" && Kd.test(e.id) ? e.id.toUpperCase() : ef(),
		name: i,
		start: n,
		length: r
	};
	return Xd(e.user) && (a.user = e.user), Yd(e.email) && (a.email = e.email.toLowerCase()), a;
}
function Qd(e, t) {
	if (!Array.isArray(e) || typeof t != "string") return [];
	let n = [], r = /* @__PURE__ */ new Set();
	for (let i of e.slice(0, 50)) {
		let e = Zd(i, t);
		e && (r.has(e.id) && (e.id = ef()), r.add(e.id), n.push(e));
	}
	return n.sort((e, t) => e.start - t.start), n.filter((e, t) => t === 0 || e.start >= n[t - 1].start + n[t - 1].length);
}
//#endregion
//#region src/core/comments.js
var $d = 1e4, ef = () => `{${(globalThis.crypto?.randomUUID?.() || tf()).toUpperCase()}}`;
function tf() {
	return "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
}
var nf = /^\{[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}\}$/i;
function rf(e) {
	if (typeof e != "string" || !e) return null;
	let t = Date.parse(e);
	return Number.isFinite(t) ? new Date(t).toISOString() : null;
}
function af(e) {
	if (!e || typeof e.text != "string") return null;
	let t = {
		id: typeof e.id == "string" && nf.test(e.id) ? e.id.toUpperCase() : ef(),
		author: typeof e.author == "string" && e.author.trim() ? e.author.trim().slice(0, 255) : "Unknown",
		time: rf(e.time),
		text: e.text.slice(0, $d)
	};
	typeof e.userId == "string" && e.userId && (t.userId = e.userId.slice(0, 255)), typeof e.providerId == "string" && e.providerId && (t.providerId = e.providerId.slice(0, 64));
	let n = Qd(e.mentions, t.text);
	return n.length && (t.mentions = n), t;
}
function of(e) {
	if (!e || typeof e != "object" || typeof e.name != "string" || !e.name.trim()) return null;
	let t = { name: e.name.trim().slice(0, 255) };
	return Xd(e.user) && (t.user = e.user), Yd(e.email) && (t.email = e.email.toLowerCase()), t.user || t.email ? t : null;
}
function sf(e) {
	if (!e || !Array.isArray(e.items)) return null;
	let t = e.items.slice(0, 101).map(af).filter(Boolean);
	if (!t.length) return null;
	let n = /* @__PURE__ */ new Set();
	for (let e of t) n.has(e.id) && (e.id = ef()), n.add(e.id);
	let r = of(e.assignee);
	return {
		done: e.done === !0,
		items: t,
		...r ? { assignee: r } : {}
	};
}
function cf(e) {
	let t = /* @__PURE__ */ new Map();
	if (!e || typeof e != "object") return t;
	for (let [n, r] of Object.entries(e)) {
		if (!/^\d+,\d+$/.test(n)) continue;
		let e = sf(r);
		e && t.set(n, e);
	}
	return t;
}
var lf = (e) => e.mentions ? {
	...e,
	mentions: e.mentions.map((e) => ({ ...e }))
} : { ...e }, uf = (e) => ({
	done: !!e.done,
	items: e.items.map(lf),
	...e.assignee ? { assignee: { ...e.assignee } } : {}
}), df = (e) => ({
	...lf(e),
	id: ef(),
	...e.mentions ? { mentions: e.mentions.map((e) => ({
		...e,
		id: ef()
	})) } : {}
});
function ff(e) {
	if (e?.size) return Object.fromEntries([...e].map(([e, t]) => [e, uf(t)]));
}
function pf(e) {
	let t = cf(e);
	for (let e of t.values()) e.items = e.items.map(df);
	return t;
}
var mf = (e, t) => e.sheet(t)?.comments || null;
function hf(e, t, n, r, i, a = null) {
	let o = e.sheet(t);
	if (!o || e.lockedAt(t, n, r)) return !1;
	let s = z(n, r), c = i ? sf(i) : null, l = o.comments.get(s) || null;
	if (!l && !c) return !0;
	let u = (i) => {
		let a = e.sheet(t);
		a && (i ? a.comments.set(s, uf(i)) : a.comments.delete(s), e._growTo(a, n + 1, r + 1), e._changed("cells", a.id));
	};
	return u(c), e._push({
		label: a || (c ? l ? "Edit comment" : "New comment" : "Delete comment"),
		undo: () => u(l),
		redo: () => u(c)
	}), !0;
}
function gf(e, t) {
	if (!e?.size) return e || /* @__PURE__ */ new Map();
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of e) {
		let { r: e, c: a } = P(r), o = t(e, a);
		o && n.set(z(o.r, o.c), i);
	}
	return n;
}
function _f(e, t, n, r, i) {
	let a = mf(e, t);
	if (!a?.size) return;
	let o = [];
	for (let [e, t] of a) {
		let { r: a, c: s } = P(e);
		if (a < n.r1 || a > n.r2 || s < n.c1 || s > n.c2) continue;
		let c = r === "row" ? a : s, l = i instanceof Map ? i.get(c) : i(c);
		l !== c && o.push({
			r: a,
			c: s,
			thread: t,
			to: l == null ? null : r === "row" ? {
				r: l,
				c: s
			} : {
				r: a,
				c: l
			}
		});
	}
	for (let n of o) hf(e, t, n.r, n.c, null, "Move comment");
	for (let n of o) n.to && hf(e, t, n.to.r, n.to.c, n.thread, "Move comment");
}
function vf(e, t, n, r, i, a) {
	let o = mf(e, t), s = mf(e, r);
	if (!o || !s) return;
	let c = (e, t) => e >= n.r1 && e <= n.r2 && t >= n.c1 && t <= n.c2, l = (e, t) => e >= n.r1 + i && e <= n.r2 + i && t >= n.c1 + a && t <= n.c2 + a, u = [];
	for (let [e, t] of o) {
		let { r: n, c: r } = P(e);
		c(n, r) && u.push({
			r: n,
			c: r,
			thread: t
		});
	}
	let d = [];
	for (let e of s.keys()) {
		let { r: n, c: i } = P(e);
		l(n, i) && !(t === r && c(n, i)) && d.push({
			r: n,
			c: i
		});
	}
	if (!(!u.length && !d.length)) {
		for (let { r: t, c: n } of d) hf(e, r, t, n, null, "Move comment");
		for (let { r: n, c: r } of u) hf(e, t, n, r, null, "Move comment");
		for (let { r: t, c: n, thread: o } of u) hf(e, r, t + i, n + a, o, "Move comment");
	}
}
function yf(e) {
	let [t, ...n] = e.items, r = "[Threaded comment]\n\nThis note shows a threaded comment to apps that read only notes. Changes made to the note may be lost when the file is next opened where threaded comments are supported.\n\n";
	r += `Comment:\n    ${t.text}`;
	for (let e of n) r += `\nReply:\n    ${e.text}`;
	return r;
}
//#endregion
//#region src/core/style-resets.js
var bf = [
	"bold",
	"italic",
	"underline",
	"strike",
	"align",
	"color",
	"bg",
	"nativeFill",
	"fmt",
	"dec",
	"cur",
	"wrap",
	..._,
	"size",
	"valign",
	"dateStyle",
	"sec",
	"group",
	"font",
	"scheme",
	"code",
	"indent",
	"rot",
	"clip",
	"shrink",
	"locked",
	"formulaHidden",
	"cellStyle"
], xf = /* @__PURE__ */ new Set([
	"btBorder",
	"bbBorder",
	"blBorder",
	"brBorder"
]);
function Sf(e, t) {
	if (t == null) return null;
	if (e === "shrink") return typeof t == "boolean" ? t : void 0;
	if (e === "scheme") return [
		"major",
		"minor",
		"none"
	].includes(t) ? t : void 0;
	if (e === "color") return et(t) || void 0;
	if (xf.has(e)) {
		if (typeof t != "object" || Array.isArray(t)) return;
		let e = {};
		for (let n of ["bs", "bc"]) if (Object.hasOwn(t, n)) {
			if (t[n] != null && typeof t[n] != "string") return;
			e[n] = t[n] ?? null;
		}
		return e;
	}
	if (!(e === "code" && (typeof t != "string" || t.length > 255))) return ["string", "boolean"].includes(typeof t) || typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function Cf(e, t) {
	let n = Object.fromEntries(t.filter((t) => e.values && e.values[t] != null).map((t) => [t, e.values[t]]));
	return {
		range: e.range,
		keys: t,
		...Object.keys(n).length ? { values: n } : {}
	};
}
function wf(e, t, n = null, r = null) {
	let i = n && new Set(n);
	return rn(e, t, (e) => {
		let t = i ? e.keys.filter((e) => !i.has(e)) : [];
		return t.length === e.keys.length ? [e] : [...t.length ? [Cf(e, t)] : [], ...r ? fn(e.range, r).map((t) => ({
			...e,
			range: t
		})) : []];
	});
}
function Tf(e) {
	if (!e.some((e) => e.values)) return vd(e);
	let t = e.filter((e) => e.keys.length).map((e) => Cf(e, [...new Set(e.keys)].sort()));
	return un(t, (e) => JSON.stringify(e.keys.map((t) => [t, e.values?.[t] ?? null])));
}
function Ef(e, t, n) {
	let r = Object.keys(n).filter((e) => bf.includes(e));
	if (!r.length) return e;
	let i = wf(e, t, r), a = Object.fromEntries(r.filter((e) => n[e] != null).map((e) => [e, n[e]]));
	return Tf([...i, {
		range: { ...t },
		keys: r,
		...Object.keys(a).length ? { values: pe(a) } : {}
	}]);
}
function Df(e, t) {
	if (!t.length) return e;
	let n = t.map(({ range: e, values: t }) => ({
		range: { ...e },
		keys: Object.keys(t),
		values: pe(t)
	}));
	return Tf([...e.flatMap((e) => {
		let t = [e];
		return vn(n, e.range, (e) => {
			t = wf(t, e.range, e.keys);
		}), t;
	}), ...n]);
}
function Of(e) {
	if (!Array.isArray(e)) return [];
	if (!e.some((e) => e?.values != null)) return xd(e, bf);
	let t = [];
	for (let n of e) {
		let e = xd([n], bf)[0];
		if (!e || n.values != null && (typeof n.values != "object" || Array.isArray(n.values))) continue;
		let r = {};
		for (let t of e.keys) {
			let e = n.values && Object.hasOwn(n.values, t) ? Sf(t, n.values[t]) : null;
			e !== void 0 && (r[t] = e);
		}
		let i = Object.keys(r);
		i.length && t.push(Cf({
			range: e.range,
			values: pe(r)
		}, i));
	}
	if (!t.some((e, n) => {
		let r = !1;
		return vn(t, e.range, (t, i) => {
			i < n && t.keys.some((t) => e.keys.includes(t)) && (r = !0);
		}), r;
	})) return Tf(t);
	let n = [];
	for (let e of t) n = Ef(n, e.range, Object.fromEntries(e.keys.map((t) => [t, e.values?.[t] ?? null])));
	return n;
}
var kf = (e, t, n, r, i, a = _n) => Tf(Rn(e, t, n, r, i, a)), Af = (e, t, n, r) => Tf(bn(e, t, n, r)), jf = (e, t, n, r) => Tf(xn(e, t, n, r)), Mf = (e, t, n) => Tf(ln(e, t, n));
function Nf(e, t, n) {
	if (!e.length) return null;
	let r = null;
	return pn(e, t, n, (e) => {
		r ??= {};
		for (let t of e.keys) r[t] = e.values && Object.hasOwn(e.values, t) ? e.values[t] : t === "code" ? "" : null;
	}), r;
}
//#endregion
//#region src/core/paste-merges.js
var Pf = (e) => e && [
	"r1",
	"c1",
	"r2",
	"c2"
].every((t) => Number.isInteger(e[t])) && e.r1 >= 0 && e.c1 >= 0 && e.r1 <= e.r2 && e.c1 <= e.c2 && e.r2 <= 1048575 && e.c2 <= 16383, Ff = (e, t) => e.r1 <= t.r1 && e.c1 <= t.c1 && e.r2 >= t.r2 && e.c2 >= t.c2, If = (e, t) => e * (Ie + 1) + t;
function Lf(e, t) {
	if (!t?.length) return e;
	let n = (e) => `${e.r1},${e.c1},${e.r2},${e.c2}`, r = new Set(t.map(n));
	return e.filter((e) => !r.has(n(e)));
}
function Rf(e, t, n, r, i, a, o, s) {
	if (!Array.isArray(e)) return null;
	let c = [];
	for (let l of e) {
		if (!Pf(l) || l.r2 >= t || l.c2 >= n || r < 0 || i < 0) return null;
		for (let e = 0; e < a.rows && r + e * t < s.rows; e++) for (let u = 0; u < a.cols && i + u * n < s.cols; u++) {
			let a = r + e * t, d = i + u * n, f = {
				r1: a + (o ? l.c1 : l.r1),
				c1: d + (o ? l.r1 : l.c1),
				r2: Math.min(s.rows - 1, a + (o ? l.c2 : l.r2)),
				c2: Math.min(s.cols - 1, d + (o ? l.r2 : l.c2))
			};
			f.r1 > f.r2 || f.c1 > f.c2 || f.r1 === f.r2 && f.c1 === f.c2 || c.push(f);
		}
	}
	return c;
}
function zf(e, t) {
	if (!t?.length) return {
		next: e,
		ranges: []
	};
	let n = /* @__PURE__ */ new Map(), r = {
		r1: Infinity,
		c1: Infinity,
		r2: -1,
		c2: -1
	};
	for (let e of t) {
		if (!Pf(e)) return { error: "invalid" };
		r.r1 = Math.min(r.r1, e.r1), r.c1 = Math.min(r.c1, e.c1), r.r2 = Math.max(r.r2, e.r2), r.c2 = Math.max(r.c2, e.c2);
		for (let t = e.r1; t <= e.r2; t++) for (let r = e.c1; r <= e.c2; r++) {
			let i = If(t, r);
			if (n.has(i)) return { error: "overlap" };
			n.set(i, e);
		}
	}
	let i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = [], s = !1;
	for (let t of e) {
		let e = U(t, r);
		if (!e) continue;
		let i = /* @__PURE__ */ new Set();
		for (let t = e.r1; t <= e.r2; t++) for (let r = e.c1; r <= e.c2; r++) {
			let e = n.get(If(t, r));
			e && i.add(e);
		}
		for (let e of i) (t.r1 === e.r1 && t.c1 === e.c1 || Ff(t, e)) && (a.add(e), s ||= t.r1 !== e.r1 || t.c1 !== e.c1), o.push([t, e]);
	}
	for (let [e, t] of o) if (!a.has(t)) {
		if (Ff(t, e)) i.add(e);
		else return { error: "overlap" };
	}
	let c = t.filter((e) => !a.has(e)), l = e.filter((e) => !i.has(e));
	return {
		next: [...l, ...c],
		remaining: l,
		ranges: c,
		displacedAnchor: s,
		retainedBody: (e, t) => {
			let r = n.get(If(e, t));
			return !!r && a.has(r) && (e !== r.r1 || t !== r.c1);
		}
	};
}
function Bf(e, t, n) {
	if (!Pf(n)) return { error: "invalid" };
	let r = [];
	for (let t of e) if (!U(t, n)) r.push(t);
	else if (!Ff(n, t)) return { error: "overlap" };
	let i = zf(r, t);
	if (i.error) return i;
	let a = (e) => `${e.r1},${e.c1},${e.r2},${e.c2}`, o = new Set(e.map(a));
	return {
		...i,
		changed: i.next.length !== e.length || i.next.some((e) => !o.has(a(e)))
	};
}
//#endregion
//#region src/core/workbook-view.js
var Vf = ["xWindow", "yWindow"], Hf = [
	"windowWidth",
	"windowHeight",
	"tabRatio"
], Uf = [
	"showHorizontalScroll",
	"showVerticalScroll",
	"showSheetTabs"
], Wf = [
	...Vf,
	...Hf,
	...Uf,
	"firstSheet"
];
function Gf(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = {};
	for (let n of Vf) {
		let r = Number(e[n]);
		e[n] != null && Number.isInteger(r) && r >= -2147483648 && r <= 2147483647 && (t[n] = r);
	}
	for (let n of Hf) {
		let r = Number(e[n]);
		e[n] != null && Number.isInteger(r) && r >= 0 && r <= 4294967295 && (t[n] = r);
	}
	for (let n of Uf) {
		let r = e[n];
		r === !0 || r === 1 || r === "1" || r === "true" ? t[n] = !0 : (r === !1 || r === 0 || r === "0" || r === "false") && (t[n] = !1);
	}
	return typeof e.firstSheetId == "string" && e.firstSheetId && (t.firstSheetId = e.firstSheetId), Object.keys(t).length ? t : null;
}
//#endregion
//#region src/core/xlsx-sheet-format.js
var Kf = 64 / 3;
function qf(e) {
	return !e || !Number.isFinite(e.pixels) || e.pixels <= 0 || e.mode !== "auto" && (e.mode !== "implicit" || e.pixels !== 21.333333333333332) ? null : {
		pixels: e.pixels,
		mode: e.mode
	};
}
//#endregion
//#region src/core/native-pivot-transfer.js
var Jf = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", Yf = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", Xf = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", Zf = (e) => JSON.stringify([e.owner, L(j(e.name))]), Qf = (e) => [e, ...Array.from(e.getElementsByTagName("*"))], $f = (e, t, n = Jf) => l(e, t, n)[0], ep = (e) => {
	throw Error(`Cannot transfer native pivots: ${e}`);
};
function tp(e) {
	for (let t of Array.from(e.attributes)) t.localName === "uid" && /^http:\/\/schemas.microsoft.com\/office\/spreadsheetml\/\d+\/revision\d*$/.test(t.namespaceURI || "") && e.setAttributeNS(t.namespaceURI, t.name, `{${crypto.randomUUID().toUpperCase()}}`);
}
function np(e, t = 1) {
	let n = new Set(e), r = t;
	return () => {
		for (; n.has(r);) r++;
		return r > 4294967295 && ep("identity limit"), n.add(r), r++;
	};
}
function rp(e, t = 32767) {
	let n = new Set(e.map(L));
	return (e) => {
		let r = e;
		for (let i = 2; n.has(L(r)); i++) {
			let n = `_${i}`;
			r = e.slice(0, t - n.length).replace(/[\uD800-\uDBFF]$/, "") + n;
		}
		return n.add(L(r)), r;
	};
}
function ip(e, t, n, i, a = null) {
	if (!t.nativePivots) return e.nativePivots;
	t.dataModel && !a && ep("missing data-model dependency transfer");
	let o = t.nativePivots, c = e.nativePivots || {
		version: 1,
		caches: [],
		tables: [],
		dxfs: [],
		styles: [],
		formats: {},
		connections: e.dataModel?.connectionsXml || ""
	}, l = new Map(t.sheets.map((e, t) => [e.id, n[t]])), d = new Map(t.sheets.map((e, t) => [L(e.name), n[t].name])), f = new Map(i.map(([e, t]) => [L(e), t])), p = o.caches.map((e) => s(e.xml)), m = o.tables.map((e) => s(e.xml)), h = o.styles.map((e) => s(e.xml)), g = /* @__PURE__ */ new Map(), _ = [], v = (e) => {
		for (let t of Qf(e)) if (t.hasAttribute("dxfId")) {
			let e = Number(t.getAttribute("dxfId"));
			(!Number.isInteger(e) || e < 0 || e >= o.dxfs.length) && ep("missing differential style"), g.has(e) || (g.set(e, c.dxfs.length + _.length), _.push(s(o.dxfs[e])));
		}
	};
	for (let e of [
		...p,
		...m,
		...h
	]) v(e);
	for (let e = 0; e < _.length; e++) v(_[e]);
	let y = [
		...p,
		...m,
		..._,
		...h
	];
	for (let e of [
		...p,
		...m,
		...h
	]) tp(e);
	let b = [
		...c.caches,
		...c.tables,
		...c.styles
	].map((e) => s(e.xml));
	for (let e of c.dxfs) b.push(s(e));
	let x = (e) => e.flatMap((e) => Qf(e).filter((e) => e.hasAttribute("numFmtId")).map((e) => Number(e.getAttribute("numFmtId")))), S = np([
		...Object.keys(c.formats).map(Number),
		...x(b),
		...x(y)
	], 164), C = { ...c.formats }, w = new Map(Object.entries(C).map(([e, t]) => [t, Number(e)])), T = /* @__PURE__ */ new Map(), E = (e) => {
		if (!w.has(e)) {
			let t = S();
			w.set(e, t), C[t] = e;
		}
		return w.get(e);
	};
	for (let [e, t] of Object.entries(o.formats)) T.set(Number(e), E(t));
	let D = He(t.colorPalette), O = He(e.colorPalette), ee = {
		themeElements: { clrScheme: D.theme.map((e) => ({ rgb: e?.slice(1) })) },
		indexedColors: D.indexed.map((e) => e?.slice(1))
	}, te = JSON.stringify(D) === JSON.stringify(O), ne = JSON.stringify(me(t.fontTheme)) === JSON.stringify(me(e.fontTheme));
	for (let e of y) for (let n of Qf(e)) {
		if (n.hasAttribute("numFmtId")) {
			let e = Number(n.getAttribute("numFmtId")), t = n.hasAttribute("formatCode") ? E(j(n.getAttribute("formatCode"))) : T.get(e);
			t == null ? e === 0 && Object.hasOwn(c.formats, e) ? n.setAttribute("numFmtId", String(E("General"))) : e !== 0 && Object.hasOwn(c.formats, e) && ep("unresolved source number format") : n.setAttribute("numFmtId", String(t));
		}
		if (n.hasAttribute("dxfId")) {
			let e = Number(n.getAttribute("dxfId"));
			g.has(e) || ep("missing differential style"), n.setAttribute("dxfId", String(g.get(e)));
		}
		if (!te && n.namespaceURI === Jf && (n.hasAttribute("theme") || n.hasAttribute("indexed"))) {
			if (["64", "65"].includes(n.getAttribute("indexed")) || ["1", "true"].includes(n.getAttribute("auto"))) continue;
			let e = se(u(n), ee);
			e || ep("unresolved source color");
			for (let e of [
				"theme",
				"indexed",
				"tint"
			]) n.removeAttribute(e);
			n.setAttribute("rgb", `FF${e.slice(1).toUpperCase()}`);
		}
		if (!ne && n.namespaceURI === Jf && n.localName === "scheme" && n.getAttribute("val") !== "none") {
			let e = $f(n.parentNode, "name"), i = r(e ? j(e.getAttribute("val") || "") : null, n.getAttribute("val"), me(t.fontTheme));
			i || ep("unresolved source font scheme"), e || (e = n.ownerDocument.createElementNS(Jf, n.prefix ? `${n.prefix}:name` : "name"), n.parentNode.insertBefore(e, n)), e.setAttribute("val", k(i)), n.setAttribute("val", "none");
		}
	}
	let re = rp(c.styles.map((e) => j(e.name))), ie = [...c.styles], ae = /* @__PURE__ */ new Map();
	o.styles.forEach((e, t) => {
		let n = k(re(j(e.name)));
		ae.set(L(j(e.name)), n), h[t].setAttribute("name", n), ie.push({
			name: n,
			xml: u(h[t])
		});
	});
	let oe = np(b.flatMap((e) => Array.from(e.getElementsByTagNameNS(Yf, "pivotCacheDefinition")).map((e) => Number(e.getAttribute("pivotCacheId"))))), A = /* @__PURE__ */ new Map(), ce = [...c.caches];
	o.caches.forEach((n, r) => {
		let i = p[r], o = crypto.randomUUID();
		A.set(n.key, o);
		for (let e of Array.from(i.getElementsByTagNameNS(Yf, "pivotCacheDefinition"))) e.hasAttribute("pivotCacheId") && e.setAttribute("pivotCacheId", String(oe()));
		let s = $f(i, "cacheSource"), c = $f(s, "worksheetSource");
		if (s?.getAttribute("type") !== "worksheet") {
			let e = tn(s?.getAttribute("connectionId") ?? "0");
			(s?.getAttribute("type") !== "external" || !a?.connectionIds.has(e)) && ep("external connection transfer is not implemented"), s.setAttribute("connectionId", String(a.connectionIds.get(e)));
		}
		if (c?.hasAttributeNS(Xf, "id") && !n.sourceWorkbook && ep("external worksheet dependency is unavailable"), c && n.sourceWorkbook == null && !c.hasAttributeNS(Xf, "id")) {
			let n = j(c.getAttribute("sheet")), r = j(c.getAttribute("name"));
			if (n && !d.has(L(n)) && ep("missing source worksheet"), r) {
				let i = t.namedEntry(r, n || null);
				i ? (e.namedEntry(r, i.sheet ? d.get(L(i.sheet)) : null) && ep("conflicting named pivot source"), t.names.some((t) => !t.sheet && e.namedEntry(t.name, null)) && ep("conflicting named pivot source dependencies")) : (t.tableByName(r) || ep("missing named pivot source"), f.has(L(r)) && c.setAttribute("name", k(f.get(L(r)))));
			}
			n && d.has(L(n)) && c.setAttribute("sheet", k(d.get(L(n))));
		}
		n.sourceSheetId != null && !l.has(n.sourceSheetId) && ep("missing source worksheet"), ce.push({
			...n,
			key: o,
			sourceSheetId: n.sourceSheetId == null ? null : l.get(n.sourceSheetId).id,
			xml: u(i)
		});
	}), o.connections && !a && ep("external connection transfer is not implemented");
	let le = rp(c.tables.map((e) => j(e.name))), ue = /* @__PURE__ */ new Map(), de = [...c.tables], fe = /* @__PURE__ */ new Map();
	o.tables.forEach((e, t) => {
		let n = m[t], r = k(le(j(e.name)));
		e.owner != null && !l.has(e.owner) && ep("missing report worksheet"), n.setAttribute("name", r);
		for (let e of Array.from(n.getElementsByTagNameNS(Jf, "pivotTableStyleInfo"))) {
			let t = ae.get(L(j(e.getAttribute("name"))));
			t && e.setAttribute("name", t);
		}
		let i = {
			...e,
			name: r,
			cache: A.get(e.cache),
			owner: e.owner == null ? null : l.get(e.owner).id,
			...e.conditionalRules ? { conditionalRules: e.conditionalRules.map((e) => (fe.has(e.id) || fe.set(e.id, [crypto.randomUUID()]), {
				...e,
				id: fe.get(e.id)[0]
			})) } : {},
			xml: u(n)
		};
		ue.set(Zf(e), i), de.push(i);
	});
	let pe = rp((c.slicers || []).map((e) => e.name), 255), he = /* @__PURE__ */ new Map(), ge = (o.slicers || []).map((e) => {
		let t = pe(e.name), n = s(e.xml);
		return he.set(L(e.name), t), n.setAttribute("name", k(t)), tp(n), {
			...e,
			name: t,
			cache: A.get(e.cache),
			xml: u(n),
			connections: e.connections.map((e) => {
				let t = ue.get(Zf(e));
				return t || ep("missing slicer report"), {
					owner: t.owner,
					name: t.name
				};
			})
		};
	}), _e = Ft({
		...c,
		...a ? { connections: a.dataModel.connectionsXml } : {},
		caches: ce,
		tables: de,
		formats: C,
		styles: ie,
		dxfs: [...c.dxfs, ..._.map(u)],
		...c.slicers || o.slicers ? { slicers: [...c.slicers || [], ...ge] } : {}
	});
	_e || ep("invalid or oversized merged metadata");
	for (let e = 0; e < n.length; e++) {
		let r = n[e], i = t.sheets[e];
		r.rules = r.rules.map((e) => Bt(e, fe)), r.charts = r.charts.map((e, n) => {
			if (e.type === "slicer" && e.pivotCache != null) {
				let t = he.get(L(e.pivotCache));
				return t || ep("missing slicer cache"), {
					...e,
					pivotCache: t
				};
			}
			let r = i.charts[n]?.pivotSource;
			if (!r) return e;
			for (let n of o.tables) {
				let i = t.sheet(n.owner), a = i && !r.standalone ? qt(r.name, i.name, n.name) : null;
				if (r.standalone && n.owner == null) {
					let e = r.name.startsWith("'") && r.name.endsWith("'"), t = e ? r.name.slice(1, -1).replace(/''/g, "'") : r.name, i = t.startsWith("[") ? t.lastIndexOf("]") : -1;
					L(t.slice(i + 1)) === L(n.name) && (a = {
						quoted: e,
						prefix: t.slice(0, i + 1)
					});
				}
				if (!a) continue;
				let o = ue.get(Zf(n)), s = r.standalone ? `${a.prefix}${o.name}` : `${a.prefix}${l.get(n.owner).name}`, c = a.quoted ? "'" + s.replace(/'/g, "''") + "'" : s;
				return {
					...e,
					pivotSource: {
						...e.pivotSource,
						name: c + (r.standalone ? "" : `!${o.name}`)
					}
				};
			}
			ep("missing PivotChart report");
		});
	}
	return _e;
}
//#endregion
//#region src/core/data-model-import.js
var ap = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", op = "http://schemas.microsoft.com/office/spreadsheetml/2010/11/main", sp = (e) => {
	throw Error(`Cannot import Data Model: ${e}`);
}, cp = (e) => ["1", "true"].includes(e.getAttribute("deleted")) && !e.hasAttribute("id");
function lp(e, t) {
	if (!t.dataModel) return null;
	e.dataModel && sp("merging two Data Models is not implemented");
	let { binding: n, connections: r, connectionIds: i, linked: a } = $t(t.dataModel), o = s(e.nativePivots?.connections || `<connections xmlns="${ap}"/>`);
	(o.localName !== "connections" || o.namespaceURI !== ap) && sp("invalid destination connections");
	let c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
	for (let e of l(o, "connection", ap)) {
		let t = tn(e.getAttribute("id")), n = L(j(e.getAttribute("name")));
		(t == null && !cp(e) || t != null && c.has(t) || !n || d.has(n)) && sp("ambiguous destination connection"), t != null && c.add(t), d.add(n);
	}
	for (let e of r) {
		let t = tn(e.getAttribute("id")), n = L(j(e.getAttribute("name")));
		(t == null && !cp(e) || t != null && f.has(t) || !n || p.has(n)) && sp("ambiguous source connection"), t != null && f.add(t), p.add(n);
	}
	let m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = 1;
	for (let e of r) {
		let t = tn(e.getAttribute("id")), n = t;
		if (c.has(n)) {
			for (; c.has(g) || f.has(g);) g++;
			g > 4294967295 && sp("connection identity limit"), n = g++;
		}
		n != null && (c.add(n), m.set(t, n), e.setAttribute("id", String(n)));
		let r = j(e.getAttribute("name")), i = r, a = 2;
		for (; d.has(L(i));) do
			i = `${r}_${a++}`;
		while (p.has(L(i)));
		d.add(L(i)), h.set(L(r), i), e.setAttribute("name", k(i));
	}
	let _ = new Set([...e.names, ...t.names].map((e) => L(e.name)));
	for (let n of [...e.tableNames(), ...t.tableNames()]) _.add(L(n));
	let v = [], y = 1;
	for (let e of a.values()) {
		let n = Qn(t, j(e.getAttribute("sourceName")));
		n.r1 < 1 && sp("source has no header row");
		let r;
		do
			r = `_ModelSource${y++}`;
		while (_.has(L(r)));
		_.add(L(r));
		let i = n.tableName ? `${n.tableName}[]` : Oe({
			kind: "range",
			sheet: n.sheet.name,
			r1: n.r1 - 1,
			r2: Math.max(n.r1 - 1, n.r2),
			c1: n.c1,
			c2: n.c1 + n.headers.length - 1,
			absR1: !0,
			absR2: !0,
			absC1: !0,
			absC2: !0
		});
		v.push({
			name: r,
			ref: i,
			hidden: !0
		}), e.setAttribute("sourceName", k(r));
	}
	for (let e of Array.from(n.getElementsByTagNameNS(op, "modelTable"))) {
		let t = h.get(L(j(e.getAttribute("connection"))));
		t || sp("missing model source connection"), e.setAttribute("connection", k(t));
	}
	for (let e of r) o.appendChild(o.ownerDocument.importNode(s(u(e)), !0));
	let b = u(o), x = Wn({
		...t.dataModel,
		modelXml: u(n),
		connectionsXml: b
	});
	return x || sp("merged metadata exceeds storage limits"), s(b), {
		entries: v,
		connectionIds: new Map([...i].map((e) => [e, m.get(e)])),
		dataModel: x
	};
}
//#endregion
//#region src/core/data-model-sheet-copy.js
function up(e, t) {
	if (!e.dataModel) return {
		dataModel: null,
		entries: [],
		formulas: [],
		connectionIds: /* @__PURE__ */ new Set()
	};
	let n = e.dataModel, { root: r, connectionIds: i, linked: a } = $t(n), o = new Set([...e.names.map((e) => e.name), ...e.tableNames()].map(L)), s = [], c = [], l = 1;
	for (let n of a.values()) {
		let r = j(n.getAttribute("sourceName")), i = Qn(e, r);
		if (i.sheet.id === t.id) {
			c.push(r);
			continue;
		}
		if (i.r1 < 1) throw Error("Cannot copy Data Model: source has no header row");
		let a;
		do
			a = `_ModelSource${l++}`;
		while (o.has(L(a)));
		o.add(L(a)), s.push({
			name: a,
			hidden: !0,
			ref: Oe({
				kind: "range",
				sheet: i.sheet.name,
				r1: i.r1 - 1,
				r2: Math.max(i.r1 - 1, i.r2),
				c1: i.c1,
				c2: i.c1 + i.headers.length - 1,
				absR1: !0,
				absR2: !0,
				absC1: !0,
				absC2: !0
			})
		}), c.push(a), n.setAttribute("sourceName", k(a));
	}
	return {
		dataModel: {
			...n,
			connectionsXml: u(r)
		},
		entries: s,
		formulas: c,
		connectionIds: i
	};
}
//#endregion
//#region src/core/native-pivot-sheet-copy.js
var dp = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", fp = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", pp = (e) => JSON.stringify([e.owner, L(j(e.name))]), mp = (e) => {
	throw Error(`Cannot copy pivot sheet: ${e}`);
};
function hp(e) {
	if (typeof e == "string" && e.trim()) return;
	let t = /* @__PURE__ */ Error("Save the source spreadsheet before copying a pivot that needs its original workbook location.");
	throw t.code = "PIVOT_SOURCE_LOCATION_REQUIRED", t;
}
function gp(e, t) {
	let n = t.pivotSource;
	if (!n) return null;
	let r = e.nativePivots.tables.filter((t) => {
		if (!n.standalone) return t.owner != null && qt(n.name, e.sheet(t.owner)?.name || "", t.name);
		if (t.owner != null) return !1;
		let r = n.name.startsWith("'") && n.name.endsWith("'") ? n.name.slice(1, -1).replace(/''/g, "'") : n.name, i = r.startsWith("[") ? r.lastIndexOf("]") : -1;
		return (!r.startsWith("[") || i >= 0) && L(r.slice(i + 1)) === L(t.name);
	});
	return r.length !== 1 && mp("missing or ambiguous chart report"), r[0];
}
function _p(e, t, { sourceWorkbook: n = null } = {}) {
	let r = up(e, t), i = {
		dataModel: r.dataModel,
		entries: r.entries
	}, a = e.nativePivots;
	if (!a) return {
		...i,
		pivots: null,
		charts: t.charts,
		names: r.formulas
	};
	let o = new Set(a.tables.filter((e) => e.owner === t.id)), c = /* @__PURE__ */ new Map();
	for (let n of t.charts) if (n.pivotSource) {
		let t = gp(e, n);
		o.add(t), c.set(n, t);
	}
	let d = new Map([...o].map((e) => [pp(e), {
		...e,
		owner: e.owner === t.id ? t.id : null
	}])), f = new Set(t.charts.filter((e) => e.type === "slicer" && e.pivotCache != null).map((e) => L(e.pivotCache))), p = (a.slicers || []).filter((e) => f.has(L(e.name)) || e.connections.some((e) => d.has(pp(e)))).map((e) => ({
		...e,
		connections: e.connections.flatMap((e) => {
			let t = d.get(pp(e));
			return t ? [{
				owner: t.owner,
				name: t.name
			}] : [];
		})
	}));
	for (let e of f) p.some((t) => L(t.name) === e) || mp("missing slicer cache");
	let m = new Set([...o].map((e) => e.cache));
	for (let e of p) m.add(e.cache);
	if (!m.size) return {
		...i,
		pivots: null,
		charts: t.charts,
		names: r.formulas
	};
	let h = [...r.formulas], g = a.caches.filter((e) => m.has(e.key)).map((i) => {
		if (i.sourceWorkbook != null) return /^(?:[a-z][\w+.-]*:|\/)/i.test(i.sourceWorkbook) || hp(n), {
			...i,
			sourceWorkbook: Ei(i.sourceWorkbook, n)
		};
		let a = s(i.xml), o = l(a, "cacheSource", dp)[0];
		if (o?.getAttribute("type") === "external" && r.connectionIds.has(tn(o.getAttribute("connectionId") ?? "0"))) return i;
		o?.getAttribute("type") !== "worksheet" && mp("external connection sheet extraction is not implemented");
		let c = l(o, "worksheetSource", dp)[0];
		(!c || c.hasAttributeNS(fp, "id")) && mp("missing source relationship target");
		let d = j(c.getAttribute("name")), f = i.sourceSheetId === t.id;
		if (d) {
			let n = j(c.getAttribute("sheet")) || null, r = e.namedEntry(d, n);
			if (r) {
				let n = !r.relative && e.parseNamedRef(r.ref);
				f = !!n && L(n.sheet || "") === L(t.name) && (!r.sheet || L(r.sheet) === L(t.name)), f && h.push(d);
			} else {
				let n = e.tableByName(d);
				n || mp("missing named source"), f = n.sheet.id === t.id;
			}
		}
		if (f) return i;
		if (hp(n), i.sourceSheetId != null) {
			let t = e.sheet(i.sourceSheetId);
			t || mp("missing source sheet"), c.setAttribute("sheet", k(t.name));
		}
		return {
			...i,
			sourceSheetId: null,
			sourceWorkbook: n,
			xml: u(a)
		};
	});
	g.length !== m.size && mp("missing source cache");
	let _ = Ft({
		...a,
		...r.dataModel ? { connections: r.dataModel.connectionsXml } : {},
		caches: g,
		tables: [...d.values()],
		...a.slicers ? { slicers: p } : {}
	});
	_ || mp("invalid native metadata");
	let v = t.charts.map((n) => {
		let r = c.get(n);
		if (!r || r.owner === t.id || n.pivotSource.standalone) return n;
		let { sourceRefs: i } = il(e, t.id, n);
		return {
			...n,
			sourceRefs: i,
			pivotSource: {
				...n.pivotSource,
				name: r.name,
				standalone: !0
			}
		};
	});
	return {
		...i,
		pivots: _,
		charts: v,
		names: h
	};
}
function vp(e) {
	let t = typeof e == "string" ? e : e?.src;
	return typeof t != "string" || t.length > 11744051.2 ? null : /^data:image\/(png|jpeg|gif|bmp);base64,[a-z0-9+/=\s]+$/i.test(t) ? { src: t } : null;
}
var yp = [
	"normal",
	"pageLayout",
	"pageBreak"
], bp = () => `{${(globalThis.crypto?.randomUUID?.() || `${Date.now().toString(16)}-0000-4000-8000-${Math.random().toString(16).slice(2, 14).padEnd(12, "0")}`).toUpperCase()}}`, xp = (e, t) => Array.isArray(e) ? [...new Set(e.filter((e) => Number.isInteger(e) && e >= 0 && e <= t))].sort((e, t) => e - t) : [];
function Sp(e, { print: t = !0, hidden: n = !0, copyFilter: r = (e) => e && JSON.parse(JSON.stringify(e)) } = {}) {
	let i = {
		zoom: e.viewZoom ?? 1,
		mode: e.viewMode || "normal",
		...e.viewSelection ? { selection: Sr(e.viewSelection) } : {},
		...e.viewOrigin ? { origin: Cr(e.viewOrigin) } : {},
		frozenRows: e.frozenRows || 0,
		frozenCols: e.frozenCols || 0,
		...e.frozenOrigin ? { frozenOrigin: Cr(e.frozenOrigin) } : {},
		...e.split ? { split: Hd(e.split) } : {},
		gridlines: e.gridlines !== !1,
		headers: e.headers !== !1,
		zeros: e.zeros !== !1,
		sheetHidden: !!e.hidden
	};
	return n && Object.assign(i, {
		hiddenRows: [...e.hiddenRows].sort((e, t) => e - t),
		hiddenCols: [...e.hiddenCols].sort((e, t) => e - t),
		filter: r(e.filter) || null,
		otherFilters: (e.otherFilters || []).map(r)
	}), t && (i.printSettings = e.printSettings ? wr(e.printSettings) : null), i;
}
function Cp(e, t = (e) => e) {
	if (!e || typeof e != "object") return null;
	let n = Number(e.zoom), r = {
		zoom: Number.isFinite(n) && n >= .1 && n <= 4 ? n : 1,
		mode: yp.includes(e.mode) ? e.mode : "normal",
		frozenRows: Math.max(0, Math.min(50, e.frozenRows | 0)),
		frozenCols: Math.max(0, Math.min(20, e.frozenCols | 0)),
		gridlines: e.gridlines !== !1,
		headers: e.headers !== !1,
		zeros: e.zeros !== !1,
		sheetHidden: e.sheetHidden === !0
	}, i = Sr(e.selection);
	i && (r.selection = i);
	let a = Cr(e.origin);
	a && (r.origin = a);
	let o = Cr(e.frozenOrigin);
	o && (r.frozenRows || r.frozenCols) && (r.frozenOrigin = o);
	let s = !r.frozenRows && !r.frozenCols ? Hd(e.split) : null;
	return s && (r.split = s), (Array.isArray(e.hiddenRows) || Array.isArray(e.hiddenCols) || "filter" in e) && (r.hiddenRows = xp(e.hiddenRows, je), r.hiddenCols = xp(e.hiddenCols, Ie), r.filter = e.filter ? t(e.filter) : null, r.otherFilters = (Array.isArray(e.otherFilters) ? e.otherFilters : []).map(t).filter(Boolean)), "printSettings" in e && (r.printSettings = e.printSettings ? wr(e.printSettings) : null), r;
}
function wp(e, t, n) {
	if (!Array.isArray(e)) return [];
	let r = new Set(t), i = /* @__PURE__ */ new Set(), a = [];
	for (let t of e.slice(0, 256)) {
		let e = typeof t?.name == "string" ? t.name.trim().slice(0, 255) : "";
		if (!e || i.has(e.toLowerCase())) continue;
		let o = {};
		for (let [e, i] of Object.entries(t.sheets && typeof t.sheets == "object" ? t.sheets : {})) {
			if (!r.has(e)) continue;
			let t = Cp(i, n);
			t && (o[e] = t);
		}
		Object.keys(o).length && (i.add(e.toLowerCase()), a.push({
			id: typeof t.id == "string" && /^\{[0-9A-F-]{36}\}$/i.test(t.id) ? t.id.toUpperCase() : bp(),
			name: e,
			print: t.print !== !1,
			hidden: t.hidden !== !1,
			activeSheetId: r.has(t.activeSheetId) ? t.activeSheetId : Object.keys(o)[0],
			sheets: o
		}));
	}
	return a;
}
function Tp(e, t, { print: n = !0, hidden: r = !0, copyFilter: i } = {}) {
	let a = {};
	for (let t of e.sheets) a[t.id] = Sp(t, {
		print: n,
		hidden: r,
		copyFilter: i
	});
	return {
		id: bp(),
		name: String(t).trim().slice(0, 255),
		print: !!n,
		hidden: !!r,
		activeSheetId: e.activeSheetId,
		sheets: a
	};
}
function Ep(e, t) {
	return e.map((e) => {
		let n = {};
		for (let [r, i] of Object.entries(e.sheets)) {
			let e = t(r);
			e != null && (n[e] = i);
		}
		return {
			...e,
			activeSheetId: t(e.activeSheetId) ?? Object.keys(n)[0],
			sheets: n
		};
	}).filter((e) => Object.keys(e.sheets).length);
}
//#endregion
//#region src/core/tsv.js
function Dp(e, t, { maxRows: n = Infinity, maxColumns: r = Infinity, strict: i = !1 } = {}) {
	if (e == null) return [];
	let a = String(e);
	if (a === "") return [];
	let o = [], s = [], c = "", l = !1, u = 0, d = 0;
	for (; u < a.length;) {
		if (o.length >= n || s.length >= r) return null;
		let e = a[u];
		if (l) {
			if (e === "\"") {
				if (a[u + 1] === "\"") {
					c += "\"", u += 2;
					continue;
				}
				if (i && u + 1 < a.length && ![
					t,
					"\r",
					"\n"
				].includes(a[u + 1])) return null;
				l = !1, u++;
				continue;
			}
			c += e, u++;
			continue;
		}
		if (e === "\"" && c === "") {
			l = !0, u++;
			continue;
		}
		if (i && e === "\"") return null;
		if (e === t) {
			s.push(c), c = "", u++;
			continue;
		}
		if (e === "\n" || e === "\r") {
			s.push(c), o.push(s), s = [], c = "", u += e === "\r" && a[u + 1] === "\n" ? 2 : 1, d = u;
			continue;
		}
		c += e, u++;
	}
	if (i && l) return null;
	if (d < a.length) {
		if (o.length >= n || s.length >= r) return null;
		s.push(c), o.push(s);
	}
	return o;
}
//#endregion
//#region src/core/text-split.js
var Op = Object.freeze({
	mode: "delimited",
	delimiters: [","],
	consecutive: !1,
	qualifier: "\"",
	breaks: []
});
function kp(e, t = Op) {
	let n = String(e ?? "");
	if (t.mode === "fixed") {
		let e = [0, ...[...new Set((t.breaks || []).filter((e) => Number.isInteger(e) && e > 0))].sort((e, t) => e - t).filter((e) => e < n.length)];
		return e.map((t, r) => n.slice(t, e[r + 1] ?? n.length).trim());
	}
	let r = new Set((t.delimiters || []).filter((e) => typeof e == "string" && e.length === 1));
	if (!r.size) return [n.trim()];
	let i = t.qualifier || "", a = [], o = "", s = 0, c = !1, l = !0;
	for (; s < n.length;) {
		let e = n[s];
		if (c) {
			if (e === i) {
				if (n[s + 1] === i) {
					o += i, s += 2;
					continue;
				}
				c = !1, s++;
				continue;
			}
			o += e, s++;
			continue;
		}
		if (i && e === i && o.trim() === "") {
			c = !0, o = "", l = !1, s++;
			continue;
		}
		if (r.has(e)) {
			if (t.consecutive && o === "" && l || a.push(o), o = "", l = !0, s++, t.consecutive) for (; s < n.length && r.has(n[s]);) s++;
			continue;
		}
		o += e, l = !1, s++;
	}
	return t.consecutive && o === "" && l && a.length || a.push(o), a.map((e) => e.trim());
}
function Ap(e) {
	let t = null, n = 0;
	for (let r of [
		"	",
		",",
		";",
		"|",
		" "
	]) {
		let i = e.filter((e) => String(e).includes(r)).length;
		i > n && (t = r, n = i);
	}
	return t;
}
//#endregion
//#region src/core/table-header-row.js
var jp = 255;
function Mp(e) {
	let t = e.range.c2 - e.range.c1 + 1, n = Array.isArray(e.columnNames) ? e.columnNames : [], r = [], i = new Set(n.filter((e) => typeof e == "string" && e).map((e) => e.toLowerCase()));
	for (let e = 0; e < t; e++) {
		let t = n[e];
		if (typeof t == "string" && t) {
			r.push(t);
			continue;
		}
		let a = e + 1;
		for (; i.has(`column${a}`);) a++;
		i.add(`column${a}`), r.push(`Column${a}`);
	}
	return r;
}
function Np(e) {
	let t = {};
	return e?.headerRow === !1 && (t.headerRow = !1, t.columnNames = Array.isArray(e.columnNames) ? e.columnNames.map((e) => typeof e == "string" ? e.slice(0, jp) : null) : []), e?.filterButton === !1 && (t.filterButton = !1), t;
}
function Pp(e, t, n, r) {
	let i = Mp({
		...e,
		range: {
			...e.range,
			c2: e.range.c2 - n
		}
	}), a = [];
	for (let e = 0; e < n; e++) {
		let n = r([...i, ...a], t + e);
		a.push(n);
	}
	return i.splice(t, 0, ...a), e.columnNames = i, e;
}
function Fp(e, t) {
	let n = Mp(e).filter((n, r) => !t(e.range.c1 + r));
	return {
		...e,
		columnNames: n
	};
}
function Ip(e, t) {
	if (e.headerRow !== !1) return {};
	let n = Mp(e), r = [];
	for (let i = t.c1; i <= t.c2; i++) r.push(i >= e.range.c1 && i <= e.range.c2 ? n[i - e.range.c1] : null);
	return { columnNames: r };
}
function Lp(e, t) {
	let n = Array.isArray(e.columnNames) ? e.columnNames : [], r = e.range.c2 - e.range.c1 + 1, i = [];
	for (let e = 0; e < r; e++) i.push(typeof n[e] == "string" && n[e] ? n[e] : null);
	for (let e = 0; e < r; e++) i[e] || (i[e] = t(i.filter(Boolean), e));
	return {
		...e,
		columnNames: i
	};
}
//#endregion
//#region src/core/rule-refs.js
function Rp(e, t, { ownerSheet: n, sheetName: r, axis: i, at: a, count: o, remove: s, sheetsBetween: c, newId: l, moveTargets: u = !0, referenceFilter: d = () => !0 }) {
	let f = i === "row" ? "r1" : "c1", p = i === "row" ? "r2" : "c2", m = i === "row" ? "absR1" : "absC1", h = i === "row" ? "absR2" : "absC2", g = (e) => R(e, r), _ = u && g(n), v = (e) => d(e) && (e.sheetEnd ? (c(e.sheet, e.sheetEnd) || []).some(g) : g(e.sheet || n)), y = (e) => e.kind === (i === "row" ? "cols" : "rows"), b = (e) => {
		if (!_) return e;
		if (!s) return Me(e, i, a, o);
		let t = ke(e, i, a, o), n = i === "row" ? je : Ie;
		return t && e[p] >= n ? {
			...t,
			[p]: n
		} : t;
	}, x = t;
	return e.flatMap((e) => {
		let t = x === "value" ? On(e) || "value" : x;
		x === "value" && (e = An(e, (t, n) => n === On(e) ? t : I(t, (e) => !v(e) || y(e) ? e : s ? ke(e, i, a, o) : Me(e, i, a, o))));
		let n = !!On(e) || t === "source" && e.type === "list" && e.relativeSource === !0 && dr(e.source);
		if (!(On(e) || t === "source" && e.type === "list" && dr(e.source))) {
			let t = b(e.range);
			return t ? [{
				...e,
				range: t
			}] : [];
		}
		let r = String(e[t] ?? ""), c = e.range, u = /* @__PURE__ */ new Set([c[f], c[p] + 1]), d = (e) => {
			e > c[f] && e <= c[p] && u.add(e);
		};
		_ && (d(a), s && d(a + o)), n && I(r, (e) => {
			if (!v(e) || y(e)) return e;
			for (let [t, n] of [[f, m], [p, h]]) if (!e[n]) {
				let n = e[t] - c[f];
				d(a - n), s && d(a + o - n);
			}
			return e;
		});
		let g = [...u].sort((e, t) => e - t), S = [];
		for (let l = 0; l < g.length - 1; l++) {
			let u = {
				...c,
				[f]: g[l],
				[p]: g[l + 1] - 1
			}, d = b(u);
			if (!d) continue;
			_ && !s && u[p] === a - 1 && c[p] >= a && (d[p] += o);
			let x = n ? u.r1 - c.r1 : 0, C = n ? u.c1 - c.c1 : 0, w = I(F(r, x, C), (e) => {
				if (!v(e) || y(e)) return e;
				let t = s ? ke(e, i, a, o) : Me(e, i, a, o);
				if (t && s && n) for (let [n, r] of [[f, m], [p, h]]) e[n] >= a && e[n] < a + o && (t[r] = !0);
				return t;
			}), T = S.at(-1);
			T && T.range[p] + 1 === d[f] && w === (n ? F(T[t], d.r1 - T.range.r1, d.c1 - T.range.c1) : T[t]) ? T.range[p] = d[p] : S.push({
				...e,
				range: { ...d },
				[t]: w
			});
		}
		return S.map((e, t) => t ? {
			...e,
			id: l()
		} : e);
	});
}
function zp(e, t, n) {
	let { axis: r, bandStart: i, bandEnd: a, sheetName: o, ownerSheet: s, newId: c } = n, l = r === "row" ? "c1" : "r1", u = r === "row" ? "c2" : "r2", d = r === "row" ? "absC1" : "absR1", f = r === "row" ? "absC2" : "absR2", p = (e) => R(e, o), m = (e) => e[l] >= i && e[u] <= a, h = (e) => e.kind !== "rows" && e.kind !== "cols" && m(e) && (!e.sheetEnd || p(e.sheet)), g = t;
	return e.flatMap((e) => {
		let t = g === "value" ? On(e) || "value" : g, r = !!On(e) || t === "source" && e.type === "list" && e.relativeSource === !0 && dr(e.source), o = e.range, _ = /* @__PURE__ */ new Set([o[l], o[u] + 1]), v = (e) => {
			e > o[l] && e <= o[u] && _.add(e);
		};
		p(s) && (v(i), v(a + 1)), r && I(String(e[t] ?? ""), (e) => {
			if (!p(e.sheet || s) || e.kind === "rows" || e.kind === "cols") return e;
			for (let [t, n] of [[l, d], [u, f]]) if (!e[n]) {
				let n = e[t] - o[l];
				v(i - n), v(a + 1 - n);
			}
			return e;
		});
		let y = [..._].sort((e, t) => e - t), b = [];
		for (let i = 0; i < y.length - 1; i++) {
			let a = {
				...o,
				[l]: y[i],
				[u]: y[i + 1] - 1
			}, s = {
				...e,
				range: a,
				...r ? { [t]: F(String(e[t] ?? ""), a.r1 - o.r1, a.c1 - o.c1) } : {}
			};
			b.push(...Rp([s], g, {
				...n,
				moveTargets: m(a),
				referenceFilter: h
			}));
		}
		return b.map((t, n) => ({
			...t,
			id: n ? c() : e.id
		}));
	});
}
//#endregion
//#region src/core/filter-formulas.js
function Bp(e) {
	let t = e.formulaParts;
	return !t || t.formula !== e.formula || !Array.isArray(t.parts) || !t.parts.length || !t.parts.every((e) => e && typeof e.source == "string" && e.range && ["r1", "r2"].every((t) => Number.isInteger(e.range[t]) && e.range[t] >= 0 && e.range[t] <= 1048575) && ["c1", "c2"].every((t) => Number.isInteger(e.range[t]) && e.range[t] >= 0 && e.range[t] <= 16383) && e.range.r1 <= e.range.r2 && e.range.c1 === e.range.c2) || t.parts.some((e, n) => n && (e.range.r1 !== t.parts[n - 1].range.r2 + 1 || e.range.c1 !== t.parts[0].range.c1)) ? null : t.parts;
}
function Vp(e, t, n) {
	let r = Bp(e) || [{
		source: e.formula,
		range: {
			r1: t.r1 + 1,
			r2: t.r2,
			c1: n,
			c2: n
		}
	}];
	return r.flatMap((e, i) => {
		let a = i ? Math.max(e.range.r1, t.r1 + 1) : t.r1 + 1, o = i === r.length - 1 ? t.r2 : Math.min(e.range.r2, t.r2);
		return a > o ? [] : [{
			type: "formula",
			range: {
				r1: a,
				r2: o,
				c1: n,
				c2: n
			},
			source: F(e.source, a - e.range.r1, n - e.range.c1)
		}];
	});
}
function Hp(e, t, n) {
	let r = Bp(e);
	if (!r) {
		let r = {
			source: e.formula,
			range: {
				r1: t.r1 + 1,
				c1: n
			}
		};
		return () => r;
	}
	return (e) => {
		let t = 0, n = r.length - 1;
		for (; t < n;) {
			let i = t + n >> 1;
			e > r[i].range.r2 ? t = i + 1 : n = i;
		}
		return r[t];
	};
}
function Up(e, t) {
	let n = _r(e.source), r = t.r1 - e.range.r1, i = t.c1 - e.range.c1, a;
	try {
		a = be(n);
	} catch {
		return n;
	}
	let o = "", s = 0;
	for (let t of a) {
		if (t.type !== "ref") continue;
		let a = B(t.text, t.sheet, t.sheetEnd);
		if (!a) continue;
		t.spill && (a.spill = !0);
		let c = Le(a, r, i), l;
		if (c) l = Oe(c);
		else {
			let t = (t, n) => n ? String(t + 1) : `ROW()+(${t - e.range.r1})`, n = (t, n) => n ? String(t + 1) : `COLUMN()+(${t - e.range.c1})`, r = (e, r, i, a) => `ADDRESS(${t(e, i)},${n(r, a)},1)`, i = Oe(a).split("!").slice(0, -1).join("!");
			l = `INDIRECT(${i ? ((e) => "\"" + e.replaceAll("\"", "\"\"") + "\"")(i + "!") + "&" : ""}${r(a.r1, a.c1, a.absR1, a.absC1)}${a.kind === "cell" ? a.spill ? "&\"#\"" : "" : "&\":\"&" + r(a.r2, a.c2, a.absR2, a.absC2)})`;
		}
		o += n.slice(s, t.start) + l, s = t.end;
	}
	return o + n.slice(s);
}
function Wp(e, t, n, r) {
	let i = { ...e };
	if (delete i.formulaParts, !t.length) return i.formula = "FALSE()", i;
	let a = {
		r1: n.r1 + 1,
		c1: r
	}, o = Up(t.at(-1), a);
	for (let e = t.length - 2; e >= 0; e--) o = `IF(ROW()<${t[e + 1].range.r1 + 1},${Up(t[e], a)},${o})`;
	return String(e.formula).trimStart().startsWith("=") && (o = "=" + o), i.formula = o, t.length > 1 && (i.formulaParts = {
		formula: o,
		parts: t.map((e) => ({
			source: e.source,
			range: { ...e.range }
		}))
	}), i;
}
function Gp(e, t) {
	if (!e.formula) return e;
	let n = Bp(e);
	if (!n) {
		let n = t(e.formula);
		return n === e.formula ? e : {
			...e,
			formula: n
		};
	}
	let r = !1, i = n.map((e) => {
		let n = t(e.source, e.range);
		return r ||= n !== e.source, {
			...e,
			source: n
		};
	});
	if (!r) return e;
	let a = n[0].range, o = n.at(-1).range;
	return Wp(e, i, {
		r1: a.r1 - 1,
		r2: o.r2
	}, a.c1);
}
function Kp(e, t, n, r) {
	return I(e, (e) => {
		let i = { ...e };
		for (let [e, r, a] of [
			[
				"r1",
				"absR1",
				t
			],
			[
				"r2",
				"absR2",
				t
			],
			[
				"c1",
				"absC1",
				n
			],
			[
				"c2",
				"absC2",
				n
			]
		]) i[r] || (i[e] += a);
		for (let [e, t, n, r] of [[
			"r1",
			"r2",
			"absR1",
			"absR2"
		], [
			"c1",
			"c2",
			"absC1",
			"absC2"
		]]) i[e] > i[t] && ([i[e], i[t]] = [i[t], i[e]], [i[n], i[r]] = [i[r], i[n]]);
		let a = r.axis === "row" ? "c1" : "r1", o = r.axis === "row" ? "c2" : "r2";
		if (e.kind !== "rows" && e.kind !== "cols" && R(e.sheet || r.ownerSheet, r.sheetName) && i[a] >= r.bandStart && i[o] <= r.bandEnd) {
			let e = i;
			if (i = ke(i, r.axis, r.at, r.count), i) for (let [t, n] of r.axis === "row" ? [["r1", "absR1"], ["r2", "absR2"]] : [["c1", "absC1"], ["c2", "absC2"]]) e[t] >= r.at && e[t] < r.at + r.count && (i[n] = !0);
		}
		return i && Le(i, 0, 0);
	});
}
function qp(e, t, n) {
	let r = /* @__PURE__ */ new Set([t.r1, t.r2 + 1]), i = /* @__PURE__ */ new Set([t.c1, t.c2 + 1]), a = (e, n) => {
		let a = e === "row" ? "r1" : "c1", o = e === "row" ? "r2" : "c2";
		n > t[a] && n <= t[o] && (e === "row" ? r : i).add(n);
	};
	I(e.source, (t) => {
		if (t.kind === "rows" || t.kind === "cols" || !R(t.sheet || n.ownerSheet, n.sheetName)) return t;
		for (let [r, i, o, s, c] of [[
			"row",
			"r1",
			"r2",
			"absR1",
			"absR2"
		], [
			"col",
			"c1",
			"c2",
			"absC1",
			"absC2"
		]]) {
			let l = r === n.axis ? [n.at, n.at + n.count] : [n.bandStart, n.bandEnd + 1];
			for (let [n, u] of [[i, s], [o, c]]) if (!t[u]) for (let o of l) a(r, o - t[n] + e.range[i]);
		}
		return t;
	});
	let o = [...r].sort((e, t) => e - t), s = [...i].sort((e, t) => e - t), c = [];
	for (let t = 0; t < o.length - 1; t++) for (let r = 0; r < s.length - 1; r++) {
		let i = {
			r1: o[t],
			r2: o[t + 1] - 1,
			c1: s[r],
			c2: s[r + 1] - 1
		}, a = Kp(e.source, i.r1 - e.range.r1, i.c1 - e.range.c1, n), l = n.axis === "row" ? "r1" : "c1", u = n.axis === "row" ? "r2" : "c2";
		i[l] -= n.count, i[u] -= n.count, c.push({
			...e,
			range: i,
			source: a
		});
	}
	return c;
}
function Jp(e, t) {
	if (!e) return null;
	let { ownerSheet: n, sheetName: r, axis: i, at: a, count: o, remove: s, bandStart: c, bandEnd: l } = t, u = c != null, d = i === "row" ? "c1" : "r1", f = i === "row" ? "c2" : "r2", p = R(n, r) && (!u || e.range[d] >= c && e.range[f] <= l), m = (e) => !p || e < a ? e : s ? e < a + o ? null : e - o : e + o, h = { ...e.range };
	if (p) {
		let e = i === "row" ? "r1" : "c1", t = i === "row" ? "r2" : "c2";
		h[e] = m(h[e]) ?? a, h[t] = m(h[t]) ?? a - 1;
	}
	if (h.r1 > h.r2 || h.c1 > h.c2 || p && s && h.r1 === h.r2) return null;
	let g = {};
	for (let [d, f] of Object.entries(e.criteria)) {
		let _ = Number(d), v = i === "col" ? m(_) : _;
		if (v == null) continue;
		if (!f.formula) {
			g[v] = f;
			continue;
		}
		let y = Vp(f, e.range, _), b = [];
		if (h.r1 === h.r2) {
			g[v] = u ? f : Gp(f, (e) => Pe(e, t));
			continue;
		}
		if (u && s && !p && R(n, r)) {
			if (i === "col" && _ >= a && _ < a + o) y = y.flatMap((e) => {
				let n = [
					e.range.r1,
					Math.max(e.range.r1, c),
					Math.min(e.range.r2 + 1, l + 1),
					e.range.r2 + 1
				].filter((t) => t >= e.range.r1 && t <= e.range.r2 + 1), r = [...new Set(n)].sort((e, t) => e - t), i = [];
				for (let n = 0; n < r.length - 1; n++) {
					let s = r[n], u = r[n + 1] - 1, d = s >= c && u <= l ? a + o : _;
					d === _ ? i.push({
						...e,
						range: {
							r1: s,
							r2: u,
							c1: d,
							c2: d
						},
						source: F(e.source, s - e.range.r1, 0)
					}) : b.push(...qp(e, {
						r1: s,
						r2: u,
						c1: d,
						c2: d
					}, t));
				}
				return i;
			});
			else if (i === "row" && _ >= c && _ <= l && e.range.r2 >= a && e.range.r2 < a + o && y.length) {
				let n = y.at(-1), r = a + o;
				b.push(...qp(n, {
					r1: r,
					r2: e.range.r2 + o,
					c1: _,
					c2: _
				}, t));
			}
		}
		let x = (u ? zp : Rp)(y, "source", t);
		b.length && (x = [...x, ...b].sort((e, t) => e.range.r1 - t.range.r1)), x = x.flatMap((e, t) => {
			let n = t ? Math.max(e.range.r1, h.r1 + 1) : h.r1 + 1, r = Math.min(e.range.r2, h.r2);
			return n > r ? [] : [{
				...e,
				range: {
					r1: n,
					r2: r,
					c1: v,
					c2: v
				},
				source: F(e.source, n - e.range.r1, v - e.range.c1)
			}];
		}), g[v] = Wp(f, x, h, v);
	}
	return {
		...e,
		range: h,
		criteria: g,
		...e.hiddenButtons ? { hiddenButtons: e.hiddenButtons.map((e) => i === "col" ? m(e) : e).filter((e) => e != null && e >= h.c1 && e <= h.c2) } : {}
	};
}
//#endregion
//#region src/core/arrange.js
function Yp(e, t) {
	let n = new Set(t), r = new Set(e.filter((e) => n.has(e.id) && e.group).map((e) => e.group));
	return e.filter((e) => n.has(e.id) || e.group && r.has(e.group)).map((e) => e.id);
}
function Xp(e) {
	let t = [];
	for (let n of e) {
		let e = t.at(-1);
		n.group && e?.group === n.group ? e.items.push(n) : t.push({
			group: n.group || null,
			items: [n]
		});
	}
	return t;
}
function Zp(e, t, n) {
	let r = new Set(Yp(e, t)), i = Xp(e).map((e) => ({
		...e,
		on: e.items.some((e) => r.has(e.id))
	})), a;
	if (n === "front") a = [...i.filter((e) => !e.on), ...i.filter((e) => e.on)];
	else if (n === "back") a = [...i.filter((e) => e.on), ...i.filter((e) => !e.on)];
	else if (n === "forward") {
		a = i.slice();
		for (let e = a.length - 2; e >= 0; e--) a[e].on && !a[e + 1].on && ([a[e], a[e + 1]] = [a[e + 1], a[e]]);
	} else if (n === "backward") {
		a = i.slice();
		for (let e = 1; e < a.length; e++) a[e].on && !a[e - 1].on && ([a[e], a[e - 1]] = [a[e - 1], a[e]]);
	} else return e;
	return a.flatMap((e) => e.items);
}
function Qp(e, t, n) {
	let r = new Set(Yp(e, [t])), i = e.filter((e) => r.has(e.id)), a = e.filter((e) => !r.has(e.id)), o = Math.max(0, Math.min(a.length, n));
	for (; o > 0 && o < a.length && a[o - 1].group && a[o - 1].group === a[o].group;) o--;
	return [
		...a.slice(0, o),
		...i,
		...a.slice(o)
	];
}
function $p(e, t, n) {
	let r = new Set(Yp(e, t));
	if (r.size < 2) return null;
	let i = e.filter((e) => r.has(e.id)).map((e) => ({
		...e,
		group: n
	})), a = e.findLastIndex((e) => r.has(e.id)), o = [];
	return e.forEach((e, t) => {
		r.has(e.id) || o.push(e), t === a && o.push(...i);
	}), o;
}
function em(e, t) {
	let n = new Set(e.filter((e) => t.includes(e.id) && e.group).map((e) => e.group));
	return n.size ? e.map((e) => e.group && n.has(e.group) ? (({ group: e, ...t }) => t)(e) : e) : null;
}
function tm(e) {
	let t = Math.min(...e.map((e) => e.x)), n = Math.min(...e.map((e) => e.y)), r = Math.max(...e.map((e) => e.x + e.w)), i = Math.max(...e.map((e) => e.y + e.h));
	return {
		x: t,
		y: n,
		w: r - t,
		h: i - n
	};
}
function nm(e, t) {
	if (e.length < 2) return e.map(({ id: e, x: t, y: n }) => ({
		id: e,
		x: t,
		y: n
	}));
	let n = tm(e);
	return e.map((e) => {
		let r = {
			id: e.id,
			x: e.x,
			y: e.y
		};
		return t === "left" ? r.x = n.x : t === "center" ? r.x = n.x + (n.w - e.w) / 2 : t === "right" ? r.x = n.x + n.w - e.w : t === "top" ? r.y = n.y : t === "middle" ? r.y = n.y + (n.h - e.h) / 2 : t === "bottom" && (r.y = n.y + n.h - e.h), r;
	});
}
function rm(e, t) {
	if (e.length < 3) return e.map(({ id: e, x: t, y: n }) => ({
		id: e,
		x: t,
		y: n
	}));
	let [n, r] = t === "vertical" ? ["y", "h"] : ["x", "w"], i = e.slice().sort((e, t) => e[n] + e[r] / 2 - (t[n] + t[r] / 2) || e[n] - t[n]), a = i[0], o = i.at(-1), s = (o[n] + o[r] - a[n] - i.reduce((e, t) => e + t[r], 0)) / (i.length - 1), c = /* @__PURE__ */ new Map(), l = a[n];
	for (let e of i) c.set(e.id, l), l += e[r] + s;
	return e.map((e) => ({
		id: e.id,
		x: n === "x" ? c.get(e.id) : e.x,
		y: n === "y" ? c.get(e.id) : e.y
	}));
}
var im = (e) => e?.type === "image" || e?.type === "text";
function am(e, t) {
	let n = e.rotation || 0;
	return t === "right" ? { rotation: (n + 90) % 360 } : t === "left" ? { rotation: (n + 270) % 360 } : t === "flipH" ? { flipH: !e.flipH } : t === "flipV" ? { flipV: !e.flipV } : {};
}
//#endregion
//#region src/core/errhelp.js
var om = {
	AVG: "AVERAGE",
	MEAN: "AVERAGE",
	TOTAL: "SUM",
	STDDEV: "STDEV",
	LENGTH: "LEN",
	STRLEN: "LEN",
	SUBSTR: "MID",
	SUBSTRING: "MID",
	TRUNCATE: "TRUNC",
	DATEDIFF: "DATEDIF",
	STRCAT: "CONCAT",
	IFELSE: "IF",
	ISNULL: "ISBLANK",
	ISEMPTY: "ISBLANK",
	CEIL: "CEILING",
	SQR: "SQRT",
	RANDOM: "RAND",
	RANDINT: "RANDBETWEEN",
	STR: "TEXT",
	TOSTRING: "TEXT",
	TONUMBER: "VALUE",
	PARSEINT: "INT",
	INTEGER: "INT",
	MODULO: "MOD",
	REMAINDER: "MOD",
	MAXIMUM: "MAX",
	MINIMUM: "MIN",
	DISTINCT: "UNIQUE",
	CONTAINS: "REGEXMATCH",
	STDEVS: "STDEV.S",
	STDEVP: "STDEV.P",
	VARS: "VAR.S",
	LOOKUPV: "VLOOKUP",
	LOOKUPH: "HLOOKUP",
	COUNTDISTINCT: "COUNTUNIQUE",
	NOWDATE: "TODAY",
	CURRENTDATE: "TODAY"
};
function sm(e, t) {
	if (e = String(e).toUpperCase(), t = String(t).toUpperCase(), e === t) return 0;
	let n = Array.from({ length: t.length + 1 }, (e, t) => t);
	for (let r = 1; r <= e.length; r++) {
		let i = [r];
		for (let a = 1; a <= t.length; a++) i[a] = Math.min(n[a] + 1, i[a - 1] + 1, n[a - 1] + (e[r - 1] === t[a - 1] ? 0 : 1));
		n = i;
	}
	return n[t.length];
}
function cm(e, t, n = null) {
	let r = String(e).toUpperCase();
	if (om[r] && t.some((e) => e.toUpperCase() === om[r])) return t.find((e) => e.toUpperCase() === om[r]);
	let i = n ?? (r.length <= 4 ? 1 : 2), a = null, o = Infinity;
	for (let e of t) {
		let t = e.toUpperCase();
		if (t === r) return e;
		let n = sm(r, t), s = n <= i ? n : t.startsWith(r) && r.length >= 3 && t.length - r.length <= 4 ? 2.5 : Infinity;
		(s < o || s === o && a && e.length < a.length) && (a = e, o = s);
	}
	return a;
}
function lm(e) {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((n, r) => {
		if (n.type !== "name" || n.value !== "LET" && n.value !== "LAMBDA" || e[r + 1]?.type !== "lparen") return;
		let i = [[]], a = 0;
		for (let t = r + 2; t < e.length; t++) {
			let n = e[t];
			if (n.type === "lparen" || n.type === "lbrace") a++;
			else if (n.type === "rparen" || n.type === "rbrace") {
				if (a === 0) break;
				a--;
			} else if (n.type === "comma" && a === 0) {
				i.push([]);
				continue;
			}
			i[i.length - 1].push(n);
		}
		i.forEach((e, r) => {
			r !== i.length - 1 && (n.value !== "LET" || r % 2 != 1) && e.length === 1 && (e[0].type === "name" ? t.add(e[0].value) : e[0].type === "tref" && e[0].table === null && /^[\p{L}_\\][\p{L}\p{M}\p{N}_.\\?]*$/u.test(e[0].spec.trim()) && t.add(ye(e[0].spec.trim())));
		});
	}), t;
}
function um(e, t, n = {}) {
	let r = at(e);
	if (t == null || e !== "#NAME?" && e !== "#REF!" && e !== "#CALC!") return r;
	let i;
	try {
		i = be(t);
	} catch {
		return r;
	}
	if (e === "#CALC!") {
		let e = i.find((e, t) => e.type === "name" && xt[e.value] && i[t + 1]?.type !== "lparen");
		return e ? `#CALC!: ${t.slice(e.start, e.end)} is a function: call it with parentheses, as in ${e.value}(…).` : r;
	}
	if (e === "#REF!") {
		for (let e of i) if (e.type === "ref") {
			if (e.sheet === "#REF!") return `#REF!: ${t.slice(e.start, e.end)} refers to a sheet that was deleted.`;
			for (let t of [e.sheet, e.sheetEnd]) if (t && n.hasSheet && !n.hasSheet(t)) return `#REF!: There is no sheet named "${t}". It may have been renamed or deleted.`;
		}
		return r;
	}
	let a = n.names || [], o = n.tables || [], s = (e) => !!xt[e] || e === "LET" || e === "LAMBDA" || a.some((t) => ye(t) === e) || o.some((t) => ye(t) === e), c = lm(i);
	for (let e = 0; e < i.length; e++) {
		let n = i[e];
		if (n.type !== "name" || s(n.value) || c.has(n.value)) continue;
		let r = i[e + 1]?.type === "lparen", l = t.slice(n.start, n.end);
		if (r) {
			let e = cm(n.value, ht);
			return `#NAME?: There is no function called ${l}${e ? `. Did you mean ${e}?` : "."}`;
		}
		let u = cm(n.value, [...a, ...o]);
		if (u) return `#NAME?: ${l} is not a named range, table, or function. Did you mean ${u}?`;
		let d = n.value.length >= 3 ? cm(n.value, ht, 1) : null;
		return d ? `#NAME?: ${l} is not a named range. Did you mean the function ${d}()?` : `#NAME?: ${l} is not a named range, table, or function. Text needs quotes: "…".`;
	}
	return r;
}
//#endregion
//#region src/core/implied-format.js
var dm = /* @__PURE__ */ new Map([
	["TODAY", "date"],
	["DATE", "date"],
	["DATEVALUE", "date"],
	["EDATE", "date"],
	["EOMONTH", "date"],
	["WORKDAY", "date"],
	["WORKDAY.INTL", "date"],
	["TO_DATE", "date"],
	["NOW", "datetime"],
	["EPOCHTODATE", "datetime"],
	["TIME", "time"],
	["TIMEVALUE", "time"]
]), fm = /* @__PURE__ */ new Set([
	"SUM",
	"MIN",
	"MAX",
	"AVERAGE",
	"MEDIAN",
	"SMALL",
	"LARGE",
	"ROUND",
	"ROUNDUP",
	"ROUNDDOWN",
	"ABS",
	"IFERROR",
	"IFNA",
	"INDEX",
	"MINIFS",
	"MAXIFS",
	"SUMIFS",
	"AVERAGEIFS",
	"SUMPRODUCT"
]), pm = /* @__PURE__ */ new Set([
	"date",
	"datetime",
	"time"
]), mm = /* @__PURE__ */ new Set([
	"percent",
	"currency",
	"number",
	"scientific"
]), hm = [
	"fmt",
	"dateStyle",
	"cur",
	"dec",
	"group",
	"sec",
	"code"
], gm = 40;
function _m(e) {
	let t = e?.fmt;
	if (!t || t === "general" || t === "text") return null;
	let n = {};
	for (let t of hm) e[t] !== void 0 && (n[t] = e[t]);
	return n;
}
function vm(e) {
	return e && mm.has(e.fmt) ? e : null;
}
function ym(e, t) {
	for (let n of e) {
		let e = t(n);
		if (e) return e;
	}
	return null;
}
function bm(e, t, n = null) {
	let r;
	try {
		r = ve(e);
	} catch {
		return null;
	}
	let i = (e, r = 0) => {
		if (!e || r > gm) return null;
		let a = (e) => i(e, r + 1);
		switch (e.type) {
			case "ref": return _m(t(e.ref));
			case "percent": return { fmt: "percent" };
			case "unary": return e.op === "-" || e.op === "+" ? a(e.arg) : null;
			case "binary":
				if (e.op === "+" || e.op === "-") {
					let t = a(e.left), n = a(e.right);
					return e.op === "-" && t && n && pm.has(t.fmt) && pm.has(n.fmt) ? null : t || n;
				}
				return e.op === "*" || e.op === "/" ? vm(a(e.left)) || vm(a(e.right)) : null;
			case "call": {
				let r = String(e.name).toUpperCase(), i = e.args || [], o = dm.get(r);
				if (o) return { fmt: o };
				if (r === "IF") return ym(i.slice(1, 3), a);
				if (r === "CHOOSE") return ym(i.slice(1), a);
				if (r === "SUMIF" || r === "AVERAGEIF") return a(i[2] ?? i[0]);
				if (r === "LET") return i.length ? a(i[i.length - 1]) : null;
				if (fm.has(r)) return ym(i, a);
				if (e.bare && n) {
					let r = n(e.name, e.sheet);
					return r ? _m(t(r)) : null;
				}
				return null;
			}
			default: return null;
		}
	};
	return i(r);
}
//#endregion
//#region src/core/scenarios.js
var xm = (e) => e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ""), Sm = (e) => e && Number.isInteger(e.r) && Number.isInteger(e.c) && e.r >= 0 && e.c >= 0, Cm = (e) => typeof e == "number" || typeof e == "string" || typeof e == "boolean" ? e : e == null ? "" : String(e);
function wm(e) {
	if (!e || !Array.isArray(e.list)) return null;
	let t = e.list.filter((e) => e && typeof e.name == "string" && e.name.trim() && Array.isArray(e.cells)).map((e) => {
		let t = e.cells.map((t, n) => [t, e.values?.[n]]).filter(([e]) => Sm(e));
		return {
			name: e.name.trim().slice(0, 255),
			cells: t.map(([e]) => ({
				r: e.r,
				c: e.c
			})),
			values: t.map(([, e]) => Cm(e)),
			comment: typeof e.comment == "string" ? e.comment : "",
			user: typeof e.user == "string" ? e.user : "",
			locked: e.locked !== !1,
			hidden: !!e.hidden
		};
	}).filter((e) => e.cells.length), n = Array.isArray(e.results) ? e.results.filter((e) => e && [
		e.r1,
		e.c1,
		e.r2,
		e.c2
	].every(Number.isInteger)).map((e) => ({
		r1: e.r1,
		c1: e.c1,
		r2: e.r2,
		c2: e.c2
	})) : [];
	if (!t.length && !n.length) return null;
	let r = (e) => Number.isInteger(e) && e >= 0 && e < t.length ? e : 0;
	return {
		list: t,
		current: r(e.current),
		show: r(e.show),
		results: n
	};
}
var Tm = (e) => e ? wm(JSON.parse(JSON.stringify(e))) : null;
function Em(e, t) {
	let n = e.scenarios;
	if (!n) return;
	let r = (e) => {
		let n = t({
			r1: e.r,
			c1: e.c,
			r2: e.r,
			c2: e.c
		});
		return n && n.r2 >= n.r1 && n.c2 >= n.c1 ? {
			r: n.r1,
			c: n.c1
		} : null;
	}, i = n.list.map((e) => {
		let t = e.cells.map(r);
		return {
			...e,
			cells: t.filter(Boolean),
			values: e.values.filter((e, n) => t[n])
		};
	}).filter((e) => e.cells.length), a = n.results.map((e) => {
		let n = t({ ...e });
		return n && n.r2 >= n.r1 && n.c2 >= n.c1 ? {
			r1: n.r1,
			c1: n.c1,
			r2: n.r2,
			c2: n.c2
		} : null;
	}).filter(Boolean);
	e.scenarios = i.length || a.length ? {
		...n,
		list: i,
		results: a,
		current: Math.min(n.current, Math.max(0, i.length - 1)),
		show: Math.min(n.show, Math.max(0, i.length - 1))
	} : null;
}
var Dm = (e) => e.map((e) => e.r1 === e.r2 && e.c1 === e.c2 ? Se(e.r1, e.c1) : `${Se(e.r1, e.c1)}:${Se(e.r2, e.c2)}`).join(" ");
function Om(e) {
	let t = wm(e);
	if (!t || !t.list.length) return "";
	let n = (e, t) => t == null || t === "" ? "" : ` ${e}="${xm(String(t))}"`, r = t.list.map((e) => {
		let t = e.cells.map((t, n) => {
			let r = e.values[n];
			return `<inputCells r="${Se(t.r, t.c)}" val="${xm(typeof r == "boolean" ? r ? "1" : "0" : String(r ?? ""))}"/>`;
		}).join("");
		return `<scenario${n("name", e.name)}${e.locked ? " locked=\"1\"" : ""}${e.hidden ? " hidden=\"1\"" : ""} count="${e.cells.length}"${n("user", e.user)}${n("comment", e.comment)}>${t}</scenario>`;
	}).join(""), i = t.results.length ? ` sqref="${Dm(t.results)}"` : "";
	return `<scenarios${t.current ? ` current="${t.current}"` : ""}${t.show ? ` show="${t.show}"` : ""}${i}>${r}</scenarios>`;
}
var km = (e) => e.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'").replace(/&#(\d+);/g, (e, t) => String.fromCodePoint(+t)).replace(/&#x([0-9a-f]+);/gi, (e, t) => String.fromCodePoint(parseInt(t, 16))).replace(/&amp;/g, "&"), Am = (e) => {
	let t = {};
	for (let n of e.matchAll(/([\w:]+)\s*=\s*"([^"]*)"/g)) t[n[1].replace(/^\w+:/, "")] = km(n[2]);
	return t;
};
function jm(e) {
	if (typeof e != "string") return null;
	let t = /<(?:\w+:)?scenarios\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?scenarios>)/.exec(e);
	if (!t) return null;
	let n = Am(t[1]), r = [];
	for (let e of (t[2] || "").matchAll(/<(?:\w+:)?scenario\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?scenario>)/g)) {
		let t = Am(e[1]), n = [], i = [];
		for (let t of (e[2] || "").matchAll(/<(?:\w+:)?inputCells\b([^>]*?)\/?>/g)) {
			let e = Am(t[1]), r = xe(String(e.r || "").replace(/\$/g, ""));
			if (!r || e.deleted === "1" || e.deleted === "true") continue;
			let a = e.val ?? "", o = a.trim() !== "" && Number.isFinite(Number(a)) ? Number(a) : a;
			n.push({
				r: r.r,
				c: r.c
			}), i.push(o);
		}
		r.push({
			name: t.name || "",
			cells: n,
			values: i,
			comment: t.comment || "",
			user: t.user || "",
			locked: t.locked === "1" || t.locked === "true",
			hidden: t.hidden === "1" || t.hidden === "true"
		});
	}
	let i = String(n.sqref || "").split(/\s+/).filter(Boolean).map((e) => {
		let [t, n] = e.replace(/\$/g, "").split(":"), r = xe(t), i = n ? xe(n) : r;
		return r && i ? {
			r1: Math.min(r.r, i.r),
			c1: Math.min(r.c, i.c),
			r2: Math.max(r.r, i.r),
			c2: Math.max(r.c, i.c)
		} : null;
	}).filter(Boolean);
	return wm({
		list: r,
		current: Number(n.current) || 0,
		show: Number(n.show) || 0,
		results: i
	});
}
//#endregion
//#region src/core/queries.js
var Mm = [
	"any",
	"text",
	"int",
	"decimal",
	"date",
	"bool"
], Nm = [
	"csv",
	"web",
	"workbook",
	"table",
	"query",
	"blank"
], Pm = {
	promoteHeaders: "Promoted Headers",
	demoteHeaders: "Demoted Headers",
	changeType: "Changed Type",
	removeColumns: "Removed Columns",
	selectColumns: "Removed Other Columns",
	renameColumns: "Renamed Columns",
	filterRows: "Filtered Rows",
	sortRows: "Sorted Rows",
	removeDuplicates: "Removed Duplicates",
	replaceValues: "Replaced Value",
	splitColumn: "Split Column by Delimiter",
	addIndex: "Added Index",
	groupBy: "Grouped Rows",
	keepFirst: "Kept First Rows",
	keepLast: "Kept Last Rows",
	removeFirst: "Removed Top Rows",
	removeLast: "Removed Bottom Rows",
	removeBlankRows: "Removed Blank Rows",
	merge: "Merged Queries",
	fillDown: "Filled Down",
	fillUp: "Filled Up",
	transformText: "Transformed Text",
	duplicateColumn: "Duplicated Column",
	reorderColumns: "Reordered Columns",
	removeErrors: "Removed Errors"
}, Fm = {
	lower: "Lowercased Text",
	upper: "Uppercased Text",
	proper: "Capitalized Each Word",
	trim: "Trimmed Text",
	clean: "Cleaned Text"
}, Im = {
	equals: "equals",
	notEquals: "does not equal",
	beginsWith: "begins with",
	notBeginsWith: "does not begin with",
	endsWith: "ends with",
	notEndsWith: "does not end with",
	contains: "contains",
	notContains: "does not contain",
	gt: "is greater than",
	gte: "is greater than or equal to",
	lt: "is less than",
	lte: "is less than or equal to",
	isNull: "is null",
	notNull: "is not null",
	isBlank: "is blank",
	notBlank: "is not blank",
	after: "is after",
	onOrAfter: "is after or equal to",
	before: "is before",
	onOrBefore: "is before or equal to"
}, Lm = {
	sum: "Sum",
	avg: "Average",
	median: "Median",
	min: "Min",
	max: "Max",
	count: "Count Rows",
	countDistinct: "Count Distinct Rows"
}, Rm = {
	leftOuter: "Left Outer (all from first, matching from second)",
	rightOuter: "Right Outer (all from second, matching from first)",
	fullOuter: "Full Outer (all rows from both)",
	inner: "Inner (only matching rows)",
	leftAnti: "Left Anti (rows only in first)",
	rightAnti: "Right Anti (rows only in second)"
}, zm = 200, Bm = 500, Vm = 8e6, Hm = 2e6, Um = (e) => e && typeof e == "object" && !Array.isArray(e), Wm = (e, t = 4096) => typeof e == "string" ? e.slice(0, t) : "", Gm = () => globalThis.crypto?.randomUUID?.() || `q${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
function Km(e) {
	return e == null ? null : typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e) ? e : null;
}
function qm(e) {
	if (!Um(e) || !Nm.includes(e.kind)) return { kind: "blank" };
	let t = { kind: e.kind };
	if (e.kind === "csv") t.name = Wm(e.name, 260) || "data.csv", t.text = typeof e.text == "string" ? e.text.slice(0, Vm) : "", typeof e.delimiter == "string" && e.delimiter.length <= 4 && (t.delimiter = e.delimiter), typeof e.path == "string" && (t.path = Wm(e.path, 2048));
	else if (e.kind === "web") t.url = Wm(e.url, 2048), typeof e.item == "string" && (t.item = Wm(e.item, 260));
	else if (e.kind === "workbook") {
		t.name = Wm(e.name, 260) || "Workbook", t.item = Wm(e.item, 260), typeof e.path == "string" && (t.path = Wm(e.path, 2048));
		let n = 0;
		t.rows = Array.isArray(e.rows) ? e.rows.filter(Array.isArray).map((e) => e.slice(0, 16384).map(Km)).filter((e) => (n += e.length) <= Hm) : [];
	} else e.kind === "table" ? t.table = Wm(e.table, 255) : e.kind === "query" && (t.query = Wm(e.query, 255));
	return t;
}
var Jm = (e) => Array.isArray(e) ? e.filter((e) => typeof e == "string").map((e) => e.slice(0, 1024)) : [];
function Ym(e) {
	if (!Um(e) || !Pm[e.type]) return null;
	let t = {
		id: typeof e.id == "string" && e.id ? e.id.slice(0, 64) : Gm(),
		type: e.type
	};
	switch (typeof e.name == "string" && e.name.trim() && (t.name = e.name.trim().slice(0, 255)), e.type) {
		case "changeType":
			t.columns = {};
			for (let [n, r] of Object.entries(Um(e.columns) ? e.columns : {})) Mm.includes(r) && (t.columns[n] = r);
			break;
		case "removeColumns":
		case "selectColumns":
		case "reorderColumns":
		case "removeErrors":
			t.columns = Jm(e.columns);
			break;
		case "removeDuplicates":
			t.columns = Array.isArray(e.columns) ? Jm(e.columns) : null;
			break;
		case "renameColumns":
			t.renames = (Array.isArray(e.renames) ? e.renames : []).filter((e) => Array.isArray(e) && typeof e[0] == "string" && typeof e[1] == "string").map(([e, t]) => [e, t]);
			break;
		case "filterRows":
			t.column = Wm(e.column, 1024), t.join = e.join === "or" ? "or" : "and", t.conditions = (Array.isArray(e.conditions) ? e.conditions : []).slice(0, 50).map((e) => Um(e) ? e.op === "in" ? {
				op: "in",
				values: (Array.isArray(e.values) ? e.values : []).slice(0, 1e5).map(Km)
			} : Im[e.op] ? {
				op: e.op,
				value: Km(e.value)
			} : null : null).filter(Boolean);
			break;
		case "sortRows":
			t.keys = (Array.isArray(e.keys) ? e.keys : []).filter((e) => Um(e) && typeof e.column == "string").map((e) => ({
				column: e.column,
				desc: e.desc === !0
			}));
			break;
		case "replaceValues":
			t.columns = Jm(e.columns), t.find = Km(e.find), t.replace = Km(e.replace), t.matchEntire = e.matchEntire === !0;
			break;
		case "splitColumn":
			t.column = Wm(e.column, 1024), t.delimiter = typeof e.delimiter == "string" ? e.delimiter.slice(0, 64) : ",", t.mode = [
				"each",
				"left",
				"right"
			].includes(e.mode) ? e.mode : "each", Number.isInteger(e.count) && e.count > 0 && (t.count = Math.min(e.count, 1e3));
			break;
		case "addIndex":
			t.column = Wm(e.column, 1024) || "Index", t.start = Number.isFinite(e.start) ? e.start : 0, t.increment = Number.isFinite(e.increment) ? e.increment : 1;
			break;
		case "groupBy":
			t.keys = Jm(e.keys), t.aggregations = (Array.isArray(e.aggregations) ? e.aggregations : []).filter((e) => Um(e) && Lm[e.op]).map((e) => ({
				name: Wm(e.name, 1024) || Lm[e.op],
				op: e.op,
				column: Wm(e.column, 1024)
			}));
			break;
		case "keepFirst":
		case "keepLast":
		case "removeFirst":
		case "removeLast":
			t.count = Number.isInteger(e.count) && e.count >= 0 ? e.count : 1;
			break;
		case "merge":
			t.query = Wm(e.query, 255), t.left = Jm(e.left), t.right = Jm(e.right), t.kind = Rm[e.kind] ? e.kind : "leftOuter", t.column = Wm(e.column, 1024) || t.query, t.expand = Jm(e.expand);
			break;
		case "fillDown":
		case "fillUp":
			t.columns = Jm(e.columns);
			break;
		case "transformText":
			t.columns = Jm(e.columns), t.op = Fm[e.op] ? e.op : "trim";
			break;
		case "duplicateColumn": t.column = Wm(e.column, 1024), t.as = Wm(e.as, 1024);
	}
	return t;
}
function Xm(e) {
	return !Um(e) || e.kind !== "table" ? { kind: "connection" } : {
		kind: "table",
		table: Wm(e.table, 255),
		...typeof e.sheet == "string" ? { sheet: Wm(e.sheet, 31) } : {}
	};
}
function Zm(e) {
	if (!Um(e) || typeof e.name != "string" || !e.name.trim()) return null;
	let t = {
		id: typeof e.id == "string" && e.id ? e.id.slice(0, 64) : Gm(),
		name: e.name.trim().slice(0, 255),
		source: qm(e.source),
		steps: (Array.isArray(e.steps) ? e.steps : []).slice(0, Bm).map(Ym).filter(Boolean),
		load: Xm(e.load)
	};
	return typeof e.description == "string" && e.description && (t.description = e.description.slice(0, 4096)), Number.isFinite(e.refreshed) && (t.refreshed = e.refreshed), Number.isInteger(e.rowCount) && e.rowCount >= 0 && (t.rowCount = e.rowCount), Number.isInteger(e.errorCount) && e.errorCount > 0 && (t.errorCount = e.errorCount), t;
}
function Qm(e) {
	if (!Array.isArray(e)) return [];
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of e.slice(0, zm)) {
		let e = Zm(r);
		!e || n.has(e.name.toLowerCase()) || (n.add(e.name.toLowerCase()), t.push(e));
	}
	return t;
}
function $m(e) {
	return (e.queries || []).map((t) => {
		let n = t.load?.kind === "table" ? eh(e, t) : null, r = {
			...t,
			source: { ...t.source },
			steps: t.steps.map((e) => ({ ...e })),
			load: { ...t.load }
		};
		return delete r.load.tableId, n && (r.load.table = n.table.name, r.load.sheet = n.sheet.name), Zm(r);
	}).filter(Boolean);
}
function eh(e, t) {
	if (t?.load?.kind !== "table") return null;
	if (t.load.tableId) for (let n of e.sheets) {
		let e = n.tables.find((e) => e.id === t.load.tableId);
		if (e) return {
			sheet: n,
			table: e
		};
	}
	let n = t.load.table ? e.tableByName(t.load.table) : null;
	return n && (t.load.tableId = n.table.id), n;
}
var th = 500, nh = () => globalThis.crypto?.randomUUID?.() || `s${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
function rh(e) {
	if (!e || typeof e != "object") return null;
	let t = typeof e.name == "string" ? e.name.trim().slice(0, 80) : "";
	if (!t || typeof e.code != "string" || e.code.length > 524288) return null;
	let n = (e) => Number.isFinite(e) && e > 0 ? Math.round(e) : void 0;
	return {
		id: typeof e.id == "string" && e.id && e.id.length <= 64 ? e.id : nh(),
		name: t,
		code: e.code,
		...typeof e.description == "string" && e.description ? { description: e.description.slice(0, th) } : {},
		...n(e.created) ? { created: n(e.created) } : {},
		...n(e.modified) ? { modified: n(e.modified) } : {}
	};
}
function ih(e) {
	if (!Array.isArray(e)) return [];
	let t = [], n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
	for (let i of e) {
		if (t.length >= 200) break;
		let e = rh(i);
		if (!e) continue;
		r.has(e.id) && (e.id = nh());
		let a = e.name;
		for (let t = 2; n.has(a.toLowerCase()); t++) a = `${e.name} ${t}`;
		e.name = a, n.add(a.toLowerCase()), r.add(e.id), t.push(e);
	}
	return t;
}
var ah = (e) => (e?.scripts || []).map((e) => ({ ...e })), oh = [
	"insertRows",
	"insertCols",
	"deleteRows",
	"deleteCols",
	"deleteLines",
	"deleteCells",
	"setColWidth",
	"setRowHeight",
	"mergeCells",
	"unmergeCells",
	"setHidden",
	"groupLines",
	"ungroupLines",
	"applyStyle",
	"applyBorders",
	"toggleStyle",
	"clearRange"
], sh = [
	"setInput",
	"setCells",
	"setCellsWithTableHeaders",
	"pasteCells",
	"pasteValues",
	"pasteLiteralValues",
	"pasteStyles",
	"pasteOperation",
	"pasteEntries",
	"fill",
	"fillInput",
	"fillDirection",
	"fillSeries",
	"formulasToValues",
	"transformText"
], ch = [
	"v",
	"f",
	"richText",
	"array",
	"hyperlink",
	"externalResult"
], lh = (e, t) => e === t || e != null && t != null && typeof e == "object" && typeof t == "object" && JSON.stringify(e) === JSON.stringify(t);
function uh(e, t) {
	return ch.some((n) => !lh(e?.[n] ?? null, t?.[n] ?? null));
}
function dh(e, t) {
	let n = e?.s || {}, r = t?.s || {}, i = /* @__PURE__ */ new Map();
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) lh(n[e], r[e]) || i.set(e, r[e]);
	return i;
}
function fh(e, t, n) {
	let r = uh(t, n), i = dh(t, n);
	if (!r && !i.size) return e;
	let a = { ...e || {
		v: null,
		f: null
	} };
	if (r) for (let e of ch) n?.[e] == null ? e === "v" || e === "f" ? a[e] = null : delete a[e] : a[e] = n[e];
	if (i.size) {
		let e = { ...a.s || {} };
		for (let [t, n] of i) n === void 0 ? delete e[t] : e[t] = n;
		Object.keys(e).length ? a.s = e : delete a.s;
	}
	return a;
}
function ph(e) {
	let t = e.prototype;
	Object.defineProperty(t, "sheetGroup", {
		configurable: !0,
		get() {
			let e = this._sheetGroup;
			if (!e) return null;
			let t = this.sheets.filter((t) => e.has(t.id) && !t.hidden).map((e) => e.id);
			return t.length > 1 && t.includes(this.activeSheetId) ? t : null;
		}
	}), t.isSheetGrouped = function(e) {
		return !!this.sheetGroup?.includes(e);
	}, t.groupSheets = function(e) {
		let t = /* @__PURE__ */ new Set([...e, this.activeSheetId]), n = this.sheets.filter((e) => t.has(e.id) && !e.hidden && !e.externalCache).map((e) => e.id), r = this.sheetGroup?.join("|") || "";
		return this._sheetGroup = n.length > 1 ? new Set(n) : null, (this.sheetGroup?.join("|") || "") !== r && this._emit("sheet-group"), this.sheetGroup;
	}, t.ungroupSheets = function() {
		if (!this._sheetGroup) return;
		let e = !!this.sheetGroup;
		this._sheetGroup = null, e && this._emit("sheet-group");
	};
	let n = t.setActiveSheet;
	t.setActiveSheet = function(e) {
		return this._sheetGroup && !this._sheetGroup.has(e) && this.ungroupSheets(), n.call(this, e);
	}, t._groupTargets = function(e) {
		if (this._groupDepth || !this._sheetGroup || e !== this.activeSheetId) return null;
		let t = this.sheetGroup;
		if (!t) return null;
		let n = t.filter((t) => t !== e && this.sheet(t)?.kind !== "chart");
		return n.length ? n : null;
	}, t._withoutGroup = function(e) {
		this._groupDepth = (this._groupDepth || 0) + 1;
		try {
			return e();
		} finally {
			this._groupDepth--;
		}
	};
	for (let e of oh) {
		let n = t[e];
		if (typeof n != "function") throw Error(`sheet groups: no Workbook.${e}`);
		t[e] = function(t, ...r) {
			let i = this._groupTargets(t);
			return i ? this.transaction(hh(e), () => this._withoutGroup(() => {
				let e = n.call(this, t, ...r);
				if (e === !1) return e;
				for (let e of i) n.call(this, e, ...r);
				return e;
			})) : n.call(this, t, ...r);
		};
	}
	for (let e of sh) {
		let n = t[e];
		if (typeof n != "function") throw Error(`sheet groups: no Workbook.${e}`);
		t[e] = function(t, ...r) {
			let i = this._groupTargets(t);
			if (!i) return n.call(this, t, ...r);
			let a = hh(e);
			return this.transaction(a, () => this._withoutGroup(() => {
				let e = [], o = this._groupRecorder;
				this._groupRecorder = {
					sheetId: t,
					writes: e
				};
				let s;
				try {
					s = n.call(this, t, ...r);
				} finally {
					this._groupRecorder = o;
				}
				if (e.length) for (let t of i) this._replayWrites(t, e, a);
				return s;
			}));
		};
	}
	for (let e of ["undo", "redo"]) {
		let n = t[e];
		t[e] = function(...e) {
			return this._withoutGroup(() => n.apply(this, e));
		};
	}
	t._replayWrites = function(e, t, n) {
		let r = this.sheet(e);
		if (!r) return 0;
		let i = /* @__PURE__ */ new Map();
		for (let { key: e, prev: n, next: a } of t) {
			let t = i.has(e) ? i.get(e) : r.cells.get(e) || null;
			i.set(e, fh(t, n, a));
		}
		let a = [];
		for (let [e, t] of i) {
			let { r: n, c: r } = P(e);
			a.push({
				r: n,
				c: r,
				cell: t
			});
		}
		return a.length ? this.setCells(e, a, n) : 0;
	}, t.fillAcrossSheets = function(e, t, n, r = "all") {
		let i = this.sheet(e);
		if (!i) return 0;
		let a = 0;
		return this.transaction("Fill across worksheets", () => this._withoutGroup(() => {
			for (let o of t) {
				let t = this.sheet(o);
				if (!t || o === e || t.kind === "chart") continue;
				let s = [];
				for (let a of n) {
					let n = this.usedRange(e), o = Math.min(a.r2, Math.max(a.r1, n ? n.r2 : a.r1)), c = Math.min(a.c2, Math.max(a.c1, n ? n.c2 : a.c1));
					for (let e = a.r1; e <= o; e++) for (let n = a.c1; n <= c; n++) {
						let a = z(e, n), o = i.cells.get(a) || null, c = t.cells.get(a) || null;
						if (!o && !c) continue;
						let l;
						if (r === "contents") {
							l = {
								...c || {},
								v: o?.v ?? null,
								f: o?.f ?? null
							};
							for (let e of [
								"richText",
								"array",
								"hyperlink"
							]) o?.[e] == null ? delete l[e] : l[e] = o[e];
						} else r === "formats" ? (l = { ...c || {
							v: null,
							f: null
						} }, o?.s ? l.s = { ...o.s } : delete l.s) : l = o ? {
							...o,
							...o.s ? { s: { ...o.s } } : {}
						} : null;
						s.push({
							r: e,
							c: n,
							cell: l
						});
					}
				}
				s.length && (a += this.setCells(o, s, "Fill across worksheets") || 0);
			}
		})), a;
	};
}
var mh = {
	insertRows: "Insert rows",
	insertCols: "Insert columns",
	deleteRows: "Delete rows",
	deleteCols: "Delete columns",
	deleteLines: "Delete",
	deleteCells: "Delete cells",
	setColWidth: "Resize columns",
	setRowHeight: "Resize rows",
	mergeCells: "Merge cells",
	unmergeCells: "Unmerge cells",
	setHidden: "Hide",
	groupLines: "Group",
	ungroupLines: "Ungroup",
	applyStyle: "Format",
	applyBorders: "Borders",
	toggleStyle: "Format",
	clearRange: "Clear",
	setInput: "Edit cell",
	pasteCells: "Paste",
	pasteValues: "Paste",
	pasteLiteralValues: "Paste",
	pasteStyles: "Paste formatting",
	pasteOperation: "Paste",
	pasteEntries: "Paste",
	fill: "Fill",
	fillInput: "Fill",
	fillDirection: "Fill",
	fillSeries: "Fill series",
	formulasToValues: "Formulas to values",
	transformText: "Change text"
}, hh = (e) => `${mh[e] || "Edit"} (grouped sheets)`, gh = 1e3, _h = /* @__PURE__ */ new Set([
	"cells",
	"structure",
	"undo",
	"redo"
]), vh = 0, yh = () => `c${Date.now().toString(36)}${(vh++).toString(36)}`, bh = (e) => e.length > 200 ? `${e.slice(0, 199).replace(/[\uD800-\uDBFF]$/, "")}…` : e;
function xh(e) {
	if (!e) return null;
	if (e.f != null) return bh(`=${e.f}`);
	if (e.v == null || e.v === "") return null;
	let t;
	try {
		t = rt(e.v, e.s);
	} catch {
		t = String(e.v);
	}
	return bh(String(t));
}
var Sh = (e, t) => e === t || typeof e == "object" && typeof t == "object" && e !== null && t !== null && JSON.stringify(e) === JSON.stringify(t), Ch = (e, t) => (e?.f ?? null) === (t?.f ?? null) && Sh(e?.v ?? null, t?.v ?? null);
function wh(e, t) {
	let n = e.changeHistory ||= [];
	return n.push(t), n.length > 1e3 && n.splice(0, n.length - gh), t;
}
function Th(e, t, n) {
	let r = e._changeJoin;
	if (!r || !e._group || r.group !== e._group) return null;
	let i = e.changeHistory?.at(-1);
	return i === r.entry && i.sheetId === t && i.kind === n ? i : null;
}
function Eh(e, t) {
	e._changeJoin = e._group ? {
		group: e._group,
		entry: t
	} : null;
}
function Dh(e, t, n, r, i, a = null) {
	if (e._recordingOff) return null;
	let o = [];
	for (let e = 0; e < r.length; e++) Ch(n[e].cell, r[e].cell) || o.push(e);
	if (!o.length) return null;
	let s = Th(e, t.id, "cells");
	s || (s = wh(e, {
		id: yh(),
		at: Date.now(),
		author: e.changeAuthor || null,
		kind: "cells",
		label: String(i || "Edit"),
		sheetId: t.id,
		sheet: t.name,
		count: 0,
		box: null,
		cells: []
	}), Eh(e, s));
	let c = s.cells.length ? new Map(s.cells.map((e, t) => [`${e.r},${e.c}`, t])) : null, l = Infinity, u = Infinity, d = -1, f = -1;
	for (let e of o) {
		let t = c?.get(r[e].key);
		if (t != null) {
			s.cells[t].to = xh(r[e].cell);
			continue;
		}
		if (s.count++, s.cells.length >= 100 && a) continue;
		let { r: i, c: o } = P(r[e].key);
		i < l && (l = i), i > d && (d = i), o < u && (u = o), o > f && (f = o), s.cells.length < 100 && s.cells.push({
			r: i,
			c: o,
			from: xh(n[e].cell),
			to: xh(r[e].cell)
		});
	}
	let p = a && o.length > 100 ? a : d >= 0 ? {
		r1: l,
		c1: u,
		r2: d,
		c2: f
	} : null, m = s.box;
	return p && (s.box = m ? {
		r1: Math.min(m.r1, p.r1),
		c1: Math.min(m.c1, p.c1),
		r2: Math.max(m.r2, p.r2),
		c2: Math.max(m.c2, p.c2)
	} : p), s;
}
function Oh(e, t, n) {
	if (e._recordingOff || !_h.has(t) || t === "structure" && /^(Collapse|Expand)\b/.test(n)) return null;
	let r = t === "structure" && /\bsheets?\b/i.test(n) ? null : e.activeSheet, i = Th(e, r?.id ?? null, t);
	if (i && i.label === String(n)) return i.count++, i;
	let a = wh(e, {
		id: yh(),
		at: Date.now(),
		author: e.changeAuthor || null,
		kind: t,
		label: String(n || "Edit"),
		sheetId: r?.id ?? null,
		sheet: r?.name ?? null,
		count: 1,
		box: null,
		cells: []
	});
	return Eh(e, a), a;
}
var kh = (e, t = 201) => typeof e == "string" ? e.slice(0, t) : null, Ah = (e) => Number.isInteger(e) && e >= 0 ? e : null;
function jh(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	for (let n of e.slice(-1e3)) {
		if (!n || typeof n != "object" || !_h.has(n.kind) || !Number.isFinite(n.at)) continue;
		let e = Array.isArray(n.cells) ? n.cells.slice(0, 100).filter((e) => e && Ah(e.r) != null && Ah(e.c) != null).map((e) => ({
			r: e.r,
			c: e.c,
			from: kh(e.from),
			to: kh(e.to)
		})) : [], r = n.box, i = r && [
			r.r1,
			r.c1,
			r.r2,
			r.c2
		].every((e) => Ah(e) != null) ? N(r) : null;
		t.push({
			id: kh(n.id, 64) || yh(),
			at: n.at,
			author: kh(n.author, 200),
			kind: n.kind,
			label: kh(n.label, 200) || "Edit",
			sheetId: typeof n.sheetId == "string" || Number.isFinite(n.sheetId) ? n.sheetId : null,
			sheet: kh(n.sheet, 64),
			count: Math.max(Ah(n.count) ?? e.length, e.length),
			box: i,
			cells: e
		});
	}
	return t;
}
function Mh(e) {
	return (e.changeHistory || []).map((t) => ({
		...t,
		sheet: e.sheet(t.sheetId)?.name ?? t.sheet,
		box: t.box && { ...t.box },
		cells: t.cells.map((e) => ({ ...e }))
	}));
}
//#endregion
//#region src/core/workbook.js
function Nh(e) {
	return e?.type === "slicer" ? "slicer" : e?.type === "scroll" ? "scroll bar" : e?.type === "image" ? "image" : e?.type === "smartart" ? "SmartArt" : e?.type === "text" ? e.equation ? "equation" : "text box" : "chart";
}
var Ph = 1048576, Fh = 16384, Ih = Object.freeze({
	defaultColWidth: 64,
	defaultRowHeight: 20
}), Lh = 19.5, Rh = 4096, zh = 200, Bh = 1e6, Vh = 256, Hh = [
	"ask",
	"update",
	"none"
], Uh = /* @__PURE__ */ new Set([
	"IMPORTDATA",
	"IMPORTHTML",
	"IMPORTXML",
	"IMPORTRANGE",
	"WEBSERVICE",
	"AI",
	"TRANSLATE",
	"DETECTLANGUAGE"
]), Wh = 16, Gh = 2e6, Kh = 4e3;
function qh(e) {
	return e.length * ((e[0]?.length || 0) + 8);
}
var Jh = 5e4, Yh = /[[\]:*?/\\]/;
function Xh(e, t = []) {
	let n = String(e ?? "").replace(new RegExp(Yh.source, "g"), " ").replace(/^'+|'+$/g, "").slice(0, 31).replace(/[\uD800-\uDBFF]$/, "").replace(/'+$/, "");
	n ? n.toLowerCase() === "history" && (n = "History sheet") : n = "Sheet1";
	let r = new Set(t.map(L)), i = n;
	for (let e = 2; r.has(L(i)); e++) {
		let t = ` ${e}`;
		i = ng(n, t);
	}
	return i;
}
var Zh = /^[\p{L}_\\][\p{L}\p{M}\p{N}_.\\?]{0,254}$/u;
function Qh(e) {
	let t = 0, n = 0, r = !1;
	for (let i of e) if (i === "\"") r = !r;
	else if (r) continue;
	else i === "(" || i === "[" || i === "{" ? n = Math.max(n, ++t) : (i === ")" || i === "]" || i === "}") && t--;
	return n;
}
function $h(e) {
	let t = 0, n = !1;
	for (let r of e) if (r === "\"") n = !n;
	else if (n) continue;
	else r === "(" ? t++ : r === ")" && t--;
	return t > 0;
}
var eg = (e) => `${typeof e}:${typeof e == "boolean" ? e ? "TRUE" : "FALSE" : e}`, tg = /^\$?[A-Za-z]{1,3}\$?\d{1,7}$|^[A-Za-z]{1,3}:[A-Za-z]{1,3}$|^\d+:\d+$|^[Rr]\d*[Cc]\d*$|^[RrCc]$/;
function ng(e, t) {
	return e.slice(0, 31 - t.length).replace(/[\uD800-\uDBFF]$/, "") + t;
}
var rg = 1, ig = () => `s${Date.now().toString(36)}${(rg++).toString(36)}`;
function ag(e) {
	if (!e) return null;
	let t = {
		v: e.v ?? null,
		f: e.f ?? null
	}, n = Oi(e);
	if (n && (t.externalResult = n), typeof e.hyperlink == "string" && e.hyperlink && e.hyperlink.length <= 32767 && (t.hyperlink = e.hyperlink), e.richText) {
		let n = Od(e.richText, typeof t.v == "string" ? t.v : typeof t.f == "string" ? kd(e.richText) : null);
		n && (t.richText = n);
	}
	let r = typeof t.f == "string" && Ci(e.array);
	return r && (t.array = r), e.s && Object.keys(e.s).length && (t.s = pe(e.s), typeof t.s.code == "string" ? t.s.code.length > 255 && (delete t.s.code, t.s.fmt === "custom" && delete t.s.fmt) : delete t.s.code, Object.keys(t.s).length || delete t.s), t;
}
var og = /^([-+]?)(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/;
function sg(e) {
	let t = og.exec(e.trim().replace(/−/g, "-"));
	if (!t || Number(t[4]) === 0) return null;
	let n = Number(t[2] || 0) + Number(t[3]) / Number(t[4]);
	return t[1] === "-" ? -n : n;
}
function cg(e, t) {
	let n = e == null ? "" : String(e);
	if (t?.nolink) {
		let { nolink: e, ...n } = t;
		t = Object.keys(n).length ? n : void 0;
	}
	if (t?.fmt === "text" && !/^=./.test(n)) {
		let e = n.startsWith("'") ? n.slice(1) : n;
		return {
			v: e === "" ? null : e,
			f: null,
			s: { ...t }
		};
	}
	if (t?.fmt === "custom" && typeof t.code == "string") {
		let e = sg(n);
		if (e != null && Ye(e, t.code)) return {
			v: e,
			f: null,
			s: { ...t }
		};
	}
	let { v: r, f: i, fmt: a, dateStyle: o, cur: s } = Ue(e);
	if (i != null && (i.length > 8192 || Qh(i) > 256)) return {
		v: n,
		f: null,
		s: t ? { ...t } : void 0
	};
	let c = t?.fmt === "percent" && typeof r == "number" && (!a || a === "number" || a === "scientific") && Math.abs(r) >= 1 ? r / 100 : r, l = t ? { ...t } : void 0;
	if (a && a !== "text" && (!l?.fmt || l.fmt === "general")) {
		if (l) for (let e of ot) delete l[e];
		l = {
			...l || {},
			fmt: a,
			...s ? { cur: s } : {},
			...o ? { dateStyle: o } : {}
		}, Qe(l, a, e);
	}
	return c == null && i == null && !l ? null : {
		v: c,
		f: i,
		s: l
	};
}
function lg(e, t, n, r, i) {
	let a = {};
	for (let [o, s] of Object.entries(e || {})) {
		let e = t + Number(o);
		if (i) {
			if (e >= n && e < n + r) continue;
			let i = t >= n + r ? t - r : t >= n ? n : t;
			a[(e >= n + r ? e - r : e) - i] = s;
		} else {
			let i = t >= n ? t + r : t;
			a[(e >= n ? e + r : e) - i] = s;
		}
	}
	return a;
}
function ug(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	return e.summaryBelow === !1 && (t.summaryBelow = !1), e.summaryRight === !1 && (t.summaryRight = !1), e.autoStyles === !0 && (t.autoStyles = !0), Object.keys(t).length ? t : null;
}
function dg(e) {
	let t = e?.outlineSettings || {};
	return {
		summaryBelow: t.summaryBelow !== !1,
		summaryRight: t.summaryRight !== !1,
		autoStyles: t.autoStyles === !0
	};
}
function fg(e) {
	let t = (e, t) => (Array.isArray(e) ? e : []).map((e) => ({
		from: Math.max(0, Math.trunc(Number(e?.from))),
		to: Math.trunc(Number(e?.to)),
		collapsed: !!e?.collapsed
	})).filter((e) => Number.isFinite(e.from) && Number.isFinite(e.to) && e.to >= e.from && e.to <= t).sort((e, t) => e.from - t.from || t.to - e.to);
	return {
		rows: t(e?.rows, je),
		cols: t(e?.cols, Ie)
	};
}
var pg = {};
function mg(e) {
	let t = e ? "variant" : "accent";
	return pg[t] ??= new Intl.Collator(void 0, {
		sensitivity: t,
		caseFirst: "lower"
	}), pg[t];
}
function hg(e) {
	let t = (e) => e == null || e === "", n = mg(e);
	return (e, r, i) => {
		if (t(e) && t(r)) return 0;
		if (t(e)) return 1;
		if (t(r)) return -1;
		if (H(e) && H(r)) return 0;
		if (H(e)) return 1;
		if (H(r)) return -1;
		let a = (e) => !!e && typeof e == "object" && typeof e.image == "string";
		if (a(e) || a(r)) return a(e) === a(r) ? 0 : a(e) ? 1 : -1;
		let o = typeof e == "string" && typeof r == "string" ? n.compare(e, r) : wt(e, r);
		return i ? o : -o;
	};
}
function gg(e) {
	if (typeof e == "number" || typeof e == "boolean") return e;
	if (e == null) return "";
	if (typeof e == "object") return "error" in e ? e : V("#VALUE!");
	let t = String(e).trim();
	return /^-?\d+(?:\.\d+)?$/.test(t) ? Number(t) : t.length > 32767 ? t.slice(0, M).replace(/[\uD800-\uDBFF]$/, "") : t;
}
function _g(e) {
	if (Array.isArray(e)) {
		if (!e.length) return {
			range: !0,
			values: [[""]]
		};
		let t = e.reduce((e, t) => Math.max(e, Array.isArray(t) ? t.length : 1), 0);
		return e.length * t > 2e5 ? V("#NUM!") : {
			range: !0,
			values: e.map((e) => {
				let n = (Array.isArray(e) ? e : [e]).map(gg);
				for (; n.length < t;) n.push("");
				return n;
			})
		};
	}
	return gg(e) ?? "";
}
function vg(e, t) {
	if (kt(e) || kt(t)) {
		if (!kt(e) || !kt(t)) return !1;
		let n = e.values, r = t.values;
		return n.length === r.length && n.every((e, t) => e.length === r[t].length && e.every((e, n) => vg(e, r[t][n])));
	}
	return H(e) || H(t) ? H(e) && H(t) && e.error === t.error : e === t || e == null && t == null;
}
function yg(e) {
	return !e || e.v == null && e.f == null && !e.hyperlink && !(e.s && Object.keys(e.s).length);
}
function bg(e, t) {
	if (e === t) return !0;
	if (!e || !t || e.f !== t.f || e.hyperlink !== t.hyperlink || e.externalResult !== t.externalResult && JSON.stringify(e.externalResult) !== JSON.stringify(t.externalResult) || e.richText !== t.richText && JSON.stringify(e.richText) !== JSON.stringify(t.richText) || e.array?.rows !== t.array?.rows || e.array?.cols !== t.array?.cols || e.v !== t.v && (e.v == null || t.v == null || typeof e.v != "object" || typeof t.v != "object" || JSON.stringify(e.v) !== JSON.stringify(t.v))) return !1;
	let n = e.s || {}, r = t.s || {}, i = 0;
	for (let e in n) if (n[e] !== void 0) {
		if (n[e] !== r[e]) return !1;
		i++;
	}
	for (let e in r) r[e] !== void 0 && i--;
	return i === 0;
}
var xg = Symbol("external caller sheet order"), Sg = /* @__PURE__ */ new Set([
	"INDIRECT",
	"OFFSET",
	"SUMIF",
	"AVERAGEIF"
]), Cg = /* @__PURE__ */ new Set([
	"ROW",
	"COLUMN",
	"ROWS",
	"COLUMNS",
	"MATCH",
	"XMATCH",
	"AREAS",
	"SHEET",
	"SHEETS"
]), wg = /* @__PURE__ */ new Set([
	"COUNT",
	"COUNTA",
	"COUNTBLANK",
	"COUNTIF",
	"COUNTIFS",
	"LEN",
	"ABS"
]);
function Tg(e) {
	if (e._reads !== void 0) return e._reads;
	let t = [], n = (e) => {
		switch (e.type) {
			case "ref": {
				let n = e.ref;
				return !n.sheetEnd && (t.push({
					sheet: n.sheet || null,
					r1: n.r1,
					c1: n.c1,
					r2: n.r2,
					c2: n.c2,
					spill: !!n.spill
				}), !0);
			}
			case "call": return e.bare || e.sheet || !xt[e.name] || Sg.has(e.name) ? !1 : e.args.every(n);
			case "apply": return n(e.fn) && e.args.every(n);
			case "binary": {
				let t = e;
				for (; t.type === "binary";) {
					if (!n(t.right)) return !1;
					t = t.left;
				}
				return n(t);
			}
			case "unary":
			case "percent": return n(e.arg);
			case "union": return e.parts.every(n);
			case "array": return e.rows.every((e) => e.every(n));
			case "num":
			case "str":
			case "bool":
			case "err":
			case "empty": return !0;
			default: return !1;
		}
	};
	return e._reads = n(e) ? t : null, e._reads;
}
function Eg(e) {
	return {
		rows: Math.max(e.rows, Ph),
		cols: Math.max(e.cols, Fh)
	};
}
function Dg(e) {
	return Object.hasOwn(e, "font") && !Object.hasOwn(e, "scheme") ? {
		...e,
		scheme: e.font == null ? null : "none"
	} : e;
}
var Og = /* @__PURE__ */ new Set([
	"fmt",
	"dec",
	"dateStyle",
	"code",
	"sec",
	"cur",
	"group",
	"locked"
]);
function kg(e, t) {
	if (t === void 0) return !0;
	let n = /* @__PURE__ */ new Set([...Object.keys(e || {}), ...Object.keys(t || {})]);
	for (let r of n) if (!Og.has(r) && JSON.stringify(e?.[r]) !== JSON.stringify(t?.[r])) return !1;
	return !0;
}
function Ag(e, t, n = null) {
	t = f(Dg(t));
	let r = { ...e || {} };
	for (let [e, i] of Object.entries(t)) if (bf.includes(e)) {
		if (e === "locked") {
			i === !1 ? r.locked = !1 : delete r.locked;
			continue;
		}
		if (e === "formulaHidden") {
			i === !0 ? r.formulaHidden = !0 : delete r.formulaHidden;
			continue;
		}
		if ([
			"bt",
			"bb",
			"bl",
			"br"
		].includes(e) && !i && delete r[`${e}Border`], e === "bc" || e === "bs") for (let t of [
			"bt",
			"bb",
			"bl",
			"br"
		]) r[`${t}Border`] && (r[`${t}Border`] = {
			...r[`${t}Border`],
			[e]: i || null
		});
		if (i == null || i === !1 && e !== "group") n?.[e] == null ? delete r[e] : r[e] = e === "code" ? "" : null;
		else if (e === "color" && typeof i == "object") {
			let t = et(i);
			t && (r[e] = t);
		} else if (e === "bg" && typeof i == "object") {
			let t = a(i);
			t && (r[e] = t);
		} else r[e] = i;
	}
	return Object.keys(r).length ? pe(r) : void 0;
}
var jg = (e) => e === "fmt" || ot.includes(e), Mg = (e, t) => t == null || t === !1 && e !== "group";
function Ng(e, t) {
	t = f(t);
	let n = { ...e || {} };
	for (let [e, r] of Object.entries(t)) if (r == null) delete n[e];
	else if (e === "color" && typeof r == "object") {
		let t = et(r);
		t && (n[e] = t);
	} else if (e === "bg" && typeof r == "object") {
		let t = a(r);
		t && (n[e] = t);
	} else n[e] = r;
	return Object.keys(n).length ? n : void 0;
}
function Pg(e, t, n) {
	return Number.isInteger(e) && Number.isInteger(t) && e >= 0 && t >= 0 && e < n.rows && t < n.cols;
}
function Fg(e) {
	return !!e && ["r1", "r2"].every((t) => Number.isInteger(e[t]) && e[t] >= 0 && e[t] <= 1048575) && ["c1", "c2"].every((t) => Number.isInteger(e[t]) && e[t] >= 0 && e[t] <= 16383);
}
function Ig(e) {
	let t = e?.range;
	if (!Fg(t)) return null;
	let n = N(t), r = {}, i = e.criteria && typeof e.criteria == "object" && !Array.isArray(e.criteria) ? e.criteria : {};
	for (let [e, t] of Object.entries(i)) {
		if (!/^(0|[1-9]\d*)$/.test(e) || Number(e) < n.c1 || Number(e) > n.c2 || !t || typeof t != "object" || Array.isArray(t) || "values" in t && (!Array.isArray(t.values) || !t.values.every((e) => typeof e == "string")) || [
			"op",
			"formula",
			"text",
			"color"
		].some((e) => e in t && typeof t[e] != "string")) continue;
		let { keys: i, ...a } = t;
		r[e] = Array.isArray(i) && i.every((e) => typeof e == "string") ? { ...t } : a;
	}
	let a = Array.isArray(e.hiddenButtons) ? [...new Set(e.hiddenButtons.filter((e) => Number.isInteger(e) && e >= n.c1 && e <= n.c2))].sort((e, t) => e - t) : [];
	return {
		range: n,
		criteria: r,
		...e.showButtons === !1 ? { showButtons: !1 } : {},
		...a.length ? { hiddenButtons: a } : {}
	};
}
function Lg(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = {};
	for (let n of bf) Object.hasOwn(e, n) && (t[n] = e[n]);
	return Object.keys(t).length ? ag({
		v: null,
		f: null,
		s: t
	}).s ?? null : null;
}
function Rg(e, t) {
	if (t && e.kind === "chart" && (t = {
		...t,
		anchorMode: "absolute"
	}, delete t.cellAnchor), !t || t.anchorMode !== "absolute" || !t.anchor.r && !t.anchor.c) return t;
	let n = (e, t, n, r, i = /* @__PURE__ */ new Set()) => {
		let a = e * n;
		for (let [r, i] of t) r < e && (a += i - n);
		for (let o of /* @__PURE__ */ new Set([...r, ...i])) o < e && (a -= t.get(o) ?? n);
		return a;
	};
	return {
		...t,
		anchor: {
			r: 0,
			c: 0
		},
		dx: t.dx + n(t.anchor.c, e.colWidths, e.defaultColWidth, e.hiddenCols),
		dy: t.dy + n(t.anchor.r, e.rowHeights, e.defaultRowHeight, e.hiddenRows, e.filterHidden),
		...[
			"image",
			"text",
			"smartart"
		].includes(t.type) ? { range: {
			r1: 0,
			c1: 0,
			r2: 0,
			c2: 0
		} } : {}
	};
}
function zg(e, t) {
	return e.sheetViews.filter((e) => t || !e.temporary).map((t) => {
		let n = e.personalView?.id === t.id;
		return {
			id: t.id,
			name: t.name,
			...t.temporary ? { temporary: !0 } : {},
			filter: la(n ? e.filter : t.filter) || null,
			otherFilters: ((n ? e.otherFilters : t.otherFilters) || []).map(la)
		};
	});
}
function Bg(e) {
	if (!Array.isArray(e)) return [];
	let t = /* @__PURE__ */ new Set();
	return e.slice(0, 256).filter((e) => e && typeof e.name == "string" && e.name.trim() && typeof e.id == "string" && e.id).flatMap((e) => {
		let n = e.name.trim().slice(0, 255);
		return t.has(n.toLowerCase()) || t.has(`#${e.id}`) ? [] : (t.add(n.toLowerCase()), t.add(`#${e.id}`), [{
			id: e.id.slice(0, 64),
			name: n,
			...e.temporary === !0 ? { temporary: !0 } : {},
			filter: Ig(e.filter),
			otherFilters: (Array.isArray(e.otherFilters) ? e.otherFilters : []).map(Ig).filter(Boolean)
		}]);
	});
}
var Vg = [
	"normal",
	"pageLayout",
	"pageBreak"
];
function Hg({ id: e, name: t, kind: n, rows: r, cols: i, colWidths: a, rowHeights: o, rowHeightModes: s, defaultColWidth: c, defaultRowHeight: l, nativeWidths: u, nativeDefaultHeight: d, colStyles: f, rowStyles: p, styleResets: m, ignoredErrors: h, cells: g, frozenRows: _, frozenCols: v, hiddenRows: b, hiddenCols: x, merges: S, notes: C, rules: w, validations: T, color: E, filter: O, otherFilters: ee, filterHidden: te, hidden: ne, veryHidden: re, charts: ie, sparklineGroups: ae, protected: k, groups: oe, gridlines: A, headers: se, rightToLeft: ce, defaultVAlign: le, zeros: ue, viewZoom: j, viewSelection: de, viewOrigin: fe, frozenOrigin: me, split: he, viewMode: ge, zoomToFit: _e, printSettings: M, protectedRanges: ve, tables: ye, scenarios: be, outlineSettings: xe, showPageBreaks: Se, background: Ce, sheetViews: P, personalView: we, freshIds: Te = !1 }) {
	let F = (e) => Array.isArray(e) ? e : [], Ee = (e) => (Te ? null : e) || ig(), I = n === "chart" ? null : Sr(de), De = n === "chart" ? null : Cr(fe), Oe = n === "chart" ? null : Cr(me), L = Math.max(0, Math.min(50, _ | 0)), R = Math.max(0, Math.min(20, v | 0));
	Oe && (Oe.r = L ? Math.min(Oe.r, je - L) : 0, Oe.c = R ? Math.min(Oe.c, Ie - R) : 0);
	let ke = D(u), z = qf(d), Ae = n === "chart" || L || R ? null : Hd(he), Me = {
		...I ? { viewSelection: I } : {},
		...Ae ? { split: Ae } : {},
		...De ? { viewOrigin: De } : {},
		...Oe ? { frozenOrigin: Oe } : {},
		...ke ? { nativeWidths: ke } : {},
		...z ? { nativeDefaultHeight: z } : {},
		id: e || ig(),
		name: typeof t == "string" && t ? t : String(t ?? "") || "Sheet",
		...n === "chart" ? {
			kind: "chart",
			zoomToFit: _e === !0
		} : {},
		rows: Math.min(je + 1, Math.max(De ? De.r + 1 : 1, Oe ? Oe.r + L + 1 : 1, I ? I.ranges.reduce((e, t) => Math.max(e, t.r1 === 0 && t.r2 === 1048575 ? I.active.r + 1 : t.r2 + 1), 1) : 1, Number.isFinite(Number(r)) && Number(r) > 0 ? Math.trunc(Number(r)) : 100)),
		cols: Math.min(Ie + 1, Math.max(De ? De.c + 1 : 1, Oe ? Oe.c + R + 1 : 1, I ? I.ranges.reduce((e, t) => Math.max(e, t.c1 === 0 && t.c2 === 16383 ? I.active.c + 1 : t.c2 + 1), 1) : 1, Number.isFinite(Number(i)) && Number(i) > 0 ? Math.trunc(Number(i)) : 26)),
		color: typeof E == "string" && /^#[0-9a-f]{6}$/i.test(E) ? E : null,
		hidden: !!ne,
		veryHidden: !!re,
		protected: !!k,
		groups: fg(oe),
		...ug(xe) ? { outlineSettings: ug(xe) } : {},
		gridlines: A !== !1,
		headers: se !== !1,
		rightToLeft: ce === !0,
		...[
			"top",
			"middle",
			"bottom"
		].includes(le) ? { defaultVAlign: le } : {},
		zeros: ue !== !1,
		...Number.isFinite(j) && j >= .1 && j <= 4 ? { viewZoom: j } : {},
		...n !== "chart" && Vg.includes(ge) && ge !== "normal" ? { viewMode: ge } : {},
		...n !== "chart" && Se === !0 ? { showPageBreaks: !0 } : {},
		...n !== "chart" && vp(Ce) ? { background: vp(Ce) } : {},
		...n !== "chart" && Bg(P).length ? { sheetViews: Bg(P) } : {},
		printSettings: wr(M),
		filter: Ig(O),
		otherFilters: F(ee).map(Ig).filter(Boolean),
		filterHidden: new Set((Array.isArray(te) ? te : []).filter((e) => Number.isInteger(e) && e >= 0 && e <= 1048575)),
		frozenRows: L,
		frozenCols: R,
		colWidths: /* @__PURE__ */ new Map(),
		rowHeights: /* @__PURE__ */ new Map(),
		rowHeightModes: new Map(Object.entries(s || {}).filter(([e, t]) => /^\d+$/.test(e) && Number(e) <= 1048575 && ["auto", "fixed"].includes(t)).map(([e, t]) => [Number(e), t])),
		defaultColWidth: Number.isFinite(c) && c > 0 ? Math.max(1, Math.min(Rh, c)) : 100,
		defaultRowHeight: Number.isFinite(l) && l > 0 ? Math.max(1, Math.min(546, l)) : Lh,
		colStyles: /* @__PURE__ */ new Map(),
		rowStyles: /* @__PURE__ */ new Map(),
		styleResets: Of(m),
		ignoredErrors: wd(h),
		hiddenRows: new Set((b || []).map(Number).filter((e) => Number.isInteger(e) && e >= 0 && e <= 1048575)),
		hiddenCols: new Set((x || []).map(Number).filter((e) => Number.isInteger(e) && e >= 0 && e <= 16383)),
		merges: (S || []).map((e) => N(e)).filter((e) => Fg(e) && (e.r1 !== e.r2 || e.c1 !== e.c2)),
		notes: new Map(Object.entries(C || {}).filter(([, e]) => typeof e == "string" && e.trim())),
		comments: (Te ? pf : cf)(arguments[0]?.comments),
		rules: F(w).filter((e) => e && Fg(e.range) && e.type).map((e) => ({
			...e,
			id: Ee(e.id),
			range: N(e.range),
			style: pe(e.style),
			...e.barColor == null ? {} : { barColor: fr(e) }
		})),
		protectedRanges: F(ve).filter((e) => e && Fg(e.range)).map((e) => ({
			id: Ee(e.id),
			range: N(e.range),
			description: e.description || ""
		})),
		scenarios: wm(be),
		validations: F(T).filter((e) => e && Fg(e.range) && e.type).map((e) => ({
			...e,
			id: Ee(e.id),
			range: N(e.range)
		})),
		sparklineGroups: ou(ae || []).map((e) => ({
			...e,
			uid: Te || !e.uid ? `{${crypto.randomUUID().toUpperCase()}}` : e.uid
		})),
		charts: F(ie).map(Ic).filter(Boolean).map((e) => (Te && e.type === "slicer" && (delete e.nativeName, delete e.nativeCacheName), {
			...e,
			id: Ee(e.id)
		})),
		tables: F(ye).filter((e) => e && Fg(e.range) && typeof e.name == "string" && e.name.trim()).map((e) => ({
			id: Ee(e.id),
			name: e.name.trim(),
			range: N(e.range),
			totalsRow: !!e.totalsRow,
			style: typeof e.style == "string" ? e.style : "blue",
			banded: e.banded !== !1,
			...e.firstColumn === !0 ? { firstColumn: !0 } : {},
			...e.lastColumn === !0 ? { lastColumn: !0 } : {},
			...e.bandedColumns === !0 ? { bandedColumns: !0 } : {},
			...Np(e),
			...e.customStyle ? { customStyle: y(e.customStyle) } : {},
			...Number.isInteger(e.calcRow) && e.calcRow >= 0 ? { calcRow: e.calcRow } : {},
			...e.calcArray && typeof e.calcArray == "object" ? { calcArray: Object.fromEntries(Object.entries(e.calcArray).filter(([t, n]) => /^\d+$/.test(t) && n === !0 && typeof e.calc?.[t] == "string")) } : {},
			calc: Object.fromEntries(Object.entries(e.calc && typeof e.calc == "object" ? e.calc : {}).filter(([e, t]) => /^\d+$/.test(e) && typeof t == "string"))
		})).filter((e) => e.range.r2 >= e.range.r1 && e.range.c2 >= e.range.c1),
		cells: /* @__PURE__ */ new Map()
	};
	we && Me.sheetViews?.some((e) => e.id === we.id) && (Me.personalView = {
		id: we.id,
		saved: {
			filter: Ig(we.saved?.filter),
			otherFilters: (Array.isArray(we.saved?.otherFilters) ? we.saved.otherFilters : []).map(Ig).filter(Boolean)
		}
	});
	let Ne = /* @__PURE__ */ new Set([sa(Me.filter)]);
	Me.otherFilters = Me.otherFilters.filter((e) => {
		let t = sa(e);
		return !Ne.has(t) && (Ne.add(t), !0);
	});
	let Pe = G(Me);
	Me.filterHidden = new Set([...Me.filterHidden].filter((e) => Pe.some((t) => e > t.range.r1 && e <= t.range.r2)));
	for (let [e, t] of Object.entries(a || {})) /^\d+$/.test(e) && Number(e) <= 16383 && Number.isFinite(Number(t)) && Me.colWidths.set(Number(e), Number(t) > 0 ? Math.max(1, Math.min(Rh, Number(t))) : 24);
	for (let [e, t] of Object.entries(o || {})) /^\d+$/.test(e) && Number(e) <= 1048575 && Number.isFinite(Number(t)) && Me.rowHeights.set(Number(e), Number(t) > 0 ? Math.max(1, Math.min(546, Number(t))) : 18);
	for (let [e, t] of Object.entries(f || {})) {
		let n = /^\d+$/.test(e) && Number(e) <= 16383 ? Lg(t) : null;
		n && Me.colStyles.set(Number(e), n);
	}
	for (let [e, t] of Object.entries(p || {})) {
		let n = /^\d+$/.test(e) && Number(e) <= 1048575 ? Lg(t) : null;
		n && Me.rowStyles.set(Number(e), n);
	}
	for (let [e, t] of Object.entries(g || {})) {
		let n = ag(t);
		yg(n) || Me.cells.set(e, n);
	}
	for (let e of Me.sparklineGroups) for (let t of e.sparklines) {
		let e = B(t.ref);
		Me.rows = Math.max(Me.rows, e.r1 + 1), Me.cols = Math.max(Me.cols, e.c1 + 1);
	}
	return Me.charts = Me.charts.map((e) => Rg(Me, e)), vi(Me), Me;
}
var Ug = [
	[
		"january",
		"february",
		"march",
		"april",
		"may",
		"june",
		"july",
		"august",
		"september",
		"october",
		"november",
		"december"
	],
	[
		"jan",
		"feb",
		"mar",
		"apr",
		"may",
		"jun",
		"jul",
		"aug",
		"sep",
		"oct",
		"nov",
		"dec"
	],
	[
		"sunday",
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday"
	],
	[
		"sun",
		"mon",
		"tue",
		"wed",
		"thu",
		"fri",
		"sat"
	],
	[
		"q1",
		"q2",
		"q3",
		"q4"
	]
];
function Wg(e, t) {
	return t === t.toUpperCase() && t !== t.toLowerCase() ? e.toUpperCase() : t[0] === t[0].toUpperCase() ? e[0].toUpperCase() + e.slice(1) : e;
}
function Gg(e) {
	if (!e.length || !e.every((e) => typeof e == "string" && e.trim())) return null;
	let t = e.map((e) => e.trim().toLowerCase());
	for (let n of Ug) {
		let r = t.map((e) => n.indexOf(e));
		if (r.some((e) => e < 0)) continue;
		if (r.length === 1) return {
			seq: n,
			start: r[0],
			step: 1,
			like: e[0].trim()
		};
		let i = n.length, a = ((r[1] - r[0]) % i + i) % i;
		if (a !== 0 && r.every((e, t) => t === 0 || e === (r[t - 1] + a) % i)) return {
			seq: n,
			start: r[0],
			step: a,
			like: e[0].trim()
		};
	}
	return null;
}
var Kg = /^(https?:\/\/|ftp:\/\/|mailto:|www\.)[^\s]+$/i, qg = /^[a-z][a-z0-9+.-]*:/i, Jg = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function Yg(e) {
	let t = String(e || "").trim();
	return !t || /[\s\x00-\x1f\x7f]/.test(t) ? null : Kg.test(t) ? Xg(t) : qg.test(t) || t.startsWith("#") && t.lastIndexOf("!") > t.lastIndexOf("@") ? null : Jg.test(t) ? `mailto:${t}` : null;
}
function Xg(e) {
	let t = String(e).trim();
	return t.startsWith("#") || qg.test(t) ? t : /^www\./i.test(t) ? `https://${t}` : Jg.test(t) ? `mailto:${t}` : /^[\w-]+(\.[\w-]+)+([/?#].*)?$/.test(t) ? `https://${t}` : t;
}
function Zg(e) {
	let t = Xg(e);
	return /[\x00-\x1f\x7f]/.test(t) ? null : t.startsWith("#") || /^(?:https?:\/\/|ftp:\/\/|mailto:)/i.test(t) ? t : null;
}
function Qg(e, { live: t = !1, defaultHidden: n = null } = {}) {
	let r = !t && e.personalView ? e.personalView : null, i = r ? {
		filter: r.saved.filter || null,
		otherFilters: r.saved.otherFilters || []
	} : e, a = r ? n?.(e) || null : e.filterHidden;
	return {
		id: e.id,
		name: e.name,
		...e.kind === "chart" ? {
			kind: "chart",
			zoomToFit: !!e.zoomToFit
		} : {},
		rows: e.rows,
		cols: e.cols,
		frozenRows: e.frozenRows,
		frozenCols: e.frozenCols,
		color: e.color,
		hidden: e.hidden || void 0,
		veryHidden: e.veryHidden || void 0,
		protected: e.protected || void 0,
		gridlines: e.gridlines !== !1 && void 0,
		headers: e.headers !== !1 && void 0,
		rightToLeft: e.rightToLeft || void 0,
		...e.defaultVAlign ? { defaultVAlign: e.defaultVAlign } : {},
		zeros: e.zeros !== !1 && void 0,
		...e.viewZoom == null ? {} : { viewZoom: e.viewZoom },
		...e.viewMode ? { viewMode: e.viewMode } : {},
		...e.showPageBreaks ? { showPageBreaks: !0 } : {},
		...e.background ? { background: { ...e.background } } : {},
		...e.viewSelection ? { viewSelection: Sr(e.viewSelection) } : {},
		...e.viewOrigin ? { viewOrigin: Cr(e.viewOrigin) } : {},
		...e.frozenOrigin ? { frozenOrigin: Cr(e.frozenOrigin) } : {},
		...e.split ? { split: Hd(e.split) } : {},
		printSettings: e.printSettings ? wr(e.printSettings) : void 0,
		groups: e.groups.rows.length || e.groups.cols.length ? {
			rows: e.groups.rows.map((e) => ({ ...e })),
			cols: e.groups.cols.map((e) => ({ ...e }))
		} : void 0,
		...e.outlineSettings ? { outlineSettings: { ...e.outlineSettings } } : {},
		filter: i.filter ? la(i.filter) : null,
		...i.otherFilters?.length ? { otherFilters: i.otherFilters.map(la) } : {},
		...G(i).length && a ? { filterHidden: [...a] } : {},
		...e.sheetViews?.length ? { sheetViews: zg(e, t) } : {},
		...t && e.personalView ? { personalView: {
			id: e.personalView.id,
			saved: {
				filter: la(e.personalView.saved.filter) || null,
				otherFilters: (e.personalView.saved.otherFilters || []).map(la)
			}
		} } : {},
		hiddenRows: [...e.hiddenRows].sort((e, t) => e - t),
		hiddenCols: [...e.hiddenCols].sort((e, t) => e - t),
		merges: e.merges.map((e) => ({ ...e })),
		notes: Object.fromEntries(e.notes),
		comments: ff(e.comments),
		rules: e.rules.map((e) => ({
			...e,
			range: { ...e.range },
			style: { ...e.style }
		})),
		protectedRanges: e.protectedRanges.length ? e.protectedRanges.map((e) => ({
			...e,
			range: { ...e.range }
		})) : void 0,
		...e.scenarios ? { scenarios: Tm(e.scenarios) } : {},
		validations: e.validations.map((e) => ({
			...e,
			range: { ...e.range }
		})),
		...e.sparklineGroups.length ? { sparklineGroups: ou(e.sparklineGroups) } : {},
		charts: e.charts.map((e) => ({
			...e,
			...e.cellAnchor ? { cellAnchor: fi(e.cellAnchor) } : {},
			range: { ...e.range },
			anchor: { ...e.anchor }
		})),
		tables: e.tables.length ? e.tables.map((e) => ({
			...e,
			range: { ...e.range },
			...e.calc ? { calc: { ...e.calc } } : {},
			...e.calcArray ? { calcArray: { ...e.calcArray } } : {}
		})) : void 0,
		colWidths: Object.fromEntries(e.colWidths),
		...e.nativeWidths ? { nativeWidths: D(e.nativeWidths) } : {},
		...e.nativeDefaultHeight ? { nativeDefaultHeight: qf(e.nativeDefaultHeight) } : {},
		rowHeights: Object.fromEntries(e.rowHeights),
		...e.rowHeightModes.size ? { rowHeightModes: Object.fromEntries(e.rowHeightModes) } : {},
		...e.defaultColWidth === 100 ? {} : { defaultColWidth: e.defaultColWidth },
		...e.defaultRowHeight === 19.5 ? {} : { defaultRowHeight: e.defaultRowHeight },
		colStyles: e.colStyles.size ? Object.fromEntries([...e.colStyles].map(([e, t]) => [e, pe(t)])) : void 0,
		rowStyles: e.rowStyles.size ? Object.fromEntries([...e.rowStyles].map(([e, t]) => [e, pe(t)])) : void 0,
		...e.ignoredErrors.length ? { ignoredErrors: wd(e.ignoredErrors) } : {},
		styleResets: e.styleResets.length ? e.styleResets.map(({ range: e, keys: t, values: n }) => ({
			range: { ...e },
			keys: [...t],
			...n ? { values: pe(n) } : {}
		})) : void 0
	};
}
var $g = (e) => ({
	id: e.id,
	name: e.name,
	hidden: e.hidden,
	veryHidden: e.veryHidden
});
function e_(e, t) {
	if (e === t) return !0;
	if (typeof e != "object" || typeof t != "object" || !e || !t || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e)) return e.length === t.length && e.every((e, n) => e_(e, t[n]));
	let n = Object.keys(e);
	return n.length === Object.keys(t).length && n.every((n) => n in t && e_(e[n], t[n]));
}
var t_ = {
	allowBlank: !0,
	strict: !0,
	chips: !1,
	colors: {},
	min: null,
	max: null,
	source: "",
	message: "",
	prompt: "",
	relativeSource: !1
}, n_ = {
	style: {},
	value: null,
	value2: null,
	header: !0,
	headerColor: (e) => e.color1 || "#e0ecff",
	color1: null,
	color2: null,
	from: "#ffffff",
	to: "#4a8dff",
	mid: null,
	barColor: vr,
	set: "arrows",
	lo: 33,
	hi: 67,
	iconOnly: !1,
	iconReverse: !1,
	iconCustom: !1,
	...Object.fromEntries(En.map((e) => [`${e}Gte`, !0]))
};
function r_(e, t, n) {
	let r = (t, r) => {
		if (t[r] !== void 0) return t[r];
		let i = n[r];
		return typeof i == "function" ? i(e) : i;
	};
	for (let n of /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])) if (!e_(r(e, n), r(t, n))) return !1;
	return !0;
}
var i_ = [
	"_iterationReady",
	"_cache",
	"_rangeCache",
	"_rangeCacheCells",
	"_rangeRuns",
	"_usedCache",
	"_cellBoundsCache",
	"_statsCache",
	"_volatile",
	"_spills",
	"_spillBuilds",
	"_hasDeferredSpills",
	"_spillComputed",
	"_evaluating",
	"_cyclic",
	"_provisional",
	"_blankProvisional",
	"_blankKeys",
	"_unsettled",
	"_tentative",
	"_grown"
], a_ = [
	"dataModel",
	"nativePivots",
	"externalWorkbooks",
	"iteration",
	"calcMode",
	"structureProtected",
	"queries",
	"watches",
	"calculationCompatibility",
	"colorPalette",
	"fontTheme",
	"themeInfo",
	"normalFont",
	"nativeNormalStyle",
	"nativeNormalFill",
	"nativeDefaultCellFormat",
	"names",
	"scripts",
	"cellStyles",
	"linkStartup",
	"customViews"
], o_ = class n extends EventTarget {
	_asyncProviders = /* @__PURE__ */ new Map();
	_asyncCache = /* @__PURE__ */ new Map();
	_snapshotBudget = Bh;
	_fixedArrayIndexes = /* @__PURE__ */ new WeakMap();
	newSheetDefaults = null;
	constructor(e = null) {
		super(), this._history = [], this._future = [], this._snapshotCells = 0, this._captures = [], this._changeLog = [], this._group = null, this._cache = /* @__PURE__ */ new Map(), this._rangeCache = /* @__PURE__ */ new Map(), this._rangeCacheCells = 0, this._rangeRuns = /* @__PURE__ */ new Map(), this._astCache = /* @__PURE__ */ new Map(), this._evaluating = /* @__PURE__ */ new Set(), this._cyclic = /* @__PURE__ */ new Set(), this._provisional = /* @__PURE__ */ new Map(), this._blankProvisional = 0, this._blankKeys = null, this._astByCell = /* @__PURE__ */ new WeakMap(), this.externalAllowed = !0, this._externalBlocked = !1, this._depth = 0, this._deepening = /* @__PURE__ */ new Set(), this._priming = !1, this._usedCache = /* @__PURE__ */ new Map(), this._cellBoundsCache = /* @__PURE__ */ new Map(), this._statsCache = /* @__PURE__ */ new Map(), this._volatile = null, this._spills = /* @__PURE__ */ new Map(), this._spillBuilds = [], this._grown = /* @__PURE__ */ new Set(), this._settlingSpills = !1, this._hasDeferredSpills = !1, this.version = 0, this.dirty = !1, this._load(e || { sheets: [{ name: "Sheet1" }] });
	}
	static blank() {
		return new n();
	}
	_load(e) {
		e = c(e), this._loadSettings(e), this.changeHistory = jh(e.changeHistory), this._changeJoin = null, this.sheets = (e.sheets?.length ? e.sheets : [{ name: "Sheet1" }]).map(Hg), this.workbookView = Gf(e.workbookView), this.customViews = wp(e.customViews, this.sheets.map((e) => e.id), Ig), this._loadNames(e), this.sheets.every((e) => e.hidden) && (this.sheets[0].hidden = !1), this.activeSheetId = this.sheets.some((t) => t.id === e.activeSheetId && !t.hidden) ? e.activeSheetId : this.sheets.find((e) => !e.hidden).id, this._invalidate();
		let t = [];
		for (let e of this.sheets) for (let [n, r] of e.cells) if (r.externalResult && !r.externalResult.context) {
			let { r: i, c: a } = P(n);
			t.push({
				sheet: e,
				r: i,
				c: a,
				cell: r
			}), r.externalResult.context = this._externalCallerContext(e, i, a, r.f);
		}
		let n = !1;
		if (this.sheets.forEach((t, r) => {
			G(t).length && !Array.isArray(e.sheets?.[r]?.filterHidden) && (this._applyFilter(t), n = !0);
		}), n && t.length) {
			this._invalidate();
			for (let { sheet: e, r: n, c: r, cell: i } of t) i.externalResult.context = this._externalCallerContext(e, n, r, i.f);
		}
	}
	_loadSettings(n) {
		this.dataModel = Wn(n.dataModel), this.nativePivots = Ft(n.nativePivots), this.externalWorkbooks = ji(n.externalWorkbooks), this.iteration = Fd(n.iteration), this.calcMode = n.calcMode === "manual" ? "manual" : "automatic", this.structureProtected = n.structureProtected === !0, this.queries = Qm(n.queries), this.scripts = ih(n.scripts), this.linkStartup = Hh.includes(n.linkStartup) ? n.linkStartup : "ask", this.cellStyles = e(n.cellStyles), this.watches = Array.isArray(n.watches) ? n.watches.filter((e) => e && Number.isInteger(e.r) && Number.isInteger(e.c) && e.sheetId != null).slice(0, 500).map(({ sheetId: e, r: t, c: n }) => ({
			sheetId: e,
			r: t,
			c: n
		})) : [], this.calcPending = !1, this.calculationCompatibility = Pd(n.calculationCompatibility), this.colorPalette = $e(n.colorPalette), this.fontTheme = ge(n.fontTheme), this.themeInfo = C(n.themeInfo), this.normalFont = v(n.normalFont), this.nativeNormalStyle = b(n.nativeNormalStyle), this.nativeNormalFill = t(n.nativeNormalFill), this.normalStyle = O(this.normalFont), this.nativeDefaultCellFormat = le(n.nativeDefaultCellFormat), this.cellDefaultStyle = this.nativeDefaultCellFormat ? {
			...this.normalStyle,
			...this.nativeDefaultCellFormat.style
		} : this.normalStyle, this._sheetDefaultStyles = /* @__PURE__ */ new WeakMap();
	}
	_loadNames(e) {
		this.names = [];
		for (let t of e.names || []) {
			let e = t?.sheet == null ? null : this.sheetByName(t.sheet)?.name;
			t?.sheet != null && !e || t?.name && t?.ref && !this.validateName(t.name, null, {
				allowTableName: !0,
				sheet: e
			}) && this.names.push({
				name: t.name,
				ref: String(t.ref),
				...t.hidden === !0 ? { hidden: !0 } : {},
				...e ? { sheet: e } : {},
				...t.relative === !0 ? { relative: !0 } : {}
			});
		}
	}
	bookFields() {
		let e = {};
		for (let t of a_) e[t] = this[t];
		return e;
	}
	bookState(e = a_) {
		let t = {};
		for (let n of e) {
			let e = n === "queries" ? $m(this) : n === "scripts" ? ah(this) : n === "names" ? this.names.map((e) => ({ ...e })) : this[n];
			t[n] = JSON.parse(JSON.stringify(e ?? null));
		}
		return t;
	}
	applyBookState(e) {
		let t = {
			...this.bookState(),
			...e
		};
		this._loadSettings(t), "names" in e && this._loadNames(t), "customViews" in e && (this.customViews = wp(t.customViews, this.sheets.map((e) => e.id), Ig)), this._changed("structure");
	}
	replaceWith(e) {
		this._load(e), this.clearHistory(), this.dirty = !0, this.version++, this._emit("load");
	}
	toJSON() {
		return te({
			version: 1,
			...this.dataModel ? { dataModel: Wn(this.dataModel) } : {},
			...this.nativePivots ? { nativePivots: Ft(this.nativePivots) } : {},
			...this.externalWorkbooks ? { externalWorkbooks: ji(this.externalWorkbooks) } : {},
			activeSheetId: this.activeSheetId,
			...this.workbookView ? { workbookView: Gf(this.workbookView) } : {},
			...this.customViews?.length ? { customViews: wp(this.customViews, this.sheets.map((e) => e.id), Ig) } : {},
			names: this.names.map((e) => ({ ...e })),
			...this.iteration ? { iteration: { ...this.iteration } } : {},
			...this.calcMode === "manual" ? { calcMode: "manual" } : {},
			...this.structureProtected ? { structureProtected: !0 } : {},
			...this.linkStartup === "ask" ? {} : { linkStartup: this.linkStartup },
			...this.queries.length ? { queries: $m(this) } : {},
			...this.scripts.length ? { scripts: ah(this) } : {},
			...this.cellStyles.length ? { cellStyles: e(this.cellStyles) } : {},
			...this.watches.length ? { watches: this.watches.filter((e) => this.sheet(e.sheetId)).map((e) => ({ ...e })) } : {},
			calculationCompatibility: { ...this.calculationCompatibility },
			...this.colorPalette ? { colorPalette: $e(this.colorPalette) } : {},
			...this.fontTheme ? { fontTheme: ge(this.fontTheme) } : {},
			...this.themeInfo ? { themeInfo: C(this.themeInfo) } : {},
			...this.normalFont ? { normalFont: v(this.normalFont) } : {},
			...this.nativeNormalStyle ? { nativeNormalStyle: b(this.nativeNormalStyle) } : {},
			...this.nativeNormalFill ? { nativeNormalFill: this.nativeNormalFill } : {},
			...this.nativeDefaultCellFormat ? { nativeDefaultCellFormat: le(this.nativeDefaultCellFormat) } : {},
			sheets: this.sheets.map((e) => ({
				...Qg(e, { defaultHidden: (e) => this._defaultFilterHidden(e) }),
				cells: Object.fromEntries([...e.cells].map(([e, t]) => [e, ag(t)]))
			}))
		});
	}
	_snapshot(e) {
		let t = /* @__PURE__ */ new Map(), n = 0;
		for (let r of this.sheets) {
			if (!e.has(r.id)) continue;
			let i = {
				...Qg(r, { live: !0 }),
				cells: Object.fromEntries([...r.cells].map(([e, t]) => [e, ag(t)]))
			};
			t.set(r.id, i), n += r.cells.size + r.styleResets.length + r.ignoredErrors.length + lu(r.sparklineGroups);
		}
		return {
			externalWorkbooks: this.externalWorkbooks,
			dataModel: this.dataModel,
			nativePivots: this.nativePivots,
			order: this.sheets.map($g),
			activeSheetId: this.activeSheetId,
			names: this.names.map((e) => ({ ...e })),
			sheets: t,
			touched: e,
			cells: n
		};
	}
	_capture() {
		let e = {
			externalWorkbooks: this.externalWorkbooks,
			dataModel: this.dataModel,
			nativePivots: this.nativePivots,
			order: this.sheets.map($g),
			activeSheetId: this.activeSheetId,
			names: this.names.map((e) => ({ ...e })),
			sheets: /* @__PURE__ */ new Map(),
			announced: /* @__PURE__ */ new Set()
		};
		for (let t of this.sheets) {
			let n = Array.from(t.cells.values()), r = [], i = [];
			for (let e = 0; e < n.length; e++) {
				let t = n[e].f;
				t != null && (r.push(e), i.push(t));
			}
			e.sheets.set(t.id, {
				sheet: t,
				map: t.cells,
				keys: Array.from(t.cells.keys()),
				cells: n,
				fAt: r,
				fText: i,
				shape: Qg(t, { live: !0 })
			});
		}
		return this._captures.push(e), e;
	}
	_sheetChanged(e, t) {
		if (t !== e.sheet || t.cells !== e.map || t.cells.size !== e.cells.length) return !0;
		let n = 0, r = 0;
		for (let i of t.cells.values()) {
			if (i.f != null) {
				if (e.fAt[r] !== n || e.fText[r] !== i.f) return !0;
				r++;
			}
			n++;
		}
		let i = {
			name: null,
			hidden: null,
			veryHidden: null
		};
		return r !== e.fAt.length || !e_({
			...Qg(t, { live: !0 }),
			...i
		}, {
			...e.shape,
			...i
		});
	}
	_settle(e) {
		let t = this._captures.indexOf(e);
		t >= 0 && this._captures.splice(t, 1);
		let n = new Set(e.announced), r = new Map(this.sheets.map((e) => [e.id, e]));
		for (let [t, i] of e.sheets) (!r.has(t) || this._sheetChanged(i, r.get(t))) && n.add(t);
		for (let t of r.keys()) e.sheets.has(t) || n.add(t);
		let i = /* @__PURE__ */ new Map(), a = 0;
		for (let t of n) {
			let n = e.sheets.get(t);
			if (!n) continue;
			let r = {}, o = 0;
			for (let e = 0; e < n.cells.length; e++) {
				let t = n.fAt[o] === e ? n.fText[o++] : null, i = ag(n.cells[e].externalResult ? {
					...n.cells[e],
					f: t
				} : n.cells[e]);
				i.f = t, r[n.keys[e]] = i;
			}
			i.set(t, {
				...n.shape,
				cells: r
			}), a += n.cells.length + (n.shape.styleResets?.length || 0) + (n.shape.ignoredErrors?.length || 0) + lu(n.shape.sparklineGroups);
		}
		return {
			externalWorkbooks: e.externalWorkbooks,
			dataModel: e.dataModel,
			nativePivots: e.nativePivots,
			order: e.order,
			activeSheetId: e.activeSheetId,
			names: e.names,
			sheets: i,
			touched: n,
			cells: a
		};
	}
	get activeSheet() {
		return this.sheet(this.activeSheetId) || this.sheets[0];
	}
	setActiveSheet(e) {
		let t = this.sheet(e);
		if (!(!t || t.externalCache || e === this.activeSheetId)) {
			if (t.hidden) {
				this.setSheetHidden(e, !1);
				return;
			}
			this.activeSheetId = e, this._emit("active-sheet");
		}
	}
	get visibleSheets() {
		return this.sheets.filter((e) => !e.hidden);
	}
	setSheetHidden(e, t) {
		if (this._structureLocked()) return !1;
		let n = this.sheet(e);
		return !n || n.externalCache || n.hidden === !!t || t && this.visibleSheets.length <= 1 ? !1 : (this._structural(t ? "Hide sheet" : "Show sheet", () => {
			if (n.hidden = !!t, t && this.activeSheetId === e) {
				let e = this.sheets.indexOf(n), t = this.sheets.slice(e + 1).find((e) => !e.hidden) || this.sheets.slice(0, e).reverse().find((e) => !e.hidden);
				this.activeSheetId = t.id;
			}
			t || (this.activeSheetId = e);
		}), !0);
	}
	sheet(e) {
		return this.sheets.find((t) => t.id === e) || this._externalSheetById(e);
	}
	sheetByName(e) {
		let t = L(e);
		return this.sheets.find((e) => L(e.name) === t) || this._externalSheet(e);
	}
	_externalSheetById(e) {
		if (this._externalViewSource === this.externalWorkbooks) return this._externalViews?.get(e);
	}
	_externalSheet(e) {
		if (!this.externalWorkbooks || !String(e).startsWith("[")) return;
		this._externalViewSource !== this.externalWorkbooks && (this._externalViewSource = this.externalWorkbooks, this._externalViews = /* @__PURE__ */ new Map(), this._externalNames = /* @__PURE__ */ new Map());
		let t = Mi(this.externalWorkbooks, e);
		if (!t || t.sheet && (t.sheet.cells == null || t.sheet.refreshError)) return;
		let n = `[${t.index + 1}]${t.sheet?.name || ""}`;
		if (this._externalNames.has(n)) return this._externalNames.get(n);
		let r = t.sheet?.visibility, i = Hg({
			name: n,
			protected: !0,
			hiddenRows: r?.hiddenRows,
			hiddenCols: r?.hiddenCols,
			cells: Object.fromEntries(Object.entries(t.sheet?.cells || {}).map(([e, t]) => [e, { v: t }]))
		});
		return i.filterHidden = new Set(r?.filteredRows || []), i.externalCache = !0, this._externalNames.set(n, i), this._externalViews.set(i.id, i), i;
	}
	sheetsBetween(e, t) {
		if (String(e).startsWith("[")) {
			let n = Fi(this.externalWorkbooks, e, t);
			return n && !n.sheets.some((e) => e.cells == null || e.refreshError) ? n.sheets.map((e) => `[${n.index + 1}]${e.name}`) : null;
		}
		let n = this.sheets.findIndex((t) => L(t.name) === L(e)), r = this.sheets.findIndex((e) => L(e.name) === L(t));
		return n < 0 || r < 0 ? null : this.sheets.slice(Math.min(n, r), Math.max(n, r) + 1).map((e) => e.name);
	}
	uniqueSheetName(e = "Sheet") {
		let t = this.sheets.length + 1, n = `${e}${t}`;
		for (; this.sheetByName(n);) n = `${e}${++t}`;
		return n;
	}
	validateSheetName(e, t = null) {
		let n = String(e ?? "");
		if (!n) return "Sheet name cannot be empty";
		if (n.length > 31) return "Sheet name must be 31 characters or fewer";
		if (Yh.test(n)) return "Sheet name cannot contain [ ] : * ? / \\";
		if (n.startsWith("'") || n.endsWith("'")) return "Sheet name cannot start or end with an apostrophe";
		if (n.toLowerCase() === "history") return "History is a reserved sheet name; choose another";
		let r = this.sheetByName(n);
		return r && r.id !== t ? "A sheet with that name already exists" : null;
	}
	addSheet(e = null, t = this.sheets.length) {
		if (this._structureLocked()) return null;
		let n = e && !this.validateSheetName(e) ? String(e) : this.uniqueSheetName(), r = this.sheet(this.activeSheetId), i = r && r.defaultColWidth === Ih.defaultColWidth && r.defaultRowHeight === Ih.defaultRowHeight;
		return this._structural("Add sheet", () => {
			let e = Hg({
				name: n,
				...i ? Ih : {},
				...i && r.defaultVAlign ? { defaultVAlign: r.defaultVAlign } : {},
				...this.newSheetDefaults
			});
			return this.sheets.splice(t, 0, e), this.activeSheetId = e.id, e;
		});
	}
	_renameSheetReferences(e, t, n) {
		let r = /(HYPERLINK\(\s*")#(?:'((?:[^']|'')+)'|([\p{L}_][\p{L}\p{M}\p{N}_.]*))!/giu, i = L(t), a = (e) => /HYPERLINK/i.test(e) ? e.replace(r, (e, t, r, a) => {
			let o = r ? r.replace(/''/g, "'") : a;
			return L(o) === i ? `${t}#${De(n)}!` : e;
		}) : e, o = (e) => a(Ne(e, t, n)), s;
		for (let [r, i] of e.cells) i.externalResult?.context?.sheetName === t && (s ||= new Map(e.cells), s.set(r, {
			...i,
			externalResult: {
				...i.externalResult,
				context: {
					...i.externalResult.context,
					sheetName: n
				}
			}
		}));
		s && (e.cells = s), this._mapSheetFormulas(e, o);
		let c = null;
		for (let [t, r] of e.cells) if (r.hyperlink?.startsWith("#")) {
			let a = r.hyperlink.replace(/^#(?:'((?:[^']|'')+)'|([\p{L}_][\p{L}\p{M}\p{N}_.]*))!/u, (e, t, r) => L(t ? t.replace(/''/g, "'") : r) === i ? `#${De(n)}!` : e);
			a !== r.hyperlink && (c ||= new Map(e.cells), c.set(t, {
				...r,
				hyperlink: a
			}));
		}
		c && (e.cells = c), e.charts = e.charts.map((e) => {
			if (!e.hyperlink?.startsWith("#")) return e;
			let t = e.hyperlink.replace(/^#(?:'((?:[^']|'')+)'|([\p{L}_][\p{L}\p{M}\p{N}_.]*))!/u, (e, t, r) => L(t ? t.replace(/''/g, "'") : r) === i ? `#${De(n)}!` : e);
			return t === e.hyperlink ? e : {
				...e,
				hyperlink: t
			};
		});
	}
	_mapSheetFormulas(e, t) {
		e.charts = e.charts.map((e) => Bc(e, t)), e.sparklineGroups = su(e.sparklineGroups, (e, n) => {
			let r = B(n.ref || n.sparklines[0].ref);
			return t(e, {
				r: r.r1,
				c: r.c1
			});
		});
		for (let [n, r] of e.cells) r.f != null && (r.externalResult ? e.cells.set(n, Ai(r, (e) => t(e, P(n)))) : r.f = t(r.f, P(n)));
		e.tables = e.tables.map((e) => ({
			...e,
			calc: Object.fromEntries(Object.entries(e.calc || {}).map(([n, r]) => [n, t(r, {
				r: e.calcRow ?? A(e).dataStart,
				c: e.range.c1 + Number(n),
				relativeRows: !0
			})]))
		})), e.rules = e.rules.map((e) => An(e, (n, r) => t(n, r === On(e) ? {
			r: e.range.r1,
			c: e.range.c1,
			relativeRows: !0
		} : {
			r: 0,
			c: 0
		}))), e.validations = e.validations.map((e) => e.type === "formula" || e.type === "list" && dr(e.source) ? {
			...e,
			source: t(String(e.source || ""), e.type === "formula" || e.relativeSource === !0 ? {
				r: e.range.r1,
				c: e.range.c1,
				relativeRows: !0
			} : {
				r: 0,
				c: 0
			})
		} : e), ua(e, (e) => ({
			...e,
			criteria: Object.fromEntries(Object.entries(e.criteria).map(([n, r]) => [n, Gp(r, (r, i) => t(r, {
				r: i?.r1 ?? e.range.r1 + 1,
				c: i?.c1 ?? Number(n),
				relativeRows: !0
			}))]))
		}));
	}
	renameSheet(e, t) {
		if (this._structureLocked()) return !1;
		let n = this.sheet(e);
		if (!n || n.externalCache) return !1;
		let r = String(t);
		return !this.validateSheetName(r, e) && (r === n.name || this._structural("Rename sheet", () => {
			let t = n.name, i = (this.nativePivots?.tables || []).filter((t) => t.owner === e);
			if (i.length) for (let e of this.sheets) {
				let n = e.charts.map((e) => zt(e, i, t, r));
				n.some((t, n) => t !== e.charts[n]) && (e.charts = n);
			}
			n.name = r;
			for (let e of this.sheets) this._renameSheetReferences(e, t, r);
			this.names = this.names.map((e) => ({
				...e,
				...e.sheet === t ? { sheet: r } : {},
				ref: Ne(e.ref, t, r)
			}));
		}), !0);
	}
	deleteSheet(e) {
		if (this.sheets.length <= 1 || this._structureLocked()) return !1;
		let t = this.sheets.findIndex((t) => t.id === e);
		if (t < 0 || !this.sheets[t].hidden && this.visibleSheets.length <= 1) return !1;
		let n = L(this.sheets[t].name), r = (e) => e != null && L(e) === n, i = (e) => e.includes(":") ? I(e, (e) => {
			if (!e.sheetEnd || e.sheet?.startsWith("[") || !r(e.sheet) && !r(e.sheetEnd)) return e;
			let t = (this.sheetsBetween(e.sheet, e.sheetEnd) || []).filter((e) => !r(e));
			if (!t.length) {
				let { sheetEnd: t, ...n } = e;
				return {
					...n,
					sheet: "#REF!"
				};
			}
			let n = {
				...e,
				sheet: t[0],
				sheetEnd: t[t.length - 1]
			};
			return n.sheet === n.sheetEnd && delete n.sheetEnd, n;
		}) : e, a = (e) => e.includes("!") ? I(e, (e) => r(e.sheet) && !e.sheetEnd ? {
			...e,
			sheet: "#REF!"
		} : e, (e) => r(e.sheet) ? "#REF!" : null) : e, o = this.sheets[t].tables.map((e) => e.name), s = o.map((e) => e.toLowerCase()), c = (e) => s.some((t) => e.toLowerCase().includes(t)) ? T(e, () => null, (e) => !!e && s.includes(e.toLowerCase()), o) : e, l = (e) => c(a(i(e)));
		return this._structural("Delete sheet", () => {
			this._removeNativePivots((this.nativePivots?.tables || []).filter((t) => t.owner === e), "Delete sheet", !0), this.nativePivots &&= {
				...this.nativePivots,
				caches: this.nativePivots.caches.map((t) => t.sourceSheetId === e && t.sourceRef ? {
					...t,
					sourceSheetId: null,
					sourceRef: "#REF!"
				} : t)
			};
			for (let t of this.sheets) if (t.id !== e) {
				for (let e of t.cells.values()) e.f != null && (e.f = l(e.f));
				t.tables = t.tables.map((e) => e.calc ? {
					...e,
					calc: Object.fromEntries(Object.entries(e.calc).map(([e, t]) => [e, l(t)]))
				} : e), Object.assign(t, this._ruleFormulaUpdates(t, l));
			}
			if (this.names = this.names.filter((e) => !r(e.sheet)).map((e) => ({
				...e,
				ref: r(this.parseNamedRef(e.ref)?.sheet) ? "#REF!" : l(e.ref)
			})), this.sheets.splice(t, 1), this.activeSheetId === e) {
				let e = this.sheets.slice(t).find((e) => !e.hidden) || this.sheets.slice(0, t).reverse().find((e) => !e.hidden);
				this.activeSheetId = e.id;
			}
		}), !0;
	}
	moveSheet(e, t) {
		if (this._structureLocked()) return;
		let n = this.sheets.findIndex((t) => t.id === e), r = Math.max(0, Math.min(this.sheets.length - 1, t));
		n < 0 || n === r || this._structural("Move sheet", () => {
			let [e] = this.sheets.splice(n, 1);
			this.sheets.splice(r, 0, e);
		});
	}
	duplicateSheet(e) {
		if (this._structureLocked()) return null;
		let t = this.sheet(e);
		if (!t || t.externalCache) return null;
		let n = this.sheets.indexOf(t);
		return this._structural("Duplicate sheet", () => {
			let { personalView: e, ...r } = {
				...Qg(t, { live: !0 }),
				cells: Object.fromEntries([...t.cells].map(([e, t]) => [e, ag(t)]))
			}, i = ng(t.name, " (copy)"), a = 2;
			for (; this.sheetByName(i);) i = ng(t.name, ` (copy ${a++})`);
			let o = Hg({
				...r,
				id: null,
				name: i,
				hidden: !1,
				freshIds: !0
			});
			this._renameSheetReferences(o, t.name, i);
			let s = this._renameTablesUniquely([o], this.names.map((e) => e.name), (e) => !!this.namedEntry(e, t.name)), c = Wt(this.nativePivots, t, o, o.charts);
			o.charts = c.charts;
			for (let e of this.names.filter((e) => e.sheet === t.name)) {
				let n = Ne(e.ref, t.name, i);
				for (let [e, r] of s) n = S(n, e, r, !this.namedEntry(e, t.name));
				this.names.push({
					...e,
					sheet: i,
					ref: n
				});
			}
			return this.nativePivots = c.pivots, this.sheets.splice(n + 1, 0, o), this.activeSheetId = o.id, this._refreshFilters([o], { preserveView: !0 }), o;
		});
	}
	sheetToWorkbook(e, t = {}) {
		let r = this.sheet(e);
		if (!r || r.externalCache) return null;
		let { personalView: i, ...a } = {
			...Qg(r, { live: !0 }),
			cells: Object.fromEntries([...r.cells].map(([e, t]) => [e, ag(t)]))
		}, o = _p(this, a, t);
		a.charts = o.charts;
		let s = this._namesForSheetCopy(a, [...this.names.map((e) => ({ ...e })), ...o.entries], o.names), c = Gl(this, r, t), l = {
			...a,
			tables: a.tables || [],
			sparklineGroups: a.sparklineGroups || [],
			cells: new Map(Object.entries(a.cells))
		};
		this._mapSheetFormulas(l, c.rewrite), l.charts = l.charts.map((n, r) => rl(this, e, a.charts[r], n, t.sourceWorkbook));
		for (let e of s) e.ref = c.rewriteName(e.ref);
		let u = c.finish(), d = new n({
			sheets: [{
				...l,
				cells: Object.fromEntries(l.cells),
				hidden: !1
			}],
			externalWorkbooks: u,
			names: s,
			activeSheetId: a.id,
			iteration: this.iteration,
			calculationCompatibility: this.calculationCompatibility,
			normalFont: this.normalFont,
			nativeNormalStyle: this.nativeNormalStyle,
			nativeNormalFill: this.nativeNormalFill,
			nativeDefaultCellFormat: this.nativeDefaultCellFormat,
			colorPalette: this.colorPalette,
			fontTheme: this.fontTheme,
			nativePivots: o.pivots,
			dataModel: o.dataModel
		});
		d.activeSheet.charts.forEach((t, n) => Xi(this, e, a.charts[n], d, t));
		let f = !1;
		for (let [e, t] of d.activeSheet.cells) {
			let n = t.externalResult, i = r.cells.get(e);
			if (!n?.context?.inputs || !i?.externalResult?.context) continue;
			let { r: a, c: o } = P(e);
			if (!e_(i.externalResult.context, this._externalCallerContext(r, a, o, i.f)) || !Hl(this, d, r, d.activeSheet, a, o)) continue;
			let s = d._externalCallerContext(d.activeSheet, a, o, t.f);
			for (let e of ["inputs", "sources"]) s[e] ? n.context[e] = s[e] : delete n.context[e];
			f = !0;
		}
		return f && d._invalidate(), d;
	}
	_namesForSheetCopy(e, t, n = [], r = null) {
		if (!t.length) return t;
		let i = e.name.toLowerCase(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
		for (let e of t) e.sheet ? e.sheet.toLowerCase() === i && o.set(e.name.toUpperCase(), e) : a.set(e.name.toUpperCase(), e);
		let s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), l = [...n];
		for (let t of e.charts || []) Bc(t, (e) => (l.push(e), e)), t.hyperlink?.startsWith("#") && l.push(t.hyperlink.slice(1));
		let u = (e, t = !1) => {
			if (!e) return;
			s.add(e), t && !e.sheet && r?.add(e.name.toLowerCase());
			let n = c.get(e) || /* @__PURE__ */ new Set();
			n.has(t) || (n.add(t), c.set(e, n), l.push({
				formula: e.ref,
				global: t
			}));
		};
		for (let e of t) (e.sheet ? e.sheet.toLowerCase() === i : this.parseNamedRef(e.ref)?.sheet?.toLowerCase() === i) && u(e);
		if (!r && [...a.values()].every((e) => s.has(e))) return t.filter((e) => s.has(e));
		for (let t of Object.values(e.cells)) t.f != null && l.push(t.f), t.hyperlink?.startsWith("#") && l.push(t.hyperlink.slice(1));
		for (let t of e.sparklineGroups || []) {
			t.dateFormula && l.push(t.dateFormula);
			for (let e of t.sparklines) e.formula && l.push(e.formula);
		}
		for (let t of e.tables || []) for (let e of Object.values(t.calc || {})) l.push(e);
		for (let t of e.rules || []) for (let e of Dn(t)) l.push(t[e]);
		for (let t of e.validations || []) (t.type === "formula" || t.type === "list" && dr(t.source)) && l.push(t.source);
		for (let t of G(e)) for (let e of Object.values(t.criteria)) e.formula && l.push(e.formula);
		let d = /* @__PURE__ */ new Set(), f = !1;
		for (let e = 0; e < l.length; e++) {
			let n = l[e], r = n?.global || !1, s = String(n?.formula ?? n ?? ""), c = JSON.stringify([s, r]);
			if (!s || d.has(c)) continue;
			d.add(c);
			let p;
			try {
				p = be(s);
			} catch {
				continue;
			}
			let m = new Map(p.map((e, t) => [e.start, t]));
			for (let e of ze(s, p, {
				includeCalls: !0,
				includeQualified: !0
			})) {
				if (e.sheet && !we(e.sheet) && e.sheet.toLowerCase() !== i) continue;
				let n = m.get(e.start), s = p[n + 1]?.type === "lparen";
				if (!(!e.sheet && s && (xt[e.value] || [
					"LET",
					"LAMBDA",
					"ISOMITTED"
				].includes(e.value)))) {
					let t = we(e.sheet) || !e.sheet && r;
					u(t ? a.get(e.value) : o.get(e.value) || a.get(e.value), t);
					continue;
				}
				if (e.value !== "INDIRECT" && e.value !== "HYPERLINK") continue;
				let c = p[n + 2], d = p[n + 3]?.type;
				if (c?.type === "string" && (d === "comma" || d === "rparen")) {
					let t = c.value.trim();
					(e.value === "INDIRECT" || t.startsWith("#")) && l.push({
						formula: t.replace(/^#/, ""),
						global: r
					});
				} else {
					f = !0;
					for (let e of t) (!e.sheet || e.sheet.toLowerCase() === i) && u(e, r && !e.sheet);
				}
			}
		}
		return t.filter((e) => s.has(e) || f && (!e.sheet || e.sheet.toLowerCase() === i));
	}
	_workbookNameImport(e, t = e.sheets.map((e) => e.id)) {
		let r = c(e.toJSON()), i = /* @__PURE__ */ new Set();
		for (let n of r.sheets) t.includes(n.id) && e._namesForSheetCopy(n, r.names, [], i);
		let a = e.names.filter((e) => !e.sheet && i.has(e.name.toLowerCase()) && (this.names.some((t) => !t.sheet && t.name.toLowerCase() === e.name.toLowerCase()) || this.tableByName(e.name)));
		if (!a.length) return {
			workbook: e,
			qualified: i
		};
		let o = new n(e.toJSON()), s = new Set([...this.names, ...e.names].map((e) => e.name.toLowerCase()));
		for (let t of [...this.tableNames(), ...e.tableNames()]) s.add(t.toLowerCase());
		for (let e of a) {
			let t = 2, n;
			do
				n = `${e.name.slice(0, 240)}_Imported${t++}`;
			while (s.has(n.toLowerCase()));
			let r = o.renameName(e.name, null, n, o.namedEntry(e.name, null).ref);
			if (r) throw Error(r);
			s.add(n.toLowerCase()), i.delete(e.name.toLowerCase()), i.add(n.toLowerCase());
		}
		return o.clearHistory(), {
			workbook: o,
			qualified: i
		};
	}
	_renameTablesUniquely(e, t = [], n = null) {
		let r = new Set(t.map((e) => e.toLowerCase())), i = new Set(this.sheets.filter((t) => !e.includes(t)).flatMap((e) => e.tables.map((e) => e.name.toLowerCase())));
		for (let e of [...this.names.map((e) => e.name), ...t]) i.add(e.toLowerCase());
		let a = new Set(e.flatMap((e) => e.tables.map((e) => e.name.toLowerCase()))), o = [];
		for (let t of e) for (let e of t.tables) {
			if (!i.has(e.name.toLowerCase())) {
				i.add(e.name.toLowerCase());
				continue;
			}
			let t = e.name.replace(/\d+$/, "") || "Table", n = (e) => {
				let n = String(e);
				return `${t.slice(0, 255 - n.length)}${n}`;
			};
			E(n(2)) && (t += "_");
			let r = 2, s = n(r);
			for (; i.has(s.toLowerCase()) || a.has(s.toLowerCase());) s = n(++r);
			o.push([e.name, s]), e.name = s, i.add(s.toLowerCase());
		}
		if (!o.length) return o;
		for (let t of e) {
			let e = o.map(([e, i]) => [
				e,
				i,
				!(n ? n(e, t) : r.has(e.toLowerCase()))
			]), i = (t) => {
				for (let [n, r, i] of e) t = S(t, n, r, i);
				return t;
			};
			for (let e of t.cells.values()) e.f != null && (e.f = i(e.f));
			for (let e of t.tables) for (let t of Object.keys(e.calc || {})) e.calc[t] = i(e.calc[t]);
			Object.assign(t, this._ruleFormulaUpdates(t, i));
		}
		return o;
	}
	importSheets(e) {
		if (this._structureLocked()) return [];
		e = this._workbookNameImport(e).workbook;
		let t = c(e.toJSON()), n = lp(this, e);
		n && t.names.push(...n.entries);
		let r = this.externalWorkbooks?.books.length || 0, i = Bi(this.externalWorkbooks, t.externalWorkbooks), a = new Set(t.names.map((e) => e.name.toLowerCase()));
		return t.sheets.length ? this._structural("Import sheets", () => {
			let o = /* @__PURE__ */ new Map(), s = [], c = new Set(this.sheets.map((e) => L(e.name))), l = new Set(t.sheets.map((e) => L(e.name)));
			for (let e of t.sheets) {
				let t = e.name, n = 2;
				if (c.has(L(t))) do
					t = ng(e.name, ` (${n++})`);
				while (c.has(L(t)) || l.has(L(t)));
				c.add(L(t)), t !== e.name && o.set(e.name, t), s.push(Hg({
					...e,
					id: null,
					name: t,
					freshIds: !0
				}));
			}
			for (let e of s) {
				t.externalWorkbooks && this._mapSheetFormulas(e, (e) => Ri(e, r));
				for (let [t, n] of o) this._renameSheetReferences(e, t, n);
			}
			let u = new Map(s.map((e, n) => [e.id, t.sheets[n].name])), d = this._renameTablesUniquely(s, t.names.map((e) => e.name), (t, n) => !!e.namedEntry(t, u.get(n.id))), f = ip(this, e, s, d, n);
			this.sheets.push(...s), this.nativePivots = f, n && (this.dataModel = n.dataModel), this.externalWorkbooks = i;
			let p = null, m = (n, r) => (p ??= s.map((n, r) => new Set(e._namesForSheetCopy(t.sheets[r], t.names))))[n].has(r);
			for (let n of t.names || []) {
				let i = n.sheet ? o.get(n.sheet) || n.sheet : null, c = t.externalWorkbooks ? Ri(n.ref, r) : n.ref;
				for (let [e, t] of o) c = Ne(c, e, t);
				for (let [t, r] of d) c = S(c, t, r, n.sheet ? !e.namedEntry(t, n.sheet) : !a.has(t.toLowerCase()));
				let l = this.names.find((e) => e.name.toLowerCase() === n.name.toLowerCase() && (e.sheet || null) === i);
				if (l) {
					if (i || l.ref.trim().toLowerCase() === c.trim().toLowerCase() && !!l.relative == !!n.relative) continue;
					s.forEach((e, t) => {
						m(t, n) && !this.validateName(n.name, null, {
							sheet: e.name,
							allowTableName: !0
						}) && this.names.push({
							...n,
							ref: c,
							sheet: e.name
						});
					});
					continue;
				}
				this.validateName(n.name, null, {
					sheet: i,
					allowTableName: !!i
				}) || this.names.push({
					...n,
					ref: c,
					...i ? { sheet: i } : {}
				});
			}
			let h = s.find((e) => !e.hidden) || s[0];
			return h.hidden = !1, this.activeSheetId = h.id, this._refreshFilters(s, { preserveView: !0 }), s;
		}) : [];
	}
	replaceSheetWith(e, t, n) {
		let r = this.sheets.findIndex((t) => t.id === e), i = t.sheets.findIndex((e) => e.id === n);
		if (r < 0 || i < 0 || this._locked(this.sheets[r])) return null;
		let a = t === this ? {
			workbook: t,
			qualified: /* @__PURE__ */ new Set()
		} : this._workbookNameImport(t, [n]);
		t = a.workbook;
		let o = c(t.toJSON()), s = o.sheets[i], l = t !== this && o.externalWorkbooks, u = l && this.externalWorkbooks?.books.length || 0, d = l ? Bi(this.externalWorkbooks, o.externalWorkbooks) : this.externalWorkbooks, f = t._namesForSheetCopy(s, o.names), p = /* @__PURE__ */ new Map(), m = f.filter((e) => !e.sheet && a.qualified.has(e.name.toLowerCase()));
		for (let e of f) {
			if (!e.sheet && (t === this || a.qualified.has(e.name.toLowerCase()))) continue;
			let n = e.name.toLowerCase();
			(e.sheet || !p.has(n)) && p.set(n, e);
		}
		let { id: h, name: g, color: _, hidden: v } = this.sheets[r];
		return this._structural("Replace sheet", () => {
			let e = Hg({
				...s,
				id: h,
				name: g,
				color: _,
				hidden: v,
				freshIds: !0
			});
			l && this._mapSheetFormulas(e, (e) => Ri(e, u)), this.externalWorkbooks = d, this._renameSheetReferences(e, s.name, g), this.sheets[r] = e;
			let n = this._renameTablesUniquely([e], t.names.map((e) => e.name), (e) => !!t.namedEntry(e, s.name)), i = [];
			for (let e of p.values()) {
				let r = Ne(l ? Ri(e.ref, u) : e.ref, s.name, g);
				for (let [e, i] of n) r = S(r, e, i, !t.namedEntry(e, s.name));
				i.push({
					...e,
					ref: r,
					sheet: g
				});
			}
			for (let e of m) {
				let r = Ne(l ? Ri(e.ref, u) : e.ref, s.name, g);
				for (let [e, i] of n) r = S(r, e, i, !t.namedEntry(e, null));
				this.names.push({
					...e,
					ref: r
				});
			}
			if (p.size) {
				let e = g.toLowerCase();
				this.names = this.names.filter((t) => t.sheet?.toLowerCase() !== e || !p.has(t.name.toLowerCase())), this.names.push(...i);
			}
			return v || (this.activeSheetId = h), this._refreshFilters([e], { preserveView: !0 }), e;
		});
	}
	placeSheetAt(e, t, n, r, i, a = "Import cells", { lines: o = !1 } = {}) {
		let s = t.usedRange(n), c = this.sheet(e);
		if (!s || !c || this._gridLocked(c)) return null;
		let l = t.sheet(n), u = Infinity, d = Infinity;
		for (let [e, t] of l.cells) {
			if (yg(t)) continue;
			let { r: n, c: r } = P(e);
			n < u && (u = n), r < d && (d = r);
		}
		for (let e of l.sparklineGroups) for (let t of e.sparklines) {
			let e = B(t.ref);
			u = Math.min(u, e.r1), d = Math.min(d, e.c1);
		}
		if (u === Infinity) return null;
		s.r1 = Math.min(u, s.r2), s.c1 = Math.min(d, s.c2);
		let f = {
			r1: r,
			c1: i,
			r2: r + s.r2 - s.r1,
			c2: i + s.c2 - s.c1
		};
		if (r < 0 || i < 0 || f.r2 >= 1048576 || f.c2 >= 16384) return null;
		let p = c.protectedRanges.find(({ range: e }) => e.r1 <= f.r2 && e.r2 >= f.r1 && e.c1 <= f.c2 && e.c2 >= f.c1);
		if (p) return this._emit("protected", e, {
			range: p.range,
			description: p.description
		}), null;
		let m = t !== this && t.externalWorkbooks, h = m && this.externalWorkbooks?.books.length || 0, g = m ? Bi(this.externalWorkbooks, t.externalWorkbooks) : this.externalWorkbooks, _ = (e) => m ? Ri(String(e ?? ""), h) : e, v = t.copyRange(n, s);
		if (m) for (let e of v) for (let t = 0; t < e.length; t++) e[t] = Ai(e[t], _);
		let y = gu(t, n, s, c, r, i, this.colorPalette);
		m && y && (y.groups = su(y.groups, _));
		let b = r - s.r1, x = i - s.c1, S = (e, t) => e >= s.r1 && e <= s.r2 && t >= s.c1 && t <= s.c2, C = (e) => e.r1 <= s.r2 && e.r2 >= s.r1 && e.c1 <= s.c2 && e.c2 >= s.c1, w = (e) => ({
			r1: Math.max(e.r1, s.r1),
			c1: Math.max(e.c1, s.c1),
			r2: Math.min(e.r2, s.r2),
			c2: Math.min(e.c2, s.c2)
		}), T = (e) => {
			let t = w(e);
			return {
				r1: t.r1 + b,
				c1: t.c1 + x,
				r2: t.r2 + b,
				c2: t.c2 + x
			};
		}, E = (e, t) => e >= f.r1 && e <= f.r2 && t >= f.c1 && t <= f.c2, D = null;
		for (let [e, t] of l.notes) {
			let { r: n, c: r } = P(e);
			S(n, r) && ((D ??= v.map((e) => e.map(() => null)))[n - s.r1][r - s.c1] = t);
		}
		return this.transaction(a, () => {
			m && this._structural(a, () => {
				this.externalWorkbooks = g;
			});
			let t = this.mergesIn(e, f);
			t.length && this._setMerges(c, c.merges.filter((e) => !t.includes(e)), a);
			for (let t of [...c.notes.keys()]) {
				let { r: n, c: r } = P(t);
				E(n, r) && this.setNote(e, n, r, null);
			}
			this.pasteCells(e, v, r, i, {
				r: s.r1,
				c: s.c1
			}, null, {
				notes: D,
				nativeSparklines: y
			});
			let n = l.merges.filter(C).map(T).filter((e) => (e.r1 !== e.r2 || e.c1 !== e.c2) && !c.tables.some((t) => !(e.r2 < t.range.r1 || e.r1 > A(t).dataEnd || e.c2 < t.range.c1 || e.c1 > t.range.c2)));
			n.length && this._setMerges(c, [...c.merges, ...n], a);
			let u = (e, t) => F(String(_(t) ?? ""), w(e).r1 - e.r1 + b, w(e).c1 - e.c1 + x), d = l.validations.filter((e) => C(e.range)).map((e) => ({
				...e,
				id: ig(),
				range: T(e.range),
				...e.type === "list" && dr(e.source) ? { source: _(e.source) } : {},
				...e.type === "formula" || e.type === "list" && e.relativeSource === !0 && dr(e.source) ? { source: u(e.range, e.source) } : {}
			}));
			d.length && this._setValidations(c, [...c.validations, ...d], a);
			let p = l.rules.filter((e) => C(e.range)).map((e) => ({
				...An(e, (t) => u(e.range, t)),
				id: ig(),
				range: T(e.range),
				style: pe(e.style)
			}));
			if (p.length && this._setRules(c, [...c.rules, ...p], a), o) {
				for (let t of /* @__PURE__ */ new Set([...l.rowHeights.keys(), ...l.rowHeightModes.keys()])) t >= s.r1 && t <= s.r2 && this.setRowHeight(e, t + b, l.rowHeights.get(t) ?? l.defaultRowHeight, { auto: l.rowHeightModes.get(t) === "auto" });
				let t = [...l.hiddenRows].filter((e) => e >= s.r1 && e <= s.r2).map((e) => e + b);
				t.length && this.setHidden(e, "row", t, !0);
			}
		}), f;
	}
	errorHelpAt(e, t, n) {
		let r = this.getValue(e, t, n);
		if (!H(r)) return null;
		let i = this.getCell(e, t, n), a = i?.f == null ? this.spillAt(e, t, n) : null, o = i?.f ?? (a?.anchor ? this.getCell(e, a.anchor.r, a.anchor.c)?.f : null) ?? null;
		return um(r.error, o, {
			names: this.namesForSheet(e).map((e) => e.name),
			tables: this.sheets.flatMap((e) => e.tables.map((e) => e.name)),
			hasSheet: (e) => !!this.sheetByName(e)
		});
	}
	getCell(e, t, n) {
		return this.sheet(e)?.cells.get(z(t, n));
	}
	styleAt(e, t, n) {
		let r = this.sheet(e);
		if (!r) return;
		let i = r.cells.get(z(t, n))?.s, a = this._lineStyle(r, t, n);
		if (!a) return i;
		let o = {
			...a,
			...i
		};
		return Object.keys(o).length ? o : void 0;
	}
	displayStyleAt(e, t, n) {
		let r = this.sheet(e);
		if (!r) return;
		let i = r.cells.get(z(t, n)), a = this._lineStyle(r, t, n), o = !i || i.v == null && i.f == null ? this.spillAt(e, t, n) : null;
		if (!a && !o?.style) return this._pivotDisplayStyle(e, t, n, i?.s);
		let s = {
			...a,
			...o?.style,
			...i?.s
		};
		return this._pivotDisplayStyle(e, t, n, Object.keys(s).length ? s : void 0);
	}
	_pivotDisplayStyle(e, t, n, r) {
		return od(this, e, t, n, r);
	}
	hasNativePivotDisplay(e) {
		return id(this, e);
	}
	nativePivotDisplayIssues(e) {
		return ad(this, e);
	}
	patchedCellStyle(e, t, n, r, i = null) {
		let a = this.sheet(e);
		if (!a) return;
		let o = a.cells.get(z(t, n)), s = this._lineStyle(a, t, n);
		if ((!o || o.v == null && o.f == null) && Object.entries(r).some(([e, t]) => jg(e) && Mg(e, t))) {
			let r = this.spillAt(e, t, n)?.style;
			r && (s = {
				...s,
				...r
			});
		}
		return Ag(i ? i.baseStyle : o?.s, r, s);
	}
	defaultStyle(e) {
		let t = this.nativeDefaultCellFormat ? this.cellDefaultStyle : this.normalStyle;
		if (!e?.defaultVAlign) return t;
		let n = this._sheetDefaultStyles.get(e);
		return (!n || n.valign !== e.defaultVAlign || n.normal !== t) && (n = {
			valign: e.defaultVAlign,
			normal: t,
			style: {
				...t,
				valign: e.defaultVAlign
			}
		}, this._sheetDefaultStyles.set(e, n)), n.style;
	}
	_lineStyle(e, t, n) {
		let r = this.defaultStyle(e);
		if (!e.colStyles.size && !e.rowStyles.size && !e.styleResets.length) return r;
		let i = e.colStyles.get(n), a = e.rowStyles.get(t), o = Nf(e.styleResets, t, n);
		return o ? {
			...r,
			...i,
			...a,
			...Object.fromEntries(Object.keys(o).map((e) => [e, o[e] ?? r?.[e] ?? null]))
		} : !r && (!i || !a) ? i || a || null : {
			...r,
			...i,
			...a
		};
	}
	_applyImpliedStyle(e, t, n = null, r = null) {
		if (!t || t.f == null || t.s?.fmt && t.s.fmt !== "general") return;
		let i = this.sheet(e), a = bm(n == null ? t.f : this.structuredToA1(e, n, r, t.f), (e) => {
			let t = e.sheet ? this.sheetByName(e.sheet) : i;
			return t && this.styleAt(t.id, e.r1, e.c1) || null;
		}, (e, t) => this.namedRef(e, t || i?.name, n == null ? void 0 : {
			r: n,
			c: r
		}));
		a && (t.s = {
			...t.s || {},
			...a
		});
	}
	setInput(e, t, n, r, { literal: i = !1, style: a = null, label: o = "Edit cell", preserveRichText: s = !1 } = {}) {
		let c = this.sheet(e);
		if (!c || !Pg(t, n, Eg(c)) || this.lockedAt(e, t, n) || this.arrayEditBlocked(e, {
			r1: t,
			c1: n,
			r2: t,
			c2: n
		})) return;
		let l = this.styleAt(e, t, n), u = a || l?.nolink ? Ng(l, {
			...a || {},
			nolink: null
		}) : l, d = i ? {
			v: r == null || r === "" ? null : r,
			f: null,
			s: u
		} : cg(r, u);
		if (!i && d?.f != null && (d.f = this._closeParentheses(d.f), d.f.length > 8192 && (d = {
			v: String(r),
			f: null,
			s: d.s
		})), i || this._applyImpliedStyle(e, d, t, n), s && d?.f == null && typeof d?.v == "string") {
			let r = this.getCell(e, t, n), i = jd(r?.richText, r?.v, d.v);
			i && (d.richText = i), r?.hyperlink && (d.hyperlink = r.hyperlink);
		}
		if (!c.tables.length) {
			this.setCells(e, [{
				r: t,
				c: n,
				cell: d
			}], o);
			return;
		}
		let f = this.tableAt(e, t, n), p = f && t === A(f).header, m = p ? this.tableColumns(e, f) : null, h = p ? m[n - f.range.c1] : null;
		this.transaction(o, () => {
			if (this.setCells(e, [{
				r: t,
				c: n,
				cell: d
			}], o), p) {
				d?.f != null && this.setCells(e, [{
					r: t,
					c: n,
					cell: {
						v: this.getDisplay(e, t, n) || null,
						f: null,
						s: d.s
					}
				}], o);
				let r = this._uniqueTableHeaders(c, f, /* @__PURE__ */ new Set([n - f.range.c1]));
				if (r[n - f.range.c1] !== h) {
					let e = w(m, r);
					this._rewriteFormulas((t, n, r, i) => ue(t, f.name, e, this.tableAt(n.id, r, i)?.name || null), o), this._rewriteColumnRuleReferences(c, [{
						table: f,
						names: e
					}], o), this._rewriteNamedFormulas((t) => ue(t, f.name, e, null), o);
				}
			}
			f && !p && this._calculatedColumn(c, f, t, n, d), this._autoExpandTable(c, t, n, d);
		});
	}
	_closeParentheses(e) {
		if (this._astOrNull(e)) return e;
		let t = 0, n = !1;
		for (let r of e) if (r === "\"") n = !n;
		else if (n) continue;
		else r === "(" ? t++ : r === ")" && t--;
		if (t <= 0) return e;
		let r = e + ")".repeat(t);
		return this._astOrNull(r) ? r : e;
	}
	_calculatedColumn(e, t, n, r, i) {
		let a = A(t);
		if (n < a.dataStart || n > a.dataEnd) return;
		let o = r - t.range.c1;
		if (i?.f == null) return;
		let s = [];
		for (let t = a.dataStart; t <= a.dataEnd; t++) {
			if (t === n) continue;
			let a = e.cells.get(z(t, r)), o = F(i.f, t - n, 0);
			if (a && (a.v != null || a.f != null) && a.f !== o) return;
			(!a || a.f !== o) && s.push({
				r: t,
				c: r,
				cell: {
					v: null,
					f: o,
					s: a?.s ?? i.s
				}
			});
		}
		if (s.length && e.protectedRanges.length) for (let { r: t, c: n } of s) {
			let r = this._protectedAt(e, t, n);
			if (r) {
				this._emit("protected", e.id, {
					range: r.range,
					description: r.description
				});
				return;
			}
		}
		let c = F(i.f, (t.calcRow ?? a.dataStart) - n, 0), l = {
			...t,
			calc: {
				...t.calc,
				[o]: c
			}
		};
		this._setTables(e, e.tables.map((e) => e.id === t.id ? l : e), "Edit cell"), s.length && this.setCells(e.id, s, "Edit cell");
	}
	_fillCalculatedRow(e, t, n, r = -1) {
		let i = this._calculatedRowEntries(e, t, n, r);
		i.length && this.setCells(e.id, i, "Resize table");
	}
	_calculatedRowEntries(e, t, n, r = -1) {
		let i = A(t), a = [];
		for (let [o, s] of Object.entries(t.calc || {})) {
			let c = t.range.c1 + Number(o);
			if (c === r || c > t.range.c2) continue;
			let l = e.cells.get(z(n, c));
			if (l && (l.v != null || l.f != null)) continue;
			let u = Math.max(i.dataStart, n - 1), d = e.cells.get(z(u, c)), f = Nf(e.styleResets, u, c);
			a.push({
				r: n,
				c,
				cell: {
					v: null,
					f: F(s, n - (t.calcRow ?? i.dataStart), 0),
					s: f ? {
						...f,
						...d?.s
					} : d?.s
				}
			});
		}
		return a;
	}
	setCells(e, t, n = "Edit", { arrayRange: r = null } = {}) {
		let i = this.sheet(e);
		if (!i || !t.length) return 0;
		if (i.protected && !i.externalCache && i.kind !== "chart" && t.every(({ r: e, c: t, cell: n }) => this._unlockedCell(i, e, t) && kg(i.cells.get(z(e, t))?.s, n?.s))) t = t.map((e) => e.cell && e.cell.s?.locked !== !1 ? {
			...e,
			cell: {
				...e.cell,
				s: {
					...e.cell.s || {},
					locked: !1
				}
			}
		} : e);
		else if (this._gridLocked(i)) return 0;
		let a = Eg(i), o = ({ r: e, c: t }) => !Pg(e, t, a);
		if (t.some(o) && (t = t.filter((e) => !o(e)), !t.length)) return 0;
		if (i.protectedRanges.length) for (let { r: e, c: n } of t) {
			let t = this._protectedAt(i, e, n);
			if (t) return this._emit("protected", i.id, {
				range: t.range,
				description: t.description
			}), 0;
		}
		if (this._fixedWritesBlocked(i, t, r)) return 0;
		let s = !1;
		t = t.map((e) => {
			let t = this._completedFormulaCell(e.cell);
			return t === e.cell ? e : (this.externalAllowed && xl(t.f) && (s = !0), {
				...e,
				cell: t
			});
		});
		let c = this._writeCells(i, t, n);
		return s && this.setExternalAllowed(!1), c;
	}
	_completedFormulaCell(e) {
		let t = e?.f;
		if (typeof t != "string" || t.length > 8192 || !$h(t)) return e;
		let n = this._closeParentheses(t);
		return n === t ? e : n.length > 8192 ? {
			...e,
			v: `=${t}`,
			f: null
		} : {
			...e,
			f: n
		};
	}
	_writeCells(e, t, n) {
		let r = e.id, i = -1, a = -1, o = Infinity, s = Infinity, c = !1, l = !1, u = [], d = [], f = [], p = e.ignoredErrors, m = null;
		for (let { r: n, c: r, cell: h } of t) {
			let t = z(n, r), g = ag(e.cells.get(t)), _ = yg(h) ? null : ag(h);
			if (typeof _?.v == "string" && _.v.length > 32767) {
				let e = _.v.slice(0, M).replace(/[\uD800-\uDBFF]$/, "");
				if (_.richText) {
					let t = Od(_.richText, _.v, e.length);
					t ? _.richText = t : delete _.richText;
				}
				_.v = e, m ??= {
					r: n,
					c: r
				};
			}
			bg(g, _) || (p.length && (!e_(g?.v ?? null, _?.v ?? null) || (g?.f ?? null) !== (_?.f ?? null)) && f.push({
				r: n,
				c: r
			}), u.push({
				key: t,
				cell: g
			}), d.push({
				key: t,
				cell: _
			}), n > i && (i = n), r > a && (a = r), n < o && (o = n), r < s && (s = r), (g?.f != null || _?.f != null) && (c = !0), (g?.array || _?.array) && (l = !0));
		}
		if (!d.length) return 0;
		let h = Sd(p, f), g = {
			r1: o,
			c1: s,
			r2: i,
			c2: a
		}, _ = (e, t) => {
			let n = this.sheet(r);
			if (!n) return;
			n.ignoredErrors = t, l && this._fixedArrayIndexes.delete(n);
			let o = this._cellBoundsCache.get(n.id);
			o &&= { ...o };
			for (let { key: t, cell: r } of e) {
				if (r ? n.cells.set(t, ag(r)) : n.cells.delete(t), !o) continue;
				let { r: e, c: i } = P(t);
				r && (r.v != null || r.f != null) ? (e > o.r2 && (o.r2 = e), i > o.c2 && (o.c2 = i)) : (e === o.r2 || i === o.c2) && (o = null);
			}
			if (this._growTo(n, i + 1, a + 1), e.some(({ cell: e }) => e?.externalResult && !e.externalResult.context)) {
				this._invalidate();
				for (let { key: t, cell: r } of e) if (r?.externalResult && !r.externalResult.context) {
					let { r: e, c: i } = P(t), a = this._externalCallerContext(n, e, i, r.f);
					r.externalResult.context = a, n.cells.get(t).externalResult.context = { ...a };
				}
			}
			this._changed("cells", n.id, {
				box: g,
				formula: c
			}), o && this._cellBoundsCache.set(n.id, o);
		};
		if (this._groupRecorder?.sheetId === r) for (let e = 0; e < u.length; e++) this._groupRecorder.writes.push({
			key: u[e].key,
			prev: u[e].cell,
			next: d[e].cell
		});
		return _(d, h), Dh(this, e, u, d, n, g), this._push({
			label: n,
			undo: () => _(u, p),
			redo: () => _(d, h),
			snapshotCells: u.length + d.length + (p === h ? 0 : p.length + h.length)
		}), m && this._announce("truncated", r, {
			...m,
			max: M
		}), d.length;
	}
	formulasToValues(e, t) {
		if (this.arrayEditBlocked(e, t, { whole: !0 })) return 0;
		let { entries: n, count: r } = this.formulaValueSnapshot(e, [t]);
		return !n.length || !this.setCells(e, n, "Replace formulas with values") ? 0 : r;
	}
	formulaValueSnapshot(e, t, { includeErrors: n = !1, includeLinks: r = !1 } = {}) {
		let i = this.sheet(e), a = [];
		if (!i) return {
			entries: a,
			count: 0
		};
		let o = /* @__PURE__ */ new Set(), s = 0, c = (e, t) => {
			let n = {
				...e,
				v: t ?? null,
				f: null
			};
			return delete n.structured, delete n.array, n;
		};
		for (let l of t) {
			let { r1: t, c1: u, r2: d, c2: f } = N(l);
			for (let l = t; l <= Math.min(d, i.rows - 1); l++) for (let t = u; t <= Math.min(f, i.cols - 1); t++) {
				let u = z(l, t), d = i.cells.get(u);
				if (!d || d.f == null || o.has(u) || !r && this.linkAt(e, l, t)) continue;
				let f = vt(this._compute(i, l, t));
				if (!n && H(f)) continue;
				let p = this.spillRangeAt(e, l, t);
				if (p) {
					let r = !d.array && d.s ? Object.fromEntries(Object.entries(d.s).filter(([e, t]) => [
						"fmt",
						"dec",
						"cur",
						"dateStyle",
						"group",
						"code"
					].includes(e) && t != null)) : null;
					for (let s = p.r1; s <= Math.min(p.r2, i.rows - 1); s++) for (let u = p.c1; u <= Math.min(p.c2, i.cols - 1); u++) {
						let p = z(s, u);
						if (o.has(p)) continue;
						o.add(p);
						let m = s === l && u === t ? f : this.spillAt(e, s, u)?.value, h = i.cells.get(p) || {}, g = s === l && u === t ? d : {
							...h,
							s: h.s || (r && Object.keys(r).length ? r : void 0)
						};
						a.push({
							r: s,
							c: u,
							cell: c(g, !d.array && !n && H(m) ? null : m)
						});
					}
				} else o.add(u), a.push({
					r: l,
					c: t,
					cell: c(d, f)
				});
				s++;
			}
		}
		return {
			entries: a,
			count: s
		};
	}
	_wholeLines(e, { r1: t, c1: n, r2: r, c2: i }, a = null) {
		if (a || e.protected || e.protectedRanges.some(({ range: e }) => e.r1 <= r && e.r2 >= t && e.c1 <= i && e.c2 >= n)) return null;
		let o = t === 0 && r > t && r >= e.rows - 1 ? "col" : n === 0 && i > n && i >= e.cols - 1 ? "row" : null;
		if (!o) return null;
		let s = o === "col" ? n : t, c = Math.min(o === "col" ? i : r, o === "col" ? Ie : je);
		if (c < s || c - s + 1 > Jh) return null;
		let l = [];
		for (let e = s; e <= c; e++) l.push(e);
		return {
			axis: o,
			indices: l
		};
	}
	_setLineStyles(e, t, n, r, i) {
		let a = e.id, o = t === "col" ? "colStyles" : "rowStyles", s = [], c = [];
		for (let t of n) {
			let n = e[o].get(t), i = r === null ? void 0 : Ag(n, r, this.defaultStyle(e));
			e_(n ?? null, i ?? null) || (s.push([t, n]), c.push([t, i]));
		}
		if (!c.length) return 0;
		let l = (e) => {
			let t = this.sheet(a);
			if (t) {
				for (let [n, r] of e) r ? t[o].set(n, pe(r)) : t[o].delete(n);
				this._changed("cells", t.id);
			}
		};
		return l(c), this._push({
			label: i,
			undo: () => l(s),
			redo: () => l(c)
		}), c.length;
	}
	_setStyleResets(e, t, n) {
		let r = e.styleResets;
		if (r === t || !r.length && !t.length) return;
		let i = Tf(t);
		if (e_(r, i)) return;
		let a = (t) => {
			let n = this.sheet(e.id);
			n && (n.styleResets = t, this._changed("cells", n.id));
		};
		a(i), this._push({
			label: n,
			undo: () => a(r),
			redo: () => a(i),
			snapshotCells: r.length + i.length
		});
	}
	applyStyle(e, t, n, { skipRow: r = null } = {}) {
		n = f(Dg(n));
		let i = this.sheet(e);
		if (!i) return;
		let { r1: a, c1: o, r2: s, c2: c } = N(t), l = Math.min(s, i.rows - 1), u = Math.min(c, i.cols - 1), d = [], p = this._wholeLines(i, {
			r1: a,
			c1: o,
			r2: s,
			c2: c
		}, r), m = Object.entries(n), h = !p && m.some(([e, t]) => Mg(e, t)), g = m.some(([e]) => jg(e)), _ = g && m.some(([e, t]) => jg(e) && Mg(e, t)), v = (t, r, a) => {
			let o = h ? this._lineStyle(i, t, r) : null;
			if (_ && (!a || a.v == null && a.f == null)) {
				let n = this.spillAt(e, t, r)?.style;
				n && (o = {
					...o,
					...n
				});
			}
			d.push({
				r: t,
				c: r,
				cell: {
					...a,
					v: a?.v ?? null,
					f: a?.f ?? null,
					...a?.richText ? { richText: Md(a.richText, kd(a.richText), n) } : {},
					s: Ag(a?.s, n, o)
				}
			});
		};
		if (!p && (l - a + 1) * (u - o + 1) <= Jh) {
			for (let e = a; e <= l; e++) if (!r?.(e)) for (let t = o; t <= u; t++) v(e, t, i.cells.get(z(e, t)));
		} else {
			let t = /* @__PURE__ */ new Set(), n = Infinity, s = Infinity, c = -1, d = -1;
			for (let [e, f] of i.cells) {
				let { r: i, c: p } = P(e);
				i < a || i > l || p < o || p > u || r?.(i) || (v(i, p, f), t.add(e), i < n && (n = i), i > c && (c = i), p < s && (s = p), p > d && (d = p));
			}
			if (g || !p) for (let { r: n, c: i } of this.spillEntries(e, {
				r1: a,
				c1: o,
				r2: l,
				c2: u
			})) {
				let e = z(n, i);
				n < a || n > l || i < o || i > u || r?.(n) || t.has(e) || (v(n, i, null), t.add(e));
			}
			let f = c < 0 ? a : n, m = c < 0 ? o : s, h = Math.min(l, (c < 0 ? a - 1 : c) + 100), _ = Math.min(u, (c < 0 ? o - 1 : d) + 26);
			if ((h - f + 1) * (_ - m + 1) <= Jh) {
				for (let e = f; e <= h; e++) if (!r?.(e)) for (let n = m; n <= _; n++) t.has(z(e, n)) || v(e, n, null);
			}
		}
		if (!p) {
			this.setCellsWithTableHeaders(e, d, "Format", {
				r1: a,
				c1: o,
				r2: l,
				c2: u
			});
			return;
		}
		this.transaction("Format", () => {
			this._setLineStyles(i, p.axis, p.indices, n, "Format");
			let t = p.axis === "col" ? {
				..._n,
				c1: o,
				c2: c
			} : {
				..._n,
				r1: a,
				r2: s
			};
			this._setStyleResets(i, wf(i.styleResets, t, Object.keys(n)), "Format"), this.setCellsWithTableHeaders(e, d, "Format", {
				r1: a,
				c1: o,
				r2: l,
				c2: u
			});
		});
	}
	setCellsWithTableHeaders(e, t, n = "Edit", r = null, i = {}) {
		let a = this.sheet(e);
		if (!a || !t.length) return 0;
		if (!a.tables.length) return this.setCells(e, t, n, i);
		if (!r) {
			r = {
				r1: Infinity,
				c1: Infinity,
				r2: -Infinity,
				c2: -Infinity
			};
			for (let { r: e, c: n } of t) r.r1 = Math.min(r.r1, e), r.r2 = Math.max(r.r2, e), r.c1 = Math.min(r.c1, n), r.c2 = Math.max(r.c2, n);
		}
		let { r1: o, c1: s, r2: c, c2: l } = r, u = a.tables.filter((e) => e.headerRow !== !1 && e.range.r1 >= o && e.range.r1 <= c && e.range.c1 <= l && e.range.c2 >= s).map((e) => ({
			table: e,
			names: this.tableColumns(a.id, e)
		}));
		if (!u.length) return this.setCells(a.id, t, n, i);
		let d = new Set(t.filter(({ r: t, c: n, cell: r }) => r?.f != null && r.f !== this.getCell(e, t, n)?.f).map(({ r: e, c: t }) => z(e, t))), f = 0;
		return this.transaction(n, () => {
			if (f = this.setCells(a.id, t, n, i), !f) return;
			let r = u.map(({ table: e, names: n }) => {
				let r = new Set(t.filter(({ r: t, c: n }) => t === e.range.r1 && n >= e.range.c1 && n <= e.range.c2).map(({ c: t }) => t - e.range.c1)), i = this._uniqueTableHeaders(a, e, r);
				return {
					table: e,
					names: w(n, i)
				};
			}).filter(({ names: e }) => e.size);
			r.length && (this._rewriteFormulas((t, n, i, a, o) => {
				if (!o && n.id === e && d.has(z(i, a))) return t;
				let s = this.tableAt(n.id, i, a)?.name || null;
				for (let { table: e, names: n } of r) t = ue(t, e.name, n, s);
				return t;
			}, n), this._rewriteColumnRuleReferences(a, r, n), this._rewriteNamedFormulas((e) => {
				for (let { table: t, names: n } of r) e = ue(e, t.name, n, null);
				return e;
			}, n));
		}), f;
	}
	_uniqueTableHeaders(e, t, n) {
		let r = this.tableColumns(e.id, t);
		if (!n.size) return r;
		let i = new Set(r.filter((e, t) => !n.has(t)).map((e) => e.toLowerCase())), a = [];
		for (let o of [...n].sort((e, t) => e - t)) {
			let n = t.range.r1, s = t.range.c1 + o, c = e.cells.get(z(n, s)), l = null;
			if ((c?.f != null || c?.v != null && typeof c.v != "string") && (l = {
				...c,
				v: this.getDisplay(e.id, n, s) || null,
				f: null
			}, c = l), i.has(r[o].toLowerCase())) {
				let e;
				if (c?.v == null) e = this._freeColumnName([...i], o);
				else {
					let t = 2;
					do
						e = `${r[o]}${t++}`;
					while (i.has(e.toLowerCase()));
				}
				r[o] = e, l = {
					...c,
					v: e,
					f: null
				};
			}
			i.add(r[o].toLowerCase()), l && a.push({
				r: n,
				c: s,
				cell: l
			});
		}
		return a.length && this.setCells(e.id, a, "Rename column"), r;
	}
	_clearBorders(e, t, n) {
		if (this._gridLocked(e)) return;
		let { r1: r, c1: i, r2: a, c2: o } = t, s = U(_n, n?.wholeSheet ? _n : n?.axis === "col" ? {
			..._n,
			c1: i,
			c2: o
		} : n?.axis === "row" ? {
			..._n,
			r1: r,
			r2: a
		} : t);
		if (!s) return;
		let c = e.protectedRanges.find(({ range: e }) => U(e, s));
		if (c) {
			this._emit("protected", e.id, c);
			return;
		}
		let l = [], u = (e, t, n) => {
			if (!n || !_.some((e) => Object.hasOwn(n.s || {}, e))) return;
			let r = { ...n.s };
			for (let e of _) delete r[e];
			l.push({
				r: e,
				c: t,
				cell: {
					...n,
					s: Object.keys(r).length ? r : void 0
				}
			});
		};
		if ((s.r2 - s.r1 + 1) * (s.c2 - s.c1 + 1) < e.cells.size) for (let t = s.r1; t <= s.r2; t++) for (let n = s.c1; n <= s.c2; n++) u(t, n, e.cells.get(z(t, n)));
		else for (let [t, n] of e.cells) {
			let { r: e, c: r } = P(t);
			e >= s.r1 && e <= s.r2 && r >= s.c1 && r <= s.c2 && u(e, r, n);
		}
		this.transaction("Borders", () => {
			let t = Object.fromEntries(_.map((e) => [e, null]));
			for (let r of n?.wholeSheet ? ["col", "row"] : n ? [n.axis] : []) {
				let n = r === "col" ? e.colStyles : e.rowStyles, i = r === "col" ? s.c1 : s.r1, a = r === "col" ? s.c2 : s.r2;
				this._setLineStyles(e, r, [...n.keys()].filter((e) => e >= i && e <= a), t, "Borders");
			}
			let r = /* @__PURE__ */ new Set(), i = (e) => {
				for (let t of _) e?.[t] != null && e[t] !== !1 && r.add(t);
			}, a = (e, t, n) => {
				if (n - t + 1 < e.size) for (let r = t; r <= n; r++) i(e.get(r));
				else for (let [r, a] of e) r >= t && r <= n && i(a);
			};
			a(e.colStyles, s.c1, s.c2), a(e.rowStyles, s.r1, s.r2);
			let o = wf(e.styleResets, s, _);
			this._setStyleResets(e, r.size ? [...o, {
				range: s,
				keys: [...r]
			}] : o, "Borders"), this.setCells(e.id, l, "Borders");
		});
	}
	_restyleBorders(e, t, n, r) {
		if (n.color === void 0 && n.style === void 0 || this._gridLocked(e)) return;
		let i = r?.wholeSheet, a = U(_n, i ? _n : r?.axis === "col" ? {
			..._n,
			c1: t.c1,
			c2: t.c2
		} : r?.axis === "row" ? {
			..._n,
			r1: t.r1,
			r2: t.r2
		} : t);
		if (!a) return;
		let o = e.protectedRanges.find(({ range: e }) => U(e, a));
		if (o) {
			this._emit("protected", e.id, o);
			return;
		}
		let s = {
			...e,
			...r ? {
				colStyles: new Map(e.colStyles),
				rowStyles: new Map(e.rowStyles)
			} : {}
		}, c = (e, t) => this._lineStyle(s, e, t), l = [], u = (e, t, r) => {
			if (!r) return;
			let i = c(e, t), a = {
				...i,
				...r.s
			};
			if (!(a.bt || a.bb || a.bl || a.br)) return;
			let o = sd(a, n), s = _.every((e) => i?.[e] == null) && [
				"bt",
				"bb",
				"bl",
				"br"
			].every((e) => !r.s?.[`${e}Border`]), u = s ? { ...r.s } : {
				...r.s,
				...o
			};
			n.color !== void 0 && (s && !n.color ? delete u.bc : u.bc = n.color || null), n.style !== void 0 && (s && (!n.style || n.style === "thin") ? delete u.bs : u.bs = n.style || "thin"), l.push({
				r: e,
				c: t,
				cell: {
					...r,
					s: u
				},
				border: o
			});
		};
		if ((a.r2 - a.r1 + 1) * (a.c2 - a.c1 + 1) < e.cells.size) for (let t = a.r1; t <= a.r2; t++) for (let n = a.c1; n <= a.c2; n++) u(t, n, e.cells.get(z(t, n)));
		else for (let [t, n] of e.cells) {
			let { r: e, c: r } = P(t);
			e >= a.r1 && e <= a.r2 && r >= a.c1 && r <= a.c2 && u(e, r, n);
		}
		this.transaction("Borders", () => {
			let t = {
				...n.color === void 0 ? {} : { bc: n.color },
				...n.style === void 0 ? {} : { bs: n.style }
			};
			for (let n of i ? ["col", "row"] : r ? [r.axis] : []) {
				let r = n === "col" ? s.colStyles : s.rowStyles, i = n === "col" ? a.c1 : a.r1, o = n === "col" ? a.c2 : a.r2, c = [...r].filter(([e, t]) => e >= i && e <= o && (t.bt || t.bb || t.bl || t.br)).map(([e]) => e);
				this._setLineStyles(e, n, c, t, "Borders");
			}
			let o = [...fd(s, a, c, (t, n) => this._lineStyle(e, t, n), n)];
			this._setStyleResets(e, Df(e.styleResets, o), "Borders"), this.setCells(e.id, l.filter(({ r: t, c: n, border: r }) => !e_(r, sd({
				...this._lineStyle(e, t, n),
				...e.cells.get(z(t, n))?.s
			}))), "Borders");
		});
	}
	*inheritedBorderRegions(e, t) {
		let n = this.sheet(e), r = U(_n, t);
		!n || !r || (yield* dd(n, r, (e, t) => this._lineStyle(n, e, t), () => null, (e) => e?.bt || e?.bb || e?.bl || e?.br ? sd(e) : null));
	}
	_paintSparseBorders(e, t, n, r, i) {
		if (this._gridLocked(e)) return;
		let a = i?.wholeSheet, o = a || i?.axis === "col", s = a || i?.axis === "row", c = U(_n, {
			...t,
			...o ? {
				r1: _n.r1,
				r2: _n.r2
			} : {},
			...s ? {
				c1: _n.c1,
				c2: _n.c2
			} : {}
		});
		if (!c) return;
		let l = e.protectedRanges.find(({ range: e }) => {
			let t = U(e, c);
			return t ? ![
				"top",
				"bottom",
				"left",
				"right"
			].includes(n) || [t.r1, t.r2].some((e) => [t.c1, t.c2].some((t) => pd(n, c, e, t, {
				wholeCols: o,
				wholeRows: s
			}).length)) : !1;
		});
		if (l) {
			this._emit("protected", e.id, l);
			return;
		}
		let u = {
			...e,
			...i ? {
				colStyles: new Map(e.colStyles),
				rowStyles: new Map(e.rowStyles)
			} : {}
		}, d = (e, t) => this._lineStyle(u, e, t), f = (e, t, i) => gd(e, c, t, i, n, r, {
			wholeCols: o,
			wholeRows: s
		}), p = [];
		for (let [t, n] of e.cells) {
			let { r: e, c: r } = P(t);
			if (e < c.r1 || e > c.r2 || r < c.c1 || r > c.c2) continue;
			let i = f({
				...d(e, r),
				...n.s
			}, e, r);
			i && p.push({
				r: e,
				c: r,
				cell: {
					...n,
					s: {
						...n.s,
						...i
					}
				},
				border: i
			});
		}
		this.transaction("Borders", () => {
			for (let t of a ? ["col", "row"] : i ? [i.axis] : []) {
				let i = t === "col" ? u.colStyles : u.rowStyles, l = /* @__PURE__ */ new Map(), d = t === "col" ? c.c1 : c.r1, f = t === "col" ? c.c2 : c.r2, p = a && t === "row" ? [...i.keys()] : Array.from({ length: f - d + 1 }, (e, t) => d + t);
				for (let e of p) {
					let a = hd(i.get(e), c, t === "col" ? c.r1 : e, t === "col" ? e : Math.min(c.c1 + 1, c.c2), n, r, {
						wholeCols: o,
						wholeRows: s
					});
					if ((r.perSide || r.remove) && a && e_(md(a), md(i.get(e)))) continue;
					let u = a && {
						...Object.fromEntries(Object.keys(i.get(e) || {}).filter((e) => _.includes(e) && !Object.hasOwn(a, e)).map((e) => [e, null])),
						...a
					};
					if (!u || !r.remove && ![
						"bt",
						"bb",
						"bl",
						"br"
					].some((e) => u[e])) continue;
					let d = JSON.stringify(u);
					l.has(d) || l.set(d, {
						patch: u,
						indices: []
					}), l.get(d).indices.push(e);
				}
				for (let { patch: n, indices: r } of l.values()) this._setLineStyles(e, t, r, n, "Borders");
			}
			let t = [...dd(u, c, d, (t, n) => this._lineStyle(e, t, n), f, {
				rows: [c.r1 + 1, c.r2],
				cols: [c.c1 + 1, c.c2]
			}, md)];
			this._setStyleResets(e, Df(e.styleResets, t), "Borders");
			let l = p.filter(({ r: t, c: n, border: r }) => !e_(md(r), md({
				...this._lineStyle(e, t, n),
				...e.cells.get(z(t, n))?.s
			})));
			this._mirrorMergeBorders(e, c, l, r.perSide || r.remove ? {} : r), this.setCells(e.id, l, "Borders");
		});
	}
	applyBorders(e, t, n, { color: r = void 0, style: i = void 0, scope: a = t.scope, perSide: o = !1, remove: s = !1 } = {}) {
		let c = this.sheet(e);
		if (!c) return;
		let { r1: l, c1: u, r2: d, c2: f } = N(t), p = Math.min(d, c.rows - 1), m = Math.min(f, c.cols - 1);
		if (p < l || m < u) return;
		let h = {
			r1: l,
			c1: u,
			r2: p,
			c2: m
		}, g = [
			"columns",
			"rows",
			"sheet"
		].includes(a) ? {
			axis: a === "rows" ? "row" : "col",
			wholeSheet: a === "sheet"
		} : null;
		if (n === "none") {
			this._clearBorders(c, h, g);
			return;
		}
		if (n === "restyle") {
			this._restyleBorders(c, h, {
				color: r,
				style: i
			}, g);
			return;
		}
		if (![
			"all",
			"outer",
			"inner",
			"horizontal",
			"vertical",
			"top",
			"bottom",
			"left",
			"right"
		].includes(n)) return;
		if (o || s || g || (p - l + 1) * (m - u + 1) > Jh) {
			this._paintSparseBorders(c, h, n, {
				color: r,
				style: i,
				perSide: o,
				remove: s
			}, g);
			return;
		}
		let v = [];
		for (let e = l; e <= p; e++) for (let t = u; t <= m; t++) {
			let a = c.cells.get(z(e, t)), o = this._lineStyle(c, e, t), s = {
				...Object.fromEntries(_.filter((e) => o && Object.hasOwn(o, e)).map((e) => [e, o[e]])),
				...a?.s
			}, d = {
				bt: e === l,
				bb: e === p,
				bl: t === u,
				br: t === m
			}, f = (e, t) => {
				t ? s[e] = !0 : (delete s[e], delete s[`${e}Border`]);
			};
			if (n === "all") f("bt", !0), f("bb", !0), f("bl", !0), f("br", !0);
			else if (n === "outer") for (let e of [
				"bt",
				"bb",
				"bl",
				"br"
			]) d[e] && f(e, !0);
			else if (n === "inner") d.bt || f("bt", !0), d.bb || f("bb", !0), d.bl || f("bl", !0), d.br || f("br", !0);
			else if (n === "horizontal") d.bt || f("bt", !0), d.bb || f("bb", !0);
			else if (n === "vertical") d.bl || f("bl", !0), d.br || f("br", !0);
			else if (n === "top" && d.bt) f("bt", !0);
			else if (n === "bottom" && d.bb) f("bb", !0);
			else if (n === "left" && d.bl) f("bl", !0);
			else if (n === "right" && d.br) f("br", !0);
			else continue;
			if (s.bt || s.bb || s.bl || s.br) {
				r !== void 0 && (r ? s.bc = r : o?.bc == null ? delete s.bc : s.bc = null), i !== void 0 && (i && i !== "thin" ? s.bs = i : o?.bs == null ? delete s.bs : s.bs = "thin");
				for (let e of [
					"bt",
					"bb",
					"bl",
					"br"
				]) s[`${e}Border`] && (s[`${e}Border`] = {
					...s[`${e}Border`],
					...r === void 0 ? {} : { bc: r || null },
					...i === void 0 ? {} : { bs: i || "thin" }
				});
			} else continue;
			v.push({
				r: e,
				c: t,
				cell: {
					...a,
					v: a?.v ?? null,
					f: a?.f ?? null,
					s: Object.keys(s).length ? s : void 0
				}
			});
		}
		this._mirrorMergeBorders(c, {
			r1: l,
			c1: u,
			r2: p,
			c2: m
		}, v, {
			color: r,
			style: i
		}), this.setCells(e, v, "Borders");
	}
	_mirrorMergeBorders(e, t, n, { color: r, style: i }) {
		let a = new Map(n.map((e) => [z(e.r, e.c), e])), o = (t, n) => ({
			...this._lineStyle(e, t, n),
			...a.has(z(t, n)) ? a.get(z(t, n)).cell.s : e.cells.get(z(t, n))?.s
		});
		for (let s of this.mergesIn(e.id, t)) {
			if (s.r1 < t.r1 || s.c1 < t.c1) continue;
			let c = z(s.r1, s.c1), l = a.get(c);
			if (!l) {
				let t = e.cells.get(c);
				l = {
					r: s.r1,
					c: s.c1,
					cell: {
						...t,
						v: t?.v ?? null,
						f: t?.f ?? null,
						s: t?.s ? { ...t.s } : void 0
					}
				}, n.push(l), a.set(c, l);
			}
			let u = this._lineStyle(e, s.r1, s.c1), d = o(s.r1, s.c1), f = {
				...Object.fromEntries(_.filter((e) => Object.hasOwn(d, e)).map((e) => [e, d[e]])),
				...l.cell.s
			}, p = o(s.r2, s.c1), m = o(s.r1, s.c2);
			if (s.r2 > s.r1 && (p.bb ? f.bb = !0 : delete f.bb), s.c2 > s.c1 && (m.br ? f.br = !0 : delete f.br), s.r2 > s.r1 && p.bbBorder && (f.bbBorder = { ...p.bbBorder }), s.c2 > s.c1 && m.brBorder && (f.brBorder = { ...m.brBorder }), f.bt || f.bb || f.bl || f.br) {
				let e = s.r2 > s.r1 && p.bb ? p : m;
				r === void 0 ? f.bc == null && e.bc && (f.bc = e.bc) : r ? f.bc = r : u?.bc == null ? delete f.bc : f.bc = null, i === void 0 ? f.bs == null && e.bs && (f.bs = e.bs) : i && i !== "thin" ? f.bs = i : u?.bs == null ? delete f.bs : f.bs = "thin";
			} else delete f.bc, delete f.bs;
			l.cell.s = Object.keys(f).length ? f : void 0;
		}
	}
	toggleStyle(e, t, n, r) {
		let i = !this.styleAt(e, r.r, r.c)?.[n];
		this.applyStyle(e, t, { [n]: i ? !0 : null });
	}
	clearRange(e, t, n = {}) {
		let r = this.sheet(e);
		if (!r) return;
		let i = N(t), a = n.contents === !1 ? {
			removed: [],
			conflict: null
		} : Lt(this.nativePivots, e, i, n.skipRow);
		if (a.conflict) {
			let { pivot: t, range: n, reason: r } = a.conflict;
			this._emit("pivot-edit", e, {
				name: t.name,
				range: n,
				reason: r
			});
			return;
		}
		if (!a.removed.length) return this._clearRange(e, i, n);
		if (!(this._gridLocked(r) || this.arrayEditBlocked(e, i, {
			whole: !0,
			skipRow: n.skipRow
		}))) {
			for (let t of r.protectedRanges) {
				let r = U(t.range, i);
				if (r) {
					for (let i = r.r1; i <= r.r2; i++) if (!n.skipRow?.(i)) {
						this._emit("protected", e, t);
						return;
					}
				}
			}
			this.transaction("Clear", () => {
				this._removeNativePivots(a.removed, "Clear"), this._clearRange(e, i, n);
			});
		}
	}
	_clearRange(e, t, { contents: n = !0, styles: r = !1, skipRow: i = null } = {}) {
		let a = this.sheet(e);
		if (!a) return;
		let { r1: o, c1: s, r2: c, c2: l } = N(t), u = {
			r1: o,
			c1: s,
			r2: c,
			c2: l
		};
		if (n && this.arrayEditBlocked(e, u, {
			whole: !0,
			skipRow: i
		})) return;
		if (r) {
			if (this._gridLocked(a)) return;
			let e = a.protectedRanges.find(({ range: e }) => {
				let t = U(e, {
					r1: o,
					c1: s,
					r2: c,
					c2: l
				});
				if (!t) return !1;
				if (!i) return !0;
				for (let e = t.r1; e <= t.r2; e++) if (!i(e)) return !0;
				return !1;
			});
			if (e) {
				this._emit("protected", a.id, e);
				return;
			}
		}
		let d = [], f = (e, t, i) => {
			n && r ? d.push({
				r: e,
				c: t,
				cell: null
			}) : n ? d.push({
				r: e,
				c: t,
				cell: {
					v: null,
					f: null,
					s: i.s
				}
			}) : d.push({
				r: e,
				c: t,
				cell: {
					...i,
					v: i.v,
					f: i.f,
					richText: void 0,
					s: i.s?.nolink ? { nolink: !0 } : void 0
				}
			});
		};
		if ((c - o + 1) * (l - s + 1) < a.cells.size) {
			for (let e = o; e <= c; e++) if (!i?.(e)) for (let t = s; t <= l; t++) {
				let n = a.cells.get(z(e, t));
				n && f(e, t, n);
			}
		} else for (let [e, t] of a.cells) {
			let { r: n, c: r } = P(e);
			n < o || n > c || r < s || r > l || i?.(n) || f(n, r, t);
		}
		let p = r ? this._wholeLines(a, {
			r1: o,
			c1: s,
			r2: c,
			c2: l
		}, i) : null, m = n ? { arrayRange: u } : {};
		if (!r) {
			this.setCellsWithTableHeaders(e, d, "Clear", u, m);
			return;
		}
		this.transaction("Clear", () => {
			p && this._setLineStyles(a, p.axis, p.indices, null, "Clear");
			let t = p && o === 0 && s === 0 && c >= a.rows - 1 && l >= a.cols - 1;
			if (t) {
				let e = p.axis === "col" ? "row" : "col", t = e === "row" ? a.rowStyles : a.colStyles;
				this._setLineStyles(a, e, [...t.keys()], null, "Clear");
			}
			let n = U(_n, p?.wholeSheet ? _n : p?.axis === "col" ? {
				..._n,
				c1: s,
				c2: l
			} : p?.axis === "row" ? {
				..._n,
				r1: o,
				r2: c
			} : {
				r1: o,
				c1: s,
				r2: c,
				c2: l
			});
			if (t) this._setStyleResets(a, [], "Clear");
			else if (n) {
				let e = /* @__PURE__ */ new Set();
				for (let [t, r] of a.colStyles) if (t >= n.c1 && t <= n.c2) for (let t of Object.keys(r)) e.add(t);
				for (let [t, r] of a.rowStyles) if (t >= n.r1 && t <= n.r2 && !i?.(t)) for (let t of Object.keys(r)) e.add(t);
				let t = wf(a.styleResets, n, null, i), r = e.size ? fn(n, i ? (e) => !i(e) : null).map((t) => ({
					range: t,
					keys: [...e]
				})) : [];
				this._setStyleResets(a, [...t, ...r], "Clear");
			}
			this.setCellsWithTableHeaders(e, d, "Clear", u, m);
		});
	}
	_copiedCell(e, t, n, r = e.cells.get(z(t, n))) {
		let i = this._lineStyle(e, t, n);
		if (!i) return ag(r);
		let a = this.normalStyle ? {
			bold: !1,
			italic: !1,
			underline: !1,
			strike: !1,
			color: "#000000"
		} : null;
		return ag({
			...r,
			v: r?.v ?? null,
			f: r?.f ?? null,
			s: {
				...a,
				...i,
				...r?.s || {}
			}
		});
	}
	_copyCellReader(e, t, n) {
		let r, i = /* @__PURE__ */ new Map();
		return (a, o) => {
			if (!e) return null;
			let s = z(a, o), c = e.cells.get(s), l = this._fixedArrays(e).at(a, o);
			if (l) {
				i.has(l.key) || i.set(l.key, n(l));
				let t = i.get(l.key);
				if (!t.contiguous) {
					let t = this.getValue(e.id, a, o);
					return this._copiedCell(e, a, o, {
						v: t?.error ? { error: t.error } : t,
						f: null,
						s: c?.s
					});
				}
				if (a === t.r1 && o === t.c1) {
					let n = e.cells.get(l.key);
					return this._copiedCell(e, a, o, {
						v: null,
						f: F(n.f, a - l.r, o - l.c),
						array: {
							rows: t.rows,
							cols: t.cols
						},
						externalResult: n.externalResult,
						s: c?.s
					});
				}
				return this._copiedCell(e, a, o, c);
			}
			if (c?.v != null || c?.f != null || (r ??= this._ensureSpills(e), !r.cover.has(s) && !r.fixed.at(a, o))) return this._copiedCell(e, a, o, c);
			let u = this.spillAt(e.id, a, o);
			if (!u || t(u.anchor.r, u.anchor.c)) return this._copiedCell(e, a, o, c);
			let d = u.value?.error ? { error: u.value.error } : u.value;
			return this._copiedCell(e, a, o, {
				v: d,
				f: null,
				s: {
					...u.style,
					...c?.s
				}
			});
		};
	}
	copyRange(e, t) {
		let n = this.sheet(e), { r1: r, c1: i, r2: a, c2: o } = N(t);
		if (!n || this._spills.get(n.id)?.cover.size === 0 && !this._fixedArrays(n).size) {
			let e = [];
			for (let t = r; t <= a; t++) {
				let r = [];
				for (let e = i; e <= o; e++) r.push(n ? this._copiedCell(n, t, e) : null);
				e.push(r);
			}
			return e;
		}
		let s = this._copyCellReader(n, (e, t) => e >= r && e <= a && t >= i && t <= o, (e) => ({
			r1: Math.max(r, e.r1),
			c1: Math.max(i, e.c1),
			rows: Math.min(a, e.r2) - Math.max(r, e.r1) + 1,
			cols: Math.min(o, e.c2) - Math.max(i, e.c1) + 1,
			contiguous: !0
		})), c = [];
		for (let e = r; e <= a; e++) {
			let t = [];
			for (let n = i; n <= o; n++) t.push(s(e, n));
			c.push(t);
		}
		return c;
	}
	visibleIndices(e, t) {
		let { r1: n, c1: r, r2: i, c2: a } = N(t), o = [], s = [];
		for (let t = n; t <= i; t++) this.isRowHidden(e, t) || o.push(t);
		for (let t = r; t <= a; t++) this.isHidden(e, "col", t) || s.push(t);
		return {
			rows: o,
			cols: s,
			all: o.length === i - n + 1 && s.length === a - r + 1
		};
	}
	copyCells(e, t, n) {
		let r = this.sheet(e);
		if (!r || this._spills.get(r.id)?.cover.size === 0 && !this._fixedArrays(r).size) return t.map((e) => n.map((t) => r ? this._copiedCell(r, e, t) : null));
		let i = new Set(t), a = new Set(n), o = this._copyCellReader(r, (e, t) => i.has(e) && a.has(t), (e) => {
			let r = t.filter((t) => t >= e.r1 && t <= e.r2), i = n.filter((t) => t >= e.c1 && t <= e.c2);
			return {
				r1: r[0],
				c1: i[0],
				rows: r.length,
				cols: i.length,
				contiguous: r.every((e, t) => e === r[0] + t) && i.every((e, t) => e === i[0] + t)
			};
		});
		return t.map((e) => n.map((t) => o(e, t)));
	}
	copyValidations(e, t, n) {
		return xu(this.sheet(e)?.validations || [], t, n);
	}
	createNativeSparklines(e, { source: t = "", location: n = "", type: r = "line", orientation: i = "auto" } = {}) {
		let a = this.sheet(e), o = (e, t) => ({
			field: e,
			message: t
		});
		if (!a) return o("location", "Choose a worksheet destination.");
		if (!Ql.type.includes(r)) return o("type", "Choose a sparkline type.");
		if (![
			"auto",
			"rows",
			"columns"
		].includes(i)) return o("orientation", "Choose rows or columns.");
		let s = (e) => {
			try {
				return be(String(e).trim().replace(/^=/, ""));
			} catch {
				return [];
			}
		}, c = s(n);
		if (c.length !== 1 || c[0].type !== "ref" || c[0].sheetEnd || c[0].spill || c[0].sheet && !R(c[0].sheet, a.name)) return o("location", "Choose a cell range on this worksheet.");
		let l = B(c[0].text);
		if (!l || !["cell", "range"].includes(l.kind)) return o("location", "Choose a bounded cell range.");
		let u = this.mergeAt(e, l.r1, l.c1);
		if (u && [
			"r1",
			"r2",
			"c1",
			"c2"
		].every((e) => u[e] === l[e]) && (l = {
			...l,
			r2: l.r1,
			c2: l.c1
		}), l.r1 !== l.r2 && l.c1 !== l.c2) return o("location", "Choose a single row or column of destination cells.");
		if (l.r2 >= Math.max(1048576, a.rows) || l.c2 >= Math.max(16384, a.cols)) return o("location", "The destination exceeds the worksheet size limit.");
		let d = String(t).trim().replace(/^=/, ""), f = s(d), p = Kl(this, e, d, {
			r: l.r1,
			c: l.c1
		}), m = p && this.sheetByName(p.sheet);
		if (!p || p.sheetEnd || !m || m.kind === "chart") return o("source", "Choose an available data range or range name.");
		let h = Math.max(l.r2 - l.r1, l.c2 - l.c1) + 1, g = p.r2 - p.r1 + 1, _ = p.c2 - p.c1 + 1, v = i === "rows";
		if (i === "auto" && (v = g === h && (_ !== h || l.r1 !== l.r2)), (v ? g : _) !== h) return o("source", "The number of data rows or columns must match the destination cells.");
		if (h > 1 && (f[0]?.type !== "ref" || f[0]?.spill)) return o("source", "Use a direct data range for multiple sparklines, or one destination for a named vector.");
		let y = [];
		for (let t = 0; t < h; t++) {
			let n = l.r1 + (l.r1 === l.r2 ? 0 : t), r = l.c1 + (l.c1 === l.c2 ? 0 : t), i = this.mergeAt(e, n, r);
			if (i && (i.r1 !== n || i.c1 !== r)) return o("location", "A destination is inside a merged cell. Choose its top-left cell.");
			y.push({
				ref: Se(n, r),
				formula: h === 1 ? d : Oe({
					...p,
					kind: "range",
					...v ? {
						r1: p.r1 + t,
						r2: p.r1 + t
					} : {
						c1: p.c1 + t,
						c2: p.c1 + t
					},
					sheet: f[0].sheet
				})
			});
		}
		let b = new Set(a.sparklineGroups.flatMap((e) => e.sparklines.map((e) => e.ref)));
		if (y.some((e) => b.has(e.ref))) return o("location", "A destination already contains a sparkline. Clear it or choose another cell.");
		if (this._gridLocked(a) || this.lockedIn(e, l)) return o("location", "A destination is protected.");
		let x = ou([{
			type: r,
			colorSeries: { theme: 4 },
			uid: `{${crypto.randomUUID().toUpperCase()}}`,
			sparklines: y
		}])[0];
		return this._growTo(a, l.r2 + 1, l.c2 + 1), this._writeRuleFormulaUpdates(a, { sparklineGroups: [...a.sparklineGroups, x] }, "Insert sparklines"), null;
	}
	updateNativeSparkline(e, t, { settings: n = {}, formula: r, expectedGroupUid: i } = {}) {
		let a = this.sheet(e), o = a?.sparklineGroups.find((e) => e.sparklines.some((e) => e.ref === t));
		if (!o) return "Select a cell containing a sparkline.";
		if (i != null && o.uid !== i) return "This sparkline group changed. Reopen its settings.";
		let s = /* @__PURE__ */ new Set([
			...Xl,
			...Zl,
			...Object.keys(Ql),
			"lineWeight",
			"manualMin",
			"manualMax",
			"dateFormula"
		]), c = { ...o };
		for (let [e, t] of Object.entries(n)) {
			if (!s.has(e)) return "Unknown sparkline setting.";
			t == null ? delete c[e] : c[e] = t;
		}
		c.sparklines = o.sparklines.map((e) => {
			if (e.ref !== t || r === void 0) return e;
			let n = { ...e };
			return r == null || r === "" ? delete n.formula : n.formula = r, n;
		});
		let l;
		try {
			[l] = ou([c]);
		} catch (e) {
			return e.message;
		}
		if (l.minAxisType === "custom" && l.maxAxisType === "custom" && l.manualMin > l.manualMax) return "Maximum must be at least the minimum.";
		if (e_(o, l)) return null;
		let u = !e_({
			...o,
			sparklines: []
		}, {
			...l,
			sparklines: []
		});
		return this._gridLocked(a) || (u ? o.sparklines : o.sparklines.filter((e) => e.ref === t)).some((t) => {
			let n = B(t.ref);
			return this.lockedAt(e, n.r1, n.c1);
		}) ? "A sparkline affected by this change is protected." : (this._writeRuleFormulaUpdates(a, { sparklineGroups: a.sparklineGroups.map((e) => e === o ? l : e) }, "Edit sparkline"), null);
	}
	clearNativeSparklines(e, t, { groups: n = !1, skipRow: r = null } = {}) {
		let i = this.sheet(e);
		if (!i) return 0;
		let a = t.map(N), o = (e) => {
			let t = B(e.ref);
			return !r?.(t.r1) && a.some((e) => t.r1 >= e.r1 && t.r1 <= e.r2 && t.c1 >= e.c1 && t.c1 <= e.c2);
		}, s = [], c = i.sparklineGroups.flatMap((e) => {
			let t = n && e.sparklines.some(o), r = e.sparklines.filter((e) => !t && !o(e) || (s.push(e), !1));
			return r.length === e.sparklines.length ? [e] : r.length ? [{
				...e,
				sparklines: r
			}] : [];
		});
		return s.length ? this._gridLocked(i) || s.some((t) => {
			let n = B(t.ref);
			return this.lockedAt(e, n.r1, n.c1);
		}) ? null : (this._writeRuleFormulaUpdates(i, { sparklineGroups: c }, n ? "Clear sparkline groups" : "Clear sparklines"), s.length) : 0;
	}
	regroupNativeSparklines(e, t, { ungroup: n = !1, templateRef: r = null, skipRow: i = null } = {}) {
		let a = this.sheet(e);
		if (!a) return "Select cells containing sparklines";
		let o = t.map(N), s = /* @__PURE__ */ new Map(), c = [];
		for (let e of a.sparklineGroups) {
			let t = e.sparklines.filter((e) => {
				let t = B(e.ref);
				return !i?.(t.r1) && o.some((e) => t.r1 >= e.r1 && t.r1 <= e.r2 && t.c1 >= e.c1 && t.c1 <= e.c2);
			});
			t.length && (s.set(e, new Set(t)), c.push(...t.map((t) => ({
				group: e,
				spark: t
			}))));
		}
		if (!c.length) return "Select cells containing sparklines";
		let l = c.find(({ spark: e }) => e.ref === r);
		if (!n) {
			if (c.length < 2) return "Select at least two sparklines to group";
			if (!l) return "The active sparkline must be in the selection";
			if (s.size === 1 && c.length === l.group.sparklines.length) return null;
		}
		if (!n && l.group.dateAxis && l.group.dateFormula && ql(this, e, l.group.dateFormula, c.map(({ spark: e }) => e))) return "The active sparkline’s date range must match every selected data range";
		let u = n ? c.filter(({ group: e }) => e.sparklines.length > 1) : c;
		if (!u.length) return null;
		if (this._gridLocked(a) || u.some(({ spark: t }) => {
			let n = B(t.ref);
			return this.lockedAt(e, n.r1, n.c1);
		})) return "A sparkline affected by this change is protected";
		let d = (e, t) => ou([{
			...e,
			uid: `{${crypto.randomUUID().toUpperCase()}}`,
			sparklines: t
		}])[0], f = [], p = a.sparklineGroups.flatMap((e) => {
			let t = s.get(e);
			if (!t || n && e.sparklines.length === 1) return [e];
			let r = e.sparklines.filter((e) => !t.has(e));
			if (n) for (let n of t) f.push(d(e, [n]));
			return r.length ? [{
				...e,
				sparklines: r
			}] : [];
		});
		if (!n) {
			let e = [l.spark, ...c.filter((e) => e !== l).map((e) => e.spark)];
			f.push(d(l.group, e));
		}
		return this._writeRuleFormulaUpdates(a, { sparklineGroups: [...p, ...f] }, n ? "Ungroup sparklines" : "Group sparklines"), null;
	}
	copyNativeSparklines(e, t, n) {
		return du(this.sheet(e), t, n);
	}
	copyNativePivots(e, t, n) {
		if (!this.nativePivots || !t.length || !n.length) return null;
		let r = new Map(t.map((e, t) => [e, t])), i = new Map(n.map((e, t) => [e, t])), a = [];
		for (let o of this.nativePivots.tables) {
			if (o.owner !== e) continue;
			let s = B(o.ref);
			if (!s) continue;
			let c = r.get(s.r1), l = i.get(s.c1);
			if (c == null || l == null || r.get(s.r2) - c !== s.r2 - s.r1 || i.get(s.c2) - l !== s.c2 - s.c1) continue;
			let u = !0;
			for (let e = 0; e <= s.r2 - s.r1; e++) if (t[c + e] !== s.r1 + e) {
				u = !1;
				break;
			}
			for (let e = 0; u && e <= s.c2 - s.c1; e++) if (n[l + e] !== s.c1 + e) {
				u = !1;
				break;
			}
			u && a.push({
				pivot: { ...o },
				range: {
					r1: c,
					c1: l,
					r2: c + s.r2 - s.r1,
					c2: l + s.c2 - s.c1
				}
			});
		}
		return a.length ? {
			workbook: this,
			tables: a,
			dxfs: this.nativePivots.dxfs,
			styles: this.nativePivots.styles,
			formats: this.nativePivots.formats,
			caches: this.nativePivots.caches.filter((e) => a.some((t) => t.pivot.cache === e.key))
		} : null;
	}
	_pasteNativeReports(e, t, n, r, i, a, o, s) {
		let c = this.sheet(e), l = {
			clippedRows: 0,
			clippedCols: 0
		};
		if (!c || s.workbook !== this || !this.nativePivots) return !o.checkOnly && l;
		let u = Eg(c), d = t.length, f = t[0]?.length || 0, p = this.pasteReps(d, f, a), m = [], h = (t, n = "") => (this._emit("pivot-edit", e, {
			reason: t,
			name: n
		}), !o.checkOnly && l);
		if (s.dxfs !== this.nativePivots.dxfs || s.styles !== this.nativePivots.styles || s.formats !== this.nativePivots.formats || s.caches.some((e) => !this.nativePivots.caches.some((t) => t.key === e.key && t.xml === e.xml && t.records === e.records)) || !d || !f || o.transpose || o.keepStyles || o.skipBlanks) return h("copy-layout");
		if (s.tables.length * p.rows * p.cols + this.nativePivots.tables.length > 65536) return h("copy-limit");
		let g = {
			r1: n,
			c1: r,
			r2: Math.min(u.rows - 1, n + d * p.rows - 1),
			c2: Math.min(u.cols - 1, r + f * p.cols - 1)
		}, _ = this.nativePivots.tables.find((t) => t.owner === e && B(t.ref) && U(B(t.ref), g));
		if (_) return h("overlap", _.name);
		let v = Rf(o.merges || [], d, f, n, r, p, !1, u);
		if (!v) return h("copy-layout");
		let y = zf(c.merges, v);
		if (y.error) return h("copy-layout");
		let b = (e, t) => [
			"r1",
			"r2",
			"c1",
			"c2"
		].every((n) => e[n] === t[n]);
		for (let t = 0; t < p.rows; t++) for (let i = 0; i < p.cols; i++) for (let { pivot: a, range: o } of s.tables) {
			let s = {
				r1: n + t * d + o.r1,
				r2: n + t * d + o.r2,
				c1: r + i * f + o.c1,
				c2: r + i * f + o.c2
			};
			if (s.r1 < 0 || s.c1 < 0 || s.r2 >= u.rows || s.c2 >= u.cols) return h("bounds", a.name);
			if (!this.nativePivots.caches.some((e) => e.key === a.cache)) return h("copy-layout", a.name);
			if (c.tables.some((e) => U(e.range, s))) return h("table-overlap", a.name);
			if ((y.remaining || c.merges).some((e) => U(e, s) && !v.some((t) => b(e, t)))) return h("copy-layout", a.name);
			m.push({
				pivot: { ...a },
				owner: e,
				ref: Oe(s),
				ry: t,
				rx: i
			});
		}
		if (!this.pasteCells(e, t, n, r, i, a, {
			...o,
			checkOnly: !0
		})) return !o.checkOnly && l;
		let x;
		try {
			let e = Jt(this.nativePivots, m), t = /* @__PURE__ */ new Map();
			for (let n of m) {
				let r = `${n.ry},${n.rx}`;
				t.has(r) || t.set(r, /* @__PURE__ */ new Map()), t.get(r).set(n.pivot, e.get(n.pivot));
			}
			for (let [e, n] of t) t.set(e, Ut(n));
			if (o = {
				...o,
				pivotRuleCopies: (e, n) => t.get(`${e},${n}`)
			}, x = {
				...this.nativePivots,
				tables: [...this.nativePivots.tables, ...e.values()]
			}, !Ft(x)) return h("copy-limit");
		} catch {
			return h("copy-layout");
		}
		return o.checkOnly ? !0 : this.transaction("Paste", () => {
			let s = this.pasteCells(e, t, n, r, i, a, o), c = this.nativePivots, l = (t) => {
				this.nativePivots = t, this._changed("pivots", e);
			};
			return l(x), this._push({
				label: "Paste",
				undo: () => l(c),
				redo: () => l(x)
			}), s;
		});
	}
	copyConditionalFormats(e, t, n) {
		return Lu(this.sheet(e)?.rules || [], t, n, this.sheet(e)?.name);
	}
	pasteReps(e, t, n) {
		if (!n || !e || !t) return {
			rows: 1,
			cols: 1
		};
		let r = N(n), i = r.r2 - r.r1 + 1, a = r.c2 - r.c1 + 1;
		return i % e === 0 && a % t === 0 && (i > e || a > t) ? {
			rows: i / e,
			cols: a / t
		} : {
			rows: 1,
			cols: 1
		};
	}
	pasteCells(e, t, n, r, i, a = null, { transpose: o = !1, keepStyles: s = !1, skipBlanks: c = !1, notes: l = null, merges: u = [], conditionalFormats: d = null, validations: f = null, checkOnly: p = !1, clearEntries: m = [], clearMerges: h = [], nativePivots: g = null, nativeSparklines: _ = null, pivotRuleCopies: v = null, externalWorkbooks: y = null } = {}) {
		if (g?.tables.length) return this._pasteNativeReports(e, t, n, r, i, a, {
			transpose: o,
			keepStyles: s,
			skipBlanks: c,
			notes: l,
			merges: u,
			conditionalFormats: d,
			validations: f,
			checkOnly: p,
			clearEntries: m,
			clearMerges: h,
			nativeSparklines: _,
			externalWorkbooks: y
		}, g);
		let b = this.sheet(e);
		if (!b) return !p && {
			clippedRows: 0,
			clippedCols: 0
		};
		let x = Eg(b), S = (e, t, n) => ({
			clippedRows: Math.max(0, e - x.rows),
			clippedCols: Math.max(0, t - x.cols),
			...n?.mergeLosses == null ? {} : { mergeLosses: n.mergeLosses }
		});
		if (!t.length || !t[0].length) return p ? !0 : S(0, 0);
		let C = o ? {
			rows: 1,
			cols: 1
		} : this.pasteReps(t.length, t[0].length, a), w = s ? null : pu(_, b, t.length, t[0].length, n, r, C, o), T = new Set(w?.groups.flatMap((e) => e.sparklines.map((e) => e.ref)) || []), E = s ? null : Ru(d, t.length, t[0].length, n, r, C, o, v), D = s ? null : Su(f, t.length, t[0].length, n, r, C, o), O = Rf(u, t.length, t[0].length, n, r, C, o, x), ee = Lf(b.merges, p ? h : []), te = p && h.length ? (e, t) => ee.some((n) => e >= n.r1 && e <= n.r2 && t >= n.c1 && t <= n.c2 && (e !== n.r1 || t !== n.c1)) : (t, n) => this._coveredByMerge(e, t, n);
		if (!O) return this._emit("merge-paste", e, { reason: "invalid" }), !p && S(0, 0);
		for (let e = 0; e < t.length; e++) for (let i = 0; i < t[e].length; i++) {
			if (!t[e][i]?.array) continue;
			let a = Ci(t[e][i].array);
			for (let s = 0; s < C.rows; s++) for (let c = 0; c < C.cols; c++) {
				let l = n + s * t.length + (o ? i : e), u = r + c * t[0].length + (o ? e : i), d = {
					r1: l,
					c1: u,
					r2: l + ((o ? a?.cols : a?.rows) ?? 1) - 1,
					c2: u + ((o ? a?.rows : a?.cols) ?? 1) - 1
				}, f = !a || e + a.rows > t.length || i + a.cols > t[0].length || d.r2 >= x.rows || d.c2 >= x.cols ? "bounds" : ee.some((e) => U(e, d)) || b.tables.some((e) => U(e.range, d)) ? "overlap" : null;
				if (f) return this._arrayRefused(b, d, f), !p && S(n + (o ? t[0].length : C.rows * t.length), r + (o ? t.length : C.cols * t[0].length));
			}
		}
		let ne = (e) => i.rows?.[e] ?? i.r + e, re = (e) => i.cols?.[e] ?? i.c + e, ie = [], ae = (t, n, r) => {
			if (!s) return t;
			let i = this.getCell(e, n, r), a = t || {
				v: null,
				f: null
			};
			return a.s = i?.s ? { ...i.s } : void 0, delete a.richText, delete a.hyperlink, i?.hyperlink && (a.hyperlink = i.hyperlink), a;
		};
		if (o) {
			let a = t[0].map((e, n) => t.map((e) => e[n])), o = [];
			a.forEach((e, a) => e.forEach((e, u) => {
				let d = n + a, f = r + u;
				if (d >= x.rows || f >= x.cols || !O.length && te(d, f) || (!e || e.v == null && e.f == null) && c && !T.has(Se(d, f))) return;
				if (l && ie.push({
					r: d,
					c: f,
					text: l[u]?.[a] ?? null
				}), !e) {
					o.push({
						r: d,
						c: f,
						cell: s ? ae(null, d, f) : this._replaceCellStyle(b, null, d, f)
					});
					return;
				}
				let p = ag(e);
				p.f != null && i && (p.f = Cl(p.f, {
					r: ne(u),
					c: re(a)
				}, {
					r: d,
					c: f
				}, i, t.length, t[0].length, {
					r: n,
					c: r
				})), p.array &&= {
					rows: p.array.cols,
					cols: p.array.rows
				}, ae(p, d, f), o.push({
					r: d,
					c: f,
					cell: s ? p : this._replaceCellStyle(b, p, d, f)
				});
			}));
			let u = this._commitPaste(e, o, ie, {
				checkOnly: p,
				clearEntries: m,
				clearMerges: h,
				merges: O,
				conditionalFormats: E,
				validations: D,
				nativeSparklines: w,
				externalWorkbooks: y
			});
			return p ? u : S(n + t[0].length, r + t.length, u);
		}
		let k = t.length, oe = t[0].length, A = this.pasteReps(k, oe, a), se = [];
		for (let e = 0; e < A.rows; e++) for (let a = 0; a < A.cols; a++) for (let o = 0; o < k; o++) for (let u = 0; u < oe; u++) {
			let d = n + e * k + o, f = r + a * oe + u;
			if (d >= x.rows || f >= x.cols || !O.length && te(d, f)) continue;
			let p = t[o][u];
			if ((!p || p.v == null && p.f == null) && c && !T.has(Se(d, f))) continue;
			if (l && ie.push({
				r: d,
				c: f,
				text: l[o]?.[u] ?? null
			}), !p) {
				se.push({
					r: d,
					c: f,
					cell: s ? ae(null, d, f) : this._replaceCellStyle(b, null, d, f)
				});
				continue;
			}
			let m = ag(p);
			m.f != null && i && (m.f = F(m.f, d - ne(o), f - re(u))), ae(m, d, f), se.push({
				r: d,
				c: f,
				cell: s ? m : this._replaceCellStyle(b, m, d, f)
			});
		}
		let ce = this._commitPaste(e, se, ie, {
			checkOnly: p,
			clearEntries: m,
			clearMerges: h,
			merges: O,
			conditionalFormats: E,
			validations: D,
			nativeSparklines: w,
			externalWorkbooks: y
		});
		return p ? ce : S(n + A.rows * k, r + A.cols * oe, ce);
	}
	_replaceCellStyle(e, t, n, r) {
		let i = (e) => e && ["major", "minor"].includes(e.scheme) && !_e(tt(e.font), e.scheme, this.fontTheme) ? {
			...e,
			scheme: "none"
		} : e, a = i(t?.s);
		a !== t?.s && (t = {
			...t,
			s: a
		}), t?.richText && (t = {
			...t,
			richText: t.richText.map((e) => ({
				...e,
				s: i(e.s)
			}))
		});
		let o = this._lineStyle(e, n, r);
		if (!o) return t;
		let s = x(t?.s, o);
		return Object.keys(s).length ? {
			...t,
			v: t?.v ?? null,
			f: t?.f ?? null,
			s
		} : t;
	}
	replacedCellStyle(e, t, n, r) {
		let i = this.sheet(e);
		if (!i) return;
		let { nolink: a, ...o } = r || {};
		return this.getCell(e, t, n)?.s?.nolink && (o.nolink = !0), this._replaceCellStyle(i, { s: Object.keys(o).length ? o : void 0 }, t, n)?.s;
	}
	stylePasteRange(e, t, n, r, i = null) {
		let a = this.sheet(e), o = t?.length, s = t?.[0]?.length;
		if (!a || !o || !s) return null;
		let c = this.pasteReps(o, s, i), l = Eg(a), u = Math.min(l.rows - 1, n + c.rows * o - 1), d = Math.min(l.cols - 1, r + c.cols * s - 1);
		return u < n || d < r ? null : {
			r1: n,
			r2: u,
			c1: r,
			c2: d
		};
	}
	_prepareStylePasteExtras(e, t, n, r, i, a, { merges: o = null, conditionalFormats: s = null, externalWorkbooks: c = null, maxWork: l = 4194304 } = {}) {
		let u = this.sheet(e), d = n.length, f = n[0].length, p = this.pasteReps(d, f, a), m = this.stylePasteRange(e, n, r, i, a);
		if (!u || !m || !t?.length) return null;
		let h = t.length + u.rules.length + u.merges.length + ((o?.length || 0) + (s?.length || 0)) * p.rows * p.cols;
		if (!Number.isSafeInteger(h) || h > l) throw Error("Cannot paste native formats: metadata work limit");
		let g = [], _ = null;
		if (o !== null) {
			if (g = Rf(o, d, f, r, i, p, !1, Eg(u)), !g) return this._emit("merge-paste", e, { reason: "invalid" }), null;
			if (g.some((t) => this.nativePivotOverlap(e, t))) throw Error("Cannot paste native formats: report merge");
			if (_ = Bf(u.merges, g, m), _.error) return this._emit("merge-paste", e, { reason: _.error }), null;
		}
		if (!this._commitPaste(e, t, [], {
			checkOnly: !0,
			merges: g,
			formatRange: o === null ? null : m,
			formatsOnly: !0
		})) return null;
		let v = Ru(s, d, f, r, i, p), y = null;
		if (c) {
			y = Bi(this.externalWorkbooks, ji(c));
			let e = this.externalWorkbooks?.books.length || 0;
			v = v?.map((t) => An(t, (t) => Ri(t, e))) ?? null;
		}
		let b = Vu(u.rules, v, t, ig, u.name);
		return {
			sheet: u,
			externalWorkbooks: y,
			merges: _?.changed ? _.next : null,
			rules: b === u.rules ? null : b
		};
	}
	pasteEntries(e, t, { merges: n = [], rows: r, cols: i, r: a = 0, c: o = 0, target: s = null, transpose: c = !1, keepStyles: l = !1 } = {}) {
		let u = this.sheet(e);
		if (!u) return !1;
		let d = Rf(n, r, i, a, o, c ? {
			rows: 1,
			cols: 1
		} : this.pasteReps(r, i, s), c, Eg(u));
		if (!d) return this._emit("merge-paste", e, { reason: "invalid" }), !1;
		let f = l ? t : t.map((e) => ({
			...e,
			cell: this._replaceCellStyle(u, e.cell, e.r, e.c)
		}));
		return this._commitPaste(e, f, [], { merges: d });
	}
	_commitPaste(e, t, n, { checkOnly: r = !1, clearEntries: i = [], clearMerges: a = [], merges: o = [], formatRange: s = null, conditionalFormats: c = null, validations: l = null, nativeSparklines: u = null, externalWorkbooks: d = null, formatsOnly: f = !1 } = {}) {
		if (d && t.length) {
			let p = ji(d), m = Bi(this.externalWorkbooks, p), h = {
				checkOnly: r,
				clearEntries: i,
				clearMerges: a,
				merges: o,
				formatRange: s,
				conditionalFormats: c,
				validations: l,
				nativeSparklines: u
			};
			if (!this._commitPaste(e, t, n, {
				...h,
				checkOnly: !0
			})) return !1;
			if (r) return !0;
			let g = this.externalWorkbooks?.books.length || 0, _ = (e) => Ri(e, g), v = f ? t : t.map((e) => e.cell?.f == null ? e : {
				...e,
				cell: Ai(e.cell, _)
			});
			h.conditionalFormats = c?.map((e) => An(e, _)) ?? null, h.validations = l?.map((e) => e.type === "formula" || e.type === "list" && dr(e.source) ? {
				...e,
				source: _(e.source)
			} : e) ?? null, h.nativeSparklines = u ? {
				...u,
				groups: su(u.groups, _)
			} : null;
			let y;
			return this.transaction("Paste", () => {
				this._structural("Paste", () => {
					this.externalWorkbooks = m;
				}), y = this._commitPaste(e, v, n, h);
			}), y;
		}
		let p = this.sheet(e);
		if (p && (o.length || s)) {
			let d = s ? Bf(p.merges, o, s) : zf(Lf(p.merges, r ? a : []), o);
			if (d.error) return this._emit("merge-paste", e, { reason: d.error }), !1;
			let f = (e) => !d.retainedBody(e.r, e.c) && !d.remaining.some((t) => e.r >= t.r1 && e.r <= t.r2 && e.c >= t.c1 && e.c <= t.c2 && (e.r !== t.r1 || e.c !== t.c1)), m = 0;
			if (s || (t = t.filter((e) => {
				let t = f(e);
				return !t && (e.cell?.v != null || e.cell?.f != null) && m++, t;
			}), n = n.filter(f)), this._gridLocked(p) || d.ranges.some((t) => this.lockedIn(e, t))) return !1;
			let h = [];
			for (let e of t) {
				let t = Ci(e.cell?.array);
				t && h.push({
					r1: e.r,
					c1: e.c,
					r2: e.r + t.rows - 1,
					c2: e.c + t.cols - 1
				});
			}
			for (let t of d.ranges) {
				let n = this._fixedArrays(p).overlapping(t).next().value;
				if (n) return this._arrayRefused(p, n, "overlap"), !1;
				if (p.tables.some((e) => U(t, {
					...e.range,
					r2: A(e).dataEnd
				}))) return this._emit("merge-paste", e, { reason: "table" }), !1;
				for (let e of h) if (U(t, e)) return this._arrayRefused(p, t, "overlap"), !1;
			}
			if (!this._commitPaste(e, t, n, {
				checkOnly: !0,
				clearEntries: i
			})) return !1;
			if (r) return !0;
			let g = [...t], _ = new Set(g.map((e) => z(e.r, e.c)));
			for (let e of s ? [] : d.ranges) for (let t = e.r1; t <= e.r2; t++) for (let n = e.c1; n <= e.c2; n++) {
				if (t === e.r1 && n === e.c1 || _.has(z(t, n))) continue;
				let r = p.cells.get(z(t, n));
				(r?.v != null || r?.f != null) && g.push({
					r: t,
					c: n,
					cell: {
						v: null,
						f: null,
						s: r.s
					}
				});
			}
			let v = s ? "Paste formatting" : "Paste";
			return this.transaction(v, () => {
				this._commitPaste(e, g, n, {
					conditionalFormats: c,
					validations: l,
					nativeSparklines: u
				}), (s ? d.changed : d.ranges.length) && this._setMerges(p, d.next, v);
			}), { mergeLosses: m };
		}
		if (r) {
			if (!p || this._gridLocked(p)) return !1;
			let n = [...i, ...t];
			return p.protectedRanges.length && n.some(({ r: t, c: n }) => this.lockedAt(e, t, n)) ? !1 : !this._fixedWritesBlocked(p, n);
		}
		if (!p || !n.length && c === null && l === null && u === null) {
			this.setCellsWithTableHeaders(e, t, "Paste");
			return;
		}
		if (!this._fixedWritesBlocked(p, t)) {
			if (this._gridLocked(p) || p.protectedRanges.length && t.some(({ r: e, c: t }) => this._protectedAt(p, e, t))) {
				this.setCellsWithTableHeaders(e, t, "Paste");
				return;
			}
			this.transaction("Paste", () => {
				let r = hu(p.sparklineGroups, u, t);
				if (r !== p.sparklineGroups) {
					for (let e of r) for (let t of e.sparklines) {
						let e = B(t.ref);
						this._growTo(p, e.r1 + 1, e.c1 + 1);
					}
					this._writeRuleFormulaUpdates(p, { sparklineGroups: r }, "Paste");
				}
				this.setCellsWithTableHeaders(e, t, "Paste");
				for (let { r: t, c: r, text: i } of n) this.setNote(e, t, r, i);
				let i = Vu(p.rules, c, t, ig, p.name);
				i !== p.rules && this._setRules(p, i, "Paste");
				let a = Cu(p.validations, l, t, ig);
				a !== p.validations && this._setValidations(p, a, "Paste");
			});
		}
	}
	_coveredByMerge(e, t, n) {
		let r = this.mergeAt(e, t, n);
		return !!r && (r.r1 !== t || r.c1 !== n);
	}
	_styleOnly(e, t, n) {
		let r = this.getCell(e, t, n)?.s;
		return r ? {
			v: null,
			f: null,
			s: { ...r }
		} : null;
	}
	pasteOperation(e, t, n, r, i) {
		let a = {
			add: (e, t) => e + t,
			sub: (e, t) => e - t,
			mul: (e, t) => e * t,
			div: (e, t) => t === 0 ? V("#DIV/0!") : e / t
		}[i];
		if (!a) return 0;
		let o = this.sheet(e);
		if (!o) return 0;
		let s = Eg(o), c = [];
		return t.forEach((t, i) => t.forEach((t, o) => {
			if (typeof t != "number" || !Number.isFinite(t)) return;
			let l = n + i, u = r + o;
			if (!Pg(l, u, s) || this._coveredByMerge(e, l, u)) return;
			let d = this.getCell(e, l, u);
			if (d && (d.f != null || d.v != null && typeof d.v != "number")) return;
			let f = a(d?.v ?? 0, t);
			if (H(f)) {
				c.push({
					r: l,
					c: u,
					cell: {
						v: f,
						f: null,
						s: d?.s
					}
				});
				return;
			}
			if (f == null || !Number.isFinite(f)) return;
			let p = Number.isInteger(f) ? f : Number(f.toPrecision(15));
			c.push({
				r: l,
				c: u,
				cell: {
					v: p,
					f: null,
					s: d?.s
				}
			});
		})), this.setCellsWithTableHeaders(e, c, "Paste operation");
	}
	pasteStyles(e, t, n, r, i = null, { merges: a = null, conditionalFormats: o = null, externalWorkbooks: s = null } = {}) {
		let c = this.sheet(e);
		if (!c || !t.length || !t[0].length) return;
		let l = Eg(c), u = t.length, d = t[0].length, f = this.pasteReps(u, d, i), p = [];
		for (let i = 0; i < f.rows; i++) for (let a = 0; a < f.cols; a++) for (let o = 0; o < u; o++) for (let s = 0; s < d; s++) {
			let c = n + i * u + o, f = r + a * d + s;
			if (c >= l.rows || f >= l.cols) continue;
			let m = this.getCell(e, c, f), h = {
				...m,
				v: m?.v ?? null,
				f: m?.f ?? null,
				s: this.replacedCellStyle(e, c, f, t[o][s]?.s)
			};
			p.push({
				r: c,
				c: f,
				cell: h
			});
		}
		let m = Ru(o, u, d, n, r, f);
		if (a !== null) {
			let t = Rf(a, u, d, n, r, f, !1, l);
			if (!t) return this._emit("merge-paste", e, { reason: "invalid" }), !1;
			let i = {
				r1: n,
				c1: r,
				r2: Math.min(l.rows - 1, n + f.rows * u - 1),
				c2: Math.min(l.cols - 1, r + f.cols * d - 1)
			};
			return this._commitPaste(e, p, [], {
				merges: t,
				formatRange: i,
				conditionalFormats: m,
				externalWorkbooks: s,
				formatsOnly: !0
			});
		}
		if (m !== null) return this._commitPaste(e, p, [], {
			conditionalFormats: m,
			externalWorkbooks: s,
			formatsOnly: !0
		});
		this.setCellsWithTableHeaders(e, p, "Paste formatting");
	}
	pasteLinks(e, t, n, r, i, a) {
		let o = this.sheet(e), s = this.sheet(r);
		if (!o || !s || !i.length || !a.length) return 0;
		let c = Eg(o), l = Math.min(c.rows - 1, t + i.length - 1), u = Math.min(c.cols - 1, n + a.length - 1);
		if (l < t || u < n || this.lockedIn(e, {
			r1: t,
			c1: n,
			r2: l,
			c2: u
		})) return 0;
		let d = r === e ? "" : `${De(s.name)}!`, f = 0;
		return this.transaction("Paste links", () => {
			i.forEach((r, i) => a.forEach((a, o) => {
				let s = t + i, c = n + o;
				s > l || c > u || (this.setInput(e, s, c, `=${d}${Se(r, a)}`), f++);
			}));
		}), f;
	}
	pasteValues(e, t, n, r, i = null) {
		let a = this.sheet(e);
		if (!a) return;
		let o = Eg(a), s = t.length, c = t.reduce((e, t) => Math.max(e, t.length), 0), l = this.pasteReps(s, c, i), u = [];
		for (let i = 0; i < l.rows; i++) for (let a = 0; a < l.cols; a++) t.forEach((t, l) => t.forEach((t, d) => {
			let f = n + i * s + l, p = r + a * c + d;
			f >= o.rows || p >= o.cols || this._coveredByMerge(e, f, p) || u.push({
				r: f,
				c: p,
				cell: cg(t, this.styleAt(e, f, p))
			});
		}));
		this.setCellsWithTableHeaders(e, u, "Paste");
	}
	pasteLiteralValues(e, t, n, r, i = null) {
		let a = this.sheet(e);
		if (!a) return 0;
		let o = Eg(a), s = t.length, c = t.reduce((e, t) => Math.max(e, t.length), 0), l = this.pasteReps(s, c, i), u = [];
		for (let i = 0; i < l.rows; i++) for (let a = 0; a < l.cols; a++) t.forEach((t, l) => t.forEach((t, d) => {
			let f = n + i * s + l, p = r + a * c + d;
			if (f >= o.rows || p >= o.cols || this._coveredByMerge(e, f, p)) return;
			let m = this.getCell(e, f, p)?.s;
			u.push({
				r: f,
				c: p,
				cell: {
					v: t == null || t === "" ? null : t,
					f: null,
					s: m
				}
			});
		}));
		return this.setCellsWithTableHeaders(e, u, "Paste values");
	}
	_moveConditionalFormats(e, t, n) {
		let r = this.sheet(e), i = this.sheet(t), a = Mu(this.sheets, r, i, n, ig, (e, t, n) => this._visibleOrdinal(e, t.r1, t.r2, n));
		for (let [e, t] of a) t !== e.rules && this._writeRuleFormulaUpdates(e, { rules: t }, "Move cells");
	}
	preparePackedMoveCells(e, t, n, r, i, a, o) {
		let s = this.sheet(e), c = this.sheet(t), l = _u(s.name, c.name, n, r, i, a), u = (e) => {
			if (s === c) return e;
			let t;
			try {
				t = ze(e, be(e), {
					includeCalls: !0,
					builtin: (e) => !!xt[e]
				});
			} catch {
				return e;
			}
			let n = e;
			for (let r of t.reverse()) {
				if (r.sheet || xt[r.value] && /^\s*\(/.test(e.slice(r.end))) continue;
				let t = this.namedEntry(r.value, s.name);
				!t || t === this.namedEntry(r.value, c.name) || (n = n.slice(0, r.start) + `${De(s.name)}!${e.slice(r.start, r.end)}` + n.slice(r.end));
			}
			return n;
		}, d = o.map((e) => e.map((e) => {
			let t = ag(e);
			return t?.f != null && (t.f = l.carry(u(t.f))), t;
		}));
		return this._rewriteFormulas((e, t, n, r, i) => !i && (t === s && l.sourceCell(n, r) || t === c && l.targetCell(n, r)) ? e : l.follow(e, t.name), "Move cells"), this._rewriteNamedFormulas((e, t) => l.follow(e, t.sheet || null), "Move cells"), this._rewriteRuleFormulas((e, t) => l.follow(e, t.name), "Move cells", {
			conditional: !1,
			sparklines: !1
		}), d;
	}
	moveConditionalFormatsFromCells(e, t, n, r, i, a) {
		this._moveConditionalFormats(e, t, Au(n, r, i, a));
	}
	moveRange(e, t, n, r) {
		let i = this.sheet(e);
		if (!i || this._gridLocked(i)) return null;
		let a = N(t), o = n - a.r1, s = r - a.c1;
		if (!o && !s) return null;
		let c = a.r2 - a.r1 + 1, l = a.c2 - a.c1 + 1, u = Eg(i);
		if (n < 0 || r < 0 || n + c > u.rows || r + l > u.cols || c * l > 2e5) return null;
		let d = {
			r1: n,
			c1: r,
			r2: n + c - 1,
			c2: r + l - 1
		};
		if (this.lockedIn(e, a) || this.lockedIn(e, d) || this.pivotMoveEditBlocked(e, a, e, d) || this.arrayEditBlocked(e, a, { whole: !0 }) || this._arrayMoveBlocked(i, a, i, d) || this._splitsSpill(i, a)) return null;
		let f = (e) => e.r1 >= a.r1 && e.r2 <= a.r2 && e.c1 >= a.c1 && e.c2 <= a.c2, p = (e) => ({
			...e,
			r1: e.r1 + o,
			c1: e.c1 + s,
			r2: e.r2 + o,
			c2: e.c2 + s
		}), m = (e, t) => !(e.r2 < t.r1 || e.r1 > t.r2 || e.c2 < t.c1 || e.c1 > t.c2);
		if (i.merges.some((e) => m(e, a) && !f(e))) return null;
		let h = (e) => e.r1 >= d.r1 && e.r2 <= d.r2 && e.c1 >= d.c1 && e.c2 <= d.c2;
		if (i.merges.some((e) => !f(e) && m(e, d) && !h(e))) return null;
		let g = i.tables.filter((e) => f(e.range));
		if (i.tables.some((e) => !f(e.range) && m(e.range, a) && !(a.r1 >= e.range.r1 && a.r2 <= e.range.r2 && a.c1 >= e.range.c1 && a.c2 <= e.range.c2)) || g.some((e) => i.tables.some((t) => !f(t.range) && m(p(e.range), t.range)))) return null;
		let _ = (e) => !e.sheetEnd && e.kind !== "cols" && e.kind !== "rows" && e.r1 >= a.r1 && e.r2 <= a.r2 && e.c1 >= a.c1 && e.c2 <= a.c2, v = (e, t) => I(e, (e) => {
			let n = e.sheet ?? t;
			return !R(n, i.name) || !_(e) ? e : {
				...e,
				r1: e.r1 + o,
				r2: e.r2 + o,
				c1: e.c1 + s,
				c2: e.c2 + s
			};
		});
		return this.transaction("Move cells", () => {
			this._moveNativePivots(e, a, e, d), this._moveConditionalFormats(e, e, [{
				source: a,
				target: d
			}]), this._setStyleResets(i, Mf(i.styleResets, a, d), "Move cells");
			let t = /* @__PURE__ */ new Map(), n = (e, n, r) => t.set(z(e, n), {
				r: e,
				c: n,
				cell: r
			});
			for (let e = a.r1; e <= a.r2; e++) for (let t = a.c1; t <= a.c2; t++) n(e, t, null);
			for (let e = a.r1; e <= a.r2; e++) for (let t = a.c1; t <= a.c2; t++) {
				let r = ag(i.cells.get(z(e, t)));
				r?.f != null && (r.f = v(r.f, i.name)), n(e + o, t + s, r);
			}
			this._rewriteFormulas((e, n, r, a, o) => !o && n === i && t.has(z(r, a)) ? e : v(e, n.name), "Move cells");
			let r = this.names.map((e) => ({
				...e,
				ref: v(e.ref, e.sheet || null)
			}));
			r.some((e, t) => e.ref !== this.names[t].ref) && this._setNames(r, "Move cells");
			let c = new Set(g.map((e) => e.id)), l = i.tables, u = new Map(l.filter((e) => c.has(e.id)).map((e) => [e.id, {
				...e,
				range: p(e.range),
				...e.calcRow == null ? {} : { calcRow: e.calcRow + o }
			}]));
			if (c.size && this._setTables(i, l.filter((e) => !c.has(e.id)), "Move cells"), this.setCellsWithTableHeaders(e, [...t.values()], "Move cells", {
				r1: Math.min(a.r1, d.r1),
				c1: Math.min(a.c1, d.c1),
				r2: Math.max(a.r2, d.r2),
				c2: Math.max(a.c2, d.c2)
			}), c.size) {
				let e = new Map(i.tables.map((e) => [e.id, e]));
				this._setTables(i, l.map((t) => u.get(t.id) || e.get(t.id)), "Move cells");
				for (let e of G(i)) g.find((t) => t.range.r1 === e.range.r1 && t.range.c1 === e.range.c1 && t.range.c2 === e.range.c2) && this._setFilter(i, {
					...e,
					range: p(e.range),
					criteria: Object.fromEntries(Object.entries(e.criteria).map(([e, t]) => [Number(e) + s, t])),
					...e.hiddenButtons ? { hiddenButtons: e.hiddenButtons.map((e) => e + s) } : {}
				}, "Move cells", { target: e });
			}
			let h = [];
			for (let [t, n] of i.notes) {
				let { r, c: i } = P(t);
				r >= a.r1 && r <= a.r2 && i >= a.c1 && i <= a.c2 ? h.push({
					r,
					c: i,
					text: n
				}) : r >= d.r1 && r <= d.r2 && i >= d.c1 && i <= d.c2 && this.setNote(e, r, i, null);
			}
			for (let { r: t, c: n } of h) this.setNote(e, t, n, null);
			for (let { r: t, c: n, text: r } of h) this.setNote(e, t + o, n + s, r);
			if (vf(this, e, a, e, o, s), i.merges.length) {
				let e = i.merges.filter((e) => !f(e) && !m(e, d)), t = i.merges.filter(f).map((e) => ({
					r1: e.r1 + o,
					c1: e.c1 + s,
					r2: e.r2 + o,
					c2: e.c2 + s
				}));
				(e.length + t.length !== i.merges.length || t.length) && this._setMerges(i, [...e, ...t], "Move cells");
			}
			i.validations.some((e) => f(e.range)) && this._setValidations(i, i.validations.map((e) => f(e.range) ? {
				...e,
				range: p(e.range)
			} : e), "Move cells"), i.charts.some((e) => f(e.range)) && this._setCharts(i, i.charts.map((e) => f(e.range) ? {
				...e,
				range: p(e.range)
			} : e), "Move cells"), this._rewriteRuleFormulas((e, t) => v(e, t.name), "Move cells", { conditional: !1 }), this._moveNativeSparklines(i, i, a, d);
		}), d;
	}
	_moveNativeSparklines(e, t, n, r) {
		let i = (e, t, n) => e >= n.r1 && e <= n.r2 && t >= n.c1 && t <= n.c2;
		this._moveNativeSparklineCells(e, t, {
			destinationCell: (e, t) => i(e, t, n) ? {
				r: e + r.r1 - n.r1,
				c: t + r.c1 - n.c1
			} : null,
			targetCell: (e, t) => i(e, t, r)
		}, r);
	}
	moveNativeSparklinesFromCells(e, t, n, r, i, a) {
		if (!n.length || !r.length) return;
		let o = this.sheet(e), s = this.sheet(t), c = _u(o.name, s.name, n, r, i, a);
		for (let e of this.sheets) {
			let t = su(e.sparklineGroups, (t) => c.follow(t, e.name));
			t !== e.sparklineGroups && this._writeRuleFormulaUpdates(e, { sparklineGroups: t }, "Move cells");
		}
		this._moveNativeSparklineCells(o, s, c, {
			r2: i + n.length - 1,
			c2: a + r.length - 1
		});
	}
	_moveNativeSparklineCells(e, t, n, r) {
		let i = e !== t, a = [];
		this._growTo(t, r.r2 + 1, r.c2 + 1);
		let o = e.sparklineGroups.flatMap((t) => {
			let r = [], o = [];
			for (let e of t.sparklines) {
				let t = B(e.ref), a = n.destinationCell(t.r1, t.c1);
				a ? r.push({
					...e,
					ref: Se(a.r, a.c)
				}) : (i || !n.targetCell(t.r1, t.c1)) && o.push(e);
			}
			if (!i) return r.length || o.length ? [{
				...t,
				sparklines: [...o, ...r]
			}] : [];
			if (r.length) {
				let n = {
					...t,
					uid: o.length ? `{${crypto.randomUUID().toUpperCase()}}` : t.uid,
					sparklines: r
				};
				a.push(...su([n], (t) => this.namedEntry(t.trim(), e.name) ? `${De(e.name)}!${t.trim()}` : I(t, (t) => t.sheet == null ? {
					...t,
					sheet: e.name
				} : t)));
			}
			return o.length ? [{
				...t,
				sparklines: o
			}] : [];
		});
		if (!i) {
			e_(o, e.sparklineGroups) || this._writeRuleFormulaUpdates(e, { sparklineGroups: o }, "Move cells");
			return;
		}
		let s = t.sparklineGroups.flatMap((e) => {
			let t = e.sparklines.filter((e) => {
				let t = B(e.ref);
				return !n.targetCell(t.r1, t.c1);
			});
			return t.length ? [{
				...e,
				sparklines: t
			}] : [];
		});
		e_(o, e.sparklineGroups) || this._writeRuleFormulaUpdates(e, { sparklineGroups: o }, "Move cells");
		let c = [...s, ...a];
		e_(c, t.sparklineGroups) || this._writeRuleFormulaUpdates(t, { sparklineGroups: c }, "Move cells");
	}
	_splitsSpill(e, t) {
		for (let n of this._ensureSpills(e).anchors.values()) {
			let e = n.rows || 1, r = n.cols || 1;
			if (!(n.r > t.r2 || n.r + e - 1 < t.r1 || n.c > t.c2 || n.c + r - 1 < t.c1) && (n.fixed && (n.r < t.r1 || n.c < t.c1 || n.r + e - 1 > t.r2 || n.c + r - 1 > t.c2) || n.r < t.r1 || n.r > t.r2 || n.c < t.c1 || n.c > t.c2)) return !0;
		}
		return !1;
	}
	placeMoved(e, t, n, r, i) {
		let a = this.sheet(e), o = this.sheet(i?.sheetId);
		if (!a || !o || !r.length || !r[0].length) return null;
		let s = N(i.range), c = r.length, l = r[0].length, u = Eg(a);
		if (t < 0 || n < 0 || t + c > u.rows || n + l > u.cols) return null;
		let d = {
			r1: t,
			c1: n,
			r2: t + c - 1,
			c2: n + l - 1
		};
		if (this.lockedIn(e, d) || this.lockedIn(o.id, s) || this.pivotMoveEditBlocked(o.id, s, e, d)) return null;
		if (this._splitsSpill(o, s)) return !1;
		if (this._arrayMoveBlocked(o, s, a, d)) return null;
		let f = t - s.r1, p = n - s.c1, m = a.id !== o.id, h = (e) => e.r1 >= s.r1 && e.r2 <= s.r2 && e.c1 >= s.c1 && e.c2 <= s.c2, g = (e) => ({
			...e,
			r1: e.r1 + f,
			c1: e.c1 + p,
			r2: e.r2 + f,
			c2: e.c2 + p
		}), _ = (e, t) => !(e.r2 < t.r1 || e.r1 > t.r2 || e.c2 < t.c1 || e.c1 > t.c2);
		if (o.merges.some((e) => _(e, s) && !h(e))) return null;
		let v = (e) => _(e, d), y = (e) => e.r1 >= d.r1 && e.r2 <= d.r2 && e.c1 >= d.c1 && e.c2 <= d.c2;
		if (a.merges.some((e) => (m || !h(e)) && v(e) && !y(e))) return null;
		let b = o.tables.filter((e) => h(e.range)), x = new Set(b.map((e) => e.id));
		if (o.tables.some((e) => !h(e.range) && _(e.range, s) && !(s.r1 >= e.range.r1 && s.r2 <= e.range.r2 && s.c1 >= e.range.c1 && s.c2 <= e.range.c2)) || b.some((e) => a.tables.some((t) => (m || !x.has(t.id)) && _(g(e.range), t.range)))) return null;
		let S = (e) => !e.sheetEnd && e.kind !== "cols" && e.kind !== "rows" && e.r1 >= s.r1 && e.r2 <= s.r2 && e.c1 >= s.c1 && e.c2 <= s.c2, C = (e, t) => I(e, (e) => {
			let n = e.sheet ?? t;
			if (!R(n, o.name) || !S(e)) return e;
			let r = {
				...e,
				r1: e.r1 + f,
				r2: e.r2 + f,
				c1: e.c1 + p,
				c2: e.c2 + p
			};
			return (e.sheet != null || m) && (r.sheet = a.name), r;
		}), w = (e) => I(e, (e) => {
			let t = e.sheet ?? o.name;
			return R(t, o.name) ? S(e) ? {
				...e,
				r1: e.r1 + f,
				r2: e.r2 + f,
				c1: e.c1 + p,
				c2: e.c2 + p,
				...e.sheet == null ? {} : { sheet: a.name }
			} : m && e.sheet == null ? {
				...e,
				sheet: o.name
			} : e : e;
		});
		return this.transaction("Move cells", () => {
			this._moveNativePivots(o.id, s, e, d), this._moveConditionalFormats(o.id, e, [{
				source: s,
				target: d
			}]), this._rewriteFormulas((e, t, n, r, i) => !i && t === a && n >= d.r1 && n <= d.r2 && r >= d.c1 && r <= d.c2 ? e : C(e, t.name), "Move cells");
			let i = this.names.map((e) => ({
				...e,
				ref: C(e.ref, e.sheet || null)
			}));
			i.some((e, t) => e.ref !== this.names[t].ref) && this._setNames(i, "Move cells");
			let c = o.tables, l = b.map((e) => ({
				...e,
				range: g(e.range),
				...e.calcRow == null ? {} : { calcRow: e.calcRow + f },
				calc: Object.fromEntries(Object.entries(e.calc || {}).map(([e, t]) => [e, w(t)]))
			}));
			x.size && this._setTables(o, c.filter((e) => !x.has(e.id)), "Move cells"), this._clearRange(o.id, s, {
				contents: !0,
				styles: !0
			});
			let u = [];
			if (r.forEach((e, r) => e.forEach((e, i) => {
				let a = e ? ag(e) : null;
				a?.f != null && (a.f = w(a.f)), u.push({
					r: t + r,
					c: n + i,
					cell: a
				});
			})), this.setCellsWithTableHeaders(e, u, "Move cells"), x.size) {
				if (m) this._setTables(a, [...a.tables, ...l], "Move cells");
				else {
					let e = new Map(a.tables.map((e) => [e.id, e])), t = new Map(l.map((e) => [e.id, e]));
					this._setTables(a, c.map((n) => t.get(n.id) || e.get(n.id)), "Move cells");
				}
				for (let e of G(o)) {
					if (!b.find((t) => t.range.r1 === e.range.r1 && t.range.c1 === e.range.c1 && t.range.c2 === e.range.c2)) continue;
					let t = {
						...e,
						range: g(e.range),
						criteria: Object.fromEntries(Object.entries(e.criteria).map(([e, t]) => [Number(e) + p, t])),
						...e.hiddenButtons ? { hiddenButtons: e.hiddenButtons.map((e) => e + p) } : {}
					};
					m ? (this._setFilter(o, null, "Move cells", { target: e }), this._setFilter(a, t, "Move cells", { create: !0 })) : this._setFilter(a, t, "Move cells", { target: e });
				}
			}
			let _ = (e, t) => e >= d.r1 && e <= d.r2 && t >= d.c1 && t <= d.c2, y = [];
			for (let [e, t] of o.notes) {
				let { r: n, c: r } = P(e);
				n >= s.r1 && n <= s.r2 && r >= s.c1 && r <= s.c2 && y.push({
					r: n,
					c: r,
					text: t
				});
			}
			for (let t of [...a.notes.keys()]) {
				let { r: n, c: r } = P(t);
				_(n, r) && this.setNote(e, n, r, null);
			}
			for (let { r: e, c: t } of y) this.setNote(o.id, e, t, null);
			for (let { r: t, c: n, text: r } of y) this.setNote(e, t + f, n + p, r);
			vf(this, o.id, s, e, f, p);
			let S = o.merges.filter(h).map(g);
			m && S.length && this._setMerges(o, o.merges.filter((e) => !h(e)), "Move cells");
			let T = a.merges.filter((e) => !v(e) && (m || !h(e)));
			(T.length !== a.merges.length || S.length) && this._setMerges(a, [...T, ...S], "Move cells"), ((e, t) => {
				let n = o[e].filter((e) => h(e.range)).map((e) => ({
					...e,
					range: g(e.range)
				}));
				n.length && (m ? (t(o, o[e].filter((e) => !h(e.range))), t(a, [...a[e], ...n])) : t(a, a[e].map((e) => h(e.range) ? {
					...e,
					range: g(e.range)
				} : e)));
			})("validations", (e, t) => this._setValidations(e, t, "Move cells")), !m && a.charts.some((e) => h(e.range)) && this._setCharts(a, a.charts.map((e) => h(e.range) ? {
				...e,
				range: g(e.range)
			} : e), "Move cells"), this._rewriteRuleFormulas((e, t) => C(e, t.name), "Move cells", { conditional: !1 }), this._moveNativeSparklines(o, a, s, d);
		}), d;
	}
	fill(e, t, n, { series: r = !0, invert: i = !1 } = {}) {
		let a = N(t), o = N(n), s = this.sheet(e), c = this.copyRange(e, a), l = c.length, u = c[0].length, d = [], f = o.r2 - o.r1 + 1 > l || o.c2 - o.c1 + 1 === u, p = /* @__PURE__ */ new Map();
		for (let e of s.sparklineGroups) for (let t of e.sparklines) p.set(t.ref, {
			group: e,
			spark: t
		});
		let m = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Map(), g = Eg(s), _ = /* @__PURE__ */ new Map();
		c.forEach((e, t) => e.forEach((e, n) => {
			e?.array && _.set(z(t, n), e);
		}));
		let v = _.size ? new Ti(_) : null, y = /* @__PURE__ */ new Map(), b = (e) => {
			let t = e.map((e) => e?.f == null && typeof e?.v == "number" ? e.v : null), n = e.map((e) => e?.f == null && typeof e?.v == "number" ? lt(e.s, e.v) : null);
			if (t.length >= 2 && t.every((e) => e !== null)) {
				if (n.every((e) => e === "date" || e === "datetime")) {
					let e = x(t);
					if (e) return {
						kind: "calendar",
						...e,
						last: t[t.length - 1],
						first: t[0],
						count: t.length
					};
				}
				let e = t[1] - t[0];
				if (t.every((n, r) => r === 0 || Math.abs(n - t[r - 1] - e) < 1e-9)) return {
					kind: "linear",
					step: e,
					last: t[t.length - 1],
					first: t[0]
				};
				if (!n.some((e) => e === "date" || e === "datetime" || e === "time")) {
					let e = t.length, n = (e - 1) / 2, r = t.reduce((e, t) => e + t, 0) / e, i = 0, a = 0;
					t.forEach((e, t) => {
						i += (t - n) * (e - r), a += (t - n) ** 2;
					});
					let o = i / a;
					return {
						kind: "trend",
						slope: o,
						intercept: r - o * n,
						count: e
					};
				}
			}
			return t.length === 1 && t[0] !== null ? n[0] === "date" || n[0] === "datetime" ? {
				kind: "linear",
				step: 1,
				last: t[0],
				first: t[0]
			} : n[0] === "time" ? {
				kind: "linear",
				step: 1 / 24,
				last: t[0],
				first: t[0]
			} : {
				kind: "linear",
				step: 1,
				last: t[0],
				first: t[0],
				single: !0
			} : null;
		}, x = (e) => {
			let t = e.map((e) => We(Math.floor(e)));
			if (t.some((e) => !Number.isFinite(e.y))) return null;
			let n = (e) => e.y * 12 + (e.m - 1), r = n(t[1]) - n(t[0]);
			if (r === 0) return null;
			let i = (e, t) => new Date(Date.UTC(e, t, 0)).getUTCDate(), a = t.every((e) => e.d === i(e.y, e.m)), o = t.every((e) => e.d === t[0].d);
			if (!a && !o) return null;
			for (let e = 1; e < t.length; e++) if (n(t[e]) - n(t[e - 1]) !== r) return null;
			return {
				months: r,
				day: a ? "end" : t[0].d,
				frac: e[0] - Math.floor(e[0])
			};
		}, S = (e, t) => {
			let n = We(Math.floor(e.first)), r = n.y * 12 + (n.m - 1) + e.months * t, i = Math.floor(r / 12), a = r % 12 + 1, o = new Date(Date.UTC(i, a, 0)).getUTCDate(), s = e.day === "end" ? o : Math.min(e.day, o);
			return Ve(i, a, s) + e.frac;
		}, C = (e) => {
			let t = e.map((e) => e?.f == null && typeof e?.v == "string" ? /^(.*?)(\d+)$/.exec(e.v) : null);
			if (t.some((e) => !e) || !t.length || !t.every((e) => e[1] === t[0][1])) return null;
			let n = t.map((e) => parseInt(e[2], 10));
			if (n.some((e) => e > 2 ** 53 - 1)) return null;
			let r = t.length > 1 ? n[1] - n[0] : 1;
			return t.length > 1 && (r === 0 || n.some((e, t) => t && e - n[t - 1] !== r)) ? null : {
				prefix: t[0][1],
				startNum: n[0],
				width: t[0][2].length,
				step: r,
				count: t.length
			};
		}, w = (e) => f ? c.map((t) => t[e]) : c[e], T = f ? u : l;
		for (let t = 0; t < T; t++) {
			let n = w(t), c = b(n), l = i ? c?.single ? {
				...c,
				single: !1
			} : null : r ? c : null, u = r && !i ? Gg(n.map((e) => e?.f == null ? e?.v : null)) : null, _ = n.length, x = f ? [o.r1, o.r2] : [o.c1, o.c2], T = f ? a.r1 : a.c1, E = f ? a.r2 : a.c2, D = f ? s.filterHidden : null, O = [], ee = [];
			for (let e = x[0]; e <= x[1]; e++) e >= T && e <= E || D?.has(e) || (e < T ? O : ee).push(e);
			let te = [...O.map((e, t) => [e, t - O.length]), ...ee.map((e, t) => [e, t])];
			for (let [o, c] of te) {
				let b = f ? o : a.r1 + t, x = f ? a.c1 + t : o;
				if (!Pg(b, x, g) || this._coveredByMerge(e, b, x)) continue;
				let w = (c % _ + _) % _, E = n[w];
				if (p.size) {
					let e = a.r1 + (f ? w : t), n = a.c1 + (f ? t : w), r = Se(b, x), i = p.get(Se(e, n));
					if (m.add(r), i) {
						let { group: t, spark: a } = i;
						h.has(t) || h.set(t, []), h.get(t).push({
							...a,
							ref: r,
							...a.formula == null ? {} : { formula: F(a.formula, b - e, x - n) }
						});
					}
				}
				let D = v?.at(f ? w : t, f ? t : w);
				if (D) {
					let e = b - (f ? w : t) + D.r, n = x - (f ? t : w) + D.c, r = z(e, n), i = y.get(r) || {
						r1: e,
						c1: n,
						r2: e + D.rows - 1,
						c2: n + D.cols - 1,
						total: D.rows * D.cols,
						count: 0
					};
					i.count++, y.set(r, i);
				}
				let O = ag(E), ee = o < T ? c : c + 1;
				if (l && l.kind === "trend") {
					let e = o < T ? ee : l.count - 1 + ee, t = l.intercept + l.slope * e;
					O = {
						v: Number.isInteger(t) ? t : Number(t.toPrecision(15)),
						f: null,
						s: E?.s
					};
				} else if (l && l.kind === "calendar") O = {
					v: S(l, o < T ? ee : l.count - 1 + ee),
					f: null,
					s: E?.s
				};
				else if (l && !l.single) {
					let e = o < T ? l.first + l.step * ee : l.last + l.step * ee;
					O = {
						v: Number.isInteger(e) ? e : Number(e.toPrecision(15)),
						f: null,
						s: E?.s
					};
				} else if (u) {
					let e = u.seq.length, t = (((o < T ? u.start : u.start + u.step * (_ - 1)) + u.step * ee) % e + e) % e;
					O = {
						v: Wg(u.seq[t], u.like),
						f: null,
						s: E?.s
					};
				} else if (E?.f != null) {
					let e = b - (a.r1 + (f ? w : t)), n = x - (a.c1 + (f ? t : w));
					O.f = F(E.f, e, n);
				} else if (r && !i && E && typeof E.v == "string") {
					let e = C(n);
					if (e) {
						o < T ? -e.count + c + e.count : e.count - 1 + ee;
						let t = e.startNum + e.step * (o < T ? c : e.count - 1 + ee);
						O = {
							v: `${e.prefix}${t < 0 ? "-" : ""}${String(Math.abs(t)).padStart(e.width, "0")}`,
							f: null,
							s: E.s
						};
					}
				}
				d.push({
					r: b,
					c: x,
					cell: this._replaceCellStyle(s, E ? O : null, b, x)
				});
			}
		}
		for (let e of y.values()) if (e.count !== e.total) {
			this._arrayRefused(s, e);
			return;
		}
		if (m.size && (this._gridLocked(s) || d.some(({ r: e, c: t }) => this._protectedAt(s, e, t)) || this._fixedWritesBlocked(s, d))) {
			this.setCellsWithTableHeaders(e, d, "Fill");
			return;
		}
		this.transaction("Fill", () => {
			let t = !1;
			if (m.size) {
				let e = s.sparklineGroups.flatMap((e) => {
					let t = [...e.sparklines.filter((e) => !m.has(e.ref)), ...h.get(e) || []];
					return t.length ? [{
						...e,
						sparklines: t
					}] : [];
				});
				if (!e_(e, s.sparklineGroups)) {
					for (let e of h.values()) for (let t of e) {
						let e = B(t.ref);
						this._growTo(s, e.r1 + 1, e.c1 + 1);
					}
					this._writeRuleFormulaUpdates(s, { sparklineGroups: e }, "Fill"), t = !0;
				}
			}
			(this.setCellsWithTableHeaders(e, d, "Fill") || t) && o.r2 > a.r2 && this.extendTableToCover(e, {
				r1: o.r1,
				c1: o.c1,
				r2: o.r2,
				c2: o.c2
			});
		});
	}
	fillInput(e, t, n, r) {
		let { r1: i, c1: a, r2: o, c2: s } = N(t);
		if ((o - i + 1) * (s - a + 1) > 5e4) return;
		let c = [];
		for (let t = i; t <= o; t++) for (let i = a; i <= s; i++) {
			if (this._coveredByMerge(e, t, i)) continue;
			let a = cg(n, this.styleAt(e, t, i));
			a?.f != null && (t !== r.r || i !== r.c) && (a.f = F(a.f, t - r.r, i - r.c)), this._applyImpliedStyle(e, a, t, i), c.push({
				r: t,
				c: i,
				cell: a
			});
		}
		this.transaction("Fill", () => {
			this.setCellsWithTableHeaders(e, c, "Fill") && this.extendTableToCover(e, {
				r1: i,
				c1: a,
				r2: o,
				c2: s
			});
		});
	}
	fillDirection(e, t, n) {
		let r = N(t), i = r.r1 === r.r2 && r.c1 === r.c2;
		if (n === "up") {
			if (i) {
				if (r.r1 + 1 >= Eg(this.sheet(e)).rows) return;
				this.fill(e, {
					...r,
					r1: r.r1 + 1,
					r2: r.r1 + 1
				}, {
					...r,
					r2: r.r1 + 1
				}, { series: !1 });
				return;
			}
			if (r.r1 === r.r2) return;
			this.fill(e, {
				...r,
				r1: r.r2
			}, r, { series: !1 });
			return;
		}
		if (n === "left") {
			if (i) {
				if (r.c1 + 1 >= Eg(this.sheet(e)).cols) return;
				this.fill(e, {
					...r,
					c1: r.c1 + 1,
					c2: r.c1 + 1
				}, {
					...r,
					c2: r.c1 + 1
				}, { series: !1 });
				return;
			}
			if (r.c1 === r.c2) return;
			this.fill(e, {
				...r,
				c1: r.c2
			}, r, { series: !1 });
			return;
		}
		if (n === "down") {
			if (i) {
				if (r.r1 === 0) return;
				this.fill(e, {
					r1: r.r1 - 1,
					c1: r.c1,
					r2: r.r1 - 1,
					c2: r.c2
				}, {
					...r,
					r1: r.r1 - 1
				}, { series: !1 });
				return;
			}
			if (r.r1 === r.r2) return;
			this.fill(e, {
				...r,
				r2: r.r1
			}, r, { series: !1 });
			return;
		}
		if (i) {
			if (r.c1 === 0) return;
			this.fill(e, {
				r1: r.r1,
				c1: r.c1 - 1,
				r2: r.r2,
				c2: r.c1 - 1
			}, {
				...r,
				c1: r.c1 - 1
			}, { series: !1 });
			return;
		}
		r.c1 !== r.c2 && this.fill(e, {
			...r,
			c2: r.c1
		}, r, { series: !1 });
	}
	fillSeries(e, t, { type: n = "linear", step: r = 1, stop: i = null, unit: a = "day", direction: o = null } = {}) {
		let s = this.sheet(e);
		if (!s || this._gridLocked(s)) return 0;
		let c = N(t), l = o || (c.r2 > c.r1 || c.c1 === c.c2 ? "down" : "right"), u = s.cells.get(z(c.r1, c.c1)), d = u ? this._compute(s, c.r1, c.c1) : null;
		if (typeof d != "number" || !Number.isFinite(d)) return 0;
		let f = Number(r);
		if (!Number.isFinite(f) || n === "growth" && f === 0) return 0;
		let p = i != null && i !== "" && Number.isFinite(Number(i)), m = Number(i), h = c.r1 === c.r2 && c.c1 === c.c2, g = h ? p ? 1e4 : 0 : l === "down" ? c.r2 - c.r1 : c.c2 - c.c1, _ = Nf(s.styleResets, c.r1, c.c1), v = _ || u?.s ? {
			..._,
			...u?.s
		} : void 0, y = (e, t) => {
			if (n === "growth") return d * f ** t;
			if (n === "date") {
				let n = We(d);
				if (a === "month" || a === "year") {
					let e = (a === "year" ? 12 : 1) * f * t, r = n.y * 12 + (n.m - 1) + Math.round(e), i = Math.floor(r / 12), o = (r % 12 + 12) % 12 + 1, s = new Date(Date.UTC(i, o, 0)).getUTCDate();
					return Ve(i, o, Math.min(n.d, s)) + (d - Math.floor(d));
				}
				if (a === "weekday") {
					let t = Math.floor(e), n = Math.abs(Math.round(f)), r = f < 0 ? -1 : 1;
					for (; n > 0;) {
						t += r;
						let e = We(t).weekday;
						e !== 0 && e !== 6 && (n--, t += r * Math.floor(n / 5) * 7, n %= 5);
					}
					return t + (d - Math.floor(d));
				}
				return e + f;
			}
			return d + f * t;
		}, b = [], x = n === "growth" ? d < 0 ? f <= 1 : f >= 1 : f >= 0, S = d;
		for (let t = 1; t <= g; t++) {
			let n = y(S, t);
			if (h && p && n === S || (S = n, !Number.isFinite(S)) || p && (x ? S > m : S < m)) break;
			let r = l === "down" ? c.r1 + t : c.r1, i = l === "down" ? c.c1 : c.c1 + t;
			if (r >= 1048576 || i >= 16384) break;
			if (this._coveredByMerge(e, r, i)) continue;
			let a = s.cells.get(z(r, i)), o = Number.isInteger(S) ? S : Number(S.toPrecision(15));
			b.push({
				r,
				c: i,
				cell: {
					v: o,
					f: null,
					s: v || a?.s
				}
			});
		}
		if (!b.length) return 0;
		let C = b[0], w = b[b.length - 1];
		return this.lockedIn(e, {
			r1: C.r,
			c1: C.c,
			r2: w.r,
			c2: w.c
		}) ? 0 : (this.setCells(e, b, "Fill series"), b.length);
	}
	autoFillTarget(e, t) {
		let n = N(t), r = (t, n) => {
			let r = this.getCell(e, t, n);
			return !!r && (r.v != null || r.f != null);
		}, i = this.sheet(e), a = Math.min(i.rows, Ph), o = (e) => {
			let t = n.r2;
			for (; t + 1 < a && r(t + 1, e);) t++;
			return t;
		}, s = Math.max(n.c1 > 0 ? o(n.c1 - 1) : n.r2, n.c2 + 1 < 16384 ? o(n.c2 + 1) : n.r2);
		return s === n.r2 ? null : {
			...n,
			r2: s
		};
	}
	sortRange(e, t, n, r = !0) {
		return this.sortRangeBy(e, t, [{
			col: n,
			ascending: r
		}]);
	}
	columnFills(e, t, n) {
		let r = this.sheet(e);
		if (!r) return [];
		let { r1: i, r2: a } = N(t), o = /* @__PURE__ */ new Map();
		for (let e = i; e <= Math.min(a, r.rows - 1); e++) {
			let t = this._cellFill(r, e, n);
			t && o.set(t, (o.get(t) || 0) + 1);
		}
		return [...o.entries()].map(([e, t]) => ({
			color: e,
			count: t
		})).sort((e, t) => t.count - e.count);
	}
	_dataRowsOnly(e, t) {
		return this._rearrangeCheck(e, t, "row").range || null;
	}
	_rearrangeCheck(e, t, n) {
		let r = e.tables.filter((e) => !(t.r2 < e.range.r1 || t.r1 > e.range.r2 || t.c2 < e.range.c1 || t.c1 > e.range.c2)), i = t;
		if (r.length > 1 || n === "col" && r.length) return { reason: "table" };
		if (r.length === 1) {
			let [e] = r;
			if (t.r1 < e.range.r1 || t.r2 > e.range.r2) return { reason: "table" };
			if (t.c1 >= e.range.c1 && t.c2 <= e.range.c2) i = {
				...t,
				c1: e.range.c1,
				c2: e.range.c2
			};
			else if (t.c1 > e.range.c1 || t.c2 < e.range.c2) return { reason: "table" };
			let { dataStart: n, dataEnd: a } = A(e);
			if (i = {
				...i,
				r1: Math.max(t.r1, n),
				r2: Math.min(t.r2, a)
			}, i.r1 > i.r2) return { reason: "table" };
		}
		let a = this.mergesIn(e.id, i);
		if (a.length) {
			let [e, t, r, o] = n === "row" ? [
				"r1",
				"r2",
				"c1",
				"c2"
			] : [
				"c1",
				"c2",
				"r1",
				"r2"
			], s = /* @__PURE__ */ new Map();
			for (let n of a) {
				if (n[e] !== n[t] || n.r1 < i.r1 || n.r2 > i.r2 || n.c1 < i.c1 || n.c2 > i.c2) return { reason: "merged" };
				s.set(n[e], [...s.get(n[e]) || [], `${n[r]}:${n[o]}`].sort().join(","));
			}
			let c = s.get(i[e]) || "";
			for (let n = i[e]; n <= i[t]; n++) if ((s.get(n) || "") !== c) return { reason: "merged" };
		}
		for (let t of this._ensureSpills(e).anchors.values()) {
			let e = t.rows || 1, n = t.cols || 1;
			if (t.r <= i.r2 && t.r + e - 1 >= i.r1 && t.c <= i.c2 && t.c + n - 1 >= i.c1) return { reason: "array" };
		}
		return { range: i };
	}
	rearrangeBlocker(e, t, n = "row") {
		let r = this.sheet(e);
		if (!r || r.protected) return "protected";
		let i = this._rearrangeCheck(r, N(t), n);
		if (i.reason) return i.reason;
		let a = i.range;
		return r.protectedRanges.some(({ range: e }) => e.r1 <= a.r2 && e.r2 >= a.r1 && e.c1 <= a.c2 && e.c2 >= a.c1) ? "protected" : null;
	}
	sortRangeBy(e, t, n, { caseSensitive: r = !1 } = {}) {
		let i = this.sheet(e);
		if (!i || !n?.length || this._gridLocked(i)) return !1;
		let a = this._dataRowsOnly(i, N(t));
		if (!a || this.lockedIn(e, a)) return !1;
		let { r1: o, c1: s } = a, c = this._contentBounds(i, a), l = Math.min(a.r2, c.r2), u = Math.min(a.c2, c.c2);
		if (l < o || u < s) return !0;
		let d = [];
		for (let t = o; t <= l; t++) {
			let r = [];
			for (let e = s; e <= u; e++) r.push(ag(i.cells.get(z(t, e))));
			d.push({
				r: t,
				cells: r,
				keys: n.map((n) => n.color === void 0 ? this.getValue(e, t, n.col) : this._cellFill(i, t, n.col) === String(n.color).toLowerCase() ? 0 : 1)
			});
		}
		let f = hg(r);
		d.sort((e, t) => {
			for (let r = 0; r < n.length; r++) {
				let i = f(e.keys[r], t.keys[r], n[r].ascending !== !1);
				if (i) return i;
			}
			return e.r - t.r;
		});
		let p = [], m = [];
		return d.forEach((e, t) => {
			let n = o + t;
			e.cells.forEach((t, r) => {
				let a = s + r, o = t;
				t?.f != null && e.r !== n && (o = {
					...t,
					f: F(t.f, n - e.r, 0)
				}), p.push({
					r: n,
					c: a,
					cell: o
				});
				let c = i.notes.get(z(e.r, a));
				c && e.r !== n && m.push({
					from: {
						r: e.r,
						c: a
					},
					to: {
						r: n,
						c: a
					},
					note: c
				});
			});
		}), this.transaction("Sort", () => {
			if (i.styleResets.length) {
				let e = new Map(d.map((e, t) => [e.r, o + t]));
				this._setStyleResets(i, Af(i.styleResets, {
					r1: o,
					r2: l,
					c1: s,
					c2: a.c2
				}, "row", (t) => e.get(t)), "Sort");
			}
			this.setCells(e, p, "Sort"), this._moveNotes(e, m), _f(this, e, {
				r1: o,
				r2: l,
				c1: s,
				c2: u
			}, "row", new Map(d.map((e, t) => [e.r, o + t]))), this._refilterRearranged(i, {
				r1: o,
				r2: l
			}, "Sort");
		}), !0;
	}
	_contentBounds(e, t) {
		let n = -1, r = -1, i = (e) => {
			let { r: i, c: a } = P(e);
			i < t.r1 || i > t.r2 || a < t.c1 || a > t.c2 || (i > n && (n = i), a > r && (r = a));
		};
		for (let t of e.cells.keys()) i(t);
		for (let t of e.notes.keys()) i(t);
		for (let t of e.comments.keys()) i(t);
		return {
			r2: n,
			c2: r
		};
	}
	_moveNotes(e, t) {
		if (t.length) {
			for (let { from: n } of t) this.setNote(e, n.r, n.c, null);
			for (let { to: n, note: r } of t) this.setNote(e, n.r, n.c, r);
		}
	}
	sortColumnsBy(e, t, n, { caseSensitive: r = !1 } = {}) {
		let i = this.sheet(e);
		if (!i || !n?.length || this._gridLocked(i)) return !1;
		let { range: a } = this._rearrangeCheck(i, N(t), "col");
		if (!a || this.lockedIn(e, a)) return !1;
		let { r1: o, c1: s, c2: c } = a, l = Math.min(a.r2, this._contentBounds(i, a).r2);
		if (l < o) return !0;
		let u = [];
		for (let t = s; t <= c; t++) {
			let r = [];
			for (let e = o; e <= l; e++) r.push(ag(i.cells.get(z(e, t))));
			u.push({
				c: t,
				cells: r,
				keys: n.map((n) => this.getValue(e, n.row, t))
			});
		}
		let d = hg(r);
		u.sort((e, t) => {
			for (let r = 0; r < n.length; r++) {
				let i = d(e.keys[r], t.keys[r], n[r].ascending !== !1);
				if (i) return i;
			}
			return e.c - t.c;
		});
		let f = [], p = [];
		return u.forEach((e, t) => {
			let n = s + t;
			e.cells.forEach((t, r) => {
				let a = o + r, s = t?.f != null && e.c !== n ? {
					...t,
					f: F(t.f, 0, n - e.c)
				} : t;
				f.push({
					r: a,
					c: n,
					cell: s
				});
				let c = i.notes.get(z(a, e.c));
				c && e.c !== n && p.push({
					from: {
						r: a,
						c: e.c
					},
					to: {
						r: a,
						c: n
					},
					note: c
				});
			});
		}), this.transaction("Sort", () => {
			if (i.styleResets.length) {
				let e = new Map(u.map((e, t) => [e.c, s + t]));
				this._setStyleResets(i, Af(i.styleResets, {
					r1: o,
					r2: a.r2,
					c1: s,
					c2: c
				}, "col", (t) => e.get(t)), "Sort");
			}
			this.setCells(e, f, "Sort"), this._moveNotes(e, p), _f(this, e, {
				r1: o,
				r2: l,
				c1: s,
				c2: c
			}, "col", new Map(u.map((e, t) => [e.c, s + t]))), this._refilterRearranged(i, {
				r1: o,
				r2: l
			}, "Sort");
		}), !0;
	}
	shuffleRows(e, t, { random: n = Math.random } = {}) {
		let r = this.sheet(e);
		if (!r || this._gridLocked(r)) return 0;
		let i = this._dataRowsOnly(r, N(t));
		if (!i || this.lockedIn(e, i)) return 0;
		let { r1: a, c1: o } = i, { r2: s, c2: c } = i;
		if (s >= 1048575 || c >= 16383) {
			let e = this._contentBounds(r, i);
			s >= 1048575 && (s = Math.min(s, e.r2)), c >= 16383 && (c = Math.min(c, e.c2));
		}
		if (s <= a || c < o) return 0;
		let l = [];
		for (let e = a; e <= s; e++) {
			let t = [];
			for (let n = o; n <= c; n++) t.push(ag(r.cells.get(z(e, n))));
			l.push({
				r: e,
				cells: t
			});
		}
		for (let e = l.length - 1; e > 0; e--) {
			let t = Math.floor(n() * (e + 1));
			[l[e], l[t]] = [l[t], l[e]];
		}
		let u = [], d = [], f = 0;
		return l.forEach((e, t) => {
			let n = a + t;
			e.r !== n && f++, e.cells.forEach((t, i) => {
				let a = o + i, s = t?.f != null && e.r !== n ? {
					...t,
					f: F(t.f, n - e.r, 0)
				} : t;
				u.push({
					r: n,
					c: a,
					cell: s
				});
				let c = r.notes.get(z(e.r, a));
				c && e.r !== n && d.push({
					from: {
						r: e.r,
						c: a
					},
					to: {
						r: n,
						c: a
					},
					note: c
				});
			});
		}), f && this.transaction("Randomize range", () => {
			if (r.styleResets.length) {
				let e = new Map(l.map((e, t) => [e.r, a + t]));
				this._setStyleResets(r, Af(r.styleResets, i, "row", (t) => e.get(t)), "Randomize range");
			}
			this.setCells(e, u, "Randomize range"), this._moveNotes(e, d), _f(this, e, i, "row", new Map(l.map((e, t) => [e.r, a + t]))), this._refilterRearranged(r, {
				r1: a,
				r2: s
			}, "Randomize range");
		}), f;
	}
	transformText(e, t, n) {
		let r = this.sheet(e);
		if (!r || this._gridLocked(r)) return 0;
		let i = N(t), a = {
			trim: (e) => e.split("\n").map((e) => e.trim().replace(/[^\S\n]+/g, " ")).join("\n").trim(),
			upper: (e) => e.toUpperCase(),
			lower: (e) => e.toLowerCase(),
			proper: (e) => e.toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (e, t, n) => t + n.toUpperCase()),
			number: (e) => {
				let t = Ue(e.trim());
				return t && t.f == null && t.v != null && typeof t.v != "string" ? t : null;
			}
		}[n];
		if (!a) return 0;
		let o = [];
		for (let [e, t] of r.cells) {
			if (t.f != null || typeof t.v != "string") continue;
			let { r: s, c } = P(e);
			if (s < i.r1 || s > i.r2 || c < i.c1 || c > i.c2) continue;
			if (n === "number") {
				if (r.tables.some((e) => A(e).header === s && c >= e.range.c1 && c <= e.range.c2)) continue;
				let e = a(t.v);
				if (!e) continue;
				let n = { ...t.s || {} };
				if (n.fmt === "text" && delete n.fmt, e.fmt && (!n.fmt || n.fmt === "general")) {
					for (let e of ot) delete n[e];
					n.fmt = e.fmt, e.dateStyle && !n.dateStyle && (n.dateStyle = e.dateStyle), e.cur && (n.cur = e.cur), Qe(n, e.fmt, t.v);
				}
				o.push({
					r: s,
					c,
					cell: {
						v: e.v,
						f: null,
						s: Object.keys(n).length ? n : void 0
					}
				});
				continue;
			}
			let l = a(t.v);
			l !== t.v && o.push({
				r: s,
				c,
				cell: {
					v: l,
					f: null,
					s: t.s
				}
			});
		}
		return o.length ? this.setCellsWithTableHeaders(e, o, n === "number" ? "Convert to numbers" : "Change text", i) || !1 : 0;
	}
	splitTextToColumns(e, t, n = null) {
		let r = this.sheet(e);
		if (!r || this._gridLocked(r)) return {
			rows: 0,
			cols: 0
		};
		let i = this.splitTextPlan(e, t, n);
		if (!i.entries) return {
			rows: 0,
			cols: 0,
			...i.reason ? { reason: i.reason } : {}
		};
		let { entries: a } = i;
		for (let { r: t, c: n } of a) if (this._coveredByMerge(e, t, n)) return {
			rows: 0,
			cols: 0,
			reason: "merged"
		};
		if (r.protectedRanges.length) {
			for (let { r: t, c: n } of a) if (this.lockedIn(e, {
				r1: t,
				c1: n,
				r2: t,
				c2: n
			})) return {
				rows: 0,
				cols: 0,
				reason: "protected"
			};
		}
		return this.setCellsWithTableHeaders(e, a, "Split text") ? {
			rows: i.rows,
			cols: i.cols
		} : {
			rows: 0,
			cols: 0
		};
	}
	splitTextPlan(e, t, n = null) {
		let r = this.sheet(e);
		if (!r) return {};
		let i = N(t), a = i.c1, o = [];
		for (let e = i.r1; e <= i.r2; e++) {
			let t = r.cells.get(z(e, a));
			t && t.f == null && typeof t.v == "string" && o.push({
				r: e,
				cell: t
			});
		}
		if (!o.length) return {};
		let s, c = n && typeof n == "object" ? n : null;
		if (c) s = o.map(({ r: e, cell: t }) => ({
			r: e,
			cell: t,
			parts: kp(t.v, {
				...Op,
				...c
			})
		}));
		else {
			let e = n || Ap(o.map((e) => e.cell.v));
			if (!e) return {};
			let t = (t) => (Dp(t.replace(/\r/g, "").replace(/\n/g, ""), e)[0] || []).map((e) => e.replace(/\u0001/g, "\r").replace(/\u0002/g, "\n"));
			s = o.map(({ r: n, cell: r }) => ({
				r: n,
				cell: r,
				parts: e === " " ? r.v.trim().split(/\s+/) : t(r.v)
			}));
		}
		let l = c?.formats || [], u = c?.dest || {
			r: i.r1,
			c: a
		}, d = [], f = 1;
		for (let { r: t, parts: n } of s) {
			let r = u.r + (t - i.r1), a = 0;
			n.forEach((t, n) => {
				let i = l[n] || "general";
				if (i === "skip") return;
				let o = u.c + a++, s = this.styleAt(e, r, o);
				d.push({
					r,
					c: o,
					cell: cg(t.trim(), i === "text" ? {
						...s || {},
						fmt: "text"
					} : s)
				});
			}), f = Math.max(f, a);
		}
		return u.c + f > Math.max(r.cols, 16384) || u.r + (i.r2 - i.r1) >= Math.max(r.rows, 1048576) ? { reason: "room" } : d.length ? {
			entries: d,
			rows: o.length,
			cols: f
		} : {};
	}
	removeEmptyRows(e, t) {
		let n = this.sheet(e);
		if (!n || this._gridLocked(n)) return 0;
		let r = N(t), i = /* @__PURE__ */ new Set();
		for (let e of n.cells.keys()) {
			let t = n.cells.get(e);
			(t.v != null || t.f != null) && i.add(P(e).r);
		}
		for (let e of this._ensureSpills(n).cover.keys()) i.add(P(e).r);
		for (let e of n.notes.keys()) i.add(P(e).r);
		for (let e of n.comments.keys()) i.add(P(e).r);
		let a = Math.min(r.r2, n.rows - 1);
		for (let e of this._fixedArrays(n).ranges) for (let t = Math.max(e.r1, r.r1), n = Math.min(e.r2, a); t <= n; t++) i.add(t);
		for (let e of n.merges) for (let t = Math.max(e.r1, r.r1), n = Math.min(e.r2, a); t <= n; t++) i.add(t);
		let o = [];
		for (let e = r.r1; e <= a; e++) i.has(e) || o.push(e);
		let s = (e) => n.protectedRanges.some(({ range: t }) => t.r1 <= e && t.r2 >= e), c = o.filter((e) => !s(e));
		return c.length < o.length && this.lockedIn(e, {
			r1: o.find(s),
			r2: o.find(s),
			c1: 0,
			c2: Ie
		}), c.length ? (this.deleteLines(e, "row", c.map((e) => ({
			from: e,
			to: e
		})), "Remove empty rows"), c.length) : 0;
	}
	removeDuplicates(e, t, { header: n = !1, columns: r = null } = {}) {
		let i = this.sheet(e);
		if (!i || this._gridLocked(i)) return !1;
		let a = N(t), o = this._dataRowsOnly(i, a);
		if (!o) return !1;
		let s = i.tables.find((e) => o.r1 > e.range.r1 && o.r2 <= e.range.r2 && o.c1 >= e.range.c1 && o.c2 <= e.range.c2) || null, c = n && !s ? o.r1 + 1 : o.r1;
		if (c > o.r2) return 0;
		if (this.lockedIn(e, {
			...o,
			r1: c
		})) return !1;
		let l = r ? new Set(r) : o.c1 !== a.c1 || o.c2 !== a.c2 ? new Set(Array.from({ length: a.c2 - a.c1 + 1 }, (e, t) => a.c1 + t)) : null, u = /* @__PURE__ */ new Set(), d = [], f = 0;
		for (let t = c; t <= o.r2; t++) {
			let n = [], r = [], a = !0;
			for (let s = o.c1; s <= o.c2; s++) {
				let o = ag(i.cells.get(z(t, s)));
				n.push(o);
				let c = o && (o.v != null || o.f != null) ? this._compute(i, t, s) : null;
				c != null && c !== "" && (a = !1), !(l && !l.has(s)) && r.push(this.getDisplay(e, t, s).toLowerCase());
			}
			let s = JSON.stringify(r);
			if (!a && u.has(s)) {
				f++;
				continue;
			}
			a || u.add(s), d.push({
				r: t,
				cells: n
			});
		}
		if (!f) return 0;
		let p = [], m = [], h = new Set(d.map((e) => e.r));
		d.forEach((e, t) => {
			let n = c + t;
			e.cells.forEach((t, r) => {
				let a = o.c1 + r, s = t;
				t?.f != null && e.r !== n && (s = {
					...t,
					f: F(t.f, n - e.r, 0)
				}), p.push({
					r: n,
					c: a,
					cell: s
				});
				let c = i.notes.get(z(e.r, a));
				c && e.r !== n && m.push({
					from: {
						r: e.r,
						c: a
					},
					to: {
						r: n,
						c: a
					},
					note: c
				});
			});
		});
		for (let e = c + d.length; e <= o.r2; e++) for (let t = o.c1; t <= o.c2; t++) p.push({
			r: e,
			c: t,
			cell: null
		});
		for (let e = c; e <= o.r2; e++) if (!h.has(e)) for (let t = o.c1; t <= o.c2; t++) i.notes.has(z(e, t)) && m.push({
			from: {
				r: e,
				c: t
			},
			to: null,
			note: null
		});
		return this.transaction("Remove duplicates", () => {
			if (i.styleResets.length) {
				let e = new Map(d.map((e, t) => [e.r, c + t]));
				this._setStyleResets(i, Af(i.styleResets, {
					...o,
					r1: c
				}, "row", (t) => e.get(t)), "Remove duplicates");
			}
			this.setCells(e, p, "Remove duplicates");
			for (let t of m) t.to || this.setNote(e, t.from.r, t.from.c, null);
			this._moveNotes(e, m.filter((e) => e.to)), _f(this, e, {
				...o,
				r1: c
			}, "row", new Map(d.map((e, t) => [e.r, c + t]))), s && this.resizeTable(e, s.id, {
				...s.range,
				r2: s.range.r2 - f
			}), this._refilterRearranged(i, {
				r1: c,
				r2: o.r2
			}, "Remove duplicates");
		}), f;
	}
	specialCells(e, t, n, r = 500, i = null) {
		let a = this.sheet(e);
		if (!a) return [];
		let o = N(t), s = (e, t) => e >= o.r1 && e <= o.r2 && t >= o.c1 && t <= o.c2, c = [], l = i || {
			r: o.r1,
			c: o.c1
		};
		if (n === "visible") {
			let e = Math.min(o.r2, a.rows - 1), t = Math.min(o.c2, a.cols - 1), n = (e, t, n) => {
				let r = [];
				for (let i = e; i <= t; i++) {
					if (n(i)) continue;
					let e = r[r.length - 1];
					e && e[1] === i - 1 ? e[1] = i : r.push([i, i]);
				}
				return r;
			}, i = n(o.r1, e, (e) => a.hiddenRows.has(e) || a.filterHidden.has(e)), s = n(o.c1, t, (e) => a.hiddenCols.has(e)), c = [];
			for (let [e, t] of s) for (let [n, a] of i) {
				if (c.length >= r) return c.truncated = !0, c;
				c.push({
					r1: n,
					c1: e,
					r2: a,
					c2: t
				});
			}
			return c;
		}
		if (n === "currentRegion") {
			let t = this.dataRegion(e, l.r, l.c);
			return t ? [t] : [];
		}
		if (n === "lastCell") {
			let t = this.usedRange(e);
			return t ? [{
				r1: t.r2,
				c1: t.c2,
				r2: t.r2,
				c2: t.c2
			}] : [];
		}
		if (n === "conditionalFormats" || n === "validation") {
			let e = n === "validation" ? a.validations : a.rules, t = [];
			for (let n of e) {
				let e = n.range && U(n.range, o);
				e && !t.some((t) => t.r1 === e.r1 && t.c1 === e.c1 && t.r2 === e.r2 && t.c2 === e.c2) && t.push(e);
			}
			return t.slice(0, r);
		}
		if (n === "precedents" || n === "dependents") {
			let t = (n === "precedents" ? this.precedents(e, l.r, l.c) : this.dependents(e, l.r, l.c)).filter((t) => t.sheetId === e);
			for (let { r: e, c: n } of t) c.push({
				r: e,
				c: n
			});
		} else if (n === "rowDiff" || n === "colDiff") {
			let t = this.usedRange(e);
			if (!t) return [];
			let r = Math.min(o.r2, t.r2), i = Math.min(o.c2, t.c2);
			if ((r - o.r1 + 1) * (i - o.c1 + 1) > 4e5) return [];
			let s = (t, n) => {
				let r = a.cells.get(z(t, n));
				return r?.f == null ? this.getDisplay(e, t, n) : `=${r.f}`;
			};
			for (let e = o.c1; e <= i; e++) for (let t = o.r1; t <= r; t++) {
				let r = n === "rowDiff" ? s(t, l.c) : s(l.r, e);
				(n === "rowDiff" ? e !== l.c : t !== l.r) && s(t, e) !== r && c.push({
					r: t,
					c: e
				});
			}
		} else if (n === "blanks") {
			let t = this.usedRange(e);
			if (!t || (o = {
				r1: Math.max(o.r1, t.r1),
				c1: Math.max(o.c1, t.c1),
				r2: Math.min(o.r2, t.r2),
				c2: Math.min(o.c2, t.c2)
			}, o.r1 > o.r2 || o.c1 > o.c2 || (o.r2 - o.r1 + 1) * (o.c2 - o.c1 + 1) > 4e5)) return [];
			for (let t = o.c1; t <= o.c2; t++) for (let n = o.r1; n <= o.r2; n++) {
				let r = a.cells.get(z(n, t));
				(!r || r.v == null && r.f == null) && !this.spillAt(e, n, t) && c.push({
					r: n,
					c: t
				});
			}
		} else if (n === "notes") for (let e of a.notes.keys()) {
			let t = P(e);
			s(t.r, t.c) && c.push(t);
		}
		else for (let [e, t] of a.cells) {
			if (t.v == null && t.f == null) continue;
			let r = P(e);
			if (!s(r.r, r.c)) continue;
			let i = t.f != null, o = !1;
			n === "formulas" ? o = i : n === "constants" ? o = !i : n === "numbers" ? o = !i && typeof t.v == "number" : n === "text" ? o = !i && typeof t.v == "string" : n === "errors" && (o = H(this._compute(a, r.r, r.c))), o && c.push(r);
		}
		c.sort((e, t) => e.c - t.c || e.r - t.r);
		let u = [];
		for (let { r: e, c: t } of c) {
			let n = u[u.length - 1];
			if (n && n.c1 === t && n.r2 === e - 1) n.r2 = e;
			else {
				if (u.length >= r) {
					u.truncated = !0;
					break;
				}
				u.push({
					r1: e,
					c1: t,
					r2: e,
					c2: t
				});
			}
		}
		return u;
	}
	goalSeek(e, t, n, r, { maxIter: i = 200, tol: a = 1e-9 } = {}) {
		let o = this.sheet(e);
		if (!o) return {
			ok: !1,
			reason: "No such sheet"
		};
		if (this._gridLocked(o)) return {
			ok: !1,
			reason: "The sheet is protected"
		};
		if (this.lockedAt(e, r.r, r.c)) return {
			ok: !1,
			reason: "The cell to change is protected"
		};
		let s = z(t.r, t.c), c = z(r.r, r.c), l = o.cells.get(s);
		if (!l || l.f == null) return {
			ok: !1,
			reason: "The cell to set must contain a formula"
		};
		if (s === c) return {
			ok: !1,
			reason: "Choose a different cell to change"
		};
		let u = o.cells.get(c);
		if (u && u.f != null) return {
			ok: !1,
			reason: "The cell to change must hold a number, not a formula"
		};
		if (u?.v == null && this.spillAt(e, r.r, r.c)) return {
			ok: !1,
			reason: "The cell to change shows part of an array formula's result"
		};
		if (!Number.isFinite(n)) return {
			ok: !1,
			reason: "Enter a number to reach"
		};
		let d = u ? ag(u) : null, f = typeof u?.v == "number" ? u.v : 0, p = !1, m = (r) => {
			o.cells.set(c, {
				v: r,
				f: null,
				s: d?.s
			}), this._invalidate();
			let i = this.getValue(e, t.r, t.c);
			return typeof i == "number" && Number.isFinite(i) ? i - n : NaN;
		}, h = (e) => Math.abs(e) <= a * Math.max(1, Math.abs(n)), g = null, _ = 0, v = f, y = m(v);
		if (Number.isNaN(y) && (v = 1, y = m(v)), Number.isNaN(y)) g = NaN;
		else if (h(y)) g = v, p = v === f;
		else {
			let e = v + (v === 0 ? 1 : Math.abs(v) * .05), t = m(e);
			for (; _ < i; _++) {
				if (Number.isNaN(t)) {
					e = (v + e) / 2, t = m(e);
					continue;
				}
				if (h(t)) {
					g = e;
					break;
				}
				let n = t - y;
				if (n === 0) {
					let n = (e - v) * 2 || 1;
					v = e, y = t, e += n, t = m(e);
					continue;
				}
				let r = e - t * (e - v) / n;
				if (!Number.isFinite(r)) break;
				v = e, y = t, e = r, t = m(e);
			}
			g === null && !Number.isNaN(t) && Math.abs(t) <= 1e-6 * Math.max(1, Math.abs(n)) && (g = e);
		}
		let b = g;
		if (Number.isFinite(g)) {
			let e = Number(g.toPrecision(12));
			Number.isFinite(e) && e !== g && h(m(e)) && (b = e);
		}
		return d ? o.cells.set(c, d) : o.cells.delete(c), this._invalidate(), g === null || Number.isNaN(g) ? {
			ok: !1,
			reason: Number.isNaN(g) ? "The formula does not produce a number" : "Could not find a value that reaches the goal",
			iterations: _
		} : p ? {
			ok: !0,
			value: f,
			result: this.getValue(e, t.r, t.c),
			iterations: _
		} : (this.setCells(e, [{
			r: r.r,
			c: r.c,
			cell: {
				v: b,
				f: null,
				s: d?.s
			}
		}], "Goal seek"), {
			ok: !0,
			value: b,
			result: this.getValue(e, t.r, t.c),
			iterations: _
		});
	}
	precedents(e, t, n, r = 5e3) {
		let i = this.sheet(e), a = i?.cells.get(z(t, n));
		if (!a || a.f == null) return [];
		let o = [], s = /* @__PURE__ */ new Set(), c = (i, a) => {
			let c = this.usedRange(i.id) || {
				r1: 0,
				c1: 0,
				r2: -1,
				c2: -1
			}, l = a.kind === "cols" ? 0 : a.r1, u = a.kind === "cols" ? Math.max(c.r2, l) : Math.min(a.r2, i.rows - 1), d = a.kind === "rows" ? 0 : a.c1, f = a.kind === "rows" ? Math.max(c.c2, d) : Math.min(a.c2, i.cols - 1);
			for (let a = l; a <= u; a++) for (let c = d; c <= f; c++) {
				if (o.length >= r) return;
				if (a === t && c === n && i.id === e) continue;
				let l = `${i.id}:${a},${c}`;
				s.has(l) || (s.add(l), o.push({
					sheetId: i.id,
					r: a,
					c
				}));
			}
		};
		for (let { ref: e, name: s } of this._formulaRefs(a.f, i.name, {
			r: t,
			c: n
		})) {
			let t = this.sheetByName(e.sheet);
			if (t && c(t, e), o.length >= r) break;
		}
		return o;
	}
	dependents(e, t, n, r = 5e3) {
		let i = this.sheet(e);
		if (!i) return [];
		let a = [];
		for (let o of this.sheets) for (let [s, c] of o.cells) {
			if (c.f == null) continue;
			let l = P(s);
			if ((o.id !== e || l.r !== t || l.c !== n) && this._formulaRefs(c.f, o.name, l).some(({ ref: e }) => R(e.sheet, i.name) ? t >= e.r1 && t <= e.r2 && n >= e.c1 && n <= e.c2 : !1) && (a.push({
				sheetId: o.id,
				r: l.r,
				c: l.c
			}), a.length >= r)) return a;
		}
		return a;
	}
	_formulaRefs(e, t, n = null) {
		let r;
		try {
			r = be(e);
		} catch {
			return [];
		}
		let i = [];
		for (let e of r) if (e.type === "ref") {
			let n = B(e.text, e.sheet);
			if (!n) continue;
			let r = e.sheetEnd ? this.sheetsBetween(e.sheet, e.sheetEnd) || [] : [n.sheet ?? t];
			for (let t of r) {
				let r = e.spill ? this.spillRangeAt(this.sheetByName(t)?.id, n.r1, n.c1) : null;
				i.push({ ref: r ? {
					...n,
					kind: "range",
					...r,
					sheet: t
				} : {
					...n,
					sheet: t
				} });
			}
		} else if (e.type === "name") {
			let r = this.namedRef(e.value, e.sheet ?? t, n || {
				r: 0,
				c: 0
			});
			r && i.push({
				ref: {
					kind: "range",
					...r
				},
				name: e.value
			});
		} else if (e.type === "tref") {
			let r = this.sheetByName(t), a = r ? this._resolveTableRef(r, n || {
				r: -1,
				c: -1
			}, e.table, e.spec) : null;
			a && !H(a) && i.push({ ref: a });
		}
		return i;
	}
	insertRows(e, t, n = 1) {
		let r = this.sheet(e)?.tables.filter((e) => e.totalsRow && e.range.r2 === t) || [];
		if (!r.length) return this._insert(e, "row", t, n);
		let i = !1;
		return this.transaction("Insert rows", () => {
			if (i = this._insert(e, "row", t, n), !i) return;
			let a = this.sheet(e), o = Array.from({ length: n }, (e, n) => t + n);
			for (let e of r) {
				let r = G(a).find((t) => t.range.r1 === e.range.r1 && t.range.c1 === e.range.c1 && t.range.c2 === e.range.c2);
				r && this._setFilter(a, {
					...r,
					range: {
						...r.range,
						r2: t - 1 + n
					}
				}, "Insert rows", {
					show: o,
					target: r
				}), this._growTableDependents(a, e, t - 1, t - 1 + n, "Insert rows");
			}
		}), i;
	}
	insertCols(e, t, n = 1) {
		return this._insert(e, "col", t, n);
	}
	deleteRows(e, t, n = 1) {
		n >= 1 && this._deleteLines(e, "row", [{
			from: t,
			to: t + n - 1
		}]);
	}
	deleteCols(e, t, n = 1) {
		n >= 1 && this._deleteLines(e, "col", [{
			from: t,
			to: t + n - 1
		}]);
	}
	deleteLines(e, t, n, r = null) {
		return this._deleteLines(e, t, n, r);
	}
	insertCells(e, t, n = "down", r = null) {
		return this._shiftBlock(e, t, n === "right" ? "col" : "row", !1, r);
	}
	deleteCells(e, t, n = "up") {
		return this._shiftBlock(e, t, n === "left" ? "col" : "row", !0);
	}
	_shiftBlock(e, t, n, r, i = null) {
		let a = this.sheet(e);
		if (!a || this._gridLocked(a)) return !1;
		let o = N(t);
		if (!Fg(o) || this.pivotBlockEditBlocked(e, o, n, r) || r && this.lockedIn(e, o)) return !1;
		let s = n === "row" ? o.r1 : o.c1, c = n === "row" ? o.r2 - o.r1 + 1 : o.c2 - o.c1 + 1, l = n === "row" ? o.c1 : o.r1, u = n === "row" ? o.c2 : o.r2, d = (e, t) => n === "row" ? t >= l && t <= u : e >= l && e <= u, f = n === "row" ? "r1" : "c1", p = n === "row" ? "r2" : "c2", m = n === "row" ? "c1" : "r1", h = n === "row" ? "c2" : "r2", g = (e) => e[m] >= l && e[h] <= u, _ = (e) => !(e[h] < l || e[m] > u) && e[p] >= s;
		for (let e of this._fixedArrays(a).ranges) {
			if (!_(e)) continue;
			let t = !g(e) || !r && e[f] < s || r && e[f] < s + c && !(s <= e[f] && s + c > e[p]), i = !r && e[p] + c > (n === "row" ? 1048575 : 16383);
			if (t || i) return this._arrayRefused(a, e, i ? "bounds" : "partial"), !1;
		}
		for (let { range: e } of a.tables) if (_(e) && (!g(e) || r && n === "row" && s <= e.r1 && s + c > e.r1 && s + c <= e.r2)) return !1;
		for (let e of a.merges) if (_(e) && !g(e)) return !1;
		for (let e of a.protectedRanges) if (_(e.range) && !g(e.range)) return !1;
		let v = n === "row" ? je : Ie, y = (e) => {
			let t = { ...e };
			return r ? (t[f] = e[f] >= s + c ? e[f] - c : e[f] >= s ? s : e[f], t[p] = e[p] >= s + c ? e[p] - c : e[p] >= s ? s - 1 : e[p]) : e[f] >= s ? (t[f] += c, t[p] += c) : e[p] >= s && (t[p] += c), r || (t[p] > v && (t[p] = v), t[f] > v && (t[f] = v)), t;
		};
		if (!r && i?.merges?.length) {
			let t = Rf(i.merges, o.r2 - o.r1 + 1, o.c2 - o.c1 + 1, o.r1, o.c1, {
				rows: 1,
				cols: 1
			}, !1, {
				rows: je + 1,
				cols: Ie + 1
			});
			if (!t) return this._emit("merge-paste", e, { reason: "invalid" }), !1;
			let n = zf(a.merges.map((e) => g(e) ? y(e) : e), t);
			if (n.error || n.displacedAnchor) return this._emit("merge-paste", e, { reason: "overlap" }), !1;
			for (let n of a.tables) {
				let r = {
					...n,
					range: g(n.range) ? y(n.range) : n.range
				};
				if (t.some((e) => U(e, {
					...r.range,
					r2: A(r).dataEnd
				}))) return this._emit("merge-paste", e, { reason: "table" }), !1;
			}
			for (let e = 0; e < (i.cells?.length || 0); e++) for (let n = 0; n < i.cells[e].length; n++) {
				let r = Ci(i.cells[e][n]?.array), s = r && {
					r1: o.r1 + e,
					c1: o.c1 + n,
					r2: o.r1 + e + r.rows - 1,
					c2: o.c1 + n + r.cols - 1
				};
				if (s && t.some((e) => U(e, s))) return this._arrayRefused(a, s, "overlap"), !1;
			}
		}
		let b = (e) => r ? e >= s + c ? e - c : e >= s ? null : e : e >= s ? e + c : e, x = o[p];
		if (!r) {
			let e = a.protectedRanges.find((e) => g(e.range) && e.range[f] < s && e.range[p] >= s && Math.min(e.range[p] + c, v) > e.range[p]);
			if (e) return this._emit("protected", a.id, {
				range: e.range,
				description: e.description
			}), !1;
			let t = (e, t) => {
				let r = n === "row" ? e : t;
				d(e, t) && r >= s && (x = Math.max(x, r + c));
			}, r = (e) => {
				g(e) && e[p] >= s && e[p] < v && (x = Math.max(x, e[p] + c));
			};
			for (let e of [
				a.cells,
				a.notes,
				a.comments
			]) for (let n of e.keys()) {
				let { r: e, c: r } = P(n);
				t(e, r);
			}
			for (let e of a.sparklineGroups) for (let n of e.sparklines) {
				let e = B(n.ref);
				t(e.r1, e.c1);
			}
			for (let e of a.merges) r(e);
			for (let e of [a.protectedRanges, a.tables]) for (let t of e) r(t.range);
			for (let e of [a.rules, a.validations]) for (let { range: t } of e) _(t) && t[p] < v && (x = Math.max(x, t[p] + c));
			for (let { range: e } of a.styleResets) _(e) && e[p] >= s && (e[f] > 0 || e[p] < v) && (x = Math.max(x, e[p] + c));
			for (let e of G(a)) r(e.range);
			for (let e of a.charts) t(e.anchor.r, e.anchor.c), r(e.range);
			if (x > v) return !1;
		}
		let S = r ? "Delete cells" : "Insert cells";
		return this._structural(S, () => {
			r && this._removeNativePivots((this.nativePivots?.tables || []).filter((t) => {
				let r = t.owner === e && B(t.ref || "");
				return r && g(r) && !ke(r, n, s, c);
			}), S, !0);
			let t = n === "row" ? {
				..._n,
				c1: l,
				c2: u
			} : {
				..._n,
				r1: l,
				r2: u
			};
			a.styleResets = kf(a.styleResets, n, s, c, r, t), a.ignoredErrors = yd(a.ignoredErrors, n, s, c, r, t);
			for (let e of this.sheets) {
				let t = {
					ownerSheet: e.name,
					sheetName: a.name,
					axis: n,
					at: s,
					count: c,
					remove: r,
					bandStart: l,
					bandEnd: u,
					sheetsBetween: (e, t) => this.sheetsBetween(e, t),
					newId: ig
				};
				e.rules = zp(e.rules, "value", t), e.validations = zp(e.validations, "source", t), ua(e, (e) => Jp(e, t)), G(e).length || (e.filterHidden = /* @__PURE__ */ new Set());
			}
			let i = /* @__PURE__ */ new Map();
			for (let [e, t] of a.cells) {
				let { r, c: a } = P(e);
				if (!d(r, a)) {
					i.set(e, t);
					continue;
				}
				let o = b(n === "row" ? r : a);
				o != null && i.set(n === "row" ? z(o, a) : z(r, o), t);
			}
			a.cells = i;
			let o = /* @__PURE__ */ new Map();
			for (let [e, t] of a.notes) {
				let { r, c: i } = P(e);
				if (!d(r, i)) {
					o.set(e, t);
					continue;
				}
				let a = b(n === "row" ? r : i);
				a != null && o.set(n === "row" ? z(a, i) : z(r, a), t);
			}
			a.notes = o, a.comments = gf(a.comments, (e, t) => {
				if (!d(e, t)) return {
					r: e,
					c: t
				};
				let r = b(n === "row" ? e : t);
				return r == null ? null : n === "row" ? {
					r,
					c: t
				} : {
					r: e,
					c: r
				};
			}), a.sparklineGroups = cu(a.sparklineGroups, (e) => {
				if (!d(e.r1, e.c1)) return e;
				let t = b(n === "row" ? e.r1 : e.c1);
				return t == null ? null : {
					...e,
					...n === "row" ? {
						r1: t,
						r2: t
					} : {
						c1: t,
						c2: t
					}
				};
			}), a.merges = a.merges.filter((e) => g(e) || !_(e)).map((e) => g(e) ? y(e) : e).filter((e) => e[p] >= e[f] && (e.r1 !== e.r2 || e.c1 !== e.c2)), a.protectedRanges = a.protectedRanges.map((e) => g(e.range) ? {
				...e,
				range: y(e.range)
			} : e).filter((e) => e.range[p] >= e.range[f]), Em(a, (e) => g(e) ? y(e) : e), a.tables = a.tables.map((e) => {
				if (!_(e.range)) return e;
				let t = y(e.range);
				if (t.r2 < t.r1 || t.c2 < t.c1) return null;
				let i = e.calcRow ?? A(e).dataStart, a = r && n === "row" && i >= s && i < s + c ? s + c - i : 0, o = n === "col" ? lg(e.calc, e.range.c1, s, c, r) : Object.fromEntries(Object.entries(e.calc || {}).map(([e, t]) => [e, a ? F(t, a, 0) : t])), l = r && n === "row" && e.range.r2 >= s && e.range.r2 < s + c;
				return {
					...e,
					range: t,
					calc: o,
					totalsRow: e.totalsRow && !l,
					...n === "col" && e.calcArray ? { calcArray: lg(e.calcArray, e.range.c1, s, c, r) } : {},
					...n === "row" ? { calcRow: b(i) ?? s } : {}
				};
			}).filter(Boolean), a.charts = a.charts.map((e) => {
				let t = { ...e.anchor };
				if (e.anchorMode !== "absolute" && d(t.r, t.c)) {
					let e = n === "row" ? t.r : t.c, i = r ? e >= s + c ? e - c : e >= s ? s : e : b(e);
					n === "row" ? t.r = i : t.c = i;
				}
				let i = e.range;
				return g(e.range) && (i = y(e.range), i[p] < i[f] && (i[p] = i[f])), {
					...e,
					range: i,
					anchor: t,
					...xi(e, (e) => {
						if (d(e.r, e.c)) {
							let t = n === "row" ? "r" : "c", i = e[t];
							r && i >= s && i < s + c && (e[n === "row" ? "dy" : "dx"] = 0), e[t] = r ? i >= s + c ? i - c : i >= s ? s : i : Math.min(n === "row" ? je : Ie, b(i));
						}
						return e;
					})
				};
			}), r || (n === "row" ? a.rows = Math.max(a.rows, x + 1) : a.cols = Math.max(a.cols, x + 1)), this.nativePivots = Kt(this.nativePivots, e, (e) => g(e) ? r ? ke(e, n, s, c) : Me(e, n, s, c) : e);
			let m = (e, t) => I(e, (e) => {
				let i = e.sheet ?? t;
				return !R(i, a.name) || e.kind === "cols" || e.kind === "rows" || !g(e) ? e : r ? ke(e, n, s, c) : Me(e, n, s, c);
			});
			for (let e of this.sheets) {
				e.sparklineGroups = su(e.sparklineGroups, (t) => m(t, e.name));
				for (let t of e.cells.values()) t.f != null && (t.f = m(t.f, e.name));
				e.tables = e.tables.map((t) => t.calc ? {
					...t,
					calc: Object.fromEntries(Object.entries(t.calc).map(([t, n]) => [t, m(n, e.name)]))
				} : t);
			}
			if (this.names = this.names.map((e) => ({
				...e,
				ref: m(e.ref, e.sheet || null)
			})), !r && n === "row") {
				for (let e of a.tables) if (e.range.r1 < s && s + c - 1 <= A(e).dataEnd) for (let t = s; t < s + c; t++) for (let { r: n, c: r, cell: i } of this._calculatedRowEntries(a, e, t)) a.cells.set(z(n, r), i);
			}
			this._refreshFilters(this.sheets);
		}), !0;
	}
	async inspectPivotLayout(e, t = null) {
		let n = (this.nativePivots?.tables || []).filter((n) => L(n.name) === L(e) && (t == null || n.owner === t));
		if (n.length !== 1) throw Error("Missing or ambiguous native PivotTable");
		let r = n[0], i = this.nativePivots.caches.find((e) => e.key === r.cache);
		if (!i) throw Error("Missing native pivot cache");
		return (await import("./native-pivot-layout-DxgbSQ6K.js").then((e) => e.r)).readNativePivotLayout(r, i);
	}
	async evaluateModelMeasure(e, t, n = {}) {
		return (await import("./data-model-evaluate-Dx9ZczWf.js").then((e) => e.n)).evaluateDataModelMeasure(this, e, t, n);
	}
	async refreshDataModel(e = {}) {
		return (await import("./data-model-refresh-B7VVh0Fi.js")).refreshLinkedModelReports(this, e);
	}
	pivotMoveEditBlocked(e, t, n, r) {
		let i = Yt(this.nativePivots, e, t, n, r);
		if (!i) for (let a of this.nativePivots?.tables || []) {
			if (a.owner !== e) continue;
			let o = B(a.ref || "");
			if (!o || o.r1 < t.r1 || o.r2 > t.r2 || o.c1 < t.c1 || o.c2 > t.c2) continue;
			let s = r.r1 - t.r1, c = r.c1 - t.c1;
			if (this.sheet(n).tables.some((e) => e.range.r1 <= o.r2 + s && e.range.r2 >= o.r1 + s && e.range.c1 <= o.c2 + c && e.range.c2 >= o.c1 + c)) {
				i = {
					pivot: a,
					range: o,
					reason: "table-overlap"
				};
				break;
			}
		}
		return i ? (this._emit("pivot-edit", n, {
			name: i.pivot.name,
			range: i.range,
			reason: i.reason
		}), !0) : !1;
	}
	_setDependentCharts(e, t, n, r = !1) {
		if (r) {
			e.charts = t;
			return;
		}
		let i = e.charts, a = (t) => {
			let n = this.sheet(e.id) || e;
			n.charts = t, this._changed("layout", n.id);
		};
		a(t), this._push({
			label: n,
			undo: () => a(i),
			redo: () => a(t)
		});
	}
	_removeNativePivots(e, t, n = !1) {
		if (!e.length) return;
		let r = this.nativePivots, i = new Set(e), a = r.tables.filter((e) => !i.has(e)), o = {
			...r,
			tables: a,
			...It(r, a)
		};
		for (let r of this.sheets) {
			let i = !1, a = r.charts.map((t) => !t.pivotSource || t.pivotSource.standalone || !e.some((e) => qt(t.pivotSource.name, this.sheet(e.owner)?.name || "", e.name)) ? t : (i = !0, {
				...il(this, r.id, t),
				pivotSource: void 0
			}));
			i && this._setDependentCharts(r, a, t, n);
		}
		if (n) {
			this.nativePivots = o;
			return;
		}
		let s = (e) => {
			this.nativePivots = e, this._changed("pivots");
		};
		s(o), this._push({
			label: t,
			undo: () => s(r),
			redo: () => s(o)
		});
	}
	_moveNativePivots(e, t, n, r) {
		let i = this.nativePivots, a = Vt(i, e, t, n, r);
		if (i === a) return;
		let o = (e) => {
			this.nativePivots = e, this._changed("pivots", n);
		};
		if (o(a), this._push({
			label: "Move cells",
			undo: () => o(i),
			redo: () => o(a)
		}), e === n) return;
		let s = this.sheet(e).name, c = this.sheet(n).name, l = i.tables.filter((t, r) => t.owner === e && a.tables[r].owner === n);
		for (let e of this.sheets) {
			let t = !1, n = e.charts.map((e) => {
				let n = zt(e, l, s, c);
				return n !== e && (t = !0), n;
			});
			t && this._setDependentCharts(e, n, "Move cells");
		}
	}
	nativePivotOverlap(e, t) {
		for (let n of this.nativePivots?.tables || []) {
			if (n.owner !== e) continue;
			let r = B(n.ref);
			if (r && U(t, r)) return {
				pivot: n,
				range: r
			};
		}
		return null;
	}
	tableRowOccupied(e, t, n = null) {
		let r = this.sheet(e);
		if (!r) return !1;
		if (this.nativePivotOverlap(e, t) || r.tables.some((e) => e.id !== n && U(e.range, t)) || r.merges.some((e) => U(e, t)) || this._fixedArrays(r).overlapping(t).next().value) return !0;
		for (let e = t.c1; e <= t.c2; e++) {
			let n = z(t.r1, e);
			if (r.cells.has(n) || r.notes.has(n) || r.comments.has(n)) return !0;
		}
		return !1;
	}
	_tablePivotEditBlocked(e, t) {
		let n = this.nativePivotOverlap(e, t);
		return n ? (this._emit("pivot-edit", e, {
			name: n.pivot.name,
			range: n.range,
			reason: "table-overlap"
		}), !0) : !1;
	}
	pivotBlockEditBlocked(e, t, n, r) {
		let i = Gt(this.nativePivots, e, N(t), n, r);
		return i ? (this._emit("pivot-edit", e, {
			name: i.pivot.name,
			range: i.range,
			reason: i.reason
		}), !0) : !1;
	}
	pivotLineEditBlocked(e, t, n, r, i = null) {
		let a = Ht(this.nativePivots, e, t, n, r, i);
		return a ? (this._emit("pivot-edit", e, {
			name: a.pivot.name,
			range: a.range,
			reason: a.reason
		}), !0) : !1;
	}
	_insert(e, t, n, r) {
		let i = this.sheet(e);
		if (!i || r < 1 || this._gridLocked(i)) return !1;
		let a = t === "row" ? je : Ie;
		if (n > a || this.pivotLineEditBlocked(e, t, n, r)) return !1;
		let o = t === "row" ? "r2" : "c2", s = t === "row" ? "r1" : "c1";
		for (let e of this._fixedArrays(i).ranges) {
			if (e[s] < n && e[o] >= n) return this._arrayRefused(i, e), !1;
			if (e[o] >= n && e[o] + r > a) return this._arrayRefused(i, e, "bounds"), !1;
		}
		let c = i.protectedRanges.find((e) => e.range[s] < n && e.range[o] >= n && Math.min(e.range[o] + r, a) > e.range[o]);
		if (c) return this._emit("protected", i.id, {
			range: c.range,
			description: c.description
		}), !1;
		let l = -1, u = (e) => {
			e >= n && (l = Math.max(l, e + r));
		};
		for (let e of [
			i.cells,
			i.notes,
			i.comments
		]) for (let n of e.keys()) {
			let { r: e, c: r } = P(n);
			u(t === "row" ? e : r);
		}
		for (let e of i.merges) u(e[o]);
		for (let e of this._fixedArrays(i).ranges) u(e[o]);
		for (let { range: e } of i.styleResets) (e[s] > 0 || e[o] < a) && u(e[o]);
		for (let e of i.sparklineGroups) for (let t of e.sparklines) u(B(t.ref)[o]);
		for (let e of i.charts) u(t === "row" ? e.anchor.r : e.anchor.c);
		if (l > a) return !1;
		let d = (e) => e[o] > a ? {
			...e,
			[o]: a
		} : e;
		return this._structural(t === "row" ? "Insert rows" : "Insert columns", () => {
			this.nativePivots = Kt(this.nativePivots, e, (e) => Me(e, t, n, r)), this._adjustLineRules(i.name, t, n, r, !1);
			let c = (e, n) => !(t === "row" && i.tables.some((t) => A(t).header === e && n >= t.range.c1 && n <= t.range.c2)) && !i.merges.some((t) => e >= t.r1 && e <= t.r2 && n >= t.c1 && n <= t.c2), l = t === "row" ? {
				..._n,
				r1: n - 1,
				r2: n - 1
			} : {
				..._n,
				c1: n - 1,
				c2: n - 1
			}, u = i.styleResets.flatMap((e) => {
				let t = U(e.range, l);
				return t ? [{
					...e,
					range: t
				}] : [];
			});
			for (let e of i.merges) u = wf(u, e);
			if (t === "row") for (let e of i.tables) e.headerRow !== !1 && (u = wf(u, {
				...e.range,
				r2: e.range.r1
			}));
			u.length && (i.styleResets = Tf([...i.styleResets, ...u.map((e) => ({
				...e,
				range: {
					...e.range,
					[s]: n,
					[o]: n + r - 1
				}
			}))]));
			let f = [], p = /* @__PURE__ */ new Map();
			for (let [e, a] of i.cells) {
				let { r: i, c: o } = P(e), s = t === "row" && i >= n ? i + r : i, l = t === "col" && o >= n ? o + r : o;
				p.set(z(s, l), a), (t === "row" ? i : o) === n - 1 && a.s && Object.keys(a.s).length && c(i, o) && f.push({
					r: i,
					c: o,
					s: a.s
				});
			}
			for (let { r: e, c: i, s: o } of f) for (let s = n; s < n + r && s <= a; s++) p.set(z(t === "row" ? s : e, t === "row" ? i : s), {
				v: null,
				f: null,
				s: { ...o }
			});
			i.cells = p;
			let m = /* @__PURE__ */ new Map();
			for (let [e, a] of i.notes) {
				let { r: i, c: o } = P(e);
				m.set(z(t === "row" && i >= n ? i + r : i, t === "col" && o >= n ? o + r : o), a);
			}
			i.notes = m, i.comments = gf(i.comments, (e, i) => ({
				r: t === "row" && e >= n ? e + r : e,
				c: t === "col" && i >= n ? i + r : i
			}));
			let h = t === "row" ? i.rowHeights : i.colWidths, g = /* @__PURE__ */ new Map();
			for (let [e, t] of h) g.set(e >= n ? e + r : e, t);
			let _ = t === "row" ? i.rowStyles : i.colStyles, v = /* @__PURE__ */ new Map();
			for (let [e, t] of _) e + (e >= n ? r : 0) <= a && v.set(e >= n ? e + r : e, t);
			t === "row" ? i.rowStyles = v : i.colStyles = v;
			let y = t === "row" ? i.hiddenRows : i.hiddenCols, b = t === "row" ? je : Ie, x = new Set([...y].map((e) => e >= n ? e + r : e).filter((e) => e <= b)), S = t === "row" ? "rows" : "cols";
			if (i.groups[S].some((e) => e.collapsed && e.from < n && e.to >= n)) for (let e = n; e < n + r; e++) x.add(e);
			let C = (e) => {
				let t = { ...e };
				return e[s] >= n ? (t[s] += r, t[o] += r) : e[o] >= n && (t[o] += r), t;
			};
			if (i.merges = i.merges.map(C), Tr(i, (e) => d(C(e)), t), i.protectedRanges = i.protectedRanges.map((e) => ({
				...e,
				range: d(C(e.range))
			})), Em(i, (e) => d(C(e))), i.groups[S] = i.groups[S].map((e) => {
				let t = { ...e };
				return e.from >= n ? (t.from += r, t.to += r) : e.to >= n && (t.to += r), t;
			}), i.charts = i.charts.map((e) => {
				let i = { ...e.anchor };
				return e.anchorMode !== "absolute" && (t === "row" && i.r >= n && (i.r += r), t === "col" && i.c >= n && (i.c += r)), {
					...e,
					range: d(C(e.range)),
					anchor: i,
					...xi(e, (e) => {
						let i = t === "row" ? "r" : "c";
						return e[i] >= n && (e[i] = Math.min(t === "row" ? je : Ie, e[i] + r)), e;
					})
				};
			}), i.tables = i.tables.map((e) => {
				let i = e.calcRow ?? A(e).dataStart;
				return {
					...e,
					range: d(C(e.range)),
					calc: t === "col" ? lg(e.calc, e.range.c1, n, r, !1) : e.calc,
					...t === "col" && e.calcArray ? { calcArray: lg(e.calcArray, e.range.c1, n, r, !1) } : {},
					...t === "row" ? { calcRow: i >= n ? i + r : i } : {}
				};
			}), t === "col") for (let e of i.tables) {
				if (!(e.range.c1 < n && n + r - 1 <= e.range.c2)) continue;
				this._invalidate();
				let t = this.tableColumns(i.id, e).filter((t, i) => e.range.c1 + i < n || e.range.c1 + i >= n + r);
				if (e.headerRow === !1) {
					Pp(e, n - e.range.c1, r, (e, t) => this._freeColumnName(e, t));
					continue;
				}
				for (let a = n; a < n + r; a++) {
					let n = this._freeColumnName(t, a - e.range.c1);
					t.push(n);
					let r = i.cells.get(z(e.range.r1, a))?.s;
					i.cells.set(z(e.range.r1, a), {
						v: n,
						f: null,
						...r ? { s: r } : {}
					});
				}
			}
			if (t === "row" && ua(i, (e) => {
				let t = i.tables.find((t) => t.range.r1 === e.range.r1 && t.range.c1 === e.range.c1 && t.range.c2 === e.range.c2), n = t ? A(t).dataEnd : -1;
				return t && e.range.r2 < n ? {
					...e,
					range: {
						...e.range,
						r2: n
					}
				} : e;
			}), t === "row" ? (i.rowHeights = g, i.rowHeightModes = new Map([...i.rowHeightModes].map(([e, t]) => [e >= n ? e + r : e, t]).filter(([e]) => e <= je)), i.hiddenRows = x, i.rows = Math.min(i.rows + r, je + 1)) : (i.colWidths = g, i.hiddenCols = x, i.cols = Math.min(i.cols + r, Ie + 1), ie(i, (e) => e >= n ? e + r : e)), t === "row" && n < i.frozenRows && (i.frozenRows = Math.min(50, i.frozenRows + r)), t === "col" && n < i.frozenCols && (i.frozenCols = Math.min(20, i.frozenCols + r)), this._adjustFormulas(i.name, t, n, r, !1), t === "row") {
				for (let e of i.tables) if (e.range.r1 < n && n + r - 1 <= A(e).dataEnd) for (let t = n; t < n + r; t++) for (let { r: n, c: r, cell: a } of this._calculatedRowEntries(i, e, t)) i.cells.set(z(n, r), a);
			}
			if (this._refreshFilters(this.sheets), t === "row" && i.filterHidden?.size) for (let e = n; e < n + r; e++) i.filterHidden.delete(e);
		}), !0;
	}
	_deleteLines(e, t, n, r = null) {
		let i = this.sheet(e);
		if (!i || this._gridLocked(i)) return !1;
		let a = t === "row" ? i.rows : i.cols, o = Fe(n.map(({ from: e, to: t }) => ({
			from: Math.max(0, e),
			to: Math.min(t, a - 1)
		})));
		if (!o.count || this.pivotLineEditBlocked(e, t, 0, 0, o)) return !1;
		let s = o;
		for (let e of this._fixedArrays(i).ranges) {
			let n = t === "row" ? e.r1 : e.c1, r = t === "row" ? e.r2 : e.c2, a = o.runs.reduce((e, t) => e + Math.max(0, Math.min(r, t.to) - Math.max(n, t.from) + 1), 0);
			if (a && a !== r - n + 1) return this._arrayRefused(i, e), !1;
		}
		let c = o.runs.length === 1 && o.runs[0].from === 0 && o.runs[0].to === a - 1;
		for (let { from: n, to: r } of o.runs) if (this.lockedIn(e, t === "row" ? {
			r1: n,
			r2: r,
			c1: 0,
			c2: 16383
		} : {
			c1: n,
			c2: r,
			r1: 0,
			r2: 1048575
		})) return !1;
		c && (o = Fe([{
			from: 0,
			to: a - 2
		}]));
		let { runs: l } = o, u = t === "row" ? G(i).map((e) => ca(i, e)).filter(Boolean) : [], d = [], f = [];
		if (t === "row") {
			for (let { from: e, to: t } of l) for (let n of i.tables) if (!(n.headerRow === !1 || !(n.range.r1 >= e && n.range.r1 <= t && n.range.r2 > t))) {
				f.push({
					id: n.id,
					name: n.name,
					before: this.tableColumns(i.id, n)
				});
				for (let e = n.range.c1; e <= n.range.c2; e++) {
					let n = i.cells.get(z(t + 1, e));
					(n?.f != null || n?.v != null && typeof n.v != "string") && d.push({
						r: o.move(t + 1),
						c: e,
						cell: {
							v: this.getDisplay(i.id, t + 1, e) || null,
							f: null,
							s: n.s
						}
					});
				}
			}
		}
		return this._structural(r || (t === "row" ? "Delete rows" : "Delete columns"), () => {
			if (this._removeNativePivots((this.nativePivots?.tables || []).filter((n) => {
				let r = n.owner === e && B(n.ref || "");
				return r && !Ee(r, t, s);
			}), r || "Delete lines", !0), this.nativePivots = Kt(this.nativePivots, e, (e) => Ee(e, t, s)), c) {
				let e = a - 1;
				for (let n of [...i.cells.keys()]) {
					let { r, c: a } = P(n);
					(t === "row" ? r : a) === e && i.cells.delete(n);
				}
				for (let n of [...i.notes.keys()]) {
					let { r, c: a } = P(n);
					(t === "row" ? r : a) === e && i.notes.delete(n);
				}
				i.comments = gf(i.comments, (n, r) => (t === "row" ? n : r) === e ? null : {
					r: n,
					c: r
				}), (t === "row" ? i.rowHeights : i.colWidths).delete(e), t === "row" && i.rowHeightModes.delete(e), t === "col" && i.nativeWidths && delete i.nativeWidths.cols[e], (t === "row" ? i.rowStyles : i.colStyles).delete(e), (t === "row" ? i.hiddenRows : i.hiddenCols).delete(e);
				let n = t === "row" ? "r2" : "c2", r = (t) => t[n] <= e;
				i.sparklineGroups = cu(i.sparklineGroups, (e) => r(e) ? null : e), i.merges = i.merges.filter((e) => !r(e)), i.rules = i.rules.filter((e) => !r(e.range)), i.validations = i.validations.filter((e) => !r(e.range)), i.styleResets = kf(i.styleResets, t, e, 1, !0), i.ignoredErrors = yd(i.ignoredErrors, t, e, 1, !0), i.protectedRanges = i.protectedRanges.filter((e) => !r(e.range)), ua(i, (e) => r(e.range) ? null : e), G(i).length || (i.filterHidden = /* @__PURE__ */ new Set());
				let o = t === "row" ? "rows" : "cols";
				i.groups[o] = i.groups[o].filter((t) => t.to > e);
			}
			if (!o.count) {
				t === "row" ? i.rows = 100 : i.cols = 26;
				return;
			}
			for (let e = l.length - 1; e >= 0; e--) this._adjustLineRules(i.name, t, l[e].from, l[e].to - l[e].from + 1, !0);
			let n = /* @__PURE__ */ new Map();
			for (let [e, r] of i.cells) {
				let { r: i, c: a } = P(e), s = o.move(t === "row" ? i : a);
				s != null && n.set(t === "row" ? z(s, a) : z(i, s), r);
			}
			i.cells = n;
			let p = /* @__PURE__ */ new Map();
			for (let [e, n] of i.notes) {
				let { r, c: i } = P(e), a = o.move(t === "row" ? r : i);
				a != null && p.set(t === "row" ? z(a, i) : z(r, a), n);
			}
			i.notes = p, i.comments = gf(i.comments, (e, n) => {
				let r = o.move(t === "row" ? e : n);
				return r == null ? null : t === "row" ? {
					r,
					c: n
				} : {
					r: e,
					c: r
				};
			});
			let m = t === "row" ? i.rowHeights : i.colWidths, h = /* @__PURE__ */ new Map();
			for (let [e, t] of m) {
				let n = o.move(e);
				n != null && h.set(n, t);
			}
			let g = t === "row" ? i.rowStyles : i.colStyles, _ = /* @__PURE__ */ new Map();
			for (let [e, t] of g) {
				let n = o.move(e);
				n != null && _.set(n, t);
			}
			t === "row" ? i.rowStyles = _ : i.colStyles = _;
			let v = t === "row" ? i.hiddenRows : i.hiddenCols, y = new Set([...v].map((e) => o.move(e)).filter((e) => e != null)), b = t === "row" ? "r1" : "c1", x = t === "row" ? "r2" : "c2", S = (e) => ({
				...e,
				[b]: e[b] - o.before(e[b]),
				[x]: e[x] - o.before(e[x] + 1)
			});
			i.merges = i.merges.map(S).filter((e) => e[x] >= e[b] && (e.r1 !== e.r2 || e.c1 !== e.c2)), Tr(i, S, t);
			let C = t === "row" ? "rows" : "cols";
			i.groups[C] = i.groups[C].map((e) => {
				let t = S({
					r1: e.from,
					c1: e.from,
					r2: e.to,
					c2: e.to
				});
				return {
					...e,
					from: t[b],
					to: t[x]
				};
			}).filter((e) => e.to >= e.from), i.protectedRanges = i.protectedRanges.map((e) => ({
				...e,
				range: S(e.range)
			})).filter((e) => e.range[x] >= e.range[b]), Em(i, S), i.tables = i.tables.map((e) => {
				let n = e.calcRow ?? A(e).dataStart, r = t === "row" && o.deleted(n) ? o.next(n) - n : 0, i = e.calc, a = e.calcArray;
				if (t === "col") {
					let t = e.range.c1;
					for (let e = l.length - 1; e >= 0; e--) {
						let { from: n, to: r } = l[e];
						i = lg(i, t, n, r - n + 1, !0), a &&= lg(a, t, n, r - n + 1, !0), t = t > r ? t - (r - n + 1) : t >= n ? n : t;
					}
				} else i = Object.fromEntries(Object.entries(e.calc || {}).map(([e, t]) => [e, F(t, r, 0)]));
				let s = S(e.range);
				t === "col" && e.headerRow === !1 && (e = Fp(e, (e) => o.deleted(e)));
				let c = t === "row" && (o.deleted(e.range.r2) || s.r2 === s.r1);
				return {
					...e,
					range: s,
					calc: i,
					...a ? { calcArray: a } : {},
					totalsRow: e.totalsRow && !c,
					...t === "row" ? { calcRow: n - o.before(n) } : {}
				};
			}).filter((e) => e.range.c2 >= e.range.c1 && e.range.r2 >= e.range.r1);
			for (let { r: e, c: t, cell: n } of d) i.cells.set(z(e, t), n);
			f.length && this._invalidate();
			for (let { id: e, name: t, before: n } of f) {
				let r = i.tables.find((t) => t.id === e);
				if (!r) continue;
				let a = this.tableColumns(i.id, r), o = /* @__PURE__ */ new Set();
				for (let e = 0; e < a.length; e++) {
					let t = z(r.range.r1, r.range.c1 + e), n = i.cells.get(t);
					if (!o.has(a[e].toLowerCase()) || n?.v == null) {
						o.add(a[e].toLowerCase());
						continue;
					}
					let s = 2, c;
					do
						c = `${a[e]}${s++}`;
					while (o.has(c.toLowerCase()));
					o.add(c.toLowerCase()), a[e] = c, i.cells.set(t, {
						...n,
						v: c
					}), this._invalidate();
				}
				let s = w(n, a);
				if (s.size) {
					for (let e of this.sheets) {
						for (let [n, r] of e.cells) {
							if (r.f == null || !r.f.includes("[")) continue;
							let { r: i, c: a } = P(n);
							r.f = ue(r.f, t, s, this.tableAt(e.id, i, a)?.name || null);
						}
						e.tables = e.tables.map((e) => ({
							...e,
							calc: Object.fromEntries(Object.entries(e.calc || {}).map(([n, r]) => [n, ue(r, t, s, e.name)]))
						}));
						let n = (t) => (t.type === "list" && t.relativeSource !== !0 ? this.tableAt(e.id, 0, 0) : this.tableAt(e.id, t.range.r1, t.range.c1))?.name || null;
						Object.assign(e, this._ruleFormulaUpdates(e, (e, r) => ue(e, t, s, n(r))));
					}
					this.names = this.names.map((e) => ({
						...e,
						ref: ue(e.ref, t, s, null)
					}));
				}
			}
			for (let e of u) {
				let t = i.tables.find((t) => t.id === e.id);
				if (t && !G(i).some((e) => ca(i, e) === t)) {
					let e = {
						range: {
							r1: t.range.r1,
							c1: t.range.c1,
							r2: A(t).dataEnd,
							c2: t.range.c2
						},
						criteria: {}
					};
					i.filter ? i.otherFilters.push(e) : i.filter = e;
				}
			}
			i.charts = i.charts.map((e) => {
				let n = S(e.range);
				n[x] < n[b] && (n[x] = n[b]);
				let r = { ...e.anchor };
				return e.anchorMode !== "absolute" && (t === "row" ? r.r -= o.before(r.r) : r.c -= o.before(r.c)), {
					...e,
					range: n,
					anchor: r,
					...xi(e, (e) => {
						let n = t === "row" ? "r" : "c";
						return o.deleted(e[n]) && (e[t === "row" ? "dy" : "dx"] = 0), e[n] -= o.before(e[n]), e;
					})
				};
			}), t === "row" ? (i.rowHeights = h, i.rowHeightModes = new Map([...i.rowHeightModes].map(([e, t]) => [o.move(e), t]).filter(([e]) => e != null)), i.hiddenRows = y, i.rows -= o.count) : (i.colWidths = h, i.hiddenCols = y, i.cols -= o.count, ie(i, o.move)), c && (t === "row" ? i.rows = Math.max(i.rows, 100) : i.cols = Math.max(i.cols, 26)), i.reachedRows != null && (i.reachedRows = Math.min(i.reachedRows, i.rows)), i.reachedCols != null && (i.reachedCols = Math.min(i.reachedCols, i.cols)), t === "row" ? i.frozenRows -= o.before(i.frozenRows) : i.frozenCols -= o.before(i.frozenCols), this._adjustFormulas(i.name, t, l[0].from, o.count, !0, o), this._refreshFilters(this.sheets);
		}), !0;
	}
	moveRows(e, t, n, r) {
		return this._moveLines(e, "row", t, n, r);
	}
	moveCols(e, t, n, r) {
		return this._moveLines(e, "col", t, n, r);
	}
	_moveLines(e, t, n, r, i) {
		let a = this.sheet(e);
		if (!a || r < 1 || this._gridLocked(a)) return null;
		let o = t === "row" ? a.rows : a.cols;
		if (n < 0 || n + r > o || i < 0 || i > o || i >= n && i <= n + r || this.lockedIn(e, t === "row" ? {
			r1: n,
			r2: n + r - 1,
			c1: 0,
			c2: 16383
		} : {
			c1: n,
			c2: n + r - 1,
			r1: 0,
			r2: 1048575
		})) return null;
		let s = i > n ? i - r : i, c = (e) => e >= n && e < n + r ? s + (e - n) : i > n && e >= n + r && e < i ? e - r : i < n && e >= i && e < n ? e + r : e, l = (e, t) => {
			let a = Math.min(c(e), c(t)), o = Math.max(c(e), c(t));
			for (let s of [
				n,
				n + r,
				i
			]) for (let n of [s - 1, s]) {
				if (n < e || n > t) continue;
				let r = c(n);
				a = Math.min(a, r), o = Math.max(o, r);
			}
			return {
				lo: a,
				hi: o,
				contiguous: o - a === t - e
			};
		}, u = (e) => {
			let n = t === "row" ? "r1" : "c1", r = t === "row" ? "r2" : "c2", i = l(e[n], e[r]);
			return {
				...e,
				[n]: i.lo,
				[r]: i.hi
			};
		}, d = (e) => !l(t === "row" ? e.r1 : e.c1, t === "row" ? e.r2 : e.c2).contiguous;
		for (let e of a.tables) {
			let n = u(e.range);
			if (d(e.range) || t === "row" && (c(e.range.r1) !== n.r1 || e.totalsRow && c(e.range.r2) !== n.r2)) return null;
		}
		if (a.merges.some(d)) return null;
		let f = a.protectedRanges.find((e) => {
			let n = l(t === "row" ? e.range.r1 : e.range.c1, t === "row" ? e.range.r2 : e.range.c2);
			return n.hi - n.lo > (t === "row" ? e.range.r2 - e.range.r1 : e.range.c2 - e.range.c1);
		});
		if (f) return this._emit("protected", a.id, {
			range: f.range,
			description: f.description
		}), null;
		let p = t === "row" ? "Move rows" : "Move columns";
		return this.transaction(p, () => this._structural(p, () => {
			let e = /* @__PURE__ */ new Map();
			for (let [n, r] of a.cells) {
				let { r: i, c: a } = P(n);
				e.set(z(t === "row" ? c(i) : i, t === "col" ? c(a) : a), r);
			}
			a.cells = e;
			let o = /* @__PURE__ */ new Map();
			for (let [e, n] of a.notes) {
				let { r, c: i } = P(e);
				o.set(z(t === "row" ? c(r) : r, t === "col" ? c(i) : i), n);
			}
			a.notes = o, a.comments = gf(a.comments, (e, n) => ({
				r: t === "row" ? c(e) : e,
				c: t === "col" ? c(n) : n
			}));
			let f = t === "row" ? a.rowHeights : a.colWidths, m = /* @__PURE__ */ new Map();
			for (let [e, t] of f) m.set(c(e), t);
			t === "row" ? (a.rowHeights = m, a.rowHeightModes = new Map([...a.rowHeightModes].map(([e, t]) => [c(e), t]))) : (a.colWidths = m, ie(a, c));
			let h = t === "row" ? a.rowStyles : a.colStyles, g = /* @__PURE__ */ new Map();
			for (let [e, t] of h) g.set(c(e), t);
			t === "row" ? a.rowStyles = g : a.colStyles = g;
			let _ = t === "row" ? a.hiddenRows : a.hiddenCols, v = new Set([..._].map(c));
			t === "row" ? a.hiddenRows = v : a.hiddenCols = v, a.merges = a.merges.map(u), Tr(a, u, t);
			let y = t === "row" ? "rows" : "cols";
			a.groups[y] = a.groups[y].map((e) => {
				let t = l(e.from, e.to);
				return t.contiguous ? {
					...e,
					from: t.lo,
					to: t.hi
				} : null;
			}).filter(Boolean);
			let b = (e, i) => I(e, (e) => {
				let o = e.sheet ?? i;
				if (!R(o, a.name) || t === "row" && e.kind === "cols" || t === "col" && e.kind === "rows") return e;
				if (!d(e)) return u(e);
				let c = ke(e, t, n, r);
				return c && Me(c, t, s, r);
			}), x = (e) => {
				if (!d(e)) return u(e);
				let i = ke(e, t, n, r);
				return i && Me(i, t, s, r) || u(e);
			}, S = t === "row" ? "r1" : "c1", C = t === "row" ? "r2" : "c2", w = t === "row" ? "absR1" : "absC1", T = t === "row" ? "absR2" : "absC2", E = [
				n,
				n + r,
				i
			];
			a.styleResets = jf(a.styleResets, t, E, c);
			let D = t === "row" ? {
				..._n,
				r1: n,
				r2: n + r - 1
			} : {
				..._n,
				c1: n,
				c2: n + r - 1
			};
			a.ignoredErrors = bd(_d(a.ignoredErrors, D), t, E, c);
			let O = (e, n) => {
				n === "value" && (e = An(e, (t, n) => n === On(e) ? t : b(t, a.name)), n = On(e) || n);
				let o = e.range, s = !!On(e) || n === "source" && e.type === "list" && dr(e.source), l = !!On(e) || n === "source" && e.type === "list" && e.relativeSource === !0 && dr(e.source), u = s ? String(e[n] ?? "") : "", d = /* @__PURE__ */ new Set([o[S], o[C] + 1]), f = (e) => {
					e > o[S] && e <= o[C] && d.add(e);
				};
				for (let e of E) f(e);
				l && I(u, (e) => {
					let n = e.sheet ?? a.name;
					if (!R(n, a.name) || e.kind === (t === "row" ? "cols" : "rows")) return e;
					for (let [t, n] of [[S, w], [C, T]]) if (!e[n]) for (let n of E) f(n - (e[t] - o[S]));
					return e;
				});
				let p = [...d].sort((e, t) => e - t), m = [];
				for (let t = 0; t < p.length - 1; t++) {
					let d = {
						...o,
						[S]: p[t],
						[C]: p[t + 1] - 1
					}, f = {
						...e,
						range: {
							...o,
							[S]: c(d[S]),
							[C]: c(d[C])
						}
					};
					d[C] === i - 1 && o[C] >= i && (f.range[C] += r), s && (f[n] = b(l ? F(u, d.r1 - o.r1, d.c1 - o.c1) : u, a.name)), m.push(f);
				}
				m.sort((e, t) => e.range[S] - t.range[S]);
				let h = [];
				for (let e of m) {
					let t = h.at(-1);
					t && t.range[C] + 1 === e.range[S] && (!s || e[n] === (l ? F(t[n], e.range.r1 - t.range.r1, e.range.c1 - t.range.c1) : t[n])) ? t.range = {
						...t.range,
						[C]: e.range[C]
					} : h.push(e);
				}
				return h.map((e, t) => t ? {
					...e,
					id: ig()
				} : e);
			};
			a.rules = a.rules.flatMap((e) => O(e, "value")), a.validations = a.validations.flatMap((e) => O(e, "source")), a.protectedRanges = a.protectedRanges.map((e) => ({
				...e,
				range: x(e.range)
			})), a.charts = a.charts.map((e) => ({
				...e,
				...xi(e, (e) => ({
					...e,
					[t === "row" ? "r" : "c"]: c(e[t === "row" ? "r" : "c"])
				})),
				range: x(e.range),
				anchor: e.anchorMode === "absolute" ? e.anchor : {
					r: t === "row" ? c(e.anchor.r) : e.anchor.r,
					c: t === "col" ? c(e.anchor.c) : e.anchor.c
				}
			})), a.tables = a.tables.map((e) => {
				let n = u(e.range);
				return {
					...e,
					range: n,
					calc: t === "col" ? Object.fromEntries(Object.entries(e.calc || {}).map(([t, r]) => [c(e.range.c1 + Number(t)) - n.c1, r])) : e.calc,
					...t === "col" && e.calcArray ? { calcArray: Object.fromEntries(Object.entries(e.calcArray).map(([t, r]) => [c(e.range.c1 + Number(t)) - n.c1, r])) } : {},
					...t === "row" ? { calcRow: c(e.calcRow ?? A(e).dataStart) } : {}
				};
			}), ua(a, (e) => {
				let n = x(e.range);
				if (n.r1 >= n.r2) return null;
				{
					let r = {};
					for (let [i, a] of Object.entries(e.criteria)) {
						let o = Number(i), s = t === "col" ? c(o) : o;
						if (s < n.c1 || s > n.c2) continue;
						if (!a.formula) {
							r[s] = a;
							continue;
						}
						let l = Vp(a, e.range, o), u = l.flatMap((e) => O(e, "source")).filter((e) => e.range.r1 > n.r1 && e.range.r2 <= n.r2).sort((e, t) => e.range.r1 - t.range.r1);
						r[s] = u.length === l.length && u.every((e, t) => e.source === l[t].source && e.range.r1 === l[t].range.r1 && e.range.r2 === l[t].range.r2 && e.range.c1 === l[t].range.c1) ? a : Wp(a, u, n, s);
					}
					return {
						...e,
						range: n,
						criteria: r,
						...e.hiddenButtons ? { hiddenButtons: e.hiddenButtons.map((e) => t === "col" ? c(e) : e).filter((e) => e >= n.c1 && e <= n.c2) } : {}
					};
				}
			});
			for (let e of this.sheets) {
				e.sparklineGroups = su(e.sparklineGroups, (t) => b(t, e.name)), e === a && (e.sparklineGroups = cu(e.sparklineGroups, u));
				for (let t of e.cells.values()) t.f != null && (t.f = b(t.f, e.name));
				e.tables = e.tables.map((t) => t.calc ? {
					...t,
					calc: Object.fromEntries(Object.entries(t.calc).map(([t, n]) => [t, b(n, e.name)]))
				} : t);
			}
			this.names = this.names.map((e) => ({
				...e,
				ref: b(e.ref, e.sheet || null)
			}));
			let ee = (e) => I(e, (e) => {
				if (e.sheet == null || !R(e.sheet, a.name) || t === "row" && e.kind === "cols" || t === "col" && e.kind === "rows") return e;
				if (!d(e)) return u(e);
				let i = ke(e, t, n, r);
				return i && Me(i, t, s, r);
			});
			this._rewriteRuleFormulas((e, t) => t.id === a.id ? e : ee(e), p, { sparklines: !1 }), G(a).length ? (this._invalidate(), this._applyFilter(a)) : a.filterHidden = /* @__PURE__ */ new Set();
		})), s;
	}
	_adjustLineRules(e, t, n, r, i) {
		for (let a of this.sheets) {
			let o = {
				ownerSheet: a.name,
				sheetName: e,
				axis: t,
				at: n,
				count: r,
				remove: i,
				sheetsBetween: (e, t) => this.sheetsBetween(e, t),
				newId: ig
			};
			R(a.name, e) && (a.styleResets = kf(a.styleResets, t, n, r, i), a.ignoredErrors = yd(a.ignoredErrors, t, n, r, i)), a.rules = Rp(a.rules, "value", o), a.validations = Rp(a.validations, "source", o), ua(a, (e) => Jp(e, o)), G(a).length || (a.filterHidden = /* @__PURE__ */ new Set());
		}
	}
	_adjustFormulas(e, t, n, r, i, a = null) {
		for (let o of this.sheets) {
			let s = (s) => Pe(s, {
				ownerSheet: o.name,
				sheetName: e,
				axis: t,
				at: n,
				count: r,
				remove: i,
				lines: a,
				sheetsBetween: (e, t) => this.sheetsBetween(e, t)
			});
			o.charts = o.charts.map((e) => Bc(e, s)), o.sparklineGroups = su(o.sparklineGroups, s), R(o.name, e) && (o.sparklineGroups = cu(o.sparklineGroups, (e) => i ? a ? Ee(e, t, a) : ke(e, t, n, r) : Me(e, t, n, r)));
			for (let e of o.cells.values()) e.f != null && (e.f = s(e.f));
			o.tables = o.tables.map((e) => ({
				...e,
				calc: Object.fromEntries(Object.entries(e.calc || {}).map(([e, t]) => [e, s(t)]))
			}));
		}
		this.names = this.names.map((a) => ({
			...a,
			ref: Pe(a.ref, {
				ownerSheet: a.sheet || null,
				sheetName: e,
				axis: t,
				at: n,
				count: r,
				remove: i,
				relativeName: a.relative === !0,
				sheetsBetween: (e, t) => this.sheetsBetween(e, t)
			})
		}));
	}
	setColWidth(e, t, n) {
		let r = this.sheet(e);
		if (!r || this._gridLocked(r) || !Number.isFinite(n)) return;
		let i = Math.max(24, Math.min(800, Math.round(n))), a = r.colWidths.get(t);
		if ((a ?? r.defaultColWidth) === i) return;
		let o = (n) => {
			let r = this.sheet(e);
			r && (n == null || n === r.defaultColWidth ? r.colWidths.delete(t) : r.colWidths.set(t, n), this._changed("layout", r.id));
		};
		o(i), this._push({
			label: "Resize column",
			undo: () => o(a),
			redo: () => o(i)
		});
	}
	setRowHeight(e, t, n, { auto: r = !1 } = {}) {
		let i = this.sheet(e);
		if (!i || this._gridLocked(i) || !Number.isInteger(t) || t < 0 || t > 1048575 || !Number.isFinite(n)) return;
		let a = Math.max(18, Math.min(400, Math.round(n))), o = i.defaultRowHeight >= 18 && i.defaultRowHeight <= 400 && a === Math.round(i.defaultRowHeight) ? i.defaultRowHeight : a, s = i.rowHeights.get(t), c = i.rowHeightModes.get(t), l = r == null ? null : r ? "auto" : "fixed";
		if ((s ?? i.defaultRowHeight) === o && (c === l || !r && c == null)) return;
		let u = (n, r) => {
			let i = this.sheet(e);
			i && (n == null || n === i.defaultRowHeight ? i.rowHeights.delete(t) : i.rowHeights.set(t, n), r == null ? i.rowHeightModes.delete(t) : i.rowHeightModes.set(t, r), this._changed("layout", i.id));
		};
		u(o, l), this._push({
			label: "Resize row",
			undo: () => u(s, c),
			redo: () => u(o, l)
		});
	}
	cacheAutoRowHeights(e, t) {
		let n = this.sheet(e);
		if (!n) return !1;
		let r = !1;
		for (let [e, i] of t) {
			if (n.rowHeightModes.get(e) !== "auto" || !Number.isFinite(i)) continue;
			let t = i === n.defaultRowHeight ? i : Math.max(1, Math.min(546, Math.ceil(i)));
			(n.rowHeights.get(e) ?? n.defaultRowHeight) !== t && (t === n.defaultRowHeight ? n.rowHeights.delete(e) : n.rowHeights.set(e, t), r = !0);
		}
		return r && vi(n), r;
	}
	isProtected(e) {
		return !!this.sheet(e)?.protected;
	}
	setSheetProtected(e, t) {
		let n = this.sheet(e), r = !!t, i = n?.protected;
		if (!n || n.externalCache || i === r) return;
		let a = (t) => {
			let n = this.sheet(e);
			n && (n.protected = t, this._changed("structure", n.id));
		};
		a(r), this._push({
			label: "Protect sheet",
			undo: () => a(i),
			redo: () => a(r)
		});
	}
	_locked(e) {
		return !e?.protected && !e?.externalCache ? !1 : (this._emit("protected", e.id), !0);
	}
	_gridLocked(e) {
		return e?.kind === "chart" || this._locked(e);
	}
	_protectedAt(e, t, n) {
		return e.protectedRanges.find((e) => t >= e.range.r1 && t <= e.range.r2 && n >= e.range.c1 && n <= e.range.c2) || null;
	}
	protectedRangeAt(e, t, n) {
		let r = this.sheet(e);
		return r ? this._protectedAt(r, t, n) : null;
	}
	_unlockedCell(e, t, n) {
		return !!e?.protected && !e.externalCache && e.kind !== "chart" && this.styleAt(e.id, t, n)?.locked === !1;
	}
	formulaHiddenAt(e, t, n) {
		return !!this.sheet(e)?.protected && this.styleAt(e, t, n)?.formulaHidden === !0;
	}
	lockedAt(e, t, n) {
		let r = this.sheet(e);
		if (!r) return !1;
		if (this._unlockedCell(r, t, n)) {
			let e = this._protectedAt(r, t, n);
			return e ? (this._emit("protected", r.id, {
				range: e.range,
				description: e.description
			}), !0) : !1;
		}
		if (this._gridLocked(r)) return !0;
		let i = this._protectedAt(r, t, n);
		return i ? (this._emit("protected", r.id, {
			range: i.range,
			description: i.description
		}), !0) : !1;
	}
	lockedIn(e, t) {
		let n = this.sheet(e);
		if (!n) return !1;
		if (this._gridLocked(n)) return !0;
		let r = N(t), i = n.protectedRanges.find(({ range: e }) => e.r1 <= r.r2 && e.r2 >= r.r1 && e.c1 <= r.c2 && e.c2 >= r.c1);
		return i ? (this._emit("protected", n.id, {
			range: i.range,
			description: i.description
		}), !0) : !1;
	}
	isLockedIn(e, t) {
		let n = this.sheet(e);
		if (!n) return !1;
		if (n.kind === "chart" || n.protected) return !0;
		let r = N(t);
		return n.protectedRanges.some(({ range: e }) => e.r1 <= r.r2 && e.r2 >= r.r1 && e.c1 <= r.c2 && e.c2 >= r.c1);
	}
	lockedAfterCellInsertion(e, t, n = "down") {
		let r = this.sheet(e);
		if (!r) return !1;
		if (this._gridLocked(r)) return !0;
		let i = N(t), a = n === "right" ? "c1" : "r1", o = n === "right" ? "c2" : "r2", s = n === "right" ? "r1" : "c1", c = n === "right" ? "r2" : "c2", l = i[o] - i[a] + 1;
		for (let e of r.protectedRanges) {
			let t = { ...e.range };
			if (t[s] >= i[s] && t[c] <= i[c] && (t[a] >= i[a] ? (t[a] += l, t[o] += l) : t[o] >= i[a] && (t[o] += l)), t.r1 <= i.r2 && t.r2 >= i.r1 && t.c1 <= i.c2 && t.c2 >= i.c1) return this._emit("protected", r.id, {
				range: e.range,
				description: e.description
			}), !0;
		}
		return !1;
	}
	_setProtectedRanges(e, t, n) {
		let r = e.protectedRanges, i = (t) => {
			let n = this.sheet(e.id);
			n && (n.protectedRanges = t, this._changed("layout", n.id));
		};
		i(t), this._push({
			label: n,
			undo: () => i(r),
			redo: () => i(t)
		});
	}
	protectRange(e, t, n = "") {
		let r = this.sheet(e);
		if (!r) return null;
		let i = N(t), a = {
			r1: Math.max(0, i.r1),
			c1: Math.max(0, i.c1),
			r2: Math.min(je, i.r2),
			c2: Math.min(Ie, i.c2)
		};
		if (!Fg(a)) return null;
		let o = r.protectedRanges.find(({ range: e }) => e.r1 === a.r1 && e.c1 === a.c1 && e.r2 === a.r2 && e.c2 === a.c2);
		if (o) return o.id;
		let s = {
			id: ig(),
			range: a,
			description: String(n || "").slice(0, 200)
		};
		return this._setProtectedRanges(r, [...r.protectedRanges, s], "Protect range"), s.id;
	}
	updateProtectedRange(e, t, n) {
		let r = this.sheet(e), i = r?.protectedRanges.findIndex((e) => e.id === t) ?? -1;
		if (i < 0) return;
		let a = r.protectedRanges.slice();
		a[i] = {
			...a[i],
			...n,
			id: t,
			range: N(n.range || a[i].range)
		}, JSON.stringify(a[i]) !== JSON.stringify(r.protectedRanges[i]) && this._setProtectedRanges(r, a, "Edit protected range");
	}
	unprotectRange(e, t) {
		let n = this.sheet(e);
		!n || !n.protectedRanges.some((e) => e.id === t) || this._setProtectedRanges(n, n.protectedRanges.filter((e) => e.id !== t), "Unprotect range");
	}
	groupLines(e, t, n, r) {
		let i = this.sheet(e);
		if (!i || this._gridLocked(i)) return !1;
		let a = t === "row" ? "rows" : "cols", o = Math.max(0, Math.min(n, r)), s = Math.min(Math.max(n, r), (t === "row" ? Math.max(i.rows, Ph) : Math.max(i.cols, Fh)) - 1);
		if (!(o <= s)) return !1;
		let c = i.groups[a];
		return c.some((e) => e.from === o && e.to === s) || c.some((e) => e.from < o && e.to >= o && e.to < s || e.from > o && e.from <= s && e.to > s) || c.filter((e) => e.from <= o && e.to >= s).length >= 7 ? !1 : (this._structural(t === "row" ? "Group rows" : "Group columns", () => {
			i.groups = fg({
				...i.groups,
				[a]: [...c, {
					from: o,
					to: s,
					collapsed: !1
				}]
			});
		}), !0);
	}
	ungroupLines(e, t, n, r) {
		let i = this.sheet(e);
		if (!i || this._gridLocked(i)) return 0;
		let a = t === "row" ? "rows" : "cols", o = Math.min(n, r), s = Math.max(n, r), c = i.groups[a], l = c.filter((e) => e.from >= o && e.to <= s);
		if (!l.length) {
			let e = c.filter((e) => e.from <= o && e.to >= s).sort((e, t) => e.to - e.from - (t.to - t.from));
			e.length && (l = [e[0]]);
		}
		return l.length ? (this._structural(t === "row" ? "Ungroup rows" : "Ungroup columns", () => {
			i.groups = fg({
				...i.groups,
				[a]: c.filter((e) => !l.includes(e))
			});
			let e = t === "row" ? i.hiddenRows : i.hiddenCols;
			for (let t of l) if (t.collapsed) for (let n = t.from; n <= t.to; n++) this._insideCollapsed(i, a, n) || e.delete(n);
		}), l.length) : 0;
	}
	toggleGroup(e, t, n, r) {
		let i = this.sheet(e);
		if (!i || this._gridLocked(i)) return;
		let a = t === "row" ? "rows" : "cols", o = i.groups[a].find((e) => e.from === n && e.to === r);
		if (!o) return;
		let s = !o.collapsed;
		this._structural(s ? t === "row" ? "Collapse rows" : "Collapse columns" : t === "row" ? "Expand rows" : "Expand columns", () => {
			o.collapsed = s;
			let e = t === "row" ? i.hiddenRows : i.hiddenCols;
			for (let t = o.from; t <= o.to; t++) s ? e.add(t) : this._insideCollapsed(i, a, t) || e.delete(t);
			G(i).length && this._applyFilter(i);
		});
	}
	setAllGroups(e, t, n) {
		let r = this.sheet(e);
		if (!r || this._gridLocked(r)) return;
		let i = t === "row" ? "rows" : "cols", a = r.groups[i];
		!a.length || a.every((e) => e.collapsed === !!n) || this._structural(n ? t === "row" ? "Collapse all rows" : "Collapse all columns" : t === "row" ? "Expand all rows" : "Expand all columns", () => {
			let e = t === "row" ? r.hiddenRows : r.hiddenCols;
			for (let t of a) {
				t.collapsed = !!n;
				for (let r = t.from; r <= t.to; r++) n ? e.add(r) : e.delete(r);
			}
			G(r).length && this._applyFilter(r);
		});
	}
	setOutlineSettings(e, t) {
		let n = this.sheet(e);
		if (!n || n.kind === "chart") return !1;
		let r = n.outlineSettings ? { ...n.outlineSettings } : null, i = ug({
			...dg(n),
			...t
		});
		if (JSON.stringify(r) === JSON.stringify(i)) return !1;
		let a = (t) => {
			let n = this.sheet(e);
			n && (t ? n.outlineSettings = { ...t } : delete n.outlineSettings, this._changed("layout", n.id));
		};
		return a(i), this._push({
			label: "Outline settings",
			undo: () => a(r),
			redo: () => a(i)
		}), !0;
	}
	replaceGroups(e, t, n = "Outline") {
		let r = this.sheet(e);
		if (!r || this._gridLocked(r)) return !1;
		let i = fg({
			rows: t.rows ?? r.groups.rows,
			cols: t.cols ?? r.groups.cols
		});
		return JSON.stringify(i) !== JSON.stringify(fg(r.groups)) && (this._structural(n, () => {
			for (let [e, n] of [["rows", r.hiddenRows], ["cols", r.hiddenCols]]) if (t[e]) {
				for (let t of r.groups[e]) if (t.collapsed) for (let e = t.from; e <= t.to; e++) n.delete(e);
			}
			r.groups = i, G(r).length && this._applyFilter(r);
		}), !0);
	}
	_insideCollapsed(e, t, n) {
		return e.groups[t].some((e) => e.collapsed && e.from <= n && e.to >= n);
	}
	outlineDepth(e, t) {
		let n = this.sheet(e);
		if (!n) return 0;
		let r = n.groups[t === "row" ? "rows" : "cols"], i = 0;
		for (let e of r) i = Math.max(i, r.filter((t) => t.from <= e.from && t.to >= e.to).length);
		return i;
	}
	outlineGroups(e, t) {
		let n = this.sheet(e);
		if (!n) return [];
		let r = n.groups[t === "row" ? "rows" : "cols"];
		return r.map((e) => ({
			...e,
			level: r.filter((t) => t.from <= e.from && t.to >= e.to).length
		}));
	}
	setGridlines(e, t) {
		this._setSheetSwitch(e, "gridlines", t, "Gridlines");
	}
	setHeaders(e, t) {
		this._setSheetSwitch(e, "headers", t, "Row and column headers");
	}
	setZeros(e, t) {
		this._setSheetSwitch(e, "zeros", t, "Show zeros");
	}
	setPrintSettings(e, t, n = "Page setup") {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = r.printSettings, a = wr(t);
		if (JSON.stringify(i) === JSON.stringify(a)) return !1;
		let o = (t) => {
			let n = this.sheet(e);
			n && (n.printSettings = wr(t), this._changed("layout", e));
		};
		return o(a), this._push({
			label: n,
			undo: () => o(i),
			redo: () => o(a)
		}), !0;
	}
	setPageBreaks(e, { rows: t, cols: n }, r = "Page breaks") {
		let i = this.sheet(e);
		if (!i || i.kind === "chart") return !1;
		let a = i.printSettings || wr({});
		return this.setPrintSettings(e, {
			...a,
			rowBreaks: t ?? a.rowBreaks,
			colBreaks: n ?? a.colBreaks
		}, r);
	}
	setSheetSelection(e, t) {
		let n = this.sheet(e);
		if (!n || n.kind === "chart") return;
		let r = Sr(t);
		r && (n.viewSelection = r);
	}
	setSheetOrigin(e, t) {
		let n = this.sheet(e), r = Cr(t);
		n && n.kind !== "chart" && r && (n.viewOrigin = r);
	}
	setSheetView(e, t) {
		let n = this.sheet(e);
		if (!n) return;
		let r = {
			...n.kind === "chart" ? { zoomToFit: typeof t.zoomToFit == "boolean" ? t.zoomToFit : n.zoomToFit } : {},
			viewZoom: Number.isFinite(t.viewZoom) && t.viewZoom >= .1 && t.viewZoom <= 4 ? t.viewZoom : n.viewZoom
		};
		(r.zoomToFit !== n.zoomToFit || r.viewZoom !== n.viewZoom) && (Object.assign(n, r), this._changed("view", e));
	}
	setSheetViewMode(e, t) {
		let n = this.sheet(e);
		!n || n.kind === "chart" || !Vg.includes(t) || (n.viewMode || "normal") !== t && (t === "normal" ? delete n.viewMode : n.viewMode = t, this._changed("view", e));
	}
	setSheetBackground(e, t) {
		let n = this.sheet(e);
		if (!n || n.kind === "chart" || this._locked(n)) return !1;
		let r = t == null ? null : vp(t);
		if (t != null && !r) return !1;
		let i = n.background || null;
		if ((i?.src || null) === (r?.src || null)) return !1;
		let a = (t) => {
			let n = this.sheet(e);
			n && (t ? n.background = { ...t } : delete n.background, this._changed("layout", e));
		};
		return a(r), this._push({
			label: r ? "Background" : "Delete background",
			undo: () => a(i),
			redo: () => a(r)
		}), !0;
	}
	adoptCustomViews(e) {
		this.customViews = wp(e, this.sheets.map((e) => e.id), Ig);
	}
	_setCustomViews(e, t) {
		let n = this.customViews, r = (e) => {
			this.customViews = e, this._changed("view", null), this.dirty = !0;
		};
		r(e), this._push({
			label: t,
			undo: () => r(n),
			redo: () => r(e)
		});
	}
	addCustomView(e, { print: t = !0, hidden: n = !0 } = {}) {
		let r = String(e ?? "").trim();
		if (!r || r.length > 255) return null;
		let i = Tp(this, r, {
			print: t,
			hidden: n,
			copyFilter: la
		}), a = this.customViews.findIndex((e) => e.name.toLowerCase() === r.toLowerCase());
		if (a < 0 && this.customViews.length >= 256) return null;
		let o = this.customViews.slice();
		return a >= 0 ? o[a] = {
			...i,
			id: this.customViews[a].id
		} : o.push(i), this._setCustomViews(o, "Add view"), o[a >= 0 ? a : o.length - 1].id;
	}
	deleteCustomView(e) {
		return this.customViews.some((t) => t.id === e) ? (this._setCustomViews(this.customViews.filter((t) => t.id !== e), "Delete view"), !0) : !1;
	}
	showCustomView(e) {
		let t = this.customViews.find((t) => t.id === e);
		if (!t) return !1;
		let n = Object.entries(t.sheets).map(([e, t]) => [this.sheet(e), t]).filter(([e]) => e && !e.externalCache), r = (e) => ({
			frozenRows: e.frozenRows,
			frozenCols: e.frozenCols,
			frozenOrigin: e.frozenOrigin ? { ...e.frozenOrigin } : null,
			split: e.split ? { ...e.split } : null,
			gridlines: e.gridlines,
			headers: e.headers,
			zeros: e.zeros,
			hiddenRows: [...e.hiddenRows],
			hiddenCols: [...e.hiddenCols],
			filter: la(e.filter),
			otherFilters: (e.otherFilters || []).map(la),
			filterHidden: [...e.filterHidden],
			printSettings: e.printSettings ? wr(e.printSettings) : null,
			hidden: !!e.hidden
		}), i = new Map(n.map(([e]) => [e.id, r(e)])), a = (e, n) => {
			let r = {
				...i.get(e.id),
				frozenRows: n.frozenRows,
				frozenCols: n.frozenCols,
				frozenOrigin: n.frozenOrigin || null,
				split: n.split || null,
				gridlines: n.gridlines,
				headers: n.headers,
				zeros: n.zeros,
				hidden: n.sheetHidden
			};
			return t.hidden && n.hiddenRows && Object.assign(r, {
				hiddenRows: n.hiddenRows,
				hiddenCols: n.hiddenCols,
				filter: n.filter,
				otherFilters: n.otherFilters,
				filterHidden: null
			}), t.print && "printSettings" in n && e.kind !== "chart" && (r.printSettings = n.printSettings), r;
		}, o = new Map(n.map(([e, t]) => [e.id, a(e, t)])), s = this.sheet(t.activeSheetId) && !this.sheet(t.activeSheetId).externalCache ? t.activeSheetId : null;
		if (s && o.has(s) && (o.get(s).hidden = !1), this.sheets.every((e) => o.get(e.id)?.hidden ?? e.hidden)) for (let e of o.values()) {
			e.hidden = !1;
			break;
		}
		let c = (e) => {
			for (let [t, n] of e) {
				let e = this.sheet(t);
				e && (e.frozenRows = n.frozenRows, e.frozenCols = n.frozenCols, n.frozenOrigin ? e.frozenOrigin = { ...n.frozenOrigin } : delete e.frozenOrigin, n.split && !n.frozenRows && !n.frozenCols ? e.split = { ...n.split } : delete e.split, e.gridlines = n.gridlines, e.headers = n.headers, e.zeros = n.zeros, e.hiddenRows = new Set(n.hiddenRows), e.hiddenCols = new Set(n.hiddenCols), e.filter = la(n.filter), e.otherFilters = (n.otherFilters || []).map(la), n.filterHidden ? e.filterHidden = new Set(n.filterHidden) : (this._applyFilter(e), n.filterHidden = [...e.filterHidden]), e.kind !== "chart" && (e.printSettings = wr(n.printSettings)), e.hidden = n.hidden, this._changed("layout", e.id));
			}
			this.sheet(this.activeSheetId)?.hidden && (this.activeSheetId = this.sheets.find((e) => !e.hidden).id), this._changed("structure", null);
		};
		c(o), this._push({
			label: `Show view ${t.name}`,
			undo: () => c(i),
			redo: () => c(o)
		});
		for (let [e, t] of n) e.kind !== "chart" && (t.selection && (e.viewSelection = Sr(t.selection)), t.origin ? e.viewOrigin = { ...t.origin } : delete e.viewOrigin, t.mode === "normal" ? delete e.viewMode : e.viewMode = t.mode), e.viewZoom = t.zoom, this._changed("view", e.id);
		return s && !this.sheet(s).hidden && s !== this.activeSheetId && (this.activeSheetId = s, this._emit("active-sheet")), !0;
	}
	_defaultFilterHidden(e) {
		let t = e.personalView?.saved;
		if (!t) return e.filterHidden;
		let n = {
			...e,
			filter: t.filter,
			otherFilters: t.otherFilters || [],
			filterHidden: /* @__PURE__ */ new Set()
		};
		return G(n).length && this._applyFilter(n), n.filterHidden;
	}
	_sheetViewStep(e, t, n, { undoable: r = !0, shared: i = !1 } = {}) {
		if (!e || e.kind === "chart") return !1;
		let a = (e) => JSON.parse(JSON.stringify({
			views: e.sheetViews || [],
			personal: e.personalView || null,
			filter: e.filter,
			otherFilters: e.otherFilters || []
		})), o = {
			...a(e),
			hidden: [...e.filterHidden]
		};
		if (n(e) === !1) return !1;
		let s = a(e), c = (t, n) => {
			let r = this.sheet(e.id);
			if (!r) return;
			t.views.length ? r.sheetViews = t.views : delete r.sheetViews, t.personal ? r.personalView = t.personal : delete r.personalView, r.filter = t.filter, r.otherFilters = t.otherFilters, n ? r.filterHidden = new Set(n) : this._applyFilter(r);
			let a = this.dirty;
			this._changed("layout", r.id), i || (this.dirty = a);
		};
		return c(s), s.hidden = [...this.sheet(e.id).filterHidden], r && this._push({
			label: t,
			undo: () => c(o, o.hidden),
			redo: () => c(s, s.hidden),
			snapshotCells: o.hidden.length + s.hidden.length
		}), !0;
	}
	_captureSheetView(e) {
		let t = e.personalView?.id;
		!t || !e.sheetViews || (e.sheetViews = e.sheetViews.map((n) => n.id === t ? {
			...n,
			filter: la(e.filter),
			otherFilters: (e.otherFilters || []).map(la)
		} : n));
	}
	enterSheetView(e, t, n) {
		let r = this.sheet(e), i = r?.sheetViews?.find((e) => e.id === t);
		return !i || r.personalView?.id === t ? !1 : this._sheetViewStep(r, `Switch to ${i.name}`, (e) => {
			this._captureSheetView(e);
			let n = e.personalView?.saved || {
				filter: la(e.filter),
				otherFilters: (e.otherFilters || []).map(la)
			};
			e.personalView && e.sheetViews.find((t) => t.id === e.personalView.id)?.temporary && (e.sheetViews = e.sheetViews.filter((t) => t.id !== e.personalView.id));
			let r = e.sheetViews.find((e) => e.id === t);
			e.personalView = {
				id: t,
				saved: n
			}, e.filter = la(r.filter), e.otherFilters = (r.otherFilters || []).map(la);
		}, n);
	}
	newSheetView(e) {
		let t = this.sheet(e);
		if (!t || t.kind === "chart") return null;
		let n = ig();
		return this._sheetViewStep(t, "New sheet view", (e) => {
			this._captureSheetView(e);
			let t = e.personalView?.saved || {
				filter: la(e.filter),
				otherFilters: (e.otherFilters || []).map(la)
			};
			e.sheetViews = [...(e.sheetViews || []).filter((t) => !(t.temporary && t.id === e.personalView?.id)), {
				id: n,
				name: "Temporary View",
				temporary: !0,
				filter: la(e.filter),
				otherFilters: (e.otherFilters || []).map(la)
			}], e.personalView = {
				id: n,
				saved: t
			};
		}) ? n : null;
	}
	keepSheetView(e, t) {
		let n = this.sheet(e), r = n?.personalView?.id, i = String(t ?? "").trim().slice(0, 255);
		return !r || !i || n.sheetViews.some((e) => e.id !== r && e.name.toLowerCase() === i.toLowerCase()) ? !1 : this._sheetViewStep(n, "Keep sheet view", (e) => {
			this._captureSheetView(e), e.sheetViews = e.sheetViews.map((e) => e.id === r ? (({ temporary: e, ...t }) => ({
				...t,
				name: i
			}))(e) : e);
		}, { shared: !0 });
	}
	exitSheetView(e, t) {
		let n = this.sheet(e);
		return n?.personalView ? this._sheetViewStep(n, "Exit sheet view", (e) => {
			this._captureSheetView(e);
			let { id: t, saved: n } = e.personalView;
			e.sheetViews.find((e) => e.id === t)?.temporary && (e.sheetViews = e.sheetViews.filter((e) => e.id !== t)), delete e.personalView, e.filter = la(n.filter), e.otherFilters = (n.otherFilters || []).map(la);
		}, t) : !1;
	}
	renameSheetView(e, t, n) {
		let r = this.sheet(e), i = String(n ?? "").trim().slice(0, 255);
		return !r?.sheetViews?.some((e) => e.id === t) || !i || r.sheetViews.some((e) => e.id !== t && e.name.toLowerCase() === i.toLowerCase()) ? !1 : this._sheetViewStep(r, "Rename sheet view", (e) => {
			e.sheetViews = e.sheetViews.map((e) => e.id === t ? (({ temporary: e, ...t }) => ({
				...t,
				name: i
			}))(e) : e);
		}, { shared: !0 });
	}
	duplicateSheetView(e, t) {
		let n = this.sheet(e);
		if (!n?.sheetViews?.find((e) => e.id === t)) return null;
		this._captureSheetView(n);
		let r = n.sheetViews.find((e) => e.id === t), i = `${r.name} (2)`;
		for (let e = 3; n.sheetViews.some((e) => e.name.toLowerCase() === i.toLowerCase()); e++) i = `${r.name} (${e})`;
		let a = ig();
		return this._sheetViewStep(n, "Duplicate sheet view", (e) => {
			let n = e.sheetViews.findIndex((e) => e.id === t);
			e.sheetViews = [
				...e.sheetViews.slice(0, n + 1),
				{
					...JSON.parse(JSON.stringify(r)),
					id: a,
					name: i,
					temporary: void 0
				},
				...e.sheetViews.slice(n + 1)
			].map((e) => e.temporary === void 0 ? (({ temporary: e, ...t }) => t)(e) : e);
		}, { shared: !0 }) ? a : null;
	}
	deleteSheetView(e, t) {
		let n = this.sheet(e);
		return n?.sheetViews?.some((e) => e.id === t) ? this._sheetViewStep(n, "Delete sheet view", (e) => {
			if (e.personalView?.id === t) {
				let { saved: t } = e.personalView;
				delete e.personalView, e.filter = la(t.filter), e.otherFilters = (t.otherFilters || []).map(la);
			}
			e.sheetViews = e.sheetViews.filter((e) => e.id !== t);
		}, { shared: !0 }) : !1;
	}
	setShowPageBreaks(e, t) {
		let n = this.sheet(e);
		!n || n.kind === "chart" || !!n.showPageBreaks == !!t || (t ? n.showPageBreaks = !0 : delete n.showPageBreaks, this._changed("view", e));
	}
	_setSheetSwitch(e, t, n, r) {
		let i = this.sheet(e), a = !!n, o = i?.[t];
		if (!i || i.externalCache || o === a) return;
		let s = (n) => {
			let r = this.sheet(e);
			r && (r[t] = n, this._changed("layout", r.id));
		};
		s(a), this._push({
			label: r,
			undo: () => s(o),
			redo: () => s(a)
		});
	}
	setSheetColor(e, t) {
		if (this._structureLocked()) return;
		let n = this.sheet(e);
		if (!n || t != null && !(typeof t == "string" && /^#[0-9a-f]{6}$/i.test(t))) return;
		let r = t || null, i = n.color;
		if (i === r) return;
		let a = (t) => {
			let n = this.sheet(e);
			n && (n.color = t, this._changed("structure", n.id));
		};
		a(r), this._push({
			label: "Sheet color",
			undo: () => a(i),
			redo: () => a(r)
		});
	}
	setFrozen(e, t, n) {
		let r = this.sheet(e);
		if (!r) return;
		let i = {
			rows: Math.max(0, Math.min(50, t | 0)),
			cols: Math.max(0, Math.min(20, n | 0))
		}, a = {
			rows: r.frozenRows,
			cols: r.frozenCols,
			origin: r.frozenOrigin,
			split: r.split
		};
		if (a.rows === i.rows && a.cols === i.cols) return;
		let o = {
			r: i.rows ? Math.min(a.origin?.r || 0, je - i.rows) : 0,
			c: i.cols ? Math.min(a.origin?.c || 0, Ie - i.cols) : 0
		};
		(o.r || o.c) && (i.origin = o), !i.rows && !i.cols && (i.split = a.split);
		let s = (t) => {
			let n = this.sheet(e);
			n && (n.frozenRows = t.rows, n.frozenCols = t.cols, t.origin ? n.frozenOrigin = { ...t.origin } : delete n.frozenOrigin, t.split ? n.split = t.split : delete n.split, this._changed("layout", n.id));
		};
		s(i), this._push({
			label: "Freeze panes",
			undo: () => s(a),
			redo: () => s(i)
		});
	}
	setSplit(e, t) {
		let n = this.sheet(e);
		if (!n || n.kind === "chart") return;
		let r = {
			split: Hd(t),
			rows: 0,
			cols: 0,
			origin: void 0
		}, i = {
			split: n.split || null,
			rows: n.frozenRows,
			cols: n.frozenCols,
			origin: n.frozenOrigin
		};
		if (!r.split && !i.split || r.split && i.split && !i.rows && !i.cols && [
			"x",
			"y",
			"r",
			"c"
		].every((e) => r.split[e] === i.split[e])) return;
		r.split || Object.assign(r, {
			rows: i.rows,
			cols: i.cols,
			origin: i.origin
		});
		let a = (t) => {
			let n = this.sheet(e);
			n && (n.frozenRows = t.rows, n.frozenCols = t.cols, t.origin ? n.frozenOrigin = { ...t.origin } : delete n.frozenOrigin, t.split ? n.split = { ...t.split } : delete n.split, this._changed("layout", n.id));
		};
		a(r), this._push({
			label: r.split ? "Split" : "Remove split",
			undo: () => a(i),
			redo: () => a(r)
		});
	}
	setSplitOrigin(e, t) {
		let n = this.sheet(e)?.split, r = Cr(t);
		n && r && (n.r = r.r, n.c = r.c);
	}
	colWidth(e, t) {
		let n = this.sheet(e);
		return n?.hiddenCols.has(t) ? 0 : n?.colWidths.get(t) ?? n?.defaultColWidth ?? 100;
	}
	rowHeight(e, t) {
		let n = this.sheet(e);
		return n?.hiddenRows.has(t) || n?.filterHidden.has(t) ? 0 : n?.rowHeights.get(t) ?? n?.defaultRowHeight ?? 19.5;
	}
	isRowHidden(e, t) {
		let n = this.sheet(e);
		return !!n && (n.hiddenRows.has(t) || n.filterHidden.has(t));
	}
	filtersForSheet(e) {
		return G(this.sheet(e));
	}
	filterAt(e, t, n) {
		return this.filtersForSheet(e).find((e) => t >= e.range.r1 && t <= e.range.r2 && n >= e.range.c1 && n <= e.range.c2) || null;
	}
	activateFilter(e, t) {
		let n = this.sheet(e), r = G(n).find((e) => oa(e, t));
		!r || r === n.filter || (n.otherFilters = G(n).filter((e) => e !== r), n.filter = r, this._emit("layout", e));
	}
	_setFilter(e, t, n, { show: r = null, target: i = e.filter, create: a = !1 } = {}) {
		if (this._gridLocked(e)) return;
		let o = {
			filter: la(e.filter),
			otherFilters: (e.otherFilters || []).map(la),
			hidden: [...e.filterHidden]
		};
		i = G(e).find((e) => oa(e, a ? t : i)) || null;
		let s = G(e).filter((n) => n !== i && !oa(n, t) && !(a && t && !ca(e, n) && (!ca(e, t) || !(n.range.r2 < t.range.r1 || n.range.r1 > t.range.r2 || n.range.c2 < t.range.c1 || n.range.c1 > t.range.c2)))), c = G(e).filter((e) => !s.includes(e)).map((e) => e.range), l = a || i === e.filter ? {
			filter: la(t) || s.shift() || null,
			otherFilters: s
		} : {
			filter: e.filter,
			otherFilters: [...s.filter((t) => t !== e.filter), ...t ? [la(t)] : []]
		}, u = (n) => {
			let i = this.sheet(e.id) || e;
			i.filter = la(n.filter), i.otherFilters = n.otherFilters.map(la), n.hidden ? i.filterHidden = new Set(n.hidden) : (this._applyFilter(i, r ? {
				filter: t,
				rows: new Set(r)
			} : null, {
				filters: t ? [t] : [],
				clear: c
			}), n.hidden = [...i.filterHidden]), this._changed("layout", i.id);
		};
		u(l), this._push({
			label: n,
			undo: () => u(o),
			redo: () => u(l),
			snapshotCells: o.hidden.length + l.hidden.length
		});
	}
	setFilterRange(e, t) {
		let n = this.sheet(e);
		if (!n) return;
		let r = N(t);
		r.r1 >= r.r2 || this._setFilter(n, {
			range: r,
			criteria: {}
		}, "Create filter", { create: !0 });
	}
	clearFilter(e) {
		let t = this.sheet(e);
		t?.filter && this._setFilter(t, null, "Remove filter");
	}
	extendFilterOverRows(e, t, n, r = [], i = null) {
		let a = this.sheet(e), o = i ? G(a).find((e) => e.range.r1 <= t && e.range.r2 >= t && e.range.c1 <= i.c1 && e.range.c2 >= i.c2) : a?.filter;
		return !o || o.range.r1 > t || o.range.r2 < t || n <= o.range.r2 && !r.length ? !1 : (this._setFilter(a, {
			...o,
			range: {
				...o.range,
				r2: Math.max(o.range.r2, n)
			}
		}, "Filter", {
			show: r,
			target: o
		}), !0);
	}
	setFilterCriteria(e, t, n, r = this.sheet(e)?.filter) {
		let i = this.sheet(e), a = i && G(i).find((e) => oa(e, r));
		if (!a || !Number.isInteger(t) || t < a.range.c1 || t > a.range.c2) return;
		let o = {
			...a,
			criteria: { ...a.criteria }
		};
		if (n) {
			let e = a.criteria[t];
			Array.isArray(n.values) && n.keys === void 0 && (n = this._filterValueKeys(i, t, n, a)), o.criteria[t] = n.formula && n.formula === e?.formula && e.formulaParts && !n.formulaParts ? {
				...n,
				formulaParts: e.formulaParts
			} : n;
		} else delete o.criteria[t];
		this._setFilter(i, o, "Filter", { target: a });
	}
	_filterValueKeys(e, t, n, r = e.filter) {
		let i = new Set(n.values.map((e) => da(e, n))), a = /* @__PURE__ */ new Set(), { r1: o, r2: s } = r.range;
		for (let r = o + 1, c = Math.min(s, e.rows - 1); r <= c; r++) {
			if (!i.has(da(this._filterText(e, r, t), n))) continue;
			let o = this._compute(e, r, t);
			typeof o == "number" && Number.isFinite(o) && a.add(this._filterKey(e, r, t, o));
		}
		return a.size ? {
			...n,
			keys: [...a]
		} : n;
	}
	_filterKey(e, t, n, r) {
		let i = e.cells.get(z(t, n))?.s, a = i ? [
			"fmt",
			"dec",
			"cur",
			"group",
			"code",
			"dateStyle",
			"sec"
		].flatMap((e) => i[e] == null ? [] : [`${e}=${i[e]}`]).join(",") : "";
		return a ? `${r}|${a}` : String(r);
	}
	filterKeysByText(e, t, n = this.sheet(e)?.filter) {
		let r = /* @__PURE__ */ new Map(), i = this.sheet(e);
		if (!i || !n) return r;
		let { r1: a, r2: o } = n.range;
		for (let e = a + 1, n = Math.min(o, i.rows - 1); e <= n; e++) {
			let n = this._compute(i, e, t);
			if (typeof n != "number" || !Number.isFinite(n)) continue;
			let a = this._filterText(i, e, t);
			r.has(a) || r.set(a, /* @__PURE__ */ new Set()), r.get(a).add(this._filterKey(i, e, t, n));
		}
		return r;
	}
	_filterText(e, t, n) {
		return this.getDisplay(e.id, t, n);
	}
	_cellFill(e, t, n) {
		let r = e.cells.get(z(t, n)), i = e.rules.length ? this.conditionalStyle(e.id, t, n, this._compute(e, t, n), { banding: !1 }) : null, a = r?.s && Object.hasOwn(r.s, "bg") ? r.s.bg : this._lineStyle(e, t, n)?.bg;
		return (he(i?.bg || a) || "").toLowerCase();
	}
	filterColors(e, t, n = this.sheet(e)?.filter) {
		let r = this.sheet(e), i = r && G(r).find((e) => oa(e, n));
		if (!i || !Number.isInteger(t) || t < i.range.c1 || t > i.range.c2) return [];
		let { r1: a, r2: o } = i.range, s = /* @__PURE__ */ new Map();
		for (let e = a + 1, n = Math.min(o, r.rows - 1); e <= n; e++) {
			let n = this._cellFill(r, e, t);
			s.set(n, (s.get(n) || 0) + 1);
		}
		return [...s.entries()].map(([e, t]) => ({
			color: e,
			count: t
		})).sort((e, t) => e.color === "" ? 1 : t.color === "" ? -1 : t.count - e.count);
	}
	filterValues(e, t, n = this.sheet(e)?.filter, { withState: r = !1, caseSensitive: i } = {}) {
		let a = this.sheet(e), o = a && G(a).find((e) => oa(e, n));
		if (!o || !Number.isInteger(t) || t < o.range.c1 || t > o.range.c2) return [];
		let { r1: s, r2: c } = o.range, l = /* @__PURE__ */ new Map(), u = o.criteria[t], d = i == null ? u : { caseSensitive: i }, f = r && this._filterRowPredicate(a, {
			...o,
			criteria: u ? { [t]: u } : {}
		}), p = r && this._filterRowPredicate(a, o, t);
		for (let e = s + 1, n = Math.min(c, a.rows - 1); e <= n; e++) {
			let n = this._filterText(a, e, t), i = da(n, d), o = l.get(i);
			if (o) o.count++;
			else {
				let r = this._compute(a, e, t), o = n.trim(), s = /^[-+]?\$?[\d,]*\.?\d+%?$/.test(o) ? Number(o.replace(/[,$%]/g, "")) : NaN;
				l.set(i, {
					value: n,
					count: 1,
					num: typeof r == "number" && Number.isFinite(r) ? r : Number.isNaN(s) ? null : s,
					error: H(r)
				});
			}
			if (r) {
				let t = l.get(i);
				t.selected ||= f(e), t.available ||= p(e);
			}
		}
		let m = new Intl.Collator(void 0, { sensitivity: "base" }), h = [...l.values()];
		return h.sort((e, t) => e.value === "" ? 1 : t.value === "" ? -1 : e.error === t.error ? e.num !== null && t.num !== null ? e.num - t.num : e.num !== null || t.num !== null ? e.num === null ? 1 : -1 : m.compare(e.value, t.value) : e.error ? 1 : -1), h.map(({ value: e, count: t, selected: n, available: i }) => ({
			value: e,
			count: t,
			...r ? {
				selected: !!n,
				available: !!i
			} : {}
		}));
	}
	_refreshFilters(e, { preserveView: t = !1 } = {}) {
		let n = e.filter((e) => G(e).length);
		if (n.length && (this._invalidate(), !t)) for (let e of n) this._applyFilter(e);
	}
	_filterRowPredicate(e, t, n = null) {
		let r = Object.keys(t.criteria).map(Number).filter((e) => e !== n), i = /* @__PURE__ */ new Map();
		for (let e of r) {
			let n = t.criteria[e];
			Array.isArray(n.values) && i.set(e, {
				texts: new Set(n.values.map((e) => da(e, n))),
				keys: new Set(Array.isArray(n.keys) ? n.keys : [])
			});
		}
		let a = /* @__PURE__ */ new Map();
		for (let e of r) t.criteria[e].formula && a.set(e, Hp(t.criteria[e], t.range, e));
		let o = /* @__PURE__ */ new Map();
		for (let e of r) t.criteria[e].op && o.set(e, this._filterCondition(t.criteria[e]));
		return (n) => {
			for (let s of r) {
				let r = t.criteria[s], c = this._filterText(e, n, s), l = !0;
				if (i.has(s)) {
					let { texts: t, keys: a } = i.get(s);
					if (l = t.has(da(c, r)), !l && a.size) {
						let t = this._compute(e, n, s);
						l = typeof t == "number" && a.has(this._filterKey(e, n, s, t));
					}
				} else if (r.op) {
					let t = o.get(s);
					if (r.op === "contains" || r.op === "notContains" || r.op === "beginsWith" || r.op === "endsWith") l = sr(t, c);
					else if (r.op === "eq" || r.op === "neq") {
						let i = sr({
							...t,
							type: "eq"
						}, this._compute(e, n, s)) || sr({
							type: "eq",
							value: r.value
						}, c);
						l = r.op === "eq" ? i : !i;
					} else l = sr(t, this._compute(e, n, s));
				} else if (r.formula) {
					let t = a.get(s)(n), r = this.evalRuleFormula(e.id, t.source, t.range, n, s);
					l = r === !0 || typeof r == "number" && r !== 0 || typeof r == "string" && r.trim().toUpperCase() === "TRUE";
				} else r.color == null ? r.text != null && (l = c.toLowerCase().includes(String(r.text).toLowerCase())) : l = this._cellFill(e, n, s) === String(r.color).toLowerCase();
				if (!l) return !1;
			}
			return !0;
		};
	}
	filterAvailableValues(e, t, n = this.sheet(e)?.filter) {
		let r = this.sheet(e), i = r && G(r).find((e) => oa(e, n)), a = /* @__PURE__ */ new Set();
		if (!i || !Number.isInteger(t) || t < i.range.c1 || t > i.range.c2) return a;
		let o = this._filterRowPredicate(r, i, t);
		for (let e = i.range.r1 + 1, n = Math.min(i.range.r2, r.rows - 1); e <= n; e++) o(e) && a.add(this._filterText(r, e, t));
		return a;
	}
	_applyFilter(e, t = null, n = null) {
		let r = new Set(n ? e.filterHidden : []), i = (t) => {
			let n = Math.min(t.r2, e.rows - 1);
			if (r.size < n - t.r1) for (let e of r) e > t.r1 && e <= n && r.delete(e);
			else for (let e = t.r1 + 1; e <= n; e++) r.delete(e);
		};
		for (let e of n?.clear || []) i(e);
		for (let a of n?.filters || G(e).reverse()) {
			if (i(a.range), !Object.keys(a.criteria).length) continue;
			let n = this._filterRowPredicate(e, a);
			for (let i = a.range.r1 + 1, o = Math.min(a.range.r2, e.rows - 1); i <= o; i++) t && oa(a, t.filter) && t.rows.has(i) || n(i) || r.add(i);
		}
		e.filterHidden = r, vi(e);
	}
	_filterCondition(e) {
		let t = e.op === "contains" || e.op === "notContains" || e.op === "beginsWith" || e.op === "endsWith", n = (e) => {
			if (t || typeof e != "string") return e;
			let n = Ue(e.trim());
			return n.f == null && typeof n.v == "number" ? n.v : e;
		};
		return {
			type: e.op,
			value: n(e.value),
			value2: n(e.value2)
		};
	}
	reapplyFilter(e) {
		let t = this.sheet(e);
		if (!t || !G(t).length) return;
		let n = [...t.filterHidden].join(",");
		this._applyFilter(t), [...t.filterHidden].join(",") !== n && this._emit("layout", t.id);
	}
	_refilterRearranged(e, t, n) {
		if (!G(e).some((e) => t.r2 >= e.range.r1 && t.r1 <= e.range.r2)) return;
		let r = e.filterHidden;
		this._applyFilter(e);
		let i = e.filterHidden;
		if (r.size === i.size && [...r].every((e) => i.has(e))) return;
		let a = (t) => {
			let n = this.sheet(e.id);
			G(n).length && (n.filterHidden = new Set(t), this._emit("layout", n.id));
		};
		this._emit("layout", e.id), this._push({
			label: n,
			undo: () => a(r),
			redo: () => a(i)
		});
	}
	_setCharts(e, t, n) {
		if (this._locked(e)) return;
		let r = e.charts, i = (t) => {
			let n = this.sheet(e.id) || e;
			n.charts = t, this._changed("layout", n.id);
		};
		i(t), this._push({
			label: n,
			undo: () => i(r),
			redo: () => i(t)
		});
	}
	addChart(e, t) {
		let n = this.sheet(e);
		if (!n || this._locked(n)) return null;
		let r = Rg(n, Ic({
			...t,
			id: ig()
		}));
		return r ? (this._setCharts(n, [...n.charts, r], `Insert ${Nh(r)}`), r.id) : null;
	}
	duplicateChart(e, t) {
		let n = this.sheet(e), r = n?.charts.find((e) => e.id === t);
		if (!r || this._locked(n)) return null;
		let i = JSON.parse(JSON.stringify(r));
		delete i.id, i.type === "slicer" && delete i.nativeName;
		let a = Vc((e) => this.colWidth(n.id, e), n.cols, i.anchor.c, (i.dx || 0) + 24, i.w || 1), o = Vc((e) => this.rowHeight(n.id, e), n.rows, i.anchor.r, (i.dy || 0) + 24, i.h || 1);
		i.anchor = {
			r: o.index,
			c: a.index
		}, i.dx = a.offset, i.dy = o.offset, i.title && ![
			"image",
			"text",
			"slicer",
			"smartart"
		].includes(i.type) && (i.title = `${i.title} (copy)`);
		let s = bi(n, Rg(n, Ic({
			...i,
			id: ig()
		})));
		return s ? (this._setCharts(n, [...n.charts, s], `Duplicate ${Nh(s)}`), s.id) : null;
	}
	chartById(e, t) {
		return this.sheet(e)?.charts.find((e) => e.id === t) || null;
	}
	updateChart(e, t, n, r = "Edit chart") {
		let i = this.sheet(e);
		if (!i || this._locked(i)) return;
		let a = i.charts.findIndex((e) => e.id === t);
		if (a < 0) return;
		let o = i.charts.slice(), s = Rg(i, Ic({
			...o[a],
			...n.src != null && n.src !== o[a].src ? {
				nativeSrc: null,
				nativeDrawing: null
			} : {},
			...n,
			id: t,
			range: n.range || o[a].range,
			anchor: n.anchor || o[a].anchor
		}));
		s && JSON.stringify(s) !== JSON.stringify(o[a]) && (o[a] = [
			"anchor",
			"dx",
			"dy",
			"w",
			"h"
		].some((e) => Object.hasOwn(n, e)) ? bi(i, s) : s, this._setCharts(i, o, r));
	}
	updateSmartArt(e, t, n, r = "Edit SmartArt", { merge: i = null } = {}) {
		let a = this._history.at(-1), o = this.chartById(e, t);
		if (o?.type !== "smartart") return !1;
		if (this.updateChart(e, t, {
			...n,
			...o.fallback && !Object.hasOwn(n, "fallback") ? { fallback: null } : {}
		}, r), this._group) return !0;
		let s = this._history.at(-1);
		if (s === a || !s) return !1;
		let c = Date.now();
		return i && a?.smartArtMerge === `${e}|${t}|${i}` && c - a.smartArtAt < 4e3 ? (this._history.pop(), a.redo = s.redo, a.smartArtAt = c) : i && (s.smartArtMerge = `${e}|${t}|${i}`, s.smartArtAt = c), !0;
	}
	ignoreErrors(e, t, n) {
		let r = this.sheet(e);
		if (!r || !t.length) return !1;
		let i = r.ignoredErrors, a = vd([...i, ...t.map((e) => ({
			range: N(e),
			keys: [n]
		}))]), o = (t) => {
			let n = this.sheet(e);
			n && (n.ignoredErrors = t, this.dirty = !0, this._changed("cells", e));
		};
		return o(a), this._push({
			label: "Ignore error",
			undo: () => o(i),
			redo: () => o(a)
		}), !0;
	}
	orderChart(e, t, n) {
		let r = this.sheet(e), i = r ? r.charts.findIndex((e) => e.id === t) : -1;
		if (i < 0 || this._locked(r)) return !1;
		let a = r.charts.slice(), [o] = a.splice(i, 1), s = {
			front: a.length,
			back: 0,
			forward: Math.min(a.length, i + 1),
			backward: Math.max(0, i - 1)
		}[n];
		return s == null || s === i ? !1 : (a.splice(s, 0, o), this._setCharts(r, a, n === "front" || n === "forward" ? "Bring to front" : "Send to back"), !0);
	}
	_lineOffset(e, t, n) {
		let r = t === "row", i = r ? e.rowHeights : e.colWidths, a = r ? e.defaultRowHeight : e.defaultColWidth, o = n * a;
		for (let [e, t] of i) e < n && (o += t - a);
		let s = r ? /* @__PURE__ */ new Set([...e.hiddenRows, ...e.filterHidden]) : e.hiddenCols;
		for (let e of s) e < n && (o -= i.get(e) ?? a);
		return o;
	}
	objectRect(e, t) {
		let n = this.sheet(e), r = n?.charts.find((e) => e.id === t);
		return r ? n.kind === "chart" ? {
			id: t,
			x: r.dx,
			y: r.dy,
			w: r.w,
			h: r.h
		} : {
			id: t,
			x: this._lineOffset(n, "col", r.anchor.c) + r.dx,
			y: this._lineOffset(n, "row", r.anchor.r) + r.dy,
			w: r.w,
			h: r.h
		} : null;
	}
	_patchObjects(e, t, n) {
		if (this._locked(e) || !t.size) return !1;
		let r = !1, i = e.charts.map((n) => {
			let i = t.get(n.id);
			if (!i) return n;
			let a = Rg(e, Ic({
				...n,
				...i,
				id: n.id,
				range: n.range,
				anchor: i.anchor || n.anchor
			}));
			return !a || JSON.stringify(a) === JSON.stringify(n) ? n : (r = !0, [
				"anchor",
				"dx",
				"dy",
				"w",
				"h"
			].some((e) => Object.hasOwn(i, e)) ? bi(e, a) : a);
		});
		return r ? (this._setCharts(e, i, n), !0) : !1;
	}
	placeObjects(e, t, n = "Move objects") {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = /* @__PURE__ */ new Map();
		for (let { id: n, x: a, y: o } of t) {
			let t = r.charts.find((e) => e.id === n), s = this.objectRect(e, n);
			if (!t || !s || Math.abs(a - s.x) < 1e-6 && Math.abs(o - s.y) < 1e-6) continue;
			if (r.kind === "chart") {
				i.set(n, {
					dx: Math.max(0, a),
					dy: Math.max(0, o)
				});
				continue;
			}
			let c = Vc((e) => this.colWidth(r.id, e), r.cols, t.anchor.c, t.dx + (a - s.x), t.w || 1), l = Vc((e) => this.rowHeight(r.id, e), r.rows, t.anchor.r, t.dy + (o - s.y), t.h || 1);
			i.set(n, {
				anchor: {
					r: l.index,
					c: c.index
				},
				dx: c.offset,
				dy: l.offset
			});
		}
		return this._patchObjects(r, i, n);
	}
	alignObjects(e, t, n) {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = /* @__PURE__ */ new Map();
		for (let n of Yp(r.charts, t)) {
			let t = r.charts.find((e) => e.id === n), a = this.objectRect(e, n);
			if (!a) continue;
			let o = t.group || n;
			i.has(o) || i.set(o, []), i.get(o).push(a);
		}
		let a = [...i].map(([e, t]) => ({
			id: e,
			...tm(t)
		})), o = new Map((["horizontal", "vertical"].includes(n) ? rm(a, n) : nm(a, n)).map((e) => [e.id, e])), s = a.flatMap((e) => i.get(e.id).map((t) => ({
			id: t.id,
			x: t.x + o.get(e.id).x - e.x,
			y: t.y + o.get(e.id).y - e.y
		})));
		return this.placeObjects(e, s, {
			left: "Align left",
			center: "Align center",
			right: "Align right",
			top: "Align top",
			middle: "Align middle",
			bottom: "Align bottom",
			horizontal: "Distribute horizontally",
			vertical: "Distribute vertically"
		}[n] || "Align");
	}
	orderObjects(e, t, n) {
		let r = this.sheet(e);
		if (!r || this._locked(r)) return !1;
		let i = Zp(r.charts, t, n);
		return !i.every((e, t) => e === r.charts[t]) && (this._setCharts(r, i, {
			front: "Bring to front",
			forward: "Bring forward",
			backward: "Send backward",
			back: "Send to back"
		}[n]), !0);
	}
	moveObjectInOrder(e, t, n) {
		let r = this.sheet(e);
		if (!r || this._locked(r) || !r.charts.some((e) => e.id === t)) return !1;
		let i = Qp(r.charts, t, n);
		return !i.every((e, t) => e === r.charts[t]) && (this._setCharts(r, i, "Reorder objects"), !0);
	}
	groupObjects(e, t) {
		let n = this.sheet(e);
		if (!n || this._locked(n)) return null;
		let r = `g${ig().replace(/[^\w]/g, "").slice(0, 24)}`, i = $p(n.charts, t, r);
		return i ? (this._setCharts(n, i, "Group"), r) : null;
	}
	ungroupObjects(e, t) {
		let n = this.sheet(e);
		if (!n || this._locked(n)) return !1;
		let r = new Set(n.charts.filter((e) => t.includes(e.id) && e.group).map((e) => e.group)), i = em(n.charts, t);
		if (!i) return !1;
		let a = [...r].at(-1);
		return (this._ungrouped ||= /* @__PURE__ */ new Map()).set(e, {
			group: a,
			ids: n.charts.filter((e) => e.group === a).map((e) => e.id)
		}), this._setCharts(n, i, "Ungroup"), !0;
	}
	canRegroup(e) {
		let t = this._ungrouped?.get(e), n = this.sheet(e);
		return !!t && t.ids.length > 1 && t.ids.every((e) => n?.charts.some((t) => t.id === e && !t.group));
	}
	regroupObjects(e) {
		if (!this.canRegroup(e)) return null;
		let { ids: t } = this._ungrouped.get(e);
		return this._ungrouped.delete(e), this.groupObjects(e, t);
	}
	rotateObjects(e, t, n) {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = new Map(r.charts.filter((e) => t.includes(e.id) && im(e)).map((e) => [e.id, am(e, n)]));
		return this._patchObjects(r, i, {
			right: "Rotate right",
			left: "Rotate left",
			flipH: "Flip horizontal",
			flipV: "Flip vertical"
		}[n] || "Rotate");
	}
	setObjectsHidden(e, t, n) {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = new Map(r.charts.filter((e) => t.includes(e.id) && !!e.hidden != !!n).map((e) => [e.id, { hidden: !!n }]));
		return this._patchObjects(r, i, n ? "Hide objects" : "Show objects");
	}
	renameObject(e, t, n) {
		let r = this.sheet(e);
		return r ? this._patchObjects(r, /* @__PURE__ */ new Map([[t, { name: String(n ?? "").trim().slice(0, 255) }]]), "Rename object") : !1;
	}
	deleteObjects(e, t) {
		let n = this.sheet(e);
		return !n || this._locked(n) || !n.charts.some((e) => t.includes(e.id)) ? !1 : (this._setCharts(n, n.charts.filter((e) => !t.includes(e.id)), t.length === 1 ? `Delete ${Nh(n.charts.find((e) => e.id === t[0]))}` : "Delete objects"), !0);
	}
	deleteChart(e, t) {
		let n = this.sheet(e);
		return !n || !n.charts.some((e) => e.id === t) || this._locked(n) ? !1 : (this._setCharts(n, n.charts.filter((e) => e.id !== t), `Delete ${Nh(n.charts.find((e) => e.id === t))}`), !0);
	}
	_setRules(e, t, n) {
		if (this._gridLocked(e)) return !1;
		let r = e.rules, i = (t) => {
			let n = this.sheet(e.id) || e;
			n.rules = t, this._changed("cells", n.id);
		};
		return i(t), this._push({
			label: n,
			undo: () => i(r),
			redo: () => i(t)
		}), !0;
	}
	addRule(e, t) {
		let n = this.sheet(e);
		if (!n) return null;
		let r = ig(), i = {
			...t,
			id: r,
			range: N(t.range),
			style: pe(t.style)
		};
		return this._setRules(n, [...n.rules, i], "Add rule") ? r : null;
	}
	updateRule(e, t, n) {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = r.rules.findIndex((e) => e.id === t);
		if (i < 0) return !1;
		let a = r.rules.slice(), o = {
			...a[i],
			...n,
			id: t,
			range: N(n.range || a[i].range)
		};
		for (let e of [
			...zn,
			...Pn,
			...En
		]) Object.hasOwn(n, e) && !Object.hasOwn(n, `${e}Type`) && n[e] !== a[i][e] && delete o[`${e}Type`];
		n.range && [
			...zn,
			...Pn,
			...En
		].some((e) => o[`${e}Type`]) && a[i].statisticsRange === Vn([a[i].range]) && (o.statisticsRange = Vn([o.range]));
		let s = n.style || a[i].style;
		return s ? o.style = pe(s) : delete o.style, a[i] = o, r_(r.rules[i], o, n_) ? !0 : this._setRules(r, a, "Edit rule");
	}
	setRuleAreas(e, t, n, r) {
		let i = this.sheet(e);
		if (!i || !r?.length) return !1;
		let a = t && Tn(i.rules).find((e) => e.rules.some((e) => e.id === t));
		if (t && !a) return !1;
		let o = a?.rules || [], s = a?.rule, c = r.map(N), l = o.length === c.length && o.every((e, t) => e_(e.range, c[t])), u = l ? c : In(c), d = {
			...s,
			...n,
			range: u[0]
		};
		d.type === "formula" && s?.type === "formula" && String(d.value).trim().replace(/^=/, "").trim() === String(s.value).trim().replace(/^=/, "").trim() && (d.value = s.value);
		for (let e of [
			...zn,
			...Pn,
			...En
		]) Object.hasOwn(n, e) && !Object.hasOwn(n, `${e}Type`) && n[e] !== s?.[e] && delete d[`${e}Type`];
		if (d.style &&= pe(d.style), s && l && r_(s, d, n_)) return !0;
		let f = jn(d, o, u, i.name, ig);
		if (o.length === f.length && o.every((e, t) => r_(e, f[t], n_))) return !0;
		let p = s ? i.rules.indexOf(s) : i.rules.length, m = [
			...i.rules.slice(0, p),
			...f,
			...i.rules.slice(p + o.length)
		];
		return this._setRules(i, m, s ? "Edit rule" : "Add rule");
	}
	deleteRuleGroup(e, t) {
		let n = this.sheet(e), r = n && Tn(n.rules).find((e) => e.rules.some((e) => e.id === t));
		if (!r) return !1;
		let i = new Set(r.rules.map((e) => e.id));
		return this._setRules(n, n.rules.filter((e) => !i.has(e.id)), "Delete rule");
	}
	moveRuleGroup(e, t, n) {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = Tn(r.rules), a = i.findIndex((e) => e.rules.some((e) => e.id === t)), o = a + (n < 0 ? -1 : 1);
		return a < 0 || o < 0 || o >= i.length ? !1 : ([i[a], i[o]] = [i[o], i[a]], this._setRules(r, i.flatMap((e) => e.rules), "Reorder rules"));
	}
	deleteRule(e, t) {
		let n = this.sheet(e);
		return !n || !n.rules.some((e) => e.id === t) ? !1 : this._setRules(n, n.rules.filter((e) => e.id !== t), "Delete rule");
	}
	moveRule(e, t, n) {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = r.rules.findIndex((e) => e.id === t), a = i + (n < 0 ? -1 : 1);
		if (i < 0 || a < 0 || a >= r.rules.length) return !1;
		let o = [...r.rules];
		return [o[i], o[a]] = [o[a], o[i]], this._setRules(r, o, "Reorder rules");
	}
	*_rangeValues(e, t) {
		let n = (e, n) => e >= t.r1 && e <= t.r2 && n >= t.c1 && n <= t.c2, r = this._cellBounds(e), { r1: i, c1: a } = t, o = Math.min(t.r2, r.r2), s = Math.min(t.c2, r.c2);
		if (o >= i && s >= a) {
			if ((o - i + 1) * (s - a + 1) < e.cells.size) for (let t = i; t <= o; t++) for (let n = a; n <= s; n++) {
				let r = e.cells.get(z(t, n));
				r && (r.v != null || r.f != null) && (yield this._compute(e, t, n));
			}
			else for (let [t, n] of e.cells) {
				if (n.v == null && n.f == null) continue;
				let { r, c } = P(t);
				r >= i && r <= o && c >= a && c <= s && (yield this._compute(e, r, c));
			}
		}
		for (let { r: t, c: r, value: i } of this.spillEntries(e.id)) n(t, r) && (yield i);
	}
	_scanRange(e, t, n, r) {
		if (this._statsCache.has(n)) return this._statsCache.get(n);
		let i = (this._scanCache ??= /* @__PURE__ */ new Map()).get(n), a;
		return i && i.constant && this._nothingReached(e, t, i.version) ? (i.version = this.version, a = i.value) : (a = r(), this._scanCache.size > 1024 && this._scanCache.clear(), this._scanCache.set(n, {
			version: this.version,
			constant: this._rangeIsConstant(e, t),
			value: a
		})), this._statsCache.set(n, a), a;
	}
	_nothingReached(e, t, n) {
		let r = this.changesSince(n);
		return r ? r.every((n) => n.type === "layout" || n.type === "cells" && (n.sheetId !== e.id || !n.formula && !!n.box && (n.box.r2 < t.r1 || n.box.r1 > t.r2 || n.box.c2 < t.c1 || n.box.c1 > t.c2))) : !1;
	}
	_rangeIsConstant(e, t) {
		if (this._ensureSpills(e).anchors.size) return !1;
		let n = this._cellBounds(e), { r1: r, c1: i } = t, a = Math.min(t.r2, n.r2), o = Math.min(t.c2, n.c2);
		if (a < r || o < i) return !0;
		if ((a - r + 1) * (o - i + 1) < e.cells.size) {
			for (let t = r; t <= a; t++) for (let n = i; n <= o; n++) if (e.cells.get(z(t, n))?.f != null) return !1;
			return !0;
		}
		for (let [t, n] of e.cells) {
			if (n.f == null) continue;
			let { r: e, c: s } = P(t);
			if (e >= r && e <= a && s >= i && s <= o) return !1;
		}
		return !0;
	}
	_rangeStats(e, t) {
		let n = `${e.id}|${t.r1},${t.c1},${t.r2},${t.c2}`;
		return this._scanRange(e, t, n, () => {
			let n = Infinity, r = -Infinity;
			for (let i of this._rangeValues(e, t)) typeof i == "number" && Number.isFinite(i) && (i < n && (n = i), i > r && (r = i));
			return n === Infinity ? null : {
				min: n,
				max: r
			};
		});
	}
	_rangeCounts(e, t) {
		let n = `counts|${e.id}|${t.r1},${t.c1},${t.r2},${t.c2}`;
		return this._scanRange(e, t, n, () => {
			let n = /* @__PURE__ */ new Map();
			for (let r of this._rangeValues(e, t)) {
				let e = ar(r);
				e != null && n.set(e, (n.get(e) || 0) + 1);
			}
			return n;
		});
	}
	_nativeDuplicateCounts(e, t) {
		let n = `nativeDuplicates|${e.id}|${dt()}|${t}`;
		if (!this._statsCache.has(n)) {
			let r = an(t), i = [], a = !!r?.length;
			for (let t of r || []) {
				let n = t.sheet ? this.sheetByName(t.sheet) : e;
				if (!n) {
					a = !1;
					break;
				}
				let r = `duplicateArea|${n.id}|${t.r1},${t.c1},${t.r2},${t.c2}`;
				i.push(this._scanRange(n, t, r, () => yn(this._rangeValues(n, t), (t.r2 - t.r1 + 1) * (t.c2 - t.c1 + 1))));
			}
			this._statsCache.set(n, a ? new Hn(i) : null);
		}
		return this._statsCache.get(n);
	}
	_rangeNumbers(e, t) {
		let n = `numbers|${e.id}|${t.r1},${t.c1},${t.r2},${t.c2}`;
		return this._scanRange(e, t, n, () => {
			let n = [];
			for (let r of this._rangeValues(e, t)) typeof r == "number" && Number.isFinite(r) && n.push(r);
			return n.sort((e, t) => t - e), n;
		});
	}
	_conditionalStatistics(e, t, n = "stats") {
		let r = (e, t) => n === "counts" ? this._rangeCounts(e, t) : n === "numbers" ? this._rangeNumbers(e, t) : this._rangeStats(e, t);
		if (!t.statisticsRange) return r(e, t.range);
		let i = `conditionalScope|${e.id}|${n}|${t.statisticsRange}`;
		if (!this._statsCache.has(i)) {
			let a = an(t.statisticsRange) || [], o = [];
			for (let t of a) {
				let n = t.sheet ? this.sheetByName(t.sheet) : e;
				n && o.push(r(n, t));
			}
			let s;
			if (n === "counts") {
				s = /* @__PURE__ */ new Map();
				for (let e of o) for (let [t, n] of e) s.set(t, (s.get(t) || 0) + n);
			} else if (n === "numbers") s = o.flat().sort((e, t) => t - e);
			else {
				s = null;
				for (let e of o) e && (s = s ? {
					min: Math.min(s.min, e.min),
					max: Math.max(s.max, e.max)
				} : e);
			}
			this._statsCache.set(i, s);
		}
		return this._statsCache.get(i);
	}
	evalRuleFormula(e, t, n, r, i, a = void 0, o = !1) {
		let s = this.sheet(e);
		if (!s) return null;
		let c = _r(t);
		if (!c) return null;
		let l = F(c, r - n.r1, i - n.c1), u = this._astOrNull(l);
		if (!u) return null;
		let d = this._context(s, r, i, !1, o);
		if (a !== void 0) {
			let e = d, t = (e) => !e || R(e, s.name);
			d = {
				...e,
				getValue: (n, o, s) => t(n) && o === r && s === i ? a : e.getValue(n, o, s),
				getRangeValues: (n) => {
					let o = e.getRangeValues(n);
					if (!t(n.sheet) || r < n.r1 || r > n.r2 || i < n.c1 || i > n.c2) return o;
					let s = Math.max(o.length, r - n.r1 + 1), c = Math.max(o[0]?.length ?? 0, i - n.c1 + 1), l = [];
					for (let e = 0; e < s; e++) {
						let t = o[e] ? o[e].slice() : [];
						for (; t.length < c;) t.push(null);
						l.push(t);
					}
					return l[r - n.r1][i - n.c1] = a, l;
				}
			};
		}
		try {
			this._depth || Br();
			let e = ni(u, d);
			return kt(e) ? vt(e) : e;
		} catch {
			return null;
		}
	}
	conditionalStyle(e, t, n, r, { banding: a = !0 } = {}) {
		let o = this.sheet(e);
		if (!o || !o.rules.length && !o.tables.length) return null;
		let s = a && o.tables.length ? this._tableStyleAt(o, t, n) : null, c = s?.bg, l = (e) => {
			if (!e?.coat || i(e.bg, c)) return e;
			let { coat: t, ...n } = e;
			return n;
		}, u = /* @__PURE__ */ new Set(), d = (e) => {
			s = {
				...s || {},
				...e
			};
			for (let t of Object.keys(e)) u.add(t);
		};
		for (let i of o.rules) {
			let f = i.range;
			if (t < f.r1 || t > f.r2 || n < f.c1 || n > f.c2) continue;
			if (i.type === "scale") {
				let t = this._conditionalStatistics(o, i), n = null, a = Pn.map((e) => Ln(i, e));
				if (a.some(Boolean)) {
					let r = `scale|${o.id}|${JSON.stringify([i.statisticsRange, ...a.map((e, t) => [i[`${Pn[t]}Type`], e])])}|${f.r1},${f.c1},${f.r2},${f.c2}`;
					if (!this._statsCache.has(r)) {
						let n = [
							t?.min,
							br(t?.min, t?.max),
							t?.max
						], o = a.map((t, r) => t ? i[`${Pn[r]}Type`] === "num" && !Fn(i, Pn[r]) ? Number(i[Pn[r]]) : this.evalRuleFormula(e, t, {
							r1: 0,
							c1: 0
						}, 0, 0, void 0, !0) : n[r]);
						a[1] || (o[1] = br(o[0], o[2])), this._statsCache.set(r, o);
					}
					n = this._statsCache.get(r);
				}
				let s = xr(i, r, t?.min, t?.max, n);
				s && !u.has("bg") && d({ bg: s });
				continue;
			}
			if (i.type === "databar") {
				if (i.barActiveFormula && !sr({ type: "formula" }, r, { formulaResult: this.evalRuleFormula(e, i.barActiveFormula, f, t, n, void 0, i.relativeNames === !0) })) continue;
				let a = this._conditionalStatistics(o, i), s = a ? [a.min, a.max] : null;
				if (["legacy", "extended"].includes(i.barMode)) {
					let t = zn.map((e) => Ln(i, e)), n = `bar|${o.id}|${JSON.stringify([i.statisticsRange, ...t.map((e, t) => [i[`${zn[t]}Type`], e])])}|${f.r1},${f.c1},${f.r2},${f.c2}`;
					this._statsCache.has(n) || this._statsCache.set(n, t.map((t, n) => t ? i[`${zn[n]}Type`] === "num" && !Fn(i, zn[n]) ? Number(i[zn[n]]) : this.evalRuleFormula(e, t, {
						r1: 0,
						c1: 0
					}, 0, 0, void 0, !0) : s?.[n])), s = this._statsCache.get(n);
				}
				let c = s ? ur(i, r, ...s, o.rightToLeft) : null;
				if (c && !u.has("bar") && d(c), c && ["legacy", "extended"].includes(i.barMode) && i.stopIfTrue === !0) break;
				continue;
			}
			if (i.type === "icons") {
				if (i.iconActiveFormula && !sr({ type: "formula" }, r, { formulaResult: this.evalRuleFormula(e, i.iconActiveFormula, f, t, n, void 0, i.relativeNames === !0) })) continue;
				let a = this._conditionalStatistics(o, i), s = null, c = rr[i.iconSet];
				if (c) {
					let t = En.slice(0, or(i)), n = `icons|${o.id}|${JSON.stringify([
						i.statisticsRange,
						f,
						...t.map((e) => [i[e], i[`${e}Type`]])
					])}`;
					this._statsCache.has(n) || this._statsCache.set(n, t.map((t) => {
						let n = i[`${t}Type`], r = Number(i[t]);
						if (n === "num" && Number.isFinite(r)) return r;
						if (n === "percent" && a && Number.isFinite(r)) {
							let e = a.max - a.min;
							return Number.isFinite(e) ? a.min + r / 100 * e : NaN;
						}
						let o = Ln(i, t);
						return o ? this.evalRuleFormula(e, o, {
							r1: 0,
							c1: 0
						}, 0, 0, void 0, !0) : null;
					})), s = this._statsCache.get(n);
				}
				let l = c ? ir(i, r, s) : a ? lr(i, r, a.min, a.max) : null;
				if (l && !u.has("icon") && d(l), l && c && i.stopIfTrue === !0) break;
				continue;
			}
			if (i.type === "bands") {
				let e = i.bandOrigin && an(i.bandOrigin)?.[0] || f, n = a ? hr(i, t, this._visibleOrdinal(o, e.r1, e.r2, t)) : null;
				n && !s?.bg && (s = {
					...s || {},
					...n,
					coat: !0
				}, c = n.bg);
				continue;
			}
			let p = {};
			if (i.type === "dup" || i.type === "unique" ? i.duplicateRange == null ? p.counts = this._conditionalStatistics(o, i, "counts") : p.nativeCount = this._nativeDuplicateCounts(o, i.duplicateRange)?.count(r) : i.type === "top" || i.type === "bottom" ? p.numbers = this._conditionalStatistics(o, i, "numbers") : i.type === "formula" && (p.formulaResult = this.evalRuleFormula(e, i.value, f, t, n, void 0, i.relativeNames === !0)), sr(i, r, p)) {
				let e = { ...i.style };
				for (let t of u) delete e[t];
				if (d(e), i.stopIfTrue !== !1) return l(s);
			}
		}
		return l(s);
	}
	_tableStyleAt(e, t, n, r = this.styleAt(e.id, t, n), i = void 0) {
		let a = e.tables.find((e) => t >= e.range.r1 && t <= e.range.r2 && n >= e.range.c1 && n <= e.range.c2);
		if (!a || a.style === "none") return null;
		let o = fe(a.style, re(a.style), this), s = this.normalFont ? Ke(this.normalFont.color || "windowtext", this.colorPalette) : Ze, c = (e) => {
			if (r && Object.hasOwn(r, "color")) {
				let t = r.color === null ? "windowtext" : Ke(r.color, this.colorPalette);
				Ge(t, s) || (e.color = t);
			}
			return e;
		}, l = A(a);
		if (a.customStyle) {
			let o = a.banded ? i ?? this._visibleOrdinal(e, l.dataStart, l.dataEnd, t) : -1, s = a.customStyle.firstRowStripe?.stripeSize || 1, u = a.customStyle.secondRowStripe?.stripeSize || 1, d = o < 0 ? 0 : o % (s + u) < s ? 1 : 2, f = (Number(t === a.range.r1) + 2 * Number(t === a.range.r2) + 4 * Number(t === l.dataStart) + 8 * Number(t === l.dataEnd)) * 12 + (Number(n === a.range.c1) + 2 * Number(n === a.range.c2)) * 3 + d, p = `table-style|${e.id}|${a.id}`, m = this._statsCache.get(p);
			m || (m = /* @__PURE__ */ new Map(), this._statsCache.set(p, m)), m.has(f) || m.set(f, ae(a, t, n, o));
			let h = {
				...m.get(f),
				coat: !0
			};
			for (let e of [
				"bold",
				"italic",
				"underline",
				"strike",
				"font"
			]) r?.[e] != null && (h[e] = r[e]);
			c(h);
			for (let e of [
				"bt",
				"bb",
				"bl",
				"br"
			]) r && Object.hasOwn(r, e) && (h[e] = r[e], h[`${e}Border`] = r[e] ? r[`${e}Border`] || {
				bs: r.bs,
				bc: r.bc
			} : null);
			return h;
		}
		if (t === l.header) return c({
			bg: o.header,
			color: o.headerText,
			bold: !0,
			coat: !0
		});
		if (l.totals != null && t === l.totals) return c({
			bg: o.total,
			bold: !0,
			coat: !0
		});
		let u = {};
		return a.banded && (i ?? this._visibleOrdinal(e, l.dataStart, l.dataEnd, t)) % 2 == 0 && (u.bg = o.band), a.bandedColumns && !u.bg && (n - a.range.c1) % 2 == 0 && (u.bg = o.band), (a.firstColumn && n === a.range.c1 || a.lastColumn && n === a.range.c2) && (u.bold = r?.bold ?? !0), Object.keys(u).length ? c({
			...u,
			coat: !0
		}) : null;
	}
	_visibleOrdinal(e, t, n, r) {
		if (!e.filterHidden.size && !e.hiddenRows.size) return r - t;
		let i = `visible|${e.id}|${t},${n}`, a = this._statsCache.get(i);
		if (!a || a.hidden !== e.filterHidden) {
			let r = /* @__PURE__ */ new Map(), o = 0;
			for (let i = t, a = Math.min(n, e.rows - 1); i <= a; i++) !e.filterHidden.has(i) && !e.hiddenRows.has(i) && r.set(i, o++);
			a = {
				hidden: e.filterHidden,
				map: r
			}, this._statsCache.set(i, a);
		}
		return a.map.get(r) ?? -1;
	}
	_setTables(e, t, n) {
		this._gridLocked(e) || this._writeTables(e, t, n);
	}
	_writeTables(e, t, n) {
		let r = e.tables, i = (t) => {
			let n = this.sheet(e.id) || e;
			n.tables = t, this._changed("cells", n.id);
		};
		i(t), this._push({
			label: n,
			undo: () => i(r),
			redo: () => i(t)
		});
	}
	tablesOn(e) {
		return this.sheet(e)?.tables || [];
	}
	_lastGridRow(e) {
		return Math.max(e.rows, Ph) - 1;
	}
	tableById(e, t) {
		return this.sheet(e)?.tables.find((e) => e.id === t) || null;
	}
	tableByName(e) {
		let t = String(e ?? "").trim().toLowerCase();
		for (let e of this.sheets) {
			let n = e.tables.find((e) => e.name.toLowerCase() === t);
			if (n) return {
				sheet: e,
				table: n
			};
		}
		return null;
	}
	tableAt(e, t, n) {
		return this.sheet(e)?.tables.find((e) => t >= e.range.r1 && t <= e.range.r2 && n >= e.range.c1 && n <= e.range.c2) || null;
	}
	tableNames() {
		return this.sheets.flatMap((e) => e.tables.map((e) => e.name));
	}
	uniqueTableName() {
		let e = new Set([...this.tableNames(), ...this.names.map((e) => e.name)].map((e) => e.toLowerCase()));
		for (let t = 1;; t++) if (!e.has(`table${t}`)) return `Table${t}`;
	}
	validateTableName(e, t = null) {
		let n = this.tableNames().filter((e) => e.toLowerCase() !== String(t || "").toLowerCase());
		return E(e, [...n, ...this.names.map((e) => e.name)]);
	}
	_tableHeaderText(e, t, n) {
		let r = this.getValue(e, t, n);
		if (typeof r != "string") return this.getDisplay(e, t, n);
		let i = this.styleAt(e, t, n);
		if (i?.fmt !== "custom" || !i.code) return r;
		let a = i.code.replace(/"[^"]*"|\\.|\[[^\]]*\]|_.|\*./g, (e) => /^[*_]/.test(e) ? "" : e);
		return rt(r, {
			...i,
			code: a
		});
	}
	tableColumns(e, t) {
		if (t.headerRow === !1) return Mp(t);
		let n = [];
		for (let r = t.range.c1; r <= t.range.c2; r++) {
			let i = this._tableHeaderText(e, t.range.r1, r);
			n.push(i || `Column${r - t.range.c1 + 1}`);
		}
		return n;
	}
	_resolveTableRef(e, t, n, r, { relativeRows: i = !1 } = {}) {
		let a;
		if (n) a = this.tableByName(n);
		else {
			let n = e.tables.find((e) => t.r >= e.range.r1 && t.r <= e.range.r2 && t.c >= e.range.c1 && t.c <= e.range.c2);
			a = n ? {
				sheet: e,
				table: n
			} : null;
		}
		if (!a) return V(n ? "#NAME?" : "#REF!");
		let o = t, s = A(a.table), c = i && o && !s.empty && oe(r)?.rows === "this", l = de(a.table, this.tableColumns(a.sheet.id, a.table), r, c ? {
			...o,
			r: s.dataStart
		} : o);
		if (l.error) return V(l.error);
		c && (l.r1 = o.r, l.r2 = o.r);
		let u = l.r1 === l.r2 && l.c1 === l.c2;
		return {
			sheet: a.sheet.name,
			kind: u ? "cell" : "range",
			...l
		};
	}
	resolveTableRef(e, t, n, r, i) {
		let a = this.sheet(e);
		return a ? this._resolveTableRef(a, {
			r: t,
			c: n
		}, r, i) : V("#REF!");
	}
	structuredToA1(e, t, n, r, i = null, a = !1, { relativeRows: o = !1 } = {}) {
		let s = this.tableNames().filter((t) => !this.namedEntry(t, this.sheet(e)?.name));
		if (!ce(r, s)) return r;
		let c = this.sheet(e);
		return T(r, (e, r) => {
			let i = this._resolveTableRef(c, {
				r: t,
				c: n
			}, e, r, { relativeRows: o });
			return H(i) ? null : {
				...i,
				sheet: !a && i.sheet === c.name ? null : i.sheet,
				relativeRows: o && oe(r)?.rows === "this"
			};
		}, i ? (r) => (!a || !!r) && (r || this.tableAt(e, t, n)?.name || "").toLowerCase() === i.toLowerCase() : null, s);
	}
	rangeFromText(e, t) {
		let n = String(t ?? "").trim();
		if (!n) return null;
		let r = this.sheet(e);
		if (!r) return null;
		let i = this.namedRef(n);
		if (i) {
			let e = this.sheetByName(i.sheet);
			return e ? {
				sheetId: e.id,
				range: {
					r1: i.r1,
					c1: i.c1,
					r2: i.r2,
					c2: i.c2
				}
			} : null;
		}
		let a = /^[A-Za-z_][A-Za-z0-9_.]*$/.test(n) ? this.tableByName(n) : null;
		if (a) return {
			sheetId: a.sheet.id,
			range: {
				...a.table.range,
				r2: A(a.table).dataEnd
			}
		};
		try {
			let t = be((n.toUpperCase(), n));
			if (t.length === 1 && t[0].type === "tref") {
				let n = this._resolveTableRef(r, {
					r: 0,
					c: 0
				}, t[0].table, t[0].spec);
				return H(n) ? null : {
					sheetId: this.sheetByName(n.sheet)?.id ?? e,
					range: {
						r1: n.r1,
						c1: n.c1,
						r2: n.r2,
						c2: n.c2
					}
				};
			}
			if (t.length === 1 && t[0].type === "ref") {
				let e = B(t[0].text.toUpperCase(), t[0].sheet);
				if (!e) return null;
				let n = e.sheet ? this.sheetByName(e.sheet) : r;
				return n ? {
					sheetId: n.id,
					range: {
						r1: e.r1,
						c1: e.c1,
						r2: e.r2,
						c2: e.c2
					}
				} : null;
			}
		} catch {}
		return null;
	}
	addTable(e, t, n = {}) {
		let r = this.sheet(e);
		if (!r || this._gridLocked(r)) return null;
		let i = N(t);
		if (!Fg(i) || i.r2 <= i.r1 || n.totalsRow && i.r2 >= this._lastGridRow(r) || this._tablePivotEditBlocked(e, i) || n.totalsRow && this.tableRowOccupied(e, {
			...i,
			r1: i.r2 + 1,
			r2: i.r2 + 1
		}) && this.pivotLineEditBlocked(e, "row", i.r2 + 1, 1)) return null;
		let a = this._fixedArrays(r).overlapping({
			...i,
			r2: i.r2 + +!!n.totalsRow
		}).next().value;
		if (a) return this._arrayRefused(r, a, "overlap"), null;
		if (r.tables.some((e) => !(i.r2 < e.range.r1 || i.r1 > e.range.r2 || i.c2 < e.range.c1 || i.c1 > e.range.c2)) || n.totalsRow && this.lockedIn(e, {
			r1: i.r2 + 1,
			r2: i.r2 + 1,
			c1: i.c1,
			c2: i.c2
		}) || this.mergesIn(e, i).length) return null;
		let o = n.name && !this.validateTableName(n.name) ? n.name.trim() : this.uniqueTableName(), s = ig(), c = {
			id: s,
			name: o,
			range: i,
			totalsRow: !1,
			style: typeof n.style == "string" ? n.style : "blue",
			banded: n.banded !== !1,
			...n.firstColumn === !0 ? { firstColumn: !0 } : {},
			...n.lastColumn === !0 ? { lastColumn: !0 } : {},
			calc: {}
		}, l = [], u = [];
		for (let t = i.c1; t <= i.c2; t++) u.push({
			c: t,
			cell: r.cells.get(z(i.r1, t)),
			text: this._tableHeaderText(e, i.r1, t)
		});
		let d = /* @__PURE__ */ new Map();
		for (let { c: t, cell: n } of u) {
			let r = n?.f == null ? this.spillAt(e, i.r1, t)?.anchor : this.spillRangeAt(e, i.r1, t) && {
				r: i.r1,
				c: t
			};
			r && d.set(z(r.r, r.c), r);
		}
		for (let { r: t, c: n } of d.values()) {
			let r = this.spillRangeAt(e, t, n);
			if (r && this.lockedIn(e, r)) return null;
		}
		let f = new Set(u.map(({ text: e }) => e.toLowerCase()).filter(Boolean)), p = /* @__PURE__ */ new Set();
		for (let { c: e, cell: t, text: n } of u) {
			let r = n, a = (e) => !p.has(e.toLowerCase()) && !f.has(e.toLowerCase());
			if (!r) {
				let t = e - i.c1 + 1;
				for (; !a(`Column${t}`);) t++;
				r = `Column${t}`;
			} else if (p.has(r.toLowerCase())) {
				let e = 2;
				for (; !a(`${r}${e}`);) e++;
				r = `${r}${e}`;
			}
			p.add(r.toLowerCase()), (r !== n || t?.f != null || t?.v != null && typeof t.v != "string") && l.push({
				r: i.r1,
				c: e,
				cell: {
					v: r,
					f: null,
					s: t?.s
				}
			});
		}
		return l.some(({ r: t, c: n }) => this.lockedAt(e, t, n)) ? null : (this.transaction("Create table", () => {
			for (let { r: t, c: n } of d.values()) this.formulasToValues(e, {
				r1: t,
				c1: n,
				r2: t,
				c2: n
			});
			l.length && this.setCells(e, l, "Create table"), this._setTables(r, [...r.tables, c], "Create table");
			let t = G(r).find((e) => oa(e, { range: i })), a = !!t && t.range.r1 === i.r1 && t.range.c1 === i.c1 && t.range.r2 === i.r2 && t.range.c2 === i.c2, o = [];
			if (a) for (let e = i.r1 + 1; e <= i.r2; e++) r.filterHidden.has(e) || o.push(e);
			this._setFilter(r, {
				...a ? t : {},
				range: { ...i },
				criteria: a ? { ...t.criteria } : {}
			}, "Create table", {
				create: !0,
				...a ? { show: o } : {}
			}), n.totalsRow && this.setTableTotals(e, s, !0);
		}), s);
	}
	updateTable(e, t, n) {
		let r = this.sheet(e), i = r?.tables.find((e) => e.id === t);
		if (!i || this._gridLocked(r)) return !1;
		if (n.totalsRow !== void 0 && !!n.totalsRow !== i.totalsRow) {
			let a = i.range.r2 + +!!n.totalsRow;
			if (a > this._lastGridRow(r) || this.lockedIn(e, {
				r1: a,
				r2: a,
				c1: i.range.c1,
				c2: i.range.c2
			}) || n.totalsRow && this.tableRowOccupied(e, {
				...i.range,
				r1: a,
				r2: a
			}, t) && this.pivotLineEditBlocked(e, "row", a, 1)) return !1;
		}
		let a = { ...i };
		n.style !== void 0 && (a.style = String(n.style), (a.style !== i.style || n.customStyle === null) && delete a.customStyle), n.banded !== void 0 && (a.banded = !!n.banded);
		for (let e of [
			"firstColumn",
			"lastColumn",
			"bandedColumns"
		]) n[e] !== void 0 && (n[e] ? a[e] = !0 : delete a[e]);
		let o = null;
		if (n.name !== void 0 && n.name.trim() !== i.name) {
			if (this.validateTableName(n.name, i.name)) return !1;
			o = [i.name, n.name.trim()], a.name = o[1];
		}
		let s = n.totalsRow !== void 0 && !!n.totalsRow !== i.totalsRow;
		if (!o && !s && JSON.stringify(a) === JSON.stringify(i)) return !0;
		let c = this.nativePivots, l = o ? Rt(c, ...o, (e, t) => !!this.namedEntry(e, t)) : c;
		return this.transaction("Edit table", () => {
			if (this._setTables(r, r.tables.map((e) => e.id === t ? a : e), "Edit table"), o) {
				if (l !== c) {
					let e = (e) => {
						this.nativePivots = e, this._changed("pivots");
					};
					e(l), this._push({
						label: "Rename table",
						undo: () => e(c),
						redo: () => e(l)
					});
				}
				let e = !this.names.some((e) => e.name.toLowerCase() === o[0].toLowerCase()), t = new Map(this.sheets.map((e) => [e.name, !this.namedEntry(o[0], e.name)])), n = (n, r) => S(n, o[0], o[1], r ? t.get(r) : e);
				this._rewriteFormulas((e, t) => n(e, t.name), "Rename table"), this._rewriteNamedFormulas((e, t) => n(e, t.sheet), "Rename table"), this._rewriteRuleFormulas((e, t) => n(e, t.name), "Rename table");
			}
			n.totalsRow !== void 0 && !!n.totalsRow !== i.totalsRow && this.setTableTotals(e, t, !!n.totalsRow);
		}), !0;
	}
	setTableTotals(e, t, n) {
		let r = this.sheet(e), i = r?.tables.find((e) => e.id === t);
		if (!i || this._gridLocked(r) || !!n === i.totalsRow) return;
		let a = i.range.r2 + +!!n;
		a > this._lastGridRow(r) || this.lockedIn(e, {
			r1: a,
			r2: a,
			c1: i.range.c1,
			c2: i.range.c2
		}) || this.transaction(n ? "Add totals row" : "Remove totals row", () => {
			if (n) {
				let n = i.range.r2 + 1;
				if (this.tableRowOccupied(e, {
					...i.range,
					r1: n,
					r2: n
				}, t) && !this.insertRows(e, n, 1)) return;
				let a = this.tableColumns(e, i), o = A(i), s = /* @__PURE__ */ new Map(), c = (e, t, n) => {
					if (t == null || t === "") return;
					let r = s.get(e) || {
						filled: 0,
						numeric: 0
					};
					r.filled++, typeof t == "number" && !lt(n, t) && r.numeric++, s.set(e, r);
				};
				for (let [t, n] of r.cells) {
					if (n.v == null && n.f == null) continue;
					let { r, c: a } = P(t);
					r >= o.dataStart && r <= o.dataEnd && a >= i.range.c1 && a <= i.range.c2 && c(a, this.getValue(e, r, a), n.s);
				}
				for (let e of this._ensureSpills(r).anchors.values()) {
					let t = Math.max(o.dataStart, e.r), n = Math.min(o.dataEnd, e.r + e.rows - 1), a = Math.max(i.range.c1, e.c), s = Math.min(i.range.c2, e.c + e.cols - 1), l = e.fixed ? null : r.cells.get(z(e.r, e.c))?.s;
					for (let i = t; i <= n; i++) for (let t = a; t <= s; t++) (i !== e.r || t !== e.c) && c(t, this._arrayValue(e, i - e.r, t - e.c), {
						...l || {},
						...r.cells.get(z(i, t))?.s || {}
					});
				}
				let l = [];
				for (let e = i.range.c1; e <= i.range.c2; e++) {
					let { numeric: t = 0, filled: c = 0 } = s.get(e) || {}, u = {}, d = r.cells.get(z(o.dataEnd, e))?.s;
					for (let e of [
						"fmt",
						"dec",
						"cur",
						"group",
						"code"
					]) d?.[e] != null && d.fmt !== "date" && d.fmt !== "datetime" && (u[e] = d[e]);
					if (e === i.range.c1 && !(c && t >= c / 2)) l.push({
						r: n,
						c: e,
						cell: {
							v: "Total",
							f: null,
							s: void 0
						}
					});
					else if (c && t >= c / 2) {
						let t = a[e - i.range.c1], r = ne({
							rows: "data",
							cols: [t, t]
						});
						l.push({
							r: n,
							c: e,
							cell: {
								v: null,
								f: `SUBTOTAL(109,${i.name}[${r}])`,
								s: Object.keys(u).length ? u : void 0
							}
						});
					}
				}
				let u = {
					...this.tableById(e, t),
					totalsRow: !0,
					range: {
						...i.range,
						r2: n
					}
				};
				this._setTables(r, r.tables.map((e) => e.id === t ? u : e), "Add totals row"), l.length && this.setCells(e, l, "Add totals row");
			} else {
				let n = i.range.r2;
				this.clearRange(e, {
					r1: n,
					c1: i.range.c1,
					r2: n,
					c2: i.range.c2
				});
				let a = {
					...i,
					totalsRow: !1,
					range: {
						...i.range,
						r2: n - 1
					}
				};
				this._setTables(r, r.tables.map((e) => e.id === t ? a : e), "Remove totals row");
			}
		});
	}
	deleteTable(e, t) {
		let n = this.sheet(e), r = n?.tables.find((e) => e.id === t);
		if (!r || this._gridLocked(n)) return;
		let i = Sl(this, n, r);
		this.transaction("Convert table to range", () => {
			this._rewriteFormulas((e, t, n, i) => this.structuredToA1(t.id, n, i, e, r.name), "Convert table to range"), this._rewriteNamedFormulas((t) => this.structuredToA1(e, A(r).dataStart, r.range.c1, t, r.name, !0), "Convert table to range"), this._rewriteRuleFormulas((e, t, n) => this.structuredToA1(t.id, n.range.r1, n.range.c1, e, r.name, !1, { relativeRows: !0 }), "Convert table to range"), this._setStyleResets(n, Df(n.styleResets, i.regions), "Convert table to range"), this._writeCells(n, i.cells.map(({ r: e, c: t, style: r }) => ({
				r: e,
				c: t,
				cell: {
					...n.cells.get(z(e, t)),
					s: r
				}
			})), "Convert table to range"), this._setTables(n, n.tables.filter((e) => e.id !== t), "Convert table to range");
			let a = G(n).find((e) => e.range.r1 === r.range.r1 && e.range.c1 === r.range.c1 && e.range.c2 === r.range.c2);
			a && this._setFilter(n, null, "Convert table to range", { target: a });
		});
	}
	_tableFooterMove(e, t, n, r) {
		let i = t.range.r2, a = n.r2;
		if (!t.totalsRow || i === a) return () => {};
		let o = Math.max(t.range.c1, n.c1), s = Math.min(t.range.c2, n.c2);
		if (o > s) return () => {};
		let c = {
			r1: Math.min(i, a),
			r2: Math.max(i, a),
			c1: o,
			c2: s
		};
		if (this.lockedIn(e.id, c)) return null;
		let l = (e) => e === i ? a : i < a && e > i && e <= a ? e - 1 : a < i && e >= a && e < i ? e + 1 : e, u = (e) => {
			if (!e || e.c1 < o || e.c2 > s) return e;
			let t = [
				e.r1,
				e.r2,
				i - 1,
				i,
				i + 1,
				a - 1,
				a,
				a + 1
			].filter((t) => t >= e.r1 && t <= e.r2).map(l);
			return {
				...e,
				r1: Math.min(...t),
				r2: Math.max(...t)
			};
		}, d = (e) => e.r1 <= c.r2 && e.r2 >= c.r1 && e.c1 <= s && e.c2 >= o, f = (e) => {
			if (!d(e)) return !0;
			let t = u(e);
			return e.c1 >= o && e.c2 <= s && t.r2 - t.r1 === e.r2 - e.r1 && l(e.r1) === t.r1;
		};
		if (e.merges.some((e) => !f(e))) return r?.("That resize would split merged cells."), null;
		for (let t of this._ensureSpills(e).anchors.values()) if (!f({
			r1: t.r,
			r2: t.r + t.rows - 1,
			c1: t.c,
			c2: t.c + t.cols - 1
		})) return r?.("That resize would split an array result."), null;
		let p = (e) => {
			if (!d(e) || e.kind === "cols") return e;
			let t = [.../* @__PURE__ */ new Set([
				e.r1,
				e.r2 + 1,
				i,
				i + 1,
				a,
				a + 1
			])].filter((t) => t >= e.r1 && t <= e.r2 + 1).sort((e, t) => e - t), n = t.slice(0, -1).map((e, n) => ({
				r1: l(e),
				r2: l(t[n + 1] - 1)
			})).sort((e, t) => e.r1 - t.r1), r = [];
			for (let e of n) {
				let t = r.at(-1);
				t && t.r2 + 1 === e.r1 ? t.r2 = e.r2 : r.push(e);
			}
			if (r.length === 1 && r[0].r1 === e.r1 && r[0].r2 === e.r2) return e;
			let c = [], u = e.kind === "rows" ? "range" : e.kind;
			e.c1 < o && c.push({
				...e,
				kind: u,
				c2: o - 1
			});
			for (let t of r) c.push({
				...e,
				kind: u,
				...t,
				c1: Math.max(e.c1, o),
				c2: Math.min(e.c2, s)
			});
			return e.c2 > s && c.push({
				...e,
				kind: u,
				c1: s + 1
			}), c.length === 1 ? c[0] : c;
		}, m = (t, n) => I(t, (t) => {
			if (t.sheetEnd) {
				let n = this.sheetsBetween(t.sheet, t.sheetEnd);
				return !n?.includes(e.name) || !d(t) || t.kind === "cols" ? t : n.flatMap((n) => {
					let r = {
						...t,
						sheet: n
					};
					return delete r.sheetEnd, n === e.name ? p(r) : r;
				});
			}
			let r = t.sheet ?? n;
			return r != null && r.toLowerCase() === e.name.toLowerCase() ? p(t) : t;
		});
		return () => this._structural("Move totals row", () => {
			let n = (e) => {
				let t = /* @__PURE__ */ new Map();
				for (let [n, r] of e) {
					let { r: e, c: i } = P(n);
					t.set(z(i >= o && i <= s ? l(e) : e, i), r);
				}
				return t;
			};
			e.cells = n(e.cells), e.notes = n(e.notes), e.comments = n(e.comments), e.styleResets = Tf(rn(e.styleResets, {
				..._n,
				c1: o,
				c2: s
			}, (e) => jf([e], "row", [
				i,
				i + 1,
				a,
				a + 1
			], l))), e.ignoredErrors = vd(rn(e.ignoredErrors, {
				..._n,
				c1: o,
				c2: s
			}, (e) => bd([e], "row", [
				i,
				i + 1,
				a,
				a + 1
			], l))), e.merges = e.merges.map(u), e.rules = e.rules.map((e) => ({
				...e,
				range: u(e.range)
			})), e.validations = e.validations.map((e) => ({
				...e,
				range: u(e.range)
			})), e.charts = e.charts.map((e) => ({
				...e,
				...xi(e, (e) => ({
					...e,
					r: e.c >= o && e.c <= s ? l(e.r) : e.r
				})),
				range: u(e.range),
				anchor: e.anchorMode === "absolute" ? e.anchor : {
					...e.anchor,
					r: e.anchor.c >= o && e.anchor.c <= s ? l(e.anchor.r) : e.anchor.r
				}
			}));
			for (let n of this.sheets) {
				for (let e of n.cells.values()) e.f != null && (e.f = m(e.f, n.name));
				n.tables = n.tables.map((r) => ({
					...r,
					...n === e && r.id === t.id ? { calcRow: l(r.calcRow ?? A(r).dataStart) } : {},
					...r.calc ? { calc: Object.fromEntries(Object.entries(r.calc).map(([e, t]) => [e, m(t, n.name)])) } : {}
				}));
			}
			this.names = this.names.map((e) => ({
				...e,
				ref: m(e.ref, e.sheet || null)
			})), e.rows = Math.max(e.rows, a + 1), e.cols = Math.max(e.cols, s + 1);
		});
	}
	resizeTable(e, t, n, { onInvalid: r } = {}) {
		let i = this.sheet(e), a = i?.tables.find((e) => e.id === t);
		if (!a || this._gridLocked(i)) return !1;
		let o = N(n);
		if (!Fg(o) || o.r1 !== a.range.r1 || o.r2 < o.r1 + (a.headerRow === !1 ? 0 : 1)) return r?.("The resized table must include its original header row, at least one more row, and stay within the sheet limits."), !1;
		if (this._tablePivotEditBlocked(e, o)) return r?.("The resized table would overlap a PivotTable."), !1;
		let s = this._fixedArrays(i).overlapping(o).next().value;
		if (s) return this._arrayRefused(i, s, "overlap"), r?.("The resized table would cover an array formula."), !1;
		if (i.tables.some((e) => e.id !== t && !(o.r2 < e.range.r1 || o.r1 > e.range.r2 || o.c2 < e.range.c1 || o.c1 > e.range.c2))) return r?.("That resize would overlap another table."), !1;
		let c = this._tableFooterMove(i, a, o, r);
		if (!c) return !1;
		let l = a.range;
		if (this.mergesIn(e, o).some((e) => e.r1 < l.r1 || e.r2 > l.r2 || e.c1 < l.c1 || e.c2 > l.c2)) return r?.("The resized table would cover merged cells. Unmerge them first."), !1;
		for (let t = o.c1; t <= o.c2; t++) if (!(t >= l.c1 && t <= l.c2) && this.lockedAt(e, o.r1, t)) return r?.("The resized table would rename a protected column header. Unprotect it first."), !1;
		return this.transaction("Resize table", () => {
			c();
			let n = this.tableById(e, t);
			if (o.c1 !== l.c1 && n.headerRow !== !1) {
				let t = this.tableColumns(e, n), r = [];
				for (let n = Math.max(l.c1, o.c1); n <= Math.min(l.c2, o.c2); n++) {
					let a = i.cells.get(z(o.r1, n));
					(!a || a.v == null && a.f == null) && !this.spillAt(e, o.r1, n) && r.push({
						r: o.r1,
						c: n,
						cell: {
							v: t[n - l.c1],
							f: null,
							s: a?.s
						}
					});
				}
				r.length && this.setCells(e, r, "Resize table");
			}
			let r = a.range.c1 - o.c1, s = Object.fromEntries(Object.entries(n.calc || {}).flatMap(([e, t]) => {
				let n = Number(e) + r;
				return n >= 0 && n <= o.c2 - o.c1 ? [[n, t]] : [];
			})), u = n.calcArray && Object.fromEntries(Object.entries(n.calcArray).flatMap(([e, t]) => {
				let n = Number(e) + r;
				return n >= 0 && n <= o.c2 - o.c1 ? [[n, t]] : [];
			})), d = {
				...n,
				range: o,
				calc: s,
				...u ? { calcArray: u } : {},
				...Ip(n, o)
			};
			this._setTables(i, i.tables.map((e) => e.id === t ? d : e), "Resize table");
			let f = [];
			for (let e = o.c1; e <= o.c2; e++) (e < l.c1 || e > l.c2) && f.push(e);
			f.length && this._nameJoinedColumns(i, t, f);
			let p = A(a).dataEnd, m = A(d).dataEnd, h = G(i).find((e) => e.range.r1 === a.range.r1 && e.range.c1 === a.range.c1 && e.range.c2 === a.range.c2), g = h === i.filter;
			if (h) {
				let e = [];
				for (let t = p + 1; t <= m; t++) e.push(t);
				this._setFilter(i, {
					...h,
					range: {
						r1: o.r1,
						c1: o.c1,
						r2: m,
						c2: o.c2
					},
					criteria: Object.fromEntries(Object.entries(h.criteria).filter(([e]) => Number(e) >= o.c1 && Number(e) <= o.c2)),
					...h.hiddenButtons ? { hiddenButtons: h.hiddenButtons.filter((e) => e >= o.c1 && e <= o.c2) } : {}
				}, "Resize table", {
					show: e,
					target: h
				});
			}
			!g && i.filter && a.totalsRow && o.r2 !== a.range.r2 && this._setFilter(i, i.filter, "Resize table"), this._growTableDependents(i, a, p, m, "Resize table");
		}), !0;
	}
	_growTableDependents(e, t, n, r, i) {
		if (r <= n) return;
		let a = (e) => e.c1 >= t.range.c1 && e.c2 <= t.range.c2 && e.r1 >= t.range.r1 && e.r2 === n, o = (e) => ({
			...e,
			r2: r
		});
		if (e.rules.some((e) => a(e.range))) {
			let t = Tn(e.rules).flatMap((t) => t.rules.some((e) => a(e.range)) ? jn(t.rule, t.rules, t.rules.map((e) => a(e.range) ? o(e.range) : e.range), e.name, ig) : t.rules);
			this._setRules(e, t, i);
		}
		e.validations.some((e) => a(e.range)) && this._setValidations(e, e.validations.map((e) => a(e.range) ? {
			...e,
			range: o(e.range)
		} : e), i);
		let s = (e) => e.type !== "image" && e.type !== "smartart" && a(e.range);
		e.charts.some(s) && this._setCharts(e, e.charts.map((e) => s(e) ? {
			...e,
			range: o(e.range)
		} : e), i);
	}
	addTableRow(e, t) {
		let n = this.sheet(e), r = n?.tables.find((e) => e.id === t);
		if (!r || this._gridLocked(n) || r.range.r2 >= this._lastGridRow(n)) return -1;
		let i = A(r).dataEnd + 1, a = r.totalsRow || this.tableRowOccupied(e, {
			...r.range,
			r1: i,
			r2: i
		}, t), o = !1;
		return this.transaction("Add table row", () => {
			a && !this.insertRows(e, i, 1) || !r.totalsRow && !this.resizeTable(e, t, {
				...r.range,
				r2: i
			}) || (this._fillCalculatedRow(n, this.tableById(e, t), i), o = !0);
		}), o ? i : -1;
	}
	extendTableToCover(e, t) {
		let n = this.sheet(e);
		if (!n?.tables.length || this._gridLocked(n)) return !1;
		let r = N(t), i = n.tables.find((e) => r.c1 === e.range.c2 + 1 && r.r1 >= e.range.r1 && r.r1 <= A(e).dataEnd);
		if (i) return this.resizeTable(e, i.id, {
			...i.range,
			c2: r.c2
		});
		let a = n.tables.find((e) => !e.totalsRow && r.r2 > e.range.r2 && r.r1 >= e.range.r1 + 1 && r.r1 <= e.range.r2 + 1 && r.c1 >= e.range.c1 && r.c1 <= e.range.c2);
		if (!a) return !1;
		let o = a.range.r2, s = {
			...a.range,
			r2: r.r2
		}, c = !1;
		return this.transaction("Extend table", () => {
			if (!this.resizeTable(e, a.id, s)) return;
			let t = this.tableById(e, a.id);
			for (let e = Math.max(r.r1, o + 1); e <= r.r2; e++) this._fillCalculatedRow(n, t, e);
			c = !0;
		}), c;
	}
	_rewriteColumnRuleReferences(e, t, n) {
		let r = (e, n = null) => {
			for (let { table: r, names: i } of t) e = ue(e, r.name, i, n);
			return e;
		}, i = (n, i, a) => {
			let o = [{
				range: i,
				owner: null
			}];
			if (n !== e) return o;
			let s = r(a);
			for (let { table: e } of t) {
				if (r(a, e.name) === s) continue;
				let t = e.range;
				o = o.flatMap((n) => {
					if (n.owner) return [n];
					let r = n.range, i = Math.max(r.r1, t.r1), a = Math.max(r.c1, t.c1), o = Math.min(r.r2, t.r2), s = Math.min(r.c2, t.c2);
					if (i > o || a > s) return [n];
					let c = [], l = (e, t, n, r, i = null) => {
						e <= n && t <= r && c.push({
							range: {
								r1: e,
								c1: t,
								r2: n,
								c2: r
							},
							owner: i
						});
					};
					return l(r.r1, r.c1, i - 1, r.c2), l(o + 1, r.c1, r.r2, r.c2), l(i, r.c1, o, a - 1), l(i, s + 1, o, r.c2), l(i, a, o, s, e.name), c;
				});
			}
			return o.sort((e, t) => e.range.r1 - t.range.r1 || e.range.c1 - t.range.c1);
		};
		for (let e of this.sheets) {
			let t = {}, a = e.charts.map((e) => Bc(e, (e) => r(e)));
			a.some((t, n) => t !== e.charts[n]) && (t.charts = a);
			let o = (t, n) => {
				let a = String(t[n] || ""), o = i(e, t.range, a);
				if (o.length === 1) {
					let e = r(a, o[0].owner);
					return e === a ? [t] : [{
						...t,
						[n]: e
					}];
				}
				return o.map((e, i) => ({
					...t,
					id: i ? ig() : t.id,
					range: e.range,
					[n]: r(F(a, e.range.r1 - t.range.r1, e.range.c1 - t.range.c1), e.owner)
				}));
			}, s = e.rules.flatMap((e) => {
				let t = On(e), n = An(e, (e, n) => n === t ? e : r(e));
				return t ? o(n, t) : [n];
			});
			(s.length !== e.rules.length || s.some((t, n) => t !== e.rules[n])) && (t.rules = s);
			let c = e.validations.flatMap((t) => {
				if (t.type === "formula") return o(t, "source");
				if (t.type !== "list" || !dr(t.source)) return [t];
				if (t.relativeSource === !0) return o(t, "source");
				let n = String(t.source || ""), i = r(n, this.tableAt(e.id, 0, 0)?.name || null);
				return i === n ? [t] : [{
					...t,
					source: i
				}];
			});
			(c.length !== e.validations.length || c.some((t, n) => t !== e.validations[n])) && (t.validations = c);
			let l = {
				filter: e.filter,
				otherFilters: e.otherFilters
			};
			ua(l, (e) => {
				let t = !1, n = Object.fromEntries(Object.entries(e.criteria).map(([n, r]) => {
					if (!r.formula) return [n, r];
					let i = Vp(r, e.range, Number(n)), a = i.flatMap((e) => o(e, "source"));
					return a.length === i.length && a.every((e, t) => e === i[t]) ? [n, r] : (t = !0, [n, Wp(r, a, e.range, Number(n))]);
				}));
				return t ? {
					...e,
					criteria: n
				} : e;
			}), l.filter !== e.filter && (t.filter = l.filter), l.otherFilters.some((t, n) => t !== e.otherFilters[n]) && (t.otherFilters = l.otherFilters), this._writeRuleFormulaUpdates(e, t, n);
		}
	}
	_ruleFormulaUpdates(e, t, { conditional: n = !0, sparklines: r = !0 } = {}) {
		let i = {}, a = r ? su(e.sparklineGroups, (e, n) => t(e, {
			...n,
			range: B(n.ref || n.sparklines[0].ref)
		})) : e.sparklineGroups;
		a !== e.sparklineGroups && (i.sparklineGroups = a);
		let o = e.charts.map((e) => Bc(e, (n) => t(n, e)));
		o.some((t, n) => t !== e.charts[n]) && (i.charts = o);
		let s = (e, n) => {
			let r = String(e[n] || ""), i = t(r, e);
			return i === r ? e : {
				...e,
				[n]: i
			};
		}, c = n ? e.rules.map((e) => An(e, (n) => t(n, e))) : e.rules;
		c.some((t, n) => t !== e.rules[n]) && (i.rules = c);
		let l = e.validations.map((e) => e.type === "formula" || e.type === "list" && dr(e.source) ? s(e, "source") : e);
		l.some((t, n) => t !== e.validations[n]) && (i.validations = l);
		let u = {
			filter: e.filter,
			otherFilters: e.otherFilters
		};
		return ua(u, (e) => {
			let n = !1, { range: r } = e, i = Object.fromEntries(Object.entries(e.criteria).map(([e, i]) => {
				if (!i.formula) return [e, i];
				let a = Vp(i, r, Number(e));
				if (a.length === 1 && a[0].source === i.formula) {
					let r = t(i.formula, a[0]);
					return r === i.formula ? [e, i] : (n = !0, [e, {
						...i,
						formula: r
					}]);
				}
				let o = a.map((e) => s(e, "source"));
				return o.every((e, t) => e === a[t]) ? [e, i] : (n = !0, [e, Wp(i, o, r, Number(e))]);
			}));
			return n ? {
				...e,
				criteria: i
			} : e;
		}), u.filter !== e.filter && (i.filter = u.filter), u.otherFilters.some((t, n) => t !== e.otherFilters[n]) && (i.otherFilters = u.otherFilters), i;
	}
	_rewriteRuleFormulas(e, t, n) {
		for (let r of this.sheets) {
			let i = this._ruleFormulaUpdates(r, (t, n) => e(t, r, n), n);
			this._writeRuleFormulaUpdates(r, i, t);
		}
	}
	_writeRuleFormulaUpdates(e, t, n) {
		let r = Object.keys(t);
		if (!r.length) return;
		let i = Object.fromEntries(r.map((t) => [t, e[t]])), a = (t) => {
			let n = this.sheet(e.id) || e;
			Object.assign(n, t), this._changed("cells", n.id);
		};
		a(t), this._push({
			label: n,
			undo: () => a(i),
			redo: () => a(t),
			snapshotCells: lu(i.sparklineGroups) + lu(t.sparklineGroups)
		});
	}
	_rewriteNamedFormulas(e, t) {
		let n = !1, r = this.names.map((t) => {
			let r = e(t.ref, t);
			return r === t.ref ? t : (n = !0, {
				...t,
				ref: r
			});
		});
		n && this._setNames(r, t);
	}
	_rewriteFormulas(e, t) {
		for (let n of this.sheets) {
			let r = [];
			for (let [t, i] of n.cells) {
				if (i.f == null) continue;
				let { r: a, c: o } = P(t), s = e(i.f, n, a, o);
				s !== i.f && r.push({
					r: a,
					c: o,
					cell: {
						...i,
						f: s
					}
				});
			}
			r.length && this._writeCells(n, r, t);
			let i = !1, a = n.tables.map((t) => ({
				...t,
				calc: Object.fromEntries(Object.entries(t.calc || {}).map(([r, a]) => {
					let o = e(a, n, t.calcRow ?? A(t).dataStart, t.range.c1 + Number(r), !0);
					return o !== a && (i = !0), [r, o];
				}))
			}));
			i && this._writeTables(n, a, t);
		}
	}
	_autoExpandTable(e, t, n, r) {
		if (!(!r || r.v == null && r.f == null || !e.tables.length)) for (let r of e.tables) {
			let i = A(r);
			if (!r.totalsRow && t === r.range.r2 + 1 && n >= r.range.c1 && n <= r.range.c2 && !this.tableAt(e.id, t, n)) {
				if (!this.resizeTable(e.id, r.id, {
					...r.range,
					r2: t
				})) return;
				this._fillCalculatedRow(e, this.tableById(e.id, r.id), t, n);
				return;
			}
			if (n === r.range.c2 + 1 && t >= r.range.r1 && t <= i.dataEnd && !this.tableAt(e.id, t, n)) {
				this.resizeTable(e.id, r.id, {
					...r.range,
					c2: n
				});
				return;
			}
		}
	}
	_nameJoinedColumns(e, t, n) {
		let r = this.tableById(e.id, t);
		if (r.headerRow === !1) {
			this._setTables(e, e.tables.map((e) => e.id === t ? Lp(e, (e, t) => this._freeColumnName(e, t)) : e), "Resize table");
			for (let r of n) this._adoptCalculatedColumn(e, t, r);
			return;
		}
		let i = r.range.r1;
		for (let t of n) {
			let n = e.cells.get(z(i, t))?.f == null ? this.spillAt(e.id, i, t)?.anchor : this.spillRangeAt(e.id, i, t) && {
				r: i,
				c: t
			};
			n && this.formulasToValues(e.id, {
				r1: n.r,
				c1: n.c,
				r2: n.r,
				c2: n.c
			});
		}
		let a = this.tableColumns(e.id, r), o = [];
		for (let t of n) {
			let n = e.cells.get(z(i, t));
			if (n && (n.v != null || n.f != null)) continue;
			let s = t - r.range.c1;
			a[s] = this._freeColumnName(a.filter((e, t) => t !== s), s), o.push({
				r: i,
				c: t,
				cell: {
					v: a[s],
					f: null,
					s: n?.s
				}
			});
		}
		o.length && this.setCells(e.id, o, "Resize table"), this._uniqueTableHeaders(e, r, new Set(n.map((e) => e - r.range.c1)));
		for (let r of n) this._adoptCalculatedColumn(e, t, r);
	}
	_adoptCalculatedColumn(e, t, n) {
		let r = this.tableById(e.id, t);
		if (!r || r.calc?.[n - r.range.c1] != null) return;
		let i = A(r);
		for (let t = i.dataStart; t <= i.dataEnd; t++) {
			let i = e.cells.get(z(t, n));
			if (i?.f != null) {
				this._calculatedColumn(e, r, t, n, i);
				return;
			}
			if (i && i.v != null) return;
		}
	}
	_freeColumnName(e, t) {
		let n = new Set(e.map((e) => e.toLowerCase())), r = t + 1;
		for (; n.has(`column${r}`);) r++;
		return `Column${r}`;
	}
	_setValidations(e, t, n) {
		if (this._gridLocked(e)) return !1;
		let r = e.validations, i = (t) => {
			let n = this.sheet(e.id) || e;
			n.validations = t, this._changed("cells", n.id);
		};
		return i(t), this._push({
			label: n,
			undo: () => i(r),
			redo: () => i(t)
		}), !0;
	}
	addValidation(e, t) {
		let n = this.sheet(e);
		if (!n || this._gridLocked(n)) return null;
		let r = ig(), i = N(t.range), a = n.validations.filter((e) => e.range.r1 !== i.r1 || e.range.c1 !== i.c1 || e.range.r2 !== i.r2 || e.range.c2 !== i.c2);
		return this._setValidations(n, [...a, {
			...t,
			id: r,
			range: i
		}], "Add validation"), r;
	}
	updateValidation(e, t, n) {
		let r = this.sheet(e);
		if (!r) return !1;
		let i = r.validations.findIndex((e) => e.id === t);
		if (i < 0) return !1;
		let a = N(n.range || r.validations[i].range), o = r.validations.filter((e) => e.id === t || e.range.r1 !== a.r1 || e.range.c1 !== a.c1 || e.range.r2 !== a.r2 || e.range.c2 !== a.c2), s = o.findIndex((e) => e.id === t);
		return o[s] = {
			...o[s],
			...n,
			id: t,
			range: a
		}, o.length === r.validations.length && r_(r.validations[i], o[s], t_) ? !0 : this._setValidations(r, o, "Edit validation");
	}
	deleteValidation(e, t) {
		let n = this.sheet(e);
		return !n || !n.validations.some((e) => e.id === t) ? !1 : this._setValidations(n, n.validations.filter((e) => e.id !== t), "Delete validation");
	}
	validationAt(e, t, n) {
		let r = this.sheet(e);
		if (!r || !r.validations.length) return null;
		for (let e = r.validations.length - 1; e >= 0; e--) {
			let i = r.validations[e];
			if (t >= i.range.r1 && t <= i.range.r2 && n >= i.range.c1 && n <= i.range.c2) return i;
		}
		return null;
	}
	_resolveSource(e, t, n = null) {
		let r = `validation-source|${e.id}|${t}${n ? `|${n.r},${n.c}` : ""}`;
		if (this._statsCache.has(r)) return this._statsCache.get(r);
		let i = String(t || "").trim(), a = null;
		if (i.startsWith("=")) try {
			this._depth || Br();
			let t = ri(this._ast(i.slice(1)), this._context(e, n?.r ?? 0, n?.c ?? 0, !0));
			kt(t) && t.ref && !t.ref.sheetEnd && (a = t.ref);
		} catch {}
		else a = this.parseNamedRef(t);
		if (!a && !i.startsWith("=")) try {
			let n = be(String(t || ""));
			if (n.length === 1 && n[0].type === "ref" && (a = {
				...B(n[0].text, null),
				sheet: e.name,
				spill: n[0].spill
			}), n.length === 1 && n[0].type === "tref") {
				let t = this._resolveTableRef(e, {
					r: 0,
					c: 0
				}, n[0].table, n[0].spec);
				a = H(t) ? null : t;
			}
		} catch {
			a = null;
		}
		if (!a) return this._statsCache.set(r, null), null;
		let o = this.sheetByName(a.sheet);
		if (!o) return null;
		a.spill && (a = {
			...a,
			...this.spillRangeAt(o.id, a.r1, a.c1) || {}
		});
		let s = `validation-values|${o.id}|${a.r1},${a.c1},${a.r2},${a.c2}`;
		if (this._statsCache.has(s)) {
			let e = this._statsCache.get(s);
			return this._statsCache.set(r, e), e;
		}
		let c = this._ensureSpills(o), l = [], u = [], d = Math.min(a.r2, o.rows - 1), f = Math.min(a.c2, o.cols - 1);
		if (Math.max(0, d - a.r1 + 1) * Math.max(0, f - a.c1 + 1) <= o.cells.size + c.cover.size) for (let e = a.r1; e <= d; e++) for (let t = a.c1; t <= f; t++) l.push(this._compute(o, e, t)), u.push({
			r: e,
			c: t
		});
		else {
			let e = [], t = (t) => {
				let { r: n, c: r } = P(t);
				n >= a.r1 && n <= d && r >= a.c1 && r <= f && e.push({
					r: n,
					c: r
				});
			};
			for (let [e, n] of o.cells) (n.v != null || n.f != null) && t(e);
			for (let e of c.cover.keys()) t(e);
			for (let e of c.fixed.cells({
				r1: a.r1,
				c1: a.c1,
				r2: d,
				c2: f
			})) t(e);
			e.sort((e, t) => e.r - t.r || e.c - t.c);
			for (let { r: t, c: n } of e) l.push(this._compute(o, t, n)), u.push({
				r: t,
				c: n
			});
		}
		return Object.defineProperty(l, "source", { value: {
			sheetId: o.id,
			cells: u
		} }), this._statsCache.set(s, l), this._statsCache.set(r, l), l;
	}
	_resolveValidationSource(e, t, n, r = t.range?.r1 ?? 0, i = t.range?.c1 ?? 0) {
		return t.relativeSource === !0 ? this._resolveSource(e, F(n, r - t.range.r1, i - t.range.c1), {
			r,
			c: i
		}) : this._resolveSource(e, n);
	}
	listOptionsFor(e, t, n) {
		let r = this.sheet(e);
		if (!r) return [];
		let i = (e) => this._resolveValidationSource(r, t, e, n?.r, n?.c), a = mr(t, i, n);
		if (!n?.labels) return a;
		let o = this._listLabels(t, i);
		return a.map((e) => ({
			value: e,
			text: o?.byKey.get(eg(e)) ?? null
		}));
	}
	_listLabels(e, t) {
		if (e.type !== "list" || Array.isArray(e.source) || !dr(e.source)) return null;
		let n = t(e.source);
		if (!n?.source) return null;
		this._listLabelCache ??= /* @__PURE__ */ new WeakMap();
		let r = this._listLabelCache.get(n);
		if (r) return r;
		r = {
			byKey: /* @__PURE__ */ new Map(),
			first: /* @__PURE__ */ new Map()
		};
		let i = 0;
		return n.source.cells.forEach(({ r: e, c: t }, a) => {
			let o = n[a];
			if (o == null || o === "" || typeof o == "object") return;
			let s = eg(o);
			if (r.byKey.has(s)) return;
			let c = this.getDisplay(n.source.sheetId, e, t, o), l = c.trim() ? c : null;
			r.byKey.set(s, l);
			let u = (l ?? s.slice(s.indexOf(":") + 1)).trim().toLowerCase();
			r.first.has(u) || r.first.set(u, i), i++;
		}), this._listLabelCache.set(n, r), r;
	}
	chipAt(e, t, n, r = this.validationAt(e, t, n)) {
		if (!r || r.type !== "list" || !r.chips) return null;
		let i = this.getDisplay(e, t, n);
		if (!i) return null;
		let a = this.sheet(e), o = (e) => this._resolveValidationSource(a, r, e, t, n), s = this._compute(a, t, n), c = s != null && typeof s != "object" ? this._listLabels(r, o) : null, l = c ? eg(s) : null;
		if (c?.byKey.has(l)) {
			let e = c.byKey.get(l) ?? i;
			return gr(r, e, c.first.get(e.trim().toLowerCase()) ?? -1, l.slice(l.indexOf(":") + 1));
		}
		return gr(r, i, cr(r, o, i));
	}
	validateInput(e, t, n, r) {
		let i = this.validationAt(e, t, n);
		if (!i) return {
			ok: !0,
			rule: null
		};
		let { v: a, f: o } = Ue(r);
		if (o != null) return {
			ok: !0,
			rule: i
		};
		let s = this.sheet(e);
		return {
			...pr(i, a, (e) => this._resolveValidationSource(s, i, e, t, n), (r) => this.evalRuleFormula(e, r, i.range, t, n, a)),
			rule: i
		};
	}
	validateValue(e, t, n, r) {
		let i = this.validationAt(e, t, n);
		if (!i) return {
			ok: !0,
			rule: null
		};
		let a = this.sheet(e);
		return {
			...pr(i, r, (e) => this._resolveValidationSource(a, i, e, t, n), (a) => this.evalRuleFormula(e, a, i.range, t, n, r)),
			rule: i
		};
	}
	validateCell(e, t, n) {
		let r = this.validationAt(e, t, n);
		if (!r) return {
			ok: !0,
			rule: null
		};
		let i = this.sheet(e);
		return {
			...pr(r, this._compute(i, t, n), (e) => this._resolveValidationSource(i, r, e, t, n), (i) => this.evalRuleFormula(e, i, r.range, t, n)),
			rule: r
		};
	}
	suggestValues(e, t, n, r, i = 1e3) {
		let a = this.sheet(e), o = String(r || "");
		if (!a || !o.trim()) return [];
		let s = o.toLowerCase(), c = /* @__PURE__ */ new Set(), l = [], u = (e) => {
			let t = a.cells.get(z(e, n));
			if (!t || t.v == null && t.f == null) return !1;
			if (t.f == null && typeof t.v == "string") {
				let e = t.v, n = e.toLowerCase();
				e.length > o.length && n.startsWith(s) && !c.has(n) && (c.add(n), l.push(e));
			}
			return !0;
		};
		for (let e = t - 1, n = 0; e >= 0 && n < i && u(e); e--, n++);
		for (let e = t + 1, n = 0; e < a.rows && n < i && u(e); e++, n++);
		return l;
	}
	linkAt(e, t, n) {
		let r = this.sheet(e), i = r?.cells.get(z(t, n));
		if (!i) return null;
		if (i.hyperlink) {
			let r = Zg(i.hyperlink);
			return r ? {
				url: r,
				label: rt(this.getValue(e, t, n), this.styleAt(e, t, n)) || r
			} : null;
		}
		if (i.f != null) {
			let e;
			try {
				e = this._cellAst(i);
			} catch (e) {
				if (e instanceof RangeError) return null;
				throw e;
			}
			if (e?.type !== "call" || e.name !== "HYPERLINK" || !e.args.length) return null;
			try {
				this._depth || Br();
				let a = bt(ri(e.args[0], this._context(r, t, n)));
				if (H(a) || !a) return null;
				let o = rt(this._compute(r, t, n), i.s), s = Zg(a);
				return s ? {
					url: s,
					label: o
				} : null;
			} catch {
				return null;
			}
		}
		if (typeof i.v == "string" && !i.s?.nolink) {
			let e = Yg(i.v);
			return e ? {
				url: e,
				label: i.v
			} : null;
		}
		return null;
	}
	setLink(e, t, n, r, i = "") {
		let a = String(r ?? "").trim();
		if (!a) return !1;
		let o = this.sheet(e);
		if (!o || !Pg(t, n, Eg(o))) return !1;
		let s = this.tableAt(e, t, n);
		if (s && t === A(s).header || this.lockedAt(e, t, n) || this.arrayEditBlocked(e, {
			r1: t,
			c1: n,
			r2: t,
			c2: n
		})) return !1;
		let c = this.getCell(e, t, n), l = typeof i == "number" && Number.isFinite(i) || typeof i == "boolean" ? i : String(i ?? "").trim() || a, u = Ng(this.styleAt(e, t, n), { nolink: null }), d = c?.f == null ? null : this._astOrNull(c.f);
		if (d?.type === "call" && d.name === "HYPERLINK") {
			let r = (e) => `"${String(e).replace(/"/g, "\"\"")}"`, i = typeof l == "number" ? String(l) : typeof l == "boolean" ? String(l).toUpperCase() : r(l);
			if (d.args.length === 2 && this.getValue(e, t, n) === l) {
				let e = be(c.f), t = e.findIndex((e) => e.type === "name" && e.value === "HYPERLINK") + 1, n = 0, r = null;
				for (let a of e.slice(t)) if (a.type === "lparen" || a.type === "lbrace") n++;
				else if (a.type === "rparen" || a.type === "rbrace") {
					if (--n === 0) {
						r != null && (i = c.f.slice(r, a.start));
						break;
					}
				} else a.type === "comma" && n === 1 && (r = a.end);
			}
			return this.setInput(e, t, n, `=HYPERLINK(${r(a)},${i})`, {
				style: u,
				label: "Set link"
			}), !0;
		}
		let f = jd(c?.richText, c?.v, l), p = {
			v: l,
			f: null,
			s: u,
			hyperlink: a,
			...f ? { richText: f } : {}
		};
		return c?.f != null && this.getValue(e, t, n) === l && (p.f = c.f, p.v = c.v), this.transaction("Set link", () => {
			this.setCells(e, [{
				r: t,
				c: n,
				cell: p
			}], "Set link") && ((c?.v ?? null) !== (p.v ?? null) || (c?.f ?? null) !== p.f) && this._autoExpandTable(o, t, n, p);
		}), !0;
	}
	resolveLink(e, t = this.activeSheetId, n = {
		r: 0,
		c: 0
	}) {
		let r = String(e || "").trim();
		if (!r.startsWith("#")) return null;
		let i = r.slice(1).trim();
		if (!i) return null;
		let a = this.sheet(t), o = a ? this.namedLocation(i, a.name, n) : null;
		if (o) {
			let e = this.sheetByName(o.sheet);
			return e ? {
				sheetId: e.id,
				range: this.navigationRange(e.id, o)
			} : null;
		}
		let s = null;
		try {
			let e = be(i);
			if (e.length === 1 && e[0].type === "ref") {
				let t = e[0];
				if (s = B(t.text, t.sheet, t.sheetEnd), t.spill) {
					if (!s || s.kind !== "cell" || s.sheetEnd) return null;
					let e = s.sheet ? this.sheetByName(s.sheet) : a, t = this.spillRangeAt(e?.id, s.r1, s.c1);
					s = t ? {
						...s,
						...t
					} : null;
				}
			} else if (e.length === 1 && e[0].type === "name" && e[0].sheet) {
				let t = this.sheetByName(e[0].sheet);
				t && (s = this.namedLocation(e[0].value, t.name, n));
			}
		} catch {
			s = null;
		}
		if (!s || s.sheetEnd && !this.sheetByName(s.sheetEnd)) return null;
		let c = s.sheet ? this.sheetByName(s.sheet) : this.sheet(t);
		return c ? {
			sheetId: c.id,
			range: this.navigationRange(c.id, s)
		} : null;
	}
	navigationRange(e, t) {
		let n = this.sheet(e);
		return n ? {
			r1: t.r1,
			c1: t.c1,
			r2: t.kind === "cols" ? Eg(n).rows - 1 : t.r2,
			c2: t.kind === "rows" ? Eg(n).cols - 1 : t.c2
		} : null;
	}
	internalLinkFor(e, t) {
		let n = this.sheet(e);
		if (!n) return null;
		let r = N(t);
		return !Object.values(r).every(Number.isInteger) || r.r1 < 0 || r.c1 < 0 || r.r2 > 1048575 || r.c2 > 16383 ? null : `#${Oe({
			sheet: n.name,
			kind: r.r1 === r.r2 && r.c1 === r.c2 ? "cell" : "range",
			...r,
			absR1: !1,
			absC1: !1,
			absR2: !1,
			absC2: !1
		})}`;
	}
	removeLink(e, t, n) {
		let r = this.linkAt(e, t, n);
		if (!r) return;
		let i = this.getCell(e, t, n), a = i?.f == null ? i?.v : this.getValue(e, t, n), o = a == null || H(a) ? r.label || null : a, s = typeof o == "string" && Yg(o) ? {
			...i?.s || {},
			nolink: !0
		} : i?.s;
		this.setCells(e, [{
			r: t,
			c: n,
			cell: i?.hyperlink ? {
				...i,
				hyperlink: void 0,
				s
			} : {
				v: o,
				f: null,
				s,
				...i?.richText ? { richText: Od(i.richText, o) } : {}
			}
		}], "Remove link");
	}
	getNote(e, t, n) {
		return this.sheet(e)?.notes.get(z(t, n)) || null;
	}
	setNote(e, t, n, r) {
		let i = this.sheet(e);
		if (!i || this.lockedAt(e, t, n)) return;
		let a = z(t, n), o = String(r ?? "").slice(0, 4e3), s = o.trim() ? o : null, c = i.notes.get(a) || null;
		if (c === s) return;
		let l = (r) => {
			let i = this.sheet(e);
			i && (r ? i.notes.set(a, r) : i.notes.delete(a), this._growTo(i, t + 1, n + 1), this._changed("cells", i.id));
		};
		l(s), this._push({
			label: s ? c ? "Edit note" : "Add note" : "Delete note",
			undo: () => l(c),
			redo: () => l(s)
		});
	}
	validateName(e, t = null, { allowTableName: n = !1, sheet: r = null } = {}) {
		let i = String(e ?? "").trim();
		if (!i) return "Enter a name";
		if ([...i].length > 255) return "Names are at most 255 characters";
		if (tg.test(i)) return "That looks like a cell reference";
		if (!Zh.test(i)) return "Names start with a letter, underscore, or backslash and then use letters, numbers, underscores, periods, backslashes, or question marks";
		if (/^(TRUE|FALSE)$/i.test(i)) return "That name is reserved";
		let a = r == null ? null : this.sheetByName(r)?.name;
		return r != null && !a ? "That sheet no longer exists" : this.names?.some((e) => (e.sheet || null) === a && e.name.toLowerCase() === i.toLowerCase() && e.name.toLowerCase() !== String(t || "").toLowerCase()) || !n && this.tableByName(i) ? "That name is already used" : null;
	}
	parseNamedRef(e) {
		try {
			let t = be(String(e || ""));
			if (t.length !== 1 || t[0].type !== "ref") return null;
			let n = t[0], r = B(n.text, n.sheet, n.sheetEnd);
			return !r?.sheet || n.spill && (r.sheetEnd || r.kind !== "cell") ? null : n.spill ? {
				...r,
				spill: !0
			} : r;
		} catch {
			return null;
		}
	}
	refTextFor(e, t) {
		let n = this.sheet(e);
		if (!n) return null;
		let r = N(t);
		return Oe({
			sheet: n.name,
			kind: r.r1 === r.r2 && r.c1 === r.c2 ? "cell" : "range",
			...r,
			absR1: !0,
			absC1: !0,
			absR2: !0,
			absC2: !0
		});
	}
	namedEntry(e, t = this.sheet(this.activeSheetId)?.name) {
		if (we(t) && (t = null), String(t).startsWith("[")) {
			let n = this._externalSheet(t);
			return n ? (n.externalNames ||= Pi(this.externalWorkbooks, t), n.externalNames.get(String(e).toLowerCase())) : void 0;
		}
		if (!this.names.length) return;
		let n = String(e).toLowerCase(), r = String(t || "").toLowerCase(), i = this._nameIndex || this._indexNames();
		return i.local.get(r)?.get(n) || i.global.get(n);
	}
	_indexNames() {
		let e = {
			global: /* @__PURE__ */ new Map(),
			local: /* @__PURE__ */ new Map()
		};
		for (let t of this.names) {
			let n = e.global;
			if (t.sheet) {
				let r = t.sheet.toLowerCase();
				e.local.has(r) || e.local.set(r, /* @__PURE__ */ new Map()), n = e.local.get(r);
			}
			n.set(t.name.toLowerCase(), t);
		}
		return this._nameIndex = e, e;
	}
	namesForSheet(e) {
		let t = this.sheet(e)?.name, n = new Set(this.names.filter((e) => e.sheet === t).map((e) => e.name.toLowerCase()));
		return this.names.filter((e) => e.sheet ? e.sheet === t : !n.has(e.name.toLowerCase()));
	}
	nameLabel(e) {
		return e.sheet ? `${De(e.sheet)}!${e.name}` : e.name;
	}
	isNamedFormula(e, t) {
		let n = this.namedEntry(e, t);
		return !!n && !this.parseNamedRef(n.ref);
	}
	namedRef(e, t, n = {
		r: 0,
		c: 0
	}) {
		let r = this.namedEntry(e, t), i = r && this.parseNamedRef(r.ref);
		return i && r.relative ? this.parseNamedRef(Ae(r.ref, n.r, n.c)) : i || null;
	}
	namedLocation(e, t, n = {
		r: 0,
		c: 0
	}) {
		let r = this.namedEntry(e, t);
		if (!r) return null;
		let i = r.relative ? Ae(r.ref, n.r, n.c) : r.ref;
		return this.formulaLocation(i, t, n);
	}
	formulaLocation(e, t, n = {
		r: 0,
		c: 0
	}) {
		let r = this.parseNamedRef(e);
		if (r && (!this.sheetByName(r.sheet) || r.sheetEnd && !this.sheetByName(r.sheetEnd))) return null;
		if (r && !r.spill) return r;
		let i = t ? this.sheetByName(t) : this.sheet(this.activeSheetId);
		if (!i) return null;
		try {
			this._depth || Br();
			let t = ri(this._ast(e), this._context(i, n.r, n.c, !0));
			return kt(t) && t.ref && !t.ref.sheetEnd ? {
				...t.ref,
				sheet: t.ref.sheet || i.name
			} : null;
		} catch {
			return null;
		}
	}
	nameForRange(e, t) {
		let n = this.refTextFor(e, t);
		return this.namesForSheet(e).find((e) => !e.hidden && e.ref === n)?.name || null;
	}
	_setNames(e, t) {
		let n = this.names, r = (e) => {
			this.names = e.map((e) => ({ ...e })), this._changed("names");
		};
		r(e), this._push({
			label: t,
			undo: () => r(n),
			redo: () => r(e)
		});
	}
	defineName(e, t, n = null) {
		let r = String(e).trim(), i = n == null ? null : this.sheetByName(n)?.name, a = this.names.find((e) => (e.sheet || null) === i && e.name.toLowerCase() === r.toLowerCase()), o = this.validateName(r, a?.name, { sheet: n });
		if (o) return o;
		let s = String(t ?? "").trim().replace(/^=/, ""), c = this._namedRefError(s, i);
		if (c) return c;
		if (a && a.ref === s && a.name === r) return null;
		let l = this.names.filter((e) => e !== a);
		return l.push({
			name: r,
			ref: s,
			...a?.hidden ? { hidden: !0 } : {},
			...i ? { sheet: i } : {},
			...a?.relative ? { relative: !0 } : {}
		}), l.sort((e, t) => e.name.localeCompare(t.name)), this._setNames(l, "Define name"), null;
	}
	_namedRefError(e, t) {
		let n = this.parseNamedRef(e);
		if (n) {
			let e = [n.sheet, n.sheetEnd].find((e) => e && !this.sheetByName(e));
			return e ? `There is no sheet called ${e}` : null;
		}
		let r = this._astOrNull(e), i = r?.type === "call" && r.bare && !xt[r.name] && !this.namedEntry(r.name, r.sheet || t), a = r?.type === "ref";
		return !r || i || a ? "Enter a reference like Sheet1!$A$1:$B$5, or a formula like =LAMBDA(x, x*2)" : null;
	}
	renameName(e, t, n, r) {
		let i = t == null ? null : this.sheetByName(t)?.name, a = String(e).trim().toLowerCase(), o = this.names.find((e) => (e.sheet || null) === i && e.name.toLowerCase() === a);
		if (!o) return "That name no longer exists";
		let s = String(n).trim();
		if (s.toLowerCase() === a) return this.defineName(s, r, t);
		let c = this.validateName(s, null, { sheet: t });
		if (c) return c;
		let l = String(r ?? "").trim().replace(/^=/, ""), u = this._namedRefError(l, i);
		if (u) return u;
		let d = o.name, f = "Rename name", p = (e, t) => {
			let n = this._renameNameIn(e, t, d, i, s);
			return n === null ? null : this._renameNameLinks(n, t, d, i, s);
		}, m = !1, h = (e, t) => (p(e, t) === null && (m = !0), e);
		return this._rewriteFormulas((e, t) => h(e, t.name), f), this._rewriteNamedFormulas((e, t) => h(e, t.sheet || null), f), this._rewriteRuleFormulas((e, t) => h(e, t.name), f), m ? `A formula uses ${s} as a LET or LAMBDA variable where ${d} appears` : (this.transaction(f, () => {
			this._rewriteFormulas((e, t) => p(e, t.name), f), this._rewriteNamedFormulas((e, t) => p(e, t.sheet || null), f), this._rewriteRuleFormulas((e, t) => p(e, t.name), f);
			for (let e of this.sheets) {
				let t = [];
				for (let [n, r] of e.cells) if (r.hyperlink) {
					let a = this._renameNativeNameLink(r.hyperlink, e.name, d, i, s);
					a !== r.hyperlink && t.push({
						...P(n),
						cell: {
							...r,
							hyperlink: a
						}
					});
				}
				t.length && this._writeCells(e, t, f);
				let n = e.charts.map((t) => {
					if (!t.hyperlink) return t;
					let n = this._renameNativeNameLink(t.hyperlink, e.name, d, i, s);
					return n === t.hyperlink ? t : {
						...t,
						hyperlink: n
					};
				});
				n.some((t, n) => t !== e.charts[n]) && this._setCharts(e, n, f);
			}
			let e = this.names.filter((e) => (e.sheet || null) !== i || e.name.toLowerCase() !== a);
			e.push({
				name: s,
				ref: l,
				...i ? { sheet: i } : {},
				...o.relative ? { relative: !0 } : {}
			}), e.sort((e, t) => e.name.localeCompare(t.name)), this._setNames(e, f);
		}), null);
	}
	_renameNameIn(e, t, n, r, i) {
		let a;
		try {
			a = be(e);
		} catch {
			return e;
		}
		let o = n.toLowerCase(), s = ye(i), c = "", l = 0;
		for (let n of ze(e, a, {
			includeCalls: !0,
			includeQualified: !0
		})) {
			if (n.value.toLowerCase() !== o || Re(n)) continue;
			let a = String(n.sheet ?? t ?? "").toLowerCase(), u = this.names.some((e) => e.sheet && e.sheet.toLowerCase() === a && e.name.toLowerCase() === o);
			if (r ? a === r.toLowerCase() : !u) {
				if (n.locals?.has(s)) return null;
				c += e.slice(l, n.nameStart ?? n.start) + i, l = n.end;
			}
		}
		return c + e.slice(l);
	}
	_renameNameLinks(e, t, n, r, i) {
		if (!/HYPERLINK/i.test(e)) return e;
		let a = n.toLowerCase();
		return e.replace(/(HYPERLINK\(\s*")#(?:(?:'((?:[^']|'')+)'|([\p{L}_][\p{L}\p{M}\p{N}_.]*))!)?([\p{L}_\\][\p{L}\p{M}\p{N}_.\\?]*)"/giu, (e, n, o, s, c) => {
			if (c.toLowerCase() !== a) return e;
			let l = (o ? o.replace(/''/g, "'") : s) ?? t, u = this.names.some((e) => e.sheet && R(e.sheet, l) && e.name.toLowerCase() === a);
			return (r ? R(l, r) : !u) ? `${e.slice(0, e.length - c.length - 1)}${i}"` : e;
		});
	}
	_renameNativeNameLink(e, t, n, r, i) {
		let a = /^#(?:(?:'((?:[^']|'')+)'|([\p{L}_][\p{L}\p{M}\p{N}_.]*))!)?([\p{L}_\\][\p{L}\p{M}\p{N}_.\\?]*)$/u.exec(e);
		if (!a || a[3].toLowerCase() !== n.toLowerCase()) return e;
		let o = (a[1] ? a[1].replace(/''/g, "'") : a[2]) ?? t, s = this.names.some((e) => e.sheet && R(e.sheet, o) && e.name.toLowerCase() === n.toLowerCase());
		return (r ? R(o, r) : !s) ? e.slice(0, -a[3].length) + i : e;
	}
	deleteName(e, t = null) {
		let n = t == null ? null : this.sheetByName(t)?.name, r = this.names.filter((t) => (t.sheet || null) !== n || t.name.toLowerCase() !== String(e).toLowerCase());
		r.length !== this.names.length && this._setNames(r, "Delete name");
	}
	mergeAt(e, t, n) {
		let r = this.sheet(e);
		return !r || !r.merges.length ? null : r.merges.find((e) => t >= e.r1 && t <= e.r2 && n >= e.c1 && n <= e.c2) || null;
	}
	mergesIn(e, t) {
		let n = this.sheet(e);
		if (!n) return [];
		let r = N(t);
		return n.merges.filter((e) => !(e.r2 < r.r1 || e.r1 > r.r2 || e.c2 < r.c1 || e.c1 > r.c2));
	}
	expandToMerges(e, t) {
		let n = N(t);
		for (let t = 0; t < 50; t++) {
			let t = !1;
			for (let r of this.mergesIn(e, n)) {
				let e = {
					r1: Math.min(n.r1, r.r1),
					c1: Math.min(n.c1, r.c1),
					r2: Math.max(n.r2, r.r2),
					c2: Math.max(n.c2, r.c2)
				};
				(e.r1 !== n.r1 || e.c1 !== n.c1 || e.r2 !== n.r2 || e.c2 !== n.c2) && (n = e, t = !0);
			}
			if (!t) break;
		}
		return n;
	}
	_setMerges(e, t, n) {
		if (this._gridLocked(e)) return;
		let r = e.merges, i = (t) => {
			let n = this.sheet(e.id);
			n && (n.merges = t.map((e) => ({ ...e })), this._changed("structure", n.id));
		};
		i(t), this._push({
			label: n,
			undo: () => i(r),
			redo: () => i(t)
		});
	}
	mergeCells(e, t) {
		let n = this.sheet(e);
		if (!n || this._gridLocked(n)) return !1;
		let r = N(t), i = this._fixedArrays(n).overlapping(r).next().value;
		return i ? (this._arrayRefused(n, i, "overlap"), !1) : r.r1 === r.r2 && r.c1 === r.c2 || (r.r2 - r.r1 + 1) * (r.c2 - r.c1 + 1) > 2e4 || n.tables.some((e) => !(r.r2 < e.range.r1 || r.r1 > A(e).dataEnd || r.c2 < e.range.c1 || r.c1 > e.range.c2)) || [r, ...this.mergesIn(e, r)].some((t) => this.lockedIn(e, t)) ? !1 : (this.transaction("Merge cells", () => {
			let t = [];
			for (let e = r.r1; e <= r.r2; e++) for (let i = r.c1; i <= r.c2; i++) {
				if (e === r.r1 && i === r.c1) continue;
				let a = n.cells.get(z(e, i));
				a && (a.v != null || a.f != null) && t.push({
					r: e,
					c: i,
					cell: {
						v: null,
						f: null,
						s: a.s
					}
				});
			}
			let i = t.length ? this.setCells(e, t, "Merge cells") : 0;
			i && this._announce("merged-values-dropped", e, {
				range: { ...r },
				count: i
			});
			let a = n.merges.filter((e) => e.r2 < r.r1 || e.r1 > r.r2 || e.c2 < r.c1 || e.c1 > r.c2);
			this._setMerges(n, [...a, { ...r }], "Merge cells");
		}), !0);
	}
	unmergeCells(e, t) {
		let n = this.sheet(e);
		if (!n || this._gridLocked(n)) return;
		let r = this.mergesIn(e, t);
		r.length && (r.some((t) => this.lockedIn(e, t)) || this._setMerges(n, n.merges.filter((e) => !r.includes(e)), "Unmerge cells"));
	}
	setHidden(e, t, n, r) {
		let i = this.sheet(e);
		if (!i || this._gridLocked(i)) return !1;
		let a = t === "row" ? i.hiddenRows : i.hiddenCols, o = t === "row" ? Eg(i).rows : Eg(i).cols, s = [...new Set(n)].filter((e) => e >= 0 && e < o && a.has(e) !== r);
		if (!s.length) return !1;
		if (r) {
			let e = o - s.length;
			for (let t of a) t < o && e--;
			if (e <= 0) return !1;
		}
		let c = (n) => {
			let r = this.sheet(e);
			if (!r) return;
			let i = t === "row" ? r.hiddenRows : r.hiddenCols;
			for (let e of s) n ? i.add(e) : i.delete(e);
			this._changed("layout", r.id);
		};
		return c(r), this._push({
			label: r ? `Hide ${t === "row" ? "rows" : "columns"}` : `Show ${t === "row" ? "rows" : "columns"}`,
			undo: () => c(!r),
			redo: () => c(r)
		}), !0;
	}
	isHidden(e, t, n) {
		let r = this.sheet(e);
		return !!(t === "row" ? r?.hiddenRows.has(n) : r?.hiddenCols.has(n));
	}
	hiddenWithin(e, t, n, r) {
		let i = this.sheet(e);
		return i ? [...t === "row" ? i.hiddenRows : i.hiddenCols].filter((e) => e >= n && e <= r).sort((e, t) => e - t) : [];
	}
	ensureSize(e, t, n, { restoreView: r = !1 } = {}) {
		let i = this.sheet(e);
		return !i || !this._growTo(i, t, n, !0, r) ? !1 : (i.reachedRows = i.rows, i.reachedCols = i.cols, !0);
	}
	canEnsureSize(e, t, n) {
		let r = this.sheet(e);
		return !!r && Number.isInteger(t) && Number.isInteger(n) && t > 0 && n > 0 && t <= Math.max(r.rows, 1048576) && n <= Math.max(r.cols, 16384);
	}
	_growTo(e, t, n, r = !1, i = !1) {
		let a = Math.max(e.rows, Math.min(i ? je + 1 : Ph, t || 0)), o = Math.max(e.cols, Math.min(i ? Ie + 1 : Fh, n || 0));
		return a === e.rows && o === e.cols ? !1 : (e.rows = a, e.cols = o, r && (this.version++, this._changeLog.push({
			version: this.version,
			type: "layout",
			sheetId: e.id,
			box: null,
			formula: !1
		}), this._changeLog.length > Vh * 2 && this._changeLog.splice(0, this._changeLog.length - Vh), this._announce("layout", e.id)), !0);
	}
	_cellBounds(e) {
		let t = this._cellBoundsCache.get(e.id);
		if (t) return t;
		let n = -1, r = -1;
		for (let [t, i] of e.cells) {
			if (i.v == null && i.f == null) continue;
			let { r: e, c: a } = P(t);
			e > n && (n = e), a > r && (r = a);
		}
		return t = {
			r2: n,
			c2: r
		}, this._cellBoundsCache.set(e.id, t), t;
	}
	_readExtent(e, t) {
		let n = this._cellBounds(e), r = Math.max(n.r2, 999), i = Math.max(n.c2, 25);
		for (let n of this._ensureSpills(e).spread.values()) n.c <= t.c2 && n.c + n.cols - 1 >= t.c1 && (r = Math.max(r, n.r + n.rows - 1)), n.r <= t.r2 && n.r + n.rows - 1 >= t.r1 && (i = Math.max(i, n.c + n.cols - 1));
		return {
			r2: Math.min(t.r2, r),
			c2: Math.min(t.c2, i)
		};
	}
	usedRange(e) {
		let t = this.sheet(e);
		if (!t) return null;
		let n = this._usedCache.get(t.id);
		if (n !== void 0) return n;
		let { r2: r, c2: i } = this._cellBounds(t);
		for (let e of t.sparklineGroups) for (let t of e.sparklines) {
			let e = B(t.ref);
			r = Math.max(r, e.r1), i = Math.max(i, e.c1);
		}
		let a = this._ensureSpills(t);
		if (a.building) {
			for (let e of a.anchors.values()) r = Math.max(r, e.r + e.rows - 1), i = Math.max(i, e.c + e.cols - 1);
			return r < 0 ? null : {
				r1: 0,
				c1: 0,
				r2: r,
				c2: i
			};
		}
		for (let e of a.anchors.values()) r = Math.max(r, e.r + e.rows - 1), i = Math.max(i, e.c + e.cols - 1);
		let o = r < 0 ? null : {
			r1: 0,
			c1: 0,
			r2: r,
			c2: i
		};
		return this._usedCache.set(t.id, o), o;
	}
	dataRegion(e, t, n) {
		let r = this.sheet(e), i = r && this.usedRange(e);
		if (!i || t < 0 || n < 0) return null;
		let a = (t, n) => {
			if (t < 0 || n < 0 || t > i.r2 || n > i.c2) return !1;
			let a = r.cells.get(z(t, n));
			return a && (a.v != null || a.f != null) ? !0 : this.spillAt(e, t, n)?.value != null;
		}, o = t, s = t, c = n, l = n, u = (e) => {
			for (let t = c - 1; t <= l + 1; t++) if (a(e, t)) return !0;
			return !1;
		}, d = (e) => {
			for (let t = o - 1; t <= s + 1; t++) if (a(t, e)) return !0;
			return !1;
		};
		for (;;) {
			for (; s < i.r2 && u(s + 1);) s++;
			for (; o > 0 && u(o - 1);) o--;
			let [e, t] = [c, l];
			for (; l < i.c2 && d(l + 1);) l++;
			for (; c > 0 && d(c - 1);) c--;
			if (c === e && l === t) break;
		}
		let f = (e) => {
			for (let t = c; t <= l; t++) if (a(e, t)) return !1;
			return !0;
		}, p = (e) => {
			for (let t = o; t <= s; t++) if (a(t, e)) return !1;
			return !0;
		};
		for (; o < s && f(o);) o++;
		for (; s > o && f(s);) s--;
		for (; c < l && p(c);) c++;
		for (; l > c && p(l);) l--;
		return o === s && c === l && !a(o, c) ? null : {
			r1: o,
			c1: c,
			r2: s,
			c2: l
		};
	}
	_isArrayCandidate(e, t) {
		if (!e) return !1;
		if (e._arr !== void 0) return e._arr || this._bareNameSpills(e, t);
		let n = [], r = {
			spills: !1,
			names: []
		}, i = 0, a = 0, o = (e) => e?.type === "call" && !e.bare && !e.sheet && e.name === "LAMBDA", s = (e) => e?.type === "call" && e.bare && !e.sheet ? e.name : null, c = (e, t) => {
			if (e.type === "empty") return r;
			if (o(e)) return {
				lambda: e,
				scope: t
			};
			let n = s(e) && t?.get(e.name);
			if (n?.lambda) return n;
			let i = [];
			return {
				spills: u(e, !1, t, i),
				names: i
			};
		}, l = (e, t, n, o, s) => {
			if (!e.args.length) return !1;
			if (++i > 256 || a > 8) return !0;
			let l = new Map(t || []);
			for (let t = 0; t < e.args.length - 1; t++) {
				let i = ai(e.args[t])?.name;
				if (!i) return !0;
				l.set(i, t < n.length ? c(n[t], o) : r);
			}
			a++;
			try {
				return u(e.args[e.args.length - 1], !1, l, s);
			} finally {
				a--;
			}
		}, u = (e, t, n, r) => {
			switch (e.type) {
				case "ref": return (e.ref.kind !== "cell" || !!e.ref.spill || !!e.ref.sheetEnd) && !t;
				case "tref": {
					if (t) return !1;
					let n = oe(e.spec);
					return !(n && [
						"this",
						"headers",
						"totals"
					].includes(n.rows) && n.cols && n.cols[0].toLowerCase() === n.cols[1].toLowerCase());
				}
				case "apply": {
					if (t) return !1;
					if (o(e.fn)) return l(e.fn, n, e.args, n, r);
					let i = s(e.fn) && n?.get(e.fn.name);
					return !i?.lambda || l(i.lambda, i.scope, e.args, n, r);
				}
				case "call": {
					let i = !e.sheet && n?.get(e.name);
					if (i) {
						if (e.bare) {
							if (t || i.lambda) return !1;
							for (let e of i.names) r.push(e);
							return i.spills;
						}
						if (i.lambda) return !t && l(i.lambda, i.scope, e.args, n, r);
						if (!xt[e.name]) return !1;
					} else if (e.bare) {
						if (t || r.push(e.sheet ? {
							name: e.name,
							sheet: e.sheet
						} : { name: e.name }), e.sheet || !xt[e.name]) return !1;
					} else if (e.sheet || !xt[e.name]) return !t;
					if (t) return !1;
					let a = xt[e.name];
					if (e.name === "LET" && !e.bare) {
						let t = e.args;
						if (t.length < 3 || t.length % 2 == 0) return !1;
						let i = new Map(n || []);
						for (let e = 0; e + 1 < t.length - 1; e += 2) {
							let n = s(t[e]);
							if (!n) return !1;
							i.set(n, c(t[e + 1], i));
						}
						return u(t[t.length - 1], !1, i, r);
					}
					if (e.name === "LAMBDA" && !e.bare) return !1;
					if (e.name === "REDUCE" && !e.bare) {
						let t = e.args[e.args.length - 1];
						if (o(t)) return l(t, n, [], n, r);
						let i = s(t) && n?.get(t.name);
						return i?.lambda ? l(i.lambda, i.scope, [], n, r) : !1;
					}
					if (e.name === "SUBTOTAL" && !e.bare) return e.args.slice(1).some((e) => e.type === "call" && e.name === "OFFSET" && !e.bare && e.args.slice(1, 3).some((e) => u(e, !1, n, r)));
					if (a.array) {
						if (e.name === "ROW" || e.name === "COLUMN") return !!e.args[0] && u(e.args[0], !1, n, r);
						let t = (e) => e && (e.type === "num" || e.type === "str" || e.type === "bool" || e.type === "ref" && e.ref.kind === "cell" && !e.ref.spill && !e.ref.sheetEnd), i = (e) => e?.type === "ref" && !e.ref.spill && !e.ref.sheetEnd && (e.ref.r1 === e.ref.r2 || e.ref.c1 === e.ref.c2);
						if (e.name === "XLOOKUP") {
							let [n, , r] = e.args;
							return !(t(n) && i(r));
						}
						if (e.name === "OFFSET") {
							let [t, , , n, r] = e.args, i = (e) => !e || e.type === "empty" || e.type === "num" && Math.trunc(e.value) === 1;
							if (!(t?.type === "ref" && t.ref.kind === "cell" && !t.ref.spill && !t.ref.sheetEnd && i(n) && i(r))) return !0;
						} else if (e.name === "INDIRECT") {
							let [t, n] = e.args;
							if (t?.type !== "str" || !(!n || n.type === "empty" || n.type === "bool" && n.value === !0)) return !0;
							let r = null;
							try {
								let e = be(t.value.trim()), n = e.length === 1 && e[0].type === "ref" ? e[0] : null;
								r = n && !n.spill ? B(n.text, n.sheet, n.sheetEnd) : null;
							} catch {
								r = null;
							}
							if (!r || r.kind !== "cell" || r.sheetEnd) return !0;
						} else if (e.name === "INDEX") {
							let [t, n, r] = e.args, a = (e) => {
								if (!e) return -Infinity;
								if (e.type === "num") return e.value;
								if (e.type === "call" && !e.bare && !e.sheet) return Cg.has(e.name) ? 1 : wg.has(e.name) ? 0 : -Infinity;
								if (e.type === "binary") {
									let t = a(e.left), n = a(e.right);
									if (e.op === "+") return t + n;
									if (e.op === "*") return t >= 0 && n >= 0 ? t * n : -Infinity;
									if (e.op === "-") return e.right.type === "num" ? t - e.right.value : -Infinity;
								}
								return -Infinity;
							}, o = (e) => e?.type === "num" && Math.trunc(e.value) !== 0 || a(e) >= 1, s = i(t);
							if (!(o(n) && (o(r) || (!r || r.type === "empty") && s))) return !0;
						} else return !0;
					}
					let d = a.fn?.criteriaArgs, f = (e) => d && e >= d.first && (d.repeating ? (e - d.first) % 2 == 0 : e === d.first) || !!a.liftArgs?.includes(e);
					return e.args.some((e, t) => u(e, !(a.elementwise || a.lazy || f(t)), n, r));
				}
				case "binary": {
					let i = e;
					for (; i.type === "binary";) {
						if (u(i.right, t, n, r)) return !0;
						i = i.left;
					}
					return u(i, t, n, r);
				}
				case "unary": return u(e.arg, t || e.op === "@", n, r);
				case "percent": return u(e.arg, t, n, r);
				case "array": return !t && (e.rows.length > 1 || e.rows[0].length > 1);
				case "union": return !t;
				case "range": return !t;
				case "intersection": return !t;
				default: return !1;
			}
		};
		return e._arr = u(e, !1, null, n), n.length && (e._bareNames = n), e._arr || this._bareNameSpills(e, t);
	}
	_bareNameSpills(e, t) {
		let n = e._bareNames;
		return n ? n.some(({ name: e, sheet: n }) => !n && !!this.tableByName(e) || this._nameSpills(e, n || t)) : !1;
	}
	_nameSpills(e, t) {
		let n = this._nameIndex || this._indexNames(), r = n.spills ??= /* @__PURE__ */ new Map(), i = `${String(t || "").toLowerCase()}|${String(e).toLowerCase()}`, a = r.get(i);
		if (a !== void 0) return a;
		r.set(i, !1);
		let o = !1, s = this.namedEntry(e, t);
		if (s) {
			let e = this.parseNamedRef(s.ref);
			if (e) o = e.kind !== "cell" || !!e.spill || !!e.sheetEnd;
			else {
				let e = this._astOrNull(s.ref);
				o = !!e && !(e.type === "call" && !e.bare && !e.sheet && e.name === "LAMBDA") && this._isArrayCandidate(e, t);
			}
		}
		return r.set(i, o), o;
	}
	_fixedArrays(e) {
		let t = this._fixedArrayIndexes.get(e);
		return (!t || t.cells !== e.cells) && (t = {
			cells: e.cells,
			index: new Ti(e.cells)
		}, this._fixedArrayIndexes.set(e, t)), t.index;
	}
	fixedArrayAt(e, t, n) {
		let r = this.sheet(e);
		return r ? this._fixedArrays(r).at(t, n) : null;
	}
	_arrayRefused(e, t, n = "partial") {
		return this._emit("array-edit", e.id, {
			range: {
				r1: t.r1,
				c1: t.c1,
				r2: t.r2,
				c2: t.c2
			},
			reason: n
		}), !0;
	}
	_arrayMoveBlocked(e, t, n, r) {
		let i = (e, t) => e.r1 >= t.r1 && e.c1 >= t.c1 && e.r2 <= t.r2 && e.c2 <= t.c2, a = (r) => e === n && i(r, t);
		for (let e of this._fixedArrays(n).overlapping(r)) if (!a(e) && !i(e, r)) return this._arrayRefused(n, e);
		let o = r.r1 - t.r1, s = r.c1 - t.c1;
		for (let r of this._fixedArrays(e).overlapping(t)) {
			let e = {
				r1: r.r1 + o,
				c1: r.c1 + s,
				r2: r.r2 + o,
				c2: r.c2 + s
			};
			if (n.merges.some((t) => !a(t) && U(t, e)) || n.tables.some((t) => !a(t.range) && U(t.range, e))) return this._arrayRefused(n, e, "overlap");
		}
		return !1;
	}
	arrayEditBlocked(e, t, { whole: n = !1, skipRow: r = null } = {}) {
		let i = this.sheet(e);
		if (!i) return !1;
		let a = N(t);
		for (let e of this._fixedArrays(i).overlapping(a)) if (!(!n && e.rows === 1 && e.cols === 1)) {
			if (!(n && a.r1 <= e.r1 && a.c1 <= e.c1 && a.r2 >= e.r2 && a.c2 >= e.c2)) return this._arrayRefused(i, e);
			if (r) {
				for (let t = e.r1; t <= e.r2; t++) if (r(t)) return this._arrayRefused(i, e);
			}
		}
		return !1;
	}
	_fixedWritesBlocked(e, t, n = null) {
		let r = this._fixedArrays(e);
		if (!r.size && !t.some((e) => e.cell?.array)) return !1;
		let i = new Map(t.map((e) => [z(e.r, e.c), e.cell])), a = /* @__PURE__ */ new Set();
		for (let { r: o, c: s, cell: c } of t) {
			let t = z(o, s), l = e.cells.get(t), u = !((l?.f ?? null) === (c?.f ?? null) && e_(l?.v ?? null, c?.v ?? null) && e_(Ci(l?.array), Ci(c?.array))) && r.at(o, s);
			if (u && !a.has(u.key)) {
				if (a.add(u.key), this.lockedIn(e.id, u)) return !0;
				if (!(n && n.r1 <= u.r1 && n.c1 <= u.c1 && n.r2 >= u.r2 && n.c2 >= u.c2)) {
					if (u.rows * u.cols > i.size) return this._arrayRefused(e, u);
					for (let t = u.r1; t <= u.r2; t++) for (let n = u.c1; n <= u.c2; n++) if (!i.has(z(t, n))) return this._arrayRefused(e, u);
				}
			}
		}
		for (let { r: n, c: o, cell: s } of t) {
			let t = typeof s?.f == "string" && Ci(s.array);
			if (!t) continue;
			let c = z(n, o), l = e.cells.get(c);
			if (l?.f === s.f && e_(l.array, t) && !a.has(c)) continue;
			let u = {
				r1: n,
				c1: o,
				r2: n + t.rows - 1,
				c2: o + t.cols - 1
			}, d = Eg(e);
			if (u.r2 > 1048575 || u.c2 > 16383 || u.r2 >= d.rows || u.c2 >= d.cols) return this._arrayRefused(e, u, "bounds");
			if (this.lockedIn(e.id, u)) return !0;
			if (e.merges.some((e) => U(u, e)) || e.tables.some((e) => U(u, e.range))) return this._arrayRefused(e, u, "overlap");
			for (let t of r.overlapping(u)) if (t.key !== c && (i.has(t.key) ? i.get(t.key) : e.cells.get(t.key))?.array) return this._arrayRefused(e, t, "overlap");
			for (let [t, n] of e.cells) {
				if (t === c) continue;
				let r = P(t);
				if (r.r < u.r1 || r.r > u.r2 || r.c < u.c1 || r.c > u.c2) continue;
				let a = i.has(t) ? i.get(t) : n;
				if (a?.v != null || a?.f != null) return this._arrayRefused(e, u, "overlap");
			}
			for (let [t, n] of i) {
				if (t === c || n?.v == null && n?.f == null) continue;
				let r = P(t);
				if (r.r >= u.r1 && r.r <= u.r2 && r.c >= u.c1 && r.c <= u.c2) return this._arrayRefused(e, u, "overlap");
			}
		}
		return !1;
	}
	createDataTable(e, t, n, r) {
		let i = this.sheet(e), a = N(t);
		if (!i) return {
			ok: !1,
			reason: "No such sheet"
		};
		if (a.r2 - a.r1 < 1 || a.c2 - a.c1 < 1) return {
			ok: !1,
			reason: "Select the formulas, the values to try and the cells for the results: at least two rows and two columns"
		};
		if (!n && !r) return {
			ok: !1,
			reason: "Enter a row input cell, a column input cell, or both"
		};
		for (let e of [n, r]) if (e && e.r >= a.r1 && e.r <= a.r2 && e.c >= a.c1 && e.c <= a.c2) return {
			ok: !1,
			reason: "Input cell reference is not valid: it lies inside the table"
		};
		let o = {
			r1: a.r1 + 1,
			c1: a.c1 + 1,
			r2: a.r2,
			c2: a.c2
		}, s = (e) => e ? Se(e.r, e.c) : "";
		return this.lockedIn(e, o) ? {
			ok: !1,
			reason: "The sheet is protected"
		} : this.setArrayFormula(e, o, `=TABLE(${s(n)},${s(r)})`, "Data table") ? {
			ok: !0,
			range: o
		} : {
			ok: !1,
			reason: "Cannot change part of an array"
		};
	}
	setArrayFormula(e, t, n, r = "Edit array formula") {
		let i = this.sheet(e), a = N(t);
		if (!i || !Fg(a) || this.lockedIn(e, a) || this.arrayEditBlocked(e, a, { whole: !0 })) return !1;
		let o = cg(n, this.styleAt(e, a.r1, a.c1));
		if (o?.f == null || (o.f = this._closeParentheses(o.f), o.f.length > 8192)) return !this._arrayRefused(i, a, "formula");
		o.array = {
			rows: a.r2 - a.r1 + 1,
			cols: a.c2 - a.c1 + 1
		};
		let s = [];
		for (let [e, t] of i.cells) {
			let { r: n, c: r } = P(e);
			n < a.r1 || n > a.r2 || r < a.c1 || r > a.c2 || n === a.r1 && r === a.c1 || s.push({
				r: n,
				c: r,
				cell: t.s ? {
					v: null,
					f: null,
					s: t.s
				} : null
			});
		}
		return s.push({
			r: a.r1,
			c: a.c1,
			cell: o
		}), this.setCells(e, s, r, { arrayRange: a }) > 0;
	}
	isDynamicArrayFormula(e, t, n) {
		let r = this.sheet(e), i = r?.cells.get(z(t, n));
		if (i?.f == null || i.array) return !1;
		if (Oi(i)?.array) return !0;
		let a;
		try {
			a = this._cellAst(i);
		} catch (e) {
			if (e instanceof RangeError) return !1;
			throw e;
		}
		return !!a && this._isArrayCandidate(a, r.name);
	}
	_arrayValue(e, t, n) {
		if (e.sample && (t || n)) {
			let r = `${t},${n}`;
			if (!e.samples.has(r)) {
				if (e.sampling) return V("#CYCLE!");
				e.sampling = !0;
				try {
					e.samples.set(r, wi(e.sample(), t, n));
				} catch (t) {
					e.samples.set(r, V(t instanceof RangeError ? "#VALUE!" : "#ERROR!"));
				} finally {
					e.sampling = !1;
				}
			}
			return e.samples.get(r);
		}
		return e.fixed ? wi(e.result, t, n) : e.values[t]?.[n] ?? 0;
	}
	_fixedResult(e, t, n, r, i = !1) {
		let a = z(t, n), o = this._fixedArrays(e).at(t, n);
		if (!o || o.key !== a) return vt(r) ?? 0;
		let s = this._spills.get(e.id);
		if (s) {
			let c = {
				...o,
				fixed: !0,
				result: r
			};
			if (i && o.rows * o.cols > 1) {
				let r = this._cellAst(e.cells.get(a));
				c.samples = /* @__PURE__ */ new Map(), c.sample = () => Vr(() => ni(r, this._formulaContext(e, t, n)));
			}
			s.anchors.set(a, c), (o.rows > 1 || o.cols > 1) && s.spread.set(a, c), this._forgetRanges(e, o.r1, o.c1, o.r2, o.c2), this._usedCache.delete(e.id), this._growTo(e, o.r2 + 1, o.c2 + 1) && this._grown.add(e.id);
		}
		return wi(r, 0, 0);
	}
	_ensureSpills(e) {
		let t = this._spills.get(e.id);
		if (t) return t;
		t = {
			anchors: /* @__PURE__ */ new Map(),
			cover: /* @__PURE__ */ new Map(),
			spread: /* @__PURE__ */ new Map(),
			fixed: this._fixedArrays(e),
			building: !0
		}, this._spills.set(e.id, t);
		let n = [];
		for (let [t, r] of e.cells) {
			if (r.f == null) continue;
			let i = !!r.array || !!Oi(r)?.array;
			try {
				i ||= this._isArrayCandidate(this._cellAst(r), e.name);
			} catch (e) {
				if (!(e instanceof RangeError)) throw e;
			}
			i && n.push(P(t));
		}
		if (!n.length) return t.building = !1, t;
		n.sort((e, t) => e.r - t.r || e.c - t.c), this._spillBuilds.push({
			state: t,
			active: new Set(this._evaluating)
		});
		try {
			try {
				let r = "";
				for (let i = 0; i < 3; i++) {
					let i = this._spillComputed.length;
					t.reads = {
						checked: i,
						box: null,
						open: !1,
						stale: !1
					};
					for (let { r: t, c: r } of n) this._compute(e, t, r);
					let a = [...t.anchors.values()].map((e) => `${e.r},${e.c}:${e.rows}x${e.cols}`).join("|");
					if (a === r || !t.reads.stale) break;
					r = a;
					for (let e = i; e < this._spillComputed.length; e++) this._cache.delete(this._spillComputed[e]);
					this._spillComputed.length = i, this._rangeCache.clear(), this._usedCache.clear(), this._statsCache.clear();
				}
			} catch (t) {
				throw t instanceof RangeError && this._spills.delete(e.id), t;
			}
		} finally {
			this._spillBuilds.pop(), t.building = !1, t.reads = null, !this._spillBuilds.length && !this._hasDeferredSpills && (this._spillComputed.length = 0);
		}
		return this._settleDeferredSpills(), this._announceGrown(), t;
	}
	_settleDeferredSpills() {
		if (!this._hasDeferredSpills || this._settlingSpills || this._evaluating.size || this._spillBuilds.length) return !1;
		let e = !1;
		this._settlingSpills = !0;
		try {
			for (; this._hasDeferredSpills;) {
				this._hasDeferredSpills = !1;
				let t = [...this._spills].filter(([, e]) => e.pending);
				if (!t.length) break;
				e = !0;
				for (let [e] of t) this._spills.delete(e);
				for (let e of this._spillComputed) this._cache.delete(e);
				this._spillComputed.length = 0, this._rangeCache.clear(), this._usedCache.clear(), this._statsCache.clear();
				for (let [e] of t) {
					let t = this.sheet(e);
					t && this._ensureSpills(t);
				}
			}
		} finally {
			this._settlingSpills = !1;
		}
		return e;
	}
	_spillValue(e, t, n) {
		let r = this._ensureSpills(e), i = z(t, n), a = r.fixed.at(t, n), o = a?.key !== i && a?.key || r.cover.get(i);
		if (!o) return null;
		if (!this._cache.has(`${e.id}|${o}`)) {
			let { r, c: i } = P(o), a = this._compute(e, r, i);
			return this._cache.has(`${e.id}|${o}`) ? this._spillValue(e, t, n) : a;
		}
		let s = r.anchors.get(o);
		return s ? this._arrayValue(s, t - s.r, n - s.c) : null;
	}
	_clearSpill(e, t, n = this._spills.get(e.id)) {
		let r = n?.anchors.get(t);
		if (r && (n.anchors.delete(t), r.rows !== 1 || r.cols !== 1)) {
			if (!r.fixed) for (let e = 0; e < r.rows; e++) for (let t = 0; t < r.cols; t++) (e || t) && n.cover.delete(z(r.r + e, r.c + t));
			n.spread.delete(t), this._usedCache.delete(e.id), this._forgetRanges(e, r.r, r.c, r.r + r.rows - 1, r.c + r.cols - 1);
		}
	}
	_forgetRanges(e, t, n, r, i) {
		let a = `${e.id}|`;
		for (let [e, o] of this._rangeCache) {
			if (!e.startsWith(a)) continue;
			let [s, c, l, u] = e.slice(a.length).split(",").map(Number);
			s > r || l < t || c > i || u < n || (this._rangeCache.delete(e), this._rangeCacheCells -= qh(o));
		}
	}
	_spillOneValue(e, t, n, r) {
		let i = z(t, n), a = this._spills.get(e.id);
		this._clearSpill(e, i, a), !(!a || typeof r == "object" && r) && a.anchors.set(i, {
			r: t,
			c: n,
			rows: 1,
			cols: 1,
			values: [[r]]
		});
	}
	_spillResult(e, t, n, r, i = !1) {
		let a = r.values, o = a.length, s = a[0]?.length || 0, c = this._spills.get(e.id), l = z(t, n);
		if (this._clearSpill(e, l, c), o === 1 && s === 1) return c && i && c.anchors.set(l, {
			r: t,
			c: n,
			rows: 1,
			cols: 1,
			values: a
		}), a[0][0] ?? 0;
		if (!o || !s) return V("#VALUE!");
		if (!c) return vt(r) ?? 0;
		let u = Math.min(je + 1, Math.max(e.rows, Ph)), d = Math.min(Ie + 1, Math.max(e.cols, Fh));
		if (t + o > u || n + s > d || c.fixed.overlapping({
			r1: t,
			c1: n,
			r2: t + o - 1,
			c2: n + s - 1
		}).next().value || e.merges.some((e) => e.r2 >= t && e.r1 <= t + o - 1 && e.c2 >= n && e.c1 <= n + s - 1)) return V("#SPILL!");
		for (let r = 0; r < o; r++) for (let i = 0; i < s; i++) {
			if (!r && !i) continue;
			let a = z(t + r, n + i), o = e.cells.get(a);
			if (o && (o.v != null || o.f != null) || c.cover.has(a)) return V("#SPILL!");
		}
		let f = {
			r: t,
			c: n,
			rows: o,
			cols: s,
			values: a
		};
		c.anchors.set(l, f), c.spread.set(l, f), this._forgetRanges(e, t, n, t + o - 1, n + s - 1);
		for (let e = 0; e < o; e++) for (let r = 0; r < s; r++) (e || r) && c.cover.set(z(t + e, n + r), l);
		return c.reads && this._noteLanding(e, c, l, t, n, t + o - 1, n + s - 1), this._usedCache.delete(e.id), this._growTo(e, t + o, n + s) && this._grown.add(e.id), a[0][0] ?? 0;
	}
	_noteLanding(e, t, n, r, i, a, o) {
		let s = t.reads;
		if (s.stale) return;
		for (s.checked > this._spillComputed.length && (s.checked = this._spillComputed.length); s.checked < this._spillComputed.length && !s.open; s.checked++) this._noteReads(e, s, this._spillComputed[s.checked]);
		this._noteReads(e, s, `${e.id}|${n}`);
		let c = s.box;
		(s.open || c && c.r1 <= a && c.r2 >= r && c.c1 <= o && c.c2 >= i) && (s.stale = !0);
	}
	_noteReads(e, t, n) {
		if (t.open) return;
		let r = n.indexOf("|"), i = this.sheet(n.slice(0, r)), a = i?.cells.get(n.slice(r + 1));
		if (!a || a.f == null) return;
		let o = null;
		try {
			o = this._cellAst(a);
		} catch (e) {
			if (!(e instanceof RangeError)) throw e;
			t.open = !0;
			return;
		}
		if (!o) return;
		let s = Tg(o);
		if (!s) {
			t.open = !0;
			return;
		}
		for (let n of s) {
			if ((n.sheet ? this.sheetByName(n.sheet) : i) !== e) continue;
			let { r2: r, c2: a } = n, { r1: o, c1: s } = n;
			if (n.spill) {
				let t = this._spills.get(e.id)?.anchors.get(z(o, s));
				t && (r = t.r + t.rows - 1, a = t.c + t.cols - 1);
			}
			t.box = t.box ? {
				r1: Math.min(t.box.r1, o),
				c1: Math.min(t.box.c1, s),
				r2: Math.max(t.box.r2, r),
				c2: Math.max(t.box.c2, a)
			} : {
				r1: o,
				c1: s,
				r2: r,
				c2: a
			};
		}
	}
	_announceGrown() {
		if (!this._grown.size || this._evaluating.size || this._spillBuilds.length || this._iteration) return;
		let e = [...this._grown];
		this._grown.clear();
		for (let t of e) this._emit("layout", t);
	}
	spillAt(e, t, n) {
		let r = this.sheet(e);
		if (!r) return null;
		let i = this._ensureSpills(r), a = z(t, n), o = i.fixed.at(t, n), s = o?.key !== a && o?.key || i.cover.get(a);
		if (!s) return null;
		let c = i.anchors.get(s);
		if (!c) return null;
		let l = r.cells.get(s)?.s, u = this._lineStyle(r, c.r, c.c), d = c.fixed ? null : u ? {
			...u,
			...l
		} : l, f = d ? {} : null;
		if (d) {
			d.fmt !== void 0 && (f.fmt = d.fmt);
			for (let e of ot) d[e] !== void 0 && (f[e] = d[e]);
		}
		return {
			value: this._arrayValue(c, t - c.r, n - c.c),
			style: f,
			anchor: {
				r: c.r,
				c: c.c
			}
		};
	}
	spillRangeAt(e, t, n) {
		let r = this.sheet(e);
		if (!r) return null;
		let i = r.cells.get(z(t, n));
		if (!i || i.f == null) return null;
		this._compute(r, t, n);
		let a = this._ensureSpills(r).anchors.get(z(t, n));
		return a ? {
			r1: a.r,
			c1: a.c,
			r2: a.r + a.rows - 1,
			c2: a.c + a.cols - 1
		} : null;
	}
	spillEntries(e, t = null) {
		let n = this.sheet(e);
		if (!n) return [];
		let r = this._ensureSpills(n), i = [];
		for (let e of r.anchors.values()) {
			let n = t ? Math.max(0, t.r1 - e.r) : 0, r = t ? Math.min(e.rows, t.r2 - e.r + 1) : e.rows, a = t ? Math.max(0, t.c1 - e.c) : 0, o = t ? Math.min(e.cols, t.c2 - e.c + 1) : e.cols;
			if (!(n >= r || a >= o)) for (let t = n; t < r; t++) for (let n = a; n < o; n++) (t || n) && i.push({
				r: e.r + t,
				c: e.c + n,
				value: this._arrayValue(e, t, n)
			});
		}
		return i;
	}
	getValue(e, t, n) {
		let r = this.sheet(e);
		return r ? this._compute(r, t, n) : V("#REF!");
	}
	getDisplay(e, t, n, r) {
		let i = this.sheet(e), a = i?.cells.get(z(t, n)), o = i ? this._lineStyle(i, t, n) : null;
		if (!a || a.v == null && a.f == null) {
			let i = this.spillAt(e, t, n);
			return i ? rt(r === void 0 ? i.value : r, this._pivotDisplayStyle(e, t, n, {
				...o,
				...i.style || {},
				...a?.s || {}
			})) : "";
		}
		return rt(r === void 0 ? this.getValue(e, t, n) : r, this._pivotDisplayStyle(e, t, n, o ? {
			...o,
			...a.s
		} : a.s));
	}
	rangeValues(e, t) {
		let n = this.sheet(e);
		if (!n) return [[]];
		let { r1: r, c1: i, r2: a, c2: o } = N(t), s = [];
		for (let e = r; e <= a; e++) {
			let t = [];
			for (let r = i; r <= o; r++) t.push(this._compute(n, e, r));
			s.push(t);
		}
		return s;
	}
	_ast(e) {
		let t = this._astCache.get(e);
		if (t === void 0) {
			try {
				t = ve(e);
			} catch (e) {
				if (e instanceof RangeError) throw e;
				t = null;
			}
			this._astCache.size > 5e3 && this._astCache.clear(), this._astCache.set(e, t);
		}
		return t;
	}
	_astOrNull(e) {
		try {
			return this._ast(e);
		} catch (e) {
			if (e instanceof RangeError) return null;
			throw e;
		}
	}
	_cellAst(e) {
		let t = this._astByCell.get(e);
		if (t && t.f === e.f) return t.ast;
		let n = this._ast(e.f);
		return this._astByCell.set(e, {
			f: e.f,
			ast: n
		}), n;
	}
	_externalDependencies(e, t, n, r, i) {
		return Al(this._astOrNull(r), (r, i) => {
			let a = i || e.name, o = a.startsWith("[") && !we(a) ? Pi(this.externalWorkbooks, a).get(r.toLowerCase()) : this.namedEntry(r, a);
			if (!o) return null;
			let s = Dl(this.externalWorkbooks, o.ref);
			return {
				key: `${a}|${r.toLowerCase()}`,
				signature: [
					r.toLowerCase(),
					s,
					!!o.relative
				],
				relative: o.relative,
				ast: this._astOrNull(o.relative ? Ae(o.ref, t, n) : o.ref)
			};
		}, i);
	}
	_externalLinks(e, t, n, r) {
		return this._astOrNull(r) ? jl(this._externalDependencies(e, t, n, r, { expandAllNames: !0 }), this.externalWorkbooks) : {
			linked: Ii(r, this.externalWorkbooks),
			cached: Li(r, this.externalWorkbooks)
		};
	}
	_externalCallerContext(e, t, n, r, i = !0) {
		let a = (e) => Array.from(nr(new TextEncoder().encode(JSON.stringify(e))), (e) => e.toString(16).padStart(2, "0")).join(""), o = this._externalDependencies(e, t, n, r), { flags: s, definitions: c } = o, l = {};
		if (i) {
			let { signature: i, sources: a } = Vl(this, e, t, n, r, o);
			i && (l.inputs = i), a.length && (l.sources = [...a]);
		}
		if (c.length) {
			let { signature: e, sources: t } = El(c);
			l.names = e, t.length && (l.sources = [...l.sources || [], ...t]);
		}
		if (s.includes("locale") && (l.locale = dt()), s.includes("compatibility") && (l.compatibilityVersion = this.calculationCompatibility.version), s.includes("row") && (l.r = t), s.includes("col") && (l.c = n), s.includes("sheet") && (l.sheetName = e.name), s.includes("count") && (l.count = this.sheets.length), s.includes("index") && (l.index = this.sheets.indexOf(e) + 1), s.includes("order")) {
			let e = this._statsCache.get(xg);
			e || (e = a(this.sheets.map((e) => e.name)), this._statsCache.set(xg, e)), l.order = e;
		}
		return l;
	}
	_compute(e, t, n) {
		this.iteration && !this._iterationReady && !this._iteration && !this._evaluating.size && !this._spillBuilds.length && Ld(this);
		let r = e.cells.get(z(t, n)), i = r?.array && this._fixedArrays(e).at(t, n);
		if (i && !this._spills.has(e.id)) {
			this._ensureSpills(e);
			let r = `${e.id}|${t},${n}`;
			if (this._cache.has(r)) return this._cache.get(r);
		}
		if (!r || r.f == null) return r && r.v != null ? r.v : this._spillValue(e, t, n);
		let a = `${e.id}|${t},${n}`;
		if (this._iteration && this._evaluating.size) {
			let e;
			for (let t of this._evaluating) e = t;
			let t = this._iteration.dependents.get(a);
			t || this._iteration.dependents.set(a, t = /* @__PURE__ */ new Set()), t.add(e);
		}
		if (this._blankKeys !== null && this._blankKeys.has(a)) return null;
		if (this._cache.has(a)) return this._cache.get(a);
		let o = Oi(r), s = o && this._externalLinks(e, t, n, r.f);
		if (o && s.linked && !s.cached && e_(o.context, this._externalCallerContext(e, t, n, r.f))) {
			let r = o.value;
			if (o.array) {
				if (!i && o.array.rows * o.array.cols > 4e6) r = V("#NUM!");
				else {
					this._ensureSpills(e);
					let a = ki(o);
					r = i ? this._fixedResult(e, t, n, a) : this._spillResult(e, t, n, a, !0);
				}
			}
			return this._cache.set(a, r), r;
		}
		if (this._evaluating.has(a)) {
			let e = !1;
			for (let t of this._spillBuilds) t.active.has(a) && (t.state.pending = !0, this._hasDeferredSpills = !0, e = !0);
			if (!e) {
				if (this._iteration && !this._iteration.discovery) {
					let e = !1;
					for (let t of this._evaluating) t === a && (e = !0), e && this._iteration.members.add(t);
					return a === this._iteration.current ? this._iteration.prior : r.v ?? 0;
				}
				if (this._blankProvisional) return null;
				let e = [], t = !1;
				for (let n of this._evaluating) n === a && (t = !0), t && e.push(n);
				let n = e[e.length - 1], i = this._provisional.get(n);
				if (i) for (let t of e) i.add(t);
				else this._provisional.set(n, new Set(e));
			}
			return V("#CYCLE!");
		}
		let c, l;
		try {
			c = this._cellAst(r), l = !!i || (c ? this._isArrayCandidate(c, e.name) : !1);
		} catch (e) {
			if (!(e instanceof RangeError) || this._depth > Wh) throw e;
			c = null;
		}
		if (!c) {
			let r = V("#ERROR!");
			return i && this._fixedResult(e, t, n, r), this._cache.set(a, r), r;
		}
		if (l && (this._ensureSpills(e), this._cache.has(a))) return this._cache.get(a);
		this._evaluating.add(a), this._depth++;
		let u, d, f = !1;
		try {
			let r = this._formulaContext(e, t, n);
			u = Vr(() => ni(c, r)), d = u, i ? u = this._fixedResult(e, t, n, u, r.fixedArray.randomized) : kt(u) ? u = this._spillResult(e, t, n, u, l) : (u ??= 0, l && this._spillOneValue(e, t, n, u)), typeof u == "object" && u && u.lambda && (u = V("#CALC!")), this._provisional.has(a) && (u = this._settleProvisional(e, t, n, a, c, d, u));
		} catch (r) {
			let a = r instanceof RangeError;
			if (a) try {
				a = /call stack/i.test(r.message);
			} catch {
				a = !0;
			}
			if (a) {
				if (this._depth > Wh) throw r;
				f = !0;
			} else l && this._clearSpill(e, z(t, n)), u = V(r instanceof RangeError ? "#VALUE!" : "#ERROR!"), i && this._fixedResult(e, t, n, u);
		} finally {
			this._depth--, this._evaluating.delete(a), this._provisional.delete(a);
		}
		return f ? this._computeDeep(e, t, n) : (this._cyclic.delete(a) && (u = V("#CYCLE!")), this._cache.set(a, u), (this._spillBuilds.length || this._hasDeferredSpills) && this._spillComputed.push(a), this._unsettled.length && (u = this._judgeCircles(a, u, d)), i && u?.error === "#CYCLE!" && this._fixedResult(e, t, n, u), this._settleDeferredSpills() ? this._compute(e, t, n) : (this._announceGrown(), u));
	}
	_settleProvisional(e, t, n, r, i, a, o) {
		let s = this._provisional.get(r);
		this._provisional.delete(r);
		let c = H(o) && o.error === "#CYCLE!";
		if (!c) {
			this._blankProvisional++;
			let o;
			try {
				o = Vr(() => ni(i, this._formulaContext(e, t, n)));
			} catch (e) {
				if (e instanceof RangeError) throw e;
				o = V("#ERROR!");
			} finally {
				this._blankProvisional--, this._provisional.delete(r);
			}
			c = !vg(o, a);
		}
		if (!c) {
			let c = r;
			for (let e of this._evaluating) if (s.has(e)) {
				c = e;
				break;
			}
			return this._unsettled.push({
				outer: c,
				reader: r,
				circle: s,
				sheet: e,
				r: t,
				c: n,
				ast: i,
				raw: a
			}), o;
		}
		for (let e of s) this._cyclic.add(e), this._iteration?.members.add(e);
		return this._cyclic.delete(r), V("#CYCLE!");
	}
	_judgeCircles(e, t, n = t) {
		this._tentative.push(e);
		for (let r = 0; r < this._unsettled.length; r++) {
			let i = this._unsettled[r];
			if (i.outer !== e) {
				this._cache.has(i.outer) && this._unsettled.splice(r--, 1);
				continue;
			}
			let a;
			try {
				a = Vr(() => ni(i.ast, this._formulaContext(i.sheet, i.r, i.c)));
			} catch (e) {
				if (e instanceof RangeError) throw e;
				a = V("#ERROR!");
			}
			this._unsettled.splice(r--, 1);
			let o = !vg(a, i.raw);
			if (!o && i.reader !== e) {
				if (H(t) && t.error === "#CYCLE!") o = !0;
				else {
					let t = new Set(i.circle);
					t.delete(e);
					let r = e.indexOf("|"), a = this.sheet(e.slice(0, r)), { r: s, c } = P(e.slice(r + 1)), l = this._cellAst(a.cells.get(z(s, c)));
					this._blankKeys = t;
					let u;
					try {
						u = Vr(() => ni(l, this._formulaContext(a, s, c)));
					} catch (e) {
						if (e instanceof RangeError) throw e;
						u = V("#ERROR!");
					} finally {
						this._blankKeys = null;
					}
					o = !vg(u, n);
				}
			}
			if (o) {
				for (let e of this._tentative) this._cache.delete(e);
				this._tentative.length = 0;
				for (let e of i.circle) this._cacheCircular(e);
				t = V("#CYCLE!");
			}
		}
		return this._unsettled.length || (this._tentative.length = 0), t;
	}
	_cacheCircular(e) {
		let t = V("#CYCLE!");
		this._cache.set(e, t), this._iteration?.members.add(e);
		let n = e.indexOf("|"), r = this.sheet(e.slice(0, n)), i = e.slice(n + 1);
		if (r?.cells.get(i)?.array) {
			let { r: e, c: n } = P(i);
			this._fixedResult(r, e, n, t);
		}
	}
	_computeDeep(e, t, n) {
		let r = `${e.id}|${t},${n}`;
		if (this._deepening.has(r)) {
			if (!this._priming && this._primeColumn(e, t, n, r)) return this._cache.get(r);
			let i = V("#ERROR!");
			return this._cache.set(r, i), i;
		}
		this._deepening.add(r);
		try {
			let i = [{
				sheet: e,
				r: t,
				c: n,
				key: r
			}], a = /* @__PURE__ */ new Set();
			for (; i.length;) {
				let e = i[i.length - 1];
				if (this._cache.has(e.key)) {
					i.pop();
					continue;
				}
				if (!a.has(e.key)) {
					a.add(e.key);
					let t = !1;
					for (let n of this._formulaPrecedents(e.sheet, e.r, e.c)) {
						let e = `${n.sheet.id}|${n.r},${n.c}`;
						this._cache.has(e) || a.has(e) || (i.push({
							...n,
							key: e
						}), t = !0);
					}
					if (t) continue;
				}
				this._compute(e.sheet, e.r, e.c), i.pop();
			}
			return this._cache.has(r) ? this._cache.get(r) : this._compute(e, t, n);
		} finally {
			this._deepening.delete(r);
		}
	}
	_primeColumn(e, t, n, r) {
		this._priming = !0;
		try {
			for (let r = 0; r < t; r++) {
				let t = e.cells.get(z(r, n));
				if (!t || t.f == null) continue;
				let i = `${e.id}|${r},${n}`;
				if (this._cache.has(i) || this._evaluating.has(i)) continue;
				let a = this._compute(e, r, n);
				if (H(a) && a.error === "#ERROR!") break;
			}
			this._cache.has(r) || this._compute(e, t, n);
		} finally {
			this._priming = !1;
		}
		return this._cache.has(r);
	}
	*_formulaPrecedents(e, t, n) {
		let r = e.cells.get(z(t, n));
		if (!(!r || r.f == null)) for (let { ref: i } of this._formulaRefs(r.f, e.name, {
			r: t,
			c: n
		})) {
			let e = this.sheetByName(i.sheet);
			if (!e) continue;
			let t = this.usedRange(e.id);
			if (!t) continue;
			let n = i.kind === "cols" ? 0 : i.r1, r = Math.min(i.kind === "cols" ? t.r2 : i.r2, t.r2), a = i.kind === "rows" ? 0 : i.c1, o = Math.min(i.kind === "rows" ? t.c2 : i.c2, t.c2);
			if (!(r < n || o < a)) {
				if ((r - n + 1) * (o - a + 1) > e.cells.size) for (let [t, i] of e.cells) {
					if (i.f == null) continue;
					let { r: s, c } = P(t);
					s >= n && s <= r && c >= a && c <= o && (yield {
						sheet: e,
						r: s,
						c
					});
				}
				else for (let t = n; t <= r; t++) for (let n = a; n <= o; n++) e.cells.get(z(t, n))?.f != null && (yield {
					sheet: e,
					r: t,
					c: n
				});
			}
		}
	}
	evaluateText(e, t, n, r) {
		let i = this.contextFor(e, t, n);
		if (!i) return { error: "#REF!" };
		let a;
		try {
			a = ve(String(r).replace(/^\s*=/, ""));
		} catch {
			return { error: "#NAME?" };
		}
		try {
			return Vr(() => ni(a, i));
		} catch {
			return { error: "#VALUE!" };
		}
	}
	contextFor(e, t, n) {
		let r = this.sheet(e);
		return r ? (this._ensureSpills(r), this._context(r, t, n)) : null;
	}
	_formulaContext(e, t, n) {
		let r = e.cells.get(z(t, n))?.array && this._fixedArrays(e).at(t, n);
		return this._context(e, t, n, !1, !1, r ? { ...r } : null);
	}
	_context(e, t, n, r = !1, i = !1, a = null, o = e.name) {
		let s = null, c = (t) => {
			if (!t) return e;
			if (s) {
				let e = s.get(t);
				if (e !== void 0) return e;
			} else s = /* @__PURE__ */ new Map();
			let n = this.sheetByName(t) ?? null;
			return s.set(t, n), n;
		}, l = {
			compatibilityVersion: this.calculationCompatibility.version,
			referenceMode: r,
			fixedArray: a,
			currentSheet: e.name,
			cell: {
				r: t,
				c: n
			},
			sheetExists: (e) => !!this.sheetByName(e),
			indirectSheetExists: (e) => {
				let t = this.sheetByName(e);
				return !!t && !t.externalCache;
			},
			isWorksheet: (e) => c(e)?.kind !== "chart",
			sheetsBetween: (e, t) => this.sheetsBetween(e, t),
			nameContext: (o) => {
				if (we(o)) return this._context(e, t, n, r, i, a, "[0]");
				let s = this.sheetByName(o);
				return s ? this._context(s, t, n, r, i, a) : null;
			},
			getNamedRef: (e) => {
				if (!i) return this.namedRef(e, o, l.cell);
				let r = this.namedEntry(e, o);
				return r ? this.parseNamedRef(r.relative ? Ae(r.ref, t, n) : F(r.ref, t, n)) : null;
			},
			resolveTableRef: (r, i) => this._resolveTableRef(e, {
				r: t,
				c: n
			}, r, i),
			getNamedFormula: (e) => {
				let r = this.namedEntry(e, o);
				return !r || this.parseNamedRef(r.ref) ? null : this._ast(r.relative ? Ae(r.ref, t, n) : i ? F(r.ref, t, n) : r.ref);
			},
			sheetIndex: (e) => this.sheets.findIndex((t) => L(t.name) === L(e)) + 1,
			sheetCount: () => this.sheets.length,
			getFormula: (e, t, n) => {
				let r = c(e);
				if (!r) return null;
				let i = this._fixedArrays(r).at(t, n);
				return r.cells.get(i?.key ?? z(t, n))?.f ?? null;
			},
			isFixedArray: (e, t, n) => {
				let r = c(e);
				return !!r && !!this._fixedArrays(r).at(t, n);
			},
			isRowHidden: (e, t, n) => {
				let r = c(e);
				return !!r && (r.filterHidden.has(t) || n && r.hiddenRows.has(t));
			},
			getValue: (e, t, n) => {
				let r = c(e);
				return !r || r.kind === "chart" ? V("#REF!") : this._compute(r, t, n);
			},
			dataTable: (r, i) => this._dataTableValues(e, t, n, r, i),
			pivotArea: (e, t, n) => {
				let r = c(e);
				if (!r || r.kind === "chart") return null;
				for (let e of this.nativePivots?.tables || []) {
					if (e.owner !== r.id) continue;
					let i = B(e.ref || "");
					if (i && t >= i.r1 && t <= i.r2 && n >= i.c1 && n <= i.c2) return {
						r1: i.r1,
						c1: i.c1,
						r2: i.r2,
						c2: i.c2
					};
				}
				return this.dataRegion(r.id, t, n);
			},
			asyncValue: (e, t) => this._asyncValue(e, t),
			externalBlocked: () => !this.externalAllowed && (this._noteBlocked(), !0),
			getSpillRange: (e) => {
				let t = c(e.sheet);
				return t ? this.spillRangeAt(t.id, e.r1, e.c1) : null;
			},
			getRangeValues: (e) => {
				let t = c(e.sheet);
				if (!t || t.kind === "chart") return [[V("#REF!")]];
				let n = `${t.id}|${e.r1},${e.c1},${e.r2},${e.c2}`, r = !this._iteration && this._rangeCache.get(n);
				if (r) return r;
				let i = this._readExtent(t, e), a = e.r2 >= 1048575 ? this.usedRange(t.id)?.r2 ?? -1 : i.r2, o = e.c2 >= 16383 ? this.usedRange(t.id)?.c2 ?? -1 : i.c2, s = Math.max(a, e.r1) - e.r1 + 1, l = Math.max(o, e.c1) - e.c1 + 1, u = this._ensureSpills(t), d, f = `${t.id}|${e.r1},${e.c1},${e.c2}`, p = this._rangeRuns.get(f), m = !this._iteration && p !== void 0 && p < e.r2 ? this._rangeCache.get(`${t.id}|${e.r1},${e.c1},${p},${e.c2}`) : void 0, h = m && m.length < s && m.length && m[0].length === l ? m : null;
				if (h && (s - h.length) * l <= Math.min(s * l, t.cells.size + u.cover.size)) {
					let n = Object.freeze(Array(l).fill(null));
					d = h.slice();
					for (let r = e.r1 + h.length; r < e.r1 + s; r++) {
						let i = n;
						for (let a = e.c1; a < e.c1 + l; a++) {
							let o = this._compute(t, r, a);
							o !== null && (i === n && (i = Array(l).fill(null)), i[a - e.c1] = o);
						}
						d.push(i);
					}
				} else if (s * l * 2 > t.cells.size + u.cover.size) {
					let n = Object.freeze(Array(l).fill(null));
					d = Array(s).fill(n);
					let r = (r, i) => {
						let { r: a, c: o } = P(r);
						a < e.r1 || a >= e.r1 + s || o < e.c1 || o >= e.c1 + l || (d[a - e.r1] === n && (d[a - e.r1] = Array(l).fill(null)), d[a - e.r1][o - e.c1] = i && i.f == null && i.v != null ? i.v : this._compute(t, a, o));
					};
					for (let [e, n] of t.cells) r(e, n);
					for (let e of u.cover.keys()) r(e);
					for (let t of u.fixed.cells({
						r1: e.r1,
						c1: e.c1,
						r2: e.r1 + s - 1,
						c2: e.c1 + l - 1
					})) r(t);
				} else {
					d = [];
					for (let n = e.r1; n < e.r1 + s; n++) {
						let r = [];
						for (let i = e.c1; i < e.c1 + l; i++) r.push(this._compute(t, n, i));
						d.push(r);
					}
				}
				let g = !1;
				for (let n of this._evaluating) {
					let r = n.indexOf("|");
					if (n.slice(0, r) !== t.id) continue;
					let i = n.indexOf(",", r), s = Number(n.slice(r + 1, i)), c = Number(n.slice(i + 1));
					if (s >= e.r1 && s <= Math.max(a, e.r1) && c >= e.c1 && c <= Math.max(o, e.c1)) {
						g = !0;
						break;
					}
				}
				return !g && !this._hasDeferredSpills && !this._unsettled.length && (this._keepRange(n, d), (p === void 0 || p < e.r2) && (this._rangeRuns.size >= Kh && this._rangeRuns.clear(), this._rangeRuns.set(f, e.r2))), d;
			}
		};
		return l.getRangeDisplay = (e) => {
			let t = c(e.sheet);
			return t ? l.getRangeValues(e).map((n, r) => n.map((n, i) => this.getDisplay(t.id, e.r1 + r, e.c1 + i, n))) : null;
		}, l;
	}
	_keepRange(e, t) {
		let n = qh(t);
		if (!(n > Gh)) {
			this._rangeCache.size || (this._rangeCacheCells = 0);
			for (let [e, t] of this._rangeCache) {
				if (this._rangeCacheCells + n <= Gh && this._rangeCache.size < 4e3) break;
				this._rangeCache.delete(e), this._rangeCacheCells -= qh(t);
			}
			this._rangeCache.set(e, t), this._rangeCacheCells += n;
		}
	}
	setAsyncProvider(e, t) {
		t ? this._asyncProviders.set(e, t) : this._asyncProviders.delete(e), this._asyncCache.clear(), this._invalidate(), this._emit("cells");
	}
	clearAsyncCache() {
		return this._asyncCache.size ? (this._asyncCache.clear(), this._invalidate(), this._emit("recalc"), !0) : !1;
	}
	setExternalAllowed(e) {
		this.externalAllowed !== !!e && (this.externalAllowed = !!e, this._externalBlocked = !1, this._asyncCache.clear(), this._invalidate(), this._announce("cells"));
	}
	_noteBlocked() {
		this._externalBlocked || (this._externalBlocked = !0, queueMicrotask(() => this._emit("external-blocked")));
	}
	_asyncValue(e, t) {
		if (!this.externalAllowed && Uh.has(e)) return this._noteBlocked(), V("#BLOCKED!");
		let n = this._asyncProviders.get(e);
		if (!n) return V("#N/A");
		let r = `${e}\u0000${t}`, i = this._asyncCache.get(r);
		if (i) return i.status === "done" ? i.value : i.status === "error" ? V("#N/A") : V("#BUSY!");
		let a = { status: "pending" };
		this._asyncCache.set(r, a);
		let o = () => this._asyncCache.get(r) === a;
		return Promise.resolve().then(() => n(t)).then((e) => {
			o() && (a.value = _g(e), a.status = "done");
		}, () => {
			o() && (a.status = "error");
		}).finally(() => {
			o() && (this._invalidate(), this._emit("recalc"));
		}), V("#BUSY!");
	}
	hasVolatileFormulas() {
		return this._volatile === null && (this._volatile = this._findVolatile()), this._volatile;
	}
	_findVolatile() {
		for (let e of this.sheets) {
			for (let t of e.cells.values()) if (t.f != null) try {
				if (li(this._cellAst(t))) return !0;
			} catch (e) {
				if (!(e instanceof RangeError)) throw e;
			}
			for (let t of e.rules) for (let e of Dn(t)) if (li(this._astOrNull(_r(t[e])))) return !0;
			for (let t of e.validations) if (t.type === "formula" && li(this._astOrNull(_r(t.source)))) return !0;
		}
		for (let e of this.names) if (!this.parseNamedRef(e.ref) && li(this._astOrNull(e.ref))) return !0;
		return !1;
	}
	refreshVolatile() {
		return this.calcMode === "manual" || !this.hasVolatileFormulas() ? !1 : (this.recalculate(), this._volatile = !0, !0);
	}
	recalculate() {
		this._invalidate(), this.calcPending = !1, this._emit("recalc");
	}
	_invalidateCells(e, t) {
		if ((t.r2 - t.r1 + 1) * (t.c2 - t.c1 + 1) <= 4096) for (let n = t.r1; n <= t.r2; n++) for (let r = t.c1; r <= t.c2; r++) this._cache.delete(`${e}|${n},${r}`);
		else for (let n of [...this._cache.keys()]) {
			let [r, i] = n.split("|");
			if (r !== String(e) || !i) continue;
			let [a, o] = i.split(",").map(Number);
			a >= t.r1 && a <= t.r2 && o >= t.c1 && o <= t.c2 && this._cache.delete(n);
		}
		for (let e of [
			this._rangeCache,
			this._rangeRuns,
			this._usedCache,
			this._cellBoundsCache,
			this._statsCache,
			this._spills,
			this._evaluating,
			this._cyclic,
			this._provisional
		]) e.clear();
		this._hasDeferredSpills = !1, this._spillComputed = [], this._blankKeys = null, this._nameIndex = null, this.calcPending = !0;
	}
	_structureLocked() {
		return this.structureProtected ? (this._emit("protected", null, { structure: !0 }), !0) : !1;
	}
	setStructureProtected(e) {
		this.structureProtected !== !!e && (this.structureProtected = !!e, this.dirty = !0, this.version++, this._announce("structure", null));
	}
	setExternalWorkbooks(e, t = "Edit links") {
		let n = this.externalWorkbooks, r = e?.books?.length ? ji(e) : null, i = (e) => {
			this.externalWorkbooks = e, this._changed("structure");
		};
		i(r), this._push({
			label: t,
			undo: () => i(n),
			redo: () => i(r)
		});
	}
	setLinkStartup(e) {
		let t = Hh.includes(e) ? e : "ask";
		t !== this.linkStartup && (this.linkStartup = t, this.dirty = !0, this.version++, this._announce("settings", null));
	}
	addWatches(e, t) {
		let n = this.watches.length;
		for (let { r: n, c: r } of t) {
			if (this.watches.length >= 500) break;
			this.watches.some((t) => t.sheetId === e && t.r === n && t.c === r) || this.watches.push({
				sheetId: e,
				r: n,
				c: r
			});
		}
		return this.watches.length !== n && (this.dirty = !0, this.version++, this._announce("watches", e)), this.watches.length - n;
	}
	removeWatches(e) {
		let t = new Set(e.map((e) => `${e.sheetId}|${e.r}|${e.c}`)), n = this.watches.filter((e) => !t.has(`${e.sheetId}|${e.r}|${e.c}`));
		n.length !== this.watches.length && (this.watches = n, this.dirty = !0, this.version++, this._announce("watches", null));
	}
	setIteration(e) {
		let t = Fd(e);
		JSON.stringify(t) !== JSON.stringify(this.iteration) && (this.iteration = t, this._iterationReady = !1, this.dirty = !0, this.version++, this._invalidate(), this._announce("calc", null));
	}
	setCalcMode(e) {
		let t = e === "manual" ? "manual" : "automatic";
		t !== this.calcMode && (this.calcMode = t, this.dirty = !0, this.version++, t === "automatic" && (this._invalidate(), this.calcPending = !1), this._announce("calc", null));
	}
	_dataTableValues(e, t, n, r, i) {
		if (this._dataTableDepth) return V("#CALC!");
		let a = e.cells.get(z(t, n))?.array || {
			rows: 1,
			cols: 1
		}, o = t - 1, s = n - 1, c = (t) => !t || !t.sheet || R(t.sheet, e.name);
		if (o < 0 || s < 0 || !c(r) || !c(i)) return V("#REF!");
		let l = (t, n) => vt(this._compute(e, t, n)), u = Array.from({ length: a.rows }, () => Array(a.cols).fill(0)), d = [];
		if (r && i) for (let e = 0; e < a.rows; e++) for (let c = 0; c < a.cols; c++) d.push({
			subs: [[r, l(o, n + c)], [i, l(t + e, s)]],
			cells: [[
				e,
				c,
				o,
				s
			]]
		});
		else if (i) for (let e = 0; e < a.rows; e++) d.push({
			subs: [[i, l(t + e, s)]],
			cells: Array.from({ length: a.cols }, (t, r) => [
				e,
				r,
				o,
				n + r
			])
		});
		else for (let e = 0; e < a.cols; e++) d.push({
			subs: [[r, l(o, n + e)]],
			cells: Array.from({ length: a.rows }, (n, r) => [
				r,
				e,
				t + r,
				s
			])
		});
		for (let t of d) this._withSubstitutes(e, t.subs, () => {
			for (let [n, r, i, a] of t.cells) {
				let t = this._compute(e, i, a);
				u[n][r] = kt(t) ? vt(t) : t ?? 0;
			}
		});
		return {
			range: !0,
			values: u
		};
	}
	_withSubstitutes(e, t, n) {
		let r = {};
		for (let e of i_) r[e] = this[e];
		let i = t.map(([t]) => [z(t.r1, t.c1), e.cells.get(z(t.r1, t.c1))]);
		this._dataTableDepth = (this._dataTableDepth || 0) + 1;
		try {
			for (let [n, r] of t) {
				let t = z(n.r1, n.c1), i = e.cells.get(t);
				e.cells.set(t, {
					v: r == null || r === "" ? null : r,
					f: null,
					...i?.s ? { s: i.s } : {}
				});
			}
			Object.assign(this, {
				_iterationReady: !1,
				_cache: /* @__PURE__ */ new Map(),
				_rangeCache: /* @__PURE__ */ new Map(),
				_rangeCacheCells: 0,
				_rangeRuns: /* @__PURE__ */ new Map(),
				_usedCache: /* @__PURE__ */ new Map(),
				_cellBoundsCache: /* @__PURE__ */ new Map(),
				_statsCache: /* @__PURE__ */ new Map(),
				_volatile: null,
				_spills: /* @__PURE__ */ new Map(),
				_spillBuilds: [],
				_hasDeferredSpills: !1,
				_spillComputed: [],
				_evaluating: /* @__PURE__ */ new Set(),
				_cyclic: /* @__PURE__ */ new Set(),
				_provisional: /* @__PURE__ */ new Map(),
				_blankProvisional: 0,
				_blankKeys: null,
				_unsettled: [],
				_tentative: [],
				_grown: /* @__PURE__ */ new Set()
			}), n();
		} finally {
			for (let [t, n] of i) n ? e.cells.set(t, n) : e.cells.delete(t);
			Object.assign(this, r), this._dataTableDepth--;
		}
	}
	_invalidate() {
		this._iterationReady = !1, this._nameIndex = null, this._cache.clear(), this._rangeCache.clear(), this._rangeRuns.clear(), this._usedCache.clear(), this._cellBoundsCache.clear(), this._statsCache.clear(), this._volatile = null, this._spills.clear(), this._hasDeferredSpills = !1, this._spillComputed = [], this._evaluating.clear(), this._cyclic.clear(), this._provisional.clear(), this._blankProvisional = 0, this._blankKeys = null, this._unsettled = [], this._tentative = [];
	}
	setCellStyles(t, n = "Cell styles") {
		let r = this.cellStyles, i = e(t);
		if (JSON.stringify(r) === JSON.stringify(i)) return !1;
		let a = (e) => {
			this.cellStyles = e, this._changed("view");
		};
		return a(i), this._push({
			label: n,
			undo: () => a(r),
			redo: () => a(i)
		}), !0;
	}
	canUndo() {
		return this._history.length > 0;
	}
	canRedo() {
		return this._future.length > 0;
	}
	undoLabel() {
		return this._history[this._history.length - 1]?.label ?? null;
	}
	redoLabel() {
		return this._future[this._future.length - 1]?.label ?? null;
	}
	undoLabels(e = 10) {
		return this._history.slice(-e).reverse().map((e) => e.label);
	}
	get historyTop() {
		return this._history.at(-1) ?? null;
	}
	historySince(e) {
		if (e == null) return this._history.slice();
		let t = this._history.lastIndexOf(e);
		return t < 0 ? null : this._history.slice(t + 1);
	}
	squashHistory(e, t) {
		let n = e == null ? 0 : this._history.lastIndexOf(e) + 1, r = this._history.slice(n);
		if (!r.length) return !1;
		this._history.splice(n);
		let i = {
			label: t,
			undo: () => {
				for (let e = r.length - 1; e >= 0; e--) r[e].undo();
			},
			redo: () => {
				for (let e of r) e.redo();
			},
			snapshotCells: r.reduce((e, t) => e + (t.snapshotCells || 0), 0)
		};
		return this._history.push(i), this._emit("history"), !0;
	}
	redoLabels(e = 10) {
		return this._future.slice(-e).reverse().map((e) => e.label);
	}
	undoSteps(e) {
		let t = 0;
		for (; t < e && this.undo();) t++;
		return t;
	}
	redoSteps(e) {
		let t = 0;
		for (; t < e && this.redo();) t++;
		return t;
	}
	undo() {
		let e = this._history.pop();
		return e ? (this._snapshotCells -= e.snapshotCells || 0, this._coalesce(() => e.undo()), this._future.push(e), Oh(this, "undo", e.label), this._emit("history"), !0) : !1;
	}
	redo() {
		let e = this._future.pop();
		return e ? (this._coalesce(() => e.redo()), this._history.push(e), Oh(this, "redo", e.label), this._snapshotCells += e.snapshotCells || 0, this._evictSnapshots(), this._emit("history"), !0) : !1;
	}
	clearHistory() {
		this._history = [], this._future = [], this._snapshotCells = 0;
	}
	markClean() {
		this.dirty = !1, this._emit("clean");
	}
	_push(e) {
		if (this._group) {
			this._group.push(e);
			return;
		}
		this._history.push(e), this._snapshotCells += e.snapshotCells || 0, this._evictSnapshots(), this._future = [], this._emit("history");
	}
	_evictSnapshots() {
		for (; this._history.length > zh || this._history.length > 1 && this._snapshotCells > this._snapshotBudget;) this._snapshotCells -= this._history.shift().snapshotCells || 0;
	}
	transaction(e, t) {
		if (this._group) return t();
		this._group = [];
		let n;
		try {
			n = this._coalesce(t);
		} finally {
			let t = this._group;
			this._group = null;
			let n = t.structural;
			n && (n.before = this._settle(n.capture), n.capture = null, n.entry.snapshotCells = n.before.cells);
			let r = t.length + (n ? n.steps - 1 : 0);
			if (n && (t = t.slice(0, t.indexOf(n.entry) + 1)), r === 1 && !n) this._push(t[0]);
			else if (t.length >= 1) {
				let i = {
					label: r === 1 ? t[0].label : e,
					undo: () => {
						n && !n.after && (n.after = this._snapshot(n.before.touched), i.snapshotCells += n.after.cells);
						for (let e = t.length - 1; e >= 0; e--) t[e].undo();
					},
					redo: () => {
						for (let e of t) e.redo();
					},
					snapshotCells: t.reduce((e, t) => e + (t.snapshotCells || 0), 0)
				};
				this._push(i);
			}
		}
		return n;
	}
	_structural(e, t) {
		if (Oh(this, "structure", e), this._group) {
			if (!this._group.structural) {
				let t = {
					capture: this._capture(),
					before: null,
					after: null,
					entry: null,
					steps: 0
				};
				t.entry = {
					label: e,
					undo: () => this._restore(t.before),
					redo: () => this._restore(t.after),
					snapshotCells: 0
				}, this._group.structural = t, this._group.push(t.entry);
			}
			this._group.structural.steps++;
			let n = t();
			return this._changed("structure"), n;
		}
		let n = this._capture(), r = {
			before: null,
			after: null
		}, i;
		try {
			i = t();
		} finally {
			r.before = this._settle(n);
		}
		this._changed("structure");
		let a = {
			label: e,
			undo: () => {
				r.after || (r.after = this._snapshot(r.before.touched), a.snapshotCells += r.after.cells), this._restore(r.before);
			},
			redo: () => this._restore(r.after),
			snapshotCells: r.before.cells
		};
		return this._push(a), i;
	}
	_restore(e) {
		let t = new Map(this.sheets.map((e) => [e.id, e])), n = [], r = [];
		for (let { id: i, name: a, hidden: o, veryHidden: s } of e.order) {
			let c = e.sheets.get(i), l = t.get(i);
			if (!c) {
				if (!l) continue;
				Object.assign(l, {
					name: a,
					hidden: o,
					veryHidden: s
				}), n.push(l);
				continue;
			}
			let u = Hg(c);
			Object.assign(u, {
				name: a,
				hidden: o,
				veryHidden: s
			}), G(u).length && (c.filterHidden ? u.filterHidden = new Set(c.filterHidden) : r.push(u)), l && (u.protected = l.protected, u.gridlines = l.gridlines, u.headers = l.headers, u.zeros = l.zeros, l.viewZoom == null ? delete u.viewZoom : u.viewZoom = l.viewZoom, l.viewMode ? u.viewMode = l.viewMode : delete u.viewMode, l.viewSelection ? u.viewSelection = Sr(l.viewSelection) : delete u.viewSelection, l.viewOrigin ? u.viewOrigin = Cr(l.viewOrigin) : delete u.viewOrigin, u.kind === "chart" && l.kind === "chart" && (u.zoomToFit = l.zoomToFit), l.reachedRows != null && (u.reachedRows = l.reachedRows, u.rows = Math.max(u.rows, l.reachedRows)), l.reachedCols != null && (u.reachedCols = l.reachedCols, u.cols = Math.max(u.cols, l.reachedCols)), this._carryAsts(l, u)), n.push(u);
		}
		this.sheets = n, this.nativePivots = e.nativePivots, this.dataModel = e.dataModel, this.externalWorkbooks = e.externalWorkbooks, this.names = e.names.map((e) => ({ ...e })), this.sheets.every((e) => e.hidden) && (this.sheets[0].hidden = !1), this.activeSheetId = this.sheets.some((t) => t.id === e.activeSheetId && !t.hidden) ? e.activeSheetId : this.sheets.find((e) => !e.hidden).id, this._invalidate();
		for (let e of r) this._applyFilter(e);
		this._changed("structure");
	}
	_carryAsts(e, t) {
		let n = null;
		for (let [r, i] of t.cells) {
			if (i.f == null) continue;
			let t = e.cells.get(r), a = t ? this._astByCell.get(t) : void 0;
			if (!a || a.f !== i.f) {
				if (!n) {
					n = /* @__PURE__ */ new Map();
					for (let t of e.cells.values()) {
						let e = this._astByCell.get(t);
						e && n.set(e.f, e);
					}
				}
				a = n.get(i.f);
			}
			a && this._astByCell.set(i, a);
		}
	}
	_changed(e, t = null, n = null) {
		if (e === "layout" || e === "structure") for (let e of t == null ? this.sheets : [this.sheet(t)]) e && vi(e);
		if (this.version++, this.dirty = !0, e === "cells" && this.calcMode === "manual" && t != null && n?.box ? this._invalidateCells(t, n.box) : e !== "view" && (this._invalidate(), (e !== "cells" || this.calcMode !== "manual") && (this.calcPending = !1)), t != null) for (let e of this._captures) e.announced.add(t);
		this._changeLog.push({
			version: this.version,
			type: e,
			sheetId: t,
			box: n?.box || null,
			formula: !!n?.formula
		}), this._changeLog.length > Vh * 2 && this._changeLog.splice(0, this._changeLog.length - Vh), this._announce(e, t);
	}
	changesSince(e) {
		let t = this._changeLog, n = this.version - e;
		return n === 0 ? [] : !(n > 0) || n > t.length || t[t.length - n].version !== e + 1 ? null : t.slice(t.length - n);
	}
	_announce(e, t = null, n = null) {
		if (this._pending) {
			this._pending.set(`${e}|${t ?? ""}`, {
				type: e,
				sheetId: t,
				extra: n
			});
			return;
		}
		this._emit(e, t, n);
	}
	_coalesce(e) {
		if (this._pending) return e();
		let t = /* @__PURE__ */ new Map();
		this._pending = t;
		try {
			return e();
		} finally {
			for (; t.size;) {
				let [e, { type: n, sheetId: r, extra: i }] = t.entries().next().value;
				t.delete(e), this._emit(n, r, i);
			}
			this._pending = null;
		}
	}
	_emit(e, t = null, n = null) {
		this.dispatchEvent(new CustomEvent("change", { detail: {
			type: e,
			sheetId: t,
			...n || {}
		} }));
	}
};
ph(o_);
//#endregion
//#region src/core/xlsx-external-visibility.js
var s_ = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", c_ = "urn:puter:spreadsheet:external-visibility:1", l_ = (e, t, n = s_) => l(e, t, n), u_ = (e, t) => El([
	e,
	t.name,
	t.cells,
	!!t.refreshError
]).signature;
function d_(e, t, n) {
	let r = l_(e, "extLst").flatMap((e) => l_(e, "ext")).filter((e) => e.getAttribute("uri") === c_).flatMap((e) => l_(e, "visibility", c_)).flatMap((e) => l_(e, "sheet", c_)), i = /* @__PURE__ */ new Map();
	for (let e of r) {
		let t = j(e.getAttribute("name"));
		i.set(t, i.has(t) ? null : e);
	}
	for (let e of n) {
		let n = i.get(e.name);
		if (!(!n || e.cells == null || n.getAttribute("signature") !== u_(t, e))) try {
			let t = Si(JSON.parse(n.textContent));
			t && (e.visibility = t);
		} catch {}
	}
}
function f_(e, t) {
	let n = l_(e, "extLst");
	for (let e of n) for (let t of l_(e, "ext")) t.getAttribute("uri") === c_ && e.removeChild(t);
	let r = t.sheets.filter((e) => e.visibility && e.cells != null).map((e) => W("v:sheet", {
		name: k(e.name),
		signature: u_(t.target, e)
	}, Gn(JSON.stringify(e.visibility)))).join("");
	if (r) {
		let t = n[0];
		t || (t = e.ownerDocument.createElementNS(s_, "extLst"), e.appendChild(t));
		let i = s(W("ext", {
			xmlns: s_,
			uri: c_
		}, W("v:visibility", { "xmlns:v": c_ }, r)));
		t.appendChild(e.ownerDocument.importNode(i, !0));
	}
	for (let t of l_(e, "extLst")) l_(t, "ext").length || e.removeChild(t);
}
//#endregion
//#region src/core/xlsx-external-workbooks.js
var p_ = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", m_ = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", h_ = "http://schemas.openxmlformats.org/package/2006/relationships", g_ = (e, t, n = p_) => l(e, t, n), __ = (e) => {
	throw Error(`Invalid XLSX external workbook: ${e}`);
}, v_ = (e, t, n = !1) => {
	let r = g_(e, t);
	return (r.length > 1 || n && !r.length) && __(t), r[0];
}, y_ = (e) => e.replace(/(^|\/)([^/]+)$/, "$1_rels/$2.rels"), b_ = (e) => ((!/^\d+$/.test(e || "") || !Number.isSafeInteger(Number(e))) && __("index"), Number(e));
function x_(e, t) {
	(!t || /[?#]|^[a-z][\w+.-]*:|^\/\//i.test(t)) && __("internal part target");
	let n = t.startsWith("/") ? [] : e.split("/").slice(0, -1);
	for (let e of t.split("/")) !e || e === "." || (e === ".." ? (n.length || __("part traversal"), n.pop()) : n.push(e));
	return n.join("/");
}
function S_(e) {
	let t = 0, n = 0, r = /* @__PURE__ */ new Map(), i = (n) => {
		if (r.has(n)) return r.get(n);
		let i = e.files?.[n]?.content;
		if (!i) return null;
		(i.length > 16777216 || (t += i.length) > 67108864) && __("part size");
		let a = s(new TextDecoder().decode(i));
		return r.set(n, a), a;
	}, a = e.Directory?.workbooks?.[0]?.replace(/^\//, "") || "xl/workbook.xml", o = i(a);
	if (!o) return null;
	let c = g_(v_(o, "externalReferences"), "externalReference");
	if (!c.length) return null;
	c.length > 1024 && __("link count");
	let l = (e, t, n, r = !1) => {
		let a = g_(i(y_(e)), "Relationship", h_).filter((e) => e.getAttribute("Id") === t), o = a[0];
		return (!t || a.length !== 1 || o.getAttribute("Type") !== `${m_}/${n}` || o.getAttribute("TargetMode") === "External" !== r || !o.getAttribute("Target")?.trim()) && __("relationship"), o.getAttribute("Target");
	}, d = (e, t) => {
		let n = /* @__PURE__ */ new Set();
		return g_(i(y_(e)), "Relationship", h_).flatMap((e) => {
			let r = e.getAttribute("Id");
			return (!r || n.has(r) || e.getAttribute("TargetMode") !== "External") && __("relationship"), n.add(r), r === t ? [] : [{
				id: r,
				type: e.getAttribute("Type"),
				target: e.getAttribute("Target")
			}];
		});
	};
	return ji({
		version: 1,
		books: c.map((e) => {
			let t = x_(a, l(a, e.getAttributeNS(m_, "id"), "externalLink")), r = i(t);
			(r?.namespaceURI !== p_ || r.localName !== "externalLink") && __("missing externalLink");
			let o = [
				"externalBook",
				"ddeLink",
				"oleLink"
			].flatMap((e) => g_(r, e));
			if (o.length !== 1 && __("link kind"), o[0].localName === "ddeLink") return g_(i(y_(t)), "Relationship", h_).length && __("DDE relationships"), {
				kind: "dde",
				xml: u(r),
				sheets: [],
				names: []
			};
			if (o[0].localName === "oleLink") return {
				kind: "ole",
				xml: u(r),
				target: l(t, o[0].getAttributeNS(m_, "id"), "oleObject", !0),
				relationships: d(t, o[0].getAttributeNS(m_, "id")),
				sheets: [],
				names: []
			};
			let s = v_(r, "externalBook", !0), c = l(t, s.getAttributeNS(m_, "id"), "externalLinkPath", !0), f = g_(v_(s, "sheetNames"), "sheetName").map((e) => ({
				name: j(e.getAttribute("val")),
				cells: null
			})), p = /* @__PURE__ */ new Set();
			for (let e of g_(v_(s, "sheetDataSet"), "sheetData")) {
				let t = b_(e.getAttribute("sheetId"));
				(!f[t] || p.has(t)) && __("sheet cache index"), p.add(t);
				let r = e.getAttribute("refreshError");
				r && ![
					"0",
					"1",
					"true",
					"false"
				].includes(r) && __("refreshError");
				let i = f[t];
				i.cells = {}, ["1", "true"].includes(r) && (i.refreshError = !0);
				let a = /* @__PURE__ */ new Set();
				for (let t of g_(e, "row")) {
					let e = b_(t.getAttribute("r"));
					(!e || e > 1048576 || a.has(e)) && __("row"), a.add(e);
					for (let r of g_(t, "cell")) {
						++n > 1048576 && __("cell count");
						let t = B(r.getAttribute("r") || "");
						(!t || t.kind !== "cell" || t.r1 !== e - 1) && __("cell reference");
						let a = `${t.r1},${t.c1}`;
						Object.hasOwn(i.cells, a) && __("duplicate cell");
						let o = v_(r, "v"), s = o?.textContent, c = r.getAttribute("t") || "n";
						[
							"n",
							"b",
							"str",
							"e"
						].includes(c) || __("unsupported cell type");
						let l = null;
						o && (c === "n" ? ((!s?.trim() || !Number.isFinite(Number(s))) && __("numeric value"), l = Number(s)) : c === "b" ? ([
							"0",
							"1",
							"true",
							"false"
						].includes(s) || __("boolean value"), l = ["1", "true"].includes(s)) : c === "str" ? l = j(s) : c === "e" ? l = { error: s } : __("unsupported cell type")), i.cells[a] = l;
					}
				}
			}
			return d_(r, c, f), {
				target: c,
				sheets: f,
				names: g_(v_(s, "definedNames"), "definedName").map((e) => ({
					name: j(e.getAttribute("name")),
					ref: j(e.getAttribute("refersTo") || ""),
					...e.hasAttribute("sheetId") ? { sheet: b_(e.getAttribute("sheetId")) } : {}
				})),
				relationships: d(t, s.getAttributeNS(m_, "id")),
				xml: u(r)
			};
		})
	});
}
function C_(e, t, { get: n, set: r, contentType: i }) {
	let a = ji(e);
	if (!a?.books.length) return t;
	let o = s(t), c = o.ownerDocument;
	g_(o, "externalReferences").length && __("duplicate external references");
	let l = c.createElementNS(p_, "externalReferences"), d = n("/xl/_rels/workbook.xml.rels"), f = 1, p = new Set(g_(s(d), "Relationship", h_).map((e) => e.getAttribute("Id"))), m = (e, t, n, i) => {
		let a = t.relationships || [], o = new Set(a.map((e) => e.id)), s = n.getAttributeNS(m_, "id") || "rId1", c = 1;
		for (; o.has(s);) s = `rIdWorkbook${c++}`;
		n.setAttributeNS(m_, "r:id", s);
		let l = [...a, {
			id: s,
			type: `${m_}/${i}`,
			target: t.target
		}];
		r(y_(e), `<Relationships xmlns="${h_}">${l.map((e) => W("Relationship", {
			Id: e.id,
			Type: e.type,
			Target: e.target,
			TargetMode: "External"
		})).join("")}</Relationships>`);
	};
	for (let [e, t] of a.books.entries()) {
		let n;
		do
			n = `rIdExternal${f++}`;
		while (p.has(n));
		p.add(n);
		let a = `/xl/externalLinks/externalLink${e + 1}.xml`, o = c.createElementNS(p_, "externalReference");
		if (o.setAttributeNS(m_, "r:id", n), l.appendChild(o), d = d.replace("</Relationships>", `${W("Relationship", {
			Id: n,
			Type: `${m_}/externalLink`,
			Target: `externalLinks/externalLink${e + 1}.xml`
		})}</Relationships>`), t.kind) {
			let e = s(t.xml);
			(e?.namespaceURI !== p_ || e.localName !== "externalLink") && __("link XML"), [
				"externalBook",
				"ddeLink",
				"oleLink"
			].flatMap((t) => g_(e, t)).length !== 1 && __("link kind");
			let n = v_(e, t.kind === "dde" ? "ddeLink" : "oleLink", !0);
			t.kind === "ole" && m(a, t, n, "oleObject"), r(a, u(e)), i(a, "application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml");
			continue;
		}
		let h = W("sheetNames", {}, t.sheets.map((e) => W("sheetName", { val: k(e.name) })).join("")), g = t.names.length ? W("definedNames", {}, t.names.map((e) => W("definedName", {
			name: k(e.name),
			refersTo: k(e.ref),
			sheetId: e.sheet
		})).join("")) : "", _ = t.sheets.flatMap((e, t) => {
			if (e.cells == null) return [];
			let n = /* @__PURE__ */ new Map();
			for (let [t, r] of Object.entries(e.cells)) {
				let [e, i] = t.split(",").map(Number);
				n.has(e) || n.set(e, []);
				let a = r == null || typeof r == "number" ? "n" : typeof r == "boolean" ? "b" : typeof r == "string" ? "str" : "e", o = typeof r == "string" ? k(r) : typeof r == "boolean" ? Number(r) : r?.error ?? r;
				n.get(e).push({
					c: i,
					xml: W("cell", {
						r: Se(e, i),
						t: a
					}, r == null ? "" : W("v", {}, Gn(o)))
				});
			}
			return [W("sheetData", {
				sheetId: t,
				refreshError: e.refreshError ? 1 : null
			}, [...n].sort((e, t) => e[0] - t[0]).map(([e, t]) => W("row", { r: e + 1 }, t.sort((e, t) => e.c - t.c).map((e) => e.xml).join(""))).join(""))];
		}).join(""), v = t.xml ? s(t.xml) : s(`<externalLink xmlns="${p_}" xmlns:r="${m_}"><externalBook r:id="rId1"/></externalLink>`);
		(v?.namespaceURI !== p_ || v.localName !== "externalLink" || [
			"externalBook",
			"ddeLink",
			"oleLink"
		].flatMap((e) => g_(v, e)).length !== 1) && __("link XML");
		let y = v_(v, "externalBook", !0);
		m(a, t, y, "externalLinkPath");
		for (let e of [
			"sheetNames",
			"definedNames",
			"sheetDataSet"
		]) for (let t of g_(y, e)) y.removeChild(t);
		let b = s(`<externalBook xmlns="${p_}">${h}${g}${_ ? W("sheetDataSet", {}, _) : ""}</externalBook>`), x = y.firstChild;
		for (let e of Array.from(b.childNodes)) y.insertBefore(v.ownerDocument.importNode(e, !0), x);
		f_(v, t), r(a, u(v)), i(a, "application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml");
	}
	let h = /* @__PURE__ */ new Set([
		"definedNames",
		"calcPr",
		"oleSize",
		"customWorkbookViews",
		"pivotCaches",
		"smartTagPr",
		"smartTagTypes",
		"webPublishing",
		"fileRecoveryPr",
		"webPublishObjects",
		"extLst"
	]), g = Array.from(o.childNodes).find((e) => e.nodeType === 1 && h.has(e.localName));
	return o.insertBefore(l, g || null), r("/xl/_rels/workbook.xml.rels", d), u(o);
}
//#endregion
//#region src/core/xlsx-sparklines.js
var w_ = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", T_ = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", E_ = "http://schemas.microsoft.com/office/excel/2006/main", D_ = "http://schemas.microsoft.com/office/spreadsheetml/2015/revision2", O_ = "{05C60535-1F16-4fd2-B633-F4F36F0B64E0}", k_ = (e) => {
	throw Error(`Invalid native sparkline ${e}`);
}, A_ = (e, t, n = T_) => l(e, t, n), j_ = (e, t, n = T_, r = !1) => {
	let i = A_(e, t, n);
	return (i.length > 1 || r && !i.length) && k_(t), i[0];
};
function M_(e) {
	if (!e || !e.includes("sparklineGroups")) return [];
	let t = 0, n = "", r = "", i = -1, a = "";
	for (let o of e.matchAll(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<!DOCTYPE\b|<!ENTITY\b|<\/?[^!?\s<>/](?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
		let s = o[0];
		if (/^<!DOCTYPE|^<!ENTITY/i.test(s)) throw Error("XML declarations are unsupported");
		if (s.startsWith("<!") || s.startsWith("<?")) continue;
		let c = s.startsWith("</"), l = /\/\s*>$/.test(s), u = /^<\/?([^\s/>]+)/.exec(s)[1];
		!c && t === 0 && (n = s, r = u), !c && t === 1 && u.split(":").at(-1) === "extLst" && (i = o.index), !c && !l && t++, c && t--, i >= 0 && t === 1 && (a += e.slice(i, o.index + s.length), i = -1);
	}
	if (!n || !a) return [];
	let o = s(`${n}${a}</${r}>`);
	return o.localName !== "worksheet" || o.namespaceURI !== w_ ? [] : ou(A_(o, "extLst", w_).flatMap((e) => A_(e, "ext", w_)).flatMap((e) => A_(e, "sparklineGroups")).flatMap((e) => A_(e, "sparklineGroup")).map((e) => {
		let t = {};
		for (let n of [
			...Xl,
			...Object.keys(Ql),
			"lineWeight",
			"manualMin",
			"manualMax"
		]) e.hasAttribute(n) && (t[n] = e.getAttribute(n));
		e.hasAttributeNS(D_, "uid") && (t.uid = e.getAttributeNS(D_, "uid"));
		for (let n of Zl) {
			let r = j_(e, n);
			r && (r.hasAttribute("auto") && k_("automatic color"), t[n] = Object.fromEntries([
				"rgb",
				"theme",
				"indexed",
				"tint"
			].filter((e) => r.hasAttribute(e)).map((e) => [e, r.getAttribute(e)])));
		}
		let n = j_(e, "f", E_);
		return n && (t.dateFormula = n.textContent), t.sparklines = A_(j_(e, "sparklines", T_, !0), "sparkline").map((e) => ({
			...j_(e, "f", E_) ? { formula: j_(e, "f", E_).textContent } : {},
			ref: j_(e, "sqref", E_, !0).textContent
		})), t;
	}));
}
function N_(e) {
	let t = ou(e);
	return t.length ? W("ext", {
		uri: O_,
		"xmlns:x14": T_,
		"xmlns:xm": E_,
		...t.some((e) => e.uid) ? { "xmlns:xr2": D_ } : {}
	}, W("x14:sparklineGroups", {}, t.map((e) => {
		let t = {};
		for (let n of Object.keys(Ql)) t[n] = e[n];
		for (let n of Xl) t[n] = Number(e[n]);
		for (let n of [
			"lineWeight",
			"manualMin",
			"manualMax"
		]) e[n] != null && (t[n] = e[n]);
		return e.uid && (t["xr2:uid"] = e.uid), W("x14:sparklineGroup", t, Zl.map((t) => e[t] ? W(`x14:${t}`, e[t]) : "").join("") + (e.dateFormula ? W("xm:f", {}, Gn(e.dateFormula)) : "") + W("x14:sparklines", {}, e.sparklines.map((e) => W("x14:sparkline", {}, (e.formula == null ? "" : W("xm:f", {}, Gn(e.formula))) + W("xm:sqref", {}, Gn(e.ref)))).join("")));
	}).join(""))) : "";
}
//#endregion
//#region src/core/xlsx-export-slicer-styles.js
var P_ = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", F_ = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", I_ = "{46F421CA-312F-682F-3DD2-61675219B42D}", L_ = "{EB79DEF2-80B8-43E5-95BD-54CBDDF9020C}", R_ = (e) => `FF${e.slice(1).toUpperCase()}`;
function z_(e, t = null) {
	let n = aa({ frame: { wholeTable: e } }).frame.wholeTable;
	if (!n) throw Error("Missing slicer paint");
	let r = "", i = "", a = "";
	for (let [e, t] of [
		["bold", "b"],
		["italic", "i"],
		["strike", "strike"]
	]) n[e] != null && (r += W(t, { val: +!!n[e] }));
	if (n.underline != null && (r += W("u", { val: n.underline })), n.size != null && (r += W("sz", { val: n.size })), r += Xn(n.color, t), n.font != null && (r += W("name", { val: Jn(n.font) })), n.gradient) {
		let { stops: e, ...t } = n.gradient;
		i = W("gradientFill", t, e.map((e) => W("stop", { position: e.position }, W("color", { rgb: R_(e.color) }))).join(""));
	} else n.bg != null && (i = n.bg === "transparent" ? W("patternFill", { patternType: "none" }) : W("patternFill", {}, Yn(n.bg, t, "bgColor")));
	for (let [e, t] of [
		["bl", "left"],
		["br", "right"],
		["bt", "top"],
		["bb", "bottom"],
		["bv", "vertical"],
		["bh", "horizontal"]
	]) {
		if (n[e] == null) continue;
		let r = n[`${e}Border`] || n;
		a += n[e] ? W(t, { style: r.bs || "thin" }, W("color", r.bc ? { rgb: R_(r.bc) } : { auto: 1 })) : W(t);
	}
	return W("dxf", { xmlns: P_ }, (r ? W("font", {}, r) : "") + (i ? W("fill", {}, i) : "") + (a ? W("border", {}, a) : ""));
}
function B_(e, t, n = null) {
	if (!t.length) return {
		xml: e,
		names: []
	};
	let r = t.map((e) => {
		if (e == null) throw Error("Missing slicer paint");
		return aa(e);
	}), i = s(e), a = i.ownerDocument;
	if (i.namespaceURI !== P_ || i.localName !== "styleSheet") throw Error("Invalid slicer styles part");
	let o = (e, t, n = P_) => l(e, t, n), c = (e, t, n = P_) => {
		let r = o(e, t, n);
		if (r.length > 1) throw Error(`Ambiguous slicer styles ${t}`);
		return r[0];
	}, d = (e, t = P_) => a.createElementNS(t, t === P_ ? e : `x14:${e}`), f = (e, t) => {
		let n = c(i, e);
		if (!n) {
			n = d(e);
			let r = Array.from(i.childNodes).find((e) => e.namespaceURI === P_ && t.includes(e.localName));
			i.insertBefore(n, r || null);
		}
		return n;
	}, p = f("dxfs", [
		"tableStyles",
		"colors",
		"extLst"
	]), m = f("tableStyles", ["colors", "extLst"]), h = f("extLst", []), g = (e, t) => {
		let n = o(h, "ext").filter((t) => t.getAttribute("uri")?.toUpperCase() === e);
		if (n.length > 1) throw Error(`Ambiguous slicer styles ${t} extension`);
		let r = n[0];
		r || (r = d("ext"), r.setAttribute("uri", e), h.appendChild(r));
		let i = c(r, t, F_);
		return i || (i = d(t, F_), r.appendChild(i)), i;
	}, _ = g(I_, "dxfs"), v = g(L_, "slicerStyles");
	v.hasAttribute("defaultSlicerStyle") || v.setAttribute("defaultSlicerStyle", "SlicerStyleLight1");
	let y = new Set([...o(m, "tableStyle"), ...o(v, "slicerStyle", F_)].map((e) => e.getAttribute("name").toLowerCase())), b = (e) => {
		let t = o(e, "dxf"), r = new Map(t.map((e, t) => [u(e), t]));
		return (i) => {
			let o = z_(i, n);
			if (!r.has(o)) {
				r.set(o, t.length);
				let n = a.importNode(s(o), !0);
				t.push(n), e.appendChild(n);
			}
			return e.setAttribute("count", String(t.length)), r.get(o);
		};
	}, x = b(p), S = b(_), C = /* @__PURE__ */ new Map(), w = 1, T = r.map((e) => {
		let t = JSON.stringify(e);
		if (C.has(t)) return C.get(t);
		let n;
		do
			n = `PuterSlicerStyle${w++}`;
		while (y.has(n.toLowerCase()));
		y.add(n.toLowerCase()), C.set(t, n);
		let r = d("tableStyle");
		for (let [t, i] of Object.entries({
			name: n,
			pivot: 0,
			table: 0,
			count: Object.keys(e.frame).length
		})) r.setAttribute(t, String(i));
		for (let [t, n] of Object.entries(e.frame)) {
			let e = d("tableStyleElement");
			e.setAttribute("type", t), e.setAttribute("dxfId", String(x(n))), r.appendChild(e);
		}
		m.appendChild(r);
		let i = d("slicerStyle", F_);
		i.setAttribute("name", n);
		let a = d("slicerStyleElements", F_);
		for (let [t, n] of Object.entries(e.items)) {
			let e = d("slicerStyleElement", F_);
			e.setAttribute("type", t), e.setAttribute("dxfId", String(S(n))), a.appendChild(e);
		}
		return a.childNodes.length && i.appendChild(a), v.appendChild(i), n;
	});
	for (let e of [p, _]) e.setAttribute("count", String(o(e, "dxf").length));
	return m.setAttribute("count", String(o(m, "tableStyle").length)), {
		xml: u(i),
		names: T
	};
}
//#endregion
//#region src/core/xlsx-export-slicers.js
var V_ = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", H_ = { enabled: !1 }, U_ = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", W_ = "http://schemas.microsoft.com/office/spreadsheetml/2010/11/main", G_ = "http://schemas.microsoft.com/office/spreadsheetml/2016/revision10", K_ = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", q_ = "http://schemas.microsoft.com/office/2007/relationships/", J_ = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>", Y_ = (e, t, n, r) => {
	let i = W("ext", { uri: n }, r), a = RegExp(`</extLst>(\\s*</${t}>)`);
	return a.test(e) ? e.replace(a, `${i}</extLst>$1`) : e.replace(`</${t}>`, `${W("extLst", {}, i)}</${t}>`);
}, X_ = (e, t, n) => {
	let r = 1;
	for (; RegExp(`\\bId=["']puterSlicer${r}["']`).test(e);) r++;
	let i = `puterSlicer${r}`;
	return {
		id: i,
		xml: e.replace("</Relationships>", W("Relationship", {
			Id: i,
			Type: q_ + t,
			Target: n
		}) + "</Relationships>")
	};
};
function Z_(e, t, n, r = []) {
	let i = new Set(r.map((e) => e.toUpperCase())), a = /* @__PURE__ */ new Map();
	for (let n of e) {
		let e = t(n);
		e && !i.has(e.toUpperCase()) && (a.set(n, e), i.add(e.toUpperCase()));
	}
	let o = 0;
	for (let t of e) if (!a.has(t)) {
		let e;
		do
			e = `${n}${++o}`;
		while (i.has(e.toUpperCase()));
		a.set(t, e), i.add(e.toUpperCase());
	}
	return a;
}
function Q_(e) {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = [], i = [];
	for (let t of e.sheets) if (t.kind !== "chart") for (let e of t.tables) n.set(e, n.size + 1);
	for (let t of e.sheets) for (let a of t.charts) if (a.type === "slicer") {
		if (t.kind === "chart") throw Error("Slicers require a worksheet owner");
		if (!a.paint) throw Error("Cannot export slicer without a supported style");
		if (a.pivotCache != null) {
			H_.enabled && i.push({
				control: a,
				sheet: t
			});
			continue;
		}
		let o = xa(e, a);
		if (!o || !n.has(o.table)) throw Error("Cannot export slicer with a missing table column");
		let s = a.nativeCacheName;
		if (s && (s !== s.trim() || e.validateName(s, s, { allowTableName: !0 }))) throw Error("Invalid slicer cache name");
		let c = n.get(o.table), l = o.col - o.table.range.c1 + 1, u = {
			sortOrder: a.sortOrder,
			customListSort: Number(a.customListSort),
			crossFilter: a.crossFilter,
			hideItemsWithNoData: a.hideItemsWithNoData === !0
		};
		r.push({
			control: a,
			sheet: t,
			preferred: s,
			key: JSON.stringify([
				c,
				l,
				u
			]),
			binding: {
				tableId: c,
				column: l,
				...u,
				sourceName: e.tableColumns(o.sheetId, o.table)[l - 1]
			}
		});
	}
	let a = [], o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), u = (e) => {
		let t = { ...e.binding };
		return a.push(t), l.set(t, e.preferred), c.has(e.key) || c.set(e.key, t), t;
	}, d = (e) => JSON.stringify([e.key, e.preferred.toUpperCase()]);
	for (let e of r) e.preferred && !o.has(d(e)) && o.set(d(e), u(e));
	for (let e of r) {
		let n = e.preferred ? o.get(d(e)) : c.get(e.key) || u(e);
		t.set(e.control, {
			cache: n,
			sheet: e.sheet
		});
	}
	for (let t of H_.enabled ? Nt(e.nativePivots?.slicers, e.nativePivots, e.sheets) : []) {
		if (t.name !== t.name.trim() || e.validateName(t.name, t.name, { allowTableName: !0 })) throw Error("Invalid slicer cache name");
		let n = { ...t };
		a.push(n), l.set(n, t.name);
	}
	let f = new Map(a.filter((e) => e.kind === "pivot").map((e) => [L(e.name), e]));
	for (let { control: e, sheet: n } of i) {
		let r = f.get(L(e.pivotCache));
		if (!r) throw Error("Cannot export slicer with a missing pivot cache");
		t.set(e, {
			cache: r,
			sheet: n
		});
	}
	let p = new Set([...l.values()].filter(Boolean).map((e) => e.toUpperCase())), m = Z_(a, (e) => l.get(e), "PuterSlicerCache", [...e.names.filter((e) => e.sheet || e.ref !== "#N/A" || !p.has(e.name.toUpperCase())).map((e) => e.name), ...[...n.keys()].map((e) => e.name)]);
	for (let e of a) e.name = m.get(e);
	let h = /* @__PURE__ */ new Set();
	for (let e of a) if (e.kind === "pivot") {
		let t = s(e.xml).getAttributeNS(G_, "uid");
		if (!t) continue;
		if (!/^\{[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}\}$/i.test(t) || h.has(t.toUpperCase())) throw Error("Invalid or duplicate slicer cache UID");
		e.uid = t, h.add(t.toUpperCase());
	}
	if (h.size) {
		for (let e of a) if (!e.uid) {
			let t;
			do
				t = `{${crypto.randomUUID().toUpperCase()}}`;
			while (h.has(t));
			e.uid = t, h.add(t);
		}
	}
	let g = [...t.keys()], _ = Z_(g, (e) => e.nativeName, "PuterSlicer");
	for (let e of g) t.get(e).name = _.get(e);
	return {
		records: t,
		caches: a
	};
}
function $_(e, t, { get: n, set: r, contentType: i }) {
	if (!t.caches.length) return;
	let a = [...t.records.keys()], o = B_(n("/xl/styles.xml"), a.map((e) => e.paint), e.colorPalette);
	r("/xl/styles.xml", o.xml);
	let s = new Map(a.map((e, t) => [e, o.names[t]])), c = /* @__PURE__ */ new Map();
	for (let e of a) {
		let n = t.records.get(e).sheet;
		c.has(n) || c.set(n, []), c.get(n).push(e);
	}
	let l = n("/xl/_rels/workbook.xml.rels"), u = {
		table: "",
		pivot: ""
	};
	for (let [e, n] of t.caches.entries()) {
		let t = `/xl/slicerCaches/slicerCache${e + 1}.xml`, { name: a, sourceName: o, hideItemsWithNoData: s, uid: c, ...d } = n;
		r(t, J_ + (n.kind === "pivot" ? Zt(n, a, c) : W("x14:slicerCacheDefinition", {
			"xmlns:x14": U_,
			"xmlns:x15": W_,
			"xmlns:x": V_,
			...c ? {
				"xmlns:xr10": G_,
				"xr10:uid": c,
				"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
				"mc:Ignorable": "xr10"
			} : {},
			name: k(a),
			sourceName: k(o)
		}, W("x14:extLst", {}, W("x:ext", { uri: "{2F2917AC-EB37-4324-AD4E-5DD8C200BD13}" }, W("x15:tableSlicerCache", d)) + (s ? W("x:ext", { uri: "{470722E0-AACD-4C17-9CDC-17EF765DBC7E}" }, W("x15:slicerCacheHideItemsWithNoData")) : ""))))), i(t, "application/vnd.ms-excel.slicerCache+xml");
		let f = X_(l, "slicerCache", `slicerCaches/slicerCache${e + 1}.xml`);
		l = f.xml, u[n.kind === "pivot" ? "pivot" : "table"] += W("x14:slicerCache", { "r:id": f.id });
	}
	r("/xl/_rels/workbook.xml.rels", l);
	let d = new Set(e.names.filter((e) => !e.sheet && e.ref === "#N/A").map((e) => e.name.toUpperCase())), f = t.caches.filter((e) => !d.has(e.name.toUpperCase())).map((e) => W("definedName", { name: k(e.name) }, "#N/A")).join(""), p = n("/xl/workbook.xml");
	f && (p = p.includes("</definedNames>") ? p.replace("</definedNames>", `${f}</definedNames>`) : p.replace(/<(?:calcPr|oleSize|customWorkbookViews|pivotCaches|smartTagPr|smartTagTypes|webPublishing|fileRecoveryPr|webPublishObjects|extLst)\b|<\/workbook>/, (e) => W("definedNames", {}, f) + e)), u.table && (p = Y_(p, "workbook", "{46BE6895-7355-4a93-B00E-2C351335B9C9}", W("x15:slicerCaches", {
		"xmlns:x15": W_,
		"xmlns:x14": U_,
		"xmlns:r": K_
	}, u.table))), u.pivot && (p = Y_(p, "workbook", "{BBE1A952-AA13-448E-AADC-164F8A28A991}", W("x14:slicerCaches", {
		"xmlns:x14": U_,
		"xmlns:r": K_
	}, u.pivot))), r("/xl/workbook.xml", p);
	for (let [a, o] of e.sheets.entries()) for (let e of [!1, !0]) {
		let l = (c.get(o) || []).filter((t) => t.pivotCache != null === e);
		if (!l.length) continue;
		let u = `slicer${a + 1}${e ? "Pivot" : ""}.xml`, d = `/xl/slicers/${u}`;
		r(d, J_ + W("x14:slicers", { "xmlns:x14": U_ }, l.map((e) => W("x14:slicer", {
			name: k(t.records.get(e).name),
			cache: k(t.records.get(e).cache.name),
			caption: e.title ? k(e.title) : null,
			startItem: e.startItem,
			columnCount: e.columnCount,
			showCaption: Number(e.showCaption),
			style: k(s.get(e)),
			lockedPosition: Number(e.lockedPosition),
			rowHeight: e.rowHeight
		})).join(""))), i(d, "application/vnd.ms-excel.slicer+xml");
		let f = `/xl/worksheets/_rels/sheet${a + 1}.xml.rels`, p = X_(n(f), "slicer", `../slicers/${u}`);
		r(f, p.xml);
		let m = `/xl/worksheets/sheet${a + 1}.xml`;
		r(m, Y_(n(m), "worksheet", e ? "{A8765BA9-456A-4dab-B4F3-ACF838C121DE}" : "{3A4CF648-6AED-40f4-86FF-DC5316D8AED3}", W("x14:slicerList", {
			"xmlns:x14": U_,
			"xmlns:r": K_
		}, W("x14:slicer", { "r:id": p.id }))));
	}
}
function ev(e, t, n) {
	let r = "http://schemas.microsoft.com/office/drawing/2010/slicer", i = e.pivotCache != null, a = W("xdr:cNvPr", {
		id: t,
		name: n,
		descr: e.description || null,
		hidden: e.hidden ? 1 : null
	}), o = W("xdr:graphicFrame", { macro: "" }, W("xdr:nvGraphicFramePr", {}, a + W("xdr:cNvGraphicFramePr")) + W("xdr:xfrm", {}, W("a:off", {
		x: 0,
		y: 0
	}) + W("a:ext", {
		cx: 0,
		cy: 0
	})) + W("a:graphic", {}, W("a:graphicData", { uri: r }, W("sle:slicer", {
		"xmlns:sle": r,
		name: n
	})))), s = W("xdr:sp", {}, W("xdr:nvSpPr", {}, a + W("xdr:cNvSpPr", { txBox: 1 })) + W("xdr:spPr", {}, W("a:prstGeom", { prst: "rect" }, W("a:avLst"))) + W("xdr:txBody", {}, W("a:bodyPr") + W("a:lstStyle") + W("a:p", {}, W("a:r", {}, W("a:t", {}, `This workbook contains a ${i ? "pivot" : "table"} slicer. Use an application that supports ${i ? "pivot" : "table"} slicers to filter it.`)))));
	return W("mc:AlternateContent", {
		"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
		...i ? { "xmlns:a14": "http://schemas.microsoft.com/office/drawing/2010/main" } : { "xmlns:sle15": "http://schemas.microsoft.com/office/drawing/2012/slicer" }
	}, W("mc:Choice", { Requires: i ? "a14" : "sle15" }, o) + W("mc:Fallback", {}, s));
}
//#endregion
//#region src/core/xlsx-ignored-errors.js
var tv = (e, t) => {
	let n = e.match(RegExp(`\\s${t}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`));
	return n ? g(n[1] ?? n[2]) : null;
};
function nv(e) {
	let t = (e || "").replace(/<!--[\s\S]*?-->|<(?:\w+:)?(?:sheetData|customSheetViews)\b[\s\S]*?<\/(?:\w+:)?(?:sheetData|customSheetViews)\s*>/g, ""), n = [];
	for (let e of t.matchAll(/<(?:\w+:)?ignoredErrors\b[^>]*>([\s\S]*?)<\/(?:\w+:)?ignoredErrors\s*>/g)) for (let [, t, r = ""] of e[1].matchAll(/<(?:\w+:)?ignoredError\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?ignoredError\s*>)/g)) {
		let e = Cd.filter((e) => ["1", "true"].includes(tv(` ${t}`, e)?.trim()));
		if (!e.length) continue;
		let i = tv(` ${t}`, "sqref") ?? g(r.match(/<(?:\w+:)?sqref\b[^>]*>([\s\S]*?)<\/(?:\w+:)?sqref\s*>/)?.[1]) ?? "";
		for (let t of i.trim().split(/\s+/)) {
			let r = B(t);
			!r || r.sheet || r.sheetEnd || r.spill || ![
				"cell",
				"range",
				"rows",
				"cols"
			].includes(r.kind) || n.push({
				range: {
					r1: r.r1,
					c1: r.c1,
					r2: r.r2,
					c2: r.c2
				},
				keys: e
			});
		}
	}
	return wd(n);
}
function rv(e, t) {
	e = e.replace(/<ignoredErrors\b[^>]*(?:\/>|>[\s\S]*?<\/ignoredErrors>)/g, "");
	let n = wd(t).map((e) => W("ignoredError", {
		sqref: Te(e.range),
		...Object.fromEntries(e.keys.map((e) => [e, 1]))
	})).join("");
	return n ? e.replace(/<(?:smartTags|drawing|legacyDrawing|legacyDrawingHF|picture|oleObjects|controls|webPublishItems|tableParts|extLst)\b|<\/worksheet>/, (e) => W("ignoredErrors", {}, n) + e) : e;
}
//#endregion
//#region src/core/xlsx-rich-text.js
var iv = (e, t) => o(e, t)[0], av = [
	["bold", "b"],
	["italic", "i"],
	["strike", "strike"],
	["condense", "condense"],
	["extend", "extend"],
	["outline", "outline"],
	["shadow", "shadow"]
], ov = (e) => g(e.replace(/\r\n?/g, "\n")).replace(/_x([\da-f]{4})_/gi, (e, t) => String.fromCharCode(parseInt(t, 16))), sv = (e) => Gn(e.replace(/_x[\da-f]{4}_/gi, (e) => "_x005F_" + e.slice(1)).replace(/[\u0000-\u0008\u000b-\u001f\ud800-\udfff\ufffe\uffff]/g, (e) => `_x${e.charCodeAt(0).toString(16).padStart(4, "0").toUpperCase()}_`));
function cv(e, t, n, i = null) {
	return typeof e != "string" || typeof t != "string" ? null : Od(o(e.replace(/<!--[^]*?-->/g, ""), "r").map((e) => {
		let t = iv(e, "rPr"), a = /<(?:\w+:)?(?:rFont|b|i|strike|outline|shadow|condense|extend|sz|color|u|vertAlign|scheme|family|charset)\b/.test(t || "") ? t : null, o = {};
		for (let [e, t] of av) {
			let n = iv(a, t);
			a && (o[e] = !!n && !["0", "false"].includes(m(n, "val")));
		}
		let s = r(m(iv(a, "rFont"), "val") ?? (a ? i?.name : null), m(iv(a, "scheme"), "val"), n?.fontTheme);
		s && (o.font = ut(s, { literal: !0 }));
		let c = m(iv(a, "sz"), "val") ?? (a ? i?.sz : null);
		c != null && (o.size = Number(c) * 4 / 3);
		let l = iv(a, "u");
		a && (o.underline = l ? m(l, "val") || "single" : !1);
		let u = iv(a, "color");
		a && (o.color = p(u, n, !0));
		for (let e of ["vertAlign", "scheme"]) {
			let t = m(iv(a, e), "val");
			a && (o[e] = e === "scheme" ? ["major", "minor"].includes(t) ? t : "none" : t ?? "baseline");
		}
		for (let e of ["family", "charset"]) {
			let t = m(iv(a, e), "val");
			t != null && (o[e] = Number(t));
		}
		let d = iv(e, "t");
		return {
			text: d && !/\/>$/.test(d) ? ov(d.slice(d.indexOf(">") + 1).replace(/<\/(?:\w+:)?t\s*>$/, "")) : "",
			s: o
		};
	}), t);
}
function lv(e, t, n = null, r = null) {
	return e.map(({ text: e, s: i = {} }) => {
		let a = n && Object.keys(i).length ? {
			...Dd(n),
			...i
		} : i, o = "";
		for (let [e, t] of av) typeof a[e] == "boolean" && (o += W(t, { val: Number(a[e]) }));
		a.underline != null && (o += W("u", { val: a.underline === !0 ? "single" : a.underline === !1 ? "none" : a.underline })), a.vertAlign && (o += W("vertAlign", { val: a.vertAlign })), a.size && (o += W("sz", { val: a.size * 3 / 4 })), a.color && (o += Xn(a.color, t)), a.font && (o += W("rFont", { val: Jn(a.font) }));
		for (let e of ["family", "charset"]) a[e] != null && (o += W(e, { val: a[e] }));
		let s = _e(Jn(a.font), a.scheme, r);
		return s && (o += W("scheme", { val: s })), W("r", {}, (o ? W("rPr", {}, o) : "") + W("t", { "xml:space": "preserve" }, sv(e)));
	}).join("");
}
function uv(e, t, n, r, i = null) {
	return e.replace(/<c\b([^>]*)>([^]*?)<\/c>/g, (e, a, o) => {
		let s = t[m(`<c${a}>`, "r")], c = s?.t === "s" && !s.f && Od(s.richText, s.v);
		if (!c) return e;
		let l = a.replace(/\s+t="[^"]*"/, "") + " t=\"inlineStr\"", u = {
			...O(r),
			...s.s
		};
		return `<c${l}>${o.replace(/<v\b[^>]*>[^]*?<\/v>|<is\b[^>]*>[^]*?<\/is>/g, "")}<is>${lv(c, n, u, i)}</is></c>`;
	});
}
//#endregion
//#region src/core/xlsx-metadata-codec.js
var dv = "style-index-v1", fv = (e) => typeof e == "object" && !!e && !Array.isArray(e), pv = [
	["styles", /^\d+,\d+$/],
	["colStyles", /^\d+$/],
	["rowStyles", /^\d+$/]
];
function mv(e) {
	if (!fv(e)) return e;
	let t = [], n = Object.create(null), r = /* @__PURE__ */ new Map(), i = 2, a = 0;
	for (let [o, s] of Object.entries(e)) {
		if (!fv(s)) return e;
		let c = JSON.stringify(s);
		i += JSON.stringify(o).length + 1 + c.length + Number(a++ > 0);
		let l = r.get(c);
		l ?? (l = t.length, r.set(c, l), t.push(s)), n[o] = l;
	}
	let o = {
		encoding: dv,
		values: t,
		cells: n
	};
	return JSON.stringify(o).length < i ? o : e;
}
function hv(e) {
	if (!fv(e?.sheets)) return JSON.stringify(e);
	let t = Object.fromEntries(Object.entries(e.sheets).map(([e, t]) => {
		if (!fv(t)) return [e, t];
		let n = { ...t };
		for (let [e] of pv) Object.hasOwn(t, e) && (n[e] = mv(t[e]));
		return [e, n];
	}));
	return JSON.stringify({
		...e,
		sheets: t
	});
}
function gv(e) {
	let t = [e];
	for (; t.length;) {
		let e = t.pop();
		if (!(!e || typeof e != "object" || Object.isFrozen(e))) {
			Object.freeze(e);
			for (let n of Object.values(e)) n && typeof n == "object" && t.push(n);
		}
	}
	return e;
}
function _v(e) {
	let t = JSON.parse(e);
	for (let e of Object.values(fv(t?.sheets) ? t.sheets : {})) for (let [t, n] of pv) {
		let r = e?.[t];
		if (r?.encoding !== dv) continue;
		let i = Object.create(null), a = Array.isArray(r.values) ? r.values.map((e) => fv(e) ? gv(e) : null) : [];
		for (let [e, t] of Object.entries(fv(r.cells) ? r.cells : {})) !n.test(e) || !Number.isInteger(t) || t < 0 || t >= a.length || a[t] == null || (i[e] = a[t]);
		e[t] = i;
	}
	return t;
}
//#endregion
//#region src/core/xlsx-threaded-comments.js
var vv = "http://schemas.microsoft.com/office/spreadsheetml/2018/threadedcomments", yv = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", bv = "http://schemas.openxmlformats.org/package/2006/relationships", xv = "http://schemas.microsoft.com/office/2017/10/relationships/threadedComment", Sv = "http://schemas.microsoft.com/office/2017/10/relationships/person", Cv = "application/vnd.ms-excel.threadedcomments+xml", wv = "application/vnd.ms-excel.person+xml", Tv = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n", Ev = (e) => Gn(String(e).replace(/_(?=x[\da-f]{4}_)/gi, "_x005F_").replace(/[\u0000-\u0008\u000b-\u001f￾￿]/g, (e) => `_x${e.charCodeAt(0).toString(16).padStart(4, "0").toUpperCase()}_`));
function Dv(e) {
	if (!e) return null;
	let t = new Date(e);
	return Number.isFinite(t.getTime()) ? t.toISOString().replace(/(\.\d{2})\d*Z$/, "$1") : null;
}
function Ov() {
	let e = /* @__PURE__ */ new Map();
	return {
		idForMention(e) {
			return this.idFor({
				author: e.name,
				userId: e.email || e.user || e.name,
				providerId: "None"
			});
		},
		idFor(t) {
			let n = t.userId || t.author, r = t.providerId || "None", i = JSON.stringify([
				t.author,
				n,
				r
			]);
			return e.has(i) || e.set(i, {
				id: ef(),
				displayName: t.author,
				userId: n,
				providerId: r
			}), e.get(i).id;
		},
		get size() {
			return e.size;
		},
		xml() {
			return Tv + W("personList", {
				xmlns: vv,
				"xmlns:x": yv
			}, [...e.values()].map((e) => W("person", {
				displayName: e.displayName,
				id: e.id,
				userId: e.userId,
				providerId: e.providerId
			})).join(""));
		}
	};
}
function kv(e, t) {
	let n = [...e].map(([e, t]) => ({
		...P(e),
		thread: t
	})).sort((e, t) => e.r - t.r || e.c - t.c), r = "";
	for (let { r: e, c: i, thread: a } of n) {
		let n = Se(e, i), o = a.items[0].id;
		a.items.forEach((e, i) => {
			r += W("threadedComment", {
				ref: n,
				dT: Dv(e.time),
				personId: t.idFor(e),
				id: e.id,
				...i ? { parentId: o } : { done: a.done ? 1 : null }
			}, W("text", {}, Ev(e.text)) + Av(e, t));
		});
	}
	return Tv + W("ThreadedComments", {
		xmlns: vv,
		"xmlns:x": yv
	}, r);
}
function Av(e, t) {
	return e.mentions?.length ? W("mentions", {}, e.mentions.map((e) => W("mention", {
		mentionpersonId: t.idForMention(e),
		mentionId: e.id,
		startIndex: e.start,
		length: e.length
	})).join("")) : "";
}
var jv = (e) => e || `${Tv}<Relationships xmlns="${bv}"></Relationships>`, Mv = (e, t) => jv(e).replace("</Relationships>", `${W("Relationship", t)}</Relationships>`);
function Nv(e, t, n, { get: r, set: i, contentType: a }) {
	if (!e.comments?.size) return;
	let o = `/xl/threadedComments/threadedComment${t}.xml`;
	i(o, kv(e.comments, n)), a(o, Cv);
	let s = `/xl/worksheets/_rels/sheet${t}.xml.rels`, c = r(s);
	i(s, Mv(c, {
		Id: "puterThreadedComments",
		Type: xv,
		Target: `../threadedComments/threadedComment${t}.xml`
	}));
	let l = [...(c || "").matchAll(/<Relationship\b[^>]*>/g)].map((e) => e[0]).find((e) => /\/relationships\/comments"/.test(e)), u = l && m(l, "Target");
	if (u) {
		let e = `/${Vv(`xl/worksheets/sheet${t}.xml`, u)}`, n = r(e);
		n && i(e, Iv(n));
	}
}
var Pv = "http://schemas.microsoft.com/office/spreadsheetml/2014/revision", Fv = "http://schemas.openxmlformats.org/markup-compatibility/2006";
function Iv(e) {
	let t = [...(e.match(/<authors>([\s\S]*?)<\/authors>/)?.[1] || "").matchAll(/<author>([\s\S]*?)<\/author>/g)].map((e) => e[1]), n = !1, r = e.replace(/<comment\b([^>]*)>/g, (e, r) => {
		let i = /^tc=(\{[0-9A-Fa-f-]{36}\})$/.exec(t[Number(m(e, "authorId"))] || "")?.[1];
		return !i || /\bxr:uid=/.test(r) ? e : (n = !0, `<comment${r} shapeId="0" xr:uid="${i}">`);
	});
	return n ? r.replace(/<comments\b([^>]*)>/, (e, t) => /xmlns:xr=/.test(t) ? e : `<comments${t} xmlns:mc="${Fv}" mc:Ignorable="xr" xmlns:xr="${Pv}">`) : e;
}
function Lv(e, { get: t, set: n, contentType: r }) {
	e.size && (n("/xl/persons/person.xml", e.xml()), r("/xl/persons/person.xml", wv), n("/xl/_rels/workbook.xml.rels", Mv(t("/xl/_rels/workbook.xml.rels"), {
		Id: "puterPersons",
		Type: Sv,
		Target: "persons/person.xml"
	})));
}
var Rv = (e) => e.replace(/<!--[\s\S]*?-->/g, "").replace(/<\?[\s\S]*?\?>/g, "");
function zv(e) {
	let t = "", n = e.split(/(<!\[CDATA\[[\s\S]*?\]\]>)/);
	for (let e of n) e.startsWith("<![CDATA[") ? t += e.slice(9, -3) : t += g(Rv(e).replace(/<[^>]*>/g, ""));
	return j(t.replace(/\r\n?/g, "\n"));
}
function Bv(e) {
	let t = e?.files || {};
	return {
		files: t,
		text: (e) => {
			let n = t[e.replace(/^\//, "")];
			return n?.content ? new TextDecoder().decode(n.content) : null;
		}
	};
}
function Vv(e, t) {
	if (t.startsWith("/")) return t.slice(1);
	let n = e.split("/").slice(0, -1);
	for (let e of t.split("/")) e === ".." ? n.pop() : e && e !== "." && n.push(e);
	return n.join("/");
}
function Hv(e, t) {
	let n = e(t.replace(/([^/]+)$/, "_rels/$1.rels"));
	return n ? [...Rv(n).matchAll(/<(?:\w+:)?Relationship\b[^>]*>/g)].map((e) => ({
		id: m(e[0], "Id"),
		type: m(e[0], "Type") || "",
		target: m(e[0], "Target") || "",
		external: m(e[0], "TargetMode") === "External"
	})).filter((e) => !e.external && e.target) : [];
}
function Uv(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of Rv(e || "").matchAll(/<(?:\w+:)?person\b[^>]*>/g)) {
		let e = m(n[0], "id");
		if (!e) continue;
		let r = j(m(n[0], "displayName") || "").replace(/[\t\n\r]/g, " ");
		t.set(e.toUpperCase(), {
			name: r,
			userId: j(m(n[0], "userId") || ""),
			providerId: m(n[0], "providerId") || ""
		});
	}
	return t;
}
var Wv = /[^\s@:<>()",;\\[\]]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/;
function Gv(e, t) {
	let n = /<(?:\w+:)?mentions\b[^>]*>([\s\S]*?)<\/(?:\w+:)?mentions>/.exec(e);
	if (!n) return [];
	let r = [];
	for (let e of n[1].matchAll(/<(?:\w+:)?mention\b[^>]*>/g)) {
		let n = t.get((m(e[0], "mentionpersonId") || "").toUpperCase()), i = Number(m(e[0], "startIndex")), a = Number(m(e[0], "length"));
		if (!Number.isInteger(i) || !Number.isInteger(a)) continue;
		let o = n?.userId || "", s = Wv.exec(o)?.[0], c = {
			id: (m(e[0], "mentionId") || "").toUpperCase(),
			name: n?.name || "",
			start: i,
			length: a
		};
		s ? c.email = s.toLowerCase() : (!n?.providerId || n.providerId === "None") && /^[A-Za-z0-9_][A-Za-z0-9_.-]{0,63}$/.test(o) && (c.user = o), r.push(c);
	}
	return r;
}
function Kv(e, t = /* @__PURE__ */ new Map()) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = [];
	for (let n of Rv(e || "").matchAll(/<(?:\w+:)?threadedComment\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?threadedComment>)/g)) {
		let e = `<x ${n[1]}>`, r = n[2] || "", a = (m(e, "ref") || "").toUpperCase(), o = (m(e, "id") || "").toUpperCase(), s = (m(e, "parentId") || "").toUpperCase(), c = /^([A-Z]{1,3})([1-9]\d{0,6})$/.exec(a), l = r.match(/<(?:\w+:)?text\b[^>]*?(?:\/>|>([\s\S]*?)<\/(?:\w+:)?text>)/);
		if (!l) continue;
		let u = t.get((m(e, "personId") || "").toUpperCase()), d = m(e, "dT"), f = Gv(r, t), p = {
			id: o,
			author: u?.name || "Unknown",
			text: zv(l[1] || ""),
			time: d ? /[zZ]|[+-]\d\d:?\d\d$/.test(d) ? d : `${d}Z` : null,
			...u?.userId && u.userId !== u.name ? { userId: u.userId } : {},
			...u?.providerId && u.providerId !== "None" ? { providerId: u.providerId } : {},
			...f.length ? { mentions: f } : {}
		};
		i.push({
			ref: a,
			cell: c,
			parentId: s,
			item: p,
			done: /^(1|true)$/i.test(m(e, "done") || "")
		});
	}
	let a = /* @__PURE__ */ new Map();
	for (let e of i) {
		if (e.parentId || !e.cell) continue;
		let t = {
			done: e.done,
			items: [e.item]
		};
		n.set(e.item.id, t), r.has(e.ref) || (r.set(e.ref, t), a.set(e.ref, t));
	}
	for (let e of i) {
		if (!e.parentId) continue;
		let t = n.get(e.parentId) || r.get(e.ref);
		t && t.items.push(e.item);
	}
	let o = {};
	for (let [e, t] of a) {
		let n = sf(t), r = /^([A-Z]{1,3})([1-9]\d{0,6})$/.exec(e), i = 0;
		for (let e of r[1]) i = i * 26 + e.charCodeAt(0) - 64;
		n && (o[z(Number(r[2]) - 1, i - 1)] = n);
	}
	return o;
}
function qv(e, t) {
	let { files: n, text: r } = Bv(e);
	if (!n["xl/workbook.xml"] || !Array.isArray(e.Workbook?.Sheets)) return;
	let i = Hv(r, "xl/workbook.xml"), a = i.find((e) => e.type === "http://schemas.microsoft.com/office/2017/10/relationships/person" || /\/person$/.test(e.type)), o = Uv(r(a ? Vv("xl/workbook.xml", a.target) : "xl/persons/person.xml")), s = new Map(i.map((e) => [e.id, Vv("xl/workbook.xml", e.target)]));
	for (let n of t) {
		let t = e.SheetNames.indexOf(n.name), i = s.get(e.Workbook.Sheets[t]?.id);
		if (!i) continue;
		let a = Hv(r, i).find((e) => e.type === "http://schemas.microsoft.com/office/2017/10/relationships/threadedComment" || /\/threadedComment$/.test(e.type)), c = a && r(Vv(i, a.target));
		if (!c) continue;
		let l = Kv(c, o);
		if (Object.keys(l).length && (n.comments = l, n.notes)) for (let e of Object.keys(l)) delete n.notes[e];
	}
}
//#endregion
//#region src/core/xlsx-scroll-controls.js
var Jv = (e, t) => g(e?.match(RegExp(`\\s${t}=(?:"([^"]*)"|'([^']*)')`))?.slice(1).find((e) => e !== void 0)), Yv = (e, t) => g(o(e, t)[0]?.replace(/^<[^>]+>|<\/[^>]+>$/g, "") || "").trim(), Xv = (e) => e != null && !/^(?:false|f|0)$/i.test(e), Zv = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/", Qv = "http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing";
function $v(e, t, n, r) {
	for (; n < t - 1 && r >= e(n);) r -= e(n), n++;
	for (; n > 0 && r < 0;) n--, r += e(n);
	return {
		index: n,
		offset: r
	};
}
function ey(e, t) {
	if (!t || /[?#]|^[a-z][\w+.-]*:|^\/\//i.test(t)) return null;
	let n = t.startsWith("/") ? [] : e.split("/").slice(0, -1);
	for (let e of t.split("/")) if (!(!e || e === ".")) {
		if (e === "..") {
			if (!n.length) return null;
			n.pop();
		} else n.push(e);
	}
	return n.join("/");
}
function ty(e, t) {
	let n = /* @__PURE__ */ new Map(), r = (t) => (n.has(t) || n.set(t, e.files?.[t]?.content ? new TextDecoder().decode(e.files[t].content).replace(/<!--[\s\S]*?-->/g, "") : ""), n.get(t)), i = (e, t, n) => {
		let i = e.lastIndexOf("/");
		return ey(e, Jv(o(r(`${e.slice(0, i + 1)}_rels/${e.slice(i + 1)}.rels`), "Relationship").find((e) => t != null && Jv(e, "Id") === t && Jv(e, "Type")?.endsWith(`/${n}`) && Jv(e, "TargetMode") !== "External"), "Target"));
	};
	for (let n of t) {
		let t = e.Workbook?.Sheets?.find((e) => e.name === n.name), a = i("xl/workbook.xml", t?.id, "worksheet");
		if (!a) continue;
		let s = r(a), c = /* @__PURE__ */ new Set(), l = r(i(a, Jv(o(s, "legacyDrawing")[0], "r:id"), "vmlDrawing")), u = o(l, "shape"), d = (e, t, r) => {
			let i = n[r === "r" ? "rowHeights" : "colWidths"] || {}, a = n[r === "r" ? "defaultRowHeight" : "defaultColWidth"] || (r === "r" ? 26 : 100), o = new Set(n[r === "r" ? "hiddenRows" : "hiddenCols"] || []), s = (t - e) * a;
			for (let [n, r] of Object.entries(i)) +n >= e && +n < t && (s += o.has(+n) ? -a : r - a);
			for (let n of o) n >= e && n < t && !Object.hasOwn(i, n) && (s -= a);
			return s;
		}, f = (e, t, r) => {
			let i = o(t, "ClientData")[0];
			if ((Jv(r, "objectType") || Jv(i, "ObjectType")) !== "Scroll") return;
			let a = o(e, "controlPr")[0], s = (e, t) => Jv(r, e) ?? (o(i, t).length ? Yv(i, t) : void 0), c, l = o(e, "from")[0], u = o(e, "to")[0];
			if (l && u) {
				let e = Number(Yv(l, "row")), t = Number(Yv(l, "col")), n = Number(Yv(u, "row")), r = Number(Yv(u, "col")), i = Number(Yv(l, "colOff")) / 9525, a = Number(Yv(l, "rowOff")) / 9525, o = Number(Yv(u, "colOff")) / 9525, s = Number(Yv(u, "rowOff")) / 9525;
				if (![
					e,
					t,
					n,
					r
				].every((e) => Number.isInteger(e) && e >= 0) || n < e || r < t || n > 1048575 || r > 16383 || ![
					i,
					a,
					o,
					s
				].every(Number.isFinite)) return;
				c = {
					anchor: {
						r: e,
						c: t
					},
					dx: i,
					dy: a,
					w: d(t, r, "c") + o - i,
					h: d(e, n, "r") + s - a
				};
			} else {
				let e = Object.fromEntries((Jv(t, "style") || "").split(";").map((e) => e.trim().split(":").map((e) => e.trim()))), n = (t) => {
					let n = /^(-?\d+(?:\.\d+)?)(pt|px)$/i.exec(e[t] || "");
					return n ? Number(n[1]) * (n[2] === "pt" ? 4 / 3 : 1) : NaN;
				};
				if (c = {
					anchor: {
						r: 0,
						c: 0
					},
					anchorMode: "absolute",
					dx: n("margin-left"),
					dy: n("margin-top"),
					w: n("width"),
					h: n("height")
				}, ![
					c.dx,
					c.dy,
					c.w,
					c.h
				].every(Number.isFinite)) return;
			}
			if (!(c.w > 0 && c.h > 0) || ![c.w, c.h].every(Number.isFinite)) return;
			let f = Jv(a, "print") ?? (o(i, "PrintObject").length ? Yv(i, "PrintObject") : void 0), p = s("horiz", "Horiz"), m = Zi({
				type: "scroll",
				...c,
				disabled: Xv(Jv(a, "disabled") ?? (o(i, "Disabled").length ? Yv(i, "Disabled") : void 0)),
				title: Jv(e, "name") || Jv(t, "id") || "",
				description: Jv(a, "altText") || Jv(t, "alt") || "",
				linkRef: s("fmlaLink", "FmlaLink"),
				value: s("val", "Val"),
				min: s("min", "Min"),
				max: s("max", "Max"),
				scrollWidth: s("dx", "Dx"),
				step: s("inc", "Inc"),
				page: s("page", "Page"),
				horizontal: p != null && Xv(p),
				print: f == null || Xv(f)
			}), h = o(e, "anchor")[0];
			h && !Xv(Jv(h, "moveWithCells")) && (m.dx += d(0, m.anchor.c, "c"), m.dy += d(0, m.anchor.r, "r"), m.anchor = {
				r: 0,
				c: 0
			}, m.anchorMode = "absolute"), n.charts.push(m);
		};
		n.charts = (n.charts || []).filter((e) => e.type !== "scroll");
		for (let e of o(o(s, "controls")[0], "control")) {
			let t = o(r(i(a, Jv(e, "r:id"), "ctrlProp")), "formControlPr")[0], n = `_x0000_s${Jv(e, "shapeId")}`, s = u.find((e) => Jv(e, "o:spid") === n || Jv(e, "id") === n);
			s && c.add(s), f(e, s, t);
		}
		for (let e of u) c.has(e) || f(void 0, e, void 0);
	}
}
function ny(e, t, n, r, i, { get: a, set: s, contentType: c }) {
	let l = t.charts.filter((e) => e.type === "scroll");
	if (!l.length) return {
		xml: r,
		rels: i
	};
	let u = Jv(o(r, "legacyDrawing")[0], "r:id"), d = o(i, "Relationship").find((e) => Jv(e, "Id") === u && Jv(e, "Type") === `${Zv}vmlDrawing`), f = d ? `/${ey(`xl/worksheets/sheet${n}.xml`, Jv(d, "Target"))}` : `/xl/drawings/controls${n}.vml`, p = a(f) || "<xml xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:o=\"urn:schemas-microsoft-com:office:office\" xmlns:x=\"urn:schemas-microsoft-com:office:excel\"></xml>", m = Jv(o(r, "drawing")[0], "r:id"), h = o(i, "Relationship").find((e) => Jv(e, "Id") === m && Jv(e, "Type") === `${Zv}drawing`), g = h ? `/${ey(`xl/worksheets/sheet${n}.xml`, Jv(h, "Target"))}` : `/xl/drawings/controlDrawing${n}.xml`, _ = a(g) || W("xdr:wsDr", {
		"xmlns:xdr": Qv,
		"xmlns:a": "http://schemas.openxmlformats.org/drawingml/2006/main"
	}, ""), v = 1025;
	for (let e of p.matchAll(/_x0000_s(\d+)/g)) v = Math.max(v, Number(e[1]) + 1);
	for (let e of o(_, "cNvPr")) v = Math.max(v, Number(Jv(e, "id")) + 1);
	let y = (e, t, n, r, i = []) => {
		let a = e * n;
		for (let [r, i] of t) r < e && (a += i - n);
		for (let o of /* @__PURE__ */ new Set([...r, ...i])) o < e && (a -= t.get(o) ?? n);
		return a;
	}, b = [];
	for (let [r, a] of l.entries()) {
		let o = v++, l = `puterControl${r + 1}`, u = `/xl/ctrlProps/control${n}_${r + 1}.xml`, d = $i(e, t.id, a);
		s(u, W("formControlPr", {
			xmlns: "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main",
			objectType: "Scroll",
			dx: a.scrollWidth,
			min: a.min,
			max: a.max,
			val: d,
			inc: a.step,
			page: a.page,
			horiz: Number(a.horizontal),
			fmlaLink: a.linkRef || null
		})), c(u, "application/vnd.ms-excel.controlproperties+xml"), i = i.replace("</Relationships>", W("Relationship", {
			Id: l,
			Type: `${Zv}ctrlProp`,
			Target: `../ctrlProps/control${n}_${r + 1}.xml`
		}) + "</Relationships>");
		let f = a.anchor.r, m = a.anchor.c, h = $v((n) => e.colWidth(t.id, n), 16384, m, a.dx + a.w), g = $v((n) => e.rowHeight(t.id, n), 1048576, f, a.dy + a.h), x = (e, t, n, r, i) => W(e, {}, W("xdr:col", {}, t) + W("xdr:colOff", {}, Math.round(n * 9525)) + W("xdr:row", {}, r) + W("xdr:rowOff", {}, Math.round(i * 9525))), S = x("from", m, a.dx, f, a.dy) + x("to", h.index, h.offset, g.index, g.offset);
		b.push(W("control", {
			shapeId: o,
			"r:id": l,
			name: a.title || `Scroll bar ${r + 1}`
		}, W("controlPr", {
			print: Number(a.print),
			disabled: a.disabled ? 1 : null,
			altText: a.description || null
		}, W("anchor", {
			moveWithCells: Number(a.anchorMode !== "absolute"),
			"xmlns:xdr": Qv
		}, S))));
		let C = W("xdr:sp", {}, W("xdr:nvSpPr", {}, W("xdr:cNvPr", {
			id: o,
			name: a.title || `Scroll bar ${r + 1}`,
			hidden: 1
		}, W("a:extLst", {}, W("a:ext", { uri: "{63B3BB69-23CF-44E3-9099-C40C66FF867C}" }, W("a14:compatExt", { spid: `_x0000_s${o}` })))) + W("xdr:cNvSpPr")) + W("xdr:spPr", {}, W("a:prstGeom", { prst: "rect" }, W("a:avLst")) + W("a:noFill"))), w = x("xdr:from", m, a.dx, f, a.dy) + x("xdr:to", h.index, h.offset, g.index, g.offset);
		_ = _.replace("</xdr:wsDr>", W("mc:AlternateContent", { "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006" }, W("mc:Choice", {
			"xmlns:a14": "http://schemas.microsoft.com/office/drawing/2010/main",
			Requires: "a14"
		}, W("xdr:twoCellAnchor", { editAs: a.anchorMode === "absolute" ? "absolute" : "oneCell" }, w + C + W("xdr:clientData", { fPrintsWithSheet: Number(a.print) })))) + "</xdr:wsDr>");
		let T = a.dx + y(m, t.colWidths, t.defaultColWidth, t.hiddenCols), E = a.dy + y(f, t.rowHeights, t.defaultRowHeight, t.hiddenRows, t.filterHidden), D = (a.disabled ? W("x:Disabled") : "") + W("x:Anchor", {}, [
			m,
			a.dx,
			f,
			a.dy,
			h.index,
			h.offset,
			g.index,
			g.offset
		].map(Math.round).join(", ")) + W("x:PrintObject", {}, a.print ? "True" : "False") + (a.linkRef ? W("x:FmlaLink", {}, Gn(a.linkRef)) : "") + [
			["Val", d],
			["Min", a.min],
			["Max", a.max],
			["Inc", a.step],
			["Page", a.page]
		].map(([e, t]) => W(`x:${e}`, {}, t)).join("") + (a.scrollWidth == null ? "" : W("x:Dx", {}, a.scrollWidth)) + (a.horizontal ? W("x:Horiz") : "");
		p = p.replace("</xml>", W("v:shape", {
			id: `_x0000_s${o}`,
			type: "#_puter_scroll",
			alt: a.description || null,
			style: `position:absolute;margin-left:${T * .75}pt;margin-top:${E * .75}pt;width:${a.w * .75}pt;height:${a.h * .75}pt`,
			"xmlns:v": "urn:schemas-microsoft-com:vml",
			"xmlns:x": "urn:schemas-microsoft-com:office:excel"
		}, W("x:ClientData", { ObjectType: "Scroll" }, D)) + "</xml>");
	}
	return p = p.replace(/(<xml\b[^>]*>)/, "$1<v:shapetype xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:o=\"urn:schemas-microsoft-com:office:office\" id=\"_puter_scroll\" coordsize=\"21600,21600\" o:spt=\"201\" path=\"m,l,21600r21600,l21600,xe\"><v:stroke joinstyle=\"miter\"/><v:path shadowok=\"f\" o:extrusionok=\"f\" strokeok=\"f\" fillok=\"f\" o:connecttype=\"rect\"/></v:shapetype>"), s(f, p), c(f, "application/vnd.openxmlformats-officedocument.vmlDrawing"), s(g, _), c(g, "application/vnd.openxmlformats-officedocument.drawing+xml"), h || (i = i.replace("</Relationships>", W("Relationship", {
		Id: "puterControlDrawing",
		Type: `${Zv}drawing`,
		Target: `../drawings/controlDrawing${n}.xml`
	}) + "</Relationships>"), r = r.replace(/<legacyDrawing\b|<\/worksheet>/, (e) => W("drawing", { "r:id": "puterControlDrawing" }) + e)), d || (i = i.replace("</Relationships>", W("Relationship", {
		Id: "puterControls",
		Type: `${Zv}vmlDrawing`,
		Target: `../drawings/controls${n}.vml`
	}) + "</Relationships>"), r = r.replace("</worksheet>", W("legacyDrawing", { "r:id": "puterControls" }) + "</worksheet>")), r = r.replace("</worksheet>", W("controls", {}, W("mc:AlternateContent", {
		"xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
		"xmlns:x14": "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main"
	}, W("mc:Choice", { Requires: "x14" }, b.join("")))) + "</worksheet>"), {
		xml: r,
		rels: i
	};
}
//#endregion
//#region src/core/chart-subtypes.js
var ry = "#595959", iy = "#d9d9d9", ay = (e) => Math.round(e * 4 / 3 * 100) / 100, oy = Object.freeze([
	{
		id: "column",
		label: "Column",
		icon: "chartColumn",
		more: "More column chart types…",
		groups: [{
			header: "Column",
			items: [
				{
					id: "columnClustered",
					label: "Clustered Column",
					type: "column",
					icon: "chartColumnClustered"
				},
				{
					id: "columnStacked",
					label: "Stacked Column",
					type: "column",
					stacked: !0,
					icon: "chartColumnStacked"
				},
				{
					id: "columnStacked100",
					label: "100% Stacked Column",
					type: "column",
					stacked: !0,
					stack100: !0,
					icon: "chartColumnStacked100"
				}
			]
		}]
	},
	{
		id: "line",
		label: "Line",
		icon: "chartLine",
		more: "More line chart types…",
		groups: [{
			header: "Line",
			items: [
				{
					id: "line",
					label: "Line",
					type: "line",
					markers: !1,
					icon: "chartLinePlain"
				},
				{
					id: "lineStacked",
					label: "Stacked Line",
					type: "line",
					stacked: !0,
					markers: !1,
					icon: "chartLineStacked"
				},
				{
					id: "lineStacked100",
					label: "100% Stacked Line",
					type: "line",
					stacked: !0,
					stack100: !0,
					markers: !1,
					icon: "chartLineStacked100"
				},
				{
					id: "lineMarkers",
					label: "Line with Markers",
					type: "line",
					markers: !0,
					icon: "chartLineMarkers"
				},
				{
					id: "lineStackedMarkers",
					label: "Stacked Line with Markers",
					type: "line",
					stacked: !0,
					markers: !0,
					icon: "chartLineStackedMarkers"
				},
				{
					id: "lineStacked100Markers",
					label: "100% Stacked Line with Markers",
					type: "line",
					stacked: !0,
					stack100: !0,
					markers: !0,
					icon: "chartLineStacked100Markers"
				}
			]
		}]
	},
	{
		id: "pie",
		label: "Pie",
		icon: "chartPie",
		more: "More pie chart types…",
		groups: [{
			header: "Pie",
			items: [
				{
					id: "pie",
					label: "Pie",
					type: "pie",
					icon: "chartPie"
				},
				{
					id: "pieExploded",
					label: "Exploded Pie",
					type: "pie",
					explosion: 15,
					icon: "chartPieExploded"
				},
				{
					id: "pieOfPie",
					label: "Pie of Pie",
					type: "pie",
					ofPie: "pie",
					icon: "chartPieOfPie"
				},
				{
					id: "barOfPie",
					label: "Bar of Pie",
					type: "pie",
					ofPie: "bar",
					icon: "chartBarOfPie"
				}
			]
		}, {
			header: "Doughnut",
			items: [{
				id: "doughnut",
				label: "Doughnut",
				type: "donut",
				icon: "chartDoughnut"
			}, {
				id: "doughnutExploded",
				label: "Exploded Doughnut",
				type: "donut",
				explosion: 15,
				icon: "chartDoughnutExploded"
			}]
		}]
	},
	{
		id: "bar",
		label: "Bar",
		icon: "chartBar",
		more: "More bar chart types…",
		groups: [{
			header: "Bar",
			items: [
				{
					id: "barClustered",
					label: "Clustered Bar",
					type: "bar",
					icon: "chartBarClustered"
				},
				{
					id: "barStacked",
					label: "Stacked Bar",
					type: "bar",
					stacked: !0,
					icon: "chartBarStacked"
				},
				{
					id: "barStacked100",
					label: "100% Stacked Bar",
					type: "bar",
					stacked: !0,
					stack100: !0,
					icon: "chartBarStacked100"
				}
			]
		}]
	},
	{
		id: "area",
		label: "Area",
		icon: "chartArea",
		more: "More area chart types…",
		groups: [{
			header: "Area",
			items: [
				{
					id: "area",
					label: "Area",
					type: "area",
					icon: "chartArea"
				},
				{
					id: "areaStacked",
					label: "Stacked Area",
					type: "area",
					stacked: !0,
					icon: "chartAreaStacked"
				},
				{
					id: "areaStacked100",
					label: "100% Stacked Area",
					type: "area",
					stacked: !0,
					stack100: !0,
					icon: "chartAreaStacked100"
				}
			]
		}]
	},
	{
		id: "scatter",
		label: "Scatter",
		icon: "chartScatter",
		more: "More scatter chart types…",
		groups: [{
			header: "Scatter",
			items: [
				{
					id: "scatter",
					label: "Scatter",
					type: "scatter",
					markers: !0,
					lines: "none",
					icon: "chartScatter"
				},
				{
					id: "scatterSmoothMarkers",
					label: "Scatter, smooth lines and markers",
					type: "scatter",
					markers: !0,
					lines: "smooth",
					icon: "chartScatterSmoothMarkers"
				},
				{
					id: "scatterSmooth",
					label: "Scatter, smooth lines",
					type: "scatter",
					markers: !1,
					lines: "smooth",
					icon: "chartScatterSmooth"
				},
				{
					id: "scatterLinesMarkers",
					label: "Scatter, straight lines and markers",
					type: "scatter",
					markers: !0,
					lines: "straight",
					icon: "chartScatterLinesMarkers"
				},
				{
					id: "scatterLines",
					label: "Scatter, straight lines",
					type: "scatter",
					markers: !1,
					lines: "straight",
					icon: "chartScatterLines"
				}
			]
		}, {
			header: "Bubble",
			items: [{
				id: "bubble",
				label: "Bubble",
				type: "bubble",
				icon: "chartBubble"
			}]
		}]
	},
	{
		id: "hierarchy",
		label: "Hierarchy",
		icon: "chartTreemap",
		more: "More hierarchy charts…",
		groups: [{
			header: "Treemap",
			items: [{
				id: "treemap",
				label: "Treemap",
				type: "treemap",
				icon: "chartTreemap"
			}]
		}, {
			header: "Sunburst",
			items: [{
				id: "sunburst",
				label: "Sunburst",
				type: "sunburst",
				icon: "chartSunburst"
			}]
		}]
	},
	{
		id: "statistic",
		label: "Statistic",
		icon: "chartBoxWhisker",
		more: "More statistical charts…",
		groups: [{
			header: "Histogram",
			items: [{
				id: "histogram",
				label: "Histogram",
				type: "histogram",
				icon: "chartHistogram"
			}]
		}, {
			header: "Box and Whisker",
			items: [{
				id: "boxWhisker",
				label: "Box and Whisker",
				type: "boxWhisker",
				icon: "chartBoxWhisker"
			}]
		}]
	},
	{
		id: "other",
		label: "Other Charts",
		icon: "chartStockOhlc",
		more: "More chart types…",
		groups: [
			{
				header: "Waterfall and Funnel",
				items: [{
					id: "waterfall",
					label: "Waterfall",
					type: "waterfall",
					icon: "chartWaterfall"
				}, {
					id: "funnel",
					label: "Funnel",
					type: "funnel",
					icon: "chartFunnel"
				}]
			},
			{
				header: "Stock",
				items: [
					{
						id: "stockHlc",
						label: "High-Low-Close",
						type: "stock",
						stock: "hlc",
						icon: "chartStockHlc"
					},
					{
						id: "stockOhlc",
						label: "Open-High-Low-Close",
						type: "stock",
						stock: "ohlc",
						icon: "chartStockOhlc"
					},
					{
						id: "stockVhlc",
						label: "Volume-High-Low-Close",
						type: "stock",
						stock: "vhlc",
						icon: "chartStockVhlc"
					},
					{
						id: "stockVohlc",
						label: "Volume-Open-High-Low-Close",
						type: "stock",
						stock: "vohlc",
						icon: "chartStockVohlc"
					}
				]
			},
			{
				header: "Surface",
				items: [
					{
						id: "surface3d",
						label: "3-D Surface",
						type: "surface",
						surfaceView: "surface3d",
						icon: "chartSurface"
					},
					{
						id: "surfaceWireframe3d",
						label: "Wireframe 3-D Surface",
						type: "surface",
						surfaceView: "wireframe3d",
						icon: "chartSurfaceWireframe"
					},
					{
						id: "contour",
						label: "Contour",
						type: "surface",
						surfaceView: "contour",
						icon: "chartContour"
					},
					{
						id: "contourWireframe",
						label: "Wireframe Contour",
						type: "surface",
						surfaceView: "wireframeContour",
						icon: "chartContourWireframe"
					}
				]
			},
			{
				header: "Radar",
				items: [
					{
						id: "radar",
						label: "Radar",
						type: "radar",
						markers: !1,
						icon: "chartRadar"
					},
					{
						id: "radarMarkers",
						label: "Radar with Markers",
						type: "radar",
						markers: !0,
						icon: "chartRadarMarkers"
					},
					{
						id: "radarFilled",
						label: "Filled Radar",
						type: "radar",
						filled: !0,
						icon: "chartRadarFilled"
					}
				]
			}
		]
	},
	{
		id: "combo",
		label: "Combo",
		icon: "chartCombo",
		more: "More combo charts…",
		groups: [{
			header: "Combo",
			items: [{
				id: "comboColumnLine",
				label: "Column and line",
				type: "combo",
				icon: "chartCombo"
			}, {
				id: "comboColumnLineSecondary",
				label: "Column and line, line on a second axis",
				type: "combo",
				secondaryAxis: !0,
				icon: "chartComboSecondary"
			}]
		}]
	}
]);
Object.freeze([
	{
		id: "column",
		label: "Column",
		icon: "chartColumn",
		subtypes: [
			"columnClustered",
			"columnStacked",
			"columnStacked100"
		]
	},
	{
		id: "line",
		label: "Line",
		icon: "chartLine",
		subtypes: [
			"line",
			"lineStacked",
			"lineStacked100",
			"lineMarkers",
			"lineStackedMarkers",
			"lineStacked100Markers"
		]
	},
	{
		id: "pie",
		label: "Pie",
		icon: "chartPie",
		subtypes: [
			"pie",
			"pieExploded",
			"pieOfPie",
			"barOfPie",
			"doughnut",
			"doughnutExploded"
		]
	},
	{
		id: "bar",
		label: "Bar",
		icon: "chartBar",
		subtypes: [
			"barClustered",
			"barStacked",
			"barStacked100"
		]
	},
	{
		id: "area",
		label: "Area",
		icon: "chartArea",
		subtypes: [
			"area",
			"areaStacked",
			"areaStacked100"
		]
	},
	{
		id: "scatter",
		label: "Scatter",
		icon: "chartScatter",
		subtypes: [
			"scatter",
			"scatterSmoothMarkers",
			"scatterSmooth",
			"scatterLinesMarkers",
			"scatterLines",
			"bubble"
		]
	},
	{
		id: "stock",
		label: "Stock",
		icon: "chartStockOhlc",
		subtypes: [
			"stockHlc",
			"stockOhlc",
			"stockVhlc",
			"stockVohlc"
		]
	},
	{
		id: "surface",
		label: "Surface",
		icon: "chartSurface",
		subtypes: [
			"surface3d",
			"surfaceWireframe3d",
			"contour",
			"contourWireframe"
		]
	},
	{
		id: "radar",
		label: "Radar",
		icon: "chartRadar",
		subtypes: [
			"radar",
			"radarMarkers",
			"radarFilled"
		]
	},
	{
		id: "treemap",
		label: "Treemap",
		icon: "chartTreemap",
		subtypes: ["treemap"]
	},
	{
		id: "sunburst",
		label: "Sunburst",
		icon: "chartSunburst",
		subtypes: ["sunburst"]
	},
	{
		id: "histogram",
		label: "Histogram",
		icon: "chartHistogram",
		subtypes: ["histogram"]
	},
	{
		id: "boxWhisker",
		label: "Box & Whisker",
		icon: "chartBoxWhisker",
		subtypes: ["boxWhisker"]
	},
	{
		id: "waterfall",
		label: "Waterfall",
		icon: "chartWaterfall",
		subtypes: ["waterfall"]
	},
	{
		id: "funnel",
		label: "Funnel",
		icon: "chartFunnel",
		subtypes: ["funnel"]
	},
	{
		id: "combo",
		label: "Combo",
		icon: "chartCombo",
		subtypes: ["comboColumnLine", "comboColumnLineSecondary"]
	}
]);
var sy = Object.freeze(oy.flatMap((e) => e.groups.flatMap((e) => e.items)).map((e) => Object.freeze(e))), cy = (e) => sy.find((t) => t.id === e) || null, ly = (e, t, n = ry) => ({
	font: e,
	size: t,
	color: n
});
function uy(e) {
	return e.type === "scatter" ? {
		width: ay(1.5) * (e.lines === "none" ? 1 : 1.5),
		visible: e.lines !== "none",
		smooth: e.lines === "smooth",
		marker: e.markers !== !1,
		markerSymbol: "circle",
		markerSize: 5
	} : (e.type, {
		width: ay(2.25),
		marker: !!e.markers,
		markerSymbol: "circle",
		markerSize: 5
	});
}
var dy = (e) => e ? {
	gapWidth: 150,
	overlap: 100
} : {
	gapWidth: 219,
	overlap: -27
};
function fy(e, { font: t = "calibri" } = {}) {
	let n = typeof e == "string" ? cy(e) : e, r = ly(t, ay(9)), i = {
		background: "#ffffff",
		border: !0,
		borderColor: iy,
		roundedCorners: !1,
		excelLayout: !0,
		textStyle: ly(t, ay(10)),
		titleStyle: ly(t, ay(14)),
		legendStyle: r,
		xStyle: r,
		yStyle: r,
		y2Style: r,
		legendPos: "bottom",
		gridlineStyles: { y: {
			color: iy,
			width: 1
		} },
		axisStyles: {
			x: {
				color: iy,
				width: 1,
				majorTick: "none",
				minorTick: "none"
			},
			y: {
				color: "none",
				majorTick: "none",
				minorTick: "none"
			},
			...n.secondaryAxis ? { y2: {
				color: "none",
				majorTick: "none",
				minorTick: "none"
			} } : {}
		},
		lines: [],
		lineDefault: uy(n),
		blanks: "gap"
	};
	return [
		"column",
		"bar",
		"combo"
	].includes(n.type) && Object.assign(i, dy(!!n.stacked)), (n.type === "scatter" || n.type === "bubble") && (i.categoryBetween = !1, i.axisStyles.x = {
		color: iy,
		width: 1,
		majorTick: "none",
		minorTick: "none"
	}), (n.type === "line" || n.type === "area") && (i.categoryBetween = n.type === "line"), (n.type === "pie" || n.type === "donut") && (i.pie = {
		holeSize: 75,
		firstSliceAngle: 0,
		varyColors: !0,
		stroke: "#ffffff",
		strokeWidth: 1,
		points: [],
		labels: {
			style: ly(t, ay(9), "#404040"),
			value: !1,
			category: !1,
			percent: !1,
			series: !1,
			hidden: !1,
			leaderLines: !0,
			position: "bestFit",
			separator: ", ",
			numberFormat: "",
			points: []
		}
	}), n.type === "bubble" && (i.bubble = {
		scale: 100,
		sizeRepresents: "area",
		showNegative: !1,
		xGrid: !1,
		series: []
	}), n.type === "radar" && (i.radar = {
		style: n.filled ? "filled" : n.markers ? "marker" : "standard",
		blanks: "gap",
		series: []
	}), n.type === "funnel" && Object.assign(i, {
		gapWidth: 6,
		gridlineStyles: {}
	}), (n.type === "treemap" || n.type === "sunburst") && (i.gridlineStyles = {}), i;
}
//#endregion
//#region src/core/xlsx-drawing-reconcile.js
var py = "{FF2B5EF4-FFF2-40B4-BE49-F238E27FC236}", my = "http://schemas.microsoft.com/office/drawing/2014/main", hy = /^\{[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}\}$/i, gy = (e, t) => e?.children?.find((e) => e.name === t);
function _y(e) {
	let t = e?.children?.find((e) => [
		"nvSpPr",
		"nvCxnSpPr",
		"nvGrpSpPr",
		"nvPicPr",
		"nvGraphicFramePr"
	].includes(e.name)), n = gy(t, "cNvPr"), r = gy(n, "extLst")?.children.find((e) => e.name === "ext" && e.attrs.uri?.toUpperCase() === py), i = gy(r, "creationId")?.attrs.id;
	return {
		key: hy.test(i || "") ? i.toUpperCase() : null,
		name: n?.attrs.name || "",
		description: n?.attrs.descr,
		...["1", "true"].includes(n?.attrs.hidden) ? { hidden: !0 } : {}
	};
}
function vy(e) {
	let t = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("").toUpperCase(), r = `{${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20)}}`, i = W("a:ext", { uri: py }, W("a16:creationId", {
		"xmlns:a16": my,
		id: r
	}));
	return e = e.replace(/<xdr:cNvPr\b[^>]*?(?:\/>|>[\s\S]*?<\/xdr:cNvPr>)/, (e) => e.endsWith("/>") ? e.slice(0, -2) + ">" + W("a:extLst", {}, i) + "</xdr:cNvPr>" : e.includes("</a:extLst>") ? e.replace("</a:extLst>", i + "</a:extLst>") : e.replace("</xdr:cNvPr>", W("a:extLst", {}, i) + "</xdr:cNvPr>")), {
		xml: e,
		key: r
	};
}
var yy = (e) => e && typeof e == "object" && !Array.isArray(e), by = (e) => JSON.stringify(e, (e, t) => yy(t) ? Object.fromEntries(Object.keys(t).sort().map((e) => [e, t[e]])) : t);
async function xy(e) {
	let t = by(e);
	if (!yy(e) && !Array.isArray(e) && typeof e != "string") return { value: t };
	let n = new TextEncoder().encode(t), r = globalThis.crypto?.subtle ? await crypto.subtle.digest("SHA-256", n) : (await import("./sha2-CsvHyaDc.js").then((e) => e.n)).sha256(n);
	return { hash: Array.from(new Uint8Array(r), (e) => e.toString(16).padStart(2, "0")).join("") };
}
async function Sy(e) {
	if (!yy(e)) return xy(e);
	let t = Object.create(null);
	for (let [n, r] of Object.entries(e)) n !== "xlsxDrawingIdentity" && n !== "id" && r !== void 0 && (t[n] = n === "nativeDrawing" ? await xy(r) : await Sy(r));
	return { props: t };
}
async function Cy(e, t, n) {
	if (yy(t?.props) && yy(n)) {
		if (!yy(e)) return by(await Sy(n)) === by(t) ? e : n;
		let r = yy(e) ? { ...e } : {};
		for (let e of /* @__PURE__ */ new Set([...Object.keys(t.props), ...Object.keys(n)])) e === "xlsxDrawingIdentity" || e === "id" || [
			"__proto__",
			"constructor",
			"prototype"
		].includes(e) || (!Object.hasOwn(n, e) || n[e] === void 0 ? Object.hasOwn(t.props, e) && delete r[e] : r[e] = Object.hasOwn(t.props, e) ? await Cy(r[e], t.props[e], n[e]) : n[e]);
		return r;
	}
	let r = t?.value === void 0 ? await xy(n) : { value: by(n) };
	return t && (t.hash ? t.hash === r.hash : t.value === r.value) ? e : n;
}
var wy = (e, t) => {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = t(r);
		e && n.set(e, n.has(e) ? null : r);
	}
	return n;
}, Ty = [
	"cellAnchor",
	"anchor",
	"anchorMode",
	"dx",
	"dy",
	"w",
	"h",
	"rotation",
	"flipH",
	"flipV",
	"decorative",
	"description"
];
async function Ey(e, t, n = []) {
	if (!Array.isArray(e?.charts)) return t;
	e = {
		...e,
		charts: e.charts.filter(yy)
	};
	let r = Array.isArray(e.nativeDrawings) ? e.nativeDrawings.filter((e) => hy.test(e?.key || "") && typeof e.id == "string" && yy(e.baseline)) : null, i = wy(e.charts, (e) => e.id), a = wy(t, (e) => e.xlsxDrawingIdentity?.key);
	if (r) {
		let e = wy(r, (e) => e.key), o = new Set(n.map((e) => e.key)), s = /* @__PURE__ */ new Set(), c = [];
		for (let n of t) {
			n.xlsxDrawingIdentity?.parentKey && s.add(n.xlsxDrawingIdentity.parentKey);
			let t = n.xlsxDrawingIdentity?.key, r = a.get(t) === n && e.get(t), o = r && i.get(r.id);
			if (!o) {
				c.push(n);
				continue;
			}
			s.add(t);
			let l = await Cy(o.type, r.baseline.props?.type, n.type) !== o.type, u = !1;
			if (o.type !== n.type) {
				let e = (e) => Object.fromEntries(Object.entries(e || {}).filter(([e]) => !Ty.includes(e) && e !== "type" && e !== "title"));
				u = by(e((await Sy(n)).props)) !== by(e(r.baseline.props));
			}
			let d = l || u ? {
				...n,
				id: o.id
			} : {
				...await Cy(o, r.baseline, n),
				id: o.id
			};
			!l && !u && o.type !== "image" && n.type === "image" && (d.title = o.title, d.description = n.decorative && n.xlsxDrawingIdentity?.description === void 0 ? o.description : await Cy(o.description, r.baseline.props?.title, n.xlsxDrawingIdentity?.description)), c.push(d);
		}
		for (let e of r) !s.has(e.key) && !a.has(e.key) && o.has(e.key) && i.get(e.id) && c.push(i.get(e.id));
		return c;
	}
	if (!t.length) return e.charts;
	let o = wy(e.charts.map((e, t) => ({
		model: e,
		name: e.type === "text" ? `Text ${t + 1}` : e.title || (e.nativeDrawing ? "Shape" : e.type === "image" || ["histogram", "waterfall"].includes(e.type) || e.pareto ? `Picture ${t + 1}` : `Chart ${t + 1}`)
	})), (e) => e.name), s = wy(t, (e) => e.xlsxDrawingIdentity?.name), c = t.map((e) => {
		let t = e.xlsxDrawingIdentity?.name, n = s.get(t) === e && o.get(t)?.model;
		if (!n) return e;
		if (n.type === "image") return {
			...e,
			id: n.id,
			...e.decorative ? { title: n.title } : {}
		};
		let r = { ...n };
		for (let t of Ty) Object.hasOwn(e, t) ? r[t] = e[t] : delete r[t];
		return r;
	});
	for (let e of n) {
		let t = o.get(e.name)?.model;
		t && !s.has(e.name) && !c.includes(t) && c.push(t);
	}
	return c;
}
var Dy = {
	alpha: "α",
	beta: "β",
	gamma: "γ",
	delta: "δ",
	epsilon: "ϵ",
	varepsilon: "ε",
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
	varrho: "ϱ",
	sigma: "σ",
	varsigma: "ς",
	tau: "τ",
	upsilon: "υ",
	phi: "ϕ",
	varphi: "φ",
	chi: "χ",
	psi: "ψ",
	omega: "ω",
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
	infty: "∞",
	partial: "∂",
	nabla: "∇",
	emptyset: "∅",
	hbar: "ℏ",
	ell: "ℓ",
	degree: "°",
	prime: "′",
	aleph: "ℵ",
	beth: "ℶ",
	Re: "ℜ",
	Im: "ℑ",
	wp: "℘",
	ldots: "…",
	cdots: "⋯",
	vdots: "⋮",
	ddots: "⋱",
	angle: "∠",
	square: "□",
	qed: "∎",
	placeholder: "⬚"
}, Oy = {
	pm: "±",
	mp: "∓",
	times: "×",
	div: "÷",
	cdot: "⋅",
	ast: "∗",
	le: "≤",
	leq: "≤",
	ge: "≥",
	geq: "≥",
	ne: "≠",
	neq: "≠",
	approx: "≈",
	equiv: "≡",
	cong: "≅",
	sim: "∼",
	simeq: "≃",
	propto: "∝",
	ll: "≪",
	gg: "≫",
	to: "→",
	rightarrow: "→",
	leftarrow: "←",
	uparrow: "↑",
	downarrow: "↓",
	leftrightarrow: "↔",
	Rightarrow: "⇒",
	Leftarrow: "⇐",
	Leftrightarrow: "⇔",
	mapsto: "↦",
	in: "∈",
	notin: "∉",
	ni: "∋",
	subset: "⊂",
	supset: "⊃",
	subseteq: "⊆",
	supseteq: "⊇",
	cup: "∪",
	cap: "∩",
	setminus: "∖",
	wedge: "∧",
	vee: "∨",
	neg: "¬",
	forall: "∀",
	exists: "∃",
	nexists: "∄",
	therefore: "∴",
	because: "∵",
	circ: "∘",
	bullet: "∙",
	oplus: "⊕",
	otimes: "⊗",
	perp: "⊥",
	parallel: "∥",
	colon: ":",
	slash: "/",
	lparen: "(",
	rparen: ")",
	lbrack: "[",
	rbrack: "]",
	lbrace: "{",
	rbrace: "}",
	vert: "|",
	caret: "^",
	underscore: "_",
	amp: "&",
	at: "@",
	backslash: "∖"
}, ky = {
	sum: "∑",
	prod: "∏",
	coprod: "∐",
	int: "∫",
	iint: "∬",
	iiint: "∭",
	oint: "∮",
	bigcup: "⋃",
	bigcap: "⋂",
	bigvee: "⋁",
	bigwedge: "⋀"
}, Ay = new Set(Object.values(ky)), jy = (e) => /[∫∬∭∮∯∰∱∲∳]/.test(e), My = {
	hat: "̂",
	check: "̌",
	tilde: "̃",
	dot: "̇",
	ddot: "̈",
	vec: "⃗",
	acute: "́",
	grave: "̀",
	breve: "̆"
}, Ny = /* @__PURE__ */ new Set(/* @__PURE__ */ "sin.cos.tan.cot.sec.csc.arcsin.arccos.arctan.arccot.arcsec.arccsc.sinh.cosh.tanh.coth.sech.csch.log.ln.lg.exp.lim.max.min.sup.inf.det.gcd.lcm.deg.dim.ker.arg.Pr.mod.sgn".split(".")), Py = /* @__PURE__ */ new Set([
	"lim",
	"max",
	"min",
	"sup",
	"inf"
]), Fy = {
	"(": ")",
	"[": "]",
	"⟨": "⟩",
	"⌊": "⌋",
	"⌈": "⌉",
	"‖": "‖"
}, Iy = /* @__PURE__ */ new Set([..."+-−=<>±∓×÷⋅·∗≤≥≠≈≡≅∼≃∝≪≫→←↑↓↔⇒⇐⇔↦∈∉∋⊂⊃⊆⊇∪∩∖∧∨¬∀∃∄∴∵∘∙⊕⊗⊥∥,;:!′″%"]), Ly = /* @__PURE__ */ new Set([..."!′″%"]), Ry = /* @__PURE__ */ new Set([..."^_/{}()[]|&@▒■√∛∜\"⟨⟩⌊⌋⌈⌉‖¦┬┴¯"]);
function zy(e) {
	let t = [], n = String(e ?? ""), r = 0;
	for (; r < n.length;) {
		let e = n[r];
		if (/\s/.test(e)) {
			r++, t.push({ k: "space" });
			continue;
		}
		if (e === "\\") {
			let e = /^[A-Za-z]+/.exec(n.slice(r + 1))?.[0];
			if (e) {
				if (r += e.length + 1, [
					"text",
					"mathrm",
					"textrm",
					"operatorname"
				].includes(e)) {
					let i = r;
					for (; n[i] === " ";) i++;
					if (n[i] === "{") {
						let a = n.indexOf("}", i + 1), o = n.slice(i + 1, a < 0 ? n.length : a);
						r = a < 0 ? n.length : a + 1, t.push(e === "operatorname" ? {
							k: "fn",
							v: o
						} : {
							k: "text",
							v: o
						});
						continue;
					}
				}
				t.push({
					k: "cmd",
					v: e
				});
				continue;
			}
			let i = n[r + 1];
			if (r += 2, i === void 0) continue;
			i === "\\" ? t.push({
				k: "ch",
				v: "@"
			}) : i === "{" || i === "}" ? t.push({
				k: "ch",
				v: i === "{" ? "\\{" : "\\}"
			}) : i === "|" ? t.push({
				k: "ch",
				v: "‖"
			}) : /[,;:! ]/.test(i) ? t.push({ k: "space" }) : t.push({
				k: "op",
				v: i === "/" ? "/" : i
			});
			continue;
		}
		if (e === "\"") {
			let e = n.indexOf("\"", r + 1);
			t.push({
				k: "text",
				v: n.slice(r + 1, e < 0 ? n.length : e)
			}), r = e < 0 ? n.length : e + 1;
			continue;
		}
		if (/[0-9]/.test(e)) {
			let e = /^[0-9]+(?:\.[0-9]+)?/.exec(n.slice(r))[0];
			t.push({
				k: "num",
				v: e
			}), r += e.length;
			continue;
		}
		if (/[A-Za-z]/.test(e)) {
			let e = /^[A-Za-z]+/.exec(n.slice(r))[0];
			if (r += e.length, Ny.has(e)) t.push({
				k: "fn",
				v: e
			});
			else for (let n of e) t.push({
				k: "id",
				v: n
			});
			continue;
		}
		let i = String.fromCodePoint(n.codePointAt(r));
		r += i.length, Ry.has(i) ? t.push({
			k: "ch",
			v: i
		}) : Ay.has(i) ? t.push({
			k: "nary",
			v: i
		}) : i === "'" ? t.push({
			k: "op",
			v: "′"
		}) : i === "-" ? t.push({
			k: "op",
			v: "−"
		}) : i === "*" ? t.push({
			k: "op",
			v: "∗"
		}) : Iy.has(i) ? t.push({
			k: "op",
			v: i
		}) : t.push({
			k: "id",
			v: i
		});
	}
	return t.filter((e) => e.k !== "space");
}
var By = (e) => e?.t === "o" && !Ly.has(e.s), Vy = (e) => e.length === 1 && e[0].t === "grp" || e.length === 1 && e[0].t === "delim" && e[0].open === "(" && e[0].close === ")" && !e[0].keep ? e[0].body : e, Hy = (e) => e.flatMap((e) => e.t === "grp" ? Hy(e.body) : [e]), Uy = class {
	constructor(e) {
		this.tokens = e, this.i = 0;
	}
	peek(e = 0) {
		return this.tokens[this.i + e];
	}
	next() {
		return this.tokens[this.i++];
	}
	eof() {
		return this.i >= this.tokens.length;
	}
	is(e, t, n) {
		return !!e && e.k === t && (n === void 0 || e.v === n);
	}
	seq(e) {
		let t = [];
		for (; !this.eof() && !e(this.peek());) {
			let n = this.peek();
			if (this.is(n, "ch", "/")) {
				this.next(), t.push({ t: "/" });
				continue;
			}
			if (this.is(n, "ch", "¦")) {
				this.next(), t.push({ t: "¦" });
				continue;
			}
			let r = this.element(e);
			r && t.push(r);
		}
		return Gy(t);
	}
	operand(e) {
		if (this.is(this.peek(), "ch", "{")) return Hy(this.atom(e).body);
		let t = !0, n = (e) => e.k === "op" && !Ly.has(e.v) || e.k === "cmd" && Object.hasOwn(Oy, e.v) && !Ly.has(Oy[e.v]), r = (r) => e(r) || !t && n(r), i = [];
		for (; !this.eof() && !r(this.peek());) {
			let n = this.peek();
			if (this.is(n, "ch", "▒")) {
				this.next();
				continue;
			}
			if (this.is(n, "ch", "/")) {
				this.next(), i.push({ t: "/" }), t = !1;
				continue;
			}
			let r = this.element(e);
			r && i.push(r), t = !1;
		}
		let a = Gy(i);
		return a.length === 1 && a[0].t === "grp" ? Hy(a[0].body) : Hy(a);
	}
	arg(e) {
		let t = this.peek();
		if (!t || e(t)) return [];
		if (this.is(t, "op", "−") || this.is(t, "op", "+")) return this.next(), [{
			t: "o",
			s: t.v
		}, ...this.arg(e)];
		let n = this.atom(e);
		return n ? Hy(Vy([n])) : [];
	}
	element(e) {
		let t = this.atom(e);
		return t ? this.scripts(t, e) : null;
	}
	scripts(e, t) {
		let n = null, r = null;
		for (; this.is(this.peek(), "ch", "_") || this.is(this.peek(), "ch", "^");) {
			let i = this.next().v, a = this.arg(t);
			if (i === "_" && n == null) n = a;
			else if (i === "^" && r == null) r = a;
			else return {
				t: "scr",
				base: [{
					t: "scr",
					base: Wy(e),
					sub: n,
					sup: r
				}],
				sub: i === "_" ? a : null,
				sup: i === "^" ? a : null
			};
		}
		return n || r ? {
			t: "scr",
			base: Wy(e),
			sub: n,
			sup: r
		} : e;
	}
	atom(e) {
		let t = this.next();
		if (!t) return null;
		switch (t.k) {
			case "num": return {
				t: "n",
				s: t.v
			};
			case "id": return {
				t: "i",
				s: t.v
			};
			case "op": return {
				t: "o",
				s: t.v
			};
			case "text": return {
				t: "tx",
				s: t.v
			};
			case "fn": return this.func(t.v, e);
			case "nary": return this.nary(t.v, e);
			case "cmd": return this.command(t.v, e);
			case "ch": return this.special(t.v, e);
			default: return null;
		}
	}
	special(e, t) {
		switch (e) {
			case "{": {
				let e = this.seq((e) => this.is(e, "ch", "}"));
				return this.is(this.peek(), "ch", "}") && this.next(), {
					t: "grp",
					body: e
				};
			}
			case "\\{": return this.delim("{", "\\}", "}", t);
			case "|": return this.delim("|", "|", "|", t);
			case "‖": return this.delim("‖", "‖", "‖", t);
			case "√":
			case "∛":
			case "∜": {
				let n = this.arg(t), r = n.findIndex((e) => e.t === "amp");
				return e === "√" && r >= 0 ? {
					t: "rad",
					deg: n.slice(0, r),
					body: n.slice(r + 1)
				} : {
					t: "rad",
					deg: e === "√" ? null : [{
						t: "n",
						s: e === "∛" ? "3" : "4"
					}],
					body: n
				};
			}
			case "■": return this.matrix(null, t);
			case "¯": return {
				t: "bar",
				body: this.arg(t)
			};
			case "}":
			case ")":
			case "]":
			case "⟩":
			case "⌋":
			case "⌉": return {
				t: "o",
				s: e
			};
			case "\\}": return {
				t: "o",
				s: "}"
			};
			case "&": return { t: "amp" };
			case "@": return { t: "nl" };
			case "^":
			case "_": return this.i--, this.scripts({
				t: "i",
				s: ""
			}, t);
			default: return Fy[e] ? this.delim(e, Fy[e], Fy[e], t) : {
				t: "o",
				s: e
			};
		}
	}
	delim(e, t, n, r) {
		let i = (e) => this.is(e, "ch", t) || this.is(e, "cmd", "right"), a = this.i, o = this.seq((e) => i(e) || r(e));
		return this.is(this.peek(), "cmd", "right") ? (this.next(), {
			t: "delim",
			open: e,
			close: this.fence(),
			body: Hy(o)
		}) : this.is(this.peek(), "ch", t) ? (this.next(), {
			t: "delim",
			open: e,
			close: n,
			body: Hy(o)
		}) : e === "|" || e === "‖" ? (this.i = a, {
			t: "o",
			s: e
		}) : {
			t: "delim",
			open: e,
			close: "",
			body: Hy(o)
		};
	}
	fence() {
		let e = this.next();
		return !e || e.v === "." ? "" : e.k === "ch" ? {
			"\\{": "{",
			"\\}": "}"
		}[e.v] ?? e.v : e.k === "cmd" ? {
			langle: "⟨",
			rangle: "⟩",
			lfloor: "⌊",
			rfloor: "⌋",
			lceil: "⌈",
			rceil: "⌉",
			vert: "|",
			Vert: "‖",
			lbrace: "{",
			rbrace: "}"
		}[e.v] ?? "" : e.v ?? "";
	}
	func(e, t) {
		let n = {
			t: "fn",
			s: e
		}, r;
		if (Py.has(e) && this.is(this.peek(), "ch", "_")) {
			this.next();
			let e = this.arg(t);
			r = [{
				t: "lim",
				base: [n],
				lim: e
			}], this.is(this.peek(), "ch", "^") && (this.next(), r = [{
				t: "scr",
				base: r,
				sub: null,
				sup: this.arg(t)
			}]);
		} else n = this.scripts(n, t), r = [n];
		return {
			t: "func",
			name: r,
			arg: this.operand(t)
		};
	}
	nary(e, t) {
		let n = null, r = null;
		for (;;) {
			if (this.is(this.peek(), "cmd", "limits") || this.is(this.peek(), "cmd", "nolimits")) {
				this.next();
				continue;
			}
			if (this.is(this.peek(), "ch", "_") && n == null) {
				this.next(), n = this.arg(t);
				continue;
			}
			if (this.is(this.peek(), "ch", "^") && r == null) {
				this.next(), r = this.arg(t);
				continue;
			}
			break;
		}
		return this.is(this.peek(), "ch", "▒") && this.next(), {
			t: "nary",
			chr: e,
			sub: n,
			sup: r,
			body: this.operand(t)
		};
	}
	matrix(e, t) {
		let n = [[]], r = this.peek(), i = this.is(r, "ch", "{") ? "}" : this.is(r, "ch", "(") ? ")" : null;
		i && this.next();
		let a = [], o = this.seq((e) => this.is(e, "ch", i || "}") || this.is(e, "cmd", "end"));
		i && this.is(this.peek(), "ch", i) && this.next();
		for (let e of o) e.t === "amp" ? (n[n.length - 1].push(Hy(a)), a = []) : e.t === "nl" ? (n[n.length - 1].push(Hy(a)), a = [], n.push([])) : a.push(e);
		n[n.length - 1].push(Hy(a)), n.length > 1 && n[n.length - 1].length === 1 && !n[n.length - 1][0].length && n.pop();
		let s = Math.max(...n.map((e) => e.length)), c = {
			t: "mat",
			rows: n.map((e) => [...e, ...Array.from({ length: s - e.length }, () => [])])
		};
		return e ? {
			t: "delim",
			open: e[0],
			close: e[1],
			body: [c]
		} : c;
	}
	command(e, t) {
		if (Object.hasOwn(Dy, e)) return {
			t: "i",
			s: Dy[e]
		};
		if (Object.hasOwn(Oy, e)) return {
			t: "o",
			s: Oy[e]
		};
		if (Object.hasOwn(ky, e)) return this.nary(ky[e], t);
		if (Ny.has(e)) return this.func(e, t);
		if (Object.hasOwn(My, e)) return {
			t: "acc",
			chr: My[e],
			body: this.arg(t)
		};
		switch (e) {
			case "frac":
			case "dfrac":
			case "tfrac": return {
				t: "frac",
				num: this.arg(t),
				den: this.arg(t)
			};
			case "stack":
			case "atop": return {
				t: "frac",
				num: this.arg(t),
				den: this.arg(t),
				noBar: !0
			};
			case "binom": return {
				t: "delim",
				open: "(",
				close: ")",
				body: [{
					t: "frac",
					num: this.arg(t),
					den: this.arg(t),
					noBar: !0
				}]
			};
			case "sqrt": {
				let e = null;
				return this.is(this.peek(), "ch", "[") && (this.next(), e = Hy(this.seq((e) => this.is(e, "ch", "]"))), this.is(this.peek(), "ch", "]") && this.next()), {
					t: "rad",
					deg: e,
					body: this.arg(t)
				};
			}
			case "bar":
			case "overline": return {
				t: "bar",
				body: this.arg(t)
			};
			case "underset":
			case "overset": {
				let n = this.arg(t);
				return {
					t: "lim",
					base: this.arg(t),
					lim: n,
					...e === "overset" ? { upper: !0 } : {}
				};
			}
			case "matrix": return this.matrix(null, t);
			case "pmatrix": return this.matrix("()", t);
			case "bmatrix": return this.matrix("[]", t);
			case "vmatrix": return this.matrix("||", t);
			case "Vmatrix": return this.matrix("‖‖", t);
			case "cases": return this.matrix("{", t);
			case "left": return this.delimAfterLeft(t);
			case "langle": return this.delim("⟨", "⟩", "⟩", t);
			case "lfloor": return this.delim("⌊", "⌋", "⌋", t);
			case "lceil": return this.delim("⌈", "⌉", "⌉", t);
			case "rangle": return {
				t: "o",
				s: "⟩"
			};
			case "right": return null;
			default: return {
				t: "tx",
				s: `\\${e}`
			};
		}
	}
	delimAfterLeft(e) {
		let t = this.fence(), n = this.seq((t) => this.is(t, "cmd", "right") || e(t)), r = "";
		return this.is(this.peek(), "cmd", "right") && (this.next(), r = this.fence()), {
			t: "delim",
			open: t,
			close: r,
			body: Hy(n),
			keep: !0
		};
	}
}, Wy = (e) => e.t === "grp" ? Hy(e.body) : [e];
function Gy(e) {
	if (!e.some((e) => e.t === "/" || e.t === "¦")) return e;
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r.t !== "/" && r.t !== "¦") {
			t.push(r);
			continue;
		}
		let i = t.length;
		for (; i > 0 && !By(t[i - 1]) && t[i - 1].t !== "amp" && t[i - 1].t !== "nl";) i--;
		let a = t.splice(i), o = [];
		for (; n + 1 < e.length && !By(e[n + 1]) && ![
			"/",
			"¦",
			"amp",
			"nl"
		].includes(e[n + 1].t);) o.push(e[++n]);
		t.push({
			t: "frac",
			num: Hy(Vy(a)),
			den: Hy(Vy(o)),
			...r.t === "¦" ? { noBar: !0 } : {}
		});
	}
	return t;
}
var Ky = (e) => (e || []).map(qy).filter(Boolean);
function qy(e) {
	switch (e.t) {
		case "amp": return {
			t: "o",
			s: "&"
		};
		case "nl": return null;
		case "grp": return null;
		case "frac": return {
			t: "frac",
			num: Ky(e.num),
			den: Ky(e.den),
			...e.noBar ? { noBar: !0 } : {}
		};
		case "scr": return {
			t: "scr",
			base: Ky(e.base),
			sub: e.sub ? Ky(e.sub) : null,
			sup: e.sup ? Ky(e.sup) : null
		};
		case "rad": return {
			t: "rad",
			deg: e.deg?.length ? Ky(e.deg) : null,
			body: Ky(e.body)
		};
		case "nary": return {
			t: "nary",
			chr: e.chr,
			sub: e.sub ? Ky(e.sub) : null,
			sup: e.sup ? Ky(e.sup) : null,
			body: Ky(e.body)
		};
		case "delim": return {
			t: "delim",
			open: e.open,
			close: e.close,
			body: Ky(e.body)
		};
		case "func": return {
			t: "func",
			name: Ky(e.name),
			arg: Ky(e.arg)
		};
		case "lim": return {
			t: "lim",
			base: Ky(e.base),
			lim: Ky(e.lim),
			...e.upper ? { upper: !0 } : {}
		};
		case "acc": return {
			t: "acc",
			chr: e.chr,
			body: Ky(e.body)
		};
		case "bar": return {
			t: "bar",
			body: Ky(e.body)
		};
		case "mat": return {
			t: "mat",
			rows: e.rows.map((e) => e.map(Ky))
		};
		default: return {
			t: e.t,
			s: e.s
		};
	}
}
function Jy(e) {
	let t = new Uy(zy(e)), n = [];
	for (; !t.eof();) if (n.push(...Hy(t.seq(() => !1))), !t.eof()) {
		let e = t.next();
		n.push({
			t: "o",
			s: e.v ?? ""
		});
	}
	return Yy(Ky(n));
}
function Yy(e) {
	let t = [];
	for (let n of e) {
		let e = t[t.length - 1];
		n.t === "n" && e?.t === "n" ? e.s += n.s : t.push(n);
	}
	return t;
}
var Xy = (e) => e.length === 1 && [
	"i",
	"n",
	"fn",
	"tx"
].includes(e[0].t) || e.length === 1 && e[0].t === "delim", Zy = (e) => Xy(e) ? Qy(e) : `(${Qy(e)})`;
function Qy(e) {
	return (e || []).map($y).join("");
}
function $y(e) {
	switch (e.t) {
		case "i":
		case "n":
		case "o":
		case "fn": return e.s;
		case "tx": return `"${e.s}"`;
		case "frac": return `${Zy(e.num)}${e.noBar ? "¦" : "/"}${Zy(e.den)}`;
		case "scr": return `${Zy(e.base)}${e.sub ? `_${Zy(e.sub)}` : ""}${e.sup ? `^${Zy(e.sup)}` : ""}`;
		case "rad": return e.deg ? `√(${Qy(e.deg)}&${Qy(e.body)})` : `√${Zy(e.body)}`;
		case "nary": return `${e.chr}${e.sub ? `_${Zy(e.sub)}` : ""}${e.sup ? `^${Zy(e.sup)}` : ""}▒${Zy(e.body)}`;
		case "delim": return `${e.open}${Qy(e.body)}${e.close}`;
		case "func": return `${Qy(e.name)}⁡${Zy(e.arg)}`;
		case "lim": return `${Qy(e.base)}${e.upper ? "┴" : "┬"}${Zy(e.lim)}`;
		case "acc": return `${Zy(e.body)}${e.chr}`;
		case "bar": return `¯${Zy(e.body)}`;
		case "mat": return `■(${e.rows.map((e) => e.map(Qy).join("&")).join("@")})`;
		default: return "";
	}
}
var eb = (e) => Qy(Jy(e)), tb = Object.fromEntries([...Object.entries(Oy).filter(([e]) => [
	"slash",
	"lparen",
	"rparen",
	"lbrack",
	"rbrack",
	"lbrace",
	"rbrace",
	"vert",
	"caret",
	"underscore",
	"amp",
	"at"
].includes(e)).map(([e, t]) => [t, e])]), nb = Object.fromEntries(Object.entries(ky).map(([e, t]) => [t, e])), rb = Object.fromEntries(Object.entries(My).map(([e, t]) => [t, e])), ib = {
	"⟨": "\\langle",
	"⌊": "\\lfloor",
	"⌈": "\\lceil",
	"{": "\\{",
	"‖": "\\|"
}, ab = {
	"⟩": "\\rangle",
	"⌋": "\\rfloor",
	"⌉": "\\rceil",
	"}": "\\}",
	"‖": "\\|"
}, ob = (e) => {
	let t = cb(e);
	return e.length === 1 && ["i", "n"].includes(e[0].t) && [...t].length === 1 ? t : `{${t}}`;
};
function sb(e) {
	return e.t === "o" ? tb[e.s] ? `\\${tb[e.s]} ` : e.s === "−" ? "-" : e.s : e.t === "i" ? /^[A-Za-z]+$/.test(e.s) || !e.s ? e.s : Ry.has(e.s) ? `\\${tb[e.s] || "text"}{${e.s}}` : e.s : e.s;
}
function cb(e) {
	let t = "";
	for (let n of e || []) {
		let e = lb(n);
		if (/[A-Za-z]$/.test(t) && /^[A-Za-z]/.test(e)) {
			let n = (t.match(/(?:^|[^A-Za-z\\])([A-Za-z]+)$/)?.[1] || "") + e.match(/^[A-Za-z]+/)[0], r = /\\[A-Za-z]+$/.test(t);
			t += r || Ny.has(n) || [...Ny].some((e) => n.includes(e)) ? ` ${e}` : e;
		} else /\\[A-Za-z]+$/.test(t) && /^[A-Za-z0-9]/.test(e) ? t += ` ${e}` : t += e;
	}
	return t;
}
function lb(e) {
	switch (e.t) {
		case "i":
		case "n":
		case "o": return sb(e);
		case "fn": return Ny.has(e.s) ? `\\${e.s}` : `\\operatorname{${e.s}}`;
		case "tx": return `\\text{${e.s}}`;
		case "frac": return `\\${e.noBar ? "stack" : "frac"}{${cb(e.num)}}{${cb(e.den)}}`;
		case "scr": return `${e.base.length === 1 && ![
			"scr",
			"nary",
			"func"
		].includes(e.base[0].t) ? lb(e.base[0]) : `{${cb(e.base)}}`}${e.sub ? `_${ob(e.sub)}` : ""}${e.sup ? `^${ob(e.sup)}` : ""}`;
		case "rad": return e.deg ? `\\sqrt[${cb(e.deg)}]{${cb(e.body)}}` : `\\sqrt{${cb(e.body)}}`;
		case "nary": return `${nb[e.chr] ? `\\${nb[e.chr]}` : e.chr}${e.sub ? `_${ob(e.sub)}` : ""}${e.sup ? `^${ob(e.sup)}` : ""}{${cb(e.body)}}`;
		case "delim": {
			let t = e.body.length === 1 ? e.body[0] : null;
			if (t?.t === "frac" && t.noBar && e.open === "(" && e.close === ")") return `\\binom{${cb(t.num)}}{${cb(t.den)}}`;
			if (t?.t === "mat") {
				let n = {
					"()": "pmatrix",
					"[]": "bmatrix",
					"||": "vmatrix",
					"‖‖": "Vmatrix",
					"{": "cases"
				}[e.open + e.close];
				if (n) return `\\${n}${lb(t).slice(7)}`;
			}
			if (e.open === "(" && e.close === ")") return `(${cb(e.body)})`;
			if (e.open === "[" && e.close === "]") return `[${cb(e.body)}]`;
			if (e.open === "|" && e.close === "|") return `|${cb(e.body)}|`;
			if (ib[e.open] && e.close === {
				"⟨": "⟩",
				"⌊": "⌋",
				"⌈": "⌉",
				"{": "}",
				"‖": "‖"
			}[e.open]) return `${ib[e.open]} ${cb(e.body)}${ab[e.close]}`;
			let n = (e, t) => e ? t[e] || {
				"(": "(",
				")": ")",
				"[": "[",
				"]": "]",
				"|": "|"
			}[e] || e : ".";
			return `\\left${n(e.open, ib)} ${cb(e.body)}\\right${n(e.close, ab)}`;
		}
		case "func": return `${e.name.map(lb).join("")}{${cb(e.arg)}}`;
		case "lim": {
			let t = e.base.length === 1 && e.base[0].t === "fn" && Py.has(e.base[0].s) && !e.upper ? `\\${e.base[0].s}_` : null;
			return t ? `${t}${ob(e.lim)}` : `\\${e.upper ? "overset" : "underset"}{${cb(e.lim)}}{${cb(e.base)}}`;
		}
		case "acc": return `\\${rb[e.chr] || "hat"}{${cb(e.body)}}`;
		case "bar": return `\\overline{${cb(e.body)}}`;
		case "mat": return `\\matrix{${e.rows.map((e) => e.map(cb).join(" & ")).join(" \\\\ ")}}`;
		default: return "";
	}
}
var ub = "http://schemas.openxmlformats.org/officeDocument/2006/math", db = (e) => String(e).replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]), fb = (e, t) => `<m:${e} m:val="${db(t)}"/>`;
function pb(e, t, n = !1) {
	return `<m:r>${n ? "<m:rPr><m:sty m:val=\"p\"/></m:rPr>" : ""}${t(n)}<m:t>${db(e)}</m:t></m:r>`;
}
function mb(e, t) {
	let n = "", r = "", i = () => {
		r &&= (n += pb(r, t), "");
	};
	for (let a of e || []) {
		if ([
			"i",
			"n",
			"o"
		].includes(a.t)) {
			r += a.s;
			continue;
		}
		i(), n += gb(a, t);
	}
	return i(), n;
}
var hb = (e, t, n = "e") => `<m:${n}>${mb(e, t)}</m:${n}>`;
function gb(e, t) {
	switch (e.t) {
		case "tx": return pb(e.s, t, !0);
		case "fn": return pb(e.s, t, !0);
		case "frac": return `<m:f>${e.noBar ? `<m:fPr>${fb("type", "noBar")}</m:fPr>` : ""}${hb(e.num, t, "num")}${hb(e.den, t, "den")}</m:f>`;
		case "scr": return e.sub && e.sup ? `<m:sSubSup>${hb(e.base, t)}${hb(e.sub, t, "sub")}${hb(e.sup, t, "sup")}</m:sSubSup>` : e.sub ? `<m:sSub>${hb(e.base, t)}${hb(e.sub, t, "sub")}</m:sSub>` : `<m:sSup>${hb(e.base, t)}${hb(e.sup, t, "sup")}</m:sSup>`;
		case "rad": return `<m:rad>${e.deg ? "" : `<m:radPr>${fb("degHide", "1")}</m:radPr>`}${e.deg ? hb(e.deg, t, "deg") : "<m:deg/>"}${hb(e.body, t)}</m:rad>`;
		case "nary": return `<m:nary><m:naryPr>${`${e.chr === "∫" ? "" : fb("chr", e.chr)}${fb("limLoc", jy(e.chr) ? "subSup" : "undOvr")}${e.sub ? "" : fb("subHide", "1")}${e.sup ? "" : fb("supHide", "1")}`}</m:naryPr>${hb(e.sub || [], t, "sub")}${hb(e.sup || [], t, "sup")}${hb(e.body, t)}</m:nary>`;
		case "delim": {
			let n = `${e.open === "(" ? "" : fb("begChr", e.open)}${e.close === ")" ? "" : fb("endChr", e.close)}`;
			return `<m:d>${n ? `<m:dPr>${n}</m:dPr>` : ""}${hb(e.body, t)}</m:d>`;
		}
		case "func": return `<m:func>${hb(e.name, t, "fName")}${hb(e.arg, t)}</m:func>`;
		case "lim": return e.upper ? `<m:limUpp>${hb(e.base, t)}${hb(e.lim, t, "lim")}</m:limUpp>` : `<m:limLow>${hb(e.base, t)}${hb(e.lim, t, "lim")}</m:limLow>`;
		case "acc": return `<m:acc><m:accPr>${fb("chr", e.chr)}</m:accPr>${hb(e.body, t)}</m:acc>`;
		case "bar": return `<m:bar><m:barPr>${fb("pos", "top")}</m:barPr>${hb(e.body, t)}</m:bar>`;
		case "mat": return `<m:m><m:mPr><m:mcs><m:mc><m:mcPr>${fb("count", Math.max(1, ...e.rows.map((e) => e.length)))}${fb("mcJc", "center")}</m:mcPr></m:mc></m:mcs></m:mPr>${e.rows.map((e) => `<m:mr>${e.map((e) => hb(e, t)).join("")}</m:mr>`).join("")}</m:m>`;
		default: return "";
	}
}
function _b(e, { size: t = 11 } = {}) {
	let n = Math.round(t * 100);
	return `<m:oMathPara xmlns:m="${ub}"><m:oMathParaPr>${fb("jc", "centerGroup")}</m:oMathParaPr><m:oMath>${mb(Jy(e), (e) => `<a:rPr lang="en-US" sz="${n}" b="0" i="${+!e}"><a:latin typeface="Cambria Math" panose="02040503050406030204" pitchFamily="18" charset="0"/></a:rPr>`)}</m:oMath></m:oMathPara>`;
}
var vb = (e) => e.replace(/[\u{1D434}-\u{1D467}\u210E]/gu, (e) => {
	if (e === "ℎ") return "h";
	let t = e.codePointAt(0) - 119860;
	return String.fromCharCode(t < 26 ? 65 + t : 97 + t - 26);
});
function yb(e, t, n) {
	let r = vb(e);
	if (t) return r.trim() ? [n || Ny.has(r.trim()) ? {
		t: "fn",
		s: r.trim()
	} : {
		t: "tx",
		s: r
	}] : [];
	let i = [];
	for (let e of r) if (!/\s/.test(e)) {
		if (/[0-9.]/.test(e) && (/[0-9]/.test(e) || i[i.length - 1]?.t === "n")) {
			let t = i[i.length - 1];
			t?.t === "n" ? t.s += e : i.push({
				t: "n",
				s: e
			});
		} else e === "-" ? i.push({
			t: "o",
			s: "−"
		}) : Iy.has(e) || [
			"(",
			")",
			"[",
			"]",
			"{",
			"}",
			"|",
			"/",
			"&",
			"^",
			"_"
		].includes(e) || Ay.has(e) ? i.push({
			t: "o",
			s: e
		}) : i.push({
			t: "i",
			s: e
		});
	}
	return i;
}
function bb(e) {
	let t = (e, t) => (e?.children || []).filter((e) => e.name === t), n = (e, t) => (e?.children || []).find((e) => e.name === t), r = (e, t) => e?.attrs?.[`m:${t}`] ?? e?.attrs?.[t], i = (e, t, i) => {
		let a = n(n(e, t), i);
		return a ? r(a, "val") ?? "1" : void 0;
	}, a = (e) => e != null && ![
		"0",
		"false",
		"off"
	].includes(e), o = (e) => (e.text || "") + (e.children || []).map(o).join(""), s = 5e4, c = (e, t = !1, n = 0) => {
		let r = [];
		for (let i of e?.children || []) r.push(...l(i, t, n + 1));
		return Yy(r);
	}, l = (e, r, l) => {
		if (l > 64 || --s < 0) return [];
		let u = (t, r = !1) => c(n(e, t), r, l);
		switch (e.name) {
			case "r": {
				let n = t(e, "t").map(o).join("");
				return yb(n, a(i(e, "rPr", "nor")) || i(e, "rPr", "sty") === "p" || r && /^[A-Za-z]{2,}$/.test(n.trim()), r);
			}
			case "f": return [{
				t: "frac",
				num: u("num"),
				den: u("den"),
				...i(e, "fPr", "type") === "noBar" ? { noBar: !0 } : {}
			}];
			case "sSup": return [{
				t: "scr",
				base: u("e", r),
				sub: null,
				sup: u("sup")
			}];
			case "sSub": return [{
				t: "scr",
				base: u("e", r),
				sub: u("sub"),
				sup: null
			}];
			case "sSubSup": return [{
				t: "scr",
				base: u("e", r),
				sub: u("sub"),
				sup: u("sup")
			}];
			case "sPre": return [{
				t: "scr",
				base: [{
					t: "i",
					s: ""
				}],
				sub: u("sub"),
				sup: u("sup")
			}, ...u("e")];
			case "rad": return [{
				t: "rad",
				deg: a(i(e, "radPr", "degHide")) || !c(n(e, "deg"), !1, l).length ? null : u("deg"),
				body: u("e")
			}];
			case "nary": return [{
				t: "nary",
				chr: i(e, "naryPr", "chr") || "∫",
				sub: a(i(e, "naryPr", "subHide")) ? null : u("sub"),
				sup: a(i(e, "naryPr", "supHide")) ? null : u("sup"),
				body: u("e")
			}];
			case "d": {
				let n = i(e, "dPr", "begChr"), r = i(e, "dPr", "endChr"), a = i(e, "dPr", "sepChr") ?? "|", o = t(e, "e").flatMap((e, t) => [...t ? [{
					t: "o",
					s: a
				}] : [], ...c(e, !1, l)]);
				return [{
					t: "delim",
					open: n ?? "(",
					close: r ?? ")",
					body: o
				}];
			}
			case "func": return [{
				t: "func",
				name: u("fName", !0),
				arg: u("e")
			}];
			case "limLow":
			case "limUpp": return [{
				t: "lim",
				base: u("e", r),
				lim: u("lim"),
				...e.name === "limUpp" ? { upper: !0 } : {}
			}];
			case "acc": return [{
				t: "acc",
				chr: i(e, "accPr", "chr") || "̂",
				body: u("e")
			}];
			case "bar": return [{
				t: "bar",
				body: u("e")
			}];
			case "groupChr": return [{
				t: "lim",
				base: u("e"),
				lim: [{
					t: "o",
					s: i(e, "groupChrPr", "chr") || "⏟"
				}],
				...i(e, "groupChrPr", "pos") === "top" ? { upper: !0 } : {}
			}];
			case "m": return [{
				t: "mat",
				rows: t(e, "mr").map((e) => t(e, "e").map((e) => c(e, !1, l)))
			}];
			case "eqArr": return [{
				t: "mat",
				rows: t(e, "e").map((e) => [c(e, !1, l)])
			}];
			case "box":
			case "borderBox":
			case "phant": return u("e", r);
			case "e": return c(e, r, l);
			case "oMath": return c(e, r, l);
			case "oMathPara": return t(e, "oMath").flatMap((e) => c(e, r, l));
			default: return [];
		}
	}, u = (e) => e?.name === "oMathPara" || e?.name === "oMath" ? e : (e?.children || []).map(u).find(Boolean), d = u(e);
	return d ? Ky(l(d, !1, 0)) : [];
}
var xb = (e) => cb(bb(e));
Object.freeze([
	{
		key: "circle",
		label: "Area of Circle",
		source: "A=\\pi r^2"
	},
	{
		key: "binomial",
		label: "Binomial Theorem",
		source: "(x+a)^n=\\sum_{k=0}^{n}{\\binom{n}{k} x^k a^{n-k}}"
	},
	{
		key: "sum",
		label: "Expansion of a Sum",
		source: "(1+x)^n=1+\\frac{nx}{1!}+\\frac{n(n-1)x^2}{2!}+\\cdots"
	},
	{
		key: "fourier",
		label: "Fourier Series",
		source: "f(x)=a_0+\\sum_{n=1}^{\\infty}{\\left(a_n \\cos{\\frac{n\\pi x}{L}}+b_n \\sin{\\frac{n\\pi x}{L}}\\right)}"
	},
	{
		key: "pythagoras",
		label: "Pythagorean Theorem",
		source: "a^2+b^2=c^2"
	},
	{
		key: "quadratic",
		label: "Quadratic Formula",
		source: "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}"
	},
	{
		key: "taylor",
		label: "Taylor Expansion",
		source: "e^x=1+\\frac{x}{1!}+\\frac{x^2}{2!}+\\frac{x^3}{3!}+\\cdots, -\\infty<x<\\infty"
	},
	{
		key: "trig1",
		label: "Trig Identity 1",
		source: "\\sin{\\alpha}\\pm\\sin{\\beta}=2\\sin{\\frac{1}{2}(\\alpha\\pm\\beta)}\\cos{\\frac{1}{2}(\\alpha\\mp\\beta)}"
	},
	{
		key: "trig2",
		label: "Trig Identity 2",
		source: "\\cos{\\alpha}+\\cos{\\beta}=2\\cos{\\frac{1}{2}(\\alpha+\\beta)}\\cos{\\frac{1}{2}(\\alpha-\\beta)}"
	}
]);
//#endregion
//#region src/core/xlsx-equation.js
var Sb = "http://schemas.openxmlformats.org/markup-compatibility/2006", Cb = "http://schemas.microsoft.com/office/drawing/2010/main", wb = {
	left: "l",
	center: "ctr",
	right: "r"
};
function Tb(e) {
	let t = e.style || {}, n = Math.round((t.size || 14.666666666666666) * .75 * 2) / 2, r = Math.round(n * 100), i = /^#[0-9a-f]{6}$/i.test(t.color || "") ? `<a:solidFill><a:srgbClr val="${t.color.slice(1).toUpperCase()}"/></a:solidFill>` : "", a = `<a:pPr algn="${wb[t.align] || "ctr"}"/>`;
	return {
		math: `<a:p>${a}<a14:m>${_b(e.equation, { size: n })}</a14:m><a:endParaRPr lang="en-US" sz="${r}"/></a:p>`,
		fallback: `<a:p>${a}<a:r><a:rPr lang="en-US" sz="${r}" b="0" i="0">${i}<a:latin typeface="Cambria Math" panose="02040503050406030204" pitchFamily="18" charset="0"/></a:rPr><a:t>${Gn(eb(e.equation))}</a:t></a:r><a:endParaRPr lang="en-US" sz="${r}"/></a:p>`
	};
}
function Eb(e, t) {
	return t ? `<mc:AlternateContent xmlns:mc="${Sb}"><mc:Choice xmlns:a14="${Cb}" Requires="a14">${e}</mc:Choice><mc:Fallback>${e.split(t.math).join(t.fallback)}</mc:Fallback></mc:AlternateContent>` : e;
}
var Db = (e, t, n = 0) => {
	if (!e || n > 64) return null;
	if (t.includes(e.name)) return e;
	for (let r of e.children || []) {
		let e = Db(r, t, n + 1);
		if (e) return e;
	}
	return null;
};
function Ob(e) {
	if (e?.name !== "AlternateContent") return e;
	let t = (e.children || []).find((e) => e.name === "Choice" && /\ba14\b/.test(e.attrs?.Requires || ""))?.children?.find((e) => /Anchor$/.test(e.name));
	return t && Db(t, ["oMathPara", "oMath"]) ? t : e;
}
function kb(e) {
	let t = (e?.children || []).find((e) => e.name === "txBody"), n = Db(t, ["oMathPara", "oMath"]);
	if (!n) return null;
	let r = xb(n);
	if (!r.trim()) return null;
	let i = (e, t = 0) => {
		if (!e || t > 64) return null;
		if ([
			"rPr",
			"endParaRPr",
			"defRPr"
		].includes(e.name) && Number(e.attrs?.sz) > 0) return Number(e.attrs.sz) / 100;
		for (let n of e.children || []) {
			let e = i(n, t + 1);
			if (e) return e;
		}
		return null;
	}, a = i(t) || 11, o = Db(t, ["pPr"])?.attrs?.algn, s = (t.children || []).find((e) => e.name === "bodyPr")?.attrs?.anchor;
	return {
		equation: r,
		text: eb(r),
		style: {
			size: Math.round(a * 4 / 3 * 100) / 100,
			align: {
				l: "left",
				r: "right"
			}[o] || "center",
			valign: {
				ctr: "middle",
				b: "bottom"
			}[s] || "top",
			border: !1,
			bg: null
		}
	};
}
//#endregion
//#region src/core/xlsx-smartart.js
var Ab = (e) => Math.round(e * 9525), jb = (e) => e.slice(1, 7).toUpperCase(), Mb = (e, t = null) => W("a:srgbClr", { val: jb(e) }, t != null && t < 1 ? W("a:alpha", { val: Math.round(t * 1e5) }) : void 0), Nb = (e, t) => W("a:solidFill", {}, Mb(e, t));
function Pb(e) {
	if (e.kind === "rect" && !e.flipH) return W("a:prstGeom", { prst: "rect" }, W("a:avLst"));
	if (e.kind === "ellipse") return W("a:prstGeom", { prst: "ellipse" }, W("a:avLst"));
	let t = Math.max(1, Ab(e.w)), n = Math.max(1, Ab(e.h)), r = e.kind === "line", i = nc(e).map(([e, ...t]) => {
		let n = [];
		for (let e = 0; e < t.length; e += 2) n.push(W("a:pt", {
			x: Ab(t[e]),
			y: Ab(t[e + 1])
		}));
		return e === "M" ? W("a:moveTo", {}, n.join("")) : e === "L" ? W("a:lnTo", {}, n.join("")) : e === "C" ? W("a:cubicBezTo", {}, n.join("")) : W("a:close");
	}).join("");
	return W("a:custGeom", {}, W("a:avLst") + W("a:gdLst") + W("a:ahLst") + W("a:cxnLst") + W("a:rect", {
		l: 0,
		t: 0,
		r: "r",
		b: "b"
	}) + W("a:pathLst", {}, W("a:path", {
		w: t,
		h: n,
		...r ? { fill: "none" } : {}
	}, i)));
}
function Fb(e) {
	if (!e.fill) return W("a:noFill");
	let t = e.gloss || e.gradient;
	if (t) {
		let n = t.length === 3 ? [
			0,
			5e4,
			1e5
		] : [0, 1e5];
		return W("a:gradFill", { rotWithShape: 1 }, W("a:gsLst", {}, t.map((t, r) => W("a:gs", { pos: n[r] }, Mb(t, e.fillOpacity))).join("")) + W("a:lin", {
			ang: 54e5,
			scaled: 0
		}));
	}
	return Nb(e.fill, e.fillOpacity);
}
function Ib(e, t) {
	return t.line ? W("a:ln", {
		w: Ab(t.lineWidth || 1.5),
		...e.kind === "line" ? { cap: "rnd" } : {}
	}, Nb(t.line) + W("a:round") + (e.kind === "line" && e.arrow ? W("a:tailEnd", {
		type: "triangle",
		w: "med",
		len: "med"
	}) : "")) : W("a:ln", {}, W("a:noFill"));
}
var Lb = (e) => e.shadow ? W("a:effectLst", {}, W("a:outerShdw", {
	blurRad: Ab(e.shadow.blur * 2),
	dist: Ab(e.shadow.dy),
	dir: 54e5,
	algn: "t",
	rotWithShape: 0
}, Mb("#000000", e.shadow.alpha))) : "";
function Rb(e, t, n, r) {
	if (!e.paras?.length) return "";
	let i = e.textBox, a = {
		lIns: Ab(Math.max(0, i.x - e.x)),
		tIns: Ab(Math.max(0, i.y - e.y)),
		rIns: Ab(Math.max(0, e.x + e.w - i.x - i.w)),
		bIns: Ab(Math.max(0, e.y + e.h - i.y - i.h))
	}, o = {
		top: "t",
		bottom: "b"
	}[e.valign] || "ctr", s = {
		left: "l",
		right: "r"
	}[e.align] || "ctr", c = e.paras.map((i) => {
		let a = Ys(e.paras, i, e.fontSize), o = Math.max(100, Math.round(a.size * 75)), c = W("a:rPr", {
			lang: "en-US",
			sz: o,
			b: 0,
			dirty: 0
		}, Nb(t.text || "#000000") + W("a:latin", { typeface: n }) + W("a:cs", { typeface: n })), l = i.bullet ? W("a:pPr", {
			marL: Ab(a.indent),
			indent: -Ab(a.indent - a.bulletX),
			algn: r ? "r" : "l",
			...r ? { rtl: 1 } : {}
		}, W("a:buFont", { typeface: "Arial" }) + W("a:buChar", { char: "•" })) : W("a:pPr", {
			algn: s,
			...r ? { rtl: 1 } : {}
		}, W("a:buNone")), u = W("a:endParaRPr", {
			lang: "en-US",
			sz: o,
			dirty: 0
		}, Nb(t.text || "#000000"));
		return W("a:p", {}, l + (i.text ? W("a:r", {}, c + W("a:t", {}, Gn(i.text))) : "") + u);
	}).join("");
	return W("xdr:txBody", {}, W("a:bodyPr", {
		wrap: "square",
		...a,
		anchor: o,
		anchorCtr: 0,
		rtlCol: 0
	}, W("a:noAutofit")) + W("a:lstStyle") + c);
}
function zb(e, t, n, { colors: r, font: i = "Calibri" } = {}) {
	let a = ks(r), { shapes: o, colorPlaces: s } = ec(e, e.w, e.h), c = Ab(e.w), l = Ab(e.h), u = (e, t) => W("xdr:nvSpPr", {}, W("xdr:cNvPr", {
		id: e,
		name: t
	}) + W("xdr:cNvSpPr")), d = W("xdr:sp", {
		macro: "",
		textlink: ""
	}, u(n(), "Diagram frame") + W("xdr:spPr", {}, W("a:xfrm", {}, W("a:off", {
		x: 0,
		y: 0
	}) + W("a:ext", {
		cx: c,
		cy: l
	})) + W("a:prstGeom", { prst: "rect" }, W("a:avLst")) + W("a:noFill") + W("a:ln", {}, W("a:noFill")))), f = o.map((t) => {
		let r = Hs(t, e, a, s);
		if (!r.fill && !r.line && !t.paras?.length) return "";
		let o = n(), c = W("a:xfrm", {
			...t.rot ? { rot: Math.round((t.rot % 360 + 360) % 360 * 6e4) } : {},
			...t.flipH ? { flipH: 1 } : {}
		}, W("a:off", {
			x: Ab(t.x),
			y: Ab(t.y)
		}) + W("a:ext", {
			cx: Math.max(1, Ab(t.w)),
			cy: Math.max(1, Ab(t.h))
		})), l = t.paras?.find((e) => e.level === 0)?.text || `Shape ${o}`;
		return W("xdr:sp", {
			macro: "",
			textlink: ""
		}, u(o, l.slice(0, 255)) + W("xdr:spPr", {}, c + Pb(t) + Fb(t.kind === "line" ? { fill: null } : r) + Ib(t, r) + Lb(r)) + Rb(t, r, i, !!e.rtl));
	}).join(""), p = e.decorative ? null : e.description || Os(e);
	return W("xdr:grpSp", {}, W("xdr:nvGrpSpPr", {}, W("xdr:cNvPr", {
		id: t,
		name: e.name || `Diagram ${t}`,
		descr: p
	}, Ra(e.decorative) || void 0) + W("xdr:cNvGrpSpPr")) + W("xdr:grpSpPr", {}, W("a:xfrm", {}, W("a:off", {
		x: 0,
		y: 0
	}) + W("a:ext", {
		cx: c,
		cy: l
	}) + W("a:chOff", {
		x: 0,
		y: 0
	}) + W("a:chExt", {
		cx: c,
		cy: l
	}))) + d + f);
}
var Bb = (e, t) => e?.children?.find((e) => e.name === t), Vb = (e, t) => e?.children?.filter((e) => e.name === t) || [], Hb = (e) => (e?.text || "") + (e?.children || []).map(Hb).join("");
function Ub(e) {
	let t = Vb(Bb(e, "ptLst"), "pt"), n = /* @__PURE__ */ new Map();
	for (let t of Vb(Bb(e, "cxnLst"), "cxn")) {
		if (t.attrs.type && t.attrs.type !== "parOf") continue;
		let e = n.get(t.attrs.srcId) || [];
		e.push({
			id: t.attrs.destId,
			ord: Number(t.attrs.srcOrd) || 0
		}), n.set(t.attrs.srcId, e);
	}
	let r = new Map(t.map((e) => [e.attrs.modelId, e])), i = t.find((e) => e.attrs.type === "doc");
	if (!i) return [];
	let a = [], o = /* @__PURE__ */ new Set(), s = (e, t) => {
		if (!(o.has(e) || a.length >= 300 || t > 6)) {
			o.add(e);
			for (let i of (n.get(e) || []).sort((e, t) => e.ord - t.ord)) {
				let e = r.get(i.id);
				if (!e || e.attrs.type && e.attrs.type !== "node") continue;
				let n = Bb(e, "t");
				a.push({
					text: Vb(n, "p").map(Hb).join(" ").replace(/\s+/g, " ").trim(),
					level: t
				}), s(i.id, t + 1);
			}
		}
	};
	return s(i.attrs.modelId, 0), Ts(a);
}
function Wb(e = "") {
	let t = String(e).toLowerCase().replace(/^.*\//, "");
	return [
		[/horizontalorg|hierarchy2|horizontalhierarchy|horizontalmultilevel/, "horizontalHierarchy"],
		[/orgchart|hierarchy\d*$|^hierarchy|namedhierarchy/, "orgChart"],
		[/hierarchylist|lined|^hlist/, "hierarchyList"],
		[/table/, "tableHierarchy"],
		[/radial|cycle4|cycle5|cycle6/, "radialCycle"],
		[/segmented|cycle3|pie/, "segmentedCycle"],
		[/cycle/, "basicCycle"],
		[/venn/, "basicVenn"],
		[/target/, "target"],
		[/balance/, "balance"],
		[/equation/, "equation"],
		[/arrow2|arrow4|opposing|counterbalance/, "opposingArrows"],
		[/matrix/, "basicMatrix"],
		[/invertedpyramid/, "invertedPyramid"],
		[/pyramid/, "basicPyramid"],
		[/chevron|hchevron|vchevron/, "chevronProcess"],
		[/timeline/, "timeline"],
		[/stepup/, "stepUpProcess"],
		[/bending|snake/, "bendingProcess"],
		[/process2|vprocess|vertical.*process/, "verticalProcess"],
		[/arrow|process/, "basicProcess"],
		[/vlist|vertical/, "verticalBulletList"],
		[/hlist|horizontal/, "horizontalBulletList"],
		[/list|default/, "blockList"]
	].find(([e]) => e.test(t))?.[1] || "blockList";
}
function Gb(e, t, n) {
	let r = Bb(Bb(e, "drawing"), "spTree") || Bb(e, "spTree");
	if (!r) return null;
	let i = Vb(r, "sp").map((e) => ({
		...e,
		children: e.children.filter((e) => e.name !== "txXfrm")
	}));
	if (!i.length) return null;
	let a = {
		name: "ext",
		attrs: {
			cx: String(t),
			cy: String(n)
		},
		children: []
	};
	return {
		name: "grpSp",
		attrs: {},
		children: [
			{
				name: "nvGrpSpPr",
				attrs: {},
				children: [{
					name: "cNvPr",
					attrs: {
						id: "1",
						name: "Diagram"
					},
					children: []
				}, {
					name: "cNvGrpSpPr",
					attrs: {},
					children: []
				}]
			},
			{
				name: "grpSpPr",
				attrs: {},
				children: [{
					name: "xfrm",
					attrs: {},
					children: [
						{
							name: "off",
							attrs: {
								x: "0",
								y: "0"
							},
							children: []
						},
						a,
						{
							name: "chOff",
							attrs: {
								x: "0",
								y: "0"
							},
							children: []
						},
						{
							...a,
							name: "chExt"
						}
					]
				}]
			},
			{
				name: "sp",
				attrs: {},
				children: [{
					name: "nvSpPr",
					attrs: {},
					children: [{
						name: "cNvPr",
						attrs: {
							id: "2",
							name: "Frame"
						},
						children: []
					}, {
						name: "cNvSpPr",
						attrs: {},
						children: []
					}]
				}, {
					name: "spPr",
					attrs: {},
					children: [
						{
							name: "xfrm",
							attrs: {},
							children: [{
								name: "off",
								attrs: {
									x: "0",
									y: "0"
								},
								children: []
							}, a]
						},
						{
							name: "prstGeom",
							attrs: { prst: "rect" },
							children: [{
								name: "avLst",
								attrs: {},
								children: []
							}]
						},
						{
							name: "noFill",
							attrs: {},
							children: []
						},
						{
							name: "ln",
							attrs: {},
							children: [{
								name: "noFill",
								attrs: {},
								children: []
							}]
						}
					]
				}]
			},
			...i.map((e, t) => ({
				...e,
				name: "sp",
				children: [{
					name: "nvSpPr",
					attrs: {},
					children: [{
						name: "cNvPr",
						attrs: {
							id: String(t + 3),
							name: `Shape ${t + 3}`
						},
						children: []
					}, {
						name: "cNvSpPr",
						attrs: {},
						children: []
					}]
				}, ...e.children.filter((e) => e.name !== "nvSpPr")]
			}))
		]
	};
}
//#endregion
//#region src/core/xlsx-charts.js
var Kb = (e) => e.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (e, t) => {
	if (t[0] !== "#") return {
		amp: "&",
		lt: "<",
		gt: ">",
		quot: "\"",
		apos: "'"
	}[t.toLowerCase()];
	let n = /^#x/i.test(t), r = parseInt(t.slice(n ? 2 : 1), n ? 16 : 10);
	return r > 0 && r <= 1114111 ? String.fromCodePoint(r) : e;
});
function qb(e) {
	let t = { children: [] }, n = [t];
	for (let t of (e || "").matchAll(/<!--[\s\S]*?-->|<\?[^>]*\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<[^>]*>|[^<]+/g)) {
		let e = t[0], r = n[n.length - 1];
		if (t[1] != null) {
			r.text = (r.text || "") + t[1];
			continue;
		}
		if (/^<[!?]/.test(e)) continue;
		if (e.startsWith("</")) {
			n.length > 1 && n.pop();
			continue;
		}
		if (e[0] !== "<") {
			r.text = (r.text || "") + Kb(e);
			continue;
		}
		let i = e.match(/^<([\w:.-]+)/)?.[1];
		if (!i) continue;
		let a = {
			name: i.split(":").pop(),
			attrs: {},
			children: []
		};
		for (let t of e.matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) a.attrs[t[1]] = Kb(t[2] ?? t[3]);
		r.children.push(a), e.endsWith("/>") || n.push(a);
	}
	return t;
}
var J = (e, t) => e?.children.find((e) => e.name === t), Jb = (e, t) => {
	let n = J(e, t);
	if (!n) return {};
	let r = n.attrs.val?.trim();
	return r == null || [
		"1",
		"true",
		"0",
		"false"
	].includes(r) ? { [t]: !["0", "false"].includes(r) } : {};
}, Yb = (e) => Jb(e, "roundedCorners"), Xb = (e) => {
	for (let t of J(e, "extLst")?.children || []) {
		let e = Jb(t, "showDataLabelsRange").showDataLabelsRange;
		if (typeof e == "boolean") return { showRange: e };
	}
	return {};
}, Zb = (e, t) => {
	let n = J(e, "ln");
	return {
		stroke: t(n),
		strokeWidth: n?.attrs.w == null ? null : Number(n.attrs.w) / 9525,
		strokeDash: J(n, "prstDash")?.attrs.val
	};
};
function Qb(e, t) {
	if (!e) return e;
	let n = e.name === "grpSp" ? "grpSpPr" : "spPr", r = J(e, n), i = J(r, "xfrm"), a = J(i, "ext");
	if (Number(a?.attrs.cx) >= 0 && Number(a?.attrs.cy) >= 0 && (e.name === "cxnSp" || Number(a.attrs.cx) > 0 && Number(a.attrs.cy) > 0)) return e;
	let o = (e, t = {}, n = []) => ({
		name: e,
		attrs: t,
		children: n
	}), s = {
		cx: Number(a?.attrs.cx) > 0 ? a.attrs.cx : t.w * 9525,
		cy: Number(a?.attrs.cy) > 0 ? a.attrs.cy : t.h * 9525
	}, c = o("xfrm", { ...i?.attrs }, [
		J(i, "off") || o("off", {
			x: 0,
			y: 0
		}),
		o("ext", s),
		...(i?.children || []).filter((e) => !["off", "ext"].includes(e.name))
	]), l = o(n, { ...r?.attrs }, [c, ...(r?.children || []).filter((e) => e.name !== "xfrm")]);
	return {
		...e,
		children: [l, ...e.children.filter((e) => e.name !== n)]
	};
}
var Y = (e, t) => e?.children.filter((e) => e.name === t) || [], X = (e, ...t) => t.reduce(J, e), $b = (e, t) => (e?.children || []).flatMap((e) => e.name === t ? [e] : $b(e, t));
function ex(e) {
	let t = {}, n = X(e, "blipFill", "blip"), r = (e) => Number(String(e).replace(/%$/, "")) / (String(e).endsWith("%") ? 100 : 1e5), i = J(n, "lum");
	if (i) {
		let e = i.attrs.bright == null ? 0 : r(i.attrs.bright), n = i.attrs.contrast == null ? 0 : r(i.attrs.contrast);
		Number.isFinite(e) && Number.isFinite(n) && (e || n) && (t.adjust = {
			brightness: e,
			contrast: n
		});
	}
	J(n, "grayscl") && (t.recolor = "grayscale");
	let a = J(n, "alphaModFix");
	if (a) {
		let e = a.attrs.amt == null ? 1 : r(a.attrs.amt);
		Number.isFinite(e) && e < 1 && (t.transparency = Math.max(0, 1 - e));
	}
	let o = X(e, "spPr", "prstGeom")?.attrs.prst;
	(o === "roundRect" || o === "ellipse") && (t.shape = o);
	let s = X(e, "spPr", "ln"), c = X(s, "solidFill", "srgbClr")?.attrs.val;
	s && /^[\da-f]{6}$/i.test(c || "") && Number(s.attrs.w) > 0 && (t.outline = {
		width: Number(s.attrs.w) / 9525,
		color: `#${c.toLowerCase()}`
	}), X(e, "spPr", "effectLst", "outerShdw") && (t.shadow = !0);
	let l = $b(X(e, "nvPicPr", "cNvPicPr"), "cameraTool")[0]?.attrs.cellRange;
	return typeof l == "string" && l.trim() && (t.pictureRef = l.trim().replace(/^=/, "")), t;
}
var Z = (e, t) => J(e, t)?.attrs.val, Q = (e, t) => {
	let n = Z(e, t);
	return n != null && Number.isFinite(Number(n)) ? Number(n) : null;
}, $ = (e) => e?.text || "", tx = (e) => $b(e, "t").map($).join("");
function nx(e, t, n = 0) {
	if (La(e) && (t = {
		...t,
		decorative: !0
	}), e?.name !== "grpSp" || n > 16) return [{
		node: e,
		geometry: t
	}];
	let r = X(e, "grpSpPr", "xfrm"), i = J(r, "chOff"), a = J(r, "chExt"), o = Number(a?.attrs.cx), s = Number(a?.attrs.cy);
	if (!(o > 0 && s > 0) || Number(r?.attrs.rot) || ["1", "true"].includes(r?.attrs.flipH) || ["1", "true"].includes(r?.attrs.flipV)) return [{
		node: e,
		geometry: t
	}];
	let c = [];
	for (let r of e.children) {
		if (![
			"sp",
			"cxnSp",
			"pic",
			"grpSp",
			"graphicFrame"
		].includes(r.name)) continue;
		let e = r.name === "graphicFrame" ? J(r, "xfrm") : X(r, r.name === "grpSp" ? "grpSpPr" : "spPr", "xfrm"), a = J(e, "off"), l = J(e, "ext"), u = Number(a?.attrs.x), d = Number(a?.attrs.y), f = Number(l?.attrs.cx), p = Number(l?.attrs.cy);
		if (![
			u,
			d,
			f,
			p
		].every(Number.isFinite) || f < 0 || p < 0 || !["sp", "cxnSp"].includes(r.name) && (!f || !p)) continue;
		let m = {
			...t,
			dx: t.dx + (u - Number(i?.attrs.x || 0)) * t.w / o,
			dy: t.dy + (d - Number(i?.attrs.y || 0)) * t.h / s,
			w: f * t.w / o,
			h: p * t.h / s
		};
		if (t.cellAnchor) {
			let [e, n, r, a] = t.cellAnchor.box ?? [
				0,
				0,
				1,
				1
			];
			m.cellAnchor = {
				...t.cellAnchor,
				box: [
					e + (u - Number(i?.attrs.x || 0)) / o * r,
					n + (d - Number(i?.attrs.y || 0)) / s * a,
					f / o * r,
					p / s * a
				]
			};
		}
		if (c.push(...nx(r, m, n + 1)), c.length > 5e3) break;
	}
	return c;
}
function rx(e, t) {
	if (!t || /[?#]|^[a-z][\w+.-]*:/i.test(t) || t.startsWith("//")) return null;
	let n = t.startsWith("/") ? [] : e.split("/").slice(0, -1);
	for (let e of t.split("/")) if (!(!e || e === ".")) {
		if (e === "..") {
			if (!n.length) return null;
			n.pop();
		} else n.push(e);
	}
	return n.join("/");
}
async function ix(e, t = [], n = /* @__PURE__ */ new Map(), { splitGroups: r = () => null } = {}) {
	let i = /* @__PURE__ */ new Map(), a = e.files || {}, o = (e) => a[e]?.content ? new TextDecoder().decode(a[e].content) : "";
	if (!Object.keys(a).some((e) => e.endsWith(".rels") && /\/drawing["']/.test(o(e)))) return /* @__PURE__ */ new Map();
	let s = Object.keys(a).some((e) => /\/(?:drawings|diagrams)\/[^/]+\.xml$/.test(e) && /<(?:\w+:)?prstGeom\b/.test(o(e))) ? (await import("./drawingml-presets-DLuAat5M.js")).default : {}, c, l, u = /* @__PURE__ */ new Map(), d = (e) => (i.has(e) || i.set(e, qb(o(e))), i.get(e)), f = (e, t, n) => {
		let r = e.lastIndexOf("/"), i = `${e.slice(0, r + 1)}_rels/${e.slice(r + 1)}.rels`, a = $b(d(i), "Relationship").find((e) => e.attrs.Id === t && e.attrs.Type?.endsWith(`/${n}`) && e.attrs.TargetMode !== "External");
		return a ? rx(e, a.attrs.Target) : null;
	}, p = (e, t) => {
		let n = e.children?.find((e) => /^nv/.test(e.name)), r = J(J(n, "cNvPr"), "hlinkClick");
		if (!r) return {};
		let i = t.lastIndexOf("/"), a = `${t.slice(0, i + 1)}_rels/${t.slice(i + 1)}.rels`, o = $b(d(a), "Relationship").find((e) => e.attrs.Id === r.attrs["r:id"] && e.attrs.Type?.endsWith("/hyperlink"));
		return o?.attrs.Target ? {
			hyperlink: o.attrs.Target,
			...r.attrs.tooltip ? { hyperlinkTooltip: r.attrs.tooltip } : {}
		} : {};
	}, m = async (e, t) => {
		let n = X(e, "blipFill", "blip"), r = f(t, $b(n, "svgBlip")[0]?.attrs["r:embed"], "image"), i = a[r]?.content, o = /\.svg$/i.test(r || "") && i?.length && i.length <= 16777216 ? r : f(t, n?.attrs["r:embed"], "image"), s = a[o]?.content, c = o?.split(".").pop().toLowerCase(), d = {
			png: "png",
			jpg: "jpeg",
			jpeg: "jpeg",
			gif: "gif",
			webp: "webp",
			emf: "x-emf",
			svg: "svg+xml"
		}[c];
		if (!s?.length || !d || s.length > 16777216) return null;
		if (!u.has(o)) {
			let e = "";
			for (let t = 0; t < s.length; t += 8192) e += String.fromCharCode(...s.subarray(t, t + 8192));
			let t = `data:image/${d};base64,${btoa(e)}`;
			if (c === "emf") {
				l ||= (await import("./emf-Ctzh1wDS.js")).emfSvg;
				let e = l(s);
				u.set(o, e ? {
					src: `data:image/svg+xml;base64,${btoa(e)}`,
					nativeSrc: t
				} : null);
			} else u.set(o, { src: t });
		}
		return u.get(o);
	}, h = $b(d("xl/_rels/workbook.xml.rels"), "Relationship").find((e) => e.attrs.Type?.endsWith("/theme") && e.attrs.TargetMode !== "External"), g = e.Themes?.raw || o(h && rx("xl/workbook.xml", h.attrs.Target)), _ = qb(g), v = $b(_, "clrScheme")[0], y = e.Themes || {
		raw: g,
		themeElements: { clrScheme: [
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
		].map((e) => {
			let t = J(v, e)?.children[0];
			return { rgb: t?.attrs.lastClr || t?.attrs.val };
		}) }
	}, b = Number(e.Styles?.Fonts?.[0]?.sz), x = b > 0 && b <= 300 ? b * 4 / 3 : 44 / 3, S = $b(_, "fmtScheme")[0], C = (e, t) => ut(e === "+mj-lt" ? X($b(_, "majorFont")[0], "latin")?.attrs.typeface : e === "+mn-lt" ? X($b(_, "minorFont")[0], "latin")?.attrs.typeface : e, { literal: !0 }) || t, w = {
		bg1: 0,
		lt1: 0,
		tx1: 1,
		dk1: 1,
		bg2: 2,
		lt2: 2,
		tx2: 3,
		dk2: 3,
		accent1: 4,
		accent2: 5,
		accent3: 6,
		accent4: 7,
		accent5: 8,
		accent6: 9,
		hlink: 10,
		folHlink: 11
	}, T = {
		white: "ffffff",
		black: "000000",
		red: "ff0000",
		green: "008000",
		blue: "0000ff",
		yellow: "ffff00",
		cyan: "00ffff",
		magenta: "ff00ff",
		gray: "808080",
		ltGray: "d3d3d3",
		dkGray: "a9a9a9"
	}, E = (e) => {
		if (J(e, "noFill")) return "none";
		let t = J(e, "solidFill")?.children.find((e) => [
			"srgbClr",
			"schemeClr",
			"sysClr",
			"prstClr"
		].includes(e.name));
		if (!t || Q(t, "alpha") === 0) return null;
		let n = t.name === "schemeClr" ? y?.themeElements?.clrScheme?.[w[t.attrs.val]]?.rgb : t.name === "prstClr" ? T[t.attrs.val] : t.attrs.lastClr || t.attrs.val;
		return /^[a-f\d]{6}$/i.test(n || "") ? tr(`#${n}`, t.children) : null;
	}, D = (e) => {
		if (J(e, "noFill")) return "none";
		let t = J(e, "solidFill")?.children.find((e) => [
			"srgbClr",
			"schemeClr",
			"sysClr",
			"prstClr"
		].includes(e.name));
		if (!t) return null;
		let n = t.name === "schemeClr" ? y?.themeElements?.clrScheme?.[w[t.attrs.val]]?.rgb : t.name === "prstClr" ? T[t.attrs.val] : t.attrs.lastClr || t.attrs.val;
		if (!/^[a-f\d]{6}$/i.test(n || "")) return null;
		let r = 1;
		for (let e of t.children) {
			let t = Number(e.attrs.val) / 1e5;
			Number.isFinite(t) && (e.name === "alpha" ? r = t : e.name === "alphaMod" ? r *= t : e.name === "alphaOff" && (r += t), r = Math.max(0, Math.min(1, r)));
		}
		if (!r) return "none";
		let i = tr(`#${n}`, t.children);
		return r === 1 ? i : i + Math.round(r * 255).toString(16).padStart(2, "0");
	}, O = (e, t = {}) => {
		let n = $b(e, "defRPr")[0] || $b(e, "rPr")[0], r = {};
		for (let [e, t] of [["b", "bold"], ["i", "italic"]]) {
			let i = n?.attrs[e]?.trim();
			[
				"0",
				"1",
				"false",
				"true"
			].includes(i) && (r[t] = ["1", "true"].includes(i));
		}
		return {
			...t,
			...n?.attrs.sz ? { size: Number(n.attrs.sz) / 75 } : {},
			font: C(J(n, "latin")?.attrs.typeface, t.font || C("+mn-lt", "arial")),
			color: E(n) || t.color || "#000000",
			...r
		};
	}, ee = (e) => {
		let t = $b(e, "defRPr")[0] || $b(e, "rPr")[0];
		if (!t) return {};
		let n = J(t, "latin")?.attrs.typeface, r = E(t);
		return {
			...t.attrs.sz ? { size: Number(t.attrs.sz) / 75 } : {},
			...n ? { font: C(n, "arial") } : {},
			...r ? { color: r } : {},
			...Object.fromEntries([["b", "bold"], ["i", "italic"]].flatMap(([e, n]) => [
				"0",
				"1",
				"false",
				"true"
			].includes(t.attrs[e]) ? [[n, ["1", "true"].includes(t.attrs[e])]] : []))
		};
	}, te = (e) => {
		let t = J(e, "majorGridlines"), n = X(t, "spPr", "ln");
		return {
			visible: !!t && D(n) !== "none",
			...t ? { style: {
				color: D(n),
				width: n?.attrs.w == null ? null : Number(n.attrs.w) / 9525
			} } : {}
		};
	}, ne = (e) => {
		let t = X(e, "spPr", "ln"), n = (t) => J(e, t) ? Z(e, t) ?? "cross" : null;
		return {
			color: D(t),
			width: t?.attrs.w == null ? null : Number(t.attrs.w) / 9525,
			dash: Z(t, "prstDash"),
			majorTick: n("majorTickMark"),
			minorTick: n("minorTickMark"),
			minorUnit: Q(e, "minorUnit"),
			minorTimeUnit: Z(e, "minorTimeUnit"),
			tickSkip: Q(e, "tickMarkSkip")
		};
	}, re = (e) => {
		let t = Number(e), n = e == null || String(e).trim() === "" || !Number.isInteger(t) || t < -2147483648 || t > 2147483647 || [-6e7, -60000001].includes(t);
		return {
			angle: n ? 0 : t / 6e4,
			auto: n
		};
	}, ie = (e) => {
		let t = X(e, "layout", "manualLayout");
		if (!t) return null;
		let n = Object.fromEntries([
			"x",
			"y",
			"w",
			"h"
		].map((e) => [e, Q(t, e)]).filter(([, e]) => e != null));
		return Object.keys(n).length ? n : null;
	}, ae = (e) => $(X(e, "numRef", "f") || X(e, "strRef", "f") || X(e, "multiLvlStrRef", "f")).replace(/^\[0\]!/, ""), k = (e) => {
		let t = J(e, "v");
		if (t) return $(t);
		let n = X(e, "strRef", "strCache")?.children.find((e) => e.name === "pt" && /^\+?0+$/.test(e.attrs.idx?.trim() || "")), r = J(n, "v");
		return r ? $(r) : void 0;
	}, oe = (e, t = "title") => {
		let n = ae(J(e, "tx"));
		return {
			[t]: tx(e),
			...n ? {
				[`${t}Ref`]: n,
				[`${t}NativeText`]: k(J(e, "tx"))
			} : {}
		};
	}, A = (e) => {
		let t = ae(e);
		if (!J(e, "multiLvlStrRef")) return t;
		let n;
		try {
			let e = ve(t);
			e.type === "ref" && (n = e.ref);
		} catch {}
		return !n || n.kind !== "range" ? t : Oe(n.r2 - n.r1 >= n.c2 - n.c1 ? {
			...n,
			c1: n.c2,
			absC1: n.absC2
		} : {
			...n,
			r1: n.r2,
			absR1: n.absR2
		});
	}, se = (e) => $(X(e, "numRef", "numCache", "formatCode") || X(e, "numLit", "formatCode")), ce = (e) => {
		if (!e) return;
		let t = [];
		for (let n of Y(e, "pt").slice(0, 5e3)) {
			let e = Number(n.attrs.idx);
			String(n.attrs.idx ?? "").trim() && Number.isInteger(e) && e >= 0 && e < 5e3 && (t[e] = $(J(n, "v")).slice(0, 32767));
		}
		return Array.from(t, (e) => e ?? null);
	}, le = (e) => ce(X(e, "strRef", "strCache")), ue = (e) => {
		let t = X(e, "numRef", "numCache") || J(e, "numLit"), n = [];
		for (let e of Y(t, "pt").slice(0, 5e3)) {
			let t = Number(e.attrs.idx), r = e.attrs.formatCode;
			String(e.attrs.idx ?? "").trim() && Number.isInteger(t) && t >= 0 && t < 5e3 && (n[t] = typeof r == "string" && r ? r : null);
		}
		for (; n.length && n.at(-1) == null;) n.pop();
		return n.length ? Array.from(n, (e) => e ?? null) : void 0;
	}, j = (e) => {
		let t = J(e, "numLit") || J(e, "strLit");
		if (!t) return null;
		let n = [], r = t.name === "numLit";
		for (let e of Y(t, "pt").slice(0, 5e3)) {
			let t = Number(e.attrs.idx), i = $(J(e, "v"));
			!Number.isInteger(t) || t < 0 || t >= 5e3 || (n[t] = r ? i.trim() && Number.isFinite(Number(i)) ? Number(i) : null : i);
		}
		return Array.from({ length: Math.min(5e3, Math.max(n.length, Q(t, "ptCount") || 0)) }, (e, t) => n[t] ?? null);
	}, de = (e, t = !1) => {
		let n = J(e, "gradFill"), r = J(n, "lin");
		if (!r) return null;
		let i = Y(J(n, "gsLst"), "gs").map((e) => {
			let t = e.children.find((e) => [
				"srgbClr",
				"schemeClr",
				"sysClr",
				"prstClr"
			].includes(e.name)), n = t && E({ children: [{
				name: "solidFill",
				children: [{
					...t,
					children: []
				}]
			}] }), r = 1;
			for (let e of t?.children || []) {
				let t = Number(e.attrs.val) / 1e5;
				e.name === "alpha" ? r = t : e.name === "alphaMod" ? r *= t : e.name === "alphaOff" && (r += t), r = Math.max(0, Math.min(1, r));
			}
			return n ? {
				offset: Number(e.attrs.pos) / 1e5,
				color: tr(n, t.children),
				opacity: r
			} : null;
		}).filter(Boolean);
		return i.length ? {
			angle: Number(r.attrs.ang || 0) / 6e4,
			stops: i,
			...t ? { scaled: ["1", "true"].includes(r.attrs.scaled) } : {}
		} : null;
	}, fe = (e, t, n, r, i) => {
		let a = Y(r, "ser");
		if (a.length !== 1) return null;
		let o = a[0], s = ae(J(o, "val")), c = Object.fromEntries([["categories", J(o, "cat")], ["values", J(o, "val")]].map(([e, t]) => [e, j(t)]).filter(([, e]) => e != null));
		if (!s && !c.values) return null;
		let l = J(t, "title"), u = J(t, "legend"), d = O(J(e, "txPr"), { size: 14.67 }), f = {
			t: "top",
			r: "right",
			l: "right",
			tr: "right"
		}[Z(u, "legendPos")] || "bottom", p = (e, t, n = !1) => {
			let r = {
				...t,
				style: O(J(e, "txPr") || J(e, "tx"), t.style)
			}, i = X(Y(J(e, "extLst"), "ext").find((e) => e.attrs.uri?.toUpperCase() === "{CE6537A1-D6FC-4F65-9D91-7224C49458BB}"), "layout", "manualLayout");
			if (i) {
				let e = Object.fromEntries((n ? ["w", "h"] : [
					"x",
					"y",
					"w",
					"h"
				]).map((e) => [e, Q(i, e)]).filter(([, e]) => Number.isFinite(e)));
				Object.keys(e).length && (r.extensionLayout = e);
			}
			for (let [t, n] of Object.entries({
				category: "showCatName",
				value: "showVal",
				percent: "showPercent",
				series: "showSerName",
				hidden: "delete",
				leaderLines: "showLeaderLines"
			})) J(e, n) && (r[t] = Z(e, n) !== "0" && Z(e, n) !== "false");
			J(e, "separator") && (r.separator = $(J(e, "separator"))), J(e, "numFmt") && (r.numberFormat = J(e, "numFmt").attrs.formatCode), Z(e, "dLblPos") && (r.position = Z(e, "dLblPos"));
			let a = X(e, "tx", "rich");
			return a && (r.content = Y(a, "p").flatMap((e, t) => [...t ? [{
				kind: "text",
				text: "\n"
			}] : [], ...e.children.flatMap((e) => {
				if (e.name === "br") return [{
					kind: "text",
					text: "\n"
				}];
				if (!["r", "fld"].includes(e.name)) return [];
				let t = e.name === "fld" && {
					CATEGORYNAME: "category",
					VALUE: "value",
					PERCENTAGE: "percent",
					SERIESNAME: "series"
				}[e.attrs.type];
				return [t ? { kind: t } : {
					kind: "text",
					text: tx(e)
				}];
			})])), r;
		}, m = p(J(r, "dLbls"), {
			style: d,
			separator: ", ",
			position: r.name === "doughnutChart" ? "ctr" : "bestFit"
		}), h = J(o, "dLbls"), g = p(h, m), _ = /* @__PURE__ */ new Map();
		for (let e of [...Y(J(r, "dLbls"), "dLbl"), ...Y(h, "dLbl")]) {
			let t = Q(e, "idx");
			_.set(t, {
				...p(e, _.get(t) || {
					...g,
					extensionLayout: void 0
				}, !0),
				index: t,
				dx: ie(e)?.x || 0,
				dy: ie(e)?.y || 0
			});
		}
		let v = X(o, "spPr", "ln"), y = r.name === "ofPieChart" ? {
			kind: Z(r, "ofPieType") === "bar" ? "bar" : "pie",
			split: (Z(r, "splitType") ?? "pos") === "pos" && Q(r, "splitPos") >= 1 ? Math.round(Q(r, "splitPos")) : 3,
			secondSize: Q(r, "secondPieSize") ?? 75,
			gap: Q(r, "gapWidth") ?? 100
		} : null;
		return {
			type: r.name === "doughnutChart" ? "donut" : "pie",
			range: {
				r1: 0,
				c1: 0,
				r2: 0,
				c2: 0
			},
			...i,
			...y ? { ofPie: y } : {},
			...Q(o, "explosion") > 0 ? { explosion: Q(o, "explosion") } : {},
			...oe(l),
			legend: !!u,
			legendPos: f,
			includeHidden: Z(t, "plotVisOnly") === "0",
			sourceRefs: [{
				name: $(X(o, "tx", "v")),
				nameRef: $(X(o, "tx", "strRef", "f")),
				nativeNameText: k(J(o, "tx")),
				categories: A(J(o, "cat")),
				values: s,
				categoryFormat: se(J(o, "cat")),
				categoryPointFormats: ue(J(o, "cat")),
				nativeCategoryTexts: le(J(o, "cat")),
				valueFormat: se(J(o, "val")),
				valuePointFormats: ue(J(o, "val")),
				literal: c
			}],
			appearance: {
				...J(e, "txPr") ? { textStyle: d } : {},
				...Yb(e),
				...pe(e, t, n, l, u, [o]),
				background: E(J(e, "spPr")) || "#ffffff",
				border: E(X(e, "spPr", "ln")) !== "none",
				plot: ie(n),
				title: ie(l),
				legend: ie(u),
				legendPos: f,
				titleStyle: O(l, {
					...d,
					size: 24
				}),
				legendStyle: O(J(u, "txPr"), d),
				legendHidden: Y(u, "legendEntry").filter((e) => ["1", "true"].includes(Z(e, "delete"))).map((e) => Q(e, "idx")),
				pointColors: [Y(o, "dPt").map((e) => ({
					index: Q(e, "idx"),
					color: E(J(e, "spPr"))
				}))],
				pie: {
					holeSize: Q(r, "holeSize") ?? 50,
					firstSliceAngle: Q(r, "firstSliceAng") ?? 0,
					color: E(J(o, "spPr")),
					varyColors: !["0", "false"].includes(Z(r, "varyColors")),
					stroke: E(v),
					strokeWidth: Number(v?.attrs.w || 9525) / 9525,
					points: Y(o, "dPt").filter((e) => X(e, "spPr", "ln")).map((e) => ({
						index: Q(e, "idx"),
						stroke: E(X(e, "spPr", "ln")),
						strokeWidth: X(e, "spPr", "ln")?.attrs.w == null ? null : Number(X(e, "spPr", "ln").attrs.w) / 9525
					})),
					labels: {
						...g,
						points: [..._.values()]
					}
				}
			}
		};
	}, pe = (e, t, n, r, i, a = []) => {
		let o = X(e, "spPr", "ln"), s = E(o), c = (e) => {
			let t = E(J(e, "spPr")), n = E(X(e, "spPr", "ln"));
			return t || n ? {
				fill: t,
				stroke: n
			} : null;
		}, l = (e) => {
			let t = X(e, "spPr", "effectLst"), n = J(t, "glow"), r = !!J(t, "outerShdw"), i = n ? E({ children: [{
				name: "solidFill",
				attrs: {},
				children: n.children
			}] }) : null;
			return r || i ? {
				shadow: r,
				glow: i && i !== "none" ? i : null
			} : null;
		}, u = Object.fromEntries([
			["chartArea", e],
			["plotArea", n],
			["title", r],
			["legend", i],
			...a.map((e, t) => [`series:${t}`, e])
		].map(([e, t]) => [e, t && l(t)]).filter(([, e]) => e)), d = Z(t, "dispBlanksAs");
		return {
			...s && s !== "none" ? { borderColor: s } : {},
			...o?.attrs.w != null && Number.isFinite(Number(o.attrs.w)) ? { borderWidth: Number(o.attrs.w) / 9525 } : {},
			...[
				"gap",
				"zero",
				"span"
			].includes(d) ? { blanks: d } : {},
			...c(r) ? { titleBox: c(r) } : {},
			...c(i) ? { legendBox: c(i) } : {},
			...Object.keys(u).length ? { effects: u } : {}
		};
	}, me = (e, t, n, r, i) => {
		let a = r[0].attrs.layoutId, o = a === "treemap" || a === "sunburst", s = o || a === "funnel" ? r.slice(0, 1) : r, c = Y(J(e, "chartData"), "data"), l = (e) => ["1", "true"].includes(e), u = s.map((e) => {
			let t = c.find((t) => t.attrs.id === Z(e, "dataId")), n = Y(t, "strDim").find((e) => e.attrs.type === "cat") || Y(t, "numDim").find((e) => e.attrs.type === "cat"), r = Y(t, "numDim").find((e) => ["val", "size"].includes(e.attrs.type)), i = (e) => Y(J(e, "lvl"), "pt").reduce((e, t) => {
				let n = Number(t.attrs.idx);
				return Number.isInteger(n) && n >= 0 && n < 5e3 && (e[n] = $(t)), e;
			}, []), a = Number(J(r, "lvl")?.attrs.ptCount) || 0, o = {};
			return !$(J(n, "f")) && n && (o.categories = Array.from({ length: Math.max(a, i(n).length) }, (e, t) => i(n)[t] ?? "")), !$(J(r, "f")) && r && (o.values = Array.from({ length: Math.max(a, i(r).length) }, (e, t) => i(r)[t] != null && Number.isFinite(Number(i(r)[t])) ? Number(i(r)[t]) : null)), {
				name: $(X(e, "tx", "txData", "v")),
				nameRef: $(X(e, "tx", "txData", "f")),
				categories: $(J(n, "f")),
				values: $(J(r, "f")),
				valueFormat: J(r, "lvl")?.attrs.formatCode || "",
				...Object.keys(o).length ? { literal: o } : {}
			};
		});
		if (!u.some((e) => e.values || e.literal?.values)) return null;
		let d = Y(n, "axis"), f = d.find((e) => J(e, "catScaling")), p = d.find((e) => J(e, "valScaling")), m = Number(J(f, "catScaling")?.attrs.gapWidth), h = (e) => {
			let t = J(p, "valScaling")?.attrs[e];
			return t != null && t !== "auto" && Number.isFinite(Number(t)) ? Number(t) : null;
		}, g = J(t, "title"), _ = J(t, "legend"), v = Y(r[0], "dataLabels")[0], y = J(v, "visibility"), b = O(J(e, "txPr"), { size: 14.67 }), x = b.font || "calibri", S = a === "boxWhisker" ? "boxWhisker" : a, C = {
			...fy(S, { font: x }),
			background: E(J(e, "spPr")) || "#ffffff",
			border: E(X(e, "spPr", "ln")) !== "none",
			...E(X(e, "spPr", "ln")) && E(X(e, "spPr", "ln")) !== "none" ? { borderColor: E(X(e, "spPr", "ln")) } : {},
			...J(g, "txPr") ? { titleStyle: O(J(g, "txPr"), fy(S, { font: x }).titleStyle) } : {},
			...J(_, "txPr") ? { legendStyle: O(J(_, "txPr"), b) } : {},
			...J(f, "txPr") ? { xStyle: O(J(f, "txPr"), b) } : {},
			...J(p, "txPr") ? { yStyle: O(J(p, "txPr"), b) } : {},
			...["1", "true"].includes(f?.attrs.hidden) ? { hideXAxis: !0 } : {},
			...["1", "true"].includes(p?.attrs.hidden) ? { hideYAxis: !0 } : {},
			...a === "funnel" && Number.isFinite(m) ? { gapWidth: m * 100 } : {},
			...h("majorUnit") ? { yStep: h("majorUnit") } : {},
			...J(p, "numFmt")?.attrs.formatCode ? { yFormat: J(p, "numFmt").attrs.formatCode } : {},
			legendPos: {
				t: "top",
				r: "right",
				l: "right"
			}[_?.attrs.pos] || "bottom"
		}, w = J(r[0], "layoutPr"), T = J(w, "visibility"), D = $(X(g, "tx", "txData", "f"));
		return {
			type: a,
			range: {
				r1: 0,
				c1: 0,
				r2: 0,
				c2: 0
			},
			...i,
			title: g ? $(X(g, "tx", "txData", "v")) || tx(X(g, "tx", "rich")) : "",
			...D ? { titleRef: D } : {},
			legend: !!_,
			legendPos: C.legendPos,
			labels: !!v && !!y && [
				"value",
				"categoryName",
				"seriesName"
			].some((e) => l(y.attrs[e])),
			gridlines: !!J(p, "majorGridlines"),
			yMin: h("min"),
			yMax: h("max"),
			sourceRefs: u,
			colors: o ? [] : s.map((e) => E(J(e, "spPr"))),
			...a === "treemap" ? { treemapLabels: Z(w, "parentLabelLayout") || "overlapping" } : {},
			...a === "boxWhisker" ? { box: {
				quartiles: J(w, "statistics")?.attrs.quartileMethod === "inclusive" ? "inclusive" : "exclusive",
				meanLine: l(T?.attrs.meanLine),
				meanMarkers: !T || l(T.attrs.meanMarker),
				innerPoints: l(T?.attrs.nonoutliers),
				outliers: !T || l(T.attrs.outliers),
				gapWidth: Number.isFinite(m) ? m * 100 : 100
			} } : {},
			appearance: C
		};
	}, he = (e, t) => {
		let n = J(e, "chartSpace"), r = J(n, "chart"), i = J(r, "plotArea"), a = Y(J(i, "plotAreaRegion"), "series"), o = (e) => ["1", "true"].includes(e?.attrs.hidden), s = a.filter((e) => !o(e) && [
			"treemap",
			"sunburst",
			"boxWhisker",
			"funnel"
		].includes(e.attrs.layoutId));
		if (s.length && s.every((e) => e.attrs.layoutId === s[0].attrs.layoutId)) return me(n, r, i, s, t);
		let c = a.filter((e) => !o(e) && (e.attrs.layoutId !== "paretoLine" || a[Number(e.attrs.ownerIdx)] && !o(a[Number(e.attrs.ownerIdx)]))), l = c.filter((e) => e.attrs.layoutId === "clusteredColumn"), u = c.find((e) => e.attrs.layoutId === "paretoLine");
		if (l.length !== 1 || !u || c.length !== 2 || a[Number(u.attrs.ownerIdx)] !== l[0] || !X(l[0], "layoutPr", "aggregation")) return null;
		let d = l[0], f = Y(J(n, "chartData"), "data").find((e) => e.attrs.id === Z(d, "dataId")), p = Y(f, "strDim").find((e) => e.attrs.type === "cat"), m = Y(f, "numDim").find((e) => e.attrs.type === "val"), h = {
			name: $(X(d, "tx", "txData", "v")),
			nameRef: $(X(d, "tx", "txData", "f")),
			categories: $(J(p, "f")),
			values: $(J(m, "f")),
			valueFormat: m?.attrs.formatCode || ""
		};
		if (!h.categories || !h.values) return null;
		let g = Y(i, "axis"), _ = g.find((e) => J(e, "catScaling")), v = (e) => g.find((t) => Y(e, "axisId").some((e) => e.attrs.val === t.attrs.id)), y = v(d), b = v(u), x = (e, t) => {
			let n = J(e, "valScaling")?.attrs[t];
			return n != null && n !== "auto" && Number.isFinite(Number(n)) ? Number(n) : null;
		}, S = O(J(n, "txPr"), { size: 14.67 }), C = {
			x: te(_),
			y: te(y),
			y2: te(b)
		}, w = Number(J(_, "catScaling")?.attrs.gapWidth);
		return {
			type: "combo",
			pareto: !0,
			range: {
				r1: 0,
				c1: 0,
				r2: 0,
				c2: 0
			},
			...t,
			...oe(J(r, "title")),
			sourceRefs: [h],
			secondaryAxis: !0,
			colors: [E(J(d, "spPr")), E(X(u, "spPr", "ln"))],
			legend: !!J(r, "legend"),
			gridlines: C.y.visible,
			yMin: x(y, "min"),
			yMax: x(y, "max"),
			appearance: {
				...J(n, "txPr") ? { textStyle: S } : {},
				xGridlines: C.x.visible,
				y2Gridlines: C.y2.visible,
				gridlineStyles: Object.fromEntries(Object.entries(C).filter(([, e]) => e.style).map(([e, t]) => [e, t.style])),
				background: E(J(n, "spPr")) || "#ffffff",
				border: E(X(n, "spPr", "ln")) !== "none",
				titleStyle: O(J(r, "title"), {
					...S,
					size: 24
				}),
				legendStyle: S,
				xStyle: O(J(_, "txPr"), S),
				yStyle: O(J(y, "txPr"), S),
				y2Style: O(J(b, "txPr"), S),
				yStep: x(y, "majorUnit"),
				y2Min: x(b, "min") ?? 0,
				y2Max: x(b, "max") ?? 1,
				y2Step: x(b, "majorUnit") ?? .1,
				yFormat: J(y, "numFmt")?.attrs.formatCode || h.valueFormat,
				y2Format: J(b, "numFmt")?.attrs.formatCode || "0%",
				gapWidth: Number.isFinite(w) ? w * 100 : 100,
				lines: [{ marker: !1 }, {
					marker: !1,
					width: Number(X(u, "spPr", "ln")?.attrs.w || 19050) / 9525
				}]
			}
		};
	}, ge = (e, t, n, r, i) => {
		let a = J(n, "stockChart"), o = J(n, "barChart"), s = J(n, "surface3DChart") || J(n, "surfaceChart");
		if (a ? r.some((e) => e !== a && e !== o) || o && Y(o, "ser").length !== 1 : r.length !== 1) return null;
		let c = a ? [...Y(o, "ser"), ...Y(a, "ser")] : Y(s, "ser"), l = Y(a, "ser").length;
		if (a && ![3, 4].includes(l)) return null;
		let u = a ? `${o ? "v" : ""}${l === 4 ? "o" : ""}hlc` : null, d = ["1", "true"].includes(Z(s, "wireframe")), f = s ? s.name === "surfaceChart" ? d ? "wireframeContour" : "contour" : d ? "wireframe3d" : "surface3d" : null, p = a ? {
			hlc: "stockHlc",
			ohlc: "stockOhlc",
			vhlc: "stockVhlc",
			vohlc: "stockVohlc"
		}[u] : {
			surface3d: "surface3d",
			wireframe3d: "surfaceWireframe3d",
			contour: "contour",
			wireframeContour: "contourWireframe"
		}[f], m = c.map((e) => ({
			name: $(X(e, "tx", "v")) || $(X(e, "tx", "strRef", "strCache", "pt", "v")),
			nameRef: $(X(e, "tx", "strRef", "f")),
			nativeNameText: k(J(e, "tx")),
			categories: A(J(e, "cat")),
			values: ae(J(e, "val")),
			categoryFormat: se(J(e, "cat")),
			valueFormat: se(J(e, "val")),
			literal: Object.fromEntries([["categories", J(e, "cat")], ["values", J(e, "val")]].map(([e, t]) => [e, j(t)]).filter(([, e]) => e != null))
		}));
		if (!m.length || m.some((e) => !e.values && !e.literal.values?.length)) return null;
		for (let e of m) !e.categories && !e.literal.categories && (e.categories = m.find((e) => e.categories)?.categories || "");
		let h = J(t, "title"), g = J(t, "legend"), _ = n.children.filter((e) => [
			"catAx",
			"dateAx",
			"valAx"
		].includes(e.name)), v = _.find((e) => e.name !== "valAx"), y = _.filter((e) => e.name === "valAx"), b = y[0], x = O(J(e, "txPr"), { size: 14.67 }), S = {
			...fy(p, { font: x.font || "calibri" }),
			background: E(J(e, "spPr")) || "#ffffff",
			border: E(X(e, "spPr", "ln")) !== "none",
			...pe(e, t, n, h, g, c),
			titleStyle: O(h, {
				...x,
				size: 18.67
			}),
			legendStyle: O(J(g, "txPr"), x),
			xStyle: O(J(v, "txPr"), x),
			yStyle: O(J(b, "txPr"), x),
			hideXAxis: ["1", "true"].includes(Z(v, "delete")),
			hideYAxis: ["1", "true"].includes(Z(b, "delete")),
			...Q(b, "majorUnit") ? { yStep: Q(b, "majorUnit") } : {},
			...y[1] ? {
				y2Min: Q(J(y[1], "scaling"), "min"),
				y2Max: Q(J(y[1], "scaling"), "max")
			} : {},
			legendPos: {
				t: "top",
				r: "right",
				l: "right",
				tr: "right"
			}[Z(g, "legendPos")] || "bottom"
		};
		return {
			type: a ? "stock" : "surface",
			...a ? { stock: u } : { surfaceView: f },
			range: {
				r1: 0,
				c1: 0,
				r2: 0,
				c2: 0
			},
			...i,
			...oe(h),
			legend: !!g,
			legendPos: S.legendPos,
			sourceRefs: m,
			includeHidden: Z(t, "plotVisOnly") === "0",
			gridlines: te(b).visible,
			yMin: Q(J(b, "scaling"), "min"),
			yMax: Q(J(b, "scaling"), "max"),
			labels: c.some((e) => Jb(J(e, "dLbls"), "showVal").showVal === !0),
			appearance: S
		};
	}, _e = (t, n) => {
		let r = J(t, "chartSpace"), i = J(r, "chart"), a = J(i, "plotArea"), o = a?.children.filter((e) => e.name.endsWith("Chart")) || [];
		if (o.length === 1 && [
			"pieChart",
			"doughnutChart",
			"ofPieChart"
		].includes(o[0].name)) return fe(r, i, a, o[0], n);
		if (o.some((e) => [
			"stockChart",
			"surfaceChart",
			"surface3DChart"
		].includes(e.name))) return ge(r, i, a, o, n);
		let s = J(a, "lineChart"), c = J(a, "barChart"), l = J(a, "areaChart"), u = J(a, "scatterChart"), d = J(a, "bubbleChart"), f = o.length === 1 && !!l, p = o.length === 1 && !!s, m = Z(c || (f ? l : p ? s : null), "grouping") || (f ? "standard" : null), h = o.length === 1 && !!u, g = o.length === 1 && !!d, _ = h || g, v = J(a, "radarChart"), y = o.length === 1 && !!v, b = l || s, x = o.length === 2 && b && u && Z(b, "grouping") === "standard" && Y(b, "axId").length === 2 && Y(u, "axId").length === 2 && Y(b, "axId").every((e) => Y(u, "axId").some((t) => t.attrs.val === e.attrs.val)), S = !x && !!l && o.every((e) => (e.name === "areaChart" && [
			"standard",
			"stacked",
			"percentStacked"
		].includes(Z(e, "grouping") || "standard") || e.name === "barChart" && Z(e, "barDir") === "col" && Z(e, "grouping") === "clustered" || e.name === "lineChart" && Z(e, "grouping") === "standard" || e.name === "scatterChart") && Y(e, "axId").length === 2 && Y(l, "axId").length === 2 && Y(e, "axId").every((e) => Y(l, "axId").some((t) => t.attrs.val === e.attrs.val))), C = x || S;
		if (!C && !_ && !y && (!o.length || o.some((e) => e !== s && e !== c) || c && (!["col", "bar"].includes(Z(c, "barDir")) || ![
			"clustered",
			"stacked",
			"percentStacked"
		].includes(m)) || s && c && Z(c, "barDir") === "bar" || s && c && Y(s, "ser").length !== 1)) return null;
		let w = y ? "radar" : g ? "bubble" : h ? "scatter" : f ? "area" : C ? "combo" : c ? s ? "combo" : Z(c, "barDir") === "bar" ? "bar" : "column" : "line", T = J(i, "title"), me = J(i, "legend"), he = a.children.filter((e) => [
			"dateAx",
			"catAx",
			"valAx"
		].includes(e.name)), _e = (e, t) => he.find((n) => t.includes(n.name) && Y(e, "axId").some((e) => e.attrs.val === Z(n, "axId"))), M = _ ? he.find((e) => ["b", "t"].includes(Z(e, "axPos"))) || he[0] : _e(v || l || c || s, ["dateAx", "catAx"]) || J(a, "dateAx") || J(a, "catAx"), ye = _ ? he.find((e) => e !== M && ["l", "r"].includes(Z(e, "axPos"))) || he.find((e) => e !== M) : _e(v || l || c || s, ["valAx"]) || J(a, "valAx"), be = _e(s, ["valAx"]), N = w === "combo" && be && be !== ye ? be : null, xe = M?.name === "dateAx" && e.Workbook?.WBProps?.date1904 ? 1462 : 0, Se = (e) => Number.isFinite(e) ? e + xe : e, Ce = C || _ || y ? o.flatMap((e) => Y(e, "ser")) : [...Y(c, "ser"), ...Y(s, "ser")], P = C ? o.flatMap((e) => Y(e, "ser").map(() => ({
			areaChart: "area",
			barChart: "column",
			lineChart: "line",
			scatterChart: "scatter"
		})[e.name])) : null, we = Ce.map((e, t) => ({
			name: $(X(e, "tx", "v")) || $(X(e, "tx", "strRef", "strCache", "pt", "v")),
			nameRef: $(X(e, "tx", "strRef", "f")),
			nativeNameText: k(J(e, "tx")),
			categories: A(J(e, "xVal") || J(e, "cat")),
			values: ae(J(e, "yVal") || J(e, "val")),
			...(h || S && P[t] === "scatter") && !J(J(e, "xVal"), "numRef") && !J(J(e, "xVal"), "numLit") ? { categoryMode: "ordinal" } : {},
			categoryFormat: se(J(e, "xVal") || J(e, "cat")),
			categoryPointFormats: ue(J(e, "xVal") || J(e, "cat")),
			nativeCategoryTexts: le(J(e, "xVal") || J(e, "cat")),
			valueFormat: se(J(e, "yVal") || J(e, "val")),
			valuePointFormats: ue(J(e, "yVal") || J(e, "val")),
			...g ? {
				sizes: ae(J(e, "bubbleSize")),
				sizeFormat: se(J(e, "bubbleSize")),
				sizePointFormats: ue(J(e, "bubbleSize"))
			} : {},
			literal: Object.fromEntries([
				["categories", J(e, "xVal") || J(e, "cat")],
				["values", J(e, "yVal") || J(e, "val")],
				["sizes", J(e, "bubbleSize")]
			].map(([e, t]) => [e, j(t)]).filter(([, e]) => e != null)),
			...C ? {
				labels: $(J($b(e, "datalabelsRange")[0], "f")),
				nativeLabelTexts: ce(J($b(e, "datalabelsRange")[0], "dlblRangeCache"))
			} : {}
		}));
		if (J(r, "pivotSource") && we.forEach((e, t) => {
			for (let [n, r] of [["categories", J(Ce[t], "cat")], ["values", J(Ce[t], "val")]]) {
				let t = Number($b(r, "ptCount")[0]?.attrs.val);
				if (!(!Number.isInteger(t) || t <= 0 || !e[n])) try {
					let r = ve(e[n]), i = r.ref;
					if (r.type !== "ref" || i.kind !== "range") continue;
					i.c1 === i.c2 && i.r2 - i.r1 === t ? e[n] = Oe({
						...i,
						r2: i.r2 - 1
					}) : i.r1 === i.r2 && i.c2 - i.c1 === t && (e[n] = Oe({
						...i,
						c2: i.c2 - 1
					}));
				} catch {}
			}
		}), !we.length || we.some((e) => !e.values && !e.literal.values?.length) || g && we.some((e) => !e.categories && !e.literal.categories?.length || !e.sizes && !e.literal.sizes?.length)) return null;
		for (let [e, t] of we.entries()) (!C || S && P[e] !== "scatter") && !_ && !t.categories && !t.literal.categories && (t.categories = we.find((e) => e.categories)?.categories || "", t.categoryFormat ||= we.find((e) => e.categoryFormat)?.categoryFormat || "");
		if (xe) {
			for (let e of we) if (e.literal.categories) {
				let t = ft(e.categoryFormat);
				e.literal.categories = e.literal.categories.map((e) => Number.isFinite(e) && ["date", "datetime"].includes(lt(t, e)) ? e + xe : e);
			}
		}
		let Te = O(J(r, "txPr"), { size: 14.67 }), F = (e) => {
			let t = J(e, "dispUnits");
			if (!t) return null;
			let n = Z(t, "builtInUnit"), r = J(t, "dispUnitsLbl");
			return {
				builtIn: n,
				divisor: Q(t, "custUnit"),
				label: r ? tx(r) || (Object.hasOwn(Ec, n) ? n.replace(/([A-Z])/g, " $1").replace(/^./, (e) => e.toUpperCase()) : String(Q(t, "custUnit") || "")) : "",
				style: O(r, Te),
				layout: ie(r),
				rotation: re(X(r, "txPr", "bodyPr")?.attrs.rot ?? X(r, "tx", "rich", "bodyPr")?.attrs.rot).angle
			};
		}, Ee = ie(me), I = ie(a), De = J(a, "dTable"), L = (e) => !!J(De, e) && !["0", "false"].includes(Z(De, e)), R = Ee && Ee.w > Ee.h && Ee.y < (I?.y ?? .25) ? "top" : {
			t: "top",
			b: "bottom",
			r: "right",
			l: "right",
			tr: "right"
		}[Z(me, "legendPos")] || "bottom", ke = {
			x: te(M),
			y: te(ye),
			y2: te(N)
		}, z = Y(c, "ser").length, Ae = new Set(Y(me, "legendEntry").filter((e) => ["1", "true"].includes(Z(e, "delete"))).map((e) => Q(e, "idx"))), je = (e) => {
			let t = J(e, "dLbls"), n = J(d, "dLbls"), r = (e) => Z(t, e) ?? Z(n, e);
			return {
				style: O(J(t, "txPr") || J(n, "txPr"), {
					...Te,
					size: 12
				}),
				position: r("dLblPos") || "ctr",
				...Object.fromEntries([
					["value", "showVal"],
					["size", "showBubbleSize"],
					["category", "showCatName"],
					["series", "showSerName"]
				].map(([e, t]) => [e, ["1", "true"].includes(r(t))])),
				points: [...Y(n, "dLbl"), ...Y(t, "dLbl")].map((e) => ({
					index: Q(e, "idx"),
					hidden: ["1", "true"].includes(Z(e, "delete"))
				}))
			};
		};
		return {
			type: w,
			range: {
				r1: 0,
				c1: 0,
				r2: 0,
				c2: 0
			},
			...n,
			stacked: m === "stacked" || m === "percentStacked",
			stack100: m === "percentStacked",
			...oe(T),
			...oe(J(M, "title"), "xTitle"),
			...oe(J(ye, "title"), "yTitle"),
			...oe(J(N, "title"), "y2Title"),
			sourceRefs: we,
			colors: Ce.map((e, t) => y ? D(Z(v, "radarStyle") === "filled" ? J(e, "spPr") : X(e, "spPr", "ln")) : E(g || (C ? ["area", "column"].includes(P[t]) : t < z) ? J(e, "spPr") : X(e, "spPr", "ln"))),
			legend: !!me,
			legendPos: R,
			gridlines: ke.y.visible,
			smooth: Ce.some((e) => Z(e, "smooth") === "1"),
			includeHidden: Z(i, "plotVisOnly") === "0",
			labels: g ? Ce.some((e) => {
				let t = je(e);
				return t.value || t.size || t.category || t.series;
			}) : Ce.some((e) => (Jb(J(e, "dLbls"), "showVal").showVal ?? Jb(J(o.find((t) => t.children.includes(e)), "dLbls"), "showVal").showVal) === !0 || Y(J(e, "dLbls"), "dLbl").some((e) => Jb(e, "showVal").showVal === !0)),
			secondaryAxis: !!N,
			yMin: Q(J(ye, "scaling"), "min"),
			yMax: Q(J(ye, "scaling"), "max"),
			appearance: {
				...y ? { radar: {
					style: Z(v, "radarStyle") || "standard",
					blanks: Z(i, "dispBlanksAs") || "gap",
					series: Ce.map((e) => ({
						fill: D(J(e, "spPr")),
						gradient: de(J(e, "spPr")),
						stroke: D(X(e, "spPr", "ln")),
						dash: Z(X(e, "spPr", "ln"), "prstDash"),
						markerSymbol: Z(J(e, "marker"), "symbol") || "circle"
					}))
				} } : {},
				...J(r, "txPr") ? { textStyle: Te } : {},
				xGridlines: ke.x.visible,
				y2Gridlines: ke.y2.visible,
				gridlineStyles: Object.fromEntries(Object.entries(ke).filter(([, e]) => e.style).map(([e, t]) => [e, t.style])),
				background: E(J(r, "spPr")) || "#ffffff",
				border: E(X(r, "spPr", "ln")) !== "none",
				...Yb(r),
				...pe(r, i, a, T, me, Ce),
				..._ && F(M) ? { xUnits: F(M) } : {},
				...F(ye) ? { yUnits: F(ye) } : {},
				...F(N) ? { y2Units: F(N) } : {},
				plot: I,
				title: ie(T),
				legend: Ee,
				legendPos: R,
				...De ? { dataTable: {
					horizontal: L("showHorzBorder"),
					vertical: L("showVertBorder"),
					outline: L("showOutline"),
					keys: L("showKeys"),
					style: O(J(De, "txPr"), Te),
					fill: E(J(De, "spPr")),
					stroke: E(X(De, "spPr", "ln")),
					width: Number(X(De, "spPr", "ln")?.attrs.w ?? 9525) / 9525
				} } : {},
				legendHidden: Ce.flatMap((e, t) => Q(e, "idx") != null && Ae.has(Q(e, "idx")) ? [t] : []),
				titleStyle: O(T, {
					...Te,
					size: 24
				}),
				legendStyle: O(J(me, "txPr"), Te),
				xStyle: O(J(M, "txPr"), Te),
				yStyle: O(J(ye, "txPr"), Te),
				axisStyles: Object.fromEntries(Object.entries({
					x: M,
					y: ye,
					y2: N
				}).filter(([, e]) => e).map(([e, t]) => [e, ne(t)])),
				axisCrossings: Object.fromEntries(Object.entries({
					x: M,
					y: ye,
					y2: N
				}).filter(([, e]) => e).map(([e, t]) => [e, (Z(t, "crossesAt")?.trim() ? Q(t, "crossesAt") : null) ?? Z(t, "crosses")]).map(([e, t]) => [e, e === "x" ? t : Se(t)]).filter(([, e]) => Number.isFinite(e) || [
					"autoZero",
					"min",
					"max"
				].includes(e))),
				hideXAxis: ["1", "true"].includes(Z(M, "delete")),
				hideYAxis: ["1", "true"].includes(Z(ye, "delete")),
				hideY2Axis: ["1", "true"].includes(Z(N, "delete")),
				xLabelPosition: Z(M, "tickLblPos"),
				yPosition: Z(ye, "axPos"),
				yLabelPosition: Z(ye, "tickLblPos"),
				y2LabelPosition: Z(N, "tickLblPos"),
				reverseCategories: Z(J(M, "scaling"), "orientation") === "maxMin",
				valueTicks: Z(ye, "majorTickMark") === "out",
				reverseValues: Z(J(ye, "scaling"), "orientation") === "maxMin",
				reverseSecondaryValues: Z(J(N, "scaling"), "orientation") === "maxMin",
				plotFill: D(J(a, "spPr")),
				plotStroke: D(X(a, "spPr", "ln")),
				plotStrokeWidth: X(a, "spPr", "ln")?.attrs.w == null ? null : Number(X(a, "spPr", "ln").attrs.w) / 9525,
				plotStrokeDash: Z(X(a, "spPr", "ln"), "prstDash"),
				pointColors: Ce.map((e) => Y(e, "dPt").map((e) => ({
					index: Q(e, "idx"),
					color: E(J(e, "spPr"))
				}))),
				...c ? { bars: Ce.map((e) => o.some((t) => t.name === "barChart" && t.children.includes(e)) ? {
					...Jb(e, "invertIfNegative"),
					...Zb(J(e, "spPr"), E),
					gradient: de(J(e, "spPr"), !0),
					negativeColor: E(J($b(J(e, "extLst"), "invertSolidFillFmt")[0], "spPr")),
					points: Y(e, "dPt").map((e) => ({
						index: Q(e, "idx"),
						shape: !!J(e, "spPr"),
						...Jb(e, "invertIfNegative"),
						...Zb(J(e, "spPr"), E),
						gradient: de(J(e, "spPr"), !0)
					}))
				} : null) } : {},
				dateAxis: M?.name === "dateAx",
				xStep: Q(M, "majorUnit"),
				yStep: Q(ye, "majorUnit"),
				categoryBetween: Z(ye, "crossBetween") !== "midCat",
				xTimeUnit: Z(M, "majorTimeUnit"),
				xBaseTimeUnit: Z(M, "baseTimeUnit"),
				xRotation: re(X(M, "txPr", "bodyPr")?.attrs.rot).angle,
				xRotationAuto: re(X(M, "txPr", "bodyPr")?.attrs.rot).auto,
				xWrap: X(M, "txPr", "bodyPr")?.attrs.wrap,
				xLabelSkip: Q(M, "tickLblSkip"),
				..._ || M?.name === "dateAx" ? {
					xMin: Se(Q(J(M, "scaling"), "min")),
					xMax: Se(Q(J(M, "scaling"), "max"))
				} : {},
				gapWidth: Q(c, "gapWidth"),
				overlap: Q(c, "overlap"),
				valueLabels: Ce.map((e) => {
					let t = J(o.find((t) => t.children.includes(e)), "dLbls"), n = J(e, "dLbls"), r = n || t, i = (e) => J(n, e) || J(t, e);
					return {
						show: (Jb(n, "showVal").showVal ?? Jb(t, "showVal").showVal) === !0,
						style: O(J(n, "txPr"), O(J(t, "txPr"), Te)),
						position: i("dLblPos")?.attrs.val || null,
						numberFormat: i("numFmt")?.attrs.formatCode || "",
						hidden: Y(r, "dLbl").filter((e) => ["1", "true"].includes(Z(e, "delete"))).map((e) => Q(e, "idx")),
						...Y(r, "dLbl").length ? { points: Y(r, "dLbl").map((e) => ({
							index: Q(e, "idx"),
							...J(e, "txPr") ? { style: ee(J(e, "txPr")) } : {},
							...J(e, "numFmt") ? { numberFormat: J(e, "numFmt").attrs.formatCode || "" } : {},
							...J(e, "dLblPos") ? { position: Z(e, "dLblPos") } : {},
							...Object.fromEntries([["showVal", "show"], ["delete", "hidden"]].flatMap(([t, n]) => typeof Jb(e, t)[t] == "boolean" ? [[n, Jb(e, t)[t]]] : []))
						})) } : {}
					};
				}),
				y2Min: Q(J(N, "scaling"), "min"),
				y2Max: Q(J(N, "scaling"), "max"),
				y2Step: Q(N, "majorUnit"),
				y2Style: O(J(N, "txPr"), Te),
				y2Format: J(N, "numFmt")?.attrs.formatCode || we.at(-1).valueFormat,
				xFormat: J(M, "numFmt")?.attrs.formatCode || we[0].categoryFormat,
				...J(M, "numFmt") && (J(M, "numFmt").attrs.sourceLinked == null || ["1", "true"].includes(J(M, "numFmt").attrs.sourceLinked)) ? { xSourceLinked: !0 } : {},
				yFormat: J(ye, "numFmt")?.attrs.formatCode || we[0].valueFormat,
				...g ? { bubble: {
					scale: Q(d, "bubbleScale") ?? 100,
					sizeRepresents: Z(d, "sizeRepresents") || "area",
					showNegative: ["1", "true"].includes(Z(d, "showNegBubbles")),
					xGrid: ke.x.visible,
					xGridColor: ke.x.style?.color,
					yGridColor: ke.y.style?.color,
					xAxisColor: E(X(M, "spPr", "ln")),
					yAxisColor: E(X(ye, "spPr", "ln")),
					series: Ce.map((e) => ({
						gradient: de(J(e, "spPr")),
						stroke: E(X(e, "spPr", "ln")),
						strokeWidth: Number(X(e, "spPr", "ln")?.attrs.w || 9525) / 9525,
						labels: je(e),
						errors: Y(e, "errBars").map((e) => ({
							axis: Z(e, "errDir"),
							type: Z(e, "errValType"),
							direction: Z(e, "errBarType"),
							value: Q(e, "val") ?? 1,
							caps: !["1", "true"].includes(Z(e, "noEndCap")),
							color: E(X(e, "spPr", "ln")),
							width: Number(X(e, "spPr", "ln")?.attrs.w || 9525) / 9525
						}))
					}))
				} } : {},
				...S && !f ? { seriesGroups: o.flatMap((e, t) => Y(e, "ser").map(() => ({
					id: t,
					grouping: Z(e, "grouping") || "standard"
				}))) } : {},
				...C && !f ? {
					seriesTypes: P,
					dataLabels: Ce.map((e) => {
						let t = J(e, "dLbls");
						return {
							style: O(J(t, "txPr"), Te),
							position: Z(t, "dLblPos") || "ctr",
							...Xb(t),
							points: Y(t, "dLbl").map((e) => ({
								index: Q(e, "idx"),
								position: Z(e, "dLblPos"),
								...Xb(e),
								hidden: Z(e, "delete") === "1",
								dx: ie(e)?.x || 0,
								dy: ie(e)?.y || 0
							}))
						};
					})
				} : {},
				lines: Ce.map((e, t) => {
					let n = J(e, "marker");
					return {
						width: Number(X(e, "spPr", "ln")?.attrs.w || 19050) / 9525,
						visible: !(h && ["marker", "none"].includes(Z(u, "scatterStyle"))) && E(X(e, "spPr", "ln")) !== "none" && X(e, "spPr", "ln")?.attrs.w !== "0",
						...C && P[t] !== "line" ? { color: E(X(e, "spPr", "ln")) } : {},
						...S || h ? { smooth: Z(e, "smooth") === "1" } : {},
						...Z(X(e, "spPr", "ln"), "prstDash") && Z(X(e, "spPr", "ln"), "prstDash") !== "solid" ? { dash: Z(X(e, "spPr", "ln"), "prstDash") } : {},
						...!y && Z(n, "symbol") ? { markerSymbol: Z(n, "symbol") } : {},
						marker: Z(n, "symbol") !== "none" && (!y || !!n || Z(v, "radarStyle") === "marker"),
						markerSize: Q(n, "size") ?? 5,
						markerSizeUnit: "pt",
						markerFill: D(X(n, "spPr")),
						markerStroke: D(X(n, "spPr", "ln"))
					};
				})
			}
		};
	}, M = /* @__PURE__ */ new Map();
	for (let i of e.Workbook?.Sheets || []) {
		let a = f("xl/workbook.xml", i.id, "worksheet") || f("xl/workbook.xml", i.id, "chartsheet");
		if (!a) continue;
		let l = [], u = [];
		n.set(i.name, u);
		let h = t.find((e) => e.name === i.name), g = J(qb(o(a).replace(/<!--[\s\S]*?-->/g, "").match(/<(?:\w+:)?sheetFormatPr\b[^>]*>/)?.[0]), "sheetFormatPr"), _ = Number(g?.attrs.defaultRowHeight) * 4 / 3, v = { ...h?.rowHeights };
		(e.Sheets?.[i.name]?.["!rows"] || []).forEach((e, t) => {
			!Object.hasOwn(v, t) && Number.isFinite(e?.hpt) && (v[t] = Math.max(1, Math.min(546, e.hpt * 4 / 3)));
		});
		let y = (e, t, n) => {
			let r = Number($(J(e, n))), i = Number($(J(t, n))), a = n === "row" ? 1048575 : 16383;
			if (![r, i].every((e) => Number.isInteger(e) && e >= 0 && e <= a) || i < r) return null;
			let o = n === "row" ? v : h?.colWidths || {}, s = new Set(h?.[n === "row" ? "hiddenRows" : "hiddenCols"] || []), c = n === "row" ? Number.isFinite(_) && _ > 0 ? Math.max(1, Math.min(546, _)) : 26 : h?.defaultColWidth || 100, l = (i - r) * c;
			for (let [e, t] of Object.entries(o)) +e >= r && +e < i && (l += s.has(+e) ? -c : t - c);
			for (let e of s) e >= r && e < i && !Object.hasOwn(o, e) && (l -= c);
			return l + (Number($(J(t, `${n}Off`))) - Number($(J(e, `${n}Off`)))) / 9525;
		}, b = o(a).replace(/<!--[\s\S]*?-->/g, "").match(/<(?:\w+:)?drawing\b[^>]*>/g) || [];
		for (let e of b) {
			let t = f(a, J(qb(e), "drawing").attrs["r:id"], "drawing");
			if (!t) continue;
			let n = /<(?:\w+:)?(?:stCxn|endCxn)\b/.test(o(t)) ? (await Sy(`${t}\0${o(t)}`)).hash : null, h = 0;
			for (let a of (J(d(t), "wsDr")?.children || []).map(Ob)) {
				h++;
				let o = a.children.find((e) => [
					"sp",
					"cxnSp",
					"pic",
					"grpSp",
					"graphicFrame"
				].includes(e.name)) || $b(J(a, "AlternateContent"), "graphicFrame").find((e) => $b(e, "chart").length);
				if (!o) continue;
				u.push(_y(o));
				let g = J(a, "from"), _ = J(a, "to"), v = J(a, "ext"), w = J(a, "pos"), T = {
					anchor: {
						r: Number($(J(g, "row"))) || 0,
						c: Number($(J(g, "col"))) || 0
					},
					...a.name === "absoluteAnchor" || a.name === "twoCellAnchor" && a.attrs.editAs === "absolute" ? { anchorMode: "absolute" } : {},
					dx: Number(w?.attrs.x || $(J(g, "colOff")) || 0) / 9525,
					dy: Number(w?.attrs.y || $(J(g, "rowOff")) || 0) / 9525,
					w: _ ? y(g, _, "col") ?? 640 : v?.attrs.cx == null ? 640 : Number(v.attrs.cx) / 9525,
					h: _ ? y(g, _, "row") ?? 400 : v?.attrs.cy == null ? 400 : Number(v.attrs.cy) / 9525
				};
				if (a.name === "twoCellAnchor" && (!a.attrs.editAs || [
					"twoCell",
					"oneCell",
					"absolute"
				].includes(a.attrs.editAs))) {
					let e = (e) => ({
						r: Number($(J(e, "row"))),
						c: Number($(J(e, "col"))),
						dx: Number($(J(e, "colOff"))) / 9525,
						dy: Number($(J(e, "rowOff"))) / 9525
					}), t = g && _ && fi({
						from: e(g),
						to: e(_),
						editAs: a.attrs.editAs
					});
					t && (T.cellAnchor = t);
				}
				let ee = $b(o, "chart").length || $b(o, "fld").some((e) => e.attrs.type === "TxLink") || o.name === "grpSp" && !!r(i.name)?.has(_y(o).key);
				for (let { node: r, geometry: i } of ee ? nx(o, T) : [{
					node: o,
					geometry: T
				}]) {
					let a = _y(r);
					if (r !== o) {
						let t = _y(o);
						a.parentKey = t.key, a.groupId = t.key || `g${M.size}d${b.indexOf(e)}a${h}`, t.hidden && (a.parentHidden = !0), u.push(a);
					}
					let g = {
						...i,
						...p(r, t),
						...n ? { drawingKey: Ua(r, n) } : {},
						xlsxDrawingIdentity: a,
						...La(o) || La(r) ? { decorative: !0 } : {}
					}, _ = r.name === "graphicFrame" ? $b(r, "chart")[0] : null, v = r.name === "pic" ? r : null, y = ["sp", "cxnSp"].includes(r.name) ? r : null, w = r.name === "grpSp" ? r : null, T = r.name === "graphicFrame" && !_ && /\/diagram$/.test(X(r, "graphic", "graphicData")?.attrs.uri || "") ? $b(r, "relIds")[0] : null;
					if (T) {
						let e = f(t, T.attrs["r:dm"], "diagramData"), i = f(t, T.attrs["r:lo"], "diagramLayout"), a = e ? J(d(e), "dataModel") : null, o = Y(J(a, "ptLst"), "pt").find((e) => e.attrs.type === "doc"), u = i && J(d(i), "layoutDef")?.attrs.uniqueId || J(o, "prSet")?.attrs.loTypeId || "", p = f(t, $b(a, "dataModelExt")[0]?.attrs.relId, "diagramDrawing"), m = X(r, "xfrm", "ext")?.attrs, h = Number(m?.cx) > 0 ? Number(m.cx) : g.w * 9525, _ = Number(m?.cy) > 0 ? Number(m.cy) : g.h * 9525, v = null, y = p ? Gb(d(p), h, _) : null;
						if (y) {
							c ||= (await import("./xlsx-shapes-r_lCQro9.js")).drawingShapeImage;
							let e = y;
							try {
								e = Na(y, S);
							} catch {}
							let t = c(e, D, {
								presets: s,
								font: C,
								textSize: x
							}), r = t && Ka(e, t.viewport, {
								fill: D,
								font: C,
								textSize: x,
								formatScheme: S,
								scope: n
							});
							t && (v = {
								src: t.src,
								pad: [t.padding.x, t.padding.y],
								...r ? { nativeDrawing: r } : {}
							});
						}
						let b = X(r, "nvGraphicFramePr", "cNvPr");
						l.push({
							type: "smartart",
							...g,
							nativeSize: !0,
							layout: Wb(u),
							items: Ub(a),
							...u ? { sourceLayout: u } : {},
							...v ? { fallback: v } : {},
							...b?.attrs.descr ? { description: b.attrs.descr } : {}
						});
						continue;
					}
					if (v) {
						let e = await m(v, t);
						if (!e) continue;
						let n = X(v, "nvPicPr", "cNvPr"), r = X(v, "spPr", "xfrm");
						l.push({
							type: "image",
							...g,
							...e,
							nativeSize: !0,
							title: n?.attrs.descr || n?.attrs.name || "",
							border: !1,
							srcRect: $n(X(v, "blipFill", "srcRect")?.attrs),
							fillRect: $n(X(v, "blipFill", "stretch", "fillRect")?.attrs),
							rotation: Number(r?.attrs.rot || 0) / 6e4,
							flipH: ["1", "true"].includes(r?.attrs.flipH),
							flipV: ["1", "true"].includes(r?.attrs.flipV),
							...ex(v)
						});
					} else if (_) {
						let e = X(r, "nvGraphicFramePr", "cNvPr")?.attrs.descr;
						e !== void 0 && (g.description = e);
						let n = f(t, _.attrs["r:id"], "chart"), i = f(t, _.attrs["r:id"], "chartEx"), a = n ? _e(d(n), g) : i && he(d(i), g);
						if (a) {
							let e = n && J(d(n), "chartSpace"), t = J(e, "pivotSource") || $b(J(e, "extLst"), "pivotSource")[0];
							if (t && $(J(t, "name"))) {
								a.pivotSource = {
									name: $(J(t, "name")),
									formatId: Number(J(t, "fmtId")?.attrs.val || 0),
									standalone: !J(e, "pivotSource")
								};
								for (let e of a.sourceRefs || []) typeof e.nativeNameText == "string" && (e.pivotName = e.nativeNameText);
							}
							let r = Y(J(d(f(n || "", J(e, "userShapes")?.attrs["r:id"], "chartUserShapes")), "userShapes"), "relSizeAnchor").flatMap((e) => {
								let t = J(e, "sp"), n = J(t, "txBody");
								if (!n) return [];
								let r = Number($(X(e, "from", "x"))), i = Number($(X(e, "from", "y")));
								return [{
									text: Y(n, "p").map(tx).join("\n"),
									box: {
										x: r,
										y: i,
										w: Number($(X(e, "to", "x"))) - r,
										h: Number($(X(e, "to", "y"))) - i
									},
									style: O(n, { size: 14 }),
									align: {
										ctr: "center",
										r: "right"
									}[X(n, "p", "pPr")?.attrs.algn] || "left",
									fill: E(J(t, "spPr")),
									stroke: E(X(t, "spPr", "ln"))
								}];
							});
							r.length && (a.appearance.annotations = r), l.push(a);
						}
					} else if (y && kb(y)) l.push({
						type: "text",
						...g,
						nativeSize: !0,
						...kb(y)
					});
					else {
						let e = J(y, "spPr"), r = E(e), i = $b(y, "fld").filter((e) => e.attrs.type === "TxLink"), a = J(y, "txBody"), o = Y(a, "p").flatMap((e) => e.children.filter((e) => ["r", "fld"].includes(e.name))), u = y?.attrs.textlink && i.length === 1, d = J(e, "xfrm"), f = D(e), p = !0;
						if (u && J(e, "solidFill")) try {
							let e = J(Na(y, S), "spPr");
							p = !!(J(e, "effectLst")?.children.length || J(e, "effectDag") || J(e, "scene3d") || J(e, "sp3d"));
						} catch {}
						let h = J(e, "prstGeom")?.attrs.prst === "rect" && J(e, "solidFill") && f && !p;
						if (u && (r === "none" || h) && E(J(e, "ln")) === "none" && !Number(d?.attrs.rot || 0) && !["1", "true"].includes(d?.attrs.flipH) && !["1", "true"].includes(d?.attrs.flipV)) {
							let e = o.indexOf(i[0]), t = J(a, "bodyPr"), n = Number(J(d, "ext")?.attrs.cy) / 9525, r = n > 0 ? g.h / n : 1, s = O(i[0], { size: x });
							l.push({
								type: "text",
								...g,
								nativeSize: !0,
								text: Y(a, "p").map(tx).join("\n").replace(/\n+$/, ""),
								textRef: y.attrs.textlink,
								textPrefix: o.slice(0, e).map(tx).join(""),
								textSuffix: o.slice(e + 1).map(tx).join(""),
								style: {
									...s,
									size: s.size * r,
									border: !1,
									...h && f !== "none" ? { bg: f } : {},
									align: {
										ctr: "center",
										r: "right"
									}[X(a, "p", "pPr")?.attrs.algn] || "left",
									valign: {
										ctr: "middle",
										b: "bottom"
									}[t?.attrs.anchor] || "top",
									padding: [
										"tIns",
										"rIns",
										"bIns",
										"lIns"
									].map((e, n) => Number(t?.attrs[e] ?? (n % 2 ? 91440 : 45720)) / 9525 * r)
								}
							});
							continue;
						}
						if (J(e, "prstGeom")?.attrs.prst === "rect" && !tx(y).trim() && r && r !== "none" && E(J(e, "ln")) === "none" && !Number(J(e, "xfrm")?.attrs.rot || 0)) {
							l.push({
								type: "text",
								...g,
								text: "",
								style: {
									bg: r,
									border: !1
								}
							});
							continue;
						}
						c ||= (await import("./xlsx-shapes-r_lCQro9.js")).drawingShapeImage;
						let _ = /* @__PURE__ */ new Map();
						for (let e of $b(w, "pic")) _.set(e, await m(e, t));
						let v = Qb(w || y, g);
						try {
							v = Na(v, S);
						} catch {}
						let b = c(v, D, {
							presets: s,
							font: C,
							textSize: x,
							picture: (e) => _.get(e)?.src
						});
						if (b) {
							let e = X(w || y, w ? "nvGrpSpPr" : y?.name === "cxnSp" ? "nvCxnSpPr" : "nvSpPr", "cNvPr"), { padding: t, viewport: r, frame: i, ...a } = b, o = i.w ? g.w / i.w : i.h ? g.h / i.h : 1 / 9525, s = i.h ? g.h / i.h : o, c = Ka(v, r, {
								fill: D,
								font: C,
								textSize: x,
								formatScheme: S,
								scope: n
							}), u = g.cellAnchor?.box ?? [
								0,
								0,
								1,
								1
							], d = g.cellAnchor && i.w && i.h ? {
								...g.cellAnchor,
								box: [
									u[0] + (r[0] - i.x) / i.w * u[2],
									u[1] + (r[1] - i.y) / i.h * u[3],
									r[2] / i.w * u[2],
									r[3] / i.h * u[3]
								]
							} : g.cellAnchor;
							l.push({
								type: "image",
								...g,
								...a,
								...d ? { cellAnchor: d } : {},
								...c ? { nativeDrawing: c } : {},
								dx: g.dx + (r[0] - i.x) * o,
								dy: g.dy + (r[1] - i.y) * s,
								w: r[2] * o,
								h: r[3] * s,
								title: e?.attrs.descr || e?.attrs.name || "",
								border: !1,
								drawingShape: !0
							});
							continue;
						}
					}
				}
			}
		}
		for (let e of l) ox(e);
		l.length && M.set(i.name, l);
	}
	return M;
}
var ax = /^[A-Za-z][A-Za-z ]*\s\d+$/;
function ox(e) {
	let t = e.xlsxDrawingIdentity;
	t && ((t.hidden || t.parentHidden) && (e.hidden = !0), t.name && !ax.test(t.name) && t.name !== e.title && (e.name = t.name.slice(0, 255)), t.groupId && (e.group = t.groupId));
}
//#endregion
//#region src/core/xlsx-icons.js
var sx = (e) => g(e?.replace(/^<[^>]+>|<\/[^>]+>$/g, ""))?.trim();
function cx(e, t, n, r = !1) {
	let i = o(e, "iconSet")[0], a = m(i, "iconSet") || "3TrafficLights1", s = rr[a], c = o(i, "cfvo"), l = r && ["1", "true"].includes(m(i, "custom"));
	if (!s || !r && s.extended || (l ? c.length < s.count || c.length > 5 : c.length !== s.count)) return null;
	let u = c.slice(0, s.count).map((e, i) => {
		let a = `iconThreshold${i}`, s = m(e, "type");
		if (![
			"num",
			"percent",
			"percentile",
			"formula"
		].includes(s)) return null;
		let c = kn(a, s, r ? sx(o(e, "f")[0]) : m(e, "val"), t);
		return c ? (Fn(c, a) && (c[a] = Ot(c[a], n)), {
			...c,
			...["0", "false"].includes(m(e, "gte")) ? { [`${a}Gte`]: !1 } : {}
		}) : null;
	});
	if (!u.every(Boolean)) return null;
	let d = {
		type: "icons",
		iconSet: a,
		statisticsRange: Vn(t),
		...Object.assign({}, ...u),
		...["1", "true"].includes(m(i, "reverse")) ? { iconReverse: !0 } : {},
		...["0", "false"].includes(m(i, "showValue")) ? { iconOnly: !0 } : {},
		...m(i, "percent") == null ? {} : { iconPercent: ["1", "true"].includes(m(i, "percent")) }
	};
	if (l) {
		let e = o(i, "cfIcon");
		if (e.length !== c.length) return null;
		d.iconCustom = !0;
		for (let [t, n] of e.slice(0, s.count).entries()) {
			d[`icon${t}Set`] = m(n, "iconSet");
			let e = m(n, "iconId");
			if (d[`icon${t}Id`] = /^\d+$/.test(e || "") ? Number(e) : -1, !yr(d, t)) return null;
		}
	}
	if (r) {
		let t = sx(o(e.replace(i, ""), "f")[0]);
		t && (d.iconActiveFormula = Ot(t, n));
	}
	return d;
}
//#endregion
//#region src/core/xlsx-databar.js
var lx = (e) => g(e?.replace(/^<[^>]+>|<\/[^>]+>$/g, ""))?.trim(), ux = (e, t, n) => m(e, t) == null ? n : ["1", "true"].includes(m(e, t)), dx = (e) => lx(o(e, "id")[0])?.toUpperCase();
function fx(e, t) {
	let n = [];
	for (let r of o(e, "conditionalFormatting")) {
		if (m(r, "sqref") != null) continue;
		let e = t(lx(o(r, "sqref")[0]));
		if (e.length) {
			for (let t of o(r, "cfRule")) if (m(t, "type") === "dataBar") {
				let i = m(t, "id")?.toUpperCase(), a = m(t, "priority");
				if (a != null && (!Number.isInteger(Number(a)) || Number(a) <= 0)) continue;
				(i || a != null) && n.push({
					id: i,
					source: t,
					ranges: e,
					...["1", "true"].includes(m(r, "pivot")) ? { pivot: !0 } : {},
					priority: a == null ? 0 : Number(a)
				});
			}
		}
	}
	return n;
}
function px(e, t, n, r) {
	let i = o(e.source, "dataBar")[0];
	if (!i) return null;
	let a = o(i, "cfvo").map((t, n) => {
		let i = m(t, "type"), a = n ? "barMaxFormula" : "barMinFormula", s = lx(o(t, "f")[0]), c = kn(a, i, s ?? "0", e.ranges, !0);
		return c && Fn(c, a) && (c[a] = Ot(c[a], r)), c;
	}), s = ["minLength", "maxLength"].map((e, t) => m(i, e) == null ? [10, 90][t] : Number(m(i, e))), c = (e) => se(o(i, e)[0], n), l = c("fillColor") || t, u = m(i, "direction") || "context", d = m(i, "axisPosition") || "automatic";
	if (!l || a.length !== 2 || a.some((e) => e == null) || !s.every(Number.isInteger) || s[0] < 0 || s[0] > s[1] || s[1] > 100 || ![
		"context",
		"leftToRight",
		"rightToLeft"
	].includes(u) || ![
		"automatic",
		"middle",
		"none"
	].includes(d)) return null;
	let f = lx(o(e.source.replace(i, ""), "f")[0]);
	return {
		type: "databar",
		barMode: "extended",
		barColor: l,
		barFullHeight: !0,
		...Object.assign({}, ...a),
		...f ? { barActiveFormula: Ot(f, r) } : {},
		...a.some((e) => Object.keys(e).some((e) => e.endsWith("Type"))) ? { statisticsRange: Vn(e.ranges) } : {},
		barMinLength: s[0],
		barMaxLength: s[1],
		barDirection: u,
		barAxisPosition: d,
		barGradient: ux(i, "gradient", !0),
		barBorder: ux(i, "border", !1),
		barNegativeColorSame: ux(i, "negativeBarColorSameAsPositive", !1),
		barNegativeBorderColorSame: ux(i, "negativeBarBorderColorSameAsPositive", !0),
		barBorderColor: c("borderColor") || l,
		barNegativeColor: c("negativeFillColor") || "#ff0000",
		barNegativeBorderColor: c("negativeBorderColor") || "#ff0000",
		barAxisColor: c("axisColor") || "#000000",
		...ux(i, "showValue", !0) ? {} : { barOnly: !0 }
	};
}
//#endregion
//#region src/core/xlsx-condformat.js
function mx(e, t, n) {
	if (n) return e;
	let r = e.type === "scale" ? Pn : e.type === "databar" ? zn : e.type === "icons" ? En : [];
	if (!r.length) return e;
	let i = t.reduce((e, t) => ({
		r1: Math.min(e.r1, t.r1),
		c1: Math.min(e.c1, t.c1)
	})), a = { ...e };
	for (let t of r) Fn(e, t) && (a[t] = Bn(e[t], i));
	return a;
}
function hx(e, t, n, r, { priorities: i = !1, legacyThresholds: a = !1 } = {}) {
	let s = [], c = (e) => String(e || "").trim().split(/\s+/).flatMap((e) => {
		if (!/^\$?[A-Z]{1,3}\$?[1-9]\d*(?::\$?[A-Z]{1,3}\$?[1-9]\d*)?$/i.test(e)) return [];
		let t = Be(e);
		return t && t.r2 < 1048576 && t.c2 < 16384 ? [t] : [];
	});
	e = (e || "").replace(/<!--[\s\S]*?-->/g, "");
	let l = fx(e, c), u = new Map(l.filter((e) => !e.priority && e.id).map((e) => [e.id, e])), d = /* @__PURE__ */ new Set();
	for (let i of o(e, "conditionalFormatting")) {
		let e = m(i, "sqref") == null, l = c(e ? sx(o(i, "sqref")[0]) : m(i, "sqref"));
		if (!l.length) continue;
		let f = l.reduce((e, t) => ({
			r1: Math.min(e.r1, t.r1),
			c1: Math.min(e.c1, t.c1)
		}));
		for (let c of o(i, "cfRule")) {
			let p = m(c, "type"), _ = Number(m(c, "priority"));
			if (e && (!Number.isInteger(_) || _ <= 0 || [
				"dataBar",
				"iconSet",
				"colorScale"
			].includes(p))) continue;
			let v = o(c, e ? "f" : "formula").map((e) => Ot(g(e.replace(/^<[^>]+>|<\/[^>]+>$/g, "")), r)), y, b = l, x = m(c, "dxfId"), S = e ? h(o(c, "dxf")[0], n) : x == null ? {} : t?.dxfs?.[Number(x)];
			if (p === "expression" && v[0]) y = {
				type: "formula",
				value: v[0]
			};
			else if (p === "duplicateValues" || p === "uniqueValues") y = {
				type: p === "duplicateValues" ? "dup" : "unique",
				duplicateRange: Vn(l)
			};
			else if ([
				"containsText",
				"notContainsText",
				"beginsWith",
				"endsWith"
			].includes(p) && m(c, "text") != null) {
				let e = `"${m(c, "text").replace(/"/g, "\"\"")}"`, t = Se(f.r1, f.c1), n = `ISERROR(SEARCH(${e},${t}))`;
				y = {
					type: "formula",
					value: p === "containsText" ? `NOT(${n})` : p === "notContainsText" ? n : `${p === "beginsWith" ? "LEFT" : "RIGHT"}(${t},LEN(${e}))=${e}`
				};
			} else if ([
				"containsBlanks",
				"notContainsBlanks",
				"containsErrors",
				"notContainsErrors"
			].includes(p) && v[0]) y = {
				type: "formula",
				value: p === "notContainsBlanks" ? `IFERROR(IF(${v[0]},TRUE,FALSE),TRUE)` : v[0]
			};
			else if (p === "cellIs" && v[0]) {
				let e = Se(f.r1, f.c1), t = m(c, "operator"), n = {
					equal: "=",
					notEqual: "<>",
					lessThan: "<",
					lessThanOrEqual: "<=",
					greaterThan: ">",
					greaterThanOrEqual: ">="
				}, r;
				Object.hasOwn(n, t) ? r = `${e}${n[t]}(${v[0]})` : ["between", "notBetween"].includes(t) && v[1] && (r = `AND(${e}>=(${v[0]}),${e}<=(${v[1]}))`, t === "notBetween" && (r = `NOT(${r})`)), r && (y = {
					type: "formula",
					value: r
				});
			} else if (p === "colorScale") {
				let e = o(c, "colorScale")[0], t = o(e, "cfvo"), i = o(e, "color").map((e) => se(e, n)), a = t.length === 3 ? [
					"scaleMin",
					"scaleMid",
					"scaleMax"
				] : ["scaleMin", "scaleMax"], s = t.map((e, t) => kn(a[t], m(e, "type"), m(e, "val"), l));
				if ([2, 3].includes(s.length) && i.length === s.length && i.every(Boolean) && s.every((e) => e != null)) {
					y = {
						type: "scale",
						from: i[0],
						to: i.at(-1),
						...Object.assign({}, ...s),
						...s.length === 3 ? { mid: i[1] } : {}
					}, s.some((e) => Object.keys(e).some((e) => e.endsWith("Type"))) && (y.statisticsRange = Vn(l));
					for (let e of [
						"scaleMin",
						"scaleMid",
						"scaleMax"
					]) y[e] && (y[e] = Ot(y[e], r));
				}
			} else if (p === "iconSet") y = cx(c, l, r);
			else if (p === "dataBar") {
				let e = o(c, "dataBar")[0], t = o(e, "cfvo").map((e, t) => kn(t ? "barMaxFormula" : "barMinFormula", m(e, "type"), m(e, "val"), l)), i = ["minLength", "maxLength"].map((t, n) => m(e, t) == null ? [10, 90][n] : Number(m(e, t))), a = se(o(e, "color")[0], n);
				if (t.length === 2 && t.every((e) => e != null) && a && i.every(Number.isInteger) && i[0] >= 0 && i[0] <= i[1] && i[1] <= 100 && (y = {
					type: "databar",
					barMode: "legacy",
					barColor: a,
					barFullHeight: !0,
					...Object.assign({}, ...t),
					...t.some((e) => Object.keys(e).some((e) => e.endsWith("Type"))) ? { statisticsRange: Vn(l) } : {},
					barMinLength: i[0],
					barMaxLength: i[1],
					...["0", "false"].includes(m(e, "showValue")) ? { barOnly: !0 } : {}
				}), y) for (let e of ["barMinFormula", "barMaxFormula"]) Fn(y, e) && (y[e] = Ot(y[e], r));
				let s = u.get(dx(c)), f = s && px(s, a, n, r);
				f && (y = f, b = s.ranges, d.add(s), ["0", "false"].includes(m(e, "showValue")) ? y.barOnly = !0 : delete y.barOnly), y && v[0] && !y.barActiveFormula && (y.barActiveFormula = v[0]);
			}
			if (!(!y || [
				"formula",
				"dup",
				"unique"
			].includes(y.type) && !S)) {
				y = mx(y, b, a);
				for (let [e, t] of b.entries()) b.slice(0, e).some((e) => e.r1 <= t.r1 && e.c1 <= t.c1 && e.r2 >= t.r2 && e.c2 >= t.c2) || s.push({
					...wn(y, t.r1 - f.r1, t.c1 - f.c1),
					range: t,
					style: { ...S },
					relativeNames: !0,
					...["1", "true"].includes(m(i, "pivot")) ? { pivot: !0 } : {},
					priority: Number.isFinite(_) && _ > 0 ? _ : Infinity,
					stopIfTrue: ["1", "true"].includes(m(c, "stopIfTrue"))
				});
			}
		}
	}
	for (let t of o(e, "conditionalFormatting")) {
		if (m(t, "sqref") != null) continue;
		let e = c(sx(o(t, "sqref")[0]));
		if (!e.length) continue;
		let n = e.reduce((e, t) => ({
			r1: Math.min(e.r1, t.r1),
			c1: Math.min(e.c1, t.c1)
		}));
		for (let i of o(t, "cfRule")) {
			let o = Number(m(i, "priority"));
			if (m(i, "type") !== "iconSet" || !Number.isInteger(o) || o <= 0) continue;
			let c = cx(i, e, r, !0);
			if (c &&= mx(c, e, a), c) for (let r of e) s.push({
				...c,
				range: r,
				style: {},
				relativeNames: !0,
				priority: o,
				...["1", "true"].includes(m(t, "pivot")) ? { pivot: !0 } : {},
				...c.iconActiveFormula ? { iconActiveFormula: F(c.iconActiveFormula, r.r1 - n.r1, r.c1 - n.c1) } : {},
				stopIfTrue: ["1", "true"].includes(m(i, "stopIfTrue"))
			});
		}
	}
	for (let e of l) if (!d.has(e) && e.priority > 0) {
		let t = px(e, null, n, r);
		t &&= mx(t, e.ranges, a);
		let i = e.ranges.reduce((e, t) => ({
			r1: Math.min(e.r1, t.r1),
			c1: Math.min(e.c1, t.c1)
		}));
		if (t) for (let n of e.ranges) s.push({
			...wn(t, n.r1 - i.r1, n.c1 - i.c1),
			range: n,
			style: {},
			relativeNames: !0,
			...e.pivot ? { pivot: !0 } : {},
			priority: e.priority,
			stopIfTrue: ["1", "true"].includes(m(e.source, "stopIfTrue"))
		});
	}
	return s.sort((e, t) => e.priority - t.priority).map(({ priority: e, ...t }) => i ? {
		...t,
		priority: e
	} : t);
}
//#endregion
//#region src/core/xlsx-condformat-reconcile.js
var gx = (e) => Array.isArray(e) ? e.map(gx) : e && typeof e == "object" ? Object.fromEntries(Object.keys(e).sort().map((t) => [t, gx(e[t])])) : e;
async function _x(e, t = 3) {
	if (t === 1 && [...zn, ...Pn].some((t) => e[`${t}Type`])) {
		let t = { ...e }, n = e.statisticsRange && an(e.statisticsRange) || [e.range];
		for (let r of [...zn, ...Pn]) e[`${r}Type`] && (t[r] = Un(e[`${r}Type`], e[r], n, String), delete t[`${r}Type`]);
		delete t.statisticsRange, e = t;
	}
	let { pivotRuleIds: n, ...r } = e;
	e = r;
	let { sha256: i } = await import("./sha2-CsvHyaDc.js").then((e) => e.n);
	return Array.from(i(new TextEncoder().encode(JSON.stringify(gx(e)))), (e) => e.toString(16).padStart(2, "0")).join("");
}
async function vx(e, t, n, r = n) {
	if (!Array.isArray(e)) return n;
	let i = n.some((e) => e.pivot && e.pivotRuleIds?.length) ? n : e;
	if (![
		1,
		2,
		3
	].includes(t?.version) || !Array.isArray(t.entries)) return i;
	let a = /* @__PURE__ */ new Set();
	for (let n of t.entries) {
		if (!n || !Number.isInteger(n.start) || !Number.isInteger(n.end) || n.start < 0 || n.end < n.start || n.end >= e.length || !Array.isArray(n.signatures) || !n.signatures.length || n.signatures.some((e) => typeof e != "string" || !/^[a-f0-9]{64}$/.test(e))) return i;
		for (let e = n.start; e <= n.end; e++) {
			if (a.has(e)) return i;
			a.add(e);
		}
	}
	let o = /* @__PURE__ */ new Map();
	for (let e of t.entries) {
		let t = e.signatures, n = t[0];
		o.has(n) || o.set(n, {
			items: [],
			offset: 0
		}), o.get(n).items.push({
			entry: e,
			keys: t,
			used: !1
		});
	}
	let s = await Promise.all(r.map((e) => _x(e, t.version))), c = [], l = /* @__PURE__ */ new Map();
	for (let t = 0; t < n.length;) {
		let r = o.get(s[t]), i;
		if (r) for (let e = r.offset; e < r.items.length; e++) {
			let n = r.items[e];
			if (!n.used && n.keys.every((e, n) => s[t + n] === e)) {
				i = n;
				break;
			}
		}
		if (!i) {
			c.push(n[t++]);
			continue;
		}
		for (i.used = !0; r.items[r.offset]?.used;) r.offset++;
		let a = n.slice(t, t + i.keys.length), u = [...new Set(a.flatMap((e) => e.pivotRuleIds || []))], d = a.some((e) => e.pivot);
		for (let t = i.entry.start; t <= i.entry.end; t++) {
			l.set(t, c.length);
			let n = e[t];
			(u.length || d || n.pivot || n.pivotRuleIds?.length) && (n = { ...n }, u.length ? n.pivotRuleIds = u : delete n.pivotRuleIds, d ? n.pivot = !0 : delete n.pivot), c.push(n);
		}
		t += i.keys.length;
	}
	let u = /* @__PURE__ */ new Map(), d = [...l.keys()].sort((e, t) => e - t), f = 0;
	for (let t = 0; t < e.length; t++) {
		if (a.has(t)) continue;
		for (; f < d.length && d[f] < t;) f++;
		let n = d[f], r = d[f - 1], i = n == null ? r == null ? c.length : l.get(r) + 1 : l.get(n);
		u.has(i) || u.set(i, []), u.get(i).push(e[t]);
	}
	return c.flatMap((e, t) => [...u.get(t) || [], e]).concat(u.get(c.length) || []);
}
//#endregion
//#region src/core/xlsx-calculation-compatibility.js
var yx = "http://schemas.microsoft.com/office/spreadsheetml/2024/workbookCompatibilityVersion", bx = "{D14903EA-33C4-47F7-8F05-3474C54BE107}", xx = /* @__PURE__ */ new Set(["http://schemas.openxmlformats.org/spreadsheetml/2006/main", "http://purl.oclc.org/ooxml/spreadsheetml/main"]);
function Sx(e) {
	let t = (e || "").replace(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>/g, ""), n = /<\/?([\w.-]+(?::[\w.-]+)?)(?:[^<>"']|"[^"]*"|'[^']*')*>/g, r = [];
	for (let [e, i] of t.matchAll(n)) {
		if (e.startsWith("</")) {
			r.pop();
			continue;
		}
		let t = r.at(-1), n = Object.assign(Object.create(null), t?.namespaces), a = Object.fromEntries([...e.matchAll(/\s([\w.:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(([, e, t, n]) => [e, g(t ?? n)]));
		for (let [e, t] of Object.entries(a)) e === "xmlns" ? n[""] = t : e.startsWith("xmlns:") && (n[e.slice(6)] = t);
		let o = i.split(":"), s = o.at(-1), c = n[o.length > 1 ? o[0] : ""], l = {
			name: s,
			uri: c,
			namespaces: n
		};
		if (s === "workbook" && !t && xx.has(c) && (l.workbook = !0), s === "extLst" && t?.workbook && c === t.uri && (l.extensions = !0), s === "ext" && t?.extensions && c === t.uri && (l.compatibility = a.uri?.toUpperCase() === bx), s === "version" && t?.compatibility && c === "http://schemas.microsoft.com/office/spreadsheetml/2024/workbookCompatibilityVersion") {
			let e = (e) => {
				let t = a[e];
				return typeof t == "string" && /^\+?\d+$/.test(t.trim()) ? Number(t) : void 0;
			};
			return Pd({
				version: e("setVersion"),
				warnBelowVersion: e("warnBelowVersion")
			}, 1);
		}
		e.endsWith("/>") || r.push(l);
	}
	return { version: 1 };
}
//#endregion
//#region src/core/xlsx-outline.js
var Cx = (e) => ["0", "false"].includes(String(e ?? "").trim()), wx = (e) => ["1", "true"].includes(String(e ?? "").trim());
function Tx(e) {
	let t = (e?.replace(/<!--[\s\S]*?-->/g, "").match(/<(?:\w+:)?sheetPr\b[^>]*?(?:\/>|>[\s\S]*?<\/(?:\w+:)?sheetPr>)/)?.[0])?.match(/<(?:\w+:)?outlinePr\b[^>]*>/)?.[0];
	return t ? ug({
		summaryBelow: !Cx(m(t, "summaryBelow")),
		summaryRight: !Cx(m(t, "summaryRight")),
		autoStyles: wx(m(t, "applyStyles"))
	}) : null;
}
function Ex(e, t) {
	e = e.replace(/<outlinePr\b[^>]*\/>/g, "");
	let n = ug(t);
	if (!n) return e;
	let r = W("outlinePr", {
		applyStyles: n.autoStyles ? 1 : null,
		summaryBelow: n.summaryBelow === !1 ? 0 : null,
		summaryRight: n.summaryRight === !1 ? 0 : null
	});
	if (/<sheetPr\b[^>]*\/>/.test(e)) return e.replace(/<sheetPr\b([^>]*?)\/>/, `<sheetPr$1>${r}</sheetPr>`);
	if (/<sheetPr\b/.test(e)) {
		let t = e.match(/<sheetPr\b[^>]*>[\s\S]*?<\/sheetPr>/)[0], n = /<pageSetUpPr\b/.test(t) ? t.replace(/<pageSetUpPr\b/, `${r}<pageSetUpPr`) : t.replace("</sheetPr>", `${r}</sheetPr>`);
		return e.replace(t, () => n);
	}
	return e.replace(/(<worksheet\b[^>]*>)/, `$1<sheetPr>${r}</sheetPr>`);
}
//#endregion
//#region src/core/xlsx-background.js
var Dx = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/", Ox = {
	png: "png",
	jpeg: "jpeg",
	jpg: "jpeg",
	gif: "gif",
	bmp: "bmp"
}, kx = (e) => {
	let t = "";
	for (let n = 0; n < e.length; n += 32768) t += String.fromCharCode(...e.subarray(n, n + 32768));
	return btoa(t);
}, Ax = (e) => e.replace(/(^|\/)([^/]+)$/, "$1_rels/$2.rels");
function jx(e, t) {
	if (t.startsWith("/")) return t.slice(1);
	let n = e.split("/").slice(0, -1);
	for (let e of t.split("/")) e === ".." ? n.pop() : e && e !== "." && n.push(e);
	return n.join("/");
}
function Mx(e, t) {
	let n = e.files?.["xl/_rels/workbook.xml.rels"]?.content, r = e.Workbook?.Sheets?.[e.SheetNames.indexOf(t)]?.id;
	if (!n || !r) return null;
	for (let e of new TextDecoder().decode(n).matchAll(/<(?:\w+:)?Relationship\b[^>]*>/g)) if (m(e[0], "Id") === r) return jx("xl/workbook.xml", m(e[0], "Target") || "");
	return null;
}
function Nx(e, t, n) {
	let r = n?.replace(/<(?:\w+:)?sheetData\b[^]*?<\/(?:\w+:)?sheetData\s*>/, "").match(/<(?:\w+:)?picture\b[^>]*>/)?.[0], i = r && (m(r, "r:id") ?? r.match(/\s[\w]+:id="([^"]*)"/)?.[1]), a = i && Mx(e, t), o = a && e.files?.[Ax(a)]?.content;
	if (!o) return null;
	for (let t of new TextDecoder().decode(o).matchAll(/<(?:\w+:)?Relationship\b[^>]*>/g)) {
		if (m(t[0], "Id") !== i || m(t[0], "TargetMode") === "External") continue;
		let n = jx(a, m(t[0], "Target") || ""), r = e.files?.[n]?.content, o = Ox[n.split(".").pop().toLowerCase()];
		return !r || !o || r.length > 8388608 ? null : vp(`data:image/${o};base64,${kx(r instanceof Uint8Array ? r : new Uint8Array(r))}`);
	}
	return null;
}
function Px(e, t, n, r, { binary: i, contentType: a }) {
	e = e.replace(/<picture\b[^>]*\/>/g, "");
	let o = vp(n);
	if (!o) return {
		xml: e,
		rels: t
	};
	let [, s, c] = /^data:image\/([a-z]+);base64,(.*)$/is.exec(o.src), l = s === "jpeg" ? "jpg" : s, u = `/xl/media/background${r}.${l}`;
	return i(u, Uint8Array.from(atob(c.replace(/\s+/g, "")), (e) => e.charCodeAt(0))), a(u, `image/${s}`), t = t.replace("</Relationships>", `${W("Relationship", {
		Id: "puterBackground",
		Type: `${Dx}image`,
		Target: `../media/background${r}.${l}`
	})}</Relationships>`), e = e.replace(/<oleObjects\b|<controls\b|<webPublishItems\b|<tableParts\b|<extLst\b|<\/worksheet>/, (e) => `${W("picture", { "r:id": "puterBackground" })}${e}`), {
		xml: e,
		rels: t
	};
}
//#endregion
//#region src/core/xlsx-scripts.js
var Fx = "https://puter.com/spreadsheet/relationships/scripts", Ix = "/puter/scripts.json", Lx = "application/vnd.puter.spreadsheet.scripts+json", Rx = "puter-spreadsheet-scripts", zx = (e) => String(e).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
function Bx(e, { get: t, set: n, contentType: r }) {
	if (!e.scripts?.length) return;
	n(Ix, JSON.stringify({
		format: Rx,
		version: 1,
		scripts: ah(e)
	})), r(Ix, Lx);
	let i = t("/_rels/.rels");
	if (!i || i.includes("https://puter.com/spreadsheet/relationships/scripts")) return;
	let a = new Set([...i.matchAll(/\bId="([^"]*)"/g)].map((e) => e[1])), o = "rIdPuterScripts";
	for (let e = 2; a.has(o); e++) o = `rIdPuterScripts${e}`;
	let s = `<Relationship Id="${zx(o)}" Type="${Fx}" Target="${Ix.slice(1)}"/>`;
	n("/_rels/.rels", i.replace("</Relationships>", `${s}</Relationships>`));
}
function Vx(e) {
	if (!e) return;
	let t = (t) => {
		let n = e[t] || e[`/${t}`];
		return n?.content ? typeof n.content == "string" ? n.content : new TextDecoder().decode(n.content) : "";
	}, n = t("_rels/.rels"), r = null;
	for (let e of n.matchAll(/<Relationship\b[^>]*>/g)) if (e[0].includes("\"https://puter.com/spreadsheet/relationships/scripts\"")) {
		r = /\bTarget="([^"]*)"/.exec(e[0])?.[1] || null;
		break;
	}
	if (r) try {
		let e = JSON.parse(t(r.replace(/^\//, "")));
		return e?.format !== Rx || !Array.isArray(e.scripts) ? void 0 : ih(e.scripts);
	} catch {
		return;
	}
}
//#endregion
export { Wf as $, Yi as $t, nv as A, sc as At, Lh as B, $a as Bt, qv as C, cl as Ct, hv as D, mc as Dt, _v as E, Sc as Et, $_ as F, yc as Ft, ah as G, za as Gt, o_ as H, Ga as Ht, N_ as I, vc as It, Om as J, ba as Jt, $m as K, Ca as Kt, M_ as L, bc as Lt, H_ as M, Cc as Mt, Q_ as N, _c as Nt, cv as O, pc as Ot, ev as P, dc as Pt, qf as Q, G as Qt, S_ as R, cc as Rt, Ov as S, Hc as St, Nv as T, Wc as Tt, Xh as U, Ha as Ut, Rh as V, qa as Vt, Mh as W, Ra as Wt, Ep as X, ua as Xt, Dp as Y, sa as Yt, Kf as Z, oa as Zt, Sy as _, fl as _t, Tx as a, pi as an, Gd as at, ny as b, ol as bt, yx as c, Br as cn, Fd as ct, vx as d, Ju as dt, Li as en, Gf as et, hx as f, Ml as ft, Tb as g, Oc as gt, Eb as h, Dc as ht, Px as i, hi as in, Hd as it, rv as j, oc as jt, uv as k, ac as kt, Sx as l, Pd as lt, zb as m, Tc as mt, Bx as n, Vi as nn, Nf as nt, Ex as o, _i as on, Wd as ot, ix as p, xl as pt, jm as q, Sa as qt, Nx as r, Oi as rn, yf as rt, bx as s, ni as sn, Ud as st, Vx as t, Ii as tn, Of as tt, _x as u, Od as ut, vy as v, nl as vt, Lv as w, jc as wt, ty as x, dl as xt, Ey as y, Qc as yt, C_ as z, uc as zt };
