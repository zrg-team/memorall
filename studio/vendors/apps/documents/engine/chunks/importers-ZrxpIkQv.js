function e(e) {
	return [...e.querySelectorAll("tr")].filter((t) => t.closest("table") === e);
}
function t(e) {
	return [...e.children].filter((e) => e.matches("td, th"));
}
function n(n) {
	let r = e(n);
	if (r.length !== 1 || t(r[0]).length !== 1) return !1;
	let [i] = t(r[0]);
	if (!i.querySelector("table")) return !1;
	let a = n.ownerDocument;
	if ([...i.childNodes].some((e) => e.nodeType === 1 && /^(p|div|ul|ol|table|h[1-6]|pre|blockquote|dl|hr)$/i.test(e.tagName))) n.replaceWith(...i.childNodes);
	else {
		let e = a.createElement("p");
		e.append(...i.childNodes), n.replaceWith(e);
	}
	return !0;
}
function r(n) {
	let r = n.ownerDocument, i = e(n).map((e) => {
		let n = r.createElement("p");
		return t(e).forEach((e, t) => {
			t && n.append(r.createTextNode(" | ")), n.append(...e.childNodes);
		}), n;
	});
	n.replaceWith(...i);
}
function i(n) {
	let r = e(n);
	if (!r.some((e) => t(e).some((e) => e.hasAttribute("rowspan")))) return;
	let i = n.ownerDocument, a = [];
	r.forEach((e, n) => {
		let o = t(e), s = a.filter((e) => e.rowsLeft > 0).sort((e, t) => e.column - t.column), c = 0, l = 0, u = [];
		for (; l < o.length || s.some((e) => e.column >= c);) {
			let t = s.find((e) => e.column === c);
			if (t) {
				let n = i.createElement(o[0]?.tagName.toLowerCase() === "th" ? "th" : "td");
				t.span > 1 && n.setAttribute("colspan", String(t.span));
				let r = o[l] || null;
				e.insertBefore(n, r), c += t.span, --t.rowsLeft;
				continue;
			}
			if (l >= o.length) {
				let e = s.find((e) => e.column > c && e.rowsLeft > 0);
				if (!e) break;
				c = e.column;
				continue;
			}
			let a = o[l++], d = Math.max(1, Number.parseInt(a.getAttribute("colspan") || "1", 10) || 1), f = a.getAttribute("rowspan");
			if (f != null) {
				let e = Number.parseInt(f, 10), t = e === 0 ? r.length - n : Math.max(1, e || 1);
				a.removeAttribute("rowspan"), t > 1 && u.push({
					column: c,
					span: d,
					rowsLeft: t - 1
				});
			}
			c += d;
		}
		a = [...s.filter((e) => e.rowsLeft > 0), ...u];
	});
}
function a(e) {
	for (let t of [...e.querySelectorAll("table")]) t.isConnected && n(t);
	for (let t of [...e.querySelectorAll("table")].reverse()) if (t.isConnected) {
		if (t.parentElement?.closest("table")) {
			r(t);
			continue;
		}
		i(t);
	}
}
//#endregion
//#region src/lib/import-markup.js
var o = (e) => e.hasAttribute("hidden") || /(?:^|;)\s*display\s*:\s*none\b/i.test(e.getAttribute("style") || "");
function s(e) {
	let t = e.ownerDocument;
	for (let t of [...e.querySelectorAll("[hidden], [style*=\"display\"]")]) t.isConnected && o(t) && t.remove();
	let n = (e) => [...e.children].flatMap((e) => e.tagName === "DIV" ? n(e) : [e]);
	for (let r of [...e.querySelectorAll("dl")].reverse()) {
		let e = [];
		for (let i of n(r)) if (i.tagName === "DT") {
			let n = t.createElement("p"), r = t.createElement("b");
			r.append(...i.childNodes), n.append(r), e.push(n);
		} else if (i.tagName === "DD") {
			let n = t.createElement("p");
			n.append(...i.childNodes), e.push(n);
		} else e.push(i);
		r.replaceWith(...e);
	}
	for (let n of [...e.querySelectorAll("table > caption")]) {
		let e = t.createElement("p");
		e.setAttribute("style", "text-align:center");
		let r = t.createElement("i");
		r.append(...n.childNodes), e.append(r), n.closest("table").before(e), n.remove();
	}
	for (let n of [...e.querySelectorAll("input[type=\"checkbox\"]")]) n.replaceWith(t.createTextNode(n.checked || n.hasAttribute("checked") ? "☑ " : "☐ "));
	c(e);
}
function c(e) {
	let t = (e) => {
		let t = 0;
		for (let n = e.parentElement?.closest("li"); n; n = n.parentElement?.closest("li")) t++;
		return t;
	};
	for (let n = 0; n < 100; n++) {
		let n = [...e.querySelectorAll("ul, ol")].filter((e) => t(e) >= 9);
		if (!n.length) return;
		for (let e of n) {
			let t = e.parentElement?.closest("li");
			t?.parentElement && (t.after(...[...e.children].filter((e) => e.tagName === "LI")), e.remove());
		}
	}
}
//#endregion
//#region src/lib/importers.js
async function l(e) {
	let { convertHanword: t } = await import("./hwp-CP3j7tTE.js");
	return t(e);
}
var u = (e) => String(e).replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function d(e, { preserveFallback: t = !1 } = {}) {
	let n = String(e ?? "");
	if (typeof DOMParser > "u") return n.replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, "");
	let r = new DOMParser().parseFromString(n, "text/html");
	r.body && s(r.body);
	for (let e of r.querySelectorAll("script, style, noscript, template, iframe, object, embed, svg, canvas, nav, form, button, input, select, textarea" + (t ? ", video, audio" : ""))) e.matches("form") || t && !e.matches("script, style, noscript, template") ? e.replaceWith(...e.childNodes) : e.remove();
	if (n.includes("&#")) {
		let e = r.createTreeWalker(r.body, 4);
		for (; e.nextNode();) {
			let t = e.currentNode.data;
			/[\r\x00-\x08\x0b\x0c\x0e-\x1f\x7f\ufffe\uffff]/.test(t) && (e.currentNode.data = t.replace(/[\r\x0b\x0c]/g, " ").replace(/[\x00-\x08\x0e-\x1f\x7f\ufffe\uffff]/g, ""));
		}
	}
	r.body?.querySelector("table") && a(r.body);
	for (let e of r.querySelectorAll("pre")) e.firstChild?.nodeType === 3 && e.firstChild.data.startsWith("\n") && e.prepend(r.createComment(""));
	return r.body ? r.body.innerHTML : n;
}
//#endregion
export { d as n, l as r, u as t };
