import { Ot as e, V as t, X as n } from "./tables-DrY4hmEu.js";
import { E as r, h as i, u as a } from "./refs-C5vhAR3V.js";
import { n as o } from "./print-settings-BwRpGzU-.js";
//#region src/core/xlsx-print.js
var s = /* @__PURE__ */ e({ readXlsxPrint: () => l });
function c(e) {
	let t = r(e.replace(/^=/, "")), n = 0, i = !0, a = [];
	for (let e of t) if (e.type === "ref" && !e.spill && i) a.push(e), i = !1;
	else if (e.type === "lparen" && i) n++;
	else if (e.type === "rparen" && !i && n > 0) n--;
	else if (e.type === "comma" && !i) i = !0;
	else return [];
	return !i && !n ? a : [];
}
function l(e, r, s, l) {
	if (!e) return null;
	let u = e.replace(/<!--[^]*?-->|<(?:\w+:)?sheetData\b[^]*?<\/(?:\w+:)?sheetData\s*>|<(?:\w+:)?customSheetViews\b[^]*?<\/(?:\w+:)?customSheetViews\s*>/g, ""), d = (e) => u.match(RegExp(`<(?:\\w+:)?${e}\\b[^>]*>`))?.[0], f = d("pageSetup"), p = d("pageMargins"), m = d("printOptions"), h = d("pageSetUpPr"), g = d("headerFooter"), _ = r?.find((e) => /^_xlnm\.Print_Area$/i.test(e.Name) && e.Sheet === l)?.Ref, v = r?.find((e) => /^_xlnm\.Print_Titles$/i.test(e.Name) && e.Sheet === l)?.Ref, y = (e) => [...(u.match(RegExp(`<(?:\\w+:)?${e}\\b[^>]*>([^]*?)<\\/(?:\\w+:)?${e}>`))?.[1] || "").matchAll(/<(?:\w+:)?brk\b[^>]*>/g)].map((e) => e[0]).filter((e) => ["1", "true"].includes(t(e, "man")?.trim())).map((e) => Number(t(e, "id") ?? 0)), b = y("rowBreaks"), x = y("colBreaks");
	if (!f && !p && !m && !h && !g && !_ && !v && !b.length && !x.length) return null;
	let S = (e, n) => {
		let r = t(e, n);
		return r == null || r === "" ? void 0 : Number(r);
	}, C = (e, n) => ["1", "true"].includes(t(e, n)), w = [], T = (e) => {
		if (RegExp(`<(?:\\w+:)?${e}\\b[^>]*?/>`).test(u)) return "";
		let t = u.match(RegExp(`<(?:\\w+:)?${e}\\b[^>]*>([^]*?)<\\/(?:\\w+:)?${e}>`))?.[1];
		return t == null ? void 0 : n(t);
	};
	if (typeof _ == "string" && _.length <= 8192) try {
		for (let e of c(_)) {
			let t = a(e.text, e.sheet, e.sheetEnd);
			t && !t.sheetEnd && (!t.sheet || i(t.sheet, s)) && w.push(t);
		}
	} catch {}
	let E = {};
	if (typeof v == "string" && v.length <= 8192) try {
		let e = /* @__PURE__ */ new Set();
		for (let t of c(v)) {
			let n = a(t.text, t.sheet, t.sheetEnd);
			if (!n || n.sheetEnd || n.sheet && !i(n.sheet, s)) continue;
			let r = n.kind === "rows" ? "titleRows" : n.kind === "cols" ? "titleCols" : null;
			r && (e.has(r) ? delete E[r] : E[r] = r === "titleRows" ? [n.r1, n.r2] : [n.c1, n.c2], e.add(r));
		}
	} catch {}
	let D = /<(?:\w+:)?chartsheet\b/.test(u), O = t(f, "orientation");
	return o({
		areas: w,
		...D ? {} : E,
		orientation: D && !["portrait", "landscape"].includes(O) ? "landscape" : O,
		paperSize: S(f, "paperSize"),
		pageOrder: t(f, "pageOrder")?.trim(),
		scale: S(f, "scale"),
		fitToPage: C(h, "fitToPage"),
		fitWidth: S(f, "fitToWidth"),
		fitHeight: S(f, "fitToHeight"),
		firstPageNumber: S(f, "firstPageNumber"),
		useFirstPageNumber: C(f, "useFirstPageNumber"),
		margins: Object.fromEntries([
			"left",
			"right",
			"top",
			"bottom",
			"header",
			"footer"
		].map((e) => [e, S(p, e)])),
		horizontalCentered: C(m, "horizontalCentered"),
		verticalCentered: C(m, "verticalCentered"),
		gridlines: C(m, "gridLines"),
		headings: C(m, "headings"),
		differentFirst: C(g, "differentFirst"),
		differentOddEven: C(g, "differentOddEven"),
		alignWithMargins: !["0", "false"].includes(t(g, "alignWithMargins")?.trim()),
		scaleWithDoc: !["0", "false"].includes(t(g, "scaleWithDoc")?.trim()),
		...D ? {} : {
			rowBreaks: b,
			colBreaks: x
		},
		header: T("oddHeader"),
		footer: T("oddFooter"),
		evenHeader: T("evenHeader"),
		evenFooter: T("evenFooter"),
		firstHeader: T("firstHeader"),
		firstFooter: T("firstFooter")
	});
}
//#endregion
export { s as n, l as t };
