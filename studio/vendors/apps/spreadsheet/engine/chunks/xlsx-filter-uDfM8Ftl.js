import "./refs-C5vhAR3V.js";
//#region src/core/sheet-selection.js
var e = (e) => e && Number.isInteger(e.r) && e.r >= 0 && e.r <= 1048575 && Number.isInteger(e.c) && e.c >= 0 && e.c <= 16383, t = (e, t) => t.r >= e.r1 && t.r <= e.r2 && t.c >= e.c1 && t.c <= e.c2, n = (t) => e(t) ? {
	r: t.r,
	c: t.c
} : null;
function r(n) {
	if (!n || !Array.isArray(n.ranges)) return null;
	let r = n.ranges.filter((t) => t && e({
		r: t.r1,
		c: t.c1
	}) && e({
		r: t.r2,
		c: t.c2
	}) && t.r1 <= t.r2 && t.c1 <= t.c2).map(({ r1: e, c1: t, r2: n, c2: r }) => ({
		r1: e,
		c1: t,
		r2: n,
		c2: r
	}));
	if (!r.length) return null;
	let i = e(n.active) ? {
		r: n.active.r,
		c: n.active.c
	} : {
		r: r[0].r1,
		c: r[0].c1
	}, a = Number.isInteger(n.activeRange) && r[n.activeRange] && t(r[n.activeRange], i) ? n.activeRange : r.findIndex((e) => t(e, i));
	return a < 0 && (a = 0, i = {
		r: r[0].r1,
		c: r[0].c1
	}), {
		active: i,
		ranges: r,
		activeRange: a
	};
}
//#endregion
//#region src/core/xlsx-filter.js
var i = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: "\"",
	apos: "'"
}, a = (e) => String(e).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (e, t) => {
	if (t[0] !== "#") return i[t.toLowerCase()] ?? e;
	let n = /^#x/i.test(t), r = parseInt(t.slice(n ? 2 : 1), n ? 16 : 10);
	return r > 0 && r <= 1114111 ? String.fromCodePoint(r) : e;
}), o = (e, t) => {
	let n = e?.match(RegExp(`\\s${t}="([^"]*)"`));
	return n ? a(n[1]) : null;
}, s = (e) => String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/[\t\n\r]/g, (e) => `&#${e.charCodeAt(0)};`), c = /<(?:\w+:)?filterColumn\b([^<>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?filterColumn>)/g, l = /<(?:\w+:)?(\w+)\b([^<>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?\1>)/, u = /<(?:\w+:)?(\w+)\b([^<>]*?)\/?>/g, d = {
	equal: "eq",
	notEqual: "neq",
	greaterThan: "gt",
	greaterThanOrEqual: "gte",
	lessThan: "lt",
	lessThanOrEqual: "lte"
}, f = (e) => /^\s*[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?\s*$/.test(e) && Number.isFinite(Number(e));
function p(e, t) {
	let n = !1, r = !1, i = "";
	for (let t = 0; t < e.length; t++) {
		let a = e[t];
		if (a === "~" && t + 1 < e.length) {
			i += e[++t];
			continue;
		}
		if (a === "*") {
			if (!i && !n) {
				n = !0;
				continue;
			}
			if (t === e.length - 1) {
				r = !0;
				continue;
			}
			return null;
		}
		if (a === "?") return null;
		i += a;
	}
	return i ? n && r ? {
		op: t ? "notContains" : "contains",
		value: i
	} : t ? n || r ? null : {
		op: "neq",
		value: i
	} : n ? {
		op: "endsWith",
		value: i
	} : r ? {
		op: "beginsWith",
		value: i
	} : {
		op: "eq",
		value: i
	} : null;
}
function m(e, t) {
	let n = [...e.matchAll(u)].filter((e) => e[1] === "customFilter").map((e) => ({
		op: o(e[0], "operator") || "equal",
		val: o(e[0], "val") ?? ""
	}));
	if (!n.length || n.length > 2) return null;
	if (n.length === 2) {
		let e = {
			greaterThanOrEqual: "value",
			lessThanOrEqual: "value2"
		};
		if (!t || !n.every((t) => e[t.op] && f(t.val)) || n[0].op === n[1].op) return null;
		let r = { op: "between" };
		for (let t of n) r[e[t.op]] = Number(t.val);
		return r;
	}
	let [{ op: r, val: i }] = n;
	if (!Object.hasOwn(d, r)) return null;
	let a = d[r];
	return a === "neq" && i === " " ? { op: "notEmpty" } : a === "eq" || a === "neq" ? f(i) && String(Number(i)) === i.trim() ? {
		op: a,
		value: Number(i)
	} : p(i, a === "neq") : f(i) ? {
		op: a,
		value: Number(i)
	} : null;
}
function h(e, t) {
	let n = {};
	for (let [, r, i = ""] of String(e).matchAll(c)) {
		let e = Number(o(`<c ${r}>`, "colId"));
		if (!Number.isInteger(e) || e < 0 || t.c1 + e > t.c2) return null;
		let a = i.match(l);
		if (!a) continue;
		let [, s, c, d = ""] = a, f = null;
		if (s === "filters") {
			let e = [...d.matchAll(u)];
			if (e.some((e) => e[1] !== "filter")) return null;
			let t = e.map((e) => o(e[0], "val") ?? "");
			["1", "true"].includes(o(`<f ${c}>`, "blank") ?? "") && t.push(""), f = {
				values: t,
				caseSensitive: !1
			};
		} else s === "customFilters" && (f = m(d, ["1", "true"].includes(o(`<f ${c}>`, "and") ?? "")));
		if (!f) return null;
		n[t.c1 + e] = f;
	}
	return n;
}
function g(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let [, r] of String(e || "").replace(/<!--[\s\S]*?-->/g, "").matchAll(c)) {
		let e = `<c ${r}>`, i = o(e, "colId");
		if (i == null || !/^\d+$/.test(i)) continue;
		let a = t.c1 + Number(i);
		a > t.c2 || (["1", "true"].includes(o(e, "hiddenButton")) || ["0", "false"].includes(o(e, "showButton"))) && n.add(a);
	}
	return n.size === t.c2 - t.c1 + 1 ? { showButtons: !1 } : n.size ? { hiddenButtons: [...n].sort((e, t) => e - t) } : {};
}
var _ = (e) => String(e).replace(/[~*?]/g, (e) => `~${e}`);
function v(e, t = null) {
	let n = e?.range;
	if (!n) return "";
	let r = [], i = (e, t) => `<customFilters${t ? " and=\"1\"" : ""}>${e.map(([e, t]) => `<customFilter operator="${e}" val="${s(t)}"/>`).join("")}</customFilters>`, a = (e) => typeof e == "number" || typeof e == "string" && e.trim() ? Number(e) : NaN, o = new Set(Object.keys(e.criteria || {})), c = new Set(e.hiddenButtons || []);
	for (let e of c) Number.isInteger(e) && o.add(String(e));
	if (e.showButtons === !1) for (let e = n.c1; e <= n.c2; e++) o.add(String(e));
	for (let l of o) {
		let o = e.criteria?.[l] || {}, u = Number(l) - n.c1;
		if (!Number.isInteger(u) || u < 0 || u > n.c2 - n.c1 || !o) continue;
		let d = null;
		if (Array.isArray(o.values)) {
			let e = o.values.filter((e) => e !== ""), n = e.length ? t?.(Number(l)) : null, r = e.flatMap((e) => {
				let t = n?.get(e);
				return t?.length ? t.map(String) : [String(e)];
			});
			d = `<filters${e.length < o.values.length ? " blank=\"1\"" : ""}>${r.map((e) => `<filter val="${s(e)}"/>`).join("")}</filters>`;
		} else if (o.op === "empty") d = "<filters blank=\"1\"/>";
		else if (o.op === "notEmpty") d = i([["notEqual", " "]]);
		else if (o.op === "eq" || o.op === "neq") {
			let e = typeof o.value == "number" ? String(o.value) : _(o.value ?? "");
			d = i([[o.op === "eq" ? "equal" : "notEqual", e]]);
		} else if ([
			"gt",
			"gte",
			"lt",
			"lte"
		].includes(o.op)) Number.isFinite(a(o.value)) && (d = i([[{
			gt: "greaterThan",
			gte: "greaterThanOrEqual",
			lt: "lessThan",
			lte: "lessThanOrEqual"
		}[o.op], String(a(o.value))]]));
		else if (o.op === "between") {
			let e = a(o.value), t = a(o.value2);
			Number.isFinite(e) && Number.isFinite(t) && (d = i([["greaterThanOrEqual", String(Math.min(e, t))], ["lessThanOrEqual", String(Math.max(e, t))]], !0));
		} else if ([
			"contains",
			"notContains",
			"beginsWith",
			"endsWith"
		].includes(o.op) || o.text != null && !o.formula && o.color == null) {
			let e = _(o.op ? o.value ?? "" : o.text);
			if (e) {
				let t = o.op === "beginsWith" ? `${e}*` : o.op === "endsWith" ? `*${e}` : `*${e}*`;
				d = i([[o.op === "notContains" ? "notEqual" : "equal", t]]);
			}
		}
		let f = e.showButtons === !1 || c.has(Number(l)) ? " hiddenButton=\"1\"" : "";
		d ? r.push(`<filterColumn colId="${u}"${f}>${d}</filterColumn>`) : f && r.push(`<filterColumn colId="${u}"${f}/>`);
	}
	return r.join("");
}
//#endregion
export { r as a, n as i, g as n, v as r, h as t };
