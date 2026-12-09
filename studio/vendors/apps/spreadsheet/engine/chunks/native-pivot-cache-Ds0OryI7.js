import { I as e, P as t, tt as n } from "./tables-DrY4hmEu.js";
//#region src/core/native-pivot-cache.js
var r = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", i = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", a = (e, n, i = r) => t(e, n, i), o = (e) => Array.from(e?.childNodes || []).filter((e) => e.nodeType === 1), s = (e) => {
	throw Error(`Invalid pivot cache: ${e}`);
}, c = (e, t) => {
	let n = a(e, t);
	return n.length > 1 && s(`duplicate ${t}`), n[0];
};
function l(e, t, n = null) {
	if (!e?.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim(), i = Number(r);
	return (!/^\+?\d+$/.test(r) || !Number.isSafeInteger(i) || i > 4294967295) && s(t), i;
}
function u(e, t, n) {
	if (!e.hasAttribute(t)) return n;
	let r = e.getAttribute(t).trim();
	return [
		"true",
		"false",
		"0",
		"1"
	].includes(r) || s(t), r === "true" || r === "1";
}
function d(e, t) {
	let n = a(e, t);
	return l(e, "count", n.length) !== n.length && s(`${t} count`), n;
}
function f(e) {
	e.namespaceURI !== r && s("value namespace");
	let t = e.localName, i = e.getAttribute("v");
	if (t === "m") return {
		type: "blank",
		value: null
	};
	if (e.hasAttribute("v") || s("missing value"), t === "s") return {
		type: "string",
		value: n(i)
	};
	if (t === "e") return {
		type: "error",
		value: i
	};
	if (t === "d") return {
		type: "date",
		value: i
	};
	if (t === "n" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(i.trim()) && Number.isFinite(Number(i))) return {
		type: "number",
		value: Number(i)
	};
	if (t === "b" && [
		"0",
		"1",
		"false",
		"true"
	].includes(i.trim())) return {
		type: "boolean",
		value: ["1", "true"].includes(i.trim())
	};
	s("unsupported value");
}
function p(t, { maxCells: p = 1e6, includeRecords: m = !0 } = {}) {
	(!Number.isSafeInteger(p) || p < 0) && s("cell limit"), (typeof t?.xml != "string" || t.xml.length > 16777216 || typeof (t.records ?? "") != "string" || (t.records?.length || 0) > 134217728) && s("metadata size");
	let h = e(t.xml);
	(h.namespaceURI !== r || h.localName !== "pivotCacheDefinition") && s("definition root");
	let g = 0, _ = (e) => {
		g += e, g > p && s("cell limit exceeded");
	}, v = d(c(h, "cacheFields"), "cacheField").map((e) => {
		_(1);
		let t = c(e, "sharedItems"), r = o(t);
		return l(t, "count", r.length) !== r.length && s("shared item count"), _(r.length), {
			name: n(e.getAttribute("name")),
			databaseField: u(e, "databaseField", !0),
			serverField: u(e, "serverField", !1),
			...e.hasAttribute("numFmtId") ? { numFmtId: l(e, "numFmtId") } : {},
			items: r.map((e) => ({
				...f(e),
				...e.hasAttribute("c") ? { caption: n(e.getAttribute("c")) } : {}
			})),
			unused: r.map((e) => u(e, "u", !1))
		};
	}), y = v.flatMap((e, t) => e.databaseField ? [t] : []), b = a(c(h, "extLst"), "ext").flatMap((e) => a(e, "pivotCacheDefinition", i));
	b.length > 1 && s("duplicate extended cache identity");
	let x = b.length ? l(b[0], "pivotCacheId") : null, S = null;
	if (m && t.records) {
		let n = e(t.records);
		(n.namespaceURI !== r || n.localName !== "pivotCacheRecords") && s("records root");
		let i = d(n, "r");
		l(h, "recordCount", i.length) !== i.length && s("record count"), _(i.length * Math.max(1, y.length)), S = i.map((e) => {
			let t = o(e);
			return t.length !== y.length && s("record width"), t.map((e, t) => {
				if (e.namespaceURI === r && e.localName === "x") {
					let n = l(e, "v"), r = v[y[t]].items;
					return (n == null || n >= r.length) && s("shared item index"), {
						...r[n],
						index: n
					};
				}
				return f(e);
			});
		});
	}
	return {
		fields: v,
		recordFields: y,
		records: S,
		slicerCacheId: x
	};
}
//#endregion
export { p as n, f as t };
