import { C as e, E as t, M as n, _ as r, c as i, d as a, u as o } from "./refs-C5vhAR3V.js";
import { t as s } from "./xlfn-DxN2MbLH.js";
import { c, i as l, l as u, s as d } from "./validation-BYiGOo7H.js";
import { i as f, r as p, t as m } from "./xlsx-validation-AxQe5vBQ.js";
//#region src/core/ods-validation.js
var h = (e) => `"${String(e).replace(/"/g, "\"\"")}"`, g = (e, t) => e == null ? t : e === "true" || e === "1";
function _(e, t) {
	let r = (e) => t(d(e)).replace(/^of:=/, "");
	if (e.type === "any") return "of:is-true-formula(TRUE())";
	if (["whole", "time"].includes(e.type) || [
		"number",
		"date",
		"text"
	].includes(e.type) && e.operator && e.operator !== "between") {
		let t = n(e.range.r1, e.range.c1), i = e.type === "number" ? `VALUE(${t})` : e.type === "text" ? `LEN(${t})` : t, a = u(e, i);
		return `of:is-true-formula(${r(e.type === "number" ? `IF(OR(ISNUMBER(${t}),ISTEXT(${t})),IFERROR(${a},FALSE()),FALSE())` : e.type === "text" ? a : `IF(ISNUMBER(${t}),${e.type === "whole" ? `AND(${t}=TRUNC(${t}),${a})` : e.type === "date" ? `AND(${t}>=0,${a})` : a},FALSE())`)})`;
	}
	if (e.type === "list") {
		let t;
		return t = Array.isArray(e.source) && e.source.some((e) => typeof e == "number" || typeof e == "boolean") ? r("{" + e.source.filter((e) => typeof e == "string" || typeof e == "boolean" || typeof e == "number" && Number.isFinite(e)).map((e) => typeof e == "string" ? h(e) : typeof e == "boolean" ? e ? "TRUE()" : "FALSE()" : String(e)).join(";") + "}") : l(e.source) ? r(i(e.source, (e) => ({
			...e,
			absR1: !0,
			absR2: !0,
			absC1: !0,
			absC2: !0
		}))) : c(e.source).map(h).join(";"), t ? `of:cell-content-is-in-list(${t})` : "of:is-true-formula(FALSE())";
	}
	if (e.type === "formula") return `of:is-true-formula(${r(e.source)})`;
	if (e.type === "checkbox") return `of:is-true-formula(ISLOGICAL(${r(n(e.range.r1, e.range.c1))}))`;
	let a = m(e.min), o = m(e.max), s = e.type === "number" || e.type === "date";
	if (!s && e.type !== "text") return null;
	let f = s ? "cell-content()" : "cell-content-text-length()", p = a != null && o != null ? `${s ? "cell-content" : "cell-content-text-length"}-is-between(${a},${o})` : a == null ? o == null ? s ? "is-true-formula(TRUE())" : `${f}>=0` : `${f}<=${o}` : `${f}>=${a}`;
	return s && (p = `${e.type === "date" ? "cell-content-is-date()" : "cell-content-is-decimal-number()"} and ${p}`), `of:${p}`;
}
function v(e, { convert: t, address: r, escape: i, text: o }) {
	let s = "";
	return e.SheetNames.forEach((c, l) => {
		for (let [u, d] of (e.Sheets[c]["!validations"] || []).entries()) {
			let e = _(d, t);
			if (!e) continue;
			let f = `table:name="dv_${l}_${u}" table:condition="${i(e)}" table:allow-empty-cell="${d.allowBlank !== !1}" table:base-cell-address="${i(r(`${a(c)}!${n(d.range.r1, d.range.c1)}`))}" table:display-list="unsorted"`, p = (e, t, n = "", r = !0) => `<table:${e} table:display="${r}"${n}><text:p>${o(t || "")}</text:p></table:${e}>`;
			s += `<table:content-validation ${f}>`, (d.prompt || d.promptTitle) && (s += p("help-message", d.prompt, d.promptTitle ? ` table:title="${i(d.promptTitle)}"` : "", d.showInputMessage !== !1)), s += p("error-message", d.message, ` table:message-type="${d.strict === !1 ? "warning" : "stop"}"${d.errorTitle ? ` table:title="${i(d.errorTitle)}"` : ""}`), s += "</table:content-validation>";
		}
	}), s ? `<table:content-validations>${s}</table:content-validations>` : "";
}
function y(e, t, n) {
	let r = t.e.r, i = t.e.c;
	for (let t of e) r = Math.max(r, t.range.r2), i = Math.max(i, t.range.c2);
	let a = (t, n, r) => {
		let i = r + 1;
		for (let { range: r } of e) for (let e of [r[n + "1"], r[n + "2"] + 1]) e > t && (i = Math.min(i, e));
		return i;
	};
	return {
		lastRow: r,
		lastCol: i,
		rows: (e) => e <= t.e.r ? 1 : a(e, "r", r) - e,
		cell: (r, o) => {
			let s = -1;
			for (let t = e.length - 1; t >= 0; t--) {
				let n = e[t].range;
				if (r >= n.r1 && r <= n.r2 && o >= n.c1 && o <= n.c2) {
					s = t;
					break;
				}
			}
			return {
				name: s < 0 ? null : `dv_${n}_${s}`,
				count: o <= t.e.c ? 1 : a(o, "c", i) - o
			};
		}
	};
}
function b(e, n) {
	let r = /^cell-content-is-(whole-number|decimal-number|date|time|text)\(\)(?:\s+and\s+([\s\S]+))?$/.exec(e), i = r ? r[2] || "is-true-formula(TRUE())" : e, a = (e) => s(n("of:=" + e.trim())), o, c = /^is-true-formula\(([\s\S]*)\)$/.exec(i);
	if (c) {
		let e = a(c[1]);
		o = () => e;
	} else if (c = /^cell-content(-text-length)?\(\)\s*(>=|<=|!=|<>|=|>|<)\s*([\s\S]+)$/.exec(i)) {
		let e = !!c[1], t = c[2] === "!=" ? "<>" : c[2], n = a(c[3]);
		o = (r) => `${e ? `LEN(${r})` : r}${t}(${n})`;
	} else if (c = /^cell-content(-text-length)?-is-(not-)?between\(([\s\S]*)\)$/.exec(i)) {
		let e = !!c[1], n = !!c[2], r = a(c[3]), i = 0, s = null;
		try {
			for (let e of t(r)) if (e.type === "lparen" || e.type === "lbrace") i++;
			else if (e.type === "rparen" || e.type === "rbrace") i--;
			else if (e.type === "comma" && i === 0) {
				if (s) return null;
				s = e;
			}
		} catch {
			return null;
		}
		if (!s) return null;
		let l = r.slice(0, s.start), u = r.slice(s.end);
		if (!l.trim() || !u.trim()) return null;
		o = (t) => {
			let r = e ? `LEN(${t})` : t, i = `AND(${r}>=(${l}),${r}<=(${u}))`;
			return n ? `NOT(${i})` : i;
		};
	} else return null;
	return {
		type: "formula",
		makeFormula: (e) => {
			let t = o(e);
			return r && (r[1] === "whole-number" && (t = `AND(${e}=TRUNC(${e}),${t})`), t = `IF(${r[1] === "text" ? "ISTEXT" : "ISNUMBER"}(${e}),${t},FALSE())`), "=" + t;
		}
	};
}
function x(t, n) {
	let r = t.replace(/^(?:of|oooc):/, "").trim(), i = /^cell-content-is-in-list\(([\s\S]*)\)$/.exec(r);
	if (i) {
		let t = [], r = i[1].trim();
		for (; r;) {
			let a = /^"((?:[^"]|"")*)"\s*(?:;\s*|$)/.exec(r);
			if (!a) {
				let t = s(n("of:=" + i[1]));
				try {
					let n = e(t), r = (e) => {
						if ([
							"num",
							"str",
							"bool"
						].includes(e.type)) return e.value;
						if (e.type === "call" && !e.sheet && !e.args.length && ["TRUE", "FALSE"].includes(e.name)) return e.name === "TRUE";
						if (e.type === "unary" && ["+", "-"].includes(e.op) && e.arg.type === "num") return e.op === "-" ? -e.arg.value : e.arg.value;
						throw Error("Not a literal");
					};
					if (n.type === "array") return {
						type: "list",
						source: n.rows.flat().map(r)
					};
				} catch {}
				return {
					type: "list",
					source: "=" + t
				};
			}
			t.push(a[1].replace(/""/g, "\"")), r = r.slice(a[0].length);
		}
		return {
			type: "list",
			source: t
		};
	}
	if (i = /^is-true-formula\(([\s\S]*)\)$/.exec(r), i) return {
		type: "formula",
		source: "=" + s(n("of:=" + i[1]))
	};
	let a = /^cell-content-is-(decimal-number|date)\(\)\s+and\s+([\s\S]*)$/.exec(r), o = a ? a[1] === "date" ? "date" : "number" : "text", c = a ? a[2] : r;
	if (a && c === "is-true-formula(TRUE())") return { type: o };
	let l = a ? "cell-content" : "cell-content-text-length", u = "([+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?)";
	return i = RegExp(`^${l}-is-between\\(${u}\\s*[,;]\\s*${u}\\)$`).exec(c), i ? {
		type: o,
		min: Number(i[1]),
		max: Number(i[2])
	} : (i = RegExp(`^${l}\\(\\)\\s*(>=|<=)\\s*${u}$`).exec(c), i ? {
		type: o,
		[i[1] === ">=" ? "min" : "max"]: Number(i[2])
	} : b(r, n));
}
function S(e, t, n = !1) {
	let r = null, i = 0;
	for (let a = t; a < e.length; a++) {
		let t = e[a];
		if (r) t === r && (r = null);
		else if (t === "\"" || t === "'") r = t;
		else if (n && t === "[") i++;
		else if (n && t === "]") i--;
		else if (t === ">" && i === 0) return a;
	}
	return e.length;
}
function C(e, t) {
	let n = 0, r = /* @__PURE__ */ new Map(), i = [], a = /* @__PURE__ */ new Map(), o = null, s = 0, c = (t) => {
		if (o?.has(t)) return a.has(t) || a.set(t, e.indexOf("xmlns:" + t, s) < 0 ? o.get(t) : void 0), a.get(t);
	}, l = (e) => {
		for (let t = e.length - 1; t >= 0; t--) {
			let [n, i] = e[t];
			i === void 0 ? r.delete(n) : r.set(n, i);
		}
	}, u = (a, u) => {
		let d = c(u);
		if (d !== void 0) return d;
		for (; n <= a;) {
			let d = e.indexOf("<", n);
			if (d < 0 || d > a) break;
			let f = e.startsWith("<!--", d) ? "-->" : e.startsWith("<![CDATA[", d) ? "]]>" : e.startsWith("<?", d) ? "?>" : null;
			if (f) {
				let t = e.indexOf(f, d + 2);
				n = t < 0 ? e.length : t + f.length;
				continue;
			}
			let p = e.startsWith("<!", d), m = S(e, d + 1, p);
			if (n = m + 1, p) continue;
			let h = e.slice(d, m + 1);
			if (h.startsWith("</")) {
				l(i.pop() || []);
				continue;
			}
			let g = [];
			if (h.includes("xmlns:")) for (let e of h.matchAll(/\s([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
				if (!e[1].startsWith("xmlns:")) continue;
				let n = e[1].slice(6);
				g.push([n, r.get(n)]), r.set(n, t(e[2] ?? e[3]));
			}
			let _ = d === a ? r.get(u) : void 0;
			if (h.endsWith("/>") ? l(g) : i.push(g), o == null && i.length === 1) {
				o = new Map(r), s = n;
				let e = c(u);
				if (e !== void 0) return e;
			}
			if (d === a) return _;
		}
	};
	return u.isStable = (e) => a.get(e) !== void 0, u;
}
var w = /^([A-Za-z_\u0080-\uFFFF][\w.\-\u0080-\uFFFF]*):/, T = (e, t, n) => n && e === void 0 && t === "of" || e === "urn:oasis:names:tc:opendocument:xmlns:of:1.2" || e === "http://openoffice.org/2004/calc";
function E(e, t, n, r = !1) {
	let i = w.exec(e);
	return i ? T(n(t, i[1]), i[1], r) ? e.slice(i[0].length) : null : e;
}
function D(e, t, n, r = !1) {
	let i = C(e, t), a = "", o = "", s = !1, c = !1;
	return (e, t) => {
		if (!a || !e.startsWith(a)) {
			let l = w.exec(e);
			if (!l) return n(e);
			a = l[0], o = l[1], c = T(i(t, o), o, r), s = i.isStable(o);
		} else s || (c = T(i(t, o), o, r));
		return c ? n(a === "of:" ? e : e.slice(a.length)) : e;
	};
}
function* O(e, t) {
	let n = RegExp(`<(?:[\\w.-]+:)?${t}(?=[\\s/>])`, "g"), r = RegExp(`</(?:[\\w.-]+:)?${t}\\s*>`, "g"), i;
	for (; i = n.exec(e);) {
		let t = S(e, n.lastIndex);
		if (t === e.length) break;
		let a = e.slice(i.index, t + 1);
		if (a.endsWith("/>")) {
			n.lastIndex = t + 1, yield {
				tag: a,
				body: "",
				start: i.index
			};
			continue;
		}
		r.lastIndex = t + 1;
		let o = r.exec(e);
		if (!o) break;
		n.lastIndex = r.lastIndex, yield {
			tag: a,
			body: e.slice(t + 1, o.index),
			start: i.index
		};
	}
}
function k(e, { attributes: t, decode: n, convert: r, address: i, text: a }) {
	let s = /* @__PURE__ */ new Map();
	if (!e.includes("content-validation")) return s;
	let c = C(e, n);
	for (let l of O(e, "content-validation")) {
		let e = t(l.tag);
		if (!e.name || !e.condition) continue;
		let u = E(n(e.condition).trim(), l.start, c);
		if (u == null) continue;
		let d = x(u, r);
		if (!d) continue;
		d.allowBlank = g(e["allow-empty-cell"], !0), d.strict = !1;
		let f = e["base-cell-address"] && i(n(e["base-cell-address"]));
		d.base = f && o(f[1]);
		let p = d.type === "formula" && /^=ISLOGICAL\((\$?[A-Z]+\$?\d+)\)$/i.exec(d.source), m = p && o(p[1]);
		m && d.base && m.r1 === d.base.r1 && m.c1 === d.base.c1 && (d.type = "checkbox", delete d.source);
		let h = l.body;
		for (let e of ["help-message", "error-message"]) {
			let r = O(h, e).next().value;
			if (!r) continue;
			let i = t(r.tag), o = [...O(r.body, "p")].map((e) => a(e.body));
			if (e === "help-message") {
				o.join("\n") && (d.prompt = o.join("\n")), i.title && (d.promptTitle = n(i.title)), (d.prompt || d.promptTitle) && !g(i.display, !1) && (d.showInputMessage = !1);
				continue;
			}
			g(i.display, !1) && (i.title && (d.errorTitle = n(i.title)), d.message = o.join("\n"), d.strict = !i["message-type"] || i["message-type"] === "stop");
		}
		s.set(n(e.name), d);
	}
	return s;
}
var A = /* @__PURE__ */ new WeakMap();
function j(e, t, i, a, o, s, c, l) {
	let u = t.get(l(i || ""));
	if (!u || a < 0 || o < 0) return;
	let d = e["!validations"] ||= [], f = {
		r1: a,
		c1: o,
		r2: a + s - 1,
		c2: o + c - 1
	}, p = A.get(e);
	p || A.set(e, p = /* @__PURE__ */ new Map());
	let m = `${o}:${f.c2}:${i}`, h = p.get(m);
	if (h && h.range.r2 + 1 === a) {
		h.range.r2 = f.r2;
		return;
	}
	let { base: g, makeFormula: _, ...v } = u;
	_ && (v.source = _(n(g?.r1 ?? a, g?.c1 ?? o))), v.type === "formula" && g && (v.source = r(v.source, a - g.r1, o - g.c1));
	let y = {
		...v,
		range: f,
		_odsName: i
	};
	d.push(y), p.set(m, y);
}
//#endregion
//#region src/core/ods-settings.js
var ee = "urn:oasis:names:tc:opendocument:xmlns:config:1.0", M = "urn:oasis:names:tc:opendocument:xmlns:office:1.0";
function te(e, t) {
	return e ? `<office:settings xmlns:office="${M}" xmlns:config="${ee}"><config:config-item-set config:name="puter-spreadsheet"><config:config-item config:name="document-state" config:type="string">${t(JSON.stringify(e))}</config:config-item></config:config-item-set></office:settings>` : "";
}
function ne(e, t) {
	if (!e || !e.includes("document-state")) return null;
	e = e.replace(/<!--[\s\S]*?-->/g, "");
	let n = /* @__PURE__ */ new Map(), r = /<([\w.-]+):config-item\b((?:[^>"']|"[^"]*"|'[^']*')*)>([^<]*)<\/\1:config-item\s*>/g, i;
	for (; i = r.exec(e);) {
		let r = /* @__PURE__ */ new Map(), a = (a) => (r.has(a) || (n.has(a) || n.set(a, C(e, t)), r.set(a, n.get(a)(i.index, a))), r.get(a));
		if (a(i[1]) !== ee) continue;
		let o = {};
		for (let e of i[2].matchAll(/([\w.-]+):([\w.-]+)\s*=\s*(["'])(.*?)\3/gs)) a(e[1]) === ee && (o[e[2]] = t(e[4]));
		if (o.name === "document-state" && o.type === "string") try {
			let e = JSON.parse(t(i[3]));
			if (e?.format === "puter-spreadsheet" && e.v === 1 && e.sheets && typeof e.sheets == "object" && !Array.isArray(e.sheets)) return e;
		} catch {}
	}
	return null;
}
//#endregion
//#region src/core/ods-filter.js
var N = (e) => `"${String(e).replace(/"/g, "\"\"")}"`, re = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
function P(e, t) {
	let r = e.attrs, i = String(r["field-number"] ?? "").trim();
	if (!/^\+?\d+$/.test(i)) return null;
	let a = t.s.c + Number(i);
	if (!Number.isSafeInteger(a) || a > t.e.c) return null;
	let o = "$" + n(t.s.r + 1, a), s = `${o}&""`, c = r["case-sensitive"] === "true" || r["case-sensitive"] === "1", l = (e) => c ? e : `LOWER(${e})`;
	if (e.items.length) {
		let t = "{" + e.items.map(N).join(";") + "}";
		return c ? `OR(${e.items.map((e) => `EXACT(${s},${N(e)})`).join(",")})` : `ISNUMBER(XMATCH(${s},${t},0))`;
	}
	let u = r.operator, d = String(r.value ?? "");
	if (u === "empty") return `IFERROR(LEN(${s})=0,FALSE())`;
	if (u === "!empty") return `NOT(IFERROR(LEN(${s})=0,FALSE()))`;
	if (r["data-type"] === "number") return ![
		"=",
		"!=",
		"<",
		">",
		"<=",
		">="
	].includes(u) || !re.test(d.trim()) || !Number.isFinite(Number(d)) ? null : `IF(ISNUMBER(${o}),${o}${u === "!=" ? "<>" : u}${Number(d)},FALSE())`;
	if (r["data-type"] && r["data-type"] !== "text") return null;
	let f = N(d), p = l(s), m = l(f);
	if (u === "=" || u === "!=") {
		let e = `EXACT(${p},${m})`;
		return u === "=" ? e : `NOT(${e})`;
	}
	if ([
		"<",
		">",
		"<=",
		">="
	].includes(u)) return c ? null : `${p}${u}${m}`;
	let h = u?.replace(/^!/, ""), g;
	if (h === "contains") g = `ISNUMBER(FIND(${m},${p}))`;
	else if (h === "begins" || h === "ends") g = `EXACT(${h === "begins" ? "LEFT" : "RIGHT"}(${p},LEN(${f})),${m})`;
	else return null;
	return u.startsWith("!") ? `NOT(${g})` : g;
}
function F(e, t, n = 0) {
	if (n > 64) return null;
	if (e.kind === "condition") return P(e, t);
	let r = e.children.map((e) => F(e, t, n + 1));
	return !r.length || r.some((e) => e == null) ? null : r.length === 1 ? r[0] : `${e.kind === "or" ? "OR" : "AND"}(${r.join(",")})`;
}
function I({ attributes: e, decode: t, address: n, decodeRange: r }) {
	let i = [], a = null, o = [], s = !1, c = null, l = (n) => Object.fromEntries(Object.entries(e(n)).map(([e, n]) => [e, typeof n == "string" ? t(n) : n])), u = () => {
		a && i.push(a), a = null, o = [], s = !1, c = null;
	};
	return {
		tag(e, t, n) {
			let r = e.endsWith("/>");
			if (t === "database-range") {
				if (n) {
					u();
					return;
				}
				u(), a = {
					attrs: l(e),
					root: {
						kind: "and",
						children: []
					}
				}, o = [a.root], r && u();
				return;
			}
			if (a) {
				if (t === "filter") {
					s = !n && !r, c = null;
					return;
				}
				if (s) {
					if (t === "filter-and" || t === "filter-or") {
						if (n) {
							o.length > 1 && o.pop();
							return;
						}
						let e = {
							kind: t === "filter-or" ? "or" : "and",
							children: []
						};
						o.at(-1).children.push(e), r || o.push(e);
					} else if (t === "filter-condition") {
						if (n) {
							c = null;
							return;
						}
						c = {
							kind: "condition",
							attrs: l(e),
							items: []
						}, o.at(-1).children.push(c), r && (c = null);
					} else t === "filter-set-item" && !n && c && c.items.push(String(l(e).value ?? ""));
				}
			}
		},
		apply(e) {
			u();
			for (let t of i) try {
				let [i, a] = n(t.attrs["target-range-address"]), o = /^'(?:[^']|'')*'$/.test(i) ? i.slice(1, -1).replace(/''/g, "'") : i;
				if (!e[o]) continue;
				let s = ["true", "1"].includes(String(t.attrs["display-filter-buttons"] ?? "").trim());
				if (!s && !t.root.children.length) continue;
				let c = {
					ref: a,
					...s ? {} : { showButtons: !1 }
				};
				if (e[o]["!autofilter"] ? (e[o]["!filters"] ??= []).push(c) : e[o]["!autofilter"] = c, !t.root.children.length || t.attrs.orientation === "row" || ["false", "0"].includes(t.attrs["contains-header"])) continue;
				let l = r(a);
				if (![
					l.s.r,
					l.s.c,
					l.e.r,
					l.e.c
				].every(Number.isSafeInteger) || l.s.r < 0 || l.s.c < 0 || l.e.r <= l.s.r || l.e.c < l.s.c || l.e.r >= 1048576 || l.e.c >= 16384) continue;
				let u = F(t.root, l), d = t.root;
				for (; d.kind !== "condition" && d.children.length === 1;) d = d.children[0];
				let f = d.kind === "condition" ? l.s.c + Number(d.attrs["field-number"]) : l.s.c;
				u != null && (c.criteria = { [f]: { formula: `IFERROR(${u},FALSE())` } });
			} catch {}
		}
	};
}
function L(e, t, n) {
	if (!e?.criteria) return "";
	let r = t(e.ref), i = [], a = (e, t, r = "", i = "", a = "") => `<table:filter-condition table:field-number="${e}" table:operator="${n(t)}" table:value="${n(String(r))}"${i}${a ? `>${a}</table:filter-condition>` : "/>"}`;
	for (let [t, o] of Object.entries(e.criteria)) {
		let e = Number(t) - r.s.c;
		if (!Number.isInteger(e) || e < 0 || e > r.e.c - r.s.c || !o) continue;
		let s = () => i.push(a(e, "empty"), a(e, "!empty"));
		if (Array.isArray(o.values) && !o.values.length) {
			s();
			continue;
		}
		if (Array.isArray(o.values) && o.values.length) {
			let t = o.values.map((e) => `<table:filter-set-item table:value="${n(String(e))}"/>`).join("");
			i.push(a(e, "=", o.values[0], ` table:data-type="text" table:case-sensitive="${o.caseSensitive !== !1}"`, t));
		} else if (o.op) {
			let t = {
				eq: "=",
				neq: "!=",
				gt: ">",
				gte: ">=",
				lt: "<",
				lte: "<=",
				contains: "contains",
				notContains: "!contains",
				beginsWith: "begins",
				endsWith: "ends",
				empty: "empty",
				notEmpty: "!empty"
			}, n = (e) => typeof e == "number" || typeof e == "string" && e.trim() ? Number(e) : NaN;
			if ([
				"contains",
				"notContains",
				"beginsWith",
				"endsWith"
			].includes(o.op) && !String(o.value ?? "")) {
				s();
				continue;
			}
			if ([
				"gt",
				"gte",
				"lt",
				"lte"
			].includes(o.op) && !Number.isFinite(n(o.value))) {
				s();
				continue;
			}
			if (o.op === "between" && Number.isFinite(n(o.value)) && Number.isFinite(n(o.value2))) i.push(a(e, ">=", Math.min(n(o.value), n(o.value2)), " table:data-type=\"number\"")), i.push(a(e, "<=", Math.max(n(o.value), n(o.value2)), " table:data-type=\"number\""));
			else if (t[o.op]) {
				let r = [
					"eq",
					"neq",
					"gt",
					"gte",
					"lt",
					"lte"
				].includes(o.op) && Number.isFinite(n(o.value));
				i.push(a(e, t[o.op], r ? n(o.value) : o.value ?? "", ` table:data-type="${r ? "number" : "text"}" table:case-sensitive="false"`));
			} else return "";
		} else if (o.text != null && !o.formula && o.color == null) i.push(a(e, "contains", o.text, " table:data-type=\"text\" table:case-sensitive=\"false\""));
		else return "";
	}
	return i.length ? `<table:filter>${i.length === 1 ? i[0] : `<table:filter-and>${i.join("")}</table:filter-and>`}</table:filter>` : "";
}
//#endregion
//#region src/vendor/xlsx.mjs
var ie = {};
ie.version = "0.20.3";
var R = 1200, ae = 1252, z, oe = [
	874,
	932,
	936,
	949,
	950,
	1250,
	1251,
	1252,
	1253,
	1254,
	1255,
	1256,
	1257,
	1258,
	1e4
], se = {
	0: 1252,
	1: 65001,
	2: 65001,
	77: 1e4,
	128: 932,
	129: 949,
	130: 1361,
	134: 936,
	136: 950,
	161: 1253,
	162: 1254,
	163: 1258,
	177: 1255,
	178: 1256,
	186: 1257,
	204: 1251,
	222: 874,
	238: 1250,
	255: 1252,
	69: 6969
}, ce = function(e) {
	oe.indexOf(e) != -1 && (ae = se[0] = e);
};
function B() {
	ce(1252);
}
var le = function(e) {
	R = e, ce(e);
};
function ue() {
	le(1200), B();
}
function de(e) {
	for (var t = [], n = 0, r = e.length; n < r; ++n) t[n] = e.charCodeAt(n);
	return t;
}
function fe(e) {
	for (var t = [], n = 0; n < e.length >> 1; ++n) t[n] = String.fromCharCode(e.charCodeAt(2 * n) + (e.charCodeAt(2 * n + 1) << 8));
	return t.join("");
}
function pe(e) {
	for (var t = [], n = 0; n < e.length >> 1; ++n) t[n] = String.fromCharCode(e[2 * n] + (e[2 * n + 1] << 8));
	return t.join("");
}
function me(e) {
	for (var t = [], n = 0; n < e.length >> 1; ++n) t[n] = String.fromCharCode(e.charCodeAt(2 * n + 1) + (e.charCodeAt(2 * n) << 8));
	return t.join("");
}
var he = function(e) {
	var t = e.charCodeAt(0), n = e.charCodeAt(1);
	return t == 255 && n == 254 ? fe(e.slice(2)) : t == 254 && n == 255 ? me(e.slice(2)) : t == 65279 ? e.slice(1) : e;
}, ge = function(e) {
	return String.fromCharCode(e);
}, _e = function(e) {
	return String.fromCharCode(e);
};
function ve(e) {
	z = e, le = function(e) {
		R = e, ce(e);
	}, he = function(e) {
		return e.charCodeAt(0) === 255 && e.charCodeAt(1) === 254 ? z.utils.decode(1200, de(e.slice(2))) : e;
	}, ge = function(e) {
		return R === 1200 ? String.fromCharCode(e) : z.utils.decode(R, [e & 255, e >> 8])[0];
	}, _e = function(e) {
		return z.utils.decode(ae, [e])[0];
	}, mi();
}
var ye = null, be = !0, xe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function Se(e) {
	for (var t = "", n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0; l < e.length;) n = e.charCodeAt(l++), a = n >> 2, r = e.charCodeAt(l++), o = (n & 3) << 4 | r >> 4, i = e.charCodeAt(l++), s = (r & 15) << 2 | i >> 6, c = i & 63, isNaN(r) ? s = c = 64 : isNaN(i) && (c = 64), t += xe.charAt(a) + xe.charAt(o) + xe.charAt(s) + xe.charAt(c);
	return t;
}
function Ce(e) {
	for (var t = "", n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0; l < e.length;) n = e.charCodeAt(l++), n > 255 && (n = 95), a = n >> 2, r = e.charCodeAt(l++), r > 255 && (r = 95), o = (n & 3) << 4 | r >> 4, i = e.charCodeAt(l++), i > 255 && (i = 95), s = (r & 15) << 2 | i >> 6, c = i & 63, isNaN(r) ? s = c = 64 : isNaN(i) && (c = 64), t += xe.charAt(a) + xe.charAt(o) + xe.charAt(s) + xe.charAt(c);
	return t;
}
function we(e) {
	for (var t = "", n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0; l < e.length;) n = e[l++], a = n >> 2, r = e[l++], o = (n & 3) << 4 | r >> 4, i = e[l++], s = (r & 15) << 2 | i >> 6, c = i & 63, isNaN(r) ? s = c = 64 : isNaN(i) && (c = 64), t += xe.charAt(a) + xe.charAt(o) + xe.charAt(s) + xe.charAt(c);
	return t;
}
function Te(e) {
	var t = "", n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0;
	if (e.slice(0, 5) == "data:") {
		var l = e.slice(0, 1024).indexOf(";base64,");
		l > -1 && (e = e.slice(l + 8));
	}
	e = e.replace(/[^\w\+\/\=]/g, "");
	for (var l = 0; l < e.length;) a = xe.indexOf(e.charAt(l++)), o = xe.indexOf(e.charAt(l++)), n = a << 2 | o >> 4, t += String.fromCharCode(n), s = xe.indexOf(e.charAt(l++)), r = (o & 15) << 4 | s >> 2, s !== 64 && (t += String.fromCharCode(r)), c = xe.indexOf(e.charAt(l++)), i = (s & 3) << 6 | c, c !== 64 && (t += String.fromCharCode(i));
	return t;
}
var V = /*#__PURE__*/ (function() {
	return typeof Buffer < "u" && typeof process < "u" && process.versions !== void 0 && !!process.versions.node;
})(), Ee = /*#__PURE__*/ (function() {
	if (typeof Buffer < "u") {
		var e = !Buffer.from;
		if (!e) try {
			Buffer.from("foo", "utf8");
		} catch {
			e = !0;
		}
		return e ? function(e, t) {
			return t ? new Buffer(e, t) : new Buffer(e);
		} : Buffer.from.bind(Buffer);
	}
	return function() {};
})(), De = /*#__PURE__*/ (function() {
	if (typeof Buffer > "u") return !1;
	var e = Ee([65, 0]);
	return e ? e.toString("utf16le").length == 1 : !1;
})();
function Oe(e) {
	return V ? Buffer.alloc ? Buffer.alloc(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : Array(e);
}
function ke(e) {
	return V ? Buffer.allocUnsafe ? Buffer.allocUnsafe(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : Array(e);
}
var Ae = function(e) {
	return V ? Ee(e, "binary") : e.split("").map(function(e) {
		return e.charCodeAt(0) & 255;
	});
};
function je(e) {
	if (typeof ArrayBuffer > "u") return Ae(e);
	for (var t = new ArrayBuffer(e.length), n = new Uint8Array(t), r = 0; r != e.length; ++r) n[r] = e.charCodeAt(r) & 255;
	return t;
}
function Me(e) {
	if (Array.isArray(e)) return e.map(function(e) {
		return String.fromCharCode(e);
	}).join("");
	for (var t = [], n = 0; n < e.length; ++n) t[n] = String.fromCharCode(e[n]);
	return t.join("");
}
function Ne(e) {
	if (typeof Uint8Array > "u") throw Error("Unsupported");
	return new Uint8Array(e);
}
function Pe(e) {
	if (typeof ArrayBuffer > "u") throw Error("Unsupported");
	if (e instanceof ArrayBuffer) return Pe(new Uint8Array(e));
	for (var t = Array(e.length), n = 0; n < e.length; ++n) t[n] = e[n];
	return t;
}
var H = V ? function(e) {
	return Buffer.concat(e.map(function(e) {
		return Buffer.isBuffer(e) ? e : Ee(e);
	}));
} : function(e) {
	if (typeof Uint8Array < "u") {
		var t = 0, n = 0;
		for (t = 0; t < e.length; ++t) n += e[t].length;
		var r = new Uint8Array(n), i = 0;
		for (t = 0, n = 0; t < e.length; n += i, ++t) i = e[t].length, e[t] instanceof Uint8Array ? r.set(e[t], n) : typeof e[t] == "string" ? r.set(new Uint8Array(Ae(e[t])), n) : r.set(new Uint8Array(e[t]), n);
		return r;
	}
	return [].concat.apply([], e.map(function(e) {
		return Array.isArray(e) ? e : [].slice.call(e);
	}));
};
function Fe(e) {
	for (var t = [], n = 0, r = e.length + 250, i = Oe(e.length + 255), a = 0; a < e.length; ++a) {
		var o = e.charCodeAt(a);
		if (o < 128) i[n++] = o;
		else if (o < 2048) i[n++] = 192 | o >> 6 & 31, i[n++] = 128 | o & 63;
		else if (o >= 55296 && o < 57344) {
			o = (o & 1023) + 64;
			var s = e.charCodeAt(++a) & 1023;
			i[n++] = 240 | o >> 8 & 7, i[n++] = 128 | o >> 2 & 63, i[n++] = 128 | s >> 6 & 15 | (o & 3) << 4, i[n++] = 128 | s & 63;
		} else i[n++] = 224 | o >> 12 & 15, i[n++] = 128 | o >> 6 & 63, i[n++] = 128 | o & 63;
		n > r && (t.push(i.slice(0, n)), n = 0, i = Oe(65535), r = 65530);
	}
	return t.push(i.slice(0, n)), H(t);
}
var Ie = /\u0000/g, Le = /[\u0001-\u0006]/g;
function Re(e) {
	for (var t = "", n = e.length - 1; n >= 0;) t += e.charAt(n--);
	return t;
}
function ze(e, t) {
	var n = "" + e;
	return n.length >= t ? n : yn("0", t - n.length) + n;
}
function Be(e, t) {
	var n = "" + e;
	return n.length >= t ? n : yn(" ", t - n.length) + n;
}
function Ve(e, t) {
	var n = "" + e;
	return n.length >= t ? n : n + yn(" ", t - n.length);
}
function He(e, t) {
	var n = "" + Math.round(e);
	return n.length >= t ? n : yn("0", t - n.length) + n;
}
function Ue(e, t) {
	var n = "" + e;
	return n.length >= t ? n : yn("0", t - n.length) + n;
}
var We = 2 ** 32;
function Ge(e, t) {
	return e > We || e < -We ? He(e, t) : Ue(Math.round(e), t);
}
function Ke(e, t) {
	return t ||= 0, e.length >= 7 + t && (e.charCodeAt(t) | 32) == 103 && (e.charCodeAt(t + 1) | 32) == 101 && (e.charCodeAt(t + 2) | 32) == 110 && (e.charCodeAt(t + 3) | 32) == 101 && (e.charCodeAt(t + 4) | 32) == 114 && (e.charCodeAt(t + 5) | 32) == 97 && (e.charCodeAt(t + 6) | 32) == 108;
}
var qe = [
	["Sun", "Sunday"],
	["Mon", "Monday"],
	["Tue", "Tuesday"],
	["Wed", "Wednesday"],
	["Thu", "Thursday"],
	["Fri", "Friday"],
	["Sat", "Saturday"]
], Je = [
	[
		"J",
		"Jan",
		"January"
	],
	[
		"F",
		"Feb",
		"February"
	],
	[
		"M",
		"Mar",
		"March"
	],
	[
		"A",
		"Apr",
		"April"
	],
	[
		"M",
		"May",
		"May"
	],
	[
		"J",
		"Jun",
		"June"
	],
	[
		"J",
		"Jul",
		"July"
	],
	[
		"A",
		"Aug",
		"August"
	],
	[
		"S",
		"Sep",
		"September"
	],
	[
		"O",
		"Oct",
		"October"
	],
	[
		"N",
		"Nov",
		"November"
	],
	[
		"D",
		"Dec",
		"December"
	]
];
function Ye(e) {
	return e ||= {}, e[0] = "General", e[1] = "0", e[2] = "0.00", e[3] = "#,##0", e[4] = "#,##0.00", e[9] = "0%", e[10] = "0.00%", e[11] = "0.00E+00", e[12] = "# ?/?", e[13] = "# ??/??", e[14] = "m/d/yy", e[15] = "d-mmm-yy", e[16] = "d-mmm", e[17] = "mmm-yy", e[18] = "h:mm AM/PM", e[19] = "h:mm:ss AM/PM", e[20] = "h:mm", e[21] = "h:mm:ss", e[22] = "m/d/yy h:mm", e[37] = "#,##0 ;(#,##0)", e[38] = "#,##0 ;[Red](#,##0)", e[39] = "#,##0.00;(#,##0.00)", e[40] = "#,##0.00;[Red](#,##0.00)", e[45] = "mm:ss", e[46] = "[h]:mm:ss", e[47] = "mmss.0", e[48] = "##0.0E+0", e[49] = "@", e[56] = "\"上午/下午 \"hh\"時\"mm\"分\"ss\"秒 \"", e;
}
var U = {
	0: "General",
	1: "0",
	2: "0.00",
	3: "#,##0",
	4: "#,##0.00",
	9: "0%",
	10: "0.00%",
	11: "0.00E+00",
	12: "# ?/?",
	13: "# ??/??",
	14: "m/d/yy",
	15: "d-mmm-yy",
	16: "d-mmm",
	17: "mmm-yy",
	18: "h:mm AM/PM",
	19: "h:mm:ss AM/PM",
	20: "h:mm",
	21: "h:mm:ss",
	22: "m/d/yy h:mm",
	37: "#,##0 ;(#,##0)",
	38: "#,##0 ;[Red](#,##0)",
	39: "#,##0.00;(#,##0.00)",
	40: "#,##0.00;[Red](#,##0.00)",
	45: "mm:ss",
	46: "[h]:mm:ss",
	47: "mmss.0",
	48: "##0.0E+0",
	49: "@",
	56: "\"上午/下午 \"hh\"時\"mm\"分\"ss\"秒 \""
}, Xe = {
	5: 37,
	6: 38,
	7: 39,
	8: 40,
	23: 0,
	24: 0,
	25: 0,
	26: 0,
	27: 14,
	28: 14,
	29: 14,
	30: 14,
	31: 14,
	50: 14,
	51: 14,
	52: 14,
	53: 14,
	54: 14,
	55: 14,
	56: 14,
	57: 14,
	58: 14,
	59: 1,
	60: 2,
	61: 3,
	62: 4,
	67: 9,
	68: 10,
	69: 12,
	70: 13,
	71: 14,
	72: 14,
	73: 15,
	74: 16,
	75: 17,
	76: 20,
	77: 21,
	78: 22,
	79: 45,
	80: 46,
	81: 47,
	82: 0
}, Ze = {
	5: "\"$\"#,##0_);\\(\"$\"#,##0\\)",
	63: "\"$\"#,##0_);\\(\"$\"#,##0\\)",
	6: "\"$\"#,##0_);[Red]\\(\"$\"#,##0\\)",
	64: "\"$\"#,##0_);[Red]\\(\"$\"#,##0\\)",
	7: "\"$\"#,##0.00_);\\(\"$\"#,##0.00\\)",
	65: "\"$\"#,##0.00_);\\(\"$\"#,##0.00\\)",
	8: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
	66: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
	41: "_(* #,##0_);_(* \\(#,##0\\);_(* \"-\"_);_(@_)",
	42: "_(\"$\"* #,##0_);_(\"$\"* \\(#,##0\\);_(\"$\"* \"-\"_);_(@_)",
	43: "_(* #,##0.00_);_(* \\(#,##0.00\\);_(* \"-\"??_);_(@_)",
	44: "_(\"$\"* #,##0.00_);_(\"$\"* \\(#,##0.00\\);_(\"$\"* \"-\"??_);_(@_)"
};
function Qe(e, t, n) {
	for (var r = e < 0 ? -1 : 1, i = e * r, a = 0, o = 1, s = 0, c = 1, l = 0, u = 0, d = Math.floor(i); l < t && (d = Math.floor(i), s = d * o + a, u = d * l + c, !(i - d < 5e-8));) i = 1 / (i - d), a = o, o = s, c = l, l = u;
	if (u > t && (l > t ? (u = c, s = a) : (u = l, s = o)), !n) return [
		0,
		r * s,
		u
	];
	var f = Math.floor(r * s / u);
	return [
		f,
		r * s - f * u,
		u
	];
}
function $e(e) {
	var t = e.toPrecision(16);
	if (t.indexOf("e") > -1) {
		var n = t.slice(0, t.indexOf("e"));
		return n = n.indexOf(".") > -1 ? n.slice(0, n.slice(0, 2) == "0." ? 17 : 16) : n.slice(0, 15) + yn("0", n.length - 15), n + t.slice(t.indexOf("e"));
	}
	var r = t.indexOf(".") > -1 ? t.slice(0, t.slice(0, 2) == "0." ? 17 : 16) : t.slice(0, 15) + yn("0", t.length - 15);
	return Number(r);
}
function et(e, t, n) {
	if (e > 2958465 || e < 0) return null;
	e = $e(e);
	var r = e | 0, i = Math.floor(86400 * (e - r)), a = 0, o = [], s = {
		D: r,
		T: i,
		u: 86400 * (e - r) - i,
		y: 0,
		m: 0,
		d: 0,
		H: 0,
		M: 0,
		S: 0,
		q: 0
	};
	if (Math.abs(s.u) < 1e-6 && (s.u = 0), t && t.date1904 && (r += 1462), s.u > .9999 && (s.u = 0, ++i == 86400 && (s.T = i = 0, ++r, ++s.D)), r === 60) o = n ? [
		1317,
		10,
		29
	] : [
		1900,
		2,
		29
	], a = 3;
	else if (r === 0) o = n ? [
		1317,
		8,
		29
	] : [
		1900,
		1,
		0
	], a = 6;
	else {
		r > 60 && --r;
		var c = new Date(1900, 0, 1);
		c.setDate(c.getDate() + r - 1), o = [
			c.getFullYear(),
			c.getMonth() + 1,
			c.getDate()
		], a = c.getDay(), r < 60 && (a = (a + 6) % 7), n && (a = st(c, o));
	}
	return s.y = o[0], s.m = o[1], s.d = o[2], s.S = i % 60, i = Math.floor(i / 60), s.M = i % 60, i = Math.floor(i / 60), s.H = i, s.q = a, s;
}
function tt(e) {
	return e.indexOf(".") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
}
function nt(e) {
	return e.indexOf("E") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E").replace(/(E[+-])(\d)$/, "$10$2");
}
function rt(e) {
	var t = e < 0 ? 12 : 11, n = tt(e.toFixed(12));
	return n.length <= t || (n = e.toPrecision(10), n.length <= t) ? n : e.toExponential(5);
}
function it(e) {
	var t = tt(e.toFixed(11));
	return t.length > (e < 0 ? 12 : 11) || t === "0" || t === "-0" ? e.toPrecision(6) : t;
}
function at(e) {
	if (!isFinite(e)) return isNaN(e) ? "#NUM!" : "#DIV/0!";
	var t = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E);
	return tt(nt((t >= -4 && t <= -1 ? e.toPrecision(10 + t) : Math.abs(t) <= 9 ? rt(e) : t === 10 ? e.toFixed(10).substr(0, 12) : it(e)).toUpperCase()));
}
function ot(e, t) {
	switch (typeof e) {
		case "string": return e;
		case "boolean": return e ? "TRUE" : "FALSE";
		case "number": return (e | 0) === e ? e.toString(10) : at(e);
		case "undefined": return "";
		case "object":
			if (e == null) return "";
			if (e instanceof Date) return Rt(14, un(e, t && t.date1904), t);
	}
	throw Error("unsupported value in General format: " + e);
}
function st(e, t) {
	t[0] -= 581;
	var n = e.getDay();
	return e < 60 && (n = (n + 6) % 7), n;
}
function ct(e, t, n, r) {
	var i = "", a = 0, o = 0, s = n.y, c, l = 0;
	switch (e) {
		case 98: s = n.y + 543;
		case 121:
			switch (t.length) {
				case 1:
				case 2:
					c = s % 100, l = 2;
					break;
				default: c = s % 1e4, l = 4;
			}
			break;
		case 109:
			switch (t.length) {
				case 1:
				case 2:
					c = n.m, l = t.length;
					break;
				case 3: return Je[n.m - 1][1];
				case 5: return Je[n.m - 1][0];
				default: return Je[n.m - 1][2];
			}
			break;
		case 100:
			switch (t.length) {
				case 1:
				case 2:
					c = n.d, l = t.length;
					break;
				case 3: return qe[n.q][0];
				default: return qe[n.q][1];
			}
			break;
		case 104:
			switch (t.length) {
				case 1:
				case 2:
					c = 1 + (n.H + 11) % 12, l = t.length;
					break;
				default: throw "bad hour format: " + t;
			}
			break;
		case 72:
			switch (t.length) {
				case 1:
				case 2:
					c = n.H, l = t.length;
					break;
				default: throw "bad hour format: " + t;
			}
			break;
		case 77:
			switch (t.length) {
				case 1:
				case 2:
					c = n.M, l = t.length;
					break;
				default: throw "bad minute format: " + t;
			}
			break;
		case 115:
			if (t != "s" && t != "ss" && t != ".0" && t != ".00" && t != ".000") throw "bad second format: " + t;
			return n.u === 0 && (t == "s" || t == "ss") ? ze(n.S, t.length) : (o = r >= 2 ? r === 3 ? 1e3 : 100 : r === 1 ? 10 : 1, a = Math.round(o * (n.S + n.u)), a >= 60 * o && (a = 0), t === "s" ? a === 0 ? "0" : "" + a / o : (i = ze(a, 2 + r), t === "ss" ? i.substr(0, 2) : "." + i.substr(2, t.length - 1)));
		case 90:
			switch (t) {
				case "[h]":
				case "[hh]":
					c = n.D * 24 + n.H;
					break;
				case "[m]":
				case "[mm]":
					c = (n.D * 24 + n.H) * 60 + n.M;
					break;
				case "[s]":
				case "[ss]":
					c = ((n.D * 24 + n.H) * 60 + n.M) * 60 + (r == 0 ? Math.round(n.S + n.u) : n.S);
					break;
				default: throw "bad abstime format: " + t;
			}
			l = t.length === 3 ? 1 : 2;
			break;
		case 101: c = s, l = 1;
	}
	return l > 0 ? ze(c, l) : "";
}
function lt(e) {
	var t = 3;
	if (e.length <= t) return e;
	for (var n = e.length % t, r = e.substr(0, n); n != e.length; n += t) r += (r.length > 0 ? "," : "") + e.substr(n, t);
	return r;
}
var ut = /%/g;
function dt(e, t, n) {
	var r = t.replace(ut, ""), i = t.length - r.length;
	return At(e, r, n * 10 ** (2 * i)) + yn("%", i);
}
function ft(e, t, n) {
	for (var r = t.length - 1; t.charCodeAt(r - 1) === 44;) --r;
	return At(e, t.substr(0, r), n / 10 ** (3 * (t.length - r)));
}
function pt(e, t) {
	var n, r = e.indexOf("E") - e.indexOf(".") - 1;
	if (e.match(/^#+0.0E\+0$/)) {
		if (t == 0) return "0.0E+0";
		if (t < 0) return "-" + pt(e, -t);
		var i = e.indexOf(".");
		i === -1 && (i = e.indexOf("E"));
		var a = Math.floor(Math.log(t) * Math.LOG10E) % i;
		if (a < 0 && (a += i), n = (t / 10 ** a).toPrecision(r + 1 + (i + a) % i), n.indexOf("e") === -1) {
			var o = Math.floor(Math.log(t) * Math.LOG10E);
			for (n.indexOf(".") === -1 ? n = n.charAt(0) + "." + n.substr(1) + "E+" + (o - n.length + a) : n += "E+" + (o - a); n.substr(0, 2) === "0.";) n = n.charAt(0) + n.substr(2, i) + "." + n.substr(2 + i), n = n.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
			n = n.replace(/\+-/, "-");
		}
		n = n.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(e, t, n, r) {
			return t + n + r.substr(0, (i + a) % i) + "." + r.substr(a) + "E";
		});
	} else n = t.toExponential(r);
	return e.match(/E\+00$/) && n.match(/e[+-]\d$/) && (n = n.substr(0, n.length - 1) + "0" + n.charAt(n.length - 1)), e.match(/E\-/) && n.match(/e\+/) && (n = n.replace(/e\+/, "e")), n.replace("e", "E");
}
var mt = /# (\?+)( ?)\/( ?)(\d+)/;
function ht(e, t, n) {
	var r = parseInt(e[4], 10), i = Math.round(t * r), a = Math.floor(i / r), o = i - a * r, s = r;
	return n + (a === 0 ? "" : "" + a) + " " + (o === 0 ? yn(" ", e[1].length + 1 + e[4].length) : Be(o, e[1].length) + e[2] + "/" + e[3] + ze(s, e[4].length));
}
function gt(e, t, n) {
	return n + (t === 0 ? "" : "" + t) + yn(" ", e[1].length + 2 + e[4].length);
}
var _t = /^#*0*\.([0#]+)/, vt = /\)[^)]*[0#]/, yt = /\(###\) ###\\?-####/;
function bt(e) {
	for (var t = "", n, r = 0; r != e.length; ++r) switch (n = e.charCodeAt(r)) {
		case 35: break;
		case 63:
			t += " ";
			break;
		case 48:
			t += "0";
			break;
		default: t += String.fromCharCode(n);
	}
	return t;
}
function xt(e, t) {
	var n = 10 ** t;
	return "" + Math.round(e * n) / n;
}
function St(e, t) {
	var n = e - Math.floor(e), r = 10 ** t;
	return t < ("" + Math.round(n * r)).length ? 0 : Math.round(n * r);
}
function Ct(e, t) {
	return +(t < ("" + Math.round((e - Math.floor(e)) * 10 ** t)).length);
}
function wt(e) {
	return e < 2147483647 && e > -2147483648 ? "" + (e >= 0 ? e | 0 : e - 1 | 0) : "" + Math.floor(e);
}
function Tt(e, t, n) {
	if (e.charCodeAt(0) === 40 && !t.match(vt)) {
		var r = t.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
		return n >= 0 ? Tt("n", r, n) : "(" + Tt("n", r, -n) + ")";
	}
	if (t.charCodeAt(t.length - 1) === 44) return ft(e, t, n);
	if (t.indexOf("%") !== -1) return dt(e, t, n);
	if (t.indexOf("E") !== -1) return pt(t, n);
	if (t.charCodeAt(0) === 36) return "$" + Tt(e, t.substr(t.charAt(1) == " " ? 2 : 1), n);
	var i, a, o, s, c = Math.abs(n), l = n < 0 ? "-" : "";
	if (t.match(/^00+$/)) return l + Ge(c, t.length);
	if (t.match(/^[#?]+$/)) return i = Ge(n, 0), i === "0" && (i = ""), i.length > t.length ? i : bt(t.substr(0, t.length - i.length)) + i;
	if (a = t.match(mt)) return ht(a, c, l);
	if (t.match(/^#+0+$/)) return l + Ge(c, t.length - t.indexOf("0"));
	if (a = t.match(_t)) return i = xt(n, a[1].length).replace(/^([^\.]+)$/, "$1." + bt(a[1])).replace(/\.$/, "." + bt(a[1])).replace(/\.(\d*)$/, function(e, t) {
		return "." + t + yn("0", bt(a[1]).length - t.length);
	}), t.indexOf("0.") === -1 ? i.replace(/^0\./, ".") : i;
	if (t = t.replace(/^#+([0.])/, "$1"), a = t.match(/^(0*)\.(#*)$/)) return l + xt(c, a[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, a[1].length ? "0." : ".");
	if (a = t.match(/^#{1,3},##0(\.?)$/)) return l + lt(Ge(c, 0));
	if (a = t.match(/^#,##0\.([#0]*0)$/)) return n < 0 ? "-" + Tt(e, t, -n) : lt("" + (Math.floor(n) + Ct(n, a[1].length))) + "." + ze(St(n, a[1].length), a[1].length);
	if (a = t.match(/^#,#*,#0/)) return Tt(e, t.replace(/^#,#*,/, ""), n);
	if (a = t.match(/^([0#]+)(\\?-([0#]+))+$/)) return i = Re(Tt(e, t.replace(/[\\-]/g, ""), n)), o = 0, Re(Re(t.replace(/\\/g, "")).replace(/[0#]/g, function(e) {
		return o < i.length ? i.charAt(o++) : e === "0" ? "0" : "";
	}));
	if (t.match(yt)) return i = Tt(e, "##########", n), "(" + i.substr(0, 3) + ") " + i.substr(3, 3) + "-" + i.substr(6);
	var u = "";
	if (a = t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/)) return o = Math.min(a[4].length, 7), s = Qe(c, 10 ** o - 1, !1), i = "" + l, u = At("n", a[1], s[1]), u.charAt(u.length - 1) == " " && (u = u.substr(0, u.length - 1) + "0"), i += u + a[2] + "/" + a[3], u = Ve(s[2], o), u.length < a[4].length && (u = bt(a[4].substr(a[4].length - u.length)) + u), i += u, i;
	if (a = t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/)) return o = Math.min(Math.max(a[1].length, a[4].length), 7), s = Qe(c, 10 ** o - 1, !0), l + (s[0] || (s[1] ? "" : "0")) + " " + (s[1] ? Be(s[1], o) + a[2] + "/" + a[3] + Ve(s[2], o) : yn(" ", 2 * o + 1 + a[2].length + a[3].length));
	if (a = t.match(/^[#0?]+$/)) return i = Ge(n, 0), t.length <= i.length ? i : bt(t.substr(0, t.length - i.length)) + i;
	if (a = t.match(/^([#0?]+)\.([#0]+)$/)) {
		i = "" + n.toFixed(Math.min(a[2].length, 10)).replace(/([^0])0+$/, "$1"), o = i.indexOf(".");
		var d = t.indexOf(".") - o, f = t.length - i.length - d;
		return bt(t.substr(0, d) + i + t.substr(t.length - f));
	}
	if (a = t.match(/^00,000\.([#0]*0)$/)) return o = St(n, a[1].length), n < 0 ? "-" + Tt(e, t, -n) : lt(wt(n)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(e) {
		return "00," + (e.length < 3 ? ze(0, 3 - e.length) : "") + e;
	}) + "." + ze(o, a[1].length);
	switch (t) {
		case "###,##0.00": return Tt(e, "#,##0.00", n);
		case "###,###":
		case "##,###":
		case "#,###":
			var p = lt(Ge(c, 0));
			return p === "0" ? "" : l + p;
		case "###,###.00": return Tt(e, "###,##0.00", n).replace(/^0\./, ".");
		case "#,###.00": return Tt(e, "#,##0.00", n).replace(/^0\./, ".");
	}
	throw Error("unsupported format |" + t + "|");
}
function Et(e, t, n) {
	for (var r = t.length - 1; t.charCodeAt(r - 1) === 44;) --r;
	return At(e, t.substr(0, r), n / 10 ** (3 * (t.length - r)));
}
function Dt(e, t, n) {
	var r = t.replace(ut, ""), i = t.length - r.length;
	return At(e, r, n * 10 ** (2 * i)) + yn("%", i);
}
function Ot(e, t) {
	var n, r = e.indexOf("E") - e.indexOf(".") - 1;
	if (e.match(/^#+0.0E\+0$/)) {
		if (t == 0) return "0.0E+0";
		if (t < 0) return "-" + Ot(e, -t);
		var i = e.indexOf(".");
		i === -1 && (i = e.indexOf("E"));
		var a = Math.floor(Math.log(t) * Math.LOG10E) % i;
		if (a < 0 && (a += i), n = (t / 10 ** a).toPrecision(r + 1 + (i + a) % i), !n.match(/[Ee]/)) {
			var o = Math.floor(Math.log(t) * Math.LOG10E);
			n.indexOf(".") === -1 ? n = n.charAt(0) + "." + n.substr(1) + "E+" + (o - n.length + a) : n += "E+" + (o - a), n = n.replace(/\+-/, "-");
		}
		n = n.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(e, t, n, r) {
			return t + n + r.substr(0, (i + a) % i) + "." + r.substr(a) + "E";
		});
	} else n = t.toExponential(r);
	return e.match(/E\+00$/) && n.match(/e[+-]\d$/) && (n = n.substr(0, n.length - 1) + "0" + n.charAt(n.length - 1)), e.match(/E\-/) && n.match(/e\+/) && (n = n.replace(/e\+/, "e")), n.replace("e", "E");
}
function kt(e, t, n) {
	if (e.charCodeAt(0) === 40 && !t.match(vt)) {
		var r = t.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
		return n >= 0 ? kt("n", r, n) : "(" + kt("n", r, -n) + ")";
	}
	if (t.charCodeAt(t.length - 1) === 44) return Et(e, t, n);
	if (t.indexOf("%") !== -1) return Dt(e, t, n);
	if (t.indexOf("E") !== -1) return Ot(t, n);
	if (t.charCodeAt(0) === 36) return "$" + kt(e, t.substr(t.charAt(1) == " " ? 2 : 1), n);
	var i, a, o, s, c = Math.abs(n), l = n < 0 ? "-" : "";
	if (t.match(/^00+$/)) return l + ze(c, t.length);
	if (t.match(/^[#?]+$/)) return i = "" + n, n === 0 && (i = ""), i.length > t.length ? i : bt(t.substr(0, t.length - i.length)) + i;
	if (a = t.match(mt)) return gt(a, c, l);
	if (t.match(/^#+0+$/)) return l + ze(c, t.length - t.indexOf("0"));
	if (a = t.match(_t)) return i = ("" + n).replace(/^([^\.]+)$/, "$1." + bt(a[1])).replace(/\.$/, "." + bt(a[1])), i = i.replace(/\.(\d*)$/, function(e, t) {
		return "." + t + yn("0", bt(a[1]).length - t.length);
	}), t.indexOf("0.") === -1 ? i.replace(/^0\./, ".") : i;
	if (t = t.replace(/^#+([0.])/, "$1"), a = t.match(/^(0*)\.(#*)$/)) return l + ("" + c).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, a[1].length ? "0." : ".");
	if (a = t.match(/^#{1,3},##0(\.?)$/)) return l + lt("" + c);
	if (a = t.match(/^#,##0\.([#0]*0)$/)) return n < 0 ? "-" + kt(e, t, -n) : lt("" + n) + "." + yn("0", a[1].length);
	if (a = t.match(/^#,#*,#0/)) return kt(e, t.replace(/^#,#*,/, ""), n);
	if (a = t.match(/^([0#]+)(\\?-([0#]+))+$/)) return i = Re(kt(e, t.replace(/[\\-]/g, ""), n)), o = 0, Re(Re(t.replace(/\\/g, "")).replace(/[0#]/g, function(e) {
		return o < i.length ? i.charAt(o++) : e === "0" ? "0" : "";
	}));
	if (t.match(yt)) return i = kt(e, "##########", n), "(" + i.substr(0, 3) + ") " + i.substr(3, 3) + "-" + i.substr(6);
	var u = "";
	if (a = t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/)) return o = Math.min(a[4].length, 7), s = Qe(c, 10 ** o - 1, !1), i = "" + l, u = At("n", a[1], s[1]), u.charAt(u.length - 1) == " " && (u = u.substr(0, u.length - 1) + "0"), i += u + a[2] + "/" + a[3], u = Ve(s[2], o), u.length < a[4].length && (u = bt(a[4].substr(a[4].length - u.length)) + u), i += u, i;
	if (a = t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/)) return o = Math.min(Math.max(a[1].length, a[4].length), 7), s = Qe(c, 10 ** o - 1, !0), l + (s[0] || (s[1] ? "" : "0")) + " " + (s[1] ? Be(s[1], o) + a[2] + "/" + a[3] + Ve(s[2], o) : yn(" ", 2 * o + 1 + a[2].length + a[3].length));
	if (a = t.match(/^[#0?]+$/)) return i = "" + n, t.length <= i.length ? i : bt(t.substr(0, t.length - i.length)) + i;
	if (a = t.match(/^([#0]+)\.([#0]+)$/)) {
		i = "" + n.toFixed(Math.min(a[2].length, 10)).replace(/([^0])0+$/, "$1"), o = i.indexOf(".");
		var d = t.indexOf(".") - o, f = t.length - i.length - d;
		return bt(t.substr(0, d) + i + t.substr(t.length - f));
	}
	if (a = t.match(/^00,000\.([#0]*0)$/)) return n < 0 ? "-" + kt(e, t, -n) : lt("" + n).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(e) {
		return "00," + (e.length < 3 ? ze(0, 3 - e.length) : "") + e;
	}) + "." + ze(0, a[1].length);
	switch (t) {
		case "###,###":
		case "##,###":
		case "#,###":
			var p = lt("" + c);
			return p === "0" ? "" : l + p;
		default: if (t.match(/\.[0#?]*$/)) return kt(e, t.slice(0, t.lastIndexOf(".")), n) + bt(t.slice(t.lastIndexOf(".")));
	}
	throw Error("unsupported format |" + t + "|");
}
function At(e, t, n) {
	return (n | 0) === n ? kt(e, t, n) : Tt(e, t, n);
}
function jt(e) {
	for (var t = [], n = !1, r = 0, i = 0; r < e.length; ++r) switch (e.charCodeAt(r)) {
		case 34:
			n = !n;
			break;
		case 95:
		case 42:
		case 92:
			++r;
			break;
		case 59: t[t.length] = e.substr(i, r - i), i = r + 1;
	}
	if (t[t.length] = e.substr(i), n === !0) throw Error("Format |" + e + "| unterminated string ");
	return t;
}
var Mt = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function Nt(e) {
	for (var t = 0, n = "", r = ""; t < e.length;) switch (n = e.charAt(t)) {
		case "G":
			Ke(e, t) && (t += 6), t++;
			break;
		case "\"":
			for (; e.charCodeAt(++t) !== 34 && t < e.length;);
			++t;
			break;
		case "\\":
			t += 2;
			break;
		case "_":
			t += 2;
			break;
		case "@":
			++t;
			break;
		case "B":
		case "b": if (e.charAt(t + 1) === "1" || e.charAt(t + 1) === "2") return !0;
		case "M":
		case "D":
		case "Y":
		case "H":
		case "S":
		case "E":
		case "m":
		case "d":
		case "y":
		case "h":
		case "s":
		case "e":
		case "g": return !0;
		case "A":
		case "a":
		case "上":
			if (e.substr(t, 3).toUpperCase() === "A/P" || e.substr(t, 5).toUpperCase() === "AM/PM" || e.substr(t, 5).toUpperCase() === "上午/下午") return !0;
			++t;
			break;
		case "[":
			for (r = n; e.charAt(t++) !== "]" && t < e.length;) r += e.charAt(t);
			if (r.match(Mt)) return !0;
			break;
		case ".":
		case "0":
		case "#":
			for (; t < e.length && ("0#?.,E+-%".indexOf(n = e.charAt(++t)) > -1 || n == "\\" && e.charAt(t + 1) == "-" && "0#".indexOf(e.charAt(t + 2)) > -1););
			break;
		case "?":
			for (; e.charAt(++t) === n;);
			break;
		case "*":
			++t, (e.charAt(t) == " " || e.charAt(t) == "*") && ++t;
			break;
		case "(":
		case ")":
			++t;
			break;
		case "1":
		case "2":
		case "3":
		case "4":
		case "5":
		case "6":
		case "7":
		case "8":
		case "9":
			for (; t < e.length && "0123456789".indexOf(e.charAt(++t)) > -1;);
			break;
		case " ":
			++t;
			break;
		default: ++t;
	}
	return !1;
}
function Pt(e, t, n, r) {
	for (var i = [], a = "", o = 0, s = "", c = "t", l, u, d, f = "H"; o < e.length;) switch (s = e.charAt(o)) {
		case "G":
			if (!Ke(e, o)) throw Error("unrecognized character " + s + " in " + e);
			i[i.length] = {
				t: "G",
				v: "General"
			}, o += 7;
			break;
		case "\"":
			for (a = ""; (d = e.charCodeAt(++o)) !== 34 && o < e.length;) a += String.fromCharCode(d);
			i[i.length] = {
				t: "t",
				v: a
			}, ++o;
			break;
		case "\\":
			var p = e.charAt(++o), m = p === "(" || p === ")" ? p : "t";
			i[i.length] = {
				t: m,
				v: p
			}, ++o;
			break;
		case "_":
			i[i.length] = {
				t: "t",
				v: " "
			}, o += 2;
			break;
		case "@":
			i[i.length] = {
				t: "T",
				v: t
			}, ++o;
			break;
		case "B":
		case "b": if (e.charAt(o + 1) === "1" || e.charAt(o + 1) === "2") {
			if (l == null && (l = et(t, n, e.charAt(o + 1) === "2"), l == null)) return "";
			i[i.length] = {
				t: "X",
				v: e.substr(o, 2)
			}, c = s, o += 2;
			break;
		}
		case "M":
		case "D":
		case "Y":
		case "H":
		case "S":
		case "E": s = s.toLowerCase();
		case "m":
		case "d":
		case "y":
		case "h":
		case "s":
		case "e":
		case "g":
			if (t < 0 || l == null && (l = et(t, n), l == null)) return "";
			for (a = s; ++o < e.length && e.charAt(o).toLowerCase() === s;) a += s;
			s === "m" && c.toLowerCase() === "h" && (s = "M"), s === "h" && (s = f), i[i.length] = {
				t: s,
				v: a
			}, c = s;
			break;
		case "A":
		case "a":
		case "上":
			var h = {
				t: s,
				v: s
			};
			if (l ??= et(t, n), e.substr(o, 3).toUpperCase() === "A/P" ? (l != null && (h.v = l.H >= 12 ? e.charAt(o + 2) : s), h.t = "T", f = "h", o += 3) : e.substr(o, 5).toUpperCase() === "AM/PM" ? (l != null && (h.v = l.H >= 12 ? "PM" : "AM"), h.t = "T", o += 5, f = "h") : e.substr(o, 5).toUpperCase() === "上午/下午" ? (l != null && (h.v = l.H >= 12 ? "下午" : "上午"), h.t = "T", o += 5, f = "h") : (h.t = "t", ++o), l == null && h.t === "T") return "";
			i[i.length] = h, c = s;
			break;
		case "[":
			for (a = s; e.charAt(o++) !== "]" && o < e.length;) a += e.charAt(o);
			if (a.slice(-1) !== "]") throw "unterminated \"[\" block: |" + a + "|";
			if (a.match(Mt)) {
				if (l == null && (l = et(t, n), l == null)) return "";
				i[i.length] = {
					t: "Z",
					v: a.toLowerCase()
				}, c = a.charAt(1);
			} else a.indexOf("$") > -1 && (a = (a.match(/\$([^-\[\]]*)/) || [])[1] || "$", Nt(e) || (i[i.length] = {
				t: "t",
				v: a
			}));
			break;
		case ".": if (l != null) {
			for (a = s; ++o < e.length && (s = e.charAt(o)) === "0";) a += s;
			i[i.length] = {
				t: "s",
				v: a
			};
			break;
		}
		case "0":
		case "#":
			for (a = s; ++o < e.length && "0#?.,E+-%".indexOf(s = e.charAt(o)) > -1;) a += s;
			i[i.length] = {
				t: "n",
				v: a
			};
			break;
		case "?":
			for (a = s; e.charAt(++o) === s;) a += s;
			i[i.length] = {
				t: s,
				v: a
			}, c = s;
			break;
		case "*":
			++o, (e.charAt(o) == " " || e.charAt(o) == "*") && ++o;
			break;
		case "(":
		case ")":
			i[i.length] = {
				t: r === 1 ? "t" : s,
				v: s
			}, ++o;
			break;
		case "1":
		case "2":
		case "3":
		case "4":
		case "5":
		case "6":
		case "7":
		case "8":
		case "9":
			for (a = s; o < e.length && "0123456789".indexOf(e.charAt(++o)) > -1;) a += e.charAt(o);
			i[i.length] = {
				t: "D",
				v: a
			};
			break;
		case " ":
			i[i.length] = {
				t: s,
				v: s
			}, ++o;
			break;
		case "$":
			i[i.length] = {
				t: "t",
				v: "$"
			}, ++o;
			break;
		default:
			if (",$-+/():!^&'~{}<>=€acfijklopqrtuvwxzP".indexOf(s) === -1) throw Error("unrecognized character " + s + " in " + e);
			i[i.length] = {
				t: "t",
				v: s
			}, ++o;
	}
	var g = 0, _ = 0, v;
	for (o = i.length - 1, c = "t"; o >= 0; --o) switch (i[o].t) {
		case "h":
		case "H":
			i[o].t = f, c = "h", g < 1 && (g = 1);
			break;
		case "s": (v = i[o].v.match(/\.0+$/)) && (_ = Math.max(_, v[0].length - 1), g = 4), g < 3 && (g = 3);
		case "d":
		case "y":
		case "e":
			c = i[o].t;
			break;
		case "M":
			c = i[o].t, g < 2 && (g = 2);
			break;
		case "m":
			c === "s" && (i[o].t = "M", g < 2 && (g = 2));
			break;
		case "X": break;
		case "Z": g < 1 && i[o].v.match(/[Hh]/) && (g = 1), g < 2 && i[o].v.match(/[Mm]/) && (g = 2), g < 3 && i[o].v.match(/[Ss]/) && (g = 3);
	}
	var y;
	switch (g) {
		case 0: break;
		case 1:
		case 2:
		case 3:
			l.u >= .5 && (l.u = 0, ++l.S), l.S >= 60 && (l.S = 0, ++l.M), l.M >= 60 && (l.M = 0, ++l.H), l.H >= 24 && (l.H = 0, ++l.D, y = et(l.D), y.u = l.u, y.S = l.S, y.M = l.M, y.H = l.H, l = y);
			break;
		case 4:
			switch (_) {
				case 1:
					l.u = Math.round(l.u * 10) / 10;
					break;
				case 2:
					l.u = Math.round(l.u * 100) / 100;
					break;
				case 3: l.u = Math.round(l.u * 1e3) / 1e3;
			}
			l.u >= 1 && (l.u = 0, ++l.S), l.S >= 60 && (l.S = 0, ++l.M), l.M >= 60 && (l.M = 0, ++l.H), l.H >= 24 && (l.H = 0, ++l.D, y = et(l.D), y.u = l.u, y.S = l.S, y.M = l.M, y.H = l.H, l = y);
	}
	var b = "", x;
	for (o = 0; o < i.length; ++o) switch (i[o].t) {
		case "t":
		case "T":
		case " ":
		case "D": break;
		case "X":
			i[o].v = "", i[o].t = ";";
			break;
		case "d":
		case "m":
		case "y":
		case "h":
		case "H":
		case "M":
		case "s":
		case "e":
		case "b":
		case "Z":
			i[o].v = ct(i[o].t.charCodeAt(0), i[o].v, l, _), i[o].t = "t";
			break;
		case "n":
		case "?":
			for (x = o + 1; i[x] != null && ((s = i[x].t) === "?" || s === "D" || (s === " " || s === "t") && i[x + 1] != null && (i[x + 1].t === "?" || i[x + 1].t === "t" && i[x + 1].v === "/") || i[o].t === "(" && (s === " " || s === "n" || s === ")") || s === "t" && (i[x].v === "/" || i[x].v === " " && i[x + 1] != null && i[x + 1].t == "?"));) i[o].v += i[x].v, i[x] = {
				v: "",
				t: ";"
			}, ++x;
			b += i[o].v, o = x - 1;
			break;
		case "G": i[o].t = "t", i[o].v = ot(t, n);
	}
	var S = "", C, w;
	if (b.length > 0) {
		b.charCodeAt(0) == 40 ? (C = t < 0 && b.charCodeAt(0) === 45 ? -t : t, w = At("n", b, C)) : (C = t < 0 && r > 1 ? -t : t, w = At("n", b, C), C < 0 && i[0] && i[0].t == "t" && (w = w.substr(1), i[0].v = "-" + i[0].v)), x = w.length - 1;
		var T = i.length;
		for (o = 0; o < i.length; ++o) if (i[o] != null && i[o].t != "t" && i[o].v.indexOf(".") > -1) {
			T = o;
			break;
		}
		var E = i.length;
		if (T === i.length && w.indexOf("E") === -1) {
			for (o = i.length - 1; o >= 0; --o) i[o] != null && "n?".indexOf(i[o].t) !== -1 && (x >= i[o].v.length - 1 ? (x -= i[o].v.length, i[o].v = w.substr(x + 1, i[o].v.length)) : x < 0 ? i[o].v = "" : (i[o].v = w.substr(0, x + 1), x = -1), i[o].t = "t", E = o);
			x >= 0 && E < i.length && (i[E].v = w.substr(0, x + 1) + i[E].v);
		} else if (T !== i.length && w.indexOf("E") === -1) {
			for (x = w.indexOf(".") - 1, o = T; o >= 0; --o) if (i[o] != null && "n?".indexOf(i[o].t) !== -1) {
				for (u = i[o].v.indexOf(".") > -1 && o === T ? i[o].v.indexOf(".") - 1 : i[o].v.length - 1, S = i[o].v.substr(u + 1); u >= 0; --u) x >= 0 && (i[o].v.charAt(u) === "0" || i[o].v.charAt(u) === "#") && (S = w.charAt(x--) + S);
				i[o].v = S, i[o].t = "t", E = o;
			}
			for (x >= 0 && E < i.length && (i[E].v = w.substr(0, x + 1) + i[E].v), x = w.indexOf(".") + 1, o = T; o < i.length; ++o) if (!(i[o] == null || "n?(".indexOf(i[o].t) === -1 && o !== T)) {
				for (u = i[o].v.indexOf(".") > -1 && o === T ? i[o].v.indexOf(".") + 1 : 0, S = i[o].v.substr(0, u); u < i[o].v.length; ++u) x < w.length && (S += w.charAt(x++));
				i[o].v = S, i[o].t = "t", E = o;
			}
		}
	}
	for (o = 0; o < i.length; ++o) i[o] != null && "n?".indexOf(i[o].t) > -1 && (C = r > 1 && t < 0 && o > 0 && i[o - 1].v === "-" ? -t : t, i[o].v = At(i[o].t, i[o].v, C), i[o].t = "t");
	var D = "";
	for (o = 0; o !== i.length; ++o) i[o] != null && (D += i[o].v);
	return D;
}
var Ft = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function It(e, t) {
	if (t == null) return !1;
	var n = parseFloat(t[2]);
	switch (t[1]) {
		case "=":
			if (e == n) return !0;
			break;
		case ">":
			if (e > n) return !0;
			break;
		case "<":
			if (e < n) return !0;
			break;
		case "<>":
			if (e != n) return !0;
			break;
		case ">=":
			if (e >= n) return !0;
			break;
		case "<=": if (e <= n) return !0;
	}
	return !1;
}
function Lt(e, t) {
	var n = jt(e), r = n.length, i = n[r - 1].indexOf("@");
	if (r < 4 && i > -1 && --r, n.length > 4) throw Error("cannot find right format for |" + n.join("|") + "|");
	if (typeof t != "number") return [4, n.length === 4 || i > -1 ? n[n.length - 1] : "@"];
	switch (typeof t == "number" && !isFinite(t) && (t = 0), n.length) {
		case 1:
			n = i > -1 ? [
				"General",
				"General",
				"General",
				n[0]
			] : [
				n[0],
				n[0],
				n[0],
				"@"
			];
			break;
		case 2:
			n = i > -1 ? [
				n[0],
				n[0],
				n[0],
				n[1]
			] : [
				n[0],
				n[1],
				n[0],
				"@"
			];
			break;
		case 3: n = i > -1 ? [
			n[0],
			n[1],
			n[0],
			n[2]
		] : [
			n[0],
			n[1],
			n[2],
			"@"
		];
	}
	var a = t > 0 ? n[0] : t < 0 ? n[1] : n[2];
	if (n[0].indexOf("[") === -1 && n[1].indexOf("[") === -1) return [r, a];
	if (n[0].match(/\[[=<>]/) != null || n[1].match(/\[[=<>]/) != null) {
		var o = n[0].match(Ft), s = n[1].match(Ft);
		return It(t, o) ? [r, n[0]] : It(t, s) ? [r, n[1]] : [r, n[o != null && s != null ? 2 : 1]];
	}
	return [r, a];
}
function Rt(e, t, n) {
	n ??= {};
	var r = "";
	switch (typeof e) {
		case "string":
			r = e == "m/d/yy" && n.dateNF ? n.dateNF : e;
			break;
		case "number": r = e == 14 && n.dateNF ? n.dateNF : (n.table == null ? U : n.table)[e], r ??= n.table && n.table[Xe[e]] || U[Xe[e]], r ??= Ze[e] || "General";
	}
	if (Ke(r, 0)) return ot(t, n);
	t instanceof Date && (t = un(t, n.date1904));
	var i = Lt(r, t);
	if (Ke(i[1])) return ot(t, n);
	if (t === !0) t = "TRUE";
	else if (t === !1) t = "FALSE";
	else if (t === "" || t == null) return "";
	else if (isNaN(t) && i[1].indexOf("0") > -1) return "#NUM!";
	else if (!isFinite(t) && i[1].indexOf("0") > -1) return "#DIV/0!";
	return Pt(i[1], t, n, i[0]);
}
function zt(e, t) {
	if (typeof t != "number") {
		t = +t || -1;
		for (var n = 0; n < 392; ++n) {
			if (U[n] == null) {
				t < 0 && (t = n);
				continue;
			}
			if (U[n] == e) {
				t = n;
				break;
			}
		}
		t < 0 && (t = 391);
	}
	return U[t] = e, t;
}
function Bt(e) {
	for (var t = 0; t != 392; ++t) e[t] !== void 0 && zt(e[t], t);
}
function Vt() {
	U = Ye();
}
var Ht = {
	format: Rt,
	load: zt,
	_table: U,
	load_table: Bt,
	init_table: Vt,
	parse_date_code: et,
	is_date: Nt,
	get_table: function() {
		return Ht._table = U;
	}
}, Ut = {
	5: "\"$\"#,##0_);\\(\"$\"#,##0\\)",
	6: "\"$\"#,##0_);[Red]\\(\"$\"#,##0\\)",
	7: "\"$\"#,##0.00_);\\(\"$\"#,##0.00\\)",
	8: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
	23: "General",
	24: "General",
	25: "General",
	26: "General",
	27: "m/d/yy",
	28: "m/d/yy",
	29: "m/d/yy",
	30: "m/d/yy",
	31: "m/d/yy",
	32: "h:mm:ss",
	33: "h:mm:ss",
	34: "h:mm:ss",
	35: "h:mm:ss",
	36: "m/d/yy",
	41: "_(* #,##0_);_(* (#,##0);_(* \"-\"_);_(@_)",
	42: "_(\"$\"* #,##0_);_(\"$\"* (#,##0);_(\"$\"* \"-\"_);_(@_)",
	43: "_(* #,##0.00_);_(* (#,##0.00);_(* \"-\"??_);_(@_)",
	44: "_(\"$\"* #,##0.00_);_(\"$\"* (#,##0.00);_(\"$\"* \"-\"??_);_(@_)",
	50: "m/d/yy",
	51: "m/d/yy",
	52: "m/d/yy",
	53: "m/d/yy",
	54: "m/d/yy",
	55: "m/d/yy",
	56: "m/d/yy",
	57: "m/d/yy",
	58: "m/d/yy",
	59: "0",
	60: "0.00",
	61: "#,##0",
	62: "#,##0.00",
	63: "\"$\"#,##0_);\\(\"$\"#,##0\\)",
	64: "\"$\"#,##0_);[Red]\\(\"$\"#,##0\\)",
	65: "\"$\"#,##0.00_);\\(\"$\"#,##0.00\\)",
	66: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
	67: "0%",
	68: "0.00%",
	69: "# ?/?",
	70: "# ??/??",
	71: "m/d/yy",
	72: "m/d/yy",
	73: "d-mmm-yy",
	74: "d-mmm",
	75: "mmm-yy",
	76: "h:mm",
	77: "h:mm:ss",
	78: "m/d/yy h:mm",
	79: "mm:ss",
	80: "[h]:mm:ss",
	81: "mmss.0"
}, Wt = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g;
function Gt(e) {
	var t = typeof e == "number" ? U[e] : e;
	return t = t.replace(Wt, "(\\d+)"), Wt.lastIndex = 0, RegExp("^" + t + "$");
}
function Kt(e, t, n) {
	var r = -1, i = -1, a = -1, o = -1, s = -1, c = -1;
	(t.match(Wt) || []).forEach(function(e, t) {
		var l = parseInt(n[t + 1], 10);
		switch (e.toLowerCase().charAt(0)) {
			case "y":
				r = l;
				break;
			case "d":
				a = l;
				break;
			case "h":
				o = l;
				break;
			case "s":
				c = l;
				break;
			case "m": o >= 0 ? s = l : i = l;
		}
	}), Wt.lastIndex = 0, c >= 0 && s == -1 && i >= 0 && (s = i, i = -1);
	var l = ("" + (r >= 0 ? r : (/* @__PURE__ */ new Date()).getFullYear())).slice(-4) + "-" + ("00" + (i >= 1 ? i : 1)).slice(-2) + "-" + ("00" + (a >= 1 ? a : 1)).slice(-2);
	l.length == 7 && (l = "0" + l), l.length == 8 && (l = "20" + l);
	var u = ("00" + (o >= 0 ? o : 0)).slice(-2) + ":" + ("00" + (s >= 0 ? s : 0)).slice(-2) + ":" + ("00" + (c >= 0 ? c : 0)).slice(-2);
	return o == -1 && s == -1 && c == -1 ? l : r == -1 && i == -1 && a == -1 ? u : l + "T" + u;
}
var qt = { "d.m": "d\\.m" };
function Jt(e, t) {
	return zt(qt[e] || e, t);
}
var Yt = /*#__PURE__*/ (function() {
	var e = {};
	e.version = "1.2.0";
	function t() {
		for (var e = 0, t = Array(256), n = 0; n != 256; ++n) e = n, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, t[n] = e;
		return typeof Int32Array < "u" ? new Int32Array(t) : t;
	}
	var n = t();
	function r(e) {
		var t = 0, n = 0, r = 0, i = typeof Int32Array < "u" ? /* @__PURE__ */ new Int32Array(4096) : Array(4096);
		for (r = 0; r != 256; ++r) i[r] = e[r];
		for (r = 0; r != 256; ++r) for (n = e[r], t = 256 + r; t < 4096; t += 256) n = i[t] = n >>> 8 ^ e[n & 255];
		var a = [];
		for (r = 1; r != 16; ++r) a[r - 1] = typeof Int32Array < "u" && typeof i.subarray == "function" ? i.subarray(r * 256, r * 256 + 256) : i.slice(r * 256, r * 256 + 256);
		return a;
	}
	var i = r(n), a = i[0], o = i[1], s = i[2], c = i[3], l = i[4], u = i[5], d = i[6], f = i[7], p = i[8], m = i[9], h = i[10], g = i[11], _ = i[12], v = i[13], y = i[14];
	function b(e, t) {
		for (var r = t ^ -1, i = 0, a = e.length; i < a;) r = r >>> 8 ^ n[(r ^ e.charCodeAt(i++)) & 255];
		return ~r;
	}
	function x(e, t) {
		for (var r = t ^ -1, i = e.length - 15, b = 0; b < i;) r = y[e[b++] ^ r & 255] ^ v[e[b++] ^ r >> 8 & 255] ^ _[e[b++] ^ r >> 16 & 255] ^ g[e[b++] ^ r >>> 24] ^ h[e[b++]] ^ m[e[b++]] ^ p[e[b++]] ^ f[e[b++]] ^ d[e[b++]] ^ u[e[b++]] ^ l[e[b++]] ^ c[e[b++]] ^ s[e[b++]] ^ o[e[b++]] ^ a[e[b++]] ^ n[e[b++]];
		for (i += 15; b < i;) r = r >>> 8 ^ n[(r ^ e[b++]) & 255];
		return ~r;
	}
	function S(e, t) {
		for (var r = t ^ -1, i = 0, a = e.length, o = 0, s = 0; i < a;) o = e.charCodeAt(i++), o < 128 ? r = r >>> 8 ^ n[(r ^ o) & 255] : o < 2048 ? (r = r >>> 8 ^ n[(r ^ (192 | o >> 6 & 31)) & 255], r = r >>> 8 ^ n[(r ^ (128 | o & 63)) & 255]) : o >= 55296 && o < 57344 ? (o = (o & 1023) + 64, s = e.charCodeAt(i++) & 1023, r = r >>> 8 ^ n[(r ^ (240 | o >> 8 & 7)) & 255], r = r >>> 8 ^ n[(r ^ (128 | o >> 2 & 63)) & 255], r = r >>> 8 ^ n[(r ^ (128 | s >> 6 & 15 | (o & 3) << 4)) & 255], r = r >>> 8 ^ n[(r ^ (128 | s & 63)) & 255]) : (r = r >>> 8 ^ n[(r ^ (224 | o >> 12 & 15)) & 255], r = r >>> 8 ^ n[(r ^ (128 | o >> 6 & 63)) & 255], r = r >>> 8 ^ n[(r ^ (128 | o & 63)) & 255]);
		return ~r;
	}
	return e.table = n, e.bstr = b, e.buf = x, e.str = S, e;
})(), W = /*#__PURE__*/ (function() {
	var e = {};
	e.version = "1.2.2";
	function t(e, t) {
		for (var n = e.split("/"), r = t.split("/"), i = 0, a = 0, o = Math.min(n.length, r.length); i < o; ++i) {
			if (a = n[i].length - r[i].length) return a;
			if (n[i] != r[i]) return n[i] < r[i] ? -1 : 1;
		}
		return n.length - r.length;
	}
	function n(e) {
		if (e.charAt(e.length - 1) == "/") return e.slice(0, -1).indexOf("/") === -1 ? e : n(e.slice(0, -1));
		var t = e.lastIndexOf("/");
		return t === -1 ? e : e.slice(0, t + 1);
	}
	function r(e) {
		if (e.charAt(e.length - 1) == "/") return r(e.slice(0, -1));
		var t = e.lastIndexOf("/");
		return t === -1 ? e : e.slice(t + 1);
	}
	function i(e, t) {
		typeof t == "string" && (t = new Date(t));
		var n = t.getHours();
		n = n << 6 | t.getMinutes(), n = n << 5 | t.getSeconds() >>> 1, e.write_shift(2, n);
		var r = t.getFullYear() - 1980;
		r = r << 4 | t.getMonth() + 1, r = r << 5 | t.getDate(), e.write_shift(2, r);
	}
	function a(e) {
		var t = e.read_shift(2) & 65535, n = e.read_shift(2) & 65535, r = /* @__PURE__ */ new Date(), i = n & 31;
		n >>>= 5;
		var a = n & 15;
		n >>>= 4, r.setMilliseconds(0), r.setFullYear(n + 1980), r.setMonth(a - 1), r.setDate(i);
		var o = t & 31;
		t >>>= 5;
		var s = t & 63;
		return t >>>= 6, r.setHours(t), r.setMinutes(s), r.setSeconds(o << 1), r;
	}
	function o(e) {
		Di(e, 0);
		for (var t = {}, n = 0; e.l <= e.length - 4;) {
			var r = e.read_shift(2), i = e.read_shift(2), a = e.l + i, o = {};
			switch (r) {
				case 21589:
					n = e.read_shift(1), n & 1 && (o.mtime = e.read_shift(4)), i > 5 && (n & 2 && (o.atime = e.read_shift(4)), n & 4 && (o.ctime = e.read_shift(4))), o.mtime && (o.mt = /* @__PURE__ */ new Date(o.mtime * 1e3));
					break;
				case 1:
					var s = e.read_shift(4), c = e.read_shift(4);
					o.usz = c * 2 ** 32 + s, s = e.read_shift(4), c = e.read_shift(4), o.csz = c * 2 ** 32 + s;
			}
			e.l = a, t[r] = o;
		}
		return t;
	}
	var s;
	function c() {
		return s ||= Xt;
	}
	function l(e, t) {
		if (e[0] == 80 && e[1] == 75) return He(e, t);
		if ((e[0] | 32) == 109 && (e[1] | 32) == 105) return Xe(e, t);
		if (e.length < 512) throw Error("CFB file size " + e.length + " < 512");
		var n = 3, r = 512, i = 0, a = 0, o = 0, s = 0, c = 0, l = [], m = e.slice(0, 512);
		Di(m, 0);
		var g = u(m);
		switch (n = g[0], n) {
			case 3:
				r = 512;
				break;
			case 4:
				r = 4096;
				break;
			case 0: if (g[1] == 0) return He(e, t);
			default: throw Error("Major Version: Expected 3 or 4 saw " + n);
		}
		r !== 512 && (m = e.slice(0, r), Di(m, 28));
		var y = e.slice(0, r);
		d(m, n);
		var b = m.read_shift(4, "i");
		if (n === 3 && b !== 0) throw Error("# Directory Sectors: Expected 0 saw " + b);
		m.l += 4, o = m.read_shift(4, "i"), m.l += 4, m.chk("00100000", "Mini Stream Cutoff Size: "), s = m.read_shift(4, "i"), i = m.read_shift(4, "i"), c = m.read_shift(4, "i"), a = m.read_shift(4, "i");
		for (var x = -1, S = 0; S < 109 && (x = m.read_shift(4, "i"), !(x < 0)); ++S) l[S] = x;
		var C = f(e, r);
		h(c, a, C, r, l);
		var w = _(C, o, l, r);
		o < w.length && (w[o].name = "!Directory"), i > 0 && s !== O && (w[s].name = "!MiniFAT"), w[l[0]].name = "!FAT", w.fat_addrs = l, w.ssz = r;
		var T = {}, E = [], D = [], k = [];
		v(o, w, C, E, i, T, D, s), p(D, k, E), E.shift();
		var A = {
			FileIndex: D,
			FullPaths: k
		};
		return t && t.raw && (A.raw = {
			header: y,
			sectors: C
		}), A;
	}
	function u(e) {
		if (e[e.l] == 80 && e[e.l + 1] == 75) return [0, 0];
		e.chk(k, "Header Signature: "), e.l += 16;
		var t = e.read_shift(2, "u");
		return [e.read_shift(2, "u"), t];
	}
	function d(e, t) {
		var n = 9;
		switch (e.l += 2, n = e.read_shift(2)) {
			case 9:
				if (t != 3) throw Error("Sector Shift: Expected 9 saw " + n);
				break;
			case 12:
				if (t != 4) throw Error("Sector Shift: Expected 12 saw " + n);
				break;
			default: throw Error("Sector Shift: Expected 9 or 12 saw " + n);
		}
		e.chk("0600", "Mini Sector Shift: "), e.chk("000000000000", "Reserved: ");
	}
	function f(e, t) {
		for (var n = Math.ceil(e.length / t) - 1, r = [], i = 1; i < n; ++i) r[i - 1] = e.slice(i * t, (i + 1) * t);
		return r[n - 1] = e.slice(n * t), r;
	}
	function p(e, t, n) {
		for (var r = 0, i = 0, a = 0, o = 0, s = 0, c = n.length, l = [], u = []; r < c; ++r) l[r] = u[r] = r, t[r] = n[r];
		for (; s < u.length; ++s) r = u[s], i = e[r].L, a = e[r].R, o = e[r].C, l[r] === r && (i !== -1 && l[i] !== i && (l[r] = l[i]), a !== -1 && l[a] !== a && (l[r] = l[a])), o !== -1 && (l[o] = r), i !== -1 && r != l[r] && (l[i] = l[r], u.lastIndexOf(i) < s && u.push(i)), a !== -1 && r != l[r] && (l[a] = l[r], u.lastIndexOf(a) < s && u.push(a));
		for (r = 1; r < c; ++r) l[r] === r && (a !== -1 && l[a] !== a ? l[r] = l[a] : i !== -1 && l[i] !== i && (l[r] = l[i]));
		for (r = 1; r < c; ++r) if (e[r].type !== 0) {
			if (s = r, s != l[s]) do
				s = l[s], t[r] = t[s] + "/" + t[r];
			while (s !== 0 && l[s] !== -1 && s != l[s]);
			l[r] = -1;
		}
		for (t[0] += "/", r = 1; r < c; ++r) e[r].type !== 2 && (t[r] += "/");
	}
	function m(e, t, n) {
		for (var r = e.start, i = e.size, a = [], o = r; n && i > 0 && o >= 0;) a.push(t.slice(o * D, o * D + D)), i -= D, o = yi(n, o * 4);
		return a.length === 0 ? q(0) : H(a).slice(0, e.size);
	}
	function h(e, t, n, r, i) {
		var a = O;
		if (e === O) {
			if (t !== 0) throw Error("DIFAT chain shorter than expected");
		} else if (e !== -1) {
			var o = n[e], s = (r >>> 2) - 1;
			if (!o) return;
			for (var c = 0; c < s && (a = yi(o, c * 4)) !== O; ++c) i.push(a);
			t >= 1 && h(yi(o, r - 4), t - 1, n, r, i);
		}
	}
	function g(e, t, n, r, i) {
		var a = [], o = [];
		i ||= [];
		var s = r - 1, c = 0, l = 0;
		for (c = t; c >= 0;) {
			i[c] = !0, a[a.length] = c, o.push(e[c]);
			var u = n[Math.floor(c * 4 / r)];
			if (l = c * 4 & s, r < 4 + l) throw Error("FAT boundary crossed: " + c + " 4 " + r);
			if (!e[u]) break;
			c = yi(e[u], l);
		}
		return {
			nodes: a,
			data: Jr([o])
		};
	}
	function _(e, t, n, r) {
		var i = e.length, a = [], o = [], s = [], c = [], l = r - 1, u = 0, d = 0, f = 0, p = 0;
		for (u = 0; u < i; ++u) if (s = [], f = u + t, f >= i && (f -= i), !o[f]) {
			c = [];
			var m = [];
			for (d = f; d >= 0;) {
				m[d] = !0, o[d] = !0, s[s.length] = d, c.push(e[d]);
				var h = n[Math.floor(d * 4 / r)];
				if (p = d * 4 & l, r < 4 + p) throw Error("FAT boundary crossed: " + d + " 4 " + r);
				if (!e[h] || (d = yi(e[h], p), m[d])) break;
			}
			a[f] = {
				nodes: s,
				data: Jr([c])
			};
		}
		return a;
	}
	function v(e, t, n, r, i, a, o, s) {
		for (var c = 0, l = r.length ? 2 : 0, u = t[e].data, d = 0, f = 0, p; d < u.length; d += 128) {
			var h = u.slice(d, d + 128);
			Di(h, 64), f = h.read_shift(2), p = Xr(h, 0, f - l), r.push(p);
			var _ = {
				name: p,
				type: h.read_shift(1),
				color: h.read_shift(1),
				L: h.read_shift(4, "i"),
				R: h.read_shift(4, "i"),
				C: h.read_shift(4, "i"),
				clsid: h.read_shift(16),
				state: h.read_shift(4, "i"),
				start: 0,
				size: 0
			};
			h.read_shift(2) + h.read_shift(2) + h.read_shift(2) + h.read_shift(2) !== 0 && (_.ct = y(h, h.l - 8)), h.read_shift(2) + h.read_shift(2) + h.read_shift(2) + h.read_shift(2) !== 0 && (_.mt = y(h, h.l - 8)), _.start = h.read_shift(4, "i"), _.size = h.read_shift(4, "i"), _.size < 0 && _.start < 0 && (_.size = _.type = 0, _.start = O, _.name = ""), _.type === 5 ? (c = _.start, i > 0 && c !== O && (t[c].name = "!StreamData")) : _.size >= 4096 ? (_.storage = "fat", t[_.start] === void 0 && (t[_.start] = g(n, _.start, t.fat_addrs, t.ssz)), t[_.start].name = _.name, _.content = t[_.start].data.slice(0, _.size)) : (_.storage = "minifat", _.size < 0 ? _.size = 0 : c !== O && _.start !== O && t[c] && (_.content = m(_, t[c].data, (t[s] || {}).data))), _.content && Di(_.content, 0), a[p] = _, o.push(_);
		}
	}
	function y(e, t) {
		return /* @__PURE__ */ new Date((vi(e, t + 4) / 1e7 * 2 ** 32 + vi(e, t) / 1e7 - 11644473600) * 1e3);
	}
	function b(e, t) {
		return c(), l(s.readFileSync(e), t);
	}
	function x(e, t) {
		var n = t && t.type;
		switch (n || V && Buffer.isBuffer(e) && (n = "buffer"), n || "base64") {
			case "file": return b(e, t);
			case "base64": return l(Ae(Te(e)), t);
			case "binary": return l(Ae(e), t);
		}
		return l(e, t);
	}
	function S(e, t) {
		var n = t || {}, r = n.root || "Root Entry";
		if (e.FullPaths ||= [], e.FileIndex ||= [], e.FullPaths.length !== e.FileIndex.length) throw Error("inconsistent CFB structure");
		e.FullPaths.length === 0 && (e.FullPaths[0] = r + "/", e.FileIndex[0] = {
			name: r,
			type: 5
		}), n.CLSID && (e.FileIndex[0].clsid = n.CLSID), C(e);
	}
	function C(e) {
		var t = "Sh33tJ5";
		if (!W.find(e, "/" + t)) {
			var n = q(4);
			n[0] = 55, n[1] = n[3] = 50, n[2] = 54, e.FileIndex.push({
				name: t,
				type: 2,
				content: n,
				size: 4,
				L: 69,
				R: 69,
				C: 69
			}), e.FullPaths.push(e.FullPaths[0] + t), w(e);
		}
	}
	function w(e, i) {
		S(e);
		for (var a = !1, o = !1, s = e.FullPaths.length - 1; s >= 0; --s) {
			var c = e.FileIndex[s];
			switch (c.type) {
				case 0:
					o ? a = !0 : (e.FileIndex.pop(), e.FullPaths.pop());
					break;
				case 1:
				case 2:
				case 5:
					o = !0, isNaN(c.R * c.L * c.C) && (a = !0), c.R > -1 && c.L > -1 && c.R == c.L && (a = !0);
					break;
				default: a = !0;
			}
		}
		if (!(!a && !i)) {
			var l = new Date(1987, 1, 19), u = 0, d = Object.create ? Object.create(null) : {}, f = [];
			for (s = 0; s < e.FullPaths.length; ++s) d[e.FullPaths[s]] = !0, e.FileIndex[s].type !== 0 && f.push([e.FullPaths[s], e.FileIndex[s]]);
			for (s = 0; s < f.length; ++s) {
				var p = n(f[s][0]);
				for (o = d[p]; !o;) {
					for (; n(p) && !d[n(p)];) p = n(p);
					f.push([p, {
						name: r(p).replace("/", ""),
						type: 1,
						clsid: j,
						ct: l,
						mt: l,
						content: null
					}]), d[p] = !0, p = n(f[s][0]), o = d[p];
				}
			}
			for (f.sort(function(e, n) {
				return t(e[0], n[0]);
			}), e.FullPaths = [], e.FileIndex = [], s = 0; s < f.length; ++s) e.FullPaths[s] = f[s][0], e.FileIndex[s] = f[s][1];
			for (s = 0; s < f.length; ++s) {
				var m = e.FileIndex[s], h = e.FullPaths[s];
				if (m.name = r(h).replace("/", ""), m.L = m.R = m.C = -(m.color = 1), m.size = m.content ? m.content.length : 0, m.start = 0, m.clsid = m.clsid || j, s === 0) m.C = f.length > 1 ? 1 : -1, m.size = 0, m.type = 5;
				else if (h.slice(-1) == "/") {
					for (u = s + 1; u < f.length && n(e.FullPaths[u]) != h; ++u);
					for (m.C = u >= f.length ? -1 : u, u = s + 1; u < f.length && n(e.FullPaths[u]) != n(h); ++u);
					m.R = u >= f.length ? -1 : u, m.type = 1;
				} else n(e.FullPaths[s + 1] || "") == n(h) && (m.R = s + 1), m.type = 2;
			}
		}
	}
	function T(e, t) {
		var n = t || {};
		if (n.fileType == "mad") return Ze(e, n);
		if (w(e), n.fileType === "zip") return We(e, n);
		var r = (function(e) {
			for (var t = 0, n = 0, r = 0; r < e.FileIndex.length; ++r) {
				var i = e.FileIndex[r];
				if (i.content) {
					var a = i.content.length;
					a > 0 && (a < 4096 ? t += a + 63 >> 6 : n += a + 511 >> 9);
				}
			}
			for (var o = e.FullPaths.length + 3 >> 2, s = t + 7 >> 3, c = t + 127 >> 7, l = s + n + o + c, u = l + 127 >> 7, d = u <= 109 ? 0 : Math.ceil((u - 109) / 127); l + u + d + 127 >> 7 > u;) d = ++u <= 109 ? 0 : Math.ceil((u - 109) / 127);
			var f = [
				1,
				d,
				u,
				c,
				o,
				n,
				t,
				0
			];
			return e.FileIndex[0].size = t << 6, f[7] = (e.FileIndex[0].start = f[0] + f[1] + f[2] + f[3] + f[4] + f[5]) + (f[6] + 7 >> 3), f;
		})(e), i = q(r[7] << 9), a = 0, o = 0;
		for (a = 0; a < 8; ++a) i.write_shift(1, A[a]);
		for (a = 0; a < 8; ++a) i.write_shift(2, 0);
		for (i.write_shift(2, 62), i.write_shift(2, 3), i.write_shift(2, 65534), i.write_shift(2, 9), i.write_shift(2, 6), a = 0; a < 3; ++a) i.write_shift(2, 0);
		for (i.write_shift(4, 0), i.write_shift(4, r[2]), i.write_shift(4, r[0] + r[1] + r[2] + r[3] - 1), i.write_shift(4, 0), i.write_shift(4, 4096), i.write_shift(4, r[3] ? r[0] + r[1] + r[2] - 1 : O), i.write_shift(4, r[3]), i.write_shift(-4, r[1] ? r[0] - 1 : O), i.write_shift(4, r[1]), a = 0; a < 109; ++a) i.write_shift(-4, a < r[2] ? r[1] + a : -1);
		if (r[1]) for (o = 0; o < r[1]; ++o) {
			for (; a < 236 + o * 127; ++a) i.write_shift(-4, a < r[2] ? r[1] + a : -1);
			i.write_shift(-4, o === r[1] - 1 ? O : o + 1);
		}
		var s = function(e) {
			for (o += e; a < o - 1; ++a) i.write_shift(-4, a + 1);
			e && (++a, i.write_shift(-4, O));
		};
		for (o = a = 0, o += r[1]; a < o; ++a) i.write_shift(-4, ee.DIFSECT);
		for (o += r[2]; a < o; ++a) i.write_shift(-4, ee.FATSECT);
		s(r[3]), s(r[4]);
		for (var c = 0, l = 0, u = e.FileIndex[0]; c < e.FileIndex.length; ++c) u = e.FileIndex[c], u.content && (l = u.content.length, !(l < 4096) && (u.start = o, s(l + 511 >> 9)));
		for (s(r[6] + 7 >> 3); i.l & 511;) i.write_shift(-4, ee.ENDOFCHAIN);
		for (o = a = 0, c = 0; c < e.FileIndex.length; ++c) u = e.FileIndex[c], u.content && (l = u.content.length, !(!l || l >= 4096) && (u.start = o, s(l + 63 >> 6)));
		for (; i.l & 511;) i.write_shift(-4, ee.ENDOFCHAIN);
		for (a = 0; a < r[4] << 2; ++a) {
			var d = e.FullPaths[a];
			if (!d || d.length === 0) {
				for (c = 0; c < 17; ++c) i.write_shift(4, 0);
				for (c = 0; c < 3; ++c) i.write_shift(4, -1);
				for (c = 0; c < 12; ++c) i.write_shift(4, 0);
				continue;
			}
			u = e.FileIndex[a], a === 0 && (u.start = u.size ? u.start - 1 : O);
			var f = a === 0 && n.root || u.name;
			if (f.length > 31 && (console.error("Name " + f + " will be truncated to " + f.slice(0, 31)), f = f.slice(0, 31)), l = 2 * (f.length + 1), i.write_shift(64, f, "utf16le"), i.write_shift(2, l), i.write_shift(1, u.type), i.write_shift(1, u.color), i.write_shift(-4, u.L), i.write_shift(-4, u.R), i.write_shift(-4, u.C), u.clsid) i.write_shift(16, u.clsid, "hex");
			else for (c = 0; c < 4; ++c) i.write_shift(4, 0);
			i.write_shift(4, u.state || 0), i.write_shift(4, 0), i.write_shift(4, 0), i.write_shift(4, 0), i.write_shift(4, 0), i.write_shift(4, u.start), i.write_shift(4, u.size), i.write_shift(4, 0);
		}
		for (a = 1; a < e.FileIndex.length; ++a) if (u = e.FileIndex[a], u.size >= 4096) {
			if (i.l = u.start + 1 << 9, V && Buffer.isBuffer(u.content)) u.content.copy(i, i.l, 0, u.size), i.l += u.size + 511 & -512;
			else {
				for (c = 0; c < u.size; ++c) i.write_shift(1, u.content[c]);
				for (; c & 511; ++c) i.write_shift(1, 0);
			}
		}
		for (a = 1; a < e.FileIndex.length; ++a) if (u = e.FileIndex[a], u.size > 0 && u.size < 4096) {
			if (V && Buffer.isBuffer(u.content)) u.content.copy(i, i.l, 0, u.size), i.l += u.size + 63 & -64;
			else {
				for (c = 0; c < u.size; ++c) i.write_shift(1, u.content[c]);
				for (; c & 63; ++c) i.write_shift(1, 0);
			}
		}
		if (V) i.l = i.length;
		else for (; i.l < i.length;) i.write_shift(1, 0);
		return i;
	}
	function E(e, t) {
		var n = e.FullPaths.map(function(e) {
			return e.toUpperCase();
		}), r = n.map(function(e) {
			var t = e.split("/");
			return t[t.length - (e.slice(-1) == "/" ? 2 : 1)];
		}), i = !1;
		t.charCodeAt(0) === 47 ? (i = !0, t = n[0].slice(0, -1) + t) : i = t.indexOf("/") !== -1;
		var a = t.toUpperCase(), o = i === !0 ? n.indexOf(a) : r.indexOf(a);
		if (o !== -1) return e.FileIndex[o];
		var s = !a.match(Le);
		for (a = a.replace(Ie, ""), s && (a = a.replace(Le, "!")), o = 0; o < n.length; ++o) if ((s ? n[o].replace(Le, "!") : n[o]).replace(Ie, "") == a || (s ? r[o].replace(Le, "!") : r[o]).replace(Ie, "") == a) return e.FileIndex[o];
		return null;
	}
	var D = 64, O = -2, k = "d0cf11e0a1b11ae1", A = [
		208,
		207,
		17,
		224,
		161,
		177,
		26,
		225
	], j = "00000000000000000000000000000000", ee = {
		MAXREGSECT: -6,
		DIFSECT: -4,
		FATSECT: -3,
		ENDOFCHAIN: O,
		FREESECT: -1,
		HEADER_SIGNATURE: k,
		HEADER_MINOR_VERSION: "3e00",
		MAXREGSID: -6,
		NOSTREAM: -1,
		HEADER_CLSID: j,
		EntryTypes: [
			"unknown",
			"storage",
			"stream",
			"lockbytes",
			"property",
			"root"
		]
	};
	function M(e, t, n) {
		c();
		var r = T(e, n);
		s.writeFileSync(t, r);
	}
	function te(e) {
		if (V && Buffer.isBuffer(e)) return e.toString("binary");
		for (var t = [], n = 32768, r = 0; r < e.length; r += n) t.push(String.fromCharCode.apply(null, e.subarray ? e.subarray(r, r + n) : e.slice(r, r + n)));
		return t.join("");
	}
	function ne(e, t) {
		var n = T(e, t);
		switch (t && t.type || "buffer") {
			case "file": return c(), s.writeFileSync(t.filename, n), n;
			case "binary": return typeof n == "string" ? n : te(n);
			case "base64": return Se(typeof n == "string" ? n : te(n));
			case "buffer": if (V) return Buffer.isBuffer(n) ? n : Ee(n);
			case "array": return typeof n == "string" ? Ae(n) : n;
		}
		return n;
	}
	var N;
	function re(e) {
		try {
			var t = e.InflateRaw, n = new t();
			if (n._processChunk(new Uint8Array([3, 0]), n._finishFlushFlag), n.bytesRead) N = e;
			else throw Error("zlib does not expose bytesRead");
		} catch (e) {
			console.error("cannot use native zlib: " + (e.message || e));
		}
	}
	function P(e, t) {
		if (!N) return Be(e, t);
		var n = N.InflateRaw, r = new n(), i = r._processChunk(e.slice(e.l), r._finishFlushFlag);
		return e.l += r.bytesRead, i;
	}
	function F(e) {
		return N ? N.deflateRawSync(e) : De(e);
	}
	var I = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	], L = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258
	], ie = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577
	];
	function R(e) {
		var t = (e << 1 | e << 11) & 139536 | (e << 5 | e << 15) & 558144;
		return (t >> 16 | t >> 8 | t) & 255;
	}
	for (var ae = typeof Uint8Array < "u", z = ae ? /* @__PURE__ */ new Uint8Array(256) : [], oe = 0; oe < 256; ++oe) z[oe] = R(oe);
	function se(e, t) {
		var n = z[e & 255];
		return t <= 8 ? n >>> 8 - t : (n = n << 8 | z[e >> 8 & 255], t <= 16 ? n >>> 16 - t : (n = n << 8 | z[e >> 16 & 255], n >>> 24 - t));
	}
	function ce(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 6 ? 0 : e[r + 1] << 8)) >>> n & 3;
	}
	function B(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 5 ? 0 : e[r + 1] << 8)) >>> n & 7;
	}
	function le(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 4 ? 0 : e[r + 1] << 8)) >>> n & 15;
	}
	function ue(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 3 ? 0 : e[r + 1] << 8)) >>> n & 31;
	}
	function de(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 1 ? 0 : e[r + 1] << 8)) >>> n & 127;
	}
	function fe(e, t, n) {
		var r = t & 7, i = t >>> 3, a = (1 << n) - 1, o = e[i] >>> r;
		return n < 8 - r || (o |= e[i + 1] << 8 - r, n < 16 - r) || (o |= e[i + 2] << 16 - r, n < 24 - r) || (o |= e[i + 3] << 24 - r), o & a;
	}
	function pe(e, t, n) {
		var r = t & 7, i = t >>> 3;
		return r <= 5 ? e[i] |= (n & 7) << r : (e[i] |= n << r & 255, e[i + 1] = (n & 7) >> 8 - r), t + 3;
	}
	function me(e, t, n) {
		var r = t & 7, i = t >>> 3;
		return n = (n & 1) << r, e[i] |= n, t + 1;
	}
	function he(e, t, n) {
		var r = t & 7, i = t >>> 3;
		return n <<= r, e[i] |= n & 255, n >>>= 8, e[i + 1] = n, t + 8;
	}
	function ge(e, t, n) {
		var r = t & 7, i = t >>> 3;
		return n <<= r, e[i] |= n & 255, n >>>= 8, e[i + 1] = n & 255, e[i + 2] = n >>> 8, t + 16;
	}
	function _e(e, t) {
		var n = e.length, r = 2 * n > t ? 2 * n : t + 5, i = 0;
		if (n >= t) return e;
		if (V) {
			var a = ke(r);
			if (e.copy) e.copy(a);
			else for (; i < e.length; ++i) a[i] = e[i];
			return a;
		}
		if (ae) {
			var o = new Uint8Array(r);
			if (o.set) o.set(e);
			else for (; i < n; ++i) o[i] = e[i];
			return o;
		}
		return e.length = r, e;
	}
	function ve(e) {
		for (var t = Array(e), n = 0; n < e; ++n) t[n] = 0;
		return t;
	}
	function ye(e, t, n) {
		var r = 1, i = 0, a = 0, o = 0, s = 0, c = e.length, l = ae ? /* @__PURE__ */ new Uint16Array(32) : ve(32);
		for (a = 0; a < 32; ++a) l[a] = 0;
		for (a = c; a < n; ++a) e[a] = 0;
		c = e.length;
		var u = ae ? new Uint16Array(c) : ve(c);
		for (a = 0; a < c; ++a) l[i = e[a]]++, r < i && (r = i), u[a] = 0;
		for (l[0] = 0, a = 1; a <= r; ++a) l[a + 16] = s = s + l[a - 1] << 1;
		for (a = 0; a < c; ++a) s = e[a], s != 0 && (u[a] = l[s + 16]++);
		var d = 0;
		for (a = 0; a < c; ++a) if (d = e[a], d != 0) for (s = se(u[a], r) >> r - d, o = (1 << r + 4 - d) - 1; o >= 0; --o) t[s | o << d] = d & 15 | a << 4;
		return r;
	}
	var be = ae ? /* @__PURE__ */ new Uint16Array(512) : ve(512), xe = ae ? /* @__PURE__ */ new Uint16Array(32) : ve(32);
	if (!ae) {
		for (var Ce = 0; Ce < 512; ++Ce) be[Ce] = 0;
		for (Ce = 0; Ce < 32; ++Ce) xe[Ce] = 0;
	}
	(function() {
		for (var e = [], t = 0; t < 32; t++) e.push(5);
		ye(e, xe, 32);
		var n = [];
		for (t = 0; t <= 143; t++) n.push(8);
		for (; t <= 255; t++) n.push(9);
		for (; t <= 279; t++) n.push(7);
		for (; t <= 287; t++) n.push(8);
		ye(n, be, 288);
	})();
	var we = /*#__PURE__*/ (function() {
		for (var e = ae ? /* @__PURE__ */ new Uint8Array(32768) : [], t = 0, n = 0; t < ie.length - 1; ++t) for (; n < ie[t + 1]; ++n) e[n] = t;
		for (; n < 32768; ++n) e[n] = 29;
		var r = ae ? /* @__PURE__ */ new Uint8Array(259) : [];
		for (t = 0, n = 0; t < L.length - 1; ++t) for (; n < L[t + 1]; ++n) r[n] = t;
		function i(e, t) {
			for (var n = 0; n < e.length;) {
				var r = Math.min(65535, e.length - n), i = n + r == e.length;
				for (t.write_shift(1, +i), t.write_shift(2, r), t.write_shift(2, ~r & 65535); r-- > 0;) t[t.l++] = e[n++];
			}
			return t.l;
		}
		function a(t, n) {
			for (var i = 0, a = 0, o = ae ? /* @__PURE__ */ new Uint16Array(32768) : []; a < t.length;) {
				var s = Math.min(65535, t.length - a);
				if (s < 10) {
					for (i = pe(n, i, +(a + s == t.length)), i & 7 && (i += 8 - (i & 7)), n.l = i / 8 | 0, n.write_shift(2, s), n.write_shift(2, ~s & 65535); s-- > 0;) n[n.l++] = t[a++];
					i = n.l * 8;
					continue;
				}
				i = pe(n, i, +(a + s == t.length) + 2);
				for (var c = 0; s-- > 0;) {
					var l = t[a];
					c = (c << 5 ^ l) & 32767;
					var u = -1, d = 0;
					if ((u = o[c]) && (u |= a & -32768, u > a && (u -= 32768), u < a)) for (; t[u + d] == t[a + d] && d < 250;) ++d;
					if (d > 2) {
						l = r[d], l <= 22 ? i = he(n, i, z[l + 1] >> 1) - 1 : (he(n, i, 3), i += 5, he(n, i, z[l - 23] >> 5), i += 3);
						var f = l < 8 ? 0 : l - 4 >> 2;
						f > 0 && (ge(n, i, d - L[l]), i += f), l = e[a - u], i = he(n, i, z[l] >> 3), i -= 3;
						var p = l < 4 ? 0 : l - 2 >> 1;
						p > 0 && (ge(n, i, a - u - ie[l]), i += p);
						for (var m = 0; m < d; ++m) o[c] = a & 32767, c = (c << 5 ^ t[a]) & 32767, ++a;
						s -= d - 1;
					} else l <= 143 ? l += 48 : i = me(n, i, 1), i = he(n, i, z[l]), o[c] = a & 32767, ++a;
				}
				i = he(n, i, 0) - 1;
			}
			return n.l = (i + 7) / 8 | 0, n.l;
		}
		return function(e, t) {
			return e.length < 8 ? i(e, t) : a(e, t);
		};
	})();
	function De(e) {
		var t = q(50 + Math.floor(e.length * 1.1)), n = we(e, t);
		return t.slice(0, n);
	}
	var je = ae ? /* @__PURE__ */ new Uint16Array(32768) : ve(32768), Me = ae ? /* @__PURE__ */ new Uint16Array(32768) : ve(32768), Ne = ae ? /* @__PURE__ */ new Uint16Array(128) : ve(128), Pe = 1, Fe = 1;
	function Re(e, t) {
		var n = ue(e, t) + 257;
		t += 5;
		var r = ue(e, t) + 1;
		t += 5;
		var i = le(e, t) + 4;
		t += 4;
		for (var a = 0, o = ae ? /* @__PURE__ */ new Uint8Array(19) : ve(19), s = [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		], c = 1, l = ae ? /* @__PURE__ */ new Uint8Array(8) : ve(8), u = ae ? /* @__PURE__ */ new Uint8Array(8) : ve(8), d = o.length, f = 0; f < i; ++f) o[I[f]] = a = B(e, t), c < a && (c = a), l[a]++, t += 3;
		var p = 0;
		for (l[0] = 0, f = 1; f <= c; ++f) u[f] = p = p + l[f - 1] << 1;
		for (f = 0; f < d; ++f) (p = o[f]) != 0 && (s[f] = u[p]++);
		var m = 0;
		for (f = 0; f < d; ++f) if (m = o[f], m != 0) {
			p = z[s[f]] >> 8 - m;
			for (var h = (1 << 7 - m) - 1; h >= 0; --h) Ne[p | h << m] = m & 7 | f << 3;
		}
		var g = [];
		for (c = 1; g.length < n + r;) switch (p = Ne[de(e, t)], t += p & 7, p >>>= 3) {
			case 16:
				for (a = 3 + ce(e, t), t += 2, p = g[g.length - 1]; a-- > 0;) g.push(p);
				break;
			case 17:
				for (a = 3 + B(e, t), t += 3; a-- > 0;) g.push(0);
				break;
			case 18:
				for (a = 11 + de(e, t), t += 7; a-- > 0;) g.push(0);
				break;
			default: g.push(p), c < p && (c = p);
		}
		var _ = g.slice(0, n), v = g.slice(n);
		for (f = n; f < 286; ++f) _[f] = 0;
		for (f = r; f < 30; ++f) v[f] = 0;
		return Pe = ye(_, je, 286), Fe = ye(v, Me, 30), t;
	}
	function ze(e, t) {
		if (e[0] == 3 && !(e[1] & 3)) return [Oe(t), 2];
		for (var n = 0, r = 0, i = ke(t || 1 << 18), a = 0, o = i.length >>> 0, s = 0, c = 0; !(r & 1);) {
			if (r = B(e, n), n += 3, r >>> 1) r >> 1 == 1 ? (s = 9, c = 5) : (n = Re(e, n), s = Pe, c = Fe);
			else {
				n & 7 && (n += 8 - (n & 7));
				var l = e[n >>> 3] | e[(n >>> 3) + 1] << 8;
				if (n += 32, l > 0) for (!t && o < a + l && (i = _e(i, a + l), o = i.length); l-- > 0;) i[a++] = e[n >>> 3], n += 8;
				continue;
			}
			for (;;) {
				!t && o < a + 32767 && (i = _e(i, a + 32767), o = i.length);
				var u = fe(e, n, s), d = r >>> 1 == 1 ? be[u] : je[u];
				if (n += d & 15, d >>>= 4, !(d >>> 8 & 255)) i[a++] = d;
				else if (d == 256) break;
				else {
					d -= 257;
					var f = d < 8 ? 0 : d - 4 >> 2;
					f > 5 && (f = 0);
					var p = a + L[d];
					f > 0 && (p += fe(e, n, f), n += f), u = fe(e, n, c), d = r >>> 1 == 1 ? xe[u] : Me[u], n += d & 15, d >>>= 4;
					var m = d < 4 ? 0 : d - 2 >> 1, h = ie[d];
					for (m > 0 && (h += fe(e, n, m), n += m), !t && o < p && (i = _e(i, p + 100), o = i.length); a < p;) i[a] = i[a - h], ++a;
				}
			}
		}
		return t ? [i, n + 7 >>> 3] : [i.slice(0, a), n + 7 >>> 3];
	}
	function Be(e, t) {
		var n = ze(e.slice(e.l || 0), t);
		return e.l += n[1], n[0];
	}
	function Ve(e, t) {
		if (e) typeof console < "u" && console.error(t);
		else throw Error(t);
	}
	function He(e, t) {
		var n = e;
		Di(n, 0);
		var r = {
			FileIndex: [],
			FullPaths: []
		};
		S(r, { root: t.root });
		for (var i = n.length - 4; (n[i] != 80 || n[i + 1] != 75 || n[i + 2] != 5 || n[i + 3] != 6) && i >= 0;) --i;
		n.l = i + 4, n.l += 4;
		var a = n.read_shift(2);
		for (n.l += 6, n.l = n.read_shift(4), i = 0; i < a; ++i) {
			n.l += 20;
			var s = n.read_shift(4), c = n.read_shift(4), l = n.read_shift(2), u = n.read_shift(2), d = n.read_shift(2);
			n.l += 8;
			var f = n.read_shift(4), p = o(n.slice(n.l + l, n.l + l + u));
			n.l += l + u + d;
			var m = n.l;
			n.l = f + 4, p && p[1] && ((p[1] || {}).usz && (c = p[1].usz), (p[1] || {}).csz && (s = p[1].csz)), Ue(n, s, c, r, p), n.l = m;
		}
		return r;
	}
	function Ue(e, t, n, r, i) {
		e.l += 2;
		var s = e.read_shift(2), c = e.read_shift(2), l = a(e);
		if (s & 8257) throw Error("Unsupported ZIP encryption");
		for (var u = e.read_shift(4), d = e.read_shift(4), f = e.read_shift(4), p = e.read_shift(2), m = e.read_shift(2), h = "", g = 0; g < p; ++g) h += String.fromCharCode(e[e.l++]);
		if (m) {
			var _ = o(e.slice(e.l, e.l + m));
			(_[21589] || {}).mt && (l = _[21589].mt), (_[1] || {}).usz && (f = _[1].usz), (_[1] || {}).csz && (d = _[1].csz), i && ((i[21589] || {}).mt && (l = i[21589].mt), (i[1] || {}).usz && (f = i[1].usz), (i[1] || {}).csz && (d = i[1].csz));
		}
		e.l += m;
		var v = e.slice(e.l, e.l + d);
		switch (c) {
			case 8:
				v = P(e, f);
				break;
			case 0:
				e.l += d;
				break;
			default: throw Error("Unsupported ZIP Compression method " + c);
		}
		var y = !1;
		s & 8 && (u = e.read_shift(4), u == 134695760 && (u = e.read_shift(4), y = !0), d = e.read_shift(4), f = e.read_shift(4)), d != t && Ve(y, "Bad compressed size: " + t + " != " + d), f != n && Ve(y, "Bad uncompressed size: " + n + " != " + f), $e(r, h, v, {
			unsafe: !0,
			mt: l
		});
	}
	function We(e, t) {
		var n = t || {}, r = [], a = [], o = q(1), s = n.compression ? 8 : 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = e.FullPaths[0], m = p, h = e.FileIndex[0], g = [], _ = 0, v = [], y = -1;
		for (l = 1; l < e.FullPaths.length; ++l) e.FullPaths[l].slice(p.length) == "mimetype" ? y = l : v.push(l);
		y > 0 && v.unshift(y);
		for (var b = 0; b < v.length; ++b) if (l = v[b], m = e.FullPaths[l].slice(p.length), h = e.FileIndex[l], !(!h.size || !h.content || Array.isArray(h.content) && h.content.length == 0 || m == "Sh33tJ5")) {
			var x = d, S = m == "mimetype" ? 0 : s, C = q(m.length);
			for (u = 0; u < m.length; ++u) C.write_shift(1, m.charCodeAt(u) & 127);
			C = C.slice(0, C.l), g[f] = typeof h.content == "string" ? Yt.bstr(h.content, 0) : Yt.buf(h.content, 0);
			var w = typeof h.content == "string" ? Ae(h.content) : h.content;
			S == 8 && (w = F(w)), o = q(30), o.write_shift(4, 67324752), o.write_shift(2, 20), o.write_shift(2, c), o.write_shift(2, S), h.mt ? i(o, h.mt) : o.write_shift(4, 0), o.write_shift(-4, c & 8 ? 0 : g[f]), o.write_shift(4, c & 8 ? 0 : w.length), o.write_shift(4, c & 8 ? 0 : h.content.length), o.write_shift(2, C.length), o.write_shift(2, 0), d += o.length, r.push(o), d += C.length, r.push(C), d += w.length, r.push(w), c & 8 && (o = q(12), o.write_shift(-4, g[f]), o.write_shift(4, w.length), o.write_shift(4, h.content.length), d += o.l, r.push(o)), o = q(46), o.write_shift(4, 33639248), o.write_shift(2, 0), o.write_shift(2, 20), o.write_shift(2, c), o.write_shift(2, S), o.write_shift(4, 0), o.write_shift(-4, g[f]), o.write_shift(4, w.length), o.write_shift(4, h.content.length), o.write_shift(2, C.length), o.write_shift(2, 0), o.write_shift(2, 0), o.write_shift(2, 0), o.write_shift(2, 0), o.write_shift(4, 0), o.write_shift(4, x), _ += o.l, a.push(o), _ += C.length, a.push(C), ++f;
		}
		return o = q(22), o.write_shift(4, 101010256), o.write_shift(2, 0), o.write_shift(2, 0), o.write_shift(2, f), o.write_shift(2, f), o.write_shift(4, _), o.write_shift(4, d), o.write_shift(2, 0), H([
			H(r),
			H(a),
			o
		]);
	}
	var Ge = {
		htm: "text/html",
		xml: "text/xml",
		gif: "image/gif",
		jpg: "image/jpeg",
		png: "image/png",
		mso: "application/x-mso",
		thmx: "application/vnd.ms-officetheme",
		sh33tj5: "application/octet-stream"
	};
	function Ke(e, t) {
		if (e.ctype) return e.ctype;
		var n = e.name || "", r = n.match(/\.([^\.]+)$/);
		return r && Ge[r[1]] || t && (r = (n = t).match(/[\.\\]([^\.\\])+$/), r && Ge[r[1]]) ? Ge[r[1]] : "application/octet-stream";
	}
	function qe(e) {
		for (var t = Se(e), n = [], r = 0; r < t.length; r += 76) n.push(t.slice(r, r + 76));
		return n.join("\r\n") + "\r\n";
	}
	function Je(e) {
		var t = e.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(e) {
			var t = e.charCodeAt(0).toString(16).toUpperCase();
			return "=" + (t.length == 1 ? "0" + t : t);
		});
		t = t.replace(/ $/gm, "=20").replace(/\t$/gm, "=09"), t.charAt(0) == "\n" && (t = "=0D" + t.slice(1)), t = t.replace(/\r(?!\n)/gm, "=0D").replace(/\n\n/gm, "\n=0A").replace(/([^\r\n])\n/gm, "$1=0A");
		for (var n = [], r = t.split("\r\n"), i = 0; i < r.length; ++i) {
			var a = r[i];
			if (a.length == 0) {
				n.push("");
				continue;
			}
			for (var o = 0; o < a.length;) {
				var s = 76, c = a.slice(o, o + s);
				c.charAt(s - 1) == "=" ? s-- : c.charAt(s - 2) == "=" ? s -= 2 : c.charAt(s - 3) == "=" && (s -= 3), c = a.slice(o, o + s), o += s, o < a.length && (c += "="), n.push(c);
			}
		}
		return n.join("\r\n");
	}
	function Ye(e) {
		for (var t = [], n = 0; n < e.length; ++n) {
			for (var r = e[n]; n <= e.length && r.charAt(r.length - 1) == "=";) r = r.slice(0, r.length - 1) + e[++n];
			t.push(r);
		}
		for (var i = 0; i < t.length; ++i) t[i] = t[i].replace(/[=][0-9A-Fa-f]{2}/g, function(e) {
			return String.fromCharCode(parseInt(e.slice(1), 16));
		});
		return Ae(t.join("\r\n"));
	}
	function U(e, t, n) {
		for (var r = "", i = "", a = "", o, s = 0; s < 10; ++s) {
			var c = t[s];
			if (!c || c.match(/^\s*$/)) break;
			var l = c.match(/^([^:]*?):\s*([^\s].*)$/);
			if (l) switch (l[1].toLowerCase()) {
				case "content-location":
					r = l[2].trim();
					break;
				case "content-type":
					a = l[2].trim();
					break;
				case "content-transfer-encoding": i = l[2].trim();
			}
		}
		switch (++s, i.toLowerCase()) {
			case "base64":
				o = Ae(Te(t.slice(s).join("")));
				break;
			case "quoted-printable":
				o = Ye(t.slice(s));
				break;
			default: throw Error("Unsupported Content-Transfer-Encoding " + i);
		}
		var u = $e(e, r.slice(n.length), o, { unsafe: !0 });
		a && (u.ctype = a);
	}
	function Xe(e, t) {
		if (te(e.slice(0, 13)).toLowerCase() != "mime-version:") throw Error("Unsupported MAD header");
		var n = t && t.root || "", r = (V && Buffer.isBuffer(e) ? e.toString("binary") : te(e)).split("\r\n"), i = 0, a = "";
		for (i = 0; i < r.length; ++i) if (a = r[i], /^Content-Location:/i.test(a) && (a = a.slice(a.indexOf("file")), n ||= a.slice(0, a.lastIndexOf("/") + 1), a.slice(0, n.length) != n)) for (; n.length > 0 && (n = n.slice(0, n.length - 1), n = n.slice(0, n.lastIndexOf("/") + 1), a.slice(0, n.length) != n););
		var o = (r[1] || "").match(/boundary="(.*?)"/);
		if (!o) throw Error("MAD cannot find boundary");
		var s = "--" + (o[1] || ""), c = {
			FileIndex: [],
			FullPaths: []
		};
		S(c);
		var l, u = 0;
		for (i = 0; i < r.length; ++i) {
			var d = r[i];
			(d === s || d === s + "--") && (u++ && U(c, r.slice(l, i), n), l = i);
		}
		return c;
	}
	function Ze(e, t) {
		var n = t || {}, r = n.boundary || "SheetJS";
		r = "------=" + r;
		for (var i = [
			"MIME-Version: 1.0",
			"Content-Type: multipart/related; boundary=\"" + r.slice(2) + "\"",
			"",
			"",
			""
		], a = e.FullPaths[0], o = a, s = e.FileIndex[0], c = 1; c < e.FullPaths.length; ++c) if (o = e.FullPaths[c].slice(a.length), s = e.FileIndex[c], !(!s.size || !s.content || o == "Sh33tJ5")) {
			o = o.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(e) {
				return "_x" + e.charCodeAt(0).toString(16) + "_";
			}).replace(/[\u0080-\uFFFF]/g, function(e) {
				return "_u" + e.charCodeAt(0).toString(16) + "_";
			});
			for (var l = s.content, u = V && Buffer.isBuffer(l) ? l.toString("binary") : te(l), d = 0, f = Math.min(1024, u.length), p = 0, m = 0; m <= f; ++m) (p = u.charCodeAt(m)) >= 32 && p < 128 && ++d;
			var h = d >= f * 4 / 5;
			i.push(r), i.push("Content-Location: " + (n.root || "file:///C:/SheetJS/") + o), i.push("Content-Transfer-Encoding: " + (h ? "quoted-printable" : "base64")), i.push("Content-Type: " + Ke(s, o)), i.push(""), i.push(h ? Je(u) : qe(u));
		}
		return i.push(r + "--\r\n"), i.join("\r\n");
	}
	function Qe(e) {
		var t = {};
		return S(t, e), t;
	}
	function $e(e, t, n, i) {
		var a = i && i.unsafe;
		a || S(e);
		var o = !a && W.find(e, t);
		if (!o) {
			var s = e.FullPaths[0];
			t.slice(0, s.length) == s ? s = t : (s.slice(-1) != "/" && (s += "/"), s = (s + t).replace("//", "/")), o = {
				name: r(t),
				type: 2
			}, e.FileIndex.push(o), e.FullPaths.push(s), a || W.utils.cfb_gc(e);
		}
		return o.content = n, o.size = n ? n.length : 0, i && (i.CLSID && (o.clsid = i.CLSID), i.mt && (o.mt = i.mt), i.ct && (o.ct = i.ct)), o;
	}
	function et(e, t) {
		S(e);
		var n = W.find(e, t);
		if (n) {
			for (var r = 0; r < e.FileIndex.length; ++r) if (e.FileIndex[r] == n) return e.FileIndex.splice(r, 1), e.FullPaths.splice(r, 1), !0;
		}
		return !1;
	}
	function tt(e, t, n) {
		S(e);
		var i = W.find(e, t);
		if (i) {
			for (var a = 0; a < e.FileIndex.length; ++a) if (e.FileIndex[a] == i) return e.FileIndex[a].name = r(n), e.FullPaths[a] = n, !0;
		}
		return !1;
	}
	function nt(e) {
		w(e, !0);
	}
	return e.find = E, e.read = x, e.parse = l, e.write = ne, e.writeFile = M, e.utils = {
		cfb_new: Qe,
		cfb_add: $e,
		cfb_del: et,
		cfb_mov: tt,
		cfb_gc: nt,
		ReadShift: xi,
		CheckField: Ei,
		prep_blob: Di,
		bconcat: H,
		use_zlib: re,
		_deflateRaw: De,
		_inflateRaw: Be,
		consts: ee
	}, e;
})(), Xt;
function Zt(e) {
	Xt = e;
}
function Qt(e) {
	return typeof e == "string" ? je(e) : Array.isArray(e) ? Ne(e) : e;
}
function $t(e, t, n) {
	if (Xt !== void 0 && Xt.writeFileSync) return n ? Xt.writeFileSync(e, t, n) : Xt.writeFileSync(e, t);
	if (typeof Deno < "u") {
		if (n && typeof t == "string") switch (n) {
			case "utf8":
				t = new TextEncoder(n).encode(t);
				break;
			case "binary":
				t = je(t);
				break;
			default: throw Error("Unsupported encoding " + n);
		}
		return Deno.writeFileSync(e, t);
	}
	var r = n == "utf8" ? Ar(t) : t;
	if (typeof IE_SaveFile < "u") return IE_SaveFile(r, e);
	if (typeof Blob < "u") {
		var i = new Blob([Qt(r)], { type: "application/octet-stream" });
		if (typeof navigator < "u" && navigator.msSaveBlob) return navigator.msSaveBlob(i, e);
		if (typeof saveAs < "u") return saveAs(i, e);
		if (typeof URL < "u" && typeof document < "u" && document.createElement && URL.createObjectURL) {
			var a = URL.createObjectURL(i);
			if (typeof chrome == "object" && typeof (chrome.downloads || {}).download == "function") return URL.revokeObjectURL && typeof setTimeout < "u" && setTimeout(function() {
				URL.revokeObjectURL(a);
			}, 6e4), chrome.downloads.download({
				url: a,
				filename: e,
				saveAs: !0
			});
			var o = document.createElement("a");
			if (o.download != null) return o.download = e, o.href = a, document.body.appendChild(o), o.click(), document.body.removeChild(o), URL.revokeObjectURL && typeof setTimeout < "u" && setTimeout(function() {
				URL.revokeObjectURL(a);
			}, 6e4), a;
		} else if (typeof URL < "u" && !URL.createObjectURL && typeof chrome == "object") {
			var s = "data:application/octet-stream;base64," + we(new Uint8Array(Qt(r)));
			return chrome.downloads.download({
				url: s,
				filename: e,
				saveAs: !0
			});
		}
	}
	if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u") try {
		var c = File(e);
		return c.open("w"), c.encoding = "binary", Array.isArray(t) && (t = Me(t)), c.write(t), c.close(), t;
	} catch (e) {
		if (!e.message || e.message.indexOf("onstruct") == -1) throw e;
	}
	throw Error("cannot save file " + e);
}
function en(e) {
	if (Xt !== void 0) return Xt.readFileSync(e);
	if (typeof Deno < "u") return Deno.readFileSync(e);
	if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u") try {
		var t = File(e);
		t.open("r"), t.encoding = "binary";
		var n = t.read();
		return t.close(), n;
	} catch (e) {
		if (!e.message || e.message.indexOf("onstruct") == -1) throw e;
	}
	throw Error("Cannot access file " + e);
}
function tn(e) {
	for (var t = Object.keys(e), n = [], r = 0; r < t.length; ++r) Object.prototype.hasOwnProperty.call(e, t[r]) && n.push(t[r]);
	return n;
}
function nn(e, t) {
	for (var n = [], r = tn(e), i = 0; i !== r.length; ++i) n[e[r[i]][t]] ?? (n[e[r[i]][t]] = r[i]);
	return n;
}
function rn(e) {
	for (var t = [], n = tn(e), r = 0; r !== n.length; ++r) t[e[n[r]]] = n[r];
	return t;
}
function an(e) {
	for (var t = [], n = tn(e), r = 0; r !== n.length; ++r) t[e[n[r]]] = parseInt(n[r], 10);
	return t;
}
function on(e) {
	for (var t = [], n = tn(e), r = 0; r !== n.length; ++r) t[e[n[r]]] ?? (t[e[n[r]]] = []), t[e[n[r]]].push(n[r]);
	return t;
}
var sn = /*#__PURE__*/ Date.UTC(1899, 11, 30, 0, 0, 0), cn = /*#__PURE__*/ Date.UTC(1899, 11, 31, 0, 0, 0), ln = /*#__PURE__*/ Date.UTC(1904, 0, 1, 0, 0, 0);
function un(e, t) {
	var n = (/* @__PURE__ */ e.getTime() - sn) / 864e5;
	return t ? (n -= 1462, n < -1402 ? n - 1 : n) : n < 61 ? n - 1 : n;
}
function dn(e) {
	if (e >= 60 && e < 61) return e;
	var t = /* @__PURE__ */ new Date();
	return t.setTime((e > 60 ? e : e + 1) * 24 * 60 * 60 * 1e3 + sn), t;
}
function fn(e) {
	var t = 0, n = 0, r = !1, i = e.match(/P([0-9\.]+Y)?([0-9\.]+M)?([0-9\.]+D)?T([0-9\.]+H)?([0-9\.]+M)?([0-9\.]+S)?/);
	if (!i) throw Error("|" + e + "| is not an ISO8601 Duration");
	for (var a = 1; a != i.length; ++a) if (i[a]) {
		switch (n = 1, a > 3 && (r = !0), i[a].slice(i[a].length - 1)) {
			case "Y": throw Error("Unsupported ISO Duration Field: " + i[a].slice(i[a].length - 1));
			case "D": n *= 24;
			case "H": n *= 60;
			case "M": if (r) n *= 60;
			else throw Error("Unsupported ISO Duration Field: M");
		}
		t += n * parseInt(i[a], 10);
	}
	return t;
}
var pn = /^(\d+):(\d+)(:\d+)?(\.\d+)?$/, mn = /^(\d+)-(\d+)-(\d+)$/, hn = /^(\d+)-(\d+)-(\d+)[T ](\d+):(\d+)(:\d+)?(\.\d+)?$/;
function gn(e, t) {
	if (e instanceof Date) return e;
	var n = e.match(pn);
	return n ? new Date((t ? ln : cn) + ((parseInt(n[1], 10) * 60 + parseInt(n[2], 10)) * 60 + (n[3] ? parseInt(n[3].slice(1), 10) : 0)) * 1e3 + (n[4] ? parseInt((n[4] + "000").slice(1, 4), 10) : 0)) : (n = e.match(mn), n ? new Date(Date.UTC(+n[1], n[2] - 1, +n[3], 0, 0, 0, 0)) : (n = e.match(hn), n ? new Date(Date.UTC(+n[1], n[2] - 1, +n[3], +n[4], +n[5], n[6] && parseInt(n[6].slice(1), 10) || 0, n[7] && parseInt((n[7] + "0000").slice(1, 4), 10) || 0)) : new Date(e)));
}
function _n(e, t) {
	if (V && Buffer.isBuffer(e)) {
		if (t && De) {
			if (e[0] == 255 && e[1] == 254) return Ar(e.slice(2).toString("utf16le"));
			if (e[1] == 254 && e[2] == 255) return Ar(me(e.slice(2).toString("binary")));
		}
		return e.toString("binary");
	}
	if (typeof TextDecoder < "u") try {
		if (t) {
			if (e[0] == 255 && e[1] == 254) return Ar(new TextDecoder("utf-16le").decode(e.slice(2)));
			if (e[0] == 254 && e[1] == 255) return Ar(new TextDecoder("utf-16be").decode(e.slice(2)));
		}
		var n = {
			"€": "",
			"‚": "",
			ƒ: "",
			"„": "",
			"…": "",
			"†": "",
			"‡": "",
			ˆ: "",
			"‰": "",
			Š: "",
			"‹": "",
			Œ: "",
			Ž: "",
			"‘": "",
			"’": "",
			"“": "",
			"”": "",
			"•": "",
			"–": "",
			"—": "",
			"˜": "",
			"™": "",
			š: "",
			"›": "",
			œ: "",
			ž: "",
			Ÿ: ""
		};
		return Array.isArray(e) && (e = new Uint8Array(e)), new TextDecoder("latin1").decode(e).replace(/[€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, function(e) {
			return n[e] || e;
		});
	} catch {}
	var r = [], i = 0;
	try {
		for (i = 0; i < e.length - 65536; i += 65536) r.push(String.fromCharCode.apply(0, e.slice(i, i + 65536)));
		r.push(String.fromCharCode.apply(0, e.slice(i)));
	} catch {
		try {
			for (; i < e.length - 16384; i += 16384) r.push(String.fromCharCode.apply(0, e.slice(i, i + 16384)));
			r.push(String.fromCharCode.apply(0, e.slice(i)));
		} catch {
			for (; i != e.length; ++i) r.push(String.fromCharCode(e[i]));
		}
	}
	return r.join("");
}
function vn(e) {
	if (typeof JSON < "u" && !Array.isArray(e)) return JSON.parse(JSON.stringify(e));
	if (typeof e != "object" || !e) return e;
	if (e instanceof Date) return new Date(e.getTime());
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = vn(e[n]));
	return t;
}
function yn(e, t) {
	for (var n = ""; n.length < t;) n += e;
	return n;
}
function bn(e) {
	var t = Number(e);
	if (!isNaN(t)) return isFinite(t) ? t : NaN;
	if (!/\d/.test(e)) return t;
	var n = 1, r = e.replace(/([\d]),([\d])/g, "$1$2").replace(/[$]/g, "").replace(/[%]/g, function() {
		return n *= 100, "";
	});
	return !isNaN(t = Number(r)) || (r = r.replace(/[(]([^()]*)[)]/, function(e, t) {
		return n = -n, t;
	}), !isNaN(t = Number(r))) ? t / n : t;
}
var xn = /^(0?\d|1[0-2])(?:|:([0-5]?\d)(?:|(\.\d+)(?:|:([0-5]?\d))|:([0-5]?\d)(|\.\d+)))\s+([ap])m?$/, Sn = /^([01]?\d|2[0-3])(?:|:([0-5]?\d)(?:|(\.\d+)(?:|:([0-5]?\d))|:([0-5]?\d)(|\.\d+)))$/, Cn = /^(\d+)-(\d+)-(\d+)[T ](\d+):(\d+)(:\d+)(\.\d+)?[Z]?$/, wn = (/* @__PURE__ */ new Date("6/9/69 00:00 UTC")).valueOf() == -177984e5;
function Tn(e) {
	return e[2] ? e[3] ? e[4] ? new Date(Date.UTC(1899, 11, 31, e[1] % 12 + (e[7] == "p" ? 12 : 0), +e[2], +e[4], parseFloat(e[3]) * 1e3)) : new Date(Date.UTC(1899, 11, 31, e[7] == "p" ? 12 : 0, +e[1], +e[2], parseFloat(e[3]) * 1e3)) : e[5] ? new Date(Date.UTC(1899, 11, 31, e[1] % 12 + (e[7] == "p" ? 12 : 0), +e[2], +e[5], e[6] ? parseFloat(e[6]) * 1e3 : 0)) : new Date(Date.UTC(1899, 11, 31, e[1] % 12 + (e[7] == "p" ? 12 : 0), +e[2], 0, 0)) : new Date(Date.UTC(1899, 11, 31, e[1] % 12 + (e[7] == "p" ? 12 : 0), 0, 0, 0));
}
function En(e) {
	return e[2] ? e[3] ? e[4] ? new Date(Date.UTC(1899, 11, 31, +e[1], +e[2], +e[4], parseFloat(e[3]) * 1e3)) : new Date(Date.UTC(1899, 11, 31, 0, +e[1], +e[2], parseFloat(e[3]) * 1e3)) : e[5] ? new Date(Date.UTC(1899, 11, 31, +e[1], +e[2], +e[5], e[6] ? parseFloat(e[6]) * 1e3 : 0)) : new Date(Date.UTC(1899, 11, 31, +e[1], +e[2], 0, 0)) : new Date(Date.UTC(1899, 11, 31, +e[1], 0, 0, 0));
}
var Dn = [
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
];
function On(e) {
	if (Cn.test(e)) return e.indexOf("Z") == -1 ? jn(new Date(e)) : new Date(e);
	var t = e.toLowerCase(), n = t.replace(/\s+/g, " ").trim(), r = n.match(xn);
	if (r) return Tn(r);
	if (r = n.match(Sn), r) return En(r);
	if (r = n.match(hn), r) return new Date(Date.UTC(+r[1], r[2] - 1, +r[3], +r[4], +r[5], r[6] && parseInt(r[6].slice(1), 10) || 0, r[7] && parseInt((r[7] + "0000").slice(1, 4), 10) || 0));
	var i = new Date(wn && e.indexOf("UTC") == -1 ? e + " UTC" : e), a = /* @__PURE__ */ new Date(NaN), o = i.getYear();
	i.getMonth();
	var s = i.getDate();
	if (isNaN(s)) return a;
	if (t.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
		if (t = t.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, ""), t.length > 3 && Dn.indexOf(t) == -1) return a;
	} else if (t.replace(/[ap]m?/, "").match(/[a-z]/)) return a;
	return o < 0 || o > 8099 || e.match(/[^-0-9:,\/\\\ ]/) ? a : i;
}
var kn = /*#__PURE__*/ (function() {
	var e = "abacaba".split(/(:?b)/i).length == 5;
	return function(t, n, r) {
		if (e || typeof n == "string") return t.split(n);
		for (var i = t.split(n), a = [i[0]], o = 1; o < i.length; ++o) a.push(r), a.push(i[o]);
		return a;
	};
})();
function An(e) {
	return new Date(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate(), e.getUTCHours(), e.getUTCMinutes(), e.getUTCSeconds(), e.getUTCMilliseconds());
}
function jn(e) {
	return new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
}
function Mn(e) {
	var t = e.slice(0, 1024).indexOf("<!DOCTYPE");
	if (t == -1) return e;
	var n = e.match(/<[\w]/);
	return n ? e.slice(0, t) + e.slice(n.index) : e;
}
function Nn(e, t, n) {
	for (var r = [], i = e.indexOf(t); i > -1;) {
		var a = e.indexOf(n, i + t.length);
		if (a == -1) break;
		r.push(e.slice(i, a + n.length)), i = e.indexOf(t, a + n.length);
	}
	return r.length > 0 ? r : null;
}
function Pn(e, t, n) {
	var r = [], i = 0, a = e.indexOf(t);
	if (a == -1) return e;
	for (; a > -1;) {
		r.push(e.slice(i, a));
		var o = e.indexOf(n, a + t.length);
		if (o == -1) break;
		(a = e.indexOf(t, i = o + n.length)) == -1 && r.push(e.slice(i));
	}
	return r.join("");
}
var Fn = {
	" ": 1,
	"	": 1,
	"\r": 1,
	"\n": 1,
	">": 1
};
function In(e, t) {
	for (var n = e.indexOf("<" + t), r = t.length + 1, i = e.length; n >= 0 && n <= i - r && !Fn[e.charAt(n + r)];) n = e.indexOf("<" + t, n + 1);
	if (n === -1) return null;
	var a = e.indexOf(">", n + t.length);
	if (a === -1) return null;
	var o = "</" + t + ">", s = e.indexOf(o, a);
	return s == -1 ? null : [e.slice(n, s + o.length), e.slice(a + 1, s)];
}
var Ln = /*#__PURE__*/ (function() {
	var e = {};
	return function(t, n) {
		var r = e[n];
		r || (e[n] = r = [RegExp("<(?:\\w+:)?" + n + "\\b[^<>]*>", "g"), RegExp("</(?:\\w+:)?" + n + ">", "g")]), r[0].lastIndex = r[1].lastIndex = 0;
		var i = r[0].exec(t);
		if (!i) return null;
		var a = i.index, o = r[0].lastIndex;
		if (r[1].lastIndex = r[0].lastIndex, i = r[1].exec(t), !i) return null;
		var s = i.index, c = r[1].lastIndex, l = [t.slice(a, c), t.slice(o, s)];
		return l.index = a, l;
	};
})(), Rn = /*#__PURE__*/ (function() {
	var e = {};
	return function(t, n) {
		var r = [], i = e[n];
		i || (e[n] = i = [RegExp("<(?:\\w+:)?" + n + "\\b[^<>]*>", "g"), RegExp("</(?:\\w+:)?" + n + ">", "g")]), i[0].lastIndex = i[1].lastIndex = 0;
		for (var a; a = i[0].exec(t);) {
			var o = a.index;
			if (i[1].lastIndex = i[0].lastIndex, a = i[1].exec(t), !a) return null;
			var s = i[1].lastIndex;
			r.push(t.slice(o, s)), i[0].lastIndex = i[1].lastIndex;
		}
		return r.length == 0 ? null : r;
	};
})(), zn = /*#__PURE__*/ (function() {
	var e = {};
	return function(t, n) {
		var r = [], i = e[n];
		i || (e[n] = i = [RegExp("<(?:\\w+:)?" + n + "\\b[^<>]*>", "g"), RegExp("</(?:\\w+:)?" + n + ">", "g")]), i[0].lastIndex = i[1].lastIndex = 0;
		for (var a, o = 0, s = 0; a = i[0].exec(t);) {
			if (o = a.index, r.push(t.slice(s, o)), s = o, i[1].lastIndex = i[0].lastIndex, a = i[1].exec(t), !a) return null;
			s = i[1].lastIndex, i[0].lastIndex = i[1].lastIndex;
		}
		return r.push(t.slice(s)), r.length == 0 ? "" : r.join("");
	};
})(), Bn = /*#__PURE__*/ (function() {
	var e = {};
	return function(t, n) {
		var r = [], i = e[n];
		i || (e[n] = i = [RegExp("<" + n + "\\b[^<>]*>", "ig"), RegExp("</" + n + ">", "ig")]), i[0].lastIndex = i[1].lastIndex = 0;
		for (var a; a = i[0].exec(t);) {
			var o = a.index;
			if (i[1].lastIndex = i[0].lastIndex, a = i[1].exec(t), !a) return null;
			var s = i[1].lastIndex;
			r.push(t.slice(o, s)), i[0].lastIndex = i[1].lastIndex;
		}
		return r.length == 0 ? null : r;
	};
})();
function Vn(e) {
	return e ? e.content && e.type ? _n(e.content, !0) : e.data ? he(e.data) : e.asNodeBuffer && V ? he(e.asNodeBuffer().toString("binary")) : e.asBinary ? he(e.asBinary()) : e._data && e._data.getContent ? he(_n(Array.prototype.slice.call(e._data.getContent(), 0))) : null : null;
}
function Hn(e) {
	if (!e) return null;
	if (e.data) return de(e.data);
	if (e.asNodeBuffer && V) return e.asNodeBuffer();
	if (e._data && e._data.getContent) {
		var t = e._data.getContent();
		return typeof t == "string" ? de(t) : Array.prototype.slice.call(t);
	}
	return e.content && e.type ? e.content : null;
}
function Un(e) {
	return e && e.name.slice(-4) === ".bin" ? Hn(e) : Vn(e);
}
function Wn(e, t) {
	for (var n = e.FullPaths || tn(e.files), r = t.toLowerCase().replace(/[\/]/g, "\\"), i = r.replace(/\\/g, "/"), a = 0; a < n.length; ++a) {
		var o = n[a].replace(/^Root Entry[\/]/, "").toLowerCase();
		if (r == o || i == o) return e.files ? e.files[n[a]] : e.FileIndex[a];
	}
	return null;
}
function Gn(e, t) {
	var n = Wn(e, t);
	if (n == null) throw Error("Cannot find file " + t + " in zip");
	return n;
}
function Kn(e, t, n) {
	if (!n) return Un(Gn(e, t));
	if (!t) return null;
	try {
		return Kn(e, t);
	} catch {
		return null;
	}
}
function qn(e, t, n) {
	if (!n) return Vn(Gn(e, t));
	if (!t) return null;
	try {
		return qn(e, t);
	} catch {
		return null;
	}
}
function Jn(e, t, n) {
	if (!n) return Hn(Gn(e, t));
	if (!t) return null;
	try {
		return Jn(e, t);
	} catch {
		return null;
	}
}
function Yn(e) {
	for (var t = e.FullPaths || tn(e.files), n = [], r = 0; r < t.length; ++r) t[r].slice(-1) != "/" && n.push(t[r].replace(/^Root Entry[\/]/, ""));
	return n.sort();
}
function Xn(e, t, n) {
	if (e.FullPaths) {
		if (Array.isArray(n) && typeof n[0] == "string" && (n = n.join("")), typeof n == "string") {
			var r = V ? Ee(n) : Fe(n);
			return W.utils.cfb_add(e, t, r);
		}
		W.utils.cfb_add(e, t, n);
	} else e.file(t, n);
}
function Zn() {
	return W.utils.cfb_new();
}
function Qn(e, t) {
	switch (t.type) {
		case "base64": return W.read(e, { type: "base64" });
		case "binary": return W.read(e, { type: "binary" });
		case "buffer":
		case "array": return W.read(e, { type: "buffer" });
	}
	throw Error("Unrecognized type " + t.type);
}
function $n(e, t) {
	if (e.charAt(0) == "/") return e.slice(1);
	var n = t.split("/");
	t.slice(-1) != "/" && n.pop();
	for (var r = e.split("/"); r.length !== 0;) {
		var i = r.shift();
		i === ".." ? n.pop() : i !== "." && n.push(i);
	}
	return n.join("/");
}
var er = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n", tr = /\s([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g, nr = /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?<>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'"<>\s=]+))*\s*[\/\?]?>/gm, rr = /*#__PURE__*/ er.match(nr) ? nr : /<[^<>]*>/g, ir = /<\w*:/, ar = /<(\/?)\w+:/;
function G(e, t, n) {
	for (var r = {}, i = 0, a = 0; i !== e.length && (a = e.charCodeAt(i)) !== 32 && a !== 10 && a !== 13; ++i);
	if (t || (r[0] = e.slice(0, i)), i === e.length) return r;
	var o = e.match(tr), s = 0, c = "", l = 0, u = "", d = "", f = 1;
	if (o) for (l = 0; l != o.length; ++l) {
		for (d = o[l].slice(1), a = 0; a != d.length && d.charCodeAt(a) !== 61; ++a);
		for (u = d.slice(0, a).trim(); d.charCodeAt(a + 1) == 32;) ++a;
		for (f = +((i = d.charCodeAt(a + 1)) == 34 || i == 39), c = d.slice(a + 1 + f, d.length - f), s = 0; s != u.length && u.charCodeAt(s) !== 58; ++s);
		if (s === u.length) u.indexOf("_") > 0 && (u = u.slice(0, u.indexOf("_"))), r[u] = c, n || (r[u.toLowerCase()] = c);
		else {
			var p = (s === 5 && u.slice(0, 5) === "xmlns" ? "xmlns" : "") + u.slice(s + 1);
			if (r[p] && u.slice(s - 3, s) == "ext") continue;
			r[p] = c, n || (r[p.toLowerCase()] = c);
		}
	}
	return r;
}
function or(e, t, n) {
	for (var r = {}, i = 0, a = 0; i !== e.length && (a = e.charCodeAt(i)) !== 32 && a !== 10 && a !== 13; ++i);
	if (t || (r[0] = e.slice(0, i)), i === e.length) return r;
	var o = e.match(tr), s = "", c = 0, l = "", u = "", d = 1;
	if (o) for (c = 0; c != o.length; ++c) {
		for (u = o[c].slice(1), a = 0; a != u.length && u.charCodeAt(a) !== 61; ++a);
		for (l = u.slice(0, a).trim(); u.charCodeAt(a + 1) == 32;) ++a;
		d = +((i = u.charCodeAt(a + 1)) == 34 || i == 39), s = u.slice(a + 1 + d, u.length - d), l.indexOf("_") > 0 && (l = l.slice(0, l.indexOf("_"))), r[l] = s, n || (r[l.toLowerCase()] = s);
	}
	return r;
}
function sr(e) {
	return e.replace(ar, "<$1");
}
var cr = {
	"&quot;": "\"",
	"&apos;": "'",
	"&gt;": ">",
	"&lt;": "<",
	"&amp;": "&"
}, lr = /*#__PURE__*/ rn(cr);
function ur(e) {
	return String(e).replace(/&(?:quot|apos|gt|lt|amp|#(\d+)|#x([\da-fA-F]+));/g, function(e, t, n) {
		if (cr[e]) return cr[e];
		var r = parseInt(n || t, n ? 16 : 10);
		return r >= 0 && r <= 1114111 ? String.fromCodePoint(r) : e;
	});
}
var dr = /*#__PURE__*/ (function() {
	var e = /_x([\da-fA-F]{4})_/gi;
	function t(n) {
		var r = n + "", i = r.indexOf("<![CDATA[");
		if (i == -1) return ur(r).replace(e, function(e, t) {
			return String.fromCharCode(parseInt(t, 16));
		});
		var a = r.indexOf("]]>");
		return t(r.slice(0, i)) + r.slice(i + 9, a) + t(r.slice(a + 3));
	}
	return function(e, n) {
		return t(n ? String(e).replace(/\r\n?/g, "\n") : e);
	};
})(), fr = /[&<>'"]/g, pr = /[\u0000-\u0008\u000b-\u001f\uFFFE-\uFFFF]/g;
function mr(e) {
	return (e + "").replace(fr, function(e) {
		return lr[e];
	}).replace(pr, function(e) {
		return "_x" + ("000" + e.charCodeAt(0).toString(16)).slice(-4) + "_";
	});
}
function hr(e) {
	if (!e) return e;
	for (var t = /<!\[CDATA\[|<!--|<\?(?!xml(?:\s|\?>))/g, n = [], r = 0, i; i = t.exec(e);) {
		var a = i[0] === "<![CDATA[", o = a ? "]]>" : i[0] === "<!--" ? "-->" : "?>", s = e.indexOf(o, t.lastIndex);
		if (s < 0) {
			if (a) throw Error("Unterminated XML CDATA section");
			break;
		}
		n.push(e.slice(r, i.index)), a && n.push(e.slice(t.lastIndex, s).replace(/\r\n?/g, "\n").replace(fr, function(e) {
			return lr[e];
		})), r = s + o.length, t.lastIndex = s + o.length;
	}
	return r ? (n.push(e.slice(r)), n.join("")) : e;
}
function gr(e) {
	return mr(e).replace(/ /g, "_x0020_");
}
function _r(e) {
	return mr(String(e).replace(/_(?=[xX][\da-fA-F]{4}_)/g, "_x005F_").replace(/[\ud800-\udfff]/gu, function(e) {
		return "_x" + e.charCodeAt(0).toString(16).toUpperCase() + "_";
	}));
}
function vr(e) {
	return _r(e).replace(/\t/g, "_x0009_").replace(/\n/g, "_x000a_");
}
var yr = /[\u0000-\u001f]/g;
function br(e) {
	return (e + "").replace(fr, function(e) {
		return lr[e];
	}).replace(/\n/g, "<br/>").replace(yr, function(e) {
		return "&#x" + ("000" + e.charCodeAt(0).toString(16)).slice(-4) + ";";
	});
}
function xr(e) {
	return (e + "").replace(fr, function(e) {
		return lr[e];
	}).replace(yr, function(e) {
		return "&#x" + e.charCodeAt(0).toString(16).toUpperCase() + ";";
	});
}
var Sr = /*#__PURE__*/ (function() {
	var e = /&#(\d+);/g;
	function t(e, t) {
		return String.fromCharCode(parseInt(t, 10));
	}
	return function(n) {
		return n.replace(e, t);
	};
})();
function Cr(e) {
	return e.replace(/(\r\n|[\r\n])/g, "&#10;");
}
function wr(e) {
	switch (e) {
		case 1:
		case !0:
		case "1":
		case "true": return !0;
		case 0:
		case !1:
		case "0":
		case "false": return !1;
	}
	return !1;
}
function Tr(e) {
	for (var t = "", n = 0, r = 0, i = 0, a = 0, o = 0, s = 0; n < e.length;) {
		if (r = e.charCodeAt(n++), r < 128) {
			t += String.fromCharCode(r);
			continue;
		}
		if (i = e.charCodeAt(n++), r > 191 && r < 224) {
			o = (r & 31) << 6, o |= i & 63, t += String.fromCharCode(o);
			continue;
		}
		if (a = e.charCodeAt(n++), r < 240) {
			t += String.fromCharCode((r & 15) << 12 | (i & 63) << 6 | a & 63);
			continue;
		}
		o = e.charCodeAt(n++), s = ((r & 7) << 18 | (i & 63) << 12 | (a & 63) << 6 | o & 63) - 65536, t += String.fromCharCode(55296 + (s >>> 10 & 1023)), t += String.fromCharCode(56320 + (s & 1023));
	}
	return t;
}
function Er(e) {
	var t = Oe(2 * e.length), n, r, i = 1, a = 0, o = 0, s;
	for (r = 0; r < e.length; r += i) i = 1, (s = e.charCodeAt(r)) < 128 ? n = s : s < 224 ? (n = (s & 31) * 64 + (e.charCodeAt(r + 1) & 63), i = 2) : s < 240 ? (n = (s & 15) * 4096 + (e.charCodeAt(r + 1) & 63) * 64 + (e.charCodeAt(r + 2) & 63), i = 3) : (i = 4, n = (s & 7) * 262144 + (e.charCodeAt(r + 1) & 63) * 4096 + (e.charCodeAt(r + 2) & 63) * 64 + (e.charCodeAt(r + 3) & 63), n -= 65536, o = 55296 + (n >>> 10 & 1023), n = 56320 + (n & 1023)), o !== 0 && (t[a++] = o & 255, t[a++] = o >>> 8, o = 0), t[a++] = n % 256, t[a++] = n >>> 8;
	return t.slice(0, a).toString("ucs2");
}
function Dr(e) {
	return Ee(e, "binary").toString("utf8");
}
var Or = "foo bar bazâð£", kr = V && (/*#__PURE__*/ Dr(Or) == /*#__PURE__*/ Tr(Or) && Dr || /*#__PURE__*/ Er(Or) == /*#__PURE__*/ Tr(Or) && Er) || Tr, Ar = V ? function(e) {
	return Ee(e, "utf8").toString("binary");
} : function(e) {
	for (var t = [], n = 0, r = 0, i = 0; n < e.length;) switch (r = e.charCodeAt(n++), !0) {
		case r < 128:
			t.push(String.fromCharCode(r));
			break;
		case r < 2048:
			t.push(String.fromCharCode(192 + (r >> 6))), t.push(String.fromCharCode(128 + (r & 63)));
			break;
		case r >= 55296 && r < 57344:
			r -= 55296, i = e.charCodeAt(n++) - 56320 + (r << 10), t.push(String.fromCharCode(240 + (i >> 18 & 7))), t.push(String.fromCharCode(144 + (i >> 12 & 63))), t.push(String.fromCharCode(128 + (i >> 6 & 63))), t.push(String.fromCharCode(128 + (i & 63)));
			break;
		default: t.push(String.fromCharCode(224 + (r >> 12))), t.push(String.fromCharCode(128 + (r >> 6 & 63))), t.push(String.fromCharCode(128 + (r & 63)));
	}
	return t.join("");
}, jr = /*#__PURE__*/ (function() {
	var e = [
		["nbsp", " "],
		["middot", "·"],
		["quot", "\""],
		["apos", "'"],
		["gt", ">"],
		["lt", "<"],
		["amp", "&"]
	].map(function(e) {
		return [RegExp("&" + e[0] + ";", "ig"), e[1]];
	});
	return function(t) {
		for (var n = t.replace(/^[\t\n\r ]+/, "").replace(/(^|[^\t\n\r ])[\t\n\r ]+$/, "$1").replace(/>\s+/g, ">").replace(/\b\s+</g, "<").replace(/[\t\n\r ]+/g, " ").replace(/<\s*[bB][rR]\s*\/?>/g, "\n").replace(/<[^<>]*>/g, ""), r = 0; r < e.length; ++r) n = n.replace(e[r][0], e[r][1]);
		return n;
	};
})(), Mr = /<\/?(?:vt:)?variant>/g, Nr = /<(?:vt:)([^<"'>]*)>([\s\S]*)</;
function Pr(e, t) {
	var n = G(e), r = Rn(e, n.baseType) || [], i = [];
	if (r.length != n.size) {
		if (t.WTF) throw Error("unexpected vector length " + r.length + " != " + n.size);
		return i;
	}
	return r.forEach(function(e) {
		var t = e.replace(Mr, "").match(Nr);
		t && i.push({
			v: kr(t[2]),
			t: t[1]
		});
	}), i;
}
var Fr = /(^\s|\s$|\n)/;
function Ir(e, t) {
	return "<" + e + (t.match(Fr) ? " xml:space=\"preserve\"" : "") + ">" + t + "</" + e + ">";
}
function Lr(e) {
	return tn(e).map(function(t) {
		return " " + t + "=\"" + e[t] + "\"";
	}).join("");
}
function K(e, t, n) {
	return "<" + e + (n == null ? "" : Lr(n)) + (t == null ? "/" : (t.match(Fr) ? " xml:space=\"preserve\"" : "") + ">" + t + "</" + e) + ">";
}
function Rr(e, t) {
	try {
		return e.toISOString().replace(/\.\d*/, "");
	} catch (e) {
		if (t) throw e;
	}
	return "";
}
function zr(e, t) {
	switch (typeof e) {
		case "string":
			var n = K("vt:lpwstr", mr(e));
			return t && (n = n.replace(/&quot;/g, "_x0022_")), n;
		case "number": return K((e | 0) == e ? "vt:i4" : "vt:r8", mr(String(e)));
		case "boolean": return K("vt:bool", e ? "true" : "false");
	}
	if (e instanceof Date) return K("vt:filetime", Rr(e));
	throw Error("Unable to serialize " + e);
}
function Br(e) {
	if (V && Buffer.isBuffer(e)) return e.toString("utf8");
	if (typeof e == "string") return e;
	if (typeof Uint8Array < "u" && e instanceof Uint8Array) return kr(Me(Pe(e)));
	throw Error("Bad input format: expected Buffer or string");
}
var Vr = /<([\/]?)([^\s?><!\/:"]*:|)([^\s?<>:\/"]+)(?:\s+[^<>=?"'\s]+="[^"]*?")*\s*[\/]?>/gm, Hr = {
	CORE_PROPS: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
	CUST_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
	EXT_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
	CT: "http://schemas.openxmlformats.org/package/2006/content-types",
	RELS: "http://schemas.openxmlformats.org/package/2006/relationships",
	TCMNT: "http://schemas.microsoft.com/office/spreadsheetml/2018/threadedcomments",
	dc: "http://purl.org/dc/elements/1.1/",
	dcterms: "http://purl.org/dc/terms/",
	dcmitype: "http://purl.org/dc/dcmitype/",
	mx: "http://schemas.microsoft.com/office/mac/excel/2008/main",
	r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
	sjs: "http://schemas.openxmlformats.org/package/2006/sheetjs/core-properties",
	vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes",
	xsi: "http://www.w3.org/2001/XMLSchema-instance",
	xsd: "http://www.w3.org/2001/XMLSchema"
}, Ur = [
	"http://schemas.openxmlformats.org/spreadsheetml/2006/main",
	"http://purl.oclc.org/ooxml/spreadsheetml/main",
	"http://schemas.microsoft.com/office/excel/2006/main",
	"http://schemas.microsoft.com/office/excel/2006/2"
], Wr = {
	o: "urn:schemas-microsoft-com:office:office",
	x: "urn:schemas-microsoft-com:office:excel",
	ss: "urn:schemas-microsoft-com:office:spreadsheet",
	dt: "uuid:C2F41010-65B3-11d1-A29F-00AA00C14882",
	mv: "http://macVmlSchemaUri",
	v: "urn:schemas-microsoft-com:vml",
	html: "http://www.w3.org/TR/REC-html40"
};
function Gr(e, t) {
	for (var n = 1 - 2 * (e[t + 7] >>> 7), r = ((e[t + 7] & 127) << 4) + (e[t + 6] >>> 4 & 15), i = e[t + 6] & 15, a = 5; a >= 0; --a) i = i * 256 + e[t + a];
	return r == 2047 ? i == 0 ? n * Infinity : NaN : (r == 0 ? r = -1022 : (r -= 1023, i += 2 ** 52), n * 2 ** (r - 52) * i);
}
function Kr(e, t, n) {
	var r = (t < 0 || 1 / t == -Infinity) << 7, i = 0, a = 0, o = r ? -t : t;
	isFinite(o) ? o == 0 ? i = a = 0 : (i = Math.floor(Math.log(o) / Math.LN2), a = o * 2 ** (52 - i), i <= -1023 && (!isFinite(a) || a < 2 ** 52) ? i = -1022 : (a -= 2 ** 52, i += 1023)) : (i = 2047, a = isNaN(t) ? 26985 : 0);
	for (var s = 0; s <= 5; ++s, a /= 256) e[n + s] = a & 255;
	e[n + 6] = (i & 15) << 4 | a & 15, e[n + 7] = i >> 4 | r;
}
var qr = function(e) {
	for (var t = [], n = 10240, r = 0; r < e[0].length; ++r) if (e[0][r]) for (var i = 0, a = e[0][r].length; i < a; i += n) t.push.apply(t, e[0][r].slice(i, i + n));
	return t;
}, Jr = V ? function(e) {
	return e[0].length > 0 && Buffer.isBuffer(e[0][0]) ? Buffer.concat(e[0].map(function(e) {
		return Buffer.isBuffer(e) ? e : Ee(e);
	})) : qr(e);
} : qr, Yr = function(e, t, n) {
	for (var r = [], i = t; i < n; i += 2) r.push(String.fromCharCode(gi(e, i)));
	return r.join("").replace(Ie, "");
}, Xr = V ? function(e, t, n) {
	return !Buffer.isBuffer(e) || !De ? Yr(e, t, n) : e.toString("utf16le", t, n).replace(Ie, "");
} : Yr, Zr = function(e, t, n) {
	for (var r = [], i = t; i < t + n; ++i) r.push(("0" + e[i].toString(16)).slice(-2));
	return r.join("");
}, Qr = V ? function(e, t, n) {
	return Buffer.isBuffer(e) ? e.toString("hex", t, t + n) : Zr(e, t, n);
} : Zr, $r = function(e, t, n) {
	for (var r = [], i = t; i < n; i++) r.push(String.fromCharCode(hi(e, i)));
	return r.join("");
}, ei = V ? function(e, t, n) {
	return Buffer.isBuffer(e) ? e.toString("utf8", t, n) : $r(e, t, n);
} : $r, ti = function(e, t) {
	var n = vi(e, t);
	return n > 0 ? ei(e, t + 4, t + 4 + n - 1) : "";
}, ni = ti, ri = function(e, t) {
	var n = vi(e, t);
	return n > 0 ? ei(e, t + 4, t + 4 + n - 1) : "";
}, ii = ri, ai = function(e, t) {
	var n = 2 * vi(e, t);
	return n > 0 ? ei(e, t + 4, t + 4 + n - 1) : "";
}, oi = ai, si = function(e, t) {
	var n = vi(e, t);
	return n > 0 ? Xr(e, t + 4, t + 4 + n) : "";
}, ci = si, li = function(e, t) {
	var n = vi(e, t);
	return n > 0 ? ei(e, t + 4, t + 4 + n) : "";
}, ui = li, di = function(e, t) {
	return Gr(e, t);
}, fi = di, pi = function(e) {
	return Array.isArray(e) || typeof Uint8Array < "u" && e instanceof Uint8Array;
};
V && (ni = function(e, t) {
	if (!Buffer.isBuffer(e)) return ti(e, t);
	var n = e.readUInt32LE(t);
	return n > 0 ? e.toString("utf8", t + 4, t + 4 + n - 1) : "";
}, ii = function(e, t) {
	if (!Buffer.isBuffer(e)) return ri(e, t);
	var n = e.readUInt32LE(t);
	return n > 0 ? e.toString("utf8", t + 4, t + 4 + n - 1) : "";
}, oi = function(e, t) {
	if (!Buffer.isBuffer(e) || !De) return ai(e, t);
	var n = 2 * e.readUInt32LE(t);
	return e.toString("utf16le", t + 4, t + 4 + n - 1);
}, ci = function(e, t) {
	if (!Buffer.isBuffer(e) || !De) return si(e, t);
	var n = e.readUInt32LE(t);
	return e.toString("utf16le", t + 4, t + 4 + n);
}, ui = function(e, t) {
	if (!Buffer.isBuffer(e)) return li(e, t);
	var n = e.readUInt32LE(t);
	return e.toString("utf8", t + 4, t + 4 + n);
}, fi = function(e, t) {
	return Buffer.isBuffer(e) ? e.readDoubleLE(t) : di(e, t);
}, pi = function(e) {
	return Buffer.isBuffer(e) || Array.isArray(e) || typeof Uint8Array < "u" && e instanceof Uint8Array;
});
function mi() {
	Xr = function(e, t, n) {
		return z.utils.decode(1200, e.slice(t, n)).replace(Ie, "");
	}, ei = function(e, t, n) {
		return z.utils.decode(65001, e.slice(t, n));
	}, ni = function(e, t) {
		var n = vi(e, t);
		return n > 0 ? z.utils.decode(ae, e.slice(t + 4, t + 4 + n - 1)) : "";
	}, ii = function(e, t) {
		var n = vi(e, t);
		return n > 0 ? z.utils.decode(R, e.slice(t + 4, t + 4 + n - 1)) : "";
	}, oi = function(e, t) {
		var n = 2 * vi(e, t);
		return n > 0 ? z.utils.decode(1200, e.slice(t + 4, t + 4 + n - 1)) : "";
	}, ci = function(e, t) {
		var n = vi(e, t);
		return n > 0 ? z.utils.decode(1200, e.slice(t + 4, t + 4 + n)) : "";
	}, ui = function(e, t) {
		var n = vi(e, t);
		return n > 0 ? z.utils.decode(65001, e.slice(t + 4, t + 4 + n)) : "";
	};
}
z !== void 0 && mi();
var hi = function(e, t) {
	return e[t];
}, gi = function(e, t) {
	return e[t + 1] * 256 + e[t];
}, _i = function(e, t) {
	var n = e[t + 1] * 256 + e[t];
	return n < 32768 ? n : (65535 - n + 1) * -1;
}, vi = function(e, t) {
	return e[t + 3] * (1 << 24) + (e[t + 2] << 16) + (e[t + 1] << 8) + e[t];
}, yi = function(e, t) {
	return e[t + 3] << 24 | e[t + 2] << 16 | e[t + 1] << 8 | e[t];
}, bi = function(e, t) {
	return e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
};
function xi(e, t) {
	var n = "", r, i, a = [], o, s, c, l;
	switch (t) {
		case "dbcs":
			if (l = this.l, V && Buffer.isBuffer(this) && De) n = this.slice(this.l, this.l + 2 * e).toString("utf16le");
			else for (c = 0; c < e; ++c) n += String.fromCharCode(gi(this, l)), l += 2;
			e *= 2;
			break;
		case "utf8":
			n = ei(this, this.l, this.l + e);
			break;
		case "utf16le":
			e *= 2, n = Xr(this, this.l, this.l + e);
			break;
		case "wstr":
			if (z !== void 0) n = z.utils.decode(R, this.slice(this.l, this.l + 2 * e));
			else return xi.call(this, e, "dbcs");
			e = 2 * e;
			break;
		case "lpstr-ansi":
			n = ni(this, this.l), e = 4 + vi(this, this.l);
			break;
		case "lpstr-cp":
			n = ii(this, this.l), e = 4 + vi(this, this.l);
			break;
		case "lpwstr":
			n = oi(this, this.l), e = 4 + 2 * vi(this, this.l);
			break;
		case "lpp4":
			e = 4 + vi(this, this.l), n = ci(this, this.l), e & 2 && (e += 2);
			break;
		case "8lpp4":
			e = 4 + vi(this, this.l), n = ui(this, this.l), e & 3 && (e += 4 - (e & 3));
			break;
		case "cstr":
			for (e = 0, n = ""; (o = hi(this, this.l + e++)) !== 0;) a.push(ge(o));
			n = a.join("");
			break;
		case "_wstr":
			for (e = 0, n = ""; (o = gi(this, this.l + e)) !== 0;) a.push(ge(o)), e += 2;
			e += 2, n = a.join("");
			break;
		case "dbcs-cont":
			for (n = "", l = this.l, c = 0; c < e; ++c) {
				if (this.lens && this.lens.indexOf(l) !== -1) return o = hi(this, l), this.l = l + 1, s = xi.call(this, e - c, o ? "dbcs-cont" : "sbcs-cont"), a.join("") + s;
				a.push(ge(gi(this, l))), l += 2;
			}
			n = a.join(""), e *= 2;
			break;
		case "cpstr": if (z !== void 0) {
			n = z.utils.decode(R, this.slice(this.l, this.l + e));
			break;
		}
		case "sbcs-cont":
			for (n = "", l = this.l, c = 0; c != e; ++c) {
				if (this.lens && this.lens.indexOf(l) !== -1) return o = hi(this, l), this.l = l + 1, s = xi.call(this, e - c, o ? "dbcs-cont" : "sbcs-cont"), a.join("") + s;
				a.push(ge(hi(this, l))), l += 1;
			}
			n = a.join("");
			break;
		default: switch (e) {
			case 1: return r = hi(this, this.l), this.l++, r;
			case 2: return r = (t === "i" ? _i : gi)(this, this.l), this.l += 2, r;
			case 4:
			case -4: return t === "i" || !(this[this.l + 3] & 128) ? (r = (e > 0 ? yi : bi)(this, this.l), this.l += 4, r) : (i = vi(this, this.l), this.l += 4, i);
			case 8:
			case -8:
				if (t === "f") return i = e == 8 ? fi(this, this.l) : fi([
					this[this.l + 7],
					this[this.l + 6],
					this[this.l + 5],
					this[this.l + 4],
					this[this.l + 3],
					this[this.l + 2],
					this[this.l + 1],
					this[this.l + 0]
				], 0), this.l += 8, i;
				e = 8;
			case 16: n = Qr(this, this.l, e);
		}
	}
	return this.l += e, n;
}
var Si = function(e, t, n) {
	e[n] = t & 255, e[n + 1] = t >>> 8 & 255, e[n + 2] = t >>> 16 & 255, e[n + 3] = t >>> 24 & 255;
}, Ci = function(e, t, n) {
	e[n] = t & 255, e[n + 1] = t >> 8 & 255, e[n + 2] = t >> 16 & 255, e[n + 3] = t >> 24 & 255;
}, wi = function(e, t, n) {
	e[n] = t & 255, e[n + 1] = t >>> 8 & 255;
};
function Ti(e, t, n) {
	var r = 0, i = 0;
	if (n === "dbcs") {
		for (i = 0; i != t.length; ++i) wi(this, t.charCodeAt(i), this.l + 2 * i);
		r = 2 * t.length;
	} else if (n === "sbcs" || n == "cpstr") {
		if (z !== void 0 && ae == 874) {
			for (i = 0; i != t.length; ++i) {
				var a = z.utils.encode(ae, t.charAt(i));
				this[this.l + i] = a[0];
			}
			r = t.length;
		} else if (z !== void 0 && n == "cpstr") {
			if (a = z.utils.encode(R, t), a.length == t.length) for (i = 0; i < t.length; ++i) a[i] == 0 && t.charCodeAt(i) != 0 && (a[i] = 95);
			if (a.length == 2 * t.length) for (i = 0; i < t.length; ++i) a[2 * i] == 0 && a[2 * i + 1] == 0 && t.charCodeAt(i) != 0 && (a[2 * i] = 95);
			for (i = 0; i < a.length; ++i) this[this.l + i] = a[i];
			r = a.length;
		} else {
			for (t = t.replace(/[^\x00-\x7F]/g, "_"), i = 0; i != t.length; ++i) this[this.l + i] = t.charCodeAt(i) & 255;
			r = t.length;
		}
	} else if (n === "hex") {
		for (; i < e; ++i) this[this.l++] = parseInt(t.slice(2 * i, 2 * i + 2), 16) || 0;
		return this;
	} else if (n === "utf16le") {
		var o = Math.min(this.l + e, this.length);
		for (i = 0; i < Math.min(t.length, e); ++i) {
			var s = t.charCodeAt(i);
			this[this.l++] = s & 255, this[this.l++] = s >> 8;
		}
		for (; this.l < o;) this[this.l++] = 0;
		return this;
	} else switch (e) {
		case 1:
			r = 1, this[this.l] = t & 255;
			break;
		case 2:
			r = 2, this[this.l] = t & 255, t >>>= 8, this[this.l + 1] = t & 255;
			break;
		case 3:
			r = 3, this[this.l] = t & 255, t >>>= 8, this[this.l + 1] = t & 255, t >>>= 8, this[this.l + 2] = t & 255;
			break;
		case 4:
			r = 4, Si(this, t, this.l);
			break;
		case 8: if (r = 8, n === "f") {
			Kr(this, t, this.l);
			break;
		}
		case 16: break;
		case -4: r = 4, Ci(this, t, this.l);
	}
	return this.l += r, this;
}
function Ei(e, t) {
	var n = Qr(this, this.l, e.length >> 1);
	if (n !== e) throw Error(t + "Expected " + e + " saw " + n);
	this.l += e.length >> 1;
}
function Di(e, t) {
	e.l = t, e.read_shift = xi, e.chk = Ei, e.write_shift = Ti;
}
function Oi(e, t) {
	e.l += t;
}
function q(e) {
	var t = Oe(e);
	return Di(t, 0), t;
}
function ki(e, t, n) {
	if (e) {
		var r, i, a;
		Di(e, e.l || 0);
		for (var o = e.length, s = 0, c = 0; e.l < o;) {
			s = e.read_shift(1), s & 128 && (s = (s & 127) + ((e.read_shift(1) & 127) << 7));
			var l = $v[s] || $v[65535];
			for (r = e.read_shift(1), a = r & 127, i = 1; i < 4 && r & 128; ++i) a += ((r = e.read_shift(1)) & 127) << 7 * i;
			c = e.l + a;
			var u = l.f && l.f(e, a, n);
			if (e.l = c, t(u, l, s)) return;
		}
	}
}
function Ai() {
	var e = [], t = V ? 16384 : 2048;
	V && q(t).copy;
	var n = function(e) {
		var t = q(e);
		return Di(t, 0), t;
	}, r = n(t), i = function() {
		r &&= (r.l && (r.length > r.l && (r = r.slice(0, r.l), r.l = r.length), r.length > 0 && e.push(r)), null);
	}, a = function(e) {
		return r && e < r.length - r.l ? r : (i(), r = n(Math.max(e + 1, t)));
	};
	return {
		next: a,
		push: function(e) {
			i(), r = e, r.l ?? (r.l = r.length), a(t);
		},
		end: function() {
			return i(), H(e);
		},
		_bufs: e,
		end2: function() {
			return i(), e;
		}
	};
}
function J(e, t, n, r) {
	var i = +t, a;
	if (!isNaN(i)) {
		r ||= $v[i].p || (n || []).length || 0, a = 1 + +(i >= 128) + 1, r >= 128 && ++a, r >= 16384 && ++a, r >= 2097152 && ++a;
		var o = e.next(a);
		i <= 127 ? o.write_shift(1, i) : (o.write_shift(1, (i & 127) + 128), o.write_shift(1, i >> 7));
		for (var s = 0; s != 4; ++s) if (r >= 128) o.write_shift(1, (r & 127) + 128), r >>= 7;
		else {
			o.write_shift(1, r);
			break;
		}
		r > 0 && pi(n) && e.push(n);
	}
}
function ji(e, t, n) {
	var r = vn(e);
	if (t.s ? (r.cRel && (r.c += t.s.c), r.rRel && (r.r += t.s.r)) : (r.cRel && (r.c += t.c), r.rRel && (r.r += t.r)), !n || n.biff < 12) {
		for (; r.c >= 256;) r.c -= 256;
		for (; r.r >= 65536;) r.r -= 65536;
	}
	return r;
}
function Mi(e, t, n) {
	var r = vn(e);
	return r.s = ji(r.s, t.s, n), r.e = ji(r.e, t.s, n), r;
}
function Ni(e, t) {
	if (e.cRel && e.c < 0) for (e = vn(e); e.c < 0;) e.c += t > 8 ? 16384 : 256;
	if (e.rRel && e.r < 0) for (e = vn(e); e.r < 0;) e.r += t > 8 ? 1048576 : t > 5 ? 65536 : 16384;
	var n = Gi(e);
	return !e.cRel && e.cRel != null && (n = Vi(n)), !e.rRel && e.rRel != null && (n = Li(n)), n;
}
function Pi(e, t) {
	return e.s.r == 0 && !e.s.rRel && e.e.r == (t.biff >= 12 ? 1048575 : t.biff >= 8 ? 65536 : 16384) && !e.e.rRel ? (e.s.cRel ? "" : "$") + Bi(e.s.c) + ":" + (e.e.cRel ? "" : "$") + Bi(e.e.c) : e.s.c == 0 && !e.s.cRel && e.e.c == (t.biff >= 12 ? 16383 : 255) && !e.e.cRel ? (e.s.rRel ? "" : "$") + Ii(e.s.r) + ":" + (e.e.rRel ? "" : "$") + Ii(e.e.r) : Ni(e.s, t.biff) + ":" + Ni(e.e, t.biff);
}
function Fi(e) {
	return parseInt(Ri(e), 10) - 1;
}
function Ii(e) {
	return "" + (e + 1);
}
function Li(e) {
	return e.replace(/([A-Z]|^)(\d+)$/, "$1$$$2");
}
function Ri(e) {
	return e.replace(/\$(\d+)$/, "$1");
}
function zi(e) {
	for (var t = Hi(e), n = 0, r = 0; r !== t.length; ++r) n = 26 * n + t.charCodeAt(r) - 64;
	return n - 1;
}
function Bi(e) {
	if (e < 0) throw Error("invalid column " + e);
	var t = "";
	for (++e; e; e = Math.floor((e - 1) / 26)) t = String.fromCharCode((e - 1) % 26 + 65) + t;
	return t;
}
function Vi(e) {
	return e.replace(/^([A-Z])/, "$$$1");
}
function Hi(e) {
	return e.replace(/^\$([A-Z])/, "$1");
}
function Ui(e) {
	return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
}
function Wi(e) {
	for (var t = 0, n = 0, r = 0; r < e.length; ++r) {
		var i = e.charCodeAt(r);
		i >= 48 && i <= 57 ? t = 10 * t + (i - 48) : i >= 65 && i <= 90 && (n = 26 * n + (i - 64));
	}
	return {
		c: n - 1,
		r: t - 1
	};
}
function Gi(e) {
	for (var t = e.c + 1, n = ""; t; t = (t - 1) / 26 | 0) n = String.fromCharCode((t - 1) % 26 + 65) + n;
	return n + (e.r + 1);
}
function Ki(e) {
	var t = e.indexOf(":");
	return t == -1 ? {
		s: Wi(e),
		e: Wi(e)
	} : {
		s: Wi(e.slice(0, t)),
		e: Wi(e.slice(t + 1))
	};
}
function qi(e, t) {
	return t === void 0 || typeof t == "number" ? qi(e.s, e.e) : (typeof e != "string" && (e = Gi(e)), typeof t != "string" && (t = Gi(t)), e == t ? e : e + ":" + t);
}
function Ji(e) {
	var t = Ki(e);
	return "$" + Bi(t.s.c) + "$" + Ii(t.s.r) + ":$" + Bi(t.e.c) + "$" + Ii(t.e.r);
}
function Yi(e, t) {
	if (!e && !(t && t.biff <= 5 && t.biff >= 2)) throw Error("empty sheet name");
	return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e) ? "'" + e.replace(/'/g, "''") + "'" : e;
}
function Xi(e) {
	var t = {
		s: {
			c: 0,
			r: 0
		},
		e: {
			c: 0,
			r: 0
		}
	}, n = 0, r = 0, i = 0, a = e.length;
	for (n = 0; r < a && !((i = e.charCodeAt(r) - 64) < 1 || i > 26); ++r) n = 26 * n + i;
	for (t.s.c = --n, n = 0; r < a && !((i = e.charCodeAt(r) - 48) < 0 || i > 9); ++r) n = 10 * n + i;
	if (t.s.r = --n, r === a || i != 10) return t.e.c = t.s.c, t.e.r = t.s.r, t;
	for (++r, n = 0; r != a && !((i = e.charCodeAt(r) - 64) < 1 || i > 26); ++r) n = 26 * n + i;
	for (t.e.c = --n, n = 0; r != a && !((i = e.charCodeAt(r) - 48) < 0 || i > 9); ++r) n = 10 * n + i;
	return t.e.r = --n, t;
}
function Zi(e, t) {
	var n = e.t == "d" && t instanceof Date;
	if (e.z != null) try {
		return e.w = Rt(e.z, n ? un(t) : t);
	} catch {}
	try {
		return e.w = Rt((e.XF || {}).numFmtId || (n ? 14 : 0), n ? un(t) : t);
	} catch {
		return "" + t;
	}
}
function Qi(e, t, n) {
	return e == null || e.t == null || e.t == "z" ? "" : e.w === void 0 ? (e.t == "d" && !e.z && n && n.dateNF && (e.z = n.dateNF), e.t == "e" ? io[e.v] || e.v : t == null ? Zi(e, e.v) : Zi(e, t)) : e.w;
}
function $i(e, t) {
	var n = t && t.sheet ? t.sheet : "Sheet1", r = {};
	return r[n] = e, {
		SheetNames: [n],
		Sheets: r
	};
}
function ea(e) {
	var t = {};
	return (e || {}).dense && (t["!data"] = []), t;
}
function ta(e, t, n) {
	var r = n || {}, i = e ? e["!data"] != null : r.dense;
	ye != null && i == null && (i = ye);
	var a = e || (i ? { "!data": [] } : {});
	i && !a["!data"] && (a["!data"] = []);
	var o = 0, s = 0;
	if (a && r.origin != null) {
		if (typeof r.origin == "number") o = r.origin;
		else {
			var c = typeof r.origin == "string" ? Wi(r.origin) : r.origin;
			o = c.r, s = c.c;
		}
	}
	var l = {
		s: {
			c: 1e7,
			r: 1e7
		},
		e: {
			c: 0,
			r: 0
		}
	};
	if (a["!ref"]) {
		var u = Xi(a["!ref"]);
		l.s.c = u.s.c, l.s.r = u.s.r, l.e.c = Math.max(l.e.c, u.e.c), l.e.r = Math.max(l.e.r, u.e.r), o == -1 && (l.e.r = o = a["!ref"] ? u.e.r + 1 : 0);
	} else l.s.c = l.e.c = l.s.r = l.e.r = 0;
	for (var d = [], f = !1, p = 0; p != t.length; ++p) if (t[p]) {
		if (!Array.isArray(t[p])) throw Error("aoa_to_sheet expects an array of arrays");
		var m = o + p;
		i && (a["!data"][m] || (a["!data"][m] = []), d = a["!data"][m]);
		for (var h = t[p], g = 0; g != h.length; ++g) if (h[g] !== void 0) {
			var _ = {
				v: h[g],
				t: ""
			}, v = s + g;
			if (l.s.r > m && (l.s.r = m), l.s.c > v && (l.s.c = v), l.e.r < m && (l.e.r = m), l.e.c < v && (l.e.c = v), f = !0, h[g] && typeof h[g] == "object" && !Array.isArray(h[g]) && !(h[g] instanceof Date)) _ = h[g];
			else if (Array.isArray(_.v) && (_.f = h[g][1], _.v = _.v[0]), _.v === null) {
				if (_.f) _.t = "n";
				else if (r.nullError) _.t = "e", _.v = 0;
				else if (r.sheetStubs) _.t = "z";
				else continue;
			} else typeof _.v == "number" ? isFinite(_.v) ? _.t = "n" : isNaN(_.v) ? (_.t = "e", _.v = 15) : (_.t = "e", _.v = 7) : typeof _.v == "boolean" ? _.t = "b" : _.v instanceof Date ? (_.z = r.dateNF || U[14], r.UTC || (_.v = jn(_.v)), r.cellDates ? (_.t = "d", _.w = Rt(_.z, un(_.v, r.date1904))) : (_.t = "n", _.v = un(_.v, r.date1904), _.w = Rt(_.z, _.v))) : _.t = "s";
			if (i) d[v] && d[v].z && (_.z = d[v].z), d[v] = _;
			else {
				var y = Bi(v) + (m + 1);
				a[y] && a[y].z && (_.z = a[y].z), a[y] = _;
			}
		}
	}
	return f && l.s.c < 104e5 && (a["!ref"] = qi(l)), a;
}
function na(e, t) {
	return ta(null, e, t);
}
function ra(e) {
	return e.read_shift(4, "i");
}
function ia(e, t) {
	return t ||= q(4), t.write_shift(4, e), t;
}
function aa(e) {
	var t = e.read_shift(4);
	return t === 0 ? "" : e.read_shift(t, "dbcs");
}
function oa(e, t) {
	var n = !1;
	return t ??= (n = !0, q(4 + 2 * e.length)), t.write_shift(4, e.length), e.length > 0 && t.write_shift(0, e, "dbcs"), n ? t.slice(0, t.l) : t;
}
function sa(e) {
	return {
		ich: e.read_shift(2),
		ifnt: e.read_shift(2)
	};
}
function ca(e, t) {
	return t ||= q(4), t.write_shift(2, e.ich || 0), t.write_shift(2, e.ifnt || 0), t;
}
function la(e, t) {
	var n = e.l, r = e.read_shift(1), i = aa(e), a = [], o = {
		t: i,
		h: i
	};
	if (r & 1) {
		for (var s = e.read_shift(4), c = 0; c != s; ++c) a.push(sa(e));
		o.r = a;
	} else o.r = [{
		ich: 0,
		ifnt: 0
	}];
	return e.l = n + t, o;
}
function ua(e, t) {
	var n = !1;
	return t ??= (n = !0, q(15 + 4 * e.t.length)), t.write_shift(1, 0), oa(e.t, t), n ? t.slice(0, t.l) : t;
}
var da = la;
function fa(e, t) {
	var n = !1;
	return t ??= (n = !0, q(23 + 4 * e.t.length)), t.write_shift(1, 1), oa(e.t, t), t.write_shift(4, 1), ca({
		ich: 0,
		ifnt: 0
	}, t), n ? t.slice(0, t.l) : t;
}
function pa(e) {
	var t = e.read_shift(4), n = e.read_shift(2);
	return n += e.read_shift(1) << 16, e.l++, {
		c: t,
		iStyleRef: n
	};
}
function ma(e, t) {
	return t ??= q(8), t.write_shift(-4, e.c), t.write_shift(3, e.iStyleRef || e.s), t.write_shift(1, 0), t;
}
function ha(e) {
	var t = e.read_shift(2);
	return t += e.read_shift(1) << 16, e.l++, {
		c: -1,
		iStyleRef: t
	};
}
function ga(e, t) {
	return t ??= q(4), t.write_shift(3, e.iStyleRef || e.s), t.write_shift(1, 0), t;
}
var _a = aa, va = oa;
function ya(e) {
	var t = e.read_shift(4);
	return t === 0 || t === 4294967295 ? "" : e.read_shift(t, "dbcs");
}
function ba(e, t) {
	var n = !1;
	return t ??= (n = !0, q(127)), t.write_shift(4, e.length > 0 ? e.length : 4294967295), e.length > 0 && t.write_shift(0, e, "dbcs"), n ? t.slice(0, t.l) : t;
}
var xa = aa, Sa = ya, Ca = ba;
function wa(e) {
	var t = e.slice(e.l, e.l + 4), n = t[0] & 1, r = t[0] & 2;
	e.l += 4;
	var i = r === 0 ? fi([
		0,
		0,
		0,
		0,
		t[0] & 252,
		t[1],
		t[2],
		t[3]
	], 0) : yi(t, 0) >> 2;
	return n ? i / 100 : i;
}
function Ta(e, t) {
	t ??= q(4);
	var n = 0, r = 0, i = e * 100;
	if (e == (e | 0) && e >= -536870912 && e < 1 << 29 ? r = 1 : i == (i | 0) && i >= -536870912 && i < 1 << 29 && (r = 1, n = 1), r) t.write_shift(-4, ((n ? i : e) << 2) + (n + 2));
	else throw Error("unsupported RkNumber " + e);
}
function Ea(e) {
	var t = {
		s: {},
		e: {}
	};
	return t.s.r = e.read_shift(4), t.e.r = e.read_shift(4), t.s.c = e.read_shift(4), t.e.c = e.read_shift(4), t;
}
function Da(e, t) {
	return t ||= q(16), t.write_shift(4, e.s.r), t.write_shift(4, e.e.r), t.write_shift(4, e.s.c), t.write_shift(4, e.e.c), t;
}
var Oa = Ea, ka = Da;
function Aa(e) {
	if (e.length - e.l < 8) throw "XLS Xnum Buffer underflow";
	return e.read_shift(8, "f");
}
function ja(e, t) {
	return (t || q(8)).write_shift(8, e, "f");
}
function Ma(e) {
	var t = {}, n = e.read_shift(1) >>> 1, r = e.read_shift(1), i = e.read_shift(2, "i"), a = e.read_shift(1), o = e.read_shift(1), s = e.read_shift(1);
	switch (e.l++, n) {
		case 0:
			t.auto = 1;
			break;
		case 1:
			t.index = r;
			var c = ro[r];
			c && (t.rgb = Uu(c));
			break;
		case 2:
			t.rgb = Uu([
				a,
				o,
				s
			]);
			break;
		case 3: t.theme = r;
	}
	return i != 0 && (t.tint = i > 0 ? i / 32767 : i / 32768), t;
}
function Na(e, t) {
	if (t ||= q(8), !e || e.auto) return t.write_shift(4, 0), t.write_shift(4, 0), t;
	e.index == null ? e.theme == null ? (t.write_shift(1, 5), t.write_shift(1, 0)) : (t.write_shift(1, 6), t.write_shift(1, e.theme)) : (t.write_shift(1, 2), t.write_shift(1, e.index));
	var n = e.tint || 0;
	if (n > 0 ? n *= 32767 : n < 0 && (n *= 32768), t.write_shift(2, n), !e.rgb || e.theme != null) t.write_shift(2, 0), t.write_shift(1, 0), t.write_shift(1, 0);
	else {
		var r = e.rgb || "FFFFFF";
		typeof r == "number" && (r = ("000000" + r.toString(16)).slice(-6)), t.write_shift(1, parseInt(r.slice(0, 2), 16)), t.write_shift(1, parseInt(r.slice(2, 4), 16)), t.write_shift(1, parseInt(r.slice(4, 6), 16)), t.write_shift(1, 255);
	}
	return t;
}
function Pa(e) {
	var t = e.read_shift(1);
	return e.l++, {
		fBold: t & 1,
		fItalic: t & 2,
		fUnderline: t & 4,
		fStrikeout: t & 8,
		fOutline: t & 16,
		fShadow: t & 32,
		fCondense: t & 64,
		fExtend: t & 128
	};
}
function Fa(e, t) {
	t ||= q(2);
	var n = (e.italic ? 2 : 0) | (e.strike ? 8 : 0) | (e.outline ? 16 : 0) | (e.shadow ? 32 : 0) | (e.condense ? 64 : 0) | (e.extend ? 128 : 0);
	return t.write_shift(1, n), t.write_shift(1, 0), t;
}
function Ia(e, t) {
	var n = {
		2: "BITMAP",
		3: "METAFILEPICT",
		8: "DIB",
		14: "ENHMETAFILE"
	}, r = e.read_shift(4);
	switch (r) {
		case 0: return "";
		case 4294967295:
		case 4294967294: return n[e.read_shift(4)] || "";
	}
	if (r > 400) throw Error("Unsupported Clipboard: " + r.toString(16));
	return e.l -= 4, e.read_shift(0, t == 1 ? "lpstr" : "lpwstr");
}
function La(e) {
	return Ia(e, 1);
}
function Ra(e) {
	return Ia(e, 2);
}
var za = 2, Ba = 3, Va = 11, Ha = 12, Ua = 19, Wa = 64, Ga = 65, Ka = 71, qa = 4108, Ja = 4126, Ya = 80, Xa = 81, Za = [Ya, Xa], Qa = {
	1: {
		n: "CodePage",
		t: za
	},
	2: {
		n: "Category",
		t: Ya
	},
	3: {
		n: "PresentationFormat",
		t: Ya
	},
	4: {
		n: "ByteCount",
		t: Ba
	},
	5: {
		n: "LineCount",
		t: Ba
	},
	6: {
		n: "ParagraphCount",
		t: Ba
	},
	7: {
		n: "SlideCount",
		t: Ba
	},
	8: {
		n: "NoteCount",
		t: Ba
	},
	9: {
		n: "HiddenCount",
		t: Ba
	},
	10: {
		n: "MultimediaClipCount",
		t: Ba
	},
	11: {
		n: "ScaleCrop",
		t: Va
	},
	12: {
		n: "HeadingPairs",
		t: qa
	},
	13: {
		n: "TitlesOfParts",
		t: Ja
	},
	14: {
		n: "Manager",
		t: Ya
	},
	15: {
		n: "Company",
		t: Ya
	},
	16: {
		n: "LinksUpToDate",
		t: Va
	},
	17: {
		n: "CharacterCount",
		t: Ba
	},
	19: {
		n: "SharedDoc",
		t: Va
	},
	22: {
		n: "HyperlinksChanged",
		t: Va
	},
	23: {
		n: "AppVersion",
		t: Ba,
		p: "version"
	},
	24: {
		n: "DigSig",
		t: Ga
	},
	26: {
		n: "ContentType",
		t: Ya
	},
	27: {
		n: "ContentStatus",
		t: Ya
	},
	28: {
		n: "Language",
		t: Ya
	},
	29: {
		n: "Version",
		t: Ya
	},
	255: {},
	2147483648: {
		n: "Locale",
		t: Ua
	},
	2147483651: {
		n: "Behavior",
		t: Ua
	},
	1919054434: {}
}, $a = {
	1: {
		n: "CodePage",
		t: za
	},
	2: {
		n: "Title",
		t: Ya
	},
	3: {
		n: "Subject",
		t: Ya
	},
	4: {
		n: "Author",
		t: Ya
	},
	5: {
		n: "Keywords",
		t: Ya
	},
	6: {
		n: "Comments",
		t: Ya
	},
	7: {
		n: "Template",
		t: Ya
	},
	8: {
		n: "LastAuthor",
		t: Ya
	},
	9: {
		n: "RevNumber",
		t: Ya
	},
	10: {
		n: "EditTime",
		t: Wa
	},
	11: {
		n: "LastPrinted",
		t: Wa
	},
	12: {
		n: "CreatedDate",
		t: Wa
	},
	13: {
		n: "ModifiedDate",
		t: Wa
	},
	14: {
		n: "PageCount",
		t: Ba
	},
	15: {
		n: "WordCount",
		t: Ba
	},
	16: {
		n: "CharCount",
		t: Ba
	},
	17: {
		n: "Thumbnail",
		t: Ka
	},
	18: {
		n: "Application",
		t: Ya
	},
	19: {
		n: "DocSecurity",
		t: Ba
	},
	255: {},
	2147483648: {
		n: "Locale",
		t: Ua
	},
	2147483651: {
		n: "Behavior",
		t: Ua
	},
	1919054434: {}
}, eo = {
	1: "US",
	2: "CA",
	3: "",
	7: "RU",
	20: "EG",
	30: "GR",
	31: "NL",
	32: "BE",
	33: "FR",
	34: "ES",
	36: "HU",
	39: "IT",
	41: "CH",
	43: "AT",
	44: "GB",
	45: "DK",
	46: "SE",
	47: "NO",
	48: "PL",
	49: "DE",
	52: "MX",
	55: "BR",
	61: "AU",
	64: "NZ",
	66: "TH",
	81: "JP",
	82: "KR",
	84: "VN",
	86: "CN",
	90: "TR",
	105: "JS",
	213: "DZ",
	216: "MA",
	218: "LY",
	351: "PT",
	354: "IS",
	358: "FI",
	420: "CZ",
	886: "TW",
	961: "LB",
	962: "JO",
	963: "SY",
	964: "IQ",
	965: "KW",
	966: "SA",
	971: "AE",
	972: "IL",
	974: "QA",
	981: "IR",
	65535: "US"
}, to = [
	null,
	"solid",
	"mediumGray",
	"darkGray",
	"lightGray",
	"darkHorizontal",
	"darkVertical",
	"darkDown",
	"darkUp",
	"darkGrid",
	"darkTrellis",
	"lightHorizontal",
	"lightVertical",
	"lightDown",
	"lightUp",
	"lightGrid",
	"lightTrellis",
	"gray125",
	"gray0625"
];
function no(e) {
	return e.map(function(e) {
		return [
			e >> 16 & 255,
			e >> 8 & 255,
			e & 255
		];
	});
}
var ro = /*#__PURE__*/ vn(/* @__PURE__ */ no([
	0,
	16777215,
	16711680,
	65280,
	255,
	16776960,
	16711935,
	65535,
	0,
	16777215,
	16711680,
	65280,
	255,
	16776960,
	16711935,
	65535,
	8388608,
	32768,
	128,
	8421376,
	8388736,
	32896,
	12632256,
	8421504,
	10066431,
	10040166,
	16777164,
	13434879,
	6684774,
	16744576,
	26316,
	13421823,
	128,
	16711935,
	16776960,
	65535,
	8388736,
	8388608,
	32896,
	255,
	52479,
	13434879,
	13434828,
	16777113,
	10079487,
	16751052,
	13408767,
	16764057,
	3368703,
	3394764,
	10079232,
	16763904,
	16750848,
	16737792,
	6710937,
	9868950,
	13158,
	3381606,
	13056,
	3355392,
	10040064,
	10040166,
	3355545,
	3355443,
	0,
	16777215,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0
])), io = {
	0: "#NULL!",
	7: "#DIV/0!",
	15: "#VALUE!",
	23: "#REF!",
	29: "#NAME?",
	36: "#NUM!",
	42: "#N/A",
	43: "#GETTING_DATA",
	45: "#SPILL!",
	46: "#CONNECT!",
	47: "#BLOCKED!",
	48: "#UNKNOWN!",
	49: "#FIELD!",
	50: "#CALC!",
	255: "#WTF?"
}, ao = {
	"#NULL!": 0,
	"#DIV/0!": 7,
	"#VALUE!": 15,
	"#REF!": 23,
	"#NAME?": 29,
	"#NUM!": 36,
	"#N/A": 42,
	"#GETTING_DATA": 43,
	"#SPILL!": 45,
	"#CONNECT!": 46,
	"#BLOCKED!": 47,
	"#UNKNOWN!": 48,
	"#FIELD!": 49,
	"#CALC!": 50,
	"#WTF?": 255
}, oo = [
	"_xlnm.Consolidate_Area",
	"_xlnm.Auto_Open",
	"_xlnm.Auto_Close",
	"_xlnm.Extract",
	"_xlnm.Database",
	"_xlnm.Criteria",
	"_xlnm.Print_Area",
	"_xlnm.Print_Titles",
	"_xlnm.Recorder",
	"_xlnm.Data_Form",
	"_xlnm.Auto_Activate",
	"_xlnm.Auto_Deactivate",
	"_xlnm.Sheet_Title",
	"_xlnm._FilterDatabase"
], so = {
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml": "workbooks",
	"application/vnd.ms-excel.sheet.macroEnabled.main+xml": "workbooks",
	"application/vnd.ms-excel.sheet.binary.macroEnabled.main": "workbooks",
	"application/vnd.ms-excel.addin.macroEnabled.main+xml": "workbooks",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml": "workbooks",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml": "sheets",
	"application/vnd.ms-excel.worksheet": "sheets",
	"application/vnd.ms-excel.binIndexWs": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml": "charts",
	"application/vnd.ms-excel.chartsheet": "charts",
	"application/vnd.ms-excel.macrosheet+xml": "macros",
	"application/vnd.ms-excel.macrosheet": "macros",
	"application/vnd.ms-excel.intlmacrosheet": "TODO",
	"application/vnd.ms-excel.binIndexMs": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml": "dialogs",
	"application/vnd.ms-excel.dialogsheet": "dialogs",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml": "strs",
	"application/vnd.ms-excel.sharedStrings": "strs",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml": "styles",
	"application/vnd.ms-excel.styles": "styles",
	"application/vnd.openxmlformats-package.core-properties+xml": "coreprops",
	"application/vnd.openxmlformats-officedocument.custom-properties+xml": "custprops",
	"application/vnd.openxmlformats-officedocument.extended-properties+xml": "extprops",
	"application/vnd.openxmlformats-officedocument.customXmlProperties+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.customProperty": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml": "comments",
	"application/vnd.ms-excel.comments": "comments",
	"application/vnd.ms-excel.threadedcomments+xml": "threadedcomments",
	"application/vnd.ms-excel.person+xml": "people",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml": "metadata",
	"application/vnd.ms-excel.sheetMetadata": "metadata",
	"application/vnd.ms-excel.pivotTable": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.chart+xml": "TODO",
	"application/vnd.ms-office.chartcolorstyle+xml": "TODO",
	"application/vnd.ms-office.chartstyle+xml": "TODO",
	"application/vnd.ms-office.chartex+xml": "TODO",
	"application/vnd.ms-excel.calcChain": "calcchains",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml": "calcchains",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.printerSettings": "TODO",
	"application/vnd.ms-office.activeX": "TODO",
	"application/vnd.ms-office.activeX+xml": "TODO",
	"application/vnd.ms-excel.attachedToolbars": "TODO",
	"application/vnd.ms-excel.connections": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml": "TODO",
	"application/vnd.ms-excel.externalLink": "links",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml": "links",
	"application/vnd.ms-excel.pivotCacheDefinition": "TODO",
	"application/vnd.ms-excel.pivotCacheRecords": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheRecords+xml": "TODO",
	"application/vnd.ms-excel.queryTable": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.queryTable+xml": "TODO",
	"application/vnd.ms-excel.userNames": "TODO",
	"application/vnd.ms-excel.revisionHeaders": "TODO",
	"application/vnd.ms-excel.revisionLog": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.revisionHeaders+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.revisionLog+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.userNames+xml": "TODO",
	"application/vnd.ms-excel.tableSingleCells": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.tableSingleCells+xml": "TODO",
	"application/vnd.ms-excel.slicer": "TODO",
	"application/vnd.ms-excel.slicerCache": "TODO",
	"application/vnd.ms-excel.slicer+xml": "TODO",
	"application/vnd.ms-excel.slicerCache+xml": "TODO",
	"application/vnd.ms-excel.wsSortMap": "TODO",
	"application/vnd.ms-excel.table": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.theme+xml": "themes",
	"application/vnd.openxmlformats-officedocument.themeOverride+xml": "TODO",
	"application/vnd.ms-excel.Timeline+xml": "TODO",
	"application/vnd.ms-excel.TimelineCache+xml": "TODO",
	"application/vnd.ms-office.vbaProject": "vba",
	"application/vnd.ms-office.vbaProjectSignature": "TODO",
	"application/vnd.ms-office.volatileDependencies": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.volatileDependencies+xml": "TODO",
	"application/vnd.ms-excel.controlproperties+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.model+data": "TODO",
	"application/vnd.ms-excel.Survey+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawing+xml": "drawings",
	"application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.diagramColors+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.diagramData+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.diagramLayout+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.diagramStyle+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.vmlDrawing": "TODO",
	"application/vnd.openxmlformats-package.relationships+xml": "rels",
	"application/vnd.openxmlformats-officedocument.oleObject": "TODO",
	"image/png": "TODO",
	sheet: "js"
}, co = {
	workbooks: {
		xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml",
		xlsm: "application/vnd.ms-excel.sheet.macroEnabled.main+xml",
		xlsb: "application/vnd.ms-excel.sheet.binary.macroEnabled.main",
		xlam: "application/vnd.ms-excel.addin.macroEnabled.main+xml",
		xltx: "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml"
	},
	strs: {
		xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml",
		xlsb: "application/vnd.ms-excel.sharedStrings"
	},
	comments: {
		xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml",
		xlsb: "application/vnd.ms-excel.comments"
	},
	sheets: {
		xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml",
		xlsb: "application/vnd.ms-excel.worksheet"
	},
	charts: {
		xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml",
		xlsb: "application/vnd.ms-excel.chartsheet"
	},
	dialogs: {
		xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml",
		xlsb: "application/vnd.ms-excel.dialogsheet"
	},
	macros: {
		xlsx: "application/vnd.ms-excel.macrosheet+xml",
		xlsb: "application/vnd.ms-excel.macrosheet"
	},
	metadata: {
		xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml",
		xlsb: "application/vnd.ms-excel.sheetMetadata"
	},
	styles: {
		xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml",
		xlsb: "application/vnd.ms-excel.styles"
	}
};
function lo() {
	return {
		workbooks: [],
		sheets: [],
		charts: [],
		dialogs: [],
		macros: [],
		rels: [],
		strs: [],
		comments: [],
		threadedcomments: [],
		links: [],
		coreprops: [],
		extprops: [],
		custprops: [],
		themes: [],
		styles: [],
		calcchains: [],
		vba: [],
		drawings: [],
		metadata: [],
		people: [],
		TODO: [],
		xmlns: ""
	};
}
function uo(e) {
	var t = lo();
	if (!e || !e.match) return t;
	var n = {};
	if ((e.match(rr) || []).forEach(function(e) {
		var r = G(e);
		switch (r[0].replace(ir, "<")) {
			case "<?xml": break;
			case "<Types":
				t.xmlns = r["xmlns" + (r[0].match(/<(\w+):/) || ["", ""])[1]];
				break;
			case "<Default":
				n[r.Extension.toLowerCase()] = r.ContentType;
				break;
			case "<Override": t[so[r.ContentType]] !== void 0 && t[so[r.ContentType]].push(r.PartName);
		}
	}), t.xmlns !== Hr.CT) throw Error("Unknown Namespace: " + t.xmlns);
	return t.calcchain = t.calcchains.length > 0 ? t.calcchains[0] : "", t.sst = t.strs.length > 0 ? t.strs[0] : "", t.style = t.styles.length > 0 ? t.styles[0] : "", t.defaults = n, delete t.calcchains, t;
}
function fo(e, t, n) {
	var r = on(so), i = [], a;
	n || (i[i.length] = er, i[i.length] = K("Types", null, {
		xmlns: Hr.CT,
		"xmlns:xsd": Hr.xsd,
		"xmlns:xsi": Hr.xsi
	}), i = i.concat([
		["xml", "application/xml"],
		["bin", "application/vnd.ms-excel.sheet.binary.macroEnabled.main"],
		["vml", "application/vnd.openxmlformats-officedocument.vmlDrawing"],
		["data", "application/vnd.openxmlformats-officedocument.model+data"],
		["bmp", "image/bmp"],
		["png", "image/png"],
		["gif", "image/gif"],
		["emf", "image/x-emf"],
		["wmf", "image/x-wmf"],
		["jpg", "image/jpeg"],
		["jpeg", "image/jpeg"],
		["tif", "image/tiff"],
		["tiff", "image/tiff"],
		["pdf", "application/pdf"],
		["rels", "application/vnd.openxmlformats-package.relationships+xml"]
	].map(function(e) {
		return K("Default", null, {
			Extension: e[0],
			ContentType: e[1]
		});
	})));
	var o = function(n) {
		e[n] && e[n].length > 0 && (a = e[n][0], i[i.length] = K("Override", null, {
			PartName: (a[0] == "/" ? "" : "/") + a,
			ContentType: co[n][t.bookType] || co[n].xlsx
		}));
	}, s = function(n) {
		(e[n] || []).forEach(function(e) {
			i[i.length] = K("Override", null, {
				PartName: (e[0] == "/" ? "" : "/") + e,
				ContentType: co[n][t.bookType] || co[n].xlsx
			});
		});
	}, c = function(t) {
		(e[t] || []).forEach(function(e) {
			i[i.length] = K("Override", null, {
				PartName: (e[0] == "/" ? "" : "/") + e,
				ContentType: r[t][0]
			});
		});
	};
	return o("workbooks"), s("sheets"), s("charts"), c("themes"), ["strs", "styles"].forEach(o), [
		"coreprops",
		"extprops",
		"custprops"
	].forEach(c), c("vba"), c("comments"), c("threadedcomments"), c("drawings"), s("metadata"), c("people"), !n && i.length > 2 && (i[i.length] = "</Types>", i[1] = i[1].replace("/>", ">")), i.join("");
}
var po = {
	WB: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
	SHEET: "http://sheetjs.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
	HLINK: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
	VML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
	XPATH: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLinkPath",
	XMISS: "http://schemas.microsoft.com/office/2006/relationships/xlExternalLinkPath/xlPathMissing",
	XLINK: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLink",
	CXML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml",
	CXMLP: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps",
	CMNT: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
	CORE_PROPS: "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",
	EXT_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties",
	CUST_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties",
	SST: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings",
	STY: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles",
	THEME: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme",
	CHART: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart",
	CHARTEX: "http://schemas.microsoft.com/office/2014/relationships/chartEx",
	CS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chartsheet",
	WS: ["http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet", "http://purl.oclc.org/ooxml/officeDocument/relationships/worksheet"],
	DS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/dialogsheet",
	MS: "http://schemas.microsoft.com/office/2006/relationships/xlMacrosheet",
	IMG: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",
	DRAW: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing",
	XLMETA: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata",
	TCMNT: "http://schemas.microsoft.com/office/2017/10/relationships/threadedComment",
	PEOPLE: "http://schemas.microsoft.com/office/2017/10/relationships/person",
	CONN: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/connections",
	VBA: "http://schemas.microsoft.com/office/2006/relationships/vbaProject"
};
function mo(e) {
	var t = e.lastIndexOf("/");
	return e.slice(0, t + 1) + "_rels/" + e.slice(t + 1) + ".rels";
}
function ho(e, t) {
	var n = { "!id": {} };
	if (!e) return n;
	e = hr(e), t.charAt(0) !== "/" && (t = "/" + t);
	var r = {};
	return (e.match(rr) || []).forEach(function(e) {
		var i = G(e);
		if (i[0] === "<Relationship") {
			i.Target &&= kr(i.Target);
			var a = {};
			a.Type = i.Type, a.Target = ur(i.Target), a.Id = i.Id, i.TargetMode && (a.TargetMode = i.TargetMode);
			var o = i.TargetMode === "External" ? i.Target : $n(i.Target, t);
			n[o] = a, r[i.Id] = a;
		}
	}), n["!id"] = r, n;
}
function go(e) {
	var t = [er, K("Relationships", null, { xmlns: Hr.RELS })];
	return tn(e["!id"]).forEach(function(n) {
		t[t.length] = K("Relationship", null, e["!id"][n]);
	}), t.length > 2 && (t[t.length] = "</Relationships>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function _o(e, t, n, r, i, a) {
	if (i ||= {}, e["!id"] ||= {}, e["!idx"] ||= 1, t < 0) for (t = e["!idx"]; e["!id"]["rId" + t]; ++t);
	if (e["!idx"] = t + 1, i.Id = "rId" + t, i.Type = r, i.Target = n, a ? i.TargetMode = a : [
		po.HLINK,
		po.XPATH,
		po.XMISS
	].indexOf(i.Type) > -1 && (i.TargetMode = "External"), e["!id"][i.Id]) throw Error("Cannot rewrite rId " + t);
	return e["!id"][i.Id] = i, e[("/" + i.Target).replace("//", "/")] = i, t;
}
var vo = "application/vnd.oasis.opendocument.spreadsheet";
function yo(e, t) {
	for (var n = Br(e), r, i; r = Vr.exec(n);) switch (r[3]) {
		case "manifest": break;
		case "file-entry":
			if (i = G(r[0], !1), i.path == "/" && i.type !== vo) throw Error("This OpenDocument is not a spreadsheet");
			break;
		case "encryption-data":
		case "algorithm":
		case "start-key-generation":
		case "key-derivation": throw Error("Unsupported ODS Encryption");
		default: if (t && t.WTF) throw r;
	}
}
function bo(e) {
	var t = [er];
	t.push("<manifest:manifest xmlns:manifest=\"urn:oasis:names:tc:opendocument:xmlns:manifest:1.0\" manifest:version=\"1.2\">\n"), t.push("  <manifest:file-entry manifest:full-path=\"/\" manifest:version=\"1.2\" manifest:media-type=\"application/vnd.oasis.opendocument.spreadsheet\"/>\n");
	for (var n = 0; n < e.length; ++n) t.push("  <manifest:file-entry manifest:full-path=\"" + e[n][0] + "\" manifest:media-type=\"" + e[n][1] + "\"/>\n");
	return t.push("</manifest:manifest>"), t.join("");
}
function xo(e, t, n) {
	return [
		"  <rdf:Description rdf:about=\"" + e + "\">\n",
		"    <rdf:type rdf:resource=\"http://docs.oasis-open.org/ns/office/1.2/meta/" + (n || "odf") + "#" + t + "\"/>\n",
		"  </rdf:Description>\n"
	].join("");
}
function So(e, t) {
	return [
		"  <rdf:Description rdf:about=\"" + e + "\">\n",
		"    <ns0:hasPart xmlns:ns0=\"http://docs.oasis-open.org/ns/office/1.2/meta/pkg#\" rdf:resource=\"" + t + "\"/>\n",
		"  </rdf:Description>\n"
	].join("");
}
function Co(e) {
	var t = [er];
	t.push("<rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n");
	for (var n = 0; n != e.length; ++n) t.push(xo(e[n][0], e[n][1])), t.push(So("", e[n][0]));
	return t.push(xo("", "Document", "pkg")), t.push("</rdf:RDF>"), t.join("");
}
function wo(e, t) {
	return "<office:document-meta xmlns:office=\"urn:oasis:names:tc:opendocument:xmlns:office:1.0\" xmlns:meta=\"urn:oasis:names:tc:opendocument:xmlns:meta:1.0\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" office:version=\"1.2\"><office:meta><meta:generator>SheetJS " + ie.version + "</meta:generator></office:meta></office:document-meta>";
}
var To = [
	["cp:category", "Category"],
	["cp:contentStatus", "ContentStatus"],
	["cp:keywords", "Keywords"],
	["cp:lastModifiedBy", "LastAuthor"],
	["cp:lastPrinted", "LastPrinted"],
	["cp:revision", "RevNumber"],
	["cp:version", "Version"],
	["dc:creator", "Author"],
	["dc:description", "Comments"],
	["dc:identifier", "Identifier"],
	["dc:language", "Language"],
	["dc:subject", "Subject"],
	["dc:title", "Title"],
	[
		"dcterms:created",
		"CreatedDate",
		"date"
	],
	[
		"dcterms:modified",
		"ModifiedDate",
		"date"
	]
];
function Eo(e) {
	var t = {};
	e = kr(e);
	for (var n = 0; n < To.length; ++n) {
		var r = To[n], i = In(e, r[0]);
		i != null && i.length > 0 && (t[r[1]] = dr(i[1])), r[2] === "date" && t[r[1]] && (t[r[1]] = gn(t[r[1]]));
	}
	return t;
}
function Do(e, t, n, r, i) {
	i[e] == null && t != null && t !== "" && (i[e] = t, t = mr(t), r[r.length] = n ? K(e, t, n) : Ir(e, t));
}
function Oo(e, t) {
	var n = t || {}, r = [er, K("cp:coreProperties", null, {
		"xmlns:cp": Hr.CORE_PROPS,
		"xmlns:dc": Hr.dc,
		"xmlns:dcterms": Hr.dcterms,
		"xmlns:dcmitype": Hr.dcmitype,
		"xmlns:xsi": Hr.xsi
	})], i = {};
	if (!e && !n.Props) return r.join("");
	e && (e.CreatedDate != null && Do("dcterms:created", typeof e.CreatedDate == "string" ? e.CreatedDate : Rr(e.CreatedDate, n.WTF), { "xsi:type": "dcterms:W3CDTF" }, r, i), e.ModifiedDate != null && Do("dcterms:modified", typeof e.ModifiedDate == "string" ? e.ModifiedDate : Rr(e.ModifiedDate, n.WTF), { "xsi:type": "dcterms:W3CDTF" }, r, i));
	for (var a = 0; a != To.length; ++a) {
		var o = To[a], s = n.Props && n.Props[o[1]] != null ? n.Props[o[1]] : e ? e[o[1]] : null;
		s === !0 ? s = "1" : s === !1 ? s = "0" : typeof s == "number" && (s = String(s)), s != null && Do(o[0], s, null, r, i);
	}
	return r.length > 2 && (r[r.length] = "</cp:coreProperties>", r[1] = r[1].replace("/>", ">")), r.join("");
}
var ko = [
	[
		"Application",
		"Application",
		"string"
	],
	[
		"AppVersion",
		"AppVersion",
		"string"
	],
	[
		"Company",
		"Company",
		"string"
	],
	[
		"DocSecurity",
		"DocSecurity",
		"string"
	],
	[
		"Manager",
		"Manager",
		"string"
	],
	[
		"HyperlinksChanged",
		"HyperlinksChanged",
		"bool"
	],
	[
		"SharedDoc",
		"SharedDoc",
		"bool"
	],
	[
		"LinksUpToDate",
		"LinksUpToDate",
		"bool"
	],
	[
		"ScaleCrop",
		"ScaleCrop",
		"bool"
	],
	[
		"HeadingPairs",
		"HeadingPairs",
		"raw"
	],
	[
		"TitlesOfParts",
		"TitlesOfParts",
		"raw"
	]
], Ao = [
	"Worksheets",
	"SheetNames",
	"NamedRanges",
	"DefinedNames",
	"Chartsheets",
	"ChartNames"
];
function jo(e, t, n, r) {
	var i = [];
	if (typeof e == "string") i = Pr(e, r);
	else for (var a = 0; a < e.length; ++a) i = i.concat(e[a].map(function(e) {
		return { v: e };
	}));
	var o = typeof t == "string" ? Pr(t, r).map(function(e) {
		return e.v;
	}) : t, s = 0, c = 0;
	if (o.length > 0) for (var l = 0; l !== i.length; l += 2) {
		switch (c = +i[l + 1].v, i[l].v) {
			case "Worksheets":
			case "工作表":
			case "Листы":
			case "أوراق العمل":
			case "ワークシート":
			case "גליונות עבודה":
			case "Arbeitsblätter":
			case "Çalışma Sayfaları":
			case "Feuilles de calcul":
			case "Fogli di lavoro":
			case "Folhas de cálculo":
			case "Planilhas":
			case "Regneark":
			case "Hojas de cálculo":
			case "Werkbladen":
				n.Worksheets = c, n.SheetNames = o.slice(s, s + c);
				break;
			case "Named Ranges":
			case "Rangos con nombre":
			case "名前付き一覧":
			case "Benannte Bereiche":
			case "Navngivne områder":
				n.NamedRanges = c, n.DefinedNames = o.slice(s, s + c);
				break;
			case "Charts":
			case "Diagramme": n.Chartsheets = c, n.ChartNames = o.slice(s, s + c);
		}
		s += c;
	}
}
function Mo(e, t, n) {
	var r = {};
	return t ||= {}, e = kr(e), ko.forEach(function(n) {
		var i = (Ln(e, n[0]) || [])[1];
		switch (n[2]) {
			case "string":
				i && (t[n[1]] = dr(i));
				break;
			case "bool":
				t[n[1]] = i === "true";
				break;
			case "raw":
				var a = In(e, n[0]);
				a && a.length > 0 && (r[n[1]] = a[1]);
		}
	}), r.HeadingPairs && r.TitlesOfParts && jo(r.HeadingPairs, r.TitlesOfParts, t, n), t;
}
function No(e) {
	var t = [], n = K;
	return e ||= {}, e.Application = "SheetJS", t[t.length] = er, t[t.length] = K("Properties", null, {
		xmlns: Hr.EXT_PROPS,
		"xmlns:vt": Hr.vt
	}), ko.forEach(function(r) {
		if (e[r[1]] !== void 0) {
			var i;
			switch (r[2]) {
				case "string":
					i = mr(String(e[r[1]]));
					break;
				case "bool": i = e[r[1]] ? "true" : "false";
			}
			i !== void 0 && (t[t.length] = n(r[0], i));
		}
	}), t[t.length] = n("HeadingPairs", n("vt:vector", n("vt:variant", "<vt:lpstr>Worksheets</vt:lpstr>") + n("vt:variant", n("vt:i4", String(e.Worksheets))), {
		size: 2,
		baseType: "variant"
	})), t[t.length] = n("TitlesOfParts", n("vt:vector", e.SheetNames.map(function(e) {
		return "<vt:lpstr>" + mr(e) + "</vt:lpstr>";
	}).join(""), {
		size: e.Worksheets,
		baseType: "lpstr"
	})), t.length > 2 && (t[t.length] = "</Properties>", t[1] = t[1].replace("/>", ">")), t.join("");
}
var Po = /<[^<>]+>[^<]*/g;
function Fo(e, t) {
	var n = {}, r = "", i = e.match(Po);
	if (i) for (var a = 0; a != i.length; ++a) {
		var o = i[a], s = G(o);
		switch (sr(s[0])) {
			case "<?xml": break;
			case "<Properties": break;
			case "<property":
				r = dr(s.name);
				break;
			case "</property>":
				r = null;
				break;
			default: if (o.indexOf("<vt:") === 0) {
				var c = o.split(">"), l = c[0].slice(4), u = c[1];
				switch (l) {
					case "lpstr":
					case "bstr":
					case "lpwstr":
						n[r] = dr(u);
						break;
					case "bool":
						n[r] = wr(u);
						break;
					case "i1":
					case "i2":
					case "i4":
					case "i8":
					case "int":
					case "uint":
						n[r] = parseInt(u, 10);
						break;
					case "r4":
					case "r8":
					case "decimal":
						n[r] = parseFloat(u);
						break;
					case "filetime":
					case "date":
						n[r] = gn(u);
						break;
					case "cy":
					case "error":
						n[r] = dr(u);
						break;
					default:
						if (l.slice(-1) == "/") break;
						t.WTF && typeof console < "u" && console.warn("Unexpected", o, l, c);
				}
			} else if (o.slice(0, 2) !== "</" && t.WTF) throw Error(o);
		}
	}
	return n;
}
function Io(e) {
	var t = [er, K("Properties", null, {
		xmlns: Hr.CUST_PROPS,
		"xmlns:vt": Hr.vt
	})];
	if (!e) return t.join("");
	var n = 1;
	return tn(e).forEach(function(r) {
		++n, t[t.length] = K("property", zr(e[r], !0), {
			fmtid: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
			pid: n,
			name: mr(r)
		});
	}), t.length > 2 && (t[t.length] = "</Properties>", t[1] = t[1].replace("/>", ">")), t.join("");
}
var Lo = {
	Title: "Title",
	Subject: "Subject",
	Author: "Author",
	Keywords: "Keywords",
	Comments: "Description",
	LastAuthor: "LastAuthor",
	RevNumber: "Revision",
	Application: "AppName",
	LastPrinted: "LastPrinted",
	CreatedDate: "Created",
	ModifiedDate: "LastSaved",
	Category: "Category",
	Manager: "Manager",
	Company: "Company",
	AppVersion: "Version",
	ContentStatus: "ContentStatus",
	Identifier: "Identifier",
	Language: "Language"
}, Ro;
function zo(e, t, n) {
	Ro ||= rn(Lo), t = Ro[t] || t, e[t] = n;
}
function Bo(e, t) {
	var n = [];
	return tn(Lo).map(function(e) {
		for (var t = 0; t < To.length; ++t) if (To[t][1] == e) return To[t];
		for (t = 0; t < ko.length; ++t) if (ko[t][1] == e) return ko[t];
		throw e;
	}).forEach(function(r) {
		if (e[r[1]] != null) {
			var i = t && t.Props && t.Props[r[1]] != null ? t.Props[r[1]] : e[r[1]];
			r[2] === "date" && (i = new Date(i).toISOString().replace(/\.\d*Z/, "Z")), typeof i == "number" ? i = String(i) : i === !0 || i === !1 ? i = i ? "1" : "0" : i instanceof Date && (i = new Date(i).toISOString().replace(/\.\d*Z/, "")), n.push(Ir(Lo[r[1]] || r[1], i));
		}
	}), K("DocumentProperties", n.join(""), { xmlns: Wr.o });
}
function Vo(e, t) {
	var n = ["Worksheets", "SheetNames"], r = "CustomDocumentProperties", i = [];
	return e && tn(e).forEach(function(t) {
		if (Object.prototype.hasOwnProperty.call(e, t)) {
			for (var r = 0; r < To.length; ++r) if (t == To[r][1]) return;
			for (r = 0; r < ko.length; ++r) if (t == ko[r][1]) return;
			for (r = 0; r < n.length; ++r) if (t == n[r]) return;
			var a = e[t], o = "string";
			typeof a == "number" ? (o = "float", a = String(a)) : a === !0 || a === !1 ? (o = "boolean", a = a ? "1" : "0") : a = String(a), i.push(K(gr(t), a, { "dt:dt": o }));
		}
	}), t && tn(t).forEach(function(n) {
		if (Object.prototype.hasOwnProperty.call(t, n) && !(e && Object.prototype.hasOwnProperty.call(e, n))) {
			var r = t[n], a = "string";
			typeof r == "number" ? (a = "float", r = String(r)) : r === !0 || r === !1 ? (a = "boolean", r = r ? "1" : "0") : r instanceof Date ? (a = "dateTime.tz", r = r.toISOString()) : r = String(r), i.push(K(gr(n), r, { "dt:dt": a }));
		}
	}), "<" + r + " xmlns=\"" + Wr.o + "\">" + i.join("") + "</" + r + ">";
}
function Ho(e) {
	var t = e.read_shift(4), n = e.read_shift(4);
	return (/* @__PURE__ */ new Date((n / 1e7 * 2 ** 32 + t / 1e7 - 11644473600) * 1e3)).toISOString().replace(/\.000/, "");
}
function Uo(e) {
	var t = (typeof e == "string" ? new Date(Date.parse(e)) : e).getTime() / 1e3 + 11644473600, n = t % 2 ** 32, r = (t - n) / 2 ** 32;
	n *= 1e7, r *= 1e7;
	var i = n / 2 ** 32 | 0;
	i > 0 && (n %= 2 ** 32, r += i);
	var a = q(8);
	return a.write_shift(4, n), a.write_shift(4, r), a;
}
function Wo(e, t, n) {
	var r = e.l, i = e.read_shift(0, "lpstr-cp");
	if (n) for (; e.l - r & 3;) ++e.l;
	return i;
}
function Go(e, t, n) {
	var r = e.read_shift(0, "lpwstr");
	return n && (e.l += 4 - (r.length + 1 & 3) & 3), r;
}
function Ko(e, t, n) {
	return t === 31 ? Go(e) : Wo(e, t, n);
}
function qo(e, t, n) {
	return Ko(e, t, n === !1 ? 0 : 4);
}
function Jo(e, t) {
	if (!t) throw Error("VtUnalignedString must have positive length");
	return Ko(e, t, 0);
}
function Yo(e) {
	for (var t = e.read_shift(4), n = [], r = 0; r != t; ++r) {
		var i = e.l;
		n[r] = e.read_shift(0, "lpwstr").replace(Ie, ""), e.l - i & 2 && (e.l += 2);
	}
	return n;
}
function Xo(e) {
	for (var t = e.read_shift(4), n = [], r = 0; r != t; ++r) n[r] = e.read_shift(0, "lpstr-cp").replace(Ie, "");
	return n;
}
function Zo(e) {
	var t = e.l, n = ns(e, Xa);
	return e[e.l] == 0 && e[e.l + 1] == 0 && e.l - t & 2 && (e.l += 2), [n, ns(e, Ba)];
}
function Qo(e) {
	for (var t = e.read_shift(4), n = [], r = 0; r < t / 2; ++r) n.push(Zo(e));
	return n;
}
function $o(e, t) {
	for (var n = e.read_shift(4), r = {}, i = 0; i != n; ++i) {
		var a = e.read_shift(4), o = e.read_shift(4);
		r[a] = e.read_shift(o, t === 1200 ? "utf16le" : "utf8").replace(Ie, "").replace(Le, "!"), t === 1200 && o % 2 && (e.l += 2);
	}
	return e.l & 3 && (e.l = e.l >> 3 << 2), r;
}
function es(e) {
	var t = e.read_shift(4), n = e.slice(e.l, e.l + t);
	return e.l += t, (t & 3) > 0 && (e.l += 4 - (t & 3) & 3), n;
}
function ts(e) {
	var t = {};
	return t.Size = e.read_shift(4), e.l += t.Size + 3 - (t.Size - 1) % 4, t;
}
function ns(e, t, n) {
	var r = e.read_shift(2), i, a = n || {};
	if (e.l += 2, t !== Ha && r !== t && Za.indexOf(t) === -1 && ((t & 65534) != 4126 || (r & 65534) != 4126)) throw Error("Expected type " + t + " saw " + r);
	switch (t === Ha ? r : t) {
		case 2: return i = e.read_shift(2, "i"), a.raw || (e.l += 2), i;
		case 3: return i = e.read_shift(4, "i"), i;
		case 11: return e.read_shift(4) !== 0;
		case 19: return i = e.read_shift(4), i;
		case 30:
			e.l += 4, val = qo(e, e[e.l - 4]).replace(/(^|[^\u0000])\u0000+$/, "$1");
			break;
		case 31:
			e.l += 4, val = qo(e, e[e.l - 4]).replace(/(^|[^\u0000])\u0000+$/, "$1");
			break;
		case 64: return Ho(e);
		case 65: return es(e);
		case 71: return ts(e);
		case 80: return qo(e, r, !a.raw).replace(Ie, "");
		case 81: return Jo(e, r).replace(Ie, "");
		case 4108: return Qo(e);
		case 4126:
		case 4127: return r == 4127 ? Yo(e) : Xo(e);
		default: throw Error("TypedPropertyValue unrecognized type " + t + " " + r);
	}
}
function rs(e, t) {
	var n = q(4), r = q(4);
	switch (n.write_shift(4, e == 80 ? 31 : e), e) {
		case 3:
			r.write_shift(-4, t);
			break;
		case 5:
			r = q(8), r.write_shift(8, t, "f");
			break;
		case 11:
			r.write_shift(4, +!!t);
			break;
		case 64:
			r = Uo(t);
			break;
		case 31:
		case 80:
			for (r = q(4 + 2 * (t.length + 1) + (t.length % 2 ? 0 : 2)), r.write_shift(4, t.length + 1), r.write_shift(0, t, "dbcs"); r.l != r.length;) r.write_shift(1, 0);
			break;
		default: throw Error("TypedPropertyValue unrecognized type " + e + " " + t);
	}
	return H([n, r]);
}
function is(e, t) {
	var n = e.l, r = e.read_shift(4), i = e.read_shift(4), a = [], o = 0, s = 0, c = -1, l = {};
	for (o = 0; o != i; ++o) {
		var u = e.read_shift(4), d = e.read_shift(4);
		a[o] = [u, d + n];
	}
	a.sort(function(e, t) {
		return e[1] - t[1];
	});
	var f = {};
	for (o = 0; o != i; ++o) {
		if (e.l !== a[o][1]) {
			var p = !0;
			if (o > 0 && t) switch (t[a[o - 1][0]].t) {
				case 2:
					e.l + 2 === a[o][1] && (e.l += 2, p = !1);
					break;
				case 80:
					e.l <= a[o][1] && (e.l = a[o][1], p = !1);
					break;
				case 4108: e.l <= a[o][1] && (e.l = a[o][1], p = !1);
			}
			if ((!t || o == 0) && e.l <= a[o][1] && (p = !1, e.l = a[o][1]), p) throw Error("Read Error: Expected address " + a[o][1] + " at " + e.l + " :" + o);
		}
		if (t) {
			if (a[o][0] == 0 && a.length > o + 1 && a[o][1] == a[o + 1][1]) continue;
			var m = t[a[o][0]];
			if (f[m.n] = ns(e, m.t, { raw: !0 }), m.p === "version" && (f[m.n] = String(f[m.n] >> 16) + "." + ("0000" + String(f[m.n] & 65535)).slice(-4)), m.n == "CodePage") switch (f[m.n]) {
				case 0: f[m.n] = 1252;
				case 874:
				case 932:
				case 936:
				case 949:
				case 950:
				case 1250:
				case 1251:
				case 1253:
				case 1254:
				case 1255:
				case 1256:
				case 1257:
				case 1258:
				case 1e4:
				case 1200:
				case 1201:
				case 1252:
				case 65e3:
				case -536:
				case 65001:
				case -535:
					le(s = f[m.n] >>> 0 & 65535);
					break;
				default: throw Error("Unsupported CodePage: " + f[m.n]);
			}
		} else if (a[o][0] === 1) {
			if (s = f.CodePage = ns(e, za), le(s), c !== -1) {
				var h = e.l;
				e.l = a[c][1], l = $o(e, s), e.l = h;
			}
		} else if (a[o][0] === 0) {
			if (s === 0) {
				c = o, e.l = a[o + 1][1];
				continue;
			}
			l = $o(e, s);
		} else {
			var g = l[a[o][0]], _;
			switch (e[e.l]) {
				case 65:
					e.l += 4, _ = es(e);
					break;
				case 30:
					e.l += 4, _ = qo(e, e[e.l - 4]).replace(/(^|[^\u0000])\u0000+$/, "$1");
					break;
				case 31:
					e.l += 4, _ = qo(e, e[e.l - 4]).replace(/(^|[^\u0000])\u0000+$/, "$1");
					break;
				case 3:
					e.l += 4, _ = e.read_shift(4, "i");
					break;
				case 19:
					e.l += 4, _ = e.read_shift(4);
					break;
				case 5:
					e.l += 4, _ = e.read_shift(8, "f");
					break;
				case 11:
					e.l += 4, _ = ps(e, 4);
					break;
				case 64:
					e.l += 4, _ = gn(Ho(e));
					break;
				default: throw Error("unparsed value: " + e[e.l]);
			}
			f[g] = _;
		}
	}
	return e.l = n + r, f;
}
var as = [
	"CodePage",
	"Thumbnail",
	"_PID_LINKBASE",
	"_PID_HLINKS",
	"SystemIdentifier",
	"FMTID"
];
function os(e) {
	switch (typeof e) {
		case "boolean": return 11;
		case "number": return (e | 0) == e ? 3 : 5;
		case "string": return 31;
		case "object": if (e instanceof Date) return 64;
	}
	return -1;
}
function ss(e, t, n) {
	var r = q(8), i = [], a = [], o = 8, s = 0, c = q(8), l = q(8);
	if (c.write_shift(4, 2), c.write_shift(4, 1200), l.write_shift(4, 1), a.push(c), i.push(l), o += 8 + c.length, !t) {
		l = q(8), l.write_shift(4, 0), i.unshift(l);
		var u = [q(4)];
		for (u[0].write_shift(4, e.length), s = 0; s < e.length; ++s) {
			var d = e[s][0];
			for (c = q(8 + 2 * (d.length + 1) + (d.length % 2 ? 0 : 2)), c.write_shift(4, s + 2), c.write_shift(4, d.length + 1), c.write_shift(0, d, "dbcs"); c.l != c.length;) c.write_shift(1, 0);
			u.push(c);
		}
		c = H(u), a.unshift(c), o += 8 + c.length;
	}
	for (s = 0; s < e.length; ++s) if (!(t && !t[e[s][0]]) && !(as.indexOf(e[s][0]) > -1 || Ao.indexOf(e[s][0]) > -1) && e[s][1] != null) {
		var f = e[s][1], p = 0;
		if (t) {
			p = +t[e[s][0]];
			var m = n[p];
			if (m.p == "version" && typeof f == "string") {
				var h = f.split(".");
				f = (h[0] << 16) + (+h[1] || 0);
			}
			c = rs(m.t, f);
		} else {
			var g = os(f);
			g == -1 && (g = 31, f = String(f)), c = rs(g, f);
		}
		a.push(c), l = q(8), l.write_shift(4, t ? p : 2 + s), i.push(l), o += 8 + c.length;
	}
	var _ = 8 * (a.length + 1);
	for (s = 0; s < a.length; ++s) i[s].write_shift(4, _), _ += a[s].length;
	return r.write_shift(4, o), r.write_shift(4, a.length), H([r].concat(i, a));
}
function cs(e, t, n) {
	var r = e.content;
	if (!r) return {};
	Di(r, 0);
	var i, a, o, s, c = 0;
	r.chk("feff", "Byte Order: "), r.read_shift(2);
	var l = r.read_shift(4), u = r.read_shift(16);
	if (u !== W.utils.consts.HEADER_CLSID && u !== n) throw Error("Bad PropertySet CLSID " + u);
	if (i = r.read_shift(4), i !== 1 && i !== 2) throw Error("Unrecognized #Sets: " + i);
	if (a = r.read_shift(16), s = r.read_shift(4), i === 1 && s !== r.l) throw Error("Length mismatch: " + s + " !== " + r.l);
	i === 2 && (o = r.read_shift(16), c = r.read_shift(4));
	var d = is(r, t), f = { SystemIdentifier: l };
	for (var p in d) f[p] = d[p];
	if (f.FMTID = a, i === 1) return f;
	if (c - r.l == 2 && (r.l += 2), r.l !== c) throw Error("Length mismatch 2: " + r.l + " !== " + c);
	var m;
	try {
		m = is(r, null);
	} catch {}
	for (p in m) f[p] = m[p];
	return f.FMTID = [a, o], f;
}
function ls(e, t, n, r, i, a) {
	var o = q(i ? 68 : 48), s = [o];
	o.write_shift(2, 65534), o.write_shift(2, 0), o.write_shift(4, 842412599), o.write_shift(16, W.utils.consts.HEADER_CLSID, "hex"), o.write_shift(4, i ? 2 : 1), o.write_shift(16, t, "hex"), o.write_shift(4, i ? 68 : 48);
	var c = ss(e, n, r);
	if (s.push(c), i) {
		var l = ss(i, null, null);
		o.write_shift(16, a, "hex"), o.write_shift(4, 68 + c.length), s.push(l);
	}
	return H(s);
}
function us(e, t) {
	return e.read_shift(t), null;
}
function ds(e, t) {
	t ||= q(e);
	for (var n = 0; n < e; ++n) t.write_shift(1, 0);
	return t;
}
function fs(e, t, n) {
	for (var r = [], i = e.l + t; e.l < i;) r.push(n(e, i - e.l));
	if (i !== e.l) throw Error("Slurp error");
	return r;
}
function ps(e, t) {
	return e.read_shift(t) === 1;
}
function ms(e, t) {
	return t ||= q(2), t.write_shift(2, +!!e), t;
}
function hs(e) {
	return e.read_shift(2, "u");
}
function gs(e, t) {
	return t ||= q(2), t.write_shift(2, e), t;
}
function _s(e, t) {
	return fs(e, t, hs);
}
function vs(e) {
	var t = e.read_shift(1);
	return e.read_shift(1) === 1 ? t : t === 1;
}
function ys(e, t, n) {
	return n ||= q(2), n.write_shift(1, t == "e" ? +e : +!!e), n.write_shift(1, +(t == "e")), n;
}
function bs(e, t, n) {
	var r = e.read_shift(n && n.biff >= 12 ? 2 : 1), i = "sbcs-cont", a = R;
	n && n.biff >= 8 && (R = 1200), !n || n.biff == 8 ? e.read_shift(1) && (i = "dbcs-cont") : n.biff == 12 && (i = "wstr"), n.biff >= 2 && n.biff <= 5 && (i = "cpstr");
	var o = r ? e.read_shift(r, i) : "";
	return R = a, o;
}
function xs(e) {
	var t = R;
	R = 1200;
	var n = e.read_shift(2), r = e.read_shift(1), i = r & 4, a = r & 8, o = 1 + (r & 1), s = 0, c, l = {};
	a && (s = e.read_shift(2)), i && (c = e.read_shift(4));
	var u = o == 2 ? "dbcs-cont" : "sbcs-cont", d = n === 0 ? "" : e.read_shift(n, u);
	return a && (e.l += 4 * s), i && (e.l += c), l.t = d, a || (l.raw = "<t>" + l.t + "</t>", l.r = l.t), R = t, l;
}
function Ss(e) {
	var t = e.t || "", n = 1, r = q(3 + (n > 1 ? 2 : 0));
	r.write_shift(2, t.length), r.write_shift(1, (n > 1 ? 8 : 0) | 1), n > 1 && r.write_shift(2, n);
	var i = q(2 * t.length);
	return i.write_shift(2 * t.length, t, "utf16le"), H([r, i]);
}
function Cs(e, t, n) {
	var r;
	if (n) {
		if (n.biff >= 2 && n.biff <= 5) return e.read_shift(t, "cpstr");
		if (n.biff >= 12) return e.read_shift(t, "dbcs-cont");
	}
	return r = e.read_shift(1) === 0 ? e.read_shift(t, "sbcs-cont") : e.read_shift(t, "dbcs-cont"), r;
}
function ws(e, t, n) {
	var r = e.read_shift(n && n.biff == 2 ? 1 : 2);
	return r === 0 ? (e.l++, "") : Cs(e, r, n);
}
function Ts(e, t, n) {
	if (n.biff > 5) return ws(e, t, n);
	var r = e.read_shift(1);
	return r === 0 ? (e.l++, "") : e.read_shift(r, n.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
}
function Es(e, t, n) {
	return n ||= q(3 + 2 * e.length), n.write_shift(2, e.length), n.write_shift(1, 1), n.write_shift(31, e, "utf16le"), n;
}
function Ds(e) {
	var t = e.read_shift(1);
	e.l++;
	var n = e.read_shift(2);
	return e.l += 2, [t, n];
}
function Os(e) {
	var t = e.read_shift(4), n = e.l, r = !1;
	t > 24 && (e.l += t - 24, e.read_shift(16) === "795881f43b1d7f48af2c825dc4852763" && (r = !0), e.l = n);
	var i = e.read_shift((r ? t - 24 : t) >> 1, "utf16le").replace(Ie, "");
	return r && (e.l += 24), i;
}
function ks(e) {
	for (var t = e.read_shift(2), n = ""; t-- > 0;) n += "../";
	var r = e.read_shift(0, "lpstr-ansi");
	if (e.l += 2, e.read_shift(2) != 57005) throw Error("Bad FileMoniker");
	if (e.read_shift(4) === 0) return n + r.replace(/\\/g, "/");
	var i = e.read_shift(4);
	if (e.read_shift(2) != 3) throw Error("Bad FileMoniker");
	var a = e.read_shift(i >> 1, "utf16le").replace(Ie, "");
	return n + a;
}
function As(e, t) {
	var n = e.read_shift(16);
	switch (t -= 16, n) {
		case "e0c9ea79f9bace118c8200aa004ba90b": return Os(e, t);
		case "0303000000000000c000000000000046": return ks(e, t);
		default: throw Error("Unsupported Moniker " + n);
	}
}
function js(e) {
	var t = e.read_shift(4);
	return t > 0 ? e.read_shift(t, "utf16le").replace(Ie, "") : "";
}
function Ms(e, t) {
	t ||= q(6 + e.length * 2), t.write_shift(4, 1 + e.length);
	for (var n = 0; n < e.length; ++n) t.write_shift(2, e.charCodeAt(n));
	return t.write_shift(2, 0), t;
}
function Ns(e, t) {
	var n = e.l + t, r = e.read_shift(4);
	if (r !== 2) throw Error("Unrecognized streamVersion: " + r);
	var i = e.read_shift(2);
	e.l += 2;
	var a, o, s, c, l = "", u, d;
	i & 16 && (a = js(e, n - e.l)), i & 128 && (o = js(e, n - e.l)), (i & 257) == 257 && (s = js(e, n - e.l)), (i & 257) == 1 && (c = As(e, n - e.l)), i & 8 && (l = js(e, n - e.l)), i & 32 && (u = e.read_shift(16)), i & 64 && (d = Ho(e)), e.l = n;
	var f = o || s || c || "";
	f && l && (f += "#" + l), f ||= "#" + l, i & 2 && f.charAt(0) == "/" && f.charAt(1) != "/" && (f = "file://" + f);
	var p = { Target: f };
	return u && (p.guid = u), d && (p.time = d), a && (p.Tooltip = a), p;
}
function Ps(e) {
	var t = q(512), n = 0, r = e.Target;
	r.slice(0, 7) == "file://" && (r = r.slice(7));
	var i = r.indexOf("#"), a = i > -1 ? 31 : 23;
	switch (r.charAt(0)) {
		case "#":
			a = 28;
			break;
		case ".": a &= -3;
	}
	t.write_shift(4, 2), t.write_shift(4, a);
	var o = [
		8,
		6815827,
		6619237,
		4849780,
		83
	];
	for (n = 0; n < o.length; ++n) t.write_shift(4, o[n]);
	if (a == 28) r = r.slice(1), Ms(r, t);
	else if (a & 2) {
		for (o = "e0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), n = 0; n < o.length; ++n) t.write_shift(1, parseInt(o[n], 16));
		var s = i > -1 ? r.slice(0, i) : r;
		for (t.write_shift(4, 2 * (s.length + 1)), n = 0; n < s.length; ++n) t.write_shift(2, s.charCodeAt(n));
		t.write_shift(2, 0), a & 8 && Ms(i > -1 ? r.slice(i + 1) : "", t);
	} else {
		for (o = "03 03 00 00 00 00 00 00 c0 00 00 00 00 00 00 46".split(" "), n = 0; n < o.length; ++n) t.write_shift(1, parseInt(o[n], 16));
		for (var c = 0; r.slice(c * 3, c * 3 + 3) == "../" || r.slice(c * 3, c * 3 + 3) == "..\\";) ++c;
		for (t.write_shift(2, c), t.write_shift(4, r.length - 3 * c + 1), n = 0; n < r.length - 3 * c; ++n) t.write_shift(1, r.charCodeAt(n + 3 * c) & 255);
		for (t.write_shift(1, 0), t.write_shift(2, 65535), t.write_shift(2, 57005), n = 0; n < 6; ++n) t.write_shift(4, 0);
	}
	return t.slice(0, t.l);
}
function Fs(e) {
	return [
		e.read_shift(1),
		e.read_shift(1),
		e.read_shift(1),
		e.read_shift(1)
	];
}
function Is(e, t) {
	var n = Fs(e, t);
	return n[3] = 0, n;
}
function Ls(e, t, n) {
	var r = {
		r: e.read_shift(2),
		c: e.read_shift(2),
		ixfe: 0
	};
	return n && n.biff == 2 || t == 7 ? (r.ixfe = e.read_shift(1) & 63, e.l += 2) : r.ixfe = e.read_shift(2), r;
}
function Rs(e, t, n, r) {
	return r ||= q(6), r.write_shift(2, e), r.write_shift(2, t), r.write_shift(2, n || 0), r;
}
function zs(e) {
	var t = e.read_shift(2), n = e.read_shift(2);
	return e.l += 8, {
		type: t,
		flags: n
	};
}
function Bs(e, t, n) {
	return t === 0 ? "" : Ts(e, t, n);
}
function Vs(e, t, n) {
	var r = n.biff > 8 ? 4 : 2;
	return [
		e.read_shift(r),
		e.read_shift(r, "i"),
		e.read_shift(r, "i")
	];
}
function Hs(e) {
	return [e.read_shift(2), wa(e)];
}
function Us(e, t, n) {
	e.l += 4, t -= 4;
	var r = e.l + t, i = bs(e, t, n), a = e.read_shift(2);
	if (r -= e.l, a !== r) throw Error("Malformed AddinUdf: padding = " + r + " != " + a);
	return e.l += a, i;
}
function Ws(e) {
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(2), i = e.read_shift(2);
	return {
		s: {
			c: r,
			r: t
		},
		e: {
			c: i,
			r: n
		}
	};
}
function Gs(e, t) {
	return t ||= q(8), t.write_shift(2, e.s.r), t.write_shift(2, e.e.r), t.write_shift(2, e.s.c), t.write_shift(2, e.e.c), t;
}
function Ks(e) {
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(1), i = e.read_shift(1);
	return {
		s: {
			c: r,
			r: t
		},
		e: {
			c: i,
			r: n
		}
	};
}
var qs = Ks;
function Js(e) {
	e.l += 4;
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(2);
	return e.l += 12, [
		n,
		t,
		r
	];
}
function Ys(e) {
	var t = {};
	return e.l += 4, e.l += 16, t.fSharedNote = e.read_shift(2), e.l += 4, t;
}
function Xs(e) {
	return e.l += 4, e.cf = e.read_shift(2), {};
}
function Zs(e) {
	e.l += 2, e.l += e.read_shift(2);
}
var Qs = {
	0: Zs,
	4: Zs,
	5: Zs,
	6: Zs,
	7: Xs,
	8: Zs,
	9: Zs,
	10: Zs,
	11: Zs,
	12: Zs,
	13: Ys,
	14: Zs,
	15: Zs,
	16: Zs,
	17: Zs,
	18: Zs,
	19: Zs,
	20: Zs,
	21: Js
};
function $s(e, t) {
	for (var n = e.l + t, r = []; e.l < n;) {
		var i = e.read_shift(2);
		e.l -= 2;
		try {
			r[i] = Qs[i](e, n - e.l);
		} catch {
			return e.l = n, r;
		}
	}
	return e.l != n && (e.l = n), r;
}
function ec(e, t) {
	var n = {
		BIFFVer: 0,
		dt: 0
	};
	switch (n.BIFFVer = e.read_shift(2), t -= 2, t >= 2 && (n.dt = e.read_shift(2), e.l -= 2), n.BIFFVer) {
		case 1536:
		case 1280:
		case 1024:
		case 768:
		case 512:
		case 2:
		case 7: break;
		default: if (t > 6) throw Error("Unexpected BIFF Ver " + n.BIFFVer);
	}
	return e.read_shift(t), n;
}
function tc(e, t, n) {
	var r = 1536, i = 16;
	switch (n.bookType) {
		case "biff8": break;
		case "biff5":
			r = 1280, i = 8;
			break;
		case "biff4":
			r = 4, i = 6;
			break;
		case "biff3":
			r = 3, i = 6;
			break;
		case "biff2":
			r = 2, i = 4;
			break;
		case "xla": break;
		default: throw Error("unsupported BIFF version");
	}
	var a = q(i);
	return a.write_shift(2, r), a.write_shift(2, t), i > 4 && a.write_shift(2, 29282), i > 6 && a.write_shift(2, 1997), i > 8 && (a.write_shift(2, 49161), a.write_shift(2, 1), a.write_shift(2, 1798), a.write_shift(2, 0)), a;
}
function nc(e, t) {
	return t === 0 || e.read_shift(2), 1200;
}
function rc(e, t, n) {
	if (n.enc) return e.l += t, "";
	var r = e.l, i = Ts(e, 0, n);
	return e.read_shift(t + r - e.l), i;
}
function ic(e, t) {
	var n = !t || t.biff == 8, r = q(n ? 112 : 54);
	for (r.write_shift(t.biff == 8 ? 2 : 1, 7), n && r.write_shift(1, 0), r.write_shift(4, 859007059), r.write_shift(4, 5458548 | (n ? 0 : 536870912)); r.l < r.length;) r.write_shift(1, n ? 0 : 32);
	return r;
}
function ac(e, t, n) {
	var r = n && n.biff == 8 || t == 2 ? e.read_shift(2) : (e.l += t, 0);
	return {
		fDialog: r & 16,
		fBelow: r & 64,
		fRight: r & 128
	};
}
function oc(e, t, n) {
	var r = "";
	if (n.biff == 4) return r = bs(e, 0, n), r.length === 0 && (r = "Sheet1"), { name: r };
	var i = e.read_shift(4), a = e.read_shift(1) & 3, o = e.read_shift(1);
	switch (o) {
		case 0:
			o = "Worksheet";
			break;
		case 1:
			o = "Macrosheet";
			break;
		case 2:
			o = "Chartsheet";
			break;
		case 6: o = "VBAModule";
	}
	return r = bs(e, 0, n), r.length === 0 && (r = "Sheet1"), {
		pos: i,
		hs: a,
		dt: o,
		name: r
	};
}
function sc(e, t) {
	var n = !t || t.biff >= 8 ? 2 : 1, r = q(8 + n * e.name.length);
	r.write_shift(4, e.pos), r.write_shift(1, e.hs || 0), r.write_shift(1, e.dt), r.write_shift(1, e.name.length), t.biff >= 8 && r.write_shift(1, 1), r.write_shift(n * e.name.length, e.name, t.biff < 8 ? "sbcs" : "utf16le");
	var i = r.slice(0, r.l);
	return i.l = r.l, i;
}
function cc(e, t) {
	for (var n = e.l + t, r = e.read_shift(4), i = e.read_shift(4), a = [], o = 0; o != i && e.l < n; ++o) a.push(xs(e));
	return a.Count = r, a.Unique = i, a;
}
function lc(e, t) {
	var n = q(8);
	n.write_shift(4, e.Count), n.write_shift(4, e.Unique);
	for (var r = [], i = 0; i < e.length; ++i) r[i] = Ss(e[i], t);
	var a = H([n].concat(r));
	return a.parts = [n.length].concat(r.map(function(e) {
		return e.length;
	})), a;
}
function uc(e, t) {
	var n = {};
	return n.dsst = e.read_shift(2), e.l += t - 2, n;
}
function dc(e) {
	var t = {};
	t.r = e.read_shift(2), t.c = e.read_shift(2), t.cnt = e.read_shift(2) - t.c;
	var n = e.read_shift(2);
	e.l += 4;
	var r = e.read_shift(1);
	return e.l += 3, r & 7 && (t.level = r & 7), r & 32 && (t.hidden = !0), r & 64 && (t.hpt = n / 20), t;
}
function fc(e) {
	var t = zs(e);
	if (t.type != 2211) throw Error("Invalid Future Record " + t.type);
	return e.read_shift(4) !== 0;
}
function pc(e) {
	return e.read_shift(2), e.read_shift(4);
}
function mc(e, t, n) {
	var r = 0;
	n && n.biff == 2 || (r = e.read_shift(2));
	var i = e.read_shift(2);
	return n && n.biff == 2 && (r = 1 - (i >> 15), i &= 32767), [{
		Unsynced: r & 1,
		DyZero: (r & 2) >> 1,
		ExAsc: (r & 4) >> 2,
		ExDsc: (r & 8) >> 3
	}, i];
}
function hc(e) {
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(2), i = e.read_shift(2), a = e.read_shift(2), o = e.read_shift(2), s = e.read_shift(2), c = e.read_shift(2), l = e.read_shift(2);
	return {
		Pos: [t, n],
		Dim: [r, i],
		Flags: a,
		CurTab: o,
		FirstTab: s,
		Selected: c,
		TabRatio: l
	};
}
function gc() {
	var e = q(18);
	return e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 29280), e.write_shift(2, 17600), e.write_shift(2, 56), e.write_shift(2, 0), e.write_shift(2, 0), e.write_shift(2, 1), e.write_shift(2, 500), e;
}
function _c(e, t, n) {
	return n && n.biff >= 2 && n.biff < 5 ? {} : { RTL: e.read_shift(2) & 64 };
}
function vc(e) {
	var t = q(18), n = 1718;
	return e && e.RTL && (n |= 64), t.write_shift(2, n), t.write_shift(4, 0), t.write_shift(4, 64), t.write_shift(4, 0), t.write_shift(4, 0), t;
}
function yc() {}
function bc(e, t, n) {
	var r = {
		dyHeight: e.read_shift(2),
		fl: e.read_shift(2)
	};
	switch (n && n.biff || 8) {
		case 2: break;
		case 3:
		case 4:
			e.l += 2;
			break;
		default: e.l += 10;
	}
	return r.name = bs(e, 0, n), r;
}
function xc(e, t) {
	var n = e.name || "Arial", r = t && t.biff == 5, i = q(r ? 15 + n.length : 16 + 2 * n.length);
	return i.write_shift(2, (e.sz || 12) * 20), i.write_shift(4, 0), i.write_shift(2, 400), i.write_shift(4, 0), i.write_shift(2, 0), i.write_shift(1, n.length), r || i.write_shift(1, 1), i.write_shift((r ? 1 : 2) * n.length, n, r ? "sbcs" : "utf16le"), i;
}
function Sc(e, t, n) {
	var r = Ls(e, t, n);
	return r.isst = e.read_shift(4), r;
}
function Cc(e, t, n, r) {
	var i = q(10);
	return Rs(e, t, r, i), i.write_shift(4, n), i;
}
function wc(e, t, n) {
	n.biffguess && n.biff == 2 && (n.biff = 5);
	var r = e.l + t, i = Ls(e, t, n);
	return i.val = ws(e, r - e.l, n), i;
}
function Tc(e, t, n, r, i) {
	var a = !i || i.biff == 8, o = q(8 + +a + (1 + a) * n.length);
	return Rs(e, t, r, o), o.write_shift(2, n.length), a && o.write_shift(1, 1), o.write_shift((1 + a) * n.length, n, a ? "utf16le" : "sbcs"), o;
}
function Ec(e, t, n) {
	return [e.read_shift(2), Ts(e, 0, n)];
}
function Dc(e, t, n, r) {
	var i = n && n.biff == 5;
	r ||= q(i ? 3 + t.length : 5 + 2 * t.length), r.write_shift(2, e), r.write_shift(i ? 1 : 2, t.length), i || r.write_shift(1, 1), r.write_shift((i ? 1 : 2) * t.length, t, i ? "sbcs" : "utf16le");
	var a = r.length > r.l ? r.slice(0, r.l) : r;
	return a.l ??= a.length, a;
}
var Oc = Ts;
function kc(e) {
	var t = q(1 + e.length);
	return t.write_shift(1, e.length), t.write_shift(e.length, e, "sbcs"), t;
}
function Ac(e) {
	var t = q(3 + e.length);
	return t.l += 2, t.write_shift(1, e.length), t.write_shift(e.length, e, "sbcs"), t;
}
function jc(e, t, n) {
	var r = e.l + t, i = n.biff == 8 || !n.biff ? 4 : 2, a = e.read_shift(i), o = e.read_shift(i), s = e.read_shift(2), c = e.read_shift(2);
	return e.l = r, {
		s: {
			r: a,
			c: s
		},
		e: {
			r: o,
			c
		}
	};
}
function Mc(e, t) {
	var n = t.biff == 8 || !t.biff ? 4 : 2, r = q(2 * n + 6);
	return r.write_shift(n, e.s.r), r.write_shift(n, e.e.r + 1), r.write_shift(2, e.s.c), r.write_shift(2, e.e.c + 1), r.write_shift(2, 0), r;
}
function Nc(e) {
	var t = e.read_shift(2), n = e.read_shift(2), r = Hs(e);
	return {
		r: t,
		c: n,
		ixfe: r[0],
		rknum: r[1]
	};
}
function Pc(e, t) {
	for (var n = e.l + t - 2, r = e.read_shift(2), i = e.read_shift(2), a = []; e.l < n;) a.push(Hs(e));
	if (e.l !== n) throw Error("MulRK read error");
	var o = e.read_shift(2);
	if (a.length != o - i + 1) throw Error("MulRK length mismatch");
	return {
		r,
		c: i,
		C: o,
		rkrec: a
	};
}
function Fc(e, t) {
	for (var n = e.l + t - 2, r = e.read_shift(2), i = e.read_shift(2), a = []; e.l < n;) a.push(e.read_shift(2));
	if (e.l !== n) throw Error("MulBlank read error");
	var o = e.read_shift(2);
	if (a.length != o - i + 1) throw Error("MulBlank length mismatch");
	return {
		r,
		c: i,
		C: o,
		ixfe: a
	};
}
function Ic(e, t, n, r) {
	var i = {}, a = e.read_shift(4), o = e.read_shift(4), s = e.read_shift(4), c = e.read_shift(2);
	return i.patternType = to[s >> 26], r.cellStyles ? (i.alc = a & 7, i.fWrap = a >> 3 & 1, i.alcV = a >> 4 & 7, i.fJustLast = a >> 7 & 1, i.trot = a >> 8 & 255, i.cIndent = a >> 16 & 15, i.fShrinkToFit = a >> 20 & 1, i.iReadOrder = a >> 22 & 2, i.fAtrNum = a >> 26 & 1, i.fAtrFnt = a >> 27 & 1, i.fAtrAlc = a >> 28 & 1, i.fAtrBdr = a >> 29 & 1, i.fAtrPat = a >> 30 & 1, i.fAtrProt = a >> 31 & 1, i.dgLeft = o & 15, i.dgRight = o >> 4 & 15, i.dgTop = o >> 8 & 15, i.dgBottom = o >> 12 & 15, i.icvLeft = o >> 16 & 127, i.icvRight = o >> 23 & 127, i.grbitDiag = o >> 30 & 3, i.icvTop = s & 127, i.icvBottom = s >> 7 & 127, i.icvDiag = s >> 14 & 127, i.dgDiag = s >> 21 & 15, i.icvFore = c & 127, i.icvBack = c >> 7 & 127, i.fsxButton = c >> 14 & 1, i) : i;
}
function Lc(e, t, n) {
	var r = {};
	return r.ifnt = e.read_shift(2), r.numFmtId = e.read_shift(2), r.flags = e.read_shift(2), r.fStyle = r.flags >> 2 & 1, t -= 6, r.data = Ic(e, t, r.fStyle, n), r;
}
function Rc(e, t, n, r) {
	var i = n && n.biff == 5;
	r ||= q(i ? 16 : 20), r.write_shift(2, 0), e.style ? (r.write_shift(2, e.numFmtId || 0), r.write_shift(2, 65524)) : (r.write_shift(2, e.numFmtId || 0), r.write_shift(2, t << 4));
	var a = 0;
	return e.numFmtId > 0 && i && (a |= 1024), r.write_shift(4, a), r.write_shift(4, 0), i || r.write_shift(4, 0), r.write_shift(2, 0), r;
}
function zc(e) {
	var t = {};
	return t.ifnt = e.read_shift(1), e.l++, t.flags = e.read_shift(1), t.numFmtId = t.flags & 63, t.flags >>= 6, t.fStyle = 0, t.data = {}, t;
}
function Bc(e) {
	var t = q(4);
	return t.l += 2, t.write_shift(1, e.numFmtId), t.l++, t;
}
function Vc(e) {
	var t = q(12);
	return t.l++, t.write_shift(1, e.numFmtId), t.l += 10, t;
}
var Hc = Vc;
function Uc(e) {
	var t = {};
	return t.ifnt = e.read_shift(1), t.numFmtId = e.read_shift(1), t.flags = e.read_shift(2), t.fStyle = t.flags >> 2 & 1, t.data = {}, t;
}
function Wc(e) {
	var t = {};
	return t.ifnt = e.read_shift(1), t.numFmtId = e.read_shift(1), t.flags = e.read_shift(2), t.fStyle = t.flags >> 2 & 1, t.data = {}, t;
}
function Gc(e) {
	e.l += 4;
	var t = [e.read_shift(2), e.read_shift(2)];
	if (t[0] !== 0 && t[0]--, t[1] !== 0 && t[1]--, t[0] > 7 || t[1] > 7) throw Error("Bad Gutters: " + t.join("|"));
	return t;
}
function Kc(e) {
	var t = q(8);
	return t.write_shift(4, 0), t.write_shift(2, e[0] ? e[0] + 1 : 0), t.write_shift(2, e[1] ? e[1] + 1 : 0), t;
}
function qc(e, t, n) {
	var r = Ls(e, 6, n), i = vs(e, 2);
	return r.val = i, r.t = i === !0 || i === !1 ? "b" : "e", r;
}
function Jc(e, t, n, r, i, a) {
	var o = q(8);
	return Rs(e, t, r, o), ys(n, a, o), o;
}
function Yc(e, t, n) {
	n.biffguess && n.biff == 2 && (n.biff = 5);
	var r = Ls(e, 6, n);
	return r.val = Aa(e, 8), r;
}
function Xc(e, t, n, r) {
	var i = q(14);
	return Rs(e, t, r, i), ja(n, i), i;
}
var Zc = Bs;
function Qc(e, t, n) {
	var r = e.l + t, i = e.read_shift(2), a = e.read_shift(2);
	if (n.sbcch = a, a == 1025 || a == 14849) return [a, i];
	if (a < 1 || a > 255) throw Error("Unexpected SupBook type: " + a);
	for (var o = Cs(e, a), s = []; r > e.l;) s.push(ws(e));
	return [
		a,
		i,
		o,
		s
	];
}
function $c(e, t, n) {
	var r = e.read_shift(2), i, a = {
		fBuiltIn: r & 1,
		fWantAdvise: r >>> 1 & 1,
		fWantPict: r >>> 2 & 1,
		fOle: r >>> 3 & 1,
		fOleLink: r >>> 4 & 1,
		cf: r >>> 5 & 1023,
		fIcon: r >>> 15 & 1
	};
	return n.sbcch === 14849 && (i = Us(e, t - 2, n)), a.body = i || e.read_shift(t - 2), typeof i == "string" && (a.Name = i), a;
}
function el(e, t, n) {
	var r = e.l + t, i = e.read_shift(2), a = e.read_shift(1), o = e.read_shift(1), s = e.read_shift(n && n.biff == 2 ? 1 : 2), c = 0;
	(!n || n.biff >= 5) && (n.biff != 5 && (e.l += 2), c = e.read_shift(2), n.biff == 5 && (e.l += 2), e.l += 4);
	var l = Cs(e, o, n);
	i & 32 && (l = oo[l.charCodeAt(0)]);
	var u = r - e.l;
	n && n.biff == 2 && --u;
	var d = r == e.l || s === 0 || !(u > 0) ? [] : Am(e, u, n, s);
	return {
		chKey: a,
		Name: l,
		itab: c,
		rgce: d
	};
}
function tl(e, t, n) {
	if (n.biff < 8 || !(n.biff > 8) && t == e[e.l] + +(e[e.l + 1] == 3) + 1) return nl(e, t, n);
	for (var r = [], i = e.l + t, a = e.read_shift(n.biff > 8 ? 4 : 2); a-- !== 0;) r.push(Vs(e, n.biff > 8 ? 12 : 6, n));
	if (e.l != i) throw Error("Bad ExternSheet: " + e.l + " != " + i);
	return r;
}
function nl(e, t, n) {
	e[e.l + 1] == 3 && e[e.l]++;
	var r = bs(e, t, n);
	return r.charCodeAt(0) == 3 ? r.slice(1) : r;
}
function rl(e, t, n) {
	if (n.biff < 8) {
		e.l += t;
		return;
	}
	var r = e.read_shift(2), i = e.read_shift(2);
	return [Cs(e, r, n), Cs(e, i, n)];
}
function il(e, t, n) {
	var r = Ks(e, 6);
	e.l++;
	var i = e.read_shift(1);
	return t -= 8, [
		jm(e, t, n),
		i,
		r
	];
}
function al(e, t, n) {
	var r = qs(e, 6);
	switch (n.biff) {
		case 2:
			e.l++, t -= 7;
			break;
		case 3:
		case 4:
			e.l += 2, t -= 8;
			break;
		default: e.l += 6, t -= 12;
	}
	return [r, Om(e, t, n, r)];
}
function ol(e) {
	return [
		e.read_shift(4) !== 0,
		e.read_shift(4) !== 0,
		e.read_shift(4)
	];
}
function sl(e, t, n) {
	var r = e.read_shift(2), i = e.read_shift(2), a = e.read_shift(2), o = e.read_shift(2), s = Ts(e, 0, n);
	return [
		{
			r,
			c: i
		},
		s,
		o,
		a
	];
}
function cl(e, t, n) {
	if (n && n.biff < 8) {
		var r = e.read_shift(2), i = e.read_shift(2);
		if (r == 65535 || r == -1) return;
		var a = e.read_shift(2), o = e.read_shift(Math.min(a, 2048), "cpstr");
		return [{
			r,
			c: i
		}, o];
	}
	return sl(e, t, n);
}
function ll(e, t, n, r) {
	var i = q(6 + (r || e.length));
	return i.write_shift(2, t), i.write_shift(2, n), i.write_shift(2, r || e.length), i.write_shift(e.length, e, "sbcs"), i;
}
function ul(e, t) {
	for (var n = [], r = e.read_shift(2); r--;) n.push(Ws(e, t));
	return n;
}
function dl(e) {
	var t = q(2 + e.length * 8);
	t.write_shift(2, e.length);
	for (var n = 0; n < e.length; ++n) Gs(e[n], t);
	return t;
}
function fl(e, t, n) {
	if (n && n.biff < 8) return ml(e, t, n);
	var r = Js(e, 22);
	return {
		cmo: r,
		ft: $s(e, t - 22, r[1])
	};
}
var pl = { 8: function(e, t) {
	var n = e.l + t;
	e.l += 10;
	var r = e.read_shift(2);
	e.l += 4, e.l += 2, e.l += 2, e.l += 2, e.l += 4;
	var i = e.read_shift(1);
	return e.l += i, e.l = n, { fmt: r };
} };
function ml(e, t, n) {
	e.l += 4;
	var r = e.read_shift(2), i = e.read_shift(2), a = e.read_shift(2);
	e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 6, t -= 36;
	var o = [];
	return o.push((pl[r] || Oi)(e, t, n)), {
		cmo: [
			i,
			r,
			a
		],
		ft: o
	};
}
function hl(e, t, n) {
	var r = e.l, i = "";
	try {
		e.l += 4;
		var a = (n.lastobj || { cmo: [0, 0] }).cmo[1];
		[
			0,
			5,
			7,
			11,
			12,
			14
		].indexOf(a) == -1 ? e.l += 6 : Ds(e, 6, n);
		var o = e.read_shift(2);
		e.read_shift(2), hs(e, 2);
		var s = e.read_shift(2);
		e.l += s;
		for (var c = 1; c < e.lens.length - 1; ++c) {
			if (e.l - r != e.lens[c]) throw Error("TxO: bad continue record");
			var l = e[e.l], u = Cs(e, e.lens[c + 1] - e.lens[c] - 1);
			if (i += u, i.length >= (l ? o : 2 * o)) break;
		}
		if (i.length !== o && i.length !== o * 2) throw Error("cchText: " + o + " != " + i.length);
		return e.l = r + t, { t: i };
	} catch {
		return e.l = r + t, { t: i };
	}
}
function gl(e, t) {
	var n = Ws(e, 8);
	return e.l += 16, [n, Ns(e, t - 24)];
}
function _l(e) {
	var t = q(24), n = Wi(e[0]);
	t.write_shift(2, n.r), t.write_shift(2, n.r), t.write_shift(2, n.c), t.write_shift(2, n.c);
	for (var r = "d0 c9 ea 79 f9 ba ce 11 8c 82 00 aa 00 4b a9 0b".split(" "), i = 0; i < 16; ++i) t.write_shift(1, parseInt(r[i], 16));
	return H([t, Ps(e[1])]);
}
function vl(e, t) {
	e.read_shift(2);
	var n = Ws(e, 8), r = e.read_shift((t - 10) / 2, "dbcs-cont");
	return r = r.replace(Ie, ""), [n, r];
}
function yl(e) {
	var t = e[1].Tooltip, n = q(10 + 2 * (t.length + 1));
	n.write_shift(2, 2048);
	var r = Wi(e[0]);
	n.write_shift(2, r.r), n.write_shift(2, r.r), n.write_shift(2, r.c), n.write_shift(2, r.c);
	for (var i = 0; i < t.length; ++i) n.write_shift(2, t.charCodeAt(i));
	return n.write_shift(2, 0), n;
}
function bl(e) {
	var t = [0, 0], n = e.read_shift(2);
	return t[0] = eo[n] || n, n = e.read_shift(2), t[1] = eo[n] || n, t;
}
function xl(e) {
	return e ||= q(4), e.write_shift(2, 1), e.write_shift(2, 1), e;
}
function Sl(e) {
	for (var t = e.read_shift(2), n = []; t-- > 0;) n.push(Is(e, 8));
	return n;
}
function Cl(e) {
	for (var t = e.read_shift(2), n = []; t-- > 0;) n.push(Is(e, 8));
	return n;
}
function wl(e) {
	e.l += 2;
	var t = {
		cxfs: 0,
		crc: 0
	};
	return t.cxfs = e.read_shift(2), t.crc = e.read_shift(4), t;
}
function Tl(e, t, n) {
	if (!n.cellStyles) return Oi(e, t);
	var r = n && n.biff >= 12 ? 4 : 2, i = e.read_shift(r), a = e.read_shift(r), o = e.read_shift(r), s = e.read_shift(r), c = e.read_shift(2);
	r == 2 && (e.l += 2);
	var l = {
		s: i,
		e: a,
		w: o,
		ixfe: s,
		flags: c
	};
	return (n.biff >= 5 || !n.biff) && (l.level = c >> 8 & 7), l;
}
function El(e, t) {
	var n = q(12);
	n.write_shift(2, t), n.write_shift(2, t), n.write_shift(2, e.width * 256), n.write_shift(2, 0);
	var r = 0;
	return e.hidden && (r |= 1), n.write_shift(1, r), r = e.level || 0, n.write_shift(1, r), n.write_shift(2, 0), n;
}
function Dl(e, t) {
	var n = {};
	return t < 32 ? n : (e.l += 16, n.header = Aa(e, 8), n.footer = Aa(e, 8), e.l += 2, n);
}
function Ol(e, t, n) {
	var r = { area: !1 };
	if (n.biff != 5) return e.l += t, r;
	var i = e.read_shift(1);
	return e.l += 3, i & 16 && (r.area = !0), r;
}
function kl(e) {
	for (var t = q(2 * e), n = 0; n < e; ++n) t.write_shift(2, n + 1);
	return t;
}
var Al = Ls, jl = _s, Ml = ws;
function Nl(e) {
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(4), i = {
		fmt: t,
		env: n,
		len: r,
		data: e.slice(e.l, e.l + r)
	};
	return e.l += r, i;
}
function Pl(e, t, n, r, i) {
	return e ||= q(7), e.write_shift(2, t), e.write_shift(2, n), e.write_shift(1, r || 0), e.write_shift(1, i || 0), e.write_shift(1, 0), e;
}
function Fl(e, t, n) {
	n.biffguess && n.biff == 5 && (n.biff = 2);
	var r = Ls(e, 7, n), i = Ts(e, t - 7, n);
	return r.t = "str", r.val = i, r;
}
function Il(e, t, n) {
	var r = Ls(e, 7, n), i = Aa(e, 8);
	return r.t = "n", r.val = i, r;
}
function Ll(e, t, n, r, i) {
	var a = q(15);
	return Pl(a, e, t, r || 0, i || 0), a.write_shift(8, n, "f"), a;
}
function Rl(e, t, n) {
	var r = Ls(e, 7, n), i = e.read_shift(2);
	return r.t = "n", r.val = i, r;
}
function zl(e, t, n, r, i) {
	var a = q(9);
	return Pl(a, e, t, r || 0, i || 0), a.write_shift(2, n), a;
}
function Bl(e) {
	var t = e.read_shift(1);
	return t === 0 ? (e.l++, "") : e.read_shift(t, "sbcs-cont");
}
function Vl(e, t, n) {
	var r = e.l + 7, i = Ls(e, 6, n);
	e.l = r;
	var a = vs(e, 2);
	return i.val = a, i.t = a === !0 || a === !1 ? "b" : "e", i;
}
function Hl(e, t) {
	e.l += 6, e.l += 2, e.l += 1, e.l += 3, e.l += 1, e.l += t - 13;
}
function Ul(e, t, n) {
	var r = e.l + t, i = Ls(e, 6, n), a = Cs(e, e.read_shift(2), n);
	return e.l = r, i.t = "str", i.val = a, i;
}
function Wl(e) {
	var t = e.read_shift(4), n = e.read_shift(1), r = e.read_shift(n, "sbcs");
	return r.length === 0 && (r = "Sheet1"), {
		flags: t,
		name: r
	};
}
var Gl = [
	2,
	3,
	48,
	49,
	131,
	139,
	140,
	245
], Kl = /*#__PURE__*/ (function() {
	var e = {
		1: 437,
		2: 850,
		3: 1252,
		4: 1e4,
		100: 852,
		101: 866,
		102: 865,
		103: 861,
		104: 895,
		105: 620,
		106: 737,
		107: 857,
		120: 950,
		121: 949,
		122: 936,
		123: 932,
		124: 874,
		125: 1255,
		126: 1256,
		150: 10007,
		151: 10029,
		152: 10006,
		200: 1250,
		201: 1251,
		202: 1254,
		203: 1253,
		0: 20127,
		8: 865,
		9: 437,
		10: 850,
		11: 437,
		13: 437,
		14: 850,
		15: 437,
		16: 850,
		17: 437,
		18: 850,
		19: 932,
		20: 850,
		21: 437,
		22: 850,
		23: 865,
		24: 437,
		25: 437,
		26: 850,
		27: 437,
		28: 863,
		29: 850,
		31: 852,
		34: 852,
		35: 852,
		36: 860,
		37: 850,
		38: 866,
		55: 850,
		64: 852,
		77: 936,
		78: 949,
		79: 950,
		80: 874,
		87: 1252,
		88: 1252,
		89: 1252,
		108: 863,
		134: 737,
		135: 852,
		136: 857,
		204: 1257,
		255: 16969
	}, t = rn({
		1: 437,
		2: 850,
		3: 1252,
		4: 1e4,
		100: 852,
		101: 866,
		102: 865,
		103: 861,
		104: 895,
		105: 620,
		106: 737,
		107: 857,
		120: 950,
		121: 949,
		122: 936,
		123: 932,
		124: 874,
		125: 1255,
		126: 1256,
		150: 10007,
		151: 10029,
		152: 10006,
		200: 1250,
		201: 1251,
		202: 1254,
		203: 1253,
		0: 20127
	});
	function n(t, n) {
		var r = [], i = Oe(1);
		switch (n.type) {
			case "base64":
				i = Ae(Te(t));
				break;
			case "binary":
				i = Ae(t);
				break;
			case "buffer":
			case "array": i = t;
		}
		Di(i, 0);
		var a = i.read_shift(1), o = !!(a & 136), s = !1, c = !1;
		switch (a) {
			case 2: break;
			case 3: break;
			case 48:
				s = !0, o = !0;
				break;
			case 49:
				s = !0, o = !0;
				break;
			case 131: break;
			case 139: break;
			case 140:
				c = !0;
				break;
			case 245: break;
			default: throw Error("DBF Unsupported Version: " + a.toString(16));
		}
		var l = 0, u = 521;
		a == 2 && (l = i.read_shift(2)), i.l += 3, a != 2 && (l = i.read_shift(4)), l > 1048576 && (l = 1e6), a != 2 && (u = i.read_shift(2));
		var d = i.read_shift(2), f = n.codepage || 1252;
		a != 2 && (i.l += 16, i.read_shift(1), i[i.l] !== 0 && (f = e[i[i.l]]), i.l += 1, i.l += 2), c && (i.l += 36);
		for (var p = [], m = {}, h = Math.min(i.length, a == 2 ? 521 : u - 10 - (s ? 264 : 0)), g = c ? 32 : 11; i.l < h && i[i.l] != 13;) switch (m = {}, m.name = (z === void 0 ? Me(i.slice(i.l, i.l + g)) : z.utils.decode(f, i.slice(i.l, i.l + g))).replace(/[\u0000\r\n][\S\s]*$/g, ""), i.l += g, m.type = String.fromCharCode(i.read_shift(1)), a != 2 && !c && (m.offset = i.read_shift(4)), m.len = i.read_shift(1), a == 2 && (m.offset = i.read_shift(2)), m.dec = i.read_shift(1), m.name.length && p.push(m), a != 2 && (i.l += c ? 13 : 14), m.type) {
			case "B":
				(!s || m.len != 8) && n.WTF && console.log("Skipping " + m.name + ":" + m.type);
				break;
			case "G":
			case "P":
				n.WTF && console.log("Skipping " + m.name + ":" + m.type);
				break;
			case "+":
			case "0":
			case "@":
			case "C":
			case "D":
			case "F":
			case "I":
			case "L":
			case "M":
			case "N":
			case "O":
			case "T":
			case "Y": break;
			default: throw Error("Unknown Field Type: " + m.type);
		}
		if (i[i.l] !== 13 && (i.l = u - 1), i.read_shift(1) !== 13) throw Error("DBF Terminator not found " + i.l + " " + i[i.l]);
		i.l = u;
		var _ = 0, v = 0;
		for (r[0] = [], v = 0; v != p.length; ++v) r[0][v] = p[v].name;
		for (; l-- > 0;) {
			if (i[i.l] === 42) {
				i.l += d;
				continue;
			}
			for (++i.l, r[++_] = [], v = 0, v = 0; v != p.length; ++v) {
				var y = i.slice(i.l, i.l + p[v].len);
				i.l += p[v].len, Di(y, 0);
				var b = z === void 0 ? Me(y) : z.utils.decode(f, y);
				switch (p[v].type) {
					case "C":
						b.trim().length && (r[_][v] = b.replace(/([^\s])\s+$/, "$1"));
						break;
					case "D":
						b.length === 8 ? (r[_][v] = new Date(Date.UTC(+b.slice(0, 4), b.slice(4, 6) - 1, +b.slice(6, 8), 0, 0, 0, 0)), n && n.UTC || (r[_][v] = An(r[_][v]))) : r[_][v] = b;
						break;
					case "F":
						r[_][v] = parseFloat(b.trim());
						break;
					case "+":
					case "I":
						r[_][v] = c ? y.read_shift(-4, "i") ^ 2147483648 : y.read_shift(4, "i");
						break;
					case "L":
						switch (b.trim().toUpperCase()) {
							case "Y":
							case "T":
								r[_][v] = !0;
								break;
							case "N":
							case "F":
								r[_][v] = !1;
								break;
							case "":
							case "\0":
							case "?": break;
							default: throw Error("DBF Unrecognized L:|" + b + "|");
						}
						break;
					case "M":
						if (!o) throw Error("DBF Unexpected MEMO for type " + a.toString(16));
						r[_][v] = "##MEMO##" + (c ? parseInt(b.trim(), 10) : y.read_shift(4));
						break;
					case "N":
						b = b.replace(/\u0000/g, "").trim(), b && b != "." && (r[_][v] = +b || 0);
						break;
					case "@":
						r[_][v] = /* @__PURE__ */ new Date(y.read_shift(-8, "f") - 621356832e5);
						break;
					case "T":
						var x = y.read_shift(4), S = y.read_shift(4);
						if (x == 0 && S == 0) break;
						r[_][v] = new Date((x - 2440588) * 864e5 + S), n && n.UTC || (r[_][v] = An(r[_][v]));
						break;
					case "Y":
						r[_][v] = y.read_shift(4, "i") / 1e4 + y.read_shift(4, "i") / 1e4 * 2 ** 32;
						break;
					case "O":
						r[_][v] = -y.read_shift(-8, "f");
						break;
					case "B": if (s && p[v].len == 8) {
						r[_][v] = y.read_shift(8, "f");
						break;
					}
					case "G":
					case "P":
						y.l += p[v].len;
						break;
					case "0": if (p[v].name === "_NullFlags") break;
					default: throw Error("DBF Unsupported data type " + p[v].type);
				}
			}
		}
		if (a != 2 && i.l < i.length && i[i.l++] != 26) throw Error("DBF EOF Marker missing " + (i.l - 1) + " of " + i.length + " " + i[i.l - 1].toString(16));
		return n && n.sheetRows && (r = r.slice(0, n.sheetRows)), n.DBF = p, r;
	}
	function r(e, t) {
		var r = t || {};
		r.dateNF ||= "yyyymmdd";
		var i = na(n(e, r), r);
		return i["!cols"] = r.DBF.map(function(e) {
			return {
				wch: e.len,
				DBF: e
			};
		}), delete r.DBF, i;
	}
	function i(e, t) {
		try {
			var n = $i(r(e, t), t);
			return n.bookType = "dbf", n;
		} catch (e) {
			if (t && t.WTF) throw e;
		}
		return {
			SheetNames: [],
			Sheets: {}
		};
	}
	var a = {
		B: 8,
		C: 250,
		L: 1,
		D: 8,
		"?": 0,
		"": 0
	};
	function o(n, r) {
		if (!n["!ref"]) throw Error("Cannot export empty sheet to DBF");
		var i = r || {}, o = R;
		if (+i.codepage >= 0 && le(+i.codepage), i.type == "string") throw Error("Cannot write DBF to JS string");
		var s = Ai(), c = zx(n, {
			header: 1,
			raw: !0,
			cellDates: !0
		}), l = c[0], u = c.slice(1), d = n["!cols"] || [], f = 0, p = 0, m = 0, h = 1;
		for (f = 0; f < l.length; ++f) {
			if (((d[f] || {}).DBF || {}).name) {
				l[f] = d[f].DBF.name, ++m;
				continue;
			}
			if (l[f] != null) {
				if (++m, typeof l[f] == "number" && (l[f] = l[f].toString(10)), typeof l[f] != "string") throw Error("DBF Invalid column name " + l[f] + " |" + typeof l[f] + "|");
				if (l.indexOf(l[f]) !== f) {
					for (p = 0; p < 1024; ++p) if (l.indexOf(l[f] + "_" + p) == -1) {
						l[f] += "_" + p;
						break;
					}
				}
			}
		}
		var g = Xi(n["!ref"]), _ = [], v = [], y = [];
		for (f = 0; f <= g.e.c - g.s.c; ++f) {
			var b = "", x = "", S = 0, C = [];
			for (p = 0; p < u.length; ++p) u[p][f] != null && C.push(u[p][f]);
			if (C.length == 0 || l[f] == null) {
				_[f] = "?";
				continue;
			}
			for (p = 0; p < C.length; ++p) {
				switch (typeof C[p]) {
					case "number":
						x = "B";
						break;
					case "string":
						x = "C";
						break;
					case "boolean":
						x = "L";
						break;
					case "object":
						x = C[p] instanceof Date ? "D" : "C";
						break;
					default: x = "C";
				}
				S = Math.max(S, (z !== void 0 && typeof C[p] == "string" ? z.utils.encode(ae, C[p]) : String(C[p])).length), b = b && b != x ? "C" : x;
			}
			S > 250 && (S = 250), x = ((d[f] || {}).DBF || {}).type, x == "C" && d[f].DBF.len > S && (S = d[f].DBF.len), b == "B" && x == "N" && (b = "N", y[f] = d[f].DBF.dec, S = d[f].DBF.len), v[f] = b == "C" || x == "N" ? S : a[b] || 0, h += v[f], _[f] = b;
		}
		var w = s.next(32);
		for (w.write_shift(4, 318902576), w.write_shift(4, u.length), w.write_shift(2, 296 + 32 * m), w.write_shift(2, h), f = 0; f < 4; ++f) w.write_shift(4, 0);
		var T = +t[R] || 3;
		for (w.write_shift(4, 0 | T << 8), e[T] != +i.codepage && (i.codepage && console.error("DBF Unsupported codepage " + R + ", using 1252"), R = 1252), f = 0, p = 0; f < l.length; ++f) if (l[f] != null) {
			var E = s.next(32), D = (l[f].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
			E.write_shift(1, D, "sbcs"), E.write_shift(1, _[f] == "?" ? "C" : _[f], "sbcs"), E.write_shift(4, p), E.write_shift(1, v[f] || a[_[f]] || 0), E.write_shift(1, y[f] || 0), E.write_shift(1, 2), E.write_shift(4, 0), E.write_shift(1, 0), E.write_shift(4, 0), E.write_shift(4, 0), p += v[f] || a[_[f]] || 0;
		}
		var O = s.next(264);
		for (O.write_shift(4, 13), f = 0; f < 65; ++f) O.write_shift(4, 0);
		for (f = 0; f < u.length; ++f) {
			var k = s.next(h);
			for (k.write_shift(1, 0), p = 0; p < l.length; ++p) if (l[p] != null) switch (_[p]) {
				case "L":
					k.write_shift(1, u[f][p] == null ? 63 : u[f][p] ? 84 : 70);
					break;
				case "B":
					k.write_shift(8, u[f][p] || 0, "f");
					break;
				case "N":
					var A = "0";
					for (typeof u[f][p] == "number" && (A = u[f][p].toFixed(y[p] || 0)), A.length > v[p] && (A = A.slice(0, v[p])), m = 0; m < v[p] - A.length; ++m) k.write_shift(1, 32);
					k.write_shift(1, A, "sbcs");
					break;
				case "D":
					u[f][p] ? (k.write_shift(4, ("0000" + u[f][p].getFullYear()).slice(-4), "sbcs"), k.write_shift(2, ("00" + (u[f][p].getMonth() + 1)).slice(-2), "sbcs"), k.write_shift(2, ("00" + u[f][p].getDate()).slice(-2), "sbcs")) : k.write_shift(8, "00000000", "sbcs");
					break;
				case "C":
					var j = k.l, ee = String(u[f][p] == null ? "" : u[f][p]).slice(0, v[p]);
					for (k.write_shift(1, ee, "cpstr"), j += v[p] - k.l, m = 0; m < j; ++m) k.write_shift(1, 32);
			}
		}
		return R = o, s.next(1).write_shift(1, 26), s.end();
	}
	return {
		to_workbook: i,
		to_sheet: r,
		from_sheet: o
	};
})(), ql = /*#__PURE__*/ (function() {
	var e = {
		AA: "À",
		BA: "Á",
		CA: "Â",
		DA: 195,
		HA: "Ä",
		JA: 197,
		AE: "È",
		BE: "É",
		CE: "Ê",
		HE: "Ë",
		AI: "Ì",
		BI: "Í",
		CI: "Î",
		HI: "Ï",
		AO: "Ò",
		BO: "Ó",
		CO: "Ô",
		DO: 213,
		HO: "Ö",
		AU: "Ù",
		BU: "Ú",
		CU: "Û",
		HU: "Ü",
		Aa: "à",
		Ba: "á",
		Ca: "â",
		Da: 227,
		Ha: "ä",
		Ja: 229,
		Ae: "è",
		Be: "é",
		Ce: "ê",
		He: "ë",
		Ai: "ì",
		Bi: "í",
		Ci: "î",
		Hi: "ï",
		Ao: "ò",
		Bo: "ó",
		Co: "ô",
		Do: 245,
		Ho: "ö",
		Au: "ù",
		Bu: "ú",
		Cu: "û",
		Hu: "ü",
		KC: "Ç",
		Kc: "ç",
		q: "æ",
		z: "œ",
		a: "Æ",
		j: "Œ",
		DN: 209,
		Dn: 241,
		Hy: 255,
		S: 169,
		c: 170,
		R: 174,
		"B ": 180,
		0: 176,
		1: 177,
		2: 178,
		3: 179,
		5: 181,
		6: 182,
		7: 183,
		Q: 185,
		k: 186,
		b: 208,
		i: 216,
		l: 222,
		s: 240,
		y: 248,
		"!": 161,
		"\"": 162,
		"#": 163,
		"(": 164,
		"%": 165,
		"'": 167,
		"H ": 168,
		"+": 171,
		";": 187,
		"<": 188,
		"=": 189,
		">": 190,
		"?": 191,
		"{": 223
	}, t = RegExp("\x1BN(" + tn(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1").replace("{", "\\{") + "|\\|)", "gm");
	try {
		t = RegExp("\x1BN(" + tn(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1") + "|\\|)", "gm");
	} catch {}
	var n = function(t, n) {
		var r = e[n];
		return typeof r == "number" ? _e(r) : r;
	}, r = function(e, t, n) {
		var r = t.charCodeAt(0) - 32 << 4 | n.charCodeAt(0) - 48;
		return r == 59 ? e : _e(r);
	};
	e["|"] = 254;
	var i = function(e) {
		return e.replace(/\n/g, "\x1B :").replace(/\r/g, "\x1B =");
	};
	function a(e, t) {
		switch (t.type) {
			case "base64": return o(Te(e), t);
			case "binary": return o(e, t);
			case "buffer": return o(V && Buffer.isBuffer(e) ? e.toString("binary") : Me(e), t);
			case "array": return o(_n(e), t);
		}
		throw Error("Unrecognized type " + t.type);
	}
	function o(e, i) {
		var a = e.split(/[\n\r]+/), o = -1, s = -1, c = 0, l = 0, u = [], d = [], f = null, p = {}, m = [], h = [], g = [], _ = 0, v, y = { Workbook: {
			WBProps: {},
			Names: []
		} };
		for (+i.codepage >= 0 && le(+i.codepage); c !== a.length; ++c) {
			_ = 0;
			var b = a[c].trim().replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, r).replace(t, n), x = b.replace(/;;/g, "\0").split(";").map(function(e) {
				return e.replace(/\u0000/g, ";");
			}), S = x[0], C;
			if (b.length > 0) switch (S) {
				case "ID": break;
				case "E": break;
				case "B": break;
				case "O":
					for (l = 1; l < x.length; ++l) switch (x[l].charAt(0)) {
						case "V":
							var w = parseInt(x[l].slice(1), 10);
							w >= 1 && w <= 4 && (y.Workbook.WBProps.date1904 = !0);
					}
					break;
				case "W": break;
				case "P":
					x[1].charAt(0) === "P" && d.push(b.slice(3).replace(/;;/g, ";"));
					break;
				case "NN":
					var T = { Sheet: 0 };
					for (l = 1; l < x.length; ++l) switch (x[l].charAt(0)) {
						case "N":
							T.Name = x[l].slice(1);
							break;
						case "E": T.Ref = (i && i.sheet || "Sheet1") + "!" + Wf(x[l].slice(1));
					}
					y.Workbook.Names.push(T);
					break;
				case "C":
					var E = !1, D = !1, O = !1, k = !1, A = -1, j = -1, ee = "", M = "z", te = "";
					for (l = 1; l < x.length; ++l) switch (x[l].charAt(0)) {
						case "A":
							te = x[l].slice(1);
							break;
						case "X":
							s = parseInt(x[l].slice(1), 10) - 1, D = !0;
							break;
						case "Y":
							for (o = parseInt(x[l].slice(1), 10) - 1, D || (s = 0), v = u.length; v <= o; ++v) u[v] = [];
							break;
						case "K":
							C = x[l].slice(1), C.charAt(0) === "\"" ? (C = C.slice(1, C.length - 1), M = "s") : C === "TRUE" || C === "FALSE" ? (C = C === "TRUE", M = "b") : C.charAt(0) == "#" && ao[C] != null ? (M = "e", C = ao[C]) : isNaN(bn(C)) || (C = bn(C), M = "n", f !== null && Nt(f) && i.cellDates && (C = dn(y.Workbook.WBProps.date1904 ? C + 1462 : C), M = typeof C == "number" ? "n" : "d")), z !== void 0 && typeof C == "string" && (i || {}).type != "string" && (i || {}).codepage && (C = z.utils.decode(i.codepage, C)), E = !0;
							break;
						case "E":
							k = !0, ee = Wf(x[l].slice(1), {
								r: o,
								c: s
							});
							break;
						case "S":
							O = !0;
							break;
						case "G": break;
						case "R":
							A = parseInt(x[l].slice(1), 10) - 1;
							break;
						case "C":
							j = parseInt(x[l].slice(1), 10) - 1;
							break;
						default: if (i && i.WTF) throw Error("SYLK bad record " + b);
					}
					if (E && (u[o][s] ? (u[o][s].t = M, u[o][s].v = C) : u[o][s] = {
						t: M,
						v: C
					}, f && (u[o][s].z = f), i.cellText !== !1 && f && (u[o][s].w = Rt(u[o][s].z, u[o][s].v, { date1904: y.Workbook.WBProps.date1904 })), f = null), O) {
						if (k) throw Error("SYLK shared formula cannot have own formula");
						var ne = A > -1 && u[A][j];
						if (!ne || !ne[1]) throw Error("SYLK shared formula cannot find base");
						ee = qf(ne[1], {
							r: o - A,
							c: s - j
						});
					}
					ee && (u[o][s] ? u[o][s].f = ee : u[o][s] = {
						t: "n",
						f: ee
					}), te && (u[o][s] || (u[o][s] = { t: "z" }), u[o][s].c = [{
						a: "SheetJSYLK",
						t: te
					}]);
					break;
				case "F":
					var N = 0;
					for (l = 1; l < x.length; ++l) switch (x[l].charAt(0)) {
						case "X":
							s = parseInt(x[l].slice(1), 10) - 1, ++N;
							break;
						case "Y":
							for (o = parseInt(x[l].slice(1), 10) - 1, v = u.length; v <= o; ++v) u[v] = [];
							break;
						case "M":
							_ = parseInt(x[l].slice(1), 10) / 20;
							break;
						case "F": break;
						case "G": break;
						case "P":
							f = d[parseInt(x[l].slice(1), 10)];
							break;
						case "S": break;
						case "D": break;
						case "N": break;
						case "W":
							for (g = x[l].slice(1).split(" "), v = parseInt(g[0], 10); v <= parseInt(g[1], 10); ++v) _ = parseInt(g[2], 10), h[v - 1] = _ === 0 ? { hidden: !0 } : { wch: _ };
							break;
						case "C":
							s = parseInt(x[l].slice(1), 10) - 1, h[s] || (h[s] = {});
							break;
						case "R":
							o = parseInt(x[l].slice(1), 10) - 1, m[o] || (m[o] = {}), _ > 0 ? (m[o].hpt = _, m[o].hpx = ad(_)) : _ === 0 && (m[o].hidden = !0);
							break;
						default: if (i && i.WTF) throw Error("SYLK bad record " + b);
					}
					N < 1 && (f = null);
					break;
				default: if (i && i.WTF) throw Error("SYLK bad record " + b);
			}
		}
		return m.length > 0 && (p["!rows"] = m), h.length > 0 && (p["!cols"] = h), h.forEach(function(e) {
			nd(e);
		}), i && i.sheetRows && (u = u.slice(0, i.sheetRows)), [
			u,
			p,
			y
		];
	}
	function s(e, t) {
		var n = a(e, t), r = n[0], i = n[1], o = n[2], s = vn(t);
		s.date1904 = (((o || {}).Workbook || {}).WBProps || {}).date1904;
		var c = na(r, s);
		tn(i).forEach(function(e) {
			c[e] = i[e];
		});
		var l = $i(c, t);
		return tn(o).forEach(function(e) {
			l[e] = o[e];
		}), l.bookType = "sylk", l;
	}
	function c(e, t, n, r, i, a) {
		var o = "C;Y" + (n + 1) + ";X" + (r + 1) + ";K";
		switch (e.t) {
			case "n":
				o += isFinite(e.v) ? e.v || 0 : io[isNaN(e.v) ? 36 : 7], e.f && !e.F && (o += ";E" + Kf(e.f, {
					r: n,
					c: r
				}));
				break;
			case "b":
				o += e.v ? "TRUE" : "FALSE";
				break;
			case "e":
				o += e.w || io[e.v] || e.v;
				break;
			case "d":
				o += un(gn(e.v, a), a);
				break;
			case "s": o += "\"" + (e.v == null ? "" : String(e.v)).replace(/"/g, "").replace(/;/g, ";;") + "\"";
		}
		return o;
	}
	function l(e, t, n) {
		var r = "C;Y" + (t + 1) + ";X" + (n + 1) + ";A";
		return r += i(e.map(function(e) {
			return e.t;
		}).join("")), r;
	}
	function u(e, t) {
		t.forEach(function(t, n) {
			var r = "F;W" + (n + 1) + " " + (n + 1) + " ";
			t.hidden ? r += "0" : (typeof t.width == "number" && !t.wpx && (t.wpx = Zu(t.width)), typeof t.wpx == "number" && !t.wch && (t.wch = Qu(t.wpx)), typeof t.wch == "number" && (r += Math.round(t.wch))), r.charAt(r.length - 1) != " " && e.push(r);
		});
	}
	function d(e, t) {
		t.forEach(function(t, n) {
			var r = "F;";
			t.hidden ? r += "M0;" : t.hpt ? r += "M" + 20 * t.hpt + ";" : t.hpx && (r += "M" + 20 * id(t.hpx) + ";"), r.length > 2 && e.push(r + "R" + (n + 1));
		});
	}
	function f(e, t, n) {
		t ||= {}, t._formats = ["General"];
		var r = ["ID;PSheetJS;N;E"], i = [], a = Xi(e["!ref"] || "A1"), o, s = e["!data"] != null, f = "\r\n", p = (((n || {}).Workbook || {}).WBProps || {}).date1904, m = "General";
		r.push("P;PGeneral");
		var h = a.s.r, g = a.s.c, _ = [];
		if (e["!ref"]) {
			for (h = a.s.r; h <= a.e.r; ++h) if (!(s && !e["!data"][h])) {
				for (_ = [], g = a.s.c; g <= a.e.c; ++g) o = s ? e["!data"][h][g] : e[Bi(g) + Ii(h)], !(!o || !o.c) && _.push(l(o.c, h, g));
				_.length && i.push(_.join(f));
			}
		}
		if (e["!ref"]) {
			for (h = a.s.r; h <= a.e.r; ++h) if (!(s && !e["!data"][h])) {
				for (_ = [], g = a.s.c; g <= a.e.c; ++g) if (o = s ? e["!data"][h][g] : e[Bi(g) + Ii(h)], !(!o || o.v == null && (!o.f || o.F))) {
					if ((o.z || (o.t == "d" ? U[14] : "General")) != m) {
						var v = t._formats.indexOf(o.z);
						v == -1 && (t._formats.push(o.z), v = t._formats.length - 1, r.push("P;P" + o.z.replace(/;/g, ";;"))), _.push("F;P" + v + ";Y" + (h + 1) + ";X" + (g + 1));
					}
					_.push(c(o, e, h, g, t, p));
				}
				i.push(_.join(f));
			}
		}
		return r.push("F;P0;DG0G8;M255"), e["!cols"] && u(r, e["!cols"]), e["!rows"] && d(r, e["!rows"]), e["!ref"] && r.push("B;Y" + (a.e.r - a.s.r + 1) + ";X" + (a.e.c - a.s.c + 1) + ";D" + [
			a.s.c,
			a.s.r,
			a.e.c,
			a.e.r
		].join(" ")), r.push("O;L;D;B" + (p ? ";V4" : "") + ";K47;G100 0.001"), delete t._formats, r.join(f) + f + i.join(f) + f + "E" + f;
	}
	return {
		to_workbook: s,
		from_sheet: f
	};
})(), Jl = /*#__PURE__*/ (function() {
	function e(e, n) {
		switch (n.type) {
			case "base64": return t(Te(e), n);
			case "binary": return t(e, n);
			case "buffer": return t(V && Buffer.isBuffer(e) ? e.toString("binary") : Me(e), n);
			case "array": return t(_n(e), n);
		}
		throw Error("Unrecognized type " + n.type);
	}
	function t(e, t) {
		for (var n = e.split("\n"), r = -1, i = -1, a = 0, o = []; a !== n.length; ++a) {
			if (n[a].trim() === "BOT") {
				o[++r] = [], i = 0;
				continue;
			}
			if (!(r < 0)) {
				var s = n[a].trim().split(","), c = s[0], l = s[1];
				++a;
				for (var u = n[a] || ""; (u.match(/["]/g) || []).length & 1 && a < n.length - 1;) u += "\n" + n[++a];
				switch (u = u.trim(), +c) {
					case -1:
						if (u === "BOT") {
							o[++r] = [], i = 0;
							continue;
						}
						if (u !== "EOD") throw Error("Unrecognized DIF special command " + u);
						break;
					case 0:
						u === "TRUE" ? o[r][i] = !0 : u === "FALSE" ? o[r][i] = !1 : isNaN(bn(l)) ? isNaN(On(l).getDate()) ? o[r][i] = l : (o[r][i] = gn(l), t && t.UTC || (o[r][i] = An(o[r][i]))) : o[r][i] = bn(l), ++i;
						break;
					case 1: u = u.slice(1, u.length - 1), u = u.replace(/""/g, "\""), be && u && u.match(/^=".*"$/) && (u = u.slice(2, -1)), o[r][i++] = u === "" ? null : u;
				}
				if (u === "EOD") break;
			}
		}
		return t && t.sheetRows && (o = o.slice(0, t.sheetRows)), o;
	}
	function n(t, n) {
		return na(e(t, n), n);
	}
	function r(e, t) {
		var r = $i(n(e, t), t);
		return r.bookType = "dif", r;
	}
	function i(e, t) {
		return "0," + String(e) + "\r\n" + t;
	}
	function a(e) {
		return "1,0\r\n\"" + e.replace(/"/g, "\"\"") + "\"";
	}
	function o(e) {
		var t = be;
		if (!e["!ref"]) throw Error("Cannot export empty sheet to DIF");
		for (var n = Xi(e["!ref"]), r = e["!data"] != null, o = [
			"TABLE\r\n0,1\r\n\"sheetjs\"\r\n",
			"VECTORS\r\n0," + (n.e.r - n.s.r + 1) + "\r\n\"\"\r\n",
			"TUPLES\r\n0," + (n.e.c - n.s.c + 1) + "\r\n\"\"\r\n",
			"DATA\r\n0,0\r\n\"\"\r\n"
		], s = n.s.r; s <= n.e.r; ++s) {
			for (var c = r ? e["!data"][s] : [], l = "-1,0\r\nBOT\r\n", u = n.s.c; u <= n.e.c; ++u) {
				var d = r ? c && c[u] : e[Gi({
					r: s,
					c: u
				})];
				if (d == null) {
					l += "1,0\r\n\"\"\r\n";
					continue;
				}
				switch (d.t) {
					case "n":
						t ? d.w == null ? d.v == null ? d.f != null && !d.F ? l += a("=" + d.f) : l += "1,0\r\n\"\"" : l += i(d.v, "V") : l += "0," + d.w + "\r\nV" : d.v == null ? l += "1,0\r\n\"\"" : l += i(d.v, "V");
						break;
					case "b":
						l += d.v ? i(1, "TRUE") : i(0, "FALSE");
						break;
					case "s":
						l += a(!t || isNaN(+d.v) ? d.v : "=\"" + d.v + "\"");
						break;
					case "d":
						d.w ||= Rt(d.z || U[14], un(gn(d.v))), l += t ? i(d.w, "V") : a(d.w);
						break;
					default: l += "1,0\r\n\"\"";
				}
				l += "\r\n";
			}
			o.push(l);
		}
		return o.join("") + "-1,0\r\nEOD";
	}
	return {
		to_workbook: r,
		to_sheet: n,
		from_sheet: o
	};
})(), Yl = /*#__PURE__*/ (function() {
	function e(e) {
		return e.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, "\n");
	}
	function t(e) {
		return e.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
	}
	function n(t, n) {
		for (var r = t.split("\n"), i = -1, a = -1, o = 0, s = []; o !== r.length; ++o) {
			var c = r[o].trim().split(":");
			if (c[0] === "cell") {
				var l = Wi(c[1]);
				if (s.length <= l.r) for (i = s.length; i <= l.r; ++i) s[i] || (s[i] = []);
				switch (i = l.r, a = l.c, c[2]) {
					case "t":
						s[i][a] = e(c[3]);
						break;
					case "v":
						s[i][a] = +c[3];
						break;
					case "vtf": var u = c[c.length - 1];
					case "vtc":
						switch (c[3]) {
							case "nl":
								s[i][a] = !!+c[4];
								break;
							default: s[i][a] = c[c.length - 1].charAt(0) == "#" ? {
								t: "e",
								v: ao[c[c.length - 1]]
							} : +c[4];
						}
						c[2] == "vtf" && (s[i][a] = [s[i][a], u]);
				}
			}
		}
		return n && n.sheetRows && (s = s.slice(0, n.sheetRows)), s;
	}
	function r(e, t) {
		return na(n(e, t), t);
	}
	function i(e, t) {
		return $i(r(e, t), t);
	}
	var a = [
		"socialcalc:version:1.5",
		"MIME-Version: 1.0",
		"Content-Type: multipart/mixed; boundary=SocialCalcSpreadsheetControlSave"
	].join("\n"), o = ["--SocialCalcSpreadsheetControlSave", "Content-type: text/plain; charset=UTF-8"].join("\n") + "\n", s = ["# SocialCalc Spreadsheet Control Save", "part:sheet"].join("\n"), c = "--SocialCalcSpreadsheetControlSave--";
	function l(e) {
		if (!e || !e["!ref"]) return "";
		for (var n = [], r = [], i, a = "", o = Ki(e["!ref"]), s = e["!data"] != null, c = o.s.r; c <= o.e.r; ++c) for (var l = o.s.c; l <= o.e.c; ++l) if (a = Gi({
			r: c,
			c: l
		}), i = s ? (e["!data"][c] || [])[l] : e[a], !(!i || i.v == null || i.t === "z")) {
			switch (r = [
				"cell",
				a,
				"t"
			], i.t) {
				case "s":
					r.push(t(i.v));
					break;
				case "b":
					r[2] = "vt" + (i.f ? "f" : "c"), r[3] = "nl", r[4] = i.v ? "1" : "0", r[5] = t(i.f || (i.v ? "TRUE" : "FALSE"));
					break;
				case "d":
					var u = un(gn(i.v));
					r[2] = "vtc", r[3] = "nd", r[4] = "" + u, r[5] = i.w || Rt(i.z || U[14], u);
					break;
				case "n":
					isFinite(i.v) ? i.f ? (r[2] = "vtf", r[3] = "n", r[4] = i.v, r[5] = t(i.f)) : (r[2] = "v", r[3] = i.v) : (r[2] = "vt" + (i.f ? "f" : "c"), r[3] = "e" + io[isNaN(i.v) ? 36 : 7], r[4] = "0", r[5] = i.f || r[3].slice(1), r[6] = "e", r[7] = r[3].slice(1));
					break;
				case "e": continue;
			}
			n.push(r.join(":"));
		}
		return n.push("sheet:c:" + (o.e.c - o.s.c + 1) + ":r:" + (o.e.r - o.s.r + 1) + ":tvf:1"), n.push("valueformat:1:text-wiki"), n.join("\n");
	}
	function u(e) {
		return [
			a,
			o,
			s,
			o,
			l(e),
			c
		].join("\n");
	}
	return {
		to_workbook: i,
		to_sheet: r,
		from_sheet: u
	};
})(), Xl = /*#__PURE__*/ (function() {
	function e(e, t, n, r, i) {
		i.raw ? t[n][r] = e : e === "" || (e === "TRUE" ? t[n][r] = !0 : e === "FALSE" ? t[n][r] = !1 : isNaN(bn(e)) ? isNaN(On(e).getDate()) ? e.charCodeAt(0) == 35 && ao[e] != null ? t[n][r] = {
			t: "e",
			v: ao[e],
			w: e
		} : t[n][r] = e : t[n][r] = gn(e) : t[n][r] = bn(e));
	}
	function t(t, n) {
		var r = n || {}, i = [];
		if (!t || t.length === 0) return i;
		for (var a = t.split(/[\r\n]/), o = a.length - 1; o >= 0 && a[o].length === 0;) --o;
		for (var s = 10, c = 0, l = 0; l <= o; ++l) c = a[l].indexOf(" "), c == -1 ? c = a[l].length : c++, s = Math.max(s, c);
		for (l = 0; l <= o; ++l) {
			i[l] = [];
			var u = 0;
			for (e(a[l].slice(0, s).trim(), i, l, u, r), u = 1; u <= (a[l].length - s) / 10 + 1; ++u) e(a[l].slice(s + (u - 1) * 10, s + u * 10).trim(), i, l, u, r);
		}
		return r.sheetRows && (i = i.slice(0, r.sheetRows)), i;
	}
	var n = {
		44: ",",
		9: "	",
		59: ";",
		124: "|"
	}, r = {
		44: 3,
		9: 2,
		59: 1,
		124: 0
	};
	function i(e) {
		for (var t = {}, i = !1, a = 0, o = 0; a < e.length; ++a) (o = e.charCodeAt(a)) == 34 ? i = !i : !i && o in n && (t[o] = (t[o] || 0) + 1);
		for (a in o = [], t) Object.prototype.hasOwnProperty.call(t, a) && o.push([t[a], a]);
		if (!o.length) for (a in t = r, t) Object.prototype.hasOwnProperty.call(t, a) && o.push([t[a], a]);
		return o.sort(function(e, t) {
			return e[0] - t[0] || r[e[1]] - r[t[1]];
		}), n[o.pop()[1]] || 44;
	}
	function a(e, t) {
		var n = t || {}, r = "";
		ye != null && n.dense == null && (n.dense = ye);
		var a = {};
		n.dense && (a["!data"] = []);
		var o = {
			s: {
				c: 0,
				r: 0
			},
			e: {
				c: 0,
				r: 0
			}
		};
		e.slice(0, 4) == "sep=" ? e.charCodeAt(5) == 13 && e.charCodeAt(6) == 10 ? (r = e.charAt(4), e = e.slice(7)) : e.charCodeAt(5) == 13 || e.charCodeAt(5) == 10 ? (r = e.charAt(4), e = e.slice(6)) : r = i(e.slice(0, 1024)) : r = n && n.FS ? n.FS : i(e.slice(0, 1024));
		var s = 0, c = 0, l = 0, u = 0, d = 0, f = r.charCodeAt(0), p = !1, m = 0, h = e.charCodeAt(0), g = n.dateNF == null ? null : Gt(n.dateNF);
		function _() {
			var t = e.slice(u, d);
			t.slice(-1) == "\r" && (t = t.slice(0, -1));
			var r = {};
			if (t.charAt(0) == "\"" && t.charAt(t.length - 1) == "\"" && (t = t.slice(1, -1).replace(/""/g, "\"")), n.cellText !== !1 && (r.w = t), t.length === 0 ? r.t = "z" : n.raw || t.trim().length === 0 ? (r.t = "s", r.v = t) : t.charCodeAt(0) == 61 ? t.charCodeAt(1) == 34 && t.charCodeAt(t.length - 1) == 34 ? (r.t = "s", r.v = t.slice(2, -1).replace(/""/g, "\"")) : Zf(t) ? (r.t = "s", r.f = t.slice(1), r.v = t) : (r.t = "s", r.v = t) : t == "TRUE" ? (r.t = "b", r.v = !0) : t == "FALSE" ? (r.t = "b", r.v = !1) : isNaN(l = bn(t)) ? !isNaN((l = On(t)).getDate()) || g && t.match(g) ? (r.z = n.dateNF || U[14], g && t.match(g) ? (l = gn(Kt(t, n.dateNF, t.match(g) || [])), n && n.UTC === !1 && (l = An(l))) : n && n.UTC === !1 ? l = An(l) : n.cellText !== !1 && n.dateNF && (r.w = Rt(r.z, l)), n.cellDates ? (r.t = "d", r.v = l) : (r.t = "n", r.v = un(l)), n.cellNF || delete r.z) : t.charCodeAt(0) == 35 && ao[t] != null ? (r.t = "e", r.w = t, r.v = ao[t]) : (r.t = "s", r.v = t) : (r.t = "n", r.v = l), r.t == "z" || (n.dense ? (a["!data"][s] || (a["!data"][s] = []), a["!data"][s][c] = r) : a[Gi({
				c,
				r: s
			})] = r), u = d + 1, h = e.charCodeAt(u), o.e.c < c && (o.e.c = c), o.e.r < s && (o.e.r = s), m == f) ++c;
			else if (c = 0, ++s, n.sheetRows && n.sheetRows <= s) return !0;
		}
		outer: for (; d < e.length; ++d) switch (m = e.charCodeAt(d)) {
			case 34:
				h === 34 && (p = !p);
				break;
			case 13:
				if (p) break;
				e.charCodeAt(d + 1) == 10 && ++d;
			case f:
			case 10: if (!p && _()) break outer;
		}
		return d - u > 0 && _(), a["!ref"] = qi(o), a;
	}
	function o(e, n) {
		return !(n && n.PRN) || n.FS || e.slice(0, 4) == "sep=" || e.indexOf("	") >= 0 || e.indexOf(",") >= 0 || e.indexOf(";") >= 0 ? a(e, n) : na(t(e, n), n);
	}
	function s(e, t) {
		var n = "", r = t.type == "string" ? [
			0,
			0,
			0,
			0
		] : px(e, t);
		switch (t.type) {
			case "base64":
				n = Te(e);
				break;
			case "binary":
				n = e;
				break;
			case "buffer":
				n = t.codepage == 65001 ? e.toString("utf8") : t.codepage && z !== void 0 ? z.utils.decode(t.codepage, e) : V && Buffer.isBuffer(e) ? e.toString("binary") : Me(e);
				break;
			case "array":
				n = _n(e);
				break;
			case "string":
				n = e;
				break;
			default: throw Error("Unrecognized type " + t.type);
		}
		return r[0] == 239 && r[1] == 187 && r[2] == 191 ? n = kr(n.slice(3)) : t.type != "string" && t.type != "buffer" && t.codepage == 65001 ? n = kr(n) : t.type == "binary" && z !== void 0 && t.codepage && (n = z.utils.decode(t.codepage, z.utils.encode(28591, n))), n.slice(0, 19) == "socialcalc:version:" ? Yl.to_sheet(t.type == "string" ? n : kr(n), t) : o(n, t);
	}
	function c(e, t) {
		return $i(s(e, t), t);
	}
	function l(e) {
		var t = [];
		if (!e["!ref"]) return "";
		for (var n = Xi(e["!ref"]), r, i = e["!data"] != null, a = n.s.r; a <= n.e.r; ++a) {
			for (var o = [], s = n.s.c; s <= n.e.c; ++s) {
				var c = Gi({
					r: a,
					c: s
				});
				if (r = i ? (e["!data"][a] || [])[s] : e[c], !r || r.v == null) {
					o.push("          ");
					continue;
				}
				for (var l = (r.w || (Qi(r), r.w) || "").slice(0, 10); l.length < 10;) l += " ";
				o.push(l + (s === 0 ? " " : ""));
			}
			t.push(o.join(""));
		}
		return t.join("\n");
	}
	return {
		to_workbook: c,
		to_sheet: s,
		from_sheet: l
	};
})();
function Zl(e, t) {
	var n = t || {}, r = !!n.WTF;
	n.WTF = !0;
	try {
		var i = ql.to_workbook(e, n);
		return n.WTF = r, i;
	} catch (i) {
		if (n.WTF = r, i.message.indexOf("SYLK bad record ID") == -1 && r) throw i;
		return Xl.to_workbook(e, t);
	}
}
var Ql = /*#__PURE__*/ (function() {
	function e(e, t, n) {
		if (e) {
			Di(e, e.l || 0);
			for (var r = n.Enum || F; e.l < e.length;) {
				var i = e.read_shift(2), a = r[i] || r[65535], o = e.read_shift(2), s = e.l + o, c = a.f && a.f(e, o, n);
				if (e.l = s, t(c, a, i)) return;
			}
		}
	}
	function t(e, t) {
		switch (t.type) {
			case "base64": return r(Ae(Te(e)), t);
			case "binary": return r(Ae(e), t);
			case "buffer":
			case "array": return r(e, t);
		}
		throw "Unsupported type " + t.type;
	}
	var n = [
		"mmmm",
		"dd-mmm-yyyy",
		"dd-mmm",
		"mmm-yyyy",
		"@",
		"mm/dd",
		"hh:mm:ss AM/PM",
		"hh:mm AM/PM",
		"mm/dd/yyyy",
		"mm/dd",
		"hh:mm:ss",
		"hh:mm"
	];
	function r(t, r) {
		if (!t) return t;
		var i = r || {};
		ye != null && i.dense == null && (i.dense = ye);
		var a = {}, o = "Sheet1", s = "", c = 0, l = {}, u = [], d = [], f = [];
		i.dense && (f = a["!data"] = []);
		var p = {
			s: {
				r: 0,
				c: 0
			},
			e: {
				r: 0,
				c: 0
			}
		}, m = i.sheetRows || 0, h = {};
		if (t[4] == 81 && t[5] == 80 && t[6] == 87) return R(t, r);
		if (t[2] == 0 && (t[3] == 8 || t[3] == 9) && t.length >= 16 && t[14] == 5 && t[15] === 108) throw Error("Unsupported Works 3 for Mac file");
		if (t[2] == 2) i.Enum = F, e(t, function(e, t, r) {
			switch (r) {
				case 0:
					i.vers = e, e >= 4096 && (i.qpro = !0);
					break;
				case 255:
					i.vers = e, i.works = !0;
					break;
				case 6:
					p = e;
					break;
				case 204:
					e && (s = e);
					break;
				case 222:
					s = e;
					break;
				case 15:
				case 51: (!i.qpro && !i.works || r == 51) && e[1].v.charCodeAt(0) < 48 && (e[1].v = e[1].v.slice(1)), (i.works || i.works2) && (e[1].v = e[1].v.replace(/\r\n/g, "\n"));
				case 13:
				case 14:
				case 16:
					(e[2] & 112) == 112 && (e[2] & 15) > 1 && (e[2] & 15) < 15 && (e[1].z = i.dateNF || n[(e[2] & 15) - 1] || U[14], i.cellDates && (e[1].v = dn(e[1].v), e[1].t = typeof e[1].v == "number" ? "n" : "d")), i.qpro && e[3] > c && (a["!ref"] = qi(p), l[o] = a, u.push(o), a = {}, i.dense && (f = a["!data"] = []), p = {
						s: {
							r: 0,
							c: 0
						},
						e: {
							r: 0,
							c: 0
						}
					}, c = e[3], o = s || "Sheet" + (c + 1), s = "");
					var d = i.dense ? (f[e[0].r] || [])[e[0].c] : a[Gi(e[0])];
					if (d) {
						d.t = e[1].t, d.v = e[1].v, e[1].z != null && (d.z = e[1].z), e[1].f != null && (d.f = e[1].f), h = d;
						break;
					}
					i.dense ? (f[e[0].r] || (f[e[0].r] = []), f[e[0].r][e[0].c] = e[1]) : a[Gi(e[0])] = e[1], h = e[1];
					break;
				case 21509:
					i.works2 = !0;
					break;
				case 21506: e == 5281 && (h.z = "hh:mm:ss", i.cellDates && h.t == "n" && (h.v = dn(h.v), h.t = typeof h.v == "number" ? "n" : "d"));
			}
		}, i);
		else if (t[2] == 26 || t[2] == 14) i.Enum = I, t[2] == 14 && (i.qpro = !0, t.l = 0), e(t, function(e, t, n) {
			switch (n) {
				case 204:
					o = e;
					break;
				case 22: e[1].v.charCodeAt(0) < 48 && (e[1].v = e[1].v.slice(1)), e[1].v = e[1].v.replace(/\x0F./g, function(e) {
					return String.fromCharCode(e.charCodeAt(1) - 32);
				}).replace(/\r\n/g, "\n");
				case 23:
				case 24:
				case 25:
				case 37:
				case 39:
				case 40:
					if (e[3] > c && (a["!ref"] = qi(p), l[o] = a, u.push(o), a = {}, i.dense && (f = a["!data"] = []), p = {
						s: {
							r: 0,
							c: 0
						},
						e: {
							r: 0,
							c: 0
						}
					}, c = e[3], o = "Sheet" + (c + 1)), m > 0 && e[0].r >= m) break;
					i.dense ? (f[e[0].r] || (f[e[0].r] = []), f[e[0].r][e[0].c] = e[1]) : a[Gi(e[0])] = e[1], p.e.c < e[0].c && (p.e.c = e[0].c), p.e.r < e[0].r && (p.e.r = e[0].r);
					break;
				case 27:
					e[14e3] && (d[e[14e3][0]] = e[14e3][1]);
					break;
				case 1537: d[e[0]] = e[1], e[0] == c && (o = e[1]);
			}
		}, i);
		else throw Error("Unrecognized LOTUS BOF " + t[2]);
		if (a["!ref"] = qi(p), l[s || o] = a, u.push(s || o), !d.length) return {
			SheetNames: u,
			Sheets: l
		};
		for (var g = {}, _ = [], v = 0; v < d.length; ++v) l[u[v]] ? (_.push(d[v] || u[v]), g[d[v]] = l[d[v]] || l[u[v]]) : (_.push(d[v]), g[d[v]] = { "!ref": "A1" });
		return {
			SheetNames: _,
			Sheets: g
		};
	}
	function i(e, t) {
		var n = t || {};
		if (+n.codepage >= 0 && le(+n.codepage), n.type == "string") throw Error("Cannot write WK1 to JS string");
		var r = Ai();
		if (!e["!ref"]) throw Error("Cannot export empty sheet to WK1");
		var i = Xi(e["!ref"]), a = e["!data"] != null, s = [];
		Y(r, 0, o(1030)), Y(r, 6, l(i));
		for (var c = Math.min(i.e.r, 8191), u = i.s.c; u <= i.e.c; ++u) s[u] = Bi(u);
		for (var d = i.s.r; d <= c; ++d) {
			var f = Ii(d);
			for (u = i.s.c; u <= i.e.c; ++u) {
				var m = a ? (e["!data"][d] || [])[u] : e[s[u] + f];
				if (!(!m || m.t == "z")) switch (m.t) {
					case "n":
						(m.v | 0) == m.v && m.v >= -32768 && m.v <= 32767 ? Y(r, 13, g(d, u, m)) : Y(r, 14, v(d, u, m));
						break;
					case "d":
						var h = un(m.v);
						(h | 0) == h && h >= -32768 && h <= 32767 ? Y(r, 13, g(d, u, {
							t: "n",
							v: h,
							z: m.z || U[14]
						})) : Y(r, 14, v(d, u, {
							t: "n",
							v: h,
							z: m.z || U[14]
						}));
						break;
					default:
						var _ = Qi(m);
						Y(r, 15, p(d, u, _.slice(0, 239)));
				}
			}
		}
		return Y(r, 1), r.end();
	}
	function a(e, t) {
		var n = t || {};
		if (+n.codepage >= 0 && le(+n.codepage), n.type == "string") throw Error("Cannot write WK3 to JS string");
		var r = Ai();
		Y(r, 0, s(e));
		for (var i = 0, a = 0; i < e.SheetNames.length; ++i) (e.Sheets[e.SheetNames[i]] || {})["!ref"] && Y(r, 27, P(e.SheetNames[i], a++));
		var o = 0;
		for (i = 0; i < e.SheetNames.length; ++i) {
			var c = e.Sheets[e.SheetNames[i]];
			if (!(!c || !c["!ref"])) {
				for (var l = Xi(c["!ref"]), u = c["!data"] != null, d = [], f = Math.min(l.e.r, 8191), p = l.s.r; p <= f; ++p) for (var m = Ii(p), h = l.s.c; h <= l.e.c; ++h) {
					p === l.s.r && (d[h] = Bi(h));
					var g = d[h] + m, _ = u ? (c["!data"][p] || [])[h] : c[g];
					if (!(!_ || _.t == "z")) {
						if (_.t == "n") Y(r, 23, k(p, h, o, _.v));
						else {
							var v = Qi(_);
							Y(r, 22, E(p, h, o, v.slice(0, 239)));
						}
					}
				}
				++o;
			}
		}
		return Y(r, 1), r.end();
	}
	function o(e) {
		var t = q(2);
		return t.write_shift(2, e), t;
	}
	function s(e) {
		var t = q(26);
		t.write_shift(2, 4096), t.write_shift(2, 4), t.write_shift(4, 0);
		for (var n = 0, r = 0, i = 0, a = 0; a < e.SheetNames.length; ++a) {
			var o = e.SheetNames[a], s = e.Sheets[o];
			if (!(!s || !s["!ref"])) {
				++i;
				var c = Ki(s["!ref"]);
				n < c.e.r && (n = c.e.r), r < c.e.c && (r = c.e.c);
			}
		}
		return n > 8191 && (n = 8191), t.write_shift(2, n), t.write_shift(1, i), t.write_shift(1, r), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(1, 1), t.write_shift(1, 2), t.write_shift(4, 0), t.write_shift(4, 0), t;
	}
	function c(e, t, n) {
		var r = {
			s: {
				c: 0,
				r: 0
			},
			e: {
				c: 0,
				r: 0
			}
		};
		return t == 8 && n.qpro ? (r.s.c = e.read_shift(1), e.l++, r.s.r = e.read_shift(2), r.e.c = e.read_shift(1), e.l++, r.e.r = e.read_shift(2), r) : (r.s.c = e.read_shift(2), r.s.r = e.read_shift(2), t == 12 && n.qpro && (e.l += 2), r.e.c = e.read_shift(2), r.e.r = e.read_shift(2), t == 12 && n.qpro && (e.l += 2), r.s.c == 65535 && (r.s.c = r.e.c = r.s.r = r.e.r = 0), r);
	}
	function l(e) {
		var t = q(8);
		return t.write_shift(2, e.s.c), t.write_shift(2, e.s.r), t.write_shift(2, e.e.c), t.write_shift(2, e.e.r), t;
	}
	function u(e, t, n) {
		var r = [
			{
				c: 0,
				r: 0
			},
			{
				t: "n",
				v: 0
			},
			0,
			0
		];
		return n.qpro && n.vers != 20768 ? (r[0].c = e.read_shift(1), r[3] = e.read_shift(1), r[0].r = e.read_shift(2), e.l += 2) : n.works ? (r[0].c = e.read_shift(2), r[0].r = e.read_shift(2), r[2] = e.read_shift(2)) : (r[2] = e.read_shift(1), r[0].c = e.read_shift(2), r[0].r = e.read_shift(2)), r;
	}
	function d(e) {
		return e.z && Nt(e.z) ? 240 | (n.indexOf(e.z) + 1 || 2) : 255;
	}
	function f(e, t, n) {
		var r = e.l + t, i = u(e, t, n);
		if (i[1].t = "s", (n.vers & 65534) == 20768) {
			e.l++;
			var a = e.read_shift(1);
			return i[1].v = e.read_shift(a, "utf8"), i;
		}
		return n.qpro && e.l++, i[1].v = e.read_shift(r - e.l, "cstr"), i;
	}
	function p(e, t, n) {
		var r = q(7 + n.length);
		r.write_shift(1, 255), r.write_shift(2, t), r.write_shift(2, e), r.write_shift(1, 39);
		for (var i = 0; i < r.length; ++i) {
			var a = n.charCodeAt(i);
			r.write_shift(1, a >= 128 ? 95 : a);
		}
		return r.write_shift(1, 0), r;
	}
	function m(e, t, n) {
		var r = e.l + t, i = u(e, t, n);
		if (i[1].t = "s", n.vers == 20768) {
			var a = e.read_shift(1);
			return i[1].v = e.read_shift(a, "utf8"), i;
		}
		return i[1].v = e.read_shift(r - e.l, "cstr"), i;
	}
	function h(e, t, n) {
		var r = u(e, t, n);
		return r[1].v = e.read_shift(2, "i"), r;
	}
	function g(e, t, n) {
		var r = q(7);
		return r.write_shift(1, d(n)), r.write_shift(2, t), r.write_shift(2, e), r.write_shift(2, n.v, "i"), r;
	}
	function _(e, t, n) {
		var r = u(e, t, n);
		return r[1].v = e.read_shift(8, "f"), r;
	}
	function v(e, t, n) {
		var r = q(13);
		return r.write_shift(1, d(n)), r.write_shift(2, t), r.write_shift(2, e), r.write_shift(8, n.v, "f"), r;
	}
	function y(e, t, n) {
		var r = e.l + t, i = u(e, t, n);
		if (i[1].v = e.read_shift(8, "f"), n.qpro) e.l = r;
		else {
			var a = e.read_shift(2);
			C(e.slice(e.l, e.l + a), i), e.l += a;
		}
		return i;
	}
	function b(e, t, n) {
		var r = t & 32768;
		return t &= -32769, t = (r ? e : 0) + (t >= 8192 ? t - 16384 : t), (r ? "" : "$") + (n ? Bi(t) : Ii(t));
	}
	var x = {
		31: ["NA", 0],
		33: ["ABS", 1],
		34: ["TRUNC", 1],
		35: ["SQRT", 1],
		36: ["LOG", 1],
		37: ["LN", 1],
		38: ["PI", 0],
		39: ["SIN", 1],
		40: ["COS", 1],
		41: ["TAN", 1],
		42: ["ATAN2", 2],
		43: ["ATAN", 1],
		44: ["ASIN", 1],
		45: ["ACOS", 1],
		46: ["EXP", 1],
		47: ["MOD", 2],
		49: ["ISNA", 1],
		50: ["ISERR", 1],
		51: ["FALSE", 0],
		52: ["TRUE", 0],
		53: ["RAND", 0],
		54: ["DATE", 3],
		63: ["ROUND", 2],
		64: ["TIME", 3],
		68: ["ISNUMBER", 1],
		69: ["ISTEXT", 1],
		70: ["LEN", 1],
		71: ["VALUE", 1],
		73: ["MID", 3],
		74: ["CHAR", 1],
		80: ["SUM", 69],
		81: ["AVERAGEA", 69],
		82: ["COUNTA", 69],
		83: ["MINA", 69],
		84: ["MAXA", 69],
		102: ["UPPER", 1],
		103: ["LOWER", 1],
		107: ["PROPER", 1],
		109: ["TRIM", 1],
		111: ["T", 1]
	}, S = /* @__PURE__ */ ".........+.-.*./.^.=.<>.<=.>=.<.>.....&.......".split(".");
	function C(e, t) {
		Di(e, 0);
		for (var n = [], r = 0, i = "", a = "", o = "", s = ""; e.l < e.length;) {
			var c = e[e.l++];
			switch (c) {
				case 0:
					n.push(e.read_shift(8, "f"));
					break;
				case 1:
					a = b(t[0].c, e.read_shift(2), !0), i = b(t[0].r, e.read_shift(2), !1), n.push(a + i);
					break;
				case 2:
					var l = b(t[0].c, e.read_shift(2), !0), u = b(t[0].r, e.read_shift(2), !1);
					a = b(t[0].c, e.read_shift(2), !0), i = b(t[0].r, e.read_shift(2), !1), n.push(l + u + ":" + a + i);
					break;
				case 3:
					if (e.l < e.length) {
						console.error("WK1 premature formula end");
						return;
					}
					break;
				case 4:
					n.push("(" + n.pop() + ")");
					break;
				case 5:
					n.push(e.read_shift(2));
					break;
				case 6:
					for (var d = ""; c = e[e.l++];) d += String.fromCharCode(c);
					n.push("\"" + d.replace(/"/g, "\"\"") + "\"");
					break;
				case 8:
					n.push("-" + n.pop());
					break;
				case 23:
					n.push("+" + n.pop());
					break;
				case 22:
					n.push("NOT(" + n.pop() + ")");
					break;
				case 20:
				case 21:
					s = n.pop(), o = n.pop(), n.push(["AND", "OR"][c - 20] + "(" + o + "," + s + ")");
					break;
				default: if (c < 32 && S[c]) s = n.pop(), o = n.pop(), n.push(o + S[c] + s);
				else if (x[c]) {
					if (r = x[c][1], r == 69 && (r = e[e.l++]), r > n.length) {
						console.error("WK1 bad formula parse 0x" + c.toString(16) + ":|" + n.join("|") + "|");
						return;
					}
					var f = n.slice(-r);
					n.length -= r, n.push(x[c][0] + "(" + f.join(",") + ")");
				} else if (c <= 7) return console.error("WK1 invalid opcode " + c.toString(16));
				else if (c <= 24) return console.error("WK1 unsupported op " + c.toString(16));
				else if (c <= 30) return console.error("WK1 invalid opcode " + c.toString(16));
				else if (c <= 115) return console.error("WK1 unsupported function opcode " + c.toString(16));
				else return console.error("WK1 unrecognized opcode " + c.toString(16));
			}
		}
		n.length == 1 ? t[1].f = "" + n[0] : console.error("WK1 bad formula parse |" + n.join("|") + "|");
	}
	function w(e) {
		var t = [
			{
				c: 0,
				r: 0
			},
			{
				t: "n",
				v: 0
			},
			0
		];
		return t[0].r = e.read_shift(2), t[3] = e[e.l++], t[0].c = e[e.l++], t;
	}
	function T(e, t) {
		var n = w(e, t);
		return n[1].t = "s", n[1].v = e.read_shift(t - 4, "cstr"), n;
	}
	function E(e, t, n, r) {
		var i = q(6 + r.length);
		i.write_shift(2, e), i.write_shift(1, n), i.write_shift(1, t), i.write_shift(1, 39);
		for (var a = 0; a < r.length; ++a) {
			var o = r.charCodeAt(a);
			i.write_shift(1, o >= 128 ? 95 : o);
		}
		return i.write_shift(1, 0), i;
	}
	function D(e, t) {
		var n = w(e, t);
		n[1].v = e.read_shift(2);
		var r = n[1].v >> 1;
		if (n[1].v & 1) switch (r & 7) {
			case 0:
				r = (r >> 3) * 5e3;
				break;
			case 1:
				r = (r >> 3) * 500;
				break;
			case 2:
				r = (r >> 3) / 20;
				break;
			case 3:
				r = (r >> 3) / 200;
				break;
			case 4:
				r = (r >> 3) / 2e3;
				break;
			case 5:
				r = (r >> 3) / 2e4;
				break;
			case 6:
				r = (r >> 3) / 16;
				break;
			case 7: r = (r >> 3) / 64;
		}
		return n[1].v = r, n;
	}
	function O(e, t) {
		var n = w(e, t), r = e.read_shift(4), i = e.read_shift(4), a = e.read_shift(2);
		if (a == 65535) return r === 0 && i === 3221225472 ? (n[1].t = "e", n[1].v = 15) : r === 0 && i === 3489660928 ? (n[1].t = "e", n[1].v = 42) : n[1].v = 0, n;
		var o = a & 32768;
		return a = (a & 32767) - 16446, n[1].v = (1 - o * 2) * (i * 2 ** (a + 32) + r * 2 ** a), n;
	}
	function k(e, t, n, r) {
		var i = q(14);
		if (i.write_shift(2, e), i.write_shift(1, n), i.write_shift(1, t), r == 0) return i.write_shift(4, 0), i.write_shift(4, 0), i.write_shift(2, 65535), i;
		var a = 0, o = 0, s = 0, c = 0;
		return r < 0 && (a = 1, r = -r), o = Math.log2(r) | 0, r /= 2 ** (o - 31), c = r >>> 0, c & 2147483648 || (r /= 2, ++o, c = r >>> 0), r -= c, c |= 2147483648, c >>>= 0, r *= 2 ** 32, s = r >>> 0, i.write_shift(4, s), i.write_shift(4, c), o += 16383 + (a ? 32768 : 0), i.write_shift(2, o), i;
	}
	function A(e, t) {
		var n = O(e, 14);
		return e.l += t - 14, n;
	}
	function j(e, t) {
		var n = w(e, t), r = e.read_shift(4);
		return n[1].v = r >> 6, n;
	}
	function ee(e, t) {
		var n = w(e, t), r = e.read_shift(8, "f");
		return n[1].v = r, n;
	}
	function M(e, t) {
		var n = ee(e, 12);
		return e.l += t - 12, n;
	}
	function te(e, t) {
		return e[e.l + t - 1] == 0 ? e.read_shift(t, "cstr") : "";
	}
	function ne(e, t) {
		var n = e[e.l++];
		n > t - 1 && (n = t - 1);
		for (var r = ""; r.length < n;) r += String.fromCharCode(e[e.l++]);
		return r;
	}
	function N(e, t, n) {
		if (!(!n.qpro || t < 21)) {
			var r = e.read_shift(1);
			return e.l += 17, e.l += 1, e.l += 2, [r, e.read_shift(t - 21, "cstr")];
		}
	}
	function re(e, t) {
		for (var n = {}, r = e.l + t; e.l < r;) {
			var i = e.read_shift(2);
			if (i == 14e3) {
				for (n[i] = [0, ""], n[i][0] = e.read_shift(2); e[e.l];) n[i][1] += String.fromCharCode(e[e.l]), e.l++;
				e.l++;
			}
		}
		return n;
	}
	function P(e, t) {
		var n = q(5 + e.length);
		n.write_shift(2, 14e3), n.write_shift(2, t);
		for (var r = 0; r < e.length; ++r) {
			var i = e.charCodeAt(r);
			n[n.l++] = i > 127 ? 95 : i;
		}
		return n[n.l++] = 0, n;
	}
	var F = {
		0: {
			n: "BOF",
			f: hs
		},
		1: { n: "EOF" },
		2: { n: "CALCMODE" },
		3: { n: "CALCORDER" },
		4: { n: "SPLIT" },
		5: { n: "SYNC" },
		6: {
			n: "RANGE",
			f: c
		},
		7: { n: "WINDOW1" },
		8: { n: "COLW1" },
		9: { n: "WINTWO" },
		10: { n: "COLW2" },
		11: { n: "NAME" },
		12: { n: "BLANK" },
		13: {
			n: "INTEGER",
			f: h
		},
		14: {
			n: "NUMBER",
			f: _
		},
		15: {
			n: "LABEL",
			f
		},
		16: {
			n: "FORMULA",
			f: y
		},
		24: { n: "TABLE" },
		25: { n: "ORANGE" },
		26: { n: "PRANGE" },
		27: { n: "SRANGE" },
		28: { n: "FRANGE" },
		29: { n: "KRANGE1" },
		32: { n: "HRANGE" },
		35: { n: "KRANGE2" },
		36: { n: "PROTEC" },
		37: { n: "FOOTER" },
		38: { n: "HEADER" },
		39: { n: "SETUP" },
		40: { n: "MARGINS" },
		41: { n: "LABELFMT" },
		42: { n: "TITLES" },
		43: { n: "SHEETJS" },
		45: { n: "GRAPH" },
		46: { n: "NGRAPH" },
		47: { n: "CALCCOUNT" },
		48: { n: "UNFORMATTED" },
		49: { n: "CURSORW12" },
		50: { n: "WINDOW" },
		51: {
			n: "STRING",
			f: m
		},
		55: { n: "PASSWORD" },
		56: { n: "LOCKED" },
		60: { n: "QUERY" },
		61: { n: "QUERYNAME" },
		62: { n: "PRINT" },
		63: { n: "PRINTNAME" },
		64: { n: "GRAPH2" },
		65: { n: "GRAPHNAME" },
		66: { n: "ZOOM" },
		67: { n: "SYMSPLIT" },
		68: { n: "NSROWS" },
		69: { n: "NSCOLS" },
		70: { n: "RULER" },
		71: { n: "NNAME" },
		72: { n: "ACOMM" },
		73: { n: "AMACRO" },
		74: { n: "PARSE" },
		102: { n: "PRANGES??" },
		103: { n: "RRANGES??" },
		104: { n: "FNAME??" },
		105: { n: "MRANGES??" },
		204: {
			n: "SHEETNAMECS",
			f: te
		},
		222: {
			n: "SHEETNAMELP",
			f: ne
		},
		255: {
			n: "BOF",
			f: hs
		},
		21506: {
			n: "WKSNF",
			f: hs
		},
		65535: { n: "" }
	}, I = {
		0: { n: "BOF" },
		1: { n: "EOF" },
		2: { n: "PASSWORD" },
		3: { n: "CALCSET" },
		4: { n: "WINDOWSET" },
		5: { n: "SHEETCELLPTR" },
		6: { n: "SHEETLAYOUT" },
		7: { n: "COLUMNWIDTH" },
		8: { n: "HIDDENCOLUMN" },
		9: { n: "USERRANGE" },
		10: { n: "SYSTEMRANGE" },
		11: { n: "ZEROFORCE" },
		12: { n: "SORTKEYDIR" },
		13: { n: "FILESEAL" },
		14: { n: "DATAFILLNUMS" },
		15: { n: "PRINTMAIN" },
		16: { n: "PRINTSTRING" },
		17: { n: "GRAPHMAIN" },
		18: { n: "GRAPHSTRING" },
		19: { n: "??" },
		20: { n: "ERRCELL" },
		21: { n: "NACELL" },
		22: {
			n: "LABEL16",
			f: T
		},
		23: {
			n: "NUMBER17",
			f: O
		},
		24: {
			n: "NUMBER18",
			f: D
		},
		25: {
			n: "FORMULA19",
			f: A
		},
		26: { n: "FORMULA1A" },
		27: {
			n: "XFORMAT",
			f: re
		},
		28: { n: "DTLABELMISC" },
		29: { n: "DTLABELCELL" },
		30: { n: "GRAPHWINDOW" },
		31: { n: "CPA" },
		32: { n: "LPLAUTO" },
		33: { n: "QUERY" },
		34: { n: "HIDDENSHEET" },
		35: { n: "??" },
		37: {
			n: "NUMBER25",
			f: j
		},
		38: { n: "??" },
		39: {
			n: "NUMBER27",
			f: ee
		},
		40: {
			n: "FORMULA28",
			f: M
		},
		142: { n: "??" },
		147: { n: "??" },
		150: { n: "??" },
		151: { n: "??" },
		152: { n: "??" },
		153: { n: "??" },
		154: { n: "??" },
		155: { n: "??" },
		156: { n: "??" },
		163: { n: "??" },
		174: { n: "??" },
		175: { n: "??" },
		176: { n: "??" },
		177: { n: "??" },
		184: { n: "??" },
		185: { n: "??" },
		186: { n: "??" },
		187: { n: "??" },
		188: { n: "??" },
		195: { n: "??" },
		201: { n: "??" },
		204: {
			n: "SHEETNAMECS",
			f: te
		},
		205: { n: "??" },
		206: { n: "??" },
		207: { n: "??" },
		208: { n: "??" },
		256: { n: "??" },
		259: { n: "??" },
		260: { n: "??" },
		261: { n: "??" },
		262: { n: "??" },
		263: { n: "??" },
		265: { n: "??" },
		266: { n: "??" },
		267: { n: "??" },
		268: { n: "??" },
		270: { n: "??" },
		271: { n: "??" },
		384: { n: "??" },
		389: { n: "??" },
		390: { n: "??" },
		393: { n: "??" },
		396: { n: "??" },
		512: { n: "??" },
		514: { n: "??" },
		513: { n: "??" },
		516: { n: "??" },
		517: { n: "??" },
		640: { n: "??" },
		641: { n: "??" },
		642: { n: "??" },
		643: { n: "??" },
		644: { n: "??" },
		645: { n: "??" },
		646: { n: "??" },
		647: { n: "??" },
		648: { n: "??" },
		658: { n: "??" },
		659: { n: "??" },
		660: { n: "??" },
		661: { n: "??" },
		662: { n: "??" },
		665: { n: "??" },
		666: { n: "??" },
		768: { n: "??" },
		772: { n: "??" },
		1537: {
			n: "SHEETINFOQP",
			f: N
		},
		1600: { n: "??" },
		1602: { n: "??" },
		1793: { n: "??" },
		1794: { n: "??" },
		1795: { n: "??" },
		1796: { n: "??" },
		1920: { n: "??" },
		2048: { n: "??" },
		2049: { n: "??" },
		2052: { n: "??" },
		2688: { n: "??" },
		10998: { n: "??" },
		12849: { n: "??" },
		28233: { n: "??" },
		28484: { n: "??" },
		65535: { n: "" }
	}, L = {
		5: "dd-mmm-yy",
		6: "dd-mmm",
		7: "mmm-yy",
		8: "mm/dd/yy",
		10: "hh:mm:ss AM/PM",
		11: "hh:mm AM/PM",
		14: "dd-mmm-yyyy",
		15: "mmm-yyyy",
		34: "0.00",
		50: "0.00;[Red]0.00",
		66: "0.00;(0.00)",
		82: "0.00;[Red](0.00)",
		162: "\"$\"#,##0.00;\\(\"$\"#,##0.00\\)",
		288: "0%",
		304: "0E+00",
		320: "# ?/?"
	};
	function ie(e) {
		var t = e.read_shift(2), n = e.read_shift(1);
		if (n != 0) throw "unsupported QPW string type " + n.toString(16);
		return e.read_shift(t, "sbcs-cont");
	}
	function R(e, t) {
		Di(e, 0);
		var n = t || {};
		ye != null && n.dense == null && (n.dense = ye);
		var r = {};
		n.dense && (r["!data"] = []);
		var i = [], a = "", o = {
			s: {
				r: -1,
				c: -1
			},
			e: {
				r: -1,
				c: -1
			}
		}, s = 0, c = 0, l = 0, u = 0, d = {
			SheetNames: [],
			Sheets: {}
		}, f = [];
		outer: for (; e.l < e.length;) {
			var p = e.read_shift(2), m = e.read_shift(2), h = e.slice(e.l, e.l + m);
			switch (Di(h, 0), p) {
				case 1:
					if (h.read_shift(4) != 962023505) throw "Bad QPW9 BOF!";
					break;
				case 2: break outer;
				case 8: break;
				case 10:
					for (var g = h.read_shift(4), _ = (h.length - h.l) / g | 0, v = 0; v < g; ++v) {
						var y = h.l + _, b = {};
						h.l += 2, b.numFmtId = h.read_shift(2), L[b.numFmtId] && (b.z = L[b.numFmtId]), h.l = y, f.push(b);
					}
					break;
				case 1025: break;
				case 1026: break;
				case 1031:
					for (h.l += 12; h.l < h.length;) s = h.read_shift(2), c = h.read_shift(1), i.push(h.read_shift(s, "cstr"));
					break;
				case 1032: break;
				case 1537:
					var x = h.read_shift(2);
					r = {}, n.dense && (r["!data"] = []), o.s.c = h.read_shift(2), o.e.c = h.read_shift(2), o.s.r = h.read_shift(4), o.e.r = h.read_shift(4), h.l += 4, h.l + 2 < h.length && (s = h.read_shift(2), c = h.read_shift(1), a = s == 0 ? "" : h.read_shift(s, "cstr")), a ||= Bi(x);
					break;
				case 1538:
					if (o.s.c > 255 || o.s.r > 999999) break;
					o.e.c < o.s.c && (o.e.c = o.s.c), o.e.r < o.s.r && (o.e.r = o.s.r), r["!ref"] = qi(o), Xx(d, r, a);
					break;
				case 2561:
					l = h.read_shift(2), o.e.c < l && (o.e.c = l), o.s.c > l && (o.s.c = l), u = h.read_shift(4), o.s.r > u && (o.s.r = u), u = h.read_shift(4), o.e.r < u && (o.e.r = u);
					break;
				case 3073:
					u = h.read_shift(4), s = h.read_shift(4), o.s.r > u && (o.s.r = u), o.e.r < u + s - 1 && (o.e.r = u + s - 1);
					for (var S = Bi(l); h.l < h.length;) {
						var C = { t: "z" }, w = h.read_shift(1), T = -1;
						w & 128 && (T = h.read_shift(2));
						var E = w & 64 ? h.read_shift(2) - 1 : 0;
						switch (w & 31) {
							case 0: break;
							case 1: break;
							case 2:
								C = {
									t: "n",
									v: h.read_shift(2)
								};
								break;
							case 3:
								C = {
									t: "n",
									v: h.read_shift(2, "i")
								};
								break;
							case 4:
								C = {
									t: "n",
									v: wa(h)
								};
								break;
							case 5:
								C = {
									t: "n",
									v: h.read_shift(8, "f")
								};
								break;
							case 7:
								C = {
									t: "s",
									v: i[c = h.read_shift(4) - 1]
								};
								break;
							case 8:
								C = {
									t: "n",
									v: h.read_shift(8, "f")
								}, h.l += 2, h.l += 4, isNaN(C.v) && (C = {
									t: "e",
									v: 15
								});
								break;
							default: throw "Unrecognized QPW cell type " + (w & 31);
						}
						T != -1 && (f[T - 1] || {}).z && (C.z = f[T - 1].z);
						var D = 0;
						if (w & 32) switch (w & 31) {
							case 2:
								D = h.read_shift(2);
								break;
							case 3:
								D = h.read_shift(2, "i");
								break;
							case 7:
								D = h.read_shift(2);
								break;
							default: throw "Unsupported delta for QPW cell type " + (w & 31);
						}
						if (!(!n.sheetStubs && C.t == "z")) {
							var O = vn(C);
							C.t == "n" && C.z && Nt(C.z) && n.cellDates && (O.v = dn(C.v), O.t = typeof O.v == "number" ? "n" : "d"), r["!data"] == null ? r[S + Ii(u)] = O : (r["!data"][u] || (r["!data"][u] = []), r["!data"][u][l] = O);
						}
						for (++u, --s; E-- > 0 && s >= 0;) {
							if (w & 32) switch (w & 31) {
								case 2:
									C = {
										t: "n",
										v: C.v + D & 65535
									};
									break;
								case 3:
									C = {
										t: "n",
										v: C.v + D & 65535
									}, C.v > 32767 && (C.v -= 65536);
									break;
								case 7:
									C = {
										t: "s",
										v: i[c = c + D >>> 0]
									};
									break;
								default: throw "Cannot apply delta for QPW cell type " + (w & 31);
							}
							else switch (w & 31) {
								case 1:
									C = { t: "z" };
									break;
								case 2:
									C = {
										t: "n",
										v: h.read_shift(2)
									};
									break;
								case 7:
									C = {
										t: "s",
										v: i[c = h.read_shift(4) - 1]
									};
									break;
								default: throw "Cannot apply repeat for QPW cell type " + (w & 31);
							}
							!n.sheetStubs && C.t == "z" || (r["!data"] == null ? r[S + Ii(u)] = C : (r["!data"][u] || (r["!data"][u] = []), r["!data"][u][l] = C)), ++u, --s;
						}
					}
					break;
				case 3074:
					l = h.read_shift(2), u = h.read_shift(4);
					var k = ie(h);
					r["!data"] == null ? r[Bi(l) + Ii(u)] = {
						t: "s",
						v: k
					} : (r["!data"][u] || (r["!data"][u] = []), r["!data"][u][l] = {
						t: "s",
						v: k
					});
			}
			e.l += m;
		}
		return d;
	}
	return {
		sheet_to_wk1: i,
		book_to_wk3: a,
		to_workbook: t
	};
})();
function $l(e) {
	var t = {}, n = e.match(rr), r = 0, i = !1;
	if (n) for (; r != n.length; ++r) {
		var a = G(n[r]);
		switch (a[0].replace(/<\w*:/g, "<")) {
			case "<condense": break;
			case "<extend": break;
			case "<shadow": if (!a.val) break;
			case "<shadow>":
			case "<shadow/>":
				t.shadow = 1;
				break;
			case "</shadow>": break;
			case "<charset":
				if (a.val == "1") break;
				t.cp = se[parseInt(a.val, 10)];
				break;
			case "<outline": if (!a.val) break;
			case "<outline>":
			case "<outline/>":
				t.outline = 1;
				break;
			case "</outline>": break;
			case "<rFont":
				t.name = a.val;
				break;
			case "<sz":
				t.sz = a.val;
				break;
			case "<strike": if (!a.val) break;
			case "<strike>":
			case "<strike/>":
				t.strike = 1;
				break;
			case "</strike>": break;
			case "<u":
				if (!a.val) break;
				switch (a.val) {
					case "double":
						t.uval = "double";
						break;
					case "singleAccounting":
						t.uval = "single-accounting";
						break;
					case "doubleAccounting": t.uval = "double-accounting";
				}
			case "<u>":
			case "<u/>":
				t.u = 1;
				break;
			case "</u>": break;
			case "<b": if (a.val == "0") break;
			case "<b>":
			case "<b/>":
				t.b = 1;
				break;
			case "</b>": break;
			case "<i": if (a.val == "0") break;
			case "<i>":
			case "<i/>":
				t.i = 1;
				break;
			case "</i>": break;
			case "<color":
				a.rgb && (t.color = a.rgb.slice(2, 8));
				break;
			case "<color>":
			case "<color/>":
			case "</color>": break;
			case "<family":
				t.family = a.val;
				break;
			case "<family>":
			case "<family/>":
			case "</family>": break;
			case "<vertAlign":
				t.valign = a.val;
				break;
			case "<vertAlign>":
			case "<vertAlign/>":
			case "</vertAlign>": break;
			case "<scheme": break;
			case "<scheme>":
			case "<scheme/>":
			case "</scheme>": break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>": break;
			case "<ext":
				i = !0;
				break;
			case "</ext>":
				i = !1;
				break;
			default: if (a[0].charCodeAt(1) !== 47 && !i) throw Error("Unrecognized rich format " + a[0]);
		}
	}
	return t;
}
var eu = /*#__PURE__*/ (function() {
	function e(e) {
		var t = Ln(e, "t");
		if (!t) return {
			t: "s",
			v: ""
		};
		var n = {
			t: "s",
			v: dr(t[1])
		}, r = Ln(e, "rPr");
		return r && (n.s = $l(r[1])), n;
	}
	var t = /<(?:\w+:)?r>/g, n = /<\/(?:\w+:)?r>/;
	return function(r) {
		return r.replace(t, "").split(n).map(e).filter(function(e) {
			return e.v;
		});
	};
})(), tu = /*#__PURE__*/ (function() {
	var e = /(\r\n|\n)/g;
	function t(e, t, n) {
		var r = [];
		e.u && r.push("text-decoration: underline;"), e.uval && r.push("text-underline-style:" + e.uval + ";"), e.sz && r.push("font-size:" + e.sz + "pt;"), e.outline && r.push("text-effect: outline;"), e.shadow && r.push("text-shadow: auto;"), t.push("<span style=\"" + r.join("") + "\">"), e.b && (t.push("<b>"), n.push("</b>")), e.i && (t.push("<i>"), n.push("</i>")), e.strike && (t.push("<s>"), n.push("</s>"));
		var i = e.valign || "";
		return i == "superscript" || i == "super" ? i = "sup" : i == "subscript" && (i = "sub"), i != "" && (t.push("<" + i + ">"), n.push("</" + i + ">")), n.push("</span>"), e;
	}
	function n(n) {
		var r = [
			[],
			n.v,
			[]
		];
		return n.v ? (n.s && t(n.s, r[0], r[2]), r[0].join("") + r[1].replace(e, "<br/>") + r[2].join("")) : "";
	}
	return function(e) {
		return e.map(n).join("");
	};
})(), nu = /<(?:\w+:)?t\b[^<>]*>([^<]*)<\/(?:\w+:)?t>/g, ru = /<(?:\w+:)?r\b[^<>]*>/;
function iu(e, t) {
	var n = !t || t.cellHTML, r = {};
	return e ? (e = e.replace(/\r\n?/g, "\n"), e.match(/^\s*<(?:\w+:)?t[^>]*>/) ? (r.t = dr(kr(e.slice(e.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || ""), !0), r.r = kr(e), n && (r.h = br(r.t))) : e.match(ru) && (r.r = kr(e), r.t = (zn(e, "rPh").match(nu) || []).map(function(e) {
		return dr(kr(e.replace(rr, "")), !0);
	}).join(""), n && (r.h = tu(eu(r.r)))), r) : { t: "" };
}
var au = /<(?:\w+:)?(?:si|sstItem)>/g, ou = /<\/(?:\w+:)?(?:si|sstItem)>/;
function su(e, t) {
	var n = [], r = "";
	if (!e) return n;
	e = hr(e);
	var i = Ln(e, "sst");
	if (i) {
		r = i[1].replace(au, "").split(ou);
		for (var a = 0; a != r.length; ++a) {
			var o = iu(r[a].trim(), t);
			o != null && (n[n.length] = o);
		}
		i = G(i[0].slice(0, i[0].indexOf(">"))), n.Count = i.count, n.Unique = i.uniqueCount;
	}
	return n;
}
var cu = /^\s|\s$|[\t\n\r]/;
function lu(e, t) {
	if (!t.bookSST) return "";
	var n = [er];
	n[n.length] = K("sst", null, {
		xmlns: Ur[0],
		count: e.Count,
		uniqueCount: e.Unique
	});
	for (var r = 0; r != e.length; ++r) if (e[r] != null) {
		var i = e[r], a = "<si>";
		i.r ? a += i.r : (a += "<t", i.t ||= "", typeof i.t != "string" && (i.t = String(i.t)), i.t.match(cu) && (a += " xml:space=\"preserve\""), a += ">" + _r(i.t) + "</t>"), a += "</si>", n[n.length] = a;
	}
	return n.length > 2 && (n[n.length] = "</sst>", n[1] = n[1].replace("/>", ">")), n.join("");
}
function uu(e) {
	return [e.read_shift(4), e.read_shift(4)];
}
function du(e, t) {
	var n = [], r = !1;
	return ki(e, function(e, i, a) {
		switch (a) {
			case 159:
				n.Count = e[0], n.Unique = e[1];
				break;
			case 19:
				n.push(e);
				break;
			case 160: return !0;
			case 35:
				r = !0;
				break;
			case 36:
				r = !1;
				break;
			default: if (i.T, !r || t.WTF) throw Error("Unexpected record 0x" + a.toString(16));
		}
	}), n;
}
function fu(e, t) {
	return t ||= q(8), t.write_shift(4, e.Count), t.write_shift(4, e.Unique), t;
}
var pu = ua;
function mu(e) {
	var t = Ai();
	J(t, 159, fu(e));
	for (var n = 0; n < e.length; ++n) J(t, 19, pu(e[n]));
	return J(t, 160), t.end();
}
function hu(e) {
	if (z !== void 0) return z.utils.encode(ae, e);
	for (var t = [], n = e.split(""), r = 0; r < n.length; ++r) t[r] = n[r].charCodeAt(0);
	return t;
}
function gu(e, t) {
	var n = {};
	return n.Major = e.read_shift(2), n.Minor = e.read_shift(2), t >= 4 && (e.l += t - 4), n;
}
function _u(e) {
	var t = {};
	return t.id = e.read_shift(0, "lpp4"), t.R = gu(e, 4), t.U = gu(e, 4), t.W = gu(e, 4), t;
}
function vu(e) {
	for (var t = e.read_shift(4), n = e.l + t - 4, r = {}, i = e.read_shift(4), a = []; i-- > 0;) a.push({
		t: e.read_shift(4),
		v: e.read_shift(0, "lpp4")
	});
	if (r.name = e.read_shift(0, "lpp4"), r.comps = a, e.l != n) throw Error("Bad DataSpaceMapEntry: " + e.l + " != " + n);
	return r;
}
function yu(e) {
	var t = [];
	e.l += 4;
	for (var n = e.read_shift(4); n-- > 0;) t.push(vu(e));
	return t;
}
function bu(e) {
	var t = [];
	e.l += 4;
	for (var n = e.read_shift(4); n-- > 0;) t.push(e.read_shift(0, "lpp4"));
	return t;
}
function xu(e) {
	var t = {};
	return e.read_shift(4), e.l += 4, t.id = e.read_shift(0, "lpp4"), t.name = e.read_shift(0, "lpp4"), t.R = gu(e, 4), t.U = gu(e, 4), t.W = gu(e, 4), t;
}
function Su(e) {
	var t = xu(e);
	if (t.ename = e.read_shift(0, "8lpp4"), t.blksz = e.read_shift(4), t.cmode = e.read_shift(4), e.read_shift(4) != 4) throw Error("Bad !Primary record");
	return t;
}
function Cu(e, t) {
	var n = e.l + t, r = {};
	r.Flags = e.read_shift(4) & 63, e.l += 4, r.AlgID = e.read_shift(4);
	var i = !1;
	switch (r.AlgID) {
		case 26126:
		case 26127:
		case 26128:
			i = r.Flags == 36;
			break;
		case 26625:
			i = r.Flags == 4;
			break;
		case 0:
			i = r.Flags == 16 || r.Flags == 4 || r.Flags == 36;
			break;
		default: throw "Unrecognized encryption algorithm: " + r.AlgID;
	}
	if (!i) throw Error("Encryption Flags/AlgID mismatch");
	return r.AlgIDHash = e.read_shift(4), r.KeySize = e.read_shift(4), r.ProviderType = e.read_shift(4), e.l += 8, r.CSPName = e.read_shift(n - e.l >> 1, "utf16le"), e.l = n, r;
}
function wu(e, t) {
	var n = {}, r = e.l + t;
	return e.l += 4, n.Salt = e.slice(e.l, e.l + 16), e.l += 16, n.Verifier = e.slice(e.l, e.l + 16), e.l += 16, e.read_shift(4), n.VerifierHash = e.slice(e.l, r), e.l = r, n;
}
function Tu(e) {
	var t = gu(e);
	switch (t.Minor) {
		case 2: return [t.Minor, Eu(e, t)];
		case 3: return [t.Minor, Du(e, t)];
		case 4: return [t.Minor, Ou(e, t)];
	}
	throw Error("ECMA-376 Encrypted file unrecognized Version: " + t.Minor);
}
function Eu(e) {
	if ((e.read_shift(4) & 63) != 36) throw Error("EncryptionInfo mismatch");
	return {
		t: "Std",
		h: Cu(e, e.read_shift(4)),
		v: wu(e, e.length - e.l)
	};
}
function Du() {
	throw Error("File is password-protected: ECMA-376 Extensible");
}
function Ou(e) {
	var t = [
		"saltSize",
		"blockSize",
		"keyBits",
		"hashSize",
		"cipherAlgorithm",
		"cipherChaining",
		"hashAlgorithm",
		"saltValue"
	];
	e.l += 4;
	var n = e.read_shift(e.length - e.l, "utf8"), r = {};
	return n.replace(rr, function(e) {
		var n = G(e);
		switch (sr(n[0])) {
			case "<?xml": break;
			case "<encryption":
			case "</encryption>": break;
			case "<keyData":
				t.forEach(function(e) {
					r[e] = n[e];
				});
				break;
			case "<dataIntegrity":
				r.encryptedHmacKey = n.encryptedHmacKey, r.encryptedHmacValue = n.encryptedHmacValue;
				break;
			case "<keyEncryptors>":
			case "<keyEncryptors":
				r.encs = [];
				break;
			case "</keyEncryptors>": break;
			case "<keyEncryptor":
				r.uri = n.uri;
				break;
			case "</keyEncryptor>": break;
			case "<encryptedKey":
				r.encs.push(n);
				break;
			default: throw n[0];
		}
	}), r;
}
function ku(e, t) {
	var n = {}, r = n.EncryptionVersionInfo = gu(e, 4);
	if (t -= 4, r.Minor != 2) throw Error("unrecognized minor version code: " + r.Minor);
	if (r.Major > 4 || r.Major < 2) throw Error("unrecognized major version code: " + r.Major);
	n.Flags = e.read_shift(4), t -= 4;
	var i = e.read_shift(4);
	return t -= 4, n.EncryptionHeader = Cu(e, i), t -= i, n.EncryptionVerifier = wu(e, t), n;
}
function Au(e) {
	var t = {}, n = t.EncryptionVersionInfo = gu(e, 4);
	if (n.Major != 1 || n.Minor != 1) throw "unrecognized version code " + n.Major + " : " + n.Minor;
	return t.Salt = e.read_shift(16), t.EncryptedVerifier = e.read_shift(16), t.EncryptedVerifierHash = e.read_shift(16), t;
}
function ju(e) {
	var t = 0, n, r = hu(e), i = r.length + 1, a, o, s, c, l;
	for (n = Oe(i), n[0] = r.length, a = 1; a != i; ++a) n[a] = r[a - 1];
	for (a = i - 1; a >= 0; --a) o = n[a], s = t & 16384 ? 1 : 0, c = t << 1 & 32767, l = s | c, t = l ^ o;
	return t ^ 52811;
}
var Mu = /*#__PURE__*/ (function() {
	var e = [
		187,
		255,
		255,
		186,
		255,
		255,
		185,
		128,
		0,
		190,
		15,
		0,
		191,
		15,
		0
	], t = [
		57840,
		7439,
		52380,
		33984,
		4364,
		3600,
		61902,
		12606,
		6258,
		57657,
		54287,
		34041,
		10252,
		43370,
		20163
	], n = [
		44796,
		19929,
		39858,
		10053,
		20106,
		40212,
		10761,
		31585,
		63170,
		64933,
		60267,
		50935,
		40399,
		11199,
		17763,
		35526,
		1453,
		2906,
		5812,
		11624,
		23248,
		885,
		1770,
		3540,
		7080,
		14160,
		28320,
		56640,
		55369,
		41139,
		20807,
		41614,
		21821,
		43642,
		17621,
		28485,
		56970,
		44341,
		19019,
		38038,
		14605,
		29210,
		60195,
		50791,
		40175,
		10751,
		21502,
		43004,
		24537,
		18387,
		36774,
		3949,
		7898,
		15796,
		31592,
		63184,
		47201,
		24803,
		49606,
		37805,
		14203,
		28406,
		56812,
		17824,
		35648,
		1697,
		3394,
		6788,
		13576,
		27152,
		43601,
		17539,
		35078,
		557,
		1114,
		2228,
		4456,
		30388,
		60776,
		51953,
		34243,
		7079,
		14158,
		28316,
		14128,
		28256,
		56512,
		43425,
		17251,
		34502,
		7597,
		13105,
		26210,
		52420,
		35241,
		883,
		1766,
		3532,
		4129,
		8258,
		16516,
		33032,
		4657,
		9314,
		18628
	], r = function(e) {
		return (e / 2 | e * 128) & 255;
	}, i = function(e, t) {
		return r(e ^ t);
	}, a = function(e) {
		for (var r = t[e.length - 1], i = 104, a = e.length - 1; a >= 0; --a) for (var o = e[a], s = 0; s != 7; ++s) o & 64 && (r ^= n[i]), o *= 2, --i;
		return r;
	};
	return function(t) {
		for (var n = hu(t), r = a(n), o = n.length, s = Oe(16), c = 0; c != 16; ++c) s[c] = 0;
		var l, u, d;
		for ((o & 1) == 1 && (l = r >> 8, s[o] = i(e[0], l), --o, l = r & 255, u = n[n.length - 1], s[o] = i(u, l)); o > 0;) --o, l = r >> 8, s[o] = i(n[o], l), --o, l = r & 255, s[o] = i(n[o], l);
		for (o = 15, d = 15 - n.length; d > 0;) l = r >> 8, s[o] = i(e[d], l), --o, --d, l = r & 255, s[o] = i(n[o], l), --o, --d;
		return s;
	};
})(), Nu = function(e, t, n, r, i) {
	i ||= t, r ||= Mu(e);
	var a, o;
	for (a = 0; a != t.length; ++a) o = t[a], o ^= r[n], o = (o >> 5 | o << 3) & 255, i[a] = o, ++n;
	return [
		i,
		n,
		r
	];
}, Pu = function(e) {
	var t = 0, n = Mu(e);
	return function(e) {
		var r = Nu("", e, t, n);
		return t = r[1], r[0];
	};
};
function Fu(e, t, n, r) {
	var i = {
		key: hs(e),
		verificationBytes: hs(e)
	};
	return n.password && (i.verifier = ju(n.password)), r.valid = i.verificationBytes === i.verifier, r.valid && (r.insitu = Pu(n.password)), i;
}
function Iu(e, t, n) {
	var r = n || {};
	return r.Info = e.read_shift(2), e.l -= 2, r.Data = r.Info === 1 ? Au(e, t) : ku(e, t), r;
}
function Lu(e, t, n) {
	var r = { Type: n.biff >= 8 ? e.read_shift(2) : 0 };
	return r.Type ? Iu(e, t - 2, r) : Fu(e, n.biff >= 8 ? t : t - 2, n, r), r;
}
function Ru(e, t) {
	switch (t.type) {
		case "base64": return zu(Te(e), t);
		case "binary": return zu(e, t);
		case "buffer": return zu(V && Buffer.isBuffer(e) ? e.toString("binary") : Me(e), t);
		case "array": return zu(_n(e), t);
	}
	throw Error("Unrecognized type " + t.type);
}
function zu(e, t) {
	var n = t || {}, r = {}, i = n.dense;
	i && (r["!data"] = []);
	var a = Nn(e, "\\trowd", "\\row");
	if (!a) throw Error("RTF missing table");
	var o = {
		s: {
			c: 0,
			r: 0
		},
		e: {
			c: 0,
			r: a.length - 1
		}
	}, s = [];
	return a.forEach(function(e, t) {
		i && (s = r["!data"][t] = []);
		for (var a = /\\[\w\-]+\b/g, c = 0, l, u = -1, d = []; (l = a.exec(e)) != null;) {
			var f = e.slice(c, a.lastIndex - l[0].length);
			switch (f.charCodeAt(0) == 32 && (f = f.slice(1)), f.length && d.push(f), l[0]) {
				case "\\cell":
					if (++u, d.length) {
						var p = {
							v: d.join(""),
							t: "s"
						};
						p.v == "TRUE" || p.v == "FALSE" ? (p.v = p.v == "TRUE", p.t = "b") : isNaN(bn(p.v)) ? ao[p.v] != null && (p.t = "e", p.w = p.v, p.v = ao[p.v]) : (p.t = "n", n.cellText !== !1 && (p.w = p.v), p.v = bn(p.v)), i ? s[u] = p : r[Gi({
							r: t,
							c: u
						})] = p;
					}
					d = [];
					break;
				case "\\par": d.push("\n");
			}
			c = a.lastIndex;
		}
		u > o.e.c && (o.e.c = u);
	}), r["!ref"] = qi(o), r;
}
function Bu(e, t) {
	var n = $i(Ru(e, t), t);
	return n.bookType = "rtf", n;
}
function Vu(e, t) {
	var n = ["{\\rtf1\\ansi"];
	if (!e["!ref"]) return n[0] + "}";
	for (var r = Xi(e["!ref"]), i, a = e["!data"] != null, o = [], s = r.s.r; s <= r.e.r; ++s) {
		n.push("\\trowd\\trautofit1");
		for (var c = r.s.c; c <= r.e.c; ++c) n.push("\\cellx" + (c + 1));
		for (n.push("\\pard\\intbl"), a && (o = e["!data"][s] || []), c = r.s.c; c <= r.e.c; ++c) {
			var l = Gi({
				r: s,
				c
			});
			if (i = a ? o[c] : e[l], !i || i.v == null && (!i.f || i.F)) {
				n.push(" \\cell");
				continue;
			}
			n.push(" " + (i.w || (Qi(i), i.w) || "").replace(/[\r\n]/g, "\\par ")), n.push("\\cell");
		}
		n.push("\\pard\\intbl\\row");
	}
	return n.join("") + "}";
}
function Hu(e) {
	var t = e.slice(+(e[0] === "#")).slice(0, 6);
	return [
		parseInt(t.slice(0, 2), 16),
		parseInt(t.slice(2, 4), 16),
		parseInt(t.slice(4, 6), 16)
	];
}
function Uu(e) {
	for (var t = 0, n = 1; t != 3; ++t) n = n * 256 + (e[t] > 255 ? 255 : e[t] < 0 ? 0 : e[t]);
	return n.toString(16).toUpperCase().slice(1);
}
function Wu(e) {
	var t = e[0] / 255, n = e[1] / 255, r = e[2] / 255, i = Math.max(t, n, r), a = Math.min(t, n, r), o = i - a;
	if (o === 0) return [
		0,
		0,
		t
	];
	var s = 0, c = 0, l = i + a;
	switch (c = o / (l > 1 ? 2 - l : l), i) {
		case t:
			s = ((n - r) / o + 6) % 6;
			break;
		case n:
			s = (r - t) / o + 2;
			break;
		case r: s = (t - n) / o + 4;
	}
	return [
		s / 6,
		c,
		l / 2
	];
}
function Gu(e) {
	var t = e[0], n = e[1], r = e[2], i = n * 2 * (r < .5 ? r : 1 - r), a = r - i / 2, o = [
		a,
		a,
		a
	], s = 6 * t, c;
	if (n !== 0) switch (s | 0) {
		case 0:
		case 6:
			c = i * s, o[0] += i, o[1] += c;
			break;
		case 1:
			c = i * (2 - s), o[0] += c, o[1] += i;
			break;
		case 2:
			c = i * (s - 2), o[1] += i, o[2] += c;
			break;
		case 3:
			c = i * (4 - s), o[1] += c, o[2] += i;
			break;
		case 4:
			c = i * (s - 4), o[2] += i, o[0] += c;
			break;
		case 5: c = i * (6 - s), o[2] += c, o[0] += i;
	}
	for (var l = 0; l != 3; ++l) o[l] = Math.round(o[l] * 255);
	return o;
}
function Ku(e, t) {
	if (t === 0) return e;
	var n = Wu(Hu(e));
	return t < 0 ? n[2] *= 1 + t : n[2] = 1 - (1 - n[2]) * (1 - t), Uu(Gu(n));
}
var qu = 6, Ju = 15, Yu = 1, Xu = qu;
function Zu(e) {
	return Math.floor((e + Math.round(128 / Xu) / 256) * Xu);
}
function Qu(e) {
	return Math.floor((e - 5) / Xu * 100 + .5) / 100;
}
function $u(e) {
	return Math.round((e * Xu + 5) / Xu * 256) / 256;
}
function ed(e) {
	return $u(Qu(Zu(e)));
}
function td(e) {
	var t = Math.abs(e - ed(e)), n = Xu;
	if (t > .005) for (Xu = Yu; Xu < Ju; ++Xu) Math.abs(e - ed(e)) <= t && (t = Math.abs(e - ed(e)), n = Xu);
	Xu = n;
}
function nd(e) {
	e.width ? (e.wpx = Zu(e.width), e.wch = Qu(e.wpx), e.MDW = Xu) : e.wpx ? (e.wch = Qu(e.wpx), e.width = $u(e.wch), e.MDW = Xu) : typeof e.wch == "number" && (e.width = $u(e.wch), e.wpx = Zu(e.width), e.MDW = Xu), e.customWidth && delete e.customWidth;
}
var rd = 96;
function id(e) {
	return e * 96 / rd;
}
function ad(e) {
	return e * rd / 96;
}
var od = {
	None: "none",
	Solid: "solid",
	Gray50: "mediumGray",
	Gray75: "darkGray",
	Gray25: "lightGray",
	HorzStripe: "darkHorizontal",
	VertStripe: "darkVertical",
	ReverseDiagStripe: "darkDown",
	DiagStripe: "darkUp",
	DiagCross: "darkGrid",
	ThickDiagCross: "darkTrellis",
	ThinHorzStripe: "lightHorizontal",
	ThinVertStripe: "lightVertical",
	ThinReverseDiagStripe: "lightDown",
	ThinHorzCross: "lightGrid"
};
function sd(e, t, n, r) {
	t.Borders = [];
	var i = {}, a = !1;
	(e.match(rr) || []).forEach(function(e) {
		var n = G(e);
		switch (sr(n[0])) {
			case "<borders":
			case "<borders>":
			case "</borders>": break;
			case "<border":
			case "<border>":
			case "<border/>":
				i = {}, n.diagonalUp && (i.diagonalUp = wr(n.diagonalUp)), n.diagonalDown && (i.diagonalDown = wr(n.diagonalDown)), t.Borders.push(i);
				break;
			case "</border>": break;
			case "<left/>": break;
			case "<left":
			case "<left>": break;
			case "</left>": break;
			case "<right/>": break;
			case "<right":
			case "<right>": break;
			case "</right>": break;
			case "<top/>": break;
			case "<top":
			case "<top>": break;
			case "</top>": break;
			case "<bottom/>": break;
			case "<bottom":
			case "<bottom>": break;
			case "</bottom>": break;
			case "<diagonal":
			case "<diagonal>":
			case "<diagonal/>": break;
			case "</diagonal>": break;
			case "<horizontal":
			case "<horizontal>":
			case "<horizontal/>": break;
			case "</horizontal>": break;
			case "<vertical":
			case "<vertical>":
			case "<vertical/>": break;
			case "</vertical>": break;
			case "<start":
			case "<start>":
			case "<start/>": break;
			case "</start>": break;
			case "<end":
			case "<end>":
			case "<end/>": break;
			case "</end>": break;
			case "<color":
			case "<color>": break;
			case "<color/>":
			case "</color>": break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>": break;
			case "<ext":
				a = !0;
				break;
			case "</ext>":
				a = !1;
				break;
			default: if (r && r.WTF && !a) throw Error("unrecognized " + n[0] + " in borders");
		}
	});
}
function cd(e, t, n, r) {
	t.Fills = [];
	var i = {}, a = !1;
	(e.match(rr) || []).forEach(function(e) {
		var n = G(e);
		switch (sr(n[0])) {
			case "<fills":
			case "<fills>":
			case "</fills>": break;
			case "<fill>":
			case "<fill":
			case "<fill/>":
				i = {}, t.Fills.push(i);
				break;
			case "</fill>": break;
			case "<gradientFill>": break;
			case "<gradientFill":
			case "</gradientFill>":
				t.Fills.push(i), i = {};
				break;
			case "<patternFill":
			case "<patternFill>":
				n.patternType && (i.patternType = n.patternType);
				break;
			case "<patternFill/>":
			case "</patternFill>": break;
			case "<bgColor":
				i.bgColor || (i.bgColor = {}), n.indexed && (i.bgColor.indexed = parseInt(n.indexed, 10)), n.theme && (i.bgColor.theme = parseInt(n.theme, 10)), n.tint && (i.bgColor.tint = parseFloat(n.tint)), n.rgb && (i.bgColor.rgb = n.rgb.slice(-6));
				break;
			case "<bgColor/>":
			case "</bgColor>": break;
			case "<fgColor":
				i.fgColor || (i.fgColor = {}), n.theme && (i.fgColor.theme = parseInt(n.theme, 10)), n.tint && (i.fgColor.tint = parseFloat(n.tint)), n.rgb != null && (i.fgColor.rgb = n.rgb.slice(-6));
				break;
			case "<fgColor/>":
			case "</fgColor>": break;
			case "<stop":
			case "<stop/>": break;
			case "</stop>": break;
			case "<color":
			case "<color/>": break;
			case "</color>": break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>": break;
			case "<ext":
				a = !0;
				break;
			case "</ext>":
				a = !1;
				break;
			default: if (r && r.WTF && !a) throw Error("unrecognized " + n[0] + " in fills");
		}
	});
}
function ld(e, t, n, r) {
	t.Fonts = [];
	var i = {}, a = !1;
	(e.match(rr) || []).forEach(function(e) {
		var o = G(e);
		switch (sr(o[0])) {
			case "<fonts":
			case "<fonts>":
			case "</fonts>": break;
			case "<font":
			case "<font>": break;
			case "</font>":
			case "<font/>":
				t.Fonts.push(i), i = {};
				break;
			case "<name":
				o.val && (i.name = kr(o.val));
				break;
			case "<name/>":
			case "</name>": break;
			case "<b":
				i.bold = o.val ? wr(o.val) : 1;
				break;
			case "<b/>":
				i.bold = 1;
				break;
			case "</b>":
			case "</b": break;
			case "<i":
				i.italic = o.val ? wr(o.val) : 1;
				break;
			case "<i/>":
				i.italic = 1;
				break;
			case "</i>":
			case "</i": break;
			case "<u":
				switch (o.val) {
					case "none":
						i.underline = 0;
						break;
					case "single":
						i.underline = 1;
						break;
					case "double":
						i.underline = 2;
						break;
					case "singleAccounting":
						i.underline = 33;
						break;
					case "doubleAccounting": i.underline = 34;
				}
				break;
			case "<u/>":
				i.underline = 1;
				break;
			case "</u>":
			case "</u": break;
			case "<strike":
				i.strike = o.val ? wr(o.val) : 1;
				break;
			case "<strike/>":
				i.strike = 1;
				break;
			case "</strike>":
			case "</strike": break;
			case "<outline":
				i.outline = o.val ? wr(o.val) : 1;
				break;
			case "<outline/>":
				i.outline = 1;
				break;
			case "</outline>":
			case "</outline": break;
			case "<shadow":
				i.shadow = o.val ? wr(o.val) : 1;
				break;
			case "<shadow/>":
				i.shadow = 1;
				break;
			case "</shadow>":
			case "</shadow": break;
			case "<condense":
				i.condense = o.val ? wr(o.val) : 1;
				break;
			case "<condense/>":
				i.condense = 1;
				break;
			case "</condense>":
			case "</condense": break;
			case "<extend":
				i.extend = o.val ? wr(o.val) : 1;
				break;
			case "<extend/>":
				i.extend = 1;
				break;
			case "</extend>":
			case "</extend": break;
			case "<sz":
				o.val && (i.sz = +o.val);
				break;
			case "<sz/>":
			case "</sz>":
			case "</sz": break;
			case "<vertAlign":
				o.val && (i.vertAlign = o.val);
				break;
			case "<vertAlign/>":
			case "</vertAlign>":
			case "</vertAlign": break;
			case "<family":
				o.val && (i.family = parseInt(o.val, 10));
				break;
			case "<family/>":
			case "</family>":
			case "</family": break;
			case "<scheme":
				o.val && (i.scheme = o.val);
				break;
			case "<scheme/>":
			case "</scheme>":
			case "</scheme": break;
			case "<charset":
				if (o.val == "1") break;
				o.codepage = se[parseInt(o.val, 10)];
				break;
			case "<charset/>":
			case "</charset>":
			case "</charset": break;
			case "<color":
				if (i.color || (i.color = {}), o.auto && (i.color.auto = wr(o.auto)), o.rgb) i.color.rgb = o.rgb.slice(-6);
				else if (o.indexed) {
					i.color.index = parseInt(o.indexed, 10);
					var s = ro[i.color.index];
					i.color.index == 81 && (s = ro[1]), s ||= ro[1], i.color.rgb = s[0].toString(16) + s[1].toString(16) + s[2].toString(16);
				} else o.theme && (i.color.theme = parseInt(o.theme, 10), o.tint && (i.color.tint = parseFloat(o.tint)), o.theme && n.themeElements && n.themeElements.clrScheme && (i.color.rgb = Ku(n.themeElements.clrScheme[i.color.theme].rgb, i.color.tint || 0)));
				break;
			case "<color/>":
			case "</color>":
			case "</color": break;
			case "<AlternateContent":
				a = !0;
				break;
			case "</AlternateContent>":
			case "</AlternateContent":
				a = !1;
				break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>": break;
			case "<ext":
				a = !0;
				break;
			case "</ext>":
				a = !1;
				break;
			default: if (r && r.WTF && !a) throw Error("unrecognized " + o[0] + " in fonts");
		}
	});
}
function ud(e, t, n) {
	t.NumberFmt = [];
	for (var r = tn(U), i = 0; i < r.length; ++i) t.NumberFmt[r[i]] = U[r[i]];
	var a = e.match(rr);
	if (a) for (i = 0; i < a.length; ++i) {
		var o = G(a[i]);
		switch (sr(o[0])) {
			case "<numFmts":
			case "</numFmts>":
			case "<numFmts/>":
			case "<numFmts>": break;
			case "<numFmt":
				var s = dr(kr(o.formatCode)), c = parseInt(o.numFmtId, 10);
				if (t.NumberFmt[c] = s, c > 0) {
					if (c > 392) {
						for (c = 392; c > 60 && t.NumberFmt[c] != null; --c);
						t.NumberFmt[c] = s;
					}
					Jt(s, c);
				}
				break;
			case "</numFmt>": break;
			default: if (n.WTF) throw Error("unrecognized " + o[0] + " in numFmts");
		}
	}
}
function dd(e) {
	var t = ["<numFmts>"];
	return [
		[5, 8],
		[23, 26],
		[41, 44],
		[50, 392]
	].forEach(function(n) {
		for (var r = n[0]; r <= n[1]; ++r) e[r] != null && (t[t.length] = K("numFmt", null, {
			numFmtId: r,
			formatCode: vr(e[r])
		}));
	}), t.length === 1 ? "" : (t[t.length] = "</numFmts>", t[0] = K("numFmts", null, { count: t.length - 2 }).replace("/>", ">"), t.join(""));
}
var fd = [
	"numFmtId",
	"fillId",
	"fontId",
	"borderId",
	"xfId"
], pd = [
	"applyAlignment",
	"applyBorder",
	"applyFill",
	"applyFont",
	"applyNumberFormat",
	"applyProtection",
	"pivotButton",
	"quotePrefix"
];
function md(e, t, n) {
	t.CellXf = [];
	var r, i = !1;
	(e.match(rr) || []).forEach(function(e) {
		var a = G(e), o = 0;
		switch (sr(a[0])) {
			case "<cellXfs":
			case "<cellXfs>":
			case "<cellXfs/>":
			case "</cellXfs>": break;
			case "<xf":
			case "<xf/>":
			case "<xf>":
				for (r = a, delete r[0], o = 0; o < fd.length; ++o) r[fd[o]] && (r[fd[o]] = parseInt(r[fd[o]], 10));
				for (o = 0; o < pd.length; ++o) r[pd[o]] && (r[pd[o]] = wr(r[pd[o]]));
				if (t.NumberFmt && r.numFmtId > 392) {
					for (o = 392; o > 60; --o) if (t.NumberFmt[r.numFmtId] == t.NumberFmt[o]) {
						r.numFmtId = o;
						break;
					}
				}
				t.CellXf.push(r);
				break;
			case "</xf>": break;
			case "<alignment":
			case "<alignment/>":
			case "<alignment>":
				var s = {};
				a.vertical && (s.vertical = a.vertical), a.horizontal && (s.horizontal = a.horizontal), a.textRotation != null && (s.textRotation = a.textRotation), a.indent && (s.indent = a.indent), a.wrapText && (s.wrapText = wr(a.wrapText)), r.alignment = s;
				break;
			case "</alignment>": break;
			case "<protection":
			case "<protection>": break;
			case "</protection>":
			case "<protection/>": break;
			case "<AlternateContent":
			case "<AlternateContent>":
				i = !0;
				break;
			case "</AlternateContent>":
				i = !1;
				break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>": break;
			case "<ext":
				i = !0;
				break;
			case "</ext>":
				i = !1;
				break;
			default: if (n && n.WTF && !i) throw Error("unrecognized " + a[0] + " in cellXfs");
		}
	});
}
function hd(e) {
	var t = [];
	return t[t.length] = K("cellXfs", null), e.forEach(function(e) {
		t[t.length] = K("xf", null, e);
	}), t[t.length] = "</cellXfs>", t.length === 2 ? "" : (t[0] = K("cellXfs", null, { count: t.length - 2 }).replace("/>", ">"), t.join(""));
}
var gd = /*#__PURE__*/ (function() {
	return function(e, t, n) {
		var r = {};
		if (!e) return r;
		e = Mn(Pn(e, "<!--", "-->"));
		var i;
		return (i = Ln(e, "numFmts")) && ud(i[0], r, n), (i = Ln(e, "fonts")) && ld(i[0], r, t, n), (i = Ln(e, "fills")) && cd(i[0], r, t, n), (i = Ln(e, "borders")) && sd(i[0], r, t, n), (i = Ln(e, "cellXfs")) && md(i[0], r, n), r;
	};
})();
function _d(e, t) {
	var n = [er, K("styleSheet", null, {
		xmlns: Ur[0],
		"xmlns:vt": Hr.vt
	})], r;
	return e.SSF && (r = dd(e.SSF)) != null && (n[n.length] = r), n[n.length] = "<fonts count=\"1\"><font><sz val=\"12\"/><color theme=\"1\"/><name val=\"Calibri\"/><family val=\"2\"/><scheme val=\"minor\"/></font></fonts>", n[n.length] = "<fills count=\"2\"><fill><patternFill patternType=\"none\"/></fill><fill><patternFill patternType=\"gray125\"/></fill></fills>", n[n.length] = "<borders count=\"1\"><border><left/><right/><top/><bottom/><diagonal/></border></borders>", n[n.length] = "<cellStyleXfs count=\"1\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\"/></cellStyleXfs>", (r = hd(t.cellXfs)) && (n[n.length] = r), n[n.length] = "<cellStyles count=\"1\"><cellStyle name=\"Normal\" xfId=\"0\" builtinId=\"0\"/></cellStyles>", n[n.length] = "<dxfs count=\"0\"/>", n[n.length] = "<tableStyles count=\"0\" defaultTableStyle=\"TableStyleMedium9\" defaultPivotStyle=\"PivotStyleMedium4\"/>", n.length > 2 && (n[n.length] = "</styleSheet>", n[1] = n[1].replace("/>", ">")), n.join("");
}
function vd(e, t) {
	return [e.read_shift(2), aa(e, t - 2)];
}
function yd(e, t, n) {
	n ||= q(6 + 4 * t.length), n.write_shift(2, e), oa(t, n);
	var r = n.length > n.l ? n.slice(0, n.l) : n;
	return n.l ?? (n.l = n.length), r;
}
function bd(e, t, n) {
	var r = {};
	r.sz = e.read_shift(2) / 20;
	var i = Pa(e, 2, n);
	switch (i.fItalic && (r.italic = 1), i.fCondense && (r.condense = 1), i.fExtend && (r.extend = 1), i.fShadow && (r.shadow = 1), i.fOutline && (r.outline = 1), i.fStrikeout && (r.strike = 1), e.read_shift(2) === 700 && (r.bold = 1), e.read_shift(2)) {
		case 1:
			r.vertAlign = "superscript";
			break;
		case 2: r.vertAlign = "subscript";
	}
	var a = e.read_shift(1);
	a != 0 && (r.underline = a);
	var o = e.read_shift(1);
	o > 0 && (r.family = o);
	var s = e.read_shift(1);
	switch (s > 0 && (r.charset = s), e.l++, r.color = Ma(e, 8), e.read_shift(1)) {
		case 1:
			r.scheme = "major";
			break;
		case 2: r.scheme = "minor";
	}
	return r.name = aa(e, t - 21), r;
}
function xd(e, t) {
	t ||= q(153), t.write_shift(2, e.sz * 20), Fa(e, t), t.write_shift(2, e.bold ? 700 : 400);
	var n = 0;
	e.vertAlign == "superscript" ? n = 1 : e.vertAlign == "subscript" && (n = 2), t.write_shift(2, n), t.write_shift(1, e.underline || 0), t.write_shift(1, e.family || 0), t.write_shift(1, e.charset || 0), t.write_shift(1, 0), Na(e.color, t);
	var r = 0;
	return e.scheme == "major" && (r = 1), e.scheme == "minor" && (r = 2), t.write_shift(1, r), oa(e.name, t), t.length > t.l ? t.slice(0, t.l) : t;
}
var Sd = [
	"none",
	"solid",
	"mediumGray",
	"darkGray",
	"lightGray",
	"darkHorizontal",
	"darkVertical",
	"darkDown",
	"darkUp",
	"darkGrid",
	"darkTrellis",
	"lightHorizontal",
	"lightVertical",
	"lightDown",
	"lightUp",
	"lightGrid",
	"lightTrellis",
	"gray125",
	"gray0625"
], Cd, wd = Oi;
function Td(e, t) {
	t ||= q(84), Cd ||= rn(Sd);
	var n = Cd[e.patternType];
	n ??= 40, t.write_shift(4, n);
	var r = 0;
	if (n != 40) for (Na({ auto: 1 }, t), Na({ auto: 1 }, t); r < 12; ++r) t.write_shift(4, 0);
	else {
		for (; r < 4; ++r) t.write_shift(4, 0);
		for (; r < 12; ++r) t.write_shift(4, 0);
	}
	return t.length > t.l ? t.slice(0, t.l) : t;
}
function Ed(e, t) {
	var n = e.l + t, r = e.read_shift(2), i = e.read_shift(2);
	return e.l = n, {
		ixfe: r,
		numFmtId: i
	};
}
function Dd(e, t, n) {
	return n ||= q(16), n.write_shift(2, t || 0), n.write_shift(2, e.numFmtId || 0), n.write_shift(2, 0), n.write_shift(2, 0), n.write_shift(2, 0), n.write_shift(1, 0), n.write_shift(1, 0), n.write_shift(1, 0), n.write_shift(1, 0), n.write_shift(1, 0), n.write_shift(1, 0), n;
}
function Od(e, t) {
	return t ||= q(10), t.write_shift(1, 0), t.write_shift(1, 0), t.write_shift(4, 0), t.write_shift(4, 0), t;
}
var kd = Oi;
function Ad(e, t) {
	return t ||= q(51), t.write_shift(1, 0), Od(null, t), Od(null, t), Od(null, t), Od(null, t), Od(null, t), t.length > t.l ? t.slice(0, t.l) : t;
}
function jd(e, t) {
	return t ||= q(52), t.write_shift(4, e.xfId), t.write_shift(2, 1), t.write_shift(1, +e.builtinId), t.write_shift(1, 0), ba(e.name || "", t), t.length > t.l ? t.slice(0, t.l) : t;
}
function Md(e, t, n) {
	var r = q(2052);
	return r.write_shift(4, e), ba(t, r), ba(n, r), r.length > r.l ? r.slice(0, r.l) : r;
}
function Nd(e, t, n) {
	var r = {};
	for (var i in r.NumberFmt = [], U) r.NumberFmt[i] = U[i];
	r.CellXf = [], r.Fonts = [];
	var a = [], o = !1;
	return ki(e, function(e, i, s) {
		switch (s) {
			case 44:
				r.NumberFmt[e[0]] = e[1], Jt(e[1], e[0]);
				break;
			case 43:
				r.Fonts.push(e), e.color.theme != null && t && t.themeElements && t.themeElements.clrScheme && (e.color.rgb = Ku(t.themeElements.clrScheme[e.color.theme].rgb, e.color.tint || 0));
				break;
			case 1025: break;
			case 45: break;
			case 46: break;
			case 47:
				a[a.length - 1] == 617 && r.CellXf.push(e);
				break;
			case 48:
			case 507:
			case 572:
			case 475: break;
			case 1171:
			case 2102:
			case 1130:
			case 512:
			case 2095:
			case 3072: break;
			case 35:
				o = !0;
				break;
			case 36:
				o = !1;
				break;
			case 37:
				a.push(s), o = !0;
				break;
			case 38:
				a.pop(), o = !1;
				break;
			default: if (i.T > 0) a.push(s);
			else if (i.T < 0) a.pop();
			else if (!o || n.WTF && a[a.length - 1] != 37) throw Error("Unexpected record 0x" + s.toString(16));
		}
	}), r;
}
function Pd(e, t) {
	if (t) {
		var n = 0;
		[
			[5, 8],
			[23, 26],
			[41, 44],
			[50, 392]
		].forEach(function(e) {
			for (var r = e[0]; r <= e[1]; ++r) t[r] != null && ++n;
		}), n != 0 && (J(e, 615, ia(n)), [
			[5, 8],
			[23, 26],
			[41, 44],
			[50, 392]
		].forEach(function(n) {
			for (var r = n[0]; r <= n[1]; ++r) t[r] != null && J(e, 44, yd(r, t[r]));
		}), J(e, 616));
	}
}
function Fd(e) {
	var t = 1;
	t != 0 && (J(e, 611, ia(t)), J(e, 43, xd({
		sz: 12,
		color: { theme: 1 },
		name: "Calibri",
		family: 2,
		scheme: "minor"
	})), J(e, 612));
}
function Id(e) {
	var t = 2;
	t != 0 && (J(e, 603, ia(t)), J(e, 45, Td({ patternType: "none" })), J(e, 45, Td({ patternType: "gray125" })), J(e, 604));
}
function Ld(e) {
	var t = 1;
	t != 0 && (J(e, 613, ia(t)), J(e, 46, Ad({})), J(e, 614));
}
function Rd(e) {
	J(e, 626, ia(1)), J(e, 47, Dd({
		numFmtId: 0,
		fontId: 0,
		fillId: 0,
		borderId: 0
	}, 65535)), J(e, 627);
}
function zd(e, t) {
	J(e, 617, ia(t.length)), t.forEach(function(t) {
		J(e, 47, Dd(t, 0));
	}), J(e, 618);
}
function Bd(e) {
	J(e, 619, ia(1)), J(e, 48, jd({
		xfId: 0,
		builtinId: 0,
		name: "Normal"
	})), J(e, 620);
}
function Vd(e) {
	J(e, 505, ia(0)), J(e, 506);
}
function Hd(e) {
	J(e, 508, Md(0, "TableStyleMedium9", "PivotStyleMedium4")), J(e, 509);
}
function Ud(e, t) {
	var n = Ai();
	return J(n, 278), Pd(n, e.SSF), Fd(n, e), Id(n, e), Ld(n, e), Rd(n, e), zd(n, t.cellXfs), Bd(n, e), Vd(n, e), Hd(n, e), J(n, 279), n.end();
}
var Wd = [
	"</a:lt1>",
	"</a:dk1>",
	"</a:lt2>",
	"</a:dk2>",
	"</a:accent1>",
	"</a:accent2>",
	"</a:accent3>",
	"</a:accent4>",
	"</a:accent5>",
	"</a:accent6>",
	"</a:hlink>",
	"</a:folHlink>"
];
function Gd(e, t, n) {
	t.themeElements.clrScheme = [];
	var r = {};
	(e[0].match(rr) || []).forEach(function(e) {
		var i = G(e);
		switch (i[0]) {
			case "<a:clrScheme":
			case "</a:clrScheme>": break;
			case "<a:srgbClr":
				r.rgb = i.val;
				break;
			case "</a:srgbClr>": break;
			case "<a:sysClr":
				r.rgb = i.lastClr;
				break;
			case "</a:sysClr>": break;
			case "</a:dk1>":
			case "</a:lt1>":
			case "<a:dk1>":
			case "<a:lt1>":
			case "<a:dk2>":
			case "</a:dk2>":
			case "<a:lt2>":
			case "</a:lt2>":
			case "<a:accent1>":
			case "</a:accent1>":
			case "<a:accent2>":
			case "</a:accent2>":
			case "<a:accent3>":
			case "</a:accent3>":
			case "<a:accent4>":
			case "</a:accent4>":
			case "<a:accent5>":
			case "</a:accent5>":
			case "<a:accent6>":
			case "</a:accent6>":
			case "<a:hlink>":
			case "</a:hlink>":
			case "<a:folHlink>":
			case "</a:folHlink>":
				i[0].charAt(1) === "/" ? (t.themeElements.clrScheme[Wd.indexOf(i[0])] = r, r = {}) : r.name = i[0].slice(3, i[0].length - 1);
				break;
			default: if (n && n.WTF) throw Error("Unrecognized " + i[0] + " in clrScheme");
		}
	});
}
function Kd(e, t, n) {
	t.themeElements = {};
	var r;
	if (!(r = In(e, "a:clrScheme"))) throw Error("clrScheme not found in themeElements");
	if (Gd(r, t, n), !(r = In(e, "a:fontScheme"))) throw Error("fontScheme not found in themeElements");
	if (!(r = In(e, "a:fmtScheme"))) throw Error("fmtScheme not found in themeElements");
}
function qd(e, t) {
	(!e || e.length === 0) && (e = Jd());
	var n, r = {};
	if (!(n = In(e, "a:themeElements"))) throw Error("themeElements not found in theme");
	return Kd(n[0], r, t), r.raw = e, r;
}
function Jd(e, t) {
	if (t && t.themeXLSX) return t.themeXLSX;
	if (e && typeof e.raw == "string") return e.raw;
	var n = [er];
	return n[n.length] = "<a:theme xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" name=\"Office Theme\">", n[n.length] = "<a:themeElements>", n[n.length] = "<a:clrScheme name=\"Office\">", n[n.length] = "<a:dk1><a:sysClr val=\"windowText\" lastClr=\"000000\"/></a:dk1>", n[n.length] = "<a:lt1><a:sysClr val=\"window\" lastClr=\"FFFFFF\"/></a:lt1>", n[n.length] = "<a:dk2><a:srgbClr val=\"1F497D\"/></a:dk2>", n[n.length] = "<a:lt2><a:srgbClr val=\"EEECE1\"/></a:lt2>", n[n.length] = "<a:accent1><a:srgbClr val=\"4F81BD\"/></a:accent1>", n[n.length] = "<a:accent2><a:srgbClr val=\"C0504D\"/></a:accent2>", n[n.length] = "<a:accent3><a:srgbClr val=\"9BBB59\"/></a:accent3>", n[n.length] = "<a:accent4><a:srgbClr val=\"8064A2\"/></a:accent4>", n[n.length] = "<a:accent5><a:srgbClr val=\"4BACC6\"/></a:accent5>", n[n.length] = "<a:accent6><a:srgbClr val=\"F79646\"/></a:accent6>", n[n.length] = "<a:hlink><a:srgbClr val=\"0000FF\"/></a:hlink>", n[n.length] = "<a:folHlink><a:srgbClr val=\"800080\"/></a:folHlink>", n[n.length] = "</a:clrScheme>", n[n.length] = "<a:fontScheme name=\"Office\">", n[n.length] = "<a:majorFont>", n[n.length] = "<a:latin typeface=\"Cambria\"/>", n[n.length] = "<a:ea typeface=\"\"/>", n[n.length] = "<a:cs typeface=\"\"/>", n[n.length] = "<a:font script=\"Jpan\" typeface=\"ＭＳ Ｐゴシック\"/>", n[n.length] = "<a:font script=\"Hang\" typeface=\"맑은 고딕\"/>", n[n.length] = "<a:font script=\"Hans\" typeface=\"宋体\"/>", n[n.length] = "<a:font script=\"Hant\" typeface=\"新細明體\"/>", n[n.length] = "<a:font script=\"Arab\" typeface=\"Times New Roman\"/>", n[n.length] = "<a:font script=\"Hebr\" typeface=\"Times New Roman\"/>", n[n.length] = "<a:font script=\"Thai\" typeface=\"Tahoma\"/>", n[n.length] = "<a:font script=\"Ethi\" typeface=\"Nyala\"/>", n[n.length] = "<a:font script=\"Beng\" typeface=\"Vrinda\"/>", n[n.length] = "<a:font script=\"Gujr\" typeface=\"Shruti\"/>", n[n.length] = "<a:font script=\"Khmr\" typeface=\"MoolBoran\"/>", n[n.length] = "<a:font script=\"Knda\" typeface=\"Tunga\"/>", n[n.length] = "<a:font script=\"Guru\" typeface=\"Raavi\"/>", n[n.length] = "<a:font script=\"Cans\" typeface=\"Euphemia\"/>", n[n.length] = "<a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/>", n[n.length] = "<a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/>", n[n.length] = "<a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/>", n[n.length] = "<a:font script=\"Thaa\" typeface=\"MV Boli\"/>", n[n.length] = "<a:font script=\"Deva\" typeface=\"Mangal\"/>", n[n.length] = "<a:font script=\"Telu\" typeface=\"Gautami\"/>", n[n.length] = "<a:font script=\"Taml\" typeface=\"Latha\"/>", n[n.length] = "<a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/>", n[n.length] = "<a:font script=\"Orya\" typeface=\"Kalinga\"/>", n[n.length] = "<a:font script=\"Mlym\" typeface=\"Kartika\"/>", n[n.length] = "<a:font script=\"Laoo\" typeface=\"DokChampa\"/>", n[n.length] = "<a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/>", n[n.length] = "<a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/>", n[n.length] = "<a:font script=\"Viet\" typeface=\"Times New Roman\"/>", n[n.length] = "<a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/>", n[n.length] = "<a:font script=\"Geor\" typeface=\"Sylfaen\"/>", n[n.length] = "</a:majorFont>", n[n.length] = "<a:minorFont>", n[n.length] = "<a:latin typeface=\"Calibri\"/>", n[n.length] = "<a:ea typeface=\"\"/>", n[n.length] = "<a:cs typeface=\"\"/>", n[n.length] = "<a:font script=\"Jpan\" typeface=\"ＭＳ Ｐゴシック\"/>", n[n.length] = "<a:font script=\"Hang\" typeface=\"맑은 고딕\"/>", n[n.length] = "<a:font script=\"Hans\" typeface=\"宋体\"/>", n[n.length] = "<a:font script=\"Hant\" typeface=\"新細明體\"/>", n[n.length] = "<a:font script=\"Arab\" typeface=\"Arial\"/>", n[n.length] = "<a:font script=\"Hebr\" typeface=\"Arial\"/>", n[n.length] = "<a:font script=\"Thai\" typeface=\"Tahoma\"/>", n[n.length] = "<a:font script=\"Ethi\" typeface=\"Nyala\"/>", n[n.length] = "<a:font script=\"Beng\" typeface=\"Vrinda\"/>", n[n.length] = "<a:font script=\"Gujr\" typeface=\"Shruti\"/>", n[n.length] = "<a:font script=\"Khmr\" typeface=\"DaunPenh\"/>", n[n.length] = "<a:font script=\"Knda\" typeface=\"Tunga\"/>", n[n.length] = "<a:font script=\"Guru\" typeface=\"Raavi\"/>", n[n.length] = "<a:font script=\"Cans\" typeface=\"Euphemia\"/>", n[n.length] = "<a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/>", n[n.length] = "<a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/>", n[n.length] = "<a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/>", n[n.length] = "<a:font script=\"Thaa\" typeface=\"MV Boli\"/>", n[n.length] = "<a:font script=\"Deva\" typeface=\"Mangal\"/>", n[n.length] = "<a:font script=\"Telu\" typeface=\"Gautami\"/>", n[n.length] = "<a:font script=\"Taml\" typeface=\"Latha\"/>", n[n.length] = "<a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/>", n[n.length] = "<a:font script=\"Orya\" typeface=\"Kalinga\"/>", n[n.length] = "<a:font script=\"Mlym\" typeface=\"Kartika\"/>", n[n.length] = "<a:font script=\"Laoo\" typeface=\"DokChampa\"/>", n[n.length] = "<a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/>", n[n.length] = "<a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/>", n[n.length] = "<a:font script=\"Viet\" typeface=\"Arial\"/>", n[n.length] = "<a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/>", n[n.length] = "<a:font script=\"Geor\" typeface=\"Sylfaen\"/>", n[n.length] = "</a:minorFont>", n[n.length] = "</a:fontScheme>", n[n.length] = "<a:fmtScheme name=\"Office\">", n[n.length] = "<a:fillStyleLst>", n[n.length] = "<a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill>", n[n.length] = "<a:gradFill rotWithShape=\"1\">", n[n.length] = "<a:gsLst>", n[n.length] = "<a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"50000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"35000\"><a:schemeClr val=\"phClr\"><a:tint val=\"37000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:tint val=\"15000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs>", n[n.length] = "</a:gsLst>", n[n.length] = "<a:lin ang=\"16200000\" scaled=\"1\"/>", n[n.length] = "</a:gradFill>", n[n.length] = "<a:gradFill rotWithShape=\"1\">", n[n.length] = "<a:gsLst>", n[n.length] = "<a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"100000\"/><a:shade val=\"100000\"/><a:satMod val=\"130000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:tint val=\"50000\"/><a:shade val=\"100000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs>", n[n.length] = "</a:gsLst>", n[n.length] = "<a:lin ang=\"16200000\" scaled=\"0\"/>", n[n.length] = "</a:gradFill>", n[n.length] = "</a:fillStyleLst>", n[n.length] = "<a:lnStyleLst>", n[n.length] = "<a:ln w=\"9525\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"><a:shade val=\"95000\"/><a:satMod val=\"105000\"/></a:schemeClr></a:solidFill><a:prstDash val=\"solid\"/></a:ln>", n[n.length] = "<a:ln w=\"25400\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/></a:ln>", n[n.length] = "<a:ln w=\"38100\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/></a:ln>", n[n.length] = "</a:lnStyleLst>", n[n.length] = "<a:effectStyleLst>", n[n.length] = "<a:effectStyle>", n[n.length] = "<a:effectLst>", n[n.length] = "<a:outerShdw blurRad=\"40000\" dist=\"20000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"38000\"/></a:srgbClr></a:outerShdw>", n[n.length] = "</a:effectLst>", n[n.length] = "</a:effectStyle>", n[n.length] = "<a:effectStyle>", n[n.length] = "<a:effectLst>", n[n.length] = "<a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"35000\"/></a:srgbClr></a:outerShdw>", n[n.length] = "</a:effectLst>", n[n.length] = "</a:effectStyle>", n[n.length] = "<a:effectStyle>", n[n.length] = "<a:effectLst>", n[n.length] = "<a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"35000\"/></a:srgbClr></a:outerShdw>", n[n.length] = "</a:effectLst>", n[n.length] = "<a:scene3d><a:camera prst=\"orthographicFront\"><a:rot lat=\"0\" lon=\"0\" rev=\"0\"/></a:camera><a:lightRig rig=\"threePt\" dir=\"t\"><a:rot lat=\"0\" lon=\"0\" rev=\"1200000\"/></a:lightRig></a:scene3d>", n[n.length] = "<a:sp3d><a:bevelT w=\"63500\" h=\"25400\"/></a:sp3d>", n[n.length] = "</a:effectStyle>", n[n.length] = "</a:effectStyleLst>", n[n.length] = "<a:bgFillStyleLst>", n[n.length] = "<a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill>", n[n.length] = "<a:gradFill rotWithShape=\"1\">", n[n.length] = "<a:gsLst>", n[n.length] = "<a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"40000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"40000\"><a:schemeClr val=\"phClr\"><a:tint val=\"45000\"/><a:shade val=\"99000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"20000\"/><a:satMod val=\"255000\"/></a:schemeClr></a:gs>", n[n.length] = "</a:gsLst>", n[n.length] = "<a:path path=\"circle\"><a:fillToRect l=\"50000\" t=\"-80000\" r=\"50000\" b=\"180000\"/></a:path>", n[n.length] = "</a:gradFill>", n[n.length] = "<a:gradFill rotWithShape=\"1\">", n[n.length] = "<a:gsLst>", n[n.length] = "<a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"80000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"30000\"/><a:satMod val=\"200000\"/></a:schemeClr></a:gs>", n[n.length] = "</a:gsLst>", n[n.length] = "<a:path path=\"circle\"><a:fillToRect l=\"50000\" t=\"50000\" r=\"50000\" b=\"50000\"/></a:path>", n[n.length] = "</a:gradFill>", n[n.length] = "</a:bgFillStyleLst>", n[n.length] = "</a:fmtScheme>", n[n.length] = "</a:themeElements>", n[n.length] = "<a:objectDefaults>", n[n.length] = "<a:spDef>", n[n.length] = "<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx=\"1\"><a:schemeClr val=\"accent1\"/></a:lnRef><a:fillRef idx=\"3\"><a:schemeClr val=\"accent1\"/></a:fillRef><a:effectRef idx=\"2\"><a:schemeClr val=\"accent1\"/></a:effectRef><a:fontRef idx=\"minor\"><a:schemeClr val=\"lt1\"/></a:fontRef></a:style>", n[n.length] = "</a:spDef>", n[n.length] = "<a:lnDef>", n[n.length] = "<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx=\"2\"><a:schemeClr val=\"accent1\"/></a:lnRef><a:fillRef idx=\"0\"><a:schemeClr val=\"accent1\"/></a:fillRef><a:effectRef idx=\"1\"><a:schemeClr val=\"accent1\"/></a:effectRef><a:fontRef idx=\"minor\"><a:schemeClr val=\"tx1\"/></a:fontRef></a:style>", n[n.length] = "</a:lnDef>", n[n.length] = "</a:objectDefaults>", n[n.length] = "<a:extraClrSchemeLst/>", n[n.length] = "</a:theme>", n.join("");
}
function Yd(e, t, n) {
	var r = e.l + t;
	if (e.read_shift(4) !== 124226) {
		if (!n.cellStyles) {
			e.l = r;
			return;
		}
		var i = e.slice(e.l);
		e.l = r;
		var a;
		try {
			a = Qn(i, { type: "array" });
		} catch {
			return;
		}
		var o = qn(a, "theme/theme/theme1.xml", !0);
		if (o) return qd(o, n);
	}
}
function Xd(e) {
	return e.read_shift(4);
}
function Zd(e) {
	var t = {};
	switch (t.xclrType = e.read_shift(2), t.nTintShade = e.read_shift(2), t.xclrType) {
		case 0:
			e.l += 4;
			break;
		case 1:
			t.xclrValue = Qd(e, 4);
			break;
		case 2:
			t.xclrValue = Fs(e, 4);
			break;
		case 3:
			t.xclrValue = Xd(e, 4);
			break;
		case 4: e.l += 4;
	}
	return e.l += 8, t;
}
function Qd(e, t) {
	return Oi(e, t);
}
function $d(e, t) {
	return Oi(e, t);
}
function ef(e) {
	var t = e.read_shift(2), n = e.read_shift(2) - 4, r = [t];
	switch (t) {
		case 4:
		case 5:
		case 7:
		case 8:
		case 9:
		case 10:
		case 11:
		case 13:
			r[1] = Zd(e, n);
			break;
		case 6:
			r[1] = $d(e, n);
			break;
		case 14:
		case 15:
			r[1] = e.read_shift(n === 1 ? 1 : 2);
			break;
		default: throw Error("Unrecognized ExtProp type: " + t + " " + n);
	}
	return r;
}
function tf(e, t) {
	var n = e.l + t;
	e.l += 2;
	var r = e.read_shift(2);
	e.l += 2;
	for (var i = e.read_shift(2), a = []; i-- > 0;) a.push(ef(e, n - e.l));
	return {
		ixfe: r,
		ext: a
	};
}
function nf(e, t) {
	t.forEach(function(e) {
		e[0];
	});
}
function rf(e, t) {
	return {
		flags: e.read_shift(4),
		version: e.read_shift(4),
		name: aa(e, t - 8)
	};
}
function af(e) {
	var t = q(12 + 2 * e.name.length);
	return t.write_shift(4, e.flags), t.write_shift(4, e.version), oa(e.name, t), t.slice(0, t.l);
}
function of(e) {
	for (var t = [], n = e.read_shift(4); n-- > 0;) t.push([e.read_shift(4), e.read_shift(4)]);
	return t;
}
function sf(e) {
	var t = q(4 + 8 * e.length);
	t.write_shift(4, e.length);
	for (var n = 0; n < e.length; ++n) t.write_shift(4, e[n][0]), t.write_shift(4, e[n][1]);
	return t;
}
function cf(e, t) {
	var n = q(8 + 2 * t.length);
	return n.write_shift(4, e), oa(t, n), n.slice(0, n.l);
}
function lf(e) {
	return e.l += 4, e.read_shift(4) != 0;
}
function uf(e, t) {
	var n = q(8);
	return n.write_shift(4, e), n.write_shift(4, +!!t), n;
}
function df(e, t, n) {
	var r = {
		Types: [],
		Cell: [],
		Value: []
	}, i = n || {}, a = [], o = !1, s = 2;
	return ki(e, function(e, t, n) {
		switch (n) {
			case 335:
				r.Types.push({ name: e.name });
				break;
			case 51:
				e.forEach(function(e) {
					s == 1 ? r.Cell.push({
						type: r.Types[e[0] - 1].name,
						index: e[1]
					}) : s == 0 && r.Value.push({
						type: r.Types[e[0] - 1].name,
						index: e[1]
					});
				});
				break;
			case 337:
				s = +!!e;
				break;
			case 338:
				s = 2;
				break;
			case 35:
				a.push(n), o = !0;
				break;
			case 36:
				a.pop(), o = !1;
				break;
			default: if (!t.T && (!o || i.WTF && a[a.length - 1] != 35)) throw Error("Unexpected record 0x" + n.toString(16));
		}
	}), r;
}
function ff() {
	var e = Ai();
	return J(e, 332), J(e, 334, ia(1)), J(e, 335, af({
		name: "XLDAPR",
		version: 12e4,
		flags: 3496657072
	})), J(e, 336), J(e, 339, cf(1, "XLDAPR")), J(e, 52), J(e, 35, ia(514)), J(e, 4096, ia(0)), J(e, 4097, gs(1)), J(e, 36), J(e, 53), J(e, 340), J(e, 337, uf(1, !0)), J(e, 51, sf([[1, 0]])), J(e, 338), J(e, 333), e.end();
}
function pf(e, t, n) {
	var r = {
		Types: [],
		Cell: [],
		Value: []
	};
	if (!e) return r;
	var i = !1, a = 2, o;
	return e.replace(rr, function(e) {
		var t = G(e);
		switch (sr(t[0])) {
			case "<?xml": break;
			case "<metadata":
			case "</metadata>": break;
			case "<metadataTypes":
			case "</metadataTypes>": break;
			case "<metadataType":
				r.Types.push({ name: t.name });
				break;
			case "</metadataType>": break;
			case "<futureMetadata":
				for (var s = 0; s < r.Types.length; ++s) r.Types[s].name == t.name && (o = r.Types[s]);
				break;
			case "</futureMetadata>": break;
			case "<bk>": break;
			case "</bk>": break;
			case "<rc":
				a == 1 ? r.Cell.push({
					type: r.Types[t.t - 1].name,
					index: +t.v
				}) : a == 0 && r.Value.push({
					type: r.Types[t.t - 1].name,
					index: +t.v
				});
				break;
			case "</rc>": break;
			case "<cellMetadata":
				a = 1;
				break;
			case "</cellMetadata>":
				a = 2;
				break;
			case "<valueMetadata":
				a = 0;
				break;
			case "</valueMetadata>":
				a = 2;
				break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>":
			case "<extLst/>": break;
			case "<ext":
				i = !0;
				break;
			case "</ext>":
				i = !1;
				break;
			case "<rvb":
				if (!o) break;
				o.offsets || (o.offsets = []), o.offsets.push(+t.i);
				break;
			default: if (!i && n?.WTF) throw Error("unrecognized " + t[0] + " in metadata");
		}
		return e;
	}), r;
}
function mf() {
	var e = [er];
	return e.push("<metadata xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:xlrd=\"http://schemas.microsoft.com/office/spreadsheetml/2017/richdata\" xmlns:xda=\"http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray\">\n  <metadataTypes count=\"1\">\n    <metadataType name=\"XLDAPR\" minSupportedVersion=\"120000\" copy=\"1\" pasteAll=\"1\" pasteValues=\"1\" merge=\"1\" splitFirst=\"1\" rowColShift=\"1\" clearFormats=\"1\" clearComments=\"1\" assign=\"1\" coerce=\"1\" cellMeta=\"1\"/>\n  </metadataTypes>\n  <futureMetadata name=\"XLDAPR\" count=\"1\">\n    <bk>\n      <extLst>\n        <ext uri=\"{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}\">\n          <xda:dynamicArrayProperties fDynamic=\"1\" fCollapsed=\"0\"/>\n        </ext>\n      </extLst>\n    </bk>\n  </futureMetadata>\n  <cellMetadata count=\"1\">\n    <bk>\n      <rc t=\"1\" v=\"0\"/>\n    </bk>\n  </cellMetadata>\n</metadata>"), e.join("");
}
function hf(e) {
	var t = [];
	if (!e) return t;
	var n = 1;
	return (e.match(rr) || []).forEach(function(e) {
		var r = G(e);
		switch (r[0]) {
			case "<?xml": break;
			case "<calcChain":
			case "<calcChain>":
			case "</calcChain>": break;
			case "<c": delete r[0], r.i ? n = r.i : r.i = n, t.push(r);
		}
	}), t;
}
function gf(e) {
	var t = {};
	t.i = e.read_shift(4);
	var n = {};
	n.r = e.read_shift(4), n.c = e.read_shift(4), t.r = Gi(n);
	var r = e.read_shift(1);
	return r & 2 && (t.l = "1"), r & 8 && (t.a = "1"), t;
}
function _f(e, t, n) {
	var r = [];
	return ki(e, function(e, t, n) {
		switch (n) {
			case 63:
				r.push(e);
				break;
			default: if (!t.T) throw Error("Unexpected record 0x" + n.toString(16));
		}
	}), r;
}
function vf(e, t, n, r) {
	if (!e) return e;
	var i = r || {}, a = !1;
	ki(e, function(e, t, n) {
		switch (n) {
			case 359:
			case 363:
			case 364:
			case 366:
			case 367:
			case 368:
			case 369:
			case 370:
			case 371:
			case 472:
			case 577:
			case 578:
			case 579:
			case 580:
			case 581:
			case 582:
			case 583:
			case 584:
			case 585:
			case 586:
			case 587: break;
			case 35:
				a = !0;
				break;
			case 36:
				a = !1;
				break;
			default: if (!t.T && (!a || i.WTF)) throw Error("Unexpected record 0x" + n.toString(16));
		}
	}, i);
}
function yf(e, t) {
	if (!e) return "??";
	var n = e.match(/<(?:[\w.-]+:)?chart\b[^<>]*>/);
	if (!n) return null;
	var r = G(n[0]).id;
	return t["!id"][r].Target;
}
function bf(e, t, n) {
	var r = 0;
	(Rn(e, "shape") || []).forEach(function(e) {
		var i = "", a = !0, o = -1, s = -1, c = -1;
		if (e.replace(rr, function(t, n) {
			var r = G(t);
			switch (sr(r[0])) {
				case "<ClientData":
					r.ObjectType && (i = r.ObjectType);
					break;
				case "<Visible":
				case "<Visible/>":
					a = !1;
					break;
				case "<Row":
				case "<Row>":
					o = n + t.length;
					break;
				case "</Row>":
					s = +e.slice(o, n).trim();
					break;
				case "<Column":
				case "<Column>":
					o = n + t.length;
					break;
				case "</Column>": c = +e.slice(o, n).trim();
			}
			return "";
		}), i === "Note") {
			var l = qx(t, s >= 0 && c >= 0 ? Gi({
				r: s,
				c
			}) : n[r].ref);
			l.c && (l.c.hidden = a), ++r;
		}
	});
}
function xf(e, t, n) {
	var r = [21600, 21600], i = [
		"m0,0l0",
		r[1],
		r[0],
		r[1],
		r[0],
		"0xe"
	].join(","), a = [K("xml", null, {
		"xmlns:v": Wr.v,
		"xmlns:o": Wr.o,
		"xmlns:x": Wr.x,
		"xmlns:mv": Wr.mv
	}).replace(/\/>/, ">"), K("o:shapelayout", K("o:idmap", null, {
		"v:ext": "edit",
		data: e
	}), { "v:ext": "edit" })], o = 65536 * e, s = t || [];
	return s.length > 0 && a.push(K("v:shapetype", [K("v:stroke", null, { joinstyle: "miter" }), K("v:path", null, {
		gradientshapeok: "t",
		"o:connecttype": "rect"
	})].join(""), {
		id: "_x0000_t202",
		coordsize: r.join(","),
		"o:spt": 202,
		path: i
	})), s.forEach(function(e) {
		++o, a.push(Sf(e, o));
	}), a.push("</xml>"), a.join("");
}
function Sf(e, t, n) {
	var r = Wi(e[0]), i = {
		color2: "#BEFF82",
		type: "gradient"
	};
	i.type == "gradient" && (i.angle = "-180");
	var a = K("v:fill", i.type == "gradient" ? K("o:fill", null, {
		type: "gradientUnscaled",
		"v:ext": "view"
	}) : null, i);
	return [
		"<v:shape" + Lr({
			id: "_x0000_s" + t,
			type: "#_x0000_t202",
			style: "position:absolute; margin-left:80pt;margin-top:5pt;width:104pt;height:64pt;z-index:10" + (e[1].hidden ? ";visibility:hidden" : ""),
			fillcolor: "#ECFAD4",
			strokecolor: "#edeaa1"
		}) + ">",
		a,
		K("v:shadow", null, {
			on: "t",
			obscured: "t"
		}),
		K("v:path", null, { "o:connecttype": "none" }),
		"<v:textbox><div style=\"text-align:left\"></div></v:textbox>",
		"<x:ClientData ObjectType=\"Note\">",
		"<x:MoveWithCells/>",
		"<x:SizeWithCells/>",
		Ir("x:Anchor", [
			r.c + 1,
			0,
			r.r + 1,
			0,
			r.c + 3,
			20,
			r.r + 5,
			20
		].join(",")),
		Ir("x:AutoFill", "False"),
		Ir("x:Row", String(r.r)),
		Ir("x:Column", String(r.c)),
		e[1].hidden ? "" : "<x:Visible/>",
		"</x:ClientData>",
		"</v:shape>"
	].join("");
}
function Cf(e, t, n, r) {
	var i = e["!data"] != null, a;
	t.forEach(function(t) {
		var o = Wi(t.ref);
		if (!(o.r < 0 || o.c < 0)) {
			if (i ? (e["!data"][o.r] || (e["!data"][o.r] = []), a = e["!data"][o.r][o.c]) : a = e[t.ref], !a) {
				a = { t: "z" }, i ? e["!data"][o.r][o.c] = a : e[t.ref] = a;
				var s = Xi(e["!ref"] || "BDWGO1000001:A1");
				s.s.r > o.r && (s.s.r = o.r), s.e.r < o.r && (s.e.r = o.r), s.s.c > o.c && (s.s.c = o.c), s.e.c < o.c && (s.e.c = o.c), e["!ref"] = qi(s);
			}
			a.c || (a.c = []);
			var c = {
				a: t.author,
				t: t.t,
				r: t.r,
				T: n
			};
			t.h && (c.h = t.h);
			for (var l = a.c.length - 1; l >= 0; --l) {
				if (!n && a.c[l].T) return;
				n && !a.c[l].T && a.c.splice(l, 1);
			}
			if (n && r) {
				for (l = 0; l < r.length; ++l) if (c.a == r[l].id) {
					c.a = r[l].name || c.a;
					break;
				}
			}
			a.c.push(c);
		}
	});
}
function wf(e, t) {
	if (e = hr(e), e.match(/<(?:\w+:)?comments *\/>/)) return [];
	var n = [], r = [], i = Ln(e, "authors");
	i && i[1] && i[1].split(/<\/\w*:?author>/).forEach(function(e) {
		if (e !== "" && e.trim() !== "") {
			var t = e.match(/<(?:\w+:)?author[^<>]*>([\s\S]*)/);
			t && n.push(dr(kr(t[1]), !0));
		}
	});
	var a = Ln(e, "commentList");
	return a && a[1] && a[1].split(/<\/\w*:?comment>/).forEach(function(e) {
		if (e !== "" && e.trim() !== "") {
			var i = e.match(/<(?:\w+:)?comment[^<>]*>/);
			if (i) {
				var a = G(i[0]), o = {
					author: a.authorId && n[a.authorId] || "sheetjsghost",
					ref: a.ref,
					guid: a.guid
				}, s = Wi(a.ref);
				if (!(t.sheetRows && t.sheetRows <= s.r)) {
					var c = Ln(e, "text"), l = !!c && !!c[1] && iu(c[1]) || {
						r: "",
						t: "",
						h: ""
					};
					o.r = l.r, l.r == "<t></t>" && (l.t = l.h = ""), o.t = (l.t || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n"), t.cellHTML && (o.h = l.h), r.push(o);
				}
			}
		}
	}), r;
}
function Tf(e) {
	var t = [er, K("comments", null, { xmlns: Ur[0] })], n = [];
	return t.push("<authors>"), e.forEach(function(e) {
		e[1].forEach(function(e) {
			var r = _r(e.a);
			n.indexOf(r) == -1 && (n.push(r), t.push("<author>" + r + "</author>")), e.T && e.ID && n.indexOf("tc=" + e.ID) == -1 && (n.push("tc=" + e.ID), t.push("<author>tc=" + e.ID + "</author>"));
		});
	}), n.length == 0 && (n.push("SheetJ5"), t.push("<author>SheetJ5</author>")), t.push("</authors>"), t.push("<commentList>"), e.forEach(function(e) {
		var r = 0, i = [], a = 0;
		if (e[1][0] && e[1][0].T && e[1][0].ID && (r = n.indexOf("tc=" + e[1][0].ID)), e[1].forEach(function(e) {
			e.a && (r = n.indexOf(_r(e.a))), e.T && ++a, i.push(e.t == null ? "" : String(e.t));
		}), a === 0) e[1].forEach(function(r) {
			t.push("<comment ref=\"" + e[0] + "\" authorId=\"" + n.indexOf(_r(r.a)) + "\"><text>"), t.push(Ir("t", r.t == null ? "" : _r(r.t))), t.push("</text></comment>");
		});
		else {
			e[1][0] && e[1][0].T && e[1][0].ID && (r = n.indexOf("tc=" + e[1][0].ID)), t.push("<comment ref=\"" + e[0] + "\" authorId=\"" + r + "\"><text>");
			for (var o = "Comment:\n    " + i[0] + "\n", s = 1; s < i.length; ++s) o += "Reply:\n    " + i[s] + "\n";
			t.push(Ir("t", _r(o))), t.push("</text></comment>");
		}
	}), t.push("</commentList>"), t.length > 2 && (t[t.length] = "</comments>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function Ef(e, t) {
	e = hr(kr(e));
	var n = [], r = !1, i = {}, a = 0;
	return e.replace(rr, function(o, s) {
		var c = G(o);
		switch (sr(c[0])) {
			case "<?xml": break;
			case "<ThreadedComments": break;
			case "</ThreadedComments>": break;
			case "<threadedComment":
				i = {
					author: c.personId,
					guid: c.id,
					ref: c.ref,
					T: 1
				};
				break;
			case "</threadedComment>":
				i.t != null && n.push(i);
				break;
			case "<text/>":
				i.t = "";
				break;
			case "<text>":
			case "<text":
				o.slice(-2) === "/>" ? i.t = "" : a = s + o.length;
				break;
			case "</text>":
				i.t = dr(e.slice(a, s), !0);
				break;
			case "<mentions":
			case "<mentions>":
				r = !0;
				break;
			case "</mentions>":
				r = !1;
				break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>":
			case "<extLst/>": break;
			case "<ext":
				r = !0;
				break;
			case "</ext>":
				r = !1;
				break;
			default: if (!r && t.WTF) throw Error("unrecognized " + c[0] + " in threaded comments");
		}
		return o;
	}), n;
}
function Df(e, t, n) {
	var r = [er, K("ThreadedComments", null, { xmlns: Hr.TCMNT }).replace(/[\/]>/, ">")];
	return e.forEach(function(e) {
		var i = "";
		(e[1] || []).forEach(function(a, o) {
			if (!a.T) {
				delete a.ID;
				return;
			}
			a.a && t.indexOf(a.a) == -1 && t.push(a.a);
			var s = {
				ref: e[0],
				id: "{54EE7951-7262-4200-6969-" + ("000000000000" + n.tcid++).slice(-12) + "}"
			};
			o == 0 ? i = s.id : s.parentId = i, a.ID = s.id, a.a && (s.personId = "{54EE7950-7262-4200-6969-" + ("000000000000" + t.indexOf(a.a)).slice(-12) + "}"), r.push(K("threadedComment", Ir("text", _r(a.t || "")), s));
		});
	}), r.push("</ThreadedComments>"), r.join("");
}
function Of(e, t) {
	e = hr(kr(e));
	var n = [], r = !1;
	return e.replace(rr, function(e) {
		var i = G(e);
		switch (sr(i[0])) {
			case "<?xml": break;
			case "<personList": break;
			case "</personList>": break;
			case "<person":
				n.push({
					name: dr(String(i.displayname || "").replace(/\r\n?/g, "\n").replace(/[\t\n]/g, " ")),
					id: i.id
				});
				break;
			case "</person>": break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>":
			case "<extLst/>": break;
			case "<ext":
				r = !0;
				break;
			case "</ext>":
				r = !1;
				break;
			default: if (!r && t.WTF) throw Error("unrecognized " + i[0] + " in threaded comments");
		}
		return e;
	}), n;
}
function kf(e) {
	var t = [er, K("personList", null, {
		xmlns: Hr.TCMNT,
		"xmlns:x": Ur[0]
	}).replace(/[\/]>/, ">")];
	return e.forEach(function(e, n) {
		t.push(K("person", null, {
			displayName: vr(e),
			id: "{54EE7950-7262-4200-6969-" + ("000000000000" + n).slice(-12) + "}",
			userId: vr(e),
			providerId: "None"
		}));
	}), t.push("</personList>"), t.join("");
}
function Af(e) {
	var t = {};
	t.iauthor = e.read_shift(4);
	var n = Oa(e, 16);
	return t.rfx = n.s, t.ref = Gi(n.s), e.l += 16, t;
}
function jf(e, t) {
	return t ??= q(36), t.write_shift(4, e[1].iauthor), ka(e[0], t), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(4, 0), t.write_shift(4, 0), t;
}
var Mf = aa;
function Nf(e) {
	return oa(e.slice(0, 54));
}
function Pf(e, t) {
	var n = [], r = [], i = {}, a = !1;
	return ki(e, function(e, o, s) {
		switch (s) {
			case 632:
				r.push(e);
				break;
			case 635:
				i = e;
				break;
			case 637:
				i.t = e.t, i.h = e.h, i.r = e.r;
				break;
			case 636:
				if (i.author = r[i.iauthor], delete i.iauthor, t.sheetRows && i.rfx && t.sheetRows <= i.rfx.r) break;
				i.t || (i.t = ""), delete i.rfx, n.push(i);
				break;
			case 3072: break;
			case 35:
				a = !0;
				break;
			case 36:
				a = !1;
				break;
			case 37: break;
			case 38: break;
			default: if (!o.T && (!a || t.WTF)) throw Error("Unexpected record 0x" + s.toString(16));
		}
	}), n;
}
function Ff(e) {
	var t = Ai(), n = [];
	return J(t, 628), J(t, 630), e.forEach(function(e) {
		e[1].forEach(function(e) {
			n.indexOf(e.a) > -1 || (n.push(e.a.slice(0, 54)), J(t, 632, Nf(e.a)), e.T && e.ID && n.indexOf("tc=" + e.ID) == -1 && (n.push("tc=" + e.ID), J(t, 632, Nf("tc=" + e.ID))));
		});
	}), J(t, 631), J(t, 633), e.forEach(function(e) {
		e[1].forEach(function(r) {
			var i = -1;
			r.ID && (i = n.indexOf("tc=" + r.ID)), i == -1 && e[1][0].T && e[1][0].ID && (i = n.indexOf("tc=" + e[1][0].ID)), i == -1 && (i = n.indexOf(r.a)), r.iauthor = i, J(t, 635, jf([{
				s: Wi(e[0]),
				e: Wi(e[0])
			}, r])), r.t && r.t.length > 0 && J(t, 637, fa(r)), J(t, 636), delete r.iauthor;
		});
	}), J(t, 634), J(t, 629), t.end();
}
var If = "application/vnd.ms-office.vbaProject";
function Lf(e) {
	var t = W.utils.cfb_new({ root: "R" });
	return e.FullPaths.forEach(function(n, r) {
		if (!(n.slice(-1) === "/" || !n.match(/_VBA_PROJECT_CUR/))) {
			var i = n.replace(/^[^\/]*/, "R").replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
			W.utils.cfb_add(t, i, e.FileIndex[r].content);
		}
	}), W.write(t);
}
function Rf(e, t) {
	t.FullPaths.forEach(function(n, r) {
		if (r != 0) {
			var i = n.replace(/^[\/]*[^\/]*[\/]/, "/_VBA_PROJECT_CUR/");
			i.slice(-1) !== "/" && W.utils.cfb_add(e, i, t.FileIndex[r].content);
		}
	});
}
var zf = [
	"xlsb",
	"xlsm",
	"xlam",
	"biff8",
	"xla"
];
function Bf() {
	return { "!type": "dialog" };
}
function Vf() {
	return { "!type": "dialog" };
}
function Hf() {
	return { "!type": "macro" };
}
function Uf() {
	return { "!type": "macro" };
}
var Wf = /*#__PURE__*/ (function() {
	var e = /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g, t = {
		r: 0,
		c: 0
	};
	function n(e, n, r, i) {
		var a = !1, o = !1;
		r.length == 0 ? o = !0 : r.charAt(0) == "[" && (o = !0, r = r.slice(1, -1)), i.length == 0 ? a = !0 : i.charAt(0) == "[" && (a = !0, i = i.slice(1, -1));
		var s = r.length > 0 ? parseInt(r, 10) | 0 : 0, c = i.length > 0 ? parseInt(i, 10) | 0 : 0;
		return a ? c += t.c : --c, o ? s += t.r : --s, n + (a ? "" : "$") + Bi(c) + (o ? "" : "$") + Ii(s);
	}
	return function(r, i) {
		return t = i, r.replace(e, n);
	};
})(), Gf = /(^|[^._A-Z0-9])(\$?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])(\$?)(\d{1,7})(?![_.\(A-Za-z0-9])/g;
try {
	Gf = /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g;
} catch {}
var Kf = /*#__PURE__*/ (function() {
	return function(e, t) {
		return e.replace(Gf, function(e, n, r, i, a, o) {
			var s = zi(i) - (r ? 0 : t.c), c = Fi(o) - (a ? 0 : t.r), l = a == "$" ? c + 1 : c == 0 ? "" : "[" + c + "]", u = r == "$" ? s + 1 : s == 0 ? "" : "[" + s + "]";
			return n + "R" + l + "C" + u;
		});
	};
})();
function qf(e, t) {
	return e.replace(Gf, function(e, n, r, i, a, o) {
		return n + (r == "$" ? r + i : Bi(zi(i) + t.c)) + (a == "$" ? a + o : Ii(Fi(o) + t.r));
	});
}
var Jf = null;
function Yf(e) {
	Jf = e;
}
function Xf(e, t, n) {
	var r = Ki(t).s, i = Wi(n), a = {
		r: i.r - r.r,
		c: i.c - r.c
	};
	if (Jf) {
		var o = Jf(e, a.r, a.c);
		if (typeof o == "string") return o;
	}
	return qf(e, a);
}
function Zf(e) {
	return e.length != 1;
}
function Qf(e) {
	return e.replace(/_xlfn\./g, "");
}
function $f(e) {
	e.l += 1;
}
function ep(e, t) {
	var n = e.read_shift(t == 1 ? 1 : 2);
	return [
		n & 16383,
		n >> 14 & 1,
		n >> 15 & 1
	];
}
function tp(e, t, n) {
	var r = 2;
	if (n) {
		if (n.biff >= 2 && n.biff <= 5) return np(e, t, n);
		n.biff == 12 && (r = 4);
	}
	var i = e.read_shift(r), a = e.read_shift(r), o = ep(e, 2), s = ep(e, 2);
	return {
		s: {
			r: i,
			c: o[0],
			cRel: o[1],
			rRel: o[2]
		},
		e: {
			r: a,
			c: s[0],
			cRel: s[1],
			rRel: s[2]
		}
	};
}
function np(e) {
	var t = ep(e, 2), n = ep(e, 2), r = e.read_shift(1), i = e.read_shift(1);
	return {
		s: {
			r: t[0],
			c: r,
			cRel: t[1],
			rRel: t[2]
		},
		e: {
			r: n[0],
			c: i,
			cRel: n[1],
			rRel: n[2]
		}
	};
}
function rp(e, t, n) {
	if (n.biff < 8) return np(e, t, n);
	var r = e.read_shift(n.biff == 12 ? 4 : 2), i = e.read_shift(n.biff == 12 ? 4 : 2), a = ep(e, 2), o = ep(e, 2);
	return {
		s: {
			r,
			c: a[0],
			cRel: a[1],
			rRel: a[2]
		},
		e: {
			r: i,
			c: o[0],
			cRel: o[1],
			rRel: o[2]
		}
	};
}
function ip(e, t, n) {
	if (n && n.biff >= 2 && n.biff <= 5) return ap(e, t, n);
	var r = e.read_shift(n && n.biff == 12 ? 4 : 2), i = ep(e, 2);
	return {
		r,
		c: i[0],
		cRel: i[1],
		rRel: i[2]
	};
}
function ap(e) {
	var t = ep(e, 2), n = e.read_shift(1);
	return {
		r: t[0],
		c: n,
		cRel: t[1],
		rRel: t[2]
	};
}
function op(e) {
	var t = e.read_shift(2), n = e.read_shift(2);
	return {
		r: t,
		c: n & 255,
		fQuoted: !!(n & 16384),
		cRel: n >> 15,
		rRel: n >> 15
	};
}
function sp(e, t, n) {
	var r = n && n.biff ? n.biff : 8;
	if (r >= 2 && r <= 5) return cp(e, t, n);
	var i = e.read_shift(r >= 12 ? 4 : 2), a = e.read_shift(2), o = (a & 16384) >> 14, s = (a & 32768) >> 15;
	if (a &= 16383, s == 1) for (; i > 524287;) i -= 1048576;
	if (o == 1) for (; a > 8191;) a -= 16384;
	return {
		r: i,
		c: a,
		cRel: o,
		rRel: s
	};
}
function cp(e) {
	var t = e.read_shift(2), n = e.read_shift(1), r = (t & 32768) >> 15, i = (t & 16384) >> 14;
	return t &= 16383, r == 1 && t >= 8192 && (t -= 16384), i == 1 && n >= 128 && (n -= 256), {
		r: t,
		c: n,
		cRel: i,
		rRel: r
	};
}
function lp(e, t, n) {
	return [(e[e.l++] & 96) >> 5, tp(e, n.biff >= 2 && n.biff <= 5 ? 6 : 8, n)];
}
function up(e, t, n) {
	var r = (e[e.l++] & 96) >> 5, i = e.read_shift(2, "i"), a = 8;
	if (n) switch (n.biff) {
		case 5:
			e.l += 12, a = 6;
			break;
		case 12: a = 12;
	}
	return [
		r,
		i,
		tp(e, a, n)
	];
}
function dp(e, t, n) {
	var r = (e[e.l++] & 96) >> 5;
	return e.l += n && n.biff > 8 ? 12 : n.biff < 8 ? 6 : 8, [r];
}
function fp(e, t, n) {
	var r = (e[e.l++] & 96) >> 5, i = e.read_shift(2), a = 8;
	if (n) switch (n.biff) {
		case 5:
			e.l += 12, a = 6;
			break;
		case 12: a = 12;
	}
	return e.l += a, [r, i];
}
function pp(e, t, n) {
	return [(e[e.l++] & 96) >> 5, rp(e, t - 1, n)];
}
function mp(e, t, n) {
	var r = (e[e.l++] & 96) >> 5;
	return e.l += n.biff == 2 ? 6 : n.biff == 12 ? 14 : 7, [r];
}
function hp(e) {
	var t = e[e.l + 1] & 1;
	return e.l += 4, [t, 1];
}
function gp(e, t, n) {
	e.l += 2;
	for (var r = e.read_shift(n && n.biff == 2 ? 1 : 2), i = [], a = 0; a <= r; ++a) i.push(e.read_shift(n && n.biff == 2 ? 1 : 2));
	return i;
}
function _p(e, t, n) {
	var r = e[e.l + 1] & 255 ? 1 : 0;
	return e.l += 2, [r, e.read_shift(n && n.biff == 2 ? 1 : 2)];
}
function vp(e, t, n) {
	var r = e[e.l + 1] & 255 ? 1 : 0;
	return e.l += 2, [r, e.read_shift(n && n.biff == 2 ? 1 : 2)];
}
function yp(e) {
	var t = e[e.l + 1] & 255 ? 1 : 0;
	return e.l += 2, [t, e.read_shift(2)];
}
function bp(e, t, n) {
	var r = e[e.l + 1] & 255 ? 1 : 0;
	return e.l += n && n.biff == 2 ? 3 : 4, [r];
}
function xp(e) {
	return [e.read_shift(1), e.read_shift(1)];
}
function Sp(e) {
	return e.read_shift(2), xp(e, 2);
}
function Cp(e) {
	return e.read_shift(2), xp(e, 2);
}
function wp(e, t, n) {
	var r = (e[e.l] & 96) >> 5;
	return e.l += 1, [r, ip(e, 0, n)];
}
function Tp(e, t, n) {
	var r = (e[e.l] & 96) >> 5;
	return e.l += 1, [r, sp(e, 0, n)];
}
function Ep(e, t, n) {
	var r = (e[e.l] & 96) >> 5;
	e.l += 1;
	var i = e.read_shift(2);
	return n && n.biff == 5 && (e.l += 12), [
		r,
		i,
		ip(e, 0, n)
	];
}
function Dp(e, t, n) {
	var r = (e[e.l] & 96) >> 5;
	e.l += 1;
	var i = e.read_shift(n && n.biff <= 3 ? 1 : 2);
	return [
		th[i],
		eh[i],
		r
	];
}
function Op(e, t, n) {
	var r = e[e.l++], i = e.read_shift(1), a = n && n.biff <= 3 ? [r == 88 ? -1 : 0, e.read_shift(1)] : kp(e);
	return [i, (a[0] === 0 ? eh : $m)[a[1]]];
}
function kp(e) {
	return [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
}
function Ap(e, t, n) {
	e.l += n && n.biff == 2 ? 3 : 4;
}
function jp(e, t, n) {
	return e.l++, n && n.biff == 12 ? [e.read_shift(4, "i"), 0] : [e.read_shift(2), e.read_shift(n && n.biff == 2 ? 1 : 2)];
}
function Mp(e) {
	return e.l++, io[e.read_shift(1)];
}
function Np(e) {
	return e.l++, e.read_shift(2);
}
function Pp(e) {
	return e.l++, e.read_shift(1) !== 0;
}
function Fp(e) {
	return e.l++, Aa(e, 8);
}
function Ip(e, t, n) {
	return e.l++, bs(e, t - 1, n);
}
function Lp(e, t) {
	var n = [e.read_shift(1)];
	if (t == 12) switch (n[0]) {
		case 2:
			n[0] = 4;
			break;
		case 4:
			n[0] = 16;
			break;
		case 0:
			n[0] = 1;
			break;
		case 1: n[0] = 2;
	}
	switch (n[0]) {
		case 4:
			n[1] = ps(e, 1) ? "TRUE" : "FALSE", t != 12 && (e.l += 7);
			break;
		case 37:
		case 16:
			n[1] = io[e[e.l]], e.l += t == 12 ? 4 : 8;
			break;
		case 0:
			e.l += 8;
			break;
		case 1:
			n[1] = Aa(e, 8);
			break;
		case 2:
			n[1] = Ts(e, 0, { biff: t > 0 && t < 8 ? 2 : t });
			break;
		default: throw Error("Bad SerAr: " + n[0]);
	}
	return n;
}
function Rp(e, t, n) {
	for (var r = e.read_shift(n.biff == 12 ? 4 : 2), i = [], a = 0; a != r; ++a) i.push((n.biff == 12 ? Oa : Ws)(e, 8));
	return i;
}
function zp(e, t, n) {
	var r = 0, i = 0;
	n.biff == 12 ? (r = e.read_shift(4), i = e.read_shift(4)) : (i = 1 + e.read_shift(1), r = 1 + e.read_shift(2)), n.biff >= 2 && n.biff < 8 && (--r, --i == 0 && (i = 256));
	for (var a = 0, o = []; a != r && (o[a] = []); ++a) for (var s = 0; s != i; ++s) o[a][s] = Lp(e, n.biff);
	return o;
}
function Bp(e, t, n) {
	var r = e.read_shift(1) >>> 5 & 3, i = !n || n.biff >= 8 ? 4 : 2, a = e.read_shift(i);
	switch (n.biff) {
		case 2:
			e.l += 5;
			break;
		case 3:
		case 4:
			e.l += 8;
			break;
		case 5: e.l += 12;
	}
	return [
		r,
		0,
		a
	];
}
function Vp(e, t, n) {
	return n.biff == 5 ? Hp(e, t, n) : [
		e.read_shift(1) >>> 5 & 3,
		e.read_shift(2),
		e.read_shift(4)
	];
}
function Hp(e) {
	var t = e.read_shift(1) >>> 5 & 3, n = e.read_shift(2, "i");
	e.l += 8;
	var r = e.read_shift(2);
	return e.l += 12, [
		t,
		n,
		r
	];
}
function Up(e, t, n) {
	var r = e.read_shift(1) >>> 5 & 3;
	return e.l += n && n.biff == 2 ? 3 : 4, [r, e.read_shift(n && n.biff == 2 ? 1 : 2)];
}
function Wp(e, t, n) {
	return [e.read_shift(1) >>> 5 & 3, e.read_shift(n && n.biff == 2 ? 1 : 2)];
}
function Gp(e, t, n) {
	var r = e.read_shift(1) >>> 5 & 3;
	return e.l += 4, n.biff < 8 && e.l--, n.biff == 12 && (e.l += 2), [r];
}
function Kp(e, t, n) {
	var r = (e[e.l++] & 96) >> 5, i = e.read_shift(2), a = 4;
	if (n) switch (n.biff) {
		case 5:
			a = 15;
			break;
		case 12: a = 6;
	}
	return e.l += a, [r, i];
}
var qp = Oi, Jp = Oi, Yp = Oi;
function Xp(e, t, n) {
	return e.l += 2, [op(e, 4, n)];
}
function Zp(e) {
	return e.l += 6, [];
}
var Qp = Xp, $p = Zp, em = Zp, tm = Xp;
function nm(e) {
	return e.l += 2, [hs(e), e.read_shift(2) & 1];
}
var rm = Xp, im = nm, am = Zp, om = Xp, sm = Xp, cm = [
	"Data",
	"All",
	"Headers",
	"??",
	"?Data2",
	"??",
	"?DataHeaders",
	"??",
	"Totals",
	"??",
	"??",
	"??",
	"?DataTotals",
	"??",
	"??",
	"??",
	"?Current"
];
function lm(e) {
	e.l += 2;
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(4), i = e.read_shift(2), a = e.read_shift(2), o = cm[n >> 2 & 31];
	return {
		ixti: t,
		coltype: n & 3,
		rt: o,
		idx: r,
		c: i,
		C: a
	};
}
function um(e) {
	return e.l += 2, [e.read_shift(4)];
}
function dm(e, t, n) {
	return e.l += 5, e.l += 2, e.l += n.biff == 2 ? 1 : 4, ["PTGSHEET"];
}
function fm(e, t, n) {
	return e.l += n.biff == 2 ? 4 : 5, ["PTGENDSHEET"];
}
function pm(e) {
	return [e.read_shift(1) >>> 5 & 3, e.read_shift(2)];
}
function mm(e) {
	return [e.read_shift(1) >>> 5 & 3, e.read_shift(2)];
}
function hm(e) {
	return e.l += 4, [0, 0];
}
var gm = {
	1: {
		n: "PtgExp",
		f: jp
	},
	2: {
		n: "PtgTbl",
		f: Yp
	},
	3: {
		n: "PtgAdd",
		f: $f
	},
	4: {
		n: "PtgSub",
		f: $f
	},
	5: {
		n: "PtgMul",
		f: $f
	},
	6: {
		n: "PtgDiv",
		f: $f
	},
	7: {
		n: "PtgPower",
		f: $f
	},
	8: {
		n: "PtgConcat",
		f: $f
	},
	9: {
		n: "PtgLt",
		f: $f
	},
	10: {
		n: "PtgLe",
		f: $f
	},
	11: {
		n: "PtgEq",
		f: $f
	},
	12: {
		n: "PtgGe",
		f: $f
	},
	13: {
		n: "PtgGt",
		f: $f
	},
	14: {
		n: "PtgNe",
		f: $f
	},
	15: {
		n: "PtgIsect",
		f: $f
	},
	16: {
		n: "PtgUnion",
		f: $f
	},
	17: {
		n: "PtgRange",
		f: $f
	},
	18: {
		n: "PtgUplus",
		f: $f
	},
	19: {
		n: "PtgUminus",
		f: $f
	},
	20: {
		n: "PtgPercent",
		f: $f
	},
	21: {
		n: "PtgParen",
		f: $f
	},
	22: {
		n: "PtgMissArg",
		f: $f
	},
	23: {
		n: "PtgStr",
		f: Ip
	},
	26: {
		n: "PtgSheet",
		f: dm
	},
	27: {
		n: "PtgEndSheet",
		f: fm
	},
	28: {
		n: "PtgErr",
		f: Mp
	},
	29: {
		n: "PtgBool",
		f: Pp
	},
	30: {
		n: "PtgInt",
		f: Np
	},
	31: {
		n: "PtgNum",
		f: Fp
	},
	32: {
		n: "PtgArray",
		f: mp
	},
	33: {
		n: "PtgFunc",
		f: Dp
	},
	34: {
		n: "PtgFuncVar",
		f: Op
	},
	35: {
		n: "PtgName",
		f: Bp
	},
	36: {
		n: "PtgRef",
		f: wp
	},
	37: {
		n: "PtgArea",
		f: lp
	},
	38: {
		n: "PtgMemArea",
		f: Up
	},
	39: {
		n: "PtgMemErr",
		f: qp
	},
	40: {
		n: "PtgMemNoMem",
		f: Jp
	},
	41: {
		n: "PtgMemFunc",
		f: Wp
	},
	42: {
		n: "PtgRefErr",
		f: Gp
	},
	43: {
		n: "PtgAreaErr",
		f: dp
	},
	44: {
		n: "PtgRefN",
		f: Tp
	},
	45: {
		n: "PtgAreaN",
		f: pp
	},
	46: {
		n: "PtgMemAreaN",
		f: pm
	},
	47: {
		n: "PtgMemNoMemN",
		f: mm
	},
	57: {
		n: "PtgNameX",
		f: Vp
	},
	58: {
		n: "PtgRef3d",
		f: Ep
	},
	59: {
		n: "PtgArea3d",
		f: up
	},
	60: {
		n: "PtgRefErr3d",
		f: Kp
	},
	61: {
		n: "PtgAreaErr3d",
		f: fp
	},
	255: {}
}, _m = {
	64: 32,
	96: 32,
	65: 33,
	97: 33,
	66: 34,
	98: 34,
	67: 35,
	99: 35,
	68: 36,
	100: 36,
	69: 37,
	101: 37,
	70: 38,
	102: 38,
	71: 39,
	103: 39,
	72: 40,
	104: 40,
	73: 41,
	105: 41,
	74: 42,
	106: 42,
	75: 43,
	107: 43,
	76: 44,
	108: 44,
	77: 45,
	109: 45,
	78: 46,
	110: 46,
	79: 47,
	111: 47,
	88: 34,
	120: 34,
	89: 57,
	121: 57,
	90: 58,
	122: 58,
	91: 59,
	123: 59,
	92: 60,
	124: 60,
	93: 61,
	125: 61
}, vm = {
	1: {
		n: "PtgElfLel",
		f: nm
	},
	2: {
		n: "PtgElfRw",
		f: om
	},
	3: {
		n: "PtgElfCol",
		f: Qp
	},
	6: {
		n: "PtgElfRwV",
		f: sm
	},
	7: {
		n: "PtgElfColV",
		f: tm
	},
	10: {
		n: "PtgElfRadical",
		f: rm
	},
	11: {
		n: "PtgElfRadicalS",
		f: am
	},
	13: {
		n: "PtgElfColS",
		f: $p
	},
	15: {
		n: "PtgElfColSV",
		f: em
	},
	16: {
		n: "PtgElfRadicalLel",
		f: im
	},
	25: {
		n: "PtgList",
		f: lm
	},
	29: {
		n: "PtgSxName",
		f: um
	},
	255: {}
}, ym = {
	0: {
		n: "PtgAttrNoop",
		f: hm
	},
	1: {
		n: "PtgAttrSemi",
		f: bp
	},
	2: {
		n: "PtgAttrIf",
		f: vp
	},
	4: {
		n: "PtgAttrChoose",
		f: gp
	},
	8: {
		n: "PtgAttrGoto",
		f: _p
	},
	16: {
		n: "PtgAttrSum",
		f: Ap
	},
	32: {
		n: "PtgAttrBaxcel",
		f: hp
	},
	33: {
		n: "PtgAttrBaxcel",
		f: hp
	},
	64: {
		n: "PtgAttrSpace",
		f: Sp
	},
	65: {
		n: "PtgAttrSpaceSemi",
		f: Cp
	},
	128: {
		n: "PtgAttrIfError",
		f: yp
	},
	255: {}
};
function bm(e, t, n, r) {
	if (r.biff < 8) return Oi(e, t);
	for (var i = e.l + t, a = [], o = 0; o !== n.length; ++o) switch (n[o][0]) {
		case "PtgArray":
			n[o][1] = zp(e, 0, r), a.push(n[o][1]);
			break;
		case "PtgMemArea":
			n[o][2] = Rp(e, n[o][1], r), a.push(n[o][2]);
			break;
		case "PtgExp":
			r && r.biff == 12 && (n[o][1][1] = e.read_shift(4), a.push(n[o][1]));
			break;
		case "PtgList":
		case "PtgElfRadicalS":
		case "PtgElfColS":
		case "PtgElfColSV": throw "Unsupported " + n[o][0];
	}
	return t = i - e.l, t !== 0 && a.push(Oi(e, t)), a;
}
function xm(e, t, n) {
	for (var r = e.l + t, i, a, o = []; r != e.l;) t = r - e.l, a = e[e.l], i = gm[a] || gm[_m[a]], (a === 24 || a === 25) && (i = (a === 24 ? vm : ym)[e[e.l + 1]]), !i || !i.f ? Oi(e, t) : o.push([i.n, i.f(e, t, n)]);
	return o;
}
function Sm(e) {
	for (var t = [], n = 0; n < e.length; ++n) {
		for (var r = e[n], i = [], a = 0; a < r.length; ++a) {
			var o = r[a];
			if (o) switch (o[0]) {
				case 2:
					i.push("\"" + o[1].replace(/"/g, "\"\"") + "\"");
					break;
				default: i.push(o[1]);
			}
			else i.push("");
		}
		t.push(i.join(","));
	}
	return t.join(";");
}
var Cm = {
	PtgAdd: "+",
	PtgConcat: "&",
	PtgDiv: "/",
	PtgEq: "=",
	PtgGe: ">=",
	PtgGt: ">",
	PtgLe: "<=",
	PtgLt: "<",
	PtgMul: "*",
	PtgNe: "<>",
	PtgPower: "^",
	PtgSub: "-"
};
function wm(e, t) {
	var n = e.lastIndexOf("!"), r = t.lastIndexOf("!");
	return n == -1 && r == -1 ? e + ":" + t : n > 0 && r > 0 && e.slice(0, n).toLowerCase() == t.slice(0, r).toLowerCase() ? e + ":" + t.slice(r + 1) : (console.error("Cannot hydrate range", e, t), e + ":" + t);
}
function Tm(e, t, n) {
	if (!e) return "SH33TJSERR0";
	if (n.biff > 8 && (!e.XTI || !e.XTI[t])) return e.SheetNames[t];
	if (!e.XTI) return "SH33TJSERR6";
	var r = e.XTI[t];
	if (n.biff < 8) return t > 1e4 && (t -= 65536), t < 0 && (t = -t), t == 0 ? "" : e.XTI[t - 1];
	if (!r) return "SH33TJSERR1";
	var i = "";
	if (n.biff > 8) switch (e[r[0]][0]) {
		case 357: return i = r[1] == -1 ? "#REF" : e.SheetNames[r[1]], r[1] == r[2] ? i : i + ":" + e.SheetNames[r[2]];
		case 358: return n.SID == null ? "SH33TJSSAME" + e[r[0]][0] : e.SheetNames[n.SID];
		default: return "SH33TJSSRC" + e[r[0]][0];
	}
	switch (e[r[0]][0][0]) {
		case 1025: return i = r[1] == -1 ? "#REF" : e.SheetNames[r[1]] || "SH33TJSERR3", r[1] == r[2] ? i : i + ":" + e.SheetNames[r[2]];
		case 14849: return e[r[0]].slice(1).map(function(e) {
			return e.Name;
		}).join(";;");
		default: return e[r[0]][0][3] ? (i = r[1] == -1 ? "#REF" : e[r[0]][0][3][r[1]] || "SH33TJSERR4", r[1] == r[2] ? i : i + ":" + e[r[0]][0][3][r[2]]) : "SH33TJSERR2";
	}
}
function Em(e, t, n) {
	var r = Tm(e, t, n);
	return r == "#REF" ? r : Yi(r, n);
}
function Dm(e, t, n, r, i) {
	var a = i && i.biff || 8, o = {
		s: {
			c: 0,
			r: 0
		},
		e: {
			c: 0,
			r: 0
		}
	}, s = [], c, l, u, d = 0, f = 0, p, m = "";
	if (!e[0] || !e[0][0]) return "";
	for (var h = -1, g = "", _ = 0, v = e[0].length; _ < v; ++_) {
		var y = e[0][_];
		switch (y[0]) {
			case "PtgUminus":
				s.push("-" + s.pop());
				break;
			case "PtgUplus":
				s.push("+" + s.pop());
				break;
			case "PtgPercent":
				s.push(s.pop() + "%");
				break;
			case "PtgAdd":
			case "PtgConcat":
			case "PtgDiv":
			case "PtgEq":
			case "PtgGe":
			case "PtgGt":
			case "PtgLe":
			case "PtgLt":
			case "PtgMul":
			case "PtgNe":
			case "PtgPower":
			case "PtgSub":
				if (c = s.pop(), l = s.pop(), h >= 0) {
					switch (e[0][h][1][0]) {
						case 0:
							g = yn(" ", e[0][h][1][1]);
							break;
						case 1:
							g = yn("\r", e[0][h][1][1]);
							break;
						default: if (g = "", i.WTF) throw Error("Unexpected PtgAttrSpaceType " + e[0][h][1][0]);
					}
					l += g, h = -1;
				}
				s.push(l + Cm[y[0]] + c);
				break;
			case "PtgIsect":
				c = s.pop(), l = s.pop(), s.push(l + " " + c);
				break;
			case "PtgUnion":
				c = s.pop(), l = s.pop(), s.push(l + "," + c);
				break;
			case "PtgRange":
				c = s.pop(), l = s.pop(), s.push(wm(l, c));
				break;
			case "PtgAttrChoose": break;
			case "PtgAttrGoto": break;
			case "PtgAttrIf": break;
			case "PtgAttrIfError": break;
			case "PtgRef":
				u = ji(y[1][1], o, i), s.push(Ni(u, a));
				break;
			case "PtgRefN":
				u = n ? ji(y[1][1], n, i) : y[1][1], s.push(Ni(u, a));
				break;
			case "PtgRef3d":
				d = y[1][1], u = ji(y[1][2], o, i), m = Em(r, d, i), s.push(m + "!" + Ni(u, a));
				break;
			case "PtgFunc":
			case "PtgFuncVar":
				var b = y[1][0], x = y[1][1];
				b ||= 0, b &= 127;
				var S = b == 0 ? [] : s.slice(-b);
				s.length -= b, x === "User" && (x = S.shift()), s.push(x + "(" + S.join(",") + ")");
				break;
			case "PtgBool":
				s.push(y[1] ? "TRUE" : "FALSE");
				break;
			case "PtgInt":
				s.push(y[1]);
				break;
			case "PtgNum":
				s.push(String(y[1]));
				break;
			case "PtgStr":
				s.push("\"" + y[1].replace(/"/g, "\"\"") + "\"");
				break;
			case "PtgErr":
				s.push(y[1]);
				break;
			case "PtgAreaN":
				p = Mi(y[1][1], n ? { s: n } : o, i), s.push(Pi(p, i));
				break;
			case "PtgArea":
				p = Mi(y[1][1], o, i), s.push(Pi(p, i));
				break;
			case "PtgArea3d":
				d = y[1][1], p = y[1][2], m = Em(r, d, i), s.push(m + "!" + Pi(p, i));
				break;
			case "PtgAttrSum":
				s.push("SUM(" + s.pop() + ")");
				break;
			case "PtgAttrBaxcel":
			case "PtgAttrSemi": break;
			case "PtgName":
				f = y[1][2];
				var C = (r.names || [])[f - 1] || (r[0] || [])[f], w = C ? C.Name : "SH33TJSNAME" + String(f);
				w && w.slice(0, 6) == "_xlfn." && !i.xlfn && (w = w.slice(6)), s.push(w);
				break;
			case "PtgNameX":
				var T = y[1][1];
				f = y[1][2];
				var E;
				if (i.biff <= 5) T < 0 && (T = -T), r[T] && (E = r[T][f]);
				else {
					var D = "";
					if (((r[T] || [])[0] || [])[0] == 14849 || (((r[T] || [])[0] || [])[0] == 1025 ? r[T][f] && r[T][f].itab > 0 && (D = r.SheetNames[r[T][f].itab - 1] + "!") : D = r.SheetNames[f - 1] + "!"), r[T] && r[T][f]) D += r[T][f].Name;
					else if (r[0] && r[0][f]) D += r[0][f].Name;
					else {
						var O = (Tm(r, T, i) || "").split(";;");
						O[f - 1] ? D = O[f - 1] : D += "SH33TJSERRX";
					}
					s.push(D);
					break;
				}
				E ||= { Name: "SH33TJSERRY" }, s.push(E.Name);
				break;
			case "PtgParen":
				var k = "(", A = ")";
				if (h >= 0) {
					switch (g = "", e[0][h][1][0]) {
						case 2:
							k = yn(" ", e[0][h][1][1]) + k;
							break;
						case 3:
							k = yn("\r", e[0][h][1][1]) + k;
							break;
						case 4:
							A = yn(" ", e[0][h][1][1]) + A;
							break;
						case 5:
							A = yn("\r", e[0][h][1][1]) + A;
							break;
						default: if (i.WTF) throw Error("Unexpected PtgAttrSpaceType " + e[0][h][1][0]);
					}
					h = -1;
				}
				s.push(k + s.pop() + A);
				break;
			case "PtgRefErr":
				s.push("#REF!");
				break;
			case "PtgRefErr3d":
				s.push("#REF!");
				break;
			case "PtgExp":
				u = {
					c: y[1][1],
					r: y[1][0]
				};
				var j = {
					c: n.c,
					r: n.r
				};
				if (r.sharedf[Gi(u)]) {
					var ee = r.sharedf[Gi(u)];
					s.push(Dm(ee, o, j, r, i));
				} else {
					var M = !1;
					for (c = 0; c != r.arrayf.length; ++c) if (l = r.arrayf[c], !(u.c < l[0].s.c || u.c > l[0].e.c) && !(u.r < l[0].s.r || u.r > l[0].e.r)) {
						s.push(Dm(l[1], o, j, r, i)), M = !0;
						break;
					}
					M || s.push(y[1]);
				}
				break;
			case "PtgArray":
				s.push("{" + Sm(y[1]) + "}");
				break;
			case "PtgMemArea": break;
			case "PtgAttrSpace":
			case "PtgAttrSpaceSemi":
				h = _;
				break;
			case "PtgTbl": break;
			case "PtgMemErr": break;
			case "PtgMissArg":
				s.push("");
				break;
			case "PtgAreaErr":
				s.push("#REF!");
				break;
			case "PtgAreaErr3d":
				s.push("#REF!");
				break;
			case "PtgList":
				s.push("Table" + y[1].idx + "[#" + y[1].rt + "]");
				break;
			case "PtgMemAreaN":
			case "PtgMemNoMemN":
			case "PtgAttrNoop":
			case "PtgSheet":
			case "PtgEndSheet": break;
			case "PtgMemFunc": break;
			case "PtgMemNoMem": break;
			case "PtgElfCol":
			case "PtgElfColS":
			case "PtgElfColSV":
			case "PtgElfColV":
			case "PtgElfLel":
			case "PtgElfRadical":
			case "PtgElfRadicalLel":
			case "PtgElfRadicalS":
			case "PtgElfRw":
			case "PtgElfRwV": throw Error("Unsupported ELFs");
			case "PtgSxName": throw Error("Unrecognized Formula Token: " + String(y));
			default: throw Error("Unrecognized Formula Token: " + String(y));
		}
		if (i.biff != 3 && h >= 0 && [
			"PtgAttrSpace",
			"PtgAttrSpaceSemi",
			"PtgAttrGoto"
		].indexOf(e[0][_][0]) == -1) {
			y = e[0][h];
			var te = !0;
			switch (y[1][0]) {
				case 4: te = !1;
				case 0:
					g = yn(" ", y[1][1]);
					break;
				case 5: te = !1;
				case 1:
					g = yn("\r", y[1][1]);
					break;
				default: if (g = "", i.WTF) throw Error("Unexpected PtgAttrSpaceType " + y[1][0]);
			}
			s.push((te ? g : "") + s.pop() + (te ? "" : g)), h = -1;
		}
	}
	if (s.length > 1 && i.WTF) throw Error("bad formula stack");
	return s[0] == "TRUE" || s[0] != "FALSE" && s[0];
}
function Om(e, t, n) {
	var r = e.l + t, i = n.biff == 2 ? 1 : 2, a, o = e.read_shift(i);
	if (o == 65535) return [[], Oi(e, t - 2)];
	var s = xm(e, o, n);
	return t !== o + i && (a = bm(e, t - o - i, s, n)), e.l = r, [s, a];
}
function km(e, t, n) {
	var r = e.l + t, i = n.biff == 2 ? 1 : 2, a, o = e.read_shift(i);
	if (o == 65535) return [[], Oi(e, t - 2)];
	var s = xm(e, o, n);
	return t !== o + i && (a = bm(e, t - o - i, s, n)), e.l = r, [s, a];
}
function Am(e, t, n, r) {
	var i = e.l + t, a = xm(e, r, n), o;
	return i !== e.l && (o = bm(e, i - e.l, a, n)), [a, o];
}
function jm(e, t, n) {
	var r = e.l + t, i, a = e.read_shift(2), o = xm(e, a, n);
	return a == 65535 ? [[], Oi(e, t - 2)] : (t !== a + 2 && (i = bm(e, r - a - 2, o, n)), [o, i]);
}
function Mm(e) {
	var t;
	if (gi(e, e.l + 6) !== 65535) return [Aa(e), "n"];
	switch (e[e.l]) {
		case 0: return e.l += 8, ["String", "s"];
		case 1: return t = e[e.l + 2] === 1, e.l += 8, [t, "b"];
		case 2: return t = e[e.l + 2], e.l += 8, [t, "e"];
		case 3: return e.l += 8, ["", "s"];
	}
	return [];
}
function Nm(e) {
	if (e == null) {
		var t = q(8);
		return t.write_shift(1, 3), t.write_shift(1, 0), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(2, 65535), t;
	}
	return ja(typeof e == "number" ? e : 0);
}
function Pm(e, t, n) {
	var r = e.l + t, i = Ls(e, 6, n), a = Mm(e, 8), o = e.read_shift(1);
	n.biff != 2 && (e.read_shift(1), n.biff >= 5 && e.read_shift(4));
	var s = km(e, r - e.l, n);
	return {
		cell: i,
		val: a[0],
		formula: s,
		shared: o >> 3 & 1,
		tt: a[1]
	};
}
function Fm(e, t, n, r, i) {
	var a = Rs(t, n, i), o = Nm(e.v), s = q(6);
	s.write_shift(2, 33), s.write_shift(4, 0);
	for (var c = q(e.bf.length), l = 0; l < e.bf.length; ++l) c[l] = e.bf[l];
	return H([
		a,
		o,
		s,
		c
	]);
}
function Im(e, t, n) {
	var r = xm(e, e.read_shift(4), n), i = e.read_shift(4);
	return [r, i > 0 ? bm(e, i, r, n) : null];
}
var Lm = Im, Rm = Im, zm = Im, Bm = Im;
function Vm(e) {
	if ((e | 0) == e && e < 2 ** 16 && e >= 0) {
		var t = q(11);
		return t.write_shift(4, 3), t.write_shift(1, 30), t.write_shift(2, e), t.write_shift(4, 0), t;
	}
	var n = q(17);
	return n.write_shift(4, 11), n.write_shift(1, 31), n.write_shift(8, e), n.write_shift(4, 0), n;
}
function Hm(e) {
	var t = q(10);
	return t.write_shift(4, 2), t.write_shift(1, 28), t.write_shift(1, e), t.write_shift(4, 0), t;
}
function Um(e) {
	var t = q(10);
	return t.write_shift(4, 2), t.write_shift(1, 29), t.write_shift(1, +!!e), t.write_shift(4, 0), t;
}
function Wm(e) {
	var t = q(7);
	t.write_shift(4, 3 + 2 * e.length), t.write_shift(1, 23), t.write_shift(2, e.length);
	var n = q(2 * e.length);
	n.write_shift(2 * e.length, e, "utf16le");
	var r = q(4);
	return r.write_shift(4, 0), H([
		t,
		n,
		r
	]);
}
function Gm(e) {
	var t = Wi(e), n = q(15);
	return n.write_shift(4, 7), n.write_shift(1, 36), n.write_shift(4, t.r), n.write_shift(2, t.c | (e.charAt(0) == "$" ? 0 : 1) << 14 | !e.match(/\$\d/) << 15), n.write_shift(4, 0), n;
}
function Km(e, t) {
	var n = e.lastIndexOf("!"), r = e.slice(0, n);
	e = e.slice(n + 1);
	var i = Wi(e);
	r.charAt(0) == "'" && (r = r.slice(1, -1).replace(/''/g, "'"));
	var a = q(17);
	return a.write_shift(4, 9), a.write_shift(1, 58), a.write_shift(2, 2 + t.SheetNames.map(function(e) {
		return e.toLowerCase();
	}).indexOf(r.toLowerCase())), a.write_shift(4, i.r), a.write_shift(2, i.c | (e.charAt(0) == "$" ? 0 : 1) << 14 | !e.match(/\$\d/) << 15), a.write_shift(4, 0), a;
}
function qm(e, t) {
	var n = e.lastIndexOf("!"), r = e.slice(0, n);
	e = e.slice(n + 1), r.charAt(0) == "'" && (r = r.slice(1, -1).replace(/''/g, "'"));
	var i = q(17);
	return i.write_shift(4, 9), i.write_shift(1, 60), i.write_shift(2, 2 + t.SheetNames.map(function(e) {
		return e.toLowerCase();
	}).indexOf(r.toLowerCase())), i.write_shift(4, 0), i.write_shift(2, 0), i.write_shift(4, 0), i;
}
function Jm(e) {
	var t = e.split(":"), n = t[0], r = q(23);
	r.write_shift(4, 15), n = t[0];
	var i = Wi(n);
	return r.write_shift(1, 36), r.write_shift(4, i.r), r.write_shift(2, i.c | (n.charAt(0) == "$" ? 0 : 1) << 14 | !n.match(/\$\d/) << 15), r.write_shift(4, 0), n = t[1], i = Wi(n), r.write_shift(1, 36), r.write_shift(4, i.r), r.write_shift(2, i.c | (n.charAt(0) == "$" ? 0 : 1) << 14 | !n.match(/\$\d/) << 15), r.write_shift(4, 0), r.write_shift(1, 17), r.write_shift(4, 0), r;
}
function Ym(e, t) {
	var n = e.lastIndexOf("!"), r = e.slice(0, n);
	e = e.slice(n + 1), r.charAt(0) == "'" && (r = r.slice(1, -1).replace(/''/g, "'"));
	var i = e.split(":"), a = q(27);
	a.write_shift(4, 19);
	var o = i[0], s = Wi(o);
	return a.write_shift(1, 58), a.write_shift(2, 2 + t.SheetNames.map(function(e) {
		return e.toLowerCase();
	}).indexOf(r.toLowerCase())), a.write_shift(4, s.r), a.write_shift(2, s.c | (o.charAt(0) == "$" ? 0 : 1) << 14 | !o.match(/\$\d/) << 15), o = i[1], s = Wi(o), a.write_shift(1, 58), a.write_shift(2, 2 + t.SheetNames.map(function(e) {
		return e.toLowerCase();
	}).indexOf(r.toLowerCase())), a.write_shift(4, s.r), a.write_shift(2, s.c | (o.charAt(0) == "$" ? 0 : 1) << 14 | !o.match(/\$\d/) << 15), a.write_shift(1, 17), a.write_shift(4, 0), a;
}
function Xm(e, t) {
	var n = e.lastIndexOf("!"), r = e.slice(0, n);
	e = e.slice(n + 1), r.charAt(0) == "'" && (r = r.slice(1, -1).replace(/''/g, "'"));
	var i = Ki(e), a = q(23);
	return a.write_shift(4, 15), a.write_shift(1, 59), a.write_shift(2, 2 + t.SheetNames.map(function(e) {
		return e.toLowerCase();
	}).indexOf(r.toLowerCase())), a.write_shift(4, i.s.r), a.write_shift(4, i.e.r), a.write_shift(2, i.s.c), a.write_shift(2, i.e.c), a.write_shift(4, 0), a;
}
function Zm(e, t) {
	if (typeof e == "number") return Vm(e);
	if (typeof e == "boolean") return Um(e);
	if (/^#(DIV\/0!|GETTING_DATA|N\/A|NAME\?|NULL!|NUM!|REF!|VALUE!)$/.test(e)) return Hm(+ao[e]);
	if (e.match(/^\$?(?:[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D]|[A-Z]{1,2})\$?(?:10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})$/)) return Gm(e);
	if (e.match(/^\$?(?:[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D]|[A-Z]{1,2})\$?(?:10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5}):\$?(?:[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D]|[A-Z]{1,2})\$?(?:10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})$/)) return Jm(e);
	if (e.match(/^#REF!\$?(?:[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D]|[A-Z]{1,2})\$?(?:10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5}):\$?(?:[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D]|[A-Z]{1,2})\$?(?:10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})$/)) return Xm(e, t);
	if (e.match(/^(?:'[^\\\/?*\[\]:]*'|[^'][^\\\/?*\[\]:'`~!@#$%^()\-=+{}|;,<.>]*)!\$?(?:[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D]|[A-Z]{1,2})\$?(?:10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})$/)) return Km(e, t);
	if (e.match(/^(?:'[^\\\/?*\[\]:]*'|[^'][^\\\/?*\[\]:'`~!@#$%^()\-=+{}|;,<.>]*)!\$?(?:[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D]|[A-Z]{1,2})\$?(?:10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5}):\$?(?:[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D]|[A-Z]{1,2})\$?(?:10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})$/)) return Ym(e, t);
	if (/^(?:'[^\\\/?*\[\]:]*'|[^'][^\\\/?*\[\]:'`~!@#$%^()\-=+{}|;,<.>]*)!#REF!$/.test(e)) return qm(e, t);
	if (/^".*"$/.test(e)) return Wm(e);
	if (/^[+-]\d+$/.test(e)) return Vm(parseInt(e, 10));
	throw "Formula |" + e + "| not supported for XLSB";
}
var Qm = Zm, $m = {
	0: "BEEP",
	1: "OPEN",
	2: "OPEN.LINKS",
	3: "CLOSE.ALL",
	4: "SAVE",
	5: "SAVE.AS",
	6: "FILE.DELETE",
	7: "PAGE.SETUP",
	8: "PRINT",
	9: "PRINTER.SETUP",
	10: "QUIT",
	11: "NEW.WINDOW",
	12: "ARRANGE.ALL",
	13: "WINDOW.SIZE",
	14: "WINDOW.MOVE",
	15: "FULL",
	16: "CLOSE",
	17: "RUN",
	22: "SET.PRINT.AREA",
	23: "SET.PRINT.TITLES",
	24: "SET.PAGE.BREAK",
	25: "REMOVE.PAGE.BREAK",
	26: "FONT",
	27: "DISPLAY",
	28: "PROTECT.DOCUMENT",
	29: "PRECISION",
	30: "A1.R1C1",
	31: "CALCULATE.NOW",
	32: "CALCULATION",
	34: "DATA.FIND",
	35: "EXTRACT",
	36: "DATA.DELETE",
	37: "SET.DATABASE",
	38: "SET.CRITERIA",
	39: "SORT",
	40: "DATA.SERIES",
	41: "TABLE",
	42: "FORMAT.NUMBER",
	43: "ALIGNMENT",
	44: "STYLE",
	45: "BORDER",
	46: "CELL.PROTECTION",
	47: "COLUMN.WIDTH",
	48: "UNDO",
	49: "CUT",
	50: "COPY",
	51: "PASTE",
	52: "CLEAR",
	53: "PASTE.SPECIAL",
	54: "EDIT.DELETE",
	55: "INSERT",
	56: "FILL.RIGHT",
	57: "FILL.DOWN",
	61: "DEFINE.NAME",
	62: "CREATE.NAMES",
	63: "FORMULA.GOTO",
	64: "FORMULA.FIND",
	65: "SELECT.LAST.CELL",
	66: "SHOW.ACTIVE.CELL",
	67: "GALLERY.AREA",
	68: "GALLERY.BAR",
	69: "GALLERY.COLUMN",
	70: "GALLERY.LINE",
	71: "GALLERY.PIE",
	72: "GALLERY.SCATTER",
	73: "COMBINATION",
	74: "PREFERRED",
	75: "ADD.OVERLAY",
	76: "GRIDLINES",
	77: "SET.PREFERRED",
	78: "AXES",
	79: "LEGEND",
	80: "ATTACH.TEXT",
	81: "ADD.ARROW",
	82: "SELECT.CHART",
	83: "SELECT.PLOT.AREA",
	84: "PATTERNS",
	85: "MAIN.CHART",
	86: "OVERLAY",
	87: "SCALE",
	88: "FORMAT.LEGEND",
	89: "FORMAT.TEXT",
	90: "EDIT.REPEAT",
	91: "PARSE",
	92: "JUSTIFY",
	93: "HIDE",
	94: "UNHIDE",
	95: "WORKSPACE",
	96: "FORMULA",
	97: "FORMULA.FILL",
	98: "FORMULA.ARRAY",
	99: "DATA.FIND.NEXT",
	100: "DATA.FIND.PREV",
	101: "FORMULA.FIND.NEXT",
	102: "FORMULA.FIND.PREV",
	103: "ACTIVATE",
	104: "ACTIVATE.NEXT",
	105: "ACTIVATE.PREV",
	106: "UNLOCKED.NEXT",
	107: "UNLOCKED.PREV",
	108: "COPY.PICTURE",
	109: "SELECT",
	110: "DELETE.NAME",
	111: "DELETE.FORMAT",
	112: "VLINE",
	113: "HLINE",
	114: "VPAGE",
	115: "HPAGE",
	116: "VSCROLL",
	117: "HSCROLL",
	118: "ALERT",
	119: "NEW",
	120: "CANCEL.COPY",
	121: "SHOW.CLIPBOARD",
	122: "MESSAGE",
	124: "PASTE.LINK",
	125: "APP.ACTIVATE",
	126: "DELETE.ARROW",
	127: "ROW.HEIGHT",
	128: "FORMAT.MOVE",
	129: "FORMAT.SIZE",
	130: "FORMULA.REPLACE",
	131: "SEND.KEYS",
	132: "SELECT.SPECIAL",
	133: "APPLY.NAMES",
	134: "REPLACE.FONT",
	135: "FREEZE.PANES",
	136: "SHOW.INFO",
	137: "SPLIT",
	138: "ON.WINDOW",
	139: "ON.DATA",
	140: "DISABLE.INPUT",
	142: "OUTLINE",
	143: "LIST.NAMES",
	144: "FILE.CLOSE",
	145: "SAVE.WORKBOOK",
	146: "DATA.FORM",
	147: "COPY.CHART",
	148: "ON.TIME",
	149: "WAIT",
	150: "FORMAT.FONT",
	151: "FILL.UP",
	152: "FILL.LEFT",
	153: "DELETE.OVERLAY",
	155: "SHORT.MENUS",
	159: "SET.UPDATE.STATUS",
	161: "COLOR.PALETTE",
	162: "DELETE.STYLE",
	163: "WINDOW.RESTORE",
	164: "WINDOW.MAXIMIZE",
	166: "CHANGE.LINK",
	167: "CALCULATE.DOCUMENT",
	168: "ON.KEY",
	169: "APP.RESTORE",
	170: "APP.MOVE",
	171: "APP.SIZE",
	172: "APP.MINIMIZE",
	173: "APP.MAXIMIZE",
	174: "BRING.TO.FRONT",
	175: "SEND.TO.BACK",
	185: "MAIN.CHART.TYPE",
	186: "OVERLAY.CHART.TYPE",
	187: "SELECT.END",
	188: "OPEN.MAIL",
	189: "SEND.MAIL",
	190: "STANDARD.FONT",
	191: "CONSOLIDATE",
	192: "SORT.SPECIAL",
	193: "GALLERY.3D.AREA",
	194: "GALLERY.3D.COLUMN",
	195: "GALLERY.3D.LINE",
	196: "GALLERY.3D.PIE",
	197: "VIEW.3D",
	198: "GOAL.SEEK",
	199: "WORKGROUP",
	200: "FILL.GROUP",
	201: "UPDATE.LINK",
	202: "PROMOTE",
	203: "DEMOTE",
	204: "SHOW.DETAIL",
	206: "UNGROUP",
	207: "OBJECT.PROPERTIES",
	208: "SAVE.NEW.OBJECT",
	209: "SHARE",
	210: "SHARE.NAME",
	211: "DUPLICATE",
	212: "APPLY.STYLE",
	213: "ASSIGN.TO.OBJECT",
	214: "OBJECT.PROTECTION",
	215: "HIDE.OBJECT",
	216: "SET.EXTRACT",
	217: "CREATE.PUBLISHER",
	218: "SUBSCRIBE.TO",
	219: "ATTRIBUTES",
	220: "SHOW.TOOLBAR",
	222: "PRINT.PREVIEW",
	223: "EDIT.COLOR",
	224: "SHOW.LEVELS",
	225: "FORMAT.MAIN",
	226: "FORMAT.OVERLAY",
	227: "ON.RECALC",
	228: "EDIT.SERIES",
	229: "DEFINE.STYLE",
	240: "LINE.PRINT",
	243: "ENTER.DATA",
	249: "GALLERY.RADAR",
	250: "MERGE.STYLES",
	251: "EDITION.OPTIONS",
	252: "PASTE.PICTURE",
	253: "PASTE.PICTURE.LINK",
	254: "SPELLING",
	256: "ZOOM",
	259: "INSERT.OBJECT",
	260: "WINDOW.MINIMIZE",
	265: "SOUND.NOTE",
	266: "SOUND.PLAY",
	267: "FORMAT.SHAPE",
	268: "EXTEND.POLYGON",
	269: "FORMAT.AUTO",
	272: "GALLERY.3D.BAR",
	273: "GALLERY.3D.SURFACE",
	274: "FILL.AUTO",
	276: "CUSTOMIZE.TOOLBAR",
	277: "ADD.TOOL",
	278: "EDIT.OBJECT",
	279: "ON.DOUBLECLICK",
	280: "ON.ENTRY",
	281: "WORKBOOK.ADD",
	282: "WORKBOOK.MOVE",
	283: "WORKBOOK.COPY",
	284: "WORKBOOK.OPTIONS",
	285: "SAVE.WORKSPACE",
	288: "CHART.WIZARD",
	289: "DELETE.TOOL",
	290: "MOVE.TOOL",
	291: "WORKBOOK.SELECT",
	292: "WORKBOOK.ACTIVATE",
	293: "ASSIGN.TO.TOOL",
	295: "COPY.TOOL",
	296: "RESET.TOOL",
	297: "CONSTRAIN.NUMERIC",
	298: "PASTE.TOOL",
	302: "WORKBOOK.NEW",
	305: "SCENARIO.CELLS",
	306: "SCENARIO.DELETE",
	307: "SCENARIO.ADD",
	308: "SCENARIO.EDIT",
	309: "SCENARIO.SHOW",
	310: "SCENARIO.SHOW.NEXT",
	311: "SCENARIO.SUMMARY",
	312: "PIVOT.TABLE.WIZARD",
	313: "PIVOT.FIELD.PROPERTIES",
	314: "PIVOT.FIELD",
	315: "PIVOT.ITEM",
	316: "PIVOT.ADD.FIELDS",
	318: "OPTIONS.CALCULATION",
	319: "OPTIONS.EDIT",
	320: "OPTIONS.VIEW",
	321: "ADDIN.MANAGER",
	322: "MENU.EDITOR",
	323: "ATTACH.TOOLBARS",
	324: "VBAActivate",
	325: "OPTIONS.CHART",
	328: "VBA.INSERT.FILE",
	330: "VBA.PROCEDURE.DEFINITION",
	336: "ROUTING.SLIP",
	338: "ROUTE.DOCUMENT",
	339: "MAIL.LOGON",
	342: "INSERT.PICTURE",
	343: "EDIT.TOOL",
	344: "GALLERY.DOUGHNUT",
	350: "CHART.TREND",
	352: "PIVOT.ITEM.PROPERTIES",
	354: "WORKBOOK.INSERT",
	355: "OPTIONS.TRANSITION",
	356: "OPTIONS.GENERAL",
	370: "FILTER.ADVANCED",
	373: "MAIL.ADD.MAILER",
	374: "MAIL.DELETE.MAILER",
	375: "MAIL.REPLY",
	376: "MAIL.REPLY.ALL",
	377: "MAIL.FORWARD",
	378: "MAIL.NEXT.LETTER",
	379: "DATA.LABEL",
	380: "INSERT.TITLE",
	381: "FONT.PROPERTIES",
	382: "MACRO.OPTIONS",
	383: "WORKBOOK.HIDE",
	384: "WORKBOOK.UNHIDE",
	385: "WORKBOOK.DELETE",
	386: "WORKBOOK.NAME",
	388: "GALLERY.CUSTOM",
	390: "ADD.CHART.AUTOFORMAT",
	391: "DELETE.CHART.AUTOFORMAT",
	392: "CHART.ADD.DATA",
	393: "AUTO.OUTLINE",
	394: "TAB.ORDER",
	395: "SHOW.DIALOG",
	396: "SELECT.ALL",
	397: "UNGROUP.SHEETS",
	398: "SUBTOTAL.CREATE",
	399: "SUBTOTAL.REMOVE",
	400: "RENAME.OBJECT",
	412: "WORKBOOK.SCROLL",
	413: "WORKBOOK.NEXT",
	414: "WORKBOOK.PREV",
	415: "WORKBOOK.TAB.SPLIT",
	416: "FULL.SCREEN",
	417: "WORKBOOK.PROTECT",
	420: "SCROLLBAR.PROPERTIES",
	421: "PIVOT.SHOW.PAGES",
	422: "TEXT.TO.COLUMNS",
	423: "FORMAT.CHARTTYPE",
	424: "LINK.FORMAT",
	425: "TRACER.DISPLAY",
	430: "TRACER.NAVIGATE",
	431: "TRACER.CLEAR",
	432: "TRACER.ERROR",
	433: "PIVOT.FIELD.GROUP",
	434: "PIVOT.FIELD.UNGROUP",
	435: "CHECKBOX.PROPERTIES",
	436: "LABEL.PROPERTIES",
	437: "LISTBOX.PROPERTIES",
	438: "EDITBOX.PROPERTIES",
	439: "PIVOT.REFRESH",
	440: "LINK.COMBO",
	441: "OPEN.TEXT",
	442: "HIDE.DIALOG",
	443: "SET.DIALOG.FOCUS",
	444: "ENABLE.OBJECT",
	445: "PUSHBUTTON.PROPERTIES",
	446: "SET.DIALOG.DEFAULT",
	447: "FILTER",
	448: "FILTER.SHOW.ALL",
	449: "CLEAR.OUTLINE",
	450: "FUNCTION.WIZARD",
	451: "ADD.LIST.ITEM",
	452: "SET.LIST.ITEM",
	453: "REMOVE.LIST.ITEM",
	454: "SELECT.LIST.ITEM",
	455: "SET.CONTROL.VALUE",
	456: "SAVE.COPY.AS",
	458: "OPTIONS.LISTS.ADD",
	459: "OPTIONS.LISTS.DELETE",
	460: "SERIES.AXES",
	461: "SERIES.X",
	462: "SERIES.Y",
	463: "ERRORBAR.X",
	464: "ERRORBAR.Y",
	465: "FORMAT.CHART",
	466: "SERIES.ORDER",
	467: "MAIL.LOGOFF",
	468: "CLEAR.ROUTING.SLIP",
	469: "APP.ACTIVATE.MICROSOFT",
	470: "MAIL.EDIT.MAILER",
	471: "ON.SHEET",
	472: "STANDARD.WIDTH",
	473: "SCENARIO.MERGE",
	474: "SUMMARY.INFO",
	475: "FIND.FILE",
	476: "ACTIVE.CELL.FONT",
	477: "ENABLE.TIPWIZARD",
	478: "VBA.MAKE.ADDIN",
	480: "INSERTDATATABLE",
	481: "WORKGROUP.OPTIONS",
	482: "MAIL.SEND.MAILER",
	485: "AUTOCORRECT",
	489: "POST.DOCUMENT",
	491: "PICKLIST",
	493: "VIEW.SHOW",
	494: "VIEW.DEFINE",
	495: "VIEW.DELETE",
	509: "SHEET.BACKGROUND",
	510: "INSERT.MAP.OBJECT",
	511: "OPTIONS.MENONO",
	517: "MSOCHECKS",
	518: "NORMAL",
	519: "LAYOUT",
	520: "RM.PRINT.AREA",
	521: "CLEAR.PRINT.AREA",
	522: "ADD.PRINT.AREA",
	523: "MOVE.BRK",
	545: "HIDECURR.NOTE",
	546: "HIDEALL.NOTES",
	547: "DELETE.NOTE",
	548: "TRAVERSE.NOTES",
	549: "ACTIVATE.NOTES",
	620: "PROTECT.REVISIONS",
	621: "UNPROTECT.REVISIONS",
	647: "OPTIONS.ME",
	653: "WEB.PUBLISH",
	667: "NEWWEBQUERY",
	673: "PIVOT.TABLE.CHART",
	753: "OPTIONS.SAVE",
	755: "OPTIONS.SPELL",
	808: "HIDEALL.INKANNOTS"
}, eh = {
	0: "COUNT",
	1: "IF",
	2: "ISNA",
	3: "ISERROR",
	4: "SUM",
	5: "AVERAGE",
	6: "MIN",
	7: "MAX",
	8: "ROW",
	9: "COLUMN",
	10: "NA",
	11: "NPV",
	12: "STDEV",
	13: "DOLLAR",
	14: "FIXED",
	15: "SIN",
	16: "COS",
	17: "TAN",
	18: "ATAN",
	19: "PI",
	20: "SQRT",
	21: "EXP",
	22: "LN",
	23: "LOG10",
	24: "ABS",
	25: "INT",
	26: "SIGN",
	27: "ROUND",
	28: "LOOKUP",
	29: "INDEX",
	30: "REPT",
	31: "MID",
	32: "LEN",
	33: "VALUE",
	34: "TRUE",
	35: "FALSE",
	36: "AND",
	37: "OR",
	38: "NOT",
	39: "MOD",
	40: "DCOUNT",
	41: "DSUM",
	42: "DAVERAGE",
	43: "DMIN",
	44: "DMAX",
	45: "DSTDEV",
	46: "VAR",
	47: "DVAR",
	48: "TEXT",
	49: "LINEST",
	50: "TREND",
	51: "LOGEST",
	52: "GROWTH",
	53: "GOTO",
	54: "HALT",
	55: "RETURN",
	56: "PV",
	57: "FV",
	58: "NPER",
	59: "PMT",
	60: "RATE",
	61: "MIRR",
	62: "IRR",
	63: "RAND",
	64: "MATCH",
	65: "DATE",
	66: "TIME",
	67: "DAY",
	68: "MONTH",
	69: "YEAR",
	70: "WEEKDAY",
	71: "HOUR",
	72: "MINUTE",
	73: "SECOND",
	74: "NOW",
	75: "AREAS",
	76: "ROWS",
	77: "COLUMNS",
	78: "OFFSET",
	79: "ABSREF",
	80: "RELREF",
	81: "ARGUMENT",
	82: "SEARCH",
	83: "TRANSPOSE",
	84: "ERROR",
	85: "STEP",
	86: "TYPE",
	87: "ECHO",
	88: "SET.NAME",
	89: "CALLER",
	90: "DEREF",
	91: "WINDOWS",
	92: "SERIES",
	93: "DOCUMENTS",
	94: "ACTIVE.CELL",
	95: "SELECTION",
	96: "RESULT",
	97: "ATAN2",
	98: "ASIN",
	99: "ACOS",
	100: "CHOOSE",
	101: "HLOOKUP",
	102: "VLOOKUP",
	103: "LINKS",
	104: "INPUT",
	105: "ISREF",
	106: "GET.FORMULA",
	107: "GET.NAME",
	108: "SET.VALUE",
	109: "LOG",
	110: "EXEC",
	111: "CHAR",
	112: "LOWER",
	113: "UPPER",
	114: "PROPER",
	115: "LEFT",
	116: "RIGHT",
	117: "EXACT",
	118: "TRIM",
	119: "REPLACE",
	120: "SUBSTITUTE",
	121: "CODE",
	122: "NAMES",
	123: "DIRECTORY",
	124: "FIND",
	125: "CELL",
	126: "ISERR",
	127: "ISTEXT",
	128: "ISNUMBER",
	129: "ISBLANK",
	130: "T",
	131: "N",
	132: "FOPEN",
	133: "FCLOSE",
	134: "FSIZE",
	135: "FREADLN",
	136: "FREAD",
	137: "FWRITELN",
	138: "FWRITE",
	139: "FPOS",
	140: "DATEVALUE",
	141: "TIMEVALUE",
	142: "SLN",
	143: "SYD",
	144: "DDB",
	145: "GET.DEF",
	146: "REFTEXT",
	147: "TEXTREF",
	148: "INDIRECT",
	149: "REGISTER",
	150: "CALL",
	151: "ADD.BAR",
	152: "ADD.MENU",
	153: "ADD.COMMAND",
	154: "ENABLE.COMMAND",
	155: "CHECK.COMMAND",
	156: "RENAME.COMMAND",
	157: "SHOW.BAR",
	158: "DELETE.MENU",
	159: "DELETE.COMMAND",
	160: "GET.CHART.ITEM",
	161: "DIALOG.BOX",
	162: "CLEAN",
	163: "MDETERM",
	164: "MINVERSE",
	165: "MMULT",
	166: "FILES",
	167: "IPMT",
	168: "PPMT",
	169: "COUNTA",
	170: "CANCEL.KEY",
	171: "FOR",
	172: "WHILE",
	173: "BREAK",
	174: "NEXT",
	175: "INITIATE",
	176: "REQUEST",
	177: "POKE",
	178: "EXECUTE",
	179: "TERMINATE",
	180: "RESTART",
	181: "HELP",
	182: "GET.BAR",
	183: "PRODUCT",
	184: "FACT",
	185: "GET.CELL",
	186: "GET.WORKSPACE",
	187: "GET.WINDOW",
	188: "GET.DOCUMENT",
	189: "DPRODUCT",
	190: "ISNONTEXT",
	191: "GET.NOTE",
	192: "NOTE",
	193: "STDEVP",
	194: "VARP",
	195: "DSTDEVP",
	196: "DVARP",
	197: "TRUNC",
	198: "ISLOGICAL",
	199: "DCOUNTA",
	200: "DELETE.BAR",
	201: "UNREGISTER",
	204: "USDOLLAR",
	205: "FINDB",
	206: "SEARCHB",
	207: "REPLACEB",
	208: "LEFTB",
	209: "RIGHTB",
	210: "MIDB",
	211: "LENB",
	212: "ROUNDUP",
	213: "ROUNDDOWN",
	214: "ASC",
	215: "DBCS",
	216: "RANK",
	219: "ADDRESS",
	220: "DAYS360",
	221: "TODAY",
	222: "VDB",
	223: "ELSE",
	224: "ELSE.IF",
	225: "END.IF",
	226: "FOR.CELL",
	227: "MEDIAN",
	228: "SUMPRODUCT",
	229: "SINH",
	230: "COSH",
	231: "TANH",
	232: "ASINH",
	233: "ACOSH",
	234: "ATANH",
	235: "DGET",
	236: "CREATE.OBJECT",
	237: "VOLATILE",
	238: "LAST.ERROR",
	239: "CUSTOM.UNDO",
	240: "CUSTOM.REPEAT",
	241: "FORMULA.CONVERT",
	242: "GET.LINK.INFO",
	243: "TEXT.BOX",
	244: "INFO",
	245: "GROUP",
	246: "GET.OBJECT",
	247: "DB",
	248: "PAUSE",
	251: "RESUME",
	252: "FREQUENCY",
	253: "ADD.TOOLBAR",
	254: "DELETE.TOOLBAR",
	255: "User",
	256: "RESET.TOOLBAR",
	257: "EVALUATE",
	258: "GET.TOOLBAR",
	259: "GET.TOOL",
	260: "SPELLING.CHECK",
	261: "ERROR.TYPE",
	262: "APP.TITLE",
	263: "WINDOW.TITLE",
	264: "SAVE.TOOLBAR",
	265: "ENABLE.TOOL",
	266: "PRESS.TOOL",
	267: "REGISTER.ID",
	268: "GET.WORKBOOK",
	269: "AVEDEV",
	270: "BETADIST",
	271: "GAMMALN",
	272: "BETAINV",
	273: "BINOMDIST",
	274: "CHIDIST",
	275: "CHIINV",
	276: "COMBIN",
	277: "CONFIDENCE",
	278: "CRITBINOM",
	279: "EVEN",
	280: "EXPONDIST",
	281: "FDIST",
	282: "FINV",
	283: "FISHER",
	284: "FISHERINV",
	285: "FLOOR",
	286: "GAMMADIST",
	287: "GAMMAINV",
	288: "CEILING",
	289: "HYPGEOMDIST",
	290: "LOGNORMDIST",
	291: "LOGINV",
	292: "NEGBINOMDIST",
	293: "NORMDIST",
	294: "NORMSDIST",
	295: "NORMINV",
	296: "NORMSINV",
	297: "STANDARDIZE",
	298: "ODD",
	299: "PERMUT",
	300: "POISSON",
	301: "TDIST",
	302: "WEIBULL",
	303: "SUMXMY2",
	304: "SUMX2MY2",
	305: "SUMX2PY2",
	306: "CHITEST",
	307: "CORREL",
	308: "COVAR",
	309: "FORECAST",
	310: "FTEST",
	311: "INTERCEPT",
	312: "PEARSON",
	313: "RSQ",
	314: "STEYX",
	315: "SLOPE",
	316: "TTEST",
	317: "PROB",
	318: "DEVSQ",
	319: "GEOMEAN",
	320: "HARMEAN",
	321: "SUMSQ",
	322: "KURT",
	323: "SKEW",
	324: "ZTEST",
	325: "LARGE",
	326: "SMALL",
	327: "QUARTILE",
	328: "PERCENTILE",
	329: "PERCENTRANK",
	330: "MODE",
	331: "TRIMMEAN",
	332: "TINV",
	334: "MOVIE.COMMAND",
	335: "GET.MOVIE",
	336: "CONCATENATE",
	337: "POWER",
	338: "PIVOT.ADD.DATA",
	339: "GET.PIVOT.TABLE",
	340: "GET.PIVOT.FIELD",
	341: "GET.PIVOT.ITEM",
	342: "RADIANS",
	343: "DEGREES",
	344: "SUBTOTAL",
	345: "SUMIF",
	346: "COUNTIF",
	347: "COUNTBLANK",
	348: "SCENARIO.GET",
	349: "OPTIONS.LISTS.GET",
	350: "ISPMT",
	351: "DATEDIF",
	352: "DATESTRING",
	353: "NUMBERSTRING",
	354: "ROMAN",
	355: "OPEN.DIALOG",
	356: "SAVE.DIALOG",
	357: "VIEW.GET",
	358: "GETPIVOTDATA",
	359: "HYPERLINK",
	360: "PHONETIC",
	361: "AVERAGEA",
	362: "MAXA",
	363: "MINA",
	364: "STDEVPA",
	365: "VARPA",
	366: "STDEVA",
	367: "VARA",
	368: "BAHTTEXT",
	369: "THAIDAYOFWEEK",
	370: "THAIDIGIT",
	371: "THAIMONTHOFYEAR",
	372: "THAINUMSOUND",
	373: "THAINUMSTRING",
	374: "THAISTRINGLENGTH",
	375: "ISTHAIDIGIT",
	376: "ROUNDBAHTDOWN",
	377: "ROUNDBAHTUP",
	378: "THAIYEAR",
	379: "RTD",
	380: "CUBEVALUE",
	381: "CUBEMEMBER",
	382: "CUBEMEMBERPROPERTY",
	383: "CUBERANKEDMEMBER",
	384: "HEX2BIN",
	385: "HEX2DEC",
	386: "HEX2OCT",
	387: "DEC2BIN",
	388: "DEC2HEX",
	389: "DEC2OCT",
	390: "OCT2BIN",
	391: "OCT2HEX",
	392: "OCT2DEC",
	393: "BIN2DEC",
	394: "BIN2OCT",
	395: "BIN2HEX",
	396: "IMSUB",
	397: "IMDIV",
	398: "IMPOWER",
	399: "IMABS",
	400: "IMSQRT",
	401: "IMLN",
	402: "IMLOG2",
	403: "IMLOG10",
	404: "IMSIN",
	405: "IMCOS",
	406: "IMEXP",
	407: "IMARGUMENT",
	408: "IMCONJUGATE",
	409: "IMAGINARY",
	410: "IMREAL",
	411: "COMPLEX",
	412: "IMSUM",
	413: "IMPRODUCT",
	414: "SERIESSUM",
	415: "FACTDOUBLE",
	416: "SQRTPI",
	417: "QUOTIENT",
	418: "DELTA",
	419: "GESTEP",
	420: "ISEVEN",
	421: "ISODD",
	422: "MROUND",
	423: "ERF",
	424: "ERFC",
	425: "BESSELJ",
	426: "BESSELK",
	427: "BESSELY",
	428: "BESSELI",
	429: "XIRR",
	430: "XNPV",
	431: "PRICEMAT",
	432: "YIELDMAT",
	433: "INTRATE",
	434: "RECEIVED",
	435: "DISC",
	436: "PRICEDISC",
	437: "YIELDDISC",
	438: "TBILLEQ",
	439: "TBILLPRICE",
	440: "TBILLYIELD",
	441: "PRICE",
	442: "YIELD",
	443: "DOLLARDE",
	444: "DOLLARFR",
	445: "NOMINAL",
	446: "EFFECT",
	447: "CUMPRINC",
	448: "CUMIPMT",
	449: "EDATE",
	450: "EOMONTH",
	451: "YEARFRAC",
	452: "COUPDAYBS",
	453: "COUPDAYS",
	454: "COUPDAYSNC",
	455: "COUPNCD",
	456: "COUPNUM",
	457: "COUPPCD",
	458: "DURATION",
	459: "MDURATION",
	460: "ODDLPRICE",
	461: "ODDLYIELD",
	462: "ODDFPRICE",
	463: "ODDFYIELD",
	464: "RANDBETWEEN",
	465: "WEEKNUM",
	466: "AMORDEGRC",
	467: "AMORLINC",
	468: "CONVERT",
	724: "SHEETJS",
	469: "ACCRINT",
	470: "ACCRINTM",
	471: "WORKDAY",
	472: "NETWORKDAYS",
	473: "GCD",
	474: "MULTINOMIAL",
	475: "LCM",
	476: "FVSCHEDULE",
	477: "CUBEKPIMEMBER",
	478: "CUBESET",
	479: "CUBESETCOUNT",
	480: "IFERROR",
	481: "COUNTIFS",
	482: "SUMIFS",
	483: "AVERAGEIF",
	484: "AVERAGEIFS"
}, th = {
	2: 1,
	3: 1,
	10: 0,
	15: 1,
	16: 1,
	17: 1,
	18: 1,
	19: 0,
	20: 1,
	21: 1,
	22: 1,
	23: 1,
	24: 1,
	25: 1,
	26: 1,
	27: 2,
	30: 2,
	31: 3,
	32: 1,
	33: 1,
	34: 0,
	35: 0,
	38: 1,
	39: 2,
	40: 3,
	41: 3,
	42: 3,
	43: 3,
	44: 3,
	45: 3,
	47: 3,
	48: 2,
	53: 1,
	61: 3,
	63: 0,
	65: 3,
	66: 3,
	67: 1,
	68: 1,
	69: 1,
	70: 1,
	71: 1,
	72: 1,
	73: 1,
	74: 0,
	75: 1,
	76: 1,
	77: 1,
	79: 2,
	80: 2,
	83: 1,
	85: 0,
	86: 1,
	89: 0,
	90: 1,
	94: 0,
	95: 0,
	97: 2,
	98: 1,
	99: 1,
	101: 3,
	102: 3,
	105: 1,
	106: 1,
	108: 2,
	111: 1,
	112: 1,
	113: 1,
	114: 1,
	117: 2,
	118: 1,
	119: 4,
	121: 1,
	126: 1,
	127: 1,
	128: 1,
	129: 1,
	130: 1,
	131: 1,
	133: 1,
	134: 1,
	135: 1,
	136: 2,
	137: 2,
	138: 2,
	140: 1,
	141: 1,
	142: 3,
	143: 4,
	144: 4,
	161: 1,
	162: 1,
	163: 1,
	164: 1,
	165: 2,
	172: 1,
	175: 2,
	176: 2,
	177: 3,
	178: 2,
	179: 1,
	184: 1,
	186: 1,
	189: 3,
	190: 1,
	195: 3,
	196: 3,
	197: 1,
	198: 1,
	199: 3,
	201: 1,
	207: 4,
	210: 3,
	211: 1,
	212: 2,
	213: 2,
	214: 1,
	215: 1,
	225: 0,
	229: 1,
	230: 1,
	231: 1,
	232: 1,
	233: 1,
	234: 1,
	235: 3,
	244: 1,
	247: 4,
	252: 2,
	257: 1,
	261: 1,
	271: 1,
	273: 4,
	274: 2,
	275: 2,
	276: 2,
	277: 3,
	278: 3,
	279: 1,
	280: 3,
	281: 3,
	282: 3,
	283: 1,
	284: 1,
	285: 2,
	286: 4,
	287: 3,
	288: 2,
	289: 4,
	290: 3,
	291: 3,
	292: 3,
	293: 4,
	294: 1,
	295: 3,
	296: 1,
	297: 3,
	298: 1,
	299: 2,
	300: 3,
	301: 3,
	302: 4,
	303: 2,
	304: 2,
	305: 2,
	306: 2,
	307: 2,
	308: 2,
	309: 3,
	310: 2,
	311: 2,
	312: 2,
	313: 2,
	314: 2,
	315: 2,
	316: 4,
	325: 2,
	326: 2,
	327: 2,
	328: 2,
	331: 2,
	332: 2,
	337: 2,
	342: 1,
	343: 1,
	346: 2,
	347: 1,
	350: 4,
	351: 3,
	352: 1,
	353: 2,
	360: 1,
	368: 1,
	369: 1,
	370: 1,
	371: 1,
	372: 1,
	373: 1,
	374: 1,
	375: 1,
	376: 1,
	377: 1,
	378: 1,
	382: 3,
	385: 1,
	392: 1,
	393: 1,
	396: 2,
	397: 2,
	398: 2,
	399: 1,
	400: 1,
	401: 1,
	402: 1,
	403: 1,
	404: 1,
	405: 1,
	406: 1,
	407: 1,
	408: 1,
	409: 1,
	410: 1,
	414: 4,
	415: 1,
	416: 1,
	417: 2,
	420: 1,
	421: 1,
	422: 2,
	424: 1,
	425: 2,
	426: 2,
	427: 2,
	428: 2,
	430: 3,
	438: 3,
	439: 3,
	440: 3,
	443: 2,
	444: 2,
	445: 2,
	446: 2,
	447: 6,
	448: 6,
	449: 2,
	450: 2,
	464: 2,
	468: 3,
	476: 2,
	479: 1,
	480: 2,
	65535: 0
};
function nh(e, t) {
	for (var n = e.charAt(t), r = t + 1; r < e.length; ++r) if (e.charAt(r) == n) {
		if (e.charAt(r + 1) == n) ++r;
		else return r + 1;
	}
	return r;
}
function rh(e, t) {
	for (var n = [], r = 0, i = 0; i < e.length; ++i) {
		if (e.charAt(i) == "'") {
			i = nh(e, i) - 1;
			continue;
		}
		if (e.charAt(i) == "\"") {
			n.push(t(e.slice(r, i)));
			var a = nh(e, i);
			n.push(e.slice(i, a)), r = a, i = a - 1;
		}
	}
	return n.push(t(e.slice(r))), n.join("");
}
function ih(e) {
	if (e == "#REF!" || e == ".#REF!") return "#REF!";
	if (/^\.#[A-Z]*[?!]$/.test(e)) return e.slice(1);
	var t = mh(e, ":");
	if (t.length > 2) return null;
	var n = mh(t[0], "."), r = t.length == 2 ? mh(t[1], ".") : n;
	if (n.length != 2 || r.length != 2) return null;
	var i = n[0].replace(/^\$/, ""), a = r[0].replace(/^\$/, ""), o = /^(?:'(?:[^']|'')*'|[^\]\. #$']*)$/;
	if (!o.test(i) || !o.test(a)) return null;
	var s = /^\$?[A-Z]+\$?[1-9][0-9]*$/, c = /^\$?[A-Z]+$/, l = /^\$?[1-9][0-9]*$/;
	if (!(s.test(n[1]) && s.test(r[1])) && !(t.length == 2 && (c.test(n[1]) && c.test(r[1]) || l.test(n[1]) && l.test(r[1]))) || a && !i) return null;
	var u = function(e) {
		return e.charAt(0) == "'" ? e.slice(1, -1).replace(/''/g, "'") : e;
	};
	return a && u(a) != u(i) && (i = gh(i, a)), (i ? i + "!" : "") + n[1] + (t.length == 2 ? ":" + r[1] : "");
}
function ah(e) {
	if (e.indexOf("~") == -1) return e;
	var t = [{
		kind: "root",
		start: -1,
		end: 0,
		union: !1,
		separated: !1
	}], n = {}, r = !1;
	function i(e, n) {
		var i = t[t.length - 1];
		i.start < 0 && (i.start = e), i.end = n, r = !0;
	}
	function a(e, t) {
		var r = n[e] || (n[e] = [0, 0]);
		++r[t];
	}
	function o(e, t) {
		e.union && e.start >= 0 && !(t && e.kind == "group" && !e.separated) && (a(e.start, 0), a(e.end, 1)), e.start = -1, e.union = !1, e.separated = !0;
	}
	for (var s = 0; s < e.length;) {
		var c = e.charAt(s), l = s + 1, u;
		if (/\s/.test(c)) {
			++s;
			continue;
		}
		if (c == "\"" || c == "'") l = nh(e, s);
		else if (c == "[") {
			for (; l < e.length && e.charAt(l) != "]"; ++l) e.charAt(l) == "'" && (l = nh(e, l) - 1);
			if (l >= e.length) return e;
			++l;
		} else if (c == "(" || c == "{") {
			t.push({
				kind: c == "{" ? "array" : r ? "call" : "group",
				open: s,
				delimiter: c,
				start: -1,
				end: 0,
				union: !1,
				separated: !1
			}), r = !1, ++s;
			continue;
		} else if (c == ")" || c == "}") {
			if (t.length == 1) return e;
			var d = t.pop();
			if (d.delimiter != (c == ")" ? "(" : "{")) return e;
			o(d, !0), i(d.open, l), s = l;
			continue;
		} else if (c == "~" || c == ":" || c == "!") {
			c == "~" && (t[t.length - 1].union = !0), r = !1, ++s;
			continue;
		} else if (/[+\-*/^&=<>%;|,]/.test(c)) {
			o(t[t.length - 1], !1), r = !1, ++s;
			continue;
		} else if (c == "#" && (u = /^#[A-Za-z0-9_/]+[!?]?/.exec(e.slice(s)))) l = s + u[0].length;
		else if (u = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(e.slice(s))) l = s + u[0].length;
		else for (; l < e.length && !/[\s'"\[\](){}+\-*/^&=<>%;|,~!:]/.test(e.charAt(l));) ++l;
		i(s, l), s = l;
	}
	if (t.length != 1) return e;
	o(t[0], !0);
	var f = [], p = 0;
	return Object.keys(n).forEach(function(t) {
		var r = +t, i = n[t];
		f.push(e.slice(p, r), ")".repeat(i[1]), "(".repeat(i[0])), p = r;
	}), f.push(e.slice(p)), f.join("");
}
var oh = /^('(?:[^']|'')+')\.(?:\$\$('(?:[^']|'')+'|[A-Za-z_][\w.]*)|([A-Za-z_][\w.]*))/;
function sh(e) {
	return e.slice(0, 3) == "of:" && (e = e.slice(3)), e.charCodeAt(0) == 61 && (e = e.slice(1), e.charCodeAt(0) == 61 && (e = e.slice(1))), rh(ah(e), function(e) {
		for (var t = [], n = 0, r = 0; r < e.length; ++r) {
			var i = e.charAt(r), a = null, o = r + 1;
			if (i == "'") {
				var s = oh.exec(e.slice(r));
				if (!s) {
					r = nh(e, r) - 1;
					continue;
				}
				var c = s[2] || s[3];
				if (c.charAt(0) == "'" && (c = c.slice(1, -1).replace(/''/g, "'")), !/^[A-Za-z_][\w.]*$/.test(c)) {
					r += s[0].length - 1;
					continue;
				}
				a = s[1] + "!" + c, o = r + s[0].length;
			} else if (i == "[") {
				for (; o < e.length && e.charAt(o) != "]"; ++o) e.charAt(o) == "'" && (o = nh(e, o) - 1);
				if (o < e.length && (a = ih(e.slice(r + 1, o))), ++o, a == null) {
					r = o - 1;
					continue;
				}
			} else e.slice(r, r + 14) == "COM.MICROSOFT." ? (a = "", o = r + 14) : i == ";" || i == "~" ? a = "," : i == "|" && (a = ";");
			a != null && (t.push(e.slice(n, r), a), n = o, r = o - 1);
		}
		return t.push(e.slice(n)), t.join("");
	});
}
var ch = "(?:'(?:[^']|'')*'|[A-Za-z_][\\w.]*)", lh = RegExp("^(" + ch + ")!([A-Za-z_][\\w.]*)"), uh = "\\$?[A-Za-z]{1,3}\\$?[1-9][0-9]{0,6}", dh = RegExp("^(" + ch + "(?::" + ch + ")?!)?(" + uh + "(?::" + uh + ")?|\\$?[A-Za-z]{1,3}:\\$?[A-Za-z]{1,3}|\\$?[1-9][0-9]{0,6}:\\$?[1-9][0-9]{0,6})(?![\\w.$\\[!]|\\s*\\()");
function fh(e) {
	for (var t = e[2].toUpperCase().split(":"), n = e[1] ? hh(e[1].slice(0, -1)) : [], r = 0; r < t.length; ++r) {
		var i = /^([A-Z]+)?([0-9]+)?$/.exec(t[r].replace(/\$/g, ""));
		if (!i || i[1] && zi(i[1]) > 16383 || i[2] && +i[2] > 1048576) return e[0];
	}
	var a = n.length ? "$" + vh(n[0] + "!" + t[0]) : "." + t[0], o = n.length == 2 ? "$" + vh(n[1] + "!" + t[t.length - 1]) : "." + t[t.length - 1];
	return "[" + a + (t.length == 2 || n.length == 2 ? ":" + o : "") + "]";
}
function ph(e) {
	var t = e.indexOf(",") == -1 ? null : [];
	return "of:=" + rh(e, function(e) {
		for (var n = [], r = 0, i = 0; i < e.length; ++i) {
			var a = e.charAt(i), o = null, s = i + 1, c;
			if (/[A-Za-z0-9_$']/.test(a) && (i == 0 || !/[\w.$\u0080-\uFFFF]/.test(e.charAt(i - 1))) && (c = dh.exec(e.slice(i)))) o = fh(c), s = i + c[0].length;
			else if (a == "'") {
				if (c = lh.exec(e.slice(i)), !c) {
					i = nh(e, i) - 1;
					continue;
				}
				o = c[1] + ".$$'" + c[2] + "'", s = i + c[0].length;
			} else if (a == "[") {
				for (var l = 1; s < e.length && l; ++s) e.charAt(s) == "'" ? ++s : e.charAt(s) == "[" ? ++l : e.charAt(s) == "]" && --l;
				i = s - 1;
				continue;
			} else if (/[A-Za-z_\u0080-\uFFFF]/.test(a)) {
				for (; s < e.length && /[\w.\u0080-\uFFFF]/.test(e.charAt(s));) ++s;
				if (e.charAt(s) != "!" || !(c = lh.exec(e.slice(i)))) {
					i = s - 1;
					continue;
				}
				o = "'" + c[1] + "'.$$'" + c[2] + "'", s = i + c[0].length;
			} else if (a >= "0" && a <= "9" || a == ".") {
				if (c = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/.exec(e.slice(i)), c) {
					i += c[0].length - 1;
					continue;
				}
			} else if (e.slice(i, i + 5) == "#REF!") o = "[#REF!]", s = i + 5;
			else if (t && a == "(") {
				for (var u = i - 1; u >= 0 && /\s/.test(e.charAt(u));) --u;
				t.push(u >= 0 && /[\w.\u0080-\uFFFF)\]}]/.test(e.charAt(u)) ? "call" : "group");
			} else t && a == "{" ? t.push("array") : t && (a == ")" || a == "}") ? t.pop() : a == "," ? o = !t.length || t[t.length - 1] == "group" ? "~" : ";" : a == ";" && (o = "|");
			o != null && (n.push(e.slice(r, i), o), r = s, i = s - 1);
		}
		return n.push(e.slice(r)), n.join("");
	});
}
function mh(e, t) {
	for (var n = [], r = 0, i = !1, a = 0; a < e.length; ++a) e.charAt(a) == "'" ? i && e.charAt(a + 1) == "'" ? ++a : i = !i : !i && e.charAt(a) == t && (n.push(e.slice(r, a)), r = a + 1);
	return n.push(e.slice(r)), n;
}
function hh(e) {
	var t = mh(e, ":");
	if (t.length == 1 && e.charAt(0) == "'") {
		var n = e.slice(1, -1).replace(/''/g, "'").split(":");
		if (n.length == 2) return n.map(function(e) {
			return "'" + e.replace(/'/g, "''") + "'";
		});
	}
	return t;
}
function gh(e, t) {
	var n = [e, t].map(function(e) {
		return e.charAt(0) == "'" ? e.slice(1, -1).replace(/''/g, "'") : e;
	}), r = n.join(":");
	return n.every(function(e) {
		return /^[A-Za-z_][\w.]*$/.test(e);
	}) ? r : "'" + r.replace(/'/g, "''") + "'";
}
function _h(e) {
	var t = mh(e, ":"), n = mh(t[0], "."), r = n.length > 1 ? n[0].replace(/^\$/, "") : "", i = n[n.length - 1];
	if (t.length > 1) {
		var a = mh(t[1], "."), o = a.length > 1 ? a[0].replace(/^\$/, "") : "", s = function(e) {
			return e.charAt(0) == "'" ? e.slice(1, -1).replace(/''/g, "'") : e;
		};
		o && s(o) != s(r) && (r = gh(r, o)), i += ":" + a[a.length - 1];
	}
	return [r, i];
}
function vh(e) {
	var t = mh(e, "!");
	if (t.length != 2) return e.replace(/!/, ".").replace(/:/, ":.");
	if (t[0].indexOf(":") != -1) {
		var n = hh(t[0]);
		if (n.length == 2) {
			var r = t[1].split(":");
			return vh(n[0] + "!" + r[0]) + ":$" + vh(n[1] + "!" + r[r.length - 1]);
		}
	}
	var i = t[0];
	return i.charAt(0) != "'" && /[.\s']/.test(i) && (i = "'" + i.replace(/'/g, "''") + "'"), i + "." + t[1].replace(/:/, ":.");
}
var yh = {}, bh = {}, xh = typeof Map < "u";
function Sh(e, t, n) {
	var r = 0, i = e.length;
	if (n) {
		if (xh ? n.has(t) : Object.prototype.hasOwnProperty.call(n, t)) {
			for (var a = xh ? n.get(t) : n[t]; r < a.length; ++r) if (e[a[r]].t === t) return e.Count++, a[r];
		}
	} else for (; r < i; ++r) if (e[r].t === t) return e.Count++, r;
	return e[i] = { t }, e.Count++, e.Unique++, n && (xh ? (n.has(t) || n.set(t, []), n.get(t).push(i)) : (Object.prototype.hasOwnProperty.call(n, t) || (n[t] = []), n[t].push(i))), i;
}
function Ch(e, t) {
	var n = {
		min: e + 1,
		max: e + 1
	}, r = -1;
	return t.MDW && (Xu = t.MDW), t.width == null ? t.wpx == null ? t.wch != null && (r = t.wch) : r = Qu(t.wpx) : n.customWidth = 1, r > -1 ? (n.width = $u(r), n.customWidth = 1) : t.width != null && (n.width = t.width), t.hidden && (n.hidden = !0), t.level != null && (n.outlineLevel = n.level = t.level), n;
}
function wh(e, t) {
	if (e) {
		var n = [
			.7,
			.7,
			.75,
			.75,
			.3,
			.3
		];
		t == "xlml" && (n = [
			1,
			1,
			1,
			1,
			.5,
			.5
		]), e.left ??= n[0], e.right ??= n[1], e.top ??= n[2], e.bottom ??= n[3], e.header ??= n[4], e.footer ??= n[5];
	}
}
function Th(e, t, n) {
	var r = n.revssf[t.z == null ? "General" : t.z], i = 60, a = e.length;
	if (r == null && n.ssf) {
		for (; i < 392; ++i) if (n.ssf[i] == null) {
			Jt(t.z, i), n.ssf[i] = t.z, n.revssf[t.z] = r = i;
			break;
		}
	}
	for (i = 0; i != a; ++i) if (e[i].numFmtId === r) return i;
	return e[a] = {
		numFmtId: r,
		fontId: 0,
		fillId: 0,
		borderId: 0,
		xfId: 0,
		applyNumberFormat: 1
	}, a;
}
function Eh(e, t, n, r, i, a, o) {
	try {
		r.cellNF && (e.z = U[t]);
	} catch (e) {
		if (r.WTF) throw e;
	}
	if (!(e.t === "z" && !r.cellStyles)) {
		if (e.t === "d" && typeof e.v == "string" && (e.v = gn(e.v)), (!r || r.cellText !== !1) && e.t !== "z") try {
			if (U[t] ?? Jt(Ut[t] || "General", t), e.t === "e") e.w = e.w || io[e.v];
			else if (t === 0) {
				if (e.t === "n") e.w = (e.v | 0) === e.v ? e.v.toString(10) : at(e.v);
				else if (e.t === "d") {
					var s = un(e.v, !!o);
					e.w = (s | 0) === s ? s.toString(10) : at(s);
				} else if (e.v === void 0) return "";
				else e.w = ot(e.v, bh);
			} else e.w = e.t === "d" ? Rt(t, un(e.v, !!o), bh) : Rt(t, e.v, bh);
		} catch (e) {
			if (r.WTF) throw e;
		}
		if (r.cellStyles && n != null && a.Fills) try {
			e.s = a.Fills[n], e.s.fgColor && e.s.fgColor.theme && !e.s.fgColor.rgb && (e.s.fgColor.rgb = Ku(i.themeElements.clrScheme[e.s.fgColor.theme].rgb, e.s.fgColor.tint || 0), r.WTF && (e.s.fgColor.raw_rgb = i.themeElements.clrScheme[e.s.fgColor.theme].rgb)), e.s.bgColor && e.s.bgColor.theme && (e.s.bgColor.rgb = Ku(i.themeElements.clrScheme[e.s.bgColor.theme].rgb, e.s.bgColor.tint || 0), r.WTF && (e.s.bgColor.raw_rgb = i.themeElements.clrScheme[e.s.bgColor.theme].rgb));
		} catch (e) {
			if (r.WTF && a.Fills) throw e;
		}
	}
}
function Dh(e, t, n) {
	if (e && e["!ref"]) {
		var r = Xi(e["!ref"]);
		if (r.e.c < r.s.c || r.e.r < r.s.r) throw Error("Bad range (" + n + "): " + e["!ref"]);
	}
}
function Oh(e, t) {
	var n = Xi(t);
	n.s.r <= n.e.r && n.s.c <= n.e.c && n.s.r >= 0 && n.s.c >= 0 && (e["!ref"] = qi(n));
}
var kh = /<(?:\w+:)?mergeCell ref=["'][A-Z0-9:]+['"]\s*[\/]?>/g, Ah = /<(?:\w+:)?hyperlink [^<>]*>/gm, jh = /"(\w*:\w*)"/, Mh = /<(?:\w+:)?col\b[^<>]*[\/]?>/g, Nh = /<(?:\w+:)?autoFilter[^>]*/g, Ph = /<(?:\w+:)?pageMargins[^<>]*\/>/g, Fh = /<(?:\w+:)?sheetPr\b[^<>]*?\/>/;
function Ih(e, t, n, r, i, a, o) {
	if (!e) return e;
	e = hr(e), r ||= { "!id": {} }, ye != null && t.dense == null && (t.dense = ye);
	var s = {};
	t.dense && (s["!data"] = []);
	var c = {
		s: {
			r: 2e6,
			c: 2e6
		},
		e: {
			r: 0,
			c: 0
		}
	}, l = "", u = "", d = Ln(e, "sheetData");
	d ? (l = e.slice(0, d.index), u = e.slice(d.index + d[0].length)) : l = u = e, u = u.replace(/<(?:\w+:)?customSheetViews\b[\s\S]*?<\/(?:\w+:)?customSheetViews>/g, "");
	var f = l.match(Fh);
	f ? Rh(f[0], s, i, n) : (f = Ln(l, "sheetPr")) && zh(f[0], f[1] || "", s, i, n, o, a);
	var m = (l.match(/<(?:\w*:)?dimension/) || { index: -1 }).index;
	if (m > 0) {
		var h = l.slice(m, m + 50).match(jh);
		h && !(t && t.nodim) && Oh(s, h[1]);
	}
	var g = Ln(l, "sheetViews");
	g && g[1] && $h(g[1], i);
	var _ = [];
	if (t.cellStyles) {
		var v = Ln(l, "cols"), y = v && v[1].match(Mh);
		y && qh(_, y);
	}
	d && ng(d[1], s, t, c, a, o, i);
	var b = u.match(Nh);
	if (b && (s["!autofilter"] = Xh(b[0])), b) {
		var x = Ln(u, "autoFilter");
		x && (s["!autofilter"].xml = kr(x[0]));
	}
	if (u.indexOf("dataValidation") !== -1) {
		var S = e.match(/<(?:\w+:)?worksheet\b(?:[^<>"']|"[^"]*"|'[^']*')*>/);
		s["!validations"] = p(kr(u), S ? kr(S[0]) : "", {
			attributes: function(e) {
				return or(e, !0, !0);
			},
			decode: ur,
			decodeString: dr,
			date1904: !!(i.WBProps || {}).date1904
		});
	}
	s["!tableIds"] = [];
	var C = Ln(u, "tableParts");
	C && ((C[1] || "").match(/<(?:\w+:)?tablePart\b[^<>]*>/g) || []).forEach(function(e) {
		s["!tableIds"].push(G(e).id || "");
	});
	var w = [], T = u.match(kh);
	if (T) for (m = 0; m != T.length; ++m) w[m] = Xi(T[m].slice(T[m].indexOf("=") + 2));
	var E = u.match(Ah), D = E && Wh(s, E, r, c, t), O = u.match(Ph);
	O && (s["!margins"] = Gh(G(O[0])));
	var k;
	if ((k = u.match(/legacyDrawing r:id="(.*?)"/)) && (s["!legrel"] = k[1]), t && t.nodim && (c.s.c = c.s.r = 0), !s["!ref"] && c.e.c >= c.s.c && c.e.r >= c.s.r && (s["!ref"] = qi(c)), D) {
		var A = s["!ref"] ? Xi(s["!ref"]) : vn(c);
		A.s.r = Math.min(A.s.r, D.s.r), A.s.c = Math.min(A.s.c, D.s.c), A.e.r = Math.max(A.e.r, D.e.r), A.e.c = Math.max(A.e.c, D.e.c), s["!ref"] = qi(A);
	}
	if (t.sheetRows > 0 && s["!ref"]) {
		var j = Xi(s["!ref"]);
		t.sheetRows <= +j.e.r && (j.e.r = t.sheetRows - 1, j.e.r > c.e.r && (j.e.r = c.e.r), j.e.r < j.s.r && (j.s.r = j.e.r), j.e.c > c.e.c && (j.e.c = c.e.c), j.e.c < j.s.c && (j.s.c = j.e.c), s["!fullref"] = s["!ref"], s["!ref"] = qi(j));
	}
	return _.length > 0 && (s["!cols"] = _), w.length > 0 && (s["!merges"] = w), r["!id"][s["!legrel"]] && (s["!legdrawel"] = r["!id"][s["!legrel"]]), s;
}
function Lh(e) {
	if (e.length === 0) return "";
	for (var t = "<mergeCells count=\"" + e.length + "\">", n = 0; n != e.length; ++n) t += "<mergeCell ref=\"" + qi(e[n]) + "\"/>";
	return t + "</mergeCells>";
}
function Rh(e, t, n, r) {
	var i = G(e);
	n.Sheets[r] || (n.Sheets[r] = {}), i.codeName && (n.Sheets[r].CodeName = dr(kr(i.codeName)));
}
function zh(e, t, n, r, i) {
	Rh(e.slice(0, e.indexOf(">")), n, r, i);
}
function Bh(e, t, n, r, i) {
	var a = !1, o = {}, s = null;
	if (r.bookType !== "xlsx" && t.vbaraw) {
		var c = t.SheetNames[n];
		try {
			t.Workbook && (c = t.Workbook.Sheets[n].CodeName || c);
		} catch {}
		a = !0, o.codeName = Ar(mr(c));
	}
	if (e && e["!outline"]) {
		var l = {
			summaryBelow: 1,
			summaryRight: 1
		};
		e["!outline"].above && (l.summaryBelow = 0), e["!outline"].left && (l.summaryRight = 0), s = (s || "") + K("outlinePr", null, l);
	}
	!a && !s || (i[i.length] = K("sheetPr", s, o));
}
var Vh = [
	"objects",
	"scenarios",
	"selectLockedCells",
	"selectUnlockedCells"
], Hh = [
	"formatColumns",
	"formatRows",
	"formatCells",
	"insertColumns",
	"insertRows",
	"insertHyperlinks",
	"deleteColumns",
	"deleteRows",
	"sort",
	"autoFilter",
	"pivotTables"
];
function Uh(e) {
	var t = { sheet: 1 };
	return Vh.forEach(function(n) {
		e[n] != null && e[n] && (t[n] = "1");
	}), Hh.forEach(function(n) {
		e[n] != null && !e[n] && (t[n] = "0");
	}), e.password && (t.password = ju(e.password).toString(16).toUpperCase()), K("sheetProtection", null, t);
}
function Wh(e, t, n, r, i) {
	for (var a = e["!data"] != null, o = null, s = 0; s != t.length; ++s) {
		var c = G(kr(t[s]), !0), l = ur(c.ref || "");
		if (/^\$?[A-Z]{1,3}\$?[1-9]\d{0,6}(?::\$?[A-Z]{1,3}\$?[1-9]\d{0,6})?$/i.test(l)) {
			var u = Xi(l.replace(/\$/g, "").toUpperCase());
			if (!(u.e.r >= 1048576 || u.e.c >= 16384 || u.s.r > u.e.r || u.s.c > u.e.c)) {
				var d = ((n || {})["!id"] || [])[c.id];
				if (d) c.Target = d.Target, c.location && (c.Target += "#" + dr(c.location));
				else if (c.location) c.Target = "#" + dr(c.location), d = {
					Target: c.Target,
					TargetMode: "Internal"
				};
				else continue;
				if (o ? (o.s.r = Math.min(o.s.r, u.s.r), o.s.c = Math.min(o.s.c, u.s.c), o.e.r = Math.max(o.e.r, u.e.r), o.e.c = Math.max(o.e.c, u.e.c)) : o = vn(u), i.sheetRows > 0 && (u.e.r = Math.min(u.e.r, i.sheetRows - 1)), !(u.s.r > u.e.r)) {
					r.s.r = Math.min(r.s.r, u.s.r), r.s.c = Math.min(r.s.c, u.s.c), r.e.r = Math.max(r.e.r, u.e.r), r.e.c = Math.max(r.e.c, u.e.c), c.Rel = d, c.tooltip && (c.Tooltip = c.tooltip, delete c.tooltip);
					for (var f = u.s.r; f <= u.e.r; ++f) for (var p = u.s.c; p <= u.e.c; ++p) {
						var m = Bi(p) + Ii(f);
						a ? (e["!data"][f] || (e["!data"][f] = []), e["!data"][f][p] || (e["!data"][f][p] = {
							t: "z",
							v: void 0
						}), e["!data"][f][p].l = c) : (e[m] || (e[m] = {
							t: "z",
							v: void 0
						}), e[m].l = c);
					}
				}
			}
		}
	}
	return o;
}
function Gh(e) {
	var t = {};
	return [
		"left",
		"right",
		"top",
		"bottom",
		"header",
		"footer"
	].forEach(function(n) {
		e[n] && (t[n] = parseFloat(e[n]));
	}), t;
}
function Kh(e) {
	return wh(e), K("pageMargins", null, e);
}
function qh(e, t) {
	for (var n = !1, r = 0; r != t.length; ++r) {
		var i = G(t[r], !0);
		i.hidden &&= wr(i.hidden);
		var a = Number(i.min) - 1, o = Number(i.max) - 1;
		if (!/^\+?\d+$/.test(String(i.min).trim()) || !/^\+?\d+$/.test(String(i.max).trim()) || !(a >= 0 && a <= o && o < 16384)) throw Error("Invalid XLSX column range");
		for (i.outlineLevel && (i.level = +i.outlineLevel || 0), delete i.min, delete i.max, i.width = +i.width, !n && i.width && (n = !0, td(i.width)), nd(i); a <= o;) e[a++] = vn(i);
	}
}
function Jh(e, t) {
	for (var n in e) if (n != "min" && n != "max" && e[n] !== t[n]) return !1;
	for (n in t) if (n != "min" && n != "max" && !(n in e)) return !1;
	return !0;
}
function Yh(e, t) {
	for (var n = ["<cols>"], r, i, a = null, o = 0; o != t.length; ++o) if (r = t[o]) {
		if (i = Ch(o, r), a && a.max == o && Jh(a, i)) {
			a.max = o + 1;
			continue;
		}
		a && (n[n.length] = K("col", null, a)), a = i;
	}
	return a && (n[n.length] = K("col", null, a)), n[n.length] = "</cols>", n.join("");
}
function Xh(e) {
	return { ref: (e.match(/ref="([^"]*)"/) || [])[1] };
}
function Zh(e, t, n, r) {
	var i = typeof e.ref == "string" ? e.ref : qi(e.ref);
	n.Workbook ||= { Sheets: [] }, n.Workbook.Names || (n.Workbook.Names = []);
	var a = n.Workbook.Names, o = Ki(i);
	o.s.r == o.e.r && (o.e.r = Ki(t["!ref"]).e.r, i = qi(o));
	for (var s = 0; s < a.length; ++s) {
		var c = a[s];
		if (c.Name == "_xlnm._FilterDatabase" && c.Sheet == r) {
			c.Ref = Yi(n.SheetNames[r]) + "!" + Ji(i);
			break;
		}
	}
	return s == a.length && a.push({
		Name: "_xlnm._FilterDatabase",
		Sheet: r,
		Ref: "'" + n.SheetNames[r] + "'!" + i
	}), K("autoFilter", e.filterColumns || null, { ref: i });
}
var Qh = /<(?:\w:)?sheetView(?:[^<>a-z][^<>]*)?\/?>/g;
function $h(e, t) {
	t.Views ||= [{}], (e.match(Qh) || []).forEach(function(e, n) {
		var r = G(e);
		t.Views[n] || (t.Views[n] = {}), +r.zoomScale && (t.Views[n].zoom = +r.zoomScale), r.rightToLeft && wr(r.rightToLeft) && (t.Views[n].RTL = !0);
	});
}
function eg(e, t, n, r) {
	var i = { workbookViewId: "0" };
	return (((r || {}).Workbook || {}).Views || [])[0] && (i.rightToLeft = r.Workbook.Views[0].RTL ? "1" : "0"), K("sheetViews", K("sheetView", null, i), {});
}
function tg(e, t, n, r, i, a, o) {
	if (e.c && n["!comments"].push([t, e.c]), (e.v === void 0 || e.t === "z" && !(r || {}).sheetStubs) && typeof e.f != "string" && e.z === void 0) return e.l && n["!links"].push([t, e.l]), "";
	var s = "", c = e.t, l = e.v;
	if (e.t !== "z") switch (e.t) {
		case "b":
			s = e.v ? "1" : "0";
			break;
		case "n":
			isNaN(e.v) ? (e.t = "e", s = io[e.v = 36]) : isFinite(e.v) ? s = "" + e.v : (e.t = "e", s = io[e.v = 7]);
			break;
		case "e":
			s = io[e.v];
			break;
		case "d":
			if (r && r.cellDates) {
				var u = gn(e.v, o);
				s = u.toISOString(), u.getUTCFullYear() < 1900 && (s = s.slice(s.indexOf("T") + 1).replace("Z", ""));
			} else e = vn(e), e.t = "n", s = "" + (e.v = un(gn(e.v, o), o));
			e.z === void 0 && (e.z = U[14]);
			break;
		default: s = e.v;
	}
	var d = e.t == "z" || e.v == null ? "" : Ir("v", _r(s)), f = { r: t }, p = Th(r.cellXfs, e, r);
	switch (p !== 0 && (f.s = p), e.t) {
		case "n": break;
		case "d":
			f.t = "d";
			break;
		case "b":
			f.t = "b";
			break;
		case "e":
			f.t = "e";
			break;
		case "z": break;
		default:
			if (e.v == null) {
				delete e.t;
				break;
			}
			if (e.v.length > 32767) throw Error("Text length must not exceed 32767 characters");
			if (r && r.bookSST) {
				d = Ir("v", "" + Sh(r.Strings, e.v, r.revStrings)), f.t = "s";
				break;
			}
			f.t = "str";
	}
	if (e.t != c && (e.t = c, e.v = l), typeof e.f == "string" && e.f) {
		var m = e.F && e.F.slice(0, t.length) == t ? {
			t: "array",
			ref: e.F
		} : null;
		d = K("f", _r(e.f), m) + (e.v == null ? "" : d);
	}
	return e.l && (e.l.display = mr(s), n["!links"].push([t, e.l])), e.D && (f.cm = 1), K("c", d, f);
}
var ng = /*#__PURE__*/ (function() {
	var e = /<(?:\w+:)?c[ \/>]/, t = /<\/(?:\w+:)?row>/, n = /r=["']([^"']*)["']/, r = /ref=["']([^"']*)["']/;
	function i(e, t) {
		var n = e == null ? t + 1 : Number(e);
		if (e != null && !/^\+?\d+$/.test(String(e).trim()) || !(n >= 1 && n <= 1048576)) throw Error("Invalid XLSX row index");
		return n;
	}
	return function(a, o, s, c, l, u, d) {
		for (var f = 0, p = "", m = [], h = [], g = 0, _ = 0, v = 0, y = "", b, x, S = 0, C = 0, w, T, E = 0, D = 0, O = Array.isArray(u.CellXf), k, A = [], j = [], ee = o["!data"] != null, M = [], te = {}, ne = !1, N = !!s.sheetStubs, re = !!((d || {}).WBProps || {}).date1904, P = a.split(t), F = 0, I = P.length; F != I; ++F) {
			p = P[F].trim();
			var L = p.length;
			if (L !== 0) {
				var ie = 0;
				outa: for (f = 0; f < L; ++f) switch (p[f]) {
					case ">":
						if (p[f - 1] != "/") {
							++f;
							break outa;
						}
						if (s && s.cellStyles) {
							if (x = G(p.slice(ie, f), !0), S = i(x.r, S), C = -1, s.sheetRows && s.sheetRows < S) continue;
							te = {}, ne = !1, x.ht && (ne = !0, te.hpt = parseFloat(x.ht), te.hpx = ad(te.hpt)), x.hidden && wr(x.hidden) && (ne = !0, te.hidden = !0), x.outlineLevel != null && (ne = !0, te.level = +x.outlineLevel), ne && (M[S - 1] = te);
						}
						break;
					case "<": ie = f;
				}
				if (ie >= f) break;
				if (x = G(p.slice(ie, f), !0), S = i(x.r, S), C = -1, !(s.sheetRows && s.sheetRows < S)) {
					s.nodim || (c.s.r > S - 1 && (c.s.r = S - 1), c.e.r < S - 1 && (c.e.r = S - 1)), s && s.cellStyles && (te = {}, ne = !1, x.ht && (ne = !0, te.hpt = parseFloat(x.ht), te.hpx = ad(te.hpt)), x.hidden && wr(x.hidden) && (ne = !0, te.hidden = !0), x.outlineLevel != null && (ne = !0, te.level = +x.outlineLevel), ne && (M[S - 1] = te)), m = p.slice(f).split(e);
					for (var R = 0; R != m.length && m[R].trim().charAt(0) == "<"; ++R);
					for (m = m.slice(R), f = 0; f != m.length; ++f) if (p = m[f].trim(), p.length !== 0) {
						if (h = p.match(n), g = f, _ = 0, v = 0, p = "<c " + (p.slice(0, 1) == "<" ? ">" : "") + p, h != null && h.length === 2) {
							for (g = 0, y = h[1], _ = 0; _ != y.length && !((v = y.charCodeAt(_) - 64) < 1 || v > 26); ++_) g = 26 * g + v;
							--g, C = g;
						} else ++C;
						for (_ = 0; _ != p.length && p.charCodeAt(_) !== 62; ++_);
						if (++_, x = G(p.slice(0, _), !0), x.r || (x.r = Gi({
							r: S - 1,
							c: C
						})), y = p.slice(_), b = { t: "" }, (h = Ln(y, "v")) != null && h[1] !== "" && (b.v = x.t === "str" ? h[1] : dr(h[1])), s.cellFormula) {
							(h = Ln(y, "f")) == null ? (h = y.match(/<f[^<>]*\/>/)) && (T = G(h[0]), j[T.si] && (b.f = Xf(j[T.si][1], j[T.si][2], x.r))) : h[1] == "" ? h[0].indexOf("t=\"shared\"") > -1 && (T = G(h[0]), j[T.si] && (b.f = Xf(j[T.si][1], j[T.si][2], x.r))) : (b.f = dr(kr(h[1]), !0), s.xlfn || (b.f = Qf(b.f)), h[0].indexOf("t=\"array\"") > -1 ? (b.F = (y.match(r) || [])[1], b.F.indexOf(":") > -1 && A.push([Xi(b.F), b.F])) : h[0].indexOf("t=\"shared\"") > -1 && (T = G(h[0]), j[parseInt(T.si, 10)] = [
								T,
								b.f,
								x.r
							]));
							var ae = Wi(x.r);
							for (_ = 0; _ < A.length; ++_) ae.r >= A[_][0].s.r && ae.r <= A[_][0].e.r && ae.c >= A[_][0].s.c && ae.c <= A[_][0].e.c && (b.F = A[_][1]);
						}
						if (x.t == null && b.v === void 0) {
							if (b.f || b.F) b.v = 0, b.t = "n";
							else if (N) b.t = "z";
							else continue;
						} else b.t = x.t || "n";
						switch (c.s.c > C && (c.s.c = C), c.e.c < C && (c.e.c = C), b.t) {
							case "n":
								if (b.v == "" || b.v == null) {
									if (!N) continue;
									b.t = "z";
								} else b.v = parseFloat(b.v);
								break;
							case "s":
								if (b.v === void 0) {
									if (!N) continue;
									b.t = "z";
								} else {
									if (w = yh[parseInt(b.v, 10)], !w) {
										b.t = "z", delete b.v;
										break;
									}
									b.v = w.t, b.r = w.r, s.cellHTML && (b.h = w.h);
								}
								break;
							case "str":
								b.t = "s", b.v = b.v == null ? "" : dr(kr(b.v), !0), s.cellHTML && (b.h = br(b.v));
								break;
							case "inlineStr":
								h = Ln(y, "is"), b.t = "s", h != null && (w = iu(h[1])) ? (b.v = w.t, w.r && (b.r = w.r), s.cellHTML && (b.h = w.h)) : b.v = "";
								break;
							case "b":
								b.v = wr(b.v);
								break;
							case "d":
								s.cellDates ? b.v = gn(b.v, re) : (b.v = un(gn(b.v, re), re), b.t = "n");
								break;
							case "e": (!s || s.cellText !== !1) && (b.w = b.v), b.v = ao[b.v];
						}
						if (E = D = 0, k = null, O && (k = u.CellXf[x.s === void 0 ? 0 : x.s], k != null && (k.numFmtId != null && (E = k.numFmtId), s.cellStyles && k.fillId != null && (D = k.fillId))), Eh(b, E, D, s, l, u, re), x.t == "d" && b.t == "n" && E == 0 && typeof b.v == "number") {
							var z = Math.round(b.v % 1 * 86400);
							b.z = z ? z % 60 ? "yyyy-mm-dd hh:mm:ss" : "yyyy-mm-dd hh:mm" : "yyyy-mm-dd";
						}
						if (s.cellDates && O && b.t == "n" && Nt(U[E]) && (b.v = dn(b.v + (re ? 1462 : 0)), b.t = typeof b.v == "number" ? "n" : "d"), x.cm && s.xlmeta) {
							var oe = (s.xlmeta.Cell || [])[x.cm - 1];
							oe && oe.type == "XLDAPR" && (b.D = !0);
						}
						var se;
						s.nodim && (se = Wi(x.r), c.s.r > se.r && (c.s.r = se.r), c.e.r < se.r && (c.e.r = se.r)), ee ? (se = Wi(x.r), o["!data"][se.r] || (o["!data"][se.r] = []), o["!data"][se.r][se.c] = b) : o[x.r] = b;
					}
				}
			}
		}
		M.length > 0 && (o["!rows"] = M);
	};
})();
function rg(e, t, n, r) {
	var i = [], a = [], o = Xi(e["!ref"]), s = "", c, l = "", u = [], d = 0, f = 0, p = e["!rows"], m = e["!data"] != null, h = m ? e["!data"] : [], g = { r: l }, _, v = -1, y = (((r || {}).Workbook || {}).WBProps || {}).date1904;
	for (f = o.s.c; f <= o.e.c; ++f) u[f] = Bi(f);
	var b = null;
	if (!m) {
		for (var x in b = [], e) if (x.charCodeAt(0) !== 33) {
			var S = Wi(x);
			S.r < o.s.r || S.r > o.e.r || S.c < o.s.c || S.c > o.e.c || (b[S.r] || (b[S.r] = [])).push(S.c);
		}
	}
	for (d = o.s.r; d <= o.e.r; ++d) {
		a = [], l = Ii(d);
		var C = m && h[d] || [], w = b ? b[d] : null;
		w && w.sort(function(e, t) {
			return e - t;
		});
		for (var T = b ? w ? w.length : 0 : o.e.c - o.s.c + 1, E = 0; E < T; ++E) {
			f = b ? w[E] : o.s.c + E, c = u[f] + l;
			var D = m ? C[f] : e[c];
			D !== void 0 && (s = tg(D, c, e, t, n, r, y)) != null && a.push(s);
		}
		(a.length > 0 || p && p[d]) && (g = { r: l }, p && p[d] && (_ = p[d], _.hidden && (g.hidden = 1), v = -1, _.hpx ? v = id(_.hpx) : _.hpt && (v = _.hpt), v > -1 && (g.ht = v, g.customHeight = 1), _.level && (g.outlineLevel = _.level)), i[i.length] = K("row", a.join(""), g));
	}
	if (p) for (; d < p.length; ++d) p && p[d] && (g = { r: d + 1 }, _ = p[d], _.hidden && (g.hidden = 1), v = -1, _.hpx ? v = id(_.hpx) : _.hpt && (v = _.hpt), v > -1 && (g.ht = v, g.customHeight = 1), _.level && (g.outlineLevel = _.level), i[i.length] = K("row", "", g));
	return i.join("");
}
function ig(e, t, n, r) {
	var i = [er, K("worksheet", null, {
		xmlns: Ur[0],
		"xmlns:r": Hr.r
	})], a = n.SheetNames[e], o = 0, s = "", c = n.Sheets[a];
	c ??= {};
	var l = c["!ref"] || "A1", u = Xi(l);
	if (u.e.c > 16383 || u.e.r > 1048575) {
		if (t.WTF) throw Error("Range " + l + " exceeds format limit A1:XFD1048576");
		u.e.c = Math.min(u.e.c, 16383), u.e.r = Math.min(u.e.c, 1048575), l = qi(u);
	}
	r ||= {}, c["!comments"] = [];
	var d = [];
	Bh(c, n, e, t, i), i[i.length] = K("dimension", null, { ref: l }), i[i.length] = eg(c, t, e, n), c["!format"] ? i[i.length] = K("sheetFormatPr", null, c["!format"]) : t.sheetFormat && (i[i.length] = K("sheetFormatPr", null, {
		defaultRowHeight: t.sheetFormat.defaultRowHeight || "16",
		baseColWidth: t.sheetFormat.baseColWidth || "10",
		outlineLevelRow: t.sheetFormat.outlineLevelRow || "7"
	})), c["!cols"] != null && c["!cols"].length > 0 && (i[i.length] = Yh(c, c["!cols"])), i[o = i.length] = "<sheetData/>", c["!links"] = [], c["!ref"] != null && (s = rg(c, t, e, n, r), s.length > 0 && (i[i.length] = s)), i.length > o + 1 && (i[i.length] = "</sheetData>", i[o] = i[o].replace("/>", ">")), c["!protect"] && (i[i.length] = Uh(c["!protect"])), c["!autofilter"] != null && (i[i.length] = Zh(c["!autofilter"], c, n, e)), c["!merges"] != null && c["!merges"].length > 0 && (i[i.length] = Lh(c["!merges"])), c["!validations"] && i.push(f(c["!validations"], {
		escape: mr,
		attribute: vr
	}));
	var p = -1, m, h = -1;
	return c["!links"].length > 0 && (i[i.length] = "<hyperlinks>", c["!links"].forEach(function(e) {
		e[1].Target && (m = { ref: e[0] }, e[1].Target.charAt(0) != "#" && (h = _o(r, -1, mr(e[1].Target).replace(/#[\s\S]*$/, ""), po.HLINK), m["r:id"] = "rId" + h), (p = e[1].Target.indexOf("#")) > -1 && (m.location = vr(e[1].Target.slice(p + 1))), e[1].Tooltip && (m.tooltip = mr(e[1].Tooltip)), m.display = e[1].display, i[i.length] = K("hyperlink", null, m));
	}), i[i.length] = "</hyperlinks>"), delete c["!links"], c["!margins"] != null && (i[i.length] = Kh(c["!margins"])), (!t || t.ignoreEC || t.ignoreEC == null) && (i[i.length] = Ir("ignoredErrors", K("ignoredError", null, {
		numberStoredAsText: 1,
		sqref: l
	}))), d.length > 0 && (h = _o(r, -1, "../drawings/drawing" + (e + 1) + ".xml", po.DRAW), i[i.length] = K("drawing", null, { "r:id": "rId" + h }), c["!drawing"] = d), c["!comments"].length > 0 && (h = _o(r, -1, "../drawings/vmlDrawing" + (e + 1) + ".vml", po.VML), i[i.length] = K("legacyDrawing", null, { "r:id": "rId" + h }), c["!legacy"] = h), i.length > 1 && (i[i.length] = "</worksheet>", i[1] = i[1].replace("/>", ">")), i.join("");
}
function ag(e, t) {
	var n = {}, r = e.l + t;
	n.r = e.read_shift(4), e.l += 4;
	var i = e.read_shift(2);
	e.l += 1;
	var a = e.read_shift(1);
	return e.l = r, a & 7 && (n.level = a & 7), a & 16 && (n.hidden = !0), a & 32 && (n.hpt = i / 20), n;
}
function og(e, t, n) {
	var r = q(145), i = (n["!rows"] || [])[e] || {};
	r.write_shift(4, e), r.write_shift(4, 0);
	var a = 320;
	i.hpx ? a = id(i.hpx) * 20 : i.hpt && (a = i.hpt * 20), r.write_shift(2, a), r.write_shift(1, 0);
	var o = 0;
	i.level && (o |= i.level), i.hidden && (o |= 16), (i.hpx || i.hpt) && (o |= 32), r.write_shift(1, o), r.write_shift(1, 0);
	var s = 0, c = r.l;
	r.l += 4;
	for (var l = {
		r: e,
		c: 0
	}, u = n["!data"] != null, d = 0; d < 16; ++d) if (!(t.s.c > d + 1 << 10 || t.e.c < d << 10)) {
		for (var f = -1, p = -1, m = d << 10; m < d + 1 << 10; ++m) l.c = m, (u ? (n["!data"][l.r] || [])[l.c] : n[Gi(l)]) && (f < 0 && (f = m), p = m);
		f < 0 || (++s, r.write_shift(4, f), r.write_shift(4, p));
	}
	var h = r.l;
	return r.l = c, r.write_shift(4, s), r.l = h, r.length > r.l ? r.slice(0, r.l) : r;
}
function sg(e, t, n, r) {
	var i = og(r, n, t);
	(i.length > 17 || (t["!rows"] || [])[r]) && J(e, 0, i);
}
var cg = Oa, lg = ka;
function ug() {}
function dg(e, t) {
	var n = {}, r = e[e.l];
	return ++e.l, n.above = !(r & 64), n.left = !(r & 128), e.l += 18, n.name = _a(e, t - 19), n;
}
function fg(e, t, n) {
	n ??= q(84 + 4 * e.length);
	var r = 192;
	t && (t.above && (r &= -65), t.left && (r &= -129)), n.write_shift(1, r);
	for (var i = 1; i < 3; ++i) n.write_shift(1, 0);
	return Na({ auto: 1 }, n), n.write_shift(-4, -1), n.write_shift(-4, -1), va(e, n), n.slice(0, n.l);
}
function pg(e) {
	return [pa(e)];
}
function mg(e, t, n) {
	return n ??= q(8), ma(t, n);
}
function hg(e) {
	return [ha(e)];
}
function gg(e, t, n) {
	return n ??= q(4), ga(t, n);
}
function _g(e) {
	return [
		pa(e),
		e.read_shift(1),
		"b"
	];
}
function vg(e, t, n) {
	return n ??= q(9), ma(t, n), n.write_shift(1, +!!e.v), n;
}
function yg(e) {
	return [
		ha(e),
		e.read_shift(1),
		"b"
	];
}
function bg(e, t, n) {
	return n ??= q(5), ga(t, n), n.write_shift(1, +!!e.v), n;
}
function xg(e) {
	return [
		pa(e),
		e.read_shift(1),
		"e"
	];
}
function Sg(e, t, n) {
	return n ??= q(9), ma(t, n), n.write_shift(1, e.v), n;
}
function Cg(e) {
	return [
		ha(e),
		e.read_shift(1),
		"e"
	];
}
function wg(e, t, n) {
	return n ??= q(8), ga(t, n), n.write_shift(1, e.v), n.write_shift(2, 0), n.write_shift(1, 0), n;
}
function Tg(e) {
	return [
		pa(e),
		e.read_shift(4),
		"s"
	];
}
function Eg(e, t, n) {
	return n ??= q(12), ma(t, n), n.write_shift(4, t.v), n;
}
function Dg(e) {
	return [
		ha(e),
		e.read_shift(4),
		"s"
	];
}
function Og(e, t, n) {
	return n ??= q(8), ga(t, n), n.write_shift(4, t.v), n;
}
function kg(e) {
	return [
		pa(e),
		Aa(e),
		"n"
	];
}
function Ag(e, t, n) {
	return n ??= q(16), ma(t, n), ja(e.v, n), n;
}
function jg(e) {
	return [
		ha(e),
		Aa(e),
		"n"
	];
}
function Mg(e, t, n) {
	return n ??= q(12), ga(t, n), ja(e.v, n), n;
}
function Ng(e) {
	return [
		pa(e),
		wa(e),
		"n"
	];
}
function Pg(e, t, n) {
	return n ??= q(12), ma(t, n), Ta(e.v, n), n;
}
function Fg(e) {
	return [
		ha(e),
		wa(e),
		"n"
	];
}
function Ig(e, t, n) {
	return n ??= q(8), ga(t, n), Ta(e.v, n), n;
}
function Lg(e) {
	return [
		pa(e),
		la(e),
		"is"
	];
}
function Rg(e) {
	return [
		pa(e),
		aa(e),
		"str"
	];
}
function zg(e, t, n) {
	var r = e.v == null ? "" : String(e.v);
	return n ??= q(12 + 4 * e.v.length), ma(t, n), oa(r, n), n.length > n.l ? n.slice(0, n.l) : n;
}
function Bg(e) {
	return [
		ha(e),
		aa(e),
		"str"
	];
}
function Vg(e, t, n) {
	var r = e.v == null ? "" : String(e.v);
	return n ??= q(8 + 4 * r.length), ga(t, n), oa(r, n), n.length > n.l ? n.slice(0, n.l) : n;
}
function Hg(e, t, n) {
	var r = e.l + t, i = pa(e);
	i.r = n["!row"];
	var a = [
		i,
		e.read_shift(1),
		"b"
	];
	return n.cellFormula ? (e.l += 2, a[3] = Dm(Rm(e, r - e.l, n), null, i, n.supbooks, n)) : e.l = r, a;
}
function Ug(e, t, n) {
	var r = e.l + t, i = pa(e);
	i.r = n["!row"];
	var a = [
		i,
		e.read_shift(1),
		"e"
	];
	return n.cellFormula ? (e.l += 2, a[3] = Dm(Rm(e, r - e.l, n), null, i, n.supbooks, n)) : e.l = r, a;
}
function Wg(e, t, n) {
	var r = e.l + t, i = pa(e);
	i.r = n["!row"];
	var a = [
		i,
		Aa(e),
		"n"
	];
	return n.cellFormula ? (e.l += 2, a[3] = Dm(Rm(e, r - e.l, n), null, i, n.supbooks, n)) : e.l = r, a;
}
function Gg(e, t, n) {
	var r = e.l + t, i = pa(e);
	i.r = n["!row"];
	var a = [
		i,
		aa(e),
		"str"
	];
	return n.cellFormula ? (e.l += 2, a[3] = Dm(Rm(e, r - e.l, n), null, i, n.supbooks, n)) : e.l = r, a;
}
var Kg = Oa, qg = ka;
function Jg(e, t) {
	return t ??= q(4), t.write_shift(4, e), t;
}
function Yg(e, t) {
	var n = e.l + t, r = Oa(e, 16), i = ya(e), a = aa(e), o = aa(e), s = aa(e);
	e.l = n;
	var c = {
		rfx: r,
		relId: i,
		loc: a,
		display: s
	};
	return o && (c.Tooltip = o), c;
}
function Xg(e, t) {
	var n = q(50 + 4 * (e[1].Target.length + (e[1].Tooltip || "").length));
	ka({
		s: Wi(e[0]),
		e: Wi(e[0])
	}, n), Ca("rId" + t, n);
	var r = e[1].Target.indexOf("#");
	return oa((r == -1 ? "" : e[1].Target.slice(r + 1)) || "", n), oa(e[1].Tooltip || "", n), oa("", n), n.slice(0, n.l);
}
function Zg() {}
function Qg(e, t, n) {
	var r = e.l + t, i = Ea(e, 16), a = e.read_shift(1), o = [i];
	return o[2] = a, n.cellFormula ? o[1] = Lm(e, r - e.l, n) : e.l = r, o;
}
function $g(e, t, n) {
	var r = e.l + t, i = [Oa(e, 16)];
	return n.cellFormula && (i[1] = Bm(e, r - e.l, n)), e.l = r, i;
}
function e_(e, t, n) {
	n ??= q(18);
	var r = Ch(e, t);
	n.write_shift(-4, e), n.write_shift(-4, e), n.write_shift(4, (r.width || 10) * 256), n.write_shift(4, 0);
	var i = 0;
	return t.hidden && (i |= 1), typeof r.width == "number" && (i |= 2), t.level && (i |= t.level << 8), n.write_shift(2, i), n;
}
var t_ = [
	"left",
	"right",
	"top",
	"bottom",
	"header",
	"footer"
];
function n_(e) {
	var t = {};
	return t_.forEach(function(n) {
		t[n] = Aa(e, 8);
	}), t;
}
function r_(e, t) {
	return t ??= q(48), wh(e), t_.forEach(function(n) {
		ja(e[n], t);
	}), t;
}
function i_(e) {
	var t = e.read_shift(2);
	return e.l += 28, { RTL: t & 32 };
}
function a_(e, t, n) {
	n ??= q(30);
	var r = 924;
	return (((t || {}).Views || [])[0] || {}).RTL && (r |= 32), n.write_shift(2, r), n.write_shift(4, 0), n.write_shift(4, 0), n.write_shift(4, 0), n.write_shift(1, 0), n.write_shift(1, 0), n.write_shift(2, 0), n.write_shift(2, 100), n.write_shift(2, 0), n.write_shift(2, 0), n.write_shift(2, 0), n.write_shift(4, 0), n;
}
function o_(e) {
	var t = q(24);
	return t.write_shift(4, 4), t.write_shift(4, 1), ka(e, t), t;
}
function s_(e, t) {
	return t ??= q(66), t.write_shift(2, e.password ? ju(e.password) : 0), t.write_shift(4, 1), [
		["objects", !1],
		["scenarios", !1],
		["formatCells", !0],
		["formatColumns", !0],
		["formatRows", !0],
		["insertColumns", !0],
		["insertRows", !0],
		["insertHyperlinks", !0],
		["deleteColumns", !0],
		["deleteRows", !0],
		["selectLockedCells", !1],
		["sort", !0],
		["autoFilter", !0],
		["pivotTables", !0],
		["selectUnlockedCells", !1]
	].forEach(function(n) {
		n[1] ? t.write_shift(4, +(e[n[0]] != null && !e[n[0]])) : t.write_shift(4, e[n[0]] != null && e[n[0]] ? 0 : 1);
	}), t;
}
function c_() {}
function l_() {}
function u_(e, t, n, r, i, a, o) {
	if (!e) return e;
	var s = t || {};
	r ||= { "!id": {} }, ye != null && s.dense == null && (s.dense = ye);
	var c = {};
	s.dense && (c["!data"] = []);
	var l, u = {
		s: {
			r: 2e6,
			c: 2e6
		},
		e: {
			r: 0,
			c: 0
		}
	}, d = [], f = !1, p = !1, m, h, g, _, v, y, b, x, S, C = [];
	s.biff = 12, s["!row"] = 0;
	var w = 0, T = !1, E = [], D = {}, O = s.supbooks || i.supbooks || [[]];
	if (O.sharedf = D, O.arrayf = E, O.SheetNames = i.SheetNames || i.Sheets.map(function(e) {
		return e.name;
	}), !s.supbooks && (s.supbooks = O, i.Names)) for (var k = 0; k < i.Names.length; ++k) O[0][k + 1] = i.Names[k];
	var A = [], j = [], ee = !1;
	$v[16] = {
		n: "BrtShortReal",
		f: jg
	};
	var M, te, ne = 1462 * !!((i || {}).WBProps || {}).date1904;
	if (ki(e, function(e, t, k) {
		if (!p) switch (k) {
			case 148:
				l = e;
				break;
			case 0:
				m = e, s.sheetRows && s.sheetRows <= m.r && (p = !0), x = Ii(_ = m.r), s["!row"] = m.r, (e.hidden || e.hpt || e.level != null) && (e.hpt && (e.hpx = ad(e.hpt)), j[e.r] = e);
				break;
			case 2:
			case 3:
			case 4:
			case 5:
			case 6:
			case 7:
			case 8:
			case 9:
			case 10:
			case 11:
			case 13:
			case 14:
			case 15:
			case 16:
			case 17:
			case 18:
			case 62:
				switch (h = { t: e[2] }, e[2]) {
					case "n":
						h.v = e[1];
						break;
					case "s":
						b = yh[e[1]], h.v = b.t, h.r = b.r;
						break;
					case "b":
						h.v = !!e[1];
						break;
					case "e":
						h.v = e[1], s.cellText !== !1 && (h.w = io[h.v]);
						break;
					case "str":
						h.t = "s", h.v = e[1];
						break;
					case "is": h.t = "s", h.v = e[1].t;
				}
				if ((g = o.CellXf[e[0].iStyleRef]) && Eh(h, g.numFmtId, null, s, a, o, ne > 0), v = e[0].c == -1 ? v + 1 : e[0].c, s.dense ? (c["!data"][_] || (c["!data"][_] = []), c["!data"][_][v] = h) : c[Bi(v) + x] = h, s.cellFormula) {
					for (T = !1, w = 0; w < E.length; ++w) {
						var N = E[w];
						m.r >= N[0].s.r && m.r <= N[0].e.r && v >= N[0].s.c && v <= N[0].e.c && (h.F = qi(N[0]), T = !0);
					}
					!T && e.length > 3 && (h.f = e[3]);
				}
				if (u.s.r > m.r && (u.s.r = m.r), u.s.c > v && (u.s.c = v), u.e.r < m.r && (u.e.r = m.r), u.e.c < v && (u.e.c = v), s.cellDates && g && h.t == "n" && Nt(U[g.numFmtId])) {
					var re = et(h.v + ne);
					re && (h.t = "d", h.v = new Date(Date.UTC(re.y, re.m - 1, re.d, re.H, re.M, re.S, re.u)));
				}
				M &&= (M.type == "XLDAPR" && (h.D = !0), void 0), te &&= void 0;
				break;
			case 1:
			case 12:
				if (!s.sheetStubs || f) break;
				h = {
					t: "z",
					v: void 0
				}, v = e[0].c == -1 ? v + 1 : e[0].c, s.dense ? (c["!data"][_] || (c["!data"][_] = []), c["!data"][_][v] = h) : c[Bi(v) + x] = h, u.s.r > m.r && (u.s.r = m.r), u.s.c > v && (u.s.c = v), u.e.r < m.r && (u.e.r = m.r), u.e.c < v && (u.e.c = v), M &&= (M.type == "XLDAPR" && (h.D = !0), void 0), te &&= void 0;
				break;
			case 176:
				C.push(e);
				break;
			case 49:
				M = ((s.xlmeta || {}).Cell || [])[e - 1];
				break;
			case 494:
				var P = r["!id"][e.relId];
				for (P ? (e.Target = P.Target, e.loc && (e.Target += "#" + e.loc), e.Rel = P) : e.relId == "" && (e.Target = "#" + e.loc), _ = e.rfx.s.r; _ <= e.rfx.e.r; ++_) for (v = e.rfx.s.c; v <= e.rfx.e.c; ++v) s.dense ? (c["!data"][_] || (c["!data"][_] = []), c["!data"][_][v] || (c["!data"][_][v] = {
					t: "z",
					v: void 0
				}), c["!data"][_][v].l = e) : (y = Bi(v) + Ii(_), c[y] || (c[y] = {
					t: "z",
					v: void 0
				}), c[y].l = e);
				break;
			case 426:
				if (!s.cellFormula) break;
				E.push(e), S = s.dense ? c["!data"][_][v] : c[Bi(v) + x], S.f = Dm(e[1], u, {
					r: m.r,
					c: v
				}, O, s), S.F = qi(e[0]);
				break;
			case 427:
				if (!s.cellFormula) break;
				D[Gi(e[0].s)] = e[1], S = s.dense ? c["!data"][_][v] : c[Bi(v) + x], S.f = Dm(e[1], u, {
					r: m.r,
					c: v
				}, O, s);
				break;
			case 60:
				if (!s.cellStyles) break;
				for (; e.e >= e.s;) A[e.e--] = {
					width: e.w / 256,
					hidden: !!(e.flags & 1),
					level: e.level
				}, ee || (ee = !0, td(e.w / 256)), nd(A[e.e + 1]);
				break;
			case 551:
				e && (c["!legrel"] = e);
				break;
			case 161:
				c["!autofilter"] = { ref: qi(e) };
				break;
			case 476:
				c["!margins"] = e;
				break;
			case 147:
				i.Sheets[n] || (i.Sheets[n] = {}), e.name && (i.Sheets[n].CodeName = e.name), (e.above || e.left) && (c["!outline"] = {
					above: e.above,
					left: e.left
				});
				break;
			case 137:
				i.Views ||= [{}], i.Views[0] || (i.Views[0] = {}), e.RTL && (i.Views[0].RTL = !0);
				break;
			case 485: break;
			case 64:
			case 1053: break;
			case 151: break;
			case 152:
			case 175:
			case 644:
			case 625:
			case 562:
			case 396:
			case 1112:
			case 1146:
			case 471:
			case 1050:
			case 649:
			case 1105:
			case 589:
			case 607:
			case 564:
			case 1055:
			case 168:
			case 174:
			case 1180:
			case 499:
			case 507:
			case 550:
			case 171:
			case 167:
			case 1177:
			case 169:
			case 1181:
			case 552:
			case 661:
			case 639:
			case 478:
			case 537:
			case 477:
			case 536:
			case 1103:
			case 680:
			case 1104:
			case 1024:
			case 663:
			case 535:
			case 678:
			case 504:
			case 1043:
			case 428:
			case 170:
			case 3072:
			case 50:
			case 2070:
			case 1045: break;
			case 35:
				f = !0;
				break;
			case 36:
				f = !1;
				break;
			case 37:
				d.push(k), f = !0;
				break;
			case 38:
				d.pop(), f = !1;
				break;
			default: if (!t.T && (!f || s.WTF)) throw Error("Unexpected record 0x" + k.toString(16));
		}
	}, s), delete s.supbooks, delete s["!row"], !c["!ref"] && (u.s.r < 2e6 || l && (l.e.r > 0 || l.e.c > 0 || l.s.r > 0 || l.s.c > 0)) && (c["!ref"] = qi(l || u)), s.sheetRows && c["!ref"]) {
		var N = Xi(c["!ref"]);
		s.sheetRows <= +N.e.r && (N.e.r = s.sheetRows - 1, N.e.r > u.e.r && (N.e.r = u.e.r), N.e.r < N.s.r && (N.s.r = N.e.r), N.e.c > u.e.c && (N.e.c = u.e.c), N.e.c < N.s.c && (N.s.c = N.e.c), c["!fullref"] = c["!ref"], c["!ref"] = qi(N));
	}
	return C.length > 0 && (c["!merges"] = C), A.length > 0 && (c["!cols"] = A), j.length > 0 && (c["!rows"] = j), r["!id"][c["!legrel"]] && (c["!legdrawel"] = r["!id"][c["!legrel"]]), c;
}
function d_(e, t, n, r, i, a, o, s) {
	var c = {
		r: n,
		c: r
	};
	if (t.c && a["!comments"].push([Gi(c), t.c]), t.v === void 0) return !1;
	var l = "";
	switch (t.t) {
		case "b":
			l = t.v ? "1" : "0";
			break;
		case "d":
			t = vn(t), t.z = t.z || U[14], t.v = un(gn(t.v, s), s), t.t = "n";
			break;
		case "n":
		case "e":
			l = "" + t.v;
			break;
		default: l = t.v;
	}
	switch (c.s = Th(i.cellXfs, t, i), t.l && a["!links"].push([Gi(c), t.l]), t.t) {
		case "s":
		case "str": return i.bookSST ? (l = Sh(i.Strings, t.v == null ? "" : String(t.v), i.revStrings), c.t = "s", c.v = l, o ? J(e, 18, Og(t, c)) : J(e, 7, Eg(t, c))) : (c.t = "str", o ? J(e, 17, Vg(t, c)) : J(e, 6, zg(t, c))), !0;
		case "n": return t.v == (t.v | 0) && t.v > -1e3 && t.v < 1e3 ? o ? J(e, 13, Ig(t, c)) : J(e, 2, Pg(t, c)) : isFinite(t.v) ? o ? J(e, 16, Mg(t, c)) : J(e, 5, Ag(t, c)) : (c.t = "e", isNaN(t.v) ? o ? J(e, 14, wg({
			t: "e",
			v: 36
		}, c)) : J(e, 3, Sg({
			t: "e",
			v: 36
		}, c)) : o ? J(e, 14, wg({
			t: "e",
			v: 7
		}, c)) : J(e, 3, Sg({
			t: "e",
			v: 7
		}, c))), !0;
		case "b": return c.t = "b", o ? J(e, 15, bg(t, c)) : J(e, 4, vg(t, c)), !0;
		case "e": return c.t = "e", o ? J(e, 14, wg(t, c)) : J(e, 3, Sg(t, c)), !0;
	}
	return o ? J(e, 12, gg(t, c)) : J(e, 1, mg(t, c)), !0;
}
function f_(e, t, n, r, i) {
	var a = Xi(t["!ref"] || "A1"), o = "", s = [], c = (((i || {}).Workbook || {}).WBProps || {}).date1904;
	J(e, 145);
	var l = t["!data"] != null, u = l ? t["!data"][a.s.r] : [], d = a.e.r;
	t["!rows"] && (d = Math.max(a.e.r, t["!rows"].length - 1));
	for (var f = a.s.r; f <= d; ++f) if (o = Ii(f), l && (u = t["!data"][f]), sg(e, t, a, f), !(l && !u)) {
		var p = !1;
		if (f <= a.e.r) for (var m = a.s.c; m <= a.e.c; ++m) {
			f === a.s.r && (s[m] = Bi(m));
			var h = l ? u[m] : t[s[m] + o];
			if (!h) {
				p = !1;
				continue;
			}
			p = d_(e, h, f, m, r, t, p, c);
		}
	}
	J(e, 146);
}
function p_(e, t) {
	!t || !t["!merges"] || (J(e, 177, Jg(t["!merges"].length)), t["!merges"].forEach(function(t) {
		J(e, 176, qg(t));
	}), J(e, 178));
}
function m_(e, t) {
	!t || !t["!cols"] || (J(e, 390), t["!cols"].forEach(function(t, n) {
		t && J(e, 60, e_(n, t));
	}), J(e, 391));
}
function h_(e, t) {
	!t || !t["!ref"] || (J(e, 648), J(e, 649, o_(Xi(t["!ref"]))), J(e, 650));
}
function g_(e, t, n) {
	t["!links"].forEach(function(t) {
		t[1].Target && J(e, 494, Xg(t, _o(n, -1, t[1].Target.replace(/#[\s\S]*$/, ""), po.HLINK)));
	}), delete t["!links"];
}
function __(e, t, n, r) {
	if (t["!comments"].length > 0) {
		var i = _o(r, -1, "../drawings/vmlDrawing" + (n + 1) + ".vml", po.VML);
		J(e, 551, Ca("rId" + i)), t["!legacy"] = i;
	}
}
function v_(e, t, n, r) {
	if (t["!autofilter"]) {
		var i = t["!autofilter"], a = typeof i.ref == "string" ? i.ref : qi(i.ref);
		n.Workbook ||= { Sheets: [] }, n.Workbook.Names || (n.Workbook.Names = []);
		var o = n.Workbook.Names, s = Ki(a);
		s.s.r == s.e.r && (s.e.r = Ki(t["!ref"]).e.r, a = qi(s));
		for (var c = 0; c < o.length; ++c) {
			var l = o[c];
			if (l.Name == "_xlnm._FilterDatabase" && l.Sheet == r) {
				l.Ref = Yi(n.SheetNames[r]) + "!" + Ji(a);
				break;
			}
		}
		c == o.length && o.push({
			Name: "_xlnm._FilterDatabase",
			Sheet: r,
			Ref: Yi(n.SheetNames[r]) + "!" + Ji(a)
		}), J(e, 161, ka(Xi(a))), J(e, 162);
	}
}
function y_(e, t, n) {
	J(e, 133), J(e, 137, a_(t, n)), J(e, 138), J(e, 134);
}
function b_(e, t) {
	t["!protect"] && J(e, 535, s_(t["!protect"]));
}
function x_(e, t, n, r) {
	var i = Ai(), a = n.SheetNames[e], o = n.Sheets[a] || {}, s = a;
	try {
		n && n.Workbook && (s = n.Workbook.Sheets[e].CodeName || s);
	} catch {}
	var c = Xi(o["!ref"] || "A1");
	if (c.e.c > 16383 || c.e.r > 1048575) {
		if (t.WTF) throw Error("Range " + (o["!ref"] || "A1") + " exceeds format limit A1:XFD1048576");
		c.e.c = Math.min(c.e.c, 16383), c.e.r = Math.min(c.e.c, 1048575);
	}
	return o["!links"] = [], o["!comments"] = [], J(i, 129), (n.vbaraw || o["!outline"]) && J(i, 147, fg(s, o["!outline"])), J(i, 148, lg(c)), y_(i, o, n.Workbook), m_(i, o, e, t, n), f_(i, o, e, t, n), b_(i, o), v_(i, o, n, e), p_(i, o), g_(i, o, r), o["!margins"] && J(i, 476, r_(o["!margins"])), (!t || t.ignoreEC || t.ignoreEC == null) && h_(i, o), __(i, o, e, r), J(i, 130), i.end();
}
function S_(e) {
	var t = [], n = e.match(/^<c:numCache>/), r;
	(e.match(/<c:pt idx="(\d*)"[^<>\/]*><c:v>([^<])<\/c:v><\/c:pt>/gm) || []).forEach(function(e) {
		var r = e.match(/<c:pt idx="(\d*)"[^<>\/]*><c:v>([^<]*)<\/c:v><\/c:pt>/);
		r && (t[+r[1]] = n ? +r[2] : r[2]);
	});
	var i = dr((In(e, "c:formatCode") || ["", "General"])[1]);
	return (Nn(e, "<c:f>", "</c:f>") || []).forEach(function(e) {
		r = e.replace(/<[^<>]*>/g, "");
	}), [
		t,
		i,
		r
	];
}
function C_(e, t, n, r, i, a) {
	var o = a || { "!type": "chart" };
	if (!e) return a;
	var s = 0, c = 0, l = "A", u = {
		s: {
			r: 2e6,
			c: 2e6
		},
		e: {
			r: 0,
			c: 0
		}
	};
	return (Nn(e, "<c:numCache>", "</c:numCache>") || []).forEach(function(e) {
		var t = S_(e);
		u.s.r = u.s.c = 0, u.e.c = s, l = Bi(s), t[0].forEach(function(e, n) {
			o["!data"] ? (o["!data"][n] || (o["!data"][n] = []), o["!data"][n][s] = {
				t: "n",
				v: e,
				z: t[1]
			}) : o[l + Ii(n)] = {
				t: "n",
				v: e,
				z: t[1]
			}, c = n;
		}), u.e.r < c && (u.e.r = c), ++s;
	}), s > 0 && (o["!ref"] = qi(u)), o;
}
function w_(e, t, n, r, i) {
	if (!e) return e;
	r ||= { "!id": {} };
	var a = {
		"!type": "chart",
		"!drawel": null,
		"!rel": ""
	}, o, s = e.match(Fh);
	return s && Rh(s[0], a, i, n), (o = e.match(/drawing r:id="(.*?)"/)) && (a["!rel"] = o[1]), r["!id"][a["!rel"]] && (a["!drawel"] = r["!id"][a["!rel"]]), a;
}
function T_(e, t) {
	return e.l += 10, { name: aa(e, t - 10) };
}
function E_(e, t, n, r, i) {
	if (!e) return e;
	r ||= { "!id": {} };
	var a = {
		"!type": "chart",
		"!drawel": null,
		"!rel": ""
	}, o = [], s = !1;
	return ki(e, function(e, r, c) {
		switch (c) {
			case 550:
				a["!rel"] = e;
				break;
			case 651:
				i.Sheets[n] || (i.Sheets[n] = {}), e.name && (i.Sheets[n].CodeName = e.name);
				break;
			case 562:
			case 652:
			case 669:
			case 679:
			case 551:
			case 552:
			case 476:
			case 3072: break;
			case 35:
				s = !0;
				break;
			case 36:
				s = !1;
				break;
			case 37:
				o.push(c);
				break;
			case 38:
				o.pop();
				break;
			default: if (r.T > 0) o.push(c);
			else if (r.T < 0) o.pop();
			else if (!s || t.WTF) throw Error("Unexpected record 0x" + c.toString(16));
		}
	}, t), r["!id"][a["!rel"]] && (a["!drawel"] = r["!id"][a["!rel"]]), a;
}
var D_ = [
	[
		"allowRefreshQuery",
		!1,
		"bool"
	],
	[
		"autoCompressPictures",
		!0,
		"bool"
	],
	[
		"backupFile",
		!1,
		"bool"
	],
	[
		"checkCompatibility",
		!1,
		"bool"
	],
	["CodeName", ""],
	[
		"date1904",
		!1,
		"bool"
	],
	[
		"defaultThemeVersion",
		0,
		"int"
	],
	[
		"filterPrivacy",
		!1,
		"bool"
	],
	[
		"hidePivotFieldList",
		!1,
		"bool"
	],
	[
		"promptedSolutions",
		!1,
		"bool"
	],
	[
		"publishItems",
		!1,
		"bool"
	],
	[
		"refreshAllConnections",
		!1,
		"bool"
	],
	[
		"saveExternalLinkValues",
		!0,
		"bool"
	],
	[
		"showBorderUnselectedTables",
		!0,
		"bool"
	],
	[
		"showInkAnnotation",
		!0,
		"bool"
	],
	["showObjects", "all"],
	[
		"showPivotChartFilter",
		!1,
		"bool"
	],
	["updateLinks", "userSet"]
], O_ = [
	[
		"activeTab",
		0,
		"int"
	],
	[
		"autoFilterDateGrouping",
		!0,
		"bool"
	],
	[
		"firstSheet",
		0,
		"int"
	],
	[
		"minimized",
		!1,
		"bool"
	],
	[
		"showHorizontalScroll",
		!0,
		"bool"
	],
	[
		"showSheetTabs",
		!0,
		"bool"
	],
	[
		"showVerticalScroll",
		!0,
		"bool"
	],
	[
		"tabRatio",
		600,
		"int"
	],
	["visibility", "visible"]
], k_ = [], A_ = [
	["calcCompleted", "true"],
	["calcMode", "auto"],
	["calcOnSave", "true"],
	["concurrentCalc", "true"],
	["fullCalcOnLoad", "false"],
	["fullPrecision", "true"],
	["iterate", "false"],
	["iterateCount", "100"],
	["iterateDelta", "0.001"],
	["refMode", "A1"]
];
function j_(e, t) {
	for (var n = 0; n != e.length; ++n) for (var r = e[n], i = 0; i != t.length; ++i) {
		var a = t[i];
		if (r[a[0]] == null) r[a[0]] = a[1];
		else switch (a[2]) {
			case "bool":
				typeof r[a[0]] == "string" && (r[a[0]] = wr(r[a[0]]));
				break;
			case "int": typeof r[a[0]] == "string" && (r[a[0]] = parseInt(r[a[0]], 10));
		}
	}
}
function M_(e, t) {
	for (var n = 0; n != t.length; ++n) {
		var r = t[n];
		if (e[r[0]] == null) e[r[0]] = r[1];
		else switch (r[2]) {
			case "bool":
				typeof e[r[0]] == "string" && (e[r[0]] = wr(e[r[0]]));
				break;
			case "int": typeof e[r[0]] == "string" && (e[r[0]] = parseInt(e[r[0]], 10));
		}
	}
}
function N_(e) {
	M_(e.WBProps, D_), M_(e.CalcPr, A_), j_(e.WBView, O_), j_(e.Sheets, k_), bh.date1904 = wr(e.WBProps.date1904);
}
function P_(e) {
	return !e.Workbook || !e.Workbook.WBProps ? "false" : wr(e.Workbook.WBProps.date1904) ? "true" : "false";
}
var F_ = /*#__PURE__*/ ":][*?/\\".split("");
function I_(e, t) {
	try {
		if (e == "") throw Error("Sheet name cannot be blank");
		if (e.length > 31) throw Error("Sheet name cannot exceed 31 chars");
		if (e.charCodeAt(0) == 39 || e.charCodeAt(e.length - 1) == 39) throw Error("Sheet name cannot start or end with apostrophe (')");
		if (e.toLowerCase() == "history") throw Error("Sheet name cannot be 'History'");
		F_.forEach(function(t) {
			if (e.indexOf(t) != -1) throw Error("Sheet name cannot contain : \\ / ? * [ ]");
		});
	} catch (e) {
		if (t) return !1;
		throw e;
	}
	return !0;
}
function L_(e, t, n) {
	e.forEach(function(r, i) {
		I_(r);
		for (var a = 0; a < i; ++a) if (r == e[a]) throw Error("Duplicate Sheet Name: " + r);
		if (n) {
			var o = t && t[i] && t[i].CodeName || r;
			if (o.charCodeAt(0) == 95 && o.length > 22) throw Error("Bad Code Name: Worksheet" + o);
		}
	});
}
function R_(e) {
	if (!e || !e.SheetNames || !e.Sheets) throw Error("Invalid Workbook");
	if (!e.SheetNames.length) throw Error("Workbook is empty");
	var t = e.Workbook && e.Workbook.Sheets || [];
	L_(e.SheetNames, t, !!e.vbaraw);
	for (var n = 0; n < e.SheetNames.length; ++n) Dh(e.Sheets[e.SheetNames[n]], e.SheetNames[n], n);
	e.SheetNames.forEach(function(t, n) {
		var r = e.Sheets[t];
		if (!(!r || !r["!autofilter"])) {
			var i;
			e.Workbook ||= {}, e.Workbook.Names || (e.Workbook.Names = []), e.Workbook.Names.forEach(function(e) {
				e.Name == "_xlnm._FilterDatabase" && e.Sheet == n && (i = e);
			});
			var a = Yi(t) + "!" + Ji(r["!autofilter"].ref);
			i ? i.Ref = a : e.Workbook.Names.push({
				Name: "_xlnm._FilterDatabase",
				Sheet: n,
				Ref: a
			});
		}
	});
}
var z_ = /<\w+:workbook/;
function B_(e, t) {
	if (!e) throw Error("Could not find file");
	e = hr(e);
	var n = {
		AppVersion: {},
		WBProps: {},
		WBView: [],
		Sheets: [],
		CalcPr: {},
		Names: [],
		xmlns: ""
	}, r = !1, i = "xmlns", a = {}, o = 0;
	if (e.replace(rr, function(s, c) {
		var l = G(s);
		switch (sr(l[0])) {
			case "<?xml": break;
			case "<workbook":
				s.match(z_) && (i = "xmlns" + s.match(/<(\w+):/)[1]), n.xmlns = l[i];
				break;
			case "</workbook>": break;
			case "<fileVersion":
				delete l[0], n.AppVersion = l;
				break;
			case "<fileVersion/>":
			case "</fileVersion>": break;
			case "<fileSharing": break;
			case "<fileSharing/>": break;
			case "<workbookPr":
			case "<workbookPr/>":
				D_.forEach(function(e) {
					if (l[e[0]] != null) switch (e[2]) {
						case "bool":
							n.WBProps[e[0]] = wr(l[e[0]]);
							break;
						case "int":
							n.WBProps[e[0]] = parseInt(l[e[0]], 10);
							break;
						default: n.WBProps[e[0]] = l[e[0]];
					}
				}), l.codeName && (n.WBProps.CodeName = kr(l.codeName));
				break;
			case "</workbookPr>": break;
			case "<workbookProtection": break;
			case "<workbookProtection/>": break;
			case "<bookViews":
			case "<bookViews>":
			case "</bookViews>": break;
			case "<workbookView":
			case "<workbookView/>":
				delete l[0], n.WBView.push(l);
				break;
			case "</workbookView>": break;
			case "<sheets":
			case "<sheets>":
			case "</sheets>": break;
			case "<sheet":
				switch (l.state) {
					case "hidden":
						l.Hidden = 1;
						break;
					case "veryHidden":
						l.Hidden = 2;
						break;
					default: l.Hidden = 0;
				}
				delete l.state, l.name = dr(kr(l.name)), delete l[0], n.Sheets.push(l);
				break;
			case "</sheet>": break;
			case "<functionGroups":
			case "<functionGroups/>": break;
			case "<functionGroup": break;
			case "<externalReferences":
			case "</externalReferences>":
			case "<externalReferences>": break;
			case "<externalReference": break;
			case "<definedNames/>": break;
			case "<definedNames>":
			case "<definedNames":
				r = !0;
				break;
			case "</definedNames>":
				r = !1;
				break;
			case "<definedName":
				a = {}, a.Name = dr(kr(l.name)), l.comment && (a.Comment = l.comment), l.localSheetId && (a.Sheet = +l.localSheetId), wr(l.hidden || "0") && (a.Hidden = !0), o = c + s.length;
				break;
			case "</definedName>":
				a.Ref = dr(kr(e.slice(o, c))), n.Names.push(a);
				break;
			case "<definedName/>": break;
			case "<calcPr":
				delete l[0], n.CalcPr = l;
				break;
			case "<calcPr/>":
				delete l[0], n.CalcPr = l;
				break;
			case "</calcPr>": break;
			case "<oleSize": break;
			case "<customWorkbookViews>":
			case "</customWorkbookViews>":
			case "<customWorkbookViews": break;
			case "<customWorkbookView":
			case "</customWorkbookView>": break;
			case "<pivotCaches>":
			case "</pivotCaches>":
			case "<pivotCaches": break;
			case "<pivotCache": break;
			case "<smartTagPr":
			case "<smartTagPr/>": break;
			case "<smartTagTypes":
			case "<smartTagTypes>":
			case "</smartTagTypes>": break;
			case "<smartTagType": break;
			case "<webPublishing":
			case "<webPublishing/>": break;
			case "<fileRecoveryPr":
			case "<fileRecoveryPr/>": break;
			case "<webPublishObjects>":
			case "<webPublishObjects":
			case "</webPublishObjects>": break;
			case "<webPublishObject": break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>":
			case "<extLst/>": break;
			case "<ext":
				r = !0;
				break;
			case "</ext>":
				r = !1;
				break;
			case "<ArchID": break;
			case "<AlternateContent":
			case "<AlternateContent>":
				r = !0;
				break;
			case "</AlternateContent>":
				r = !1;
				break;
			case "<revisionPtr": break;
			default: if (!r && t.WTF) throw Error("unrecognized " + l[0] + " in workbook");
		}
		return s;
	}), Ur.indexOf(n.xmlns) === -1) throw Error("Unknown Namespace: " + n.xmlns);
	return N_(n), n;
}
function V_(e) {
	var t = [er];
	t[t.length] = K("workbook", null, {
		xmlns: Ur[0],
		"xmlns:r": Hr.r
	});
	var n = e.Workbook && (e.Workbook.Names || []).length > 0, r = { codeName: "ThisWorkbook" };
	e.Workbook && e.Workbook.WBProps && (D_.forEach(function(t) {
		e.Workbook.WBProps[t[0]] != null && e.Workbook.WBProps[t[0]] != t[1] && (r[t[0]] = e.Workbook.WBProps[t[0]]);
	}), e.Workbook.WBProps.CodeName && (r.codeName = e.Workbook.WBProps.CodeName, delete r.CodeName)), t[t.length] = K("workbookPr", null, r);
	var i = e.Workbook && e.Workbook.Sheets || [], a = 0;
	if (i && i[0] && i[0].Hidden) {
		for (t[t.length] = "<bookViews>", a = 0; a != e.SheetNames.length && !(!i[a] || !i[a].Hidden); ++a);
		a == e.SheetNames.length && (a = 0), t[t.length] = "<workbookView firstSheet=\"" + a + "\" activeTab=\"" + a + "\"/>", t[t.length] = "</bookViews>";
	}
	for (t[t.length] = "<sheets>", a = 0; a != e.SheetNames.length; ++a) {
		var o = { name: vr(e.SheetNames[a].slice(0, 31)) };
		if (o.sheetId = "" + (a + 1), o["r:id"] = "rId" + (a + 1), i[a]) switch (i[a].Hidden) {
			case 1:
				o.state = "hidden";
				break;
			case 2: o.state = "veryHidden";
		}
		t[t.length] = K("sheet", null, o);
	}
	return t[t.length] = "</sheets>", n && (t[t.length] = "<definedNames>", e.Workbook && e.Workbook.Names && e.Workbook.Names.forEach(function(e) {
		var n = { name: vr(e.Name) };
		e.Comment && (n.comment = e.Comment), e.Sheet != null && (n.localSheetId = "" + e.Sheet), e.Hidden && (n.hidden = "1"), e.Ref && (t[t.length] = K("definedName", _r(e.Ref), n));
	}), t[t.length] = "</definedNames>"), t.length > 2 && (t[t.length] = "</workbook>", t[1] = t[1].replace("/>", ">")), t.join("");
}
function H_(e, t) {
	var n = {};
	return n.Hidden = e.read_shift(4), n.iTabID = e.read_shift(4), n.strRelID = Sa(e, t - 8), n.name = aa(e), n;
}
function U_(e, t) {
	return t ||= q(127), t.write_shift(4, e.Hidden), t.write_shift(4, e.iTabID), Ca(e.strRelID, t), oa(e.name.slice(0, 31), t), t.length > t.l ? t.slice(0, t.l) : t;
}
function W_(e, t) {
	var n = {}, r = e.read_shift(4);
	n.defaultThemeVersion = e.read_shift(4);
	var i = t > 8 ? aa(e) : "";
	return i.length > 0 && (n.CodeName = i), n.autoCompressPictures = !!(r & 65536), n.backupFile = !!(r & 64), n.checkCompatibility = !!(r & 4096), n.date1904 = !!(r & 1), n.filterPrivacy = !!(r & 8), n.hidePivotFieldList = !!(r & 1024), n.promptedSolutions = !!(r & 16), n.publishItems = !!(r & 2048), n.refreshAllConnections = !!(r & 262144), n.saveExternalLinkValues = !!(r & 128), n.showBorderUnselectedTables = !!(r & 4), n.showInkAnnotation = !!(r & 32), n.showObjects = [
		"all",
		"placeholders",
		"none"
	][r >> 13 & 3], n.showPivotChartFilter = !!(r & 32768), n.updateLinks = [
		"userSet",
		"never",
		"always"
	][r >> 8 & 3], n;
}
function G_(e, t) {
	t ||= q(72);
	var n = 0;
	return e && (e.date1904 && (n |= 1), e.filterPrivacy && (n |= 8)), t.write_shift(4, n), t.write_shift(4, 0), va(e && e.CodeName || "ThisWorkbook", t), t.slice(0, t.l);
}
function K_(e, t) {
	var n = {};
	return e.read_shift(4), n.ArchID = e.read_shift(4), e.l += t - 8, n;
}
function q_(e, t, n) {
	var r = e.l + t, i = e.read_shift(4);
	e.l += 1;
	var a = e.read_shift(4), o = xa(e), s, c = "";
	try {
		s = zm(e, 0, n);
		try {
			c = ya(e);
		} catch {}
	} catch {
		console.error("Could not parse defined name " + o);
	}
	i & 32 && (o = "_xlnm." + o), e.l = r;
	var l = {
		Name: o,
		Ptg: s,
		Flags: i
	};
	return a < 268435455 && (l.Sheet = a), c && (l.Comment = c), l;
}
function J_(e, t) {
	var n = q(9), r = 0, i = e.Name;
	oo.indexOf(i) > -1 && (r |= 32, i = i.slice(6)), n.write_shift(4, r), n.write_shift(1, 0), n.write_shift(4, e.Sheet == null ? 4294967295 : e.Sheet);
	var a = [
		n,
		oa(i),
		Qm(e.Ref, t)
	];
	if (e.Comment) a.push(ba(e.Comment));
	else {
		var o = q(4);
		o.write_shift(4, 4294967295), a.push(o);
	}
	return H(a);
}
function Y_(e, t) {
	var n = {
		AppVersion: {},
		WBProps: {},
		WBView: [],
		Sheets: [],
		CalcPr: {},
		xmlns: ""
	}, r = [], i = !1;
	t ||= {}, t.biff = 12;
	var a = [], o = [[]];
	return o.SheetNames = [], o.XTI = [], $v[16] = {
		n: "BrtFRTArchID$",
		f: K_
	}, ki(e, function(e, s, c) {
		switch (c) {
			case 156:
				o.SheetNames.push(e.name), n.Sheets.push(e);
				break;
			case 153:
				n.WBProps = e;
				break;
			case 39:
				e.Sheet != null && (t.SID = e.Sheet), e.Ref = e.Ptg ? Dm(e.Ptg, null, null, o, t) : "#REF!", delete t.SID, delete e.Ptg, a.push(e);
				break;
			case 1036: break;
			case 357:
			case 358:
			case 355:
			case 667:
				o[0].length ? o.push([c, e]) : o[0] = [c, e], o[o.length - 1].XTI = [];
				break;
			case 362:
				o.length === 0 && (o[0] = [], o[0].XTI = []), o[o.length - 1].XTI = o[o.length - 1].XTI.concat(e), o.XTI = o.XTI.concat(e);
				break;
			case 361: break;
			case 2071:
			case 158:
			case 143:
			case 664:
			case 353: break;
			case 3072:
			case 3073:
			case 534:
			case 677:
			case 157:
			case 610:
			case 2050:
			case 155:
			case 548:
			case 676:
			case 128:
			case 665:
			case 2128:
			case 2125:
			case 549:
			case 2053:
			case 596:
			case 2076:
			case 2075:
			case 2082:
			case 397:
			case 154:
			case 1117:
			case 553:
			case 2091: break;
			case 35:
				r.push(c), i = !0;
				break;
			case 36:
				r.pop(), i = !1;
				break;
			case 37:
				r.push(c), i = !0;
				break;
			case 38:
				r.pop(), i = !1;
				break;
			case 16: break;
			default: if (!s.T && (!i || t.WTF && r[r.length - 1] != 37 && r[r.length - 1] != 35)) throw Error("Unexpected record 0x" + c.toString(16));
		}
	}, t), N_(n), n.Names = a, n.supbooks = o, n;
}
function X_(e, t) {
	J(e, 143);
	for (var n = 0; n != t.SheetNames.length; ++n) J(e, 156, U_({
		Hidden: t.Workbook && t.Workbook.Sheets && t.Workbook.Sheets[n] && t.Workbook.Sheets[n].Hidden || 0,
		iTabID: n + 1,
		strRelID: "rId" + (n + 1),
		name: t.SheetNames[n]
	}));
	J(e, 144);
}
function Z_(e, t) {
	t ||= q(127);
	for (var n = 0; n != 4; ++n) t.write_shift(4, 0);
	return oa("SheetJS", t), oa(ie.version, t), oa(ie.version, t), oa("7262", t), t.length > t.l ? t.slice(0, t.l) : t;
}
function Q_(e, t) {
	return t ||= q(29), t.write_shift(-4, 0), t.write_shift(-4, 460), t.write_shift(4, 28800), t.write_shift(4, 17600), t.write_shift(4, 500), t.write_shift(4, e), t.write_shift(4, e), t.write_shift(1, 120), t.length > t.l ? t.slice(0, t.l) : t;
}
function $_(e, t) {
	if (!(!t.Workbook || !t.Workbook.Sheets)) {
		for (var n = t.Workbook.Sheets, r = 0, i = -1, a = -1; r < n.length; ++r) !n[r] || !n[r].Hidden && i == -1 ? i = r : n[r].Hidden == 1 && a == -1 && (a = r);
		a > i || (J(e, 135), J(e, 158, Q_(i)), J(e, 136));
	}
}
function ev(e, t) {
	!t.Workbook || !t.Workbook.Names || t.Workbook.Names.forEach(function(n) {
		try {
			if (n.Flags & 14) return;
			J(e, 39, J_(n, t));
		} catch {
			console.error("Could not serialize defined name " + JSON.stringify(n));
		}
	});
}
function tv(e) {
	var t = e.SheetNames.length, n = q(12 * t + 28);
	n.write_shift(4, t + 2), n.write_shift(4, 0), n.write_shift(4, -2), n.write_shift(4, -2), n.write_shift(4, 0), n.write_shift(4, -1), n.write_shift(4, -1);
	for (var r = 0; r < t; ++r) n.write_shift(4, 0), n.write_shift(4, r), n.write_shift(4, r);
	return n;
}
function nv(e, t) {
	J(e, 353), J(e, 357), J(e, 362, tv(t, 0)), J(e, 354);
}
function rv(e, t) {
	var n = Ai();
	return J(n, 131), J(n, 128, Z_()), J(n, 153, G_(e.Workbook && e.Workbook.WBProps || null)), $_(n, e, t), X_(n, e, t), nv(n, e), (e.Workbook || {}).Names && ev(n, e), J(n, 132), n.end();
}
function iv(e, t, n) {
	return t.slice(-4) === ".bin" ? Y_(e, n) : B_(e, n);
}
function av(e, t, n, r, i, a, o, s) {
	return t.slice(-4) === ".bin" ? u_(e, r, n, i, a, o, s) : Ih(e, r, n, i, a, o, s);
}
function ov(e, t, n, r, i, a, o, s) {
	return t.slice(-4) === ".bin" ? E_(e, r, n, i, a, o, s) : w_(e, r, n, i, a, o, s);
}
function sv(e, t, n, r, i, a, o, s) {
	return t.slice(-4) === ".bin" ? Hf(e, r, n, i, a, o, s) : Uf(e, r, n, i, a, o, s);
}
function cv(e, t, n, r, i, a, o, s) {
	return t.slice(-4) === ".bin" ? Bf(e, r, n, i, a, o, s) : Vf(e, r, n, i, a, o, s);
}
function lv(e, t, n, r) {
	return t.slice(-4) === ".bin" ? Nd(e, n, r) : gd(e, n, r);
}
function uv(e, t, n) {
	return t.slice(-4) === ".bin" ? du(e, n) : su(e, n);
}
function dv(e, t, n) {
	return t.slice(-4) === ".bin" ? Pf(e, n) : wf(e, n);
}
function fv(e, t, n) {
	return t.slice(-4) === ".bin" ? _f(e, t, n) : hf(e, t, n);
}
function pv(e, t, n, r) {
	if (n.slice(-4) === ".bin") return vf(e, t, n, r);
}
function mv(e, t, n) {
	return t.slice(-4) === ".bin" ? df(e, t, n) : pf(e, t, n);
}
var hv = /\b((?:\w+:)?[\w]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g, gv = /\b((?:\w+:)?[\w]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
function _v(e, t) {
	var n = e.split(/\s+/), r = [];
	if (t || (r[0] = n[0]), n.length === 1) return r;
	var i = e.match(hv), a, o, s, c;
	if (i) for (c = 0; c != i.length; ++c) a = i[c].match(gv), (o = a[1].indexOf(":")) === -1 ? r[a[1]] = a[2].slice(1, a[2].length - 1) : (s = a[1].slice(0, 6) === "xmlns:" ? "xmlns" + a[1].slice(6) : a[1].slice(o + 1), r[s] = a[2].slice(1, a[2].length - 1));
	return r;
}
function vv(e) {
	var t = e.split(/\s+/), n = {};
	if (t.length === 1) return n;
	var r = e.match(hv), i, a, o, s;
	if (r) for (s = 0; s != r.length; ++s) i = r[s].match(gv), (a = i[1].indexOf(":")) === -1 ? n[i[1]] = i[2].slice(1, i[2].length - 1) : (o = i[1].slice(0, 6) === "xmlns:" ? "xmlns" + i[1].slice(6) : i[1].slice(a + 1), n[o] = i[2].slice(1, i[2].length - 1));
	return n;
}
var yv;
function bv(e, t, n) {
	var r = yv[e] || dr(e);
	return r === "General" ? ot(t) : Rt(r, t, { date1904: !!n });
}
function xv(e, t, n, r) {
	var i = r;
	switch ((n[0].match(/dt:dt="([\w.]+)"/) || ["", ""])[1]) {
		case "boolean":
			i = wr(r);
			break;
		case "i2":
		case "int":
			i = parseInt(r, 10);
			break;
		case "r4":
		case "float":
			i = parseFloat(r);
			break;
		case "date":
		case "dateTime.tz":
			i = gn(r);
			break;
		case "i8":
		case "string":
		case "fixed":
		case "uuid":
		case "bin.base64": break;
		default: throw Error("bad custprop:" + n[0]);
	}
	e[dr(t)] = i;
}
function Sv(e, t, n, r) {
	if (e.t !== "z") {
		if (!n || n.cellText !== !1) try {
			e.w = e.t === "e" ? e.w || io[e.v] : t === "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.v.toString(10) : at(e.v) : ot(e.v) : bv(t || "General", e.v, r);
		} catch (e) {
			if (n.WTF) throw e;
		}
		try {
			var i = yv[t] || t || "General";
			if (n.cellNF && (e.z = i), n.cellDates && e.t == "n" && Nt(i)) {
				var a = et(e.v + (r ? 1462 : 0));
				a && (e.t = "d", e.v = new Date(Date.UTC(a.y, a.m - 1, a.d, a.H, a.M, a.S, a.u)));
			}
		} catch (e) {
			if (n.WTF) throw e;
		}
	}
}
function Cv(e, t, n) {
	if (n.cellStyles && t.Interior) {
		var r = t.Interior;
		r.Pattern && (r.patternType = od[r.Pattern] || r.Pattern);
	}
	e[t.ID] = t;
}
function wv(e, t, n, r, i, a, o, s, c, l, u) {
	var d = "General", f = r.StyleID, p = {};
	l ||= {};
	var m = [], h = 0;
	for (f === void 0 && s && (f = s.StyleID), f === void 0 && o && (f = o.StyleID); a[f] !== void 0;) {
		var g = a[f];
		if (g.nf && (d = g.nf), g.Interior && m.push(g.Interior), !g.Parent) break;
		f = g.Parent;
	}
	switch (n.Type) {
		case "Boolean":
			r.t = "b", r.v = wr(e);
			break;
		case "String":
			r.t = "s", r.r = Sr(dr(e)), r.v = e.indexOf("<") > -1 ? dr(t || e).replace(/<[^<>]*>/g, "") : r.r;
			break;
		case "DateTime": e.slice(-1) != "Z" && (e += "Z"), r.v = un(gn(e, u), u), r.v !== r.v && (r.v = dr(e)), (!d || d == "General") && (d = "yyyy-mm-dd");
		case "Number":
			r.v === void 0 && (r.v = +e), r.t ||= "n";
			break;
		case "Error":
			r.t = "e", r.v = ao[e], l.cellText !== !1 && (r.w = e);
			break;
		default: e == "" && t == "" ? r.t = "z" : (r.t = "s", r.v = Sr(t || e));
	}
	if (Sv(r, d, l, u), l.cellFormula !== !1) {
		if (r.Formula) {
			var _ = dr(r.Formula);
			_.charCodeAt(0) == 61 && (_ = _.slice(1)), r.f = Wf(_, i), delete r.Formula, r.ArrayRange == "RC" ? r.F = Wf("RC:RC", i) : r.ArrayRange && (r.F = Wf(r.ArrayRange, i), c.push([Xi(r.F), r.F]));
		} else for (h = 0; h < c.length; ++h) i.r >= c[h][0].s.r && i.r <= c[h][0].e.r && i.c >= c[h][0].s.c && i.c <= c[h][0].e.c && (r.F = c[h][1]);
	}
	l.cellStyles && (m.forEach(function(e) {
		!p.patternType && e.patternType && (p.patternType = e.patternType);
	}), r.s = p), r.StyleID !== void 0 && (r.ixfe = r.StyleID);
}
function Tv(e) {
	return oo.indexOf("_xlnm." + e) > -1 ? "_xlnm." + e : e;
}
function Ev(e) {
	e.t = e.v || "", e.t = e.t.replace(/\r\n/g, "\n").replace(/\r/g, "\n"), e.v = e.w = e.ixfe = void 0;
}
function Dv(e, t) {
	var n = t || {};
	Vt();
	var r = he(Br(e));
	(n.type == "binary" || n.type == "array" || n.type == "base64") && (r = z === void 0 ? kr(r) : z.utils.decode(65001, de(r)));
	var i = r.slice(0, 1024).toLowerCase(), a = !1;
	if (i = i.replace(/".*?"/g, ""), (i.indexOf(">") & 1023) > Math.min(i.indexOf(",") & 1023, i.indexOf(";") & 1023)) {
		var o = vn(n);
		return o.type = "string", Xl.to_workbook(r, o);
	}
	if (i.indexOf("<?xml") == -1 && [
		"html",
		"table",
		"head",
		"meta",
		"script",
		"style",
		"div"
	].forEach(function(e) {
		i.indexOf("<" + e) >= 0 && (a = !0);
	}), a) return Dy(r, n);
	yv = {
		"General Number": "General",
		"General Date": U[22],
		"Long Date": "dddd, mmmm dd, yyyy",
		"Medium Date": U[15],
		"Short Date": U[14],
		"Long Time": U[19],
		"Medium Time": U[18],
		"Short Time": U[20],
		Currency: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
		Fixed: U[2],
		Standard: U[4],
		Percent: U[10],
		Scientific: U[11],
		"Yes/No": "\"Yes\";\"Yes\";\"No\";@",
		"True/False": "\"True\";\"True\";\"False\";@",
		"On/Off": "\"Yes\";\"Yes\";\"No\";@"
	};
	var s, c = [], l;
	ye != null && n.dense == null && (n.dense = ye);
	var u = {}, d = [], f = {}, p = "";
	n.dense && (f["!data"] = []);
	var m = {}, h = {}, g = _v("<Data ss:Type=\"String\">"), _ = 0, v = 0, y = 0, b = {
		s: {
			r: 2e6,
			c: 2e6
		},
		e: {
			r: 0,
			c: 0
		}
	}, x = {}, S = {}, C = "", w = 0, T = [], E = {}, D = {}, O = 0, k = [], A = [], j = {}, ee = [], M, te = !1, ne = [], N = [], re = {}, P = 0, F = 0, I = {
		Sheets: [],
		WBProps: { date1904: !1 }
	}, L = {};
	Vr.lastIndex = 0, r = Pn(r, "<!--", "-->");
	for (var ie = ""; s = Vr.exec(r);) switch (s[3] = (ie = s[3]).toLowerCase()) {
		case "data":
			if (ie == "data") {
				if (s[1] === "/") {
					if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
				} else s[0].charAt(s[0].length - 2) !== "/" && c.push([s[3], !0]);
				break;
			}
			if (c[c.length - 1][1]) break;
			s[1] === "/" ? wv(r.slice(_, s.index), C, g, c[c.length - 1][0] == "comment" ? j : m, {
				c: v,
				r: y
			}, x, ee[v], h, ne, n, I.WBProps.date1904) : (C = "", g = _v(s[0]), _ = s.index + s[0].length);
			break;
		case "cell":
			if (s[1] === "/") {
				if (A.length > 0 && (m.c = A), (!n.sheetRows || n.sheetRows > y) && m.v !== void 0 && (n.dense ? (f["!data"][y] || (f["!data"][y] = []), f["!data"][y][v] = m) : f[Bi(v) + Ii(y)] = m), m.HRef && (m.l = { Target: dr(m.HRef) }, m.HRefScreenTip && (m.l.Tooltip = m.HRefScreenTip), delete m.HRef, delete m.HRefScreenTip), (m.MergeAcross || m.MergeDown) && (P = v + (parseInt(m.MergeAcross, 10) | 0), F = y + (parseInt(m.MergeDown, 10) | 0), (P > v || F > y) && T.push({
					s: {
						c: v,
						r: y
					},
					e: {
						c: P,
						r: F
					}
				})), !n.sheetStubs) m.MergeAcross ? v = P + 1 : ++v;
				else if (m.MergeAcross || m.MergeDown) {
					for (var R = v; R <= P; ++R) for (var ae = y; ae <= F; ++ae) (R > v || ae > y) && (n.dense ? (f["!data"][ae] || (f["!data"][ae] = []), f["!data"][ae][R] = { t: "z" }) : f[Bi(R) + Ii(ae)] = { t: "z" });
					v = P + 1;
				} else ++v;
			} else m = vv(s[0]), m.Index && (v = m.Index - 1), v < b.s.c && (b.s.c = v), v > b.e.c && (b.e.c = v), s[0].slice(-2) === "/>" && ++v, A = [];
			break;
		case "row":
			s[1] === "/" || s[0].slice(-2) === "/>" ? (y < b.s.r && (b.s.r = y), y > b.e.r && (b.e.r = y), s[0].slice(-2) === "/>" && (h = _v(s[0]), h.Index && (y = h.Index - 1)), v = 0, ++y) : (h = _v(s[0]), h.Index && (y = h.Index - 1), re = {}, (h.AutoFitHeight == "0" || h.Height) && (re.hpx = parseInt(h.Height, 10), re.hpt = id(re.hpx), N[y] = re), h.Hidden == "1" && (re.hidden = !0, N[y] = re));
			break;
		case "worksheet":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
				d.push(p), b.s.r <= b.e.r && b.s.c <= b.e.c && (f["!ref"] = qi(b), n.sheetRows && n.sheetRows <= b.e.r && (f["!fullref"] = f["!ref"], b.e.r = n.sheetRows - 1, f["!ref"] = qi(b))), T.length && (f["!merges"] = T), ee.length > 0 && (f["!cols"] = ee), N.length > 0 && (f["!rows"] = N), u[p] = f;
			} else b = {
				s: {
					r: 2e6,
					c: 2e6
				},
				e: {
					r: 0,
					c: 0
				}
			}, y = v = 0, c.push([s[3], !1]), l = _v(s[0]), p = dr(l.Name), f = {}, n.dense && (f["!data"] = []), T = [], ne = [], N = [], L = {
				name: p,
				Hidden: 0
			}, I.Sheets.push(L);
			break;
		case "table":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else if (s[0].slice(-2) == "/>") break;
			else c.push([s[3], !1]), ee = [], te = !1;
			break;
		case "style":
			s[1] === "/" ? Cv(x, S, n) : S = _v(s[0]);
			break;
		case "numberformat":
			S.nf = dr(_v(s[0]).Format || "General"), yv[S.nf] && (S.nf = yv[S.nf]);
			for (var oe = 0; oe != 392 && U[oe] != S.nf; ++oe);
			if (oe == 392) {
				for (oe = 57; oe != 392; ++oe) if (U[oe] == null) {
					Jt(S.nf, oe);
					break;
				}
			}
			break;
		case "column":
			if (c[c.length - 1][0] !== "table" || s[1] === "/") break;
			if (M = _v(s[0]), M.Hidden && (M.hidden = !0, delete M.Hidden), M.Width && (M.wpx = parseInt(M.Width, 10)), !te && M.wpx > 10) {
				te = !0, Xu = qu;
				for (var se = 0; se < ee.length; ++se) ee[se] && nd(ee[se]);
			}
			te && nd(M), ee[M.Index - 1 || ee.length] = M;
			for (var ce = 0; ce < +M.Span; ++ce) ee[ee.length] = vn(M);
			break;
		case "namedrange":
			if (s[1] === "/") break;
			I.Names ||= [];
			var B = G(s[0]), le = {
				Name: Tv(B.Name),
				Ref: Wf(B.RefersTo.slice(1), {
					r: 0,
					c: 0
				})
			};
			I.Sheets.length > 0 && (le.Sheet = I.Sheets.length - 1), I.Names.push(le);
			break;
		case "namedcell": break;
		case "b": break;
		case "i": break;
		case "u": break;
		case "s": break;
		case "em": break;
		case "h2": break;
		case "h3": break;
		case "sub": break;
		case "sup": break;
		case "span": break;
		case "alignment": break;
		case "borders": break;
		case "border": break;
		case "font":
			if (s[0].slice(-2) === "/>") break;
			s[1] === "/" ? C += r.slice(w, s.index) : w = s.index + s[0].length;
			break;
		case "interior":
			if (!n.cellStyles) break;
			S.Interior = _v(s[0]);
			break;
		case "protection": break;
		case "author":
		case "title":
		case "description":
		case "created":
		case "keywords":
		case "subject":
		case "category":
		case "company":
		case "lastauthor":
		case "lastsaved":
		case "lastprinted":
		case "version":
		case "revision":
		case "totaltime":
		case "hyperlinkbase":
		case "manager":
		case "contentstatus":
		case "identifier":
		case "language":
		case "appname":
			if (s[0].slice(-2) === "/>") break;
			s[1] === "/" ? zo(E, ie, r.slice(O, s.index)) : O = s.index + s[0].length;
			break;
		case "paragraphs": break;
		case "styles":
		case "workbook":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else c.push([s[3], !1]);
			break;
		case "comment":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
				Ev(j), A.push(j);
			} else c.push([s[3], !1]), l = _v(s[0]), wr(l.ShowAlways || "0") || (A.hidden = !0), j = { a: l.Author };
			break;
		case "autofilter":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else if (s[0].charAt(s[0].length - 2) !== "/") {
				var ue = _v(s[0]);
				f["!autofilter"] = { ref: Wf(ue.Range).replace(/\$/g, "") }, c.push([s[3], !0]);
			}
			break;
		case "name": break;
		case "datavalidation":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else s[0].charAt(s[0].length - 2) !== "/" && c.push([s[3], !0]);
			break;
		case "pixelsperinch": break;
		case "componentoptions":
		case "documentproperties":
		case "customdocumentproperties":
		case "officedocumentsettings":
		case "pivottable":
		case "pivotcache":
		case "names":
		case "mapinfo":
		case "pagebreaks":
		case "querytable":
		case "sorting":
		case "schema":
		case "conditionalformatting":
		case "smarttagtype":
		case "smarttags":
		case "excelworkbook":
		case "workbookoptions":
		case "worksheetoptions":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else s[0].charAt(s[0].length - 2) !== "/" && c.push([s[3], !0]);
			break;
		case "null": break;
		default:
			if (c.length == 0 && s[3] == "document" || c.length == 0 && s[3] == "uof") return Wy(r, n);
			var fe = !0;
			switch (c[c.length - 1][0]) {
				case "officedocumentsettings":
					switch (s[3]) {
						case "allowpng": break;
						case "removepersonalinformation": break;
						case "downloadcomponents": break;
						case "locationofcomponents": break;
						case "colors": break;
						case "color": break;
						case "index": break;
						case "rgb": break;
						case "targetscreensize": break;
						case "readonlyrecommended": break;
						default: fe = !1;
					}
					break;
				case "componentoptions":
					switch (s[3]) {
						case "toolbar": break;
						case "hideofficelogo": break;
						case "spreadsheetautofit": break;
						case "label": break;
						case "caption": break;
						case "maxheight": break;
						case "maxwidth": break;
						case "nextsheetnumber": break;
						default: fe = !1;
					}
					break;
				case "excelworkbook":
					switch (s[3]) {
						case "date1904":
							I.WBProps.date1904 = !0;
							break;
						case "hidehorizontalscrollbar": break;
						case "hideverticalscrollbar": break;
						case "hideworkbooktabs": break;
						case "windowheight": break;
						case "windowwidth": break;
						case "windowtopx": break;
						case "windowtopy": break;
						case "tabratio": break;
						case "protectstructure": break;
						case "protectwindow": break;
						case "protectwindows": break;
						case "activesheet": break;
						case "displayinknotes": break;
						case "firstvisiblesheet": break;
						case "supbook": break;
						case "sheetname": break;
						case "sheetindex": break;
						case "sheetindexfirst": break;
						case "sheetindexlast": break;
						case "dll": break;
						case "acceptlabelsinformulas": break;
						case "donotsavelinkvalues": break;
						case "iteration": break;
						case "maxiterations": break;
						case "maxchange": break;
						case "path": break;
						case "xct": break;
						case "count": break;
						case "selectedsheets": break;
						case "calculation": break;
						case "uncalced": break;
						case "startupprompt": break;
						case "crn": break;
						case "externname": break;
						case "formula": break;
						case "colfirst": break;
						case "collast": break;
						case "wantadvise": break;
						case "boolean": break;
						case "error": break;
						case "text": break;
						case "ole": break;
						case "noautorecover": break;
						case "publishobjects": break;
						case "donotcalculatebeforesave": break;
						case "number": break;
						case "refmoder1c1": break;
						case "embedsavesmarttags": break;
						default: fe = !1;
					}
					break;
				case "workbookoptions":
					switch (s[3]) {
						case "owcversion": break;
						case "height": break;
						case "width": break;
						default: fe = !1;
					}
					break;
				case "worksheetoptions":
					switch (s[3]) {
						case "visible":
							if (s[0].slice(-2) !== "/>") {
								if (s[1] === "/") switch (r.slice(O, s.index)) {
									case "SheetHidden":
										L.Hidden = 1;
										break;
									case "SheetVeryHidden": L.Hidden = 2;
								}
								else O = s.index + s[0].length;
							}
							break;
						case "header":
							f["!margins"] || wh(f["!margins"] = {}, "xlml"), isNaN(+G(s[0]).Margin) || (f["!margins"].header = +G(s[0]).Margin);
							break;
						case "footer":
							f["!margins"] || wh(f["!margins"] = {}, "xlml"), isNaN(+G(s[0]).Margin) || (f["!margins"].footer = +G(s[0]).Margin);
							break;
						case "pagemargins":
							var pe = G(s[0]);
							f["!margins"] || wh(f["!margins"] = {}, "xlml"), isNaN(+pe.Top) || (f["!margins"].top = +pe.Top), isNaN(+pe.Left) || (f["!margins"].left = +pe.Left), isNaN(+pe.Right) || (f["!margins"].right = +pe.Right), isNaN(+pe.Bottom) || (f["!margins"].bottom = +pe.Bottom);
							break;
						case "displayrighttoleft":
							I.Views ||= [], I.Views[0] || (I.Views[0] = {}), I.Views[0].RTL = !0;
							break;
						case "freezepanes": break;
						case "frozennosplit": break;
						case "splithorizontal":
						case "splitvertical": break;
						case "donotdisplaygridlines": break;
						case "activerow": break;
						case "activecol": break;
						case "toprowbottompane": break;
						case "leftcolumnrightpane": break;
						case "unsynced": break;
						case "print": break;
						case "printerrors": break;
						case "panes": break;
						case "scale": break;
						case "pane": break;
						case "number": break;
						case "layout": break;
						case "pagesetup": break;
						case "selected": break;
						case "protectobjects": break;
						case "enableselection": break;
						case "protectscenarios": break;
						case "validprinterinfo": break;
						case "horizontalresolution": break;
						case "verticalresolution": break;
						case "numberofcopies": break;
						case "activepane": break;
						case "toprowvisible": break;
						case "leftcolumnvisible": break;
						case "fittopage": break;
						case "rangeselection": break;
						case "papersizeindex": break;
						case "pagelayoutzoom": break;
						case "pagebreakzoom": break;
						case "filteron": break;
						case "fitwidth": break;
						case "fitheight": break;
						case "commentslayout": break;
						case "zoom": break;
						case "lefttoright": break;
						case "gridlines": break;
						case "allowsort": break;
						case "allowfilter": break;
						case "allowinsertrows": break;
						case "allowdeleterows": break;
						case "allowinsertcols": break;
						case "allowdeletecols": break;
						case "allowinserthyperlinks": break;
						case "allowformatcells": break;
						case "allowsizecols": break;
						case "allowsizerows": break;
						case "nosummaryrowsbelowdetail":
							f["!outline"] || (f["!outline"] = {}), f["!outline"].above = !0;
							break;
						case "tabcolorindex": break;
						case "donotdisplayheadings": break;
						case "showpagelayoutzoom": break;
						case "nosummarycolumnsrightdetail":
							f["!outline"] || (f["!outline"] = {}), f["!outline"].left = !0;
							break;
						case "blackandwhite": break;
						case "donotdisplayzeros": break;
						case "displaypagebreak": break;
						case "rowcolheadings": break;
						case "donotdisplayoutline": break;
						case "noorientation": break;
						case "allowusepivottables": break;
						case "zeroheight": break;
						case "viewablerange": break;
						case "selection": break;
						case "protectcontents": break;
						default: fe = !1;
					}
					break;
				case "pivottable":
				case "pivotcache":
					switch (s[3]) {
						case "immediateitemsondrop": break;
						case "showpagemultipleitemlabel": break;
						case "compactrowindent": break;
						case "location": break;
						case "pivotfield": break;
						case "orientation": break;
						case "layoutform": break;
						case "layoutsubtotallocation": break;
						case "layoutcompactrow": break;
						case "position": break;
						case "pivotitem": break;
						case "datatype": break;
						case "datafield": break;
						case "sourcename": break;
						case "parentfield": break;
						case "ptlineitems": break;
						case "ptlineitem": break;
						case "countofsameitems": break;
						case "item": break;
						case "itemtype": break;
						case "ptsource": break;
						case "cacheindex": break;
						case "consolidationreference": break;
						case "filename": break;
						case "reference": break;
						case "nocolumngrand": break;
						case "norowgrand": break;
						case "blanklineafteritems": break;
						case "hidden": break;
						case "subtotal": break;
						case "basefield": break;
						case "mapchilditems": break;
						case "function": break;
						case "refreshonfileopen": break;
						case "printsettitles": break;
						case "mergelabels": break;
						case "defaultversion": break;
						case "refreshname": break;
						case "refreshdate": break;
						case "refreshdatecopy": break;
						case "versionlastrefresh": break;
						case "versionlastupdate": break;
						case "versionupdateablemin": break;
						case "versionrefreshablemin": break;
						case "calculation": break;
						default: fe = !1;
					}
					break;
				case "pagebreaks":
					switch (s[3]) {
						case "colbreaks": break;
						case "colbreak": break;
						case "rowbreaks": break;
						case "rowbreak": break;
						case "colstart": break;
						case "colend": break;
						case "rowend": break;
						default: fe = !1;
					}
					break;
				case "autofilter":
					switch (s[3]) {
						case "autofiltercolumn": break;
						case "autofiltercondition": break;
						case "autofilterand": break;
						case "autofilteror": break;
						default: fe = !1;
					}
					break;
				case "querytable":
					switch (s[3]) {
						case "id": break;
						case "autoformatfont": break;
						case "autoformatpattern": break;
						case "querysource": break;
						case "querytype": break;
						case "enableredirections": break;
						case "refreshedinxl9": break;
						case "urlstring": break;
						case "htmltables": break;
						case "connection": break;
						case "commandtext": break;
						case "refreshinfo": break;
						case "notitles": break;
						case "nextid": break;
						case "columninfo": break;
						case "overwritecells": break;
						case "donotpromptforfile": break;
						case "textwizardsettings": break;
						case "source": break;
						case "number": break;
						case "decimal": break;
						case "thousandseparator": break;
						case "trailingminusnumbers": break;
						case "formatsettings": break;
						case "fieldtype": break;
						case "delimiters": break;
						case "tab": break;
						case "comma": break;
						case "autoformatname": break;
						case "versionlastedit": break;
						case "versionlastrefresh": break;
						default: fe = !1;
					}
					break;
				case "datavalidation":
					switch (s[3]) {
						case "range": break;
						case "type": break;
						case "min": break;
						case "max": break;
						case "sort": break;
						case "descending": break;
						case "order": break;
						case "casesensitive": break;
						case "value": break;
						case "errorstyle": break;
						case "errormessage": break;
						case "errortitle": break;
						case "inputmessage": break;
						case "inputtitle": break;
						case "combohide": break;
						case "inputhide": break;
						case "condition": break;
						case "qualifier": break;
						case "useblank": break;
						case "value1": break;
						case "value2": break;
						case "format": break;
						case "cellrangelist": break;
						default: fe = !1;
					}
					break;
				case "sorting":
				case "conditionalformatting":
					switch (s[3]) {
						case "range": break;
						case "type": break;
						case "min": break;
						case "max": break;
						case "sort": break;
						case "descending": break;
						case "order": break;
						case "casesensitive": break;
						case "value": break;
						case "errorstyle": break;
						case "errormessage": break;
						case "errortitle": break;
						case "cellrangelist": break;
						case "inputmessage": break;
						case "inputtitle": break;
						case "combohide": break;
						case "inputhide": break;
						case "condition": break;
						case "qualifier": break;
						case "useblank": break;
						case "value1": break;
						case "value2": break;
						case "format": break;
						default: fe = !1;
					}
					break;
				case "mapinfo":
				case "schema":
				case "data":
					switch (s[3]) {
						case "map": break;
						case "entry": break;
						case "range": break;
						case "xpath": break;
						case "field": break;
						case "xsdtype": break;
						case "filteron": break;
						case "aggregate": break;
						case "elementtype": break;
						case "attributetype": break;
						case "schema":
						case "element":
						case "complextype":
						case "datatype":
						case "all":
						case "attribute":
						case "extends": break;
						case "row": break;
						default: fe = !1;
					}
					break;
				case "smarttags": break;
				default: fe = !1;
			}
			if (fe || s[3].match(/!\[CDATA/)) break;
			if (!c[c.length - 1][1]) throw "Unrecognized tag: " + s[3] + "|" + c.join("|");
			if (c[c.length - 1][0] === "customdocumentproperties") {
				if (s[0].slice(-2) === "/>") break;
				s[1] === "/" ? xv(D, ie, k, r.slice(O, s.index)) : (k = s, O = s.index + s[0].length);
				break;
			}
			if (n.WTF) throw "Unrecognized tag: " + s[3] + "|" + c.join("|");
	}
	var me = {};
	return !n.bookSheets && !n.bookProps && (me.Sheets = u), me.SheetNames = d, me.Workbook = I, me.SSF = vn(U), me.Props = E, me.Custprops = D, me.bookType = "xlml", me;
}
function Ov(e, t) {
	switch (nx(t ||= {}), t.type || "base64") {
		case "base64": return Dv(Te(e), t);
		case "binary":
		case "buffer":
		case "file": return Dv(e, t);
		case "array": return Dv(Me(e), t);
	}
}
function kv(e, t) {
	var n = [];
	return e.Props && n.push(Bo(e.Props, t)), e.Custprops && n.push(Vo(e.Props, e.Custprops, t)), n.join("");
}
function Av(e) {
	return (((e || {}).Workbook || {}).WBProps || {}).date1904 ? "<ExcelWorkbook xmlns=\"urn:schemas-microsoft-com:office:excel\"><Date1904/></ExcelWorkbook>" : "";
}
function jv(e, t) {
	var n = ["<Style ss:ID=\"Default\" ss:Name=\"Normal\"><NumberFormat/></Style>"];
	return t.cellXfs.forEach(function(e, t) {
		var r = [];
		r.push(K("NumberFormat", null, { "ss:Format": mr(U[e.numFmtId]) }));
		var i = { "ss:ID": "s" + (21 + t) };
		n.push(K("Style", r.join(""), i));
	}), K("Styles", n.join(""));
}
function Mv(e) {
	return K("NamedRange", null, {
		"ss:Name": e.Name.slice(0, 6) == "_xlnm." ? e.Name.slice(6) : e.Name,
		"ss:RefersTo": "=" + Kf(e.Ref, {
			r: 0,
			c: 0
		})
	});
}
function Nv(e) {
	if (!((e || {}).Workbook || {}).Names) return "";
	for (var t = e.Workbook.Names, n = [], r = 0; r < t.length; ++r) {
		var i = t[r];
		i.Sheet ?? (i.Name.match(/^_xlfn\./) || n.push(Mv(i)));
	}
	return K("Names", n.join(""));
}
function Pv(e, t, n, r) {
	if (!e || !((r || {}).Workbook || {}).Names) return "";
	for (var i = r.Workbook.Names, a = [], o = 0; o < i.length; ++o) {
		var s = i[o];
		s.Sheet == n && (s.Name.match(/^_xlfn\./) || a.push(Mv(s)));
	}
	return a.join("");
}
function Fv(e, t, n, r) {
	if (!e) return "";
	var i = [];
	if (e["!margins"] && (i.push("<PageSetup>"), e["!margins"].header && i.push(K("Header", null, { "x:Margin": e["!margins"].header })), e["!margins"].footer && i.push(K("Footer", null, { "x:Margin": e["!margins"].footer })), i.push(K("PageMargins", null, {
		"x:Bottom": e["!margins"].bottom || "0.75",
		"x:Left": e["!margins"].left || "0.7",
		"x:Right": e["!margins"].right || "0.7",
		"x:Top": e["!margins"].top || "0.75"
	})), i.push("</PageSetup>")), r && r.Workbook && r.Workbook.Sheets && r.Workbook.Sheets[n]) {
		if (r.Workbook.Sheets[n].Hidden) i.push(K("Visible", r.Workbook.Sheets[n].Hidden == 1 ? "SheetHidden" : "SheetVeryHidden", {}));
		else {
			for (var a = 0; a < n && !(r.Workbook.Sheets[a] && !r.Workbook.Sheets[a].Hidden); ++a);
			a == n && i.push("<Selected/>");
		}
	}
	return ((((r || {}).Workbook || {}).Views || [])[0] || {}).RTL && i.push("<DisplayRightToLeft/>"), e["!protect"] && (i.push(Ir("ProtectContents", "True")), e["!protect"].objects && i.push(Ir("ProtectObjects", "True")), e["!protect"].scenarios && i.push(Ir("ProtectScenarios", "True")), e["!protect"].selectLockedCells != null && !e["!protect"].selectLockedCells ? i.push(Ir("EnableSelection", "NoSelection")) : e["!protect"].selectUnlockedCells != null && !e["!protect"].selectUnlockedCells && i.push(Ir("EnableSelection", "UnlockedCells")), [
		["formatCells", "AllowFormatCells"],
		["formatColumns", "AllowSizeCols"],
		["formatRows", "AllowSizeRows"],
		["insertColumns", "AllowInsertCols"],
		["insertRows", "AllowInsertRows"],
		["insertHyperlinks", "AllowInsertHyperlinks"],
		["deleteColumns", "AllowDeleteCols"],
		["deleteRows", "AllowDeleteRows"],
		["sort", "AllowSort"],
		["autoFilter", "AllowFilter"],
		["pivotTables", "AllowUsePivotTables"]
	].forEach(function(t) {
		e["!protect"][t[0]] && i.push("<" + t[1] + "/>");
	})), i.length == 0 ? "" : K("WorksheetOptions", i.join(""), { xmlns: Wr.x });
}
function Iv(e) {
	return e.map(function(t) {
		var n = K("ss:Data", Cr(t.t || ""), { xmlns: "http://www.w3.org/TR/REC-html40" }), r = {};
		return t.a && (r["ss:Author"] = t.a), e.hidden || (r["ss:ShowAlways"] = "1"), K("Comment", n, r);
	}).join("");
}
function Lv(e, t, n, r, i, a, o) {
	if (!e || e.v == null && e.f == null) return "";
	var s = {};
	if (e.f && (s["ss:Formula"] = "=" + mr(Kf(e.f, o))), e.F && e.F.slice(0, t.length) == t) {
		var c = Wi(e.F.slice(t.length + 1));
		s["ss:ArrayRange"] = "RC:R" + (c.r == o.r ? "" : "[" + (c.r - o.r) + "]") + "C" + (c.c == o.c ? "" : "[" + (c.c - o.c) + "]");
	}
	if (e.l && e.l.Target && (s["ss:HRef"] = mr(e.l.Target), e.l.Tooltip && (s["x:HRefScreenTip"] = mr(e.l.Tooltip))), n["!merges"]) for (var l = n["!merges"], u = 0; u != l.length; ++u) l[u].s.c == o.c && l[u].s.r == o.r && (l[u].e.c > l[u].s.c && (s["ss:MergeAcross"] = l[u].e.c - l[u].s.c), l[u].e.r > l[u].s.r && (s["ss:MergeDown"] = l[u].e.r - l[u].s.r));
	var d = "", f = "";
	switch (e.t) {
		case "z":
			if (!r.sheetStubs) return "";
			break;
		case "n":
			isFinite(e.v) ? (d = "Number", f = String(e.v)) : (d = "Error", f = io[isNaN(e.v) ? 36 : 7]);
			break;
		case "b":
			d = "Boolean", f = e.v ? "1" : "0";
			break;
		case "e":
			d = "Error", f = io[e.v];
			break;
		case "d":
			d = "DateTime", f = new Date(e.v).toISOString(), e.z ??= e.z || U[14];
			break;
		case "s": d = "String", f = xr(e.v || "");
	}
	s["ss:StyleID"] = "s" + (21 + Th(r.cellXfs, e, r)), s["ss:Index"] = o.c + 1;
	var p = e.v == null ? "" : f, m = e.t == "z" ? "" : "<Data ss:Type=\"" + d + "\">" + p + "</Data>";
	return (e.c || []).length > 0 && (m += Iv(e.c)), K("Cell", m, s);
}
function Rv(e, t) {
	var n = "<Row ss:Index=\"" + (e + 1) + "\"";
	return t && (t.hpt && !t.hpx && (t.hpx = ad(t.hpt)), t.hpx && (n += " ss:AutoFitHeight=\"0\" ss:Height=\"" + t.hpx + "\""), t.hidden && (n += " ss:Hidden=\"1\"")), n + ">";
}
function zv(e, t, n, r) {
	if (!e["!ref"]) return "";
	var i = Xi(e["!ref"]), a = e["!merges"] || [], o = 0, s = [];
	e["!cols"] && e["!cols"].forEach(function(e, t) {
		nd(e);
		var n = !!e.width, r = Ch(t, e), i = { "ss:Index": t + 1 };
		n && (i["ss:Width"] = Zu(r.width)), e.hidden && (i["ss:Hidden"] = "1"), s.push(K("Column", null, i));
	});
	for (var c = e["!data"] != null, l = {
		r: 0,
		c: 0
	}, u = i.s.r; u <= i.e.r; ++u) {
		var d = [Rv(u, (e["!rows"] || [])[u])];
		l.r = u;
		for (var f = i.s.c; f <= i.e.c; ++f) {
			l.c = f;
			var p = !1;
			for (o = 0; o != a.length; ++o) if (!(a[o].s.c > f) && !(a[o].s.r > u) && !(a[o].e.c < f) && !(a[o].e.r < u)) {
				(a[o].s.c != f || a[o].s.r != u) && (p = !0);
				break;
			}
			if (!p) {
				var m = Bi(f) + Ii(u), h = c ? (e["!data"][u] || [])[f] : e[m];
				d.push(Lv(h, m, e, t, n, r, l));
			}
		}
		d.push("</Row>"), d.length > 2 && s.push(d.join(""));
	}
	return s.join("");
}
function Bv(e, t, n) {
	var r = [], i = n.SheetNames[e], a = n.Sheets[i], o = a ? Pv(a, t, e, n) : "";
	return o.length > 0 && r.push("<Names>" + o + "</Names>"), o = a ? zv(a, t, e, n) : "", o.length > 0 && r.push("<Table>" + o + "</Table>"), r.push(Fv(a, t, e, n)), a && a["!autofilter"] && r.push("<AutoFilter x:Range=\"" + Kf(Ji(a["!autofilter"].ref), {
		r: 0,
		c: 0
	}) + "\" xmlns=\"urn:schemas-microsoft-com:office:excel\"></AutoFilter>"), r.join("");
}
function Vv(e, t) {
	t ||= {}, e.SSF ||= vn(U), e.SSF && (Vt(), Bt(e.SSF), t.revssf = an(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF, t.cellXfs = [], Th(t.cellXfs, {}, { revssf: { General: 0 } }));
	var n = [];
	n.push(kv(e, t)), n.push(Av(e, t)), n.push(""), n.push(Nv(e, t));
	for (var r = 0; r < e.SheetNames.length; ++r) n.push(K("Worksheet", Bv(r, t, e), { "ss:Name": mr(e.SheetNames[r]) }));
	return n[2] = jv(e, t), er + K("Workbook", n.join(""), {
		xmlns: Wr.ss,
		"xmlns:o": Wr.o,
		"xmlns:x": Wr.x,
		"xmlns:ss": Wr.ss,
		"xmlns:dt": Wr.dt,
		"xmlns:html": Wr.html
	});
}
function Hv(e) {
	var t = {}, n = e.content;
	if (n.l = 28, t.AnsiUserType = n.read_shift(0, "lpstr-ansi"), t.AnsiClipboardFormat = La(n), n.length - n.l <= 4) return t;
	var r = n.read_shift(4);
	if (r == 0 || r > 40 || (n.l -= 4, t.Reserved1 = n.read_shift(0, "lpstr-ansi"), n.length - n.l <= 4) || (r = n.read_shift(4), r !== 1907505652) || (t.UnicodeClipboardFormat = Ra(n), r = n.read_shift(4), r == 0 || r > 40)) return t;
	n.l -= 4, t.Reserved2 = n.read_shift(0, "lpwstr");
}
var Uv = [
	60,
	1084,
	2066,
	2165,
	2175
];
function Wv(e, t, n, r, i) {
	var a = r, o = [], s = n.slice(n.l, n.l + a);
	if (i && i.enc && i.enc.insitu && s.length > 0) switch (e) {
		case 9:
		case 521:
		case 1033:
		case 2057:
		case 47:
		case 405:
		case 225:
		case 406:
		case 312:
		case 404:
		case 10: break;
		case 133: break;
		default: i.enc.insitu(s);
	}
	o.push(s), n.l += a;
	for (var c = gi(n, n.l), l = ey[c], u = 0; l != null && Uv.indexOf(c) > -1;) a = gi(n, n.l + 2), u = n.l + 4, c == 2066 ? u += 4 : (c == 2165 || c == 2175) && (u += 12), s = n.slice(u, n.l + 4 + a), o.push(s), n.l += 4 + a, l = ey[c = gi(n, n.l)];
	var d = H(o);
	Di(d, 0);
	var f = 0;
	d.lens = [];
	for (var p = 0; p < o.length; ++p) d.lens.push(f), f += o[p].length;
	if (d.length < r) throw "XLS Record 0x" + e.toString(16) + " Truncated: " + d.length + " < " + r;
	return t.f(d, d.length, i);
}
function Gv(e, t, n) {
	if (e.t !== "z" && e.XF) {
		var r = 0;
		try {
			r = e.z || e.XF.numFmtId || 0, t.cellNF && e.z == null && (e.z = U[r]);
		} catch (e) {
			if (t.WTF) throw e;
		}
		if (!t || t.cellText !== !1) try {
			e.w = e.t === "e" ? e.w || io[e.v] : r === 0 || r == "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.v.toString(10) : at(e.v) : ot(e.v) : Rt(r, e.v, {
				date1904: !!n,
				dateNF: t && t.dateNF
			});
		} catch (e) {
			if (t.WTF) throw e;
		}
		if (t.cellDates && r && e.t == "n" && Nt(U[r] || String(r))) {
			var i = et(e.v + (n ? 1462 : 0));
			i && (e.t = "d", e.v = new Date(Date.UTC(i.y, i.m - 1, i.d, i.H, i.M, i.S, i.u)));
		}
	}
}
function Kv(e, t, n) {
	return {
		v: e,
		ixfe: t,
		t: n
	};
}
function qv(e, t) {
	var n = { opts: {} }, r = {};
	ye != null && t.dense == null && (t.dense = ye);
	var i = {};
	t.dense && (i["!data"] = []);
	var a = {}, o = {}, s = null, c = [], l = "", u = {}, d, f = "", p, m, h, g, _ = {}, v = [], y, b, x = [], S = [], C = {
		Sheets: [],
		WBProps: { date1904: !1 },
		Views: [{}]
	}, w = {}, T = !1, E = function(e) {
		return e < 8 ? ro[e] : e < 64 && S[e - 8] || ro[e];
	}, D = function(e, t) {
		var n = e.XF.data;
		if (!(!n || !n.patternType || !t || !t.cellStyles)) {
			e.s = {}, e.s.patternType = n.patternType;
			var r;
			(r = Uu(E(n.icvFore))) && (e.s.fgColor = { rgb: r }), (r = Uu(E(n.icvBack))) && (e.s.bgColor = { rgb: r });
		}
	}, O = function(e, t, n) {
		if (!(!T && P > 1) && !(n.sheetRows && e.r >= n.sheetRows)) {
			if (n.cellStyles && t.XF && t.XF.data && D(t, n), delete t.ixfe, delete t.XF, d = e, f = Gi(e), (!o || !o.s || !o.e) && (o = {
				s: {
					r: 0,
					c: 0
				},
				e: {
					r: 0,
					c: 0
				}
			}), e.r < o.s.r && (o.s.r = e.r), e.c < o.s.c && (o.s.c = e.c), e.r + 1 > o.e.r && (o.e.r = e.r + 1), e.c + 1 > o.e.c && (o.e.c = e.c + 1), n.cellFormula && t.f) {
				for (var r = 0; r < v.length; ++r) if (!(v[r][0].s.c > e.c || v[r][0].s.r > e.r) && !(v[r][0].e.c < e.c || v[r][0].e.r < e.r)) {
					t.F = qi(v[r][0]), (v[r][0].s.c != e.c || v[r][0].s.r != e.r) && delete t.f, t.f &&= "" + Dm(v[r][1], o, e, N, k);
					break;
				}
			}
			n.dense ? (i["!data"][e.r] || (i["!data"][e.r] = []), i["!data"][e.r][e.c] = t) : i[f] = t;
		}
	}, k = {
		enc: !1,
		sbcch: 0,
		snames: [],
		sharedf: _,
		arrayf: v,
		rrtabid: [],
		lastuser: "",
		biff: 8,
		codepage: 0,
		winlocked: 0,
		cellStyles: !!t && !!t.cellStyles,
		WTF: !!t && !!t.wtf
	};
	t.password && (k.password = t.password);
	var A, j = [], ee = [], M = [], te = [], ne = !1, N = [];
	N.SheetNames = k.snames, N.sharedf = k.sharedf, N.arrayf = k.arrayf, N.names = [], N.XTI = [];
	var re = 0, P = 0, F = 0, I = [], L = [], ie;
	k.codepage = 1200, le(1200);
	for (var R = !1; e.l < e.length - 1;) {
		var ae = e.l, z = e.read_shift(2);
		if (z === 0 && re === 10) break;
		var oe = e.l === e.length ? 0 : e.read_shift(2), se = ey[z];
		if (P == 0 && [
			9,
			521,
			1033,
			2057
		].indexOf(z) == -1) break;
		if (se && se.f) {
			if (t.bookSheets && re === 133 && z !== 133) break;
			if (re = z, se.r === 2 || se.r == 12) {
				var ce = e.read_shift(2);
				if (oe -= 2, !k.enc && ce !== z && ((ce & 255) << 8 | ce >> 8) !== z) throw Error("rt mismatch: " + ce + "!=" + z);
				se.r == 12 && (e.l += 10, oe -= 10);
			}
			var B = {};
			if (B = z === 10 ? se.f(e, oe, k) : Wv(z, se, e, oe, k), P == 0 && [
				9,
				521,
				1033,
				2057
			].indexOf(re) === -1) continue;
			switch (z) {
				case 34:
					n.opts.Date1904 = C.WBProps.date1904 = B;
					break;
				case 134:
					n.opts.WriteProtect = !0;
					break;
				case 47:
					if (k.enc || (e.l = 0), k.enc = B, !t.password) throw Error("File is password-protected");
					if (B.valid == null) throw Error("Encryption scheme unsupported");
					if (!B.valid) throw Error("Password is incorrect");
					break;
				case 92:
					k.lastuser = B;
					break;
				case 66:
					var ue = Number(B);
					switch (ue) {
						case 21010:
							ue = 1200;
							break;
						case 32768:
							ue = 1e4;
							break;
						case 32769: ue = 1252;
					}
					le(k.codepage = ue), R = !0;
					break;
				case 317:
					k.rrtabid = B;
					break;
				case 25:
					k.winlocked = B;
					break;
				case 439:
					n.opts.RefreshAll = B;
					break;
				case 12:
					n.opts.CalcCount = B;
					break;
				case 16:
					n.opts.CalcDelta = B;
					break;
				case 17:
					n.opts.CalcIter = B;
					break;
				case 13:
					n.opts.CalcMode = B;
					break;
				case 14:
					n.opts.CalcPrecision = B;
					break;
				case 95:
					n.opts.CalcSaveRecalc = B;
					break;
				case 15:
					k.CalcRefMode = B;
					break;
				case 2211:
					n.opts.FullCalc = B;
					break;
				case 129:
					B.fDialog && (i["!type"] = "dialog"), B.fBelow || ((i["!outline"] || (i["!outline"] = {})).above = !0), B.fRight || ((i["!outline"] || (i["!outline"] = {})).left = !0);
					break;
				case 67:
				case 579:
				case 1091:
				case 224:
					x.push(B);
					break;
				case 430:
					N.push([B]), N[N.length - 1].XTI = [];
					break;
				case 35:
				case 547:
					N[N.length - 1].push(B);
					break;
				case 24:
				case 536:
					ie = {
						Name: B.Name,
						Ref: Dm(B.rgce, o, null, N, k)
					}, B.itab > 0 && (ie.Sheet = B.itab - 1), N.names.push(ie), N[0] || (N[0] = [], N[0].XTI = []), N[N.length - 1].push(B), B.Name == "_xlnm._FilterDatabase" && B.itab > 0 && B.rgce && B.rgce[0] && B.rgce[0][0] && B.rgce[0][0][0] == "PtgArea3d" && (L[B.itab - 1] = { ref: qi(B.rgce[0][0][1][2]) });
					break;
				case 22:
					k.ExternCount = B;
					break;
				case 23:
					N.length == 0 && (N[0] = [], N[0].XTI = []), N[N.length - 1].XTI = N[N.length - 1].XTI.concat(B), N.XTI = N.XTI.concat(B);
					break;
				case 2196:
					if (k.biff < 8) break;
					ie != null && (ie.Comment = B[1]);
					break;
				case 18:
					i["!protect"] = B;
					break;
				case 19:
					B !== 0 && k.WTF && console.error("Password verifier: " + B);
					break;
				case 133:
					a[k.biff == 4 ? k.snames.length : B.pos] = B, k.snames.push(B.name);
					break;
				case 10:
					if (--P ? !T : T) break;
					if (o.e) {
						if (o.e.r > 0 && o.e.c > 0) {
							if (o.e.r--, o.e.c--, i["!ref"] = qi(o), t.sheetRows && t.sheetRows <= o.e.r) {
								var de = o.e.r;
								o.e.r = t.sheetRows - 1, i["!fullref"] = i["!ref"], i["!ref"] = qi(o), o.e.r = de;
							}
							o.e.r++, o.e.c++;
						}
						j.length > 0 && (i["!merges"] = j), ee.length > 0 && (i["!objects"] = ee), M.length > 0 && (i["!cols"] = M), te.length > 0 && (i["!rows"] = te), C.Sheets.push(w);
					}
					l === "" ? u = i : r[l] = i, i = {}, t.dense && (i["!data"] = []);
					break;
				case 9:
				case 521:
				case 1033:
				case 2057:
					if (k.biff === 8 && (k.biff = {
						9: 2,
						521: 3,
						1033: 4
					}[z] || {
						512: 2,
						768: 3,
						1024: 4,
						1280: 5,
						1536: 8,
						2: 2,
						7: 2
					}[B.BIFFVer] || 8), k.biffguess = B.BIFFVer == 0, B.BIFFVer == 0 && B.dt == 4096 && (k.biff = 5, R = !0, le(k.codepage = 28591)), k.biff == 4 && B.dt & 256 && (T = !0), k.biff == 8 && B.BIFFVer == 0 && B.dt == 16 && (k.biff = 2), P++ && !T) break;
					if (i = {}, t.dense && (i["!data"] = []), k.biff < 8 && !R && (R = !0, le(k.codepage = t.codepage || 1252)), k.biff == 4 && T) l = (a[k.snames.indexOf(l) + 1] || { name: "" }).name;
					else if (k.biff < 5 || B.BIFFVer == 0 && B.dt == 4096) {
						l === "" && (l = "Sheet1"), o = {
							s: {
								r: 0,
								c: 0
							},
							e: {
								r: 0,
								c: 0
							}
						};
						var fe = {
							pos: e.l - oe,
							name: l
						};
						a[fe.pos] = fe, k.snames.push(l);
					} else l = (a[ae] || { name: "" }).name;
					B.dt == 32 && (i["!type"] = "chart"), B.dt == 64 && (i["!type"] = "macro"), j = [], ee = [], k.arrayf = v = [], M = [], te = [], ne = !1, w = {
						Hidden: (a[ae] || { hs: 0 }).hs,
						name: l
					};
					break;
				case 515:
				case 3:
				case 2:
					i["!type"] == "chart" && (t.dense ? (i["!data"][B.r] || [])[B.c] : i[Bi(B.c) + Ii(B.r)]) && ++B.c, y = {
						ixfe: B.ixfe,
						XF: x[B.ixfe] || {},
						v: B.val,
						t: "n"
					}, F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O({
						c: B.c,
						r: B.r
					}, y, t);
					break;
				case 5:
				case 517:
					y = {
						ixfe: B.ixfe,
						XF: x[B.ixfe],
						v: B.val,
						t: B.t
					}, F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O({
						c: B.c,
						r: B.r
					}, y, t);
					break;
				case 638:
					y = {
						ixfe: B.ixfe,
						XF: x[B.ixfe],
						v: B.rknum,
						t: "n"
					}, F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O({
						c: B.c,
						r: B.r
					}, y, t);
					break;
				case 189:
					for (var pe = B.c; pe <= B.C; ++pe) {
						var me = B.rkrec[pe - B.c][0];
						y = {
							ixfe: me,
							XF: x[me],
							v: B.rkrec[pe - B.c][1],
							t: "n"
						}, F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O({
							c: pe,
							r: B.r
						}, y, t);
					}
					break;
				case 6:
				case 518:
				case 1030:
					if (B.val == "String") {
						s = B;
						break;
					}
					if (y = Kv(B.val, B.cell.ixfe, B.tt), y.XF = x[y.ixfe], t.cellFormula) {
						var he = B.formula;
						if (he && he[0] && he[0][0] && he[0][0][0] == "PtgExp") {
							var ge = he[0][0][1][0], _e = he[0][0][1][1], ve = Gi({
								r: ge,
								c: _e
							});
							_[ve] ? y.f = "" + Dm(B.formula, o, B.cell, N, k) : y.F = ((t.dense ? (i["!data"][ge] || [])[_e] : i[ve]) || {}).F;
						} else y.f = "" + Dm(B.formula, o, B.cell, N, k);
					}
					F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O(B.cell, y, t), s = B;
					break;
				case 7:
				case 519:
					if (s) s.val = B, y = Kv(B, s.cell.ixfe, "s"), y.XF = x[y.ixfe], t.cellFormula && (y.f = "" + Dm(s.formula, o, s.cell, N, k)), F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O(s.cell, y, t), s = null;
					else throw Error("String record expects Formula");
					break;
				case 33:
				case 545:
					v.push(B);
					var be = Gi(B[0].s);
					if (p = t.dense ? (i["!data"][B[0].s.r] || [])[B[0].s.c] : i[be], t.cellFormula && p) {
						if (!s || !be || !p) break;
						p.f = "" + Dm(B[1], o, B[0], N, k), p.F = qi(B[0]);
					}
					break;
				case 1212:
					if (!t.cellFormula) break;
					if (f) {
						if (!s) break;
						_[Gi(s.cell)] = B[0], p = t.dense ? (i["!data"][s.cell.r] || [])[s.cell.c] : i[Gi(s.cell)], (p || {}).f = "" + Dm(B[0], o, d, N, k);
					}
					break;
				case 253:
					y = Kv(c[B.isst].t, B.ixfe, "s"), c[B.isst].h && (y.h = c[B.isst].h), y.XF = x[y.ixfe], F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O({
						c: B.c,
						r: B.r
					}, y, t);
					break;
				case 513:
					t.sheetStubs && (y = {
						ixfe: B.ixfe,
						XF: x[B.ixfe],
						t: "z"
					}, F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O({
						c: B.c,
						r: B.r
					}, y, t));
					break;
				case 190:
					if (t.sheetStubs) for (var xe = B.c; xe <= B.C; ++xe) {
						var Se = B.ixfe[xe - B.c];
						y = {
							ixfe: Se,
							XF: x[Se],
							t: "z"
						}, F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O({
							c: xe,
							r: B.r
						}, y, t);
					}
					break;
				case 214:
				case 516:
				case 4:
					y = Kv(B.val, B.ixfe, "s"), y.XF = x[y.ixfe], F > 0 && (y.z = y.XF && y.XF.numFmtId && I[y.XF.numFmtId] || I[y.ixfe >> 8 & 63]), Gv(y, t, n.opts.Date1904), O({
						c: B.c,
						r: B.r
					}, y, t);
					break;
				case 0:
				case 512:
					P === 1 && (o = B);
					break;
				case 252:
					c = B;
					break;
				case 1054:
					if (k.biff >= 3 && k.biff <= 4) {
						I[F++] = B[1];
						for (var Ce = 0; Ce < F + 163 && U[Ce] != B[1]; ++Ce);
						Ce >= 163 && Jt(B[1], F + 163);
					} else Jt(B[1], B[0]);
					break;
				case 30:
					I[F++] = B;
					for (var we = 0; we < F + 163 && U[we] != B; ++we);
					we >= 163 && Jt(B, F + 163);
					break;
				case 229:
					j = j.concat(B);
					break;
				case 93:
					ee[B.cmo[0]] = k.lastobj = B;
					break;
				case 438:
					k.lastobj.TxO = B;
					break;
				case 127:
					k.lastobj.ImData = B;
					break;
				case 440:
					for (g = B[0].s.r; g <= B[0].e.r; ++g) for (h = B[0].s.c; h <= B[0].e.c; ++h) p = t.dense ? (i["!data"][g] || [])[h] : i[Gi({
						c: h,
						r: g
					})], p && (p.l = B[1]);
					break;
				case 2048:
					for (g = B[0].s.r; g <= B[0].e.r; ++g) for (h = B[0].s.c; h <= B[0].e.c; ++h) p = t.dense ? (i["!data"][g] || [])[h] : i[Gi({
						c: h,
						r: g
					})], p && p.l && (p.l.Tooltip = B[1]);
					break;
				case 28:
					if (p = t.dense ? (i["!data"][B[0].r] || [])[B[0].c] : i[Gi(B[0])], p || (t.dense ? (i["!data"][B[0].r] || (i["!data"][B[0].r] = []), p = i["!data"][B[0].r][B[0].c] = { t: "z" }) : p = i[Gi(B[0])] = { t: "z" }, o.e.r = Math.max(o.e.r, B[0].r), o.s.r = Math.min(o.s.r, B[0].r), o.e.c = Math.max(o.e.c, B[0].c), o.s.c = Math.min(o.s.c, B[0].c)), p.c || (p.c = []), k.biff <= 5 && k.biff >= 2) m = {
						a: "SheetJ5",
						t: B[1]
					};
					else {
						var Te = ee[B[2]];
						m = {
							a: B[1],
							t: Te.TxO.t
						}, B[3] != null && !(B[3] & 2) && (p.c.hidden = !0);
					}
					p.c.push(m);
					break;
				case 2173:
					nf(x[B.ixfe], B.ext);
					break;
				case 125:
					if (!k.cellStyles) break;
					for (; B.e >= B.s;) M[B.e--] = {
						width: B.w / 256,
						level: B.level || 0,
						hidden: !!(B.flags & 1)
					}, ne || (ne = !0, td(B.w / 256)), nd(M[B.e + 1]);
					break;
				case 520:
					var V = {};
					B.level != null && (te[B.r] = V, V.level = B.level), B.hidden && (te[B.r] = V, V.hidden = !0), B.hpt && (te[B.r] = V, V.hpt = B.hpt, V.hpx = ad(B.hpt));
					break;
				case 38:
				case 39:
				case 40:
				case 41:
					i["!margins"] || wh(i["!margins"] = {}), i["!margins"][{
						38: "left",
						39: "right",
						40: "top",
						41: "bottom"
					}[z]] = B;
					break;
				case 161:
					i["!margins"] || wh(i["!margins"] = {}), i["!margins"].header = B.header, i["!margins"].footer = B.footer;
					break;
				case 574:
					B.RTL && (C.Views[0].RTL = !0);
					break;
				case 146:
					S = B;
					break;
				case 2198:
					A = B;
					break;
				case 140:
					b = B;
					break;
				case 442: l ? w.CodeName = B || w.name : C.WBProps.CodeName = B || "ThisWorkbook";
			}
		} else se || console.error("Missing Info for XLS Record 0x" + z.toString(16)), e.l += oe;
	}
	return n.SheetNames = tn(a).sort(function(e, t) {
		return Number(e) - Number(t);
	}).map(function(e) {
		return a[e].name;
	}), t.bookSheets || (n.Sheets = r), !n.SheetNames.length && u["!ref"] ? (n.SheetNames.push("Sheet1"), n.Sheets && (n.Sheets.Sheet1 = u)) : n.Preamble = u, n.Sheets && L.forEach(function(e, t) {
		n.Sheets[n.SheetNames[t]]["!autofilter"] = e;
	}), n.Strings = c, n.SSF = vn(U), k.enc && (n.Encryption = k.enc), A && (n.Themes = A), n.Metadata = {}, b !== void 0 && (n.Metadata.Country = b), N.names.length > 0 && (C.Names = N.names), n.Workbook = C, n;
}
var Jv = {
	SI: "e0859ff2f94f6810ab9108002b27b3d9",
	DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
	UDI: "05d5cdd59c2e1b10939708002b2cf9ae"
};
function Yv(e, t, n) {
	var r = W.find(e, "/!DocumentSummaryInformation");
	if (r && r.size > 0) try {
		var i = cs(r, Qa, Jv.DSI);
		for (var a in i) t[a] = i[a];
	} catch (e) {
		if (n.WTF) throw e;
	}
	var o = W.find(e, "/!SummaryInformation");
	if (o && o.size > 0) try {
		var s = cs(o, $a, Jv.SI);
		for (var c in s) t[c] ?? (t[c] = s[c]);
	} catch (e) {
		if (n.WTF) throw e;
	}
	t.HeadingPairs && t.TitlesOfParts && (jo(t.HeadingPairs, t.TitlesOfParts, t, n), delete t.HeadingPairs, delete t.TitlesOfParts);
}
function Xv(e, t) {
	var n = [], r = [], i = [], a = 0, o, s = nn(Qa, "n"), c = nn($a, "n");
	if (e.Props) for (o = tn(e.Props), a = 0; a < o.length; ++a) (Object.prototype.hasOwnProperty.call(s, o[a]) ? n : Object.prototype.hasOwnProperty.call(c, o[a]) ? r : i).push([o[a], e.Props[o[a]]]);
	if (e.Custprops) for (o = tn(e.Custprops), a = 0; a < o.length; ++a) Object.prototype.hasOwnProperty.call(e.Props || {}, o[a]) || (Object.prototype.hasOwnProperty.call(s, o[a]) ? n : Object.prototype.hasOwnProperty.call(c, o[a]) ? r : i).push([o[a], e.Custprops[o[a]]]);
	var l = [];
	for (a = 0; a < i.length; ++a) as.indexOf(i[a][0]) > -1 || Ao.indexOf(i[a][0]) > -1 || i[a][1] != null && l.push(i[a]);
	r.length && W.utils.cfb_add(t, "/SummaryInformation", ls(r, Jv.SI, c, $a)), (n.length || l.length) && W.utils.cfb_add(t, "/DocumentSummaryInformation", ls(n, Jv.DSI, s, Qa, l.length ? l : null, Jv.UDI));
}
function Zv(e, t) {
	t ||= {}, nx(t), ue(), t.codepage && ce(t.codepage);
	var n, r;
	if (e.FullPaths) {
		if (W.find(e, "/encryption")) throw Error("File is password-protected");
		n = W.find(e, "!CompObj"), r = W.find(e, "/Workbook") || W.find(e, "/Book");
	} else {
		switch (t.type) {
			case "base64":
				e = Ae(Te(e));
				break;
			case "binary":
				e = Ae(e);
				break;
			case "buffer": break;
			case "array": Array.isArray(e) || (e = Array.prototype.slice.call(e));
		}
		Di(e, 0), r = { content: e };
	}
	var i, a;
	if (n && Hv(n), t.bookProps && !t.bookSheets) i = {};
	else {
		var o = V ? "buffer" : "array";
		if (r && r.content) i = qv(r.content, t);
		else if ((a = W.find(e, "PerfectOffice_MAIN")) && a.content) i = Ql.to_workbook(a.content, (t.type = o, t));
		else if ((a = W.find(e, "NativeContent_MAIN")) && a.content) i = Ql.to_workbook(a.content, (t.type = o, t));
		else if ((a = W.find(e, "MN0")) && a.content) throw Error("Unsupported Works 4 for Mac file");
		else throw Error("Cannot find Workbook stream");
		t.bookVBA && e.FullPaths && W.find(e, "/_VBA_PROJECT_CUR/VBA/dir") && (i.vbaraw = Lf(e));
	}
	var s = {};
	return e.FullPaths && Yv(e, s, t), i.Props = i.Custprops = s, t.bookFiles && (i.cfb = e), i;
}
function Qv(e, t) {
	var n = t || {}, r = W.utils.cfb_new({ root: "R" }), i = "/Workbook";
	switch (n.bookType || "xls") {
		case "xls": n.bookType = "biff8";
		case "xla": n.bookType ||= "xla";
		case "biff8":
			i = "/Workbook", n.biff = 8;
			break;
		case "biff5":
			i = "/Book", n.biff = 5;
			break;
		default: throw Error("invalid type " + n.bookType + " for XLS CFB");
	}
	return W.utils.cfb_add(r, i, Sy(e, n)), n.biff == 8 && (e.Props || e.Custprops) && Xv(e, r), n.biff == 8 && e.vbaraw && Rf(r, W.read(e.vbaraw, { type: typeof e.vbaraw == "string" ? "binary" : "buffer" })), r;
}
var $v = {
	0: { f: ag },
	1: { f: pg },
	2: { f: Ng },
	3: { f: xg },
	4: { f: _g },
	5: { f: kg },
	6: { f: Rg },
	7: { f: Tg },
	8: { f: Gg },
	9: { f: Wg },
	10: { f: Hg },
	11: { f: Ug },
	12: { f: hg },
	13: { f: Fg },
	14: { f: Cg },
	15: { f: yg },
	16: { f: jg },
	17: { f: Bg },
	18: { f: Dg },
	19: { f: la },
	20: {},
	21: {},
	22: {},
	23: {},
	24: {},
	25: {},
	26: {},
	27: {},
	28: {},
	29: {},
	30: {},
	31: {},
	32: {},
	33: {},
	34: {},
	35: { T: 1 },
	36: { T: -1 },
	37: { T: 1 },
	38: { T: -1 },
	39: { f: q_ },
	40: {},
	42: {},
	43: { f: bd },
	44: { f: vd },
	45: { f: wd },
	46: { f: kd },
	47: { f: Ed },
	48: {},
	49: { f: ra },
	50: {},
	51: { f: of },
	52: { T: 1 },
	53: { T: -1 },
	54: { T: 1 },
	55: { T: -1 },
	56: { T: 1 },
	57: { T: -1 },
	58: {},
	59: {},
	60: { f: Tl },
	62: { f: Lg },
	63: { f: gf },
	64: { f: c_ },
	65: {},
	66: {},
	67: {},
	68: {},
	69: {},
	70: {},
	128: {},
	129: { T: 1 },
	130: { T: -1 },
	131: {
		T: 1,
		f: Oi,
		p: 0
	},
	132: { T: -1 },
	133: { T: 1 },
	134: { T: -1 },
	135: { T: 1 },
	136: { T: -1 },
	137: {
		T: 1,
		f: i_
	},
	138: { T: -1 },
	139: { T: 1 },
	140: { T: -1 },
	141: { T: 1 },
	142: { T: -1 },
	143: { T: 1 },
	144: { T: -1 },
	145: { T: 1 },
	146: { T: -1 },
	147: { f: dg },
	148: {
		f: cg,
		p: 16
	},
	151: { f: Zg },
	152: {},
	153: { f: W_ },
	154: {},
	155: {},
	156: { f: H_ },
	157: {},
	158: {},
	159: {
		T: 1,
		f: uu
	},
	160: { T: -1 },
	161: {
		T: 1,
		f: Oa
	},
	162: { T: -1 },
	163: { T: 1 },
	164: { T: -1 },
	165: { T: 1 },
	166: { T: -1 },
	167: {},
	168: {},
	169: {},
	170: {},
	171: {},
	172: { T: 1 },
	173: { T: -1 },
	174: {},
	175: {},
	176: { f: Kg },
	177: { T: 1 },
	178: { T: -1 },
	179: { T: 1 },
	180: { T: -1 },
	181: { T: 1 },
	182: { T: -1 },
	183: { T: 1 },
	184: { T: -1 },
	185: { T: 1 },
	186: { T: -1 },
	187: { T: 1 },
	188: { T: -1 },
	189: { T: 1 },
	190: { T: -1 },
	191: { T: 1 },
	192: { T: -1 },
	193: { T: 1 },
	194: { T: -1 },
	195: { T: 1 },
	196: { T: -1 },
	197: { T: 1 },
	198: { T: -1 },
	199: { T: 1 },
	200: { T: -1 },
	201: { T: 1 },
	202: { T: -1 },
	203: { T: 1 },
	204: { T: -1 },
	205: { T: 1 },
	206: { T: -1 },
	207: { T: 1 },
	208: { T: -1 },
	209: { T: 1 },
	210: { T: -1 },
	211: { T: 1 },
	212: { T: -1 },
	213: { T: 1 },
	214: { T: -1 },
	215: { T: 1 },
	216: { T: -1 },
	217: { T: 1 },
	218: { T: -1 },
	219: { T: 1 },
	220: { T: -1 },
	221: { T: 1 },
	222: { T: -1 },
	223: { T: 1 },
	224: { T: -1 },
	225: { T: 1 },
	226: { T: -1 },
	227: { T: 1 },
	228: { T: -1 },
	229: { T: 1 },
	230: { T: -1 },
	231: { T: 1 },
	232: { T: -1 },
	233: { T: 1 },
	234: { T: -1 },
	235: { T: 1 },
	236: { T: -1 },
	237: { T: 1 },
	238: { T: -1 },
	239: { T: 1 },
	240: { T: -1 },
	241: { T: 1 },
	242: { T: -1 },
	243: { T: 1 },
	244: { T: -1 },
	245: { T: 1 },
	246: { T: -1 },
	247: { T: 1 },
	248: { T: -1 },
	249: { T: 1 },
	250: { T: -1 },
	251: { T: 1 },
	252: { T: -1 },
	253: { T: 1 },
	254: { T: -1 },
	255: { T: 1 },
	256: { T: -1 },
	257: { T: 1 },
	258: { T: -1 },
	259: { T: 1 },
	260: { T: -1 },
	261: { T: 1 },
	262: { T: -1 },
	263: { T: 1 },
	264: { T: -1 },
	265: { T: 1 },
	266: { T: -1 },
	267: { T: 1 },
	268: { T: -1 },
	269: { T: 1 },
	270: { T: -1 },
	271: { T: 1 },
	272: { T: -1 },
	273: { T: 1 },
	274: { T: -1 },
	275: { T: 1 },
	276: { T: -1 },
	277: {},
	278: { T: 1 },
	279: { T: -1 },
	280: { T: 1 },
	281: { T: -1 },
	282: { T: 1 },
	283: { T: 1 },
	284: { T: -1 },
	285: { T: 1 },
	286: { T: -1 },
	287: { T: 1 },
	288: { T: -1 },
	289: { T: 1 },
	290: { T: -1 },
	291: { T: 1 },
	292: { T: -1 },
	293: { T: 1 },
	294: { T: -1 },
	295: { T: 1 },
	296: { T: -1 },
	297: { T: 1 },
	298: { T: -1 },
	299: { T: 1 },
	300: { T: -1 },
	301: { T: 1 },
	302: { T: -1 },
	303: { T: 1 },
	304: { T: -1 },
	305: { T: 1 },
	306: { T: -1 },
	307: { T: 1 },
	308: { T: -1 },
	309: { T: 1 },
	310: { T: -1 },
	311: { T: 1 },
	312: { T: -1 },
	313: { T: -1 },
	314: { T: 1 },
	315: { T: -1 },
	316: { T: 1 },
	317: { T: -1 },
	318: { T: 1 },
	319: { T: -1 },
	320: { T: 1 },
	321: { T: -1 },
	322: { T: 1 },
	323: { T: -1 },
	324: { T: 1 },
	325: { T: -1 },
	326: { T: 1 },
	327: { T: -1 },
	328: { T: 1 },
	329: { T: -1 },
	330: { T: 1 },
	331: { T: -1 },
	332: { T: 1 },
	333: { T: -1 },
	334: { T: 1 },
	335: { f: rf },
	336: { T: -1 },
	337: {
		f: lf,
		T: 1
	},
	338: { T: -1 },
	339: { T: 1 },
	340: { T: -1 },
	341: { T: 1 },
	342: { T: -1 },
	343: { T: 1 },
	344: { T: -1 },
	345: { T: 1 },
	346: { T: -1 },
	347: { T: 1 },
	348: { T: -1 },
	349: { T: 1 },
	350: { T: -1 },
	351: {},
	352: {},
	353: { T: 1 },
	354: { T: -1 },
	355: { f: Sa },
	357: {},
	358: {},
	359: {},
	360: { T: 1 },
	361: {},
	362: { f: tl },
	363: {},
	364: {},
	366: {},
	367: {},
	368: {},
	369: {},
	370: {},
	371: {},
	372: { T: 1 },
	373: { T: -1 },
	374: { T: 1 },
	375: { T: -1 },
	376: { T: 1 },
	377: { T: -1 },
	378: { T: 1 },
	379: { T: -1 },
	380: { T: 1 },
	381: { T: -1 },
	382: { T: 1 },
	383: { T: -1 },
	384: { T: 1 },
	385: { T: -1 },
	386: { T: 1 },
	387: { T: -1 },
	388: { T: 1 },
	389: { T: -1 },
	390: { T: 1 },
	391: { T: -1 },
	392: { T: 1 },
	393: { T: -1 },
	394: { T: 1 },
	395: { T: -1 },
	396: {},
	397: {},
	398: {},
	399: {},
	400: {},
	401: { T: 1 },
	403: {},
	404: {},
	405: {},
	406: {},
	407: {},
	408: {},
	409: {},
	410: {},
	411: {},
	412: {},
	413: {},
	414: {},
	415: {},
	416: {},
	417: {},
	418: {},
	419: {},
	420: {},
	421: {},
	422: { T: 1 },
	423: { T: 1 },
	424: { T: -1 },
	425: { T: -1 },
	426: { f: Qg },
	427: { f: $g },
	428: {},
	429: { T: 1 },
	430: { T: -1 },
	431: { T: 1 },
	432: { T: -1 },
	433: { T: 1 },
	434: { T: -1 },
	435: { T: 1 },
	436: { T: -1 },
	437: { T: 1 },
	438: { T: -1 },
	439: { T: 1 },
	440: { T: -1 },
	441: { T: 1 },
	442: { T: -1 },
	443: { T: 1 },
	444: { T: -1 },
	445: { T: 1 },
	446: { T: -1 },
	447: { T: 1 },
	448: { T: -1 },
	449: { T: 1 },
	450: { T: -1 },
	451: { T: 1 },
	452: { T: -1 },
	453: { T: 1 },
	454: { T: -1 },
	455: { T: 1 },
	456: { T: -1 },
	457: { T: 1 },
	458: { T: -1 },
	459: { T: 1 },
	460: { T: -1 },
	461: { T: 1 },
	462: { T: -1 },
	463: { T: 1 },
	464: { T: -1 },
	465: { T: 1 },
	466: { T: -1 },
	467: { T: 1 },
	468: { T: -1 },
	469: { T: 1 },
	470: { T: -1 },
	471: {},
	472: {},
	473: { T: 1 },
	474: { T: -1 },
	475: {},
	476: { f: n_ },
	477: {},
	478: {},
	479: { T: 1 },
	480: { T: -1 },
	481: { T: 1 },
	482: { T: -1 },
	483: { T: 1 },
	484: { T: -1 },
	485: { f: ug },
	486: { T: 1 },
	487: { T: -1 },
	488: { T: 1 },
	489: { T: -1 },
	490: { T: 1 },
	491: { T: -1 },
	492: { T: 1 },
	493: { T: -1 },
	494: { f: Yg },
	495: { T: 1 },
	496: { T: -1 },
	497: { T: 1 },
	498: { T: -1 },
	499: {},
	500: { T: 1 },
	501: { T: -1 },
	502: { T: 1 },
	503: { T: -1 },
	504: {},
	505: { T: 1 },
	506: { T: -1 },
	507: {},
	508: { T: 1 },
	509: { T: -1 },
	510: { T: 1 },
	511: { T: -1 },
	512: {},
	513: {},
	514: { T: 1 },
	515: { T: -1 },
	516: { T: 1 },
	517: { T: -1 },
	518: { T: 1 },
	519: { T: -1 },
	520: { T: 1 },
	521: { T: -1 },
	522: {},
	523: {},
	524: {},
	525: {},
	526: {},
	527: {},
	528: { T: 1 },
	529: { T: -1 },
	530: { T: 1 },
	531: { T: -1 },
	532: { T: 1 },
	533: { T: -1 },
	534: {},
	535: {},
	536: {},
	537: {},
	538: { T: 1 },
	539: { T: -1 },
	540: { T: 1 },
	541: { T: -1 },
	542: { T: 1 },
	548: {},
	549: {},
	550: { f: Sa },
	551: { f: ya },
	552: {},
	553: {},
	554: { T: 1 },
	555: { T: -1 },
	556: { T: 1 },
	557: { T: -1 },
	558: { T: 1 },
	559: { T: -1 },
	560: { T: 1 },
	561: { T: -1 },
	562: {},
	564: {},
	565: { T: 1 },
	566: { T: -1 },
	569: { T: 1 },
	570: { T: -1 },
	572: {},
	573: { T: 1 },
	574: { T: -1 },
	577: {},
	578: {},
	579: {},
	580: {},
	581: {},
	582: {},
	583: {},
	584: {},
	585: {},
	586: {},
	587: {},
	588: { T: -1 },
	589: {},
	590: { T: 1 },
	591: { T: -1 },
	592: { T: 1 },
	593: { T: -1 },
	594: { T: 1 },
	595: { T: -1 },
	596: {},
	597: { T: 1 },
	598: { T: -1 },
	599: { T: 1 },
	600: { T: -1 },
	601: { T: 1 },
	602: { T: -1 },
	603: { T: 1 },
	604: { T: -1 },
	605: { T: 1 },
	606: { T: -1 },
	607: {},
	608: { T: 1 },
	609: { T: -1 },
	610: {},
	611: { T: 1 },
	612: { T: -1 },
	613: { T: 1 },
	614: { T: -1 },
	615: { T: 1 },
	616: { T: -1 },
	617: { T: 1 },
	618: { T: -1 },
	619: { T: 1 },
	620: { T: -1 },
	625: {},
	626: { T: 1 },
	627: { T: -1 },
	628: { T: 1 },
	629: { T: -1 },
	630: { T: 1 },
	631: { T: -1 },
	632: { f: Mf },
	633: { T: 1 },
	634: { T: -1 },
	635: {
		T: 1,
		f: Af
	},
	636: { T: -1 },
	637: { f: da },
	638: { T: 1 },
	639: {},
	640: { T: -1 },
	641: { T: 1 },
	642: { T: -1 },
	643: { T: 1 },
	644: {},
	645: { T: -1 },
	646: { T: 1 },
	648: { T: 1 },
	649: {},
	650: { T: -1 },
	651: { f: T_ },
	652: {},
	653: { T: 1 },
	654: { T: -1 },
	655: { T: 1 },
	656: { T: -1 },
	657: { T: 1 },
	658: { T: -1 },
	659: {},
	660: { T: 1 },
	661: {},
	662: { T: -1 },
	663: {},
	664: { T: 1 },
	665: {},
	666: { T: -1 },
	667: {},
	668: {},
	669: {},
	671: { T: 1 },
	672: { T: -1 },
	673: { T: 1 },
	674: { T: -1 },
	675: {},
	676: {},
	677: {},
	678: {},
	679: {},
	680: {},
	681: {},
	1024: {},
	1025: {},
	1026: { T: 1 },
	1027: { T: -1 },
	1028: { T: 1 },
	1029: { T: -1 },
	1030: {},
	1031: { T: 1 },
	1032: { T: -1 },
	1033: { T: 1 },
	1034: { T: -1 },
	1035: {},
	1036: {},
	1037: {},
	1038: { T: 1 },
	1039: { T: -1 },
	1040: {},
	1041: { T: 1 },
	1042: { T: -1 },
	1043: {},
	1044: {},
	1045: {},
	1046: { T: 1 },
	1047: { T: -1 },
	1048: { T: 1 },
	1049: { T: -1 },
	1050: {},
	1051: { T: 1 },
	1052: { T: 1 },
	1053: { f: l_ },
	1054: { T: 1 },
	1055: {},
	1056: { T: 1 },
	1057: { T: -1 },
	1058: { T: 1 },
	1059: { T: -1 },
	1061: {},
	1062: { T: 1 },
	1063: { T: -1 },
	1064: { T: 1 },
	1065: { T: -1 },
	1066: { T: 1 },
	1067: { T: -1 },
	1068: { T: 1 },
	1069: { T: -1 },
	1070: { T: 1 },
	1071: { T: -1 },
	1072: { T: 1 },
	1073: { T: -1 },
	1075: { T: 1 },
	1076: { T: -1 },
	1077: { T: 1 },
	1078: { T: -1 },
	1079: { T: 1 },
	1080: { T: -1 },
	1081: { T: 1 },
	1082: { T: -1 },
	1083: { T: 1 },
	1084: { T: -1 },
	1085: {},
	1086: { T: 1 },
	1087: { T: -1 },
	1088: { T: 1 },
	1089: { T: -1 },
	1090: { T: 1 },
	1091: { T: -1 },
	1092: { T: 1 },
	1093: { T: -1 },
	1094: { T: 1 },
	1095: { T: -1 },
	1096: {},
	1097: { T: 1 },
	1098: {},
	1099: { T: -1 },
	1100: { T: 1 },
	1101: { T: -1 },
	1102: {},
	1103: {},
	1104: {},
	1105: {},
	1111: {},
	1112: {},
	1113: { T: 1 },
	1114: { T: -1 },
	1115: { T: 1 },
	1116: { T: -1 },
	1117: {},
	1118: { T: 1 },
	1119: { T: -1 },
	1120: { T: 1 },
	1121: { T: -1 },
	1122: { T: 1 },
	1123: { T: -1 },
	1124: { T: 1 },
	1125: { T: -1 },
	1126: {},
	1128: { T: 1 },
	1129: { T: -1 },
	1130: {},
	1131: { T: 1 },
	1132: { T: -1 },
	1133: { T: 1 },
	1134: { T: -1 },
	1135: { T: 1 },
	1136: { T: -1 },
	1137: { T: 1 },
	1138: { T: -1 },
	1139: { T: 1 },
	1140: { T: -1 },
	1141: {},
	1142: { T: 1 },
	1143: { T: -1 },
	1144: { T: 1 },
	1145: { T: -1 },
	1146: {},
	1147: { T: 1 },
	1148: { T: -1 },
	1149: { T: 1 },
	1150: { T: -1 },
	1152: { T: 1 },
	1153: { T: -1 },
	1154: { T: -1 },
	1155: { T: -1 },
	1156: { T: -1 },
	1157: { T: 1 },
	1158: { T: -1 },
	1159: { T: 1 },
	1160: { T: -1 },
	1161: { T: 1 },
	1162: { T: -1 },
	1163: { T: 1 },
	1164: { T: -1 },
	1165: { T: 1 },
	1166: { T: -1 },
	1167: { T: 1 },
	1168: { T: -1 },
	1169: { T: 1 },
	1170: { T: -1 },
	1171: {},
	1172: { T: 1 },
	1173: { T: -1 },
	1177: {},
	1178: { T: 1 },
	1180: {},
	1181: {},
	1182: {},
	2048: { T: 1 },
	2049: { T: -1 },
	2050: {},
	2051: { T: 1 },
	2052: { T: -1 },
	2053: {},
	2054: {},
	2055: { T: 1 },
	2056: { T: -1 },
	2057: { T: 1 },
	2058: { T: -1 },
	2060: {},
	2067: {},
	2068: { T: 1 },
	2069: { T: -1 },
	2070: {},
	2071: {},
	2072: { T: 1 },
	2073: { T: -1 },
	2075: {},
	2076: {},
	2077: { T: 1 },
	2078: { T: -1 },
	2079: {},
	2080: { T: 1 },
	2081: { T: -1 },
	2082: {},
	2083: { T: 1 },
	2084: { T: -1 },
	2085: { T: 1 },
	2086: { T: -1 },
	2087: { T: 1 },
	2088: { T: -1 },
	2089: { T: 1 },
	2090: { T: -1 },
	2091: {},
	2092: {},
	2093: { T: 1 },
	2094: { T: -1 },
	2095: {},
	2096: { T: 1 },
	2097: { T: -1 },
	2098: { T: 1 },
	2099: { T: -1 },
	2100: { T: 1 },
	2101: { T: -1 },
	2102: {},
	2103: { T: 1 },
	2104: { T: -1 },
	2105: {},
	2106: { T: 1 },
	2107: { T: -1 },
	2108: {},
	2109: { T: 1 },
	2110: { T: -1 },
	2111: { T: 1 },
	2112: { T: -1 },
	2113: { T: 1 },
	2114: { T: -1 },
	2115: {},
	2116: {},
	2117: {},
	2118: { T: 1 },
	2119: { T: -1 },
	2120: {},
	2121: { T: 1 },
	2122: { T: -1 },
	2123: { T: 1 },
	2124: { T: -1 },
	2125: {},
	2126: { T: 1 },
	2127: { T: -1 },
	2128: {},
	2129: { T: 1 },
	2130: { T: -1 },
	2131: { T: 1 },
	2132: { T: -1 },
	2133: { T: 1 },
	2134: {},
	2135: {},
	2136: {},
	2137: { T: 1 },
	2138: { T: -1 },
	2139: { T: 1 },
	2140: { T: -1 },
	2141: {},
	3072: {},
	3073: {},
	4096: { T: 1 },
	4097: { T: -1 },
	5002: { T: 1 },
	5003: { T: -1 },
	5081: { T: 1 },
	5082: { T: -1 },
	5083: {},
	5084: { T: 1 },
	5085: { T: -1 },
	5086: { T: 1 },
	5087: { T: -1 },
	5088: {},
	5089: {},
	5090: {},
	5092: { T: 1 },
	5093: { T: -1 },
	5094: {},
	5095: { T: 1 },
	5096: { T: -1 },
	5097: {},
	5099: {},
	65535: { n: "" }
}, ey = {
	6: { f: Pm },
	10: { f: us },
	12: { f: hs },
	13: { f: hs },
	14: { f: ps },
	15: { f: ps },
	16: { f: Aa },
	17: { f: ps },
	18: { f: ps },
	19: { f: hs },
	20: { f: Zc },
	21: { f: Zc },
	23: { f: tl },
	24: { f: el },
	25: { f: ps },
	26: {},
	27: {},
	28: { f: cl },
	29: {},
	34: { f: ps },
	35: { f: $c },
	38: { f: Aa },
	39: { f: Aa },
	40: { f: Aa },
	41: { f: Aa },
	42: { f: ps },
	43: { f: ps },
	47: { f: Lu },
	49: { f: bc },
	51: { f: hs },
	60: {},
	61: { f: hc },
	64: { f: ps },
	65: { f: yc },
	66: { f: hs },
	77: {},
	80: {},
	81: {},
	82: {},
	85: { f: hs },
	89: {},
	90: {},
	91: {},
	92: { f: rc },
	93: { f: fl },
	94: {},
	95: { f: ps },
	96: {},
	97: {},
	99: { f: ps },
	125: { f: Tl },
	128: { f: Gc },
	129: { f: ac },
	130: { f: hs },
	131: { f: ps },
	132: { f: ps },
	133: { f: oc },
	134: {},
	140: { f: bl },
	141: { f: hs },
	144: {},
	146: { f: Cl },
	151: {},
	152: {},
	153: {},
	154: {},
	155: {},
	156: { f: hs },
	157: {},
	158: {},
	160: { f: jl },
	161: { f: Dl },
	174: {},
	175: {},
	176: {},
	177: {},
	178: {},
	180: {},
	181: {},
	182: {},
	184: {},
	185: {},
	189: { f: Pc },
	190: { f: Fc },
	193: { f: us },
	197: {},
	198: {},
	199: {},
	200: {},
	201: {},
	202: { f: ps },
	203: {},
	204: {},
	205: {},
	206: {},
	207: {},
	208: {},
	209: {},
	210: {},
	211: {},
	213: {},
	215: {},
	216: {},
	217: {},
	218: { f: hs },
	220: {},
	221: { f: ps },
	222: {},
	224: { f: Lc },
	225: { f: nc },
	226: { f: us },
	227: {},
	229: { f: ul },
	233: {},
	235: {},
	236: {},
	237: {},
	239: {},
	240: {},
	241: {},
	242: {},
	244: {},
	245: {},
	246: {},
	247: {},
	248: {},
	249: {},
	251: {},
	252: { f: cc },
	253: { f: Sc },
	255: { f: uc },
	256: {},
	259: {},
	290: {},
	311: {},
	312: {},
	315: {},
	317: { f: _s },
	318: {},
	319: {},
	320: {},
	330: {},
	331: {},
	333: {},
	334: {},
	335: {},
	336: {},
	337: {},
	338: {},
	339: {},
	340: {},
	351: {},
	352: { f: ps },
	353: { f: us },
	401: {},
	402: {},
	403: {},
	404: {},
	405: {},
	406: {},
	407: {},
	408: {},
	425: {},
	426: {},
	427: {},
	428: {},
	429: {},
	430: { f: Qc },
	431: { f: ps },
	432: {},
	433: {},
	434: {},
	437: {},
	438: { f: hl },
	439: { f: ps },
	440: { f: gl },
	441: {},
	442: { f: ws },
	443: {},
	444: { f: hs },
	445: {},
	446: {},
	448: { f: us },
	449: {
		f: pc,
		r: 2
	},
	450: { f: us },
	512: { f: jc },
	513: { f: Al },
	515: { f: Yc },
	516: { f: wc },
	517: { f: qc },
	519: { f: Ml },
	520: { f: dc },
	523: {},
	545: { f: al },
	549: { f: mc },
	566: {},
	574: { f: _c },
	638: { f: Nc },
	659: {},
	1048: {},
	1054: { f: Ec },
	1084: {},
	1212: { f: il },
	2048: { f: vl },
	2049: {},
	2050: {},
	2051: {},
	2052: {},
	2053: {},
	2054: {},
	2055: {},
	2056: {},
	2057: { f: ec },
	2058: {},
	2059: {},
	2060: {},
	2061: {},
	2062: {},
	2063: {},
	2064: {},
	2066: {},
	2067: {},
	2128: {},
	2129: {},
	2130: {},
	2131: {},
	2132: {},
	2133: {},
	2134: {},
	2135: {},
	2136: {},
	2137: {},
	2138: {},
	2146: {},
	2147: { r: 12 },
	2148: {},
	2149: {},
	2150: {},
	2151: { f: us },
	2152: {},
	2154: {},
	2155: {},
	2156: {},
	2161: {},
	2162: {},
	2164: {},
	2165: {},
	2166: {},
	2167: {},
	2168: {},
	2169: {},
	2170: {},
	2171: {},
	2172: {
		f: wl,
		r: 12
	},
	2173: {
		f: tf,
		r: 12
	},
	2174: {},
	2175: {},
	2180: {},
	2181: {},
	2182: {},
	2183: {},
	2184: {},
	2185: {},
	2186: {},
	2187: {},
	2188: {
		f: ps,
		r: 12
	},
	2189: {},
	2190: { r: 12 },
	2191: {},
	2192: {},
	2194: {},
	2195: {},
	2196: {
		f: rl,
		r: 12
	},
	2197: {},
	2198: {
		f: Yd,
		r: 12
	},
	2199: {},
	2200: {},
	2201: {},
	2202: {
		f: ol,
		r: 12
	},
	2203: { f: us },
	2204: {},
	2205: {},
	2206: {},
	2207: {},
	2211: { f: fc },
	2212: {},
	2213: {},
	2214: {},
	2215: {},
	4097: {},
	4098: {},
	4099: {},
	4102: {},
	4103: {},
	4105: {},
	4106: {},
	4107: {},
	4108: {},
	4109: {},
	4116: {},
	4117: {},
	4118: {},
	4119: {},
	4120: {},
	4121: {},
	4122: {},
	4123: {},
	4124: {},
	4125: {},
	4126: {},
	4127: {},
	4128: {},
	4129: {},
	4130: {},
	4132: {},
	4133: {},
	4134: { f: hs },
	4135: {},
	4146: {},
	4147: {},
	4148: {},
	4149: {},
	4154: {},
	4156: {},
	4157: {},
	4158: {},
	4159: {},
	4160: {},
	4161: {},
	4163: {},
	4164: { f: Ol },
	4165: {},
	4166: {},
	4168: {},
	4170: {},
	4171: {},
	4174: {},
	4175: {},
	4176: {},
	4177: {},
	4187: {},
	4188: { f: Sl },
	4189: {},
	4191: {},
	4192: {},
	4193: {},
	4194: {},
	4195: {},
	4196: {},
	4197: {},
	4198: {},
	4199: {},
	4200: {},
	0: { f: jc },
	1: {},
	2: { f: Rl },
	3: { f: Il },
	4: { f: Fl },
	5: { f: Vl },
	7: { f: Bl },
	8: {},
	9: { f: ec },
	11: {},
	22: { f: hs },
	30: { f: Oc },
	31: {},
	32: {},
	33: { f: al },
	36: {},
	37: { f: mc },
	50: { f: Hl },
	62: {},
	52: {},
	67: { f: zc },
	68: { f: hs },
	69: {},
	86: {},
	126: {},
	127: { f: Nl },
	135: {},
	136: {},
	137: {},
	143: { f: Wl },
	145: {},
	148: {},
	149: {},
	150: {},
	169: {},
	171: {},
	188: {},
	191: {},
	192: {},
	194: {},
	195: {},
	214: { f: Ul },
	223: {},
	234: {},
	354: {},
	421: {},
	518: { f: Pm },
	521: { f: ec },
	536: { f: el },
	547: { f: $c },
	561: {},
	579: { f: Uc },
	1030: { f: Pm },
	1033: { f: ec },
	1091: { f: Wc },
	2157: {},
	2163: {},
	2177: {},
	2240: {},
	2241: {},
	2242: {},
	2243: {},
	2244: {},
	2245: {},
	2246: {},
	2247: {},
	2248: {},
	2249: {},
	2250: {},
	2251: {},
	2262: { r: 12 },
	101: {},
	102: {},
	105: {},
	106: {},
	107: {},
	109: {},
	112: {},
	114: {},
	29282: {}
};
function Y(e, t, n, r) {
	var i = t;
	if (!isNaN(i)) {
		var a = r || (n || []).length || 0, o = e.next(4);
		o.write_shift(2, i), o.write_shift(2, a), a > 0 && pi(n) && e.push(n);
	}
}
function ty(e, t, n, r) {
	var i = r || (n || []).length || 0;
	if (i <= 8224) return Y(e, t, n, i);
	var a = t;
	if (!isNaN(a)) {
		for (var o = n.parts || [], s = 0, c = 0, l = 0; l + (o[s] || 8224) <= 8224;) l += o[s] || 8224, s++;
		var u = e.next(4);
		for (u.write_shift(2, a), u.write_shift(2, l), e.push(n.slice(c, c + l)), c += l; c < i;) {
			for (u = e.next(4), u.write_shift(2, 60), l = 0; l + (o[s] || 8224) <= 8224;) l += o[s] || 8224, s++;
			u.write_shift(2, l), e.push(n.slice(c, c + l)), c += l;
		}
	}
}
function ny(e, t, n, r) {
	var i = q(9);
	return Pl(i, e, t), ys(n, r || "b", i), i;
}
function ry(e, t, n) {
	var r = q(8 + 2 * n.length);
	return Pl(r, e, t), r.write_shift(1, n.length), r.write_shift(n.length, n, "sbcs"), r.l < r.length ? r.slice(0, r.l) : r;
}
function iy(e, t) {
	t.forEach(function(t) {
		var n = t[0].map(function(e) {
			return e.t;
		}).join("");
		if (n.length <= 2048) return Y(e, 28, ll(n, t[1], t[2]));
		Y(e, 28, ll(n.slice(0, 2048), t[1], t[2], n.length));
		for (var r = 2048; r < n.length; r += 2048) Y(e, 28, ll(n.slice(r, Math.min(r + 2048, n.length)), -1, -1, Math.min(2048, n.length - r)));
	});
}
function ay(e, t, n, r, i, a) {
	var o = 0;
	t.z != null && (o = i._BIFF2FmtTable.indexOf(t.z), o == -1 && (i._BIFF2FmtTable.push(t.z), o = i._BIFF2FmtTable.length - 1));
	var s = 0;
	if (t.z != null) {
		for (; s < i.cellXfs.length && i.cellXfs[s].numFmtId != o; ++s);
		s == i.cellXfs.length && i.cellXfs.push({ numFmtId: o });
	}
	if (t.v != null) switch (t.t) {
		case "d":
		case "n":
			var c = t.t == "d" ? un(gn(t.v, a), a) : t.v;
			i.biff == 2 && c == (c | 0) && c >= 0 && c < 65536 ? Y(e, 2, zl(n, r, c, s, o)) : isNaN(c) ? Y(e, 5, ny(n, r, 36, "e")) : isFinite(c) ? Y(e, 3, Ll(n, r, c, s, o)) : Y(e, 5, ny(n, r, 7, "e"));
			return;
		case "b":
		case "e":
			Y(e, 5, ny(n, r, t.v, t.t));
			return;
		case "s":
		case "str":
			Y(e, 4, ry(n, r, t.v == null ? "" : String(t.v).slice(0, 255)));
			return;
	}
	Y(e, 1, Pl(null, n, r));
}
function oy(e, t, n, r, i) {
	var a = t["!data"] != null, o = Xi(t["!ref"] || "A1"), s = "", c = [];
	if (o.e.c > 255 || o.e.r > 16383) {
		if (r.WTF) throw Error("Range " + (t["!ref"] || "A1") + " exceeds format limit A1:IV16384");
		o.e.c = Math.min(o.e.c, 255), o.e.r = Math.min(o.e.r, 16383);
	}
	for (var l = (((i || {}).Workbook || {}).WBProps || {}).date1904, u = [], d = [], f = o.s.c; f <= o.e.c; ++f) c[f] = Bi(f);
	for (var p = o.s.r; p <= o.e.r; ++p) for (a && (u = t["!data"][p] || []), s = Ii(p), f = o.s.c; f <= o.e.c; ++f) {
		var m = a ? u[f] : t[c[f] + s];
		m && (ay(e, m, p, f, r, l), m.c && d.push([
			m.c,
			p,
			f
		]));
	}
	iy(e, d);
}
function sy(e, t) {
	for (var n = t || {}, r = Ai(), i = 0, a = 0; a < e.SheetNames.length; ++a) e.SheetNames[a] == n.sheet && (i = a);
	if (i == 0 && n.sheet && e.SheetNames[0] != n.sheet) throw Error("Sheet not found: " + n.sheet);
	Y(r, n.biff == 4 ? 1033 : n.biff == 3 ? 521 : 9, tc(e, 16, n)), ((e.Workbook || {}).WBProps || {}).date1904 && Y(r, 34, ms(!0)), n.cellXfs = [{ numFmtId: 0 }], n._BIFF2FmtTable = ["General"], n._Fonts = [];
	var o = Ai();
	return oy(o, e.Sheets[e.SheetNames[i]], i, n, e), n._BIFF2FmtTable.forEach(function(e) {
		n.biff <= 3 ? Y(r, 30, kc(e)) : Y(r, 1054, Ac(e));
	}), n.cellXfs.forEach(function(e) {
		switch (n.biff) {
			case 2:
				Y(r, 67, Bc(e));
				break;
			case 3:
				Y(r, 579, Vc(e));
				break;
			case 4: Y(r, 1091, Hc(e));
		}
	}), delete n._BIFF2FmtTable, delete n.cellXfs, delete n._Fonts, r.push(o.end()), Y(r, 10), r.end();
}
var cy = 1, ly = [];
function uy() {
	var e = q(82 + 8 * ly.length);
	e.write_shift(2, 15), e.write_shift(2, 61440), e.write_shift(4, 74 + 8 * ly.length), e.write_shift(2, 0), e.write_shift(2, 61446), e.write_shift(4, 16 + 8 * ly.length), e.write_shift(4, cy), e.write_shift(4, ly.length + 1);
	for (var t = 0, n = 0; n < ly.length; ++n) t += ly[n] && ly[n][1] || 0;
	return e.write_shift(4, t), e.write_shift(4, ly.length), ly.forEach(function(t) {
		e.write_shift(4, t[0]), e.write_shift(4, t[2]);
	}), e.write_shift(2, 51), e.write_shift(2, 61451), e.write_shift(4, 18), e.write_shift(2, 191), e.write_shift(4, 524296), e.write_shift(2, 385), e.write_shift(4, 134217793), e.write_shift(2, 448), e.write_shift(4, 134217792), e.write_shift(2, 64), e.write_shift(2, 61726), e.write_shift(4, 16), e.write_shift(4, 134217741), e.write_shift(4, 134217740), e.write_shift(4, 134217751), e.write_shift(4, 268435703), e;
}
function dy(e, t) {
	var n = [], r = 0, i = Ai(), a = cy, o;
	t.forEach(function(e, t) {
		var a = "", s = e[0].map(function(e) {
			return e.a && !a && (a = e.a), e.t;
		}).join("");
		++cy;
		var c = q(150);
		c.write_shift(2, 15), c.write_shift(2, 61444), c.write_shift(4, 150), c.write_shift(2, 3234), c.write_shift(2, 61450), c.write_shift(4, 8), c.write_shift(4, cy), c.write_shift(4, 2560), c.write_shift(2, 227), c.write_shift(2, 61451), c.write_shift(4, 84), c.write_shift(2, 128), c.write_shift(4, 0), c.write_shift(2, 139), c.write_shift(4, 2), c.write_shift(2, 191), c.write_shift(4, 524296), c.write_shift(2, 344), c.l += 4, c.write_shift(2, 385), c.write_shift(4, 134217808), c.write_shift(2, 387), c.write_shift(4, 134217808), c.write_shift(2, 389), c.write_shift(4, 268435700), c.write_shift(2, 447), c.write_shift(4, 1048592), c.write_shift(2, 448), c.write_shift(4, 134217809), c.write_shift(2, 451), c.write_shift(4, 268435700), c.write_shift(2, 513), c.write_shift(4, 134217809), c.write_shift(2, 515), c.write_shift(4, 268435700), c.write_shift(2, 575), c.write_shift(4, 196609), c.write_shift(2, 959), c.write_shift(4, 131072 | (e[0].hidden ? 2 : 0)), c.l += 2, c.write_shift(2, 61456), c.write_shift(4, 18), c.write_shift(2, 3), c.write_shift(2, e[2] + 2), c.l += 2, c.write_shift(2, e[1] + 1), c.l += 2, c.write_shift(2, e[2] + 4), c.l += 2, c.write_shift(2, e[1] + 5), c.l += 2, c.l += 2, c.write_shift(2, 61457), c.l += 4, c.l = 150, t == 0 ? o = c : Y(i, 236, c), r += 150;
		var l = q(52);
		l.write_shift(2, 21), l.write_shift(2, 18), l.write_shift(2, 25), l.write_shift(2, cy), l.write_shift(2, 0), l.l = 22, l.write_shift(2, 13), l.write_shift(2, 22), l.write_shift(4, 1651663474), l.write_shift(4, 2503426821), l.write_shift(4, 2150634280), l.write_shift(4, 1768515844 + cy * 256), l.write_shift(2, 0), l.write_shift(4, 0), l.l += 4, Y(i, 93, l);
		var u = q(8);
		u.l += 2, u.write_shift(2, 61453), u.l += 4, Y(i, 236, u), r += 8;
		var d = q(18);
		d.write_shift(2, 18), d.l += 8, d.write_shift(2, s.length), d.write_shift(2, 16), d.l += 4, Y(i, 438, d);
		var f = q(1 + s.length);
		f.write_shift(1, 0), f.write_shift(s.length, s, "sbcs"), Y(i, 60, f);
		var p = q(16);
		p.l += 8, p.write_shift(2, s.length), p.l += 6, Y(i, 60, p);
		var m = q(12 + a.length);
		m.write_shift(2, e[1]), m.write_shift(2, e[2]), m.write_shift(2, 0 | (e[0].hidden ? 0 : 2)), m.write_shift(2, cy), m.write_shift(2, a.length), m.write_shift(1, 0), m.write_shift(a.length, a, "sbcs"), m.l++, n.push(m);
	});
	var s = q(80);
	s.write_shift(2, 15), s.write_shift(2, 61442), s.write_shift(4, r + s.length - 8), s.write_shift(2, 16), s.write_shift(2, 61448), s.write_shift(4, 8), s.write_shift(4, t.length + 1), s.write_shift(4, cy), s.write_shift(2, 15), s.write_shift(2, 61443), s.write_shift(4, r + 48), s.write_shift(2, 15), s.write_shift(2, 61444), s.write_shift(4, 40), s.write_shift(2, 1), s.write_shift(2, 61449), s.write_shift(4, 16), s.l += 16, s.write_shift(2, 2), s.write_shift(2, 61450), s.write_shift(4, 8), s.write_shift(4, a), s.write_shift(4, 5), Y(e, 236, o ? H([s, o]) : s), e.push(i.end()), n.forEach(function(t) {
		Y(e, 28, t);
	}), ly.push([
		a,
		t.length + 1,
		cy
	]), ++cy;
}
function fy(e, t, n) {
	Y(e, 49, xc({
		sz: 12,
		color: { theme: 1 },
		name: "Arial",
		family: 2,
		scheme: "minor"
	}, n));
}
function py(e, t, n) {
	t && [
		[5, 8],
		[23, 26],
		[41, 44],
		[50, 392]
	].forEach(function(r) {
		for (var i = r[0]; i <= r[1]; ++i) t[i] != null && Y(e, 1054, Dc(i, t[i], n));
	});
}
function my(e, t) {
	var n = q(19);
	n.write_shift(4, 2151), n.write_shift(4, 0), n.write_shift(4, 0), n.write_shift(2, 3), n.write_shift(1, 1), n.write_shift(4, 0), Y(e, 2151, n), n = q(39), n.write_shift(4, 2152), n.write_shift(4, 0), n.write_shift(4, 0), n.write_shift(2, 3), n.write_shift(1, 0), n.write_shift(4, 0), n.write_shift(2, 1), n.write_shift(4, 4), n.write_shift(2, 0), Gs(Xi(t["!ref"] || "A1"), n), n.write_shift(4, 4), Y(e, 2152, n);
}
function hy(e, t) {
	for (var n = 0; n < 16; ++n) Y(e, 224, Rc({
		numFmtId: 0,
		style: !0
	}, 0, t));
	t.cellXfs.forEach(function(n) {
		Y(e, 224, Rc(n, 0, t));
	});
}
function gy(e, t) {
	for (var n = 0; n < t["!links"].length; ++n) {
		var r = t["!links"][n];
		Y(e, 440, _l(r)), r[1].Tooltip && Y(e, 2048, yl(r));
	}
	delete t["!links"];
}
function _y(e, t) {
	if (t) {
		var n = 0;
		t.forEach(function(t, r) {
			++n <= 256 && t && Y(e, 125, El(Ch(r, t), r));
		});
	}
}
function vy(e, t, n, r, i, a) {
	var o = 16 + Th(i.cellXfs, t, i);
	if (t.v == null && !t.bf) {
		Y(e, 513, Rs(n, r, o));
		return;
	}
	if (t.bf) Y(e, 6, Fm(t, n, r, i, o));
	else switch (t.t) {
		case "d":
		case "n":
			var s = t.t == "d" ? un(gn(t.v, a), a) : t.v;
			isNaN(s) ? Y(e, 517, Jc(n, r, 36, o, i, "e")) : isFinite(s) ? Y(e, 515, Xc(n, r, s, o, i)) : Y(e, 517, Jc(n, r, 7, o, i, "e"));
			break;
		case "b":
		case "e":
			Y(e, 517, Jc(n, r, t.v, o, i, t.t));
			break;
		case "s":
		case "str":
			i.bookSST ? Y(e, 253, Cc(n, r, Sh(i.Strings, t.v == null ? "" : String(t.v), i.revStrings), o, i)) : Y(e, 516, Tc(n, r, (t.v == null ? "" : String(t.v)).slice(0, 255), o, i));
			break;
		default: Y(e, 513, Rs(n, r, o));
	}
}
function yy(e, t, n) {
	var r = Ai(), i = n.SheetNames[e], a = n.Sheets[i] || {}, o = (n || {}).Workbook || {}, s = (o.Sheets || [])[e] || {}, c = a["!data"] != null, l = t.biff == 8, u = "", d = [], f = Xi(a["!ref"] || "A1"), p = l ? 65536 : 16384;
	if (f.e.c > 255 || f.e.r >= p) {
		if (t.WTF) throw Error("Range " + (a["!ref"] || "A1") + " exceeds format limit A1:IV" + p);
		f.e.c = Math.min(f.e.c, 255), f.e.r = Math.min(f.e.r, p - 1);
	}
	Y(r, 2057, tc(n, 16, t)), Y(r, 13, gs(1)), Y(r, 12, gs(100)), Y(r, 15, ms(!0)), Y(r, 17, ms(!1)), Y(r, 16, ja(.001)), Y(r, 95, ms(!0)), Y(r, 42, ms(!1)), Y(r, 43, ms(!1)), Y(r, 130, gs(1)), Y(r, 128, Kc([0, 0])), Y(r, 131, ms(!1)), Y(r, 132, ms(!1)), l && _y(r, a["!cols"]), Y(r, 512, Mc(f, t));
	var m = (((n || {}).Workbook || {}).WBProps || {}).date1904;
	l && (a["!links"] = []);
	for (var h = f.s.c; h <= f.e.c; ++h) d[h] = Bi(h);
	for (var g = [], _ = [], v = f.s.r; v <= f.e.r; ++v) for (c && (_ = a["!data"][v] || []), u = Ii(v), h = f.s.c; h <= f.e.c; ++h) {
		var y = c ? _[h] : a[d[h] + u];
		y && (vy(r, y, v, h, t, m), l && y.l && a["!links"].push([d[h] + u, y.l]), y.c && g.push([
			y.c,
			v,
			h
		]));
	}
	var b = s.CodeName || s.name || i;
	return l ? dy(r, g) : iy(r, g), l && Y(r, 574, vc((o.Views || [])[0])), l && (a["!merges"] || []).length && Y(r, 229, dl(a["!merges"])), l && gy(r, a), Y(r, 442, Es(b, t)), l && my(r, a), Y(r, 10), r.end();
}
function by(e, t, n) {
	var r = Ai(), i = (e || {}).Workbook || {}, a = i.Sheets || [], o = i.WBProps || {}, s = n.biff == 8, c = n.biff == 5;
	Y(r, 2057, tc(e, 5, n)), n.bookType == "xla" && Y(r, 135), Y(r, 225, s ? gs(1200) : null), Y(r, 193, ds(2)), c && Y(r, 191), c && Y(r, 192), Y(r, 226), Y(r, 92, ic("SheetJS", n)), Y(r, 66, gs(s ? 1200 : 1252)), s && Y(r, 353, gs(0)), s && Y(r, 448), Y(r, 317, kl(e.SheetNames.length)), s && e.vbaraw && Y(r, 211), s && e.vbaraw && Y(r, 442, Es(o.CodeName || "ThisWorkbook", n)), Y(r, 156, gs(17)), Y(r, 25, ms(!1)), Y(r, 18, ms(!1)), Y(r, 19, gs(0)), s && Y(r, 431, ms(!1)), s && Y(r, 444, gs(0)), Y(r, 61, gc(n)), Y(r, 64, ms(!1)), Y(r, 141, gs(0)), Y(r, 34, ms(P_(e) == "true")), Y(r, 14, ms(!0)), s && Y(r, 439, ms(!1)), Y(r, 218, gs(0)), fy(r, e, n), py(r, e.SSF, n), hy(r, n), s && Y(r, 352, ms(!1));
	var l = r.end(), u = Ai();
	s && Y(u, 140, xl()), s && ly.length && Y(u, 235, uy()), s && n.Strings && ty(u, 252, lc(n.Strings, n)), Y(u, 10);
	var d = u.end(), f = Ai(), p = 0, m = 0;
	for (m = 0; m < e.SheetNames.length; ++m) p += (s ? 12 : 11) + (s ? 2 : 1) * e.SheetNames[m].length;
	var h = l.length + p + d.length;
	for (m = 0; m < e.SheetNames.length; ++m) {
		var g = a[m] || {};
		Y(f, 133, sc({
			pos: h,
			hs: g.Hidden || 0,
			dt: 0,
			name: e.SheetNames[m]
		}, n)), h += t[m].length;
	}
	var _ = f.end();
	if (p != _.length) throw Error("BS8 " + p + " != " + _.length);
	var v = [];
	return l.length && v.push(l), _.length && v.push(_), d.length && v.push(d), H(v);
}
function xy(e, t) {
	var n = t || {}, r = [];
	e && !e.SSF && (e.SSF = vn(U)), e && e.SSF && (Vt(), Bt(e.SSF), n.revssf = an(e.SSF), n.revssf[e.SSF[65535]] = 0, n.ssf = e.SSF), cy = 1, ly = [], n.Strings = [], n.Strings.Count = 0, n.Strings.Unique = 0, rx(n), n.cellXfs = [], Th(n.cellXfs, {}, { revssf: { General: 0 } }), e.Props ||= {};
	for (var i = 0; i < e.SheetNames.length; ++i) r[r.length] = yy(i, n, e);
	return r.unshift(by(e, r, n)), H(r);
}
function Sy(e, t) {
	for (var n = 0; n <= e.SheetNames.length; ++n) {
		var r = e.Sheets[e.SheetNames[n]];
		if (!(!r || !r["!ref"])) {
			var i = Ki(r["!ref"]);
			i.e.c > 255 && typeof console < "u" && console.error && console.error("Worksheet '" + e.SheetNames[n] + "' extends beyond column IV (255).  Data may be lost."), i.e.r > 65535 && typeof console < "u" && console.error && console.error("Worksheet '" + e.SheetNames[n] + "' extends beyond row 65536.  Data may be lost.");
		}
	}
	var a = t || {};
	switch (a.biff || 2) {
		case 8:
		case 5: return xy(e, t);
		case 4:
		case 3:
		case 2: return sy(e, t);
	}
	throw Error("invalid type " + a.bookType + " for BIFF");
}
function Cy(e, t) {
	var n = t || {}, r = n.dense == null ? ye : n.dense, i = {};
	r && (i["!data"] = []), e = Pn(e, "<!--", "-->");
	var a = e.match(/<table/i);
	if (!a) throw Error("Invalid HTML: could not find <table>");
	var o = e.match(/<\/table/i), s = a.index, c = o && o.index || e.length, l = kn(e.slice(s, c), /(:?<tr[^<>]*>)/i, "<tr>"), u = -1, d = 0, f = 0, p = 0, m = {
		s: {
			r: 1e7,
			c: 1e7
		},
		e: {
			r: 0,
			c: 0
		}
	}, h = [];
	for (s = 0; s < l.length; ++s) {
		var g = l[s].trim(), _ = g.slice(0, 3).toLowerCase();
		if (_ == "<tr") {
			if (++u, n.sheetRows && n.sheetRows <= u) {
				--u;
				break;
			}
			d = 0;
			continue;
		}
		if (_ == "<td" || _ == "<th") {
			var v = g.split(/<\/t[dh]>/i);
			for (c = 0; c < v.length; ++c) {
				var y = v[c].trim();
				if (y.match(/<t[dh]/i)) {
					for (var b = y, x = 0; b.charAt(0) == "<" && (x = b.indexOf(">")) > -1;) b = b.slice(x + 1);
					for (var S = 0; S < h.length; ++S) {
						var C = h[S];
						C.s.c == d && C.s.r < u && u <= C.e.r && (d = C.e.c + 1, S = -1);
					}
					var w = G(y.slice(0, y.indexOf(">")));
					p = w.colspan ? +w.colspan : 1, ((f = +w.rowspan) > 1 || p > 1) && h.push({
						s: {
							r: u,
							c: d
						},
						e: {
							r: u + (f || 1) - 1,
							c: d + p - 1
						}
					});
					var T = w.t || w["data-t"] || "";
					if (!b.length) {
						d += p;
						continue;
					}
					if (b = jr(b), m.s.r > u && (m.s.r = u), m.e.r < u && (m.e.r = u), m.s.c > d && (m.s.c = d), m.e.c < d && (m.e.c = d), !b.length) {
						d += p;
						continue;
					}
					var E = {
						t: "s",
						v: b
					};
					n.raw || !b.trim().length || T == "s" || (b === "TRUE" ? E = {
						t: "b",
						v: !0
					} : b === "FALSE" ? E = {
						t: "b",
						v: !1
					} : isNaN(bn(b)) ? isNaN(On(b).getDate()) ? b.charCodeAt(0) == 35 && ao[b] != null && (E.t = "e", E.w = b, E.v = ao[b]) : (E = {
						t: "d",
						v: gn(b)
					}, n.UTC === !1 && (E.v = An(E.v)), n.cellDates || (E = {
						t: "n",
						v: un(E.v)
					}), E.z = n.dateNF || U[14]) : E = {
						t: "n",
						v: bn(b)
					}), E.cellText !== !1 && (E.w = b), r ? (i["!data"][u] || (i["!data"][u] = []), i["!data"][u][d] = E) : i[Gi({
						r: u,
						c: d
					})] = E, d += p;
				}
			}
		}
	}
	return i["!ref"] = qi(m), h.length && (i["!merges"] = h), i;
}
function wy(e, t, n, r) {
	for (var i = e["!merges"] || [], a = [], o = {}, s = e["!data"] != null, c = t.s.c; c <= t.e.c; ++c) {
		for (var l = 0, u = 0, d = 0; d < i.length; ++d) if (!(i[d].s.r > n || i[d].s.c > c) && !(i[d].e.r < n || i[d].e.c < c)) {
			if (i[d].s.r < n || i[d].s.c < c) {
				l = -1;
				break;
			}
			l = i[d].e.r - i[d].s.r + 1, u = i[d].e.c - i[d].s.c + 1;
			break;
		}
		if (!(l < 0)) {
			var f = Bi(c) + Ii(n), p = s ? (e["!data"][n] || [])[c] : e[f];
			p && p.t == "n" && p.v != null && !isFinite(p.v) && (p = isNaN(p.v) ? {
				t: "e",
				v: 36,
				w: io[36]
			} : {
				t: "e",
				v: 7,
				w: io[7]
			});
			var m = p && p.v != null && (p.h || br(p.w || (Qi(p), p.w) || "")) || "";
			o = {}, l > 1 && (o.rowspan = l), u > 1 && (o.colspan = u), r.editable ? m = "<span contenteditable=\"true\">" + m + "</span>" : p && (o["data-t"] = p && p.t || "z", p.v != null && (o["data-v"] = br(p.v instanceof Date ? p.v.toISOString() : p.v)), p.z != null && (o["data-z"] = p.z), p.l && (p.l.Target || "#").charAt(0) != "#" && (m = "<a href=\"" + br(p.l.Target) + "\">" + m + "</a>")), o.id = (r.id || "sjs") + "-" + f, a.push(K("td", m, o));
		}
	}
	return "<tr>" + a.join("") + "</tr>";
}
var Ty = "<html><head><meta charset=\"utf-8\"/><title>SheetJS Table Export</title></head><body>", Ey = "</body></html>";
function Dy(e, t) {
	var n = Bn(e, "table");
	if (!n || n.length == 0) throw Error("Invalid HTML: could not find <table>");
	if (n.length == 1) {
		var r = $i(Cy(n[0], t), t);
		return r.bookType = "html", r;
	}
	var i = Yx();
	return n.forEach(function(e, n) {
		Xx(i, Cy(e, t), "Sheet" + (n + 1));
	}), i.bookType = "html", i;
}
function Oy(e, t, n) {
	return [].join("") + "<table" + (n && n.id ? " id=\"" + n.id + "\"" : "") + ">";
}
function ky(e, t) {
	var n = t || {}, r = n.header == null ? Ty : n.header, i = n.footer == null ? Ey : n.footer, a = [r], o = Ki(e["!ref"] || "A1");
	if (a.push(Oy(e, o, n)), e["!ref"]) for (var s = o.s.r; s <= o.e.r; ++s) a.push(wy(e, o, s, n));
	return a.push("</table>" + i), a.join("");
}
function Ay(e, t, n) {
	var r = t.rows;
	if (!r) throw "Unsupported origin when " + t.tagName + " is not a TABLE";
	var i = n || {}, a = e["!data"] != null, o = 0, s = 0;
	if (i.origin != null) {
		if (typeof i.origin == "number") o = i.origin;
		else {
			var c = typeof i.origin == "string" ? Wi(i.origin) : i.origin;
			o = c.r, s = c.c;
		}
	}
	var l = Math.min(i.sheetRows || 1e7, r.length), u = {
		s: {
			r: 0,
			c: 0
		},
		e: {
			r: o,
			c: s
		}
	};
	if (e["!ref"]) {
		var d = Ki(e["!ref"]);
		u.s.r = Math.min(u.s.r, d.s.r), u.s.c = Math.min(u.s.c, d.s.c), u.e.r = Math.max(u.e.r, d.e.r), u.e.c = Math.max(u.e.c, d.e.c), o == -1 && (u.e.r = o = d.e.r + 1);
	}
	var f = [], p = 0, m = e["!rows"] ||= [], h = 0, g = 0, _ = 0, v = 0, y = 0, b = 0;
	for (e["!cols"] ||= []; h < r.length && g < l; ++h) {
		var x = r[h];
		if (Ny(x)) {
			if (i.display) continue;
			m[g] = { hidden: !0 };
		}
		var S = x.cells;
		for (_ = v = 0; _ < S.length; ++_) {
			var C = S[_];
			if (!(i.display && Ny(C))) {
				var w = C.hasAttribute("data-v") ? C.getAttribute("data-v") : C.hasAttribute("v") ? C.getAttribute("v") : jr(C.innerHTML), T = C.getAttribute("data-z") || C.getAttribute("z");
				for (p = 0; p < f.length; ++p) {
					var E = f[p];
					E.s.c == v + s && E.s.r < g + o && g + o <= E.e.r && (v = E.e.c + 1 - s, p = -1);
				}
				b = +C.getAttribute("colspan") || 1, ((y = +C.getAttribute("rowspan") || 1) > 1 || b > 1) && f.push({
					s: {
						r: g + o,
						c: v + s
					},
					e: {
						r: g + o + (y || 1) - 1,
						c: v + s + (b || 1) - 1
					}
				});
				var D = {
					t: "s",
					v: w
				}, O = C.getAttribute("data-t") || C.getAttribute("t") || "";
				w != null && (w.length == 0 ? D.t = O || "z" : i.raw || w.trim().length == 0 || O == "s" || (O == "e" && io[+w] ? D = {
					t: "e",
					v: +w,
					w: io[+w]
				} : w === "TRUE" ? D = {
					t: "b",
					v: !0
				} : w === "FALSE" ? D = {
					t: "b",
					v: !1
				} : isNaN(bn(w)) ? isNaN(On(w).getDate()) ? w.charCodeAt(0) == 35 && ao[w] != null && (D = {
					t: "e",
					v: ao[w],
					w
				}) : (D = {
					t: "d",
					v: gn(w)
				}, i.UTC && (D.v = jn(D.v)), i.cellDates || (D = {
					t: "n",
					v: un(D.v)
				}), D.z = i.dateNF || U[14]) : D = {
					t: "n",
					v: bn(w)
				})), D.z === void 0 && T != null && (D.z = T);
				var k = "", A = C.getElementsByTagName("A");
				if (A && A.length) for (var j = 0; j < A.length && !(A[j].hasAttribute("href") && (k = A[j].getAttribute("href"), k.charAt(0) != "#")); ++j);
				k && k.charAt(0) != "#" && k.slice(0, 11).toLowerCase() != "javascript:" && (D.l = { Target: k }), a ? (e["!data"][g + o] || (e["!data"][g + o] = []), e["!data"][g + o][v + s] = D) : e[Gi({
					c: v + s,
					r: g + o
				})] = D, u.e.c < v + s && (u.e.c = v + s), v += b;
			}
		}
		++g;
	}
	return f.length && (e["!merges"] = (e["!merges"] || []).concat(f)), u.e.r = Math.max(u.e.r, g - 1 + o), e["!ref"] = qi(u), g >= l && (e["!fullref"] = qi((u.e.r = r.length - h + g - 1 + o, u))), e;
}
function jy(e, t) {
	var n = t || {}, r = {};
	return n.dense && (r["!data"] = []), Ay(r, e, t);
}
function My(e, t) {
	return $i(jy(e, t), t);
}
function Ny(e) {
	var t = "", n = Py(e);
	return n && (t = n(e).getPropertyValue("display")), t ||= e.style && e.style.display, t === "none";
}
function Py(e) {
	return e.ownerDocument.defaultView && typeof e.ownerDocument.defaultView.getComputedStyle == "function" ? e.ownerDocument.defaultView.getComputedStyle : typeof getComputedStyle == "function" ? getComputedStyle : null;
}
function Fy(e) {
	return [ur(e.replace(/[\t\r\n]/g, " ").trim().replace(/ +/g, " ").replace(/<text:s\s*\/>/g, " ").replace(/<text:s text:c="(\d+)"\s*\/>/g, function(e, t) {
		return Array(parseInt(t, 10) + 1).join(" ");
	}).replace(/<text:tab[^<>]*\/>/g, "	").replace(/<text:line-break\s*\/>|<text:line-break>\s*<\/text:line-break>/g, "\n").replace(/<[^<>]*>/g, ""))];
}
function Iy(e) {
	return e.replace(/<!\[CDATA\[([\s\S]*?)\]\]>|&(quot|apos|gt|lt|amp|#(\d+)|#x([\da-fA-F]+));/g, function(e, t, n, r, i) {
		if (t !== void 0) return t;
		if (n[0] !== "#") return cr[e];
		var a = parseInt(i || r, i ? 16 : 10);
		return a >= 0 && a <= 1114111 ? String.fromCodePoint(a) : e;
	});
}
function Ly(e) {
	return e.split("\"").map(function(e) {
		return "\"" + e + "\"";
	}).join("\\\"");
}
function Ry(e, t, n, r) {
	var i = n || Object.create(null), a = Br(e);
	Vr.lastIndex = 0, a = Mn(Pn(a, "<!--", "-->"));
	for (var o, s, c = "", l = "", u, d = 0, f = -1, p = "", m = !1; o = Vr.exec(a);) switch (o[3] = o[3].replace(/_[\s\S]*$/, "")) {
		case "styles":
			m = o[1] !== "/" && o[0].charAt(o[0].length - 2) !== "/";
			break;
		case "style":
			r && m && o[1] !== "/" && (u = G(o[0], !1), u.family == "table-cell" && u.name && (r[u.name] = u));
			break;
		case "number-style":
		case "currency-style":
		case "percentage-style":
		case "date-style":
		case "time-style":
		case "text-style":
			o[1] === "/" ? (s["truncate-on-overflow"] == "false" && (c.match(/h/) ? c = c.replace(/h+/, "[$&]") : c.match(/m/) ? c = c.replace(/m+/, "[$&]") : c.match(/s/) && (c = c.replace(/s+/, "[$&]"))), i[s.name] = c, c = "") : o[0].charAt(o[0].length - 2) !== "/" && (c = "", s = G(o[0], !1));
			break;
		case "boolean-style":
			o[1] === "/" ? (i[s.name] = "General", c = "") : o[0].charAt(o[0].length - 2) !== "/" && (c = "", s = G(o[0], !1));
			break;
		case "boolean":
			c += "General";
			break;
		case "text":
			o[1] === "/" ? (p = Iy(a.slice(f, Vr.lastIndex - o[0].length)), p == "%" && s[0] == "<number:percentage-style" ? c += "%" : c += Ly(p)) : o[0].charAt(o[0].length - 2) !== "/" && (f = Vr.lastIndex);
			break;
		case "day":
			switch (u = G(o[0], !1), u.style) {
				case "short":
					c += "d";
					break;
				case "long":
					c += "dd";
					break;
				default: c += "dd";
			}
			break;
		case "day-of-week":
			switch (u = G(o[0], !1), u.style) {
				case "short":
					c += "ddd";
					break;
				case "long":
					c += "dddd";
					break;
				default: c += "ddd";
			}
			break;
		case "era":
			switch (u = G(o[0], !1), u.style) {
				case "short":
					c += "ee";
					break;
				case "long":
					c += "eeee";
					break;
				default: c += "eeee";
			}
			break;
		case "hours":
			switch (u = G(o[0], !1), u.style) {
				case "short":
					c += "h";
					break;
				case "long":
					c += "hh";
					break;
				default: c += "hh";
			}
			break;
		case "minutes":
			switch (u = G(o[0], !1), u.style) {
				case "short":
					c += "m";
					break;
				case "long":
					c += "mm";
					break;
				default: c += "mm";
			}
			break;
		case "month":
			switch (u = G(o[0], !1), wr(u.textual) && (c += "mm"), u.style) {
				case "short":
					c += "m";
					break;
				case "long":
					c += "mm";
					break;
				default: c += "m";
			}
			break;
		case "seconds":
			switch (u = G(o[0], !1), u.style) {
				case "short":
					c += "s";
					break;
				case "long":
					c += "ss";
					break;
				default: c += "ss";
			}
			u["decimal-places"] && (c += "." + yn("0", +u["decimal-places"]));
			break;
		case "year":
			switch (u = G(o[0], !1), u.style) {
				case "short":
					c += "yy";
					break;
				case "long":
					c += "yyyy";
					break;
				default: c += "yy";
			}
			break;
		case "am-pm":
			c += "AM/PM";
			break;
		case "week-of-year":
		case "quarter":
			console.error("Excel does not support ODS format token " + o[3]);
			break;
		case "fill-character":
			o[1] === "/" ? (p = Iy(a.slice(f, Vr.lastIndex - o[0].length)), c += Ly(p) + "*") : o[0].charAt(o[0].length - 2) !== "/" && (f = Vr.lastIndex);
			break;
		case "scientific-number":
			if (o[1] === "/") break;
			u = G(o[0], !1), c += "0." + yn("0", +u["min-decimal-places"] || +u["decimal-places"] || 2) + yn("?", +u["decimal-places"] - u["min-decimal-places"] || 0) + "E" + (wr(u["forced-exponent-sign"]) ? "+" : "") + yn("0", +u["min-exponent-digits"] || 2);
			break;
		case "fraction":
			u = G(o[0], !1), +u["min-integer-digits"] ? c += yn("0", +u["min-integer-digits"]) : c += "#", c += " ", c += yn("?", +u["min-numerator-digits"] || 1), c += "/", +u["denominator-value"] ? c += u["denominator-value"] : c += yn("?", +u["min-denominator-digits"] || 1);
			break;
		case "currency-symbol":
			o[1] === "/" ? c += Ly(Iy(a.slice(f, Vr.lastIndex - o[0].length))) : o[0].charAt(o[0].length - 2) === "/" ? c += "$" : f = Vr.lastIndex;
			break;
		case "text-properties":
			switch (u = G(o[0], !1), (u.color || "").toLowerCase().replace("#", "")) {
				case "ff0000":
				case "red": c = "[Red]" + c;
			}
			break;
		case "text-content":
			c += "@";
			break;
		case "map":
			u = G(o[0], !1), dr(u.condition) == "value()>=0" ? u["apply-style-name"] && typeof i[u["apply-style-name"]] == "string" && (c = i[u["apply-style-name"]] + ";" + c) : console.error("ODS number format may be incorrect: " + u.condition);
			break;
		case "number":
			if (o[1] === "/") break;
			u = G(o[0], !1), l = "", l += yn("0", +u["min-integer-digits"] || 1), wr(u.grouping) && (l = lt(yn("#", Math.max(0, 4 - l.length)) + l)), (+u["min-decimal-places"] || +u["decimal-places"]) && (l += "."), +u["min-decimal-places"] && (l += yn("0", +u["min-decimal-places"] || 1)), +u["decimal-places"] - (+u["min-decimal-places"] || 0) && (l += yn("0", +u["decimal-places"] - (+u["min-decimal-places"] || 0)));
			for (var h = +u["display-factor"] || 1; h >= 1e3; h /= 1e3) l += ",";
			c += l;
			break;
		case "embedded-text": o[1] === "/" ? (p = Ly(Iy(a.slice(f, Vr.lastIndex - o[0].length))), d == 0 ? c += p : c = c.slice(0, d) + p + c.slice(d)) : o[0].charAt(o[0].length - 2) !== "/" && (f = Vr.lastIndex, d = -+G(o[0], !1).position || 0);
	}
	return i;
}
function zy(e, t, n) {
	var r = e == null ? "1" : dr(String(e)).trim(), i = /^\+?\d+$/.test(r) ? Number(r) : NaN;
	if (!Number.isSafeInteger(i) || i < 1) throw Error("Invalid ODS " + n + " repeat count");
	if (i > t) throw Error("ODS " + n + " repeat exceeds supported worksheet size");
	return i;
}
function By(e, t, n) {
	if (!e) return null;
	if (n.has(e)) return n.get(e);
	for (var r = [], i = e, a = null; i && !n.has(i);) {
		if (n.set(i, null), r.push(i), i["data-style-name"]) {
			a = i["data-style-name"];
			break;
		}
		i = i["parent-style-name"] && t[i["parent-style-name"]];
	}
	!a && i && (a = n.get(i));
	for (var o = 0; o < r.length; ++o) n.set(r[o], a);
	return a;
}
function Vy(e) {
	var t = /^\s*(-?[\d.]+)\s*(in|cm|mm|pt|pc|px)?\s*$/.exec(String(e || ""));
	if (!t) return 0;
	var n = parseFloat(t[1]);
	switch (t[2]) {
		case "in":
			n *= 96;
			break;
		case "cm":
			n *= 96 / 2.54;
			break;
		case "mm":
			n *= 96 / 25.4;
			break;
		case "pt":
			n *= 96 / 72;
			break;
		case "pc": n *= 16;
	}
	return Math.round(n);
}
function Hy(e, t, n, r) {
	var i = t || {};
	ye != null && i.dense == null && (i.dense = ye);
	var a = Br(e), o = D(a, ur, sh, !0), s = k(a, {
		attributes: G,
		decode: ur,
		convert: sh,
		address: _h,
		text: function(e) {
			return Fy(e)[0];
		}
	}), c = !1, l = I({
		attributes: G,
		decode: ur,
		address: _h,
		decodeRange: Ki
	}), u = [], d, f, p, m = "", h = 0, g, _, v = Object.create(null), y = [], b = {};
	i.dense && (b["!data"] = []);
	var x, S, C = { value: "" }, w = {}, T = "", E = 0, O, A = "", ee = 0, M = [], te = [], N = 0, re = 0, P = -1, F = -1, L = {
		s: {
			r: 1e6,
			c: 1e7
		},
		e: {
			r: 0,
			c: 0
		}
	}, ie = 0, R = n || Object.create(null), ae = Object.create(null), z = r || Object.create(null), oe = !1, se = /* @__PURE__ */ new WeakMap(), ce = [], B = 0, le = null;
	function ue(e) {
		return By(e && (ae[e] || z[e]), z, se);
	}
	var de = [], fe = {}, pe = 0, me = 0, he = [], ge = 1, _e = 1, ve = 0, be = 1404e4, xe = [], Se = {}, Ce = {}, we = null, Te = {}, V = [], Ee = {
		Names: [],
		WBProps: {},
		Sheets: []
	}, De = {}, Oe = ["", ""], ke = [], Ae = {}, je = "", Me = 0, Ne = !1, Pe = !1, H = 0;
	for (Vr.lastIndex = 0, a = Mn(Pn(a, "<!--", "-->")); x = Vr.exec(a);) switch (x[3] = x[3].replace(/_[\s\S]*$/, "")) {
		case "table":
		case "工作表":
			x[1] === "/" ? (L.e.c >= L.s.c && L.e.r >= L.s.r ? b["!ref"] = qi(L) : b["!ref"] = "A1:A1", i.sheetRows > 0 && i.sheetRows <= L.e.r && (b["!fullref"] = b["!ref"], L.e.r = i.sheetRows - 1, b["!ref"] = qi(L)), de.length && (b["!merges"] = de), he.length && (b["!rows"] = he), xe.length && (b["!cols"] = xe), g.name = g.名称 || g.name, typeof g.name == "string" && (g.name = ur(g.name)), typeof JSON < "u" && JSON.stringify(g), y.push(g.name), v[g.name] = b, Ee.Sheets.push({
				name: g.name,
				Hidden: +!!Te[g["style-name"]]
			}), Pe = !1) : x[0].charAt(x[0].length - 2) !== "/" && (g = G(x[0], !1), P = F = -1, L.s.r = L.s.c = 1e7, L.e.r = L.e.c = 0, b = {}, i.dense && (b["!data"] = []), de = [], he = [], xe = [], ce = [], B = 0, le = null, Pe = !0);
			break;
		case "table-row-group":
			x[1] === "/" ? --ie : ++ie;
			break;
		case "table-row":
		case "行":
			if (x[1] === "/") {
				P += ge, ge = 1;
				break;
			}
			if (_ = G(x[0], !1), le = ue(_["default-cell-style-name"]), _.行号 ? P = _.行号 - 1 : P == -1 && (P = 0), ge = zy(_["number-rows-repeated"], 1048576 - P, "row"), ge <= 1e3) {
				var Fe = Ce[_["style-name"]], Ie = _.visibility == "collapse", Le = _.visibility == "filter";
				if (Fe || Ie || Le) for (H = 0; H < ge; ++H) he[P + H] || (he[P + H] = {}), Fe && (he[P + H].hpx = Fe), Ie && (he[P + H].hidden = !0), Le && (he[P + H].filtered = !0);
			}
			if (ge < 10) for (H = 0; H < ge; ++H) ie > 0 && (he[P + H] = { level: ie });
			x[0].charAt(x[0].length - 2) === "/" && (P += ge, ge = 1), F = -1;
			break;
		case "covered-table-cell":
			if (x[1] !== "/") {
				if (++F, C = G(x[0], !1), _e = zy(C["number-columns-repeated"], 16384 - F, "column"), C["content-validation-name"] && j(b, s, C["content-validation-name"], P, F, ge, _e, ur), i.sheetStubs) {
					for (; _e-- > 0;) i.dense ? (b["!data"][P] || (b["!data"][P] = []), b["!data"][P][F] = { t: "z" }) : b[Gi({
						r: P,
						c: F
					})] = { t: "z" }, ++F;
					--F;
				} else F += _e - 1;
			}
			T = "", M = [];
			break;
		case "table-cell":
		case "数据":
			if (x[1] !== "/" && s.size) {
				var Re = G(x[0], !1);
				Re["content-validation-name"] && j(b, s, Re["content-validation-name"], P, F + 1, ge, zy(Re["number-columns-repeated"], 16383 - F, "column"), ur);
			}
			var ze = x[0].charAt(x[0].length - 2) === "/";
			if (ze) {
				C = G(x[0], !1);
				var Be = C.数据类型 || C["value-type"];
				if (!C.formula && (!Be || Be === "void") && !C["number-columns-spanned"] && !C["number-rows-spanned"]) {
					F += zy(C["number-columns-repeated"], 16383 - F, "column"), De = {};
					break;
				}
			}
			if (x[1] !== "/") {
				++F, T = A = "", E = ee = 0, M = [], te = [], N = re = 0, _e = 1;
				var Ve = ge ? P + ge - 1 : P;
				F > L.e.c && (L.e.c = F), F < L.s.c && (L.s.c = F), P < L.s.r && (L.s.r = P), Ve > L.e.r && (L.e.r = Ve), C = G(x[0], !1), w = or(x[0], !0), ke = [], Ae = {}, S = {
					t: C.数据类型 || C["value-type"],
					v: null
				};
				var He = ue(C["style-name"]) || le;
				if (He && R[He] && (S.z = R[He]), i.cellFormula) {
					if (C.formula && (C.formula = ur(C.formula)), C["number-matrix-columns-spanned"] && C["number-matrix-rows-spanned"] && (pe = parseInt(C["number-matrix-rows-spanned"], 10) || 0, me = parseInt(C["number-matrix-columns-spanned"], 10) || 0, fe = {
						s: {
							r: P,
							c: F
						},
						e: {
							r: P + pe - 1,
							c: F + me - 1
						}
					}, S.F = qi(fe), V.push([fe, S.F])), C.formula) S.f = o(C.formula, x.index);
					else for (H = 0; H < V.length; ++H) P >= V[H][0].s.r && P <= V[H][0].e.r && F >= V[H][0].s.c && F <= V[H][0].e.c && (S.F = V[H][1]);
				}
				(C["number-columns-spanned"] || C["number-rows-spanned"]) && (pe = parseInt(C["number-rows-spanned"] || "1", 10) || 1, me = parseInt(C["number-columns-spanned"] || "1", 10) || 1, pe * me > 1 && (fe = {
					s: {
						r: P,
						c: F
					},
					e: {
						r: P + pe - 1,
						c: F + me - 1
					}
				}, de.push(fe)));
				var Ue = zy(C["number-columns-repeated"], 16384 - F, "column");
				switch (_e = Ue, F + _e - 1 > L.e.c && (L.e.c = F + _e - 1), S.t) {
					case "boolean":
						S.t = "b", S.v = wr(C["boolean-value"]) || +C["boolean-value"] >= 1;
						break;
					case "float":
						S.t = "n", S.v = parseFloat(C.value);
						break;
					case "percentage":
						S.t = "n", S.v = parseFloat(C.value);
						break;
					case "currency":
						S.t = "n", S.v = parseFloat(C.value);
						break;
					case "date":
						S.t = "d", S.v = gn(C["date-value"], Ee.WBProps.date1904), i.cellDates || (S.t = "n", S.v = un(S.v, Ee.WBProps.date1904)), S.z || (S.z = "m/d/yy");
						break;
					case "time":
						S.t = "n", S.v = fn(C["time-value"]) / 86400, i.cellDates && (S.v = dn(S.v), S.t = typeof S.v == "number" ? "n" : "d"), S.z || (S.z = "HH:MM:SS");
						break;
					case "number":
						S.t = "n", S.v = parseFloat(C.数据数值);
						break;
					default: if (S.t === "string" || S.t === "text" || !S.t) S.t = "s", C["string-value"] != null && (T = ur(C["string-value"]), M = []);
					else throw Error("Unsupported value type " + S.t);
				}
			}
			if (x[1] === "/" || ze) {
				if (Ne = !1, w["calcext:value-type"] == "error" && ao[T] != null && (S.t = "e", S.w = T, S.v = ao[T]), S.t === "s" && (S.v = T || "", M.length && (S.R = M), Ne = E == 0 && C["string-value"] == null && !S.f), De.Target && (S.l = De), ke.length > 0 && (S.c = ke, ke = []), T && i.cellText !== !1 && (S.w = T), Ne && (S.t = "z", delete S.v), (!Ne || i.sheetStubs) && !(i.sheetRows && i.sheetRows <= P)) {
					if (ve += ge * Ue, ve > be) throw Error("ODS repeat exceeds supported worksheet cell count");
					for (var We = 0; We < ge; ++We) {
						i.dense && !b["!data"][P + We] && (b["!data"][P + We] = []);
						for (var Ge = 0; Ge < Ue; ++Ge) {
							var Ke = We == ge - 1 && Ge == Ue - 1 ? S : vn(S), qe = He || ce[F + Ge];
							qe && R[qe] && (Ke.z = R[qe]), i.cellDates && Ke.t === "n" && (C.数据类型 || C["value-type"]) === "float" && Ke.z && Nt(Ke.z) && (Ke.v = dn(Ke.v + (Ee.WBProps.date1904 ? 1462 : 0)), Ke.t = typeof Ke.v == "number" ? "n" : "d"), i.dense ? b["!data"][P + We][F + Ge] = Ke : b[Gi({
								r: P + We,
								c: F + Ge
							})] = Ke;
						}
						L.e.c <= F && (L.e.c = F);
					}
				}
				_e = Ue, F += _e - 1, _e = 0, S = {}, T = "", M = [];
			}
			De = {};
			break;
		case "document":
		case "document-content":
		case "电子表格文档":
		case "spreadsheet":
		case "主体":
		case "scripts":
		case "styles":
		case "font-face-decls":
		case "master-styles":
			if (x[3] === "styles" && (oe = x[1] !== "/" && x[0].charAt(x[0].length - 2) !== "/"), x[1] === "/") {
				if ((d = u.pop())[0] !== x[3]) throw "Bad state: " + d;
			} else x[0].charAt(x[0].length - 2) !== "/" && u.push([x[3], !0]);
			break;
		case "annotation":
			if (x[1] === "/") {
				if ((d = u.pop())[0] !== x[3]) throw "Bad state: " + d;
				Ae.t = T, M.length && (Ae.R = M), Ae.a = je, ke.push(Ae), T = A, E = ee, M = te, N = re;
			} else if (x[0].charAt(x[0].length - 2) !== "/") {
				u.push([x[3], !1]);
				var Je = G(x[0], !0);
				Je.display && wr(Je.display) || (ke.hidden = !0), A = T, ee = E, te = M, T = "", E = 0, M = [], re = N, N = 0;
			}
			je = "", Me = 0;
			break;
		case "creator":
			x[1] === "/" ? je = a.slice(Me, x.index) : Me = x.index + x[0].length;
			break;
		case "settings":
			if (c = !0, x[1] === "/") {
				if ((d = u.pop())[0] !== x[3]) throw "Bad state: " + d;
			} else x[0].charAt(x[0].length - 2) !== "/" && u.push([x[3], !1]);
			break;
		case "meta":
		case "元数据":
		case "config-item-set":
		case "config-item-map-indexed":
		case "config-item-map-entry":
		case "config-item-map-named":
		case "shapes":
		case "frame":
		case "text-box":
		case "image":
		case "data-pilot-tables":
		case "list-style":
		case "form":
		case "dde-links":
		case "event-listeners":
		case "chart":
			if (x[1] === "/") {
				if ((d = u.pop())[0] !== x[3]) throw "Bad state: " + d;
			} else x[0].charAt(x[0].length - 2) !== "/" && u.push([x[3], !1]);
			T = "", E = 0, M = [], N = 0;
			break;
		case "scientific-number":
		case "currency-symbol":
		case "fill-character": break;
		case "text-style":
		case "boolean-style":
		case "number-style":
		case "currency-style":
		case "percentage-style":
		case "date-style":
		case "time-style":
			if (x[1] === "/") {
				var Ye = Vr.lastIndex;
				Ry(a.slice(p, Vr.lastIndex), t, R), Vr.lastIndex = Ye;
			} else x[0].charAt(x[0].length - 2) !== "/" && (p = Vr.lastIndex - x[0].length);
			break;
		case "script": break;
		case "libraries": break;
		case "automatic-styles": break;
		case "default-style":
		case "page-layout": break;
		case "style":
			var U = G(x[0], !1);
			we = x[1] === "/" ? null : U, U.family == "table-cell" && U.name && ((oe ? z : ae)[U.name] = U);
			break;
		case "map": break;
		case "font-face": break;
		case "paragraph-properties": break;
		case "table-properties":
			we && we.family == "table" && we.name && G(x[0], !1).display == "false" && (Te[we.name] = !0);
			break;
		case "table-column-properties":
			if (we && we.family == "table-column" && we.name) {
				var Xe = G(x[0], !1);
				Xe["column-width"] && Xe["use-optimal-column-width"] !== "true" && (Se[we.name] = Vy(Xe["column-width"]));
			}
			break;
		case "table-row-properties":
			if (we && we.family == "table-row" && we.name) {
				var Ze = G(x[0], !1);
				Ze["row-height"] && Ze["use-optimal-row-height"] !== "true" && (Ce[we.name] = Vy(Ze["row-height"]));
			}
			break;
		case "table-cell-properties": break;
		case "number": break;
		case "fraction": break;
		case "day":
		case "month":
		case "year":
		case "era":
		case "day-of-week":
		case "week-of-year":
		case "quarter":
		case "hours":
		case "minutes":
		case "seconds":
		case "am-pm": break;
		case "boolean": break;
		case "text":
			if (x[0].slice(-2) === "/>") break;
			if (x[1] === "/") switch (u[u.length - 1][0]) {
				case "number-style":
				case "date-style":
				case "time-style": m += a.slice(h, x.index);
			}
			else h = x.index + x[0].length;
			break;
		case "named-range":
			if (x[1] === "/" || (f = G(x[0], !1), typeof f.name != "string" || typeof f["cell-range-address"] != "string")) break;
			var Qe = ur(f.name), $e = ur(f["cell-range-address"]);
			if (!Qe.trim() || !$e.trim()) break;
			Oe = _h($e);
			var et = {
				Name: Qe,
				Ref: Oe[0] + "!" + Oe[1]
			};
			Pe && (et.Sheet = y.length), Ee.Names.push(et);
			break;
		case "text-content": break;
		case "text-properties": break;
		case "embedded-text": break;
		case "body":
		case "电子表格": break;
		case "forms": break;
		case "table-column":
			if (x[1] !== "/") {
				var tt = G(x[0], !1), nt = zy(tt["number-columns-repeated"], 16384 - B, "column"), rt = ue(tt["default-cell-style-name"]);
				if (rt) for (H = 0; H < nt; ++H) ce[B + H] = rt;
				var it = Se[tt["style-name"]], at = tt.visibility == "collapse";
				if ((it || at) && nt <= 1024) for (H = 0; H < nt; ++H) xe[B + H] = at ? { hidden: !0 } : { wpx: it }, at && it && (xe[B + H].wpx = it);
				B += nt;
			}
			break;
		case "table-header-rows": break;
		case "table-rows": break;
		case "table-column-group": break;
		case "table-header-columns": break;
		case "table-columns": break;
		case "null-date":
			f = G(x[0], !1), f["date-value"] === "1904-01-01" && (Ee.WBProps.date1904 = !0);
			break;
		case "graphic-properties": break;
		case "calculation-settings": break;
		case "named-expressions": break;
		case "label-range": break;
		case "label-ranges": break;
		case "named-expression":
			if (x[1] === "/" || (f = G(x[0], !1), typeof f.name != "string" || typeof f.expression != "string")) break;
			var ot = {
				Name: ur(f.name),
				Ref: o(ur(f.expression), x.index)
			};
			Pe && (ot.Sheet = y.length), Ee.Names.push(ot);
			break;
		case "sort": break;
		case "sort-by": break;
		case "sort-groups": break;
		case "tab": break;
		case "line-break": break;
		case "span": break;
		case "p":
		case "文本串":
			if (["master-styles"].indexOf(u[u.length - 1][0]) > -1) break;
			var st = !C || !C["string-value"] || u.some(function(e) {
				return e[0] === "annotation";
			});
			if (x[1] === "/" && st) {
				var ct = Fy(a.slice(E, x.index), O);
				T = (N++ > 0 ? T + "\n" : "") + ct[0];
			} else x[0].slice(-2) == "/>" ? st && (T = N++ > 0 ? T + "\n" : "") : (O = G(x[0], !1), E = x.index + x[0].length);
			break;
		case "s": break;
		case "database-range":
			l.tag(x[0], x[3], x[1] === "/");
			break;
		case "date": break;
		case "object": break;
		case "title":
		case "标题": break;
		case "desc": break;
		case "binary-data": break;
		case "table-source": break;
		case "scenario": break;
		case "iteration": break;
		case "content-validations": break;
		case "content-validation": break;
		case "help-message": break;
		case "error-message": break;
		case "database-ranges": break;
		case "filter":
			l.tag(x[0], x[3], x[1] === "/");
			break;
		case "filter-and":
			l.tag(x[0], x[3], x[1] === "/");
			break;
		case "filter-or":
			l.tag(x[0], x[3], x[1] === "/");
			break;
		case "filter-condition":
			l.tag(x[0], x[3], x[1] === "/");
			break;
		case "filter-set-item":
			l.tag(x[0], x[3], x[1] === "/");
			break;
		case "list-level-style-bullet": break;
		case "list-level-style-number": break;
		case "list-level-properties": break;
		case "sender-firstname":
		case "sender-lastname":
		case "sender-initials":
		case "sender-title":
		case "sender-position":
		case "sender-email":
		case "sender-phone-private":
		case "sender-fax":
		case "sender-company":
		case "sender-phone-work":
		case "sender-street":
		case "sender-city":
		case "sender-postal-code":
		case "sender-country":
		case "sender-state-or-province":
		case "author-name":
		case "author-initials":
		case "chapter":
		case "file-name":
		case "template-name":
		case "sheet-name": break;
		case "event-listener": break;
		case "initial-creator":
		case "creation-date":
		case "print-date":
		case "generator":
		case "document-statistic":
		case "user-defined":
		case "editing-duration":
		case "editing-cycles": break;
		case "config-item": break;
		case "page-number": break;
		case "page-count": break;
		case "time": break;
		case "cell-range-source": break;
		case "detective": break;
		case "operation": break;
		case "highlighted-range": break;
		case "data-pilot-table":
		case "source-cell-range":
		case "source-service":
		case "data-pilot-field":
		case "data-pilot-level":
		case "data-pilot-subtotals":
		case "data-pilot-subtotal":
		case "data-pilot-members":
		case "data-pilot-member":
		case "data-pilot-display-info":
		case "data-pilot-sort-info":
		case "data-pilot-layout-info":
		case "data-pilot-field-reference":
		case "data-pilot-groups":
		case "data-pilot-group":
		case "data-pilot-group-member": break;
		case "rect": break;
		case "dde-connection-decls":
		case "dde-connection-decl":
		case "dde-link":
		case "dde-source": break;
		case "properties": break;
		case "property": break;
		case "a":
			if (x[1] !== "/") {
				if (De = G(x[0], !1), !De.href) break;
				if (De.Target = ur(De.href), delete De.href, De.Target.charAt(0) == "#" && De.Target.indexOf(".") > -1) {
					Oe = _h(De.Target.slice(1));
					var lt = Oe[0];
					lt && lt.charAt(0) != "'" && !/^[A-Za-z_][\w.]*$/.test(lt) && (lt = "'" + lt.replace(/'/g, "''") + "'"), De.Target = "#" + lt + "!" + Oe[1];
				} else De.Target.match(/^\.\.[\\\/]/) && (De.Target = De.Target.slice(3));
			}
			break;
		case "table-protection": break;
		case "data-pilot-grand-total": break;
		case "office-document-common-attrs": break;
		default: switch (x[2]) {
			case "dc:":
			case "calcext:":
			case "loext:":
			case "ooo:":
			case "chartooo:":
			case "draw:":
			case "style:":
			case "chart:":
			case "form:":
			case "uof:":
			case "表:":
			case "字:": break;
			default: if (i.WTF) throw Error(x);
		}
	}
	l.apply(v);
	var ut = {
		Sheets: v,
		SheetNames: y,
		Workbook: Ee
	};
	return c && (ut.PuterSettings = ne(a, ur)), i.bookSheets && delete ut.Sheets, ut;
}
function Uy(e, t) {
	t ||= {}, Wn(e, "META-INF/manifest.xml") && yo(Kn(e, "META-INF/manifest.xml"), t);
	var n = qn(e, "styles.xml", !0), r = Object.create(null), i = n && Ry(kr(n), t, null, r), a = qn(e, "content.xml");
	if (!a) throw Error("Missing content.xml in ODS / UOF file");
	var o = Hy(kr(a), t, i, r);
	Wn(e, "meta.xml") && (o.Props = Eo(Kn(e, "meta.xml")));
	var s = Wn(e, "settings.xml") && qn(e, "settings.xml");
	return s && (o.PuterSettings = ne(kr(s), ur)), o.bookType = "ods", o;
}
function Wy(e, t) {
	var n = Hy(e, t);
	return n.bookType = "fods", n;
}
var Gy = /* @__PURE__ */ (function() {
	var e = [
		"<office:master-styles>",
		"<style:master-page style:name=\"mp1\" style:page-layout-name=\"mp1\">",
		"<style:header/>",
		"<style:header-left style:display=\"false\"/>",
		"<style:footer/>",
		"<style:footer-left style:display=\"false\"/>",
		"</style:master-page>",
		"</office:master-styles>"
	].join(""), t = "<office:document-styles " + Lr({
		"xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
		"xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
		"xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
		"xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
		"xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
		"xmlns:fo": "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
		"xmlns:xlink": "http://www.w3.org/1999/xlink",
		"xmlns:dc": "http://purl.org/dc/elements/1.1/",
		"xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
		"xmlns:svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
		"xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
		"office:version": "1.2"
	}) + ">" + e + "</office:document-styles>";
	return function() {
		return er + t;
	};
})();
function Ky(e, t) {
	for (var n = "", r = t + 1; r < e.length; ++r) if (e[r] !== "\"") n += e[r];
	else if (e[r + 1] === "\"") n += "\"", ++r;
	else return {
		text: n,
		end: r
	};
	throw Error("Cannot export ODS number format: unterminated quoted literal");
}
function qy(e, t) {
	var n = "number", r = "", i = { "style:name": t }, a = "", o = 0;
	e = e.replace(/"[$]"/g, "$");
	j: {
		for (var s = 0, c = !1; s < e.length; ++s) {
			var l = e[s];
			if (l === "\"") c = !c;
			else if (!c) {
				if (l === "\\" || l === "_" || l === "*") ++s;
				else if (l === ";") break;
				else if (l === "[") {
					var u = e.indexOf("]", s + 1);
					u !== -1 && (s = u);
				}
			}
		}
		if (c) throw Error("Cannot export ODS number format: unterminated quoted literal");
		if (s < e.length && (e = e.slice(0, s)), e = e.replace(/("(?:[^"]|"")*")|\[\$([^\]\-]*)(?:-[^\]]*)?\]|[_*]./g, function(e, t, n) {
			return t || (n == null ? "" : "\"" + n + "\"");
		}).replace(/"[$]"/g, "$"), e == "@") {
			n = "text", r = "<number:text-content/>";
			break j;
		}
		if (e[0] == "$" && (n = "currency"), e[o] == "\"") {
			a = "";
			var d = Ky(e, o);
			a += d.text, o = d.end, e[o + 1] == "*" ? (o++, r += "<number:fill-character>" + mr(a.replace(/""/g, "\"")) + "</number:fill-character>") : r += "<number:text>" + mr(a.replace(/""/g, "\"")) + "</number:text>", e = e.slice(o + 1), o = 0;
		}
		var f = e.match(/# (\?+)\/(\?+)/);
		if (f) {
			r += K("number:fraction", null, {
				"number:min-integer-digits": 0,
				"number:min-numerator-digits": f[1].length,
				"number:max-denominator-value": Math.max(+f[1].replace(/./g, "9"), +f[2].replace(/./g, "9"))
			});
			break j;
		}
		if (f = e.match(/# (\?+)\/(\d+)/)) {
			r += K("number:fraction", null, {
				"number:min-integer-digits": 0,
				"number:min-numerator-digits": f[1].length,
				"number:denominator-value": +f[2]
			});
			break j;
		}
		if (f = e.match(/(?:^|[^#0,.])([#0][0#,]*)(|\.[0#]+)%/)) {
			n = "percentage", r += K("number:number", null, {
				"number:decimal-places": f[2] ? f[2].length - 1 : 0,
				"number:min-decimal-places": (f[2].match(/0/g) || []).length,
				"number:min-integer-digits": (f[1].match(/0/g) || []).length,
				"number:grouping": f[1].indexOf(",") > -1 ? "true" : "false"
			}) + "<number:text>%</number:text>";
			break j;
		}
		var p = !1;
		if ([
			"y",
			"m",
			"d"
		].indexOf(e[0]) > -1) {
			n = "date";
			k: for (; o < e.length; ++o) switch (a = e[o].toLowerCase()) {
				case "h":
				case "s":
					p = !0, --o;
					break k;
				case "m": l: for (var m = o + 1; m < e.length; ++m) switch (e[m]) {
					case "y":
					case "d": break l;
					case "h":
					case "s":
						p = !0, --o;
						break k;
				}
				case "y":
				case "d":
					for (; (e[++o] || "").toLowerCase() == a[0];) a += a[0];
					switch (--o, a) {
						case "y":
						case "yy":
							r += "<number:year/>";
							break;
						case "yyy":
						case "yyyy":
							r += "<number:year number:style=\"long\"/>";
							break;
						case "mmmmm": console.error("ODS has no equivalent of format |mmmmm|");
						case "m":
						case "mm":
						case "mmm":
						case "mmmm":
							r += "<number:month number:style=\"" + (a.length % 2 ? "short" : "long") + "\" number:textual=\"" + (a.length >= 3 ? "true" : "false") + "\"/>";
							break;
						case "d":
						case "dd":
							r += "<number:day number:style=\"" + (a.length % 2 ? "short" : "long") + "\"/>";
							break;
						case "ddd":
						case "dddd": r += "<number:day-of-week number:style=\"" + (a.length % 2 ? "short" : "long") + "\"/>";
					}
					break;
				case "\"":
					var d = Ky(e, o);
					a += d.text, o = d.end, r += "<number:text>" + mr(a.slice(1).replace(/""/g, "\"")) + "</number:text>";
					break;
				case "\\":
					a = e[++o], r += "<number:text>" + mr(a) + "</number:text>";
					break;
				case "/":
				case ":":
				case "-":
				case " ":
				case ",":
				case ".":
					r += "<number:text>" + mr(a) + "</number:text>";
					break;
				default: console.error("unrecognized character " + a + " in ODF format " + e);
			}
			if (!p) break j;
			e = e.slice(o + 1), o = 0;
		}
		if (e.match(/^\[?[hms]/)) {
			for (n == "number" && (n = "time"), e.match(/\[/) && (e = e.replace(/[\[\]]/g, ""), i["number:truncate-on-overflow"] = "false"); o < e.length; ++o) switch (a = e[o].toLowerCase()) {
				case "h":
				case "m":
				case "s":
					for (; (e[++o] || "").toLowerCase() == a[0];) a += a[0];
					switch (--o, a) {
						case "h":
						case "hh":
							r += "<number:hours number:style=\"" + (a.length % 2 ? "short" : "long") + "\"/>";
							break;
						case "m":
						case "mm":
							r += "<number:minutes number:style=\"" + (a.length % 2 ? "short" : "long") + "\"/>";
							break;
						case "s":
						case "ss":
							if (e[o + 1] == ".") do
								a += e[o + 1], ++o;
							while (e[o + 1] == "0");
							r += "<number:seconds number:style=\"" + (a.match("ss") ? "long" : "short") + "\"" + (a.match(/\./) ? " number:decimal-places=\"" + (a.match(/0+/) || [""])[0].length + "\"" : "") + "/>";
					}
					break;
				case "\"":
					var d = Ky(e, o);
					a += d.text, o = d.end, r += "<number:text>" + mr(a.slice(1).replace(/""/g, "\"")) + "</number:text>";
					break;
				case "/":
				case ":":
				case "-":
				case " ":
				case ",":
				case ".":
					r += "<number:text>" + mr(a) + "</number:text>";
					break;
				case "a":
					if (e.slice(o, o + 3).toLowerCase() == "a/p") {
						r += "<number:am-pm/>", o += 2;
						break;
					}
					if (e.slice(o, o + 5).toLowerCase() == "am/pm") {
						r += "<number:am-pm/>", o += 4;
						break;
					}
				default: console.error("unrecognized character " + a + " in ODF format " + e);
			}
			break j;
		}
		if (e.indexOf(/\$/) > -1 && (n = "currency"), e[0] == "$" && (r += "<number:currency-symbol number:language=\"en\" number:country=\"US\">$</number:currency-symbol>", e = e.slice(1), o = 0), o = 0, e[o] == "\"") {
			var d = Ky(e, o);
			a += d.text, o = d.end, e[o + 1] == "*" ? (o++, r += "<number:fill-character>" + mr(a.replace(/""/g, "\"")) + "</number:fill-character>") : r += "<number:text>" + mr(a.replace(/""/g, "\"")) + "</number:text>", e = e.slice(o + 1), o = 0;
		}
		var h = e.match(/([#0][0#,]*)(\.[0#]*|)(E[+]?0*|)/i);
		if (!h || !h[0]) console.error("Could not find numeric part of " + e);
		else {
			var g = h[1].replace(/,/g, ""), _ = (h[1].match(/,+$/) || [""])[0].length, v = e.slice(h.index + h[0].length).match(/^,+/);
			v && (_ += v[0].length), r += "<number:" + (h[3] ? "scientific-" : "") + "number number:min-integer-digits=\"" + (g.indexOf("0") == -1 ? "0" : g.length - g.indexOf("0")) + "\"" + (/[#0],[#0]/.test(h[1]) ? " number:grouping=\"true\"" : "") + (h[2] && " number:decimal-places=\"" + (h[2].length - 1) + "\"" || " number:decimal-places=\"0\"") + (_ ? " number:display-factor=\"" + 1e3 ** _ + "\"" : "") + (h[3] && h[3].indexOf("+") > -1 ? " number:forced-exponent-sign=\"true\"" : "") + (h[3] ? " number:min-exponent-digits=\"" + h[3].match(/0+/)[0].length + "\"" : "") + "></number:" + (h[3] ? "scientific-" : "") + "number>", o = h.index + h[0].length + (v ? v[0].length : 0);
		}
		for (var y = ""; e[o] == " ";) y += " ", ++o;
		if (e[o] == "\"") {
			a = "";
			var d = Ky(e, o);
			a += d.text, o = d.end, r += "<number:text>" + mr(y + a.replace(/""/g, "\"")) + "</number:text>";
		}
	}
	return r ? K("number:" + n + "-style", r, i) : (console.error("Could not generate ODS number format for |" + e + "|"), "");
}
function Jy(e, t, n) {
	for (var r = [], i = 0; i < e.length; ++i) {
		var a = e[i];
		a && a.Sheet == (n == -1 ? null : n) && r.push(a);
	}
	return r.length ? "      <table:named-expressions>\n" + r.map(function(e) {
		var r = String(e.Ref || "").replace(/^=/, ""), i = dh.exec(r);
		if (!i || !i[1] || i[0].length != r.length) {
			var a = t[n == -1 ? 0 : n] || "Sheet1";
			return /^[A-Za-z_][A-Za-z0-9_]*$/.test(a) || (a = "'" + a.replace(/'/g, "''") + "'"), "        " + K("table:named-expression", null, {
				"table:name": mr(e.Name),
				"table:expression": mr(ph(r)),
				"table:base-cell-address": mr("$" + a + ".$A$1")
			});
		}
		var o = (n == -1 ? "$" : "") + vh(r), s = mh(mh(o, ":")[0], ".");
		return s[s.length - 1] = "$A$1", "        " + K("table:named-range", null, {
			"table:name": mr(e.Name),
			"table:cell-range-address": mr(o),
			"table:base-cell-address": mr(s.join("."))
		});
	}).join("\n") + "\n      </table:named-expressions>\n" : "";
}
function Yy(e) {
	for (var t = [], n = 0; n < e.SheetNames.length; ++n) {
		var r = e.SheetNames[n], i = e.Sheets[r];
		if (i) for (var a = [i["!autofilter"]].concat(i["!filters"] || []).filter(function(e) {
			return e && e.ref;
		}), o = 0; o < a.length; ++o) {
			var s = a[o], c = "'" + r.replace(/'/g, "''") + "'";
			t.push(K("table:database-range", L(s, Ki, mr) || null, {
				"table:name": "Filter_" + n + "_" + o,
				"table:target-range-address": mr("$" + vh(c + "!" + Ji(s.ref))),
				"table:contains-header": "true",
				"table:display-filter-buttons": s.showButtons === !1 ? "false" : "true",
				"table:orientation": "column"
			}));
		}
	}
	return t.length ? "<table:database-ranges>" + t.join("") + "</table:database-ranges>" : "";
}
var Xy = /* @__PURE__ */ (function() {
	var e = function(e, t) {
		return mr(e).replace(/  +/g, function(e) {
			return "<text:s text:c=\"" + e.length + "\"/>";
		}).replace(/\t/g, "<text:tab/>").replace(/\n/g, t ? "<text:line-break/>" : "</text:p><text:p>").replace(/^ /, "<text:s/>").replace(/ $/, "<text:s/>");
	}, t = "          <table:table-cell />\n", n = function(n, r, i, a, o, s) {
		var c = [], l = (r.Workbook || {}).Sheets && r.Workbook.Sheets[i] && r.Workbook.Sheets[i].Hidden;
		c.push("      <table:table table:name=\"" + mr(r.SheetNames[i]) + "\" table:style-name=\"" + (l ? "ta2" : "ta1") + "\">\n");
		var u = 0, d = 0, f = Ki(n["!ref"] || "A1"), p = n["!merges"] || [], m = 0, h = n["!validations"] && n["!validations"].length ? y(n["!validations"], f, i) : null, g = h ? h.lastRow : f.e.r, _ = h ? h.lastCol : f.e.c;
		if (n["!cols"]) {
			for (var v = n["!cols"].length - 1; v > _; --v) if (n["!cols"][v]) {
				_ = v;
				break;
			}
		}
		var b = n["!data"] != null, x = function(e) {
			return n["!cols"] && n["!cols"][e] && n["!cols"][e].ods != null ? "co" + n["!cols"][e].ods : null;
		}, S = function(e) {
			return !!(n["!cols"] && n["!cols"][e] && n["!cols"][e].hidden);
		};
		for (d = 0; d <= _;) {
			var C = x(d), w = S(d), T = 1;
			if (!n["!cols"]) T = _ - d + 1;
			else for (; d + T <= _ && x(d + T) === C && S(d + T) === w;) ++T;
			var E = {};
			C && (E["table:style-name"] = C), w && (E["table:visibility"] = "collapse"), T > 1 && (E["table:number-columns-repeated"] = T), c.push("        " + K("table:table-column", null, E) + "\n"), d += T;
		}
		var D = "", O = n["!rows"] || [], k = function(e) {
			return O[e] ? " table:style-name=\"ro" + O[e].ods + "\"" + (O[e].hidden ? " table:visibility=\"collapse\"" : O[e].filtered ? " table:visibility=\"filter\"" : "") : "";
		}, A = {};
		if (!b) {
			for (var j in n) if (j.charCodeAt(0) !== 33) {
				var ee = Wi(j);
				A[ee.r] = 1;
			}
		}
		var M = function(e) {
			for (var t = 0; t < p.length; ++t) if (p[t].s.r <= e && p[t].e.r >= e) return !0;
			return !1;
		}, te = function(e, t) {
			if (n[Gi({
				r: e,
				c: t
			})]) return !1;
			for (var r = 0; r < p.length; ++r) if (p[r].s.r <= e && p[r].e.r >= e && p[r].s.c <= t && p[r].e.c >= t) return !1;
			return !0;
		};
		for (u = 0; u < f.s.r; ++u) D = k(u), c.push("        <table:table-row" + D + "></table:table-row>\n");
		for (; u <= g; ++u) {
			if (!b && !h && !A[u] && !O[u] && !M(u)) {
				for (var ne = u; ne + 1 <= g && !A[ne + 1] && !O[ne + 1] && !M(ne + 1);) ++ne;
				var N = ne - u + 1;
				c.push("        <table:table-row" + (N > 1 ? " table:number-rows-repeated=\"" + N + "\"" : "") + "><table:table-cell table:number-columns-repeated=\"" + (_ + 1) + "\"/></table:table-row>\n"), u = ne;
				continue;
			}
			var re = h ? h.rows(u) : 1;
			for (D = k(u), re > 1 && (D += " table:number-rows-repeated=\"" + re + "\""), c.push("        <table:table-row" + D + ">\n"), d = 0; d < f.s.c; ++d) c.push(t);
			for (; d <= _; ++d) {
				var P = !1, F = {}, I = "", L = h ? h.cell(u, d) : null;
				for (L && L.name && (F["table:content-validation-name"] = L.name), L && L.count > 1 && (F["table:number-columns-repeated"] = L.count), m = 0; m != p.length; ++m) if (!(p[m].s.c > d) && !(p[m].s.r > u) && !(p[m].e.c < d) && !(p[m].e.r < u)) {
					(p[m].s.c != d || p[m].s.r != u) && (P = !0), F["table:number-columns-spanned"] = p[m].e.c - p[m].s.c + 1, F["table:number-rows-spanned"] = p[m].e.r - p[m].s.r + 1;
					break;
				}
				if (P) {
					c.push("          " + K("table:covered-table-cell", null, L && L.name ? { "table:content-validation-name": L.name } : {}) + "\n");
					continue;
				}
				var ie = Gi({
					r: u,
					c: d
				}), R = b ? (n["!data"][u] || [])[d] : n[ie];
				if (R && R.f && (F["table:formula"] = mr(ph(R.f)), R.F && R.F.slice(0, ie.length) == ie)) {
					var ae = Ki(R.F);
					F["table:number-matrix-columns-spanned"] = ae.e.c - ae.s.c + 1, F["table:number-matrix-rows-spanned"] = ae.e.r - ae.s.r + 1;
				}
				if (!R) {
					if (!b && !h && !Object.keys(F).length) {
						for (var z = d; z + 1 <= _ && te(u, z + 1);) ++z;
						c.push(z > d ? "          <table:table-cell table:number-columns-repeated=\"" + (z - d + 1) + "\"/>\n" : t), d = z;
						continue;
					}
					c.push(h || Object.keys(F).length ? "          " + K("table:table-cell", null, F) + "\n" : t), d += (L ? L.count : 1) - 1;
					continue;
				}
				switch (R.t) {
					case "b":
						I = R.v ? "TRUE" : "FALSE", F["office:value-type"] = "boolean", F["office:boolean-value"] = R.v ? "true" : "false";
						break;
					case "n":
						isFinite(R.v) ? (I = R.w || String(R.v || 0), F["office:value-type"] = "float", F["office:value"] = R.v || 0) : (isNaN(R.v) ? (I = "#NUM!", F["table:formula"] = "of:=#NUM!") : (I = "#DIV/0!", F["table:formula"] = "of:=" + (R.v < 0 ? "-" : "") + "1/0"), F["office:string-value"] = "", F["office:value-type"] = "string", F["calcext:value-type"] = "error");
						break;
					case "s":
					case "str":
						I = R.v == null ? "" : R.v, F["office:value-type"] = "string";
						break;
					case "d":
						I = R.w || gn(R.v, s).toISOString(), F["office:value-type"] = "date", F["office:date-value"] = gn(R.v, s).toISOString(), F["table:style-name"] = "ce1";
						break;
					case "e":
						I = io[R.v] || "#VALUE!", F["office:value-type"] = "string", F["office:string-value"] = I, F["calcext:value-type"] = "error";
						break;
					case "z": if (R.c) {
						I = "";
						break;
					}
					default:
						c.push(h || Object.keys(F).length ? "          " + K("table:table-cell", null, F) + "\n" : t);
						continue;
				}
				var oe = e(I);
				if (R.l && R.l.Target) {
					var se = R.l.Target;
					se = se.charAt(0) == "#" ? "#" + vh(se.slice(1)) : se, se.charAt(0) != "#" && !se.match(/^\w+:/) && (se = "../" + se), oe = K("text:a", oe, { "xlink:href": mr(se) });
				}
				o[R.z] && (F["table:style-name"] = "ce" + o[R.z].slice(1));
				var ce = R.t === "z" ? "" : K("text:p", oe, {});
				if (R.c) {
					for (var B = "", le = "", ue = {}, de = 0; de < R.c.length; ++de) !B && R.c[de].a && (B = R.c[de].a), le += "<text:p>" + e(R.c[de].t) + "</text:p>";
					R.c.hidden || (ue["office:display"] = !0), ce = K("office:annotation", le, ue) + ce;
				}
				c.push("          " + K("table:table-cell", ce, F) + "\n");
			}
			c.push("        </table:table-row>\n"), u += re - 1;
		}
		for (var fe = O.length - 1, pe = "<table:table-cell table:number-columns-repeated=\"" + (_ + 1) + "\"/>"; fe >= u && !O[fe];) --fe;
		for (; u <= fe;) {
			var me = u;
			if (!O[u]) for (; !O[me + 1];) ++me;
			c.push("        <table:table-row" + k(u) + (me > u ? " table:number-rows-repeated=\"" + (me - u + 1) + "\"" : "") + ">" + pe + "</table:table-row>\n"), u = me + 1;
		}
		return (r.Workbook || {}).Names && c.push(Jy(r.Workbook.Names, r.SheetNames, i)), c.push("      </table:table>\n"), c.join("");
	}, r = function(e, t) {
		e.push(" <office:automatic-styles>\n");
		var n = 0;
		t.SheetNames.map(function(e) {
			return t.Sheets[e];
		}).forEach(function(t) {
			if (t && t["!cols"]) {
				for (var r = 0; r < t["!cols"].length; ++r) if (t["!cols"][r]) {
					var i = t["!cols"][r];
					if (i.width == null && i.wpx == null && i.wch == null) continue;
					nd(i), i.ods = n;
					var a = t["!cols"][r].wpx + "px";
					e.push("  <style:style style:name=\"co" + n + "\" style:family=\"table-column\">\n"), e.push("   <style:table-column-properties fo:break-before=\"auto\" style:column-width=\"" + a + "\"/>\n"), e.push("  </style:style>\n"), ++n;
				}
			}
		});
		var r = 0;
		t.SheetNames.map(function(e) {
			return t.Sheets[e];
		}).forEach(function(t) {
			if (t && t["!rows"]) {
				for (var n = 0; n < t["!rows"].length; ++n) if (t["!rows"][n]) {
					t["!rows"][n].ods = r;
					var i = t["!rows"][n].hpx + "px";
					e.push("  <style:style style:name=\"ro" + r + "\" style:family=\"table-row\">\n"), e.push("   <style:table-row-properties fo:break-before=\"auto\" style:row-height=\"" + i + "\"/>\n"), e.push("  </style:style>\n"), ++r;
				}
			}
		}), e.push("  <style:style style:name=\"ta1\" style:family=\"table\" style:master-page-name=\"mp1\">\n"), e.push("   <style:table-properties table:display=\"true\" style:writing-mode=\"lr-tb\"/>\n"), e.push("  </style:style>\n"), ((t.Workbook || {}).Sheets || []).some(function(e) {
			return e && e.Hidden;
		}) && (e.push("  <style:style style:name=\"ta2\" style:family=\"table\" style:master-page-name=\"mp1\">\n"), e.push("   <style:table-properties table:display=\"false\" style:writing-mode=\"lr-tb\"/>\n"), e.push("  </style:style>\n")), e.push("  <number:date-style style:name=\"N37\" number:automatic-order=\"true\">\n"), e.push("   <number:month number:style=\"long\"/>\n"), e.push("   <number:text>/</number:text>\n"), e.push("   <number:day number:style=\"long\"/>\n"), e.push("   <number:text>/</number:text>\n"), e.push("   <number:year/>\n"), e.push("  </number:date-style>\n");
		var i = {}, a = 69;
		return t.SheetNames.map(function(e) {
			return t.Sheets[e];
		}).forEach(function(t) {
			if (t) {
				var n = t["!data"] != null;
				if (t["!ref"]) {
					var r = Ki(t["!ref"]), o = function(t) {
						if (!(!t || !t.z || t.z.toLowerCase() == "general") && !i[t.z]) {
							var n = qy(t.z, "N" + a);
							n && (i[t.z] = "N" + a, ++a, e.push(n + "\n"));
						}
					};
					if (n) for (var s = 0; s <= r.e.r; ++s) for (var c = 0; c <= r.e.c; ++c) o((t["!data"][s] || [])[c]);
					else {
						var l = [];
						for (var u in t) u.charCodeAt(0) !== 33 && l.push(Wi(u));
						l.sort(function(e, t) {
							return e.r - t.r || e.c - t.c;
						});
						for (var d = 0; d < l.length; ++d) o(t[Gi(l[d])]);
					}
				}
			}
		}), e.push("  <style:style style:name=\"ce1\" style:family=\"table-cell\" style:parent-style-name=\"Default\" style:data-style-name=\"N37\"/>\n"), tn(i).forEach(function(t) {
			e.push("<style:style style:name=\"ce" + i[t].slice(1) + "\" style:family=\"table-cell\" style:parent-style-name=\"Default\" style:data-style-name=\"" + i[t] + "\"/>\n");
		}), e.push(" </office:automatic-styles>\n"), i;
	};
	return function(t, i) {
		var a = [er], o = Lr({
			"xmlns:office": "urn:oasis:names:tc:opendocument:xmlns:office:1.0",
			"xmlns:table": "urn:oasis:names:tc:opendocument:xmlns:table:1.0",
			"xmlns:style": "urn:oasis:names:tc:opendocument:xmlns:style:1.0",
			"xmlns:text": "urn:oasis:names:tc:opendocument:xmlns:text:1.0",
			"xmlns:draw": "urn:oasis:names:tc:opendocument:xmlns:drawing:1.0",
			"xmlns:fo": "urn:oasis:names:tc:opendocument:xmlns:xsl-fo-compatible:1.0",
			"xmlns:xlink": "http://www.w3.org/1999/xlink",
			"xmlns:dc": "http://purl.org/dc/elements/1.1/",
			"xmlns:meta": "urn:oasis:names:tc:opendocument:xmlns:meta:1.0",
			"xmlns:number": "urn:oasis:names:tc:opendocument:xmlns:datastyle:1.0",
			"xmlns:presentation": "urn:oasis:names:tc:opendocument:xmlns:presentation:1.0",
			"xmlns:svg": "urn:oasis:names:tc:opendocument:xmlns:svg-compatible:1.0",
			"xmlns:chart": "urn:oasis:names:tc:opendocument:xmlns:chart:1.0",
			"xmlns:dr3d": "urn:oasis:names:tc:opendocument:xmlns:dr3d:1.0",
			"xmlns:math": "http://www.w3.org/1998/Math/MathML",
			"xmlns:form": "urn:oasis:names:tc:opendocument:xmlns:form:1.0",
			"xmlns:script": "urn:oasis:names:tc:opendocument:xmlns:script:1.0",
			"xmlns:ooo": "http://openoffice.org/2004/office",
			"xmlns:ooow": "http://openoffice.org/2004/writer",
			"xmlns:oooc": "http://openoffice.org/2004/calc",
			"xmlns:dom": "http://www.w3.org/2001/xml-events",
			"xmlns:xforms": "http://www.w3.org/2002/xforms",
			"xmlns:xsd": "http://www.w3.org/2001/XMLSchema",
			"xmlns:xsi": "http://www.w3.org/2001/XMLSchema-instance",
			"xmlns:sheet": "urn:oasis:names:tc:opendocument:sh33tjs:1.0",
			"xmlns:rpt": "http://openoffice.org/2005/report",
			"xmlns:of": "urn:oasis:names:tc:opendocument:xmlns:of:1.2",
			"xmlns:xhtml": "http://www.w3.org/1999/xhtml",
			"xmlns:grddl": "http://www.w3.org/2003/g/data-view#",
			"xmlns:tableooo": "http://openoffice.org/2009/table",
			"xmlns:drawooo": "http://openoffice.org/2010/draw",
			"xmlns:calcext": "urn:org:documentfoundation:names:experimental:calc:xmlns:calcext:1.0",
			"xmlns:loext": "urn:org:documentfoundation:names:experimental:office:xmlns:loext:1.0",
			"xmlns:field": "urn:openoffice:names:experimental:ooo-ms-interop:xmlns:field:1.0",
			"xmlns:formx": "urn:openoffice:names:experimental:ooxml-odf-interop:xmlns:form:1.0",
			"xmlns:css3t": "http://www.w3.org/TR/css3-text/",
			"office:version": "1.2"
		}), s = Lr({
			"xmlns:config": "urn:oasis:names:tc:opendocument:xmlns:config:1.0",
			"office:mimetype": "application/vnd.oasis.opendocument.spreadsheet"
		});
		i.bookType == "fods" ? (a.push("<office:document" + o + s + ">\n"), a.push(wo().replace(/<office:document-meta[^<>]*?>/, "").replace(/<\/office:document-meta>/, "") + "\n")) : a.push("<office:document-content" + o + ">\n"), i.bookType == "fods" && t.PuterSettings && a.push(te(t.PuterSettings, mr));
		var c = r(a, t);
		a.push("  <office:body>\n"), a.push("    <office:spreadsheet>\n"), a.push(v(t, {
			convert: ph,
			address: vh,
			escape: mr,
			text: e
		})), ((t.Workbook || {}).WBProps || {}).date1904 && a.push("      <table:calculation-settings table:case-sensitive=\"false\" table:search-criteria-must-apply-to-whole-cell=\"true\" table:use-wildcards=\"true\" table:use-regular-expressions=\"false\" table:automatic-find-labels=\"false\">\n        <table:null-date table:date-value=\"1904-01-01\"/>\n      </table:calculation-settings>\n");
		for (var l = 0; l != t.SheetNames.length; ++l) a.push(n(t.Sheets[t.SheetNames[l]], t, l, i, c, ((t.Workbook || {}).WBProps || {}).date1904));
		return a.push(Yy(t)), (t.Workbook || {}).Names && a.push(Jy(t.Workbook.Names, t.SheetNames, -1)), a.push("    </office:spreadsheet>\n"), a.push("  </office:body>\n"), i.bookType == "fods" ? a.push("</office:document>") : a.push("</office:document-content>"), a.join("");
	};
})();
function Zy(e, t) {
	if (t.bookType == "fods") return Xy(e, t);
	var n = Zn(), r = "", i = [], a = [];
	return r = "mimetype", Xn(n, r, "application/vnd.oasis.opendocument.spreadsheet"), r = "content.xml", Xn(n, r, Xy(e, t)), i.push([r, "text/xml"]), a.push([r, "ContentFile"]), r = "styles.xml", Xn(n, r, Gy(e, t)), i.push([r, "text/xml"]), a.push([r, "StylesFile"]), r = "meta.xml", Xn(n, r, er + wo()), i.push([r, "text/xml"]), a.push([r, "MetadataFile"]), e.PuterSettings && (r = "settings.xml", Xn(n, r, er + "<office:document-settings xmlns:office=\"urn:oasis:names:tc:opendocument:xmlns:office:1.0\" office:version=\"1.2\">" + te(e.PuterSettings, mr) + "</office:document-settings>"), i.push([r, "text/xml"])), r = "manifest.rdf", Xn(n, r, Co(a)), i.push([r, "application/rdf+xml"]), r = "META-INF/manifest.xml", Xn(n, r, bo(i)), n;
}
var Qy = function() {
	try {
		return typeof Uint8Array > "u" || Uint8Array.prototype.subarray === void 0 ? "slice" : typeof Buffer < "u" ? Buffer.prototype.subarray === void 0 ? "slice" : (typeof Buffer.from == "function" ? Buffer.from([72, 62]) : new Buffer([72, 62])) instanceof Uint8Array ? "subarray" : "slice" : "subarray";
	} catch {
		return "slice";
	}
}();
function $y(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function eb(e) {
	return typeof TextDecoder < "u" ? new TextDecoder().decode(e) : kr(Me(e));
}
function tb(e) {
	return typeof TextEncoder < "u" ? new TextEncoder().encode(e) : Ae(Ar(e));
}
function nb(e) {
	for (var t = 0, n = 0; n < e.length; ++n) t += e[n].length;
	var r = new Uint8Array(t), i = 0;
	for (n = 0; n < e.length; ++n) {
		var a = e[n], o = a.length;
		if (o < 250) for (var s = 0; s < o; ++s) r[i++] = a[s];
		else r.set(a, i), i += o;
	}
	return r;
}
function rb(e) {
	return e -= e >> 1 & 1431655765, e = (e & 858993459) + (e >> 2 & 858993459), (e + (e >> 4) & 252645135) * 16843009 >>> 24;
}
function ib(e, t) {
	for (var n = (e[t + 15] & 127) << 7 | e[t + 14] >> 1, r = e[t + 14] & 1, i = t + 13; i >= t; --i) r = r * 256 + e[i];
	return (e[t + 15] & 128 ? -r : r) * 10 ** (n - 6176);
}
function ab(e, t, n) {
	var r = Math.floor(n == 0 ? 0 : Math.LOG10E * Math.log(Math.abs(n))) + 6176 - 16, i = n / 10 ** (r - 6176);
	e[t + 15] |= r >> 7, e[t + 14] |= (r & 127) << 1;
	for (var a = 0; i >= 1; ++a, i /= 256) e[t + a] = i & 255;
	e[t + 15] |= n >= 0 ? 0 : 128;
}
function ob(e, t) {
	var n = t.l, r = e[n] & 127;
	varint: if (e[n++] >= 128 && (r |= (e[n] & 127) << 7, e[n++] < 128 || (r |= (e[n] & 127) << 14, e[n++] < 128) || (r |= (e[n] & 127) << 21, e[n++] < 128) || (r += (e[n] & 127) * 2 ** 28, ++n, e[n++] < 128) || (r += (e[n] & 127) * 2 ** 35, ++n, e[n++] < 128) || (r += (e[n] & 127) * 2 ** 42, ++n, e[n++] < 128))) break varint;
	return t.l = n, r;
}
function X(e) {
	var t = /* @__PURE__ */ new Uint8Array(7);
	t[0] = e & 127;
	var n = 1;
	sz: if (e > 127) {
		if (t[n - 1] |= 128, t[n] = e >> 7 & 127, ++n, e <= 16383 || (t[n - 1] |= 128, t[n] = e >> 14 & 127, ++n, e <= 2097151) || (t[n - 1] |= 128, t[n] = e >> 21 & 127, ++n, e <= 268435455) || (t[n - 1] |= 128, t[n] = e / 256 >>> 21 & 127, ++n, e <= 34359738367) || (t[n - 1] |= 128, t[n] = e / 65536 >>> 21 & 127, ++n, e <= 4398046511103)) break sz;
		t[n - 1] |= 128, t[n] = e / 16777216 >>> 21 & 127, ++n;
	}
	return t[Qy](0, n);
}
function sb(e) {
	for (var t = { l: 0 }, n = []; t.l < e.length;) n.push(ob(e, t));
	return n;
}
function cb(e) {
	return nb(e.map(function(e) {
		return X(e);
	}));
}
function lb(e) {
	var t = 0, n = e[t] & 127;
	return e[t++] < 128 || (n |= (e[t] & 127) << 7, e[t++] < 128) || (n |= (e[t] & 127) << 14, e[t++] < 128) || (n |= (e[t] & 127) << 21, e[t++] < 128) || (n |= (e[t] & 15) << 28), n;
}
function Z(e) {
	for (var t = [], n = { l: 0 }; n.l < e.length;) {
		var r = n.l, i = ob(e, n), a = i & 7;
		i = i / 8 | 0;
		var o, s = n.l;
		switch (a) {
			case 0:
				for (; e[s++] >= 128;);
				o = e[Qy](n.l, s), n.l = s;
				break;
			case 1:
				o = e[Qy](s, s + 8), n.l = s + 8;
				break;
			case 2:
				var c = ob(e, n);
				o = e[Qy](n.l, n.l + c), n.l += c;
				break;
			case 5:
				o = e[Qy](s, s + 4), n.l = s + 4;
				break;
			default: throw Error(`PB Type ${a} for Field ${i} at offset ${r}`);
		}
		var l = {
			data: o,
			type: a
		};
		t[i] ?? (t[i] = []), t[i].push(l);
	}
	return t;
}
function Q(e) {
	var t = [];
	return e.forEach(function(e, n) {
		n != 0 && e.forEach(function(e) {
			e.data && (t.push(X(n * 8 + e.type)), e.type == 2 && t.push(X(e.data.length)), t.push(e.data));
		});
	}), nb(t);
}
function ub(e, t) {
	return e?.map(function(e) {
		return t(e.data);
	}) || [];
}
function db(e) {
	for (var t = [], n = { l: 0 }; n.l < e.length;) {
		var r = ob(e, n), i = Z(e[Qy](n.l, n.l + r));
		n.l += r;
		var a = {
			id: lb(i[1][0].data),
			messages: []
		};
		i[2].forEach(function(t) {
			var r = Z(t.data), i = lb(r[3][0].data);
			a.messages.push({
				meta: r,
				data: e[Qy](n.l, n.l + i)
			}), n.l += i;
		}), i[3]?.[0] && (a.merge = lb(i[3][0].data) >>> 0 > 0), t.push(a);
	}
	return t;
}
function fb(e) {
	var t = [];
	return e.forEach(function(e) {
		var n = [
			[],
			[{
				data: X(e.id),
				type: 0
			}],
			[]
		];
		e.merge != null && (n[3] = [{
			data: X(+!!e.merge),
			type: 0
		}]);
		var r = [];
		e.messages.forEach(function(e) {
			r.push(e.data), e.meta[3] = [{
				type: 0,
				data: X(e.data.length)
			}], n[2].push({
				data: Q(e.meta),
				type: 2
			});
		});
		var i = Q(n);
		t.push(X(i.length)), t.push(i), r.forEach(function(e) {
			return t.push(e);
		});
	}), nb(t);
}
function pb(e, t) {
	if (e != 0) throw Error(`Unexpected Snappy chunk type ${e}`);
	for (var n = { l: 0 }, r = ob(t, n), i = [], a = n.l; a < t.length;) {
		var o = t[a] & 3;
		if (o == 0) {
			var s = t[a++] >> 2;
			if (s < 60) ++s;
			else {
				var c = s - 59;
				s = t[a], c > 1 && (s |= t[a + 1] << 8), c > 2 && (s |= t[a + 2] << 16), c > 3 && (s |= t[a + 3] << 24), s >>>= 0, s++, a += c;
			}
			i.push(t[Qy](a, a + s)), a += s;
			continue;
		}
		var l = 0, u = 0;
		if (o == 1 ? (u = (t[a] >> 2 & 7) + 4, l = (t[a++] & 224) << 3, l |= t[a++]) : (u = (t[a++] >> 2) + 1, o == 2 ? (l = t[a] | t[a + 1] << 8, a += 2) : (l = (t[a] | t[a + 1] << 8 | t[a + 2] << 16 | t[a + 3] << 24) >>> 0, a += 4)), l == 0) throw Error("Invalid offset 0");
		for (var d = i.length - 1, f = l; d >= 0 && f >= i[d].length;) f -= i[d].length, --d;
		if (d < 0) {
			if (f == 0) f = i[d = 0].length;
			else throw Error("Invalid offset beyond length");
		}
		if (u < f) i.push(i[d][Qy](i[d].length - f, i[d].length - f + u));
		else {
			for (f > 0 && (i.push(i[d][Qy](i[d].length - f)), u -= f), ++d; u >= i[d].length;) i.push(i[d]), u -= i[d].length, ++d;
			u && i.push(i[d][Qy](0, u));
		}
		i.length > 25 && (i = [nb(i)]);
	}
	for (var p = 0, m = 0; m < i.length; ++m) p += i[m].length;
	if (p != r) throw Error(`Unexpected length: ${p} != ${r}`);
	return i;
}
function mb(e) {
	Array.isArray(e) && (e = new Uint8Array(e));
	for (var t = [], n = 0; n < e.length;) {
		var r = e[n++], i = e[n] | e[n + 1] << 8 | e[n + 2] << 16;
		n += 3, t.push.apply(t, pb(r, e[Qy](n, n + i))), n += i;
	}
	if (n !== e.length) throw Error("data is not a valid framed stream!");
	return t.length == 1 ? t[0] : nb(t);
}
function hb(e) {
	for (var t = [], n = 0; n < e.length;) {
		var r = Math.min(e.length - n, 268435455), i = /* @__PURE__ */ new Uint8Array(4);
		t.push(i);
		var a = X(r), o = a.length;
		t.push(a), r <= 60 ? (o++, t.push(new Uint8Array([r - 1 << 2]))) : r <= 256 ? (o += 2, t.push(new Uint8Array([240, r - 1 & 255]))) : r <= 65536 ? (o += 3, t.push(new Uint8Array([
			244,
			r - 1 & 255,
			r - 1 >> 8 & 255
		]))) : r <= 16777216 ? (o += 4, t.push(new Uint8Array([
			248,
			r - 1 & 255,
			r - 1 >> 8 & 255,
			r - 1 >> 16 & 255
		]))) : r <= 4294967296 && (o += 5, t.push(new Uint8Array([
			252,
			r - 1 & 255,
			r - 1 >> 8 & 255,
			r - 1 >> 16 & 255,
			r - 1 >>> 24 & 255
		]))), t.push(e[Qy](n, n + r)), o += r, i[0] = 0, i[1] = o & 255, i[2] = o >> 8 & 255, i[3] = o >> 16 & 255, n += r;
	}
	return nb(t);
}
var gb = function() {
	return {
		sst: [],
		rsst: [],
		ofmt: [],
		nfmt: [],
		fmla: [],
		ferr: [],
		cmnt: []
	};
};
function _b(e, t, n, r, i) {
	var a = t & 255, o = t >> 8, s = o >= 5 ? i : r;
	dur: if (n & (o > 4 ? 8 : 4) && e.t == "n" && a == 7) {
		var c = s[7]?.[0] ? lb(s[7][0].data) : -1;
		if (c == -1) break dur;
		var l = s[15]?.[0] ? lb(s[15][0].data) : -1, u = s[16]?.[0] ? lb(s[16][0].data) : -1, d = s[40]?.[0] ? lb(s[40][0].data) : -1, f = e.v, p = f;
		autodur: if (d) {
			if (f == 0) {
				l = u = 2;
				break autodur;
			}
			l = f >= 604800 ? 1 : f >= 86400 ? 2 : f >= 3600 ? 4 : f >= 60 ? 8 : f >= 1 ? 16 : 32, Math.floor(f) == f ? f % 60 ? u = 16 : f % 3600 ? u = 8 : f % 86400 ? u = 4 : f % 604800 && (u = 2) : u = 32, u < l && (u = l);
		}
		if (l == -1 || u == -1) break dur;
		var m = [], h = [];
		l == 1 && (p = f / 604800, u == 1 ? h.push("d\"d\"") : (p |= 0, f -= 604800 * p), m.push(p + (c == 2 ? " week" + (p == 1 ? "" : "s") : c == 1 ? "w" : ""))), l <= 2 && u >= 2 && (p = f / 86400, u > 2 && (p |= 0, f -= 86400 * p), h.push("d\"d\""), m.push(p + (c == 2 ? " day" + (p == 1 ? "" : "s") : c == 1 ? "d" : ""))), l <= 4 && u >= 4 && (p = f / 3600, u > 4 && (p |= 0, f -= 3600 * p), h.push((l >= 4 ? "[h]" : "h") + "\"h\""), m.push(p + (c == 2 ? " hour" + (p == 1 ? "" : "s") : c == 1 ? "h" : ""))), l <= 8 && u >= 8 && (p = f / 60, u > 8 && (p |= 0, f -= 60 * p), h.push((l >= 8 ? "[m]" : "m") + "\"m\""), c == 0 ? m.push((l == 8 && u == 8 || p >= 10 ? "" : "0") + p) : m.push(p + (c == 2 ? " minute" + (p == 1 ? "" : "s") : c == 1 ? "m" : ""))), l <= 16 && u >= 16 && (p = f, u > 16 && (p |= 0, f -= p), h.push((l >= 16 ? "[s]" : "s") + "\"s\""), c == 0 ? m.push((u == 16 && l == 16 || p >= 10 ? "" : "0") + p) : m.push(p + (c == 2 ? " second" + (p == 1 ? "" : "s") : c == 1 ? "s" : ""))), u >= 32 && (p = Math.round(1e3 * f), l < 32 && h.push(".000\"ms\""), c == 0 ? m.push((p >= 100 ? "" : p >= 10 ? "0" : "00") + p) : m.push(p + (c == 2 ? " millisecond" + (p == 1 ? "" : "s") : c == 1 ? "ms" : ""))), e.w = m.join(c == 0 ? ":" : " "), e.z = h.join(c == 0 ? "\":\"" : " "), c == 0 && (e.w = e.w.replace(/:(\d\d\d)$/, ".$1"));
	}
}
function vb(e, t, n, r) {
	var i = $y(e), a = i.getUint32(4, !0), o = -1, s = -1, c = -1, l = NaN, u = 0, d = new Date(Date.UTC(2001, 0, 1)), f = n > 1 ? 12 : 8;
	a & 2 && (c = i.getUint32(f, !0), f += 4), f += rb(a & (n > 1 ? 3468 : 396)) * 4, a & 512 && (o = i.getUint32(f, !0), f += 4), f += rb(a & (n > 1 ? 12288 : 4096)) * 4, a & 16 && (s = i.getUint32(f, !0), f += 4), a & 32 && (l = i.getFloat64(f, !0), f += 8), a & 64 && (d.setTime(d.getTime() + (u = i.getFloat64(f, !0)) * 1e3), f += 8), n > 1 && (a = i.getUint32(8, !0) >>> 16, a & 255 && (c == -1 && (c = i.getUint32(f, !0)), f += 4));
	var p, m = e[n >= 4 ? 1 : 2];
	switch (m) {
		case 0: return;
		case 2:
			p = {
				t: "n",
				v: l
			};
			break;
		case 3:
			p = {
				t: "s",
				v: t.sst[s]
			};
			break;
		case 5:
			p = r?.cellDates ? {
				t: "d",
				v: d
			} : {
				t: "n",
				v: u / 86400 + 35430,
				z: U[14]
			};
			break;
		case 6:
			p = {
				t: "b",
				v: l > 0
			};
			break;
		case 7:
			p = {
				t: "n",
				v: l
			};
			break;
		case 8:
			p = {
				t: "e",
				v: 0
			};
			break;
		case 9:
			if (o > -1) {
				var h = t.rsst[o];
				p = {
					t: "s",
					v: h.v
				}, h.l && (p.l = { Target: h.l });
			} else throw Error(`Unsupported cell type ${e[Qy](0, 4)}`);
			break;
		default: throw Error(`Unsupported cell type ${e[Qy](0, 4)}`);
	}
	return c > -1 && _b(p, m | n << 8, a, t.ofmt[c], t.nfmt[c]), m == 7 && (p.v /= 86400), p;
}
function yb(e, t, n) {
	var r = $y(e);
	r.getUint32(4, !0);
	var i = r.getUint32(8, !0), a = 12, o = -1, s = -1, c = -1, l = NaN, u = NaN, d = 0, f = new Date(Date.UTC(2001, 0, 1));
	i & 1 && (l = ib(e, a), a += 16), i & 2 && (u = r.getFloat64(a, !0), a += 8), i & 4 && (f.setTime(f.getTime() + (d = r.getFloat64(a, !0)) * 1e3), a += 8), i & 8 && (s = r.getUint32(a, !0), a += 4), i & 16 && (o = r.getUint32(a, !0), a += 4), a += rb(i & 480) * 4, i & 512 && (r.getUint32(a, !0), a += 4), a += rb(i & 1024) * 4, i & 2048 && (r.getUint32(a, !0), a += 4);
	var p, m = e[1];
	switch (m) {
		case 0:
			p = { t: "z" };
			break;
		case 2:
			p = {
				t: "n",
				v: l
			};
			break;
		case 3:
			p = {
				t: "s",
				v: t.sst[s]
			};
			break;
		case 5:
			p = n?.cellDates ? {
				t: "d",
				v: f
			} : {
				t: "n",
				v: d / 86400 + 35430,
				z: U[14]
			};
			break;
		case 6:
			p = {
				t: "b",
				v: u > 0
			};
			break;
		case 7:
			p = {
				t: "n",
				v: u
			};
			break;
		case 8:
			p = {
				t: "e",
				v: 0
			};
			break;
		case 9:
			if (o > -1) {
				var h = t.rsst[o];
				p = {
					t: "s",
					v: h.v
				}, h.l && (p.l = { Target: h.l });
			} else throw Error(`Unsupported cell type ${e[1]} : ${i & 31} : ${e[Qy](0, 4)}`);
			break;
		case 10:
			p = {
				t: "n",
				v: l
			};
			break;
		default: throw Error(`Unsupported cell type ${e[1]} : ${i & 31} : ${e[Qy](0, 4)}`);
	}
	if (a += rb(i & 4096) * 4, i & 516096 && (c == -1 && (c = r.getUint32(a, !0)), a += 4), i & 524288) {
		var g = r.getUint32(a, !0);
		a += 4, t.cmnt[g] && (p.c = jb(t.cmnt[g]));
	}
	return c > -1 && _b(p, m | 1280, i >> 13, t.ofmt[c], t.nfmt[c]), m == 7 && (p.v /= 86400), p;
}
function bb(e, t) {
	var n = /* @__PURE__ */ new Uint8Array(32), r = $y(n), i = 12, a = 0;
	switch (n[0] = 5, e.t) {
		case "n":
			if (e.z && Nt(e.z)) {
				n[1] = 5, r.setFloat64(i, (dn(e.v + 1462).getTime() - Date.UTC(2001, 0, 1)) / 1e3, !0), a |= 4, i += 8;
				break;
			}
			n[1] = 2, ab(n, i, e.v), a |= 1, i += 16;
			break;
		case "b":
			n[1] = 6, r.setFloat64(i, +!!e.v, !0), a |= 2, i += 8;
			break;
		case "s":
			var o = e.v == null ? "" : String(e.v);
			if (e.l) {
				var s = t.rsst.findIndex(function(t) {
					return t.v == o && t.l == e.l?.Target;
				});
				s == -1 && (t.rsst[s = t.rsst.length] = {
					v: o,
					l: e.l.Target
				}), n[1] = 9, r.setUint32(i, s, !0), a |= 16, i += 4;
			} else {
				var c = t.sst.indexOf(o);
				c == -1 && (t.sst[c = t.sst.length] = o), n[1] = 3, r.setUint32(i, c, !0), a |= 8, i += 4;
			}
			break;
		case "d":
			n[1] = 5, r.setFloat64(i, (e.v.getTime() - Date.UTC(2001, 0, 1)) / 1e3, !0), a |= 4, i += 8;
			break;
		case "z":
			n[1] = 0;
			break;
		default: throw "unsupported cell type " + e.t;
	}
	return e.c && (t.cmnt.push(Mb(e.c)), r.setUint32(i, t.cmnt.length - 1, !0), a |= 524288, i += 4), r.setUint32(8, a, !0), n[Qy](0, i);
}
function xb(e, t) {
	var n = /* @__PURE__ */ new Uint8Array(32), r = $y(n), i = 12, a = 0, o = "";
	switch (n[0] = 4, e.t) {
		case "n": break;
		case "b": break;
		case "s":
			if (o = e.v == null ? "" : String(e.v), e.l) {
				var s = t.rsst.findIndex(function(t) {
					return t.v == o && t.l == e.l?.Target;
				});
				s == -1 && (t.rsst[s = t.rsst.length] = {
					v: o,
					l: e.l.Target
				}), n[1] = 9, r.setUint32(i, s, !0), a |= 512, i += 4;
			}
			break;
		case "d": break;
		case "e": break;
		case "z": break;
		default: throw "unsupported cell type " + e.t;
	}
	switch (e.c && (r.setUint32(i, t.cmnt.length - 1, !0), a |= 4096, i += 4), e.t) {
		case "n":
			n[1] = 2, r.setFloat64(i, e.v, !0), a |= 32, i += 8;
			break;
		case "b":
			n[1] = 6, r.setFloat64(i, +!!e.v, !0), a |= 32, i += 8;
			break;
		case "s":
			if (o = e.v == null ? "" : String(e.v), !e.l) {
				var c = t.sst.indexOf(o);
				c == -1 && (t.sst[c = t.sst.length] = o), n[1] = 3, r.setUint32(i, c, !0), a |= 16, i += 4;
			}
			break;
		case "d":
			n[1] = 5, r.setFloat64(i, (e.v.getTime() - Date.UTC(2001, 0, 1)) / 1e3, !0), a |= 64, i += 8;
			break;
		case "z":
			n[1] = 0;
			break;
		default: throw "unsupported cell type " + e.t;
	}
	return r.setUint32(8, a, !0), n[Qy](0, i);
}
function Sb(e, t, n) {
	switch (e[0]) {
		case 0:
		case 1:
		case 2:
		case 3:
		case 4: return vb(e, t, e[0], n);
		case 5: return yb(e, t, n);
		default: throw Error(`Unsupported payload version ${e[0]}`);
	}
}
function Cb(e) {
	return lb(Z(e)[1][0].data);
}
function wb(e) {
	return Q([[], [{
		type: 0,
		data: X(e)
	}]]);
}
function Tb(e, t) {
	var n = e.messages[0].meta[5]?.[0] ? sb(e.messages[0].meta[5][0].data) : [];
	n.indexOf(t) == -1 && (n.push(t), e.messages[0].meta[5] = [{
		type: 2,
		data: cb(n)
	}]);
}
function Eb(e, t) {
	var n = e.messages[0].meta[5]?.[0] ? sb(e.messages[0].meta[5][0].data) : [];
	e.messages[0].meta[5] = [{
		type: 2,
		data: cb(n.filter(function(e) {
			return e != t;
		}))
	}];
}
function Db(e, t) {
	var n = Z(t.data), r = lb(n[1][0].data), i = n[3], a = [];
	return (i || []).forEach(function(t) {
		var n = Z(t.data);
		if (n[1]) {
			var i = lb(n[1][0].data) >>> 0;
			switch (r) {
				case 1:
					a[i] = eb(n[3][0].data);
					break;
				case 8:
					var o = e[Cb(n[9][0].data)][0], s = e[Cb(Z(o.data)[1][0].data)][0], c = lb(s.meta[1][0].data);
					if (c != 2001) throw Error(`2000 unexpected reference to ${c}`);
					var l = Z(s.data), u = { v: l[3].map(function(e) {
						return eb(e.data);
					}).join("") };
					a[i] = u;
					sfields: if (l?.[11]?.[0]) {
						var d = Z(l[11][0].data)?.[1];
						if (!d) break sfields;
						d.forEach(function(t) {
							var n = Z(t.data);
							if (n[2]?.[0]) {
								var r = e[Cb(n[2]?.[0].data)][0], i = lb(r.meta[1][0].data);
								switch (i) {
									case 2032:
										var a = Z(r.data);
										a?.[2]?.[0] && !u.l && (u.l = eb(a[2][0].data));
										break;
									case 2039: break;
									default: console.log(`unrecognized ObjectAttribute type ${i}`);
								}
							}
						});
					}
					break;
				case 2:
					a[i] = Z(n[6][0].data);
					break;
				case 3:
					a[i] = Z(n[5][0].data);
					break;
				case 10:
					var f = e[Cb(n[10][0].data)][0];
					a[i] = Ab(e, f.data);
					break;
				default: throw r;
			}
		}
	}), a;
}
function Ob(e, t) {
	var n = Z(e), r = lb(n[1][0].data) >>> 0, i = lb(n[2][0].data) >>> 0, a = n[8]?.[0]?.data && lb(n[8][0].data) > 0 || !1, o, s;
	if (n[7]?.[0]?.data && t != 0) o = n[7]?.[0]?.data, s = n[6]?.[0]?.data;
	else if (n[4]?.[0]?.data && t != 1) o = n[4]?.[0]?.data, s = n[3]?.[0]?.data;
	else throw `NUMBERS Tile missing ${t} cell storage`;
	for (var c = a ? 4 : 1, l = $y(o), u = [], d = 0; d < o.length / 2; ++d) {
		var f = l.getUint16(d * 2, !0);
		f < 65535 && u.push([d, f]);
	}
	if (u.length != i) throw `Expected ${i} cells, found ${u.length}`;
	var p = [];
	for (d = 0; d < u.length - 1; ++d) p[u[d][0]] = s[Qy](u[d][1] * c, u[d + 1][1] * c);
	return u.length >= 1 && (p[u[u.length - 1][0]] = s[Qy](u[u.length - 1][1] * c)), {
		R: r,
		cells: p
	};
}
function kb(e, t) {
	var n = Z(t.data), r = -1;
	n?.[7]?.[0] && (r = lb(n[7][0].data) >>> 0 ? 1 : 0);
	var i = ub(n[5], function(e) {
		return Ob(e, r);
	});
	return {
		nrows: lb(n[4][0].data) >>> 0,
		data: i.reduce(function(e, t) {
			return e[t.R] || (e[t.R] = []), t.cells.forEach(function(n, r) {
				if (e[t.R][r]) throw Error(`Duplicate cell r=${t.R} c=${r}`);
				e[t.R][r] = n;
			}), e;
		}, [])
	};
}
function Ab(e, t) {
	var n = {
		t: "",
		a: ""
	}, r = Z(t);
	if (r?.[1]?.[0]?.data && (n.t = eb(r?.[1]?.[0]?.data) || ""), r?.[3]?.[0]?.data) {
		var i = e[Cb(r?.[3]?.[0]?.data)][0], a = Z(i.data);
		a[1]?.[0]?.data && (n.a = eb(a[1][0].data));
	}
	return r?.[4] && (n.replies = [], r[4].forEach(function(t) {
		var r = e[Cb(t.data)][0];
		n.replies.push(Ab(e, r.data));
	})), n;
}
function jb(e) {
	var t = [];
	return t.push({
		t: e.t || "",
		a: e.a,
		T: e.replies && e.replies.length > 0
	}), e.replies && e.replies.forEach(function(e) {
		t.push({
			t: e.t || "",
			a: e.a,
			T: !0
		});
	}), t;
}
function Mb(e) {
	for (var t = {
		a: "",
		t: "",
		replies: []
	}, n = 0; n < e.length; ++n) n == 0 ? (t.a = e[n].a, t.t = e[n].t) : t.replies.push({
		a: e[n].a,
		t: e[n].t
	});
	return t;
}
function Nb(e, t, n, r) {
	var i = Z(t.data), a = {
		s: {
			r: 0,
			c: 0
		},
		e: {
			r: 0,
			c: 0
		}
	};
	if (a.e.r = (lb(i[6][0].data) >>> 0) - 1, a.e.r < 0) throw Error(`Invalid row varint ${i[6][0].data}`);
	if (a.e.c = (lb(i[7][0].data) >>> 0) - 1, a.e.c < 0) throw Error(`Invalid col varint ${i[7][0].data}`);
	n["!ref"] = qi(a);
	var o = n["!data"] != null, s = n, c = Z(i[4][0].data), l = gb();
	c[4]?.[0] && (l.sst = Db(e, e[Cb(c[4][0].data)][0])), c[6]?.[0] && (l.fmla = Db(e, e[Cb(c[6][0].data)][0])), c[11]?.[0] && (l.ofmt = Db(e, e[Cb(c[11][0].data)][0])), c[12]?.[0] && (l.ferr = Db(e, e[Cb(c[12][0].data)][0])), c[17]?.[0] && (l.rsst = Db(e, e[Cb(c[17][0].data)][0])), c[19]?.[0] && (l.cmnt = Db(e, e[Cb(c[19][0].data)][0])), c[22]?.[0] && (l.nfmt = Db(e, e[Cb(c[22][0].data)][0]));
	var u = Z(c[3][0].data), d = 0;
	if (!c[9]?.[0]) throw "NUMBERS file missing row tree";
	if (Z(c[9][0].data)[1].map(function(e) {
		return Z(e.data);
	}).forEach(function(t) {
		d = lb(t[1][0].data);
		var i = lb(t[2][0].data), a = u[1][i];
		if (!a) throw "NUMBERS missing tile " + i;
		var c = e[Cb(Z(a.data)[2][0].data)][0], f = lb(c.meta[1][0].data);
		if (f != 6002) throw Error(`6001 unexpected reference to ${f}`);
		var p = kb(e, c);
		p.data.forEach(function(e, t) {
			e.forEach(function(e, i) {
				var a = Sb(e, l, r);
				a && (o ? (s["!data"][d + t] || (s["!data"][d + t] = []), s["!data"][d + t][i] = a) : n[Bi(i) + Ii(d + t)] = a);
			});
		}), d += p.nrows;
	}), c[13]?.[0]) {
		var f = e[Cb(c[13][0].data)][0], p = lb(f.meta[1][0].data);
		if (p != 6144) throw Error(`Expected merge type 6144, found ${p}`);
		n["!merges"] = Z(f.data)?.[1].map(function(e) {
			var t = Z(e.data), n = $y(Z(t[1][0].data)[1][0].data), r = $y(Z(t[2][0].data)[1][0].data);
			return {
				s: {
					r: n.getUint16(0, !0),
					c: n.getUint16(2, !0)
				},
				e: {
					r: n.getUint16(0, !0) + r.getUint16(0, !0) - 1,
					c: n.getUint16(2, !0) + r.getUint16(2, !0) - 1
				}
			};
		});
	}
	if (!n["!merges"]?.length && i[47]?.[0]) {
		var m = Z(i[47][0].data);
		if (m[2]?.[0]) {
			var h = Z(m[2][0].data);
			h[3]?.[0] && (n["!merges"] = ub(h[3], function(e) {
				var t = Z(Z(Z(e)[2][0].data)[1][0].data);
				if (t[1]?.[0]) {
					var n = Z(t[1][0].data);
					if (lb(n[1][0].data) == 67) {
						var r = Z(n[40][0].data);
						if (!(!r[3]?.[0] || !r[4]?.[0])) {
							var i = Z(r[3][0].data), a = Z(r[4][0].data), o = lb(i[1][0].data), s = i[2]?.[0] ? lb(i[2][0].data) : o, c = lb(a[1][0].data), l = a[2]?.[0] ? lb(a[2][0].data) : c;
							return {
								s: {
									r: c,
									c: o
								},
								e: {
									r: l,
									c: s
								}
							};
						}
					}
				}
			}).filter(function(e) {
				return e != null;
			}));
		}
	}
}
function Pb(e, t, n) {
	var r = Z(t.data), i = { "!ref": "A1" };
	n?.dense && (i["!data"] = []);
	var a = e[Cb(r[2][0].data)], o = lb(a[0].meta[1][0].data);
	if (o != 6001) throw Error(`6000 unexpected reference to ${o}`);
	return Nb(e, a[0], i, n), i;
}
function Fb(e, t, n) {
	var r = Z(t.data), i = {
		name: r[1]?.[0] ? eb(r[1][0].data) : "",
		sheets: []
	};
	return ub(r[2], Cb).forEach(function(t) {
		e[t].forEach(function(t) {
			lb(t.meta[1][0].data) == 6e3 && i.sheets.push(Pb(e, t, n));
		});
	}), i;
}
function Ib(e, t, n) {
	var r = Yx();
	r.Workbook = { WBProps: { date1904: !0 } };
	var i = Z(t.data);
	if (i[2]?.[0]) throw Error("Keynote presentations are not supported");
	if (ub(i[1], Cb).forEach(function(t) {
		e[t].forEach(function(t) {
			if (lb(t.meta[1][0].data) == 2) {
				var i = Fb(e, t, n);
				i.sheets.forEach(function(e, t) {
					Xx(r, e, t == 0 ? i.name : i.name + "_" + t, !0);
				});
			}
		});
	}), r.SheetNames.length == 0) throw Error("Empty NUMBERS file");
	return r.bookType = "numbers", r;
}
function Lb(e, t) {
	var n = {}, r = [];
	if (e.FullPaths.forEach(function(e) {
		if (e.match(/\.iwpv2/)) throw Error("Unsupported password protection");
	}), e.FileIndex.forEach(function(e) {
		if (e.name.match(/\.iwa$/) && e.content[0] == 0) {
			var t;
			try {
				t = mb(e.content);
			} catch (t) {
				return console.log("?? " + e.content.length + " " + (t.message || t));
			}
			var i;
			try {
				i = db(t);
			} catch (e) {
				return console.log("## " + (e.message || e));
			}
			i.forEach(function(e) {
				n[e.id] = e.messages, r.push(e.id);
			});
		}
	}), !r.length) throw Error("File has no messages");
	if (((n?.[1])?.[0].meta?.[1])?.[0].data && lb(n[1][0].meta[1][0].data) == 1e4) throw Error("Pages documents are not supported");
	var i = (n?.[1]?.[0]?.meta?.[1])?.[0].data && lb(n[1][0].meta[1][0].data) == 1 && n[1][0];
	if (i || r.forEach(function(e) {
		n[e].forEach(function(e) {
			if (lb(e.meta[1][0].data) >>> 0 == 1) {
				if (!i) i = e;
				else throw Error("Document has multiple roots");
			}
		});
	}), !i) throw Error("Cannot find Document root");
	return Ib(n, i, t);
}
function Rb(e, t, n) {
	var r = [
		[],
		[{
			type: 0,
			data: X(0)
		}],
		[{
			type: 0,
			data: X(0)
		}],
		[{
			type: 2,
			data: new Uint8Array([])
		}],
		[{
			type: 2,
			data: new Uint8Array(Array.from({ length: 510 }, function() {
				return 255;
			}))
		}],
		[{
			type: 0,
			data: X(5)
		}],
		[{
			type: 2,
			data: new Uint8Array([])
		}],
		[{
			type: 2,
			data: new Uint8Array(Array.from({ length: 510 }, function() {
				return 255;
			}))
		}],
		[{
			type: 0,
			data: X(1)
		}]
	];
	if (!r[6]?.[0] || !r[7]?.[0]) throw "Mutation only works on post-BNC storages!";
	var i = 0;
	if (r[7][0].data.length < 2 * e.length) {
		var a = new Uint8Array(2 * e.length);
		a.set(r[7][0].data), r[7][0].data = a;
	}
	if (r[4][0].data.length < 2 * e.length) {
		var o = new Uint8Array(2 * e.length);
		o.set(r[4][0].data), r[4][0].data = o;
	}
	for (var s = $y(r[7][0].data), c = 0, l = [], u = $y(r[4][0].data), d = 0, f = [], p = n ? 4 : 1, m = 0; m < e.length; ++m) {
		if (e[m] == null || e[m].t == "z" && !e[m].c?.length || e[m].t == "e") {
			s.setUint16(m * 2, 65535, !0), u.setUint16(m * 2, 65535);
			continue;
		}
		s.setUint16(m * 2, c / p, !0), u.setUint16(m * 2, d / p, !0);
		var h, g;
		switch (e[m].t) {
			case "d":
				if (e[m].v instanceof Date) {
					h = bb(e[m], t), g = xb(e[m], t);
					break;
				}
				h = bb(e[m], t), g = xb(e[m], t);
				break;
			case "s":
			case "n":
			case "b":
			case "z":
				h = bb(e[m], t), g = xb(e[m], t);
				break;
			default: throw Error("Unsupported value " + e[m]);
		}
		l.push(h), c += h.length, f.push(g), d += g.length, ++i;
	}
	for (r[2][0].data = X(i), r[5][0].data = X(5); m < r[7][0].data.length / 2; ++m) s.setUint16(m * 2, 65535, !0), u.setUint16(m * 2, 65535, !0);
	return r[6][0].data = nb(l), r[3][0].data = nb(f), r[8] = [{
		type: 0,
		data: X(+!!n)
	}], r;
}
function zb(e, t) {
	return {
		meta: [[], [{
			type: 0,
			data: X(e)
		}]],
		data: t
	};
}
function Bb(e, t) {
	t.last ||= 927262;
	for (var n = t.last; n < 2e6; ++n) if (!t[n]) return t[t.last = n] = e, n;
	throw Error("Too many messages");
}
function Vb(e) {
	var t = {}, n = [];
	return e.FileIndex.map(function(t, n) {
		return [t, e.FullPaths[n]];
	}).forEach(function(e) {
		var r = e[0], i = e[1];
		r.type == 2 && r.name.match(/\.iwa/) && r.content[0] == 0 && db(mb(r.content)).forEach(function(e) {
			n.push(e.id), t[e.id] = {
				deps: [],
				location: i,
				type: lb(e.messages[0].meta[1][0].data)
			};
		});
	}), e.FileIndex.forEach(function(e) {
		e.name.match(/\.iwa/) && e.content[0] == 0 && db(mb(e.content)).forEach(function(e) {
			e.messages.forEach(function(n) {
				[5, 6].forEach(function(r) {
					n.meta[r] && n.meta[r].forEach(function(n) {
						t[e.id].deps.push(lb(n.data));
					});
				});
			});
		});
	}), t;
}
function Hb(e, t, n) {
	return Q([
		[],
		[{
			type: 0,
			data: X(1)
		}],
		[],
		[{
			type: 5,
			data: new Uint8Array(Float32Array.from([e / 255]).buffer)
		}],
		[{
			type: 5,
			data: new Uint8Array(Float32Array.from([t / 255]).buffer)
		}],
		[{
			type: 5,
			data: new Uint8Array(Float32Array.from([n / 255]).buffer)
		}],
		[{
			type: 5,
			data: new Uint8Array(Float32Array.from([1]).buffer)
		}],
		[],
		[],
		[],
		[],
		[],
		[{
			type: 0,
			data: X(1)
		}]
	]);
}
function Ub(e) {
	switch (e) {
		case 0: return Hb(99, 222, 171);
		case 1: return Hb(162, 197, 240);
		case 2: return Hb(255, 189, 189);
	}
	return Hb(Math.random() * 255, Math.random() * 255, Math.random() * 255);
}
function Wb(e, t) {
	if (!t || !t.numbers) throw Error("Must pass a `numbers` option -- check the README");
	var n = W.read(t.numbers, { type: "base64" }), r = Vb(n), i = Kb(n, r, 1);
	if (i == null) throw "Could not find message 1 in Numbers template";
	var a = ub(Z(i.messages[0].data)[1], Cb);
	if (a.length > 1) throw Error("Template NUMBERS file must have exactly one sheet");
	return e.SheetNames.forEach(function(t, o) {
		o >= 1 && (Zb(n, r, o + 1), i = Kb(n, r, 1), a = ub(Z(i.messages[0].data)[1], Cb)), Qb(n, r, e.Sheets[t], t, o, a[o]);
	}), n;
}
function Gb(e, t, n, r) {
	var i = W.find(e, t[n].location);
	if (!i) throw `Could not find ${t[n].location} in Numbers template`;
	var a = db(mb(i.content));
	r(a.find(function(e) {
		return e.id == n;
	}), a), i.content = hb(fb(a)), i.size = i.content.length;
}
function Kb(e, t, n) {
	var r = W.find(e, t[n].location);
	if (!r) throw `Could not find ${t[n].location} in Numbers template`;
	return db(mb(r.content)).find(function(e) {
		return e.id == n;
	});
}
function qb(e, t, n) {
	e[3].push({
		type: 2,
		data: Q([
			[],
			[{
				type: 0,
				data: X(t)
			}],
			[{
				type: 2,
				data: tb(n.replace(/-[\s\S]*$/, ""))
			}],
			[{
				type: 2,
				data: tb(n)
			}],
			[{
				type: 2,
				data: new Uint8Array([
					2,
					0,
					0
				])
			}],
			[{
				type: 2,
				data: new Uint8Array([
					2,
					0,
					0
				])
			}],
			[],
			[],
			[],
			[],
			[{
				type: 0,
				data: X(0)
			}],
			[],
			[{
				type: 0,
				data: X(0)
			}]
		])
	}), e[1] = [{
		type: 0,
		data: X(Math.max(t + 1, lb(e[1][0].data)))
	}];
}
function Jb(e, t, n, r, i, a) {
	a ||= Bb({
		deps: [],
		location: "",
		type: t
	}, i);
	var o = `${r}-${a}.iwa`;
	i[a].location = "Root Entry" + o, W.utils.cfb_add(e, o, hb(fb([{
		id: a,
		messages: [zb(t, Q(n))]
	}])));
	var s = o.replace(/^[\/]/, "").replace(/^Index\//, "").replace(/\.iwa$/, "");
	return Gb(e, i, 2, function(e) {
		var t = Z(e.messages[0].data);
		qb(t, a || 0, s), e.messages[0].data = Q(t);
	}), a;
}
function Yb(e, t, n, r) {
	var i = t[n].location.replace(/^Root Entry\//, "").replace(/^Index\//, "").replace(/\.iwa$/, ""), a = e[3].findIndex(function(e) {
		var t = Z(e.data);
		return t[3]?.[0] ? eb(t[3][0].data) == i : !!(t[2]?.[0] && eb(t[2][0].data) == i);
	}), o = Z(e[3][a].data);
	o[6] ||= [], (Array.isArray(r) ? r : [r]).forEach(function(e) {
		o[6].push({
			type: 2,
			data: Q([[], [{
				type: 0,
				data: X(e)
			}]])
		});
	}), e[3][a].data = Q(o);
}
function Xb(e, t, n, r) {
	var i = t[n].location.replace(/^Root Entry\//, "").replace(/^Index\//, "").replace(/\.iwa$/, ""), a = e[3].findIndex(function(e) {
		var t = Z(e.data);
		return t[3]?.[0] ? eb(t[3][0].data) == i : !!(t[2]?.[0] && eb(t[2][0].data) == i);
	}), o = Z(e[3][a].data);
	o[6] ||= [], o[6] = o[6].filter(function(e) {
		return lb(Z(e.data)[1][0].data) != r;
	}), e[3][a].data = Q(o);
}
function Zb(e, t, n) {
	var r = -1, i = -1, a = {};
	Gb(e, t, 1, function(n, o) {
		var s = Z(n.messages[0].data);
		r = Cb(Z(n.messages[0].data)[1][0].data), i = Bb({
			deps: [1],
			location: t[r].location,
			type: 2
		}, t), a[r] = i, Tb(n, i), s[1].push({
			type: 2,
			data: wb(i)
		});
		var c = Kb(e, t, r);
		c.id = i, t[1].location == t[i].location ? o.push(c) : Gb(e, t, i, function(e, t) {
			return t.push(c);
		}), n.messages[0].data = Q(s);
	});
	var o = -1;
	Gb(e, t, i, function(n, r) {
		for (var s = Z(n.messages[0].data), c = 3; c <= 69; ++c) delete s[c];
		var l = ub(s[2], Cb);
		l.forEach(function(e) {
			return Eb(n, e);
		}), o = Bb({
			deps: [i],
			location: t[l[0]].location,
			type: t[l[0]].type
		}, t), Tb(n, o), a[l[0]] = o, s[2] = [{
			type: 2,
			data: wb(o)
		}];
		var u = Kb(e, t, l[0]);
		u.id = o, t[l[0]].location == t[i].location ? r.push(u) : (Gb(e, t, 2, function(e) {
			var n = Z(e.messages[0].data);
			Yb(n, t, i, o), e.messages[0].data = Q(n);
		}), Gb(e, t, o, function(e, t) {
			return t.push(u);
		})), n.messages[0].data = Q(s);
	});
	var s = -1;
	Gb(e, t, o, function(n, r) {
		for (var i = Z(n.messages[0].data), c = Z(i[1][0].data), l = 3; l <= 69; ++l) delete c[l];
		var u = Cb(c[2][0].data);
		c[2][0].data = wb(a[u]), i[1][0].data = Q(c);
		var d = Cb(i[2][0].data);
		Eb(n, d), s = Bb({
			deps: [o],
			location: t[d].location,
			type: t[d].type
		}, t), Tb(n, s), a[d] = s, i[2][0].data = wb(s);
		var f = Kb(e, t, d);
		f.id = s, t[o].location == t[s].location ? r.push(f) : Gb(e, t, s, function(e, t) {
			return t.push(f);
		}), n.messages[0].data = Q(i);
	}), Gb(e, t, s, function(r, i) {
		var o, c, l = Z(r.messages[0].data), u = eb(l[1][0].data).replace(/-[A-Z0-9]*/, `-${("0000" + n.toString(16)).slice(-4)}`);
		l[1][0].data = tb(u), [
			12,
			13,
			29,
			31,
			32,
			33,
			39,
			44,
			47,
			81,
			82,
			84
		].forEach(function(e) {
			return delete l[e];
		}), l[45] && (Eb(r, Cb(Z(l[45][0].data)[1][0].data)), delete l[45]), l[70] && ((o = Z(l[70][0].data)[2]) == null || o.forEach(function(e) {
			var t = Z(e.data);
			[2, 3].map(function(e) {
				return t[e][0];
			}).forEach(function(e) {
				var t = Z(e.data);
				t[8] && Eb(r, Cb(t[8][0].data));
			});
		}), delete l[70]), [
			46,
			30,
			34,
			35,
			36,
			38,
			48,
			49,
			60,
			61,
			62,
			63,
			64,
			71,
			72,
			73,
			74,
			75,
			85,
			86,
			87,
			88,
			89
		].forEach(function(e) {
			if (l[e]) {
				var t = Cb(l[e][0].data);
				delete l[e], Eb(r, t);
			}
		});
		var d = Z(l[4][0].data);
		[
			2,
			4,
			5,
			6,
			11,
			12,
			13,
			15,
			16,
			17,
			18,
			19,
			20,
			21,
			22
		].forEach(function(n) {
			if (d[n]?.[0]) {
				var o = Cb(d[n][0].data), c = Bb({
					deps: [s],
					location: t[o].location,
					type: t[o].type
				}, t);
				Eb(r, o), Tb(r, c), a[o] = c;
				var l = Kb(e, t, o);
				if (l.id = c, t[o].location == t[s].location) i.push(l);
				else {
					t[c].location = t[o].location.replace(o.toString(), c.toString()), t[c].location == t[o].location && (t[c].location = t[c].location.replace(/\.iwa/, `-${c}.iwa`)), W.utils.cfb_add(e, t[c].location, hb(fb([l])));
					var u = t[c].location.replace(/^Root Entry\//, "").replace(/^Index\//, "").replace(/\.iwa$/, "");
					Gb(e, t, 2, function(e) {
						var n = Z(e.messages[0].data);
						qb(n, c, u), Yb(n, t, s, c), e.messages[0].data = Q(n);
					});
				}
				d[n][0].data = wb(c);
			}
		});
		var f = Z(d[1][0].data);
		(c = f[2]) == null || c.forEach(function(n) {
			var o = Cb(n.data), c = Bb({
				deps: [s],
				location: t[o].location,
				type: t[o].type
			}, t);
			Eb(r, o), Tb(r, c), a[o] = c;
			var l = Kb(e, t, o);
			if (l.id = c, t[o].location == t[s].location) i.push(l);
			else {
				t[c].location = t[o].location.replace(o.toString(), c.toString()), t[c].location == t[o].location && (t[c].location = t[c].location.replace(/\.iwa/, `-${c}.iwa`)), W.utils.cfb_add(e, t[c].location, hb(fb([l])));
				var u = t[c].location.replace(/^Root Entry\//, "").replace(/^Index\//, "").replace(/\.iwa$/, "");
				Gb(e, t, 2, function(e) {
					var n = Z(e.messages[0].data);
					qb(n, c, u), Yb(n, t, s, c), e.messages[0].data = Q(n);
				});
			}
			n.data = wb(c);
		}), d[1][0].data = Q(f);
		var p = Z(d[3][0].data);
		p[1].forEach(function(n) {
			var i = Z(n.data), o = Cb(i[2][0].data), c = a[o];
			if (!a[o]) {
				c = Bb({
					deps: [s],
					location: "",
					type: t[o].type
				}, t), t[c].location = `Root Entry/Index/Tables/Tile-${c}.iwa`, a[o] = c;
				var l = Kb(e, t, o);
				l.id = c, Eb(r, o), Tb(r, c), W.utils.cfb_add(e, `/Index/Tables/Tile-${c}.iwa`, hb(fb([l]))), Gb(e, t, 2, function(e) {
					var n = Z(e.messages[0].data);
					n[3].push({
						type: 2,
						data: Q([
							[],
							[{
								type: 0,
								data: X(c)
							}],
							[{
								type: 2,
								data: tb("Tables/Tile")
							}],
							[{
								type: 2,
								data: tb(`Tables/Tile-${c}`)
							}],
							[{
								type: 2,
								data: new Uint8Array([
									2,
									0,
									0
								])
							}],
							[{
								type: 2,
								data: new Uint8Array([
									2,
									0,
									0
								])
							}],
							[],
							[],
							[],
							[],
							[{
								type: 0,
								data: X(0)
							}],
							[],
							[{
								type: 0,
								data: X(0)
							}]
						])
					}), n[1] = [{
						type: 0,
						data: X(Math.max(c + 1, lb(n[1][0].data)))
					}], Yb(n, t, s, c), e.messages[0].data = Q(n);
				});
			}
			i[2][0].data = wb(c), n.data = Q(i);
		}), d[3][0].data = Q(p), l[4][0].data = Q(d), r.messages[0].data = Q(l);
	});
}
function Qb(e, t, n, r, i, a) {
	var o = [];
	Gb(e, t, a, function(e) {
		var t = Z(e.messages[0].data);
		t[1] = [{
			type: 2,
			data: tb(r)
		}], o = ub(t[2], Cb), e.messages[0].data = Q(t);
	});
	var s = Cb(Z(Kb(e, t, o[0]).messages[0].data)[2][0].data);
	Gb(e, t, s, function(r, i) {
		return ex(e, t, n, r, i, s);
	});
}
var $b = !0;
function ex(e, t, n, r, i, a) {
	if (!n["!ref"]) throw Error("Cannot export empty sheet to NUMBERS");
	var o = Ki(n["!ref"]);
	o.s.r = o.s.c = 0;
	var s = !1;
	o.e.c > 999 && (s = !0, o.e.c = 999), o.e.r > 999999 && (s = !0, o.e.r = 999999), s && console.error(`Truncating to ${qi(o)}`);
	var c = [];
	if (n["!data"]) c = n["!data"];
	else {
		for (var l = [], u = 0; u <= o.e.c; ++u) l[u] = Bi(u);
		for (var d = 0; d <= o.e.r; ++d) {
			c[d] = [];
			var f = "" + (d + 1);
			for (u = 0; u <= o.e.c; ++u) {
				var p = n[l[u] + f];
				p && (c[d][u] = p);
			}
		}
	}
	var m = {
		cmnt: [{
			a: "~54ee77S~",
			t: "... the people who are crazy enough to think they can change the world, are the ones who do."
		}],
		ferr: [],
		fmla: [],
		nfmt: [],
		ofmt: [],
		rsst: [{
			v: "~54ee77S~",
			l: "https://sheetjs.com/"
		}],
		sst: ["~Sh33tJ5~"]
	}, h = Z(r.messages[0].data);
	h[6][0].data = X(o.e.r + 1), h[7][0].data = X(o.e.c + 1), delete h[46];
	var g = Z(h[4][0].data);
	Gb(e, t, Cb(Z(g[1][0].data)[2][0].data), function(e, t) {
		var n = Z(e.messages[0].data);
		if (n?.[2]?.[0]) for (var r = 0; r < c.length; ++r) {
			var i = Z(n[2][0].data);
			i[1][0].data = X(r), i[4][0].data = X(c[r].length), n[2][r] = {
				type: n[2][0].type,
				data: Q(i)
			};
		}
		e.messages[0].data = Q(n);
	}), Gb(e, t, Cb(g[2][0].data), function(e, t) {
		for (var n = Z(e.messages[0].data), r = 0; r <= o.e.c; ++r) {
			var i = Z(n[2][0].data);
			i[1][0].data = X(r), i[4][0].data = X(o.e.r + 1), n[2][r] = {
				type: n[2][0].type,
				data: Q(i)
			};
		}
		e.messages[0].data = Q(n);
	});
	var _ = Z(g[9][0].data);
	_[1] = [];
	var v = Z(g[3][0].data), y = 256;
	v[2] = [{
		type: 0,
		data: X(y)
	}];
	var b = Cb(Z(v[1][0].data)[2][0].data), x = function() {
		var n = Z(Kb(e, t, 2).messages[0].data)[3].filter(function(e) {
			return lb(Z(e.data)[1][0].data) == b;
		});
		return n?.length ? lb(Z(n[0].data)[12][0].data) : 0;
	}();
	W.utils.cfb_del(e, t[b].location), Gb(e, t, 2, function(e) {
		var n = Z(e.messages[0].data);
		n[3] = n[3].filter(function(e) {
			return lb(Z(e.data)[1][0].data) != b;
		}), Xb(n, t, a, b), e.messages[0].data = Q(n);
	}), Eb(r, b), v[1] = [];
	for (var S = Math.ceil((o.e.r + 1) / y), C = 0; C < S; ++C) {
		var w = Bb({
			deps: [],
			location: "",
			type: 6002
		}, t);
		t[w].location = `Root Entry/Index/Tables/Tile-${w}.iwa`;
		for (var T = [
			[],
			[{
				type: 0,
				data: X(0)
			}],
			[{
				type: 0,
				data: X(Math.min(o.e.r + 1, (C + 1) * y))
			}],
			[{
				type: 0,
				data: X(0)
			}],
			[{
				type: 0,
				data: X(Math.min((C + 1) * y, o.e.r + 1) - C * y)
			}],
			[],
			[{
				type: 0,
				data: X(5)
			}],
			[{
				type: 0,
				data: X(1)
			}],
			[{
				type: 0,
				data: X(+!!$b)
			}]
		], E = C * y; E <= Math.min(o.e.r, (C + 1) * y - 1); ++E) {
			var D = Rb(c[E], m, $b);
			D[1][0].data = X(E - C * y), T[5].push({
				data: Q(D),
				type: 2
			});
		}
		v[1].push({
			type: 2,
			data: Q([
				[],
				[{
					type: 0,
					data: X(C)
				}],
				[{
					type: 2,
					data: wb(w)
				}]
			])
		});
		var O = hb(fb([{
			id: w,
			messages: [zb(6002, Q(T))]
		}]));
		W.utils.cfb_add(e, `/Index/Tables/Tile-${w}.iwa`, O), Gb(e, t, 2, function(e) {
			var n = Z(e.messages[0].data);
			n[3].push({
				type: 2,
				data: Q([
					[],
					[{
						type: 0,
						data: X(w)
					}],
					[{
						type: 2,
						data: tb("Tables/Tile")
					}],
					[{
						type: 2,
						data: tb(`Tables/Tile-${w}`)
					}],
					[{
						type: 2,
						data: new Uint8Array([
							2,
							0,
							0
						])
					}],
					[{
						type: 2,
						data: new Uint8Array([
							2,
							0,
							0
						])
					}],
					[],
					[],
					[],
					[],
					[{
						type: 0,
						data: X(0)
					}],
					[],
					[{
						type: 0,
						data: X(x)
					}]
				])
			}), n[1] = [{
				type: 0,
				data: X(Math.max(w + 1, lb(n[1][0].data)))
			}], Yb(n, t, a, w), e.messages[0].data = Q(n);
		}), Tb(r, w), _[1].push({
			type: 2,
			data: Q([
				[],
				[{
					type: 0,
					data: X(C * y)
				}],
				[{
					type: 0,
					data: X(C)
				}]
			])
		});
	}
	if (g[3][0].data = Q(v), g[9][0].data = Q(_), g[10] = [{
		type: 2,
		data: new Uint8Array([])
	}], n["!merges"]) {
		var k = Bb({
			type: 6144,
			deps: [a],
			location: t[a].location
		}, t);
		i.push({
			id: k,
			messages: [zb(6144, Q([[], n["!merges"].map(function(e) {
				return {
					type: 2,
					data: Q([
						[],
						[{
							type: 2,
							data: Q([[], [{
								type: 5,
								data: new Uint8Array(new Uint16Array([e.s.r, e.s.c]).buffer)
							}]])
						}],
						[{
							type: 2,
							data: Q([[], [{
								type: 5,
								data: new Uint8Array(new Uint16Array([e.e.r - e.s.r + 1, e.e.c - e.s.c + 1]).buffer)
							}]])
						}]
					])
				};
			})]))]
		}), g[13] = [{
			type: 2,
			data: wb(k)
		}], Gb(e, t, 2, function(e) {
			var n = Z(e.messages[0].data);
			Yb(n, t, a, k), e.messages[0].data = Q(n);
		}), Tb(r, k);
	} else delete g[13];
	Gb(e, t, Cb(g[4][0].data), function(e) {
		var t = Z(e.messages[0].data);
		t[3] = [], m.sst.forEach(function(e, n) {
			n != 0 && t[3].push({
				type: 2,
				data: Q([
					[],
					[{
						type: 0,
						data: X(n)
					}],
					[{
						type: 0,
						data: X(1)
					}],
					[{
						type: 2,
						data: tb(e)
					}]
				])
			});
		}), e.messages[0].data = Q(t);
	});
	var A = Cb(g[17][0].data);
	if (Gb(e, t, A, function(n) {
		var r = Z(n.messages[0].data);
		r[3] = [];
		var i = [
			904980,
			903835,
			903815,
			903845
		];
		m.rsst.forEach(function(a, o) {
			if (o != 0) {
				var s = [
					[],
					[{
						type: 0,
						data: new Uint8Array([5])
					}],
					[],
					[{
						type: 2,
						data: tb(a.v)
					}]
				];
				s[10] = [{
					type: 0,
					data: new Uint8Array([1])
				}], s[19] = [{
					type: 2,
					data: new Uint8Array([
						10,
						6,
						8,
						0,
						18,
						2,
						101,
						110
					])
				}], s[5] = [{
					type: 2,
					data: new Uint8Array([
						10,
						8,
						8,
						0,
						18,
						4,
						8,
						155,
						149,
						55
					])
				}], s[2] = [{
					type: 2,
					data: new Uint8Array([
						8,
						148,
						158,
						55
					])
				}], s[6] = [{
					type: 2,
					data: new Uint8Array([
						10,
						6,
						8,
						0,
						16,
						0,
						24,
						0
					])
				}], s[7] = [{
					type: 2,
					data: new Uint8Array([
						10,
						8,
						8,
						0,
						18,
						4,
						8,
						135,
						149,
						55
					])
				}], s[8] = [{
					type: 2,
					data: new Uint8Array([
						10,
						8,
						8,
						0,
						18,
						4,
						8,
						165,
						149,
						55
					])
				}], s[14] = [{
					type: 2,
					data: new Uint8Array([
						10,
						6,
						8,
						0,
						16,
						0,
						24,
						0
					])
				}], s[24] = [{
					type: 2,
					data: new Uint8Array([
						10,
						6,
						8,
						0,
						16,
						0,
						24,
						0
					])
				}];
				var c = Bb({
					deps: [],
					location: "",
					type: 2001
				}, t), l = [];
				if (a.l) {
					var u = Jb(e, 2032, [
						[],
						[],
						[{
							type: 2,
							data: tb(a.l)
						}]
					], "/Index/Tables/DataList", t);
					s[11] = [];
					var d = [[], []];
					d[1] ||= [], d[1].push({
						type: 2,
						data: Q([
							[],
							[{
								type: 0,
								data: X(0)
							}],
							[{
								type: 2,
								data: wb(u)
							}]
						])
					}), s[11][0] = {
						type: 2,
						data: Q(d)
					}, l.push(u);
				}
				Jb(e, 2001, s, "/Index/Tables/DataList", t, c), Gb(e, t, c, function(e) {
					i.forEach(function(t) {
						return Tb(e, t);
					}), l.forEach(function(t) {
						return Tb(e, t);
					});
				});
				var f = Jb(e, 6218, [
					[],
					[{
						type: 2,
						data: wb(c)
					}],
					[],
					[{
						type: 2,
						data: new Uint8Array([
							13,
							255,
							255,
							255,
							0,
							18,
							10,
							16,
							255,
							255,
							1,
							24,
							255,
							255,
							255,
							255,
							7
						])
					}]
				], "/Index/Tables/DataList", t);
				Gb(e, t, f, function(e) {
					return Tb(e, c);
				}), r[3].push({
					type: 2,
					data: Q([
						[],
						[{
							type: 0,
							data: X(o)
						}],
						[{
							type: 0,
							data: X(1)
						}],
						[],
						[],
						[],
						[],
						[],
						[],
						[{
							type: 2,
							data: wb(f)
						}]
					])
				}), Tb(n, f), Gb(e, t, 2, function(e) {
					var n = Z(e.messages[0].data);
					Yb(n, t, A, f), Yb(n, t, f, c), Yb(n, t, c, l), Yb(n, t, c, i), e.messages[0].data = Q(n);
				});
			}
		}), n.messages[0].data = Q(r);
	}), m.cmnt.length > 1) {
		var j = Cb(g[19][0].data), ee = {}, M = 0;
		Gb(e, t, j, function(n) {
			var r = Z(n.messages[0].data);
			r[3] = [], m.cmnt.forEach(function(i, a) {
				if (a != 0) {
					var o = [];
					i.replies && i.replies.forEach(function(n) {
						ee[n.a || ""] || (ee[n.a || ""] = Jb(e, 212, [
							[],
							[{
								type: 2,
								data: tb(n.a || "")
							}],
							[{
								type: 2,
								data: Ub(++M)
							}],
							[],
							[{
								type: 0,
								data: X(0)
							}]
						], "/Index/Tables/DataList", t));
						var r = ee[n.a || ""], i = Jb(e, 3056, [
							[],
							[{
								type: 2,
								data: tb(n.t || "")
							}],
							[{
								type: 2,
								data: Q([[], [{
									type: 1,
									data: new Uint8Array([
										0,
										0,
										0,
										128,
										116,
										109,
										182,
										65
									])
								}]])
							}],
							[{
								type: 2,
								data: wb(r)
							}]
						], "/Index/Tables/DataList", t);
						Gb(e, t, i, function(e) {
							return Tb(e, r);
						}), o.push(i), Gb(e, t, 2, function(e) {
							var n = Z(e.messages[0].data);
							Yb(n, t, i, r), e.messages[0].data = Q(n);
						});
					}), ee[i.a || ""] || (ee[i.a || ""] = Jb(e, 212, [
						[],
						[{
							type: 2,
							data: tb(i.a || "")
						}],
						[{
							type: 2,
							data: Ub(++M)
						}],
						[],
						[{
							type: 0,
							data: X(0)
						}]
					], "/Index/Tables/DataList", t));
					var s = ee[i.a || ""], c = Jb(e, 3056, [
						[],
						[{
							type: 2,
							data: tb(i.t || "")
						}],
						[{
							type: 2,
							data: Q([[], [{
								type: 1,
								data: new Uint8Array([
									0,
									0,
									0,
									128,
									116,
									109,
									182,
									65
								])
							}]])
						}],
						[{
							type: 2,
							data: wb(s)
						}],
						o.map(function(e) {
							return {
								type: 2,
								data: wb(e)
							};
						}),
						[{
							type: 2,
							data: Q([
								[],
								[{
									type: 0,
									data: X(a)
								}],
								[{
									type: 0,
									data: X(0)
								}]
							])
						}]
					], "/Index/Tables/DataList", t);
					Gb(e, t, c, function(e) {
						Tb(e, s), o.forEach(function(t) {
							return Tb(e, t);
						});
					}), r[3].push({
						type: 2,
						data: Q([
							[],
							[{
								type: 0,
								data: X(a)
							}],
							[{
								type: 0,
								data: X(1)
							}],
							[],
							[],
							[],
							[],
							[],
							[],
							[],
							[{
								type: 2,
								data: wb(c)
							}]
						])
					}), Tb(n, c), Gb(e, t, 2, function(e) {
						var n = Z(e.messages[0].data);
						Yb(n, t, j, c), Yb(n, t, c, s), o.length && Yb(n, t, c, o), e.messages[0].data = Q(n);
					});
				}
			}), r[2][0].data = X(m.cmnt.length + 1), n.messages[0].data = Q(r);
		});
	}
	h[4][0].data = Q(g), r.messages[0].data = Q(h);
}
function tx(e) {
	return function(t) {
		for (var n = 0; n != e.length; ++n) {
			var r = e[n];
			t[r[0]] === void 0 && (t[r[0]] = r[1]), r[2] === "n" && (t[r[0]] = Number(t[r[0]]));
		}
	};
}
function nx(e) {
	tx([
		["cellNF", !1],
		["cellHTML", !0],
		["cellFormula", !0],
		["cellStyles", !1],
		["cellText", !0],
		["cellDates", !1],
		["sheetStubs", !1],
		[
			"sheetRows",
			0,
			"n"
		],
		["bookDeps", !1],
		["bookSheets", !1],
		["bookProps", !1],
		["bookFiles", !1],
		["bookVBA", !1],
		["password", ""],
		["WTF", !1]
	])(e);
}
function rx(e) {
	tx([
		["cellDates", !1],
		["bookSST", !1],
		["bookType", "xlsx"],
		["compression", !1],
		["WTF", !1]
	])(e);
}
function ix(e) {
	return po.WS.indexOf(e) > -1 ? "sheet" : po.CS && e == po.CS ? "chart" : po.DS && e == po.DS ? "dialog" : po.MS && e == po.MS ? "macro" : e && e.length ? e : "sheet";
}
function ax(e, t) {
	if (!e) return 0;
	try {
		e = t.map(function(t) {
			return t.id ||= t.strRelID, [
				t.name,
				e["!id"][t.id].Target,
				ix(e["!id"][t.id].Type)
			];
		});
	} catch {
		return null;
	}
	return !e || e.length === 0 ? null : e;
}
function ox(e, t, n, r, i, a, o, s) {
	if (!(!e || !e["!legdrawel"])) {
		var c = qn(n, $n(e["!legdrawel"].Target, r), !0);
		c && bf(kr(c), e, s || []);
	}
}
function sx(e, t, n, r, i, a, o, s, c, l, u, d) {
	try {
		a[r] = ho(qn(e, n, !0), t);
		var f = Kn(e, t), p;
		switch (s) {
			case "sheet":
				p = av(f, t, i, c, a[r], l, u, d);
				break;
			case "chart":
				if (p = ov(f, t, i, c, a[r], l, u, d), !p || !p["!drawel"]) break;
				var m = $n(p["!drawel"].Target, t), h = mo(m), g = yf(qn(e, m, !0), ho(qn(e, h, !0), m));
				if (g == null) break;
				var _ = $n(g, m), v = mo(_);
				p = C_(qn(e, _, !0), _, c, ho(qn(e, v, !0), _), l, p);
				break;
			case "macro":
				p = sv(f, t, i, c, a[r], l, u, d);
				break;
			case "dialog":
				p = cv(f, t, i, c, a[r], l, u, d);
				break;
			default: throw Error("Unrecognized sheet type " + s);
		}
		if (o[r] = p, p && a && a[r]) {
			var y = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/table", b, x = a[r]["!id"] || {};
			if (p["!tableIds"]) {
				var S = Object.create(null), C = Object.create(null);
				tn(x).forEach(function(e) {
					S[ur(kr(e))] = x[e];
				}), b = [], p["!tableIds"].forEach(function(e) {
					var t = ur(kr(e));
					if (!C[t]) {
						C[t] = !0;
						var n = S[t];
						if (!t || !n || n.Type !== y || n.TargetMode === "External") throw Error("Invalid table relationship");
						b.push(n);
					}
				});
			} else b = tn(x).map(function(e) {
				return x[e];
			}).filter(function(e) {
				return e.Type === y;
			});
			b.forEach(function(n) {
				var r = qn(e, $n(n.Target, t), !0);
				if (!r) throw Error("Missing table part");
				(p["!tableXml"] || (p["!tableXml"] = [])).push(kr(r));
			});
		}
		var w = [], T = [];
		a && a[r] && tn(a[r]).forEach(function(n) {
			var i = "";
			if (a[r][n].Type == po.CMNT) {
				if (i = $n(a[r][n].Target, t), w = dv(Kn(e, i, !0), i, c), !w || !w.length) return;
				Cf(p, w, !1);
			}
			a[r][n].Type == po.TCMNT && (i = $n(a[r][n].Target, t), T = T.concat(Ef(Kn(e, i, !0), c)));
		}), T && T.length && Cf(p, T, !0, c.people || []), ox(p, s, e, t, i, c, l, w);
	} catch (e) {
		if (c.WTF) throw e;
		(l.UnreadableSheets ||= []).push(r);
	}
}
function cx(e) {
	return e.charAt(0) == "/" ? e.slice(1) : e;
}
function lx(e, t) {
	if (Vt(), t ||= {}, nx(t), Wn(e, "META-INF/manifest.xml") || Wn(e, "objectdata.xml")) return Uy(e, t);
	if (Wn(e, "Index/Document.iwa")) {
		if (typeof Uint8Array > "u") throw Error("NUMBERS file parsing requires Uint8Array support");
		if (Lb !== void 0) {
			if (e.FileIndex) return Lb(e, t);
			var n = W.utils.cfb_new();
			return Yn(e).forEach(function(t) {
				Xn(n, t, Jn(e, t));
			}), Lb(n, t);
		}
		throw Error("Unsupported NUMBERS file");
	}
	if (!Wn(e, "[Content_Types].xml")) {
		if (Wn(e, "index.xml.gz")) throw Error("Unsupported NUMBERS 08 file");
		if (Wn(e, "index.xml")) throw Error("Unsupported NUMBERS 09 file");
		var r = W.find(e, "Index.zip");
		if (r) return t = vn(t), delete t.type, typeof r.content == "string" && (t.type = "binary"), typeof Bun < "u" && Buffer.isBuffer(r.content) ? xx(new Uint8Array(r.content), t) : xx(r.content, t);
		throw Error("Unsupported ZIP file");
	}
	var i = Yn(e), a = uo(qn(e, "[Content_Types].xml")), o = !1, s, c;
	if (a.workbooks.length === 0 && (c = "xl/workbook.xml", Kn(e, c, !0) && a.workbooks.push(c)), a.workbooks.length === 0) {
		if (c = "xl/workbook.bin", !Kn(e, c, !0)) throw Error("Could not find workbook");
		a.workbooks.push(c), o = !0;
	}
	a.workbooks[0].slice(-3) == "bin" && (o = !0);
	var l = {}, u = {};
	if (!t.bookSheets && !t.bookProps) {
		if (yh = [], a.sst) try {
			yh = uv(Kn(e, cx(a.sst)), a.sst, t);
		} catch (e) {
			if (t.WTF) throw e;
		}
		t.cellStyles && a.themes.length && (l = qd(qn(e, a.themes[0].replace(/^\//, ""), !0) || "", t)), a.style && (u = lv(Kn(e, cx(a.style)), a.style, l, t));
	}
	a.links.map(function(n) {
		try {
			var r = ho(qn(e, mo(cx(n))), n);
			return pv(Kn(e, cx(n)), r, n, t);
		} catch {}
	});
	var d = iv(Kn(e, cx(a.workbooks[0])), a.workbooks[0], t), f = {}, p = "";
	a.coreprops.length && (p = Kn(e, cx(a.coreprops[0]), !0), p && (f = Eo(p)), a.extprops.length !== 0 && (p = Kn(e, cx(a.extprops[0]), !0), p && Mo(p, f, t)));
	var m = {};
	(!t.bookSheets || t.bookProps) && a.custprops.length !== 0 && (p = qn(e, cx(a.custprops[0]), !0), p && (m = Fo(p, t)));
	var h = {};
	if ((t.bookSheets || t.bookProps) && (d.Sheets ? s = d.Sheets.map(function(e) {
		return e.name;
	}) : f.Worksheets && f.SheetNames.length > 0 && (s = f.SheetNames), t.bookProps && (h.Props = f, h.Custprops = m), t.bookSheets && s !== void 0 && (h.SheetNames = s), t.bookSheets ? h.SheetNames : t.bookProps)) return h;
	s = {};
	var g = {};
	t.bookDeps && a.calcchain && (g = fv(Kn(e, cx(a.calcchain)), a.calcchain, t));
	var _ = 0, v = {}, y, b, x = d.Sheets;
	f.Worksheets = x.length, f.SheetNames = [];
	for (var S = 0; S != x.length; ++S) f.SheetNames[S] = x[S].name;
	var C = o ? "bin" : "xml", w = a.workbooks[0].lastIndexOf("/"), T = (a.workbooks[0].slice(0, w + 1) + "_rels/" + a.workbooks[0].slice(w + 1) + ".rels").replace(/^\//, "");
	Wn(e, T) || (T = "xl/_rels/workbook." + C + ".rels");
	var E = ho(qn(e, T, !0), T.replace(/_rels.*/, "s5s"));
	(a.metadata || []).length >= 1 && (t.xlmeta = mv(Kn(e, cx(a.metadata[0])), a.metadata[0], t)), (a.people || []).length >= 1 && (t.people = Of(Kn(e, cx(a.people[0])), t)), E &&= ax(E, d.Sheets);
	var D = +!!Kn(e, "xl/worksheets/sheet.xml", !0);
	wsloop: for (_ = 0; _ != f.Worksheets; ++_) {
		var O = "sheet";
		if (E && E[_] ? (y = "xl/" + E[_][1].replace(/[\/]?xl\//, ""), Wn(e, y) || (y = E[_][1]), Wn(e, y) || (y = T.replace(/_rels\/[\S\s]*$/, "") + E[_][1]), O = E[_][2]) : (y = "xl/worksheets/sheet" + (_ + 1 - D) + "." + C, y = y.replace(/sheet0\./, "sheet.")), b = y.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels"), t && t.sheets != null) switch (typeof t.sheets) {
			case "number":
				if (_ != t.sheets) continue wsloop;
				break;
			case "string":
				if (f.SheetNames[_].toLowerCase() != t.sheets.toLowerCase()) continue wsloop;
				break;
			default: if (Array.isArray && Array.isArray(t.sheets)) {
				for (var k = !1, A = 0; A != t.sheets.length; ++A) typeof t.sheets[A] == "number" && t.sheets[A] == _ && (k = 1), typeof t.sheets[A] == "string" && t.sheets[A].toLowerCase() == f.SheetNames[_].toLowerCase() && (k = 1);
				if (!k) continue wsloop;
			}
		}
		sx(e, y, b, f.SheetNames[_], _, v, s, O, t, d, l, u);
	}
	return h = {
		Directory: a,
		Workbook: d,
		Props: f,
		Custprops: m,
		Deps: g,
		Sheets: s,
		SheetNames: f.SheetNames,
		Strings: yh,
		Styles: u,
		Themes: l,
		SSF: vn(U)
	}, t && t.bookFiles && (e.files ? (h.keys = i, h.files = e.files) : (h.keys = [], h.files = {}, e.FullPaths.forEach(function(t, n) {
		t = t.replace(/^Root Entry[\/]/, ""), h.keys.push(t), h.files[t] = e.FileIndex[n];
	}))), t && t.bookVBA && (a.vba.length > 0 ? h.vbaraw = Kn(e, cx(a.vba[0]), !0) : a.defaults && a.defaults.bin === If && (h.vbaraw = Kn(e, "xl/vbaProject.bin", !0))), h.bookType = o ? "xlsb" : "xlsx", h;
}
function ux(e, t) {
	var n = t || {}, r = "Workbook", i = W.find(e, r);
	try {
		if (r = "/!DataSpaces/Version", i = W.find(e, r), !i || !i.content || (_u(i.content), r = "/!DataSpaces/DataSpaceMap", i = W.find(e, r), !i || !i.content)) throw Error("ECMA-376 Encrypted file missing " + r);
		var a = yu(i.content);
		if (a.length !== 1 || a[0].comps.length !== 1 || a[0].comps[0].t !== 0 || a[0].name !== "StrongEncryptionDataSpace" || a[0].comps[0].v !== "EncryptedPackage") throw Error("ECMA-376 Encrypted file bad " + r);
		if (r = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", i = W.find(e, r), !i || !i.content) throw Error("ECMA-376 Encrypted file missing " + r);
		var o = bu(i.content);
		if (o.length != 1 || o[0] != "StrongEncryptionTransform") throw Error("ECMA-376 Encrypted file bad " + r);
		if (r = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary", i = W.find(e, r), !i || !i.content) throw Error("ECMA-376 Encrypted file missing " + r);
		Su(i.content);
	} catch {}
	if (r = "/EncryptionInfo", i = W.find(e, r), !i || !i.content) throw Error("ECMA-376 Encrypted file missing " + r);
	var s = Tu(i.content);
	if (r = "/EncryptedPackage", i = W.find(e, r), !i || !i.content) throw Error("ECMA-376 Encrypted file missing " + r);
	if (s[0] == 4 && typeof decrypt_agile < "u") return decrypt_agile(s[1], i.content, n.password || "", n);
	if (s[0] == 2 && typeof decrypt_std76 < "u") return decrypt_std76(s[1], i.content, n.password || "", n);
	throw Error("File is password-protected");
}
function dx(e, t) {
	e && !e.SSF && (e.SSF = vn(U)), e && e.SSF && (Vt(), Bt(e.SSF), t.revssf = an(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF), t.rels = {}, t.wbrels = {}, t.Strings = [], t.Strings.Count = 0, t.Strings.Unique = 0, xh ? t.revStrings = /* @__PURE__ */ new Map() : (t.revStrings = {}, t.revStrings.foo = [], delete t.revStrings.foo);
	var n = "bin", r = !0, i = lo();
	rx(t ||= {});
	var a = Zn(), o = "", s = 0;
	if (t.cellXfs = [], Th(t.cellXfs, {}, { revssf: { General: 0 } }), e.Props ||= {}, o = "docProps/core.xml", Xn(a, o, Oo(e.Props, t)), i.coreprops.push(o), _o(t.rels, 2, o, po.CORE_PROPS), o = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) {
		if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
		else {
			for (var c = [], l = 0; l < e.SheetNames.length; ++l) (e.Workbook.Sheets[l] || {}).Hidden != 2 && c.push(e.SheetNames[l]);
			e.Props.SheetNames = c;
		}
	}
	e.Props.Worksheets = e.Props.SheetNames.length, Xn(a, o, No(e.Props, t)), i.extprops.push(o), _o(t.rels, 3, o, po.EXT_PROPS), e.Custprops !== e.Props && tn(e.Custprops || {}).length > 0 && (o = "docProps/custom.xml", Xn(a, o, Io(e.Custprops, t)), i.custprops.push(o), _o(t.rels, 4, o, po.CUST_PROPS));
	var u = ["SheetJ5"];
	for (t.tcid = 0, s = 1; s <= e.SheetNames.length; ++s) {
		var d = { "!id": {} }, f = e.Sheets[e.SheetNames[s - 1]];
		if ((f || {})["!type"], o = "xl/worksheets/sheet" + s + "." + n, Xn(a, o, x_(s - 1, t, e, d)), i.sheets.push(o), _o(t.wbrels, -1, "worksheets/sheet" + s + "." + n, po.WS[0]), f) {
			var p = f["!comments"], m = !1, h = "";
			if (p && p.length > 0) {
				var g = !1;
				p.forEach(function(e) {
					e[1].forEach(function(e) {
						e.T == 1 && (g = !0);
					});
				}), g && (h = "xl/threadedComments/threadedComment" + s + ".xml", Xn(a, h, Df(p, u, t)), i.threadedcomments.push(h), _o(d, -1, "../threadedComments/threadedComment" + s + ".xml", po.TCMNT)), h = "xl/comments" + s + "." + n, Xn(a, h, Ff(p, t)), i.comments.push(h), _o(d, -1, "../comments" + s + "." + n, po.CMNT), m = !0;
			}
			f["!legacy"] && m && Xn(a, "xl/drawings/vmlDrawing" + s + ".vml", xf(s, f["!comments"])), delete f["!comments"], delete f["!legacy"];
		}
		d["!id"].rId1 && Xn(a, mo(o), go(d));
	}
	t.Strings != null && t.Strings.length > 0 && (o = "xl/sharedStrings." + n, Xn(a, o, mu(t.Strings, t)), i.strs.push(o), _o(t.wbrels, -1, "sharedStrings." + n, po.SST)), o = "xl/workbook." + n, Xn(a, o, rv(e, t)), i.workbooks.push(o), _o(t.rels, 1, o, po.WB), o = "xl/theme/theme1.xml";
	var _ = Jd(e.Themes, t);
	return Xn(a, o, _), i.themes.push(o), _o(t.wbrels, -1, "theme/theme1.xml", po.THEME), o = "xl/styles." + n, Xn(a, o, Ud(e, t)), i.styles.push(o), _o(t.wbrels, -1, "styles." + n, po.STY), e.vbaraw && r && (o = "xl/vbaProject.bin", Xn(a, o, e.vbaraw), i.vba.push(o), _o(t.wbrels, -1, "vbaProject.bin", po.VBA)), o = "xl/metadata." + n, Xn(a, o, ff()), i.metadata.push(o), _o(t.wbrels, -1, "metadata." + n, po.XLMETA), u.length > 1 && (o = "xl/persons/person.xml", Xn(a, o, kf(u, t)), i.people.push(o), _o(t.wbrels, -1, "persons/person.xml", po.PEOPLE)), Xn(a, "[Content_Types].xml", fo(i, t)), Xn(a, "_rels/.rels", go(t.rels)), Xn(a, "xl/_rels/workbook." + n + ".rels", go(t.wbrels)), delete t.revssf, delete t.ssf, a;
}
function fx(e, t) {
	e && !e.SSF && (e.SSF = vn(U)), e && e.SSF && (Vt(), Bt(e.SSF), t.revssf = an(e.SSF), t.revssf[e.SSF[65535]] = 0, t.ssf = e.SSF), t.rels = {}, t.wbrels = {}, t.Strings = [], t.Strings.Count = 0, t.Strings.Unique = 0, xh ? t.revStrings = /* @__PURE__ */ new Map() : (t.revStrings = {}, t.revStrings.foo = [], delete t.revStrings.foo);
	var n = "xml", r = zf.indexOf(t.bookType) > -1, i = lo();
	rx(t ||= {});
	var a = Zn(), o = "", s = 0;
	if (t.cellXfs = [], Th(t.cellXfs, {}, { revssf: { General: 0 } }), e.Props ||= {}, o = "docProps/core.xml", Xn(a, o, Oo(e.Props, t)), i.coreprops.push(o), _o(t.rels, 2, o, po.CORE_PROPS), o = "docProps/app.xml", !(e.Props && e.Props.SheetNames)) {
		if (!e.Workbook || !e.Workbook.Sheets) e.Props.SheetNames = e.SheetNames;
		else {
			for (var c = [], l = 0; l < e.SheetNames.length; ++l) (e.Workbook.Sheets[l] || {}).Hidden != 2 && c.push(e.SheetNames[l]);
			e.Props.SheetNames = c;
		}
	}
	e.Props.Worksheets = e.Props.SheetNames.length, Xn(a, o, No(e.Props, t)), i.extprops.push(o), _o(t.rels, 3, o, po.EXT_PROPS), e.Custprops !== e.Props && tn(e.Custprops || {}).length > 0 && (o = "docProps/custom.xml", Xn(a, o, Io(e.Custprops, t)), i.custprops.push(o), _o(t.rels, 4, o, po.CUST_PROPS));
	var u = ["SheetJ5"];
	for (t.tcid = 0, s = 1; s <= e.SheetNames.length; ++s) {
		var d = { "!id": {} }, f = e.Sheets[e.SheetNames[s - 1]];
		if ((f || {})["!type"], o = "xl/worksheets/sheet" + s + "." + n, Xn(a, o, ig(s - 1, t, e, d)), i.sheets.push(o), _o(t.wbrels, -1, "worksheets/sheet" + s + "." + n, po.WS[0]), f) {
			var p = f["!comments"], m = !1, h = "";
			if (p && p.length > 0) {
				var g = !1;
				p.forEach(function(e) {
					e[1].forEach(function(e) {
						e.T == 1 && (g = !0);
					});
				}), g && (h = "xl/threadedComments/threadedComment" + s + ".xml", Xn(a, h, Df(p, u, t)), i.threadedcomments.push(h), _o(d, -1, "../threadedComments/threadedComment" + s + ".xml", po.TCMNT)), h = "xl/comments" + s + "." + n, Xn(a, h, Tf(p, t)), i.comments.push(h), _o(d, -1, "../comments" + s + "." + n, po.CMNT), m = !0;
			}
			f["!legacy"] && m && Xn(a, "xl/drawings/vmlDrawing" + s + ".vml", xf(s, f["!comments"])), delete f["!comments"], delete f["!legacy"];
		}
		d["!id"].rId1 && Xn(a, mo(o), go(d));
	}
	return t.Strings != null && t.Strings.length > 0 && (o = "xl/sharedStrings." + n, Xn(a, o, lu(t.Strings, t)), i.strs.push(o), _o(t.wbrels, -1, "sharedStrings." + n, po.SST)), o = "xl/workbook." + n, Xn(a, o, V_(e, t)), i.workbooks.push(o), _o(t.rels, 1, o, po.WB), o = "xl/theme/theme1.xml", Xn(a, o, Jd(e.Themes, t)), i.themes.push(o), _o(t.wbrels, -1, "theme/theme1.xml", po.THEME), o = "xl/styles." + n, Xn(a, o, _d(e, t)), i.styles.push(o), _o(t.wbrels, -1, "styles." + n, po.STY), e.vbaraw && r && (o = "xl/vbaProject.bin", Xn(a, o, e.vbaraw), i.vba.push(o), _o(t.wbrels, -1, "vbaProject.bin", po.VBA)), o = "xl/metadata." + n, Xn(a, o, mf()), i.metadata.push(o), _o(t.wbrels, -1, "metadata." + n, po.XLMETA), u.length > 1 && (o = "xl/persons/person.xml", Xn(a, o, kf(u, t)), i.people.push(o), _o(t.wbrels, -1, "persons/person.xml", po.PEOPLE)), Xn(a, "[Content_Types].xml", fo(i, t)), Xn(a, "_rels/.rels", go(t.rels)), Xn(a, "xl/_rels/workbook." + n + ".rels", go(t.wbrels)), delete t.revssf, delete t.ssf, a;
}
function px(e, t) {
	var n = "";
	switch ((t || {}).type || "base64") {
		case "buffer": return [
			e[0],
			e[1],
			e[2],
			e[3],
			e[4],
			e[5],
			e[6],
			e[7]
		];
		case "base64":
			n = Te(e.slice(0, 12));
			break;
		case "binary":
			n = e;
			break;
		case "array": return [
			e[0],
			e[1],
			e[2],
			e[3],
			e[4],
			e[5],
			e[6],
			e[7]
		];
		default: throw Error("Unrecognized type " + (t && t.type || "undefined"));
	}
	return [
		n.charCodeAt(0),
		n.charCodeAt(1),
		n.charCodeAt(2),
		n.charCodeAt(3),
		n.charCodeAt(4),
		n.charCodeAt(5),
		n.charCodeAt(6),
		n.charCodeAt(7)
	];
}
function mx(e, t) {
	return W.find(e, "EncryptedPackage") ? ux(e, t) : Zv(e, t);
}
function hx(e, t) {
	var n, r = e, i = t || {};
	return i.type ||= V && Buffer.isBuffer(e) ? "buffer" : "base64", n = Qn(r, i), lx(n, i);
}
function gx(e, t) {
	var n = 0;
	main: for (; n < e.length;) switch (e.charCodeAt(n)) {
		case 10:
		case 13:
		case 32:
			++n;
			break;
		case 60: return Ov(e.slice(n), t);
		default: break main;
	}
	return Xl.to_workbook(e, t);
}
function _x(e, t) {
	var n = "", r = px(e, t);
	switch (t.type) {
		case "base64":
			n = Te(e);
			break;
		case "binary":
			n = e;
			break;
		case "buffer":
			n = e.toString("binary");
			break;
		case "array":
			n = _n(e);
			break;
		default: throw Error("Unrecognized type " + t.type);
	}
	return r[0] == 239 && r[1] == 187 && r[2] == 191 && (n = kr(n)), t.type = "binary", gx(n, t);
}
function vx(e, t) {
	var n = e;
	return t.type == "base64" && (n = Te(n)), typeof ArrayBuffer < "u" && e instanceof ArrayBuffer && (n = new Uint8Array(e)), n = z === void 0 ? V && Buffer.isBuffer(e) ? e.slice(2).toString("utf16le") : typeof Uint8Array < "u" && n instanceof Uint8Array ? typeof TextDecoder < "u" ? new TextDecoder("utf-16le").decode(n.slice(2)) : pe(n.slice(2)) : fe(n.slice(2)) : z.utils.decode(1200, n.slice(2), "str"), t.type = "binary", gx(n, t);
}
function yx(e) {
	return e.match(/[^\x00-\x7F]/) ? Ar(e) : e;
}
function bx(e, t, n, r) {
	return r ? (n.type = "string", Xl.to_workbook(e, n)) : Xl.to_workbook(t, n);
}
function xx(e, t) {
	ue();
	var n = t || {};
	if (n.codepage && z === void 0 && console.error("Codepage tables are not loaded.  Non-ASCII characters may not give expected results"), typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return xx(new Uint8Array(e), (n = vn(n), n.type = "array", n));
	if (typeof Int8Array < "u" && e instanceof Int8Array) return xx(new Uint8Array(e.buffer, e.byteOffset, e.length), n);
	typeof Uint8Array < "u" && e instanceof Uint8Array && !n.type && (n.type = typeof Deno < "u" ? "buffer" : "array");
	var r = e, i = [
		0,
		0,
		0,
		0
	], a = !1;
	if (n.cellStyles && (n.cellNF = !0, n.sheetStubs = !0), bh = {}, n.dateNF && (bh.dateNF = n.dateNF), n.type || (n.type = V && Buffer.isBuffer(e) ? "buffer" : "base64"), n.type == "file" && (n.type = V ? "buffer" : "binary", r = en(e), typeof Uint8Array < "u" && !V && (n.type = "array")), n.type == "string" && (a = !0, n.type = "binary", n.codepage = 65001, r = yx(e)), n.type == "array" && typeof Uint8Array < "u" && e instanceof Uint8Array && typeof ArrayBuffer < "u") {
		var o = new Uint8Array(/* @__PURE__ */ new ArrayBuffer(3));
		if (o.foo = "bar", !o.foo) return n = vn(n), n.type = "array", xx(Pe(r), n);
	}
	switch ((i = px(r, n))[0]) {
		case 208:
			if (i[1] === 207 && i[2] === 17 && i[3] === 224 && i[4] === 161 && i[5] === 177 && i[6] === 26 && i[7] === 225) return mx(W.read(r, n), n);
			break;
		case 9:
			if (i[1] <= 8) return Zv(r, n);
			break;
		case 60: return Ov(r, n);
		case 73:
			if (i[1] === 73 && i[2] === 42 && i[3] === 0) throw Error("TIFF Image File is not a spreadsheet");
			if (i[1] === 68) return Zl(r, n);
			break;
		case 84:
			if (i[1] === 65 && i[2] === 66 && i[3] === 76) return Jl.to_workbook(r, n);
			break;
		case 80: return i[1] === 75 && i[2] < 9 && i[3] < 9 ? hx(r, n) : bx(e, r, n, a);
		case 239: return i[3] === 60 ? Ov(r, n) : bx(e, r, n, a);
		case 255:
			if (i[1] === 254) return vx(r, n);
			if (i[1] === 0 && i[2] === 2 && i[3] === 0) return Ql.to_workbook(r, n);
			break;
		case 0:
			if (i[1] === 0 && (i[2] >= 2 && i[3] === 0 || i[2] === 0 && (i[3] === 8 || i[3] === 9))) return Ql.to_workbook(r, n);
			break;
		case 3:
		case 131:
		case 139:
		case 140: return Kl.to_workbook(r, n);
		case 123:
			if (i[1] === 92 && i[2] === 114 && i[3] === 116) return Bu(r, n);
			break;
		case 10:
		case 13:
		case 32: return _x(r, n);
		case 137:
			if (i[1] === 80 && i[2] === 78 && i[3] === 71) throw Error("PNG Image File is not a spreadsheet");
			break;
		case 8:
			if (i[1] === 231) throw Error("Unsupported Multiplan 1.x file!");
			break;
		case 12:
			if (i[1] === 236) throw Error("Unsupported Multiplan 2.x file!");
			if (i[1] === 237) throw Error("Unsupported Multiplan 3.x file!");
	}
	return Gl.indexOf(i[0]) > -1 && i[2] <= 12 && i[3] <= 31 ? Kl.to_workbook(r, n) : bx(e, r, n, a);
}
function Sx(e, t) {
	var n = t || {};
	return n.type = "file", xx(e, n);
}
function Cx(e, t) {
	switch (t.type) {
		case "base64":
		case "binary": break;
		case "buffer":
		case "array":
			t.type = "";
			break;
		case "file": return $t(t.file, W.write(e, { type: V ? "buffer" : "" }));
		case "string": throw Error("'string' output type invalid for '" + t.bookType + "' files");
		default: throw Error("Unrecognized type " + t.type);
	}
	return W.write(e, t);
}
function wx(e, t) {
	switch (t.bookType) {
		case "ods": return Zy(e, t);
		case "numbers": return Wb(e, t);
		case "xlsb": return dx(e, t);
		default: return fx(e, t);
	}
}
function Tx(e, t) {
	var n = vn(t || {});
	return Dx(wx(e, n), n);
}
function Ex(e, t) {
	var n = vn(t || {});
	return Dx(fx(e, n), n);
}
function Dx(e, t) {
	var n = {}, r = V ? "nodebuffer" : typeof Uint8Array < "u" ? "array" : "string";
	if (t.compression && (n.compression = "DEFLATE"), t.password) n.type = r;
	else switch (t.type) {
		case "base64":
			n.type = "base64";
			break;
		case "binary":
			n.type = "string";
			break;
		case "string": throw Error("'string' output type invalid for '" + t.bookType + "' files");
		case "buffer":
		case "file":
			n.type = r;
			break;
		default: throw Error("Unrecognized type " + t.type);
	}
	var i = e.FullPaths ? W.write(e, {
		fileType: "zip",
		type: {
			nodebuffer: "buffer",
			string: "binary"
		}[n.type] || n.type,
		compression: !!t.compression
	}) : e.generate(n);
	if (typeof Deno < "u" && typeof i == "string") {
		if (t.type == "binary" || t.type == "base64") return i;
		i = new Uint8Array(je(i));
	}
	return t.password && typeof encrypt_agile < "u" ? Cx(encrypt_agile(i, t.password), t) : t.type === "file" ? $t(t.file, i) : t.type == "string" ? kr(i) : i;
}
function Ox(e, t) {
	var n = t || {};
	return Cx(Qv(e, n), n);
}
function kx(e, t, n) {
	n ||= "";
	var r = n + e;
	switch (t.type) {
		case "base64": return Se(Ar(r));
		case "binary": return Ar(r);
		case "string": return e;
		case "file": return $t(t.file, r, "utf8");
		case "buffer": return V ? Ee(r, "utf8") : typeof TextEncoder < "u" ? new TextEncoder().encode(r) : kx(r, { type: "binary" }).split("").map(function(e) {
			return e.charCodeAt(0);
		});
	}
	throw Error("Unrecognized type " + t.type);
}
function Ax(e, t) {
	switch (t.type) {
		case "base64": return Ce(e);
		case "binary": return e;
		case "string": return e;
		case "file": return $t(t.file, e, "binary");
		case "buffer": return V ? Ee(e, "binary") : e.split("").map(function(e) {
			return e.charCodeAt(0);
		});
	}
	throw Error("Unrecognized type " + t.type);
}
function jx(e, t) {
	switch (t.type) {
		case "string":
		case "base64":
		case "binary":
			for (var n = "", r = 0; r < e.length; ++r) n += String.fromCharCode(e[r]);
			return t.type == "base64" ? Se(n) : t.type == "string" ? kr(n) : n;
		case "file": return $t(t.file, e);
		case "buffer": return e;
		default: throw Error("Unrecognized type " + t.type);
	}
}
function Mx(e, t) {
	ue(), R_(e);
	var n = vn(t || {});
	if (n.cellStyles && (n.cellNF = !0, n.sheetStubs = !0), n.type == "array") {
		n.type = "binary";
		var r = Mx(e, n);
		return n.type = "array", je(r);
	}
	return Ex(e, n);
}
function Nx(e, t) {
	ue(), R_(e);
	var n = vn(t || {});
	if (n.cellStyles && (n.cellNF = !0, n.sheetStubs = !0), n.type == "array") {
		n.type = "binary";
		var r = Nx(e, n);
		return n.type = "array", je(r);
	}
	var i = 0;
	if (n.sheet && (i = typeof n.sheet == "number" ? n.sheet : e.SheetNames.indexOf(n.sheet), !e.SheetNames[i])) throw Error("Sheet not found: " + n.sheet + " : " + typeof n.sheet);
	switch (n.bookType || "xlsb") {
		case "xml":
		case "xlml": return kx(Vv(e, n), n);
		case "slk":
		case "sylk": return kx(ql.from_sheet(e.Sheets[e.SheetNames[i]], n, e), n);
		case "htm":
		case "html": return kx(ky(e.Sheets[e.SheetNames[i]], n), n);
		case "txt": return Ax(Ux(e.Sheets[e.SheetNames[i]], n), n);
		case "csv": return kx(Hx(e.Sheets[e.SheetNames[i]], n), n, "﻿");
		case "dif": return kx(Jl.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
		case "dbf": return jx(Kl.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
		case "prn": return kx(Xl.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
		case "rtf": return kx(Vu(e.Sheets[e.SheetNames[i]], n), n);
		case "eth": return kx(Yl.from_sheet(e.Sheets[e.SheetNames[i]], n), n);
		case "fods": return kx(Zy(e, n), n);
		case "wk1": return jx(Ql.sheet_to_wk1(e.Sheets[e.SheetNames[i]], n), n);
		case "wk3": return jx(Ql.book_to_wk3(e, n), n);
		case "biff2": n.biff ||= 2;
		case "biff3": n.biff ||= 3;
		case "biff4": return n.biff ||= 4, jx(Sy(e, n), n);
		case "biff5": n.biff ||= 5;
		case "biff8":
		case "xla":
		case "xls": return n.biff ||= 8, Ox(e, n);
		case "xlsx":
		case "xlsm":
		case "xlam":
		case "xlsb":
		case "numbers":
		case "ods": return Tx(e, n);
		default: throw Error("Unrecognized bookType |" + n.bookType + "|");
	}
}
function Px(e) {
	if (!e.bookType) {
		var t = {
			xls: "biff8",
			htm: "html",
			slk: "sylk",
			socialcalc: "eth",
			Sh33tJS: "WTF"
		}, n = e.file.slice(e.file.lastIndexOf(".")).toLowerCase();
		n.match(/^\.[a-z]+$/) && (e.bookType = n.slice(1)), e.bookType = t[e.bookType] || e.bookType;
	}
}
function Fx(e, t, n) {
	var r = n || {};
	return r.type = "file", r.file = t, Px(r), Nx(e, r);
}
function Ix(e, t, n) {
	var r = n || {};
	return r.type = "file", r.file = t, Px(r), Mx(e, r);
}
function Lx(e, t, n, r) {
	var i = n || {};
	i.type = "file", i.file = e, Px(i), i.type = "buffer";
	var a = r;
	return a instanceof Function || (a = n), Xt.writeFile(e, Nx(t, i), a);
}
function Rx(e, t, n, r, i, a, o) {
	var s = Ii(n), c = o.defval, l = o.raw || !Object.prototype.hasOwnProperty.call(o, "raw"), u = !0, d = e["!data"] != null, f = i === 1 ? [] : {};
	if (i !== 1) {
		if (Object.defineProperty) try {
			Object.defineProperty(f, "__rowNum__", {
				value: n,
				enumerable: !1
			});
		} catch {
			f.__rowNum__ = n;
		}
		else f.__rowNum__ = n;
	}
	if (!d || e["!data"][n]) for (var p = t.s.c; p <= t.e.c; ++p) {
		var m = d ? (e["!data"][n] || [])[p] : e[r[p] + s];
		if (m == null || m.t === void 0) {
			if (c === void 0) continue;
			a[p] != null && (f[a[p]] = c);
			continue;
		}
		var h = m.v;
		switch (m.t) {
			case "z":
				if (h == null) break;
				continue;
			case "e":
				h = h == 0 ? null : void 0;
				break;
			case "s":
			case "b":
			case "n": if (!m.z || !Nt(m.z) || (h = dn(h), typeof h == "number")) break;
			case "d":
				o && (o.UTC || o.raw === !1) || (h = An(new Date(h)));
				break;
			default: throw Error("unrecognized type " + m.t);
		}
		if (a[p] != null) {
			if (h == null) {
				if (m.t == "e" && h === null) f[a[p]] = null;
				else if (c !== void 0) f[a[p]] = c;
				else if (l && h === null) f[a[p]] = null;
				else continue;
			} else f[a[p]] = (m.t === "n" && typeof o.rawNumbers == "boolean" ? o.rawNumbers : l) ? h : Qi(m, h, o);
			h != null && (u = !1);
		}
	}
	return {
		row: f,
		isempty: u
	};
}
function zx(e, t) {
	if (e == null || e["!ref"] == null) return [];
	var n = {
		t: "n",
		v: 0
	}, r = 0, i = 1, a = [], o = 0, s = "", c = {
		s: {
			r: 0,
			c: 0
		},
		e: {
			r: 0,
			c: 0
		}
	}, l = t || {}, u = l.range == null ? e["!ref"] : l.range;
	switch (l.header === 1 ? r = 1 : l.header === "A" ? r = 2 : Array.isArray(l.header) ? r = 3 : l.header ?? (r = 0), typeof u) {
		case "string":
			c = Xi(u);
			break;
		case "number":
			c = Xi(e["!ref"]), c.s.r = u;
			break;
		default: c = u;
	}
	r > 0 && (i = 0);
	var d = Ii(c.s.r), f = [], p = [], m = 0, h = 0, g = e["!data"] != null, _ = c.s.r, v = 0, y = {};
	g && !e["!data"][_] && (e["!data"][_] = []);
	var b = l.skipHidden && e["!cols"] || [], x = l.skipHidden && e["!rows"] || [];
	for (v = c.s.c; v <= c.e.c; ++v) if (!(b[v] || {}).hidden) switch (f[v] = Bi(v), n = g ? e["!data"][_][v] : e[f[v] + d], r) {
		case 1:
			a[v] = v - c.s.c;
			break;
		case 2:
			a[v] = f[v];
			break;
		case 3:
			a[v] = l.header[v - c.s.c];
			break;
		default:
			if (n ??= {
				w: "__EMPTY",
				t: "s"
			}, s = o = Qi(n, null, l), h = y[o] || 0, !h) y[o] = 1;
			else {
				do
					s = o + "_" + h++;
				while (y[s]);
				y[o] = h, y[s] = 1;
			}
			a[v] = s;
	}
	for (_ = c.s.r + i; _ <= c.e.r; ++_) if (!(x[_] || {}).hidden) {
		var S = Rx(e, c, _, f, r, a, l);
		(S.isempty === !1 || (r === 1 ? l.blankrows !== !1 : l.blankrows)) && (p[m++] = S.row);
	}
	return p.length = m, p;
}
var Bx = /"/g;
function Vx(e, t, n, r, i, a, o, s, c) {
	for (var l = !0, u = [], d = "", f = Ii(n), p = e["!data"] != null, m = p && e["!data"][n] || [], h = t.s.c; h <= t.e.c; ++h) if (r[h]) {
		var g = p ? m[h] : e[r[h] + f];
		if (g == null) d = "";
		else if (g.v != null) {
			l = !1, d = "" + (c.rawNumbers && g.t == "n" ? g.v : Qi(g, null, c));
			for (var _ = 0, v = 0; _ !== d.length; ++_) if ((v = d.charCodeAt(_)) === i || v === a || v === 34 || c.forceQuotes) {
				d = "\"" + d.replace(Bx, "\"\"") + "\"";
				break;
			}
			d == "ID" && s == 0 && u.length == 0 && (d = "\"ID\"");
		} else g.f != null && !g.F ? (l = !1, d = "=" + g.f, d.indexOf(",") >= 0 && (d = "\"" + d.replace(Bx, "\"\"") + "\"")) : d = "";
		u.push(d);
	}
	if (c.strip) for (; u[u.length - 1] === "";) --u.length;
	return c.blankrows === !1 && l ? null : u.join(o);
}
function Hx(e, t) {
	var n = [], r = t ?? {};
	if (e == null || e["!ref"] == null) return "";
	for (var i = Xi(e["!ref"]), a = r.FS === void 0 ? "," : r.FS, o = a.charCodeAt(0), s = r.RS === void 0 ? "\n" : r.RS, c = s.charCodeAt(0), l = "", u = [], d = r.skipHidden && e["!cols"] || [], f = r.skipHidden && e["!rows"] || [], p = i.s.c; p <= i.e.c; ++p) (d[p] || {}).hidden || (u[p] = Bi(p));
	for (var m = 0, h = i.s.r; h <= i.e.r; ++h) (f[h] || {}).hidden || (l = Vx(e, i, h, u, o, c, a, m, r), l != null && (l || r.blankrows !== !1) && n.push((m++ ? s : "") + l));
	return n.join("");
}
function Ux(e, t) {
	t ||= {}, t.FS = "	", t.RS = "\n";
	var n = Hx(e, t);
	return z === void 0 || t.type == "string" ? n : "ÿþ" + z.utils.encode(1200, n, "str");
}
function Wx(e, t) {
	var n = "", r, i = "";
	if (e == null || e["!ref"] == null) return [];
	var a = Xi(e["!ref"]), o = "", s = [], c, l = [], u = e["!data"] != null;
	for (c = a.s.c; c <= a.e.c; ++c) s[c] = Bi(c);
	for (var d = a.s.r; d <= a.e.r; ++d) for (o = Ii(d), c = a.s.c; c <= a.e.c; ++c) if (n = s[c] + o, r = u ? (e["!data"][d] || [])[c] : e[n], i = "", r !== void 0) {
		if (r.F != null) {
			if (n = r.F, !r.f) continue;
			i = r.f, n.indexOf(":") == -1 && (n = n + ":" + n);
		}
		if (r.f != null) i = r.f;
		else if (t && t.values === !1) continue;
		else if (r.t == "z") continue;
		else if (r.t == "n" && r.v != null) i = "" + r.v;
		else if (r.t == "b") i = r.v ? "TRUE" : "FALSE";
		else if (r.w !== void 0) i = "'" + r.w;
		else if (r.v === void 0) continue;
		else i = r.t == "s" ? "'" + r.v : "" + r.v;
		l[l.length] = n + "=" + i;
	}
	return l;
}
function Gx(e, t, n) {
	var r = n || {}, i = e ? e["!data"] != null : r.dense;
	ye != null && i == null && (i = ye);
	var a = +!r.skipHeader, o = e || {};
	!e && i && (o["!data"] = []);
	var s = 0, c = 0;
	if (o && r.origin != null) {
		if (typeof r.origin == "number") s = r.origin;
		else {
			var l = typeof r.origin == "string" ? Wi(r.origin) : r.origin;
			s = l.r, c = l.c;
		}
	}
	var u = {
		s: {
			c: 0,
			r: 0
		},
		e: {
			c,
			r: s + t.length - 1 + a
		}
	};
	if (o["!ref"]) {
		var d = Xi(o["!ref"]);
		u.e.c = Math.max(u.e.c, d.e.c), u.e.r = Math.max(u.e.r, d.e.r), s == -1 && (s = d.e.r + 1, u.e.r = s + t.length - 1 + a);
	} else s == -1 && (s = 0, u.e.r = t.length - 1 + a);
	var f = r.header || [], p = 0, m = [];
	t.forEach(function(e, t) {
		i && !o["!data"][s + t + a] && (o["!data"][s + t + a] = []), i && (m = o["!data"][s + t + a]), tn(e).forEach(function(n) {
			(p = f.indexOf(n)) == -1 && (f[p = f.length] = n);
			var l = e[n], u = "z", d = "", h = i ? "" : Bi(c + p) + Ii(s + t + a), g = i ? m[c + p] : o[h];
			l && typeof l == "object" && !(l instanceof Date) ? i ? m[c + p] = l : o[h] = l : (typeof l == "number" ? u = "n" : typeof l == "boolean" ? u = "b" : typeof l == "string" ? u = "s" : l instanceof Date ? (u = "d", r.UTC || (l = jn(l)), r.cellDates || (u = "n", l = un(l)), d = g != null && g.z && Nt(g.z) ? g.z : r.dateNF || U[14]) : l === null && r.nullError && (u = "e", l = 0), g ? (g.t = u, g.v = l, delete g.w, delete g.R, d && (g.z = d)) : i ? m[c + p] = g = {
				t: u,
				v: l
			} : o[h] = g = {
				t: u,
				v: l
			}, d && (g.z = d));
		});
	}), u.e.c = Math.max(u.e.c, c + f.length - 1);
	var h = Ii(s);
	if (i && !o["!data"][s] && (o["!data"][s] = []), a) for (p = 0; p < f.length; ++p) i ? o["!data"][s][p + c] = {
		t: "s",
		v: f[p]
	} : o[Bi(p + c) + h] = {
		t: "s",
		v: f[p]
	};
	return o["!ref"] = qi(u), o;
}
function Kx(e, t) {
	return Gx(null, e, t);
}
function qx(e, t, n) {
	if (typeof t == "string") {
		if (e["!data"] != null) {
			var r = Wi(t);
			return e["!data"][r.r] || (e["!data"][r.r] = []), e["!data"][r.r][r.c] || (e["!data"][r.r][r.c] = { t: "z" });
		}
		return e[t] || (e[t] = { t: "z" });
	}
	return typeof t == "number" ? qx(e, Bi(n || 0) + Ii(t)) : qx(e, Gi(t));
}
function Jx(e, t) {
	if (typeof t == "number") {
		if (t >= 0 && e.SheetNames.length > t) return t;
		throw Error("Cannot find sheet # " + t);
	}
	if (typeof t == "string") {
		var n = e.SheetNames.indexOf(t);
		if (n > -1) return n;
		throw Error("Cannot find sheet name |" + t + "|");
	}
	throw Error("Cannot find sheet |" + t + "|");
}
function Yx(e, t) {
	var n = {
		SheetNames: [],
		Sheets: {}
	};
	return e && Xx(n, e, t || "Sheet1"), n;
}
function Xx(e, t, n, r) {
	var i = 1;
	if (!n) for (; i <= 65535 && e.SheetNames.indexOf(n = "Sheet" + i) != -1; ++i, n = void 0);
	if (!n || e.SheetNames.length >= 65535) throw Error("Too many worksheets");
	if (r && e.SheetNames.indexOf(n) >= 0 && n.length < 32) {
		var a = n.match(/\d+$/);
		i = a && +a[0] || 0;
		var o = a && n.slice(0, a.index) || n;
		for (++i; i <= 65535 && e.SheetNames.indexOf(n = o + i) != -1; ++i);
	}
	if (I_(n), e.SheetNames.indexOf(n) >= 0) throw Error("Worksheet with name |" + n + "| already exists!");
	return e.SheetNames.push(n), e.Sheets[n] = t, n;
}
function Zx(e, t, n) {
	e.Workbook ||= {}, e.Workbook.Sheets || (e.Workbook.Sheets = []);
	var r = Jx(e, t);
	switch (e.Workbook.Sheets[r] || (e.Workbook.Sheets[r] = {}), n) {
		case 0:
		case 1:
		case 2: break;
		default: throw Error("Bad sheet visibility setting " + n);
	}
	e.Workbook.Sheets[r].Hidden = n;
}
function Qx(e, t) {
	return e.z = t, e;
}
function $x(e, t, n) {
	return t ? (e.l = { Target: t }, n && (e.l.Tooltip = n)) : delete e.l, e;
}
function eS(e, t, n) {
	return $x(e, "#" + t, n);
}
function tS(e, t, n) {
	e.c ||= [], e.c.push({
		t,
		a: n || "SheetJS"
	});
}
function nS(e, t, n, r) {
	for (var i = typeof t == "string" ? Xi(t) : t, a = typeof t == "string" ? t : qi(t), o = i.s.r; o <= i.e.r; ++o) for (var s = i.s.c; s <= i.e.c; ++s) {
		var c = qx(e, o, s);
		c.t = "n", c.F = a, delete c.v, o == i.s.r && s == i.s.c && (c.f = n, r && (c.D = !0));
	}
	var l = Ki(e["!ref"]);
	return l.s.r > i.s.r && (l.s.r = i.s.r), l.s.c > i.s.c && (l.s.c = i.s.c), l.e.r < i.e.r && (l.e.r = i.e.r), l.e.c < i.e.c && (l.e.c = i.e.c), e["!ref"] = qi(l), e;
}
var rS = {
	encode_col: Bi,
	encode_row: Ii,
	encode_cell: Gi,
	encode_range: qi,
	decode_col: zi,
	decode_row: Fi,
	split_cell: Ui,
	decode_cell: Wi,
	decode_range: Ki,
	format_cell: Qi,
	sheet_new: ea,
	sheet_add_aoa: ta,
	sheet_add_json: Gx,
	sheet_add_dom: Ay,
	aoa_to_sheet: na,
	json_to_sheet: Kx,
	table_to_sheet: jy,
	table_to_book: My,
	sheet_to_csv: Hx,
	sheet_to_txt: Ux,
	sheet_to_json: zx,
	sheet_to_html: ky,
	sheet_to_formulae: Wx,
	sheet_to_row_object_array: zx,
	sheet_get_cell: qx,
	book_new: Yx,
	book_append_sheet: Xx,
	book_set_sheet_visibility: Zx,
	cell_set_number_format: Qx,
	cell_set_hyperlink: $x,
	cell_set_internal_link: eS,
	cell_add_comment: tS,
	sheet_set_array_formula: nS,
	consts: {
		SHEET_VISIBLE: 0,
		SHEET_HIDDEN: 1,
		SHEET_VERY_HIDDEN: 2
	}
}, iS;
function aS(e) {
	iS = e;
}
function oS(e, t) {
	var n = iS(), r = t ?? {};
	if (e == null || e["!ref"] == null) return n.push(null), n;
	for (var i = Xi(e["!ref"]), a = r.FS === void 0 ? "," : r.FS, o = a.charCodeAt(0), s = r.RS === void 0 ? "\n" : r.RS, c = s.charCodeAt(0), l = "", u = [], d = r.skipHidden && e["!cols"] || [], f = r.skipHidden && e["!rows"] || [], p = i.s.c; p <= i.e.c; ++p) (d[p] || {}).hidden || (u[p] = Bi(p));
	var m = i.s.r, h = !1, g = 0;
	return n._read = function() {
		if (!h) return h = !0, n.push("﻿");
		for (; m <= i.e.r;) if (++m, !(f[m - 1] || {}).hidden && (l = Vx(e, i, m - 1, u, o, c, a, g, r), l != null && (l || r.blankrows !== !1))) return n.push((g++ ? s : "") + l);
		return n.push(null);
	}, n;
}
function sS(e, t) {
	var n = iS(), r = t || {}, i = r.header == null ? Ty : r.header, a = r.footer == null ? Ey : r.footer;
	n.push(i);
	var o = Ki(e["!ref"]);
	n.push(Oy(e, o, r));
	var s = o.s.r, c = !1;
	return n._read = function() {
		if (s > o.e.r) return c || (c = !0, n.push("</table>" + a)), n.push(null);
		for (; s <= o.e.r;) {
			n.push(wy(e, o, s, r)), ++s;
			break;
		}
	}, n;
}
function cS(e, t) {
	var n = iS({ objectMode: !0 });
	if (e == null || e["!ref"] == null) return n.push(null), n;
	var r = {
		t: "n",
		v: 0
	}, i = 0, a = 1, o = [], s = 0, c = "", l = {
		s: {
			r: 0,
			c: 0
		},
		e: {
			r: 0,
			c: 0
		}
	}, u = t || {}, d = u.range == null ? e["!ref"] : u.range;
	switch (u.header === 1 ? i = 1 : u.header === "A" ? i = 2 : Array.isArray(u.header) && (i = 3), typeof d) {
		case "string":
			l = Xi(d);
			break;
		case "number":
			l = Xi(e["!ref"]), l.s.r = d;
			break;
		default: l = d;
	}
	i > 0 && (a = 0);
	var f = Ii(l.s.r), p = [], m = 0, h = e["!data"] != null, g = l.s.r, _ = 0, v = {};
	h && !e["!data"][g] && (e["!data"][g] = []);
	var y = u.skipHidden && e["!cols"] || [], b = u.skipHidden && e["!rows"] || [];
	for (_ = l.s.c; _ <= l.e.c; ++_) if (!(y[_] || {}).hidden) switch (p[_] = Bi(_), r = h ? e["!data"][g][_] : e[p[_] + f], i) {
		case 1:
			o[_] = _ - l.s.c;
			break;
		case 2:
			o[_] = p[_];
			break;
		case 3:
			o[_] = u.header[_ - l.s.c];
			break;
		default:
			if (r ??= {
				w: "__EMPTY",
				t: "s"
			}, c = s = Qi(r, null, u), m = v[s] || 0, !m) v[s] = 1;
			else {
				do
					c = s + "_" + m++;
				while (v[c]);
				v[s] = m, v[c] = 1;
			}
			o[_] = c;
	}
	return g = l.s.r + a, n._read = function() {
		for (; g <= l.e.r;) if (!(b[g - 1] || {}).hidden) {
			var t = Rx(e, l, g, p, i, o, u);
			if (++g, t.isempty === !1 || (i === 1 ? u.blankrows !== !1 : u.blankrows)) {
				n.push(t.row);
				return;
			}
		}
		return n.push(null);
	}, n;
}
function lS(e, t) {
	var n = iS(), r = t ?? {}, i = +r.stride || 10;
	e.SSF ||= vn(U), e.SSF && (Vt(), Bt(e.SSF), r.revssf = an(e.SSF), r.revssf[e.SSF[65535]] = 0, r.ssf = e.SSF, r.cellXfs = [], Th(r.cellXfs, {}, { revssf: { General: 0 } })), e.SheetNames.forEach(function(t) {
		var n = e.Sheets[t];
		if (!(!n || !n["!ref"])) {
			for (var i = Ki(n["!ref"]), a = n["!data"] != null, o = a ? n["!data"] : [], s = {
				r: 0,
				c: 0
			}, c = i.s.r; c <= i.e.r; ++c) if (!(a && !o[c])) for (var l = i.s.c; l <= i.e.c; ++l) {
				var u = a ? o[c][l] : n[Bi(l) + Ii(c)];
				u && (u.t == "d" && u.z == null && (u = vn(u), u.z = U[14]), Th(r.cellXfs, u, r));
			}
		}
	});
	var a = jv(e, r), o = 0, s = 0, c = e.Sheets[e.SheetNames[s]], l = Xi(c), u = -1, d = !1, f = [], p = 0, m = !1, h = [], g = {
		r: 0,
		c: 0
	};
	return n._read = function() {
		switch (o) {
			case 0:
				o = 1, n.push(er), n.push("<Workbook" + Lr({
					xmlns: Wr.ss,
					"xmlns:o": Wr.o,
					"xmlns:x": Wr.x,
					"xmlns:ss": Wr.ss,
					"xmlns:dt": Wr.dt,
					"xmlns:html": Wr.html
				}) + ">");
				break;
			case 1:
				o = 2, n.push(kv(e, r)), n.push(Av(e, r));
				break;
			case 2:
				o = 3, n.push(a), n.push(Nv(e, r));
				break;
			case 3:
				if (d = !1, s >= e.SheetNames.length) {
					o = -1, n.push("");
					break;
				}
				if (n.push("<Worksheet" + Lr({ "ss:Name": mr(e.SheetNames[s]) }) + ">"), c = e.Sheets[e.SheetNames[s]], !c) {
					n.push("</Worksheet>"), ++s;
					return;
				}
				var t = Pv(c, r, s, e);
				if (t.length && n.push("<Names>" + t + "</Names>"), !c["!ref"]) return o = 5;
				l = Xi(c["!ref"]), u = l.s.r, o = 4;
				break;
			case 4:
				if (u < 0 || u > l.e.r) {
					d && n.push("</Table>"), o = 5;
					return;
				}
				u <= l.s.r && (c["!cols"] && c["!cols"].forEach(function(e, t) {
					nd(e);
					var r = !!e.width, i = Ch(t, e), a = { "ss:Index": t + 1 };
					r && (a["ss:Width"] = Zu(i.width)), e.hidden && (a["ss:Hidden"] = "1"), d || (d = !0, n.push("<Table>")), n.push(K("Column", null, a));
				}), m = c["!data"] != null, m && (h = c["!data"]), g.r = g.c = 0);
				for (var _ = 0; u <= l.e.r && _ < i; ++u, ++_) {
					var v = [Rv(u, (c["!rows"] || [])[u])];
					if (g.r = u, !(m && !h[u])) for (var y = l.s.c; y <= l.e.c; ++y) {
						g.c = y;
						var b = !1;
						for (p = 0; p != f.length; ++p) if (!(f[p].s.c > y) && !(f[p].s.r > u) && !(f[p].e.c < y) && !(f[p].e.r < u)) {
							(f[p].s.c != y || f[p].s.r != u) && (b = !0);
							break;
						}
						if (!b) {
							var x = Bi(y) + Ii(u), S = m ? h[u][y] : c[x];
							v.push(Lv(S, x, c, r, s, e, g));
						}
					}
					v.push("</Row>"), d || (d = !0, n.push("<Table>")), n.push(v.join(""));
				}
				break;
			case 5:
				n.push(Fv(c, r, s, e)), c && c["!autofilter"] && n.push("<AutoFilter x:Range=\"" + Kf(Ji(c["!autofilter"].ref), {
					r: 0,
					c: 0
				}) + "\" xmlns=\"urn:schemas-microsoft-com:office:excel\"></AutoFilter>"), n.push("</Worksheet>"), s++, u = -1, o = 3;
				return;
			case -1:
				o = -2, n.push("</Workbook>");
				break;
			case -2: n.push(null);
		}
	}, n;
}
var uS = {
	to_json: cS,
	to_html: sS,
	to_csv: oS,
	to_xlml: lS,
	set_readable: aS
}, dS = ie.version, fS = {
	parse_xlscfb: Zv,
	parse_zip: lx,
	read: xx,
	readFile: Sx,
	readFileSync: Sx,
	write: Nx,
	writeFile: Fx,
	writeFileSync: Fx,
	writeFileAsync: Lx,
	writeXLSX: Mx,
	writeFileXLSX: Ix,
	utils: rS,
	set_fs: Zt,
	set_cptable: ve,
	set_shared_formula_shifter: Yf,
	stream: uS,
	SSF: Ht,
	CFB: W
};
//#endregion
export { W as CFB, Ht as SSF, fS as default, Zv as parse_xlscfb, lx as parse_zip, xx as read, Sx as readFile, Sx as readFileSync, ve as set_cptable, Zt as set_fs, Yf as set_shared_formula_shifter, uS as stream, rS as utils, dS as version, Nx as write, Fx as writeFile, Fx as writeFileSync, Lx as writeFileAsync, Ix as writeFileXLSX, Mx as writeXLSX };
