import { H as e, V as t, X as n } from "./tables-DrY4hmEu.js";
import { a as r, i } from "./xlsx-export-styles-JTrzYxKs.js";
//#region src/core/xlsx-rich-values.js
var a = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", o = "http://schemas.microsoft.com/office/spreadsheetml/2017/richdata", s = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/", c = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>", l = (e) => n(e?.replace(/^<[^>]+>|<\/[^>]+>$/g, "")) || "", u = (e, n) => /^\d+$/.test(t(e, n) || "") ? Number(t(e, n)) : NaN, d = /* @__PURE__ */ new Map([
	[8, "#SPILL!"],
	[9, "#CONNECT!"],
	[10, "#BLOCKED!"],
	[11, "#UNKNOWN!"],
	[12, "#FIELD!"],
	[13, "#CALC!"]
]), f = new Map([...d].map(([e, t]) => [t, e]));
function p(e, t) {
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
function m(n) {
	let r = n.files || {}, i = new TextDecoder(), a = (e) => r[e]?.content ? i.decode(r[e].content).replace(/<!--[\s\S]*?-->/g, "") : "", o = (n, r, i) => {
		if (!n) return null;
		let o = n.lastIndexOf("/"), s = a(`${n.slice(0, o + 1)}_rels/${n.slice(o + 1)}.rels`), c = e(s, "Relationship").find((e) => t(e, "Type")?.endsWith(`/${r}`) && (!i || t(e, "Id") === i) && t(e, "TargetMode") !== "External");
		return c ? p(n, t(c, "Target")) : null;
	}, s = a(o("xl/workbook.xml", "sheetMetadata")), c = e(e(s, "metadataTypes")[0], "metadataType").findIndex((e) => t(e, "name") === "XLRICHVALUE") + 1;
	if (!c) return /* @__PURE__ */ new Map();
	let f = e(s, "futureMetadata").find((e) => t(e, "name") === "XLRICHVALUE"), m = e(f, "bk").map((t) => u(e(t, "rvb")[0], "i")), h = e(a(o("xl/workbook.xml", "rdRichValueStructure")), "s"), g = e(a(o("xl/workbook.xml", "rdRichValue")), "rv"), _ = o("xl/workbook.xml", "richValueRel"), v = e(a(_), "rel"), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map();
	for (let [n, i] of e(e(s, "valueMetadata")[0], "bk").entries()) {
		let a = e(i, "rc").find((e) => u(e, "t") === c), s = a && g[m[u(a, "v")]], f = s && h[u(s, "s")];
		if (t(f, "t") === "_error") {
			let r = e(f, "k").findIndex((e) => t(e, "n") === "errorType" && t(e, "t") === "i"), i = r >= 0 ? l(e(s, "v")[r]).trim() : "", a = /^\+?\d+$/.test(i) && d.get(Number(i));
			a && y.set(n + 1, { error: a });
			continue;
		}
		if (t(f, "t") !== "_localImage") continue;
		let p = e(f, "k"), x = p.findIndex((e) => t(e, "n") === "_rvRel:LocalImageIdentifier");
		if (x < 0) continue;
		let S = p.findIndex((e) => t(e, "n") === "Text"), C = S >= 0 ? l(e(s, "v")[S]).trim().slice(0, 2e3) : "", w = l(e(s, "v")[x]);
		if (!/^\d+$/.test(w)) continue;
		let T = v[Number(w)];
		if (!T || !t(T, "r:id")) continue;
		let E = o(_, "image", t(T, "r:id")), D = r[E]?.content, O = {
			png: "png",
			jpg: "jpeg",
			jpeg: "jpeg",
			gif: "gif",
			webp: "webp"
		}[E?.split(".").pop().toLowerCase()];
		if (!(!D?.length || D.length > 16777216 || !O)) {
			if (!b.has(E)) {
				let e = "";
				for (let t = 0; t < D.length; t += 8192) e += String.fromCharCode(...D.subarray(t, t + 8192));
				b.set(E, {
					image: `data:image/${O};base64,${btoa(e)}`,
					fit: "contain"
				});
			}
			y.set(n + 1, C ? {
				...b.get(E),
				alt: C
			} : b.get(E));
		}
	}
	return y;
}
function h({ get: n, set: u, binary: d, contentType: p }) {
	let m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), v = (e, t) => {
		let n = `${e}|${t.map(([e, t]) => `${e}:${t}`).join(",")}`;
		return _.has(n) || _.set(n, {
			index: _.size,
			xml: i("s", { t: e }, t.map(([e, t]) => i("k", {
				n: e,
				t
			})).join(""))
		}), _.get(n).index;
	}, y = (e, t, n) => e.replace(/^<c\b[^>]*>/, (e) => e.replace(n ? /\s(?:t|vm)="[^"]*"/g : /\svm="[^"]*"/g, "").replace(/>$/, `${n ? " t=\"e\"" : ""} vm="${t + 1}">`));
	return {
		sheet: (n, r) => n.replace(/<c\b[^>]*>[\s\S]*?<\/c>/g, (n) => {
			let i = r.get(t(n, "r")), a = /^data:image\/(png|jpeg|gif|webp);base64,([a-z\d+/=]+)$/i.exec(i?.image || ""), o = !a && /^https?:\/\/[^\s"<>]{1,2000}$/i.test(i?.image || "") ? i.image : null, s = t(n, "t") === "e" && f.get(l(e(n, "v")[0]));
			if (s) {
				let e = `error:${s}`;
				return m.has(e) || m.set(e, {
					index: m.size,
					structure: v("_error", [["errorType", "i"]]),
					values: [String(s)]
				}), y(n, m.get(e).index, !1).replace(/<v\b[^>]*>[\s\S]*?<\/v>/, "<v>#VALUE!</v>");
			}
			if ((!a || a[2].length > 224e5) && !o) return n;
			let c = typeof i.alt == "string" ? i.alt.slice(0, 2e3) : "", u = i.computed ? i.origin || 4 : 5, d;
			if (o) {
				g.has(o) || g.set(o, g.size);
				let e = {
					contain: 0,
					stretch: 1,
					original: 2
				}[i.fit] ?? 0, t = [
					["WebImageIdentifier", "i"],
					["CalcOrigin", "i"],
					["ComputedImage", "b"],
					["ImageSizing", "i"],
					...c ? [["Text", "s"]] : []
				];
				d = {
					structure: v("_webimage", t),
					values: [
						String(g.get(o)),
						String(u),
						i.computed ? "1" : "0",
						String(e),
						...c ? [c] : []
					]
				};
			} else {
				h.has(i.image) || h.set(i.image, {
					index: h.size,
					mime: a[1],
					data: a[2]
				});
				let e = [
					["_rvRel:LocalImageIdentifier", "i"],
					["CalcOrigin", "i"],
					...c ? [["Text", "s"]] : []
				];
				d = {
					structure: v("_localImage", e),
					values: [
						String(h.get(i.image).index),
						String(u),
						...c ? [c] : []
					]
				};
			}
			let p = `${d.structure}:${JSON.stringify(d.values)}`;
			m.has(p) || m.set(p, {
				index: m.size,
				...d
			});
			let _ = m.get(p).index;
			return y(n, _, !0).replace(/<v\b[^>]*>[\s\S]*?<\/v>|<is\b[^>]*>[\s\S]*?<\/is>/g, "").replace("</c>", "<v>#VALUE!</v></c>");
		}),
		finish: () => {
			if (!m.size) return;
			let t = "/xl/richData/", l = [], f = [], v = [], y = [], b = [];
			for (let { index: e, mime: t, data: n } of h.values()) {
				let r = `/xl/media/cellImage${e + 1}.${t === "jpeg" ? "jpg" : t}`;
				d(r, Uint8Array.from(atob(n), (e) => e.charCodeAt(0))), p(r, `image/${t}`), f.push(i("rel", { "r:id": `rId${e + 1}` })), v.push(i("Relationship", {
					Id: `rId${e + 1}`,
					Type: `${s}image`,
					Target: `../media/${r.split("/").pop()}`
				}));
			}
			for (let [e, t] of g) y.push(i("webImageSrd", {}, i("address", { "r:id": `rId${t + 1}` }))), b.push(i("Relationship", {
				Id: `rId${t + 1}`,
				Type: `${s}hyperlink`,
				Target: e,
				TargetMode: "External"
			}));
			for (let { structure: e, values: t } of m.values()) l.push(i("rv", { s: e }, t.map((e) => i("v", {}, r(e))).join("")));
			let x = [..._.values()].sort((e, t) => e.index - t.index).map((e) => e.xml), S = [
				[
					"rdrichvalue.xml",
					"rdRichValue",
					"application/vnd.ms-excel.rdrichvalue+xml",
					i("rvData", {
						xmlns: o,
						count: m.size
					}, l.join(""))
				],
				[
					"rdrichvaluestructure.xml",
					"rdRichValueStructure",
					"application/vnd.ms-excel.rdrichvaluestructure+xml",
					i("rvStructures", {
						xmlns: o,
						count: x.length
					}, x.join(""))
				],
				[
					"richValueRel.xml",
					"richValueRel",
					"application/vnd.ms-excel.richvaluerel+xml",
					i("richValueRels", {
						xmlns: "http://schemas.microsoft.com/office/spreadsheetml/2022/richvaluerel",
						"xmlns:r": s.slice(0, -1)
					}, f.join(""))
				],
				[
					"rdRichValueWebImage.xml",
					"rdRichValueWebImage",
					"application/vnd.ms-excel.rdrichvaluewebimage+xml",
					i("webImagesSrd", {
						xmlns: "http://schemas.microsoft.com/office/spreadsheetml/2020/richdatawebimage",
						"xmlns:r": s.slice(0, -1)
					}, y.join(""))
				],
				[
					"rdRichValueTypes.xml",
					"rdRichValueTypes",
					"application/vnd.ms-excel.rdrichvaluetypes+xml",
					i("rvTypesInfo", { xmlns: "http://schemas.microsoft.com/office/spreadsheetml/2017/richdata2" }, i("global", {}, i("keyFlags", {}, [
						"_Self",
						"_DisplayString",
						"_Flags",
						"_Format",
						"_SubLabel",
						"_Attribution",
						"_Icon",
						"_Display",
						"_CanonicalPropertyNames",
						"_ClassificationId"
					].map((e) => i("key", { name: e }, (e === "_Self" ? i("flag", {
						name: "ExcludeFromFile",
						value: 1
					}) : "") + i("flag", {
						name: "ExcludeFromCalcComparison",
						value: 1
					}))).join(""))))
				]
			], C = n("/xl/_rels/workbook.xml.rels");
			for (let [e, n, r, a] of S) {
				if (n === "richValueRel" && !h.size || n === "rdRichValueWebImage" && !g.size) continue;
				u(t + e, c + a), p(t + e, r);
				let o = n === "richValueRel" ? "2022/10" : n === "rdRichValueWebImage" ? "2020/07" : "2017/06";
				C = C.replace("</Relationships>", i("Relationship", {
					Id: `puter_${n}`,
					Type: `http://schemas.microsoft.com/office/${o}/relationships/${n}`,
					Target: `richData/${e}`
				}) + "</Relationships>");
			}
			h.size && u(t + "_rels/richValueRel.xml.rels", c + i("Relationships", { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }, v.join(""))), g.size && u(t + "_rels/rdRichValueWebImage.xml.rels", c + i("Relationships", { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }, b.join("")));
			let w = n("/xl/metadata.xml");
			w || (w = c + i("metadata", { xmlns: a }, i("metadataTypes", { count: 0 }, "")), C = C.replace("</Relationships>", i("Relationship", {
				Id: "puter_metadata",
				Type: `${s}sheetMetadata`,
				Target: "metadata.xml"
			}) + "</Relationships>"), p("/xl/metadata.xml", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml"));
			let T = e(e(w, "metadataTypes")[0], "metadataType").length + 1;
			w = w.replace(/(<metadataTypes\b[^>]*count=")[^"]*(")/, `$1${T}$2`).replace("</metadataTypes>", i("metadataType", {
				name: "XLRICHVALUE",
				minSupportedVersion: 12e4,
				copy: 1,
				pasteAll: 1,
				pasteValues: 1,
				merge: 1,
				splitFirst: 1,
				rowColShift: 1,
				clearFormats: 1,
				clearComments: 1,
				assign: 1,
				coerce: 1
			}) + "</metadataTypes>");
			let E = i("futureMetadata", {
				name: "XLRICHVALUE",
				count: m.size
			}, [...m.values()].map(({ index: e }) => i("bk", {}, i("extLst", {}, i("ext", { uri: "{3e2802c4-a4d2-4d8b-9148-e3be6c30e623}" }, i("xlrd:rvb", {
				"xmlns:xlrd": o,
				i: e
			}))))).join(""));
			w = w.replace(/(<cellMetadata\b|<\/metadata>)/, `${E}$1`).replace("</metadata>", i("valueMetadata", { count: m.size }, [...m.values()].map(({ index: e }) => i("bk", {}, i("rc", {
				t: T,
				v: e
			}))).join("")) + "</metadata>"), u("/xl/metadata.xml", w), u("/xl/_rels/workbook.xml.rels", C);
		}
	};
}
//#endregion
export { m as readXlsxRichValues, h as richValueWriter };
