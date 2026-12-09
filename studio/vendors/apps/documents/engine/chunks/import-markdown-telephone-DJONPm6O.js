import { t as e } from "./importers-ZrxpIkQv.js";
import { n as t, r as n, t as r } from "./micromark-extension-gfm-CxNNZFgc.js";
import { n as i } from "./import-telephone-Bl9UFGWm.js";
//#region src/lib/import-markdown-telephone.js
function a(a, o) {
	let s = [{
		node: n(a, {
			extensions: [r()],
			mdastExtensions: [t()]
		}),
		note: !1
	}], c = /* @__PURE__ */ new Map(), l = [];
	for (; s.length;) {
		let { node: e, note: t } = s.pop();
		if (e.type === "definition" && !c.has(e.identifier) && c.set(e.identifier, e), !t && (e.type === "link" || e.type === "linkReference") && l.push(e), e.children) for (let n = e.children.length - 1; n >= 0; n--) s.push({
			node: e.children[n],
			note: t || e.type === "footnoteDefinition"
		});
	}
	let u = [];
	for (let t of l) {
		let n = t.type === "linkReference" ? c.get(t.identifier) : t, r = n && i(a, n.url, o);
		if (!r) continue;
		let { start: s, end: l } = t.position, d;
		if (a[s.offset] === "<") d = e(t.children.map((e) => e.value || "").join("")).replace(/[\\`*_{}[\]()#+.!|~-]/g, "\\$&");
		else {
			let e = t.children.at(-1)?.position.end.offset ?? s.offset + 1;
			if (a[s.offset] !== "[" || a[e] !== "]") throw Error("Could not locate an imported telephone link label");
			d = a.slice(s.offset + 1, e);
		}
		let f = n.title == null ? "" : ` "${n.title.replace(/\\/g, "\\\\").replace(/"/g, "\\\"")}"`;
		u.push({
			start: s.offset,
			end: l.offset,
			value: `[${d}](${r}${f})`
		});
	}
	for (let e of u.reverse()) a = a.slice(0, e.start) + e.value + a.slice(e.end);
	return a;
}
//#endregion
export { a as prepareMarkdownTelephone };
