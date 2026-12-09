import { I as e, P as t, R as n, W as r, Z as i, q as a, tt as o, v as s, y as c } from "./tables-DrY4hmEu.js";
import { C as l, M as u, O as d, R as f, _ as p, c as m, d as h, f as g, g as _, h as v, j as y, n as b, t as x, u as S } from "./refs-C5vhAR3V.js";
import { g as C, n as w } from "./format-7BXKyAOf.js";
import { C as T, E, T as D, i as O, m as k, n as ee, s as te, w as ne } from "./xlfn-DxN2MbLH.js";
import { E as re, S as ie, a as ae, w as oe } from "./native-pivots-CsNqmP54.js";
import { n as se } from "./native-pivot-cache-Ds0OryI7.js";
import { i as ce, n as le, o as ue, t as de } from "./native-pivot-layout-DxgbSQ6K.js";
import { a as fe, t as pe } from "./xlsx-data-model-ByurzHh4.js";
import { t as me } from "./data-model-evaluate-Dx9ZczWf.js";
//#region src/core/native-pivot-olap-filters.js
var A = (e) => {
	throw Error(`Cannot resolve OLAP pivot filters: ${e}`);
};
function he(e, t) {
	let n = e.cacheFields[t], r = n && e.hierarchies[n.hierarchy], i = n && e.olapHierarchies?.[n.hierarchy];
	(e.sourceType !== "external" || !n || !r || !i) && A("missing hierarchy binding");
	let a = r.fieldsUsage;
	return (!r.attribute || r.measure || r.grouped || !Array.isArray(a) || a.length < 1 || a.length > 2 || a[n.level] !== t || a.filter((e) => e >= 0).length !== 1 || a.some((e) => e !== -1 && e !== t) || e.cacheFields.filter((e) => e.hierarchy === n.hierarchy).length !== 1) && A("multi-level or non-attribute selections are not implemented"), i.hasMemberFilters && A("unique-name member filters are not implemented"), e.pageFields?.some((t) => e.cacheFields[t.field]?.hierarchy === n.hierarchy) && A("OLAP page selections are not implemented"), {
		hierarchy: n.hierarchy,
		includeNewItems: i.includeNewItems
	};
}
function ge(e) {
	(e.sourceType !== "external" || !e.hierarchies?.length) && A("missing OLAP cache hierarchies"), e.pageFields?.length && A("OLAP page selections are not implemented"), e.olapHierarchies?.some((e) => e.hasMemberFilters) && A("unique-name member filters are not implemented");
	let t = [];
	for (let [n, r] of e.fields.entries()) {
		if (r.items.some((e) => e.hidden) && A("non-OLAP hidden-item flags"), !r.items.filter((e) => e.selected).length) continue;
		let { includeNewItems: i } = he(e, n), a = e.cacheFields[n].items, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
		for (let e of r.items) {
			if (e.type !== "data") {
				e.selected && A("selected subtotal item");
				continue;
			}
			(!Number.isInteger(e.index) || e.index < 0 || !a[e.index] || s.has(e.index)) && A("invalid or duplicate shared member"), s.add(e.index), e.selected && o.add(e.index);
		}
		t.push({
			field: n,
			items: i ? a.flatMap((e, t) => o.has(t) ? [] : [t]) : [...o]
		});
	}
	return t;
}
//#endregion
//#region src/core/native-pivot-selections.js
var _e = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", j = (e, n) => t(e, n, _e), M = (e) => {
	throw Error(`Cannot write pivot selections: ${e}`);
};
function ve(t, r, i, { maxItems: a = 1048576 } = {}) {
	(!Array.isArray(i) || !Number.isSafeInteger(a) || a < 0) && M("invalid selection options"), t.cache !== r.key && M("mismatched cache");
	let o = ce(t, r), s = o.sourceType === "external" && o.hierarchies.length > 0;
	o.sourceType !== "worksheet" && !s && M("external selections are not implemented"), s && ge(o);
	let c = se(r, {
		includeRecords: !1,
		maxCells: a
	}), l = e(t.xml), u = j(j(l, "pivotFields")[0], "pivotField"), d = j(j(l, "pageFields")[0], "pageField"), f = (e) => l.ownerDocument.createElementNS(_e, l.prefix ? `${l.prefix}:${e}` : e), p = /* @__PURE__ */ new Set(), m = 0;
	for (let e of i) {
		let t = e?.field, n = e?.items;
		(!Number.isInteger(t) || !u[t] || p.has(t)) && M("missing or duplicate field"), p.add(t);
		let r = c.fields[t];
		(!r.databaseField || r.serverField) && M("calculated/grouped or server selections are not implemented"), n !== null && !r.items.length && M("field has no shared members"), n !== null && (!Array.isArray(n) || n.some((e) => !Number.isInteger(e) || e < 0 || e >= r.items.length)) && M("invalid member index");
		let i = n === null ? null : new Set(n), l = u[t], h = s ? he(o, t) : null;
		h && !h.includeNewItems && i?.size === 0 && M("empty OLAP inclusion filters require unique-name member state");
		let g = j(l, "items");
		g.length > 1 && M("duplicate item collection");
		let _ = g[0];
		_ || (_ = f("items"), l.insertBefore(_, l.firstChild));
		let v = /* @__PURE__ */ new Map(), y = j(_, "item");
		(m += y.length) > a && M("item limit");
		for (let [e, n] of y.entries()) {
			if ((n.getAttribute("t") || "data") !== "data") continue;
			let i = o.fields[t].items[e].index;
			(!Number.isInteger(i) || i < 0 || i >= r.items.length || v.has(i)) && M("invalid or duplicate stored member"), v.set(i, {
				node: n,
				position: e
			});
		}
		let b = s && y.some((e) => (e.getAttribute("t") || "data") !== "data");
		for (let e = 0; e < r.items.length; e++) {
			if (!v.has(e)) {
				b && M("adding OLAP members before subtotal items requires axis remapping"), ++m > a && M("item limit");
				let t = f("item");
				t.setAttribute("x", String(e)), _.appendChild(t), v.set(e, {
					node: t,
					position: y.length
				}), y.push(t);
			}
			let t = v.get(e).node;
			h ? i !== null && (h.includeNewItems ? !i.has(e) : i.has(e)) ? t.setAttribute("s", "1") : t.removeAttribute("s") : i === null || i.has(e) ? t.removeAttribute("h") : t.setAttribute("h", "1");
		}
		_.setAttribute("count", String(y.length));
		let x = d.filter((e) => Number(e.getAttribute("fld")) === t);
		if (x.length > 1 && M("duplicate page field"), x.length) {
			let e = x[0];
			e.removeAttribute("item"), i?.size === 1 ? (l.setAttribute("multipleItemSelectionAllowed", "0"), e.setAttribute("item", String(v.get([...i][0]).position))) : l.setAttribute("multipleItemSelectionAllowed", i === null ? "0" : "1");
		}
	}
	return {
		...t,
		xml: n(l)
	};
}
//#endregion
//#region src/core/native-pivot-row-labels.js
var ye = {
	default: "Total",
	sum: "Sum",
	countA: "Count",
	avg: "Average",
	max: "Max",
	min: "Min",
	product: "Product",
	count: "Count",
	stdDev: "StdDev",
	stdDevP: "StdDevp",
	var: "Var",
	varP: "Varp"
}, be = (e) => e.outline !== !1 && e.compact !== !1;
function xe(e, { maxCells: t = 1048576, blankCaption: n = "(blank)", grandTotalCaption: r = "Grand Total", formatMember: i = (e) => String(e.value ?? n), subtotalCaption: a = (e, t) => `${e} ${ye[t]}` } = {}) {
	let o = (e) => {
		throw Error(`Cannot place pivot row labels: ${e}`);
	};
	(!Number.isSafeInteger(t) || t < 0) && o("invalid cell limit");
	let s = e.rows.fields;
	s.includes(-2) && o("measure-on-rows labels are not implemented"), e.mergeItem && o("merged labels are not implemented"), (s.length > 128 || new Set(s).size !== s.length || s.some((t) => !e.fields[t])) && o("invalid fields");
	let c = e.indent ?? 1;
	(!Number.isSafeInteger(c) || c < 0) && o("invalid indentation"), Number.isSafeInteger(c * s.length) || o("invalid indentation");
	let { r1: l, c1: u, r2: d, c2: f } = e.range;
	(![
		l,
		u,
		d,
		f,
		e.firstDataRow,
		e.firstDataCol
	].every(Number.isSafeInteger) || l < 0 || u < 0 || d < l || f < u || d >= 1048576 || f >= 16384 || e.firstDataRow < 0 || e.firstDataCol < 0) && o("invalid report location");
	let p = 0, m = 0, h = s.map((t, n) => (n && (be(e.fields[s[n - 1]]) ? m++ : (p++, m = 0)), {
		field: t,
		column: p,
		indent: m * c
	}));
	s.length && p >= e.firstDataCol && o("labels overlap data columns");
	let g = [], _ = (n, r, i, a, s, c) => {
		g.length >= t && o("cell limit exceeded");
		let l = e.range.r1 + e.firstDataRow + n, u = e.range.c1 + r.column;
		(!Number.isSafeInteger(l) || !Number.isSafeInteger(u) || l < 0 || u < 0 || l > e.range.r2 || u > e.range.c2) && o("invalid report location"), g.push({
			r: l,
			c: u,
			value: i,
			type: a,
			indent: r.indent,
			role: s,
			...c ? {
				field: c.field,
				item: c.item
			} : {}
		});
	}, v = [];
	for (let [t, c] of e.rows.items.entries()) {
		if (c.type === "blank") {
			v = [];
			continue;
		}
		if (!s.length) continue;
		if (c.type === "grand") {
			_(t, {
				column: 0,
				indent: 0
			}, e.grandTotalCaption ?? r, "string", "grand"), v = [];
			continue;
		}
		let l = Object.hasOwn(ye, c.type);
		c.type !== "data" && !l && o("invalid row type"), (!c.members.length || c.members.length > s.length) && o("missing member identity"), c.members.some((t, n) => t.field !== s[n] || t.type === "subtotal" || !Number.isInteger(t.item) || e.fields[t.field].items[t.item]?.type !== "data" || e.fields[t.field].items[t.item].index !== t.index) && o("invalid member identity");
		let u = /* @__PURE__ */ new Map();
		c.members.forEach((e, t) => u.set(h[t].column, t));
		let d = !0;
		for (let r = 0; r < c.members.length; r++) {
			let o = c.members[r], s = e.fields[o.field], f = h[r];
			if (d = d && v[r]?.field === o.field && v[r]?.item === o.item, u.get(f.column) !== r) continue;
			let p = l && r === c.members.length - 1;
			if (d && !p && !(s.fillDownLabels && !be(s))) continue;
			let m = s.items[o.item].caption ?? o.caption, g = m ?? (o.type === "blank" ? n : o.value), y = m != null || o.type === "blank" ? "string" : o.type;
			p && (g = s.subtotalCaption ?? a(m ?? i(o, s), c.type), y = "string"), _(t, f, g, y, p ? "subtotal" : "member", o);
		}
		v = c.members;
	}
	return g;
}
//#endregion
//#region src/core/native-pivot-area.js
var Se = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", Ce = 4294967294, we = [
	"defaultSubtotal",
	"sumSubtotal",
	"countASubtotal",
	"avgSubtotal",
	"maxSubtotal",
	"minSubtotal",
	"productSubtotal",
	"countSubtotal",
	"stdDevSubtotal",
	"stdDevPSubtotal",
	"varSubtotal",
	"varPSubtotal"
];
function Te(e, { fail: n = (e) => {
	throw Error(`Invalid pivot area: ${e}`);
} } = {}) {
	let r = (e, n) => t(e, n, Se), i = (e, t) => {
		let i = r(e, t);
		return i.length > 1 && n(`duplicate ${t}`), i[0];
	}, a = (e, t, r = null) => {
		if (!e?.hasAttribute(t)) return r;
		let i = e.getAttribute(t).trim(), a = Number(i);
		return (!/^\+?\d+$/.test(i) || !Number.isSafeInteger(a) || a > 4294967295) && n(t), a;
	}, o = (e, t, r = !1) => {
		if (!e.hasAttribute(t)) return r;
		let i = e.getAttribute(t).trim();
		return [
			"0",
			"1",
			"false",
			"true"
		].includes(i) || n(t), i === "1" || i === "true";
	}, s = (e, t) => {
		let i = r(e, t);
		return a(e, "count", i.length) !== i.length && n("collection count"), i;
	};
	return (e?.namespaceURI !== Se || e.localName !== "pivotArea") && n("area root"), {
		type: e.getAttribute("type") || "normal",
		dataOnly: o(e, "dataOnly", !0),
		labelOnly: o(e, "labelOnly"),
		grandRow: o(e, "grandRow"),
		grandCol: o(e, "grandCol"),
		outline: o(e, "outline", !0),
		collapsedLevelsAreSubtotals: o(e, "collapsedLevelsAreSubtotals"),
		axis: e.getAttribute("axis") || null,
		fieldPosition: a(e, "fieldPosition"),
		cacheIndex: o(e, "cacheIndex"),
		offset: e.getAttribute("offset") || null,
		field: e.hasAttribute("field") ? e.getAttribute("field") : null,
		references: s(i(e, "references"), "reference").map((e) => ({
			field: a(e, "field"),
			selected: o(e, "selected", !0),
			byPosition: o(e, "byPosition"),
			relative: o(e, "relative"),
			subtotals: we.filter((t) => o(e, t)),
			items: s(e, "x").map((e) => {
				let t = a(e, "v");
				return t ?? n("item index"), t;
			})
		}))
	};
}
function Ee(e, t, { maxRanges: n = 1048576, maxWork: r = 4194304, workBudget: i = null } = {}) {
	let a = (e) => {
		throw Error(`Invalid pivot area: ${e}`);
	};
	[n, r].every((e) => Number.isSafeInteger(e) && e >= 0) || a("limit");
	let o = t.field?.trim(), s = o == null ? -1 : Number(o);
	o != null && (!/^[+-]?\d+$/.test(o) || !Number.isSafeInteger(s) || s < -2147483648 || s > 2147483647) && a("field index");
	let c = t.references.at(-1)?.field, l = s === -1 || t.references.length > 0 && (s === -2 ? c === 4294967294 : s >= 0 && s === c), u = !t.dataOnly;
	if (!["normal", "data"].includes(t.type) || t.dataOnly && t.labelOnly || t.offset || !u && (t.axis != null || t.fieldPosition != null) || !l || t.collapsedLevelsAreSubtotals) throw Error("Pivot area label/position/extended selection is not implemented");
	if (u && (t.type !== "normal" || !t.outline || t.axis != null && t.axis !== "axisRow" || !t.references.length && t.axis !== "axisRow" || t.references.some((t) => !e.rows.fields.includes(t.field)))) throw Error("Pivot area column/unqualified/extended label selection is not implemented");
	let { r1: d, c1: f, r2: p, c2: m } = e.range, h = d + e.firstDataRow, g = f + e.firstDataCol;
	(![
		d,
		f,
		p,
		m,
		h,
		g
	].every(Number.isSafeInteger) || d < 0 || f < 0 || p < d || m < f || p >= 1048576 || m >= 16384 || h < d || g < f || h > p + 1 || g > m + 1 || h + e.rows.items.length > p + 1 || g + e.columns.items.length > m + 1) && a("report bounds");
	let _ = i || { remaining: r };
	(!Number.isSafeInteger(_.remaining) || _.remaining < 0) && a("work limit");
	let v = r, y = () => {
		(--v < 0 || --_.remaining < 0) && a("work limit");
	};
	y();
	let b = [e.rows, e.columns], x = [[], []], S = /* @__PURE__ */ new Set();
	b.some((t) => !Array.isArray(t.fields) || t.fields.length > 128 || new Set(t.fields).size !== t.fields.length || t.fields.some((t) => t !== -2 && (!Number.isSafeInteger(t) || t < 0 || !e.fields[t]))) && a("axis fields"), u && t.fieldPosition != null && (!Number.isSafeInteger(t.fieldPosition) || t.fieldPosition < 0 || t.fieldPosition >= e.rows.fields.length) && a("row field position");
	let C = u && t.fieldPosition != null ? e.rows.fields[t.fieldPosition] : null;
	s !== -1 && C != null && s !== C && a("conflicting field position");
	let w = b.map((e) => e.fields.includes(-2));
	(w.every(Boolean) || !w.some(Boolean) && e.measures.length !== 1) && a("measure axis");
	for (let n of t.references) {
		y();
		let r = n.field;
		if ((r == null || S.has(r)) && a("missing or duplicate field reference"), S.add(r), n.relative || n.byPosition) throw Error("Pivot area relative/positional references are not implemented");
		if (n.subtotals.includes("defaultSubtotal") && n.subtotals.length > 1 && a("conflicting subtotal flags"), r === 4294967294) {
			if (t.cacheIndex || n.subtotals.length) throw Error("Pivot area cache/subtotal measure references are not implemented");
			for (let t of n.items) y(), e.measures[t] || a("measure index");
			x[+!w[0]].push({
				measure: !0,
				items: n.items.length ? new Set(n.items) : null
			});
			continue;
		}
		let i = b.map((e) => e.fields.includes(r));
		if (i[0] === i[1] || !e.fields[r]) throw Error("Pivot area page/unused field references are not implemented");
		let o = n.items.length ? new Set(n.items.map((n) => {
			y();
			let i = e.fields[r].items[n], o = t.cacheIndex ? n : i?.type === "data" ? i.index : null;
			return (o == null || !e.cacheFields[r]?.items[o]) && a("member index"), o;
		})) : null;
		x[+!i[0]].push({
			field: r,
			items: o,
			selected: n.selected,
			subtotals: new Set(n.subtotals.map((e) => e.slice(0, -8)))
		});
	}
	let T = u ? new Map(e.rows.fields.map((e, t) => [e, t])) : null, E = /* @__PURE__ */ new Set([
		"data",
		"grand",
		"blank",
		...we.map((e) => e.slice(0, -8))
	]), D = (n, r, i) => {
		E.has(n.type) || a("axis item type");
		let o = n.type !== "blank" && (i !== void 0 || !(n.header && n.aggregate === !1));
		n.type === "grand" && (o &&= r === 0 ? t.grandRow : t.grandCol);
		for (let t of x[r]) {
			if (y(), !o) break;
			if (t.measure) {
				let i = w[r] ? n.measure : 0;
				e.measures[i] || a("axis measure"), o &&= t.items == null || t.items.has(i);
				continue;
			}
			if (n.type === "grand") {
				o &&= t.items == null && t.subtotals.has("default");
				continue;
			}
			Array.isArray(n.members) || a("unresolved members");
			let s;
			for (let e of n.members) if (y(), e?.field === t.field) {
				s = e;
				break;
			}
			if (!s) {
				o = !1;
				continue;
			}
			if (i !== void 0 && T.get(t.field) > T.get(i)) {
				o = !1;
				continue;
			}
			if (i === t.field && !t.selected && e.fields[t.field].outline !== !1) {
				o = !1;
				continue;
			}
			(s.type === "subtotal" || !Number.isSafeInteger(s.index) || !e.cacheFields[t.field]?.items[s.index]) && a("unresolved member"), o &&= t.items == null || t.items.has(s.index);
			let c = (n.subtotalField ?? n.members.at(-1)?.field) === t.field ? n.type === "data" ? n.header && n.aggregate ? "default" : null : n.type : null;
			o &&= t.subtotals.size ? c != null && t.subtotals.has(c) : c == null;
		}
		return o;
	}, O = t.labelOnly ? [[], []] : b.map((e, t) => {
		let n = [], r = null, i = (e) => {
			r != null && (n.push([r, e]), r = null);
		};
		for (let [n, a] of e.items.entries()) {
			y();
			let e = D(a, t);
			e && r == null ? r = n : e || i(n - 1);
		}
		return i(e.items.length - 1), n;
	});
	O[0].length * O[1].length > n && a("range limit");
	let k = O[0].flatMap(([e, t]) => O[1].map(([n, r]) => (y(), {
		r1: h + e,
		r2: h + t,
		c1: g + n,
		c2: g + r
	})));
	if (u) {
		let t = e.rows.items.length * (e.rows.fields.length + 1) + e.rows.fields.length;
		(t > v || t > _.remaining) && a("work limit"), v -= t, _.remaining -= t;
		let i = /* @__PURE__ */ new Map();
		for (let t of xe(e, { maxCells: r })) {
			if (y(), C != null && (t.field ?? e.rows.fields[0]) !== C) continue;
			let r = e.rows.items[t.r - h];
			if (!D(r, 0, t.field ?? null)) continue;
			let o = i.get(t.c);
			if (o && o.r2 + 1 === t.r) o.r2 = t.r;
			else {
				k.length >= n && a("range limit");
				let e = {
					r1: t.r,
					r2: t.r,
					c1: t.c,
					c2: t.c
				};
				i.set(t.c, e), k.push(e);
			}
		}
	}
	return k;
}
//#endregion
//#region src/core/native-pivot-formats.js
var N = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", P = (e) => {
	throw Error(`Invalid pivot area format: ${e}`);
}, De = (e, n) => {
	let r = t(e, n, N);
	return r.length > 1 && P(`duplicate ${n}`), r[0];
}, Oe = (e, t, n = null) => {
	if (!e?.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim(), i = Number(r);
	return (!/^\+?\d+$/.test(r) || !Number.isSafeInteger(i) || i > 4294967295) && P(t), i;
};
function F(e, t) {
	for (let n of Array.from(e?.childNodes || [])) if (n.nodeType === 1 && (n.namespaceURI !== N || !t.includes(n.localName))) throw Error(`Pivot area-specific ${n.localName} formatting is not implemented`);
}
function ke(n, r, { maxFormats: i = 1048576 } = {}) {
	(!Number.isSafeInteger(i) || i < 0) && P("format limit");
	let a = e(n.xml);
	(a.namespaceURI !== N || a.localName !== "pivotTableDefinition") && P("report root");
	let o = De(a, "formats"), s = t(o, "format", N);
	s.length > i && P("format limit"), Oe(o, "count", s.length) !== s.length && P("format count"), F(o, ["format"]);
	let c = /* @__PURE__ */ new Map();
	return s.map((n) => {
		F(n, ["pivotArea"]);
		let i = n.getAttribute("action") || "formatting";
		if (i !== "formatting") throw Error(`Pivot area-specific ${i} formatting is not implemented`);
		let a = De(n, "pivotArea");
		a || P("missing pivotArea"), F(a, ["references"]);
		let o = De(a, "references");
		F(o, ["reference"]);
		for (let e of t(o, "reference", N)) {
			F(e, ["x"]);
			for (let n of t(e, "x", N)) F(n, []);
		}
		let s = Te(a, { fail: P }), l = Oe(n, "dxfId");
		if (l == null) throw Error("Pivot area-specific formatting without a differential format is not implemented");
		if (!c.has(l)) {
			let t = r?.dxfs?.[l];
			t || P("missing differential format");
			let n = e(t);
			(n.namespaceURI !== N || n.localName !== "dxf") && P("differential format root"), c.set(l, t);
		}
		return {
			area: s,
			dxf: c.get(l)
		};
	});
}
function Ae(e, t, { maxRanges: n = 1048576, maxWork: r = 4194304, workBudget: i = null } = {}) {
	[n, r].every((e) => Number.isSafeInteger(e) && e >= 0) || P("limit");
	let a = [];
	i ||= { remaining: r };
	for (let o of t) {
		let t = Ee(e, o.area, {
			maxRanges: n - a.length,
			maxWork: r,
			workBudget: i
		});
		for (let e of t) a.push({
			type: "format",
			range: e,
			dxf: o.dxf
		});
	}
	return a;
}
//#endregion
//#region src/core/range-records.js
var je = {
	r1: 0,
	c1: 0,
	r2: b,
	c2: x
};
function Me(e, t) {
	let n = {
		r1: Math.max(e.r1, t.r1),
		c1: Math.max(e.c1, t.c1),
		r2: Math.min(e.r2, t.r2),
		c2: Math.min(e.c2, t.c2)
	};
	return n.r1 <= n.r2 && n.c1 <= n.c2 ? n : null;
}
function Ne(e, t) {
	let n = [];
	return e.r1 < t.r1 && n.push({
		...e,
		r2: t.r1 - 1
	}), e.r2 > t.r2 && n.push({
		...e,
		r1: t.r2 + 1
	}), e.c1 < t.c1 && n.push({
		...t,
		c1: e.c1,
		c2: t.c1 - 1
	}), e.c2 > t.c2 && n.push({
		...t,
		c1: t.c2 + 1,
		c2: e.c2
	}), n;
}
function Pe(e, t = null) {
	if (!t) return [e];
	let n = [], r = null;
	for (let i = e.r1; i <= e.r2 + 1; i++) {
		if (i <= e.r2 && t(i)) {
			r ??= i;
			continue;
		}
		r != null && n.push({
			...e,
			r1: r,
			r2: i - 1
		}), r = null;
	}
	return n;
}
function Fe(e, t, n) {
	return e.flatMap((e) => {
		let r = Me(e.range, t);
		return r ? [...Ne(e.range, r).map((t) => ({
			...e,
			range: t
		})), ...n({
			...e,
			range: r
		})] : [e];
	});
}
function Ie(e, t) {
	return Fe(e, t, () => []);
}
function Le(e, t) {
	let n = e;
	for (let e of ["row", "col"]) {
		let r = e === "row" ? "r1" : "c1", i = e === "row" ? "r2" : "c2", a = e === "row" ? "c1" : "r1", o = e === "row" ? "c2" : "r2", s = /* @__PURE__ */ new Map();
		for (let e of n) {
			let n = JSON.stringify([
				t(e),
				e.range[a],
				e.range[o]
			]);
			s.has(n) || s.set(n, []), s.get(n).push(e);
		}
		n = [];
		for (let e of s.values()) {
			e.sort((e, t) => e.range[r] - t.range[r]);
			let t;
			for (let a of e) t && a.range[r] <= t.range[i] + 1 ? t.range = {
				...t.range,
				[i]: Math.max(t.range[i], a.range[i])
			} : (t = { ...a }, n.push(t));
		}
	}
	return n;
}
function Re(e, t, n, r, i, a = je) {
	let o = t === "row" ? "r1" : "c1", s = t === "row" ? "r2" : "c2";
	return Fe(e, a, (e) => {
		let t = { ...e.range };
		if (i) t[o] = t[o] >= n + r ? t[o] - r : t[o] >= n ? n : t[o], t[s] = t[s] >= n + r ? t[s] - r : t[s] >= n ? n - 1 : t[s];
		else if (t[o] >= n) t[o] += r, t[s] += r;
		else if (t[s] >= n) {
			let i = Me({
				...t,
				[o]: n + r,
				[s]: t[s] + r
			}, je);
			return [{
				...e,
				range: {
					...t,
					[s]: n - 1
				}
			}, ...i ? [{
				...e,
				range: i
			}] : []];
		}
		let a = Me(t, je);
		return a ? [{
			...e,
			range: a
		}] : [];
	});
}
function ze(e, t, n, r) {
	let i = n === "row" ? "r1" : "c1", a = n === "row" ? "r2" : "c2";
	return Fe(e, t, (e) => {
		let t = [];
		for (let n = e.range[i]; n <= e.range[a]; n++) {
			let o = r(n);
			o != null && t.push({
				...e,
				range: {
					...e.range,
					[i]: o,
					[a]: o
				}
			});
		}
		return t;
	});
}
function Be(e, t, n, r) {
	let i = t === "row" ? "r1" : "c1", a = t === "row" ? "r2" : "c2";
	return e.flatMap((e) => {
		let t = e.range, o = [.../* @__PURE__ */ new Set([
			t[i],
			...n.filter((e) => e > t[i] && e <= t[a]),
			t[a] + 1
		])].sort((e, t) => e - t);
		return o.slice(0, -1).map((n, s) => ({
			...e,
			range: {
				...t,
				[i]: r(n),
				[a]: r(o[s + 1] - 1)
			}
		}));
	});
}
function Ve(e, t, n) {
	let r = n.r1 - t.r1, i = n.c1 - t.c1, a = e.flatMap((e) => {
		let n = Me(e.range, t);
		return n ? [{
			...e,
			range: {
				r1: n.r1 + r,
				c1: n.c1 + i,
				r2: n.r2 + r,
				c2: n.c2 + i
			}
		}] : [];
	});
	return [...Ie(Ie(e, t), n), ...a];
}
function He(e, t) {
	if (!e.length || !t.length) return e;
	let n = /* @__PURE__ */ new Map();
	for (let { r: e, c: r } of t) n.has(e) || n.set(e, /* @__PURE__ */ new Set()), n.get(e).add(r);
	let r = [...n].sort(([e], [t]) => e - t).map(([e, t]) => [e, [...t].sort((e, t) => e - t)]), i = (e, t, n = (e) => e) => {
		let r = 0, i = e.length;
		for (; r < i;) {
			let a = r + i >>> 1;
			n(e[a]) < t ? r = a + 1 : i = a;
		}
		return r;
	}, a = !1, o = [];
	for (let t of e) {
		let e = t.range, n = e.r1;
		for (let s = i(r, e.r1, (e) => e[0]); s < r.length && r[s][0] <= e.r2; s++) {
			let [c, l] = r[s], u = i(l, e.c1);
			if (u === l.length || l[u] > e.c2) continue;
			a = !0, n < c && o.push({
				...t,
				range: {
					...e,
					r1: n,
					r2: c - 1
				}
			});
			let d = e.c1;
			for (let n = u; n < l.length && l[n] <= e.c2; n++) d < l[n] && o.push({
				...t,
				range: {
					r1: c,
					r2: c,
					c1: d,
					c2: l[n] - 1
				}
			}), d = l[n] + 1;
			d <= e.c2 && o.push({
				...t,
				range: {
					r1: c,
					r2: c,
					c1: d,
					c2: e.c2
				}
			}), n = c + 1;
		}
		n <= e.r2 && o.push({
			...t,
			range: {
				...e,
				r1: n
			}
		});
	}
	return a ? o : e;
}
var Ue = /* @__PURE__ */ new WeakMap();
function We(e) {
	let t = Ue.get(e);
	if (!t) {
		let n = e.map((e, t) => t).sort((t, n) => e[t].range.r1 - e[n].range.r1 || e[t].range.c1 - e[n].range.c1), r = (t, i) => {
			if (t >= i) return null;
			let a = t + i >>> 1, o = n[a], s = e[o], c = r(t, a), l = r(a + 1, i), u = { ...s.range };
			for (let e of [c, l]) e && (u.r1 = Math.min(u.r1, e.box.r1), u.r2 = Math.max(u.r2, e.box.r2), u.c1 = Math.min(u.c1, e.box.c1), u.c2 = Math.max(u.c2, e.box.c2));
			return {
				record: s,
				index: o,
				left: c,
				right: l,
				box: u
			};
		};
		t = r(0, n.length), Ue.set(e, t);
	}
	return t;
}
function Ge(e, t, n, r) {
	if (!e.length) return;
	let i = We(e), a = (e) => t >= e.r1 && t <= e.r2 && n >= e.c1 && n <= e.c2, o = (e) => {
		!e || !a(e.box) || (a(e.record.range) && r(e.record, e.index), o(e.left), o(e.right));
	};
	o(i);
}
function Ke(e, t, n) {
	if (!e.length) return;
	let r = (e) => e.r1 <= t.r2 && e.r2 >= t.r1 && e.c1 <= t.c2 && e.c2 >= t.c1, i = (e) => {
		!e || !r(e.box) || (r(e.record.range) && n(e.record, e.index), i(e.left), i(e.right));
	};
	i(We(e));
}
function qe(e) {
	let t = /* @__PURE__ */ new Map(), n = [];
	for (let { r: n, c: r } of e) t.has(n) || t.set(n, []), t.get(n).push(r);
	for (let [e, r] of t) {
		r.sort((e, t) => e - t);
		let t = r[0], i = t;
		for (let a = 1; a <= r.length; a++) {
			if (a < r.length && r[a] <= i + 1) {
				i = Math.max(i, r[a]);
				continue;
			}
			n.push({ range: {
				r1: e,
				r2: e,
				c1: t,
				c2: i
			} }), t = i = r[a];
		}
	}
	return Le(n, () => 0);
}
//#endregion
//#region src/core/native-pivot-paint.js
var Je = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", Ye = {
	left: "bl",
	right: "br",
	top: "bt",
	bottom: "bb",
	horizontal: "bh",
	vertical: "bv"
}, I = (e) => {
	throw Error(`Invalid pivot paint: ${e}`);
}, L = (e, n) => {
	let r = t(e, n, Je);
	return r.length > 1 && I(`duplicate ${n}`), r[0];
};
function R(e, t) {
	for (let n of Array.from(e?.childNodes || [])) if (n.nodeType === 1 && (n.namespaceURI !== Je || !t.includes(n.localName))) throw Error(`Pivot differential ${n.localName} paint is not implemented`);
}
function Xe(t, s, { numberFormats: c = {} } = {}) {
	let l = e(t);
	(l.localName !== "dxf" || l.namespaceURI !== Je) && I("dxf root"), R(l, [
		"font",
		"fill",
		"border",
		"numFmt",
		"alignment"
	]);
	let u = L(l, "font");
	R(u, [
		"b",
		"i",
		"strike",
		"u",
		"name",
		"color",
		"sz",
		"scheme"
	]);
	for (let e of [
		"b",
		"i",
		"strike",
		"u",
		"name",
		"color",
		"sz",
		"scheme"
	]) R(L(u, e), []);
	let d = L(u, "scheme");
	d && ![
		"major",
		"minor",
		"none"
	].includes(d.getAttribute("val")) && I("font scheme");
	let f = L(u, "u");
	if (f && !["single", "none"].includes(f.getAttribute("val")?.trim() || "single")) throw Error("Pivot extended underline paint is not implemented");
	let p = L(l, "fill");
	R(p, ["patternFill"]);
	let m = L(p, "patternFill");
	if (R(m, ["fgColor", "bgColor"]), m && ![
		"",
		"none",
		"solid"
	].includes(m.getAttribute("patternType") || "")) throw Error("Pivot pattern-fill paint is not implemented");
	for (let e of ["fgColor", "bgColor"]) R(L(m, e), []);
	let h = L(l, "border");
	if (R(h, [...Object.keys(Ye), "diagonal"]), h?.hasAttribute("outline")) {
		let e = h.getAttribute("outline").trim();
		if ([
			"0",
			"1",
			"false",
			"true"
		].includes(e) || I("border outline"), ["0", "false"].includes(e) && (L(h, "horizontal") || L(h, "vertical"))) throw Error("Pivot repeated borders combined with inner borders are not implemented");
	}
	for (let e of ["diagonalUp", "diagonalDown"]) if (h?.hasAttribute(e)) {
		let t = h.getAttribute(e).trim();
		if ([
			"0",
			"1",
			"false",
			"true"
		].includes(t) || I(e), ["1", "true"].includes(t)) throw Error("Pivot diagonal border paint is not implemented");
	}
	let g = L(h, "diagonal");
	if (g?.getAttribute("style") && g.getAttribute("style") !== "none") throw Error("Pivot diagonal border paint is not implemented");
	let _ = l.cloneNode(!0), v = (e) => {
		for (let t of Array.from(e.childNodes || [])) t.nodeType === 8 ? e.removeChild(t) : v(t);
	};
	v(_);
	let y = L(L(_, "font"), "name");
	y && y.setAttribute("val", o(y.getAttribute("val") || ""));
	let b = r(n(_), s);
	h?.hasAttribute("outline") && (b.borderOutline = ["1", "true"].includes(h.getAttribute("outline").trim()));
	let x = L(u, "sz");
	if (x) {
		let e = x.getAttribute("val")?.trim() || "", t = Number(e);
		(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(e) || !Number.isFinite(t) || t <= 0 || t > 409) && I("font size"), b.size = t * 4 / 3;
	}
	let S = L(l, "alignment");
	R(S, []);
	for (let e of Array.from(S?.attributes || [])) if (e.namespaceURI !== "http://www.w3.org/2000/xmlns/" && (e.namespaceURI || ![
		"horizontal",
		"vertical",
		"wrapText",
		"shrinkToFit",
		"indent",
		"textRotation"
	].includes(e.name))) throw Error(`Pivot alignment ${e.name} paint is not implemented`);
	if (S?.hasAttribute("horizontal")) {
		let e = S.getAttribute("horizontal").trim();
		if (![
			"general",
			"left",
			"center",
			"right"
		].includes(e)) throw Error("Pivot extended horizontal alignment paint is not implemented");
		b.align = e === "general" ? null : e;
	}
	if (S?.hasAttribute("vertical")) {
		let e = S.getAttribute("vertical").trim();
		if (![
			"top",
			"center",
			"bottom"
		].includes(e)) throw Error("Pivot extended vertical alignment paint is not implemented");
		b.valign = e === "center" ? "middle" : e;
	}
	if (S?.hasAttribute("wrapText")) {
		let e = S.getAttribute("wrapText").trim();
		[
			"0",
			"1",
			"false",
			"true"
		].includes(e) || I("alignment wrapping"), b.wrap = e === "1" || e === "true";
	}
	if (S?.hasAttribute("shrinkToFit")) {
		let e = S.getAttribute("shrinkToFit").trim();
		[
			"0",
			"1",
			"false",
			"true"
		].includes(e) || I("alignment shrink to fit"), b.shrink = e === "1" || e === "true";
	}
	if (S?.hasAttribute("textRotation")) {
		let e = S.getAttribute("textRotation").trim();
		if (/^\+?0*255$/.test(e)) throw Error("Pivot stacked-text paint is not implemented");
		let t = i(e);
		t ?? I("alignment rotation"), b.rot = t;
	}
	if (S?.hasAttribute("indent")) {
		let e = S.getAttribute("indent").trim();
		(!/^\+?\d+$/.test(e) || !Number.isSafeInteger(Number(e)) || Number(e) > 250) && I("alignment indentation"), b.indent = Number(e);
	}
	L(m, "bgColor") && m.getAttribute("patternType") !== "none" && !b.bg && I("unresolved fill color"), L(u, "name") && !b.font && I("font name"), L(u, "color") && !b.color && I("unresolved font color");
	for (let [e, t] of Object.entries(Ye)) {
		let r = L(h, e);
		if (!r) continue;
		R(r, ["color"]);
		let i = r.getAttribute("style") || "none";
		if (![
			"none",
			"thin",
			"medium",
			"thick",
			"dashed",
			"dotted",
			"double"
		].includes(i)) throw Error(`Pivot border ${i} paint is not implemented`);
		let o = L(r, "color");
		R(o, []);
		let c = o ? a(n(o), s) : null;
		i !== "none" && o && !c && !["1", "true"].includes(o.getAttribute("auto")) && I("unresolved border color"), b[t] = i !== "none", b[`${t}Border`] = b[t] ? {
			bs: i,
			bc: c
		} : null;
	}
	let C = L(l, "numFmt");
	if (C) {
		let e = C.getAttribute("numFmtId")?.trim() || "";
		(!/^\+?\d+$/.test(e) || Number(e) > 4294967295) && I("number format id");
		let t = C.hasAttribute("formatCode") ? o(C.getAttribute("formatCode")) : c[Number(e)];
		typeof t != "string" && I("unresolved number format"), b.fmt = "custom", b.code = t;
	}
	return b;
}
function Ze(e, t, n = {}) {
	let r = /* @__PURE__ */ new Map();
	return Object.freeze(e.map((e) => {
		let i = e.range;
		if ((!i || ![
			"r1",
			"c1",
			"r2",
			"c2"
		].every((e) => Number.isSafeInteger(i[e])) || i.r1 < 0 || i.c1 < 0 || i.r2 < i.r1 || i.c2 < i.c1 || i.r2 >= 1048576 || i.c2 >= 16384) && I("layer bounds"), !r.has(e.dxf)) {
			let i = Xe(e.dxf, t, n);
			for (let e of Object.values(i)) e && typeof e == "object" && Object.freeze(e);
			r.set(e.dxf, Object.freeze(i));
		}
		return Object.freeze({
			range: Object.freeze({ ...i }),
			style: r.get(e.dxf),
			type: e.type
		});
	}));
}
function Qe(e, t, n = {}) {
	let r = t.role === "value" ? e.measures[t.measure] : t.role === "member" ? e.fields[t.field] : null;
	["value", "member"].includes(t.role) && !r && I("missing format owner");
	let i = r?.numFmtId;
	if (i == null) return null;
	(!Number.isSafeInteger(i) || i < 0 || i > 4294967295) && I("number format id");
	let a = Object.hasOwn(n, i) ? n[i] : i === 0 ? "General" : null;
	return typeof a != "string" && I("unresolved number format"), {
		fmt: "custom",
		code: a
	};
}
function $e(e, t, n, { base: r = null, direct: i = null, numberFormat: a = null, borderPriorities: o = null } = {}) {
	(!Number.isInteger(t) || !Number.isInteger(n) || t < 0 || n < 0 || t >= 1048576 || n >= 16384) && I("cell coordinates");
	let l = [];
	Ge(e, t, n, (e, t) => l.push({
		layer: e,
		index: t
	})), l.sort((e, t) => e.index - t.index);
	let u = s(r);
	for (let e of [
		"bt",
		"bb",
		"bl",
		"br"
	]) u[e] && !u[`${e}Border`] && (u[`${e}Border`] = {
		bs: r.bs || "thin",
		bc: r.bc || null
	});
	for (let { layer: e } of l) c(u, e.style, e.range, t, n, o ? (t) => {
		o[t] = +(e.type === "format");
	} : null);
	Object.assign(u, i);
	for (let e of [
		"bt",
		"bb",
		"bl",
		"br"
	]) i && Object.hasOwn(i, e) && (u[`${e}Border`] = i[e] ? i[`${e}Border`] || {
		bs: i.bs || "thin",
		bc: i.bc || null
	} : null, o && (o[e] = 1));
	return a != null && (u.fmt = a.fmt, u.code = a.code), s(u);
}
//#endregion
//#region src/core/native-pivot-query.js
var et = {
	sum: "SUM",
	count: "COUNTA",
	countNums: "COUNT",
	average: "AVERAGE",
	min: "MIN",
	max: "MAX",
	product: "PRODUCT",
	stdDev: "STDEV",
	stdDevp: "STDEV.P",
	var: "VAR",
	varp: "VAR.P"
}, z = (e) => {
	throw Error(`Invalid pivot query: ${e}`);
}, B = (e) => JSON.stringify([e.type, e.type === "string" ? _(e.value) : e.value]), tt = class {
	constructor(e) {
		Array.isArray(e?.records) || z("saved records are unavailable"), this.cache = e, this.columns = new Map(e.recordFields.map((e, t) => [e, t])), this.indexes = /* @__PURE__ */ new Map(), this.memberKeys = /* @__PURE__ */ new Map();
	}
	column(e) {
		(!Number.isInteger(e) || !this.cache.fields[e]) && z("field index");
		let t = this.columns.get(e);
		return t ?? z("calculated or grouped field requires evaluation"), t;
	}
	index(e) {
		let t = this.column(e);
		if (this.indexes.has(e)) return this.indexes.get(e);
		let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
		for (let e = 0; e < this.cache.records.length; e++) {
			let i = this.cache.records[e][t], a = i.index == null ? r : n, o = i.index == null ? B(i) : i.index;
			a.has(o) || a.set(o, []), a.get(o).push(e);
		}
		let i = {
			indexed: n,
			inline: r
		};
		return this.indexes.set(e, i), i;
	}
	rows(e = []) {
		Array.isArray(e) || z("filters");
		let t = [];
		for (let n of e) {
			if (this.column(n?.field), n.items === null) continue;
			Array.isArray(n.items) || z("member selection");
			let e = this.cache.fields[n.field].items;
			for (let t of n.items) (!Number.isInteger(t) || t < 0 || t >= e.length) && z("member index");
			let r = this.index(n.field), i = /* @__PURE__ */ new Set();
			for (let t of n.items) {
				for (let e of r.indexed.get(t) || []) i.add(e);
				for (let n of r.inline.get(B(e[t])) || []) i.add(n);
			}
			t.push(i);
		}
		return t.length ? (t.sort((e, t) => e.size - t.size), [...t[0]].filter((e) => t.every((t) => t.has(e))).sort((e, t) => e - t)) : Array.from({ length: this.cache.records.length }, (e, t) => t);
	}
	partition(e, t) {
		let n = this.column(e), r = this.cache.fields[e].items;
		if (!this.memberKeys.has(e)) {
			let t = /* @__PURE__ */ new Map();
			for (let [e, n] of r.entries()) {
				let r = B(n);
				t.set(r, t.has(r) ? null : e);
			}
			this.memberKeys.set(e, t);
		}
		let i = this.memberKeys.get(e), a = /* @__PURE__ */ new Map();
		for (let e of t) {
			(!Number.isInteger(e) || e < 0 || e >= this.cache.records.length) && z("record index");
			let t = this.cache.records[e][n], o = t.index ?? i.get(B(t));
			(o == null || !r[o]) && z("missing or ambiguous shared member"), a.has(o) || a.set(o, []), a.get(o).push(e);
		}
		return a;
	}
	memberCounts(e, t = []) {
		let n = this.column(e), r = this.cache.fields[e].items, i = /* @__PURE__ */ new Map(), a = Array(r.length).fill(0);
		for (let [e, t] of r.entries()) {
			let n = B(t);
			i.has(n) || i.set(n, []), i.get(n).push(e);
		}
		for (let e of this.rows(t)) {
			let t = this.cache.records[e][n];
			for (let e of t.index == null ? i.get(B(t)) || [] : [t.index]) a[e]++;
		}
		return a;
	}
	aggregate(e, t = "sum", n = [], { withPresence: r = !1 } = {}) {
		return this.aggregateRows(e, t, this.rows(n), { withPresence: r });
	}
	aggregateRows(e, t = "sum", n = [], { withPresence: r = !1 } = {}) {
		let i = this.column(e), a = Object.hasOwn(et, t) && et[t];
		a || z("summary function"), Array.isArray(n) || z("record selection");
		let o = 0, s = n.map((e) => {
			(!Number.isInteger(e) || e < 0 || e >= this.cache.records.length) && z("record index");
			let t = this.cache.records[e][i];
			return t.type !== "blank" && o++, [t.type === "error" ? { error: t.value } : t.value];
		}), c = O[a].fn([{
			range: !0,
			values: s
		}]);
		return {
			value: typeof c == "number" && !Number.isFinite(c) ? { error: "#NUM!" } : c,
			records: n.length,
			...r ? { nonEmpty: o } : {}
		};
	}
}, V = (e) => {
	throw Error(`Cannot query model pivot: ${e}`);
};
function nt(e, t) {
	if (e.type === "blank") return null;
	if (t === "integer" && e.type === "number" && Number.isSafeInteger(e.value)) return BigInt(e.value);
	if (e.type === t && ["string", "number"].includes(t)) return e.value;
	V("shared member type or integer precision");
}
var rt = class extends tt {
	constructor(e, t, { maxValues: n = 4194304 } = {}) {
		let r = me({ dataModel: t }, {
			source: "stored",
			maxValues: n
		}), i = /* @__PURE__ */ new Map(), a;
		for (let t of e.measures) {
			let n = de(e, {
				measure: t,
				members: []
			}, r.schema);
			a != null && a !== n.table && V("cross-table measures are not implemented"), a = n.table, i.set(t.field, n);
		}
		a ?? V("missing measure");
		let o = r.storedRowCount(a), s = [];
		for (let [t, i] of e.cacheFields.entries()) {
			if (e.hierarchies[i.hierarchy]?.measure) continue;
			he(e, t);
			let c = de(e, {
				measure: e.measures[0],
				members: [{
					field: t,
					type: "blank",
					value: null
				}]
			}, r.schema).filters[0];
			(!c || c.table !== a) && V("cross-table attributes are not implemented"), o * (s.length + 1) > n && V("record allocation exceeds value limit");
			let { type: l, values: u } = r.storedColumn(a, c.column), d = /* @__PURE__ */ new Map();
			for (let [e, t] of i.items.entries()) {
				let n = nt(t, l);
				d.has(n) && V("ambiguous shared member"), d.set(n, {
					...t,
					index: e
				});
			}
			s.push({
				field: t,
				values: u,
				members: d
			});
		}
		let c = Array.from({ length: o }, (e, t) => s.map((e) => {
			let n = e.members.get(e.values[t]);
			return n || V("stored value has no exact shared member"), n;
		}));
		for (let e of s) new Set(e.values).size !== e.members.size && V("shared member domain differs from the stored model");
		super({
			fields: e.cacheFields,
			recordFields: s.map((e) => e.field),
			records: c
		}), this.session = r, this.measures = i, this.table = a, this.layout = e, this.remainingQueries = n;
	}
	aggregateRows(e, t = "sum", n = [], { withPresence: r = !1 } = {}) {
		let i = this.measures.get(e);
		i || V("missing measure field"), t !== "sum" && V("custom model subtotal functions are not implemented"), Array.isArray(n) || V("record selection");
		let a = -1;
		for (let e of n) (!Number.isInteger(e) || e <= a || e >= this.cache.records.length) && V("record selection"), a = e;
		--this.remainingQueries < 0 && V("measure query limit exceeded");
		let o = this.session.evaluate(i.table, i.measure, { selectRows: (e) => (e !== this.table && V("cross-table measure dependencies are not implemented"), n) });
		return {
			value: o,
			records: n.length,
			...r ? { nonEmpty: o == null ? 0 : 1 } : {}
		};
	}
	memberVisible(e, t) {
		if (t === "rows" ? this.layout.showEmptyRow : this.layout.showEmptyCol) return !0;
		for (let t of this.measures.keys()) if (this.aggregateRows(t, "sum", e).value != null) return !0;
		return !1;
	}
};
//#endregion
//#region src/core/native-pivot-filters.js
function it(e, t = []) {
	if (!Array.isArray(t)) throw Error("Invalid pivot filters");
	if (e.hasAdvancedFilters || e.fields.some((e) => e.autoShow)) throw Error("Advanced pivot filters are not implemented");
	if (e.sourceType === "external" && e.hierarchies?.length) return [...t, ...ge(e)];
	let n = [...t];
	for (let [t, r] of e.fields.entries()) {
		let e = r.items.filter((e) => e.type === "data");
		e.some((e) => e.hidden) && n.push({
			field: t,
			items: e.filter((e) => !e.hidden).map((e) => e.index)
		});
	}
	for (let t of e.pageFields || []) {
		let r = e.fields[t.field];
		if (!r) throw Error("Invalid pivot page field");
		if (t.item == null) continue;
		let i = r.items[t.item];
		if (r.multipleItemSelectionAllowed || !i || i.type !== "data" || i.index == null) throw Error("Invalid pivot page selection");
		n.push({
			field: t.field,
			items: [i.index]
		});
	}
	return n;
}
//#endregion
//#region src/core/native-pivot-sort.js
var at = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", ot = 4294967294, H = (e) => {
	throw Error(`Cannot apply pivot automatic sorting: ${e}`);
}, st = (e, n) => t(e, n, at), ct = (e, t) => {
	let n = st(e, t);
	return n.length !== 1 && H(`missing or duplicate ${t}`), n[0];
}, U = (e, t, n = !1) => {
	if (!e.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim();
	return [
		"0",
		"1",
		"false",
		"true"
	].includes(r) || H(t), r === "1" || r === "true";
}, lt = (e, t) => {
	let n = ue(e.getAttribute(t));
	return n === null && H(t), n;
}, ut = (e, t) => {
	let n = st(e, t);
	return e.hasAttribute("count") && lt(e, "count") !== n.length && H("collection count"), n;
};
function dt(t, n, r) {
	let i = t.fields[r], a = i.sortType || "manual";
	if (a === "manual") return null;
	["ascending", "descending"].includes(a) || H("sort direction"), (!i.autoSort || !i.sortScope) && H("label/property sorting is not implemented");
	let o = e(i.sortScope);
	(o.namespaceURI !== at || o.localName !== "autoSortScope") && H("scope root");
	let s = ct(o, "pivotArea"), c = ut(ct(s, "references"), "reference");
	(!["normal", "data"].includes(s.getAttribute("type") || "normal") || s.hasAttribute("field") || s.hasAttribute("offset") || U(s, "labelOnly") || U(s, "grandRow") || U(s, "grandCol") || U(s, "collapsedLevelsAreSubtotals")) && H("area selection is not implemented");
	let l = U(s, "cacheIndex"), u = /* @__PURE__ */ new Set(), d = [], f;
	for (let e of c) {
		let r = lt(e, "field");
		u.has(r) && H("duplicate field reference"), u.add(r), U(e, "selected", !0), (U(e, "byPosition") || U(e, "relative") || [
			"defaultSubtotal",
			"sumSubtotal",
			"countASubtotal",
			"avgSubtotal",
			"maxSubtotal",
			"minSubtotal",
			"productSubtotal",
			"countSubtotal",
			"stdDevSubtotal",
			"stdDevPSubtotal",
			"varSubtotal",
			"varPSubtotal"
		].some((t) => U(e, t))) && H("relative/subtotal reference is not implemented");
		let i = ut(e, "x").map((e) => lt(e, "v"));
		r === ot ? ((i.length !== 1 || !t.measures[i[0]]) && H("measure index"), f = t.measures[i[0]]) : (t.fields[r] || H("field index"), n.column(r), d.push({
			field: r,
			items: i.length ? i.map((e) => {
				let i = t.fields[r].items[e], a = l ? e : i?.type === "data" ? i.index : null;
				return (a == null || !n.cache.fields[r].items[a]) && H("member index"), a;
			}) : null
		}));
	}
	(!f || f.showDataAs && f.showDataAs !== "normal") && H("missing or derived measure");
	let p = d.length ? new Set(n.rows(d)) : null;
	return (e, t) => {
		let r = /* @__PURE__ */ new Map();
		for (let i of e) {
			let e = t.get(i) || [], a = n.aggregateRows(f.field, f.subtotal || "sum", p ? e.filter((e) => p.has(e)) : e, { withPresence: !0 }), o = a.nonEmpty ? a.value : null;
			o !== null && typeof o != "bigint" && (typeof o != "number" || !Number.isFinite(o)) && H("nonnumeric sort result"), r.set(i, o);
		}
		return e.sort((e, t) => {
			let n = r.get(e), i = r.get(t);
			return n === i ? 0 : n === null || i === null ? n === null ? 1 : -1 : (n < i ? -1 : +(n > i)) * (a === "ascending" ? 1 : -1);
		});
	};
}
//#endregion
//#region src/core/native-pivot-axis.js
function ft(e, t, n, { filters: r = [], grandTotal: i, maxItems: a = 1048576 } = {}) {
	let o = (e) => {
		throw Error(`Cannot rebuild pivot axis: ${e}`);
	};
	(!["rows", "columns"].includes(n) || !Number.isSafeInteger(a) || a < 0) && o("invalid axis or limit"), i ??= n === "rows" ? e.colGrandTotals !== !1 : e.rowGrandTotals !== !1;
	let s = e[n], c = s.fields, l = c.filter((e) => e !== -2);
	(new Set(c).size !== c.length || l.length > 128) && o("invalid field hierarchy");
	let u = c.includes(-2);
	u && c.at(-1) !== -2 && o("outer measure layout is not implemented");
	let d = /* @__PURE__ */ new Map(), f = it(e, r), p = /* @__PURE__ */ new Map();
	for (let e of f) if (e.items !== null) {
		let t = new Set(e.items);
		p.set(e.field, p.has(e.field) ? new Set([...p.get(e.field)].filter((e) => t.has(e))) : t);
	}
	for (let n of l) {
		t.column(n);
		let r = e.fields[n];
		r || o("missing field");
		let i = dt(e, t, n), a = /* @__PURE__ */ new Map();
		for (let [e, i] of r.items.entries()) i.type === "data" && ((!Number.isInteger(i.index) || !t.cache.fields[n].items[i.index] || a.has(i.index)) && o("invalid field member"), a.set(i.index, {
			...i,
			item: e
		}));
		d.set(n, {
			definition: r,
			members: a,
			sort: i
		});
	}
	let m = /* @__PURE__ */ new Map(), h = [...d.values()].some((e) => e.sort);
	for (let e of h && s.items || []) {
		let t = "";
		for (let n of e.members || []) {
			if (!Number.isInteger(n.index)) break;
			if (d.get(n.field)?.sort) {
				let e = `${n.field}:${t}`;
				m.has(e) || m.set(e, /* @__PURE__ */ new Map());
				let r = m.get(e);
				r.has(n.index) || r.set(n.index, r.size);
			}
			t += `${n.field},${n.index};`;
		}
	}
	let g = t.rows(f), _ = [], v = (t, n, r = {}) => {
		let i = t === "blank" || !u ? 1 : e.measures.length;
		_.length + i > a && o("item limit exceeded");
		for (let e = 0; e < i; e++) _.push({
			type: t,
			measure: e,
			members: [...n],
			...r
		});
	}, y = (r, i, s) => {
		if (r === l.length) {
			v("data", s);
			return;
		}
		let c = l[r], { definition: f, members: h, sort: g } = d.get(c), b = t.partition(c, i);
		for (let e of b.keys()) h.has(e) || o("record member missing from field items");
		let x = typeof t.memberVisible == "function", S = (f.showAll === !1 && !x ? [...b.keys()].sort((e, t) => h.get(e).item - h.get(t).item) : [...h.keys()]).filter((e) => !h.get(e).hidden && (!p.has(c) || p.get(c).has(e)));
		if (r + 1 === l.length && S.length * (u ? e.measures.length : 1) > a - _.length && o("item limit exceeded"), x && (S = S.filter((e) => t.memberVisible(b.get(e) || [], n))), g) {
			let e = m.get(`${c}:${s.map((e) => `${e.field},${e.index};`).join("")}`);
			e && S.sort((t, n) => (e.get(t) ?? e.size) - (e.get(n) ?? e.size)), g(S, b);
		}
		for (let e of S) {
			let i = h.get(e), a = [...s, {
				field: c,
				item: i.item,
				index: e,
				...t.cache.fields[c].items[e]
			}], u = r + 1 < l.length && i.details !== !1, d = f.defaultSubtotal === !1 ? f.subtotals || [] : ["default"], p = n === "rows" && f.outline !== !1, m = p && f.subtotalTop !== !1 && d.length === 1 && d[0] === "default";
			if (!u && r + 1 < l.length && d.some((e) => e !== "default") && o("collapsed custom subtotals are not implemented"), !u) v("data", a);
			else if (p && v("data", a, {
				header: !0,
				aggregate: m
			}), y(r + 1, b.get(e) || [], a), !m) for (let e of d) v(e, a, { subtotalField: c });
			n === "rows" && r + 1 < l.length && f.insertBlankRow && v("blank", []);
		}
	};
	return l.length ? (y(0, g, []), i && v("grand", [])) : v("data", []), {
		fields: [...c],
		items: _
	};
}
//#endregion
//#region src/core/native-pivot-axis-xml.js
var pt = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", mt = /* @__PURE__ */ new Set([
	"data",
	"default",
	"sum",
	"countA",
	"avg",
	"max",
	"min",
	"product",
	"count",
	"stdDev",
	"stdDevP",
	"var",
	"varP",
	"grand",
	"blank"
]), W = (e) => {
	throw Error(`Invalid rebuilt pivot axis: ${e}`);
}, G = (e, n) => t(e, n, pt), ht = (e, t) => (e.length !== 1 && W(t), e[0]), gt = [
	"location",
	"pivotFields",
	"rowFields",
	"rowItems",
	"colFields",
	"colItems",
	"pageFields",
	"dataFields",
	"formats",
	"conditionalFormats",
	"chartFormats",
	"pivotHierarchies",
	"pivotTableStyleInfo",
	"filters",
	"rowHierarchiesUsage",
	"colHierarchiesUsage",
	"extLst"
];
function _t(t, r, { maxItems: i = 1048576 } = {}) {
	(!Number.isSafeInteger(i) || i < 0) && W("item limit");
	let a = e(t.xml);
	(a.namespaceURI !== pt || a.localName !== "pivotTableDefinition") && W("definition root");
	let o = a.ownerDocument, s = (e) => o.createElementNS(pt, a.prefix ? `${a.prefix}:${e}` : e), c = ht(G(a, "location"), "location"), l = S(t.ref || c.getAttribute("ref"));
	(!l || !["cell", "range"].includes(l.kind) || l.sheet) && W("report range");
	let u = G(ht(G(a, "pivotFields"), "pivot fields"), "pivotField"), d = u.map((e) => {
		let t = G(e, "items");
		return t.length > 1 && W("duplicate field items"), G(t[0], "item");
	}), f = G(G(a, "dataFields")[0], "dataField").length, p = (e, t) => {
		let n = G(a, e);
		if (n.length > 1 && W(`duplicate ${e}`), n.length) a.replaceChild(t, n[0]);
		else {
			let n = Array.from(a.childNodes).find((t) => t.nodeType === 1 && t.namespaceURI === pt && gt.indexOf(t.localName) > gt.indexOf(e));
			a.insertBefore(t, n || null);
		}
	};
	for (let [e, t] of [["row", r.rows], ["col", r.columns]]) {
		(!Array.isArray(t?.fields) || !Array.isArray(t.items) || t.items.length > i) && W("axis or item limit"), (G(a, `${e}Fields`).length > 1 || G(a, `${e}Items`).length > 1) && W("duplicate axis");
		let n = G(G(a, `${e}Fields`)[0], "field").map((e) => Number(e.getAttribute("x")));
		JSON.stringify(n) !== JSON.stringify(t.fields) && W("changed axis field order");
		let r = n.filter((e) => e !== -2), o = n.includes(-2);
		(new Set(n).size !== n.length || r.some((e) => !Number.isInteger(e) || e < 0 || !u[e])) && W("field index"), o && n.at(-1) !== -2 && W("outer measure layout");
		let c = s(`${e}Items`);
		c.setAttribute("count", String(t.items.length));
		let l = [];
		for (let e of t.items) {
			(!mt.has(e.type) || !Number.isInteger(e.measure) || e.measure < 0 || e.measure >= Math.max(1, f) || !o && e.measure !== 0) && W("item type or measure"), (!Array.isArray(e.members) || e.members.length > r.length) && W("member prefix");
			let t = e.type === "grand" || e.type === "blank";
			t && e.members.length && W("marker members");
			let n = e.members.map((e, t) => {
				(e.field !== r[t] || !Number.isInteger(e.item) || e.item < 0 || !Number.isInteger(e.index) || e.index < 0 || e.index > 4294967295) && W("member field order");
				let n = d[e.field][e.item];
				return (!n || (n.getAttribute("t") || "data") !== "data" || !n.hasAttribute("x") || Number(n.getAttribute("x")) !== e.index) && W("member identity"), e.item;
			});
			!t && o && n.length === r.length && n.push(e.measure), n.length || n.push(0);
			let i = 0;
			if (!t) for (; i < Math.min(l.length, n.length - 1) && l[i] === n[i];) i++;
			let a = s("i");
			e.type !== "data" && a.setAttribute("t", e.type), e.measure && a.setAttribute("i", String(e.measure)), i && a.setAttribute("r", String(i));
			for (let e of n.slice(i)) {
				let t = s("x");
				e && t.setAttribute("v", String(e)), a.appendChild(t);
			}
			c.appendChild(a), l = t ? [] : n;
		}
		if (t.items.length) p(`${e}Items`, c);
		else for (let t of G(a, `${e}Items`)) a.removeChild(t);
	}
	let m = (e) => {
		let t = c.getAttribute(e), n = Number(t);
		return (!/^\d+$/.test(t || "") || !Number.isSafeInteger(n)) && W("data offset"), n;
	}, h = l.r1 + Math.max(1, m("firstDataRow") + r.rows.items.length) - 1, _ = l.c1 + Math.max(1, m("firstDataCol") + r.columns.items.length) - 1;
	(h > 1048575 || _ > 16383) && W("worksheet bounds");
	let v = g({
		...l,
		kind: "range",
		r2: h,
		c2: _
	});
	c.setAttribute("ref", v);
	let y = n(a);
	return e(y), {
		...t,
		ref: v,
		xml: y
	};
}
//#endregion
//#region src/core/native-pivot-headers.js
var vt = {
	sum: "Sum",
	count: "Count",
	average: "Average",
	max: "Max",
	min: "Min",
	product: "Product",
	countNums: "Count",
	stdDev: "StdDev",
	stdDevp: "StdDevp",
	var: "Var",
	varp: "Varp"
};
function yt(e, { maxCells: t = 1048576, rowHeaderCaption: n = "Row Labels", measureCaption: r = (e, t) => `${vt[e.subtotal] || e.subtotal} of ${t}` } = {}) {
	let i = (e) => {
		throw Error(`Cannot place pivot headers: ${e}`);
	};
	(!Number.isSafeInteger(t) || t < 0) && i("invalid cell limit"), e.rows.fields.includes(-2) && i("measure-on-rows headers are not implemented"), (e.columns.fields.some((e) => e !== -2) || e.columns.fields.length > 1) && i("column-member headers are not implemented");
	let a = e.rows.fields.map((t) => {
		let n = e.fields[t];
		return n || i("missing field"), {
			index: t,
			field: n,
			compact: n.compact !== !1 && n.outline !== !1
		};
	});
	new Set(e.rows.fields).size !== a.length && i("duplicate row field");
	let o = a.length > 0 && a.every((e) => e.compact);
	!o && a.some((e) => e.compact) && i("mixed compact headers are not implemented"), (o ? 1 : a.length) > e.firstDataCol && i("row headers overlap measures");
	let { r1: s, c1: c, r2: l, c2: u } = e.range;
	(![
		s,
		c,
		l,
		u,
		e.firstDataRow,
		e.firstDataCol
	].every(Number.isSafeInteger) || s < 0 || c < 0 || l < s || u < c || l >= 1048576 || u >= 16384 || e.firstDataRow < 0 || e.firstDataCol < 0) && i("invalid report location");
	let d = s + e.firstDataRow - 1, f = [], p = (e, n, r, a) => {
		(d < s || d > l || e < c || e > u) && i("invalid header location"), f.length >= t && i("cell limit exceeded"), f.push({
			r: d,
			c: e,
			value: n,
			type: "string",
			role: r,
			...a
		});
	};
	if (e.showHeaders !== !1) {
		if (o) p(c, e.rowHeaderCaption ?? n, "rowHeader", {});
		else for (let [t, { index: n, field: r }] of a.entries()) {
			let a = r.caption ?? e.cacheFields[n]?.caption ?? e.cacheFields[n]?.name;
			a ?? i("missing field caption"), p(c + t, a, "rowHeader", { field: n });
		}
	}
	e.measures.length > 1 && !e.columns.fields.includes(-2) && i("ambiguous measure axis");
	for (let [t, n] of e.columns.items.entries()) {
		if (!e.measures.length) break;
		(n.type !== "data" || n.members.length) && i("invalid measure column");
		let a = e.columns.fields.includes(-2) ? n.measure : 0, o = e.measures[a];
		o || i("invalid measure index");
		let s = e.cacheFields[o.field]?.caption ?? e.cacheFields[o.field]?.name;
		s ?? i("missing measure field"), p(c + e.firstDataCol + t, o.caption ?? r(o, s), "measureHeader", { measure: a });
	}
	return f;
}
//#endregion
//#region src/core/native-pivot-values.js
var bt = {
	sum: "sum",
	countA: "count",
	avg: "average",
	max: "max",
	min: "min",
	product: "product",
	count: "countNums",
	stdDev: "stdDev",
	stdDevP: "stdDevp",
	var: "var",
	varP: "varp"
};
function xt(e, t, n) {
	if (n.header) return n.aggregate === !1;
	if (n.type !== "data" || !n.members.length || n.members.length >= t.fields.filter((e) => e !== -2).length) return !1;
	let r = n.members.at(-1), i = e.fields[r.field];
	return !i || i.items[r.item]?.details === !1 ? !1 : i.defaultSubtotal === !1 || i.subtotalTop === !1;
}
function St(e, t, { filters: n = [], maxCells: r = 1048576 } = {}) {
	if (e.measures.some((e) => e.showDataAs && e.showDataAs !== "normal")) throw Error("Pivot show-values-as calculation is not implemented");
	let i = it(e, n), a = [], o = new Map(e.measures.map((e, t) => [e, t]));
	for (let n of le(e, { maxCells: r })) {
		let r = e.rows.items[n.r - e.range.r1 - e.firstDataRow], s = e.columns.items[n.c - e.range.c1 - e.firstDataCol];
		if ([r.type, s.type].some((e) => ![
			"data",
			"default",
			"grand"
		].includes(e) && !Object.hasOwn(bt, e))) throw Error("Invalid pivot value item type");
		let c = null;
		if (!xt(e, e.rows, r) && !(s.header && s.aggregate === !1)) {
			let a = [r.type, s.type].filter((e) => Object.hasOwn(bt, e));
			if (new Set(a).size > 1) throw Error("Conflicting pivot subtotal functions are not implemented");
			let o = a.length ? bt[a[0]] : n.measure.subtotal, l = n.members.filter((e) => e.type !== "subtotal").map((e) => ({
				field: e.field,
				items: [e.index]
			})), u = t.aggregate(n.measure.field, o, [...i, ...l], { withPresence: !0 });
			c = u.nonEmpty ? u.value?.error && e.showError ? e.errorCaption || null : u.value : e.showMissing === !1 ? 0 : e.missingCaption || null;
		}
		a.push({
			r: n.r,
			c: n.c,
			value: c,
			measure: o.get(n.measure)
		});
	}
	return a;
}
//#endregion
//#region src/vendor/pivot-style-presets.js
var Ct = /* @__PURE__ */ "<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"9\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.59999389629810485\" /><bgColor theme=\"9\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.59999389629810485\" /><bgColor theme=\"9\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"9\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"9\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"8\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.59999389629810485\" /><bgColor theme=\"8\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.59999389629810485\" /><bgColor theme=\"8\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"8\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"8\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"7\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.59999389629810485\" /><bgColor theme=\"7\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.59999389629810485\" /><bgColor theme=\"7\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"7\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"7\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"6\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.59999389629810485\" /><bgColor theme=\"6\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.59999389629810485\" /><bgColor theme=\"6\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"6\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"6\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"5\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.59999389629810485\" /><bgColor theme=\"5\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.59999389629810485\" /><bgColor theme=\"5\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"5\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"5\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"4\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.59999389629810485\" /><bgColor theme=\"4\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.59999389629810485\" /><bgColor theme=\"4\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"4\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"4\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"-0.249977111117893\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" tint=\"0.499984740745262\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.249977111117893\" /><bgColor theme=\"0\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.249977111117893\" /><bgColor theme=\"0\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" tint=\"0.499984740745262\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" tint=\"0.499984740745262\" /></font><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" tint=\"0.499984740745262\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"1\" /></top><bottom style=\"thin\"><color theme=\"1\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.59999389629810485\" /><bgColor theme=\"9\" tint=\"0.59999389629810485\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" /><bgColor theme=\"1\" /></patternFill></fill><border><left /><right /><vertical /></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></right><vertical style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.59999389629810485\" /><bgColor theme=\"8\" tint=\"0.59999389629810485\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></right><vertical style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.59999389629810485\" /><bgColor theme=\"7\" tint=\"0.59999389629810485\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></right><vertical style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.59999389629810485\" /><bgColor theme=\"6\" tint=\"0.59999389629810485\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></right><vertical style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.59999389629810485\" /><bgColor theme=\"5\" tint=\"0.59999389629810485\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></right><vertical style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.59999389629810485\" /><bgColor theme=\"4\" tint=\"0.59999389629810485\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></right><vertical style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.249977111117893\" /><bgColor theme=\"0\" tint=\"-0.249977111117893\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></right><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-4.9989318521683403E-2\" /><bgColor theme=\"0\" tint=\"-4.9989318521683403E-2\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></right><vertical style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.59999389629810485\" /><bgColor theme=\"9\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"9\" tint=\"0.59999389629810485\" /></left><right style=\"medium\"><color theme=\"9\" tint=\"0.59999389629810485\" /></right><top style=\"medium\"><color theme=\"9\" tint=\"0.59999389629810485\" /></top><bottom style=\"medium\"><color theme=\"9\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></bottom><horizontal style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"9\" tint=\"-0.249977111117893\" /></top><bottom style=\"medium\"><color theme=\"9\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" /><bgColor theme=\"9\" /></patternFill></fill><border><top style=\"medium\"><color theme=\"9\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.59999389629810485\" /><bgColor theme=\"8\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"8\" tint=\"0.59999389629810485\" /></left><right style=\"medium\"><color theme=\"8\" tint=\"0.59999389629810485\" /></right><top style=\"medium\"><color theme=\"8\" tint=\"0.59999389629810485\" /></top><bottom style=\"medium\"><color theme=\"8\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></bottom><horizontal style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"8\" tint=\"-0.249977111117893\" /></top><bottom style=\"medium\"><color theme=\"8\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" /><bgColor theme=\"8\" /></patternFill></fill><border><top style=\"medium\"><color theme=\"8\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.59999389629810485\" /><bgColor theme=\"7\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"7\" tint=\"0.59999389629810485\" /></left><right style=\"medium\"><color theme=\"7\" tint=\"0.59999389629810485\" /></right><top style=\"medium\"><color theme=\"7\" tint=\"0.59999389629810485\" /></top><bottom style=\"medium\"><color theme=\"7\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></bottom><horizontal style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"7\" tint=\"-0.249977111117893\" /></top><bottom style=\"medium\"><color theme=\"7\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" /><bgColor theme=\"7\" /></patternFill></fill><border><top style=\"medium\"><color theme=\"7\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.59999389629810485\" /><bgColor theme=\"6\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"6\" tint=\"0.59999389629810485\" /></left><right style=\"medium\"><color theme=\"6\" tint=\"0.59999389629810485\" /></right><top style=\"medium\"><color theme=\"6\" tint=\"0.59999389629810485\" /></top><bottom style=\"medium\"><color theme=\"6\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></bottom><horizontal style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"6\" tint=\"-0.249977111117893\" /></top><bottom style=\"medium\"><color theme=\"6\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" /><bgColor theme=\"6\" /></patternFill></fill><border><top style=\"medium\"><color theme=\"6\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.59999389629810485\" /><bgColor theme=\"5\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"5\" tint=\"0.59999389629810485\" /></left><right style=\"medium\"><color theme=\"5\" tint=\"0.59999389629810485\" /></right><top style=\"medium\"><color theme=\"5\" tint=\"0.59999389629810485\" /></top><bottom style=\"medium\"><color theme=\"5\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></bottom><horizontal style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"5\" tint=\"-0.249977111117893\" /></top><bottom style=\"medium\"><color theme=\"5\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" /><bgColor theme=\"5\" /></patternFill></fill><border><top style=\"medium\"><color theme=\"5\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.59999389629810485\" /><bgColor theme=\"4\" tint=\"0.59999389629810485\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"4\" tint=\"0.59999389629810485\" /></left><right style=\"medium\"><color theme=\"4\" tint=\"0.59999389629810485\" /></right><top style=\"medium\"><color theme=\"4\" tint=\"0.59999389629810485\" /></top><bottom style=\"medium\"><color theme=\"4\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></bottom><horizontal style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"4\" tint=\"-0.249977111117893\" /></top><bottom style=\"medium\"><color theme=\"4\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" /><bgColor theme=\"4\" /></patternFill></fill><border><top style=\"medium\"><color theme=\"4\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.249977111117893\" /><bgColor theme=\"0\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"0\" tint=\"-0.249977111117893\" /></left><right style=\"medium\"><color theme=\"0\" tint=\"-0.249977111117893\" /></right><top style=\"medium\"><color theme=\"0\" tint=\"-0.249977111117893\" /></top><bottom style=\"medium\"><color theme=\"0\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"medium\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></left><right style=\"medium\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"1\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill><border><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"9\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.39997558519241921\" /><bgColor theme=\"9\" tint=\"0.39997558519241921\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></bottom><horizontal style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.39997558519241921\" /><bgColor theme=\"9\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"9\" tint=\"-0.249977111117893\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"-0.249977111117893\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"9\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"-0.249977111117893\" /></bottom><horizontal style=\"thin\"><color theme=\"9\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"double\"><color theme=\"9\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.249977111117893\" /><bgColor theme=\"9\" tint=\"-0.249977111117893\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"9\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><border><horizontal style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"8\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.39997558519241921\" /><bgColor theme=\"8\" tint=\"0.39997558519241921\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></bottom><horizontal style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.39997558519241921\" /><bgColor theme=\"8\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"8\" tint=\"-0.249977111117893\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"-0.249977111117893\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"8\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"-0.249977111117893\" /></bottom><horizontal style=\"thin\"><color theme=\"8\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"double\"><color theme=\"8\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.249977111117893\" /><bgColor theme=\"8\" tint=\"-0.249977111117893\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"8\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><border><horizontal style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"7\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.39997558519241921\" /><bgColor theme=\"7\" tint=\"0.39997558519241921\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></bottom><horizontal style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.39997558519241921\" /><bgColor theme=\"7\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"7\" tint=\"-0.249977111117893\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"-0.249977111117893\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"7\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"-0.249977111117893\" /></bottom><horizontal style=\"thin\"><color theme=\"7\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"double\"><color theme=\"7\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.249977111117893\" /><bgColor theme=\"7\" tint=\"-0.249977111117893\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"7\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><border><horizontal style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"6\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.39997558519241921\" /><bgColor theme=\"6\" tint=\"0.39997558519241921\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></bottom><horizontal style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.39997558519241921\" /><bgColor theme=\"6\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"6\" tint=\"-0.249977111117893\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"-0.249977111117893\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"6\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"-0.249977111117893\" /></bottom><horizontal style=\"thin\"><color theme=\"6\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"double\"><color theme=\"6\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.249977111117893\" /><bgColor theme=\"6\" tint=\"-0.249977111117893\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"6\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><border><horizontal style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"5\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.39997558519241921\" /><bgColor theme=\"5\" tint=\"0.39997558519241921\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></bottom><horizontal style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.39997558519241921\" /><bgColor theme=\"5\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"5\" tint=\"-0.249977111117893\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"-0.249977111117893\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"5\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"-0.249977111117893\" /></bottom><horizontal style=\"thin\"><color theme=\"5\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"double\"><color theme=\"5\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.249977111117893\" /><bgColor theme=\"5\" tint=\"-0.249977111117893\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"5\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><border><horizontal style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"4\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.39997558519241921\" /><bgColor theme=\"4\" tint=\"0.39997558519241921\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></bottom><horizontal style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.39997558519241921\" /><bgColor theme=\"4\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"4\" tint=\"-0.249977111117893\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"-0.249977111117893\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"4\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"-0.249977111117893\" /></bottom><horizontal style=\"thin\"><color theme=\"4\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"double\"><color theme=\"4\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.249977111117893\" /><bgColor theme=\"4\" tint=\"-0.249977111117893\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"4\" tint=\"-0.249977111117893\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><border><horizontal style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.34998626667073579\" /><bgColor theme=\"0\" tint=\"-0.34998626667073579\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.34998626667073579\" /><bgColor theme=\"0\" tint=\"-0.34998626667073579\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom><horizontal style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"double\"><color theme=\"1\" tint=\"0.499984740745262\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><border><horizontal style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"-0.249977111117893\" /></font><border><top style=\"thin\"><color theme=\"9\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"9\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"-0.249977111117893\" /></font><border><left style=\"thin\"><color theme=\"9\" /></left><right style=\"thin\"><color theme=\"9\" /></right><top style=\"thin\"><color theme=\"9\" /></top><bottom style=\"thin\"><color theme=\"9\" /></bottom><vertical style=\"thin\"><color theme=\"9\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"-0.249977111117893\" /></font><border><top style=\"thin\"><color theme=\"8\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"8\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"-0.249977111117893\" /></font><border><left style=\"thin\"><color theme=\"8\" /></left><right style=\"thin\"><color theme=\"8\" /></right><top style=\"thin\"><color theme=\"8\" /></top><bottom style=\"thin\"><color theme=\"8\" /></bottom><vertical style=\"thin\"><color theme=\"8\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"-0.249977111117893\" /></font><border><top style=\"thin\"><color theme=\"7\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"7\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"-0.249977111117893\" /></font><border><left style=\"thin\"><color theme=\"7\" /></left><right style=\"thin\"><color theme=\"7\" /></right><top style=\"thin\"><color theme=\"7\" /></top><bottom style=\"thin\"><color theme=\"7\" /></bottom><vertical style=\"thin\"><color theme=\"7\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"-0.249977111117893\" /></font><border><top style=\"thin\"><color theme=\"6\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"6\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"-0.249977111117893\" /></font><border><left style=\"thin\"><color theme=\"6\" /></left><right style=\"thin\"><color theme=\"6\" /></right><top style=\"thin\"><color theme=\"6\" /></top><bottom style=\"thin\"><color theme=\"6\" /></bottom><vertical style=\"thin\"><color theme=\"6\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"-0.249977111117893\" /></font><border><top style=\"thin\"><color theme=\"5\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"5\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"-0.249977111117893\" /></font><border><left style=\"thin\"><color theme=\"5\" /></left><right style=\"thin\"><color theme=\"5\" /></right><top style=\"thin\"><color theme=\"5\" /></top><bottom style=\"thin\"><color theme=\"5\" /></bottom><vertical style=\"thin\"><color theme=\"5\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"-0.249977111117893\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"-0.249977111117893\" /></font><border><top style=\"thin\"><color theme=\"4\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"-0.249977111117893\" /></font><border><bottom style=\"thin\"><color theme=\"4\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"-0.249977111117893\" /></font><border><left style=\"thin\"><color theme=\"4\" /></left><right style=\"thin\"><color theme=\"4\" /></right><top style=\"thin\"><color theme=\"4\" /></top><bottom style=\"thin\"><color theme=\"4\" /></bottom><vertical style=\"thin\"><color theme=\"4\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><border><left style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom><vertical style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"9\" /></top><bottom style=\"thin\"><color theme=\"9\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"8\" /></top><bottom style=\"thin\"><color theme=\"8\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"7\" /></top><bottom style=\"thin\"><color theme=\"7\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"6\" /></top><bottom style=\"thin\"><color theme=\"6\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"5\" /></top><bottom style=\"thin\"><color theme=\"5\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"4\" /></top><bottom style=\"thin\"><color theme=\"4\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"9\" /></left><right style=\"thin\"><color theme=\"9\" /></right><top style=\"thin\"><color theme=\"9\" /></top><bottom style=\"thin\"><color theme=\"9\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><right style=\"thin\"><color theme=\"9\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"9\" /></left><right style=\"medium\"><color theme=\"9\" /></right><top style=\"medium\"><color theme=\"9\" /></top><bottom style=\"medium\"><color theme=\"9\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"9\" /></left><right style=\"medium\"><color theme=\"9\" /></right><top style=\"medium\"><color theme=\"9\" /></top><bottom style=\"medium\"><color theme=\"9\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"-0.249977111117893\" /></font><border><horizontal style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"8\" /></left><right style=\"thin\"><color theme=\"8\" /></right><top style=\"thin\"><color theme=\"8\" /></top><bottom style=\"thin\"><color theme=\"8\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><right style=\"thin\"><color theme=\"8\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"8\" /></left><right style=\"medium\"><color theme=\"8\" /></right><top style=\"medium\"><color theme=\"8\" /></top><bottom style=\"medium\"><color theme=\"8\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"8\" /></left><right style=\"medium\"><color theme=\"8\" /></right><top style=\"medium\"><color theme=\"8\" /></top><bottom style=\"medium\"><color theme=\"8\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"-0.249977111117893\" /></font><border><horizontal style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"7\" /></left><right style=\"thin\"><color theme=\"7\" /></right><top style=\"thin\"><color theme=\"7\" /></top><bottom style=\"thin\"><color theme=\"7\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><right style=\"thin\"><color theme=\"7\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"7\" /></left><right style=\"medium\"><color theme=\"7\" /></right><top style=\"medium\"><color theme=\"7\" /></top><bottom style=\"medium\"><color theme=\"7\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"7\" /></left><right style=\"medium\"><color theme=\"7\" /></right><top style=\"medium\"><color theme=\"7\" /></top><bottom style=\"medium\"><color theme=\"7\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"-0.249977111117893\" /></font><border><horizontal style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"6\" /></left><right style=\"thin\"><color theme=\"6\" /></right><top style=\"thin\"><color theme=\"6\" /></top><bottom style=\"thin\"><color theme=\"6\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><right style=\"thin\"><color theme=\"6\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"6\" /></left><right style=\"medium\"><color theme=\"6\" /></right><top style=\"medium\"><color theme=\"6\" /></top><bottom style=\"medium\"><color theme=\"6\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"6\" /></left><right style=\"medium\"><color theme=\"6\" /></right><top style=\"medium\"><color theme=\"6\" /></top><bottom style=\"medium\"><color theme=\"6\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"-0.249977111117893\" /></font><border><horizontal style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"5\" /></left><right style=\"thin\"><color theme=\"5\" /></right><top style=\"thin\"><color theme=\"5\" /></top><bottom style=\"thin\"><color theme=\"5\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><right style=\"thin\"><color theme=\"5\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"5\" /></left><right style=\"medium\"><color theme=\"5\" /></right><top style=\"medium\"><color theme=\"5\" /></top><bottom style=\"medium\"><color theme=\"5\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"5\" /></left><right style=\"medium\"><color theme=\"5\" /></right><top style=\"medium\"><color theme=\"5\" /></top><bottom style=\"medium\"><color theme=\"5\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"-0.249977111117893\" /></font><border><horizontal style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"4\" /></left><right style=\"thin\"><color theme=\"4\" /></right><top style=\"thin\"><color theme=\"4\" /></top><bottom style=\"thin\"><color theme=\"4\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><right style=\"thin\"><color theme=\"4\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"4\" /></left><right style=\"medium\"><color theme=\"4\" /></right><top style=\"medium\"><color theme=\"4\" /></top><bottom style=\"medium\"><color theme=\"4\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"4\" /></left><right style=\"medium\"><color theme=\"4\" /></right><top style=\"medium\"><color theme=\"4\" /></top><bottom style=\"medium\"><color theme=\"4\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"-0.249977111117893\" /></font><border><horizontal style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.44999542222357858\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.44999542222357858\" /></right><top style=\"thin\"><color theme=\"0\" tint=\"-0.44999542222357858\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.44999542222357858\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></right><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><right style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom><horizontal style=\"thin\"><color theme=\"0\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"9\" /></top><bottom style=\"thin\"><color theme=\"9\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"9\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></bottom><vertical style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></vertical><horizontal style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" /><bgColor theme=\"0\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"9\" /></top><bottom style=\"thin\"><color theme=\"9\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"8\" /></top><bottom style=\"thin\"><color theme=\"8\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"8\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></bottom><vertical style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></vertical><horizontal style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" /><bgColor theme=\"0\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"8\" /></top><bottom style=\"thin\"><color theme=\"8\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"7\" /></top><bottom style=\"thin\"><color theme=\"7\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"7\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></bottom><vertical style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></vertical><horizontal style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" /><bgColor theme=\"0\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"7\" /></top><bottom style=\"thin\"><color theme=\"7\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"6\" /></top><bottom style=\"thin\"><color theme=\"6\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"6\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></bottom><vertical style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></vertical><horizontal style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" /><bgColor theme=\"0\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"6\" /></top><bottom style=\"thin\"><color theme=\"6\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"5\" /></top><bottom style=\"thin\"><color theme=\"5\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"5\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></bottom><vertical style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></vertical><horizontal style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" /><bgColor theme=\"0\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"5\" /></top><bottom style=\"thin\"><color theme=\"5\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"4\" /></top><bottom style=\"thin\"><color theme=\"4\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></right><top style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></bottom><vertical style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></vertical><horizontal style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" /><bgColor theme=\"0\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"4\" /></top><bottom style=\"thin\"><color theme=\"4\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></right><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom><vertical style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></vertical><horizontal style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" /><bgColor theme=\"0\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.249977111117893\" /><bgColor theme=\"9\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"0.79998168889431442\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.39997558519241921\" /><bgColor theme=\"9\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><border><top style=\"medium\"><color theme=\"0\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.249977111117893\" /><bgColor theme=\"9\" tint=\"-0.249977111117893\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" /><bgColor theme=\"9\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.249977111117893\" /><bgColor theme=\"8\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"0.79998168889431442\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.39997558519241921\" /><bgColor theme=\"8\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.249977111117893\" /><bgColor theme=\"8\" tint=\"-0.249977111117893\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" /><bgColor theme=\"8\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.249977111117893\" /><bgColor theme=\"7\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"0.79998168889431442\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.39997558519241921\" /><bgColor theme=\"7\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.249977111117893\" /><bgColor theme=\"7\" tint=\"-0.249977111117893\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" /><bgColor theme=\"7\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.249977111117893\" /><bgColor theme=\"6\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"0.79998168889431442\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.39997558519241921\" /><bgColor theme=\"6\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.249977111117893\" /><bgColor theme=\"6\" tint=\"-0.249977111117893\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" /><bgColor theme=\"6\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.249977111117893\" /><bgColor theme=\"5\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"0.79998168889431442\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.39997558519241921\" /><bgColor theme=\"5\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.249977111117893\" /><bgColor theme=\"5\" tint=\"-0.249977111117893\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" /><bgColor theme=\"5\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.249977111117893\" /><bgColor theme=\"4\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"0.79998168889431442\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.39997558519241921\" /><bgColor theme=\"4\" tint=\"0.39997558519241921\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.249977111117893\" /><bgColor theme=\"4\" tint=\"-0.249977111117893\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" /><bgColor theme=\"4\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" tint=\"-0.14999847407452621\" /></font></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.44999542222357858\" /><bgColor theme=\"0\" tint=\"-0.44999542222357858\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"0\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" tint=\"-0.14999847407452621\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.499984740745262\" /><bgColor theme=\"0\" tint=\"-0.499984740745262\" /></patternFill></fill><border><vertical style=\"thin\"><color theme=\"0\" /></vertical></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.249977111117893\" /><bgColor theme=\"9\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.249977111117893\" /><bgColor theme=\"9\" tint=\"-0.249977111117893\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" /><bgColor theme=\"1\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"9\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" /><bgColor theme=\"9\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.249977111117893\" /><bgColor theme=\"8\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.249977111117893\" /><bgColor theme=\"8\" tint=\"-0.249977111117893\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"8\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" /><bgColor theme=\"8\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.249977111117893\" /><bgColor theme=\"7\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.249977111117893\" /><bgColor theme=\"7\" tint=\"-0.249977111117893\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"7\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" /><bgColor theme=\"7\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.249977111117893\" /><bgColor theme=\"6\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.249977111117893\" /><bgColor theme=\"6\" tint=\"-0.249977111117893\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"6\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" /><bgColor theme=\"6\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.249977111117893\" /><bgColor theme=\"5\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.249977111117893\" /><bgColor theme=\"5\" tint=\"-0.249977111117893\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"5\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" /><bgColor theme=\"5\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.249977111117893\" /><bgColor theme=\"4\" tint=\"-0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.249977111117893\" /><bgColor theme=\"4\" tint=\"-0.249977111117893\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></right><top style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"4\" tint=\"0.79998168889431442\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" /><bgColor theme=\"4\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></right><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.34998626667073579\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" tint=\"-0.14999847407452621\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.44999542222357858\" /><bgColor theme=\"0\" tint=\"-0.44999542222357858\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.59999389629810485\" /><bgColor theme=\"9\" tint=\"0.59999389629810485\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"9\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"medium\"><color theme=\"9\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.249977111117893\" /><bgColor theme=\"1\" tint=\"0.249977111117893\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.59999389629810485\" /><bgColor theme=\"8\" tint=\"0.59999389629810485\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"8\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"medium\"><color theme=\"8\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.59999389629810485\" /><bgColor theme=\"7\" tint=\"0.59999389629810485\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"7\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"medium\"><color theme=\"7\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.59999389629810485\" /><bgColor theme=\"6\" tint=\"0.59999389629810485\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"6\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"medium\"><color theme=\"6\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.59999389629810485\" /><bgColor theme=\"5\" tint=\"0.59999389629810485\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"5\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"medium\"><color theme=\"5\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.59999389629810485\" /><bgColor theme=\"4\" tint=\"0.59999389629810485\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"4\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"medium\"><color theme=\"4\" tint=\"0.79998168889431442\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.59999389629810485\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.249977111117893\" /><bgColor theme=\"0\" tint=\"-0.249977111117893\" /></patternFill></fill><border><bottom style=\"medium\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"medium\"><color theme=\"0\" tint=\"-0.249977111117893\" /></top></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.44999542222357858\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.44999542222357858\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><top style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></top><bottom style=\"thin\"><color theme=\"0\" tint=\"-0.249977111117893\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.14999847407452621\" /><bgColor theme=\"0\" tint=\"-0.14999847407452621\" /></patternFill></fill><border><left style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></left><right style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></right><top style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></top><bottom style=\"medium\"><color theme=\"1\" tint=\"0.499984740745262\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.499984740745262\" /><bgColor theme=\"9\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"9\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.499984740745262\" /><bgColor theme=\"9\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"9\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.79998168889431442\" /><bgColor theme=\"9\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"9\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></left><right style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.499984740745262\" /><bgColor theme=\"9\" tint=\"-0.499984740745262\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"-0.499984740745262\" /><bgColor theme=\"9\" tint=\"-0.499984740745262\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"9\" /></bottom><horizontal style=\"thin\"><color theme=\"9\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"9\" tint=\"0.59999389629810485\" /><bgColor theme=\"9\" tint=\"0.59999389629810485\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"9\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.499984740745262\" /><bgColor theme=\"8\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"8\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.499984740745262\" /><bgColor theme=\"8\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"8\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.79998168889431442\" /><bgColor theme=\"8\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"8\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></left><right style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.499984740745262\" /><bgColor theme=\"8\" tint=\"-0.499984740745262\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"-0.499984740745262\" /><bgColor theme=\"8\" tint=\"-0.499984740745262\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"8\" /></bottom><horizontal style=\"thin\"><color theme=\"8\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"8\" tint=\"0.59999389629810485\" /><bgColor theme=\"8\" tint=\"0.59999389629810485\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"8\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.499984740745262\" /><bgColor theme=\"7\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"7\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.499984740745262\" /><bgColor theme=\"7\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"7\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.79998168889431442\" /><bgColor theme=\"7\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"7\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></left><right style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.499984740745262\" /><bgColor theme=\"7\" tint=\"-0.499984740745262\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"-0.499984740745262\" /><bgColor theme=\"7\" tint=\"-0.499984740745262\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"7\" /></bottom><horizontal style=\"thin\"><color theme=\"7\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"7\" tint=\"0.59999389629810485\" /><bgColor theme=\"7\" tint=\"0.59999389629810485\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"7\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.499984740745262\" /><bgColor theme=\"6\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"6\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.499984740745262\" /><bgColor theme=\"6\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"6\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.79998168889431442\" /><bgColor theme=\"6\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"6\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></left><right style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.499984740745262\" /><bgColor theme=\"6\" tint=\"-0.499984740745262\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"-0.499984740745262\" /><bgColor theme=\"6\" tint=\"-0.499984740745262\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"6\" /></bottom><horizontal style=\"thin\"><color theme=\"6\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"6\" tint=\"0.59999389629810485\" /><bgColor theme=\"6\" tint=\"0.59999389629810485\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"6\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.499984740745262\" /><bgColor theme=\"5\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"5\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.499984740745262\" /><bgColor theme=\"5\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"5\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.79998168889431442\" /><bgColor theme=\"5\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"5\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></left><right style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.499984740745262\" /><bgColor theme=\"5\" tint=\"-0.499984740745262\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"-0.499984740745262\" /><bgColor theme=\"5\" tint=\"-0.499984740745262\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"5\" /></bottom><horizontal style=\"thin\"><color theme=\"5\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"5\" tint=\"0.59999389629810485\" /><bgColor theme=\"5\" tint=\"0.59999389629810485\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"5\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.499984740745262\" /><bgColor theme=\"4\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"4\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.499984740745262\" /><bgColor theme=\"4\" tint=\"-0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"4\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.79998168889431442\" /><bgColor theme=\"4\" tint=\"0.79998168889431442\" /></patternFill></fill><border><top style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></top><bottom style=\"thin\"><color theme=\"4\" tint=\"0.39997558519241921\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"1\" /></font><border><bottom style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></bottom></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></left><right style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.499984740745262\" /><bgColor theme=\"4\" tint=\"-0.499984740745262\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"-0.499984740745262\" /><bgColor theme=\"4\" tint=\"-0.499984740745262\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"4\" /></bottom><horizontal style=\"thin\"><color theme=\"4\" tint=\"-0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"4\" tint=\"0.59999389629810485\" /><bgColor theme=\"4\" tint=\"0.59999389629810485\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"4\" tint=\"0.79998168889431442\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><border><left style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></left><right style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></right></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.34998626667073579\" /><bgColor theme=\"0\" tint=\"-0.34998626667073579\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><b /><color theme=\"0\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"1\" tint=\"0.499984740745262\" /><bgColor theme=\"1\" tint=\"0.499984740745262\" /></patternFill></fill><border><bottom style=\"thin\"><color theme=\"0\" /></bottom><horizontal style=\"thin\"><color theme=\"1\" tint=\"0.499984740745262\" /></horizontal></border></dxf>,<dxf xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><font><color theme=\"1\" /></font><fill><patternFill patternType=\"solid\"><fgColor theme=\"0\" tint=\"-0.249977111117893\" /><bgColor theme=\"0\" tint=\"-0.249977111117893\" /></patternFill></fill><border><horizontal style=\"thin\"><color theme=\"0\" tint=\"-0.14999847407452621\" /></horizontal></border></dxf>".split(","), wt = {
	PivotStyleMedium28: "<tableStyle name=\"PivotStyleMedium28\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"5\" /><tableStyleElement type=\"headerRow\" dxfId=\"4\" /><tableStyleElement type=\"totalRow\" dxfId=\"3\" /><tableStyleElement type=\"firstColumn\" dxfId=\"0\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"2\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"2\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"0\" /></tableStyle>",
	PivotStyleMedium27: "<tableStyle name=\"PivotStyleMedium27\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"10\" /><tableStyleElement type=\"headerRow\" dxfId=\"9\" /><tableStyleElement type=\"totalRow\" dxfId=\"8\" /><tableStyleElement type=\"firstColumn\" dxfId=\"6\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"7\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"7\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"6\" /></tableStyle>",
	PivotStyleMedium26: "<tableStyle name=\"PivotStyleMedium26\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"15\" /><tableStyleElement type=\"headerRow\" dxfId=\"14\" /><tableStyleElement type=\"totalRow\" dxfId=\"13\" /><tableStyleElement type=\"firstColumn\" dxfId=\"11\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"12\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"12\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"11\" /></tableStyle>",
	PivotStyleMedium25: "<tableStyle name=\"PivotStyleMedium25\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"20\" /><tableStyleElement type=\"headerRow\" dxfId=\"19\" /><tableStyleElement type=\"totalRow\" dxfId=\"18\" /><tableStyleElement type=\"firstColumn\" dxfId=\"16\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"17\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"17\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"16\" /></tableStyle>",
	PivotStyleMedium24: "<tableStyle name=\"PivotStyleMedium24\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"25\" /><tableStyleElement type=\"headerRow\" dxfId=\"24\" /><tableStyleElement type=\"totalRow\" dxfId=\"23\" /><tableStyleElement type=\"firstColumn\" dxfId=\"21\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"22\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"22\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"21\" /></tableStyle>",
	PivotStyleMedium23: "<tableStyle name=\"PivotStyleMedium23\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"30\" /><tableStyleElement type=\"headerRow\" dxfId=\"29\" /><tableStyleElement type=\"totalRow\" dxfId=\"28\" /><tableStyleElement type=\"firstColumn\" dxfId=\"26\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"27\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"27\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"26\" /></tableStyle>",
	PivotStyleMedium22: "<tableStyle name=\"PivotStyleMedium22\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"35\" /><tableStyleElement type=\"headerRow\" dxfId=\"34\" /><tableStyleElement type=\"totalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstColumn\" dxfId=\"31\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"32\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"32\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"31\" /></tableStyle>",
	PivotStyleMedium21: "<tableStyle name=\"PivotStyleMedium21\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"42\" /><tableStyleElement type=\"headerRow\" dxfId=\"41\" /><tableStyleElement type=\"totalRow\" dxfId=\"41\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"40\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"39\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"38\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"37\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"33\" /><tableStyleElement type=\"thirdRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"36\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"36\" /></tableStyle>",
	PivotStyleMedium20: "<tableStyle name=\"PivotStyleMedium20\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"47\" /><tableStyleElement type=\"headerRow\" dxfId=\"41\" /><tableStyleElement type=\"totalRow\" dxfId=\"41\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"46\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"45\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"44\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"43\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"33\" /><tableStyleElement type=\"thirdRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"36\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"36\" /></tableStyle>",
	PivotStyleMedium19: "<tableStyle name=\"PivotStyleMedium19\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"52\" /><tableStyleElement type=\"headerRow\" dxfId=\"41\" /><tableStyleElement type=\"totalRow\" dxfId=\"41\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"51\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"50\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"49\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"48\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"33\" /><tableStyleElement type=\"thirdRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"36\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"36\" /></tableStyle>",
	PivotStyleMedium18: "<tableStyle name=\"PivotStyleMedium18\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"57\" /><tableStyleElement type=\"headerRow\" dxfId=\"41\" /><tableStyleElement type=\"totalRow\" dxfId=\"41\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"56\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"55\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"54\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"53\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"33\" /><tableStyleElement type=\"thirdRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"36\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"36\" /></tableStyle>",
	PivotStyleMedium17: "<tableStyle name=\"PivotStyleMedium17\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"62\" /><tableStyleElement type=\"headerRow\" dxfId=\"41\" /><tableStyleElement type=\"totalRow\" dxfId=\"41\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"61\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"60\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"59\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"58\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"33\" /><tableStyleElement type=\"thirdRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"36\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"36\" /></tableStyle>",
	PivotStyleMedium16: "<tableStyle name=\"PivotStyleMedium16\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"67\" /><tableStyleElement type=\"headerRow\" dxfId=\"41\" /><tableStyleElement type=\"totalRow\" dxfId=\"41\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"66\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"65\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"64\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"63\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"33\" /><tableStyleElement type=\"thirdRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"36\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"36\" /></tableStyle>",
	PivotStyleMedium15: "<tableStyle name=\"PivotStyleMedium15\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"72\" /><tableStyleElement type=\"headerRow\" dxfId=\"41\" /><tableStyleElement type=\"totalRow\" dxfId=\"41\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"71\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"70\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"69\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"68\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"33\" /><tableStyleElement type=\"thirdRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"36\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"36\" /></tableStyle>",
	PivotStyleMedium14: "<tableStyle name=\"PivotStyleMedium14\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"81\" /><tableStyleElement type=\"headerRow\" dxfId=\"80\" /><tableStyleElement type=\"totalRow\" dxfId=\"79\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"78\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"77\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"76\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"75\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"74\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"73\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"73\" /></tableStyle>",
	PivotStyleMedium13: "<tableStyle name=\"PivotStyleMedium13\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"81\" /><tableStyleElement type=\"headerRow\" dxfId=\"89\" /><tableStyleElement type=\"totalRow\" dxfId=\"88\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"87\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"86\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"85\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"84\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"83\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"82\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"82\" /></tableStyle>",
	PivotStyleMedium12: "<tableStyle name=\"PivotStyleMedium12\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"81\" /><tableStyleElement type=\"headerRow\" dxfId=\"97\" /><tableStyleElement type=\"totalRow\" dxfId=\"96\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"95\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"94\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"93\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"92\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"91\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"90\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"90\" /></tableStyle>",
	PivotStyleMedium11: "<tableStyle name=\"PivotStyleMedium11\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"81\" /><tableStyleElement type=\"headerRow\" dxfId=\"105\" /><tableStyleElement type=\"totalRow\" dxfId=\"104\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"103\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"102\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"101\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"100\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"99\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"98\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"98\" /></tableStyle>",
	PivotStyleMedium10: "<tableStyle name=\"PivotStyleMedium10\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"81\" /><tableStyleElement type=\"headerRow\" dxfId=\"113\" /><tableStyleElement type=\"totalRow\" dxfId=\"112\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"111\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"110\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"109\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"108\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"107\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"106\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"106\" /></tableStyle>",
	PivotStyleMedium9: "<tableStyle name=\"PivotStyleMedium9\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"81\" /><tableStyleElement type=\"headerRow\" dxfId=\"121\" /><tableStyleElement type=\"totalRow\" dxfId=\"120\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"119\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"118\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"117\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"116\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"115\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"114\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"114\" /></tableStyle>",
	PivotStyleMedium8: "<tableStyle name=\"PivotStyleMedium8\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"81\" /><tableStyleElement type=\"headerRow\" dxfId=\"129\" /><tableStyleElement type=\"totalRow\" dxfId=\"128\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"127\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"126\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"125\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"124\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"123\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"122\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"122\" /></tableStyle>",
	PivotStyleMedium7: "<tableStyle name=\"PivotStyleMedium7\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"140\" /><tableStyleElement type=\"headerRow\" dxfId=\"139\" /><tableStyleElement type=\"totalRow\" dxfId=\"138\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"137\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"136\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"134\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"123\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"133\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"132\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"131\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"130\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"130\" /></tableStyle>",
	PivotStyleMedium6: "<tableStyle name=\"PivotStyleMedium6\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"150\" /><tableStyleElement type=\"headerRow\" dxfId=\"149\" /><tableStyleElement type=\"totalRow\" dxfId=\"148\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"147\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"146\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"145\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"123\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"144\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"143\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"142\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"141\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"141\" /></tableStyle>",
	PivotStyleMedium5: "<tableStyle name=\"PivotStyleMedium5\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"160\" /><tableStyleElement type=\"headerRow\" dxfId=\"159\" /><tableStyleElement type=\"totalRow\" dxfId=\"158\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"157\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"156\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"155\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"123\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"154\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"153\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"152\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"151\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"151\" /></tableStyle>",
	PivotStyleMedium4: "<tableStyle name=\"PivotStyleMedium4\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"170\" /><tableStyleElement type=\"headerRow\" dxfId=\"169\" /><tableStyleElement type=\"totalRow\" dxfId=\"168\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"167\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"166\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"165\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"123\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"164\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"163\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"162\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"161\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"161\" /></tableStyle>",
	PivotStyleMedium3: "<tableStyle name=\"PivotStyleMedium3\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"180\" /><tableStyleElement type=\"headerRow\" dxfId=\"179\" /><tableStyleElement type=\"totalRow\" dxfId=\"178\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"177\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"176\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"175\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"123\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"174\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"173\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"172\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"171\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"171\" /></tableStyle>",
	PivotStyleMedium2: "<tableStyle name=\"PivotStyleMedium2\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"190\" /><tableStyleElement type=\"headerRow\" dxfId=\"189\" /><tableStyleElement type=\"totalRow\" dxfId=\"188\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"187\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"186\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"185\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"123\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"184\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"183\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"182\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"181\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"181\" /></tableStyle>",
	PivotStyleMedium1: "<tableStyle name=\"PivotStyleMedium1\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"200\" /><tableStyleElement type=\"headerRow\" dxfId=\"199\" /><tableStyleElement type=\"totalRow\" dxfId=\"198\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"197\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"196\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"195\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"123\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"194\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"193\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"192\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"191\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"191\" /></tableStyle>",
	PivotStyleLight28: "<tableStyle name=\"PivotStyleLight28\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"205\" /><tableStyleElement type=\"headerRow\" dxfId=\"204\" /><tableStyleElement type=\"totalRow\" dxfId=\"203\" /><tableStyleElement type=\"firstColumn\" dxfId=\"201\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"202\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"73\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"201\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"201\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"201\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"201\" /></tableStyle>",
	PivotStyleLight27: "<tableStyle name=\"PivotStyleLight27\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"210\" /><tableStyleElement type=\"headerRow\" dxfId=\"209\" /><tableStyleElement type=\"totalRow\" dxfId=\"208\" /><tableStyleElement type=\"firstColumn\" dxfId=\"206\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"207\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"82\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"206\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"206\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"206\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"206\" /></tableStyle>",
	PivotStyleLight26: "<tableStyle name=\"PivotStyleLight26\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"215\" /><tableStyleElement type=\"headerRow\" dxfId=\"214\" /><tableStyleElement type=\"totalRow\" dxfId=\"213\" /><tableStyleElement type=\"firstColumn\" dxfId=\"211\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"212\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"90\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"211\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"211\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"211\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"211\" /></tableStyle>",
	PivotStyleLight25: "<tableStyle name=\"PivotStyleLight25\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"220\" /><tableStyleElement type=\"headerRow\" dxfId=\"219\" /><tableStyleElement type=\"totalRow\" dxfId=\"218\" /><tableStyleElement type=\"firstColumn\" dxfId=\"216\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"217\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"98\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"216\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"216\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"216\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"216\" /></tableStyle>",
	PivotStyleLight24: "<tableStyle name=\"PivotStyleLight24\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"225\" /><tableStyleElement type=\"headerRow\" dxfId=\"224\" /><tableStyleElement type=\"totalRow\" dxfId=\"223\" /><tableStyleElement type=\"firstColumn\" dxfId=\"221\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"222\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"106\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"221\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"221\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"221\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"221\" /></tableStyle>",
	PivotStyleLight23: "<tableStyle name=\"PivotStyleLight23\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"230\" /><tableStyleElement type=\"headerRow\" dxfId=\"229\" /><tableStyleElement type=\"totalRow\" dxfId=\"228\" /><tableStyleElement type=\"firstColumn\" dxfId=\"226\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"227\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"114\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"226\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"226\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"226\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"226\" /></tableStyle>",
	PivotStyleLight22: "<tableStyle name=\"PivotStyleLight22\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"235\" /><tableStyleElement type=\"headerRow\" dxfId=\"234\" /><tableStyleElement type=\"totalRow\" dxfId=\"233\" /><tableStyleElement type=\"firstColumn\" dxfId=\"1\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"232\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"122\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"231\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"1\" /></tableStyle>",
	PivotStyleLight21: "<tableStyle name=\"PivotStyleLight21\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"headerRow\" dxfId=\"240\" /><tableStyleElement type=\"totalRow\" dxfId=\"239\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"122\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"70\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"122\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"238\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"237\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"236\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"236\" /></tableStyle>",
	PivotStyleLight20: "<tableStyle name=\"PivotStyleLight20\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"headerRow\" dxfId=\"245\" /><tableStyleElement type=\"totalRow\" dxfId=\"244\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"122\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"70\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"122\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"243\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"242\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"241\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"241\" /></tableStyle>",
	PivotStyleLight19: "<tableStyle name=\"PivotStyleLight19\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"headerRow\" dxfId=\"250\" /><tableStyleElement type=\"totalRow\" dxfId=\"249\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"122\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"70\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"122\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"248\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"247\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"246\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"246\" /></tableStyle>",
	PivotStyleLight18: "<tableStyle name=\"PivotStyleLight18\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"headerRow\" dxfId=\"255\" /><tableStyleElement type=\"totalRow\" dxfId=\"254\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"122\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"70\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"122\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"253\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"252\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"251\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"251\" /></tableStyle>",
	PivotStyleLight17: "<tableStyle name=\"PivotStyleLight17\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"headerRow\" dxfId=\"260\" /><tableStyleElement type=\"totalRow\" dxfId=\"259\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"122\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"70\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"122\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"258\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"257\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"256\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"256\" /></tableStyle>",
	PivotStyleLight16: "<tableStyle name=\"PivotStyleLight16\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"headerRow\" dxfId=\"265\" /><tableStyleElement type=\"totalRow\" dxfId=\"264\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"122\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"70\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"122\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"263\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"262\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"261\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"261\" /></tableStyle>",
	PivotStyleLight15: "<tableStyle name=\"PivotStyleLight15\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"headerRow\" dxfId=\"270\" /><tableStyleElement type=\"totalRow\" dxfId=\"269\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"122\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"70\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"122\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"268\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"267\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"266\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"266\" /></tableStyle>",
	PivotStyleLight14: "<tableStyle name=\"PivotStyleLight14\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"279\" /><tableStyleElement type=\"headerRow\" dxfId=\"278\" /><tableStyleElement type=\"totalRow\" dxfId=\"277\" /><tableStyleElement type=\"firstColumn\" dxfId=\"276\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"275\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"274\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"273\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"272\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"272\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"271\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /></tableStyle>",
	PivotStyleLight13: "<tableStyle name=\"PivotStyleLight13\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"288\" /><tableStyleElement type=\"headerRow\" dxfId=\"287\" /><tableStyleElement type=\"totalRow\" dxfId=\"286\" /><tableStyleElement type=\"firstColumn\" dxfId=\"285\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"284\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"283\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"282\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"281\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"281\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"280\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /></tableStyle>",
	PivotStyleLight12: "<tableStyle name=\"PivotStyleLight12\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"297\" /><tableStyleElement type=\"headerRow\" dxfId=\"296\" /><tableStyleElement type=\"totalRow\" dxfId=\"295\" /><tableStyleElement type=\"firstColumn\" dxfId=\"294\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"293\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"292\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"291\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"290\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"290\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"289\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /></tableStyle>",
	PivotStyleLight11: "<tableStyle name=\"PivotStyleLight11\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"306\" /><tableStyleElement type=\"headerRow\" dxfId=\"305\" /><tableStyleElement type=\"totalRow\" dxfId=\"304\" /><tableStyleElement type=\"firstColumn\" dxfId=\"303\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"302\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"301\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"300\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"299\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"299\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"298\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /></tableStyle>",
	PivotStyleLight10: "<tableStyle name=\"PivotStyleLight10\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"315\" /><tableStyleElement type=\"headerRow\" dxfId=\"314\" /><tableStyleElement type=\"totalRow\" dxfId=\"313\" /><tableStyleElement type=\"firstColumn\" dxfId=\"312\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"311\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"310\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"309\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"308\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"308\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"307\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /></tableStyle>",
	PivotStyleLight9: "<tableStyle name=\"PivotStyleLight9\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"324\" /><tableStyleElement type=\"headerRow\" dxfId=\"323\" /><tableStyleElement type=\"totalRow\" dxfId=\"322\" /><tableStyleElement type=\"firstColumn\" dxfId=\"321\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"320\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"319\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"318\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"317\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"317\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"316\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /></tableStyle>",
	PivotStyleLight8: "<tableStyle name=\"PivotStyleLight8\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"200\" /><tableStyleElement type=\"headerRow\" dxfId=\"332\" /><tableStyleElement type=\"totalRow\" dxfId=\"331\" /><tableStyleElement type=\"firstColumn\" dxfId=\"330\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"329\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"328\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"327\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"326\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"325\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /></tableStyle>",
	PivotStyleLight7: "<tableStyle name=\"PivotStyleLight7\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"140\" /><tableStyleElement type=\"headerRow\" dxfId=\"238\" /><tableStyleElement type=\"totalRow\" dxfId=\"336\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"40\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"335\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"334\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"334\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"333\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"333\" /></tableStyle>",
	PivotStyleLight6: "<tableStyle name=\"PivotStyleLight6\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"150\" /><tableStyleElement type=\"headerRow\" dxfId=\"243\" /><tableStyleElement type=\"totalRow\" dxfId=\"340\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"46\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"339\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"338\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"338\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"337\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"337\" /></tableStyle>",
	PivotStyleLight5: "<tableStyle name=\"PivotStyleLight5\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"160\" /><tableStyleElement type=\"headerRow\" dxfId=\"248\" /><tableStyleElement type=\"totalRow\" dxfId=\"344\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"51\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"343\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"342\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"342\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"341\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"341\" /></tableStyle>",
	PivotStyleLight4: "<tableStyle name=\"PivotStyleLight4\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"170\" /><tableStyleElement type=\"headerRow\" dxfId=\"253\" /><tableStyleElement type=\"totalRow\" dxfId=\"348\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"56\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"347\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"346\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"346\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"345\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"345\" /></tableStyle>",
	PivotStyleLight3: "<tableStyle name=\"PivotStyleLight3\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"180\" /><tableStyleElement type=\"headerRow\" dxfId=\"258\" /><tableStyleElement type=\"totalRow\" dxfId=\"352\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"61\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"351\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"350\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"350\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"349\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"349\" /></tableStyle>",
	PivotStyleLight2: "<tableStyle name=\"PivotStyleLight2\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"190\" /><tableStyleElement type=\"headerRow\" dxfId=\"263\" /><tableStyleElement type=\"totalRow\" dxfId=\"356\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"66\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"355\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"354\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"354\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"353\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"353\" /></tableStyle>",
	PivotStyleLight1: "<tableStyle name=\"PivotStyleLight1\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"200\" /><tableStyleElement type=\"headerRow\" dxfId=\"268\" /><tableStyleElement type=\"totalRow\" dxfId=\"360\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"359\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"358\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"33\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"33\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"357\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"357\" /></tableStyle>",
	PivotStyleDark28: "<tableStyle name=\"PivotStyleDark28\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"366\" /><tableStyleElement type=\"headerRow\" dxfId=\"365\" /><tableStyleElement type=\"totalRow\" dxfId=\"364\" /><tableStyleElement type=\"firstColumn\" dxfId=\"361\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"363\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"363\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"362\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"361\" /></tableStyle>",
	PivotStyleDark27: "<tableStyle name=\"PivotStyleDark27\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"371\" /><tableStyleElement type=\"headerRow\" dxfId=\"370\" /><tableStyleElement type=\"totalRow\" dxfId=\"364\" /><tableStyleElement type=\"firstColumn\" dxfId=\"367\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"369\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"369\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"368\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"367\" /></tableStyle>",
	PivotStyleDark26: "<tableStyle name=\"PivotStyleDark26\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"376\" /><tableStyleElement type=\"headerRow\" dxfId=\"375\" /><tableStyleElement type=\"totalRow\" dxfId=\"364\" /><tableStyleElement type=\"firstColumn\" dxfId=\"372\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"374\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"374\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"373\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"372\" /></tableStyle>",
	PivotStyleDark25: "<tableStyle name=\"PivotStyleDark25\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"381\" /><tableStyleElement type=\"headerRow\" dxfId=\"380\" /><tableStyleElement type=\"totalRow\" dxfId=\"364\" /><tableStyleElement type=\"firstColumn\" dxfId=\"377\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"379\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"379\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"378\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"377\" /></tableStyle>",
	PivotStyleDark24: "<tableStyle name=\"PivotStyleDark24\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"386\" /><tableStyleElement type=\"headerRow\" dxfId=\"385\" /><tableStyleElement type=\"totalRow\" dxfId=\"364\" /><tableStyleElement type=\"firstColumn\" dxfId=\"382\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"384\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"384\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"383\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"382\" /></tableStyle>",
	PivotStyleDark23: "<tableStyle name=\"PivotStyleDark23\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"391\" /><tableStyleElement type=\"headerRow\" dxfId=\"390\" /><tableStyleElement type=\"totalRow\" dxfId=\"364\" /><tableStyleElement type=\"firstColumn\" dxfId=\"387\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"389\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"389\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"388\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"387\" /></tableStyle>",
	PivotStyleDark22: "<tableStyle name=\"PivotStyleDark22\" table=\"0\" count=\"12\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"396\" /><tableStyleElement type=\"headerRow\" dxfId=\"395\" /><tableStyleElement type=\"totalRow\" dxfId=\"364\" /><tableStyleElement type=\"firstColumn\" dxfId=\"392\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"394\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"394\" /><tableStyleElement type=\"firstHeaderCell\" dxfId=\"135\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"393\" /><tableStyleElement type=\"secondSubtotalRow\" dxfId=\"1\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"392\" /></tableStyle>",
	PivotStyleDark21: "<tableStyle name=\"PivotStyleDark21\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"402\" /><tableStyleElement type=\"headerRow\" dxfId=\"401\" /><tableStyleElement type=\"totalRow\" dxfId=\"401\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"400\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"77\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"399\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"398\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"397\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"135\" /></tableStyle>",
	PivotStyleDark20: "<tableStyle name=\"PivotStyleDark20\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"407\" /><tableStyleElement type=\"headerRow\" dxfId=\"401\" /><tableStyleElement type=\"totalRow\" dxfId=\"401\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"406\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"86\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"405\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"404\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"403\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"135\" /></tableStyle>",
	PivotStyleDark19: "<tableStyle name=\"PivotStyleDark19\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"412\" /><tableStyleElement type=\"headerRow\" dxfId=\"401\" /><tableStyleElement type=\"totalRow\" dxfId=\"401\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"411\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"94\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"410\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"409\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"408\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"135\" /></tableStyle>",
	PivotStyleDark18: "<tableStyle name=\"PivotStyleDark18\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"417\" /><tableStyleElement type=\"headerRow\" dxfId=\"401\" /><tableStyleElement type=\"totalRow\" dxfId=\"401\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"416\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"102\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"415\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"414\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"413\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"135\" /></tableStyle>",
	PivotStyleDark17: "<tableStyle name=\"PivotStyleDark17\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"422\" /><tableStyleElement type=\"headerRow\" dxfId=\"401\" /><tableStyleElement type=\"totalRow\" dxfId=\"401\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"421\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"110\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"420\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"419\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"418\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"135\" /></tableStyle>",
	PivotStyleDark16: "<tableStyle name=\"PivotStyleDark16\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"427\" /><tableStyleElement type=\"headerRow\" dxfId=\"401\" /><tableStyleElement type=\"totalRow\" dxfId=\"401\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"426\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"118\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"425\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"424\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"423\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"135\" /></tableStyle>",
	PivotStyleDark15: "<tableStyle name=\"PivotStyleDark15\" table=\"0\" count=\"11\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"433\" /><tableStyleElement type=\"headerRow\" dxfId=\"401\" /><tableStyleElement type=\"totalRow\" dxfId=\"401\" /><tableStyleElement type=\"firstRowStripe\" dxfId=\"432\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"431\" /><tableStyleElement type=\"firstSubtotalColumn\" dxfId=\"430\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"135\" /><tableStyleElement type=\"firstColumnSubheading\" dxfId=\"429\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"428\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"135\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"135\" /></tableStyle>",
	PivotStyleDark14: "<tableStyle name=\"PivotStyleDark14\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"440\" /><tableStyleElement type=\"headerRow\" dxfId=\"439\" /><tableStyleElement type=\"totalRow\" dxfId=\"439\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"438\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"77\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"77\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"75\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"437\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"437\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"436\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"435\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"434\" /></tableStyle>",
	PivotStyleDark13: "<tableStyle name=\"PivotStyleDark13\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"444\" /><tableStyleElement type=\"headerRow\" dxfId=\"439\" /><tableStyleElement type=\"totalRow\" dxfId=\"439\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"443\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"86\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"86\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"84\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"442\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"442\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"441\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"435\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"434\" /></tableStyle>",
	PivotStyleDark12: "<tableStyle name=\"PivotStyleDark12\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"448\" /><tableStyleElement type=\"headerRow\" dxfId=\"439\" /><tableStyleElement type=\"totalRow\" dxfId=\"439\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"447\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"94\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"94\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"92\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"446\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"446\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"445\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"435\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"434\" /></tableStyle>",
	PivotStyleDark11: "<tableStyle name=\"PivotStyleDark11\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"452\" /><tableStyleElement type=\"headerRow\" dxfId=\"439\" /><tableStyleElement type=\"totalRow\" dxfId=\"439\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"451\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"102\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"102\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"100\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"450\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"450\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"449\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"435\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"434\" /></tableStyle>",
	PivotStyleDark10: "<tableStyle name=\"PivotStyleDark10\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"456\" /><tableStyleElement type=\"headerRow\" dxfId=\"439\" /><tableStyleElement type=\"totalRow\" dxfId=\"439\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"455\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"110\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"110\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"108\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"454\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"454\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"453\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"435\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"434\" /></tableStyle>",
	PivotStyleDark9: "<tableStyle name=\"PivotStyleDark9\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"460\" /><tableStyleElement type=\"headerRow\" dxfId=\"439\" /><tableStyleElement type=\"totalRow\" dxfId=\"439\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"459\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"118\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"118\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"116\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"458\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"458\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"457\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"435\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"434\" /></tableStyle>",
	PivotStyleDark8: "<tableStyle name=\"PivotStyleDark8\" table=\"0\" count=\"13\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"465\" /><tableStyleElement type=\"headerRow\" dxfId=\"439\" /><tableStyleElement type=\"totalRow\" dxfId=\"439\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"464\" /><tableStyleElement type=\"firstColumnStripe\" dxfId=\"463\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"463\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"124\" /><tableStyleElement type=\"secondColumnSubheading\" dxfId=\"462\" /><tableStyleElement type=\"thirdColumnSubheading\" dxfId=\"462\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"461\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"435\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"434\" /></tableStyle>",
	PivotStyleDark7: "<tableStyle name=\"PivotStyleDark7\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"473\" /><tableStyleElement type=\"headerRow\" dxfId=\"472\" /><tableStyleElement type=\"totalRow\" dxfId=\"471\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"363\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"470\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"469\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"468\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"467\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"466\" /></tableStyle>",
	PivotStyleDark6: "<tableStyle name=\"PivotStyleDark6\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"481\" /><tableStyleElement type=\"headerRow\" dxfId=\"480\" /><tableStyleElement type=\"totalRow\" dxfId=\"479\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"369\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"478\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"477\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"476\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"475\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"474\" /></tableStyle>",
	PivotStyleDark5: "<tableStyle name=\"PivotStyleDark5\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"489\" /><tableStyleElement type=\"headerRow\" dxfId=\"488\" /><tableStyleElement type=\"totalRow\" dxfId=\"487\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"374\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"486\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"485\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"484\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"483\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"482\" /></tableStyle>",
	PivotStyleDark4: "<tableStyle name=\"PivotStyleDark4\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"497\" /><tableStyleElement type=\"headerRow\" dxfId=\"496\" /><tableStyleElement type=\"totalRow\" dxfId=\"495\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"379\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"494\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"493\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"492\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"491\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"490\" /></tableStyle>",
	PivotStyleDark3: "<tableStyle name=\"PivotStyleDark3\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"505\" /><tableStyleElement type=\"headerRow\" dxfId=\"504\" /><tableStyleElement type=\"totalRow\" dxfId=\"503\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"384\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"502\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"501\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"500\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"499\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"498\" /></tableStyle>",
	PivotStyleDark2: "<tableStyle name=\"PivotStyleDark2\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"513\" /><tableStyleElement type=\"headerRow\" dxfId=\"512\" /><tableStyleElement type=\"totalRow\" dxfId=\"511\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"389\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"510\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"509\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"508\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"507\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"506\" /></tableStyle>",
	PivotStyleDark1: "<tableStyle name=\"PivotStyleDark1\" table=\"0\" count=\"10\" xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><tableStyleElement type=\"wholeTable\" dxfId=\"519\" /><tableStyleElement type=\"headerRow\" dxfId=\"518\" /><tableStyleElement type=\"totalRow\" dxfId=\"517\" /><tableStyleElement type=\"secondRowStripe\" dxfId=\"516\" /><tableStyleElement type=\"secondColumnStripe\" dxfId=\"515\" /><tableStyleElement type=\"firstSubtotalRow\" dxfId=\"267\" /><tableStyleElement type=\"firstRowSubheading\" dxfId=\"327\" /><tableStyleElement type=\"secondRowSubheading\" dxfId=\"1\" /><tableStyleElement type=\"pageFieldLabels\" dxfId=\"514\" /><tableStyleElement type=\"pageFieldValues\" dxfId=\"199\" /></tableStyle>"
}, Tt = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", Et = (e, n) => t(e, n, Tt), K = (e) => {
	throw Error(`Invalid native pivot style: ${e}`);
}, Dt = (e, t) => {
	let n = Et(e, t);
	return n.length > 1 && K(`duplicate ${t}`), n[0];
}, Ot = (e, t, n = null) => {
	if (!e.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim(), i = Number(r);
	return (!/^\+?\d+$/.test(r) || !Number.isSafeInteger(i) || i > 4294967295) && K(t), i;
}, kt = (e, t, n = !1) => {
	if (!e.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim();
	return [
		"0",
		"1",
		"false",
		"true"
	].includes(r) || K(t), r === "1" || r === "true";
}, At = [
	"wholeTable",
	"pageFieldLabels",
	"pageFieldValues",
	"firstColumnStripe",
	"secondColumnStripe",
	"firstRowStripe",
	"secondRowStripe",
	"firstColumn",
	"headerRow",
	"firstHeaderCell",
	"firstSubtotalColumn",
	"secondSubtotalColumn",
	"thirdSubtotalColumn",
	"blankRow",
	"firstSubtotalRow",
	"secondSubtotalRow",
	"thirdSubtotalRow",
	"firstColumnSubheading",
	"secondColumnSubheading",
	"thirdColumnSubheading",
	"firstRowSubheading",
	"secondRowSubheading",
	"thirdRowSubheading",
	"lastColumn",
	"totalRow"
], jt = /* @__PURE__ */ new Set([
	"lastHeaderCell",
	"firstTotalCell",
	"lastTotalCell"
]), Mt = [
	"first",
	"second",
	"third"
], Nt = /* @__PURE__ */ new Set([
	"default",
	"sum",
	"countA",
	"avg",
	"max",
	"min",
	"product",
	"count",
	"stdDev",
	"stdDevP",
	"var",
	"varP"
]), Pt = new Set(Mt.flatMap((e) => [
	"SubtotalRow",
	"SubtotalColumn",
	"RowSubheading",
	"ColumnSubheading"
].map((t) => e + t))), Ft = (e) => At.includes(e) || jt.has(e), It = (e) => ((!e || ![
	"r1",
	"c1",
	"r2",
	"c2"
].every((t) => Number.isSafeInteger(e[t])) || e.r1 < 0 || e.c1 < 0 || e.r2 < e.r1 || e.c2 < e.c1 || e.r2 >= 1048576 || e.c2 >= 16384) && K("region bounds"), {
	r1: e.r1,
	c1: e.c1,
	r2: e.r2,
	c2: e.c2
});
function Lt(t, n) {
	let r = e(t.xml);
	(r.namespaceURI !== Tt || r.localName !== "pivotTableDefinition") && K("report root");
	let i = Dt(r, "pivotTableStyleInfo");
	if (!i) return null;
	let a = i.getAttribute("name") || "", o = Object.fromEntries([
		"showRowHeaders",
		"showColHeaders",
		"showRowStripes",
		"showColStripes",
		"showLastColumn"
	].map((e) => [e, kt(i, e)]));
	if (!a) return {
		name: a,
		options: o,
		elements: []
	};
	let s = (n.styles || []).filter((e) => e.name === a), c = Object.hasOwn(wt, a) ? wt[a] : null;
	if (!s.length && !c) throw Error(`Missing pivot style definitions are not implemented: ${a}`);
	s.length > 1 && K("ambiguous style name");
	let l = e(s.length ? s[0].xml : c);
	(l.namespaceURI !== Tt || l.localName !== "tableStyle" || l.getAttribute("name") !== a || !kt(l, "pivot", !0)) && K("style definition");
	let u = Et(l, "tableStyleElement"), d = n.dxfs;
	Ot(l, "count", u.length) !== u.length && K("element count"), c && (!s.length || !u.length) && (l = e(c), u = Et(l, "tableStyleElement"), d = Ct);
	let f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
	return {
		name: a,
		options: o,
		elements: u.map((t) => {
			let n = t.getAttribute("type");
			(!Ft(n) || f.has(n)) && K("duplicate or unknown element type"), f.add(n);
			let r = Ot(t, "dxfId"), i = Ot(t, "size", 1);
			if (r != null && !p.has(r)) {
				let t = d?.[r];
				t || K("missing differential format");
				let n = e(t);
				(n.namespaceURI !== Tt || n.localName !== "dxf") && K("differential format root"), p.set(r, t);
			}
			return {
				type: n,
				size: i,
				dxf: r == null ? null : p.get(r)
			};
		})
	};
}
function Rt(e, t, { maxRegions: n = 1048576 } = {}) {
	(!Number.isSafeInteger(n) || n < 0 || !Array.isArray(t) || t.length > n) && K("region limit");
	let r = /* @__PURE__ */ new Map();
	for (let e of t) {
		Ft(e.type) || K("region type");
		let t = It(e.range);
		r.has(e.type) || r.set(e.type, []), r.get(e.type).push(t);
	}
	let i = new Map((e?.elements || []).map((e) => [e.type, e]));
	return At.flatMap((e) => {
		let t = i.get(e)?.dxf;
		return t == null ? [] : (r.get(e) || []).map((n) => ({
			type: e,
			range: n,
			dxf: t
		}));
	});
}
function zt(e, t, n = {}) {
	let r = It(e.range), i = r.r1 + e.firstDataRow, a = r.c1 + e.firstDataCol;
	(![e.firstDataRow, e.firstDataCol].every((e) => Number.isSafeInteger(e) && e >= 0) || i > r.r2 + 1 || a > r.c2 + 1 || i + e.rows.items.length > r.r2 + 1 || a + e.columns.items.length > r.c2 + 1) && K("body offsets");
	let o = /* @__PURE__ */ new Set([
		"wholeTable",
		"headerRow",
		"firstColumn",
		"firstHeaderCell",
		"blankRow",
		"totalRow",
		"lastColumn",
		"pageFieldLabels",
		"pageFieldValues",
		...jt,
		...Pt
	]);
	for (let e of t?.elements || []) if (e.dxf != null && !o.has(e.type)) {
		if (e.type.endsWith("RowStripe") && !t.options.showRowStripes || e.type.endsWith("ColumnStripe") && !t.options.showColStripes) continue;
		throw Error(`Pivot style ${e.type} region layout is not implemented`);
	}
	let s = n.maxRegions ?? 1048576;
	(!Number.isSafeInteger(s) || s < 0) && K("region limit");
	let c = new Set((t?.elements || []).filter((e) => e.dxf != null).map((e) => e.type)), l = [], u = t?.options || {}, d = (e, t) => {
		c.has(e) && (l.length >= s && K("region limit"), l.push({
			type: e,
			range: t
		}));
	};
	if (d("wholeTable", r), u.showRowHeaders && a > r.c1 && d("firstColumn", {
		...r,
		c2: a - 1
	}), u.showColHeaders && i > r.r1 && (d("headerRow", {
		...r,
		r2: i - 1
	}), u.showRowHeaders && a > r.c1 && d("firstHeaderCell", {
		...r,
		r2: i - 1,
		c2: a - 1
	})), c.has("totalRow") || c.has("blankRow")) for (let [t, n] of e.rows.items.entries()) (n.type === "grand" || n.type === "blank") && d(n.type === "grand" ? "totalRow" : "blankRow", {
		...r,
		r1: i + t,
		r2: i + t
	});
	if (u.showLastColumn && c.has("lastColumn")) for (let [t, n] of e.columns.items.entries()) n.type === "grand" && d("lastColumn", {
		...r,
		c1: a + t,
		c2: a + t
	});
	for (let t of ["rows", "columns"]) {
		let n = t === "rows", o = n ? "SubtotalRow" : "SubtotalColumn", s = n ? "RowSubheading" : "ColumnSubheading", l = Mt.some((e) => c.has(e + o)), f = (n ? u.showRowHeaders : u.showColHeaders) && Mt.some((e) => c.has(e + s));
		if (!l && !f) continue;
		let p = e[t];
		(!Array.isArray(p.fields) || p.fields.length > 128 || new Set(p.fields).size !== p.fields.length || p.fields.some((t) => t !== -2 && (!Number.isSafeInteger(t) || t < 0 || !e.fields?.[t]))) && K("hierarchy fields");
		let m = p.fields.filter((e) => e !== -2);
		if (m.length) {
			if (f && !n) throw Error("Pivot style column subheading region layout is not implemented");
			if (f && m.length > 1 && m.slice(0, -1).some((t) => e.fields[t].outline === !1)) throw Error("Pivot style tabular subheading region layout is not implemented");
			for (let [e, t] of p.items.entries()) {
				let c = Nt.has(t.type);
				if (!c && t.type !== "data" || !c && (!f || t.members?.length === m.length) || c && !l) continue;
				let u = t.members;
				(!Array.isArray(u) || !u.length || u.length > m.length || u.some((e, t) => e.field !== m[t] || e.type === "subtotal")) && K("unresolved hierarchy member");
				let p = u.length - 1;
				c && t.subtotalField != null && t.subtotalField !== m[p] && K("subtotal field");
				let h = p === 0 ? "first" : p % 2 ? "second" : "third", g = n ? {
					...r,
					r1: i + e,
					r2: i + e
				} : {
					...r,
					c1: a + e,
					c2: a + e
				};
				d(h + (c ? o : s), g);
			}
		}
	}
	return Rt(t, l, n);
}
//#endregion
//#region src/core/conditional-duplicates.js
var q = (e, t, n) => e.set(t, (e.get(t) || 0) + n), Bt = (e) => {
	if (typeof e != "string") return e;
	let t = k(e);
	return typeof t == "number" ? t : e;
};
function Vt(e, t) {
	let n = {
		blanks: t,
		numbers: /* @__PURE__ */ new Map(),
		texts: /* @__PURE__ */ new Map(),
		booleans: /* @__PURE__ */ new Map(),
		errors: /* @__PURE__ */ new Map()
	};
	for (let t of e) t != null && (n.blanks--, typeof t == "string" ? q(n.texts, t, 1) : typeof t == "number" && Number.isFinite(t) ? q(n.numbers, t, 1) : typeof t == "boolean" ? q(n.booleans, t, 1) : t?.error && q(n.errors, t.error, 1));
	return n;
}
function Ht(e, t) {
	let n = 0, r = e.length;
	for (; n < r;) {
		let i = Math.floor((n + r) / 2);
		t(e[i]) < 0 ? n = i + 1 : r = i;
	}
	return n;
}
var Ut = class {
	constructor(e) {
		this.rawTexts = /* @__PURE__ */ new Map(), this.numbers = /* @__PURE__ */ new Map(), this.booleans = /* @__PURE__ */ new Map(), this.errors = /* @__PURE__ */ new Map(), this.blanks = 0, this.normalized = /* @__PURE__ */ new Map(), this.cache = /* @__PURE__ */ new Map();
		for (let t of e) {
			this.blanks += t.blanks;
			for (let [e, n] of [
				["texts", this.rawTexts],
				["numbers", this.numbers],
				["booleans", this.booleans],
				["errors", this.errors]
			]) for (let [r, i] of t[e]) q(n, r, i);
		}
		this.texts = [];
		for (let [e, t] of this.rawTexts) {
			let n = Bt(e);
			this.normalized.set(e, n), typeof n == "number" ? q(this.numbers, n, t) : this.texts.push({
				text: e,
				count: t,
				folded: E(e)
			});
		}
		this.numeric = [...this.numbers.keys()].sort((e, t) => e - t), this.texts.sort((e, t) => ne(e.folded, t.folded));
	}
	count(e) {
		if (e == null) return 0;
		if (e?.error) return Math.min(2, this.errors.get(e.error) || 0);
		if (typeof e == "object") return 0;
		if (this.cache.has(e)) return this.cache.get(e);
		let t = this.normalized.has(e) ? this.normalized.get(e) : Bt(e), n = 0;
		if (typeof t == "boolean") n = this.booleans.get(t) || 0;
		else if (typeof t == "number" && Number.isFinite(t)) {
			let e = 1e-14 * Math.abs(t);
			for (let r = Ht(this.numeric, (n) => n < t - e ? -1 : 1); r < this.numeric.length && this.numeric[r] <= t + e; r++) {
				let e = this.numeric[r];
				if (te(e, t) === 0 && (n += this.numbers.get(e)), n > 1) break;
			}
		} else if (typeof t == "string") {
			if (/[*?]/.test(t)) {
				let e = T(t);
				for (let [t, r] of this.rawTexts) if (e(t) && (n += r), n > 1) break;
			} else {
				t === "" && (n = this.blanks);
				let e = E(t);
				for (let r = Ht(this.texts, (t) => ne(t.folded, e)); n < 2 && r < this.texts.length; r++) {
					let i = this.texts[r];
					if (ne(i.folded, e) !== 0) break;
					D(i.text, t) === 0 && (n += i.count);
				}
			}
		}
		return n = Math.min(2, n), this.cache.set(e, n), n;
	}
}, Wt = (e, t) => u(e, t).replace(/([A-Z]+)(\d+)/, "$$$1$$$2");
function Gt(e) {
	let t = e.map((e) => `${e.sheet ? `${h(e.sheet)}!` : ""}${Wt(e.r1, e.c1)}:${Wt(e.r2, e.c2)}`);
	return t.length === 1 ? t[0] : `(${t.join(",")})`;
}
function Kt(e) {
	try {
		let t = (e) => e.type === "ref" && !e.ref.sheetEnd ? [e.ref] : e.type === "union" ? e.parts.flatMap(t) : (() => {
			throw Error("Expected reference");
		})();
		return t(l(String(e || "").trim().replace(/^=/, "")));
	} catch {
		return null;
	}
}
var qt = (e) => `IF(ISTEXT(${e}),IFERROR(VALUE(${e}),${e}),${e})`, Jt = (e) => g({
	...e,
	absR1: !0,
	absC1: !0,
	absR2: !0,
	absC2: !0
});
function Yt(e) {
	let t = "_cfKey", n = "_cfRaw", r = "_cfValues", i = "_cfSource", a = (e) => `SUMPRODUCT(IFERROR(${e},0))`, o = `IF(ISTEXT(${t}),IF(${t}="",ROWS(${i})*COLUMNS(${i})-COUNTA(${i}),0),0)`, s = a(`ISNUMBER(${r})*NOT(ISBLANK(${n}))*(${r}=${t})`), c = a(`ISLOGICAL(${n})*(${n}=${t})`), l = a(`ISERROR(${n})*(IFERROR(ERROR.TYPE(${n}),0)=ERROR.TYPE(${t}))`), u = `${a(`ISTEXT(${r})*(${r}=${t})`)}+${o}`, d = `IF(OR(ISNUMBER(FIND("*",${t})),ISNUMBER(FIND("?",${t}))),${`IF(SUMPRODUCT(--ISTEXT(${n}))=0,0,LET(_cfText,FILTER(TOCOL(${n}),TOCOL(ISTEXT(${n}))),_cfFirst,IFERROR(XMATCH(${t},_cfText,2,1),0),_cfLast,IFERROR(XMATCH(${t},_cfText,2,-1),0),IF(_cfFirst=0,0,1+--(_cfFirst<>_cfLast))))`},${u})`, f = `IF(COUNTA(${i})=0,${o},LET(${n},TRIMRANGE(${i}),${r},${qt(n)},IF(ISNUMBER(${t}),${s},IF(ISLOGICAL(${t}),${c},IF(ISTEXT(${t}),${d},${l})))))`;
	return `LET(${i},${Jt(e)},${f})`;
}
var Xt = (e, t, n) => `IFERROR(AND(NOT(ISBLANK(${t})),${n}${e.type === "dup" ? ">1" : "=1"}),FALSE)`;
function Zt(e) {
	let t = Kt(e.duplicateRange);
	if (!t?.length) return "FALSE";
	let n = u(e.range.r1, e.range.c1);
	return `LET(_cfKey,${qt(n)},${Xt(e, n, `SUM(${t.map(Yt).join(",")})`)})`;
}
var Qt = (e) => ee(e).length < 8192;
function $t(e, t, n) {
	let r = [], i = [];
	for (let a of e) i.length && (i.length === 255 || !Qt(t([...i, a]))) && (r.push(n(t(i))), i = []), i.push(a);
	return i.length && r.push(n(t(i))), r;
}
function en(e, t, n) {
	let r = Zt(e);
	if (Qt(r)) return r;
	let i = $t(Kt(e.duplicateRange).map((e) => Yt({
		...e,
		sheet: e.sheet || t
	})), (e) => `LAMBDA(_cfCell,LET(_cfKey,${qt("_cfCell")},SUM(${e.join(",")})))`, n), a = (e, t) => `SUM(${e.map((e) => `${e}(${t})`).join(",")})`, o = u(e.range.r1, e.range.c1);
	for (; i.length > 255 || !Qt(Xt(e, o, a(i, o)));) i = $t(i, (e) => `LAMBDA(_cfCell,${a(e, "_cfCell")})`, n);
	return Xt(e, o, a(i, o));
}
//#endregion
//#region src/core/formula/number-expression.js
function tn(e) {
	if (!Number.isFinite(e)) throw RangeError("A formula constant must be finite");
	let t = String(e);
	if (d(t) === e) return t;
	let n = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8));
	n.setFloat64(0, Math.abs(e));
	let r = n.getUint32(0), i = n.getUint32(4), a = r >>> 20 & 2047, o = (r & 1048575) * 2 ** 32 + i + (a ? 2 ** 52 : 0), s = Math.floor(o / 2 ** 27), c = o - s * 2 ** 27;
	return `(${e < 0 ? "-" : ""}(${s}+${c}/${2 ** 27})/${2 ** 25}*2^(${a ? a - 1023 : -1022}))`;
}
//#endregion
//#region src/core/conditional-scale.js
var nn = ["barMinFormula", "barMaxFormula"], rn = Array.from({ length: 5 }, (e, t) => `iconThreshold${t}`), an = [
	"scaleMin",
	"scaleMid",
	"scaleMax"
], on = (e) => e.type === "formula" ? "value" : e.type === "icons" && e.iconActiveFormula ? "iconActiveFormula" : e.type === "databar" && e.barActiveFormula ? "barActiveFormula" : null;
function sn(e, t, n) {
	let r = on(e);
	return r ? {
		...e,
		[r]: p(e[r], t, n)
	} : e;
}
var cn = (e, t) => typeof e[t] == "string" && !!e[t].trim() && (!e[`${t}Type`] || [
	"num",
	"percent",
	"percentile"
].includes(e[`${t}Type`]) && !Number.isFinite(Number(e[t])));
function ln(e) {
	return e.type === "icons" && e.iconSet ? [...e.iconActiveFormula ? ["iconActiveFormula"] : [], ...rn.filter((t) => cn(e, t))] : e.type === "databar" ? [...e.barActiveFormula ? ["barActiveFormula"] : [], ...nn.filter((t) => cn(e, t))] : ["dup", "unique"].includes(e.type) && typeof e.duplicateRange == "string" ? ["duplicateRange"] : e.type === "formula" ? ["value"] : e.type === "scale" ? an.filter((t) => cn(e, t)) : [];
}
function un(e) {
	return [...ln(e), ...["statisticsRange", "bandOrigin"].filter((t) => typeof e[t] == "string")];
}
function dn(e, t) {
	let n = e;
	for (let r of un(e)) {
		let i = String(e[r] || ""), a = t(i, r);
		a !== i && (n === e && (n = { ...e }), n[r] = a);
	}
	return n;
}
var fn = (e, t = {
	r1: 0,
	c1: 0
}) => m(e, (e) => {
	let n = { ...e };
	for (let [r, i, a] of [[
		"r",
		b + 1,
		t.r1
	], [
		"c",
		x + 1,
		t.c1
	]]) for (let t of [1, 2]) {
		let o = `abs${r.toUpperCase()}${t}`, s = `${r}${t}`;
		e[o] || (n[s] = (e[s] - a + i) % i), n[o] = !0;
	}
	return n;
}), pn = (e, t) => u(e, t).replace(/([A-Z]+)(\d+)/, "$$$1$$$2");
function mn(e, t, n, r = tn) {
	let i = n.map((e) => `${e.sheet ? `${h(e.sheet)}!` : ""}${pn(e.r1, e.c1)}:${pn(e.r2, e.c2)}`), a = i.length === 1 ? i[0] : `VSTACK(${i.map((e) => `TOCOL(${e},3)`).join(",")})`, o = `AGGREGATE(5,6,${i.join(",")})`, s = `AGGREGATE(4,6,${i.join(",")})`;
	if (e === "autoMin") return `MIN(0,${o})`;
	if (e === "autoMax") return `MAX(0,${s})`;
	if (e === "min") return o;
	if (e === "max") return s;
	if (e === "formula") return typeof t == "string" && t.trim() ? t.trim().replace(/^=/, "") : null;
	if (t == null || !String(t).trim()) return null;
	if (!Number.isFinite(Number(t))) {
		if (![
			"num",
			"percent",
			"percentile"
		].includes(e)) return null;
		let n = String(t).trim().replace(/^=/, "");
		try {
			l(n);
		} catch {
			return null;
		}
		return e === "num" ? n : `LET(_cfvo,(${n}),IF(AND(ISNUMBER(_cfvo),_cfvo>=0,_cfvo<=100),${e === "percent" ? `${o}+(${s}-${o})*(_cfvo/100)` : `AGGREGATE(16,6,${a},_cfvo/100)`},SQRT(-1)))`;
	}
	let c = Number(t);
	return e === "num" ? r(c) : c < 0 || c > 100 ? null : e === "percent" ? `${o}+(${s}-${o})*${r(c / 100)}` : e === "percentile" ? `AGGREGATE(16,6,${a},${r(c / 100)})` : null;
}
function hn(e, t, n, r, i = !1) {
	return !i && ["autoMin", "autoMax"].includes(t) || mn(t, n, r) == null ? null : t === "formula" ? { [e]: String(n).trim().replace(/^=/, "") } : {
		[`${e}Type`]: t,
		...[
			"num",
			"percent",
			"percentile"
		].includes(t) ? { [e]: Number.isFinite(Number(n)) ? String(Number(n)) : String(n).trim().replace(/^=/, "") } : {}
	};
}
var gn = /* @__PURE__ */ new WeakMap();
function _n(e, t) {
	let n = e[`${t}Type`];
	if (!n) return typeof e[t] == "string" && e[t].trim() ? e[t].trim().replace(/^=/, "").trim() : null;
	let r = gn.get(e);
	r || gn.set(e, r = /* @__PURE__ */ new Map());
	let i = e.statisticsRange || `${e.range.r1},${e.range.c1},${e.range.r2},${e.range.c2}`, a = r.get(t);
	if (a?.type === n && a.value === e[t] && a.scope === i) return a.formula;
	let o = e.statisticsRange && Kt(e.statisticsRange) || [e.range], s = mn(n, e[t], o);
	return r.set(t, {
		type: n,
		value: e[t],
		scope: i,
		formula: s
	}), s;
}
function vn(e, t) {
	return `IFERROR((${e})+((${t})-(${e}))/2,(${e})/2+(${t})/2)`;
}
//#endregion
//#region src/core/conditional-groups.js
var yn = /* @__PURE__ */ new Set([
	"scale",
	"databar",
	"icons",
	"dup",
	"unique",
	"top",
	"bottom"
]), bn = (e, t) => {
	if (e === t) return !0;
	if (!e || !t || typeof e != "object" || typeof t != "object") return !1;
	let n = Object.keys(e).filter((t) => e[t] !== void 0), r = Object.keys(t).filter((e) => t[e] !== void 0);
	return n.length === r.length && n.every((n) => bn(e[n], t[n]));
}, xn = (e) => String(e ?? "").trim().replace(/^=/, "").trim(), Sn = ({ id: e, range: t, ...n }) => ({
	...n,
	style: n.style || {},
	stopIfTrue: n.stopIfTrue !== !1,
	...n.type === "formula" ? { value: xn(n.value) } : {}
});
function Cn(e) {
	let t = [];
	for (let n of e) {
		let e = t.at(-1), r = e?.rule, i = r && n.type !== "bands";
		if (i && yn.has(n.type) && (i = !!(n.statisticsRange || n.duplicateRange)), i) {
			let e = Sn(r), t = Sn(n), a = on(r);
			a && (e[a] = xn(p(r[a], n.range.r1 - r.range.r1, n.range.c1 - r.range.c1))), i = bn(e, t);
		}
		i ? e.rules.push(n) : t.push({
			rule: n,
			rules: [n]
		});
	}
	return t;
}
function wn(e, t, n) {
	let r = Kt(e);
	if (!r?.length || r.some((e) => e.sheet && !v(e.sheet, n))) return !1;
	let i = (e) => `${e.r1},${e.c1},${e.r2},${e.c2}`, a = new Set(r.map(i)), o = new Set(t.map(i));
	if (a.size === o.size && [...a].every((e) => o.has(e))) return !0;
	let s = (e, t) => {
		let n = t.map((e) => ({ range: e }));
		return e.every((e) => {
			let t = [{ range: e }];
			return Ke(n, e, (e) => {
				t.length && (t = Ie(t, e.range));
			}), t.length === 0;
		});
	};
	return s(r, t) && s(t, r);
}
function Tn(e) {
	let t = [];
	for (let n of e) {
		let e = t.reduce((e, t) => Ie(e, t), [{ range: n }]);
		t.push(...e.map((e) => e.range));
	}
	return t;
}
function En(e, t, n, r, i) {
	let a = Gt(n), o = t.map((e) => e.range), s = { ...e };
	return yn.has(e.type) && ((!e.statisticsRange && !e.duplicateRange && n.length > 1 || e.statisticsRange && wn(e.statisticsRange, o, r)) && (s.statisticsRange = a), e.duplicateRange && wn(e.duplicateRange, o, r) && (s.duplicateRange = a)), n.map((e, r) => ({
		...sn(s, e.r1 - n[0].r1, e.c1 - n[0].c1),
		range: e,
		id: t[r]?.id || i()
	}));
}
//#endregion
//#region src/core/native-pivot-condformat.js
var Dn = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", On = 4294967294, kn = (e, n) => t(e, n, Dn), J = (e) => {
	throw Error(`Invalid pivot conditional format: ${e}`);
}, An = (e, t) => {
	let n = kn(e, t);
	return n.length > 1 && J(`duplicate ${t}`), n[0];
}, jn = (e, t, n = null) => {
	if (!e?.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim(), i = Number(r);
	return (!/^\+?\d+$/.test(r) || !Number.isSafeInteger(i) || i > 4294967295) && J(t), i;
}, Mn = (e, t) => {
	let n = kn(e, t);
	return jn(e, "count", n.length) !== n.length && J("collection count"), n;
};
function Nn(t) {
	let n = e(t.xml);
	if ((n.namespaceURI !== Dn || n.localName !== "pivotTableDefinition") && J("report root"), n.getElementsByTagNameNS("http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", "conditionalFormat").length) throw Error("Extended pivot conditional formats are not implemented");
	let r = /* @__PURE__ */ new Set();
	return Mn(An(n, "conditionalFormats"), "conditionalFormat").map((e) => {
		let t = jn(e, "priority"), n = e.getAttribute("scope") || "selection", i = e.getAttribute("type") || "none";
		(!t || r.has(t)) && J("missing or duplicate priority"), (![
			"selection",
			"data",
			"field"
		].includes(n) || ![
			"none",
			"all",
			"row",
			"column"
		].includes(i)) && J("scope or type"), r.add(t);
		let a = Mn(An(e, "pivotAreas"), "pivotArea").map((e) => Te(e, { fail: J }));
		return a.length || J("missing pivot areas"), {
			priority: t,
			scope: n,
			type: i,
			areas: a
		};
	});
}
function Pn(e, t, { maxRanges: n = 1048576 } = {}) {
	(!Number.isSafeInteger(n) || n < 0) && J("range limit");
	let { r1: r, c1: i, r2: a, c2: o } = e.range, s = e.rows, c = e.columns, l = s.fields.includes(-2), u = c.fields.includes(-2);
	(l && u || e.measures.length > 1 && !l && !u) && J("ambiguous measure axis"), (![
		r,
		i,
		a,
		o,
		e.firstDataRow,
		e.firstDataCol
	].every(Number.isSafeInteger) || r < 0 || i < 0 || a < r || o < i || a >= 1048576 || o >= 16384 || e.firstDataRow < 0 || e.firstDataCol < 0) && J("report location");
	let d = r + e.firstDataRow, f = i + e.firstDataCol;
	(d + s.items.length > a + 1 || f + c.items.length > o + 1) && J("axis exceeds report");
	let p = 0;
	return t.map((t) => {
		if (t.scope !== "data" || t.type !== "none") throw Error("Pivot conditional field/selection scopes are not implemented");
		let r = /* @__PURE__ */ new Set();
		for (let n of t.areas) {
			if (!["normal", "data"].includes(n.type) || !n.dataOnly || n.labelOnly || n.cacheIndex || n.offset || n.field != null) throw Error("Pivot conditional area selection is not implemented");
			if (n.references.length > 1) throw Error("Pivot conditional member intersections are not implemented");
			let t = n.references[0];
			if (t && (t.field !== On || t.byPosition || t.relative || t.subtotals.length)) throw Error("Pivot conditional member references are not implemented");
			let i = t?.items.length ? t.items : e.measures.map((e, t) => t);
			for (let t of i) (!Number.isSafeInteger(t) || t < 0 || !e.measures[t]) && J("measure index"), r.add(t);
		}
		let i = [];
		if (!s.items.length || !c.items.length) return {
			priority: t.priority,
			ranges: i
		};
		let a = l ? s : c, o = null, m = (e) => {
			o != null && (++p > n && J("range limit"), i.push(l ? {
				r1: d + o,
				c1: f,
				r2: d + e,
				c2: f + c.items.length - 1
			} : {
				r1: d,
				c1: f + o,
				r2: d + s.items.length - 1,
				c2: f + e
			}), o = null);
		};
		for (let [t, n] of a.items.entries()) {
			let i = l || u ? n.measure : 0;
			n.type !== "blank" && !e.measures[i] && J("axis measure");
			let a = n.type !== "blank" && r.has(i);
			a && o == null ? o = t : a || m(t - 1);
		}
		return m(a.items.length - 1), {
			priority: t.priority,
			ranges: i
		};
	});
}
function Fn(e, t, { sheetName: n = "", bindings: r = null, newId: i = () => crypto.randomUUID() } = {}) {
	let a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	for (let e of r || []) o.has(e.id) || o.set(e.id, []), o.get(e.id).push(e.priority);
	for (let e of t) for (let t of r == null ? [e.priority] : new Set((e.pivotRuleIds || []).flatMap((e) => o.get(e) || []))) a.has(t) || a.set(t, []), a.get(t).push(e);
	return e.flatMap((e) => {
		let t = a.get(e.priority);
		if (!t?.length && r?.some((t) => t.priority === e.priority)) return [];
		t?.length || J("missing worksheet rule"), Cn(t).length !== 1 && J("ambiguous worksheet rule pieces");
		let o = e.ranges.map((e) => ({ ...e })), s = structuredClone(t);
		if (!o.length) return {
			...e,
			ranges: o,
			rules: [],
			sourceRules: s
		};
		let c = En(sn(t[0], o[0].r1 - t[0].range.r1, o[0].c1 - t[0].range.c1), t, o, n, i);
		return {
			...e,
			ranges: o,
			rules: c,
			sourceRules: s
		};
	});
}
//#endregion
//#region src/core/native-pivot-report.js
function In(e, t, { filters: n = [], maxCells: r = 1048576, labels: i = {}, nativePivots: a = null, conditionalRules: o = null, sheetName: s = "", paintContext: c = null, selections: l = null, dataModel: u = null, maxValues: d = 4194304 } = {}) {
	if (!Number.isSafeInteger(r) || r < 0) throw Error("Invalid pivot report cell limit");
	if (e.cache !== t.key) throw Error("Mismatched pivot report cache");
	l != null && (e = ve(e, t, l));
	let f = ce(e, t);
	if (f.sourceType !== "worksheet" && !(f.sourceType === "external" && u)) throw Error("Rebuilding external pivot reports requires the workbook Data Model");
	if (!f.measures.length) throw Error("Reports without measures are not implemented");
	if (f.hasCalculatedItems || f.subtotalHiddenItems) throw Error("Calculated items and hidden-item subtotals are not implemented");
	if (f.sourceType === "external") {
		if (!f.visualTotals) throw Error("Nonvisual model totals are not implemented");
		if (f.hierarchies.some((e) => e.attribute && e.defaultMember != null && e.defaultMember !== e.allMember)) throw Error("Non-All model default members are not implemented");
		if (f.cacheFields.filter((e) => !f.hierarchies[e.hierarchy]?.measure).length > 1) throw Error("Multi-attribute model report domains are not implemented");
	}
	let p = f.sourceType === "worksheet" ? new tt(se(t)) : new rt(f, u, { maxValues: d }), m = {
		...f,
		rows: ft(f, p, "rows", {
			filters: n,
			maxItems: r
		}),
		columns: ft(f, p, "columns", {
			filters: n,
			maxItems: r
		})
	}, h = _t(e, m, { maxItems: r });
	m.range = S(h.ref);
	let g = yt(m, {
		...i,
		maxCells: r
	}), _ = c == null ? {} : { formatMember: (e) => e.type === "blank" ? i.blankCaption ?? "(blank)" : C(e.value, Qe(m, {
		role: "member",
		field: e.field
	}, c.numberFormats)) };
	for (let e of xe(m, {
		..._,
		...i,
		maxCells: r - g.length
	})) g.push(e);
	let v = St(m, p, {
		filters: n,
		maxCells: r - g.length
	});
	for (let e of v) g.push({
		...e,
		role: "value"
	});
	let y = Pn(m, Nn(h));
	o != null && (y = Fn(y, o, {
		sheetName: s,
		bindings: h.conditionalRules
	}));
	let b = a == null ? null : zt(m, Lt(h, a));
	if (c != null && b == null) throw Error("Native pivot styles are required for paint planning");
	let x = c == null ? null : Ze(b || [], c.themes, c), w = c == null ? null : Ze(Ae(m, ke(h, a)), c.themes, c);
	if (c != null) for (let e of g) {
		let t = Qe(m, e, c.numberFormats);
		t != null && (e.numberFormat = t);
	}
	return {
		...x == null ? {} : { paintLayers: x },
		...w?.length ? { formatPaintLayers: w } : {},
		pivot: h,
		layout: m,
		previousRange: f.range,
		cells: g,
		conditionalFormats: y,
		...b == null ? {} : { styleLayers: b }
	};
}
//#endregion
//#region src/core/native-pivot-preserve.js
var Ln = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", Y = (e, n) => t(e, n, Ln), X = (e) => {
	throw Error(`Cannot materialize native pivot report: preserved-format ${e}`);
}, Rn = (e, t) => JSON.stringify(e) === JSON.stringify(t), zn = (e) => ((!e || ![
	"string",
	"number",
	"boolean",
	"date",
	"error",
	"blank"
].includes(e.type)) && X("member identity"), [e.type, e.value]);
function Bn(e, t, n, r = !1) {
	let i = e.fields[t]?.items[n];
	return !r && i?.type !== "data" ? (i || X("item reference"), ["subtotal", i.type]) : zn(e.cacheFields[t]?.items[r ? n : i?.index]);
}
function Vn(t, n) {
	let r = e(t.xml);
	for (let e of Array.from(r.getElementsByTagNameNS(Ln, "pivotArea"))) {
		let t = Te(e), r = Y(Y(e, "references")[0], "reference");
		t.references.forEach((e, i) => {
			(e.relative || e.byPosition || t.offset) && X("positional area changes are not implemented"), e.field !== 4294967294 && Y(r[i], "x").forEach((r, i) => r.setAttribute("v", JSON.stringify(Bn(n, e.field, e.items[i], t.cacheIndex))));
		});
	}
	for (let e of Y(Y(r, "dataFields")[0], "dataField")) (e.getAttribute("showDataAs") || "normal") === "normal" && e.removeAttribute("baseItem");
	let i = (e) => {
		if (e.nodeType === 3 || e.nodeType === 4) return e.nodeValue;
		if (e.nodeType !== 1) return null;
		let t = e.namespaceURI === Ln, n = e.parentNode;
		if (t && (n === r && ["rowItems", "colItems"].includes(e.localName) || n?.namespaceURI === Ln && n.localName === "pivotField" && e.localName === "items")) return null;
		let a = Array.from(e.attributes).filter((i) => !(t && e.localName === "location" && n === r && i.name === "ref")).map((e) => [
			e.namespaceURI || "",
			e.localName,
			e.value
		]).sort((e, t) => JSON.stringify(e).localeCompare(JSON.stringify(t)));
		return [
			e.namespaceURI,
			e.localName,
			a,
			Array.from(e.childNodes).map(i).filter((e) => e !== null)
		];
	};
	return i(r);
}
function Hn(t, n) {
	let r = Y(Y(e(t.xml), "pivotFields")[0], "pivotField");
	return n.fields.map((e, t) => {
		let i = /* @__PURE__ */ new Map(), a = Y(Y(r[t], "items")[0], "item");
		for (let [r, o] of e.items.entries()) {
			if (o.type !== "data") continue;
			let e = JSON.stringify(Bn(n, t, r));
			i.has(e) && X("duplicate field member");
			let s = a[r].cloneNode(!0);
			for (let e of [
				"x",
				"h",
				"s"
			]) s.removeAttribute(e);
			i.set(e, s.toString());
		}
		return i;
	});
}
function Un(e) {
	let { range: t, rows: n, columns: r, fields: i, cacheFields: a, measures: o, ...s } = e;
	return {
		...s,
		first: [t.r1, t.c1],
		rowFields: n.fields,
		columnFields: r.fields,
		fields: i.map(({ items: e, ...t }) => t),
		cacheFields: a.map(({ items: e, ...t }) => t),
		measures: o.map(({ baseItem: e, ...t }) => t)
	};
}
function Wn(e, t) {
	(e.rows.fields.length !== 1 || e.rows.fields[0] < 0 || e.columns.fields.some((e) => e !== -2) || e.columns.fields.length > 1 || e.pageFields.length || e.mergeItem) && X("changed multi-level or page layouts are not implemented");
	let { range: n, firstDataRow: r, firstDataCol: i } = e;
	(e.rows.items.length + e.columns.items.length > t || n.r2 - n.r1 + 1 !== r + e.rows.items.length || n.c2 - n.c1 + 1 !== i + e.columns.items.length) && X("incomplete saved axes or work limit");
	let a = e.rows.items.map((t) => t.type === "grand" && !t.members.length ? "grand" : ((t.type !== "data" || t.members.length !== 1 || t.members[0].field !== e.rows.fields[0]) && X("unresolved row identity"), JSON.stringify(["data", zn(t.members[0])]))), o = e.columns.items.map((t) => ((t.type !== "data" || t.members.length || !e.measures[t.measure]) && X("unresolved measure identity"), t.measure));
	return (new Set(a).size !== a.length || new Set(o).size !== o.length) && X("ambiguous axis identity"), {
		rows: a,
		columns: o
	};
}
function Gn(e, t, n, r, i) {
	(!Rn(Un(t), Un(r)) || !Rn(Vn(e, t), Vn(n, r))) && X("identity or policy changes are not implemented");
	let a = Hn(e, t), o = Hn(n, r);
	for (let [e, t] of a.entries()) for (let [n, r] of t) o[e].has(n) && !Rn(r, o[e].get(n)) && X("member settings changed");
	let s = Wn(t, i), c = Wn(r, i), l = new Map(s.rows.map((e, t) => [e, t])), u = new Map(s.columns.map((e, t) => [e, t]));
	return {
		source: (e, n) => {
			let i = e - r.range.r1, a = n - r.range.c1, o = i < r.firstDataRow ? i : l.has(c.rows[i - r.firstDataRow]) ? t.firstDataRow + l.get(c.rows[i - r.firstDataRow]) : null, s = a < r.firstDataCol ? a : u.has(c.columns[a - r.firstDataCol]) ? t.firstDataCol + u.get(c.columns[a - r.firstDataCol]) : null;
			return o === null || s === null ? null : {
				r: t.range.r1 + o,
				c: t.range.c1 + s
			};
		},
		changed: !Rn(s.rows, c.rows) || !Rn(s.columns, c.columns)
	};
}
//#endregion
//#region src/core/native-pivot-materialize.js
var Z = (e) => {
	throw Error(`Cannot materialize native pivot report: ${e}`);
}, Kn = (e, t, n) => t >= e.r1 && t <= e.r2 && n >= e.c1 && n <= e.c2;
function qn(e) {
	let t = S(e || "");
	return (!t || !["cell", "range"].includes(t.kind) || t.r1 < 0 || t.c1 < 0 || t.r2 > 1048575 || t.c2 > 16383) && Z("invalid report range"), t;
}
function Jn(t) {
	let n = e(t.xml), r = (e) => {
		if (e.nodeType === 3 || e.nodeType === 4) return e.nodeValue;
		if (e.nodeType !== 1) return null;
		let t = Array.from(e.attributes).map((e) => [
			e.namespaceURI || "",
			e.localName,
			e.value
		]).sort((e, t) => JSON.stringify(e).localeCompare(JSON.stringify(t))), i = Array.from(e.childNodes).filter((t) => !(e === n && t.namespaceURI === n.namespaceURI && ["rowItems", "colItems"].includes(t.localName))).map(r).filter((e) => e != null);
		return [
			e.namespaceURI,
			e.localName,
			t,
			i
		];
	};
	return JSON.stringify(r(n));
}
function Yn(e, t, n, r, i) {
	let a = e.nativePivots.caches.find((e) => e.key === t.cache);
	a || Z("missing report cache"), r ||= a, r.key !== t.cache && Z("mismatched preserved-format cache");
	let o = ce(t, a);
	return JSON.stringify(n.layout) !== JSON.stringify(ce(n.pivot, r)) && Z("preserved-format inconsistent layout"), JSON.stringify(o) === JSON.stringify(n.layout) && Jn(t) === Jn(n.pivot) ? {
		changed: !1,
		source: (e, t) => ({
			r: e,
			c: t
		})
	} : Gn(t, o, n.pivot, n.layout, i);
}
function Xn(e, t, n, { maxCells: r = 1048576, nextCache: i = null } = {}) {
	(!Number.isSafeInteger(r) || r < 0) && Z("invalid cell limit"), e.nativePivots?.tables.includes(t) || Z("stale report");
	let a = e.sheet(t.owner), o = n?.layout;
	(!a || a.kind === "chart" || !o || o.owner !== t.owner || n.pivot?.name !== t.name || n.pivot.owner !== t.owner || n.pivot.cache !== t.cache) && Z("mismatched report");
	let s = o.preserveFormatting !== !1;
	(!Array.isArray(n.paintLayers) || !Array.isArray(n.cells)) && Z("missing paint or cell plan");
	let c = qn(t.ref), l = qn(n.pivot.ref);
	([
		"r1",
		"c1",
		"r2",
		"c2"
	].some((e) => l[e] !== o.range?.[e] || c[e] !== n.previousRange?.[e]) || c.r1 !== l.r1 || c.c1 !== l.c1) && Z("inconsistent report range");
	let u = (l.r2 - l.r1 + 1) * (l.c2 - l.c1 + 1);
	(u > r || n.cells.length > u) && Z("cell limit exceeded");
	let d = s ? Yn(e, t, n, i, r) : null, p = /* @__PURE__ */ new Map();
	for (let e of n.cells) (!Number.isInteger(e.r) || !Number.isInteger(e.c) || !Kn(l, e.r, e.c) || p.has(y(e.r, e.c))) && Z("invalid or duplicate planned position"), e.type === "date" && Z("date materialization is not implemented"), e.indent != null && (!Number.isInteger(e.indent) || e.indent < 0 || e.indent > 250) && Z("unrepresentable indentation"), p.set(y(e.r, e.c), e);
	let m = [];
	for (let r = l.r1; r <= l.r2; r++) for (let i = l.c1; i <= l.c2; i++) {
		let a = p.get(y(r, i)), o = d?.source(r, i);
		if (o) {
			let s = e.getCell(t.owner, o.r, o.c);
			(s?.f != null || s?.array != null || s?.richText != null || s?.hyperlink != null) && Z("preserved-format cell content is not implemented");
			let c = {
				...structuredClone(s || {}),
				v: a?.value ?? null
			};
			if (d.changed) {
				if (a?.numberFormat) {
					c.s ||= {};
					for (let e of w) delete c.s[e];
					Object.assign(c.s, a.numberFormat);
				}
				n.formatPaintLayers?.length && (c.s = $e(n.formatPaintLayers, r, i, { base: c.s }));
			}
			m.push({
				r,
				c: i,
				cell: c
			});
			continue;
		}
		let s = $e(n.paintLayers, r, i, { numberFormat: a?.numberFormat });
		a?.indent != null && (s.indent = a.indent), n.formatPaintLayers && (s = $e(n.formatPaintLayers, r, i, { base: s })), m.push({
			r,
			c: i,
			cell: {
				v: a?.value ?? null,
				s
			}
		});
	}
	for (let [e, t] of a.cells) {
		let { r: n, c: i } = f(e);
		d?.changed && Kn(c, n, i) && (t.f != null || t.array != null || t.richText != null || t.hyperlink != null) && Z("preserved-format cell content is not implemented"), Kn(c, n, i) && !Kn(l, n, i) && (m.length >= r && Z("cell limit exceeded"), m.push({
			r: n,
			c: i,
			cell: null
		}));
	}
	return m;
}
//#endregion
//#region src/core/native-pivot-refresh-plan.js
var Zn = (e) => {
	throw Error(`Cannot prepare native pivot refresh: ${e}`);
};
function Qn(e, t, { maxCells: n = 1048576 } = {}) {
	(!Number.isSafeInteger(n) || n < 0) && Zn("invalid cell limit");
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = n, o = [];
	for (let { pivot: n, cache: r, plan: s, nextCache: c = null } of t) {
		s.layout.pageFields.length && Zn("page-caption refresh is not implemented"), s.conditionalFormats.some((e) => e.sourceRules?.length && !e.rules.length) && Zn("dormant conditional rule persistence is not implemented");
		let t = Xn(e, n, s, {
			maxCells: a,
			nextCache: c
		});
		a -= t.length, i.has(n.owner) || i.set(n.owner, /* @__PURE__ */ new Map());
		let l = i.get(n.owner);
		for (let e of s.conditionalFormats) {
			let t = n.conditionalRules?.find((t) => t.priority === e.priority)?.id;
			t || Zn("missing conditional rule identity"), l.has(t) && Zn("conditional rule shared by multiple report bindings"), l.set(t, e.rules);
		}
		o.push({
			pivot: n,
			cache: r,
			next: s.pivot,
			cells: t
		});
	}
	for (let [t, n] of i) {
		let i = [], a = /* @__PURE__ */ new Set();
		for (let r of e.sheet(t).rules) {
			let e = (r.pivotRuleIds || []).filter((e) => n.has(e));
			if (!e.length) {
				i.push(r);
				continue;
			}
			(e.length !== 1 || r.pivotRuleIds.length !== 1) && Zn("conditional rule shared with another report");
			let t = e[0];
			if (!a.has(t)) {
				a.add(t);
				for (let e of n.get(t)) i.push(e);
			}
		}
		r.set(t, i);
	}
	return {
		updates: o,
		rules: r
	};
}
//#endregion
//#region src/core/native-pivot-commit.js
var $n = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", er = (e, t) => e.r1 <= t.r2 && t.r1 <= e.r2 && e.c1 <= t.c2 && t.c1 <= e.c2, Q = (e, t, n) => t >= e.r1 && t <= e.r2 && n >= e.c1 && n <= e.c2, $ = (e) => {
	throw Error(`Cannot commit native pivot refresh: ${e}`);
};
function tr(e) {
	let t = S(e || "");
	return (!t || !["cell", "range"].includes(t.kind) || ![
		"r1",
		"c1",
		"r2",
		"c2"
	].every((e) => Number.isSafeInteger(t[e])) || t.r1 < 0 || t.c1 < 0 || t.r2 > 1048575 || t.c2 > 16383 || t.r1 > t.r2 || t.c1 > t.c2) && $("invalid report range"), t;
}
var nr = (e) => (e.r2 - e.r1 + 1) * (e.c2 - e.c1 + 1);
function rr(n) {
	let r = e(n.xml), i = t(r, "cacheSource", $n);
	i.length !== 1 && $("missing or ambiguous cache source");
	let a = (e) => [
		e.namespaceURI,
		e.localName,
		Array.from(e.attributes).filter((e) => e.namespaceURI !== "http://www.w3.org/2000/xmlns/").map((e) => [
			e.namespaceURI || "",
			e.localName,
			e.value
		]).sort((e, t) => JSON.stringify(e).localeCompare(JSON.stringify(t))),
		Array.from(e.childNodes).filter((e) => e.nodeType === 1 || [3, 4].includes(e.nodeType) && e.nodeValue.trim()).map((e) => e.nodeType === 1 ? a(e) : e.nodeValue)
	];
	return {
		node: i[0],
		signature: JSON.stringify(a(i[0]))
	};
}
function ir(n, r, { rules: i = /* @__PURE__ */ new Map(), slicerUpdates: a = /* @__PURE__ */ new Map(), cacheUpdates: o = /* @__PURE__ */ new Map(), dataModelUpdate: s = null, maxCells: c = 1048576, maxCacheCells: l = 4194304 } = {}) {
	if (!Array.isArray(r) || ((!Number.isSafeInteger(c) || c < 0 || !Number.isSafeInteger(l) || l < 0 || l > 16777216 || !(i instanceof Map) || !(a instanceof Map) || !(o instanceof Map)) && $("invalid commit options"), !r.length && !a.size && !o.size && s === null)) return !1;
	let u = n.nativePivots;
	u || $("missing native pivots");
	let d = n.dataModel, p = d, m = null, h = l;
	s !== null && ((!d || s?.previous !== d) && $("stale Data Model"), p = fe(s.next), (!p || p.modelXml !== d.modelXml || p.connectionsXml !== d.connectionsXml) && $("invalid or changed model bindings"), m = pe(p));
	let g = /* @__PURE__ */ new Map(), _ = new Set(u.caches);
	for (let [e, t] of o) {
		(!_.has(e) || t?.key !== e.key) && $("stale or changed cache identity");
		let n = ae({
			version: 1,
			caches: [t],
			tables: []
		})?.caches[0];
		(!n || [
			"sourceWorkbook",
			"sourceSheetId",
			"sourceRef",
			"scope"
		].some((t) => (n[t] ?? (t === "sourceRef" ? "" : t === "scope" ? "main" : null)) !== (e[t] ?? (t === "sourceRef" ? "" : t === "scope" ? "main" : null))) || rr(e).signature !== rr(n).signature) && $("changed cache source");
		let r = se(n, { maxCells: h });
		h -= r.fields.reduce((e, t) => e + 1 + t.items.length, 0) + (r.records?.length || 0) * Math.max(1, r.recordFields.length), g.set(e, n);
	}
	let v = /* @__PURE__ */ new Set(), b = [], x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map();
	for (let e of u.tables) e.owner != null && (S.has(e.owner) || S.set(e.owner, []), S.get(e.owner).push({
		range: tr(e.ref),
		pivot: e
	}));
	let C = 0;
	for (let a of r) {
		let { pivot: r, cache: o, next: s, cells: l } = a;
		(!u.tables.includes(r) || !u.caches.includes(o) || r.cache !== o.key || v.has(r)) && $("stale or duplicate report"), v.add(r), (!s || s.name !== r.name || s.owner !== r.owner || s.cache !== r.cache) && $("changed report identity"), g.has(o) && ce(s, g.get(o));
		let d = n.sheet(r.owner);
		(!d || d.kind === "chart") && $("missing worksheet"), d.protected && $("protected sheet");
		let f = tr(r.ref), p = tr(s.ref);
		(f.r1 !== p.r1 || f.c1 !== p.c1) && $("refresh moved report origin");
		let m = e(s.xml), h = t(m, "location", $n);
		(m.namespaceURI !== $n || m.localName !== "pivotTableDefinition" || h.length !== 1) && $("invalid report definition"), m.getAttribute("name") !== s.name && $("inconsistent report name");
		let _ = tr(h[0].getAttribute("ref"));
		[
			"r1",
			"c1",
			"r2",
			"c2"
		].some((e) => p[e] !== _[e]) && $("inconsistent report location"), (!Array.isArray(l) || nr(p) > l.length || (C += l.length) > c) && $("incomplete or oversized cell plan");
		let w = /* @__PURE__ */ new Set(), T = [], E = 0;
		for (let e of l) {
			let { r: t, c: n, cell: r } = e;
			if ((!Number.isInteger(t) || !Number.isInteger(n) || !Q(p, t, n) && !Q(f, t, n) || w.has(y(t, n))) && $("invalid or duplicate cell position"), w.add(y(t, n)), Q(p, t, n) && E++, r != null) {
				(typeof r != "object" || Array.isArray(r) || r.f != null || r.array != null || r.richText != null || r.hyperlink != null) && $("unmaterialized cell"), r.s != null && (typeof r.s != "object" || Array.isArray(r.s)) && $("invalid cell style"), r.s?.fmt === "custom" && (typeof r.s.code != "string" || r.s.code.length > 255) && $("invalid number format");
				let e = r.v;
				e != null && ![
					"string",
					"boolean",
					"number"
				].includes(typeof e) && (typeof e != "object" || typeof e.error != "string" || Object.keys(e).length !== 1) && $("invalid cell value"), (typeof e == "number" && !Number.isFinite(e) || typeof e == "string" && e.length > 32767) && $("invalid cell value");
			}
			T.push({
				r: t,
				c: n,
				cell: r == null ? null : structuredClone(r)
			});
		}
		E !== nr(p) && $("incomplete new rectangle");
		let D = [f, p];
		for (let e of d.protectedRanges) D.some((t) => er(t, e.range)) && $("protected range");
		for (let e of D) d.tables.some((t) => er(e, t.range)) && $("table overlap"), d.merges.some((t) => er(e, t)) && $("merged cells"), n._fixedArrays(d).overlapping(e).next().value && $("array formula"), Ke(S.get(d.id) || [], e, (e) => {
			e.pivot !== r && $("another pivot report");
		});
		[m, e(r.xml)].some((e) => t(e, "conditionalFormats", $n).length) && !i.has(d.id) && $("missing conditional rule plan"), x.set(d.id, d), b.push({
			pivot: r,
			next: structuredClone(s),
			sheet: d,
			oldRange: f,
			newRange: p,
			entries: T,
			keys: w
		});
	}
	let w = /* @__PURE__ */ new Map();
	for (let e of b) w.has(e.sheet.id) || w.set(e.sheet.id, []), w.get(e.sheet.id).push(e);
	for (let [e, t] of w) {
		let r = x.get(e), i = t.flatMap((e) => [{
			range: e.oldRange,
			report: e
		}, {
			range: e.newRange,
			report: e
		}]), a = t.map((e) => ({
			range: e.newRange,
			report: e
		}));
		for (let e of a) Ke(a, e.range, (t) => {
			e !== t && $("overlapping refreshed reports");
		});
		for (let [e, t] of r.cells) {
			let { r: n, c: r } = f(e);
			Ge(i, n, r, ({ report: i }) => {
				Q(i.oldRange, n, r) && !Q(i.newRange, n, r) && !i.keys.has(e) && $("missing vacated cell plan"), Q(i.newRange, n, r) && !Q(i.oldRange, n, r) && (t.v != null || t.f != null || t.richText || t.hyperlink) && $("occupied expansion");
			});
		}
		for (let e of n._ensureSpills(r).anchors.values()) Ke(i, {
			r1: e.r,
			c1: e.c,
			r2: e.r + e.rows - 1,
			c2: e.c + e.cols - 1
		}, () => $("spill formula"));
	}
	let T = /* @__PURE__ */ new Map();
	for (let [e, t] of i) (!x.has(e) || !Array.isArray(t)) && $("invalid conditional rule plan"), T.set(e, structuredClone(t));
	let E = new Map(b.map((e) => [e.pivot, e.next]));
	if (m) {
		let e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Map();
		for (let e of m.bindings.connections) {
			let n = ue(e.id);
			t.set(n, (t.get(n) || 0) + 1);
		}
		for (let n of m.bindings.connections.filter((e) => e.model)) {
			let r = ue(n.id);
			(r === null || t.get(r) !== 1) && $("ambiguous model connection"), e.add(r);
		}
		for (let t of u.caches) {
			let { node: n } = rr(t);
			n.getAttribute("type") === "external" && e.has(ue(n.getAttribute("connectionId"))) && !g.has(t) && $("missing model cache update");
		}
	}
	let D = new Set([...g.keys()].map((e) => e.key));
	u.tables.some((e) => D.has(e.cache) && !v.has(e)) && $("missing connected report update"), u.slicers?.some((e) => D.has(e.cache) && !a.has(e)) && $("missing connected slicer update");
	let O = {
		...u,
		tables: u.tables.map((e) => E.get(e) || e),
		...g.size ? { caches: u.caches.map((e) => g.get(e) || e) } : {}
	};
	if (a.size) {
		let e = new Set(u.slicers), t = /* @__PURE__ */ new Map(), r = [];
		for (let t of a.keys()) e.has(t) || $("stale slicer cache");
		let i = ie([...a.values()], O), o = (e) => JSON.stringify([e.owner, e.name]), s = new Map(u.tables.map((e) => [o(e), e])), c = 0;
		for (let e of a.keys()) {
			let n = i[c++], a = re(e), l = re(n);
			r.push(l), (n.name !== e.name || n.cache !== e.cache || a.sourceName !== l.sourceName || JSON.stringify(n.connections) !== JSON.stringify(e.connections)) && $("changed slicer identity");
			let u = new Set(a.items.filter((e) => e.selected).map((e) => e.index)), d = new Set(l.items.filter((e) => e.selected).map((e) => e.index));
			if (u.size !== d.size || [...u].some((e) => !d.has(e))) for (let t of e.connections) v.has(s.get(o(t))) || $("missing connected report update");
			t.set(e, n);
		}
		oe(r, O, n.sheets), O.slicers = u.slicers.map((e) => t.get(e) || e), ae(O) || $("invalid slicer storage");
	}
	g.size && !ae(O) && $("invalid cache storage");
	let k = "Refresh pivot reports";
	return n.transaction(k, () => {
		for (let e of b) n._writeCells(e.sheet, e.entries, k);
		for (let [e, t] of T) n._setRules(x.get(e), t, k);
		let e = (e, t) => {
			n.nativePivots = e, s !== null && (n.dataModel = t), n._changed("pivots");
		};
		e(O, p), n._push({
			label: k,
			undo: () => e(u, d),
			redo: () => e(O, p)
		});
	}), !0;
}
//#endregion
export { ge as $, tt as A, Fe as B, Kt as C, zt as D, Zt as E, He as F, Ie as G, Ve as H, Le as I, Ae as J, Pe as K, Ge as L, Ze as M, Xe as N, Lt as O, je as P, he as Q, Ke as R, Vt as S, en as T, ze as U, Be as V, qe as W, Ce as X, ke as Y, Te as Z, sn as _, Cn as a, tn as b, rn as c, un as d, on as f, hn as g, dn as h, En as i, $e as j, it as k, an as l, cn as m, Qn as n, Tn as o, _n as p, Re as q, In as r, nn as s, ir as t, fn as u, vn as v, Gt as w, Ut as x, mn as y, Me as z };
