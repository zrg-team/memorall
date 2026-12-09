import { n as e } from "./rolldown-runtime-B0aSnxlc.js";
import { a as t, c as n, d as r, f as i, h as a, i as o, l as s, m as c, n as l, o as u, p as d, s as f, t as p, u as m } from "./lib-O85MwK8A.js";
import { t as h } from "./ccount-rkJAbhw5.js";
//#region node_modules/mdast-util-to-string/lib/index.js
var g = {};
function _(e, t) {
	let n = t || g;
	return v(e, typeof n.includeImageAlt != "boolean" || n.includeImageAlt, typeof n.includeHtml != "boolean" || n.includeHtml);
}
function v(e, t, n) {
	if (b(e)) {
		if ("value" in e) return e.type === "html" && !n ? "" : e.value;
		if (t && "alt" in e && e.alt) return e.alt;
		if ("children" in e) return y(e.children, t, n);
	}
	return Array.isArray(e) ? y(e, t, n) : "";
}
function y(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) r[i] = v(e[i], t, n);
	return r.join("");
}
function b(e) {
	return !!(e && typeof e == "object");
}
//#endregion
//#region node_modules/decode-named-character-reference/index.dom.js
var x = document.createElement("i");
function S(e) {
	let t = "&" + e + ";";
	x.innerHTML = t;
	let n = x.textContent;
	return n.charCodeAt(n.length - 1) === 59 && e !== "semi" ? !1 : n !== t && n;
}
//#endregion
//#region node_modules/micromark-util-chunked/index.js
function C(e, t, n, r) {
	let i = e.length, a = 0, o;
	if (t = t < 0 ? -t > i ? 0 : i + t : t > i ? i : t, n = n > 0 ? n : 0, r.length < 1e4) o = Array.from(r), o.unshift(t, n), e.splice(...o);
	else for (n && e.splice(t, n); a < r.length;) o = r.slice(a, a + 1e4), o.unshift(t, 0), e.splice(...o), a += 1e4, t += 1e4;
}
function w(e, t) {
	return e.length > 0 ? (C(e, e.length, 0, t), e) : t;
}
//#endregion
//#region node_modules/micromark-util-combine-extensions/index.js
var T = {}.hasOwnProperty;
function E(e) {
	let t = {}, n = -1;
	for (; ++n < e.length;) D(t, e[n]);
	return t;
}
function D(e, t) {
	let n;
	for (n in t) {
		let r = (T.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n], a;
		if (i) for (a in i) {
			T.call(r, a) || (r[a] = []);
			let e = i[a];
			O(r[a], Array.isArray(e) ? e : e ? [e] : []);
		}
	}
}
function O(e, t) {
	let n = -1, r = [];
	for (; ++n < t.length;) (t[n].add === "after" ? e : r).push(t[n]);
	C(e, 0, 0, r);
}
//#endregion
//#region node_modules/micromark-util-decode-numeric-character-reference/index.js
function k(e, t) {
	let n = Number.parseInt(e, t);
	return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) == 65535 || (n & 65535) == 65534 || n > 1114111 ? "�" : String.fromCodePoint(n);
}
//#endregion
//#region node_modules/micromark-util-normalize-identifier/index.js
function A(e) {
	return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
//#endregion
//#region node_modules/micromark-factory-space/index.js
function j(e, t, n, r) {
	let i = r ? r - 1 : Infinity, a = 0;
	return o;
	function o(r) {
		return d(r) ? (e.enter(n), s(r)) : t(r);
	}
	function s(r) {
		return d(r) && a++ < i ? (e.consume(r), s) : (e.exit(n), t(r));
	}
}
//#endregion
//#region node_modules/micromark/lib/initialize/content.js
var M = { tokenize: N };
function N(e) {
	let t = e.attempt(this.parser.constructs.contentInitial, i, a), n;
	return t;
	function i(n) {
		if (n === null) {
			e.consume(n);
			return;
		}
		return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), j(e, t, "linePrefix");
	}
	function a(t) {
		return e.enter("paragraph"), o(t);
	}
	function o(t) {
		let r = e.enter("chunkText", {
			contentType: "text",
			previous: n
		});
		return n && (n.next = r), n = r, s(t);
	}
	function s(t) {
		if (t === null) {
			e.exit("chunkText"), e.exit("paragraph"), e.consume(t);
			return;
		}
		return r(t) ? (e.consume(t), e.exit("chunkText"), o) : (e.consume(t), s);
	}
}
//#endregion
//#region node_modules/micromark/lib/initialize/document.js
var P = { tokenize: I }, F = { tokenize: ee };
function I(e) {
	let t = this, n = [], i = 0, a, o, s;
	return c;
	function c(r) {
		if (i < n.length) {
			let a = n[i];
			return t.containerState = a[1], e.attempt(a[0].continuation, l, u)(r);
		}
		return u(r);
	}
	function l(e) {
		if (i++, t.containerState._closeFlow) {
			t.containerState._closeFlow = void 0, a && y();
			let n = t.events.length, r = n, o;
			for (; r--;) if (t.events[r][0] === "exit" && t.events[r][1].type === "chunkFlow") {
				o = t.events[r][1].end;
				break;
			}
			v(i);
			let s = n;
			for (; s < t.events.length;) t.events[s][1].end = { ...o }, s++;
			return C(t.events, r + 1, 0, t.events.slice(n)), t.events.length = s, u(e);
		}
		return c(e);
	}
	function u(r) {
		if (i === n.length) {
			if (!a) return p(r);
			if (a.currentConstruct && a.currentConstruct.concrete) return h(r);
			t.interrupt = !!(a.currentConstruct && !a._gfmTableDynamicInterruptHack);
		}
		return t.containerState = {}, e.check(F, d, f)(r);
	}
	function d(e) {
		return a && y(), v(i), p(e);
	}
	function f(e) {
		return t.parser.lazy[t.now().line] = i !== n.length, s = t.now().offset, h(e);
	}
	function p(n) {
		return t.containerState = {}, e.attempt(F, m, h)(n);
	}
	function m(e) {
		return i++, n.push([t.currentConstruct, t.containerState]), p(e);
	}
	function h(n) {
		if (n === null) {
			a && y(), v(0), e.consume(n);
			return;
		}
		return a ||= t.parser.flow(t.now()), e.enter("chunkFlow", {
			_tokenizer: a,
			contentType: "flow",
			previous: o
		}), g(n);
	}
	function g(n) {
		if (n === null) {
			_(e.exit("chunkFlow"), !0), v(0), e.consume(n);
			return;
		}
		return r(n) ? (e.consume(n), _(e.exit("chunkFlow")), i = 0, t.interrupt = void 0, c) : (e.consume(n), g);
	}
	function _(e, n) {
		let r = t.sliceStream(e);
		if (n && r.push(null), e.previous = o, o && (o.next = e), o = e, a.defineSkip(e.start), a.write(r), t.parser.lazy[e.start.line]) {
			let e = a.events.length;
			for (; e--;) if (a.events[e][1].start.offset < s && (!a.events[e][1].end || a.events[e][1].end.offset > s)) return;
			let n = t.events.length, r = n, o, c;
			for (; r--;) if (t.events[r][0] === "exit" && t.events[r][1].type === "chunkFlow") {
				if (o) {
					c = t.events[r][1].end;
					break;
				}
				o = !0;
			}
			for (v(i), e = n; e < t.events.length;) t.events[e][1].end = { ...c }, e++;
			C(t.events, r + 1, 0, t.events.slice(n)), t.events.length = e;
		}
	}
	function v(r) {
		let i = n.length;
		for (; i-- > r;) {
			let r = n[i];
			t.containerState = r[1], r[0].exit.call(t, e);
		}
		n.length = r;
	}
	function y() {
		a.write([null]), o = void 0, a = void 0, t.containerState._closeFlow = void 0;
	}
}
function ee(e, t, n) {
	return j(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
//#endregion
//#region node_modules/micromark-util-classify-character/index.js
function L(e) {
	if (e === null || i(e) || a(e)) return 1;
	if (c(e)) return 2;
}
//#endregion
//#region node_modules/micromark-util-resolve-all/index.js
function R(e, t, n) {
	let r = [], i = -1;
	for (; ++i < e.length;) {
		let a = e[i].resolveAll;
		a && !r.includes(a) && (t = a(t, n), r.push(a));
	}
	return t;
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/attention.js
var z = {
	name: "attention",
	resolveAll: B,
	tokenize: V
};
function B(e, t) {
	let n = -1, r, i, a, o, s, c, l, u;
	for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "attentionSequence" && e[n][1]._close) {
		for (r = n; r--;) if (e[r][0] === "exit" && e[r][1].type === "attentionSequence" && e[r][1]._open && t.sliceSerialize(e[r][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
			if ((e[r][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[r][1].end.offset - e[r][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3)) continue;
			c = e[r][1].end.offset - e[r][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1;
			let d = { ...e[r][1].end }, f = { ...e[n][1].start };
			H(d, -c), H(f, c), o = {
				type: c > 1 ? "strongSequence" : "emphasisSequence",
				start: d,
				end: { ...e[r][1].end }
			}, s = {
				type: c > 1 ? "strongSequence" : "emphasisSequence",
				start: { ...e[n][1].start },
				end: f
			}, a = {
				type: c > 1 ? "strongText" : "emphasisText",
				start: { ...e[r][1].end },
				end: { ...e[n][1].start }
			}, i = {
				type: c > 1 ? "strong" : "emphasis",
				start: { ...o.start },
				end: { ...s.end }
			}, e[r][1].end = { ...o.start }, e[n][1].start = { ...s.end }, l = [], e[r][1].end.offset - e[r][1].start.offset && (l = w(l, [[
				"enter",
				e[r][1],
				t
			], [
				"exit",
				e[r][1],
				t
			]])), l = w(l, [
				[
					"enter",
					i,
					t
				],
				[
					"enter",
					o,
					t
				],
				[
					"exit",
					o,
					t
				],
				[
					"enter",
					a,
					t
				]
			]), l = w(l, R(t.parser.constructs.insideSpan.null, e.slice(r + 1, n), t)), l = w(l, [
				[
					"exit",
					a,
					t
				],
				[
					"enter",
					s,
					t
				],
				[
					"exit",
					s,
					t
				],
				[
					"exit",
					i,
					t
				]
			]), e[n][1].end.offset - e[n][1].start.offset ? (u = 2, l = w(l, [[
				"enter",
				e[n][1],
				t
			], [
				"exit",
				e[n][1],
				t
			]])) : u = 0, C(e, r - 1, n - r + 3, l), n = r + l.length - u - 2;
			break;
		}
	}
	for (n = -1; ++n < e.length;) e[n][1].type === "attentionSequence" && (e[n][1].type = "data");
	return e;
}
function V(e, t) {
	let n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = L(r), a;
	return o;
	function o(t) {
		return a = t, e.enter("attentionSequence"), s(t);
	}
	function s(o) {
		if (o === a) return e.consume(o), s;
		let c = e.exit("attentionSequence"), l = L(o), u = !l || l === 2 && i || n.includes(o), d = !i || i === 2 && l || n.includes(r);
		return c._open = !!(a === 42 ? u : u && (i || !d)), c._close = !!(a === 42 ? d : d && (l || !u)), t(o);
	}
}
function H(e, t) {
	e.column += t, e.offset += t, e._bufferIndex += t;
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/autolink.js
var te = {
	name: "autolink",
	tokenize: ne
};
function ne(e, n, r) {
	let i = 0;
	return a;
	function a(t) {
		return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(t), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), s;
	}
	function s(t) {
		return o(t) ? (e.consume(t), c) : t === 64 ? r(t) : p(t);
	}
	function c(e) {
		return e === 43 || e === 45 || e === 46 || t(e) ? (i = 1, l(e)) : p(e);
	}
	function l(n) {
		return n === 58 ? (e.consume(n), i = 0, d) : (n === 43 || n === 45 || n === 46 || t(n)) && i++ < 32 ? (e.consume(n), l) : (i = 0, p(n));
	}
	function d(t) {
		return t === 62 ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(t), e.exit("autolinkMarker"), e.exit("autolink"), n) : t === null || t === 32 || t === 60 || f(t) ? r(t) : (e.consume(t), d);
	}
	function p(t) {
		return t === 64 ? (e.consume(t), m) : u(t) ? (e.consume(t), p) : r(t);
	}
	function m(e) {
		return t(e) ? h(e) : r(e);
	}
	function h(t) {
		return t === 46 ? (e.consume(t), i = 0, m) : t === 62 ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(t), e.exit("autolinkMarker"), e.exit("autolink"), n) : g(t);
	}
	function g(n) {
		if ((n === 45 || t(n)) && i++ < 63) {
			let t = n === 45 ? g : h;
			return e.consume(n), t;
		}
		return r(n);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/blank-line.js
var U = {
	partial: !0,
	tokenize: re
};
function re(e, t, n) {
	return i;
	function i(t) {
		return d(t) ? j(e, a, "linePrefix")(t) : a(t);
	}
	function a(e) {
		return e === null || r(e) ? t(e) : n(e);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/block-quote.js
var ie = {
	continuation: { tokenize: oe },
	exit: se,
	name: "blockQuote",
	tokenize: ae
};
function ae(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		if (t === 62) {
			let n = r.containerState;
			return n.open ||= (e.enter("blockQuote", { _container: !0 }), !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(t), e.exit("blockQuoteMarker"), a;
		}
		return n(t);
	}
	function a(n) {
		return d(n) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(n), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(n));
	}
}
function oe(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return d(t) ? j(e, a, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : a(t);
	}
	function a(r) {
		return e.attempt(ie, t, n)(r);
	}
}
function se(e) {
	e.exit("blockQuote");
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/character-escape.js
var ce = {
	name: "characterEscape",
	tokenize: le
};
function le(e, t, n) {
	return r;
	function r(t) {
		return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(t), e.exit("escapeMarker"), i;
	}
	function i(r) {
		return m(r) ? (e.enter("characterEscapeValue"), e.consume(r), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(r);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/character-reference.js
var ue = {
	name: "characterReference",
	tokenize: de
};
function de(e, r, i) {
	let a = this, o = 0, c, l;
	return u;
	function u(t) {
		return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(t), e.exit("characterReferenceMarker"), d;
	}
	function d(n) {
		return n === 35 ? (e.enter("characterReferenceMarkerNumeric"), e.consume(n), e.exit("characterReferenceMarkerNumeric"), f) : (e.enter("characterReferenceValue"), c = 31, l = t, p(n));
	}
	function f(t) {
		return t === 88 || t === 120 ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(t), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), c = 6, l = s, p) : (e.enter("characterReferenceValue"), c = 7, l = n, p(t));
	}
	function p(n) {
		if (n === 59 && o) {
			let o = e.exit("characterReferenceValue");
			return l === t && !S(a.sliceSerialize(o)) ? i(n) : (e.enter("characterReferenceMarker"), e.consume(n), e.exit("characterReferenceMarker"), e.exit("characterReference"), r);
		}
		return l(n) && o++ < c ? (e.consume(n), p) : i(n);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/code-fenced.js
var fe = {
	partial: !0,
	tokenize: me
}, W = {
	concrete: !0,
	name: "codeFenced",
	tokenize: pe
};
function pe(e, t, n) {
	let i = this, a = {
		partial: !0,
		tokenize: C
	}, o = 0, s = 0, c;
	return l;
	function l(e) {
		return u(e);
	}
	function u(t) {
		let n = i.events[i.events.length - 1];
		return o = n && n[1].type === "linePrefix" ? n[2].sliceSerialize(n[1], !0).length : 0, c = t, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"), f(t);
	}
	function f(t) {
		return t === c ? (s++, e.consume(t), f) : s < 3 ? n(t) : (e.exit("codeFencedFenceSequence"), d(t) ? j(e, p, "whitespace")(t) : p(t));
	}
	function p(n) {
		return n === null || r(n) ? (e.exit("codeFencedFence"), i.interrupt ? t(n) : e.check(fe, _, S)(n)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", { contentType: "string" }), m(n));
	}
	function m(t) {
		return t === null || r(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), p(t)) : d(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), j(e, h, "whitespace")(t)) : t === 96 && t === c ? n(t) : (e.consume(t), m);
	}
	function h(t) {
		return t === null || r(t) ? p(t) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", { contentType: "string" }), g(t));
	}
	function g(t) {
		return t === null || r(t) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), p(t)) : t === 96 && t === c ? n(t) : (e.consume(t), g);
	}
	function _(t) {
		return e.attempt(a, S, v)(t);
	}
	function v(t) {
		return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), y;
	}
	function y(t) {
		return o > 0 && d(t) ? j(e, b, "linePrefix", o + 1)(t) : b(t);
	}
	function b(t) {
		return t === null || r(t) ? e.check(fe, _, S)(t) : (e.enter("codeFlowValue"), x(t));
	}
	function x(t) {
		return t === null || r(t) ? (e.exit("codeFlowValue"), b(t)) : (e.consume(t), x);
	}
	function S(n) {
		return e.exit("codeFenced"), t(n);
	}
	function C(e, t, n) {
		let a = 0;
		return o;
		function o(t) {
			return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), l;
		}
		function l(t) {
			return e.enter("codeFencedFence"), d(t) ? j(e, u, "linePrefix", i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : u(t);
		}
		function u(t) {
			return t === c ? (e.enter("codeFencedFenceSequence"), f(t)) : n(t);
		}
		function f(t) {
			return t === c ? (a++, e.consume(t), f) : a >= s ? (e.exit("codeFencedFenceSequence"), d(t) ? j(e, p, "whitespace")(t) : p(t)) : n(t);
		}
		function p(i) {
			return i === null || r(i) ? (e.exit("codeFencedFence"), t(i)) : n(i);
		}
	}
}
function me(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return t === null ? n(t) : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a);
	}
	function a(e) {
		return r.parser.lazy[r.now().line] ? n(e) : t(e);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/code-indented.js
var G = {
	name: "codeIndented",
	tokenize: ge
}, he = {
	partial: !0,
	tokenize: _e
};
function ge(e, t, n) {
	let i = this;
	return a;
	function a(t) {
		return e.enter("codeIndented"), j(e, o, "linePrefix", 5)(t);
	}
	function o(e) {
		let t = i.events[i.events.length - 1];
		return t && t[1].type === "linePrefix" && t[2].sliceSerialize(t[1], !0).length >= 4 ? s(e) : n(e);
	}
	function s(t) {
		return t === null ? l(t) : r(t) ? e.attempt(he, s, l)(t) : (e.enter("codeFlowValue"), c(t));
	}
	function c(t) {
		return t === null || r(t) ? (e.exit("codeFlowValue"), s(t)) : (e.consume(t), c);
	}
	function l(n) {
		return e.exit("codeIndented"), t(n);
	}
}
function _e(e, t, n) {
	let i = this;
	return a;
	function a(t) {
		return i.parser.lazy[i.now().line] ? n(t) : r(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a) : j(e, o, "linePrefix", 5)(t);
	}
	function o(e) {
		let o = i.events[i.events.length - 1];
		return o && o[1].type === "linePrefix" && o[2].sliceSerialize(o[1], !0).length >= 4 ? t(e) : r(e) ? a(e) : n(e);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/code-text.js
var ve = {
	name: "codeText",
	previous: be,
	resolve: ye,
	tokenize: xe
};
function ye(e) {
	let t = e.length - 4, n = 3, r, i;
	if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
		for (r = n; ++r < t;) if (e[r][1].type === "codeTextData") {
			e[n][1].type = "codeTextPadding", e[t][1].type = "codeTextPadding", n += 2, t -= 2;
			break;
		}
	}
	for (r = n - 1, t++; ++r <= t;) i === void 0 ? r !== t && e[r][1].type !== "lineEnding" && (i = r) : (r === t || e[r][1].type === "lineEnding") && (e[i][1].type = "codeTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
	return e;
}
function be(e) {
	return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function xe(e, t, n) {
	let i = 0, a, o;
	return s;
	function s(t) {
		return e.enter("codeText"), e.enter("codeTextSequence"), c(t);
	}
	function c(t) {
		return t === 96 ? (e.consume(t), i++, c) : (e.exit("codeTextSequence"), l(t));
	}
	function l(t) {
		return t === null ? n(t) : t === 32 ? (e.enter("space"), e.consume(t), e.exit("space"), l) : t === 96 ? (o = e.enter("codeTextSequence"), a = 0, d(t)) : r(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), l) : (e.enter("codeTextData"), u(t));
	}
	function u(t) {
		return t === null || t === 32 || t === 96 || r(t) ? (e.exit("codeTextData"), l(t)) : (e.consume(t), u);
	}
	function d(n) {
		return n === 96 ? (e.consume(n), a++, d) : a === i ? (e.exit("codeTextSequence"), e.exit("codeText"), t(n)) : (o.type = "codeTextData", u(n));
	}
}
//#endregion
//#region node_modules/micromark-util-subtokenize/lib/splice-buffer.js
var Se = class {
	constructor(e) {
		this.left = e ? [...e] : [], this.right = [];
	}
	get(e) {
		if (e < 0 || e >= this.left.length + this.right.length) throw RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
		return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1];
	}
	get length() {
		return this.left.length + this.right.length;
	}
	shift() {
		return this.setCursor(0), this.right.pop();
	}
	slice(e, t) {
		let n = t ?? Infinity;
		return n < this.left.length ? this.left.slice(e, n) : e > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse());
	}
	splice(e, t, n) {
		let r = t || 0;
		this.setCursor(Math.trunc(e));
		let i = this.right.splice(this.right.length - r, Infinity);
		return n && K(this.left, n), i.reverse();
	}
	pop() {
		return this.setCursor(Infinity), this.left.pop();
	}
	push(e) {
		this.setCursor(Infinity), this.left.push(e);
	}
	pushMany(e) {
		this.setCursor(Infinity), K(this.left, e);
	}
	unshift(e) {
		this.setCursor(0), this.right.push(e);
	}
	unshiftMany(e) {
		this.setCursor(0), K(this.right, e.reverse());
	}
	setCursor(e) {
		if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) {
			if (e < this.left.length) {
				let t = this.left.splice(e, Infinity);
				K(this.right, t.reverse());
			} else {
				let t = this.right.splice(this.left.length + this.right.length - e, Infinity);
				K(this.left, t.reverse());
			}
		}
	}
};
function K(e, t) {
	let n = 0;
	if (t.length < 1e4) e.push(...t);
	else for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4;
}
//#endregion
//#region node_modules/micromark-util-subtokenize/index.js
function Ce(e) {
	let t = {}, n = -1, r, i, a, o, s, c, l, u = new Se(e);
	for (; ++n < u.length;) {
		for (; n in t;) n = t[n];
		if (r = u.get(n), n && r[1].type === "chunkFlow" && u.get(n - 1)[1].type === "listItemPrefix" && (c = r[1]._tokenizer.events, a = 0, a < c.length && c[a][1].type === "lineEndingBlank" && (a += 2), a < c.length && c[a][1].type === "content")) for (; ++a < c.length && c[a][1].type !== "content";) c[a][1].type === "chunkText" && (c[a][1]._isInFirstContentOfListItem = !0, a++);
		if (r[0] === "enter") r[1].contentType && (Object.assign(t, we(u, n)), n = t[n], l = !0);
		else if (r[1]._container) {
			for (a = n, i = void 0; a--;) if (o = u.get(a), o[1].type === "lineEnding" || o[1].type === "lineEndingBlank") o[0] === "enter" && (i && (u.get(i)[1].type = "lineEndingBlank"), o[1].type = "lineEnding", i = a);
			else if (o[1].type !== "linePrefix" && o[1].type !== "listItemIndent") break;
			i && (r[1].end = { ...u.get(i)[1].start }, s = u.slice(i, n), s.unshift(r), u.splice(i, n - i + 1, s));
		}
	}
	return C(e, 0, Infinity, u.slice(0)), !l;
}
function we(e, t) {
	let n = e.get(t)[1], r = e.get(t)[2], i = t - 1, a = [], o = n._tokenizer;
	o || (o = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (o._contentTypeTextTrailing = !0));
	let s = o.events, c = [], l = {}, u, d, f = -1, p = n, m = 0, h = 0, g = [h];
	for (; p;) {
		for (; e.get(++i)[1] !== p;);
		a.push(i), p._tokenizer || (u = r.sliceStream(p), p.next || u.push(null), d && o.defineSkip(p.start), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = !0), o.write(u), p._isInFirstContentOfListItem && (o._gfmTasklistFirstContentOfListItem = void 0)), d = p, p = p.next;
	}
	for (p = n; ++f < s.length;) s[f][0] === "exit" && s[f - 1][0] === "enter" && s[f][1].type === s[f - 1][1].type && s[f][1].start.line !== s[f][1].end.line && (h = f + 1, g.push(h), p._tokenizer = void 0, p.previous = void 0, p = p.next);
	for (o.events = [], p ? (p._tokenizer = void 0, p.previous = void 0) : g.pop(), f = g.length; f--;) {
		let t = s.slice(g[f], g[f + 1]), n = a.pop();
		c.push([n, n + t.length - 1]), e.splice(n, 2, t);
	}
	for (c.reverse(), f = -1; ++f < c.length;) l[m + c[f][0]] = m + c[f][1], m += c[f][1] - c[f][0] - 1;
	return l;
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/content.js
var Te = {
	resolve: De,
	tokenize: Oe
}, Ee = {
	partial: !0,
	tokenize: ke
};
function De(e) {
	return Ce(e), e;
}
function Oe(e, t) {
	let n;
	return i;
	function i(t) {
		return e.enter("content"), n = e.enter("chunkContent", { contentType: "content" }), a(t);
	}
	function a(t) {
		return t === null ? o(t) : r(t) ? e.check(Ee, s, o)(t) : (e.consume(t), a);
	}
	function o(n) {
		return e.exit("chunkContent"), e.exit("content"), t(n);
	}
	function s(t) {
		return e.consume(t), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
			contentType: "content",
			previous: n
		}), n = n.next, a;
	}
}
function ke(e, t, n) {
	let i = this;
	return a;
	function a(t) {
		return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), j(e, o, "linePrefix");
	}
	function o(a) {
		if (a === null || r(a)) return n(a);
		let o = i.events[i.events.length - 1];
		return !i.parser.constructs.disable.null.includes("codeIndented") && o && o[1].type === "linePrefix" && o[2].sliceSerialize(o[1], !0).length >= 4 ? t(a) : e.interrupt(i.parser.constructs.flow, n, t)(a);
	}
}
//#endregion
//#region node_modules/micromark-factory-destination/index.js
function Ae(e, t, n, a, o, s, c, l, u) {
	let d = u || Infinity, p = 0;
	return m;
	function m(t) {
		return t === 60 ? (e.enter(a), e.enter(o), e.enter(s), e.consume(t), e.exit(s), h) : t === null || t === 32 || t === 41 || f(t) ? n(t) : (e.enter(a), e.enter(c), e.enter(l), e.enter("chunkString", { contentType: "string" }), v(t));
	}
	function h(n) {
		return n === 62 ? (e.enter(s), e.consume(n), e.exit(s), e.exit(o), e.exit(a), t) : (e.enter(l), e.enter("chunkString", { contentType: "string" }), g(n));
	}
	function g(t) {
		return t === 62 ? (e.exit("chunkString"), e.exit(l), h(t)) : t === null || t === 60 || r(t) ? n(t) : (e.consume(t), t === 92 ? _ : g);
	}
	function _(t) {
		return t === 60 || t === 62 || t === 92 ? (e.consume(t), g) : g(t);
	}
	function v(r) {
		return !p && (r === null || r === 41 || i(r)) ? (e.exit("chunkString"), e.exit(l), e.exit(c), e.exit(a), t(r)) : p < d && r === 40 ? (e.consume(r), p++, v) : r === 41 ? (e.consume(r), p--, v) : r === null || r === 32 || r === 40 || f(r) ? n(r) : (e.consume(r), r === 92 ? y : v);
	}
	function y(t) {
		return t === 40 || t === 41 || t === 92 ? (e.consume(t), v) : v(t);
	}
}
//#endregion
//#region node_modules/micromark-factory-label/index.js
function je(e, t, n, i, a, o) {
	let s = this, c = 0, l;
	return u;
	function u(t) {
		return e.enter(i), e.enter(a), e.consume(t), e.exit(a), e.enter(o), f;
	}
	function f(u) {
		return c > 999 || u === null || u === 91 || u === 93 && !l || 
		/* c8 ignore next 3 */
		u === 94 && !c && "_hiddenFootnoteSupport" in s.parser.constructs ? n(u) : u === 93 ? (e.exit(o), e.enter(a), e.consume(u), e.exit(a), e.exit(i), t) : r(u) ? (e.enter("lineEnding"), e.consume(u), e.exit("lineEnding"), f) : (e.enter("chunkString", { contentType: "string" }), p(u));
	}
	function p(t) {
		return t === null || t === 91 || t === 93 || r(t) || c++ > 999 ? (e.exit("chunkString"), f(t)) : (e.consume(t), l ||= !d(t), t === 92 ? m : p);
	}
	function m(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), c++, p) : p(t);
	}
}
//#endregion
//#region node_modules/micromark-factory-title/index.js
function Me(e, t, n, i, a, o) {
	let s;
	return c;
	function c(t) {
		return t === 34 || t === 39 || t === 40 ? (e.enter(i), e.enter(a), e.consume(t), e.exit(a), s = t === 40 ? 41 : t, l) : n(t);
	}
	function l(n) {
		return n === s ? (e.enter(a), e.consume(n), e.exit(a), e.exit(i), t) : (e.enter(o), u(n));
	}
	function u(t) {
		return t === s ? (e.exit(o), l(s)) : t === null ? n(t) : r(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), j(e, u, "linePrefix")) : (e.enter("chunkString", { contentType: "string" }), d(t));
	}
	function d(t) {
		return t === s || t === null || r(t) ? (e.exit("chunkString"), u(t)) : (e.consume(t), t === 92 ? f : d);
	}
	function f(t) {
		return t === s || t === 92 ? (e.consume(t), d) : d(t);
	}
}
//#endregion
//#region node_modules/micromark-factory-whitespace/index.js
function q(e, t) {
	let n;
	return i;
	function i(a) {
		return r(a) ? (e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), n = !0, i) : d(a) ? j(e, i, n ? "linePrefix" : "lineSuffix")(a) : t(a);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/definition.js
var Ne = {
	name: "definition",
	tokenize: Fe
}, Pe = {
	partial: !0,
	tokenize: Ie
};
function Fe(e, t, n) {
	let a = this, o;
	return s;
	function s(t) {
		return e.enter("definition"), c(t);
	}
	function c(t) {
		return je.call(a, e, l, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(t);
	}
	function l(t) {
		return o = A(a.sliceSerialize(a.events[a.events.length - 1][1]).slice(1, -1)), t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), u) : n(t);
	}
	function u(t) {
		return i(t) ? q(e, f)(t) : f(t);
	}
	function f(t) {
		return Ae(e, p, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(t);
	}
	function p(t) {
		return e.attempt(Pe, m, m)(t);
	}
	function m(t) {
		return d(t) ? j(e, h, "whitespace")(t) : h(t);
	}
	function h(i) {
		return i === null || r(i) ? (e.exit("definition"), a.parser.defined.push(o), t(i)) : n(i);
	}
}
function Ie(e, t, n) {
	return a;
	function a(t) {
		return i(t) ? q(e, o)(t) : n(t);
	}
	function o(t) {
		return Me(e, s, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(t);
	}
	function s(t) {
		return d(t) ? j(e, c, "whitespace")(t) : c(t);
	}
	function c(e) {
		return e === null || r(e) ? t(e) : n(e);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/hard-break-escape.js
var Le = {
	name: "hardBreakEscape",
	tokenize: Re
};
function Re(e, t, n) {
	return i;
	function i(t) {
		return e.enter("hardBreakEscape"), e.consume(t), a;
	}
	function a(i) {
		return r(i) ? (e.exit("hardBreakEscape"), t(i)) : n(i);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/heading-atx.js
var ze = {
	name: "headingAtx",
	resolve: Be,
	tokenize: Ve
};
function Be(e, t) {
	let n = e.length - 2, r = 3, i, a;
	return e[r][1].type === "whitespace" && (r += 2), n - 2 > r && e[n][1].type === "whitespace" && (n -= 2), e[n][1].type === "atxHeadingSequence" && (r === n - 1 || n - 4 > r && e[n - 2][1].type === "whitespace") && (n -= r + 1 === n ? 2 : 4), n > r && (i = {
		type: "atxHeadingText",
		start: e[r][1].start,
		end: e[n][1].end
	}, a = {
		type: "chunkText",
		start: e[r][1].start,
		end: e[n][1].end,
		contentType: "text"
	}, C(e, r, n - r + 1, [
		[
			"enter",
			i,
			t
		],
		[
			"enter",
			a,
			t
		],
		[
			"exit",
			a,
			t
		],
		[
			"exit",
			i,
			t
		]
	])), e;
}
function Ve(e, t, n) {
	let a = 0;
	return o;
	function o(t) {
		return e.enter("atxHeading"), s(t);
	}
	function s(t) {
		return e.enter("atxHeadingSequence"), c(t);
	}
	function c(t) {
		return t === 35 && a++ < 6 ? (e.consume(t), c) : t === null || i(t) ? (e.exit("atxHeadingSequence"), l(t)) : n(t);
	}
	function l(n) {
		return n === 35 ? (e.enter("atxHeadingSequence"), u(n)) : n === null || r(n) ? (e.exit("atxHeading"), t(n)) : d(n) ? j(e, l, "whitespace")(n) : (e.enter("atxHeadingText"), f(n));
	}
	function u(t) {
		return t === 35 ? (e.consume(t), u) : (e.exit("atxHeadingSequence"), l(t));
	}
	function f(t) {
		return t === null || t === 35 || i(t) ? (e.exit("atxHeadingText"), l(t)) : (e.consume(t), f);
	}
}
//#endregion
//#region node_modules/micromark-util-html-tag-name/index.js
var He = /* @__PURE__ */ "address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul".split("."), Ue = [
	"pre",
	"script",
	"style",
	"textarea"
], We = {
	concrete: !0,
	name: "htmlFlow",
	resolveTo: qe,
	tokenize: Je
}, Ge = {
	partial: !0,
	tokenize: Xe
}, Ke = {
	partial: !0,
	tokenize: Ye
};
function qe(e) {
	let t = e.length;
	for (; t-- && (e[t][0] !== "enter" || e[t][1].type !== "htmlFlow"););
	return t > 1 && e[t - 2][1].type === "linePrefix" && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e;
}
function Je(e, n, a) {
	let s = this, c, l, u, f, p;
	return m;
	function m(e) {
		return h(e);
	}
	function h(t) {
		return e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(t), g;
	}
	function g(t) {
		return t === 33 ? (e.consume(t), _) : t === 47 ? (e.consume(t), l = !0, b) : t === 63 ? (e.consume(t), c = 3, s.interrupt ? n : B) : o(t) ? (e.consume(t), u = String.fromCharCode(t), x) : a(t);
	}
	function _(t) {
		return t === 45 ? (e.consume(t), c = 2, v) : t === 91 ? (e.consume(t), c = 5, f = 0, y) : o(t) ? (e.consume(t), c = 4, s.interrupt ? n : B) : a(t);
	}
	function v(t) {
		return t === 45 ? (e.consume(t), s.interrupt ? n : B) : a(t);
	}
	function y(t) {
		return t === "CDATA[".charCodeAt(f++) ? (e.consume(t), f === 6 ? s.interrupt ? n : N : y) : a(t);
	}
	function b(t) {
		return o(t) ? (e.consume(t), u = String.fromCharCode(t), x) : a(t);
	}
	function x(r) {
		if (r === null || r === 47 || r === 62 || i(r)) {
			let t = r === 47, i = u.toLowerCase();
			return !t && !l && Ue.includes(i) ? (c = 1, s.interrupt ? n(r) : N(r)) : He.includes(u.toLowerCase()) ? (c = 6, t ? (e.consume(r), S) : s.interrupt ? n(r) : N(r)) : (c = 7, s.interrupt && !s.parser.lazy[s.now().line] ? a(r) : l ? C(r) : w(r));
		}
		return r === 45 || t(r) ? (e.consume(r), u += String.fromCharCode(r), x) : a(r);
	}
	function S(t) {
		return t === 62 ? (e.consume(t), s.interrupt ? n : N) : a(t);
	}
	function C(t) {
		return d(t) ? (e.consume(t), C) : j(t);
	}
	function w(t) {
		return t === 47 ? (e.consume(t), j) : t === 58 || t === 95 || o(t) ? (e.consume(t), T) : d(t) ? (e.consume(t), w) : j(t);
	}
	function T(n) {
		return n === 45 || n === 46 || n === 58 || n === 95 || t(n) ? (e.consume(n), T) : E(n);
	}
	function E(t) {
		return t === 61 ? (e.consume(t), D) : d(t) ? (e.consume(t), E) : w(t);
	}
	function D(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? a(t) : t === 34 || t === 39 ? (e.consume(t), p = t, O) : d(t) ? (e.consume(t), D) : k(t);
	}
	function O(t) {
		return t === p ? (e.consume(t), p = null, A) : t === null || r(t) ? a(t) : (e.consume(t), O);
	}
	function k(t) {
		return t === null || t === 34 || t === 39 || t === 47 || t === 60 || t === 61 || t === 62 || t === 96 || i(t) ? E(t) : (e.consume(t), k);
	}
	function A(e) {
		return e === 47 || e === 62 || d(e) ? w(e) : a(e);
	}
	function j(t) {
		return t === 62 ? (e.consume(t), M) : a(t);
	}
	function M(t) {
		return t === null || r(t) ? N(t) : d(t) ? (e.consume(t), M) : a(t);
	}
	function N(t) {
		return t === 45 && c === 2 ? (e.consume(t), ee) : t === 60 && c === 1 ? (e.consume(t), L) : t === 62 && c === 4 ? (e.consume(t), V) : t === 63 && c === 3 ? (e.consume(t), B) : t === 93 && c === 5 ? (e.consume(t), z) : r(t) && (c === 6 || c === 7) ? (e.exit("htmlFlowData"), e.check(Ge, H, P)(t)) : t === null || r(t) ? (e.exit("htmlFlowData"), P(t)) : (e.consume(t), N);
	}
	function P(t) {
		return e.check(Ke, F, H)(t);
	}
	function F(t) {
		return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), I;
	}
	function I(t) {
		return t === null || r(t) ? P(t) : (e.enter("htmlFlowData"), N(t));
	}
	function ee(t) {
		return t === 45 ? (e.consume(t), B) : N(t);
	}
	function L(t) {
		return t === 47 ? (e.consume(t), u = "", R) : N(t);
	}
	function R(t) {
		if (t === 62) {
			let n = u.toLowerCase();
			return Ue.includes(n) ? (e.consume(t), V) : N(t);
		}
		return o(t) && u.length < 8 ? (e.consume(t), u += String.fromCharCode(t), R) : N(t);
	}
	function z(t) {
		return t === 93 ? (e.consume(t), B) : N(t);
	}
	function B(t) {
		return t === 62 ? (e.consume(t), V) : t === 45 && c === 2 ? (e.consume(t), B) : N(t);
	}
	function V(t) {
		return t === null || r(t) ? (e.exit("htmlFlowData"), H(t)) : (e.consume(t), V);
	}
	function H(t) {
		return e.exit("htmlFlow"), n(t);
	}
}
function Ye(e, t, n) {
	let i = this;
	return a;
	function a(t) {
		return r(t) ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), o) : n(t);
	}
	function o(e) {
		return i.parser.lazy[i.now().line] ? n(e) : t(e);
	}
}
function Xe(e, t, n) {
	return r;
	function r(r) {
		return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(U, t, n);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/html-text.js
var Ze = {
	name: "htmlText",
	tokenize: Qe
};
function Qe(e, n, a) {
	let s = this, c, l, u;
	return f;
	function f(t) {
		return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), p;
	}
	function p(t) {
		return t === 33 ? (e.consume(t), m) : t === 47 ? (e.consume(t), E) : t === 63 ? (e.consume(t), w) : o(t) ? (e.consume(t), k) : a(t);
	}
	function m(t) {
		return t === 45 ? (e.consume(t), h) : t === 91 ? (e.consume(t), l = 0, y) : o(t) ? (e.consume(t), C) : a(t);
	}
	function h(t) {
		return t === 45 ? (e.consume(t), v) : a(t);
	}
	function g(t) {
		return t === null ? a(t) : t === 45 ? (e.consume(t), _) : r(t) ? (u = g, R(t)) : (e.consume(t), g);
	}
	function _(t) {
		return t === 45 ? (e.consume(t), v) : g(t);
	}
	function v(e) {
		return e === 62 ? L(e) : e === 45 ? _(e) : g(e);
	}
	function y(t) {
		return t === "CDATA[".charCodeAt(l++) ? (e.consume(t), l === 6 ? b : y) : a(t);
	}
	function b(t) {
		return t === null ? a(t) : t === 93 ? (e.consume(t), x) : r(t) ? (u = b, R(t)) : (e.consume(t), b);
	}
	function x(t) {
		return t === 93 ? (e.consume(t), S) : b(t);
	}
	function S(t) {
		return t === 62 ? L(t) : t === 93 ? (e.consume(t), S) : b(t);
	}
	function C(t) {
		return t === null || t === 62 ? L(t) : r(t) ? (u = C, R(t)) : (e.consume(t), C);
	}
	function w(t) {
		return t === null ? a(t) : t === 63 ? (e.consume(t), T) : r(t) ? (u = w, R(t)) : (e.consume(t), w);
	}
	function T(e) {
		return e === 62 ? L(e) : w(e);
	}
	function E(t) {
		return o(t) ? (e.consume(t), D) : a(t);
	}
	function D(n) {
		return n === 45 || t(n) ? (e.consume(n), D) : O(n);
	}
	function O(t) {
		return r(t) ? (u = O, R(t)) : d(t) ? (e.consume(t), O) : L(t);
	}
	function k(n) {
		return n === 45 || t(n) ? (e.consume(n), k) : n === 47 || n === 62 || i(n) ? A(n) : a(n);
	}
	function A(t) {
		return t === 47 ? (e.consume(t), L) : t === 58 || t === 95 || o(t) ? (e.consume(t), M) : r(t) ? (u = A, R(t)) : d(t) ? (e.consume(t), A) : L(t);
	}
	function M(n) {
		return n === 45 || n === 46 || n === 58 || n === 95 || t(n) ? (e.consume(n), M) : N(n);
	}
	function N(t) {
		return t === 61 ? (e.consume(t), P) : r(t) ? (u = N, R(t)) : d(t) ? (e.consume(t), N) : A(t);
	}
	function P(t) {
		return t === null || t === 60 || t === 61 || t === 62 || t === 96 ? a(t) : t === 34 || t === 39 ? (e.consume(t), c = t, F) : r(t) ? (u = P, R(t)) : d(t) ? (e.consume(t), P) : (e.consume(t), I);
	}
	function F(t) {
		return t === c ? (e.consume(t), c = void 0, ee) : t === null ? a(t) : r(t) ? (u = F, R(t)) : (e.consume(t), F);
	}
	function I(t) {
		return t === null || t === 34 || t === 39 || t === 60 || t === 61 || t === 96 ? a(t) : t === 47 || t === 62 || i(t) ? A(t) : (e.consume(t), I);
	}
	function ee(e) {
		return e === 47 || e === 62 || i(e) ? A(e) : a(e);
	}
	function L(t) {
		return t === 62 ? (e.consume(t), e.exit("htmlTextData"), e.exit("htmlText"), n) : a(t);
	}
	function R(t) {
		return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), z;
	}
	function z(t) {
		return d(t) ? j(e, B, "linePrefix", s.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : B(t);
	}
	function B(t) {
		return e.enter("htmlTextData"), u(t);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/label-end.js
var $e = {
	name: "labelEnd",
	resolveAll: rt,
	resolveTo: it,
	tokenize: at
}, et = { tokenize: ot }, tt = { tokenize: st }, nt = { tokenize: ct };
function rt(e) {
	let t = -1, n = [];
	for (; ++t < e.length;) {
		let r = e[t][1];
		if (n.push(e[t]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
			let e = r.type === "labelImage" ? 4 : 2;
			r.type = "data", t += e;
		}
	}
	return e.length !== n.length && C(e, 0, e.length, n), e;
}
function it(e, t) {
	let n = e.length, r = 0, i, a, o, s;
	for (; n--;) if (i = e[n][1], a) {
		if (i.type === "link" || i.type === "labelLink" && i._inactive) break;
		e[n][0] === "enter" && i.type === "labelLink" && (i._inactive = !0);
	} else if (o) {
		if (e[n][0] === "enter" && (i.type === "labelImage" || i.type === "labelLink") && !i._balanced && (a = n, i.type !== "labelLink")) {
			r = 2;
			break;
		}
	} else i.type === "labelEnd" && (o = n);
	let c = {
		type: e[a][1].type === "labelLink" ? "link" : "image",
		start: { ...e[a][1].start },
		end: { ...e[e.length - 1][1].end }
	}, l = {
		type: "label",
		start: { ...e[a][1].start },
		end: { ...e[o][1].end }
	}, u = {
		type: "labelText",
		start: { ...e[a + r + 2][1].end },
		end: { ...e[o - 2][1].start }
	};
	return s = [[
		"enter",
		c,
		t
	], [
		"enter",
		l,
		t
	]], s = w(s, e.slice(a + 1, a + r + 3)), s = w(s, [[
		"enter",
		u,
		t
	]]), s = w(s, R(t.parser.constructs.insideSpan.null, e.slice(a + r + 4, o - 3), t)), s = w(s, [
		[
			"exit",
			u,
			t
		],
		e[o - 2],
		e[o - 1],
		[
			"exit",
			l,
			t
		]
	]), s = w(s, e.slice(o + 1)), s = w(s, [[
		"exit",
		c,
		t
	]]), C(e, a, e.length, s), e;
}
function at(e, t, n) {
	let r = this, i = r.events.length, a, o;
	for (; i--;) if ((r.events[i][1].type === "labelImage" || r.events[i][1].type === "labelLink") && !r.events[i][1]._balanced) {
		a = r.events[i][1];
		break;
	}
	return s;
	function s(t) {
		return a ? a._inactive ? d(t) : (o = r.parser.defined.includes(A(r.sliceSerialize({
			start: a.end,
			end: r.now()
		}))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelEnd"), c) : n(t);
	}
	function c(t) {
		return t === 40 ? e.attempt(et, u, o ? u : d)(t) : t === 91 ? e.attempt(tt, u, o ? l : d)(t) : o ? u(t) : d(t);
	}
	function l(t) {
		return e.attempt(nt, u, d)(t);
	}
	function u(e) {
		return t(e);
	}
	function d(e) {
		return a._balanced = !0, n(e);
	}
}
function ot(e, t, n) {
	return r;
	function r(t) {
		return e.enter("resource"), e.enter("resourceMarker"), e.consume(t), e.exit("resourceMarker"), a;
	}
	function a(t) {
		return i(t) ? q(e, o)(t) : o(t);
	}
	function o(t) {
		return t === 41 ? d(t) : Ae(e, s, c, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(t);
	}
	function s(t) {
		return i(t) ? q(e, l)(t) : d(t);
	}
	function c(e) {
		return n(e);
	}
	function l(t) {
		return t === 34 || t === 39 || t === 40 ? Me(e, u, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t) : d(t);
	}
	function u(t) {
		return i(t) ? q(e, d)(t) : d(t);
	}
	function d(r) {
		return r === 41 ? (e.enter("resourceMarker"), e.consume(r), e.exit("resourceMarker"), e.exit("resource"), t) : n(r);
	}
}
function st(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return je.call(r, e, a, o, "reference", "referenceMarker", "referenceString")(t);
	}
	function a(e) {
		return r.parser.defined.includes(A(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(e) : n(e);
	}
	function o(e) {
		return n(e);
	}
}
function ct(e, t, n) {
	return r;
	function r(t) {
		return e.enter("reference"), e.enter("referenceMarker"), e.consume(t), e.exit("referenceMarker"), i;
	}
	function i(r) {
		return r === 93 ? (e.enter("referenceMarker"), e.consume(r), e.exit("referenceMarker"), e.exit("reference"), t) : n(r);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/label-start-image.js
var lt = {
	name: "labelStartImage",
	resolveAll: $e.resolveAll,
	tokenize: ut
};
function ut(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(t), e.exit("labelImageMarker"), a;
	}
	function a(t) {
		return t === 91 ? (e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelImage"), o) : n(t);
	}
	function o(e) {
		/* c8 ignore next 3 */
		return e === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/label-start-link.js
var dt = {
	name: "labelStartLink",
	resolveAll: $e.resolveAll,
	tokenize: ft
};
function ft(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return e.enter("labelLink"), e.enter("labelMarker"), e.consume(t), e.exit("labelMarker"), e.exit("labelLink"), a;
	}
	function a(e) {
		/* c8 ignore next 3 */
		return e === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/line-ending.js
var pt = {
	name: "lineEnding",
	tokenize: mt
};
function mt(e, t) {
	return n;
	function n(n) {
		return e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), j(e, t, "linePrefix");
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/thematic-break.js
var ht = {
	name: "thematicBreak",
	tokenize: gt
};
function gt(e, t, n) {
	let i = 0, a;
	return o;
	function o(t) {
		return e.enter("thematicBreak"), s(t);
	}
	function s(e) {
		return a = e, c(e);
	}
	function c(o) {
		return o === a ? (e.enter("thematicBreakSequence"), l(o)) : i >= 3 && (o === null || r(o)) ? (e.exit("thematicBreak"), t(o)) : n(o);
	}
	function l(t) {
		return t === a ? (e.consume(t), i++, l) : (e.exit("thematicBreakSequence"), d(t) ? j(e, c, "whitespace")(t) : c(t));
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/list.js
var J = {
	continuation: { tokenize: bt },
	exit: St,
	name: "list",
	tokenize: yt
}, _t = {
	partial: !0,
	tokenize: Ct
}, vt = {
	partial: !0,
	tokenize: xt
};
function yt(e, t, r) {
	let i = this, a = i.events[i.events.length - 1], o = a && a[1].type === "linePrefix" ? a[2].sliceSerialize(a[1], !0).length : 0, s = 0;
	return c;
	function c(t) {
		let a = i.containerState.type || (t === 42 || t === 43 || t === 45 ? "listUnordered" : "listOrdered");
		if (a === "listUnordered" ? !i.containerState.marker || t === i.containerState.marker : n(t)) {
			if (i.containerState.type || (i.containerState.type = a, e.enter(a, { _container: !0 })), a === "listUnordered") return e.enter("listItemPrefix"), t === 42 || t === 45 ? e.check(ht, r, u)(t) : u(t);
			if (!i.interrupt || t === 49) return e.enter("listItemPrefix"), e.enter("listItemValue"), l(t);
		}
		return r(t);
	}
	function l(t) {
		return n(t) && ++s < 10 ? (e.consume(t), l) : (!i.interrupt || s < 2) && (i.containerState.marker ? t === i.containerState.marker : t === 41 || t === 46) ? (e.exit("listItemValue"), u(t)) : r(t);
	}
	function u(t) {
		return e.enter("listItemMarker"), e.consume(t), e.exit("listItemMarker"), i.containerState.marker = i.containerState.marker || t, e.check(U, i.interrupt ? r : f, e.attempt(_t, m, p));
	}
	function f(e) {
		return i.containerState.initialBlankLine = !0, o++, m(e);
	}
	function p(t) {
		return d(t) ? (e.enter("listItemPrefixWhitespace"), e.consume(t), e.exit("listItemPrefixWhitespace"), m) : r(t);
	}
	function m(n) {
		return i.containerState.size = o + i.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(n);
	}
}
function bt(e, t, n) {
	let r = this;
	return r.containerState._closeFlow = void 0, e.check(U, i, a);
	function i(n) {
		return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, j(e, t, "listItemIndent", r.containerState.size + 1)(n);
	}
	function a(n) {
		return r.containerState.furtherBlankLines || !d(n) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, o(n)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(vt, t, o)(n));
	}
	function o(i) {
		return r.containerState._closeFlow = !0, r.interrupt = void 0, j(e, e.attempt(J, t, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(i);
	}
}
function xt(e, t, n) {
	let r = this;
	return j(e, i, "listItemIndent", r.containerState.size + 1);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return i && i[1].type === "listItemIndent" && i[2].sliceSerialize(i[1], !0).length === r.containerState.size ? t(e) : n(e);
	}
}
function St(e) {
	e.exit(this.containerState.type);
}
function Ct(e, t, n) {
	let r = this;
	return j(e, i, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return !d(e) && i && i[1].type === "listItemPrefixWhitespace" ? t(e) : n(e);
	}
}
//#endregion
//#region node_modules/micromark-core-commonmark/lib/setext-underline.js
var wt = {
	name: "setextUnderline",
	resolveTo: Tt,
	tokenize: Et
};
function Tt(e, t) {
	let n = e.length, r, i, a;
	for (; n--;) if (e[n][0] === "enter") {
		if (e[n][1].type === "content") {
			r = n;
			break;
		}
		e[n][1].type === "paragraph" && (i = n);
	} else e[n][1].type === "content" && e.splice(n, 1), !a && e[n][1].type === "definition" && (a = n);
	let o = {
		type: "setextHeading",
		start: { ...e[r][1].start },
		end: { ...e[e.length - 1][1].end }
	};
	return e[i][1].type = "setextHeadingText", a ? (e.splice(i, 0, [
		"enter",
		o,
		t
	]), e.splice(a + 1, 0, [
		"exit",
		e[r][1],
		t
	]), e[r][1].end = { ...e[a][1].end }) : e[r][1] = o, e.push([
		"exit",
		o,
		t
	]), e;
}
function Et(e, t, n) {
	let i = this, a;
	return o;
	function o(t) {
		let r = i.events.length, o;
		for (; r--;) if (i.events[r][1].type !== "lineEnding" && i.events[r][1].type !== "linePrefix" && i.events[r][1].type !== "content") {
			o = i.events[r][1].type === "paragraph";
			break;
		}
		return !i.parser.lazy[i.now().line] && (i.interrupt || o) ? (e.enter("setextHeadingLine"), a = t, s(t)) : n(t);
	}
	function s(t) {
		return e.enter("setextHeadingLineSequence"), c(t);
	}
	function c(t) {
		return t === a ? (e.consume(t), c) : (e.exit("setextHeadingLineSequence"), d(t) ? j(e, l, "lineSuffix")(t) : l(t));
	}
	function l(i) {
		return i === null || r(i) ? (e.exit("setextHeadingLine"), t(i)) : n(i);
	}
}
//#endregion
//#region node_modules/micromark/lib/initialize/flow.js
var Dt = { tokenize: Ot };
function Ot(e) {
	let t = this, n = e.attempt(U, r, e.attempt(this.parser.constructs.flowInitial, i, j(e, e.attempt(this.parser.constructs.flow, i, e.attempt(Te, i)), "linePrefix")));
	return n;
	function r(r) {
		if (r === null) {
			e.consume(r);
			return;
		}
		return e.enter("lineEndingBlank"), e.consume(r), e.exit("lineEndingBlank"), t.currentConstruct = void 0, n;
	}
	function i(r) {
		if (r === null) {
			e.consume(r);
			return;
		}
		return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), t.currentConstruct = void 0, n;
	}
}
//#endregion
//#region node_modules/micromark/lib/initialize/text.js
var kt = { resolveAll: Nt() }, At = Mt("string"), jt = Mt("text");
function Mt(e) {
	return {
		resolveAll: Nt(e === "text" ? Pt : void 0),
		tokenize: t
	};
	function t(t) {
		let n = this, r = this.parser.constructs[e], i = t.attempt(r, a, o);
		return a;
		function a(e) {
			return c(e) ? i(e) : o(e);
		}
		function o(e) {
			if (e === null) {
				t.consume(e);
				return;
			}
			return t.enter("data"), t.consume(e), s;
		}
		function s(e) {
			return c(e) ? (t.exit("data"), i(e)) : (t.consume(e), s);
		}
		function c(e) {
			if (e === null) return !0;
			let t = r[e], i = -1;
			if (t) for (; ++i < t.length;) {
				let e = t[i];
				if (!e.previous || e.previous.call(n, n.previous)) return !0;
			}
			return !1;
		}
	}
}
function Nt(e) {
	return t;
	function t(t, n) {
		let r = -1, i;
		for (; ++r <= t.length;) i === void 0 ? t[r] && t[r][1].type === "data" && (i = r, r++) : (!t[r] || t[r][1].type !== "data") && (r !== i + 2 && (t[i][1].end = t[r - 1][1].end, t.splice(i + 2, r - i - 2), r = i + 2), i = void 0);
		return e ? e(t, n) : t;
	}
}
function Pt(e, t) {
	let n = 0;
	for (; ++n <= e.length;) if ((n === e.length || e[n][1].type === "lineEnding") && e[n - 1][1].type === "data") {
		let r = e[n - 1][1], i = t.sliceStream(r), a = i.length, o = -1, s = 0, c;
		for (; a--;) {
			let e = i[a];
			if (typeof e == "string") {
				for (o = e.length; e.charCodeAt(o - 1) === 32;) s++, o--;
				if (o) break;
				o = -1;
			} else if (e === -2) c = !0, s++;
			else if (e !== -1) {
				a++;
				break;
			}
		}
		if (t._contentTypeTextTrailing && n === e.length && (s = 0), s) {
			let i = {
				type: n === e.length || c || s < 2 ? "lineSuffix" : "hardBreakTrailing",
				start: {
					_bufferIndex: a ? o : r.start._bufferIndex + o,
					_index: r.start._index + a,
					line: r.end.line,
					column: r.end.column - s,
					offset: r.end.offset - s
				},
				end: { ...r.end }
			};
			r.end = { ...i.start }, r.start.offset === r.end.offset ? Object.assign(r, i) : (e.splice(n, 0, [
				"enter",
				i,
				t
			], [
				"exit",
				i,
				t
			]), n += 2);
		}
		n++;
	}
	return e;
}
//#endregion
//#region node_modules/micromark/lib/constructs.js
var Ft = /* @__PURE__ */ e({
	attentionMarkers: () => Ut,
	contentInitial: () => Lt,
	disable: () => Wt,
	document: () => It,
	flow: () => zt,
	flowInitial: () => Rt,
	insideSpan: () => Ht,
	string: () => Bt,
	text: () => Vt
}), It = {
	42: J,
	43: J,
	45: J,
	48: J,
	49: J,
	50: J,
	51: J,
	52: J,
	53: J,
	54: J,
	55: J,
	56: J,
	57: J,
	62: ie
}, Lt = { 91: Ne }, Rt = {
	[-2]: G,
	[-1]: G,
	32: G
}, zt = {
	35: ze,
	42: ht,
	45: [wt, ht],
	60: We,
	61: wt,
	95: ht,
	96: W,
	126: W
}, Bt = {
	38: ue,
	92: ce
}, Vt = {
	[-5]: pt,
	[-4]: pt,
	[-3]: pt,
	33: lt,
	38: ue,
	42: z,
	60: [te, Ze],
	91: dt,
	92: [Le, ce],
	93: $e,
	95: z,
	96: ve
}, Ht = { null: [z, kt] }, Ut = { null: [42, 95] }, Wt = { null: [] };
//#endregion
//#region node_modules/micromark/lib/create-tokenizer.js
function Gt(e, t, n) {
	let i = {
		_bufferIndex: -1,
		_index: 0,
		line: n && n.line || 1,
		column: n && n.column || 1,
		offset: n && n.offset || 0
	}, a = {}, o = [], s = [], c = [], l = {
		attempt: E(S),
		check: E(T),
		consume: y,
		enter: b,
		exit: x,
		interrupt: E(T, { interrupt: !0 })
	}, u = {
		code: null,
		containerState: {},
		defineSkip: g,
		events: [],
		now: h,
		parser: e,
		previous: null,
		sliceSerialize: p,
		sliceStream: m,
		write: f
	}, d = t.tokenize.call(u, l);
	return t.resolveAll && o.push(t), u;
	function f(e) {
		return s = w(s, e), _(), s[s.length - 1] === null ? (D(t, 0), u.events = R(o, u.events, u), u.events) : [];
	}
	function p(e, t) {
		return qt(m(e), t);
	}
	function m(e) {
		return Kt(s, e);
	}
	function h() {
		let { _bufferIndex: e, _index: t, line: n, column: r, offset: a } = i;
		return {
			_bufferIndex: e,
			_index: t,
			line: n,
			column: r,
			offset: a
		};
	}
	function g(e) {
		a[e.line] = e.column, k();
	}
	function _() {
		let e;
		for (; i._index < s.length;) {
			let t = s[i._index];
			if (typeof t == "string") for (e = i._index, i._bufferIndex < 0 && (i._bufferIndex = 0); i._index === e && i._bufferIndex < t.length;) v(t.charCodeAt(i._bufferIndex));
			else v(t);
		}
	}
	function v(e) {
		d = d(e);
	}
	function y(e) {
		r(e) ? (i.line++, i.column = 1, i.offset += e === -3 ? 2 : 1, k()) : e !== -1 && (i.column++, i.offset++), i._bufferIndex < 0 ? i._index++ : (i._bufferIndex++, i._bufferIndex === s[i._index].length && (i._bufferIndex = -1, i._index++)), u.previous = e;
	}
	function b(e, t) {
		let n = t || {};
		return n.type = e, n.start = h(), u.events.push([
			"enter",
			n,
			u
		]), c.push(n), n;
	}
	function x(e) {
		let t = c.pop();
		return t.end = h(), u.events.push([
			"exit",
			t,
			u
		]), t;
	}
	function S(e, t) {
		D(e, t.from);
	}
	function T(e, t) {
		t.restore();
	}
	function E(e, t) {
		return n;
		function n(n, r, i) {
			let a, o, s, c;
			return Array.isArray(n) ? f(n) : "tokenize" in n ? f([n]) : d(n);
			function d(e) {
				return t;
				function t(t) {
					let n = t !== null && e[t], r = t !== null && e.null;
					return f([...Array.isArray(n) ? n : n ? [n] : [], ...Array.isArray(r) ? r : r ? [r] : []])(t);
				}
			}
			function f(e) {
				return a = e, o = 0, e.length === 0 ? i : p(e[o]);
			}
			function p(e) {
				return n;
				function n(n) {
					return c = O(), s = e, e.partial || (u.currentConstruct = e), e.name && u.parser.constructs.disable.null.includes(e.name) ? h(n) : e.tokenize.call(t ? Object.assign(Object.create(u), t) : u, l, m, h)(n);
				}
			}
			function m(t) {
				return e(s, c), r;
			}
			function h(e) {
				return c.restore(), ++o < a.length ? p(a[o]) : i;
			}
		}
	}
	function D(e, t) {
		e.resolveAll && !o.includes(e) && o.push(e), e.resolve && C(u.events, t, u.events.length - t, e.resolve(u.events.slice(t), u)), e.resolveTo && (u.events = e.resolveTo(u.events, u));
	}
	function O() {
		let e = h(), t = u.previous, n = u.currentConstruct, r = u.events.length, a = Array.from(c);
		return {
			from: r,
			restore: o
		};
		function o() {
			i = e, u.previous = t, u.currentConstruct = n, u.events.length = r, c = a, k();
		}
	}
	function k() {
		i.line in a && i.column < 2 && (i.column = a[i.line], i.offset += a[i.line] - 1);
	}
}
function Kt(e, t) {
	let n = t.start._index, r = t.start._bufferIndex, i = t.end._index, a = t.end._bufferIndex, o;
	if (n === i) o = [e[n].slice(r, a)];
	else {
		if (o = e.slice(n, i), r > -1) {
			let e = o[0];
			typeof e == "string" ? o[0] = e.slice(r) : o.shift();
		}
		a > 0 && o.push(e[i].slice(0, a));
	}
	return o;
}
function qt(e, t) {
	let n = -1, r = [], i;
	for (; ++n < e.length;) {
		let a = e[n], o;
		if (typeof a == "string") o = a;
		else switch (a) {
			case -5:
				o = "\r";
				break;
			case -4:
				o = "\n";
				break;
			case -3:
				o = "\r\n";
				break;
			case -2:
				o = t ? " " : "	";
				break;
			case -1:
				if (!t && i) continue;
				o = " ";
				break;
			default: o = String.fromCharCode(a);
		}
		i = a === -2, r.push(o);
	}
	return r.join("");
}
//#endregion
//#region node_modules/micromark/lib/parse.js
function Jt(e) {
	let t = {
		constructs: E([Ft, ...(e || {}).extensions || []]),
		content: n(M),
		defined: [],
		document: n(P),
		flow: n(Dt),
		lazy: {},
		string: n(At),
		text: n(jt)
	};
	return t;
	function n(e) {
		return n;
		function n(n) {
			return Gt(t, e, n);
		}
	}
}
//#endregion
//#region node_modules/micromark/lib/postprocess.js
function Yt(e) {
	for (; !Ce(e););
	return e;
}
//#endregion
//#region node_modules/micromark/lib/preprocess.js
var Xt = /[\0\t\n\r]/g;
function Zt() {
	let e = 1, t = "", n = !0, r;
	return i;
	function i(i, a, o) {
		let s = [], c, l, u, d, f;
		for (i = t + (typeof i == "string" ? i.toString() : new TextDecoder(a || void 0).decode(i)), u = 0, t = "", n &&= (i.charCodeAt(0) === 65279 && u++, void 0); u < i.length;) {
			if (Xt.lastIndex = u, c = Xt.exec(i), d = c && c.index !== void 0 ? c.index : i.length, f = i.charCodeAt(d), !c) {
				t = i.slice(u);
				break;
			}
			if (f === 10 && u === d && r) s.push(-3), r = void 0;
			else switch (r &&= (s.push(-5), void 0), u < d && (s.push(i.slice(u, d)), e += d - u), f) {
				case 0:
					s.push(65533), e++;
					break;
				case 9:
					for (l = Math.ceil(e / 4) * 4, s.push(-2); e++ < l;) s.push(-1);
					break;
				case 10:
					s.push(-4), e = 1;
					break;
				default: r = !0, e = 1;
			}
			u = d + 1;
		}
		return o && (r && s.push(-5), t && s.push(t), s.push(null)), s;
	}
}
//#endregion
//#region node_modules/micromark-util-decode-string/index.js
var Qt = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function $t(e) {
	return e.replace(Qt, en);
}
function en(e, t, n) {
	if (t) return t;
	if (n.charCodeAt(0) === 35) {
		let e = n.charCodeAt(1), t = e === 120 || e === 88;
		return k(n.slice(t ? 2 : 1), t ? 16 : 10);
	}
	return S(n) || e;
}
//#endregion
//#region node_modules/unist-util-stringify-position/lib/index.js
function tn(e) {
	return !e || typeof e != "object" ? "" : "position" in e || "type" in e ? rn(e.position) : "start" in e || "end" in e ? rn(e) : "line" in e || "column" in e ? nn(e) : "";
}
function nn(e) {
	return an(e && e.line) + ":" + an(e && e.column);
}
function rn(e) {
	return nn(e && e.start) + "-" + nn(e && e.end);
}
function an(e) {
	return e && typeof e == "number" ? e : 1;
}
//#endregion
//#region node_modules/mdast-util-from-markdown/lib/index.js
var on = {}.hasOwnProperty;
function sn(e, t, n) {
	return t && typeof t == "object" && (n = t, t = void 0), cn(n)(Yt(Jt(n).document().write(Zt()(e, t, !0))));
}
function cn(e) {
	let t = {
		transforms: [],
		canContainEols: [
			"emphasis",
			"fragment",
			"heading",
			"paragraph",
			"strong"
		],
		enter: {
			autolink: a(me),
			autolinkProtocol: D,
			autolinkEmail: D,
			atxHeading: a(de),
			blockQuote: a(oe),
			characterEscape: D,
			characterReference: D,
			codeFenced: a(se),
			codeFencedFenceInfo: o,
			codeFencedFenceMeta: o,
			codeIndented: a(se, o),
			codeText: a(ce, o),
			codeTextData: D,
			data: D,
			codeFlowValue: D,
			definition: a(le),
			definitionDestinationString: o,
			definitionLabelString: o,
			definitionTitleString: o,
			emphasis: a(ue),
			hardBreakEscape: a(fe),
			hardBreakTrailing: a(fe),
			htmlFlow: a(W, o),
			htmlFlowData: D,
			htmlText: a(W, o),
			htmlTextData: D,
			image: a(pe),
			label: o,
			link: a(me),
			listItem: a(he),
			listItemValue: f,
			listOrdered: a(G, d),
			listUnordered: a(G),
			paragraph: a(ge),
			reference: H,
			referenceString: o,
			resourceDestinationString: o,
			resourceTitleString: o,
			setextHeading: a(de),
			strong: a(_e),
			thematicBreak: a(ye)
		},
		exit: {
			atxHeading: c(),
			atxHeadingSequence: C,
			autolink: c(),
			autolinkEmail: ae,
			autolinkProtocol: ie,
			blockQuote: c(),
			characterEscapeValue: O,
			characterReferenceMarkerHexadecimal: ne,
			characterReferenceMarkerNumeric: ne,
			characterReferenceValue: U,
			characterReference: re,
			codeFenced: c(g),
			codeFencedFence: h,
			codeFencedFenceInfo: p,
			codeFencedFenceMeta: m,
			codeFlowValue: O,
			codeIndented: c(v),
			codeText: c(F),
			codeTextData: O,
			data: O,
			definition: c(),
			definitionDestinationString: x,
			definitionLabelString: y,
			definitionTitleString: b,
			emphasis: c(),
			hardBreakEscape: c(M),
			hardBreakTrailing: c(M),
			htmlFlow: c(N),
			htmlFlowData: O,
			htmlText: c(P),
			htmlTextData: O,
			image: c(ee),
			label: R,
			labelText: L,
			lineEnding: j,
			link: c(I),
			listItem: c(),
			listOrdered: c(),
			listUnordered: c(),
			paragraph: c(),
			referenceString: te,
			resourceDestinationString: z,
			resourceTitleString: B,
			resource: V,
			setextHeading: c(E),
			setextHeadingLineSequence: T,
			setextHeadingText: w,
			strong: c(),
			thematicBreak: c()
		}
	};
	ln(t, (e || {}).mdastExtensions || []);
	let n = {};
	return r;
	function r(e) {
		let r = {
			type: "root",
			children: []
		}, a = {
			stack: [r],
			tokenStack: [],
			config: t,
			enter: s,
			exit: l,
			buffer: o,
			resume: u,
			data: n
		}, c = [], d = -1;
		for (; ++d < e.length;) (e[d][1].type === "listOrdered" || e[d][1].type === "listUnordered") && (e[d][0] === "enter" ? c.push(d) : d = i(e, c.pop(), d));
		for (d = -1; ++d < e.length;) {
			let n = t[e[d][0]];
			on.call(n, e[d][1].type) && n[e[d][1].type].call(Object.assign({ sliceSerialize: e[d][2].sliceSerialize }, a), e[d][1]);
		}
		if (a.tokenStack.length > 0) {
			let e = a.tokenStack[a.tokenStack.length - 1];
			(e[1] || dn).call(a, void 0, e[0]);
		}
		for (r.position = {
			start: Y(e.length > 0 ? e[0][1].start : {
				line: 1,
				column: 1,
				offset: 0
			}),
			end: Y(e.length > 0 ? e[e.length - 2][1].end : {
				line: 1,
				column: 1,
				offset: 0
			})
		}, d = -1; ++d < t.transforms.length;) r = t.transforms[d](r) || r;
		return r;
	}
	function i(e, t, n) {
		let r = t - 1, i = -1, a = !1, o, s, c, l;
		for (; ++r <= n;) {
			let t = e[r];
			switch (t[1].type) {
				case "listUnordered":
				case "listOrdered":
				case "blockQuote":
					t[0] === "enter" ? i++ : i--, l = void 0;
					break;
				case "lineEndingBlank":
					t[0] === "enter" && (o && !l && !i && !c && (c = r), l = void 0);
					break;
				case "linePrefix":
				case "listItemValue":
				case "listItemMarker":
				case "listItemPrefix":
				case "listItemPrefixWhitespace": break;
				default: l = void 0;
			}
			if (!i && t[0] === "enter" && t[1].type === "listItemPrefix" || i === -1 && t[0] === "exit" && (t[1].type === "listUnordered" || t[1].type === "listOrdered")) {
				if (o) {
					let i = r;
					for (s = void 0; i--;) {
						let t = e[i];
						if (t[1].type === "lineEnding" || t[1].type === "lineEndingBlank") {
							if (t[0] === "exit") continue;
							s && (e[s][1].type = "lineEndingBlank", a = !0), t[1].type = "lineEnding", s = i;
						} else if (t[1].type !== "linePrefix" && t[1].type !== "blockQuotePrefix" && t[1].type !== "blockQuotePrefixWhitespace" && t[1].type !== "blockQuoteMarker" && t[1].type !== "listItemIndent") break;
					}
					c && (!s || c < s) && (o._spread = !0), o.end = Object.assign({}, s ? e[s][1].start : t[1].end), e.splice(s || r, 0, [
						"exit",
						o,
						t[2]
					]), r++, n++;
				}
				if (t[1].type === "listItemPrefix") {
					let i = {
						type: "listItem",
						_spread: !1,
						start: Object.assign({}, t[1].start),
						end: void 0
					};
					o = i, e.splice(r, 0, [
						"enter",
						i,
						t[2]
					]), r++, n++, c = void 0, l = !0;
				}
			}
		}
		return e[t][1]._spread = a, n;
	}
	function a(e, t) {
		return n;
		function n(n) {
			s.call(this, e(n), n), t && t.call(this, n);
		}
	}
	function o() {
		this.stack.push({
			type: "fragment",
			children: []
		});
	}
	function s(e, t, n) {
		this.stack[this.stack.length - 1].children.push(e), this.stack.push(e), this.tokenStack.push([t, n || void 0]), e.position = {
			start: Y(t.start),
			end: void 0
		};
	}
	function c(e) {
		return t;
		function t(t) {
			e && e.call(this, t), l.call(this, t);
		}
	}
	function l(e, t) {
		let n = this.stack.pop(), r = this.tokenStack.pop();
		if (r) r[0].type !== e.type && (t ? t.call(this, e, r[0]) : (r[1] || dn).call(this, e, r[0]));
		else throw Error("Cannot close `" + e.type + "` (" + tn({
			start: e.start,
			end: e.end
		}) + "): it’s not open");
		n.position.end = Y(e.end);
	}
	function u() {
		return _(this.stack.pop());
	}
	function d() {
		this.data.expectingFirstListItemValue = !0;
	}
	function f(e) {
		if (this.data.expectingFirstListItemValue) {
			let t = this.stack[this.stack.length - 2];
			t.start = Number.parseInt(this.sliceSerialize(e), 10), this.data.expectingFirstListItemValue = void 0;
		}
	}
	function p() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.lang = e;
	}
	function m() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.meta = e;
	}
	function h() {
		this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
	}
	function g() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
	}
	function v() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e.replace(/(\r?\n|\r)$/g, "");
	}
	function y(e) {
		let t = this.resume(), n = this.stack[this.stack.length - 1];
		n.label = t, n.identifier = A(this.sliceSerialize(e)).toLowerCase();
	}
	function b() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.title = e;
	}
	function x() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.url = e;
	}
	function C(e) {
		let t = this.stack[this.stack.length - 1];
		t.depth ||= this.sliceSerialize(e).length;
	}
	function w() {
		this.data.setextHeadingSlurpLineEnding = !0;
	}
	function T(e) {
		let t = this.stack[this.stack.length - 1];
		t.depth = this.sliceSerialize(e).codePointAt(0) === 61 ? 1 : 2;
	}
	function E() {
		this.data.setextHeadingSlurpLineEnding = void 0;
	}
	function D(e) {
		let t = this.stack[this.stack.length - 1].children, n = t[t.length - 1];
		(!n || n.type !== "text") && (n = ve(), n.position = {
			start: Y(e.start),
			end: void 0
		}, t.push(n)), this.stack.push(n);
	}
	function O(e) {
		let t = this.stack.pop();
		t.value += this.sliceSerialize(e), t.position.end = Y(e.end);
	}
	function j(e) {
		let n = this.stack[this.stack.length - 1];
		if (this.data.atHardBreak) {
			let t = n.children[n.children.length - 1];
			t.position.end = Y(e.end), this.data.atHardBreak = void 0;
			return;
		}
		!this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(n.type) && (D.call(this, e), O.call(this, e));
	}
	function M() {
		this.data.atHardBreak = !0;
	}
	function N() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e;
	}
	function P() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e;
	}
	function F() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.value = e;
	}
	function I() {
		let e = this.stack[this.stack.length - 1];
		if (this.data.inReference) {
			let t = this.data.referenceType || "shortcut";
			e.type += "Reference", e.referenceType = t, delete e.url, delete e.title;
		} else delete e.identifier, delete e.label;
		this.data.referenceType = void 0;
	}
	function ee() {
		let e = this.stack[this.stack.length - 1];
		if (this.data.inReference) {
			let t = this.data.referenceType || "shortcut";
			e.type += "Reference", e.referenceType = t, delete e.url, delete e.title;
		} else delete e.identifier, delete e.label;
		this.data.referenceType = void 0;
	}
	function L(e) {
		let t = this.sliceSerialize(e), n = this.stack[this.stack.length - 2];
		n.label = $t(t), n.identifier = A(t).toLowerCase();
	}
	function R() {
		let e = this.stack[this.stack.length - 1], t = this.resume(), n = this.stack[this.stack.length - 1];
		this.data.inReference = !0, n.type === "link" ? n.children = e.children : n.alt = t;
	}
	function z() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.url = e;
	}
	function B() {
		let e = this.resume(), t = this.stack[this.stack.length - 1];
		t.title = e;
	}
	function V() {
		this.data.inReference = void 0;
	}
	function H() {
		this.data.referenceType = "collapsed";
	}
	function te(e) {
		let t = this.resume(), n = this.stack[this.stack.length - 1];
		n.label = t, n.identifier = A(this.sliceSerialize(e)).toLowerCase(), this.data.referenceType = "full";
	}
	function ne(e) {
		this.data.characterReferenceType = e.type;
	}
	function U(e) {
		let t = this.sliceSerialize(e), n = this.data.characterReferenceType, r;
		n ? (r = k(t, n === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : r = S(t);
		let i = this.stack[this.stack.length - 1];
		i.value += r;
	}
	function re(e) {
		let t = this.stack.pop();
		t.position.end = Y(e.end);
	}
	function ie(e) {
		O.call(this, e);
		let t = this.stack[this.stack.length - 1];
		t.url = this.sliceSerialize(e);
	}
	function ae(e) {
		O.call(this, e);
		let t = this.stack[this.stack.length - 1];
		t.url = "mailto:" + this.sliceSerialize(e);
	}
	function oe() {
		return {
			type: "blockquote",
			children: []
		};
	}
	function se() {
		return {
			type: "code",
			lang: null,
			meta: null,
			value: ""
		};
	}
	function ce() {
		return {
			type: "inlineCode",
			value: ""
		};
	}
	function le() {
		return {
			type: "definition",
			identifier: "",
			label: null,
			title: null,
			url: ""
		};
	}
	function ue() {
		return {
			type: "emphasis",
			children: []
		};
	}
	function de() {
		return {
			type: "heading",
			depth: 0,
			children: []
		};
	}
	function fe() {
		return { type: "break" };
	}
	function W() {
		return {
			type: "html",
			value: ""
		};
	}
	function pe() {
		return {
			type: "image",
			title: null,
			url: "",
			alt: null
		};
	}
	function me() {
		return {
			type: "link",
			title: null,
			url: "",
			children: []
		};
	}
	function G(e) {
		return {
			type: "list",
			ordered: e.type === "listOrdered",
			start: null,
			spread: e._spread,
			children: []
		};
	}
	function he(e) {
		return {
			type: "listItem",
			spread: e._spread,
			checked: null,
			children: []
		};
	}
	function ge() {
		return {
			type: "paragraph",
			children: []
		};
	}
	function _e() {
		return {
			type: "strong",
			children: []
		};
	}
	function ve() {
		return {
			type: "text",
			value: ""
		};
	}
	function ye() {
		return { type: "thematicBreak" };
	}
}
function Y(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function ln(e, t) {
	let n = -1;
	for (; ++n < t.length;) {
		let r = t[n];
		Array.isArray(r) ? ln(e, r) : un(e, r);
	}
}
function un(e, t) {
	let n;
	for (n in t) if (on.call(t, n)) switch (n) {
		case "canContainEols": {
			let r = t[n];
			r && e[n].push(...r);
			break;
		}
		case "transforms": {
			let r = t[n];
			r && e[n].push(...r);
			break;
		}
		case "enter":
		case "exit": {
			let r = t[n];
			r && Object.assign(e[n], r);
			break;
		}
	}
}
function dn(e, t) {
	throw Error(e ? "Cannot close `" + e.type + "` (" + tn({
		start: e.start,
		end: e.end
	}) + "): a different token (`" + t.type + "`, " + tn({
		start: t.start,
		end: t.end
	}) + ") is open" : "Cannot close document, a token (`" + t.type + "`, " + tn({
		start: t.start,
		end: t.end
	}) + ") is still open");
}
//#endregion
//#region node_modules/escape-string-regexp/index.js
function fn(e) {
	if (typeof e != "string") throw TypeError("Expected a string");
	return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
//#endregion
//#region node_modules/mdast-util-find-and-replace/lib/index.js
function pn(e, t, n) {
	let r = l((n || {}).ignore || []), i = mn(t), a = -1;
	for (; ++a < i.length;) p(e, "text", o);
	function o(e, t) {
		let n = -1, i;
		for (; ++n < t.length;) {
			let e = t[n], a = i ? i.children : void 0;
			if (r(e, a ? a.indexOf(e) : void 0, i)) return;
			i = e;
		}
		if (i) return s(e, t);
	}
	function s(e, t) {
		let n = t[t.length - 1], r = i[a][0], o = i[a][1], s = 0, c = n.children.indexOf(e), l = !1, u = [];
		r.lastIndex = 0;
		let d = r.exec(e.value);
		for (; d;) {
			let n = d.index, i = {
				index: d.index,
				input: d.input,
				stack: [...t, e]
			}, a = o(...d, i);
			if (typeof a == "string" && (a = a.length > 0 ? {
				type: "text",
				value: a
			} : void 0), a === !1 ? r.lastIndex = n + 1 : (s !== n && u.push({
				type: "text",
				value: e.value.slice(s, n)
			}), Array.isArray(a) ? u.push(...a) : a && u.push(a), s = n + d[0].length, l = !0), !r.global) break;
			d = r.exec(e.value);
		}
		return l ? (s < e.value.length && u.push({
			type: "text",
			value: e.value.slice(s)
		}), n.children.splice(c, 1, ...u)) : u = [e], c + u.length;
	}
}
function mn(e) {
	let t = [];
	if (!Array.isArray(e)) throw TypeError("Expected find and replace tuple or list of tuples");
	let n = !e[0] || Array.isArray(e[0]) ? e : [e], r = -1;
	for (; ++r < n.length;) {
		let e = n[r];
		t.push([hn(e[0]), gn(e[1])]);
	}
	return t;
}
function hn(e) {
	return typeof e == "string" ? new RegExp(fn(e), "g") : e;
}
function gn(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
//#endregion
//#region node_modules/mdast-util-gfm-autolink-literal/lib/index.js
function _n() {
	return {
		transforms: [wn],
		enter: {
			literalAutolink: vn,
			literalAutolinkEmail: yn,
			literalAutolinkHttp: yn,
			literalAutolinkWww: yn
		},
		exit: {
			literalAutolink: Cn,
			literalAutolinkEmail: Sn,
			literalAutolinkHttp: bn,
			literalAutolinkWww: xn
		}
	};
}
function vn(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: []
	}, e);
}
function yn(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function bn(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function xn(e) {
	this.config.exit.data.call(this, e);
	let t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function Sn(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function Cn(e) {
	this.exit(e);
}
function wn(e) {
	pn(e, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, Tn], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, En]], { ignore: ["link", "linkReference"] });
}
function Tn(e, t, n, r, i) {
	let a = "";
	if (!kn(i) || (/^w/i.test(t) && (n = t + n, t = "", a = "http://"), !Dn(n))) return !1;
	let o = On(n + r);
	if (!o[0]) return !1;
	let s = {
		type: "link",
		title: null,
		url: a + t + o[0],
		children: [{
			type: "text",
			value: t + o[0]
		}]
	};
	return o[1] ? [s, {
		type: "text",
		value: o[1]
	}] : s;
}
function En(e, t, n, r) {
	return !kn(r, !0) || /[-\d_]$/.test(n) ? !1 : {
		type: "link",
		title: null,
		url: "mailto:" + t + "@" + n,
		children: [{
			type: "text",
			value: t + "@" + n
		}]
	};
}
function Dn(e) {
	let t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])));
}
function On(e) {
	let t = /[!"&'),.:;<>?\]}]+$/.exec(e);
	if (!t) return [e, void 0];
	e = e.slice(0, t.index);
	let n = t[0], r = n.indexOf(")"), i = h(e, "("), a = h(e, ")");
	for (; r !== -1 && i > a;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), a++;
	return [e, n];
}
function kn(e, t) {
	let n = e.input.charCodeAt(e.index - 1);
	return (e.index === 0 || a(n) || c(n)) && (!t || n !== 47);
}
//#endregion
//#region node_modules/mdast-util-gfm-footnote/lib/index.js
zn.peek = Rn;
function An() {
	this.buffer();
}
function jn(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function Mn() {
	this.buffer();
}
function Nn(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function Pn(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = A(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function Fn(e) {
	this.exit(e);
}
function In(e) {
	let t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = A(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function Ln(e) {
	this.exit(e);
}
function Rn() {
	return "[";
}
function zn(e, t, n, r) {
	let i = n.createTracker(r), a = i.move("[^"), o = n.enter("footnoteReference"), s = n.enter("reference");
	return a += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: a
	})), s(), o(), a += i.move("]"), a;
}
function Bn() {
	return {
		enter: {
			gfmFootnoteCallString: An,
			gfmFootnoteCall: jn,
			gfmFootnoteDefinitionLabelString: Mn,
			gfmFootnoteDefinition: Nn
		},
		exit: {
			gfmFootnoteCallString: Pn,
			gfmFootnoteCall: Fn,
			gfmFootnoteDefinitionLabelString: In,
			gfmFootnoteDefinition: Ln
		}
	};
}
//#endregion
//#region node_modules/mdast-util-gfm-strikethrough/lib/index.js
Wn.peek = Gn;
function Vn() {
	return {
		canContainEols: ["delete"],
		enter: { strikethrough: Hn },
		exit: { strikethrough: Un }
	};
}
function Hn(e) {
	this.enter({
		type: "delete",
		children: []
	}, e);
}
function Un(e) {
	this.exit(e);
}
function Wn(e, t, n, r) {
	let i = n.createTracker(r), a = n.enter("strikethrough"), o = i.move("~~");
	return o += n.containerPhrasing(e, {
		...i.current(),
		before: o,
		after: "~"
	}), o += i.move("~~"), a(), o;
}
function Gn() {
	return "~";
}
//#endregion
//#region node_modules/mdast-util-gfm-table/lib/index.js
function Kn() {
	return {
		enter: {
			table: qn,
			tableData: Zn,
			tableHeader: Zn,
			tableRow: Yn
		},
		exit: {
			codeText: Qn,
			table: Jn,
			tableData: Xn,
			tableHeader: Xn,
			tableRow: Xn
		}
	};
}
function qn(e) {
	let t = e._align;
	this.enter({
		type: "table",
		align: t.map(function(e) {
			return e === "none" ? null : e;
		}),
		children: []
	}, e), this.data.inTable = !0;
}
function Jn(e) {
	this.exit(e), this.data.inTable = void 0;
}
function Yn(e) {
	this.enter({
		type: "tableRow",
		children: []
	}, e);
}
function Xn(e) {
	this.exit(e);
}
function Zn(e) {
	this.enter({
		type: "tableCell",
		children: []
	}, e);
}
function Qn(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, $n));
	let n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function $n(e, t) {
	return t === "|" ? t : e;
}
//#endregion
//#region node_modules/mdast-util-gfm-task-list-item/lib/index.js
function er() {
	return { exit: {
		taskListCheckValueChecked: tr,
		taskListCheckValueUnchecked: tr,
		paragraph: nr
	} };
}
function tr(e) {
	let t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function nr(e) {
	let t = this.stack[this.stack.length - 2];
	if (t && t.type === "listItem" && typeof t.checked == "boolean") {
		let e = this.stack[this.stack.length - 1];
		e.type;
		let n = e.children[0];
		if (n && n.type === "text") {
			let r = t.children, i = -1, a;
			for (; ++i < r.length;) {
				let e = r[i];
				if (e.type === "paragraph") {
					a = e;
					break;
				}
			}
			a === e && (n.value = n.value.slice(1), n.value.length === 0 ? e.children.shift() : e.position && n.position && typeof n.position.start.offset == "number" && (n.position.start.column++, n.position.start.offset++, e.position.start = Object.assign({}, n.position.start)));
		}
	}
	this.exit(e);
}
//#endregion
//#region node_modules/mdast-util-gfm/lib/index.js
function rr() {
	return [
		_n(),
		Bn(),
		Vn(),
		Kn(),
		er()
	];
}
//#endregion
//#region node_modules/micromark-extension-gfm-autolink-literal/lib/syntax.js
var ir = {
	tokenize: hr,
	partial: !0
}, ar = {
	tokenize: gr,
	partial: !0
}, or = {
	tokenize: _r,
	partial: !0
}, sr = {
	tokenize: vr,
	partial: !0
}, cr = {
	tokenize: yr,
	partial: !0
}, lr = {
	name: "wwwAutolink",
	tokenize: pr,
	previous: br
}, ur = {
	name: "protocolAutolink",
	tokenize: mr,
	previous: xr
}, X = {
	name: "emailAutolink",
	tokenize: fr,
	previous: Sr
}, Z = {};
function dr() {
	return { text: Z };
}
for (var Q = 48; Q < 123;) Z[Q] = X, Q++, Q === 58 ? Q = 65 : Q === 91 && (Q = 97);
Z[43] = X, Z[45] = X, Z[46] = X, Z[95] = X, Z[72] = [X, ur], Z[104] = [X, ur], Z[87] = [X, lr], Z[119] = [X, lr];
function fr(e, n, r) {
	let i = this, a, s;
	return c;
	function c(t) {
		return !Cr(t) || !Sr.call(i, i.previous) || wr(i.events) ? r(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), l(t));
	}
	function l(t) {
		return Cr(t) ? (e.consume(t), l) : t === 64 ? (e.consume(t), u) : r(t);
	}
	function u(n) {
		return n === 46 ? e.check(cr, f, d)(n) : n === 45 || n === 95 || t(n) ? (s = !0, e.consume(n), u) : f(n);
	}
	function d(t) {
		return e.consume(t), a = !0, u;
	}
	function f(t) {
		return s && a && o(i.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), n(t)) : r(t);
	}
}
function pr(e, t, n) {
	let r = this;
	return i;
	function i(t) {
		return t !== 87 && t !== 119 || !br.call(r, r.previous) || wr(r.events) ? n(t) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(ir, e.attempt(ar, e.attempt(or, a), n), n)(t));
	}
	function a(n) {
		return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n);
	}
}
function mr(e, t, n) {
	let r = this, s = "", l = !1;
	return u;
	function u(t) {
		return (t === 72 || t === 104) && xr.call(r, r.previous) && !wr(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), s += String.fromCodePoint(t), e.consume(t), d) : n(t);
	}
	function d(t) {
		if (o(t) && s.length < 5) return s += String.fromCodePoint(t), e.consume(t), d;
		if (t === 58) {
			let n = s.toLowerCase();
			if (n === "http" || n === "https") return e.consume(t), p;
		}
		return n(t);
	}
	function p(t) {
		return t === 47 ? (e.consume(t), l ? m : (l = !0, p)) : n(t);
	}
	function m(t) {
		return t === null || f(t) || i(t) || a(t) || c(t) ? n(t) : e.attempt(ar, e.attempt(or, h), n)(t);
	}
	function h(n) {
		return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n);
	}
}
function hr(e, t, n) {
	let r = 0;
	return i;
	function i(t) {
		return (t === 87 || t === 119) && r < 3 ? (r++, e.consume(t), i) : t === 46 && r === 3 ? (e.consume(t), a) : n(t);
	}
	function a(e) {
		return e === null ? n(e) : t(e);
	}
}
function gr(e, t, n) {
	let r, o, s;
	return l;
	function l(t) {
		return t === 46 || t === 95 ? e.check(sr, d, u)(t) : t === null || i(t) || a(t) || t !== 45 && c(t) ? d(t) : (s = !0, e.consume(t), l);
	}
	function u(t) {
		return t === 95 ? r = !0 : (o = r, r = void 0), e.consume(t), l;
	}
	function d(e) {
		return o || r || !s ? n(e) : t(e);
	}
}
function _r(e, t) {
	let n = 0, r = 0;
	return o;
	function o(c) {
		return c === 40 ? (n++, e.consume(c), o) : c === 41 && r < n ? s(c) : c === 33 || c === 34 || c === 38 || c === 39 || c === 41 || c === 42 || c === 44 || c === 46 || c === 58 || c === 59 || c === 60 || c === 63 || c === 93 || c === 95 || c === 126 ? e.check(sr, t, s)(c) : c === null || i(c) || a(c) ? t(c) : (e.consume(c), o);
	}
	function s(t) {
		return t === 41 && r++, e.consume(t), o;
	}
}
function vr(e, t, n) {
	return r;
	function r(o) {
		return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e.consume(o), r) : o === 38 ? (e.consume(o), c) : o === 93 ? (e.consume(o), s) : o === 60 || o === null || i(o) || a(o) ? t(o) : n(o);
	}
	function s(e) {
		return e === null || e === 40 || e === 91 || i(e) || a(e) ? t(e) : r(e);
	}
	function c(e) {
		return o(e) ? l(e) : n(e);
	}
	function l(t) {
		return t === 59 ? (e.consume(t), r) : o(t) ? (e.consume(t), l) : n(t);
	}
}
function yr(e, n, r) {
	return i;
	function i(t) {
		return e.consume(t), a;
	}
	function a(e) {
		return t(e) ? r(e) : n(e);
	}
}
function br(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || i(e);
}
function xr(e) {
	return !o(e);
}
function Sr(e) {
	return !(e === 47 || Cr(e));
}
function Cr(e) {
	return e === 43 || e === 45 || e === 46 || e === 95 || t(e);
}
function wr(e) {
	let t = e.length, n = !1;
	for (; t--;) {
		let r = e[t][1];
		if ((r.type === "labelLink" || r.type === "labelImage") && !r._balanced) {
			n = !0;
			break;
		}
		if (r._gfmAutolinkLiteralWalkedInto) {
			n = !1;
			break;
		}
	}
	return e.length > 0 && !n && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n;
}
//#endregion
//#region node_modules/micromark-extension-gfm-footnote/lib/syntax.js
var Tr = {
	tokenize: Nr,
	partial: !0
};
function Er() {
	return {
		document: { 91: {
			name: "gfmFootnoteDefinition",
			tokenize: Ar,
			continuation: { tokenize: jr },
			exit: Mr
		} },
		text: {
			91: {
				name: "gfmFootnoteCall",
				tokenize: kr
			},
			93: {
				name: "gfmPotentialFootnoteCall",
				add: "after",
				tokenize: Dr,
				resolveTo: Or
			}
		}
	};
}
function Dr(e, t, n) {
	let r = this, i = r.events.length, a = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), o;
	for (; i--;) {
		let e = r.events[i][1];
		if (e.type === "labelImage") {
			o = e;
			break;
		}
		if (e.type === "gfmFootnoteCall" || e.type === "labelLink" || e.type === "label" || e.type === "image" || e.type === "link") break;
	}
	return s;
	function s(i) {
		if (!o || !o._balanced) return n(i);
		let s = A(r.sliceSerialize({
			start: o.end,
			end: r.now()
		}));
		return s.codePointAt(0) !== 94 || !a.includes(s.slice(1)) ? n(i) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(i), e.exit("gfmFootnoteCallLabelMarker"), t(i));
	}
}
function Or(e, t) {
	let n = e.length;
	for (; n--;) if (e[n][1].type === "labelImage" && e[n][0] === "enter") {
		e[n][1];
		break;
	}
	e[n + 1][1].type = "data", e[n + 3][1].type = "gfmFootnoteCallLabelMarker";
	let r = {
		type: "gfmFootnoteCall",
		start: Object.assign({}, e[n + 3][1].start),
		end: Object.assign({}, e[e.length - 1][1].end)
	}, i = {
		type: "gfmFootnoteCallMarker",
		start: Object.assign({}, e[n + 3][1].end),
		end: Object.assign({}, e[n + 3][1].end)
	};
	i.end.column++, i.end.offset++, i.end._bufferIndex++;
	let a = {
		type: "gfmFootnoteCallString",
		start: Object.assign({}, i.end),
		end: Object.assign({}, e[e.length - 1][1].start)
	}, o = {
		type: "chunkString",
		contentType: "string",
		start: Object.assign({}, a.start),
		end: Object.assign({}, a.end)
	}, s = [
		e[n + 1],
		e[n + 2],
		[
			"enter",
			r,
			t
		],
		e[n + 3],
		e[n + 4],
		[
			"enter",
			i,
			t
		],
		[
			"exit",
			i,
			t
		],
		[
			"enter",
			a,
			t
		],
		[
			"enter",
			o,
			t
		],
		[
			"exit",
			o,
			t
		],
		[
			"exit",
			a,
			t
		],
		e[e.length - 2],
		e[e.length - 1],
		[
			"exit",
			r,
			t
		]
	];
	return e.splice(n, e.length - n + 1, ...s), e;
}
function kr(e, t, n) {
	let r = this, a = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), o = 0, s;
	return c;
	function c(t) {
		return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(t), e.exit("gfmFootnoteCallLabelMarker"), l;
	}
	function l(t) {
		return t === 94 ? (e.enter("gfmFootnoteCallMarker"), e.consume(t), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", u) : n(t);
	}
	function u(c) {
		if (o > 999 || c === 93 && !s || c === null || c === 91 || i(c)) return n(c);
		if (c === 93) {
			e.exit("chunkString");
			let i = e.exit("gfmFootnoteCallString");
			return a.includes(A(r.sliceSerialize(i))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(c), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(c);
		}
		return i(c) || (s = !0), o++, e.consume(c), c === 92 ? d : u;
	}
	function d(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), o++, u) : u(t);
	}
}
function Ar(e, t, n) {
	let r = this, a = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []), o, s = 0, c;
	return l;
	function l(t) {
		return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), u;
	}
	function u(t) {
		return t === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", d) : n(t);
	}
	function d(t) {
		if (s > 999 || t === 93 && !c || t === null || t === 91 || i(t)) return n(t);
		if (t === 93) {
			e.exit("chunkString");
			let n = e.exit("gfmFootnoteDefinitionLabelString");
			return o = A(r.sliceSerialize(n)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(t), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), p;
		}
		return i(t) || (c = !0), s++, e.consume(t), t === 92 ? f : d;
	}
	function f(t) {
		return t === 91 || t === 92 || t === 93 ? (e.consume(t), s++, d) : d(t);
	}
	function p(t) {
		return t === 58 ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), a.includes(o) || a.push(o), j(e, m, "gfmFootnoteDefinitionWhitespace")) : n(t);
	}
	function m(e) {
		return t(e);
	}
}
function jr(e, t, n) {
	return e.check(U, t, e.attempt(Tr, t, n));
}
function Mr(e) {
	e.exit("gfmFootnoteDefinition");
}
function Nr(e, t, n) {
	let r = this;
	return j(e, i, "gfmFootnoteDefinitionIndent", 5);
	function i(e) {
		let i = r.events[r.events.length - 1];
		return i && i[1].type === "gfmFootnoteDefinitionIndent" && i[2].sliceSerialize(i[1], !0).length === 4 ? t(e) : n(e);
	}
}
//#endregion
//#region node_modules/micromark-extension-gfm-strikethrough/lib/syntax.js
function Pr(e) {
	let t = (e || {}).singleTilde, n = {
		name: "strikethrough",
		tokenize: i,
		resolveAll: r
	};
	return t ??= !0, {
		text: { 126: n },
		insideSpan: { null: [n] },
		attentionMarkers: { null: [126] }
	};
	function r(e, t) {
		let n = -1;
		for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "strikethroughSequenceTemporary" && e[n][1]._close) {
			let r = n;
			for (; r--;) if (e[r][0] === "exit" && e[r][1].type === "strikethroughSequenceTemporary" && e[r][1]._open && e[n][1].end.offset - e[n][1].start.offset === e[r][1].end.offset - e[r][1].start.offset) {
				e[n][1].type = "strikethroughSequence", e[r][1].type = "strikethroughSequence";
				let i = {
					type: "strikethrough",
					start: Object.assign({}, e[r][1].start),
					end: Object.assign({}, e[n][1].end)
				}, a = {
					type: "strikethroughText",
					start: Object.assign({}, e[r][1].end),
					end: Object.assign({}, e[n][1].start)
				}, o = [
					[
						"enter",
						i,
						t
					],
					[
						"enter",
						e[r][1],
						t
					],
					[
						"exit",
						e[r][1],
						t
					],
					[
						"enter",
						a,
						t
					]
				], s = t.parser.constructs.insideSpan.null;
				s && C(o, o.length, 0, R(s, e.slice(r + 1, n), t)), C(o, o.length, 0, [
					[
						"exit",
						a,
						t
					],
					[
						"enter",
						e[n][1],
						t
					],
					[
						"exit",
						e[n][1],
						t
					],
					[
						"exit",
						i,
						t
					]
				]), C(e, r - 1, n - r + 3, o), n = r + o.length - 2;
				break;
			}
		}
		for (n = -1; ++n < e.length;) e[n][1].type === "strikethroughSequenceTemporary" && (e[n][1].type = "data");
		return e;
	}
	function i(e, n, r) {
		let i = this.previous, a = this.events, o = 0;
		return s;
		function s(t) {
			return i === 126 && a[a.length - 1][1].type !== "characterEscape" ? r(t) : (e.enter("strikethroughSequenceTemporary"), c(t));
		}
		function c(a) {
			let s = L(i);
			if (a === 126) return o > 1 ? r(a) : (e.consume(a), o++, c);
			if (o < 2 && !t) return r(a);
			let l = e.exit("strikethroughSequenceTemporary"), u = L(a);
			return l._open = !u || u === 2 && !!s, l._close = !s || s === 2 && !!u, n(a);
		}
	}
}
//#endregion
//#region node_modules/micromark-extension-gfm-table/lib/edit-map.js
var Fr = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		Ir(this, e, t, n);
	}
	consume(e) {
		/* c8 ignore next 3 -- `resolve` is never called without tables, so without edits. */
		if (this.map.sort(function(e, t) {
			return e[0] - t[0];
		}), this.map.length === 0) return;
		let t = this.map.length, n = [];
		for (; t > 0;) --t, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (let t of r) e.push(t);
			r = n.pop();
		}
		this.map.length = 0, this.index.clear();
	}
};
function Ir(e, t, n, r) {
	/* c8 ignore next 3 -- `resolve` is never called without tables, so without edits. */
	if (n === 0 && r.length === 0) return;
	let i = e.index.get(t);
	if (i) {
		i[1] += n, i[2].push(...r);
		return;
	}
	let a = [
		t,
		n,
		r
	];
	e.map.push(a), e.index.set(t, a);
}
//#endregion
//#region node_modules/micromark-extension-gfm-table/lib/infer.js
function Lr(e, t) {
	let n = !1, r = [];
	for (; t < e.length;) {
		let i = e[t];
		if (n) {
			if (i[0] === "enter") i[1].type === "tableContent" && r.push(e[t + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
			else if (i[1].type === "tableContent") {
				if (e[t - 1][1].type === "tableDelimiterMarker") {
					let e = r.length - 1;
					r[e] = r[e] === "left" ? "center" : "right";
				}
			} else if (i[1].type === "tableDelimiterRow") break;
		} else i[0] === "enter" && i[1].type === "tableDelimiterRow" && (n = !0);
		t += 1;
	}
	return r;
}
//#endregion
//#region node_modules/micromark-extension-gfm-table/lib/syntax.js
function Rr() {
	return { flow: { null: {
		name: "table",
		tokenize: zr,
		resolveAll: Br
	} } };
}
function zr(e, t, n) {
	let a = this, o = 0, s = 0, c;
	return l;
	function l(e) {
		let t = a.events.length - 1;
		for (; t > -1;) {
			let { type: e } = a.events[t][1];
			if (e === "lineEnding" || e === "linePrefix") t--;
			else break;
		}
		let r = t > -1 ? a.events[t][1].type : null, i = r === "tableHead" || r === "tableRow" ? T : u;
		return i === T && a.parser.lazy[a.now().line] ? n(e) : i(e);
	}
	function u(t) {
		return e.enter("tableHead"), e.enter("tableRow"), f(t);
	}
	function f(e) {
		return e === 124 ? p(e) : (c = !0, s += 1, p(e));
	}
	function p(t) {
		return t === null ? n(t) : r(t) ? s > 1 ? (s = 0, a.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), g) : n(t) : d(t) ? j(e, p, "whitespace")(t) : (s += 1, c && (c = !1, o += 1), t === 124 ? (e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), c = !0, p) : (e.enter("data"), m(t)));
	}
	function m(t) {
		return t === null || t === 124 || i(t) ? (e.exit("data"), p(t)) : (e.consume(t), t === 92 ? h : m);
	}
	function h(t) {
		return t === 92 || t === 124 ? (e.consume(t), m) : m(t);
	}
	function g(t) {
		return a.interrupt = !1, a.parser.lazy[a.now().line] ? n(t) : (e.enter("tableDelimiterRow"), c = !1, d(t) ? j(e, _, "linePrefix", a.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(t) : _(t));
	}
	function _(t) {
		return t === 45 || t === 58 ? y(t) : t === 124 ? (c = !0, e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), v) : w(t);
	}
	function v(t) {
		return d(t) ? j(e, y, "whitespace")(t) : y(t);
	}
	function y(t) {
		return t === 58 ? (s += 1, c = !0, e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), b) : t === 45 ? (s += 1, b(t)) : t === null || r(t) ? C(t) : w(t);
	}
	function b(t) {
		return t === 45 ? (e.enter("tableDelimiterFiller"), x(t)) : w(t);
	}
	function x(t) {
		return t === 45 ? (e.consume(t), x) : t === 58 ? (c = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(t), e.exit("tableDelimiterMarker"), S) : (e.exit("tableDelimiterFiller"), S(t));
	}
	function S(t) {
		return d(t) ? j(e, C, "whitespace")(t) : C(t);
	}
	function C(n) {
		return n === 124 ? _(n) : n === null || r(n) ? !c || o !== s ? w(n) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(n)) : w(n);
	}
	function w(e) {
		return n(e);
	}
	function T(t) {
		return e.enter("tableRow"), E(t);
	}
	function E(n) {
		return n === 124 ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), E) : n === null || r(n) ? (e.exit("tableRow"), t(n)) : d(n) ? j(e, E, "whitespace")(n) : (e.enter("data"), D(n));
	}
	function D(t) {
		return t === null || t === 124 || i(t) ? (e.exit("data"), E(t)) : (e.consume(t), t === 92 ? O : D);
	}
	function O(t) {
		return t === 92 || t === 124 ? (e.consume(t), D) : D(t);
	}
}
function Br(e, t) {
	let n = -1, r = !0, i = 0, a = [
		0,
		0,
		0,
		0
	], o = [
		0,
		0,
		0,
		0
	], s = !1, c = 0, l, u, d, f = new Fr();
	for (; ++n < e.length;) {
		let p = e[n], m = p[1];
		p[0] === "enter" ? m.type === "tableHead" ? (s = !1, c !== 0 && (Hr(f, t, c, l, u), u = void 0, c = 0), l = {
			type: "table",
			start: Object.assign({}, m.start),
			end: Object.assign({}, m.end)
		}, f.add(n, 0, [[
			"enter",
			l,
			t
		]])) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (r = !0, d = void 0, a = [
			0,
			0,
			0,
			0
		], o = [
			0,
			n + 1,
			0,
			0
		], s && (s = !1, u = {
			type: "tableBody",
			start: Object.assign({}, m.start),
			end: Object.assign({}, m.end)
		}, f.add(n, 0, [[
			"enter",
			u,
			t
		]])), i = m.type === "tableDelimiterRow" ? 2 : u ? 3 : 1) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") ? (r = !1, o[2] === 0 && (a[1] !== 0 && (o[0] = o[1], d = Vr(f, t, a, i, void 0, d), a = [
			0,
			0,
			0,
			0
		]), o[2] = n)) : m.type === "tableCellDivider" && (r ? r = !1 : (a[1] !== 0 && (o[0] = o[1], d = Vr(f, t, a, i, void 0, d)), a = o, o = [
			a[1],
			n,
			0,
			0
		])) : m.type === "tableHead" ? (s = !0, c = n) : m.type === "tableRow" || m.type === "tableDelimiterRow" ? (c = n, a[1] === 0 ? o[1] !== 0 && (d = Vr(f, t, o, i, n, d)) : (o[0] = o[1], d = Vr(f, t, a, i, n, d)), i = 0) : i && (m.type === "data" || m.type === "tableDelimiterMarker" || m.type === "tableDelimiterFiller") && (o[3] = n);
	}
	for (c !== 0 && Hr(f, t, c, l, u), f.consume(t.events), n = -1; ++n < t.events.length;) {
		let e = t.events[n];
		e[0] === "enter" && e[1].type === "table" && (e[1]._align = Lr(t.events, n));
	}
	return e;
}
function Vr(e, t, n, r, i, a) {
	let o = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData";
	n[0] !== 0 && (a.end = Object.assign({}, $(t.events, n[0])), e.add(n[0], 0, [[
		"exit",
		a,
		t
	]]));
	let s = $(t.events, n[1]);
	if (a = {
		type: o,
		start: Object.assign({}, s),
		end: Object.assign({}, s)
	}, e.add(n[1], 0, [[
		"enter",
		a,
		t
	]]), n[2] !== 0) {
		let i = $(t.events, n[2]), a = $(t.events, n[3]), o = {
			type: "tableContent",
			start: Object.assign({}, i),
			end: Object.assign({}, a)
		};
		if (e.add(n[2], 0, [[
			"enter",
			o,
			t
		]]), r !== 2) {
			let r = t.events[n[2]], i = t.events[n[3]];
			if (r[1].end = Object.assign({}, i[1].end), r[1].type = "chunkText", r[1].contentType = "text", n[3] > n[2] + 1) {
				let t = n[2] + 1, r = n[3] - n[2] - 1;
				e.add(t, r, []);
			}
		}
		e.add(n[3] + 1, 0, [[
			"exit",
			o,
			t
		]]);
	}
	return i !== void 0 && (a.end = Object.assign({}, $(t.events, i)), e.add(i, 0, [[
		"exit",
		a,
		t
	]]), a = void 0), a;
}
function Hr(e, t, n, r, i) {
	let a = [], o = $(t.events, n);
	i && (i.end = Object.assign({}, o), a.push([
		"exit",
		i,
		t
	])), r.end = Object.assign({}, o), a.push([
		"exit",
		r,
		t
	]), e.add(n + 1, 0, a);
}
function $(e, t) {
	let n = e[t], r = n[0] === "enter" ? "start" : "end";
	return n[1][r];
}
//#endregion
//#region node_modules/micromark-extension-gfm-task-list-item/lib/syntax.js
var Ur = {
	name: "tasklistCheck",
	tokenize: Gr
};
function Wr() {
	return { text: { 91: Ur } };
}
function Gr(e, t, n) {
	let a = this;
	return o;
	function o(t) {
		return a.previous !== null || !a._gfmTasklistFirstContentOfListItem ? n(t) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), s);
	}
	function s(t) {
		return i(t) ? (e.enter("taskListCheckValueUnchecked"), e.consume(t), e.exit("taskListCheckValueUnchecked"), c) : t === 88 || t === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(t), e.exit("taskListCheckValueChecked"), c) : n(t);
	}
	function c(t) {
		return t === 93 ? (e.enter("taskListCheckMarker"), e.consume(t), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), l) : n(t);
	}
	function l(i) {
		return r(i) ? t(i) : d(i) ? e.check({ tokenize: Kr }, t, n)(i) : n(i);
	}
}
function Kr(e, t, n) {
	return j(e, r, "whitespace");
	function r(e) {
		return e === null ? n(e) : t(e);
	}
}
//#endregion
//#region node_modules/micromark-extension-gfm/index.js
function qr(e) {
	return E([
		dr(),
		Er(),
		Pr(e),
		Rr(),
		Wr()
	]);
}
//#endregion
export { rr as n, sn as r, qr as t };
