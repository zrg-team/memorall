import { I as e, L as t, Ot as n, P as r, R as i, tt as a } from "./tables-DrY4hmEu.js";
import { i as o } from "./xlsx-export-styles-JTrzYxKs.js";
//#region src/core/data-model.js
var s = 357913944, c = 16777216;
function l(e) {
	return !e || e.version !== 1 || typeof e.archive != "string" || !e.archive.length || e.archive.length > s || e.archive.length % 4 || !/^[A-Za-z0-9+/]*={0,2}$/.test(e.archive) || typeof e.modelXml != "string" || e.modelXml.length > c || typeof e.connectionsXml != "string" || e.connectionsXml.length > c ? null : {
		version: 1,
		archive: e.archive,
		modelXml: e.modelXml,
		connectionsXml: e.connectionsXml
	};
}
function u(e) {
	let t = l(e);
	if (!t) throw Error("Invalid Data Model storage");
	if (typeof Uint8Array.fromBase64 == "function") return Uint8Array.fromBase64(t.archive);
	let n = t.archive.endsWith("==") ? 2 : +!!t.archive.endsWith("="), r = new Uint8Array(t.archive.length / 4 * 3 - n);
	for (let e = 0, n = 0; e < t.archive.length; e += 32768) {
		let i = atob(t.archive.slice(e, e + 32768));
		for (let e = 0; e < i.length; e++) r[n++] = i.charCodeAt(e);
	}
	return r;
}
function d(e) {
	if (typeof e.toBase64 == "function") return e.toBase64();
	let t = [];
	for (let n = 0; n < e.length; n += 24576) t.push(btoa(String.fromCharCode(...e.subarray(n, n + 24576))));
	return t.join("");
}
//#endregion
//#region src/core/xlsx-data-model.js
var f = /* @__PURE__ */ n({
	inspectDataModel: () => C,
	readXlsxDataModel: () => S,
	writeXlsxDataModel: () => w
}), p = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", m = "http://schemas.microsoft.com/office/spreadsheetml/2010/11/main", h = "http://schemas.openxmlformats.org/package/2006/relationships", g = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/", _ = "{FCE2AD5D-F65C-4FA6-A056-5C36A1767C68}", v = new TextDecoder();
function y(e, t) {
	if (!t || /[?#]|^[a-z][\w+.-]*:|^\/\//i.test(t)) return null;
	let n = t.startsWith("/") ? [] : e.split("/").slice(0, -1);
	for (let e of t.split("/")) if (!(!e || e === ".")) {
		if (e === "..") {
			if (!n.length) return null;
			n.pop();
		} else n.push(e);
	}
	return n.join("/");
}
function b(t, n) {
	let i = n.lastIndexOf("/"), a = `${n.slice(0, i + 1)}_rels/${n.slice(i + 1)}.rels`, o = t.files?.[a]?.content;
	return o ? r(e(v.decode(o)), "Relationship", h) : [];
}
function x(e, t, n) {
	let r = b(e, t).find((e) => e.getAttribute("Type") === g + n && e.getAttribute("TargetMode") !== "External");
	return r ? y(t, r.getAttribute("Target")) : null;
}
function S(t) {
	let n = t.Directory?.workbooks?.[0]?.replace(/^\//, "") || "xl/workbook.xml", r = t.files?.[n]?.content;
	if (!r) return null;
	let a = x(t, n, "powerPivotData");
	if (!a) return null;
	let o = t.files?.[a]?.content;
	if (!o) throw Error("Missing embedded Data Model part");
	let s = e(v.decode(r)), c = Array.from(s.getElementsByTagNameNS(m, "dataModel"));
	if (c.length > 1) throw Error("Duplicate workbook Data Models");
	let u = x(t, n, "connections"), f = u && t.files?.[u]?.content, p = l({
		version: 1,
		archive: d(o),
		modelXml: i(c[0]),
		connectionsXml: f ? v.decode(f) : ""
	});
	if (!p) throw Error("Embedded Data Model exceeds storage limit");
	return p;
}
function C(n) {
	let i = t(u(n)), o = n.modelXml ? e(n.modelXml) : null, s = n.connectionsXml ? e(n.connectionsXml) : null, c = r(s, "connection", p).map((e) => {
		let t = Array.from(e.getElementsByTagNameNS(m, "connection"))[0], n = r(t, "rangePr", m)[0];
		return {
			id: e.getAttribute("id"),
			name: a(e.getAttribute("name")),
			type: e.getAttribute("type"),
			sourceId: a(t?.getAttribute("id") || ""),
			model: ["1", "true"].includes(t?.getAttribute("model")),
			sourceName: a(n?.getAttribute("sourceName") || "")
		};
	}), l = Array.from(o?.getElementsByTagNameNS(m, "modelTable") || []).map((e) => ({
		id: a(e.getAttribute("id")),
		name: a(e.getAttribute("name")),
		connection: a(e.getAttribute("connection"))
	}));
	return {
		...i,
		bindings: {
			tables: l,
			connections: c
		}
	};
}
function w(t, n, { get: r, set: a, binary: s, contentType: c }) {
	if (!l(t)) return n;
	let d = "/xl/model/item.data";
	s(d, u(t)), c(d, "application/vnd.openxmlformats-officedocument.model+data");
	let f = r("/xl/_rels/workbook.xml.rels"), p = new Set(Array.from(e(f).getElementsByTagNameNS(h, "Relationship"), (e) => e.getAttribute("Id"))), v = (e, t, n) => {
		let r = e, i = 1;
		for (; p.has(r);) r = e + i++;
		p.add(r), f = f.replace("</Relationships>", o("Relationship", {
			Id: r,
			Type: g + t,
			Target: n
		}) + "</Relationships>");
	};
	if (v("puterDataModel", "powerPivotData", "model/item.data"), t.connectionsXml && (a("/xl/connections.xml", t.connectionsXml), c("/xl/connections.xml", "application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml"), v("puterModelConnections", "connections", "connections.xml")), a("/xl/_rels/workbook.xml.rels", f), t.modelXml) {
		let r = e(t.modelXml);
		if (r.localName !== "dataModel" || r.namespaceURI !== m) throw Error("Invalid Data Model bindings");
		let a = o("ext", { uri: _ }, i(r));
		n = n.includes("</extLst>") ? n.replace("</extLst>", a + "</extLst>") : n.replace("</workbook>", `<extLst>${a}</extLst></workbook>`);
	}
	return n;
}
//#endregion
export { l as a, d as i, f as n, u as r, C as t };
