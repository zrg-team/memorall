import { M as e, _ as t, c as n, d as r, z as i } from "./refs-C5vhAR3V.js";
import { t as a } from "./xlfn-DxN2MbLH.js";
import { i as o, l as s, o as c, s as l, t as u } from "./validation-BYiGOo7H.js";
//#region src/core/xlsx-validation.js
var d = /* @__PURE__ */ new Set(["http://schemas.openxmlformats.org/spreadsheetml/2006/main", "http://purl.oclc.org/ooxml/spreadsheetml/main"]), f = "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main", p = "http://schemas.microsoft.com/office/excel/2006/main", m = (e) => ["true", "1"].includes(String(e ?? "").trim());
function h(e) {
	return String(e || "").trim().split(/\s+/).map((e) => {
		if (!/^\$?[A-Za-z]{1,3}\$?[1-9]\d*(?::\$?[A-Za-z]{1,3}\$?[1-9]\d*)?$/.test(e)) return null;
		let t = i(e);
		return t && t.r2 < 1048576 && t.c2 < 16384 ? t : null;
	}).filter(Boolean);
}
function g(n, r, i) {
	let o = n.attrs, s = h(o.sqref);
	if (!s.length) return [];
	let c = (e) => {
		let t = a(e || "").trim().replace(/^=\s*/, "");
		return i && o.type === "date" && /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(t) && Number.isFinite(Number(t)) ? String(Number(t) + 1462) : t;
	}, l = c(n.formula1), u = c(n.formula2), d = s[0], f = o.type || "none", p = o.operator || "between", g, _;
	if (f === "list") {
		if (!l) return [];
		g = /^"(?:[^"]|"")*"$/.test(l) ? {
			type: "list",
			source: l.slice(1, -1).replace(/""/g, "\"").split(",")
		} : {
			type: "list",
			source: "=" + l,
			relativeSource: !0
		};
	} else if (f === "custom") {
		if (!l) return [];
		_ = l;
	} else if (f === "none") g = { type: "any" };
	else if ([
		"whole",
		"decimal",
		"date",
		"time",
		"textLength"
	].includes(f)) {
		if (!l) return [];
		let t = e(d.r1, d.c1), n = f === "textLength" ? `LEN(${t})` : t, r = {
			equal: "=",
			notEqual: "<>",
			lessThan: "<",
			lessThanOrEqual: "<=",
			greaterThan: ">",
			greaterThanOrEqual: ">="
		};
		if (p === "between" || p === "notBetween") {
			if (!u) return [];
			_ = `AND(${n}>=(${l}),${n}<=(${u}))`, p === "notBetween" && (_ = `NOT(${_})`);
		} else if (Object.hasOwn(r, p)) _ = `${n}${r[p]}(${l})`;
		else return [];
		f === "whole" && (_ = `AND(${t}=TRUNC(${t}),${_})`), f !== "textLength" && (_ = `IF(ISNUMBER(${t}),${_},FALSE())`);
	} else return [];
	let v = (e) => /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(e) && Number.isFinite(Number(e));
	["whole", "time"].includes(f) && v(l) && (!["between", "notBetween"].includes(p) || v(u)) && (g = {
		type: f,
		min: Number(l),
		...["between", "notBetween"].includes(p) ? { max: Number(u) } : {},
		...p === "between" ? {} : { operator: p }
	}, _ = null), _ != null && (g = {
		type: "formula",
		source: "=" + _
	});
	let y = (e) => r(String(o[e] || "").replace(/\r\n?/g, "\n").replace(/[\t\n]/g, " "));
	return s.map((e) => ({
		...g,
		range: e,
		source: typeof g.source == "string" ? t(g.source, e.r1 - d.r1, e.c1 - d.c1) : g.source,
		allowBlank: f === "none" || m(o.allowBlank),
		strict: m(o.showErrorMessage) && (!o.errorStyle || o.errorStyle === "stop"),
		errorStyle: ["warning", "information"].includes(o.errorStyle) ? o.errorStyle : "stop",
		showErrorMessage: m(o.showErrorMessage),
		...o.errorTitle ? { errorTitle: y("errorTitle") } : {},
		...o.error ? { message: y("error") } : {},
		...o.prompt ? { prompt: y("prompt") } : {},
		...o.promptTitle ? { promptTitle: y("promptTitle") } : {},
		...(o.prompt || o.promptTitle) && !m(o.showInputMessage) ? { showInputMessage: !1 } : {}
	}));
}
function _(e, n, { attributes: r, decode: i, decodeString: a, date1904: o = !1 }) {
	let s = /* @__PURE__ */ new Map(), c = [], l = [], u = (e) => {
		let t = [];
		for (let [n, r] of Object.entries(e)) {
			if (n !== "xmlns" && !n.startsWith("xmlns:")) continue;
			let e = n === "xmlns" ? "" : n.slice(6);
			t.push([e, s.get(e)]), s.set(e, i(r));
		}
		return t;
	};
	u(r(n));
	let m = (t, n) => {
		t.field && (t.record[t.field] = i(e.slice(t.start, n))), t.recordRoot && l.push(t.recordRoot);
		for (let [e, n] of t.changes.reverse()) n == null ? s.delete(e) : s.set(e, n);
	}, h = /<\/?([\w.-]+(?::[\w.-]+)?)(?:[^<>"']|"[^"]*"|'[^']*')*>/g, _;
	for (; _ = h.exec(e);) {
		let e = _[0];
		if (e.startsWith("</")) {
			let e = c.pop();
			e && m(e, _.index);
			continue;
		}
		let t = r(e), n = u(t), i = _[1].split(":"), a = i.at(-1), o = s.get(i.length > 1 ? i[0] : ""), l = {
			name: a,
			uri: o,
			changes: n
		}, g = c.at(-1);
		a === "dataValidation" && (d.has(o) || o === f) && g?.name === "dataValidations" && g.uri === o ? l.recordRoot = { attrs: t } : ["formula1", "formula2"].includes(a) && g?.recordRoot && o === g.uri ? o === f ? (l.wraps = a, l.record = g.recordRoot) : (l.field = a, l.record = g.recordRoot, l.start = h.lastIndex) : a === "f" && o === p && g?.wraps ? (l.field = g.wraps, l.record = g.record, l.start = h.lastIndex) : a === "sqref" && o === p && g?.recordRoot?.attrs && g.uri === f && (l.field = "sqref", l.record = g.recordRoot.attrs, l.start = h.lastIndex), e.endsWith("/>") ? m(l, h.lastIndex) : c.push(l);
	}
	let y = l.flatMap((e) => g(e, a, o)), b = w(y, !0);
	return y.flatMap((e, n) => {
		let r = [e.range];
		for (let e of b[n]) if (r = r.flatMap((t) => v(t, y[e].range)), !r.length) break;
		return r.map((n) => ({
			...e,
			range: n,
			source: e.type === "formula" || e.relativeSource === !0 ? t(e.source, n.r1 - e.range.r1, n.c1 - e.range.c1) : e.source
		}));
	});
}
function v(e, t) {
	let n = Math.max(e.r1, t.r1), r = Math.max(e.c1, t.c1), i = Math.min(e.r2, t.r2), a = Math.min(e.c2, t.c2);
	return n > i || r > a ? [e] : [
		{
			...e,
			r2: n - 1
		},
		{
			...e,
			r1: i + 1
		},
		{
			r1: n,
			r2: i,
			c1: e.c1,
			c2: r - 1
		},
		{
			r1: n,
			r2: i,
			c1: a + 1,
			c2: e.c2
		}
	].filter((e) => e.r1 <= e.r2 && e.c1 <= e.c2);
}
var y = (e) => n(e, (e) => ({
	...e,
	absR1: !0,
	absR2: !0,
	absC1: !0,
	absC2: !0
}));
function b(e) {
	if (typeof e != "number" && (typeof e != "string" || !e.trim())) return null;
	let t = Number(e);
	return Number.isFinite(t) ? t : null;
}
var x = (e) => "\"" + String(e).replaceAll("\"", "\"\"") + "\"";
function S(e) {
	let t = c(e, null, { typed: !0 });
	if (!t.length) return "";
	if (t.every((e) => typeof e == "string" && !/[,"\r\n]/.test(e))) {
		let e = x(t.join(","));
		if (e.length <= 255) return e;
	}
	return null;
}
function C(t, i, a, s, u = []) {
	let d = new Set([...u, ...(t.Workbook.Names || []).map((e) => e.Name)].map((e) => e.toLowerCase())), f = {}, p = [], m = /* @__PURE__ */ new Map(), h = 0, g = 1, _ = 0, v = () => {
		let e;
		do
			e = `_puter_validation_${++_}`;
		while (d.has(e.toLowerCase()));
		return d.add(e.toLowerCase()), e;
	};
	for (let a of t.SheetNames) for (let u of t.Sheets[a]["!validations"] || []) {
		if (u.type !== "list") continue;
		if (o(u.source)) {
			let e = !1, r = !1, i = l(u.source), o = n(i, (t) => (t.sheet && t.sheet !== a && (e = !0), t.absR1 && t.absR2 && t.absC1 && t.absC2 || (r = !0), {
				...t,
				sheet: t.sheet || a,
				...u.relativeSource === !0 ? {} : {
					absR1: !0,
					absR2: !0,
					absC1: !0,
					absC2: !0
				}
			}));
			if (e && (u.relativeSource !== !0 || !r)) {
				let e = v();
				p.push({
					Name: e,
					Ref: o,
					Sheet: t.SheetNames.indexOf(a)
				}), u.source = "=" + e;
			}
			continue;
		}
		if (S(u) != null) continue;
		let d = c(u, null, { typed: !0 }), _ = JSON.stringify(d), b = m.get(_);
		if (!b) {
			if (h + d.length > 1048576 && (h = 0, g++), d.length > 1048576 || g >= 16384) throw Error("Dropdown options exceed the XLSX worksheet limits");
			b = v(), m.set(_, b);
			let t = h;
			for (let e of d) f[s.utils.encode_cell({
				r: h++,
				c: g
			})] = {
				t: typeof e == "number" ? "n" : typeof e == "boolean" ? "b" : "s",
				v: e
			};
			p.push({
				Name: b,
				Ref: `${r(i)}!${y(e(t, g) + ":" + e(h - 1, g))}`
			});
		}
		u.source = "=" + b;
	}
	return p.length && (t.Workbook.Names = [...t.Workbook.Names || [], ...p], a.validationNames = p), f;
}
function w(e, t = !1) {
	let n = e.map(() => []), r = e.map((e, t) => t).sort((t, n) => e[t].range.r1 - e[n].range.r1 || t - n), i = [];
	for (let a of r) {
		let r = e[a].range, o = !1;
		for (let s = i.length - 1; s >= 0; s--) {
			let c = i[s], l = e[c].range;
			if (l.r2 < r.r1) {
				i[s] = i[i.length - 1], i.pop();
				continue;
			}
			if (l.c2 < r.c1 || l.c1 > r.c2) continue;
			let u = Math.min(c, a), d = Math.max(c, a);
			if (t && c < a && l.r1 <= r.r1 && l.r2 >= r.r2 && l.c1 <= r.c1 && l.c2 >= r.c2) {
				n[a] = [c], o = !0;
				break;
			}
			n[t ? d : u].push(t ? u : d);
		}
		o || i.push(a);
	}
	for (let e of n) e.sort((e, t) => e - t);
	return n;
}
function T(n = [], { escape: r, attribute: i }) {
	let a = [], c = w(n);
	for (let d = 0; d < n.length; d++) {
		let f = n[d], p = [f.range];
		for (let e of c[d]) if (p = p.flatMap((t) => v(t, n[e].range)), !p.length) break;
		for (let n of p) {
			let c = e(n.r1, n.c1), d = {
				type: "custom",
				allowBlank: f.allowBlank === !1 ? "0" : "1",
				showErrorMessage: f.strict === !1 && f.showErrorMessage === !1 ? "0" : "1",
				errorStyle: f.strict === !1 ? [
					"stop",
					"warning",
					"information"
				].includes(f.errorStyle) ? f.errorStyle : "warning" : "stop",
				sqref: c + (n.r1 === n.r2 && n.c1 === n.c2 ? "" : ":" + e(n.r2, n.c2))
			};
			f.message && (d.error = String(f.message).slice(0, 255)), f.errorTitle && (d.errorTitle = String(f.errorTitle).slice(0, 32)), f.prompt && (d.prompt = String(f.prompt).slice(0, 255)), f.promptTitle && (d.promptTitle = String(f.promptTitle).slice(0, 32)), (f.prompt || f.promptTitle) && (d.showInputMessage = f.showInputMessage === !1 ? "0" : "1");
			let p, m;
			if (f.type === "any") d.type = "none";
			else if (f.type === "formula") p = t(l(f.source), n.r1 - f.range.r1, n.c1 - f.range.c1);
			else if (f.type === "checkbox") p = `ISLOGICAL(${c})`;
			else if (f.type === "list") {
				if (d.type = "list", o(f.source)) {
					let e = l(f.source);
					p = f.relativeSource === !0 ? t(e, n.r1 - f.range.r1, n.c1 - f.range.c1) : y(e);
				} else p = S(f);
				p ||= (d.type = "custom", "FALSE()");
			} else if (f.type === "whole" || f.type === "time") {
				let e = b(f.min), t = b(f.max), n = f.operator || "between";
				if (["between", "notBetween"].includes(n) && e != null && t != null || Object.hasOwn(u, n) && e != null) d.type = f.type, d.operator = n, p = String(e), (n === "between" || n === "notBetween") && (m = String(t));
				else {
					let e = s(f, c);
					p = `IF(ISNUMBER(${c}),${f.type === "whole" ? `AND(${c}=TRUNC(${c}),${e})` : e},FALSE())`;
				}
			} else if ([
				"number",
				"date",
				"text"
			].includes(f.type) && f.operator && f.operator !== "between") {
				let e = f.type === "number" ? `VALUE(${c})` : f.type === "text" ? `LEN(${c})` : c, t = s(f, e);
				p = f.type === "number" ? `IF(OR(ISNUMBER(${c}),ISTEXT(${c})),IFERROR(${t},FALSE()),FALSE())` : f.type === "date" ? `IF(ISNUMBER(${c}),AND(${c}>=0,${t}),FALSE())` : t;
			} else if (f.type === "number") {
				let e = `VALUE(${c})`, t = [`ISNUMBER(${e})`], n = b(f.min), r = b(f.max);
				n != null && t.push(`${e}>=${n}`), r != null && t.push(`${e}<=${r}`), p = `IF(OR(ISNUMBER(${c}),ISTEXT(${c})),IFERROR(AND(${t.join(",")}),FALSE()),FALSE())`;
			} else if (f.type === "date" || f.type === "text") {
				d.type = f.type === "date" ? "date" : "textLength";
				let e = b(f.min) ?? 0, t = b(f.max), n = f.type === "date" ? Math.max(0, e) : e;
				d.operator = t == null ? "greaterThanOrEqual" : "between", p = String(n), t != null && (m = String(t));
			} else continue;
			let h = Object.entries(d).map(([e, t]) => `${e}="${i(String(t))}"`).join(" ");
			a.push(`<dataValidation ${h}>${p == null ? "" : `<formula1>${r(p)}</formula1>`}${m == null ? "" : `<formula2>${r(m)}</formula2>`}</dataValidation>`);
		}
	}
	return a.length ? `<dataValidations count="${a.length}">${a.join("")}</dataValidations>` : "";
}
//#endregion
export { T as i, C as n, _ as r, b as t };
