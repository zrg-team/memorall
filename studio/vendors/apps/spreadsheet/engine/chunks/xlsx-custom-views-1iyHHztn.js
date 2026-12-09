import { V as e } from "./tables-DrY4hmEu.js";
import { L as t, M as n, V as r, n as i, t as a, z as o } from "./refs-C5vhAR3V.js";
import { a as s, i as c } from "./xlsx-export-styles-JTrzYxKs.js";
import { a as l, r as u, t as d } from "./xlsx-filter-uDfM8Ftl.js";
import { n as f } from "./print-settings-BwRpGzU-.js";
import { t as p } from "./xlsx-print-CHIyginP.js";
//#region src/core/xlsx-export-print.js
function m(e, t) {
	let n = f(t);
	if (!n) return e;
	let r = {
		firstPageNumber: n.firstPageNumber,
		useFirstPageNumber: Number(n.useFirstPageNumber)
	}, o = [
		["header", "oddHeader"],
		["footer", "oddFooter"],
		["evenHeader", "evenHeader"],
		["evenFooter", "evenFooter"],
		["firstHeader", "firstHeader"],
		["firstFooter", "firstFooter"]
	], l = !n.alignWithMargins || !n.scaleWithDoc || n.differentFirst || n.differentOddEven || o.some(([e]) => n[e] != null) ? c("headerFooter", {
		differentFirst: Number(n.differentFirst),
		differentOddEven: Number(n.differentOddEven),
		alignWithMargins: Number(n.alignWithMargins),
		scaleWithDoc: Number(n.scaleWithDoc)
	}, o.map(([e, t]) => n[e] == null ? "" : c(t, {}, s(n[e]))).join("")) : "";
	if (e = e.replace(/<headerFooter\b[^>]*(?:\/>|>[^]*?<\/headerFooter\s*>)/g, ""), /<chartsheet\b/.test(e)) {
		let t = c("pageMargins", n.margins) + c("pageSetup", {
			paperSize: n.paperSize,
			orientation: n.orientation,
			...r
		}) + l;
		return e.replace(/<drawing\b|<\/chartsheet>/, (e) => t + e);
	}
	let u = c("pageSetUpPr", { fitToPage: Number(n.fitToPage) });
	e = /<sheetPr\b[^>]*\/>/.test(e) ? e.replace(/<sheetPr\b([^>]*?)\/>/, `<sheetPr$1>${u}</sheetPr>`) : /<sheetPr\b/.test(e) ? e.replace("</sheetPr>", `${u}</sheetPr>`) : e.replace(/(<worksheet\b[^>]*>)/, `$1<sheetPr>${u}</sheetPr>`), e = e.replace(/<(?:printOptions|pageMargins|pageSetup)\b[^>]*\/>/g, "").replace(/<(rowBreaks|colBreaks)\b[^>]*(?:\/>|>[^]*?<\/\1\s*>)/g, "");
	let d = (e, t, n) => t?.length ? c(e, {
		count: t.length,
		manualBreakCount: t.length
	}, t.map((e) => c("brk", {
		id: e,
		max: n,
		man: 1
	})).join("")) : "", p = c("printOptions", {
		horizontalCentered: Number(n.horizontalCentered),
		verticalCentered: Number(n.verticalCentered),
		gridLines: Number(n.gridlines),
		headings: Number(n.headings)
	}) + c("pageMargins", n.margins) + c("pageSetup", {
		paperSize: n.paperSize,
		orientation: n.orientation,
		pageOrder: n.pageOrder,
		scale: n.scale,
		fitToWidth: n.fitWidth,
		fitToHeight: n.fitHeight,
		...r
	}) + l + d("rowBreaks", n.rowBreaks, a) + d("colBreaks", n.colBreaks, i);
	return e.replace(/<headerFooter\b|<rowBreaks\b|<colBreaks\b|<customProperties\b|<cellWatches\b|<ignoredErrors\b|<smartTags\b|<drawing\b|<legacyDrawing\b|<picture\b|<oleObjects\b|<controls\b|<webPublishItems\b|<tableParts\b|<extLst\b|<\/worksheet>/, (e) => p + e);
}
//#endregion
//#region src/core/xlsx-custom-views.js
var h = {
	pageLayout: "pageLayout",
	pageBreak: "pageBreakPreview"
}, g = (t, n, r) => {
	let i = e(t, n)?.trim();
	return i == null ? r : i === "1" || i === "true";
};
function _(e, t, i) {
	let a = t.frozenRows || t.frozenCols, o = t.frozenOrigin || {
		r: 0,
		c: 0
	}, s = t.origin || {
		r: o.r + t.frozenRows,
		c: o.c + t.frozenCols
	}, l = a ? t.frozenRows && t.frozenCols ? "bottomRight" : t.frozenRows ? "bottomLeft" : "topRight" : null, d = a ? c("pane", {
		xSplit: t.frozenCols || null,
		ySplit: t.frozenRows || null,
		topLeftCell: n(Math.max(o.r + t.frozenRows, s.r), Math.max(o.c + t.frozenCols, s.c)),
		activePane: l,
		state: "frozen"
	}) : "";
	if (t.selection && (d += c("selection", {
		pane: l,
		activeCell: n(t.selection.active.r, t.selection.active.c),
		activeCellId: t.selection.ranges.length > 1 ? t.selection.activeRange : null,
		sqref: t.selection.ranges.map(r).join(" ")
	})), e.print && t.printSettings && i.kind !== "chart") {
		let e = m("<worksheet></worksheet>", t.printSettings);
		for (let t of [
			"rowBreaks",
			"colBreaks",
			"pageMargins",
			"printOptions",
			"pageSetup",
			"headerFooter"
		]) d += e.match(RegExp(`<${t}\\b[^>]*?(?:/>|>[^]*?</${t}>)`))?.[0] || "";
	}
	let f = e.hidden ? t.filter : null;
	f && (d += c("autoFilter", { ref: r(f.range) }, u({
		...f,
		hiddenButtons: f.hiddenButtons || []
	}) || null));
	let p = a ? o : s;
	return c("customSheetView", {
		guid: e.id,
		scale: Math.round((t.zoom || 1) * 100) === 100 ? null : Math.round(t.zoom * 100),
		showGridLines: t.gridlines === !1 ? 0 : null,
		showRowCol: t.headers === !1 ? 0 : null,
		zeroValues: t.zeros === !1 ? 0 : null,
		fitToPage: e.print && t.printSettings?.fitToPage ? 1 : null,
		filter: f ? 1 : null,
		showAutoFilter: f ? 1 : null,
		state: t.sheetHidden ? "hidden" : null,
		view: h[t.mode] || null,
		topLeftCell: p.r || p.c ? n(p.r, p.c) : null
	}, d || null);
}
function v(e, t, n) {
	e = e.replace(/<customSheetViews\b[^>]*>[\s\S]*?<\/customSheetViews>/g, "");
	let r = t.filter((e) => e.sheets[n.id]).map((e) => _(e, e.sheets[n.id], n));
	if (!r.length) return e;
	let i = n.kind === "chart" ? null : c("customSheetViews", {}, r.join(""));
	return i ? e.replace(/<(?:mergeCells|phoneticPr|conditionalFormatting|dataValidations|hyperlinks|printOptions|pageMargins|pageSetup|headerFooter|rowBreaks|colBreaks|customProperties|cellWatches|ignoredErrors|smartTags|drawing|legacyDrawing|legacyDrawingHF|picture|oleObjects|controls|webPublishItems|tableParts|extLst)\b|<\/worksheet>/, (e) => i + e) : e;
}
function y(t, n, r) {
	if (t = t.replace(/<customWorkbookViews\b[^>]*>[\s\S]*?<\/customWorkbookViews>/g, ""), !n.length) return t;
	let i = [...t.matchAll(/<sheet\b[^>]*>/g)].map((t) => Number(e(t[0], "sheetId"))), a = n.map((e) => c("customWorkbookView", {
		name: e.name,
		guid: e.id,
		includePrintSettings: e.print ? null : 0,
		includeHiddenRowCol: e.hidden ? null : 0,
		maximized: 1,
		windowWidth: 1600,
		windowHeight: 900,
		activeSheetId: i[Math.max(0, r.sheets.findIndex((t) => t.id === e.activeSheetId))] || 1
	})).join("");
	return t.replace(/<(?:pivotCaches|smartTagPr|smartTagTypes|webPublishing|fileRecoveryPr|webPublishObjects|extLst)\b|<\/workbook>/, (e) => c("customWorkbookViews", {}, a) + e);
}
function b(n, r) {
	let i = n.match(/<(?:\w+:)?customSheetView\b[^>]*>/)[0], a = Number(e(i, "scale") ?? 100), s = {
		zoom: a >= 10 && a <= 400 ? a / 100 : 1,
		mode: {
			pageLayout: "pageLayout",
			pageBreakPreview: "pageBreak"
		}[e(i, "view")] || "normal",
		gridlines: g(i, "showGridLines", !0),
		headers: g(i, "showRowCol", !0),
		zeros: g(i, "zeroValues", !0),
		sheetHidden: /^(hidden|veryHidden)$/.test(e(i, "state") || ""),
		frozenRows: 0,
		frozenCols: 0
	}, c = t(e(i, "topLeftCell")), u = n.match(/<(?:\w+:)?pane\b[^>]*>/)?.[0];
	if (u && /^frozen/.test(e(u, "state") || "")) {
		s.frozenRows = Math.max(0, Math.trunc(Number(e(u, "ySplit")) || 0)), s.frozenCols = Math.max(0, Math.trunc(Number(e(u, "xSplit")) || 0)), c && (c.r || c.c) && (s.frozenOrigin = {
			r: s.frozenRows ? c.r : 0,
			c: s.frozenCols ? c.c : 0
		});
		let n = t(e(u, "topLeftCell"));
		n && (s.origin = {
			r: n.r,
			c: n.c
		});
	} else c && (s.origin = {
		r: c.r,
		c: c.c
	});
	let f = n.match(/<(?:\w+:)?selection\b[^>]*>/)?.[0];
	if (f) {
		let n = t(e(f, "activeCell")), r = (e(f, "sqref") || "").trim().split(/\s+/).map(o).filter(Boolean), i = l({
			active: n,
			ranges: r.length ? r : n ? [{
				r1: n.r,
				c1: n.c,
				r2: n.r,
				c2: n.c
			}] : [],
			activeRange: Number(e(f, "activeCellId") || 0)
		});
		i && (s.selection = i);
	}
	let m = p(`<worksheet>${n.replace(/^<[^>]*>|<\/[^>]*>$/g, "")}</worksheet>`, [], r, -1);
	m && (s.printSettings = m);
	let h = n.match(/<(?:\w+:)?autoFilter\b[^>]*?(?:\/>|>[\s\S]*?<\/(?:\w+:)?autoFilter>)/)?.[0], _ = h && o(e(h, "ref"));
	return _ && (s.filter = {
		range: _,
		criteria: d(h.replace(/^<[^>]*>|<\/[^>]*>$/g, ""), _) || {}
	}), s;
}
function x(t, n, r, i = null) {
	let a = [...(t || "").replace(/<!--[\s\S]*?-->/g, "").matchAll(/<(?:\w+:)?customWorkbookView\b[^>]*>/g)].map((e) => e[0]);
	if (!a.length) return [];
	let o = [...t.matchAll(/<(?:\w+:)?sheet\b[^>]*>/g)].map((e) => e[0]), s = new Map(n.map((e) => [e, r(e) || ""])), c = new Map((Array.isArray(i) ? i : []).filter((e) => typeof e?.id == "string").map((e) => [e.id.toUpperCase(), e]));
	return a.map((t) => {
		let r = (e(t, "guid") || "").toUpperCase(), i = e(t, "name");
		if (!/^\{[0-9A-F-]{36}\}$/.test(r) || !i) return null;
		let a = o.find((n) => e(n, "sheetId") === e(t, "activeSheetId")), l = {
			id: r,
			name: i,
			print: g(t, "includePrintSettings", !0),
			hidden: g(t, "includeHiddenRowCol", !0),
			activeSheet: a ? e(a, "name") : n[0],
			sheets: {}
		};
		for (let [t, n] of s) {
			let i = [...n.matchAll(/<(?:\w+:)?customSheetView\b[^>]*?(?:\/>|>[\s\S]*?<\/(?:\w+:)?customSheetView>)/g)].map((e) => e[0]).find((t) => (e(t.match(/^<[^>]*>/)[0], "guid") || "").toUpperCase() === r);
			i && (l.sheets[t] = b(i, t));
		}
		let u = c.get(r);
		if (u?.sheets && typeof u.sheets == "object") for (let [e, t] of Object.entries(u.sheets)) l.sheets[e] && (l.sheets[e] = t);
		return Object.keys(l.sheets).length ? l : null;
	}).filter(Boolean);
}
//#endregion
export { x as readXlsxCustomViews, m as t, v as writeXlsxSheetCustomViews, y as writeXlsxWorkbookCustomViews };
