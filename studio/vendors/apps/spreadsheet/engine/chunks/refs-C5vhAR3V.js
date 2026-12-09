//#region src/core/cell.js
var e = 32767;
function t(e, t) {
	let n = String(e ?? "");
	return n.length > t ? n.slice(0, t).replace(/[\uD800-\uDBFF]$/, "") : n;
}
function n(e) {
	let t = "", n = e + 1;
	for (; n > 0;) {
		let e = (n - 1) % 26;
		t = String.fromCharCode(65 + e) + t, n = Math.floor((n - 1) / 26);
	}
	return t;
}
function r(e) {
	if (!e || !/^[A-Za-z]+$/.test(e)) return -1;
	let t = 0;
	for (let n of e.toUpperCase()) t = t * 26 + (n.charCodeAt(0) - 64);
	return t - 1;
}
function i(e, t) {
	return `${n(t)}${e + 1}`;
}
var a = /^(\$?)([A-Za-z]{1,3})(\$?)(\d{1,7})$/;
function o(e) {
	let t = a.exec(e || "");
	if (!t) return null;
	let n = r(t[2]), i = parseInt(t[4], 10) - 1;
	return n < 0 || i < 0 ? null : {
		r: i,
		c: n,
		absC: t[1] === "$",
		absR: t[3] === "$"
	};
}
function s(e) {
	let t = String(e || "").split(":");
	if (t.length > 2) return null;
	let n = o(t[0]);
	if (!n) return null;
	let r = t.length === 2 ? o(t[1]) : n;
	return r ? c({
		r1: n.r,
		c1: n.c,
		r2: r.r,
		c2: r.c
	}) : null;
}
function c({ r1: e, c1: t, r2: n, c2: r }) {
	return {
		r1: Math.min(e, n),
		c1: Math.min(t, r),
		r2: Math.max(e, n),
		c2: Math.max(t, r)
	};
}
function l(e) {
	let { r1: t, c1: n, r2: r, c2: a } = c(e), o = i(t, n);
	return t === r && n === a ? o : `${o}:${i(r, a)}`;
}
function u(e, t, n) {
	let r = c(e);
	return t >= r.r1 && t <= r.r2 && n >= r.c1 && n <= r.c2;
}
function d(e, t) {
	return `${e},${t}`;
}
function f(e) {
	let t = e.indexOf(",");
	return {
		r: Number(e.slice(0, t)),
		c: Number(e.slice(t + 1))
	};
}
var p = 2 ** -1022, m = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/;
function h(e, t = 0, n = !1) {
	return e.length > 255 ? null : g(e, t, n);
}
function g(e, t = 0, n = !1) {
	let r = m.exec(e);
	if (!r || !(r[2] || r[3])) return null;
	let i = r[2], a = i + (r[3] || ""), o = a.search(/[1-9]/), s = o < 0 ? a.length : o, c = Number(r[4] || 0) + i.length - s, l = c + (n ? 0 : t);
	if (l < -308 || l > 308 || !Number.isFinite(l)) return null;
	let u = a.slice(s, s + 15) || "0", d = Number(`${r[1]}${u}e${c + t - u.length}`);
	return Number.isFinite(d) ? Math.abs(d) < p ? 0 : d : null;
}
//#endregion
//#region src/core/formula/tokenizer.js
var _ = [
	"#DIV/0!",
	"#VALUE!",
	"#REF!",
	"#NAME?",
	"#N/A",
	"#NUM!",
	"#NULL!",
	"#CYCLE!",
	"#SPILL!",
	"#CALC!"
], v = String.raw`\$?[A-Za-z]{1,3}\$?\d{1,7}`, y = String.raw`\$?[A-Za-z]{1,3}`, b = String.raw`\$?\d{1,7}`, x = String.raw`(?:${v}(?::${v})?|${y}:${y}|${b}:${b})`, S = String.raw`[\p{L}_\\][\p{L}\p{M}\p{N}_.\\?]*`, C = String.raw`(?:'(?:[^']|'')+'|${S})`, w = String.raw`(?:${C}(?::${C})?!|#REF!)`, T = new RegExp(String.raw`^(${w})?(${x})(?![\p{L}\p{M}\p{N}_(!])`, "u"), ee = new RegExp(String.raw`^\[[^\[\]]+\](?=${w})`, "u"), te = /^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/, E = RegExp(`^${S}`, "u"), ne = new RegExp(String.raw`^(\[[^\[\]]+\])!(${S})`, "u"), D = RegExp(`^(${C})!(${S})`, "u"), re = RegExp(`^(${C})(?::(${C}))?$`, "u");
function O(e) {
	let t = e.toUpperCase();
	return t.length === e.length ? t : [...e].map((e) => {
		let t = e.toUpperCase();
		return [...t].length === 1 ? t : e;
	}).join("");
}
function k(e, t) {
	let n = e[1].startsWith("'") ? e[1].slice(1, -1).replace(/''/g, "'") : e[1];
	return {
		type: "name",
		value: O(e[2]),
		sheet: n,
		nameStart: t + e[1].length + 1,
		start: t,
		end: t + e[0].length
	};
}
var A = class extends Error {
	constructor(e, t) {
		super(e), this.pos = t;
	}
};
function ie(e, t) {
	if (e[t] !== ".") return !1;
	let n = E.exec(e)?.[0];
	return !!n && n.length > t && /[^.]/u.test(n.slice(t));
}
function j(e, t) {
	let n = 0;
	for (let r = t; r < e.length; r++) {
		let t = e[r];
		if (t === "'") {
			r++;
			continue;
		}
		if (t === "[") n++;
		else if (t === "]" && (n--, n === 0)) return r + 1;
	}
	return -1;
}
function M(e) {
	let t = [], n = 0, r = e.length;
	for (; n < r;) {
		let i = e[n];
		if (i === " " || i === "	" || i === "\n" || i === "\r") {
			n++;
			continue;
		}
		if (i === "\"") {
			let i = n + 1, a = "", o = !1;
			for (; i < r;) {
				if (e[i] === "\"") {
					if (e[i + 1] === "\"") {
						a += "\"", i += 2;
						continue;
					}
					o = !0, i++;
					break;
				}
				a += e[i++];
			}
			if (!o) throw new A("Unterminated string", n);
			t.push({
				type: "string",
				value: a,
				start: n,
				end: i
			}), n = i;
			continue;
		}
		if (i === "#") {
			let r = _.find((t) => e.startsWith(t, n));
			if (!r) throw new A("Unknown error literal", n);
			if (r !== "#REF!" || !T.test(e.slice(n))) {
				t.push({
					type: "error",
					value: r,
					start: n,
					end: n + r.length
				}), n += r.length;
				continue;
			}
		}
		let a = e.slice(n), o = te.exec(a);
		if (o && !/^\$?\d{1,7}:\$?\d{1,7}/.test(a)) {
			let e = g(o[0]);
			if (e === null) throw new A("Number out of range", n);
			t.push({
				type: "number",
				value: e,
				start: n,
				end: n + o[0].length
			}), n += o[0].length;
			continue;
		}
		let s = i === "[" ? ee.exec(a)?.[0] : null, c = T.exec(s ? a.slice(s.length) : a);
		if (c && c[1] !== "#REF!" && !s && ie(a.slice(c[1]?.length || 0), c[2].length) && (c = null), c) {
			let e = c[2], r = null, i = null;
			if (c[1] === "#REF!") r = "#REF!";
			else if (c[1]) {
				let e = (e) => e.startsWith("'") ? e.slice(1, -1).replace(/''/g, "'") : e, t = c[1].slice(0, -1), a = re.exec(t);
				if (r = e(a[1]), a[2]) i = e(a[2]);
				else if (r.includes(":")) {
					let e = r.indexOf(":");
					i = r.slice(e + 1), r = r.slice(0, e);
				}
				if (!r || i === "" || r.includes(":") || i?.includes(":")) throw new A("Invalid sheet span", n);
			}
			s && (r = s + r);
			let o = (s?.length || 0) + c[0].length, l = a[o] === "#" && !/^#[A-Z]/.test(a.slice(o));
			l && o++, t.push({
				type: "ref",
				text: e,
				sheet: r,
				sheetEnd: i,
				spill: l,
				start: n,
				end: n + o
			}), n += o;
			continue;
		}
		let l = i === "[" && ne.exec(a);
		if (l) {
			let e = k(l, n);
			t.push(e), n = e.end;
			continue;
		}
		if (s) {
			let e = D.exec(a.slice(s.length));
			if (e) {
				let r = k(e, n + s.length);
				t.push({
					...r,
					sheet: s + r.sheet,
					start: n
				}), n = r.end;
				continue;
			}
		}
		let u = i === "'" && D.exec(a);
		if (u) {
			t.push(k(u, n)), n += u[0].length;
			continue;
		}
		if (i === "[") {
			let r = j(e, n);
			if (r < 0) throw new A("Unclosed \"[\"", n);
			t.push({
				type: "tref",
				table: null,
				spec: e.slice(n + 1, r - 1),
				start: n,
				end: r
			}), n = r;
			continue;
		}
		let d = E.exec(a);
		if (d) {
			if (a[d[0].length] === "!") {
				let e = D.exec(a);
				if (e) {
					t.push(k(e, n)), n += e[0].length;
					continue;
				}
			}
			let r = O(d[0]);
			if (a[d[0].length] === "[") {
				let r = j(e, n + d[0].length);
				if (r < 0) throw new A("Unclosed \"[\"", n);
				t.push({
					type: "tref",
					table: d[0],
					spec: e.slice(n + d[0].length + 1, r - 1),
					start: n,
					end: r
				}), n = r;
				continue;
			}
			r === "TRUE" || r === "FALSE" ? t.push({
				type: "bool",
				value: r === "TRUE",
				start: n,
				end: n + d[0].length
			}) : t.push({
				type: "name",
				value: r,
				start: n,
				end: n + d[0].length
			}), n += d[0].length;
			continue;
		}
		let f = e.slice(n, n + 2);
		if (f === "<>" || f === "<=" || f === ">=") {
			t.push({
				type: "op",
				value: f,
				start: n,
				end: n + 2
			}), n += 2;
			continue;
		}
		if ("+-*/^&=<>%@".includes(i)) {
			t.push({
				type: "op",
				value: i,
				start: n,
				end: n + 1
			}), n++;
			continue;
		}
		if (i === "(") {
			t.push({
				type: "lparen",
				start: n,
				end: n + 1
			}), n++;
			continue;
		}
		if (i === ")") {
			t.push({
				type: "rparen",
				start: n,
				end: n + 1
			}), n++;
			continue;
		}
		if (i === "," || i === ";") {
			t.push({
				type: "comma",
				value: i,
				start: n,
				end: n + 1
			}), n++;
			continue;
		}
		if (i === "{") {
			t.push({
				type: "lbrace",
				start: n,
				end: n + 1
			}), n++;
			continue;
		}
		if (i === "}") {
			t.push({
				type: "rbrace",
				start: n,
				end: n + 1
			}), n++;
			continue;
		}
		if (i === ":") {
			t.push({
				type: "colon",
				start: n,
				end: n + 1
			}), n++;
			continue;
		}
		throw new A(`Unexpected character "${i}"`, n);
	}
	return t;
}
var N = (e) => e === "[0]", ae = (e) => (e.type === "ref" || e.type === "name") && e.sheet?.startsWith("[") && !(e.type === "name" && N(e.sheet));
//#endregion
//#region src/core/formula/parser.js
function P(e, { namePositions: t = !1, tablePositions: n = !1 } = {}) {
	let r = M(e), i = 0, a = () => r[i], o = () => r[i++], s = (e, t) => {
		let n = r[i];
		return !!n && n.type === e && (t === void 0 || n.value === t);
	}, c = (t, n) => {
		if (!s(t)) {
			let t = a();
			throw new A(`Expected ${n}`, t ? t.start : e.length);
		}
		return o();
	};
	function l() {
		let e = u();
		for (; s("op") && [
			"=",
			"<>",
			"<",
			">",
			"<=",
			">="
		].includes(a().value);) e = {
			type: "binary",
			op: o().value,
			left: e,
			right: u()
		};
		return e;
	}
	function u() {
		let e = d();
		for (; s("op", "&");) o(), e = {
			type: "binary",
			op: "&",
			left: e,
			right: d()
		};
		return e;
	}
	function d() {
		let e = f();
		for (; s("op", "+") || s("op", "-");) e = {
			type: "binary",
			op: o().value,
			left: e,
			right: f()
		};
		return e;
	}
	function f() {
		let e = p();
		for (; s("op", "*") || s("op", "/");) e = {
			type: "binary",
			op: o().value,
			left: e,
			right: p()
		};
		return e;
	}
	function p() {
		let e = m();
		for (; s("op", "^");) o(), e = {
			type: "binary",
			op: "^",
			left: e,
			right: m()
		};
		return e;
	}
	function m() {
		return s("op", "-") ? (o(), {
			type: "unary",
			op: "-",
			arg: m()
		}) : s("op", "+") ? (o(), {
			type: "unary",
			op: "+",
			arg: m()
		}) : s("op", "@") ? (o(), {
			type: "unary",
			op: "@",
			arg: m()
		}) : v();
	}
	function h() {
		let e = [];
		if (!s("rparen")) for (; e.push(s("comma") || s("rparen") ? { type: "empty" } : l()), s("comma");) o();
		return c("rparen", "\")\""), e;
	}
	let g = (e) => [
		"ref",
		"tref",
		"call",
		"apply",
		"range",
		"intersection",
		"union",
		"err"
	].includes(e.type), _ = () => i > 0 && a() && /^[ \n]+$/.test(e.slice(r[i - 1].end, a().start));
	function v() {
		let e = b();
		for (; g(e) && _() && [
			"ref",
			"tref",
			"name",
			"lparen",
			"error"
		].includes(a().type);) {
			let t = a().start, n = b();
			if (!g(n)) throw new A("Expected an intersecting reference", t);
			e = {
				type: "intersection",
				left: e,
				right: n
			};
		}
		for (; s("op", "%");) o(), e = {
			type: "percent",
			arg: e
		};
		return e;
	}
	function y() {
		let e = x();
		for (; s("lparen") && !_() && (e.type === "call" || e.type === "apply");) o(), e = {
			type: "apply",
			fn: e,
			args: h()
		};
		return e;
	}
	function b() {
		let e = y();
		for (; s("colon") && g(e);) {
			let t = o(), n = y();
			if (!g(n)) throw new A("Expected a reference after \":\"", t.start);
			e = {
				type: "range",
				left: e,
				right: n
			};
		}
		return e;
	}
	function x() {
		let r = a();
		if (!r) throw new A("Unexpected end of formula", e.length);
		switch (r.type) {
			case "number": return o(), {
				type: "num",
				value: r.value
			};
			case "string": return o(), {
				type: "str",
				value: r.value
			};
			case "bool": return o(), s("lparen") && (o(), c("rparen", "\")\"")), {
				type: "bool",
				value: r.value
			};
			case "error": return o(), {
				type: "err",
				value: r.value
			};
			case "ref": {
				o();
				let e = H(r.text, r.sheet, r.sheetEnd);
				if (!e) throw new A("Bad reference", r.start);
				if (e.sheetEnd && r.spill) throw new A("A 3D span cannot carry #", r.start);
				if (r.spill && e.kind !== "cell") throw new A("Only a single cell can carry # for its spill", r.start);
				return {
					type: "ref",
					ref: r.spill ? {
						...e,
						spill: !0
					} : e
				};
			}
			case "tref": return o(), {
				type: "tref",
				table: r.table,
				spec: r.spec,
				...n ? {
					start: r.start,
					end: r.end
				} : {}
			};
			case "name":
				if (o(), s("lparen")) {
					o();
					let e = h();
					return {
						type: "call",
						name: r.value,
						args: e,
						...r.sheet ? { sheet: r.sheet } : {},
						...t ? {
							start: r.start,
							end: r.end
						} : {}
					};
				}
				return {
					type: "call",
					name: r.value,
					args: [],
					bare: !0,
					...r.sheet ? { sheet: r.sheet } : {},
					...t ? {
						start: r.start,
						end: r.end
					} : {}
				};
			case "lparen": {
				o();
				let e = l();
				if (s("comma")) {
					let t = [e];
					for (; s("comma");) o(), t.push(l());
					return c("rparen", "\")\""), {
						type: "union",
						parts: t
					};
				}
				return c("rparen", "\")\""), e.type === "binary" && (e.op === "+" || e.op === "-") && (e.parenthesized = !0), e;
			}
			case "lbrace": {
				o();
				let e = [[]];
				if (s("rbrace")) throw new A("Empty array", r.start);
				for (;;) {
					if (e[e.length - 1].push(l()), s("comma")) {
						o().value === ";" && e.push([]);
						continue;
					}
					break;
				}
				if (c("rbrace", "\"}\""), e.some((t) => t.length !== e[0].length)) throw new A("Array rows must be the same width", r.start);
				return {
					type: "array",
					rows: e
				};
			}
			default: throw new A("Unexpected token", r.start);
		}
	}
	let S = l();
	if (s("comma")) {
		let e = [S];
		for (; s("comma");) o(), e.push(l());
		S = {
			type: "union",
			parts: e
		};
	}
	if (i < r.length) throw new A("Unexpected token", r[i].start);
	return S;
}
//#endregion
//#region src/core/formula/names.js
function F(e, t, { includeCalls: n = !1, includeQualified: r = !1, builtin: i = null } = {}) {
	return I(e, t, !1, n, r, i);
}
function oe(e, t) {
	return I(e, t, !0).filter((e) => e.type === "tref");
}
var se = /* @__PURE__ */ new Set([
	"IF",
	"IFS",
	"IFERROR",
	"IFNA",
	"CHOOSE",
	"SWITCH",
	"LET"
]);
function I(e, t, n = !1, r = !1, i = !1, a = null) {
	let o = t.filter((e, a) => e.type === "name" && (i || !e.sheet) && (r || t[a + 1]?.type !== "lparen") || n && e.type === "tref"), s = (e) => r ? e.replace(/^(?:_XLFN\.|_XLWS\.)+/, "") : e;
	if (!t.some((e) => e.type === "name" && [
		"LET",
		"LAMBDA",
		"ISOMITTED"
	].includes(s(e.value)))) return o;
	let c = +!!e.startsWith("="), l;
	try {
		l = P(e.slice(c), {
			namePositions: !0,
			tablePositions: n
		});
	} catch {
		return [];
	}
	let u = /* @__PURE__ */ new Map(), d = (e) => e?.type === "call" && e.bare && !e.sheet ? e.name : e?.type === "tref" && e.table === null && /^[\p{L}_\\][\p{L}\p{M}\p{N}_.\\?]*$/u.test(e.spec.trim()) ? O(e.spec.trim()) : null, f = (e) => {
		if (e?.type === "call" && !e.bare && !e.sheet) {
			let t = s(e.name);
			return t === "LAMBDA" ? "lambda" : a?.(t) && !se.has(t) ? "value" : "unknown";
		}
		return [
			"num",
			"str",
			"bool",
			"ref",
			"array",
			"binary",
			"unary",
			"percent",
			"range",
			"union",
			"empty"
		].includes(e?.type) ? "value" : "unknown";
	}, p = (e) => new Set(e.keys()), m = (e, t, o = t) => {
		if (e) {
			if (n && e.type === "tref") u.set(e.start + c, p(t));
			else if (e.type === "call") {
				if (e.sheet) {
					i && (r || e.bare) && u.set(e.start + c, /* @__PURE__ */ new Set());
					for (let n of e.args) m(n, t, o);
					return;
				}
				let n = t.has(e.name) && !(!e.bare && t.get(e.name) === "value" && a?.(s(e.name)));
				if (r && !n && u.set(e.start + c, p(t)), e.bare) {
					t.has(e.name) || u.set(e.start + c, p(t));
					return;
				}
				if (!n && s(e.name) === "ISOMITTED") return;
				if (!n && s(e.name) === "LAMBDA") {
					let t = new Map(o);
					for (let n of e.args.slice(0, -1)) {
						let e = d(n);
						e && t.set(e, "unknown");
					}
					m(e.args.at(-1), t);
					return;
				}
				if (!n && s(e.name) === "LET") {
					let n = new Map(t), r = new Map(t);
					for (let t = 0; t < e.args.length - 1; t += 2) {
						let n = d(e.args[t]);
						n && r.set(n, f(e.args[t + 1]));
					}
					for (let t = 0; t + 1 < e.args.length - 1; t += 2) {
						m(e.args[t + 1], n, r);
						let i = d(e.args[t]);
						i && n.set(i, f(e.args[t + 1]));
					}
					m(e.args.at(-1), n);
					return;
				}
				for (let n of e.args) m(n, t, o);
			} else if (e.type === "binary" || e.type === "intersection") {
				let n = e;
				for (; n.type === "binary" || n.type === "intersection";) m(n.right, t, o), n = n.left;
				m(n, t, o);
			} else if (e.type === "range") m(e.left, t, o), m(e.right, t, o);
			else if (e.type === "unary" || e.type === "percent") m(e.arg, t, o);
			else if (e.type === "apply") {
				m(e.fn, t, t);
				for (let n of e.args) m(n, t, o);
			} else if (e.type === "array") for (let n of e.rows) for (let e of n) m(e, t, o);
			else if (e.type === "union") for (let n of e.parts) m(n, t, o);
		}
	};
	return m(l, /* @__PURE__ */ new Map()), t.filter((e) => u.has(e.start)).map((e) => ({
		...e,
		locals: u.get(e.start)
	}));
}
//#endregion
//#region src/core/refs.js
var L = 1048575, R = 16383, z = (e) => String(e ?? "").normalize("NFC").toLowerCase();
function B(e, t) {
	return e == null || t == null ? !1 : e === t || z(e) === z(t);
}
var ce = /^(\$?)([A-Za-z]{1,3})(\$?)(\d{1,7})$/, le = /^(\$?)([A-Za-z]{1,3})$/, ue = /^(\$?)(\d{1,7})$/;
function V(e) {
	let t = ce.exec(e);
	return t ? {
		kind: "cell",
		c: r(t[2]),
		r: parseInt(t[4], 10) - 1,
		absC: t[1] === "$",
		absR: t[3] === "$"
	} : (t = le.exec(e), t ? {
		kind: "col",
		c: r(t[2]),
		absC: t[1] === "$"
	} : (t = ue.exec(e), t ? {
		kind: "row",
		r: parseInt(t[2], 10) - 1,
		absR: t[1] === "$"
	} : null));
}
function H(e, t = null, n = null) {
	let r = fe(e, t);
	return r && (r.r1 < 0 || r.c1 < 0 || r.r2 > 1048575 || r.c2 > 16383) ? null : (r && n && t && (r.sheetEnd = n), r);
}
var U = String.raw`(?:\d+|\[[+-]?\d+\])?`, W = RegExp(`^R(${U})C(${U})$`, "i"), G = RegExp(`^R(${U})$`, "i"), K = RegExp(`^C(${U})$`, "i");
function de(e, t) {
	let r = e.trim(), i = null, a = r.lastIndexOf("!");
	if (a >= 0) {
		let e;
		try {
			e = M(`${r.slice(0, a + 1)}A1`);
		} catch {
			return null;
		}
		if (e.length !== 1 || e[0].type !== "ref" || !e[0].sheet || e[0].sheetEnd) return null;
		i = e[0].sheet, r = r.slice(a + 1);
	}
	let o = (e, t, r, i = !1) => {
		let a = !e || e.startsWith("["), o = a ? t + Number(e ? e.slice(1, -1) : 0) : Number(e) - 1;
		return !Number.isInteger(o) || o < 0 || o > r ? null : `${a ? "" : "$"}${i ? n(o) : o + 1}`;
	}, s = (e) => {
		let n = W.exec(e);
		if (n) {
			let e = o(n[1], t.r, L), r = o(n[2], t.c, R, !0);
			return e === null || r === null ? null : {
				kind: "cell",
				text: r + e
			};
		}
		if (n = G.exec(e), n) {
			let e = o(n[1], t.r, L);
			return e === null ? null : {
				kind: "row",
				text: e
			};
		}
		if (n = K.exec(e), n) {
			let e = o(n[1], t.c, R, !0);
			return e === null ? null : {
				kind: "col",
				text: e
			};
		}
		return null;
	}, c = r.split(":");
	if (c.length > 2) return null;
	let l = s(c[0]), u = c.length === 2 ? s(c[1]) : l;
	return !l || !u || l.kind !== u.kind ? null : H(c.length === 1 && l.kind === "cell" ? l.text : `${l.text}:${u.text}`, i);
}
function fe(e, t) {
	let n = e.split(":");
	if (n.length > 2) return null;
	let r = V(n[0]);
	if (!r) return null;
	if (n.length === 1) return r.kind !== "cell" || r.r < 0 || r.c < 0 ? null : {
		sheet: t,
		kind: "cell",
		r1: r.r,
		c1: r.c,
		r2: r.r,
		c2: r.c,
		absR1: r.absR,
		absC1: r.absC,
		absR2: r.absR,
		absC2: r.absC
	};
	let i = V(n[1]);
	if (!i || r.kind !== i.kind) return null;
	if (r.kind === "cell") {
		let e = {
			sheet: t,
			kind: "range",
			r1: Math.min(r.r, i.r),
			c1: Math.min(r.c, i.c),
			r2: Math.max(r.r, i.r),
			c2: Math.max(r.c, i.c),
			absR1: r.r <= i.r ? r.absR : i.absR,
			absC1: r.c <= i.c ? r.absC : i.absC,
			absR2: r.r <= i.r ? i.absR : r.absR,
			absC2: r.c <= i.c ? i.absC : r.absC
		};
		return e.r1 < 0 || e.c1 < 0 ? null : e;
	}
	return r.kind === "col" ? {
		sheet: t,
		kind: "cols",
		r1: 0,
		r2: L,
		c1: Math.min(r.c, i.c),
		c2: Math.max(r.c, i.c),
		absC1: r.c <= i.c ? r.absC : i.absC,
		absC2: r.c <= i.c ? i.absC : r.absC,
		absR1: !0,
		absR2: !0
	} : {
		sheet: t,
		kind: "rows",
		c1: 0,
		c2: R,
		r1: Math.min(r.r, i.r),
		r2: Math.max(r.r, i.r),
		absR1: r.r <= i.r ? r.absR : i.absR,
		absR2: r.r <= i.r ? i.absR : r.absR,
		absC1: !0,
		absC2: !0
	};
}
var pe = (e) => /^[A-Za-z]{1,3}\d{1,7}$/.test(e) || W.test(e) || G.test(e) || K.test(e) || /^(?:TRUE|FALSE)$/i.test(e);
function q(e) {
	return /^[\p{L}_][\p{L}\p{M}\p{N}_.]*$/u.test(e) && !pe(e) ? e : `'${e.replace(/'/g, "''")}'`;
}
function J(e) {
	let t = "";
	if (e.sheet === "#REF!" && !e.sheetEnd) t = "#REF!";
	else if (e.sheet) {
		let n = q(e.sheet), r = e.sheetEnd ? q(e.sheetEnd) : null;
		t = `${r ? n === e.sheet && r === e.sheetEnd ? `${n}:${r}` : q(`${e.sheet}:${e.sheetEnd}`) : n}!`;
	}
	let r = (e) => e ? "$" : "";
	if (e.kind === "cols") return `${t}${r(e.absC1)}${n(e.c1)}:${r(e.absC2)}${n(e.c2)}`;
	if (e.kind === "rows") return `${t}${r(e.absR1)}${e.r1 + 1}:${r(e.absR2)}${e.r2 + 1}`;
	let i = `${r(e.absC1)}${n(e.c1)}${r(e.absR1)}${e.r1 + 1}`;
	if (e.kind === "cell") return `${t}${i}${e.spill ? "#" : ""}`;
	let a = `${r(e.absC2)}${n(e.c2)}${r(e.absR2)}${e.r2 + 1}`;
	return `${t}${i}:${a}`;
}
function Y(e, t, n) {
	let r = { ...e };
	return e.kind !== "cols" && (e.absR1 || (r.r1 += t), e.absR2 || (r.r2 += t)), e.kind !== "rows" && (e.absC1 || (r.c1 += n), e.absC2 || (r.c2 += n)), r.r1 < 0 || r.c1 < 0 || r.r2 > 1048575 || r.c2 > 16383 ? null : r;
}
function X(e, t, n, r) {
	let i = { ...e };
	if (t === "row" && e.kind !== "cols") {
		if (e.r1 >= n && (i.r1 += r), e.r2 >= n && (i.r2 += r), i.r1 > 1048575) return null;
		i.r2 > 1048575 && (i.r2 = L);
	} else if (t === "col" && e.kind !== "rows") {
		if (e.c1 >= n && (i.c1 += r), e.c2 >= n && (i.c2 += r), i.c1 > 16383) return null;
		i.c2 > 16383 && (i.c2 = R);
	}
	return i;
}
function Z(e) {
	let t = e.filter((e) => e.to >= e.from).map((e) => ({
		from: e.from,
		to: e.to
	})).sort((e, t) => e.from - t.from), n = [];
	for (let e of t) {
		let t = n[n.length - 1];
		t && e.from <= t.to + 1 ? t.to = Math.max(t.to, e.to) : n.push(e);
	}
	let r = [], i = 0;
	for (let e of n) r.push(i), i += e.to - e.from + 1;
	let a = (e) => {
		let t = 0, r = n.length - 1, i = -1;
		for (; t <= r;) {
			let a = t + r >> 1;
			n[a].from <= e ? (i = a, t = a + 1) : r = a - 1;
		}
		return i;
	}, o = (e) => {
		let t = a(e - 1);
		return t < 0 ? 0 : r[t] + Math.min(n[t].to, e - 1) - n[t].from + 1;
	}, s = (e) => {
		let t = a(e);
		return t >= 0 && n[t].to >= e;
	};
	return {
		runs: n,
		count: i,
		before: o,
		deleted: s,
		move: (e) => s(e) ? null : e - o(e),
		next: (e) => {
			let t = a(e);
			return t >= 0 && n[t].to >= e ? n[t].to + 1 : e;
		}
	};
}
function me(e, t, n, r) {
	return Q(e, t, Z([{
		from: n,
		to: n + r - 1
	}]));
}
function Q(e, t, n) {
	let r = { ...e }, i = t === "row" ? "r1" : "c1", a = t === "row" ? "r2" : "c2";
	return t === "row" && e.kind === "cols" || t === "col" && e.kind === "rows" ? r : (r[i] = e[i] - n.before(e[i]), r[a] = e[a] - n.before(e[a] + 1), r[a] < r[i] ? null : r);
}
function $(e, t, n) {
	let r;
	try {
		r = M(e);
	} catch {
		return e;
	}
	let i = "", a = 0;
	for (let o of r) {
		if (o.type !== "ref") {
			if (n && o.type === "name" && o.sheet) {
				let t = n(o);
				t != null && (i += e.slice(a, o.start) + t, a = o.end);
			}
			continue;
		}
		let r = H(o.text, o.sheet, o.sheetEnd);
		if (!r) continue;
		o.spill && (r.spill = !0);
		let s = t(r, o);
		i += e.slice(a, o.start), i += Array.isArray(s) ? `(${s.map(J).join(",")})` : s ? J(s) : "#REF!", a = o.end;
	}
	return i + e.slice(a);
}
function he(e, t, n) {
	return !t && !n ? e : $(e, (e) => Y(e, t, n));
}
function ge(e, t, n) {
	return !t && !n ? e : $(e, (e) => {
		let r = { ...e };
		for (let i of [1, 2]) e.kind !== "cols" && !e[`absR${i}`] && (r[`r${i}`] = (e[`r${i}`] + t) % 1048576), e.kind !== "rows" && !e[`absC${i}`] && (r[`c${i}`] = (e[`c${i}`] + n) % 16384);
		return r;
	});
}
function _e(e, { ownerSheet: t, sheetName: n, axis: r, at: i, count: a, remove: o, sheetsBetween: s, lines: c = null, relativeName: l = !1 }) {
	if (!e.includes("!") && !B(t, n)) return e;
	let u = o ? c || Z([{
		from: i,
		to: i + a - 1
	}]) : null;
	return $(e, (e) => {
		if (e.sheet?.startsWith("[")) return e;
		let c = (e) => B(e, n);
		if (e.sheetEnd) {
			if (!(s?.(e.sheet, e.sheetEnd) || [e.sheet, e.sheetEnd]).some(c)) return e;
		} else if (!c(e.sheet ?? t)) return e;
		if (!l) return o ? Q(e, r, u) : X(e, r, i, a);
		let d = r === "row" ? "r" : "c", f = r === "row" ? "absR" : "absC", p = [1, 2].filter((t) => !e[`${f}${t}`]);
		if (p.length === 2) return e;
		let m = { ...e };
		for (let e of p) m[`${d}${e}`] = e === 1 ? 0 : r === "row" ? L : R;
		let h = o ? Q(m, r, u) : X(m, r, i, a);
		if (h) for (let t of p) h[`${d}${t}`] = e[`${d}${t}`];
		return h;
	});
}
function ve(e) {
	if (!e.includes("#")) return e;
	let t;
	try {
		t = M(e);
	} catch {
		return e;
	}
	let n = "", r = 0;
	for (let i of t) i.type !== "ref" || !i.spill || (n += `${e.slice(r, i.start)}_xlfn.ANCHORARRAY(${e.slice(i.start, i.end - 1)})`, r = i.end);
	return n + e.slice(r);
}
function ye(e, t) {
	if (!/ANCHORARRAY/i.test(e)) return e;
	let n;
	try {
		n = M(e);
	} catch {
		return e;
	}
	let r = "", i = 0, a;
	for (let o = 0; o < n.length; o++) {
		let s = n[o], c = n[o + 2], l = n[o + 3];
		s.type !== "name" || s.sheet || !["ANCHORARRAY", "_XLFN.ANCHORARRAY"].includes(s.value) || n[o + 1]?.type !== "lparen" || c?.type !== "ref" || l?.type !== "rparen" || s.value === "ANCHORARRAY" && (t?.has(s.value) || (a ??= new Set(F(e, n, { includeCalls: !0 }).map((e) => e.start)), !a.has(s.start))) || (r += e.slice(i, s.start) + e.slice(c.start, c.end) + "#", i = l.end, o += 3);
	}
	return r + e.slice(i);
}
function be(e, t, n) {
	if (!e.includes("!")) return e;
	let r = (e) => B(e, t);
	return $(e, (e) => {
		if (e.sheet?.startsWith("[") && !t.startsWith("[")) return e;
		if (e.sheetEnd && r(`${e.sheet}:${e.sheetEnd}`)) {
			let { sheetEnd: t, ...r } = e;
			return {
				...r,
				sheet: n
			};
		}
		let i = e;
		return r(e.sheet) && (i = {
			...i,
			sheet: n
		}), r(e.sheetEnd) && (i = {
			...i,
			sheetEnd: n
		}), i;
	}, (t) => r(t.sheet) ? q(n) + "!" + e.slice(t.nameStart, t.end) : null);
}
//#endregion
export { e as A, u as B, P as C, O as D, M as E, t as F, c as I, o as L, i as M, r as N, g as O, n as P, f as R, oe as S, N as T, l as V, he as _, Q as a, ve as b, $ as c, q as d, J as f, z as g, B as h, me as i, d as j, h as k, de as l, ge as m, L as n, X as o, be as p, _e as r, Z as s, R as t, H as u, Y as v, ae as w, F as x, ye as y, s as z };
