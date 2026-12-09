import { n as e } from "./importers-ZrxpIkQv.js";
import { n as t, r as n, t as r } from "./micromark-extension-gfm-CxNNZFgc.js";
//#region src/lib/import-markdown-inline-html.js
async function i(i) {
	if (typeof DOMParser > "u") return null;
	i = i.replace(/\r\n?/g, "\n");
	let a = n(i, {
		extensions: [r()],
		mdastExtensions: [t()]
	}), o = [{
		node: a,
		parent: null
	}], s = !1;
	for (; o.length;) {
		let { node: e, parent: t } = o.pop();
		if (e.type !== "footnoteDefinition") {
			if (e.type === "html" && ![
				"root",
				"listItem",
				"blockquote"
			].includes(t)) {
				s = !0;
				break;
			}
			if (e.children) for (let t of e.children) o.push({
				node: t,
				parent: e.type
			});
		}
	}
	if (!s) return null;
	let [{ defaultHandlers: c, toHast: l }, { toHtml: u }] = await Promise.all([import("../engine.js").then((e) => e.n), import("../engine.js").then((e) => e.t)]), d = u(l(a, {
		allowDangerousHtml: !0,
		handlers: {
			footnoteReference: () => [],
			text(e, t) {
				return c.text(e, t.value.includes("\r") ? {
					...t,
					value: t.value.replaceAll("\r", " ")
				} : t);
			},
			tableRow(e, t, n) {
				let r = n?.type === "table" ? n.align : null;
				return r && t.children.length > r.length && (n = {
					...n,
					align: Array.from({ length: t.children.length }, (e, t) => r[t] || null)
				}), c.tableRow(e, t, n);
			}
		}
	}), { allowDangerousHtml: !0 });
	return e(d, { preserveFallback: !0 });
}
//#endregion
export { i as markdownWithInlineHtml };
