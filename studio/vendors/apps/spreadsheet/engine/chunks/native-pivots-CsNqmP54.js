import { I as e, P as t, R as n, nt as r, tt as i } from "./tables-DrY4hmEu.js";
import { f as a, g as o, n as s, t as c, u as l } from "./refs-C5vhAR3V.js";
import { n as u } from "./native-pivot-cache-Ds0OryI7.js";
//#region src/core/native-pivot-slicer-state.js
var d = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", f = "http://schemas.microsoft.com/office/spreadsheetml/2010/11/main", p = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", m = (e, n, r = d) => t(e, n, r), h = (e) => {
	throw Error(`Invalid native slicer: ${e}`);
}, g = (e, t) => (e.length !== 1 && h(`missing or ambiguous ${t}`), e[0]), _ = (e, t) => {
	let n = i(e.getAttribute(t));
	return (!n || n.length > 65534 || [...n].length > 32767) && h(t), n;
}, v = (e, t, n, r = 4294967295, i = 0) => {
	if (!e.hasAttribute(t) && n !== void 0) return n;
	let a = e.getAttribute(t)?.trim();
	return (!/^\+?\d+$/.test(a || "") || !Number.isSafeInteger(Number(a)) || Number(a) < i || Number(a) > r) && h(t), Number(a);
}, y = (e, t, n) => {
	if (!e.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim();
	return [
		"true",
		"false",
		"1",
		"0"
	].includes(r) || h(t), r === "true" || r === "1";
}, b = (e, t, n, r) => {
	if (!e.hasAttribute(t)) return r;
	let i = e.getAttribute(t);
	return n.includes(i) || h(t), i;
};
function x(e) {
	let t = m(e, "extLst").flatMap((e) => m(e, "ext", p)).flatMap((e) => m(e, "slicerCacheHideItemsWithNoData", f));
	if (!t.length) return !1;
	let n = g(t, "hide-no-data extension");
	return v(n, "count", 0) !== m(n, "slicerCacheOlapLevelName", f).length && h("hide-no-data level count"), !0;
}
function S(e) {
	let t = m(e, "data", d);
	if (!t.length) return {};
	let n = g(t, "slicer cache data"), r = m(n, "tabular", d);
	if (!r.length) return {};
	m(n, "olap", d).length && h("ambiguous slicer source");
	let i = g(r, "tabular slicer cache"), a = b(i, "crossFilter", [
		"showItemsWithDataAtTop",
		"showItemsWithNoData",
		"none"
	], "showItemsWithDataAtTop"), o = m(i, "items", d), s = null;
	if (o.length) {
		let e = g(o, "tabular slicer items");
		s = m(e, "i", d).map((e) => (a === "none" && e.hasAttribute("nd") && h("no-data flag without cross filtering"), {
			index: v(e, "x"),
			selected: y(e, "s", !1),
			noData: y(e, "nd", !1)
		})), (v(e, "count", s.length) !== s.length || !s.length) && h("tabular slicer item count"), new Set(s.map((e) => e.index)).size !== s.length && h("duplicate tabular slicer item"), s.some((e) => e.selected) || h("empty tabular slicer selection");
	}
	let c = m(e, "pivotTables", d), l = c.length ? m(g(c, "slicer pivot tables"), "pivotTable", d).map((e) => ({
		tabId: v(e, "tabId"),
		name: _(e, "name")
	})) : [];
	return {
		pivotCacheId: v(i, "pivotCacheId"),
		pivotTables: l,
		items: s,
		hideItemsWithNoData: x(e),
		sortOrder: b(i, "sortOrder", ["ascending", "descending"], "ascending"),
		customListSort: y(i, "customListSort", !0),
		showMissing: y(i, "showMissing", !0),
		crossFilter: a
	};
}
function C(t, { requireItems: n = !0 } = {}) {
	(t?.kind !== "pivot" || typeof t.xml != "string" || t.xml.length > 16777216) && h("pivot cache storage");
	let r = e(t.xml);
	(r.namespaceURI !== d || r.localName !== "slicerCacheDefinition") && h("pivot cache root");
	let i = S(r);
	return (i.pivotCacheId == null || n && !i.items) && h("saved tabular slicer items are unavailable"), {
		root: r,
		state: {
			...t,
			...i,
			...Array.isArray(t.connections) ? { connections: t.connections.map((e) => ({ ...e })) } : {},
			name: _(r, "name"),
			sourceName: _(r, "sourceName")
		}
	};
}
function w(e, t) {
	return C(e, t).state;
}
//#endregion
//#region src/core/native-pivot-slicer.js
var T = (e) => {
	throw Error(`Invalid native slicer: ${e}`);
}, E = (e, t) => (e.length !== 1 && T(`missing or ambiguous ${t}`), e[0]);
function D(e, t, n) {
	let r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
	for (let e of t?.caches || []) {
		let t = u(e, { includeRecords: !1 });
		a.set(e.key, {
			cache: e,
			data: t
		}), t.slicerCacheId != null && (r.has(t.slicerCacheId) && T("duplicate pivot cache identity"), r.set(t.slicerCacheId, {
			cache: e,
			data: t
		}));
	}
	let s = /* @__PURE__ */ new Map();
	for (let c of e) {
		let e = c.connections != null, l = e ? a.get(c.cache) : r.get(c.pivotCacheId);
		l || T("missing pivot source cache");
		let { cache: u, data: d } = l;
		e && d.slicerCacheId == null && T("missing pivot source cache identity");
		let f = E(d.fields.flatMap((e, t) => o(e.name) === o(c.sourceName) ? [t] : []), "pivot source field"), p = d.fields[f];
		p.serverField && T("server field used by a tabular slicer");
		for (let e of c.items || []) e.index >= p.items.length && T("pivot slicer member index");
		let m = /* @__PURE__ */ new Set(), h = (e ? c.connections : c.pivotTables).map((r) => {
			let a = n.filter((t) => e ? t.id === r.owner : t.tabId === r.tabId);
			a.length > 1 && T("duplicate worksheet identity");
			let s = E((t?.tables || []).filter((t) => o(i(t.name)) === o(e ? i(r.name) : r.name) && (e ? t.owner === r.owner : t.owner == null || a.length === 1 && t.owner === a[0].id)), "connected pivot report");
			return s.owner != null && a.length !== 1 && T("missing report worksheet"), s.cache !== u.key && T("connected pivot report uses a different cache"), m.has(s) && T("duplicate connected pivot report"), m.add(s), {
				name: i(s.name),
				sheet: s.owner == null ? null : a[0].name
			};
		});
		s.set(c, {
			cacheKey: u.key,
			slicerCacheId: d.slicerCacheId,
			field: {
				index: f,
				...p
			},
			reports: h
		});
	}
	return s;
}
//#endregion
//#region src/core/native-pivot-slicer-storage.js
var O = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", k = (e) => {
	throw Error(`Invalid stored pivot slicer: ${e}`);
}, A = (e) => JSON.stringify([e.owner, o(i(e.name))]);
function j(e, t, n = null) {
	if (e == null) return;
	let r = 0;
	n ||= (e, t = 16777216) => ((typeof e != "string" || e.length > t || (r += e.length) > 268435456) && k("text limit"), e), (!Array.isArray(e) || e.length > 65536) && k("cache count");
	let i = new Set(t.caches.map((e) => e.key)), a = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
	for (let e of t.tables) {
		let t = A(e);
		a.has(t) && k("ambiguous report"), a.set(t, e);
	}
	return e.map((e) => {
		let t = n(e.xml), r = w({
			kind: "pivot",
			xml: t
		}, { requireItems: !1 }), c = o(r.name);
		s.has(c) && k("duplicate name"), s.add(c);
		let l = n(e.cache, 8192);
		i.has(l) || k("missing source cache"), (!Array.isArray(e.connections) || e.connections.length > 65536) && k("connections");
		let u = /* @__PURE__ */ new Set(), d = e.connections.map((e) => {
			let t = A({
				owner: e.owner == null ? null : n(e.owner, 8192),
				name: n(e.name, 32767)
			}), r = a.get(t);
			return (!r || r.cache !== l || u.has(t)) && k("missing, duplicate or mismatched report"), u.add(t), {
				owner: r.owner,
				name: r.name
			};
		});
		return {
			kind: "pivot",
			name: r.name,
			cache: l,
			connections: d,
			xml: t
		};
	});
}
function ee(e, t, n) {
	let r = e?.caches.filter((e) => e.kind === "pivot" && e.pivot) || [];
	if (!r.length) return t;
	t || k("missing native pivots");
	let a = r.map((e) => ({
		xml: e.xml,
		cache: e.pivot.cacheKey,
		connections: e.pivot.reports.map((e) => {
			let r = e.sheet == null ? null : n.find((t) => o(t.name) === o(e.sheet))?.id;
			e.sheet != null && r == null && k("missing report worksheet");
			let a = t.tables.filter((t) => t.owner === r && o(i(t.name)) === o(e.name));
			return a.length !== 1 && k("missing or ambiguous report"), {
				owner: r,
				name: a[0].name
			};
		})
	}));
	return {
		...t,
		slicers: j(a, t)
	};
}
function M(e, t, n = /* @__PURE__ */ new Map()) {
	if (!e.slicers) return {};
	let r = new Map(e.tables.map((e) => [A(e), e])), i = new Map(t.map((e) => [A(e), e]));
	return { slicers: e.slicers.map((e) => ({
		...e,
		connections: e.connections.flatMap((e) => {
			let t = r.get(A(e)), a = n.get(t) || i.get(A(e));
			return a ? [{
				owner: a.owner,
				name: a.name
			}] : [];
		})
	})) };
}
function N(e, t) {
	if (!e.slicers) return {};
	let n = new Map([...t].map(([e, t]) => [A(e), t]));
	return { slicers: e.slicers.map((e) => ({
		...e,
		connections: [...e.connections.map((e) => ({ ...e })), ...e.connections.flatMap((e) => {
			let t = n.get(A(e));
			return t ? [{
				owner: t.owner,
				name: t.name
			}] : [];
		})]
	})) };
}
function P(e, t, n) {
	let r = j(e, t);
	if (!r?.length) return [];
	let i = r.map((e) => w(e, { requireItems: !1 })), a = D(i, t, n), o = new Map(n.flatMap((e, t) => e.kind === "chart" ? [] : [[e.id, t + 1]]));
	return r.map((e, t) => {
		let n = a.get(i[t]).slicerCacheId;
		n ?? k("missing x14 source cache identity");
		let r = e.connections.map((e) => {
			let t = e.owner == null ? 0 : o.get(e.owner);
			return t ?? k("missing report worksheet"), {
				...e,
				tabId: t
			};
		});
		return {
			...e,
			pivotCacheId: n,
			connections: r
		};
	});
}
function F(i, a = i.name, o = null) {
	let s = e(i.xml);
	s.setAttribute("name", r(a));
	let c = "http://schemas.microsoft.com/office/spreadsheetml/2016/revision10";
	if (o != null && !s.hasAttributeNS(c, "uid")) {
		s.setAttributeNS(c, "xr10:uid", o);
		let e = "http://schemas.openxmlformats.org/markup-compatibility/2006", t = new Set((s.getAttributeNS(e, "Ignorable") || "").split(/\s+/).filter(Boolean));
		t.add("xr10"), s.setAttributeNS(e, s.getAttributeNodeNS(e, "Ignorable")?.name || "mc:Ignorable", [...t].join(" "));
	}
	let l = t(s, "data", O)[0];
	t(l, "tabular", O)[0].setAttribute("pivotCacheId", String(i.pivotCacheId));
	let u = t(s, "pivotTables", O)[0];
	if (u && s.removeChild(u), i.connections.length) {
		let e = s.ownerDocument.createElementNS(O, "x14:pivotTables");
		for (let t of i.connections) {
			let n = s.ownerDocument.createElementNS(O, "x14:pivotTable");
			n.setAttribute("tabId", String(t.tabId)), n.setAttribute("name", t.name), e.appendChild(n);
		}
		s.insertBefore(e, l);
	}
	return n(s);
}
//#endregion
//#region src/core/native-pivot-rule-bindings.js
var I = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
function L(n, r, i) {
	if (!n) return;
	let a = /* @__PURE__ */ new Set(), o = new Map(r.map((e) => [e.id, e])), s = new Map(r.map((e) => [e.id, new Set(e.rules.flatMap((e) => e.pivotRuleIds || []))]));
	for (let r of n.tables) {
		if (r.owner == null) continue;
		let n = o.get(r.owner), c = i.get(n?.name), l = e(r.xml), u = t(l, "conditionalFormats", I), d = u[0], f = t(d, "conditionalFormat", I), p = /* @__PURE__ */ new Set();
		if (u.length > 1 || f.length > 65536 || d?.hasAttribute("count") && (!/^\+?\d+$/.test(d.getAttribute("count").trim()) || Number(d.getAttribute("count")) !== f.length)) throw Error("Invalid pivot conditional collection");
		r.conditionalRules = f.map((e) => {
			let t = Number(e.getAttribute("priority")), n = c?.get(t);
			if (!/^\+?\d+$/.test(e.getAttribute("priority")?.trim() || "") || p.has(t) || !Number.isInteger(t) || t <= 0 || t > 4294967295 || !n || !s.get(r.owner)?.has(n)) throw Error("Missing pivot conditional worksheet rule");
			return p.add(t), a.add(n), {
				priority: t,
				id: n
			};
		});
	}
	for (let e of r) for (let t of e.rules) {
		let e = t.pivotRuleIds?.filter((e) => a.has(e));
		e?.length ? t.pivotRuleIds = e : delete t.pivotRuleIds;
	}
}
function R(e, r, i) {
	if (!r.conditionalRules) return;
	let a = t(e, "conditionalFormats", I)[0];
	if (!a) return;
	let o = new Map(r.conditionalRules.map((e) => [e.priority, e.id])), s = [], c = /* @__PURE__ */ new Map();
	for (let e of t(a, "conditionalFormat", I)) {
		let t = o.get(Number(e.getAttribute("priority")));
		if (!t) throw Error("Missing pivot conditional rule identity");
		let r = [...i?.get(t) || []];
		if (i?.has(t) && !r.length) throw Error("Pivot conditional worksheet rule has no native representation");
		for (let t of r) {
			let r = e.cloneNode(!0);
			r.setAttribute("priority", String(t));
			let i = n(r);
			if (c.has(t)) {
				if (c.get(t) !== i) throw Error("Ambiguous exported pivot conditional rule");
				continue;
			}
			c.set(t, i), s.push(r);
		}
		a.removeChild(e);
	}
	for (let e of s) a.appendChild(e);
	s.length ? a.setAttribute("count", String(s.length)) : e.removeChild(a);
}
function z(e, t) {
	let n = { ...e };
	delete n.pivotRuleIds, delete n.pivot;
	let r = [...new Set((e.pivotRuleIds || []).flatMap((e) => t?.get(e) || []))];
	return r.length && (n.pivotRuleIds = r, n.pivot = !0), n;
}
function B(e) {
	let t = /* @__PURE__ */ new Map();
	for (let [n, r] of e) for (let e = 0; e < (n.conditionalRules?.length || 0); e++) {
		let i = n.conditionalRules[e].id;
		t.has(i) || t.set(i, []), t.get(i).push(r.conditionalRules[e].id);
	}
	return t;
}
function V(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e?.tables || []) {
		t.has(n.owner) || t.set(n.owner, /* @__PURE__ */ new Set());
		for (let e of n.conditionalRules || []) t.get(n.owner).add(e.id);
	}
	return t;
}
function H(e, t) {
	return {
		...e,
		rules: e.rules.map((n) => {
			if (!n.pivotRuleIds?.length) return n;
			let r = n.pivotRuleIds.filter((n) => t.get(e.id)?.has(n));
			if (r.length === n.pivotRuleIds.length) return n;
			let i = { ...n };
			return r.length ? i.pivotRuleIds = r : (delete i.pivotRuleIds, delete i.pivot), i;
		})
	};
}
//#endregion
//#region src/core/native-pivots.js
var U = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
function W(a, s, c, l = () => !1) {
	if (!a) return a;
	let u = !1, d = a.caches.map((a) => {
		if (a.sourceWorkbook != null) return a;
		let d = e(a.xml), f = t(t(d, "cacheSource", U)[0], "worksheetSource", U)[0];
		if (!f || f.hasAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id")) return a;
		let p = i(f.getAttribute("name"));
		return !p || o(p) !== o(s) || l(p, i(f.getAttribute("sheet")) || null) ? a : (f.setAttribute("name", r(c)), u = !0, {
			...a,
			xml: n(d)
		});
	});
	return u ? {
		...a,
		caches: d
	} : a;
}
function G(n, r, i) {
	let a = e(n);
	if (a.namespaceURI !== U || a.localName !== r) throw Error("Invalid pivot range metadata");
	for (let e of i) {
		let n = t(a, e, U);
		if (n.length > 1) throw Error("Ambiguous pivot range metadata");
		if (a = n[0], !a) return "";
	}
	return a.getAttribute("ref") || "";
}
function K(e) {
	if (!e || e.version !== 1 || !Array.isArray(e.caches) || !Array.isArray(e.tables) || e.caches.length > 65536 || e.tables.length > 65536) return null;
	let t = 0, n = (e, n = 16777216) => {
		if (typeof e != "string" || e.length > n || (t += e.length) > 268435456) throw Error("Invalid pivot storage");
		return e;
	};
	try {
		let t = e.caches.map((e) => {
			if (e.sourceWorkbook != null && (e.sourceSheetId != null || typeof e.sourceWorkbook != "string" || !e.sourceWorkbook.trim())) throw Error("Invalid external pivot source");
			return {
				key: n(e.key, 8192),
				xml: n(e.xml),
				records: n(e.records || "", 134217728),
				scope: [
					"main",
					"x14",
					"x15"
				].includes(e.scope) ? e.scope : "main",
				...e.sourceWorkbook == null ? {} : { sourceWorkbook: n(e.sourceWorkbook, 32767) },
				sourceSheetId: e.sourceSheetId == null ? null : n(e.sourceSheetId, 8192),
				sourceRef: n(e.sourceRef || (e.sourceSheetId == null ? "" : G(e.xml, "pivotCacheDefinition", ["cacheSource", "worksheetSource"])), 8192)
			};
		}), r = new Set(t.map((e) => e.key));
		if (r.size !== t.length) return null;
		let i = e.tables.map((e) => {
			if (!r.has(e.cache)) throw Error("Missing pivot cache");
			if (e.conditionalRules != null && (!Array.isArray(e.conditionalRules) || e.conditionalRules.length > 65536)) throw Error("Invalid pivot conditional bindings");
			let t = /* @__PURE__ */ new Set();
			return {
				name: n(e.name, 32767),
				cache: e.cache,
				owner: e.owner == null ? null : n(e.owner, 8192),
				ref: n(e.ref || G(e.xml, "pivotTableDefinition", ["location"]), 8192),
				xml: n(e.xml),
				...e.conditionalRules == null ? {} : { conditionalRules: e.conditionalRules.map((e) => {
					if (!Number.isInteger(e.priority) || e.priority < 1 || e.priority > 4294967295 || t.has(e.priority) || !e.id) throw Error("Invalid pivot conditional priority");
					return t.add(e.priority), {
						priority: e.priority,
						id: n(e.id, 8192)
					};
				}) }
			};
		}), a = (e.dxfs || []).map((e) => n(e)), o = (e.styles || []).map((e) => ({
			name: n(e.name, 32767),
			xml: n(e.xml)
		})), s = Object.fromEntries(Object.entries(e.formats || {}).filter(([e, t]) => /^\d+$/.test(e) && typeof t == "string").map(([e, t]) => [e, n(t, 32767)])), c = j(e.slicers, {
			caches: t,
			tables: i
		}, n);
		return {
			version: 1,
			caches: t,
			tables: i,
			dxfs: a,
			styles: o,
			formats: s,
			connections: n(e.connections || ""),
			...c == null ? {} : { slicers: c }
		};
	} catch {
		return null;
	}
}
function q(e, t, n, r, i, a = null) {
	let o = n === "row" ? "r1" : "c1", u = n === "row" ? "r2" : "c2", d = n === "row" ? s : c;
	for (let n of e?.tables || []) {
		if (n.owner !== t) continue;
		let e = l(n.ref || "");
		if (e) {
			if (a) {
				let t = a.before(e[u] + 1) - a.before(e[o]);
				if (t && t !== e[u] - e[o] + 1) return {
					pivot: n,
					range: e,
					reason: "partial"
				};
			} else {
				if (e[o] < r && r <= e[u]) return {
					pivot: n,
					range: e,
					reason: "partial"
				};
				if (r <= e[o] && e[u] + i > d) return {
					pivot: n,
					range: e,
					reason: "bounds"
				};
			}
		}
	}
	return null;
}
function J(e, t, n) {
	if (!e) return e;
	let r = (e) => {
		let t = l(e || "");
		if (!t) return e;
		let r = n(t);
		return r ? a(r) : "#REF!";
	}, i = e.tables.flatMap((e) => {
		if (e.owner !== t || !e.ref) return [e];
		let n = r(e.ref);
		return n === "#REF!" ? [] : [{
			...e,
			ref: n
		}];
	});
	return {
		...e,
		...M(e, i),
		caches: e.caches.map((e) => e.sourceSheetId === t && e.sourceRef ? {
			...e,
			sourceRef: r(e.sourceRef)
		} : e),
		tables: i
	};
}
function Y(e, t, n, r, i) {
	let a = r === "row" ? "r1" : "c1", o = r === "row" ? "r2" : "c2", u = r === "row" ? "c1" : "r1", d = r === "row" ? "c2" : "r2", f = n[a], p = n[o] - f + 1, m = r === "row" ? s : c;
	for (let r of e?.tables || []) {
		if (r.owner !== t) continue;
		let e = l(r.ref || "");
		if (!(!e || e[o] < f || e[d] < n[u] || e[u] > n[d])) {
			if (!(e[u] >= n[u] && e[d] <= n[d]) || !i && e[a] < f || i && e[a] < f + p && !(f <= e[a] && f + p > e[o])) return {
				pivot: r,
				range: e,
				reason: "partial"
			};
			if (!i && e[o] + p > m) return {
				pivot: r,
				range: e,
				reason: "bounds"
			};
		}
	}
	return null;
}
var X = (e, t) => e.r1 <= t.r1 && e.c1 <= t.c1 && e.r2 >= t.r2 && e.c2 >= t.c2, Z = (e, t) => e.r1 <= t.r2 && e.r2 >= t.r1 && e.c1 <= t.c2 && e.c2 >= t.c1;
function te(e, t, n, r, i) {
	for (let a of e?.tables || []) {
		let s = l(a.ref || "");
		if (!s) continue;
		let c = a.owner === t && X(n, s);
		if (c && (n.r2 - n.r1 !== i.r2 - i.r1 || n.c2 - n.c1 !== i.c2 - i.c1)) return {
			pivot: a,
			range: s,
			reason: "move-partial"
		};
		if (c && t !== r && e.tables.some((e) => e.owner === r && o(e.name) === o(a.name))) return {
			pivot: a,
			range: s,
			reason: "name"
		};
		if (a.owner === t && Z(n, s) && !c) return {
			pivot: a,
			range: s,
			reason: "move-partial"
		};
		if (a.owner === r && !c && Z(i, s)) return {
			pivot: a,
			range: s,
			reason: "overlap"
		};
	}
	return null;
}
function ne(e, t, n, r, i) {
	if (!e) return e;
	let o = i.r1 - n.r1, s = i.c1 - n.c1, c = (e, r) => {
		let i = r === t && l(e || "");
		return i && X(n, i) ? a({
			...i,
			r1: i.r1 + o,
			r2: i.r2 + o,
			c1: i.c1 + s,
			c2: i.c2 + s
		}) : null;
	}, u = !1, d = e.tables.map((e) => {
		let t = c(e.ref, e.owner);
		return t ? (u = !0, {
			...e,
			owner: r,
			ref: t
		}) : e;
	}), f = e.caches.map((e) => {
		let t = c(e.sourceRef, e.sourceSheetId);
		return t ? (u = !0, {
			...e,
			sourceSheetId: r,
			sourceRef: t
		}) : e;
	});
	return u ? {
		...e,
		tables: d,
		caches: f,
		...M(e, d, new Map(e.tables.map((e, t) => [e, d[t]])))
	} : e;
}
function re(e, t, n, r = null) {
	let i = [];
	for (let a of e?.tables || []) {
		if (a.owner !== t) continue;
		let e = l(a.ref || "");
		if (!e || !Z(n, e)) continue;
		let o = !r, s = !1;
		for (let t = Math.max(n.r1, e.r1); r && t <= Math.min(n.r2, e.r2) && (r?.(t) ? s = !0 : o = !0, !(o && s)); t++);
		if (o) {
			if (s || !X(n, e)) return {
				removed: [],
				conflict: {
					pivot: a,
					range: e,
					reason: "clear-partial"
				}
			};
			i.push(a);
		}
	}
	return {
		removed: i,
		conflict: null
	};
}
function Q(e, t, n) {
	if (typeof e != "string") return null;
	let r = e.length, i = String(n).split("!").length;
	for (let t = 0; t < i; t++) if (r = e.lastIndexOf("!", r - 1), r < 0) return null;
	if (o(e.slice(r + 1)) !== o(n)) return null;
	let a = e.slice(0, r), s = a.startsWith("'") && a.endsWith("'"), c = s ? a.slice(1, -1).replace(/''/g, "'") : a, l = c.startsWith("[") ? c.lastIndexOf("]") : -1;
	if (c.startsWith("[") && l < 0) return null;
	let u = l < 0 ? "" : c.slice(0, l + 1);
	return o(c.slice(l + 1)) === o(t) ? {
		prefix: u,
		quoted: s,
		suffix: e.slice(r)
	} : null;
}
function ie(e, t, n, r) {
	if (!e.pivotSource || e.pivotSource.standalone) return e;
	for (let i of t) {
		let t = Q(e.pivotSource.name, n, i.name);
		if (!t) continue;
		let a = `${t.prefix}${r}`, o = t.quoted ? "'" + a.replace(/'/g, "''") + "'" : a;
		return {
			...e,
			pivotSource: {
				...e.pivotSource,
				name: `${o}${t.suffix}`
			}
		};
	}
	return e;
}
function ae(e, t, n, r) {
	if (!e) return {
		pivots: e,
		charts: r
	};
	let i = (e, t) => {
		if (!e.pivotSource?.standalone || t.owner != null) return null;
		let n = e.pivotSource.name, r = n.startsWith("'") && n.endsWith("'"), i = r ? n.slice(1, -1).replace(/''/g, "'") : n, a = i.startsWith("[") ? i.lastIndexOf("]") : -1;
		return i.startsWith("[") && a < 0 || o(i.slice(a + 1)) !== o(t.name) ? null : {
			prefix: i.slice(0, a + 1),
			quoted: r
		};
	}, a = new Set(e.tables.filter((e) => e.owner === t.id));
	for (let t of r) if (t.pivotSource?.standalone) {
		let n = e.tables.filter((e) => i(t, e));
		if (n.length > 1) throw Error("Ambiguous standalone PivotChart source");
		n.length && a.add(n[0]);
	}
	if (!a.size) return {
		pivots: e,
		charts: r
	};
	let s = $(e, [...a].map((e) => ({
		pivot: e,
		owner: e.owner == null ? null : n.id,
		ref: e.ref
	}))), c = r.map((e) => {
		if (!e.pivotSource) return e;
		for (let [r, a] of s) {
			let o = e.pivotSource.standalone ? i(e, r) : r.owner === t.id && Q(e.pivotSource.name, t.name, r.name);
			if (!o) continue;
			let s = e.pivotSource.standalone ? `${o.prefix}${a.name}` : `${o.prefix}${n.name}`, c = o.quoted ? "'" + s.replace(/'/g, "''") + "'" : s;
			return {
				...e,
				pivotSource: {
					...e.pivotSource,
					name: c + (e.pivotSource.standalone ? "" : `!${a.name}`)
				}
			};
		}
		return e;
	}), l = {
		...e,
		tables: [...e.tables, ...s.values()],
		...N(e, s)
	};
	if (!K(l)) throw Error("Copied native pivots exceed storage limits");
	if (c.some((e) => e.pivotSource?.name.length > 32767)) throw Error("Copied PivotChart identity exceeds storage limit");
	let u = B(s);
	return n.rules = n.rules.map((e) => z(e, u)), {
		pivots: l,
		charts: c
	};
}
function $(t, r) {
	if (t.tables.length + r.length > 65536) throw Error("Native PivotTable count limit exceeded");
	let i = new Set(t.tables.map((e) => o(e.name))), a = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
	for (let { pivot: t, owner: c, ref: l } of r) {
		let r = o(t.name), u, d = s.get(r) || 2;
		do {
			let e = `_${d++}`;
			u = t.name.slice(0, 32767 - e.length).replace(/[\uD800-\uDBFF]$/, "") + e;
		} while (i.has(o(u)));
		s.set(r, d), i.add(o(u));
		let f = e(t.xml);
		if (f.namespaceURI !== U || f.localName !== "pivotTableDefinition") throw Error("Invalid native pivot definition");
		f.setAttribute("name", u);
		let p = "http://schemas.microsoft.com/office/spreadsheetml/2014/revision";
		f.hasAttributeNS(p, "uid") && f.setAttributeNS(p, f.getAttributeNodeNS(p, "uid").name, `{${crypto.randomUUID().toUpperCase()}}`), a.set(t, {
			...t,
			name: u,
			owner: c,
			ref: l,
			...t.conditionalRules ? { conditionalRules: t.conditionalRules.map((e) => ({
				...e,
				id: crypto.randomUUID()
			})) } : {},
			xml: n(f)
		});
	}
	return a;
}
//#endregion
export { P as C, x as D, w as E, j as S, S as T, V as _, K as a, M as b, re as c, W as d, ie as f, H as g, z as h, ne as i, q as l, B as m, ae as n, Y as o, L as p, J as r, Q as s, $ as t, te as u, R as v, D as w, F as x, ee as y };
