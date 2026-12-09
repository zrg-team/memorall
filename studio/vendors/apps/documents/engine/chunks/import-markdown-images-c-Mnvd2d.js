import { t as e } from "./importers-ZrxpIkQv.js";
import { n as t, r as n, t as r } from "./micromark-extension-gfm-CxNNZFgc.js";
import { imageImportState as i, prepareHtmlImages as a } from "./import-images-Br2EPx3U.js";
//#region src/lib/import-markdown-images.js
function o(o) {
	let s = [{
		node: n(o, {
			extensions: [r()],
			mdastExtensions: [t()]
		}),
		parent: null
	}], c = /* @__PURE__ */ new Map(), l = [];
	for (; s.length;) {
		let { node: e, parent: t } = s.pop();
		if (e.type !== "footnoteDefinition" && (e.type === "definition" && !c.has(e.identifier) && c.set(e.identifier, e), (e.type === "image" || e.type === "imageReference" || e.type === "html" && /<img\b/i.test(e.value)) && l.push({
			node: e,
			parent: t
		}), e.children)) for (let t = e.children.length - 1; t >= 0; t--) s.push({
			node: e.children[t],
			parent: e.type
		});
	}
	if (!l.length) return null;
	let u = i(o), d = [];
	for (let { node: t, parent: n } of l) {
		let r = t.type === "imageReference" ? c.get(t.identifier) : t;
		if (!r) continue;
		let i = t.type === "html" ? t.value : `<img src="${e(r.url)}" alt="${e(t.alt || "")}" title="${e(r.title || "")}">`, s = a(i, u, {
			inlineMarkers: !0,
			imagesOnly: t.type === "html" && ![
				"paragraph",
				"heading",
				"emphasis",
				"strong",
				"link"
			].includes(n)
		});
		if (!s) continue;
		let { start: l, end: f } = t.position, p = s.value;
		if (t.type === "html" && p.includes("\n")) {
			let e = o.lastIndexOf("\n", l.offset - 1) + 1, t = o.slice(e, l.offset).replace(/[^>\t ]/g, " ");
			p = p.replace(/\n/g, `\n${t}`);
		}
		d.push({
			start: l.offset,
			end: f.offset,
			value: p
		});
	}
	if (!d.length) return null;
	for (let e of d.sort((e, t) => t.start - e.start)) o = o.slice(0, e.start) + e.value + o.slice(e.end);
	return {
		value: o,
		...u
	};
}
//#endregion
export { o as prepareMarkdownImages };
