import { f as e } from "./format-7BXKyAOf.js";
import { i as t, n, t as r } from "./drawingml-color-B0CBHJRv.js";
//#region src/core/drawingml-geometry.js
var i = (e, t) => e?.children.find((e) => e.name === t), a = 216e5, o = Math.PI / 108e5, s = (e) => Number.isFinite(e) && Math.abs(e) <= 0x38d7ea4c68000;
function c(e, t, n) {
	if (t === n) return e;
	let r = Math.floor(e / a), i = e - r * a, s = Math.atan2(Math.sin(i * o) * n, Math.cos(i * o) * t) / o;
	return s < 0 && (s += a), s + r * a;
}
var l = {
	val: [1, (e) => e],
	"+-": [3, (e, t, n) => e + t - n],
	"*/": [3, (e, t, n) => n === 0 ? 0 : e * t / n],
	"+/": [3, (e, t, n) => n === 0 ? 0 : (e + t) / n],
	"?:": [3, (e, t, n) => e > 0 ? t : n],
	abs: [1, Math.abs],
	min: [2, Math.min],
	max: [2, Math.max],
	sqrt: [1, (e) => Math.sqrt(Math.max(0, e))],
	mod: [3, Math.hypot],
	pin: [3, (e, t, n) => Math.max(e, Math.min(t, n))],
	at2: [2, (e, t) => Math.atan2(t, e) / o],
	sin: [2, (e, t) => e * Math.sin(t * o)],
	cos: [2, (e, t) => e * Math.cos(t * o)],
	tan: [2, (e, t) => e * Math.tan(t * o)],
	cat2: [3, (e, t, n) => e * Math.cos(Math.atan2(n, t))],
	sat2: [3, (e, t, n) => e * Math.sin(Math.atan2(n, t))]
};
function u(e) {
	let t = i(e, "pathLst")?.children || [];
	if (t.length > 256 || t.some((e) => e.name !== "path" || e.children.length > 1e4) || ["avLst", "gdLst"].some((t) => (i(e, t)?.children.length || 0) > 1e4)) return null;
	let n = (t) => (i(e, t)?.children || []).map((e) => [e.attrs.name, e.attrs.fmla]), r = i(e, "rect"), a = t.map((e) => ({
		...e.attrs,
		commands: e.children.map((e) => e.name === "arcTo" ? ["A", ...[
			"wR",
			"hR",
			"stAng",
			"swAng"
		].map((t) => e.attrs[t])] : [{
			moveTo: "M",
			lnTo: "L",
			cubicBezTo: "C",
			quadBezTo: "Q",
			close: "Z"
		}[e.name], ...e.children.flatMap((e) => e.name === "pt" ? [e.attrs.x, e.attrs.y] : [null])])
	})), o = (i(e, "cxnLst")?.children || []).slice(0, 1024).map((e) => [
		i(e, "pos")?.attrs.x,
		i(e, "pos")?.attrs.y,
		e.attrs.ang
	]);
	return {
		adjustments: n("avLst"),
		guides: n("gdLst"),
		rect: [
			"l",
			"t",
			"r",
			"b"
		].map((e) => r?.attrs[e] || e),
		paths: a,
		connections: o
	};
}
function d(e, t, n, r = {}) {
	if (!(t >= 0 && n >= 0) || ![t, n].every(s) || !e) return null;
	let o = e.name === "prstGeom", d = o ? Object.hasOwn(r, e.attrs.prst) && r[e.attrs.prst] : u(e);
	if (!d || !d.paths.length || d.paths.length > 256) return null;
	let f = Object.assign(Object.create(null), {
		w: t,
		h: n,
		l: 0,
		t: 0,
		r: t,
		b: n,
		hc: t / 2,
		vc: n / 2,
		ss: Math.min(t, n),
		ls: Math.max(t, n)
	}), p = 1e4, m = (e) => {
		if (--p < 0 || e == null || e === "" || String(e).length > 100) throw 0;
		if (Object.hasOwn(f, e)) return f[e];
		if (/^-?\d+(?:\.\d+)?$/.test(e)) {
			let t = Number(e);
			if (Number.isFinite(t)) return t;
		}
		let t = String(e).match(/^(w|h|ss)d([1-9]\d*)$/);
		if (t) return f[t[1]] / Number(t[2]);
		if (t = String(e).match(/^(\d*)cd([1-9]\d*)$/), t) return (Number(t[1]) || 1) * a / Number(t[2]);
		throw 0;
	}, h = ([e, t]) => {
		if (typeof e != "string" || e.length > 100 || typeof t != "string" || t.length > 500) throw 0;
		let [n, ...r] = t.trim().split(/\s+/), i = Object.hasOwn(l, n) && l[n];
		if (!i || r.length !== i[0]) throw 0;
		let a = i[1](...r.map(m));
		if (!Number.isFinite(a)) throw 0;
		f[e] = a;
	};
	try {
		if (d.adjustments.forEach(h), o) for (let t of i(e, "avLst")?.children || []) h([t.attrs.name, t.attrs.fmla]);
		d.guides.forEach(h);
		let r = d.paths.map((e) => {
			let r = e.w == null ? t : m(e.w), i = e.h == null ? n : m(e.h);
			if (!(r >= 0 && i >= 0) || e.w != null && r === 0 || e.h != null && i === 0) throw 0;
			let o = e.w == null ? 1 : t / r, l = e.h == null ? 1 : n / i, u = e.commands.map(([e, ...t]) => {
				if (--p < 0 || t.length !== {
					M: 2,
					L: 2,
					C: 6,
					Q: 4,
					A: 4,
					Z: 0
				}[e]) throw 0;
				let n = t.map(m);
				if (e === "A") {
					if (n[0] < 0 || n[1] < 0 || Math.abs(n[3]) > a) throw 0;
					let t = c(n[2], o, l), r = c(n[2] + n[3], o, l);
					return [
						e,
						n[0] * o,
						n[1] * l,
						t,
						r - t
					];
				}
				return [e, ...n.map((e, t) => e * (t % 2 ? l : o))];
			});
			if (u.some((e) => !e.slice(1).every(s))) throw 0;
			return {
				commands: u,
				fill: e.fill || "norm",
				stroke: !["0", "false"].includes(e.stroke)
			};
		}), l = d.rect.map(m), u = (d.connections || []).slice(0, 1024).map((e) => {
			try {
				let t = e.map(m);
				return t.length === 3 && t.every(s) ? t : null;
			} catch {
				return null;
			}
		});
		return l.every(s) ? {
			paths: r,
			rect: l,
			connections: u
		} : null;
	} catch {
		return null;
	}
}
function f(e, t, n) {
	let r = n * o, i = Math.cos(r), a = Math.sin(r), s = Math.hypot(t * i, e * a);
	return s ? [e * t * i / s, e * t * a / s] : [0, 0];
}
function p(e, t, n, r, i, s, c = (e, t) => [e, t]) {
	if (!n || !r || !s) return {
		commands: [],
		points: [[e, t]]
	};
	let l = f(n, r, i), u = e - l[0], d = t - l[1], p = Math.ceil(Math.abs(s) / (a / 2)), m = [], h = [];
	for (let e = 1; e <= p; e++) {
		let t = f(n, r, i + s * e / p);
		m.push([
			"A",
			n,
			r,
			0,
			0,
			+(s > 0),
			u + t[0],
			d + t[1]
		]);
	}
	h.push([e, t], m.at(-1).slice(-2));
	let g = c(u, d), _ = c(u + n, d), v = c(u, d + r);
	for (let e of [0, 1]) {
		let t = Math.atan2(v[e] - g[e], _[e] - g[e]);
		for (let e of [t, t + Math.PI]) {
			let t = n * Math.cos(e), c = r * Math.sin(e), l = Math.atan2(c, t) / o;
			((s > 0 ? l - i : i - l) % a + a) % a <= Math.abs(s) && h.push([u + t, d + c]);
		}
	}
	return {
		commands: m,
		points: h
	};
}
//#endregion
//#region src/core/drawingml-text.js
var m = (e, t) => e?.children.find((e) => e.name === t), h = (e, t) => e?.children.filter((e) => e.name === t) || [], g = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&apos;"
})[e]), _ = (e, t = 0) => e != null && Number.isFinite(+e) ? Math.max(-1e7, Math.min(1e7, e / 9525)) : t, v = (e) => ["1", "true"].includes(e), y = (e, t) => e && t({ children: [{
	name: "solidFill",
	children: e.children
}] });
function b(t, n, r, i, a = 44 / 3) {
	let o = m(t, "txBody");
	if (!o) return "";
	let s = h(o, "p");
	if (s.length > 1e3) return null;
	let c = 0, l = m(o, "bodyPr")?.attrs || {}, u = m(m(t, "style"), "fontRef"), d = i?.(u?.attrs.idx === "major" ? "+mj-lt" : "+mn-lt", "arial") || "arial", f = y(u, r), p = f === "none" ? "transparent" : f || "#000000", b = (t) => {
		let n = {
			font: d,
			color: p,
			size: a,
			spacing: 0
		};
		for (let e of t.filter(Boolean)) {
			let t = e.attrs;
			+t.sz > 0 && +t.sz <= 4e5 && (n.size = t.sz / 75), t.spc != null && String(t.spc).trim() !== "" && Number.isInteger(+t.spc) && Math.abs(+t.spc) <= 4e5 && (n.spacing = t.spc / 75);
			let a = m(e, "latin")?.attrs.typeface;
			a && (n.font = i?.(a, n.font) || n.font);
			let o = r(e);
			o && (n.color = o === "none" ? "transparent" : o);
			for (let e of ["b", "i"]) t[e] != null && (n[e] = v(t[e]));
			t.u != null && (n.underline = t.u !== "none"), t.strike != null && (n.strike = t.strike !== "noStrike"), t.cap != null && (n.cap = t.cap);
		}
		return `font-family:${e(n.font) || "Arial, sans-serif"};font-size:${n.size}px;letter-spacing:${n.spacing}px;color:${n.color};font-weight:${n.b ? 700 : 400};font-style:${n.i ? "italic" : "normal"};text-decoration:${[n.underline && "underline", n.strike && "line-through"].filter(Boolean).join(" ") || "none"};text-transform:${n.cap === "all" ? "uppercase" : "none"};font-variant:${n.cap === "small" ? "small-caps" : "normal"}`;
	}, x = [];
	for (let e of s) {
		let t = m(e, "pPr"), n = t?.attrs || {}, r = Math.max(0, Math.min(8, Number(n.lvl) || 0)), i = m(m(o, "lstStyle"), `lvl${r + 1}pPr`), a = [m(i, "defRPr"), m(t, "defRPr")], s = [];
		for (let t of e.children) {
			if (++c > 1e4) return null;
			if (t.name === "br") {
				s.push("<br/>");
				continue;
			}
			if (!["r", "fld"].includes(t.name)) continue;
			let e = m(t, "t")?.text || "";
			if (c += e.length / 16, c > 1e4) return null;
			s.push(`<span style="${g(b([...a, m(t, "rPr")]))}">${g(e)}</span>`);
		}
		let l = {
			ctr: "center",
			r: "right",
			just: "justify",
			dist: "justify"
		}[n.algn || i?.attrs.algn] || "left", u = (e) => {
			let n = m(m(t, e) || m(i, e), "spcPts");
			return n ? Math.max(0, Math.min(1e3, Number(n.attrs.val) / 75 || 0)) : 0;
		}, d = m(t, "lnSpc") || m(i, "lnSpc"), f = m(d, "spcPts"), p = m(d, "spcPct"), h = f ? `${Math.max(0, Number(f.attrs.val) / 75 || 0)}px` : p ? Math.max(0, Math.min(10, Number(p.attrs.val) / 1e5 * 1.2 || 0)) : "1.2", y = e.children.find((e) => ["r", "fld"].includes(e.name)), S = `${b([
			...a,
			m(e, "endParaRPr"),
			m(y, "rPr")
		])};margin:${u("spcBef")}px ${_(n.marR)}px ${u("spcAft")}px ${_(n.marL)}px;text-indent:${_(n.indent)}px;text-align:${l};line-height:${h};direction:${v(n.rtl) ? "rtl" : "ltr"}`;
		x.push(`<div style="${g(S)}">${s.join("") || "<br/>"}</div>`);
	}
	if (!x.length) return "";
	let [S, C, w, T] = n, E = Math.max(0, (w - S) / 9525), D = Math.max(0, (T - C) / 9525);
	if (!(E > 0 && D > 0)) return "";
	let O = {
		ctr: "center",
		b: "flex-end",
		just: "space-between",
		dist: "space-around"
	}[l.anchor] || "flex-start", k = `${Math.max(0, _(l.tIns, 4.8))}px ${Math.max(0, _(l.rIns, 9.6))}px ${Math.max(0, _(l.bIns, 4.8))}px ${Math.max(0, _(l.lIns, 9.6))}px`, A = {
		vert: "vertical-rl",
		vert270: "vertical-lr",
		eaVert: "vertical-rl"
	}[l.vert] || "horizontal-tb";
	return `<g transform="translate(${S} ${C}) scale(9525)"><foreignObject width="${E}" height="${D}" overflow="visible"><div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:${O};${`overflow-x:${l.horzOverflow === "clip" ? "clip" : "visible"};overflow-y:${["clip", "ellipsis"].includes(l.vertOverflow) ? "clip" : "visible"}`};padding:${k};white-space:${l.wrap === "none" ? "pre" : "pre-wrap"};overflow-wrap:break-word;writing-mode:${A}"><div style="flex:none;width:100%">${x.join("")}</div></div></foreignObject></g>`;
}
//#endregion
//#region src/core/xlsx-shapes.js
var x = (e, t) => e?.children.find((e) => e.name === t), S = (e, t, n = null) => {
	let r = e?.attrs[t];
	return r != null && String(r).trim() !== "" && Number.isFinite(+r) && Math.abs(+r) <= 0xe8d4a51000 ? +r : n;
}, C = (e, t) => ["1", "true"].includes(e?.attrs[t]);
function w(e) {
	let t = /* @__PURE__ */ new Set([0, 1]);
	for (let n of [0, 1]) {
		let [r, i, a, o] = e.map((e) => e[n]);
		if (e.length === 3) {
			let e = r - 2 * i + a;
			e && t.add((r - i) / e);
		} else {
			let e = -r + 3 * i - 3 * a + o, n = 2 * (r - 2 * i + a), s = i - r;
			if (Math.abs(e) < 1e-10) n && t.add(-s / n);
			else if (n * n - 4 * e * s >= 0) {
				let r = Math.sqrt(n * n - 4 * e * s);
				t.add((-n + r) / (2 * e)), t.add((-n - r) / (2 * e));
			}
		}
	}
	return [...t].filter((e) => e >= 0 && e <= 1).map((t) => [0, 1].map((n) => {
		let r = e.map((e) => e[n]), i = 1 - t;
		return r.length === 3 ? i * i * r[0] + 2 * i * t * r[1] + t * t * r[2] : i ** 3 * r[0] + 3 * i * i * t * r[1] + 3 * i * t * t * r[2] + t ** 3 * r[3];
	}));
}
function T(e, i, { presets: a = {}, font: o, picture: s, textSize: c } = {}) {
	let l = 1e4, u = 0, f = Infinity, m = Infinity, h = -Infinity, g = -Infinity, _ = !0, v = ([e, t]) => {
		[e, t].every(Number.isFinite) || (_ = !1), f = Math.min(f, e), m = Math.min(m, t), h = Math.max(h, e), g = Math.max(g, t);
	}, y = (e) => x(x(e, e.name === "grpSp" ? "grpSpPr" : "spPr"), "xfrm"), T = (e) => {
		let t = x(e, "off"), n = x(e, "ext");
		return {
			x: S(t, "x", 0),
			y: S(t, "y", 0),
			w: S(n, "cx"),
			h: S(n, "cy")
		};
	}, E = (e, f = 0, m = (e, t) => [e, t]) => {
		if (f > 16 || --l < 0) return null;
		let h = y(e), { x: g, y: _, w: D, h: O } = T(h);
		if (!(D >= 0 && O >= 0) || !["sp", "cxnSp"].includes(e.name) && !(D > 0 && O > 0)) return null;
		let k = f ? S(h, "rot", 0) / 6e4 : 0, A = f && C(h, "flipH") ? -1 : 1, j = f && C(h, "flipV") ? -1 : 1, M = Math.sin(k * Math.PI / 180), N = Math.cos(k * Math.PI / 180), P = (e, t) => (e = (e - D / 2) * A, t = (t - O / 2) * j, m(g + D / 2 + e * N - t * M, _ + O / 2 + e * M + t * N)), F;
		if (e.name === "grpSp") {
			let t = x(h, "chOff"), n = x(h, "chExt"), r = S(n, "cx"), i = S(n, "cy");
			if (!(r > 0 && i > 0) || ![D / r, O / i].every(Number.isFinite)) return null;
			let a = e.children.filter((e) => ![
				"nvGrpSpPr",
				"grpSpPr",
				"extLst"
			].includes(e.name)), o = a.map((e) => E(e, f + 1, (e, n) => P((e - S(t, "x", 0)) * D / r, (n - S(t, "y", 0)) * O / i)));
			if (!a.length || o.some((e) => e == null)) return null;
			F = `<g transform="scale(${D / r} ${O / i}) translate(${-S(t, "x", 0)} ${-S(t, "y", 0)})">${o.join("")}</g>`;
		} else if (["sp", "cxnSp"].includes(e.name)) {
			let t = x(e, "spPr"), n = x(t, "ln"), s = d(x(t, "custGeom") || x(t, "prstGeom"), D, O, a);
			if (!s) return null;
			let u = (t) => {
				let n = x(x(e, "style"), t);
				return +n?.attrs.idx > 0 ? i({ children: [{
					name: "solidFill",
					children: n.children
				}] }) : null;
			}, f = i(t) || u("fillRef") || "none", m = i(n) || u("lnRef") || "none", h = [], g = [];
			for (let e of s.paths) {
				let t = [], i = [0, 0], a = i, o = m === "none" || !e.stroke ? 0 : Math.max(0, S(n, "w", 9525)) / 2, s = P(0, 0), c = [P(o, o), P(o, -o)], u = [0, 1].map((e) => Math.max(...c.map((t) => Math.abs(t[e] - s[e])))), d = (e) => {
					for (let t of [-u[0], u[0]]) for (let n of [-u[1], u[1]]) v([e[0] + t, e[1] + n]);
				};
				for (let [n, ...r] of e.commands) {
					if (--l < 0) return null;
					if (n === "A") {
						let e = p(...i, ...r, P);
						t.push(...e.commands.map((e) => e[0] + e.slice(1).join(" "))), e.points.map((e) => P(...e)).forEach(d), i = e.commands.at(-1)?.slice(-2) || i;
						continue;
					}
					let e = [];
					for (let t = 0; t < r.length; t += 2) e.push([r[t], r[t + 1]]);
					n === "C" || n === "Q" ? w([i, ...e].map((e) => P(...e))).forEach(d) : e.map((e) => P(...e)).forEach(d), n === "M" && (a = e[0]), i = n === "Z" ? a : e.at(-1) || i, t.push(n + r.join(" "));
				}
				let _ = {
					lighten: ["tint", 6e4],
					lightenLess: ["tint", 8e4],
					darken: ["shade", 6e4],
					darkenLess: ["shade", 8e4]
				}[e.fill], y = e.fill === "none" ? "none" : _ && f !== "none" ? r(f, [{
					name: _[0],
					attrs: { val: _[1] }
				}]) + f.slice(7) : f, b = e.stroke ? m : "none", x = t.join(" ");
				y !== "none" && h.push(`<path d="${x}" fill="${y}"/>`), b !== "none" && g.push(`<path d="${x}" fill="none" stroke="${b}" stroke-width="${Math.max(0, S(n, "w", 9525))}"/>`);
			}
			h.push(...g);
			let _ = b(e, s.rect, i, o, c);
			if (_ == null || (l -= Math.ceil(_.length / 128), l < 0)) return null;
			if (_) {
				h.push(_);
				let [e, t, n, r] = s.rect;
				[
					[e, t],
					[n, t],
					[n, r],
					[e, r]
				].map((e) => P(...e)).forEach(v);
			}
			F = h.join("");
		} else if (e.name === "pic") {
			let r = s?.(e);
			if (typeof r != "string" || r.length > 224e5 || !/^data:image\/(?:png|jpeg|gif|webp|svg\+xml);base64,[a-z\d+/=]+$/i.test(r) || (u += r.length) > 25165824) return null;
			let i = x(e, "blipFill"), a = n({
				srcRect: t(x(i, "srcRect")?.attrs),
				fillRect: t(x(x(i, "stretch"), "fillRect")?.attrs)
			});
			if (!a) return null;
			[
				[0, 0],
				[D, 0],
				[D, O],
				[0, O]
			].map((e) => P(...e)).forEach(v);
			let { source: o, fill: c } = a;
			F = `<svg width="${D}" height="${O}" viewBox="0 0 1 1" preserveAspectRatio="none" overflow="hidden"><svg x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" viewBox="${o.x} ${o.y} ${o.w} ${o.h}" preserveAspectRatio="none" overflow="hidden"><image href="${r}" width="1" height="1" preserveAspectRatio="none"/></svg></svg>`;
		} else return null;
		return `<g transform="translate(${g + D / 2} ${_ + O / 2}) rotate(${k}) scale(${A} ${j}) translate(${-D / 2} ${-O / 2})">${F}</g>`;
	}, D = y(e), { x: O, y: k, w: A, h: j } = T(D), M = E(e);
	if (!M || !_ || !Number.isFinite(f)) return null;
	let N = Math.max(0, O - f, h - O - A), P = Math.max(0, k - m, g - k - j);
	if (A > 0 && N / A > 10 || j > 0 && P / j > 10 || !(A + 2 * N > 0 && j + 2 * P > 0)) return null;
	let F = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${O - N} ${k - P} ${A + 2 * N} ${j + 2 * P}" preserveAspectRatio="none">${M}</svg>`, I = new TextEncoder().encode(F), L = "";
	for (let e = 0; e < I.length; e += 8192) L += String.fromCharCode(...I.subarray(e, e + 8192));
	return {
		src: `data:image/svg+xml;base64,${btoa(L)}`,
		viewport: [
			O - N,
			k - P,
			A + 2 * N,
			j + 2 * P
		],
		padding: {
			x: A ? N / A : 0,
			y: j ? P / j : 0
		},
		frame: {
			x: O,
			y: k,
			w: A,
			h: j
		},
		rotation: S(D, "rot", 0) / 6e4,
		flipH: C(D, "flipH"),
		flipV: C(D, "flipV")
	};
}
//#endregion
export { T as drawingShapeImage };
