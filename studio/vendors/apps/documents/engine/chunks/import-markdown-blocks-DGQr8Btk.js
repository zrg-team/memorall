import { n as e } from "./importers-ZrxpIkQv.js";
import { n as t, r as n, t as r } from "./micromark-extension-gfm-CxNNZFgc.js";
import { imageImportState as i, prepareHtmlImages as a } from "./import-images-Br2EPx3U.js";
import { t as o } from "./import-telephone-Bl9UFGWm.js";
//#region src/lib/import-alignment.js
var s = /* @__PURE__ */ new Set([
	"initial",
	"start",
	"end",
	"match-parent"
]), c = /* @__PURE__ */ new Set(["inherit", "unset"]), l = /* @__PURE__ */ new Set([
	"ltr",
	"rtl",
	"auto"
]), u = /* @__PURE__ */ new Set([
	"bdi",
	"script",
	"style",
	"textarea"
]), d = /* @__PURE__ */ new Set([
	"div",
	"p",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"thead",
	"tbody",
	"tfoot",
	"tr",
	"td",
	"th"
]), f = "p,h1,h2,h3,h4,h5,h6,div,ul,ol,table,pre,blockquote,hr,section,article,header,footer,address,dl,dt,dd,figure,figcaption,details,summary", p = (e, t) => e === "start" ? t === "rtl" ? "right" : "left" : e === "end" ? t === "rtl" ? "left" : "right" : e;
function m(e, t) {
	let n = [], r = () => {
		if (n.some((e) => e.textContent.trim() || e.nodeType === 1 && (e.matches("img,br") || e.querySelector("img,br")))) {
			let r = e.ownerDocument.createElement("p");
			r.style.textAlign = t, n[0].before(r);
			for (let e of n) r.append(e);
		}
		n = [];
	};
	for (let t of [...e.childNodes]) t.nodeType === 1 && (t.matches(f) || t.querySelector(f)) ? r() : n.push(t);
	if (r(), !e.children.length && !e.textContent.trim()) {
		let n = e.ownerDocument.createElement("p");
		n.style.textAlign = t, e.append(n);
	}
}
async function h(e) {
	if (typeof DOMParser > "u" || !/text-align\s*:\s*(?:initial|start|end|match-parent)(?![\w-])/i.test(e)) return e;
	let t = new DOMParser().parseFromString(e, "text/html");
	if (![...t.body.querySelectorAll("[style]")].some((e) => s.has(e.style?.textAlign?.toLowerCase()))) return e;
	let n = t.querySelector("bdi,[dir=\"auto\" i]") ? (await import("./unicode-bidi-CzUVDzxr.js")).firstStrongDirection : null, r = (e) => {
		let t = [...e.childNodes].reverse();
		for (; t.length;) {
			let e = t.pop();
			if (e.nodeType === 3) {
				let t = n(e.data);
				if (t) return t;
			} else if (e.nodeType === 1 && !u.has(e.localName) && !l.has((e.getAttribute("dir") || "").toLowerCase())) for (let n = e.childNodes.length - 1; n >= 0; n--) t.push(e.childNodes[n]);
		}
		return "ltr";
	}, i = [{
		node: t.body,
		htmlDirection: "ltr",
		direction: "ltr",
		alignment: "start",
		active: !1
	}];
	for (; i.length;) {
		let { node: e, htmlDirection: t, direction: n, alignment: a, active: o } = i.pop(), l = n, u = a, f = (e.getAttribute("dir") || "").toLowerCase();
		f === "ltr" || f === "rtl" ? t = f : (f === "auto" || e.localName === "bdi") && (t = r(e)), n = e.hasAttribute("dir") || e.localName === "bdi" ? t : n;
		let h = e.style?.direction?.toLowerCase() || "";
		h === "ltr" || h === "rtl" ? n = h : h === "initial" ? n = "ltr" : c.has(h) && (n = l);
		let g = e.localName === "caption" || e.localName === "th" && a === "start" ? "center" : a;
		if (a = e.localName === "center" ? "center" : g, d.has(e.localName)) {
			let t = (e.getAttribute("align") || "").toLowerCase();
			[
				"left",
				"right",
				"center",
				"justify"
			].includes(t) ? a = t : t === "absmiddle" && [
				"thead",
				"tbody",
				"tfoot",
				"tr",
				"td",
				"th"
			].includes(e.localName) && (a = "center");
		}
		let _ = e.style?.textAlign?.toLowerCase() || "";
		if (_ === "initial" ? a = "start" : c.has(_) ? a = u : _ === "match-parent" ? a = p(u, l) : _ === "revert" ? a = g : _ && _ !== "revert-layer" && (a = _), o ||= s.has(_), o) {
			let t = p(a, n);
			e.style?.setProperty("text-align", t), [
				"li",
				"td",
				"th"
			].includes(e.localName) && m(e, t);
		}
		for (let r = e.children.length - 1; r >= 0; r--) i.push({
			node: e.children[r],
			htmlDirection: t,
			direction: n,
			alignment: a,
			active: o
		});
	}
	return t.body.innerHTML;
}
//#endregion
//#region src/lib/import-whitespace.js
var g = /* @__PURE__ */ new Set([
	"p",
	"div",
	"pre",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"li",
	"td",
	"th",
	"blockquote",
	"section",
	"article",
	"header",
	"footer",
	"aside",
	"address",
	"figure",
	"figcaption",
	"center",
	"main",
	"nav",
	"hr"
]), _ = /* @__PURE__ */ new Set([
	"script",
	"style",
	"noscript",
	"template",
	"textarea",
	"math"
]), v = /* @__PURE__ */ new Set([
	"pre",
	"pre-wrap",
	"break-spaces"
]);
function y(e) {
	let t = e.split("\n");
	return t.length === 1 ? e : t.map((e, n) => {
		let r = 0, i = e.length;
		if (n > 0) for (; r < i && (e[r] === " " || e[r] === "	");) r++;
		if (n < t.length - 1) for (; i > r && (e[i - 1] === " " || e[i - 1] === "	");) i--;
		return e.slice(r, i);
	}).join("\n");
}
async function b(e, t) {
	let n = /white-space\s*:\s*(?:pre(?:-wrap|-line)?|break-spaces)(?![\w-])/i.test(t);
	if (typeof DOMParser > "u" || !n && !(/<pre\b/i.test(t) && /white-space\s*:/i.test(t)) || !n && !t.includes("&") && !/[\t\n ]/.test(t.slice(t.indexOf(">") + 1))) return e.htmlToFragment({ html: t });
	let r = /^(\s*)<pre\b((?:"[^"]*"|'[^']*'|[^'">])*)>([^<]*)<\/pre\s*>(\s*)$/i.exec(t);
	if (r) {
		let t = new DOMParser().parseFromString(`<pre${r[2]}></pre>`, "text/html"), n = t.querySelector("pre");
		if ([
			"normal",
			"nowrap",
			"initial",
			"inherit",
			"unset"
		].includes(n?.style.whiteSpace.toLowerCase())) {
			let i = t.createElement("p");
			for (let e of n.attributes) i.setAttribute(e.name, e.value);
			return i.removeAttribute("align"), n.style.fontFamily || (i.style.fontFamily = "monospace"), e.htmlToFragment({ html: `${r[1]}${i.outerHTML.slice(0, -4)}${r[3]}</p>${r[4]}` });
		}
	}
	let i = new DOMParser().parseFromString(t, "text/html"), a;
	do
		a = `SDIMPORTSPACE${crypto.randomUUID().replaceAll("-", "")}X`;
	while (i.body.textContent.includes(a));
	let o = [], s = [], c = () => {
		let e = {
			events: [],
			active: !1
		};
		return s.push(e), e;
	}, l = [{
		node: i.body,
		mode: "normal",
		context: c(),
		pre: null
	}];
	for (; l.length;) {
		let { node: e, mode: t, context: n, pre: r } = l.pop();
		if (e.nodeType === 3) {
			n.events.push({
				node: e,
				mode: t,
				pre: r
			}), /[\t\n ]/.test(e.data) && ((v.has(t) || t === "pre-line") && (n.active = !0), r && !v.has(t) && (n.active = !0));
			continue;
		}
		if (e.nodeType !== 1 || _.has(e.localName)) continue;
		if (g.has(e.localName) && (n.events.push({ boundary: !0 }), n = c()), e.localName === "br") {
			n.events.push({ boundary: !0 });
			continue;
		}
		if (e.localName === "img") {
			n.events.push({ atomic: !0 });
			continue;
		}
		let i = t;
		e.localName === "pre" && (t = "pre", r = e);
		let a = e.style?.whiteSpace?.toLowerCase() || "";
		v.has(a) || [
			"normal",
			"nowrap",
			"pre-line"
		].includes(a) ? t = a : a === "inherit" || a === "unset" ? t = i : a === "initial" && (t = "normal");
		for (let i = e.childNodes.length - 1; i >= 0; i--) l.push({
			node: e.childNodes[i],
			mode: t,
			context: n,
			pre: r
		});
	}
	for (let e of s) {
		if (!e.active) continue;
		let t = !0, n = null, r = () => {
			n && (n.text = n.text.slice(0, -1)), n = null;
		};
		for (let i of e.events) {
			if (i.boundary) {
				r(), t = !0;
				continue;
			}
			if (i.atomic) {
				n = null, t = !1;
				continue;
			}
			let e = v.has(i.mode);
			i.text = i.node.data, e || (i.text = i.mode === "pre-line" ? y(i.text).replace(/[ \t]+/g, " ") : i.text.replace(/[ \t\n]+/g, " "), i.text.startsWith(" ") && (t || n) && (i.text = i.text.slice(1))), i.text && (i.text.startsWith("\n") && r(), t = i.text.endsWith("\n"), n = !e && i.text.endsWith(" ") ? i : null);
		}
		r();
		for (let t of e.events) if (t.node) {
			if (!t.text && !t.pre) {
				t.node.data = "";
				continue;
			}
			o.push(t.text), t.node.data = `${a}${o.length - 1}Z`;
		}
	}
	let u = await e.htmlToFragment({ html: o.length ? i.body.innerHTML : t });
	if (!o.length || !Array.isArray(u?.fragment)) return u;
	let d = RegExp(`${a}(\\d+)Z`, "g"), f = [u.fragment];
	for (; f.length;) {
		let e = f.pop();
		if (!(!e || typeof e != "object")) {
			Array.isArray(e.inlines) && (e.inlines = e.inlines.flatMap((e) => {
				if (e.kind !== "run" || !e.run.text?.includes(a)) return [e];
				let t = [], n = e.run.text, r = (n) => {
					n && t.push({
						...e,
						run: {
							...e.run,
							text: n
						}
					});
				}, i = 0;
				for (let e of n.matchAll(d)) {
					r(n.slice(i, e.index));
					let a = o[Number(e[1])];
					if (a == null) throw Error("Could not restore imported whitespace");
					a.split("\n").forEach((e, n) => {
						n && t.push({
							kind: "lineBreak",
							lineBreak: {}
						}), r(e);
					}), i = e.index + e[0].length;
				}
				if (r(n.slice(i)), t.some((e) => e.run?.text.includes(a))) throw Error("Could not restore imported whitespace");
				return t;
			}));
			for (let t of Object.values(e)) t && typeof t == "object" && f.push(t);
		}
	}
	return u;
}
//#endregion
//#region src/lib/import-font-resets.js
var x = /* @__PURE__ */ new Set(["inherit", "unset"]), S = /* @__PURE__ */ new Set(["revert", "revert-layer"]), C = /* @__PURE__ */ new Set([
	"b",
	"strong",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"th"
]), w = /* @__PURE__ */ new Set([
	"i",
	"em",
	"cite",
	"dfn",
	"var",
	"address"
]);
function T(e) {
	if (typeof DOMParser > "u" || !/font-(?:weight|style)\s*:\s*initial(?![\w-])/i.test(e)) return e;
	let t = new DOMParser().parseFromString(e, "text/html");
	if (![...t.body.querySelectorAll("[style]")].some((e) => [e.style?.fontWeight, e.style?.fontStyle].some((e) => e?.toLowerCase() === "initial"))) return e;
	let n = [{
		node: t.body,
		weight: !1,
		style: !1
	}];
	for (; n.length;) {
		let { node: e, weight: r, style: i } = n.pop();
		if (e.nodeType === 3) {
			if ((r || i) && e.data) {
				let n = t.createElement("span");
				r && (n.style.fontWeight = "normal"), i && (n.style.fontStyle = "normal"), e.replaceWith(n), n.append(e);
			}
			continue;
		}
		if (e.nodeType !== 1) continue;
		let a = (t, n, r) => {
			let i = e.style?.getPropertyValue(t).toLowerCase() || "";
			if (i === "initial") return e.style.setProperty(t, "normal"), !0;
			if (x.has(i)) return n;
			if (!i || S.has(i)) return r && n && e.style?.setProperty(t, t === "font-weight" ? "bold" : "italic"), !r && n;
			if (n && i === "normal") return !0;
			if (n && t === "font-weight") {
				let e = Number(i);
				if (i === "lighter" || e > 0 && e < 600) return !0;
			}
			return !1;
		}, o = a("font-weight", r, C.has(e.localName)), s = a("font-style", i, w.has(e.localName));
		for (let t = e.childNodes.length - 1; t >= 0; t--) n.push({
			node: e.childNodes[t],
			weight: o,
			style: s
		});
	}
	return t.body.innerHTML;
}
//#endregion
//#region src/lib/import-font-families.js
var E = /* @__PURE__ */ new Set([
	"initial",
	"inherit",
	"unset",
	"revert",
	"revert-layer"
]), D = /* @__PURE__ */ new Set([
	"code",
	"pre",
	"kbd",
	"samp",
	"tt"
]);
function O(e) {
	if (typeof DOMParser > "u" || !/font-family\s*:\s*(?:initial|inherit|unset|revert(?:-layer)?)(?![\w-])/i.test(e)) return null;
	let t = new DOMParser().parseFromString(e, "text/html");
	if (![...t.body.querySelectorAll("[style]")].some((e) => E.has(e.style?.fontFamily?.toLowerCase()))) return null;
	let n;
	do
		n = `SDIMPORTFONT${crypto.randomUUID().replaceAll("-", "")}X`;
	while (e.includes(n));
	let r = [{
		node: t.body,
		family: n,
		active: !1
	}];
	for (; r.length;) {
		let { node: e, family: i, active: a } = r.pop();
		if (e.nodeType === 3) {
			if (a && e.data) {
				let n = t.createElement("span");
				n.style.fontFamily = i, e.replaceWith(n), n.append(e);
			}
			continue;
		}
		if (e.nodeType !== 1) continue;
		let o = i, s = D.has(e.localName) ? "monospace" : o;
		if (i = s, e.localName === "font" && e.hasAttribute("face")) {
			let n = t.createElement("span");
			n.style.fontFamily = e.getAttribute("face"), i = n.style.fontFamily || i;
		}
		let c = e.style?.fontFamily || "", l = c.toLowerCase();
		E.has(l) ? (a = !0, l === "initial" ? i = n : l === "inherit" || l === "unset" ? i = o : l === "revert" && (i = s), e.style.setProperty("font-family", i)) : c && (i = c);
		for (let t = e.childNodes.length - 1; t >= 0; t--) r.push({
			node: e.childNodes[t],
			family: i,
			active: a
		});
	}
	return {
		html: t.body.innerHTML,
		marker: n
	};
}
function k(e, t) {
	let n = [e?.fragment];
	for (; n.length;) {
		let e = n.pop();
		if (!e || typeof e != "object") continue;
		let r = e.kind === "run" ? e.run?.props : null;
		r?.fontFamily === t && delete r.fontFamily;
		for (let t of Object.values(e)) t && typeof t == "object" && n.push(t);
	}
	return e;
}
//#endregion
//#region src/lib/import-html-styles.js
async function A(e, t) {
	t = T(t);
	let n = O(t), r = await j(e, n?.html || t);
	return n ? k(r, n.marker) : r;
}
async function j(e, t) {
	let n = await b(e, t);
	if (typeof DOMParser > "u" || !/\bcolor\s*:\s*initial(?![\w-])/i.test(t) || !Array.isArray(n?.fragment) || n.diagnostics?.some((e) => e.severity === "error")) return n;
	let r = new DOMParser().parseFromString(t, "text/html"), i = [...r.body.querySelectorAll("[style]")].filter((e) => e.style?.color?.toLowerCase() === "initial");
	if (!i.length) return n;
	let a = /* @__PURE__ */ new Set(), o = [n.fragment];
	for (; o.length;) {
		let e = o.pop();
		if (!(!e || typeof e != "object")) {
			e.model === "rgb" && typeof e.value == "string" && a.add(e.value.toUpperCase());
			for (let t of Object.values(e)) t && typeof t == "object" && o.push(t);
		}
	}
	let s;
	for (let e = 0; e <= 16777215; e++) {
		let t = e.toString(16).padStart(6, "0").toUpperCase();
		if (!a.has(t)) {
			s = t;
			break;
		}
	}
	if (!s) throw Error("Could not resolve imported text color");
	let c = new Set(i), l = [{
		node: r.body,
		reset: !1
	}];
	for (; l.length;) {
		let { node: e, reset: t } = l.pop();
		if (e.nodeType === 3) {
			if (t && e.data) {
				let t = r.createElement("span");
				t.style.color = `#${s}`, e.replaceWith(t), t.append(e);
			}
			continue;
		}
		if (e.nodeType !== 1) continue;
		let n = e.style?.color?.toLowerCase() || "";
		c.has(e) ? (t = !0, e.style.setProperty("color", `#${s}`)) : n && ![
			"inherit",
			"unset",
			"revert",
			"revert-layer"
		].includes(n) && (t = !1);
		for (let n = e.childNodes.length - 1; n >= 0; n--) l.push({
			node: e.childNodes[n],
			reset: t
		});
	}
	let u = await b(e, r.body.innerHTML);
	for (o.push(u?.fragment); o.length;) {
		let e = o.pop();
		if (!e || typeof e != "object") continue;
		let t = e.kind === "run" ? e.run?.props : null;
		t?.color?.model === "rgb" && t.color.value.toUpperCase() === s && delete t.color;
		for (let t of Object.values(e)) t && typeof t == "object" && o.push(t);
	}
	return u;
}
//#endregion
//#region src/lib/import-pre.js
var M = [
	"text-align",
	"margin-top",
	"margin-bottom",
	"line-height"
];
function N(e) {
	if (typeof DOMParser > "u" || !/<pre\b/i.test(e) || !/(?:text-align|margin(?:-top|-bottom)?|line-height)\s*:/i.test(e)) return e;
	let t = new DOMParser().parseFromString(e, "text/html"), n = !1;
	for (let e of t.querySelectorAll("pre[style]")) {
		let r = t.createElement("div");
		for (let t of M) {
			let n = e.style.getPropertyValue(t);
			n && r.style.setProperty(t, n);
		}
		r.style.length && (e.before(r), r.append(e), n = !0);
	}
	return n ? t.body.innerHTML : e;
}
//#endregion
//#region src/lib/import-markdown-blocks.js
function P(e, { allowEmpty: t = !1, diagnostics: n = null, block: r = null } = {}) {
	let i = e?.diagnostics?.find((n) => n.severity === "error" && !(t && n.code === "conversion-empty-result" && e.fragment?.length === 0));
	if (i || !Array.isArray(e?.fragment)) throw Error(i?.message || "Could not convert embedded HTML");
	return n && Array.isArray(e.diagnostics) && n.push(...e.diagnostics.map((e) => r != null && Array.isArray(e?.path) ? {
		...e,
		path: [`block${r}`, ...e.path]
	} : e)), e.fragment;
}
var F = 8, I = (e) => e.items.flatMap((e) => e.content.flatMap((e) => e.kind === "list" ? I(e.list) : [e]));
function L(e, t) {
	return t ? e.flatMap((e) => {
		if (e.kind !== "list") return [e];
		if (t.level >= F) return I(e.list);
		let n = t.level + 1, r = /* @__PURE__ */ new Set();
		e.list.levels = e.list.levels.map((e) => ({
			...e,
			level: Math.min(F, e.level + n)
		})).filter((e) => !r.has(e.level) && r.add(e.level));
		for (let r of e.list.items) r.level = Math.min(F, r.level + n), r.path = [...t.path, ...r.path].slice(-(r.level + 1));
		return [e];
	}) : e;
}
async function R(s, c, l = null, u = null) {
	if (typeof DOMParser > "u") return null;
	let d = [{
		node: n(c, {
			extensions: [r()],
			mdastExtensions: [t()]
		}),
		parent: null
	}], f = [];
	for (; d.length;) {
		let { node: e, parent: t } = d.pop();
		if (e.type !== "footnoteDefinition" && (e.type === "html" && [
			"root",
			"listItem",
			"blockquote"
		].includes(t) && f.push(e), e.children)) for (let t = e.children.length - 1; t >= 0; t--) d.push({
			node: e.children[t],
			parent: e.type
		});
	}
	if (!f.length) return null;
	let p = l ? {
		prefix: l.prefix,
		images: l.images,
		sources: l.sources
	} : i(c), m = /* @__PURE__ */ new Map(), g = [], _ = [], v = 0, y;
	do
		y = `SDIMPORTBLOCK${crypto.randomUUID().replaceAll("-", "")}X`;
	while (c.includes(y));
	for (let t of f) {
		let n = N(await h(e(t.value))), r = new DOMParser().parseFromString(n, "text/html").body, i = r.textContent, l = i.length && /white-space\s*:\s*(?:pre(?:-wrap)?|break-spaces)(?![\w-])/i.test(n), d = !i.trim() && !l && !r.querySelector("img,p,h1,h2,h3,h4,h5,h6,br,hr,table,li,pre");
		if (d && !(i.includes("\n") && /white-space\s*:\s*pre-line(?![\w-])/i.test(n))) continue;
		let f = p.images.length;
		/<img\b/i.test(n) && s.find && s.create?.image && s.delete && (n = a(n, p)?.value || n);
		let b = u ? /* @__PURE__ */ new Map() : null;
		n = o(n, b);
		let x = P(await A(s, n), {
			allowEmpty: !0,
			diagnostics: _,
			block: v++
		}), S = d && !x.some((e) => e[e.kind]?.inlines?.some((e) => e.kind === "lineBreak"));
		if (!x.length || S) {
			p.images.length = f;
			continue;
		}
		if (b) for (let [e, t] of b) u.set(e, t);
		let C = `${y}${m.size}Z`;
		m.set(C, x);
		let { start: w, end: T } = t.position, E = c.lastIndexOf("\n", w.offset - 1) + 1, D = c.slice(E, w.offset).replace(/[^>\t ]/g, " ");
		g.push({
			start: w.offset,
			end: T.offset,
			value: `# ${C}\n${D}`
		});
	}
	if (!m.size) return _.length ? {
		content: null,
		images: null,
		diagnostics: _
	} : null;
	for (let e of g.reverse()) c = c.slice(0, e.start) + e.value + c.slice(e.end);
	let b = P(await s.markdownToFragment({ markdown: c }), { diagnostics: _ }), x = /* @__PURE__ */ new Set();
	function S(e, t = null) {
		return e.flatMap((e) => {
			let n = e[e.kind]?.inlines, r = n?.every((e) => e.kind === "run") ? n.map((e) => e.run.text || "").join("") : null;
			if (m.has(r)) {
				if (x.has(r)) throw Error("Could not locate embedded HTML");
				return x.add(r), L(m.get(r), t);
			}
			if (e.kind === "list") for (let t of e.list.items) t.content = S(t.content, t);
			if (e.kind === "table") for (let t of e.table.rows) for (let e of t.cells) e.content = S(e.content);
			return [e];
		});
	}
	let C = S(b);
	if (x.size !== m.size) throw Error("Could not locate embedded HTML");
	return {
		content: C,
		images: p.images.length ? p : null,
		diagnostics: _
	};
}
//#endregion
export { R as prepareMarkdownBlocks };
