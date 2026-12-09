import { n as e, t } from "./refs-C5vhAR3V.js";
//#region src/core/print-settings.js
var n = {
	left: .7,
	right: .7,
	top: .75,
	bottom: .75,
	header: .3,
	footer: .3
}, r = {
	page: "P",
	pages: "N",
	date: "D",
	time: "T",
	tab: "A",
	file: "F"
}, i = (e) => e.replace(/&&|&\[(page|pages|date|time|tab|file)\]/gi, (e, t) => t ? `&${r[t.toLowerCase()]}` : e).slice(0, 255);
function a(r) {
	if (!r || typeof r != "object" || Array.isArray(r)) return null;
	let a = (e, t, n, r) => typeof e == "number" && Number.isFinite(e) && e >= n && e <= r ? e : t, o = Object.fromEntries(Object.entries(n).map(([e, t]) => [e, a(r.margins?.[e], t, 0, 100)])), s = (Array.isArray(r.areas) ? r.areas : []).slice(0, 1024).filter((e) => e && [
		"r1",
		"r2",
		"c1",
		"c2"
	].every((t) => Number.isInteger(e[t])) && e.r1 >= 0 && e.c1 >= 0 && e.r2 >= e.r1 && e.c2 >= e.c1 && e.r2 <= 1048575 && e.c2 <= 16383).map(({ r1: e, c1: t, r2: n, c2: r }) => ({
		r1: e,
		c1: t,
		r2: n,
		c2: r
	})), l = {};
	for (let [n, i] of [["titleRows", e], ["titleCols", t]]) {
		let e = r[n];
		Array.isArray(e) && e.length === 2 && e.every(Number.isInteger) && e[0] >= 0 && e[1] >= e[0] && e[1] <= i && (l[n] = [...e]);
	}
	return {
		areas: s,
		...l,
		margins: o,
		pageOrder: r.pageOrder === "overThenDown" ? "overThenDown" : "downThenOver",
		orientation: r.orientation === "landscape" ? "landscape" : "portrait",
		paperSize: r.paperSize == null ? null : Math.trunc(a(r.paperSize, 1, 1, 118)),
		scale: a(r.scale, 100, 10, 400),
		firstPageNumber: Number.isInteger(r.firstPageNumber) ? a(r.firstPageNumber, 1, 0, 4294967295) : 1,
		useFirstPageNumber: r.useFirstPageNumber === !0,
		fitToPage: r.fitToPage === !0,
		fitWidth: Math.trunc(a(r.fitWidth, 1, 0, 32767)),
		fitHeight: Math.trunc(a(r.fitHeight, 1, 0, 32767)),
		horizontalCentered: r.horizontalCentered === !0,
		verticalCentered: r.verticalCentered === !0,
		gridlines: r.gridlines === !0,
		headings: r.headings === !0,
		differentFirst: r.differentFirst === !0,
		differentOddEven: r.differentOddEven === !0,
		alignWithMargins: r.alignWithMargins !== !1,
		scaleWithDoc: r.scaleWithDoc !== !1,
		...Object.fromEntries([
			"header",
			"footer",
			"evenHeader",
			"evenFooter",
			"firstHeader",
			"firstFooter"
		].filter((e) => typeof r[e] == "string").map((e) => [e, i(r[e])])),
		...typeof r.title == "boolean" ? { title: r.title } : {},
		...typeof r.repeatFrozen == "boolean" ? { repeatFrozen: r.repeatFrozen } : {},
		...c(r)
	};
}
var o = 1026;
function s(e, t) {
	return Array.isArray(e) ? [...new Set(e.filter((e) => Number.isInteger(e) && e > 0 && e <= t))].sort((e, t) => e - t).slice(0, o) : [];
}
function c(n) {
	let r = s(n.rowBreaks, e), i = s(n.colBreaks, t);
	return {
		...r.length ? { rowBreaks: r } : {},
		...i.length ? { colBreaks: i } : {}
	};
}
function l(n, r, i) {
	if (!n.printSettings) return;
	let o = {
		...n.printSettings,
		areas: n.printSettings.areas.map(r).filter(Boolean)
	}, s = i === "row" ? "titleRows" : "titleCols", c = o[s];
	if (c) {
		let n = r(i === "row" ? {
			r1: c[0],
			r2: c[1],
			c1: 0,
			c2: t
		} : {
			c1: c[0],
			c2: c[1],
			r1: 0,
			r2: e
		});
		o[s] = n ? i === "row" ? [n.r1, n.r2] : [n.c1, n.c2] : null;
	}
	let l = i === "row" ? "rowBreaks" : "colBreaks";
	if (o[l]?.length) {
		let e = i === "row" ? "r1" : "c1";
		o[l] = o[l].map((t) => r(i === "row" ? {
			r1: t,
			r2: t,
			c1: 0,
			c2: 0
		} : {
			c1: t,
			c2: t,
			r1: 0,
			r2: 0
		})?.[e]).filter(Number.isInteger);
	}
	n.printSettings = a(o);
}
//#endregion
export { a as n, l as t };
