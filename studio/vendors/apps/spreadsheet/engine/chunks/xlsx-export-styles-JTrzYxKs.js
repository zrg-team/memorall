import { $ as e, A as t, D as n, E as r, Et as i, H as a, O as o, S as ee, Tt as s, V as c, _ as l, et as te, ht as u, it as d, k as f, nt as p, ot as m, t as ne, tt as re, w as ie, x as h, yt as g } from "./tables-DrY4hmEu.js";
import { H as _, O as v, R as y, W as b, d as x, i as S, u as C, x as w } from "./format-7BXKyAOf.js";
//#region src/core/xlsx-style-projection.js
var T = (e) => x(e) || "Calibri", E = (e) => Number.isFinite(e) && e > 0 ? Math.min(409, e * 3 / 4) : 12, D = [
	"scheme",
	"font",
	"size",
	"color",
	"bold",
	"italic",
	"underline",
	"strike"
], O = [
	...D,
	"bg",
	"nativeFill",
	...l,
	...S,
	"shrink"
], k = (e) => /^#[\da-f]{6}$/i.test(e || "") ? e.toLowerCase() : null;
function A(e = {}) {
	return {
		scheme: ["major", "minor"].includes(e.scheme) ? e.scheme : "none",
		font: C(T(e.font), { literal: !0 }),
		size: E(e.size) * 4 / 3,
		color: e.color === null ? "windowtext" : b(e.color) || y,
		bold: !!e.bold,
		italic: !!e.italic,
		underline: !!e.underline,
		strike: !!e.strike
	};
}
function j(e = {}) {
	let t = {
		bs: null,
		bc: null
	};
	for (let n of [
		"bt",
		"bb",
		"bl",
		"br"
	]) {
		t[n] = !!e[n];
		let r = e[`${n}Border`] || e;
		t[`${n}Border`] = e[n] ? {
			bs: [
				"thin",
				"medium",
				"thick",
				"dashed",
				"dotted",
				"double"
			].includes(r.bs) ? r.bs : "thin",
			bc: k(r.bc) || "#000000"
		} : null;
	}
	return t;
}
function M(e = {}) {
	let t = w(v(e));
	return Object.fromEntries(S.map((e) => [e, t?.[e] ?? (e === "code" ? "" : null)]));
}
var N = (e = {}) => ({
	...A(e),
	bg: typeof e.bg == "object" ? i(e.bg) : k(e.bg),
	nativeFill: r(e.nativeFill),
	...j(e),
	...M(e),
	shrink: !!e.shrink
}), P = (e) => String(e).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;"), F = (e, t = {}, n = null) => {
	let r = `<${e}${Object.entries(t).filter(([, e]) => e != null).map(([e, t]) => ` ${e}="${P(t).replace(/[\t\n\r]/g, (e) => `&#${e.charCodeAt(0)};`)}"`).join("")}`;
	return n == null ? `${r}/>` : `${r}>${n}</${e}>`;
}, I = (e) => k(e) ? `FF${e.slice(1).toUpperCase()}` : null, L = (e) => I(e) ? F("color", { rgb: I(e) }) : "", R = (e, t) => F(e, { count: t.length }, t.join(""));
function z(e, t) {
	let n = _(e, t);
	if (n === "windowtext") return F("color", { auto: 1 });
	if (n && typeof n == "object") {
		let e = "theme" in n ? "theme" : "indexed";
		return F("color", {
			[e]: n[e],
			tint: n.tint
		});
	}
	return L(n);
}
function B(e, t, n = "fgColor") {
	let r = s(e, t);
	if (r && typeof r == "object") {
		let e = "theme" in r ? "theme" : "indexed";
		return F(n, {
			[e]: r[e],
			tint: r.tint
		});
	}
	return I(r) ? F(n, { rgb: I(r) }) : "";
}
function V(e, t = !1, n = "", r = null, i = null) {
	let a = "";
	for (let [n, r] of [
		["bold", "b"],
		["italic", "i"],
		["strike", "strike"],
		["underline", "u"]
	]) e[n] ? a += F(r) : t && e[n] === !1 && (a += F(r, { val: r === "u" ? "none" : 0 }));
	(!t || e.size) && (a += F("sz", { val: E(e.size) })), a += e.color === null ? F("color", { auto: 1 }) : z(e.color, r) || n, (!t || e.font) && (a += F("name", { val: T(e.font) }));
	let o = g(T(e.font), e.scheme, i);
	return o && (a += F("scheme", { val: o })), F("font", {}, a);
}
function ae(e, t, n) {
	let r = "";
	for (let [t, n] of [
		["bold", "b"],
		["italic", "i"],
		["strike", "strike"],
		["condense", "condense"],
		["extend", "extend"],
		["outline", "outline"],
		["shadow", "shadow"]
	]) e[t] && (r += F(n));
	e.underline && (r += F("u", { val: e.underline })), e.vertAlign && (r += F("vertAlign", { val: e.vertAlign })), r += F("sz", { val: e.sz }) + z(e.color, t) + F("name", { val: e.name });
	for (let t of ["family", "charset"]) e[t] != null && (r += F(t, { val: e[t] }));
	let i = g(e.name, e.scheme, n);
	return i && (r += F("scheme", { val: i })), F("font", {}, r);
}
function H(e, t = !1, n = null) {
	let r = B(e.bg, n, t ? "bgColor" : "fgColor");
	return t && r ? F("fill", {}, F("patternFill", {}, r)) : F("fill", {}, r ? F("patternFill", { patternType: "solid" }, r + F("bgColor", { indexed: 64 })) : F("patternFill", { patternType: "none" }));
}
function U(e, t = !1) {
	let n = "";
	for (let [r, i] of [
		["bl", "left"],
		["br", "right"],
		["bt", "top"],
		["bb", "bottom"],
		["bv", "vertical"],
		["bh", "horizontal"]
	]) {
		if (t && !Object.hasOwn(e, r) || !t && ["bh", "bv"].includes(r) && !e[r]) continue;
		let a = e[`${r}Border`] || e, o = [
			"thin",
			"medium",
			"thick",
			"dashed",
			"dotted",
			"double"
		].includes(a.bs) ? a.bs : "thin";
		n += e[r] ? F(i, { style: o }, L(a.bc) || F("color", { auto: 1 })) : F(i);
	}
	return F("border", {}, n);
}
function W(e) {
	let t = {};
	return [
		"left",
		"center",
		"right"
	].includes(e.align) && (t.horizontal = e.align), t.vertical = {
		top: "top",
		middle: "center",
		bottom: "bottom"
	}[e.valign] || "center", e.wrap && (t.wrapText = 1), e.shrink && (t.shrinkToFit = 1), Number.isFinite(e.indent) && e.indent > 0 && (t.indent = Math.min(250, Math.floor(e.indent))), Number.isFinite(e.rot) && e.rot >= -90 && e.rot <= 90 && e.rot !== 0 && (t.textRotation = e.rot < 0 ? 90 - Math.round(e.rot) : Math.round(e.rot)), F("alignment", t);
}
function G(r, i = null, s = null, l = null, g = null, _ = null, y = null, b = null, x = []) {
	let S = u(i), C = (e, t) => a(a(r, e)[0], t), w = C("fonts", "font"), T = C("fills", "fill"), E = C("borders", "border");
	i ? w[0] = ae(i, s, g) : w[0] &&= w[0].replace(/<scheme\b[^>]*\/>/g, "");
	let D = a(w[0], "color")[0] || "", O = C("cellXfs", "xf"), k = C("numFmts", "numFmt"), A = [], j = [], M = [...O];
	l && O[0] && (O[0] = O[0].replace(/<alignment\b[^>]*?(?:\/>|>[\s\S]*?<\/alignment>)/g, "").replace(/\sapplyAlignment="[^"]*"/g, "").replace("<xf", "<xf applyAlignment=\"1\"").replace(/\/>$|<\/xf>$/, (e) => `${e === "/>" ? ">" : ""}${W({ valign: l })}</xf>`));
	let N = /* @__PURE__ */ new Map(), P = (e, t) => {
		let n = N.get(e);
		return n || (n = new Map(e.map((e, t) => [e, t])), N.set(e, n)), n.has(t) || (n.set(t, e.length), e.push(t)), n.get(t);
	}, I = /* @__PURE__ */ new Map(), L = y ? t(y) : null, z = L && _ && f(_.fill) !== f(L.xml) ? t({
		key: `${crypto.randomUUID()}:normal`,
		xml: _.fill,
		palette: s
	}) : null, B = (e) => {
		let n = t(e), r = z && n.key === L.key ? z : n, i = I.get(r.key);
		if (i) {
			if (i.fill !== r && JSON.stringify(i.fill) !== JSON.stringify(r)) throw Error("Conflicting native fill resources");
			return i.index;
		}
		let a = T.length;
		return T.push(o(r, s)), I.set(r.key, {
			fill: r,
			index: a
		}), a;
	}, G = y ? B(y) : null, K = 0, q = e(x).filter((e) => e.builtin !== "normal"), J = _ || G != null ? 1 : Math.max(1, C("cellStyleXfs", "xf").length), oe = new Map(q.map((e, t) => [e.name.toLowerCase(), J + t])), Y = new Map(k.map((e) => [re(c(e, "formatCode")), Number(c(e, "numFmtId"))])), se = Math.max(163, ...Y.values()) + 1, X = (e) => {
		let t = v(e);
		return Z(t);
	}, Z = (e, t = !1) => !t && (!e || e === "General") ? 0 : (Y.has(e) || (Y.set(e, se++), k.push(F("numFmt", {
		numFmtId: Y.get(e),
		formatCode: p(e)
	}))), Y.get(e)), Q = (e = {}) => P(A, F("dxf", {}, V(e, !0, "", s, g) + (Object.hasOwn(e, "bg") ? H(e, !0, s) : "") + U(e, !0))), $ = /* @__PURE__ */ new Map();
	return {
		differential: Q,
		numberFormatCode: Z,
		differentialXml: (e) => P(A, e),
		pivotStyle(e) {
			let t = `PuterPivotStyle${j.length + 1}`;
			return j.push(e.replace(/\sname="[^"]*"/, ` name="${t}"`)), t;
		},
		cell(e = {}, n = null) {
			b && (e = {
				...b.style,
				...e
			});
			let r = e.nativeFill && ee(e.nativeFill, e.bg) ? t(e.nativeFill) : null, i = JSON.stringify([{
				...e,
				nativeFill: r?.key || null
			}, n]);
			if ($.has(i)) return $.get(i);
			let a = n == null ? X(e) : Number(c(M[n], "numFmtId") || 0), o = P(O, F("xf", {
				numFmtId: a,
				fontId: P(w, V({
					...S,
					...e
				}, !1, D, s, g)),
				fillId: r ? B(r) : P(T, H(e, !1, s)),
				borderId: P(E, U(e)),
				xfId: typeof e.cellStyle == "string" && oe.get(e.cellStyle.toLowerCase()) || 0,
				applyFont: 1,
				applyFill: 1,
				applyBorder: 1,
				applyAlignment: 1,
				applyNumberFormat: 1,
				applyProtection: e.locked === !1 || e.formulaHidden ? 1 : null
			}, W(e) + (e.locked === !1 || e.formulaHidden ? F("protection", {
				locked: e.locked === !1 ? 0 : null,
				hidden: e.formulaHidden ? 1 : null
			}) : "")));
			return $.set(i, o), o;
		},
		tableStyle(e, t) {
			let n = "", r = 0;
			for (let e of ne) {
				let i = t[e];
				i && (n += F("tableStyleElement", {
					type: e,
					dxfId: Q(i),
					size: /Stripe$/.test(e) ? i.stripeSize || 1 : null
				}), r++);
			}
			j.push(F("tableStyle", {
				name: e,
				pivot: 0,
				table: 1,
				count: r
			}, n));
		},
		xml() {
			let e = r;
			if (b) {
				let e = b, t = e.style.nativeFill;
				O[0] = d(e, {
					fontId: P(w, e.font),
					fillId: t ? B(t) : h(e.fill) ? 0 : P(T, e.fill),
					borderId: P(E, e.border),
					numFmtId: typeof e.numberFormat == "number" ? e.numberFormat : Z(e.numberFormat, !0)
				}, l);
			}
			if (_) {
				K = G ?? (h(_.fill) ? 0 : P(T, _.fill));
				let t = m(_, {
					fillId: K,
					borderId: P(E, _.border),
					numFmtId: typeof _.numberFormat == "number" ? _.numberFormat : Z(_.numberFormat, !0)
				});
				e = e.replace(/<cellStyleXfs\b[^>]*(?:\/>|>[\s\S]*?<\/cellStyleXfs>)/, () => R("cellStyleXfs", [t]));
			} else if (G != null) {
				K = G;
				let t = F("xf", {
					numFmtId: 0,
					fontId: 0,
					fillId: G,
					borderId: 0
				});
				e = e.replace(/<cellStyleXfs\b[^>]*(?:\/>|>[\s\S]*?<\/cellStyleXfs>)/, () => R("cellStyleXfs", [t]));
			}
			if (q.length) {
				let t = q.map((e) => {
					let t = te(e), n = e.parts, r = (e) => +!!e;
					return F("xf", {
						numFmtId: X(t),
						fontId: P(w, V({
							...S,
							...t
						}, !1, D, s, g)),
						fillId: P(T, H(t, !1, s)),
						borderId: P(E, U(t)),
						applyNumberFormat: r(n.number),
						applyFont: r(n.font),
						applyFill: r(n.fill),
						applyBorder: r(n.border),
						applyAlignment: r(n.alignment),
						applyProtection: r(n.protection)
					}, (n.alignment ? W(t) : "") + (n.protection ? F("protection", {
						locked: t.locked === !1 ? 0 : 1,
						hidden: +!!t.formulaHidden
					}) : ""));
				});
				e = e.replace(/<cellStyleXfs\b[^>]*(?:\/>|>[\s\S]*?<\/cellStyleXfs>)/, (e) => R("cellStyleXfs", [...a(e, "xf").slice(0, J), ...t]));
				let n = q.map((e, t) => F("cellStyle", {
					name: e.name,
					xfId: J + t
				}));
				e = e.replace(/<cellStyles\b[^>]*(?:\/>|>[\s\S]*?<\/cellStyles>)/, (e) => R("cellStyles", [...a(e, "cellStyle").filter((e) => !q.some((t) => c(e, "name")?.toLowerCase() === t.name.toLowerCase())), ...n]));
			}
			for (let [t, n] of [
				["fonts", w],
				["fills", T],
				["borders", E],
				["cellXfs", O],
				["dxfs", A],
				["tableStyles", j]
			]) e = e.replace(RegExp(`<${t}\\b[^>]*(?:/>|>[\\s\\S]*?</${t}>)`), () => R(t, n));
			let t = R("numFmts", k);
			return e = /<numFmts\b/.test(e) ? e.replace(/<numFmts\b[^>]*(?:\/>|>[\s\S]*?<\/numFmts>)/, () => t) : e.replace("<fonts", () => `${t}<fonts`), e;
		},
		fillBaseline() {
			let e = new Map([...I].map(([e, t]) => [t.index, e]));
			return {
				normalIndex: K,
				records: T.map((t, r) => (t = n(t), {
					xml: t,
					key: e.get(r) || null,
					palette: ie(t, s)
				}))
			};
		}
	};
}
//#endregion
export { P as a, j as c, M as d, k as f, F as i, T as l, B as n, D as o, N as p, z as r, O as s, G as t, A as u };
