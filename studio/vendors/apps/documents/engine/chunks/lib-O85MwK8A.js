//#region node_modules/micromark-util-character/index.js
var e = f(/[A-Za-z]/), t = f(/[\dA-Za-z]/), n = f(/[#-'*+\--9=?A-Z^-~]/);
function r(e) {
	return e !== null && (e < 32 || e === 127);
}
var i = f(/\d/), a = f(/[\dA-Fa-f]/), o = f(/[!-/:-@[-`{-~]/);
function s(e) {
	return e !== null && e < -2;
}
function c(e) {
	return e !== null && (e < 0 || e === 32);
}
function l(e) {
	return e === -2 || e === -1 || e === 32;
}
var u = f(/\p{P}|\p{S}/u), d = f(/\s/);
function f(e) {
	return t;
	function t(t) {
		return t !== null && t > -1 && e.test(String.fromCharCode(t));
	}
}
//#endregion
//#region node_modules/devlop/lib/default.js
function p() {}
//#endregion
//#region node_modules/unist-util-is/lib/index.js
var m = (function(e) {
	if (e == null) return y;
	if (typeof e == "function") return v(e);
	if (typeof e == "object") return Array.isArray(e) ? h(e) : g(e);
	if (typeof e == "string") return _(e);
	throw Error("Expected function, string, or object as test");
});
function h(e) {
	let t = [], n = -1;
	for (; ++n < e.length;) t[n] = m(e[n]);
	return v(r);
	function r(...e) {
		let n = -1;
		for (; ++n < t.length;) if (t[n].apply(this, e)) return !0;
		return !1;
	}
}
function g(e) {
	let t = e;
	return v(n);
	function n(n) {
		let r = n, i;
		for (i in e) if (r[i] !== t[i]) return !1;
		return !0;
	}
}
function _(e) {
	return v(t);
	function t(t) {
		return t && t.type === e;
	}
}
function v(e) {
	return t;
	function t(t, n, r) {
		return !!(b(t) && e.call(this, t, typeof n == "number" ? n : void 0, r || void 0));
	}
}
function y() {
	return !0;
}
function b(e) {
	return typeof e == "object" && !!e && "type" in e;
}
//#endregion
//#region node_modules/unist-util-visit-parents/lib/color.js
function x(e) {
	return e;
}
//#endregion
//#region node_modules/unist-util-visit-parents/lib/index.js
var S = [];
function C(e, t, n, r) {
	let i;
	typeof t == "function" && typeof n != "function" ? (r = n, n = t) : i = t;
	let a = m(i), o = r ? -1 : 1;
	s(e, void 0, [])();
	function s(e, i, c) {
		let l = e && typeof e == "object" ? e : {};
		if (typeof l.type == "string") {
			let t = typeof l.tagName == "string" ? l.tagName : typeof l.name == "string" ? l.name : void 0;
			Object.defineProperty(u, "name", { value: "node (" + x(e.type + (t ? "<" + t + ">" : "")) + ")" });
		}
		return u;
		function u() {
			let l = S, u, d, f;
			if ((!t || a(e, i, c[c.length - 1] || void 0)) && (l = w(n(e, c)), l[0] === !1)) return l;
			if ("children" in e && e.children) {
				let t = e;
				if (t.children && l[0] !== "skip") for (d = (r ? t.children.length : -1) + o, f = c.concat(t); d > -1 && d < t.children.length;) {
					let e = t.children[d];
					if (u = s(e, d, f)(), u[0] === !1) return u;
					d = typeof u[1] == "number" ? u[1] : d + o;
				}
			}
			return l;
		}
	}
}
function w(e) {
	return Array.isArray(e) ? e : typeof e == "number" ? [!0, e] : e == null ? S : [e];
}
//#endregion
export { t as a, i as c, s as d, c as f, d as h, e as i, a as l, u as m, m as n, n as o, l as p, p as r, r as s, C as t, o as u };
