import { B as e, I as t, N as n, P as r, R as i, nt as a, z as o } from "./tables-DrY4hmEu.js";
import { B as s } from "./format-7BXKyAOf.js";
import { n as c, t as l } from "./native-pivot-cache-Ds0OryI7.js";
import { i as u, o as d, t as f } from "./native-pivot-layout-DxgbSQ6K.js";
import { $ as p, Q as m, Z as h, n as g, r as _, t as v } from "./native-pivot-commit-BV20z2Yo.js";
import { a as y, i as b, r as x, t as S } from "./xlsx-data-model-ByurzHh4.js";
import { a as C, c as w, d as ee, f as te, i as T, l as ne, m as E, o as re, p as ie, r as ae, s as oe, t as se, u as ce } from "./data-model-evaluate-Dx9ZczWf.js";
//#region src/core/data-model-hierarchies.js
var D = "http://schemas.microsoft.com/analysisservices/imbi", O = (e) => {
	throw Error(`Invalid Data Model hierarchy: ${e}`);
}, k = (e, t) => r(e, t, D), A = (e, t) => (e.length !== 1 && O(`missing or duplicate ${t}`), e[0]), j = (e, t) => A(k(e, t), t), M = (e, t) => j(j(e, "Properties"), t).textContent, N = (e, t, n = 0, r = 16777216) => {
	let i = M(e, t).trim(), a = Number(i);
	return (!/^[+-]?\d+$/.test(i) || !Number.isSafeInteger(a) || a < n || a > r) && O(t), a;
}, P = (e) => e.slice(0, Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\")) + 1);
function F(e) {
	e.size > 16777216 && O("metadata size");
	let r = e.read();
	return t(n(r).xml);
}
function le(e) {
	return (e.namespaceURI !== D || e.localName !== "XMObject" || e.getAttribute("class") !== "XMSimpleTable") && O("table metadata root"), k(A(k(j(e, "Collections"), "Collection").filter((e) => j(e, "Name").textContent === "Columns"), "Columns"), "XMObject");
}
function ue(e, t, r, i = {}) {
	e.files.includes(t) || O("foreign metadata file");
	let a = A(le(F(t)).filter((e) => e.getAttribute("name") === r), "column");
	a.getAttribute("class") !== "XMRawColumn" && O("column class");
	let o = j(A(k(j(a, "Members"), "Member").filter((e) => j(e, "Name").textContent === "IntrinsicHierarchy"), "IntrinsicHierarchy"), "XMObject");
	o.getAttribute("class") !== "XMHierarchy" && O("hierarchy class");
	let s = M(o, "TableStore"), c = N(o, "ColumnPosition2DataID", -1), l = N(o, "ColumnDataID2Position", -1), u = N(o, "DistinctDataIDs"), d = N(o, "SortOrder", 0, 2), f = N(o, "TypeMaterialization", -1, 3), p = M(o, "IsProcessed").trim();
	(![
		"true",
		"false",
		"0",
		"1"
	].includes(p) || ![0, 2].includes(d) || ![-1, 0].includes(c) || ![-1, 1].includes(l)) && O("hierarchy properties");
	let m = p === "true" || p === "1";
	f === -1 && m && O("processed hierarchy has no materialization type");
	let h = k(o, "DataObjects");
	h.length > 1 && O("duplicate hierarchy DataObjects");
	let g = k(h[0], "DataObject").map((e) => j(e, "XMObject")).filter((e) => e.getAttribute("class") === "XMHierarchyDataID2PositionHashIndex");
	if (g.length > 1 && O("duplicate hierarchy hash index"), f === -1 || f >= 2) return (c !== -1 || l !== -1 || g.length) && O("unmaterialized hierarchy has stored indexes"), {
		tableStore: s,
		materialization: f,
		storagePath: null,
		distinctDataIds: u,
		sortOrder: d,
		isProcessed: m,
		positionToId: null,
		idToPosition: null,
		hashIndex: null
	};
	(!s || c !== 0 || l !== (f === 0 ? 1 : -1) || g.length !== +(f === 1)) && O("materialization indexes");
	let _ = P(t.path), v = [];
	for (let t of e.files) {
		if (P(t.path) !== _ || !t.path.endsWith(".tbl.xml")) continue;
		let e = F(t);
		e.namespaceURI === D && e.localName === "XMObject" && e.getAttribute("class") === "XMSimpleTable" && e.getAttribute("name") === s && v.push(t);
	}
	let y = A(v, "hierarchy table"), b = y.read(), x = n(b).xml, S = ee(x, { hierarchy: !0 }), C = (t) => (A(S.columns.filter((e) => e.name === t), "mapping column"), te(e, y, t, i)), w = C("POS_TO_ID"), T = l === 1 ? C("ID_TO_POS") : null;
	u > w.length && O("distinct member count");
	let ne = null;
	if (g.length) {
		let t = g[0].getAttribute("name");
		t || O("hash index name");
		let n = A(e.files.filter((e) => e.path === _ + t), "hierarchy hash file");
		ne = {
			path: n.path,
			size: n.size
		};
	}
	return {
		tableStore: s,
		materialization: f,
		storagePath: y.path,
		distinctDataIds: u,
		sortOrder: d,
		isProcessed: m,
		positionToId: w,
		idToPosition: T,
		hashIndex: ne
	};
}
//#endregion
//#region src/core/data-model-hash-index.js
var de = 268435456, I = 1048576, L = 1048576, R = (e) => {
	throw Error(`Invalid Data Model hierarchy hash: ${e}`);
}, fe = (e, t) => ((!Number.isSafeInteger(e) || e < 0 || e > t) && R("size limit"), e), pe = (e) => ((!Number.isInteger(e) || e < -2147483648 || e > 2147483647) && R("signed entry"), e);
function me(e, t) {
	return (!Number.isInteger(e) || e < 16 || e > L || e & e - 1 || ![64, 128].includes(t)) && R("bin geometry"), {
		local: Math.floor((t - 12) / 8),
		shift: 32 - Math.log2(e)
	};
}
var he = (e, t) => Math.imul(e, 314160805) >>> 0 >>> t;
function ge(e, { maxEntries: t = I } = {}) {
	(!(e instanceof Uint8Array) || e.length > de) && R("input"), fe(t, I);
	let n = new DataView(e.buffer, e.byteOffset, e.byteLength), r = 0, i = (t) => {
		t > e.length - r && R("truncated storage");
		let n = r;
		return r += t, n;
	}, a = () => n.getUint32(i(4), !0), o = (e) => {
		let t = n.getBigUint64(i(8), !0);
		return t > BigInt(e) && R("size limit"), Number(t);
	};
	n.getInt32(i(4), !0) !== -1 && R("hash algorithm"), a() !== 8 && R("unsupported entry policy");
	let s = a(), c = a(), l = o(L), u = me(l, s);
	c !== u.local && R("local capacity");
	let d = o(t);
	o(L) !== l - 1 && R("hash mask");
	let f = e[i(1)];
	f > 1 && R("statistics flag");
	let p = null;
	if (f) {
		p = {
			records: o(t),
			bins: o(L),
			used: o(L),
			fast: o(t),
			local: o(I),
			maximum: o(t)
		};
		let e = o(I);
		a() !== 8 && R("histogram width");
		for (let t = 0; t < e; t++) o(l);
	}
	let m = i(l * s), h = new Uint32Array(l), g = /* @__PURE__ */ new Map(), _ = 0, v = 0, y = 0, b = 0, x = 0, S = (e, t) => {
		let r = n.getInt32(e, !0), i = n.getInt32(e + 4, !0);
		he(r, u.shift) !== t && R("entry in wrong bin"), g.has(r) && R("duplicate identifier"), g.set(r, i);
	};
	for (let e = 0; e < l; e++) {
		let t = m + e * s;
		n.getBigUint64(t, !0) !== 0n && R("persisted chain pointer");
		let r = n.getUint32(t + 8, !0);
		h[e] = r, r > d - _ && R("bin record count"), _ += r, r && y++, x = Math.max(x, r);
		let i = Math.min(r, c);
		b += i, v += r - i;
		for (let n = 0; n < i; n++) S(t + 12 + n * 8, e);
	}
	(_ !== d || o(t) !== v) && R("overflow record count");
	let C = i(v * 8);
	for (let e = 0; e < l; e++) for (let t = c; t < h[e]; t++, C += 8) S(C, e);
	for (p && (p.records !== d || p.bins !== l || p.used !== y || p.fast !== b || p.local !== c || p.maximum !== x) && R("inconsistent hash statistics"); r < e.length; r++) e[r] && R("nonzero file padding");
	return g;
}
function _e(e, { binSize: t = 64, binCount: n } = {}) {
	(!(e instanceof Map) || e.size > I) && R("entries"), [64, 128].includes(t) || R("bin geometry");
	let r = Math.floor((t - 12) / 8), i = n;
	if (i == null) for (i = 16; e.size > i * r;) i *= 2;
	let { shift: a } = me(i, t), o = new Uint32Array(i);
	for (let [t, n] of e) pe(t), pe(n), o[he(t, a)]++;
	let s = new Uint32Array(i + 1), c = 0;
	for (let e = 0; e < i; e++) s[e + 1] = s[e] + o[e], c += Math.max(0, o[e] - r);
	let l = s.slice(), u = new Int32Array(e.size), d = new Int32Array(e.size);
	for (let [t, n] of e) {
		let e = l[he(t, a)]++;
		u[e] = t, d[e] = n;
	}
	let f = new Uint8Array(41 + i * t + 8 + c * 8), p = new DataView(f.buffer);
	p.setInt32(0, -1, !0), p.setUint32(4, 8, !0), p.setUint32(8, t, !0), p.setUint32(12, r, !0), p.setBigUint64(16, BigInt(i), !0), p.setBigUint64(24, BigInt(e.size), !0), p.setBigUint64(32, BigInt(i - 1), !0);
	let m = 41 + i * t;
	p.setBigUint64(m, BigInt(c), !0), m += 8;
	let h = (e, t) => {
		p.setInt32(e, u[t], !0), p.setInt32(e + 4, d[t], !0);
	};
	for (let e = 0; e < i; e++) {
		let n = 41 + e * t;
		p.setUint32(n + 8, o[e], !0);
		for (let t = 0; t < o[e]; t++) t < r ? h(n + 12 + t * 8, s[e] + t) : (h(m, s[e] + t), m += 8);
	}
	return f;
}
function ve(e, t, n, r = {}) {
	let i = ue(e, t, n, r);
	if (!i.hashIndex) return null;
	let a = e.files.filter((e) => e.path === i.hashIndex.path);
	(a.length !== 1 || a[0].size > de) && R("hash file");
	let o = ge(a[0].read(), r);
	o.size !== i.distinctDataIds && R("distinct identifier count");
	for (let e = 0; e < i.distinctDataIds; e++) o.get(i.positionToId[e]) !== e && R("inverse mapping mismatch");
	return o;
}
//#endregion
//#region src/core/data-model-rewrite.js
var ye = "http://schemas.microsoft.com/analysisservices/imbi", be = [
	1,
	2,
	3,
	4,
	5,
	6,
	7,
	8,
	9,
	10,
	12,
	16,
	21,
	32
], z = (e) => {
	throw Error(`Unsupported Data Model rewrite: ${e}`);
}, B = (e, t) => r(e, t, ye), V = (e, t) => (e.length !== 1 && z(`missing or duplicate ${t}`), e[0]), H = (e, t) => V(B(e, t), t), U = (e, t) => V(B(H(e, "Collections"), "Collection").filter((e) => H(e, "Name").textContent === t), t), W = (e, t) => H(V(B(H(e, "Members"), "Member").filter((e) => H(e, "Name").textContent === t), t), "XMObject"), G = (e, t, n) => {
	H(H(e, "Properties"), t).textContent = String(n);
}, xe = (e) => e.slice(0, Math.max(e.lastIndexOf("/"), e.lastIndexOf("\\")) + 1);
function Se(e) {
	e.size > 16777216 && z("metadata size");
	let { xml: r, encoding: i } = n(e.read());
	return {
		root: t(r),
		xml: r,
		encoding: i
	};
}
function Ce({ root: e, encoding: t }) {
	let n = i(e);
	if (n.length > 16777216 && z("metadata size"), t === "utf-8") return new TextEncoder().encode(n);
	let r = t === "utf-16le", a = new Uint8Array((n.length + 1) * 2), o = new DataView(a.buffer);
	o.setUint16(0, 65279, r);
	for (let e = 0; e < n.length; e++) o.setUint16(2 + e * 2, n.charCodeAt(e), r);
	return a;
}
function we(e, t = 0, n = 0) {
	let r = Infinity, i = -Infinity, a = Infinity, o = !1, s = /* @__PURE__ */ new Set();
	for (let t of e) s.add(t), a = Math.min(a, t), t === 2 ? o = !0 : (r = Math.min(r, t), i = Math.max(i, t));
	return {
		DistinctStates: s.size,
		MinDataID: r === Infinity ? 2 : r,
		MaxDataID: i === -Infinity ? 2 : i,
		OriginalMinSegmentDataID: a === Infinity ? 2 : a,
		RLESortOrder: -1,
		RowCount: e.length,
		HasNulls: o,
		RLERuns: t,
		OthersRLERuns: n
	};
}
function Te(e, t) {
	for (let [n, r] of Object.entries(t)) G(e, n, r);
}
function Ee(e) {
	let t = new Int32Array(e.length), n = 0, r = 0, i = 0, a = !1;
	for (let o = 0; o < e.length;) {
		let s = o + 1;
		for (; s < e.length && e[s] === e[o];) s++;
		s - o >= 64 ? (r++, a = !1) : (a || i++, a = !0, t.set(e.subarray(o, s), n), n += s - o), o = s;
	}
	return {
		runs: r,
		packedRuns: i,
		packed: t.subarray(0, n)
	};
}
function De(e, t, n) {
	e.setAttribute("class", `XMRENoSplitCompressionInfo<${t}>`), G(e, "Min", n);
}
function Oe(e, t, n, r) {
	G(e, "Records", t.records);
	let i = W(e, "CompressionInfo");
	if (t.type === "packed") De(i, t.bits, t.min);
	else {
		i.setAttribute("class", `XMHybridRLECompressionInfo<class XMRENoSplitCompressionInfo<${t.bits}>>`), De(W(i, "SubCompression"), t.bits, t.min);
		let n = W(i, "RLECompression");
		G(n, "StorageAllocSize", t.allocated), G(n, "StorageUsedSize", t.used), G(n, "SegmentNeedsResizing", !1);
		let a = W(e, "SubSegment");
		G(a, "Records", t.packedRecords), De(W(a, "CompressionInfo"), t.bits, t.min), Te(W(a, "ColumnSegmentStats"), we(r.packed));
	}
	Te(W(e, "ColumnSegmentStats"), we(n, r.runs, r.packedRuns));
}
var ke = -9223372036854775808n, Ae = 9223372036854775807n, je = 2147483647n;
function Me(e, t) {
	let n = 0n;
	for (let t of e) if (t !== null && ((typeof t != "bigint" || t < ke || t > Ae) && z("integer value"), n !== 1n)) {
		let e = t < 0n ? -t : t;
		for (; e;) {
			let t = n % e;
			n = e, e = t;
		}
	}
	let r = t.magnitude, i = n, a = 0;
	for (; i && i % 10n == 0n;) a++, i /= 10n;
	let o = n ? [
		1 / Number(n),
		-1 / Number(n),
		10 ** -a,
		-(10 ** -a)
	] : [];
	for (let n of /* @__PURE__ */ new Set([
		r,
		...o,
		1,
		-1
	])) {
		let i = T(n), a = null, o = null, s = !0;
		for (let t of e) if (t !== null) {
			let e = t * i.numerator;
			if (e % i.denominator) {
				s = !1;
				break;
			}
			let n = e / i.denominator;
			(a === null || n < a) && (a = n), (o === null || n > o) && (o = n);
		}
		if (!s) continue;
		if (a === null || n === r && a - t.baseId >= 3n && o - t.baseId <= je) return {
			baseId: t.baseId,
			magnitude: n,
			ratio: i
		};
		let c = a - 3n, l = o - je, u = c > Ae ? Ae : c;
		if (u >= ke && u >= l) return {
			baseId: u,
			magnitude: n,
			ratio: i
		};
	}
	z("value range exceeds supported arithmetic encoding");
}
function Ne(e, t) {
	let n = (t, n) => {
		let r = H(H(e, "Properties"), t).textContent.trim(), i = Number(r);
		return (!/^[+-]?\d+$/.test(r) || !Number.isSafeInteger(i) || i < 0 || i > n) && z("column constraints"), i;
	}, r = n("ColumnFlags", 63), i = n("Settings", 7994);
	t.includes(2) && (r & 1 || i & 256) && z("column forbids null values"), r & 2 && new Set(t).size !== t.length && z("column requires unique values");
}
function Pe(e, t, n, r, i, a, o) {
	n.sortOrder !== 0 && z("numeric hierarchy requires ascending order");
	let s = (e) => e === 2 ? null : t.values[e - o], c = (e, t) => e === t ? 0 : e === null ? -1 : t === null ? 1 : e < t ? -1 : 1;
	for (let e = 1; e < i.length; e++) c(s(i[e - 1]), s(i[e])) >= 0 && z("numeric hierarchy order");
	n.materialization === 0 && (n.idToPosition.length !== t.lastId + 1 || n.positionToId.length !== n.idToPosition.length || t.values.some((e, t) => !r.has(o + t))) && z("sparse dictionary hierarchy rebuild");
	let l = /* @__PURE__ */ new Map(), u = !1, d = t.storage.operatingOn32 ? -2147483648n : ke, f = t.storage.operatingOn32 ? 2147483647n : Ae;
	for (let n of e) {
		if (n === null) {
			u = !0;
			continue;
		}
		(t.type === "long" ? typeof n != "bigint" || n < d || n > f : typeof n != "number" || !Number.isFinite(n)) && z("numeric dictionary value"), (a.has(n) && !Object.is(n, t.values[a.get(n) - o]) || l.has(n) && !Object.is(n, l.get(n))) && z("dictionary value identity"), l.set(n, n), l.size > 1048576 && z("distinct value limit");
	}
	let p = t.values.filter((e) => l.has(e));
	for (let e of l.values()) a.has(e) || p.push(e);
	o + p.length - 1 > 2147483647 && z("dictionary identifier limit");
	let m = new Map(p.map((e, t) => [e, o + t])), h = Int32Array.from(e, (e) => e === null ? 2 : m.get(e)), g = p.map((e, t) => o + t).sort((e, t) => c(p[e - o], p[t - o]));
	return u && g.unshift(2), Fe(h, p, g, o, n, r, u);
}
function Fe(e, t, n, r, i, a, o) {
	let s = r + t.length - 1;
	s > 2147483647 && z("dictionary identifier limit");
	let c = o !== a.has(2), l = i.positionToId.subarray(i.distinctDataIds), u = l.length + Number(a.has(2)) - Number(o);
	c && (u < 0 || l.some((e) => e !== 0)) && z("null membership requires zero-filled mapping capacity");
	let d = c ? new Int32Array(u) : l, f = i.materialization === 0 ? s + 1 : n.length + d.length;
	return (f !== n.length + d.length || f > 16777216) && z("hierarchy mapping capacity"), {
		ids: e,
		rebuild: {
			values: t,
			lastId: s,
			ordered: n,
			nullChanged: c,
			hasNulls: o,
			capacity: f,
			tail: d
		}
	};
}
function Ie(e, t, n, r, i, a, o, s) {
	(!(o instanceof Map) || n.sortOrder !== 0) && z("string collation keys and ascending hierarchy required"), n.materialization === 0 && (n.idToPosition.length !== t.lastId + 1 || n.positionToId.length !== n.idToPosition.length || t.values.some((e, t) => !r.has(a + t))) && z("sparse dictionary hierarchy rebuild");
	let c = /* @__PURE__ */ new Map(), l = (e) => {
		if (typeof e != "string" && z("string dictionary value"), c.has(e)) return c.get(e);
		let t = o.get(e);
		t instanceof Uint8Array || z("missing or invalid string collation key"), ((s.remaining -= t.length) < 0 || c.size >= 2097152) && z("string collation key limit");
		let n = "";
		for (let e = 0; e < t.length; e += 8192) n += String.fromCharCode(...t.subarray(e, e + 8192));
		return c.set(e, n), n;
	}, u = /* @__PURE__ */ new Map();
	for (let e of t.values) {
		let t = l(e);
		u.has(t) && z("ambiguous stored string collation identity"), u.set(t, e);
	}
	let d;
	for (let e = 0; e < i.length; e++) {
		if (i[e] === 2) {
			e && z("string hierarchy null order");
			continue;
		}
		let n = l(t.values[i[e] - a]);
		d !== void 0 && d >= n && z("string hierarchy collation order"), d = n;
	}
	let f = /* @__PURE__ */ new Map(), p = !1;
	for (let t of e) {
		if (t === null) {
			p = !0;
			continue;
		}
		let e = l(t);
		f.has(e) || f.set(e, u.has(e) ? u.get(e) : t), f.size > 1048576 && z("distinct value limit");
	}
	let m = t.values.filter((e) => f.has(l(e)));
	for (let [e, t] of f) u.has(e) || m.push(t);
	a + m.length - 1 > 2147483647 && z("dictionary identifier limit");
	let h = new Map(m.map((e, t) => [l(e), a + t])), g = Int32Array.from(e, (e) => e === null ? 2 : h.get(l(e))), _ = [...h].sort((e, t) => e[0] < t[0] ? -1 : +(e[0] > t[0])).map((e) => e[1]);
	return p && _.unshift(2), Fe(g, m, _, a, n, r, p);
}
function Le(e, t, n, r, i, a, o, s) {
	let c = ce(e, t, n);
	ae(c, i), (![0, 1].includes(a.materialization) || !a.isProcessed) && z("hierarchy materialization");
	let l = new Set(c), u = a.positionToId.subarray(0, a.distinctDataIds);
	if ((u.length !== l.size || new Set(u).size !== l.size || u.some((e) => !l.has(e))) && z("hierarchy member set"), a.materialization === 1) ve(e, t, n);
	else {
		a.idToPosition[1] !== u.length && z("hierarchy inverse end position");
		for (let e = 0; e < u.length; e++) a.idToPosition[u[e]] !== e && z("hierarchy inverse");
	}
	let d = /* @__PURE__ */ new Map(), f = i.lastId - i.values.length + 1;
	for (let e = 0; e < i.values.length; e++) {
		let t = i.values[e], n = f + e;
		(n < 3 || n > 2147483647 || d.has(t)) && z("ambiguous dictionary identity"), d.set(t, n);
	}
	if (o !== void 0) return i.type !== "string" && z("collation keys require a string dictionary"), Ie(r, i, a, l, u, f, o, s);
	if (i.type !== "string" && (r.some((e) => e !== null && (!d.has(e) || !l.has(d.get(e)))) || r.includes(null) !== l.has(2))) return Pe(r, i, a, l, u, d, f);
	let p = new Int32Array(r.length), m = /* @__PURE__ */ new Set();
	for (let e = 0; e < r.length; e++) {
		let t = r[e], n = t === null ? 2 : d.get(t);
		(n === void 0 || n !== 2 && !l.has(n)) && z("dictionary member rebuild required"), t !== null && !Object.is(t, i.values[n - f]) && z("dictionary value identity"), p[e] = n, m.add(n);
	}
	let h = m.has(2) !== l.has(2);
	if (h && (i.type !== "string" || a.materialization !== 0 || a.sortOrder !== 0 || a.positionToId.subarray(a.distinctDataIds).some((e) => e !== 0) || l.has(2) && u[0] !== 2) && z("null membership requires dense string hierarchy"), !h && m.size === l.size) return {
		ids: p,
		rebuild: null
	};
	a.materialization === 0 && (a.idToPosition.length !== i.lastId + 1 || a.positionToId.length !== a.idToPosition.length || i.values.some((e, t) => !l.has(f + t))) && z("sparse dictionary hierarchy rebuild");
	let g = /* @__PURE__ */ new Map([[2, 2]]), _ = [];
	for (let e = 0; e < i.values.length; e++) {
		let t = f + e;
		l.has(t) && !m.has(t) || (g.set(t, f + _.length), _.push(i.values[e]));
	}
	for (let e = 0; e < p.length; e++) p[e] = g.get(p[e]);
	let v = Array.from(u).filter((e) => m.has(e)).map((e) => g.get(e));
	return m.has(2) && !l.has(2) && v.unshift(2), {
		ids: p,
		rebuild: {
			values: _,
			lastId: f + _.length - 1,
			ordered: v,
			nullChanged: h,
			hasNulls: m.has(2)
		}
	};
}
function Re(t, n, { maxValues: r = 4194304, stringSortKeys: i = null } = {}) {
	(!(n instanceof Map) || !n.size || !Number.isSafeInteger(r) || r < 0 || r > 16777216) && z("table batch or value limit"), i !== null && (!(i instanceof Map) || [...i].some(([e, t]) => !n.has(e) || !(t instanceof Map))) && z("collation table keys");
	let a = o(t), s = /* @__PURE__ */ new Map(), c = { remaining: 16777216 }, l = r;
	for (let [e, t] of n) {
		let n = ze(a, e, t, "table", l, i?.get(e) || null, c);
		for (let e of t.values()) l -= e.length;
		for (let [e, t] of n) s.has(e) && z("shared table storage dependency"), s.set(e, t);
	}
	return e(t, s);
}
function ze(e, t, n, r, i = null, a = null, o = { remaining: 16777216 }) {
	(!(n instanceof Map) || !n.size) && z("column updates"), a !== null && (!(a instanceof Map) || [...a].some(([e, t]) => !n.has(e) || !(t instanceof Map))) && z("string collation column keys");
	let s = V(e.files.filter((e) => e.path === t), "table"), c = Se(s), l = ee(c.xml), u = /* @__PURE__ */ new Map();
	if (l.partitionMaps || z("missing table partition maps"), r === "table") {
		let e = l.partitionMaps.reduce((e, t) => e + t.records, 0);
		(n.size !== l.columns.length || l.columns.some((e) => !n.has(e.name))) && z("complete table projection required"), e * l.columns.length > i && z("table value limit");
		for (let t of n.values()) (!Array.isArray(t) || t.length !== e) && z("table row count");
	}
	let d = (n, r) => {
		V(e.files.filter((e) => e.path === n), "storage file"), (u.has(n) || n === t) && z("shared storage dependency"), u.set(n, r);
	};
	for (let [i, u] of n) {
		let n = V(l.columns.filter((e) => e.name === i), "column"), f = oe(e, s, i);
		a?.has(i) && (f.kind !== "hash" || f.type !== "string") && z("collation keys require a string dictionary");
		let p = r === !0 || r === "table" && f.kind === "hash";
		if (p ? f.kind !== "hash" && z("hash dictionary required") : (f.kind !== "value" || f.type !== "long" || !Number.isFinite(f.magnitude) || f.magnitude === 0) && z("value encoding"), (!Array.isArray(u) || u.length !== f.stats?.rows || u.length > 16777216) && z("row count"), r === "table" && n.segments.length && n.segments.every((e) => e.type === "sequence")) {
			let t = ae(ce(e, s, i), f);
			u.some((e, n) => !Object.is(e, t[n])) && z("generated sequence changes require a table rebuild");
			continue;
		}
		n.segments.some((e) => !["packed", "hybrid"].includes(e.type)) && z("column compression");
		let m = ue(e, s, i), h = V(B(U(c.root, "Columns"), "XMObject").filter((e) => e.getAttribute("name") === i), "column"), g, _, v = null, y = null;
		if (p) ({ids: g, rebuild: v} = Le(e, s, i, u, f, m, a?.get(i), o));
		else {
			(m.materialization !== 1 || !m.isProcessed || m.sortOrder !== 0) && z("hierarchy materialization"), ve(e, s, i);
			let t = Me(u, f), { magnitude: n } = t;
			g = new Int32Array(u.length), _ = /* @__PURE__ */ new Map();
			for (let e = 0; e < u.length; e++) {
				let n = u[e], r = 2;
				if (n !== null) {
					let e = n * t.ratio.numerator / t.ratio.denominator - t.baseId;
					r = Number(e);
				}
				g[e] = r, _.set(r, n), _.size > 1048576 && z("distinct value limit");
			}
			if (_.has(2) !== f.stats.hasNulls) {
				let t = ce(e, s, i);
				ae(t, f);
				let n = new Set(t), r = m.positionToId.subarray(0, m.distinctDataIds);
				(n.has(2) !== f.stats.hasNulls || r.length !== n.size || r.some((e) => !n.has(e)) || n.has(2) && r[0] !== 2) && z("inconsistent null hierarchy");
				let a = m.positionToId.subarray(m.distinctDataIds), o = a.length + Number(n.has(2)) - Number(_.has(2));
				(o < 0 || a.some((e) => e !== 0)) && z("null membership requires zero-filled mapping capacity"), y = new Int32Array(o);
			}
			let r = V(B(H(h, "DataObjects"), "DataObject").map((e) => H(e, "XMObject")).filter((e) => e.getAttribute("class") === "XMValueDataDictionary<XM_Long>"), "value dictionary");
			G(r, "BaseId", t.baseId), G(r, "Magnitude", t.magnitude);
		}
		Ne(h, g);
		let b = B(U(h, "Segments"), "XMObject"), x = 0, S = 0, te = 0, T = 0;
		n.files.length !== l.partitions.length && z("column partition count");
		for (let e of l.partitions) {
			let r = V(n.files.filter((t) => t.partition === e), "partition file"), i = n.segments.slice(S, S + r.segments);
			i.length !== r.segments && z("partition segment count");
			let a = i.reduce((e, t) => e + t.records, 0), o = g.subarray(x, x + a), s = 0, c = i.map((e) => {
				let t = Infinity, n = -Infinity;
				for (let r of o.subarray(s, s + e.records)) t = Math.min(t, r), n = Math.max(n, r);
				return s += e.records, e.records || (t = n = 0), {
					...e,
					min: t,
					bits: be.find((e) => n - t < 2 ** e)
				};
			}), l = w(o, c);
			s = 0, l.segments.forEach((e, t) => {
				let n = o.subarray(s, s + e.records), r = e.type === "hybrid" ? Ee(n) : {
					runs: 0,
					packedRuns: 0,
					packed: n
				};
				Oe(b[S + t], e, n, r), te += r.runs, T += r.packedRuns, s += e.records;
			}), d(xe(t) + r.name, l.bytes), x += a, S += i.length;
		}
		if ((x !== g.length || S !== n.segments.length) && z("unassigned segments"), Te(W(h, "ColumnStats"), we(g, te, T)), p && !v) continue;
		if (v) {
			let e = V(B(H(h, "DataObjects"), "DataObject").map((e) => H(e, "XMObject")).filter((e) => /^XMHashDataDictionary</.test(e.getAttribute("class"))), "hash dictionary");
			G(e, "LastId", v.lastId), v.nullChanged && G(e, "Nullable", v.hasNulls);
			let t = f.storage;
			d(t.path, f.type === "string" ? re(v.values, t) : C(v.values, {
				...t,
				type: f.type
			}));
		}
		let E = v ? v.ordered : [..._].sort((e, t) => e[1] === t[1] ? 0 : e[1] === null ? -1 : t[1] === null ? 1 : e[1] < t[1] ? -1 : 1).map(([e]) => e), ie = v?.tail || y || m.positionToId.subarray(m.distinctDataIds), se = v?.capacity ?? (v?.nullChanged ? v.lastId + 1 : E.length + ie.length);
		se < E.length && z("hierarchy mapping capacity");
		let D = new Int32Array(se);
		D.set(E), (!v?.nullChanged || v?.tail) && D.set(ie, E.length);
		let O = V(e.files.filter((e) => e.path === m.storagePath), "hierarchy table"), k = Se(O), A = ee(k.xml, { hierarchy: !0 }), j = m.materialization === 0 ? ["POS_TO_ID", "ID_TO_POS"] : ["POS_TO_ID"];
		(A.columns.length !== j.length || A.columns.some((e) => !j.includes(e.name) || e.files.length !== 1)) && z("hierarchy storage layout");
		let M = /* @__PURE__ */ new Map([["POS_TO_ID", D]]);
		if (m.materialization === 0) {
			let e = new Int32Array(v.lastId + 1);
			e.set(m.idToPosition.subarray(0, e.length)), e[1] = E.length, v.nullChanged && !v.hasNulls && (e[2] = 0), E.forEach((t, n) => {
				e[t] = n;
			}), M.set("ID_TO_POS", e), e.length !== D.length && z("hierarchy mapping lengths");
		}
		for (let e of j) {
			let t = V(A.columns.filter((t) => t.name === e), "mapping column"), n = V(B(U(k.root, "Columns"), "XMObject").filter((t) => t.getAttribute("name") === e), "mapping column"), r = U(n, "Segments"), i = V(B(r, "XMObject").slice(0, 1), "mapping segment").cloneNode(!0), a = M.get(e), o = 0;
			for (let e of a) o = Math.min(o, e);
			let s = ne(a, [{
				type: "packed",
				bits: 32,
				min: o,
				records: a.length
			}]);
			G(i, "Records", a.length), De(W(i, "CompressionInfo"), 32, o);
			for (let e of B(r, "XMObject")) r.removeChild(e);
			r.appendChild(i), G(V(B(H(n, "DataObjects"), "DataObject").map((e) => H(e, "XMObject")).filter((e) => e.getAttribute("class") === "XMRawColumnPartitionDataObject"), "mapping data"), "SegmentCount", 1), d(xe(O.path) + t.files[0].name, s.bytes);
		}
		let N = W(k.root, "SegmentMap"), P = H(N, "Properties"), F = H(P, "Records").cloneNode(!0);
		for (; P.firstChild;) P.removeChild(P.firstChild);
		F.textContent = String(D.length), P.appendChild(F), N.setAttribute("class", "XMSegment1Map"), G(W(h, "IntrinsicHierarchy"), "DistinctDataIDs", E.length), d(O.path, Ce(k)), m.hashIndex && d(m.hashIndex.path, _e(new Map(E.map((e, t) => [e, t]))));
	}
	return u.set(t, Ce(c)), u;
}
//#endregion
//#region src/core/native-pivot-model-members.js
var Be = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", K = (e) => {
	throw Error(`Cannot rebuild model pivot members: ${e}`);
}, q = (e, t) => r(e, t, Be), Ve = (e) => Array.from(e?.childNodes || []).filter((e) => e.nodeType === 1), J = (e, t) => {
	let n = q(e, t);
	return n.length > 1 && K(`duplicate ${t}`), n[0];
}, Y = (e, t) => e.ownerDocument.createElementNS(Be, e.prefix ? `${e.prefix}:${t}` : t), He = (e, t, n = null) => {
	if (!e.hasAttribute(t)) return n;
	let r = e.getAttribute(t), i = Number(r);
	return (!/^\d+$/.test(r) || !Number.isSafeInteger(i) || i > 4294967295) && K(`invalid ${t}`), i;
};
function Ue(e, t) {
	if (e.type === "blank") return null;
	if (t === "integer" && e.type === "number" && Number.isSafeInteger(e.value)) return BigInt(e.value);
	if (e.type === t && ["string", "number"].includes(t)) return e.value;
	K("member type or integer precision");
}
function We(e, t, n, r, i) {
	let o = t ? t.cloneNode(!1) : Y(e, "sharedItems");
	for (let e of [
		"minValue",
		"maxValue",
		"minDate",
		"maxDate"
	]) o.removeAttribute(e);
	let s = i === "string", c = r.filter((e) => e !== null);
	for (let [e, t] of Object.entries({
		count: r.length,
		containsBlank: r.includes(null),
		containsString: s && c.length > 0,
		containsNumber: !s && c.length > 0,
		containsInteger: !s && c.length > 0 && c.every((e) => typeof e == "bigint" || Number.isInteger(e)),
		containsDate: !1,
		containsNonDate: c.length > 0,
		containsMixedTypes: !1,
		containsSemiMixedTypes: s || r.includes(null),
		longText: s && c.some((e) => e.length > 255)
	})) o.setAttribute(e, String(t));
	if (!s && c.length) {
		let e = c[0], t = e;
		for (let n of c) n < e && (e = n), n > t && (t = n);
		o.setAttribute("minValue", String(e)), o.setAttribute("maxValue", String(t));
	}
	for (let t of r) {
		let r = n.get(t);
		if (r) {
			o.appendChild(r.cloneNode(!0));
			continue;
		}
		typeof t == "bigint" && !Number.isSafeInteger(Number(t)) && K("new integer member precision");
		let i = Y(e, t === null ? "m" : s ? "s" : "n");
		t !== null && i.setAttribute("v", s ? a(t) : String(t)), o.appendChild(i);
	}
	return o;
}
function Ge(e, t, n) {
	for (let [r, i] of [["row", t.rows], ["col", t.columns]]) {
		let t = J(e, `${r}Items`);
		if (!t) continue;
		let a = [];
		for (let r of q(t, "i")) {
			let o = He(r, "r", 0), s = q(r, "x");
			o > a.length && K("axis prefix");
			let c = [...a.slice(0, o), ...s.map((e) => He(e, "v", 0))];
			a = c;
			let l = ["grand", "blank"].includes(r.getAttribute("t")), u = !1, d = c.map((e, t) => {
				let r = l ? null : n.get(i.fields[t]);
				if (!r) return e;
				r.has(e) || K("axis item index");
				let a = r.get(e);
				return a === null && (u = !0), a;
			});
			if (u) {
				t.removeChild(r);
				continue;
			}
			r.removeAttribute("r");
			for (let e of s) r.removeChild(e);
			for (let t of d) {
				let n = Y(e, "x");
				t && n.setAttribute("v", String(t)), r.appendChild(n);
			}
		}
		let o = q(t, "i").length;
		o ? t.setAttribute("count", String(o)) : e.removeChild(t);
	}
}
function Ke(e, t, n, r) {
	for (let t of Array.from(e.getElementsByTagNameNS(Be, "pivotArea"))) {
		let e = h(t), i = q(J(t, "references"), "reference");
		e.references.forEach((t, a) => {
			if (t.field === 4294967294) return;
			let o = (e.cacheIndex ? n : r).get(t.field);
			o && ((t.byPosition || t.relative) && K("positional area references need regeneration"), q(i[a], "x").forEach((e, n) => {
				let r = o.get(t.items[n]);
				r ?? K("area references a removed or invalid member"), e.setAttribute("v", String(r));
			}));
		});
	}
	for (let [n, i] of q(J(e, "dataFields"), "dataField").entries()) {
		let { baseField: e, baseItem: a } = t.measures[n], o = r.get(e);
		if (!o || a === null || a === 1048828 || a === 1048829) continue;
		let s = o.get(a);
		s == null ? ((i.getAttribute("showDataAs") || "normal") !== "normal" && K("removed base member"), i.removeAttribute("baseItem")) : i.setAttribute("baseItem", String(s));
	}
}
function qe(e, n, r, { maxValues: a = 4194304 } = {}) {
	(!Number.isSafeInteger(a) || a < 0 || a > 16777216) && K("value limit");
	let o = e?.caches?.filter((e) => e.key === n) || [];
	o.length !== 1 && K("missing or ambiguous cache");
	let s = o[0], d = e.tables.filter((e) => e.cache === n);
	d.length || K("missing connected reports");
	let h = c(s, {
		maxCells: a,
		includeRecords: !1
	}), g = d.map((e) => u(e, s)), _ = g[0], v = se({ dataModel: r }, {
		source: "stored",
		maxValues: a
	});
	(!_.measures.length || _.sourceType !== "external" || s.records) && K("model cache without records required");
	let y = t(s.xml), b = q(J(y, "cacheFields"), "cacheField"), x = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = 0;
	for (let [e, t] of _.cacheFields.entries()) {
		if (_.hierarchies[t.hierarchy]?.measure) continue;
		for (let t of g) m(t, e);
		let n = f(_, {
			measure: _.measures[0],
			members: [{
				field: e,
				type: "blank",
				value: null
			}]
		}, v.schema).filters[0], { type: r, values: i } = v.storedColumn(n.table, n.column);
		[
			"string",
			"integer",
			"number"
		].includes(r) || K("column type"), (C += i.length + t.items.length) > a && K("value limit");
		let o = new Set(i), s = /* @__PURE__ */ new Map(), c = Ve(J(b[e], "sharedItems"));
		for (let e of c) {
			let t = Ue(l(e), r);
			s.has(t) && K("ambiguous canonical member"), s.set(t, e);
		}
		let u = [...s.keys()].filter((e) => o.has(e));
		for (let e of o) s.has(e) || u.push(e);
		if (u.length === s.size && u.every((e, n) => Object.is(e, Ue(t.items[n], r)))) continue;
		(Ve(b[e]).some((e) => e.localName !== "sharedItems" || e.namespaceURI !== Be) || !h.fields[e].databaseField || h.fields[e].serverField || h.fields[e].unused.some(Boolean)) && K("grouped, extended or unused member metadata");
		let d = new Map(u.map((e, t) => [e, t]));
		x.set(e, new Map(t.items.map((e, t) => [t, d.get(Ue(e, r)) ?? null]))), S.set(e, u);
		let p = J(b[e], "sharedItems"), w = We(y, p, s, u, r);
		p ? b[e].replaceChild(w, p) : b[e].insertBefore(w, b[e].firstChild);
	}
	if (!x.size) return {
		cache: s,
		reports: d.map((e) => ({
			pivot: e,
			next: e
		}))
	};
	e.slicers?.some((e) => e.cache === n) && K("connected slicer members need rebuilding"), [
		"tupleCache",
		"calculatedItems",
		"calculatedMembers"
	].some((e) => J(y, e)) && K("tuple or calculated member dependencies");
	let w = {
		...s,
		xml: i(y)
	};
	return t(w.xml), {
		cache: w,
		reports: d.map((e, n) => {
			let r = g[n];
			p(r);
			let o = t(e.xml), s = q(J(o, "pivotFields"), "pivotField"), c = /* @__PURE__ */ new Map();
			J(o, "filters") && K("dynamic filters need regeneration");
			for (let [e, t] of x) {
				let n = s[e], i = J(n, "items"), l = q(i, "item");
				(J(n, "extLst") || Ve(i).length !== l.length) && K("extended report member metadata");
				let u = Y(o, "items"), d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), p = [], h = 0, g = 0;
				l.forEach((n, i) => {
					let a = r.fields[e].items[i];
					if (a.type !== "data") {
						p.push([n, i]);
						return;
					}
					(!t.has(a.index) || f.has(a.index)) && K("invalid or duplicate report member"), f.add(a.index), a.selected && h++;
					let o = t.get(a.index);
					if (o === null) {
						d.set(i, null);
						return;
					}
					a.selected && g++, d.set(i, u.childNodes.length);
					let s = n.cloneNode(!0);
					s.setAttribute("x", String(o)), u.appendChild(s);
				}), !m(r, e).includeNewItems && h && !g && K("empty inclusion filter needs unique-name member state");
				let _ = new Set([...f].map((e) => t.get(e)).filter((e) => e !== null));
				for (let t = 0; t < S.get(e).length; t++) if (!_.has(t)) {
					let e = Y(o, "item");
					e.setAttribute("x", String(t)), u.appendChild(e);
				}
				for (let [e, t] of p) d.set(t, u.childNodes.length), u.appendChild(e.cloneNode(!0));
				(C += u.childNodes.length) > a && K("value limit"), u.setAttribute("count", String(u.childNodes.length)), i ? n.replaceChild(u, i) : n.insertBefore(u, n.firstChild), c.set(e, d);
			}
			Ge(o, r, c), Ke(o, r, x, c);
			let l = {
				...e,
				xml: i(o)
			};
			return u(l, w), {
				pivot: e,
				next: l
			};
		})
	};
}
//#endregion
//#region src/core/native-pivot-model-refresh.js
var Je = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", X = (e) => {
	throw Error(`Cannot publish native model refresh: ${e}`);
};
function Ye(e, { previous: n, next: i } = {}, { maxCells: a = 1048576, maxCacheCells: o = 4194304, maxValues: c = 4194304 } = {}) {
	(!Number.isSafeInteger(a) || a < 0 || ![c, o].every((e) => Number.isSafeInteger(e) && e >= 0 && e <= 16777216)) && X("invalid work limits"), (!n || e.dataModel !== n) && X("stale model");
	let l = y(i), u = e.nativePivots;
	(!l || l.modelXml !== n.modelXml || l.connectionsXml !== n.connectionsXml) && X("invalid model or changed bindings");
	let f = S(l), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set();
	for (let e of f.bindings.connections) {
		let t = d(e.id);
		p.set(t, (p.get(t) || 0) + 1);
	}
	for (let e of f.bindings.connections.filter((e) => e.model)) {
		let t = d(e.id);
		(t === null || p.get(t) !== 1) && X("ambiguous model connection"), m.add(t);
	}
	if (!u) {
		let t = "Refresh Data Model";
		return e.transaction(t, () => {
			let r = (t) => {
				e.dataModel = t, e._changed("pivots");
			};
			r(l), e._push({
				label: t,
				undo: () => r(n),
				redo: () => r(l)
			});
		}), !0;
	}
	let h = s(e.colorPalette), b = {
		themes: {
			fontTheme: e.fontTheme,
			themeElements: { clrScheme: h.theme.map((e) => ({ rgb: e?.slice(1) })) },
			indexedColors: h.indexed.map((e) => e?.slice(1))
		},
		numberFormats: u.formats
	}, x = /* @__PURE__ */ new Map();
	function* C() {
		for (let n of u.caches) {
			let i = r(t(n.xml), "cacheSource", Je);
			if (i.length !== 1 && X("missing or ambiguous cache source"), i[0].getAttribute("type") !== "external" || !m.has(d(i[0].getAttribute("connectionId")))) continue;
			u.slicers?.some((e) => e.cache === n.key) && X("model slicer availability refresh is not implemented");
			let o = qe(u, n.key, l, { maxValues: c });
			x.set(n, o.cache);
			for (let { pivot: t, next: r } of o.reports) {
				let i = e.sheet(t.owner);
				(!i || i.kind === "chart") && X("non-worksheet report");
				let s = _(r, o.cache, {
					dataModel: l,
					nativePivots: u,
					paintContext: b,
					conditionalRules: i.rules,
					sheetName: i.name,
					maxCells: a,
					maxValues: c
				});
				yield {
					pivot: t,
					cache: n,
					nextCache: o.cache,
					plan: s
				};
			}
		}
	}
	let { updates: w, rules: ee } = g(e, C(), { maxCells: a });
	return v(e, w, {
		rules: ee,
		cacheUpdates: x,
		maxCells: a,
		maxCacheCells: o,
		dataModelUpdate: {
			previous: n,
			next: l
		}
	});
}
//#endregion
//#region src/core/data-model-refresh.js
var Xe = "http://schemas.microsoft.com/analysisservices/imbi", Ze = "http://schemas.microsoft.com/analysisservices/2003/engine", Z = (e) => {
	throw Error(`Cannot refresh linked Data Model: ${e}`);
}, Qe = (e) => String(e).normalize("NFC").toUpperCase(), Q = (e, t) => r(e, t, Ze), $e = (e, t) => (e.length !== 1 && Z(`missing or ambiguous ${t}`), e[0]), $ = (e, t) => Q(e, t)[0]?.textContent || "";
function et(e) {
	let t = (e.getAttributeNS("http://www.w3.org/2001/XMLSchema-instance", "type") || "").trim().split(":");
	return (t.length > 2 || !t.at(-1)) && Z("invalid source binding"), JSON.stringify([
		e.lookupNamespaceURI(t.length === 2 ? t[0] : null),
		t.at(-1),
		$(e, "TableID"),
		$(e, "ColumnID")
	]);
}
function tt(e) {
	for (let n of e.objects) {
		let e = t(n.xml);
		if (Array.from(e.getElementsByTagName("*")).some((e) => e.localName === "Relationship" && e.namespaceURI?.startsWith("http://schemas.microsoft.com/analysisservices/")) && Z("table relationships need rebuilding"), n.type !== "Dimension") continue;
		(Q(e, "Source").length || Q(Q(e, "Hierarchies")[0], "Hierarchy").length) && Z("derived dimensions and user hierarchies are not implemented");
		let r = Q(Q(e, "Attributes")[0], "Attribute"), i = new Set(r.map((e) => Qe($(e, "ID"))));
		for (let e of r) {
			(Q(e, "Source").length || Array.from(e.getElementsByTagName("*")).some((e) => e.localName === "Expression" && e.namespaceURI?.startsWith("http://schemas.microsoft.com/analysisservices/"))) && Z("calculated attribute dependencies are not implemented");
			let t = Q(Q(e, "KeyColumns")[0], "KeyColumn"), n = t.length === 1 && Q(t[0], "Source")[0];
			for (let t of Array.from(e.getElementsByTagNameNS(Ze, "Source"))) t.parentNode.localName !== "KeyColumn" && (t.parentNode.localName !== "NameColumn" || !n || et(t) !== et(n)) && Z("separate name/value sources need rebuilding");
			let r = Q(Q(e, "AttributeRelationships")[0], "AttributeRelationship");
			for (let t of r) ($(e, "Type") !== "RowNumber" || $(e, "Usage") !== "Key" || !n || et(n) !== JSON.stringify([
				"http://schemas.microsoft.com/analysisservices/2010/engine/200/200",
				"RowNumberBinding",
				"",
				""
			]) || !i.has(Qe($(t, "AttributeID"))) || !["", "Flexible"].includes($(t, "RelationshipType")) || !["", "Many"].includes($(t, "Cardinality"))) && Z("attribute relationships need rebuilding");
		}
	}
}
function nt(e, i) {
	let a = new Set(i.map((e) => e.path)), o = new Set(i.map((e) => e.group)), s = 0;
	for (let i of e.files) {
		if (!/\.tbl\.xml$/i.test(i.path)) continue;
		(i.size > 16777216 || (s += i.size) > 67108864) && Z("table metadata size limit");
		let e = t(n(i.read()).xml);
		(e.namespaceURI !== Xe || e.localName !== "XMObject" || e.getAttribute("class") !== "XMSimpleTable") && Z("unsupported table storage");
		let c = $e(r(e, "Properties", Xe), "table properties"), l = $e(r(c, "Settings", Xe), "table settings").textContent.trim(), u = Number(l);
		(!/^\+?\d+$/.test(l) || !Number.isSafeInteger(u) || u > 4367) && Z("invalid table settings");
		let d = u & 15;
		(d === 1 ? !a.has(i.path) : d !== 4 || !o.has(i.group)) && Z("unresolved dependent table storage");
	}
}
function rt(e, { maxValues: t = 4194304, stringSortKeys: n = null } = {}) {
	(!Number.isSafeInteger(t) || t < 0 || t > 16777216 || n !== null && !(n instanceof Map)) && Z("invalid preparation options");
	let r = e.dataModel, i = S(r);
	(!i.tables.length || new Set(i.tables.map((e) => Qe(e.id))).size !== i.tables.length) && Z("missing or ambiguous model tables");
	let a = new Set(i.tables.map((e) => e.id)), s = 0, c = 0;
	for (let [e, t] of n || []) {
		(!a.has(e) || !(t instanceof Map)) && Z("invalid collation table");
		for (let e of t.values()) {
			e instanceof Map || Z("invalid collation column");
			for (let t of e.values()) (!(t instanceof Uint8Array) || ++c > 2097152 || (s += t.length) > 16777216) && Z("collation key limit or type");
		}
	}
	tt(i);
	let l = x(r), u = o(l), d = i.tables.map((e) => ie(u, e));
	nt(u, d);
	let f = t, p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map();
	for (let [t, r] of i.tables.entries()) {
		let a = E(e, i, r.id, { maxValues: f }), o = a.rowCount * a.columns.length;
		p.set(d[t].path, new Map(a.columns.map((e) => [e.id, e.values]))), n?.has(r.id) && m.set(d[t].path, n.get(r.id)), f -= o;
	}
	let h = Re(l, p, {
		maxValues: t,
		stringSortKeys: m
	});
	return {
		previous: r,
		next: {
			...r,
			archive: b(h)
		}
	};
}
function it(e, t = {}) {
	return Ye(e, rt(e, t), t);
}
//#endregion
export { it as refreshLinkedModelReports };
