import { I as e, Ot as t, P as n, R as r, tt as i } from "./tables-DrY4hmEu.js";
import { g as a, u as o } from "./refs-C5vhAR3V.js";
import { t as s } from "./native-pivot-cache-Ds0OryI7.js";
//#region src/core/data-model-bindings.js
var c = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", l = "http://schemas.microsoft.com/office/spreadsheetml/2010/11/main", u = (e) => {
	throw Error(`Cannot transfer Data Model: ${e}`);
};
function d(e) {
	let t = String(e ?? "").replace(/^[\t\n\r ]+|[\t\n\r ]+$/g, ""), n = Number(t);
	return /^[+-]?\d+$/.test(t) && Number.isInteger(n) && n >= 0 && n <= 4294967295 ? n === 0 ? 0 : n : null;
}
function f(t) {
	let r = e(t.connectionsXml), o = e(t.modelXml);
	(r.localName !== "connections" || r.namespaceURI !== c || o.localName !== "dataModel" || o.namespaceURI !== l) && u("invalid model bindings");
	let s = n(r, "connection", c), f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map();
	for (let e of s) {
		let t = a(i(e.getAttribute("name"))), n = d(e.getAttribute("id"));
		p.has(t) || p.set(t, []), p.get(t).push(e), m.set(n, (m.get(n) || 0) + 1);
	}
	for (let e of s) if (Array.from(e.getElementsByTagNameNS(l, "connection")).some((e) => ["1", "true"].includes(e.getAttribute("model")))) {
		let t = d(e.getAttribute("id"));
		(t == null || m.get(t) !== 1) && u("missing or ambiguous model connection ID"), f.add(t);
	}
	let h = /* @__PURE__ */ new Map();
	for (let e of Array.from(o.getElementsByTagNameNS(l, "modelTable"))) {
		let t = i(e.getAttribute("connection")), n = p.get(a(t)) || [];
		n.length !== 1 && u("missing or ambiguous model connection");
		let r = n[0];
		if (h.has(r)) continue;
		let o = Array.from(r.getElementsByTagNameNS(l, "rangePr"));
		(r.getAttribute("type") !== "102" || o.length !== 1) && u("unsupported model source connection"), h.set(r, o[0]);
	}
	return {
		root: r,
		binding: o,
		connections: s,
		connectionIds: f,
		linked: h
	};
}
//#endregion
//#region src/core/native-pivot-layout.js
var p = /* @__PURE__ */ t({
	nativePivotModelContext: () => E,
	nativePivotValueContexts: () => w,
	pivotUniqueName: () => T,
	readNativePivotLayout: () => C
}), m = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", h = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", g = (e, t) => n(e, t, h), _ = (e, t) => g(e, t)[0], v = (e) => Array.from(e?.childNodes || []).filter((e) => e.nodeType === 1 && e.namespaceURI === h), y = (e, t, n = !1) => {
	if (!e?.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim();
	if (![
		"0",
		"1",
		"false",
		"true"
	].includes(r)) throw Error(`Invalid pivot ${t}`);
	return r === "1" || r === "true";
};
function b(e, t, n = null, r = 0) {
	if (!e?.hasAttribute(t)) return n;
	let i = e.getAttribute(t);
	if (!/^-?\d+$/.test(i) || !Number.isSafeInteger(Number(i)) || Number(i) < r) throw Error(`Invalid pivot ${t}`);
	return Number(i);
}
function x(e, t) {
	let n = g(e, t), r = b(e, "count");
	if (r != null && r !== n.length) throw Error("Inconsistent pivot collection count");
	return n;
}
function S(e) {
	let t = g(e, "autoSortScope");
	if (t.length > 1) throw Error("Duplicate pivot automatic sorting scope");
	return t.length ? r(t[0]) : null;
}
function C(t, n) {
	let r = e(t.xml), a = e(n.xml);
	if (r.namespaceURI !== h || r.localName !== "pivotTableDefinition" || a.namespaceURI !== h || a.localName !== "pivotCacheDefinition") throw Error("Invalid native pivot definition");
	let c = _(r, "location"), l = o(t.ref || c?.getAttribute("ref") || "");
	if (!l || !["cell", "range"].includes(l.kind)) throw Error("Invalid pivot location");
	let u = x(_(a, "cacheFields"), "cacheField").map((e) => {
		let t = _(e, "sharedItems"), n = v(t).map((e) => ({
			...s(e),
			...e.hasAttribute("c") ? { caption: i(e.getAttribute("c")) } : {}
		})), r = b(t, "count");
		if (r != null && r !== n.length) throw Error("Inconsistent pivot shared item count");
		return {
			name: i(e.getAttribute("name")),
			...e.hasAttribute("caption") ? { caption: i(e.getAttribute("caption")) } : {},
			hierarchy: b(e, "hierarchy", 0),
			level: b(e, "level", 0),
			items: n
		};
	}), d = x(_(r, "pivotFields"), "pivotField").map((e) => ({
		axis: e.getAttribute("axis"),
		caption: e.hasAttribute("name") ? i(e.getAttribute("name")) : null,
		subtotalCaption: e.hasAttribute("subtotalCaption") ? i(e.getAttribute("subtotalCaption")) : null,
		numFmtId: b(e, "numFmtId"),
		fillDownLabels: y(e.getElementsByTagNameNS(m, "pivotField")[0], "fillDownLabels"),
		multipleItemSelectionAllowed: y(e, "multipleItemSelectionAllowed"),
		autoShow: y(e, "autoShow"),
		compact: y(e, "compact", !0),
		outline: y(e, "outline", !0),
		subtotalTop: y(e, "subtotalTop", !0),
		defaultSubtotal: y(e, "defaultSubtotal", !0),
		insertBlankRow: y(e, "insertBlankRow"),
		showAll: y(e, "showAll", !0),
		sortType: e.getAttribute("sortType") || "manual",
		autoSort: !!_(e, "autoSortScope"),
		sortScope: S(e),
		subtotals: [
			["sum", "sumSubtotal"],
			["countA", "countASubtotal"],
			["avg", "avgSubtotal"],
			["max", "maxSubtotal"],
			["min", "minSubtotal"],
			["product", "productSubtotal"],
			["count", "countSubtotal"],
			["stdDev", "stdDevSubtotal"],
			["stdDevP", "stdDevPSubtotal"],
			["var", "varSubtotal"],
			["varP", "varPSubtotal"]
		].filter(([, t]) => y(e, t)).map(([e]) => e),
		items: x(_(e, "items"), "item").map((e) => ({
			...e.hasAttribute("n") ? { caption: i(e.getAttribute("n")) } : {},
			type: e.getAttribute("t") || "data",
			index: b(e, "x"),
			hidden: y(e, "h"),
			details: y(e, "sd", !0),
			drillAcross: y(e, "e", !0),
			...e.hasAttribute("s") ? { selected: y(e, "s") } : {}
		}))
	}));
	if (d.length !== u.length) throw Error("Inconsistent pivot field count");
	let f = x(_(r, "dataFields"), "dataField").map((e) => {
		let t = b(e, "fld");
		if (t == null || !u[t]) throw Error("Invalid pivot data field");
		return {
			field: t,
			numFmtId: b(e, "numFmtId"),
			caption: e.hasAttribute("name") ? i(e.getAttribute("name")) : null,
			subtotal: e.getAttribute("subtotal") || "sum",
			showDataAs: e.getAttribute("showDataAs") || "normal",
			baseField: b(e, "baseField", -1, -1),
			baseItem: b(e, "baseItem")
		};
	}), p = x(_(a, "cacheHierarchies"), "cacheHierarchy").map((e) => ({
		name: e.getAttribute("uniqueName"),
		table: e.getAttribute("dimensionUniqueName"),
		measureGroup: e.getAttribute("measureGroup"),
		attribute: y(e, "attribute"),
		measure: y(e, "measure"),
		...e.hasAttribute("defaultMemberUniqueName") ? { defaultMember: e.getAttribute("defaultMemberUniqueName") } : {},
		...e.hasAttribute("allUniqueName") ? { allMember: e.getAttribute("allUniqueName") } : {},
		..._(e, "fieldsUsage") ? { fieldsUsage: x(_(e, "fieldsUsage"), "fieldUsage").map((e) => b(e, "x", null, -1)) } : {},
		..._(e, "groupLevels") ? { grouped: !0 } : {}
	})), C = x(_(r, "pivotHierarchies"), "pivotHierarchy").map((e) => ({
		includeNewItems: y(e, "includeNewItemsInFilter"),
		hasMemberFilters: g(e, "members").length > 0
	})), w = (e) => {
		let t = x(_(r, `${e}Fields`), "field").map((e) => {
			let t = b(e, "x", null, -2);
			if (t !== -2 && (t == null || !d[t])) throw Error("Invalid pivot axis field");
			return t;
		}), n = [], i = x(_(r, `${e}Items`), "i").map((e) => {
			let r = b(e, "r", 0), i = e.getAttribute("t") || "data", a = b(e, "i", 0);
			if (r > n.length || r > t.length) throw Error("Invalid repeated pivot prefix");
			let o = [...n.slice(0, r), ...g(e, "x").map((e) => b(e, "v", 0))];
			if (o.length > Math.max(1, t.length)) throw Error("Too many pivot axis items");
			return n = o, {
				type: i,
				measure: a,
				members: i === "grand" || i === "blank" ? [] : o.flatMap((e, n) => {
					let r = t[n];
					if (r == null || r === -2) return [];
					let i = d[r].items[e];
					if (!i) throw Error("Invalid pivot field item index");
					if (i.type !== "data") return [{
						field: r,
						type: "subtotal",
						aggregation: i.type
					}];
					let a = u[r].items[i.index];
					if (!a || i.index == null) throw Error("Invalid pivot shared item index");
					return [{
						field: r,
						item: e,
						index: i.index,
						...a
					}];
				})
			};
		});
		return {
			fields: t,
			items: i.length || t.length ? i : [{
				type: "data",
				measure: 0,
				members: []
			}]
		};
	}, T = _(a, "cacheSource"), E = x(_(r, "pageFields"), "pageField").map((e) => {
		let t = b(e, "fld"), n = b(e, "item");
		if (t == null || !d[t]) throw Error("Invalid pivot page field");
		return {
			field: t,
			item: n
		};
	});
	return {
		name: t.name,
		owner: t.owner,
		range: l,
		firstHeaderRow: b(c, "firstHeaderRow", 0),
		showHeaders: y(r, "showHeaders", !0),
		rowGrandTotals: y(r, "rowGrandTotals", !0),
		colGrandTotals: y(r, "colGrandTotals", !0),
		showEmptyRow: y(r, "showEmptyRow"),
		showEmptyCol: y(r, "showEmptyCol"),
		visualTotals: y(r, "visualTotals", !0),
		firstDataRow: b(c, "firstDataRow", 0),
		firstDataCol: b(c, "firstDataCol", 0),
		sourceType: T?.getAttribute("type"),
		indent: b(r, "indent", 1),
		mergeItem: y(r, "mergeItem"),
		preserveFormatting: y(r, "preserveFormatting", !0),
		grandTotalCaption: r.hasAttribute("grandTotalCaption") ? i(r.getAttribute("grandTotalCaption")) : null,
		rowHeaderCaption: r.hasAttribute("rowHeaderCaption") ? i(r.getAttribute("rowHeaderCaption")) : null,
		hasCalculatedItems: g(_(a, "calculatedItems"), "calculatedItem").length > 0,
		subtotalHiddenItems: y(r, "subtotalHiddenItems"),
		pageFields: E,
		hasAdvancedFilters: g(_(r, "filters"), "filter").length > 0,
		showMissing: y(r, "showMissing", !0),
		missingCaption: i(r.getAttribute("missingCaption")) || "",
		showError: y(r, "showError"),
		errorCaption: i(r.getAttribute("errorCaption")) || "",
		connectionId: T?.getAttribute("connectionId") ?? "0",
		fields: d,
		cacheFields: u,
		measures: f,
		hierarchies: p,
		...C.length ? { olapHierarchies: C } : {},
		rows: w("row"),
		columns: w("col")
	};
}
function* w(e, { maxCells: t = 1048576 } = {}) {
	let n = e.rows, r = e.columns, i = n.fields.includes(-2), a = r.fields.includes(-2);
	if (!Number.isSafeInteger(t) || t < 0 || n.items.length * r.items.length > t) throw Error("Pivot context limit exceeded");
	if (i && a || e.measures.length > 1 && !i && !a) throw Error("Ambiguous pivot measure axis");
	if (e.measures.length) {
		if (e.range.r1 + e.firstDataRow + n.items.length - 1 > e.range.r2 || e.range.c1 + e.firstDataCol + r.items.length - 1 > e.range.c2) throw Error("Pivot items exceed report location");
		for (let [t, o] of n.items.entries()) for (let [n, s] of r.items.entries()) {
			if (o.type === "blank" || s.type === "blank") continue;
			let r = e.measures[i ? o.measure : a ? s.measure : 0];
			if (!r) throw Error("Invalid pivot measure index");
			yield {
				r: e.range.r1 + e.firstDataRow + t,
				c: e.range.c1 + e.firstDataCol + n,
				rowType: o.type,
				columnType: s.type,
				measure: r,
				members: [...o.members, ...s.members]
			};
		}
	}
}
function T(e) {
	if (typeof e != "string") throw Error("Invalid pivot unique name");
	let t = [], n = 0;
	for (; n < e.length;) {
		if (e[n++] !== "[") throw Error("Unsupported pivot unique name");
		let r = "", i = !1;
		for (; n < e.length;) {
			let t = e[n++];
			if (t !== "]") {
				r += t;
				continue;
			}
			if (e[n] === "]") {
				r += "]", n++;
				continue;
			}
			i = !0;
			break;
		}
		if (!i || !r || (t.push(r), n < e.length && (e[n++] !== "." || n === e.length))) throw Error("Invalid pivot unique name");
	}
	if (!t.length) throw Error("Invalid pivot unique name");
	return t;
}
function E(e, t, n) {
	let r = (e) => String(e).normalize("NFC").toUpperCase(), i = (e, t) => {
		if (e.length !== 1) throw Error(`Missing or ambiguous pivot ${t}`);
		return e[0];
	}, a = d(e.connectionId);
	if (a === null) throw Error("Invalid pivot connection ID");
	let o = i(n.bindings.connections.filter((e) => d(e.id) === a), "connection");
	if (e.sourceType !== "external" || !o.model) throw Error("Pivot source is not the workbook Data Model");
	let s = e.hierarchies[e.cacheFields[t.measure.field].hierarchy];
	if (!s?.measure || !s.measureGroup) throw Error("Missing pivot measure hierarchy");
	let c = T(s.name);
	if (c.length !== 2 || r(c[0]) !== "MEASURES") throw Error("Unsupported pivot measure identity");
	let l = i(n.tables.filter((e) => r(e.id) === r(s.measureGroup)), "measure table"), u = i(n.scripts.flatMap((e) => e.commands.flatMap((e) => e.measures)).filter((e) => r(e.name) === r(c[1]) && [r(l.id), r(l.name)].includes(r(e.table))), "measure declaration"), f = t.members.filter((e) => [
		"string",
		"number",
		"boolean",
		"blank",
		"date",
		"error"
	].includes(e.type)).map((t) => {
		let a = e.cacheFields[t.field], o = e.hierarchies[a.hierarchy];
		if (!o?.attribute || o.measure) throw Error("Unsupported pivot member hierarchy");
		let s = T(o.name), c = T(o.table);
		if (s.length !== 2 || c.length !== 1 || r(s[0]) !== r(c[0])) throw Error("Unsupported pivot attribute identity");
		let l = i(n.tables.filter((e) => r(e.id) === r(s[0]) || r(e.name) === r(s[0])), "member table"), u = i(l.columns.filter((e) => r(e.id) === r(s[1]) || r(e.name) === r(s[1])), "member column");
		return {
			table: l.id,
			column: u.name,
			type: t.type,
			value: t.value
		};
	});
	return {
		table: l.id,
		measure: u.name,
		expression: u.expression,
		filters: f,
		rowType: t.rowType,
		columnType: t.columnType,
		subtotal: t.measure.subtotal,
		showDataAs: t.measure.showDataAs
	};
}
//#endregion
export { f as a, C as i, w as n, d as o, p as r, E as t };
