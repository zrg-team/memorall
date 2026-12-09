import { F as e, I as t, N as n, Ot as r, P as i, p as a, z as o } from "./tables-DrY4hmEu.js";
import { C as s } from "./refs-C5vhAR3V.js";
import { r as c, t as l } from "./xlsx-data-model-ByurzHh4.js";
//#region src/core/dax.js
var u = class extends Error {
	constructor(e) {
		super(e), this.name = "DaxError";
	}
};
function d(e) {
	if (typeof e != "string" || e.length > 1048576) throw new u("DAX expression exceeds size limit");
	let t = [], n = 0;
	for (; n < e.length;) {
		if (t.length >= 1e4) throw new u("DAX expression exceeds token limit");
		let r = e[n];
		if (/\s/.test(r)) {
			n++;
			continue;
		}
		if (e.startsWith("//", n) || e.startsWith("--", n)) {
			let t = e.indexOf("\n", n);
			n = t < 0 ? e.length : t + 1;
			continue;
		}
		if (e.startsWith("/*", n)) {
			let t = e.indexOf("*/", n + 2);
			if (t < 0) throw new u("Unterminated DAX comment");
			n = t + 2;
			continue;
		}
		if (r === "'" || r === "\"" || r === "[") {
			let i = r === "[" ? "]" : r, a = "", o = !1;
			for (n++; n < e.length;) {
				let t = e[n++];
				if (t !== i) {
					a += t;
					continue;
				}
				if (e[n] === i) {
					a += i, n++;
					continue;
				}
				o = !0;
				break;
			}
			if (!o) throw new u("Unterminated DAX identifier or string");
			t.push({
				kind: r,
				value: a
			});
			continue;
		}
		let i = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/.exec(e.slice(n));
		if (i) {
			let e = Number(i[0]);
			if (!Number.isFinite(e) || !/[.eE]/.test(i[0]) && !Number.isSafeInteger(e)) throw new u("Invalid or inexact DAX number");
			t.push({
				kind: "number",
				value: e
			}), n += i[0].length;
			continue;
		}
		let a = /^[\p{L}_][\p{L}\p{M}\p{N}_]*/u.exec(e.slice(n));
		if (a) {
			t.push({
				kind: "word",
				value: a[0]
			}), n += a[0].length;
			continue;
		}
		if ("(),+-".includes(r)) {
			t.push({ kind: r }), n++;
			continue;
		}
		throw new u(`Unsupported DAX syntax at character ${n + 1}`);
	}
	let r = 0, i = (e) => t[r]?.kind === e ? t[r++] : null, a = (e) => {
		if (!i(e)) throw new u(`Expected ${e} in DAX expression`);
	}, o = (e) => {
		if (e > 64) throw new u("DAX expression exceeds nesting limit");
		let n = t[r++];
		if (!n) throw new u("Incomplete DAX expression");
		if (n.kind === "+" || n.kind === "-") {
			let t = o(e + 1);
			return {
				kind: "sign",
				negative: n.kind === "-",
				argument: t
			};
		}
		if (n.kind === "(") {
			let t = o(e + 1);
			return a(")"), t;
		}
		if (n.kind === "number" || n.kind === "\"") return {
			kind: "literal",
			value: n.value
		};
		if (n.kind === "[") return {
			kind: "reference",
			table: null,
			name: n.value
		};
		if (n.kind === "word" || n.kind === "'") {
			let t = i("[");
			if (t) return {
				kind: "reference",
				table: n.value,
				name: t.value
			};
			if (n.kind === "word" && i("(")) {
				let t = [];
				if (!i(")")) {
					do
						t.push(o(e + 1));
					while (i(","));
					a(")");
				}
				return {
					kind: "call",
					name: n.value.toUpperCase(),
					args: t
				};
			}
			return {
				kind: "table",
				name: n.value
			};
		}
		throw new u("Invalid DAX expression");
	}, s = o(0);
	if (r !== t.length) throw new u("Unsupported trailing DAX expression");
	return s;
}
function f(e, t = {}, { maxValues: n = 4194304 } = {}) {
	let r = d(e);
	if (!Number.isSafeInteger(n) || n < 0) throw new u("Invalid DAX evaluation limit");
	let i = n, a = (e) => {
		if (e == null) return null;
		if (typeof e != "number" || !Number.isFinite(e)) throw new u("DAX expression requires a finite number");
		return e;
	}, o = (e, t, n = t) => {
		if (e.args.length < t || e.args.length > n) throw new u(`Invalid argument count for ${e.name}`);
	}, s = (e) => {
		o(e, 1);
		let n = e.args[0];
		if (n.kind !== "reference") throw new u(`${e.name} requires a column reference`);
		let r = t.column?.(n.table ?? t.table, n.name);
		if (!r || typeof r[Symbol.iterator] != "function") throw new u(`Unresolved DAX column ${n.name}`);
		let s = t.columnType?.(n.table ?? t.table, n.name) === "integer", c = 0, l = 0, d = Infinity, f = -Infinity, p = !1, m = 0n, h = null, g = null;
		for (let t of r) {
			if (--i < 0) throw new u("DAX evaluation exceeds value limit");
			if (t == null) continue;
			let n = s && typeof t == "bigint";
			if (n && (t < -(1n << 63n) || t >= 1n << 63n)) throw new u("Data Model integer overflow");
			if (e.name === "COUNTA" || e.name === "COUNT") {
				if (!n && ![
					"number",
					"string",
					"boolean"
				].includes(typeof t) || typeof t == "number" && !Number.isFinite(t)) throw new u("Invalid DAX column value");
				if (e.name === "COUNT" && typeof t == "boolean") throw new u("COUNT does not support logical columns");
				c++;
				continue;
			}
			if (e.name !== "AVERAGE" || typeof t != "boolean") {
				if (e.name === "AVERAGE" && typeof t == "string") {
					p = !0;
					continue;
				}
				if (n || a(t), c++, s) {
					if (!n && !Number.isInteger(t)) throw new u("A whole-number model column contains a fractional value");
					let e = BigInt(t);
					if (e < -(1n << 63n) || e >= 1n << 63n) throw new u("Data Model integer overflow");
					m += e, (h == null || e < h) && (h = e), (g == null || e > g) && (g = e);
				} else l += t, d = Math.min(d, t), f = Math.max(f, t);
			}
		}
		if (!c || e.name === "AVERAGE" && p) return null;
		if (e.name === "COUNT" || e.name === "COUNTA") return c;
		if (s) {
			if (e.name === "AVERAGE") return a(Number(m) / c);
			let t = e.name === "MIN" ? h : e.name === "MAX" ? g : m;
			if (t < -(1n << 63n) || t >= 1n << 63n) throw new u("Data Model integer overflow");
			return t >= BigInt(-(2 ** 53 - 1)) && t <= BigInt(2 ** 53 - 1) ? Number(t) : t;
		}
		let _ = e.name === "MIN" ? d : e.name === "MAX" ? f : e.name === "AVERAGE" ? l / c : l;
		return a(_);
	}, c = (e) => {
		if (e.kind === "literal") return e.value;
		if (e.kind === "sign") {
			let t = c(e.argument), n = typeof t == "bigint" ? t : a(t);
			return n == null ? null : e.negative ? -n : n;
		}
		if (e.kind === "reference") {
			if (!t.measure) throw new u(`Unresolved DAX measure ${e.name}`);
			return t.measure(e.table ?? t.table, e.name);
		}
		if (e.kind !== "call") throw new u("A DAX table cannot be used as a scalar");
		if ([
			"SUM",
			"AVERAGE",
			"MIN",
			"MAX",
			"COUNT",
			"COUNTA"
		].includes(e.name)) return s(e);
		if (e.name === "BLANK") return o(e, 0), null;
		if (e.name === "TRUE" || e.name === "FALSE") return o(e, 0), e.name === "TRUE";
		if (e.name === "COUNTROWS") {
			if (o(e, 0, 1), e.args.length && e.args[0].kind !== "table") throw new u("COUNTROWS requires a table");
			let n = t.rowCount?.(e.args[0]?.name ?? t.table);
			if (!Number.isSafeInteger(n) || n < 0) throw new u("Unresolved DAX table");
			return n || null;
		}
		if (e.name === "DIVIDE") {
			o(e, 2, 3);
			let t = (e) => e.kind === "literal" || e.kind === "sign" && t(e.argument) || e.kind === "call" && e.name === "BLANK" && !e.args.length;
			if (e.args[2] && !t(e.args[2])) throw new u("DIVIDE alternate result must be a constant");
			let n = (e) => a(typeof e == "bigint" ? Number(e) : e), r = n(c(e.args[0])), i = n(c(e.args[1]));
			return i ? r == null ? null : a(r / i) : e.args[2] ? c(e.args[2]) : null;
		}
		throw new u(`Unsupported DAX function ${e.name}`);
	};
	return c(r);
}
//#endregion
//#region src/core/data-model-source.js
var p = (e) => String(e).normalize("NFC").toUpperCase(), m = (e, t) => {
	if (e.length !== 1) throw new u(`${e.length ? "Ambiguous" : "Missing"} ${t}`);
	return e[0];
};
function h(e, t, n) {
	let r = m(t.bindings.tables.filter((e) => p(e.id) === p(n.id)), `source binding for ${n.name}`), i = m(t.bindings.connections.filter((e) => p(e.name) === p(r.connection)), `connection for ${n.name}`);
	if (i.type !== "102" || !i.sourceName || i.model) throw new u("Only linked worksheet model sources can be evaluated");
	return g(e, i.sourceName);
}
function g(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r = 0; r < 64; r++) {
		let r = e.names.filter((e) => !e.sheet && p(e.name) === p(t));
		if (!r.length) break;
		let i = m(r, `source name ${t}`);
		if (n.has(p(t)) || i.relative) throw new u("Invalid linked model source name");
		n.add(p(t)), t = i.ref;
	}
	if (e.names.some((e) => !e.sheet && p(e.name) === p(t))) throw new u("Linked source name exceeds nesting limit");
	let r;
	try {
		r = s(t);
	} catch {
		throw new u("Invalid linked model source reference");
	}
	let i = r.type === "tref" && r.spec === "" ? r.table : r.type === "name" ? r.name : null, o = i && e.tableByName(i);
	if (o) {
		let t = a(o.table);
		return {
			tableName: o.table.name,
			sheet: o.sheet,
			headers: e.tableColumns(o.sheet.id, o.table),
			c1: o.table.range.c1,
			r1: t.dataStart,
			r2: t.dataEnd
		};
	}
	if (r.type === "ref" && r.ref.sheet && !r.ref.sheetEnd && ["range", "cell"].includes(r.ref.kind)) {
		let t = e.sheetByName(r.ref.sheet), n = r.ref;
		if (!t) throw new u("Missing linked model worksheet");
		let i = Array.from({ length: n.c2 - n.c1 + 1 }, (r, i) => e.getValue(t.id, n.r1, n.c1 + i));
		if (i.some((e) => typeof e != "string" || !e)) throw new u("Linked model source requires column headers");
		return {
			sheet: t,
			headers: i,
			c1: n.c1,
			r1: n.r1 + 1,
			r2: n.r2
		};
	}
	throw new u("Unsupported linked model source reference");
}
var _ = "http://schemas.microsoft.com/analysisservices/2003/engine", v = "http://schemas.microsoft.com/analysisservices/2010/engine/200/200";
function y(e, t, n) {
	if (n.keys?.length !== 1) throw new u("Model column requires a single source key");
	let r = n.keys[0], i = r.dataType, a = ["BigInt", "Integer"].includes(i) ? "integer" : i === "Double" ? "number" : [
		"WChar",
		"VarWChar",
		"Char",
		"VarChar"
	].includes(i) ? "string" : i === "Bool" ? "boolean" : null;
	if (!a) throw new u(`Unsupported Data Model column type ${i || "(missing)"}`);
	let o = n.id, s = null;
	if (r.source) {
		let a = r.source;
		if (a.type === "RowNumberBinding" && a.namespace === v) {
			if (i !== "Integer" || n.type !== "RowNumber") throw new u("Invalid model row-number binding");
			s = "rowNumber";
		} else if (a.type === "ColumnBinding" && a.namespace === _) {
			if (!a.columnId || ![t.id, e.tableName].filter(Boolean).some((e) => p(e) === p(a.tableId))) throw new u("Unsupported linked column source table");
			o = a.columnId;
		} else throw new u("Unsupported model column source binding");
	}
	let c = {
		TrimLeft: "Left",
		TrimRight: "Right",
		TrimAll: "LeftRight",
		TrimNone: "None"
	}[r.format], l = r.trimming || c || "Right";
	if (a === "string" && (![
		"Left",
		"Right",
		"LeftRight",
		"None"
	].includes(l) || r.trimming && c && c !== l)) throw new u("Unsupported or conflicting Data Model text trimming");
	let d = r.nullProcessing || "Automatic";
	if (![
		"Preserve",
		"Automatic",
		"ZeroOrBlank",
		"Error"
	].includes(d)) throw new u("Unsupported Data Model null processing");
	let f = (e) => p(r.source ? e : String(e).replace(/^ +| +$/g, "")), h = s ? [] : e.headers.flatMap((e, t) => f(e) === p(o) ? [t] : []);
	return {
		trimming: l,
		nullProcessing: d,
		generated: s,
		index: s ? null : e.c1 + m(h, `linked source column ${o}`),
		type: a,
		bits: i === "BigInt" ? 64 : i === "Integer" ? 32 : null
	};
}
function b(e, t, n, r) {
	let i = n.generated === "rowNumber" ? r - t.r1 : e.getValue(t.sheet.id, r, n.index);
	if (i == null) {
		if (n.nullProcessing === "Preserve") return null;
		if (n.nullProcessing === "Error") throw new u("Null source value is forbidden by its Data Model column");
		i = n.type === "string" ? "" : n.type !== "boolean" && 0;
	}
	if (typeof i !== (n.type === "integer" ? "number" : n.type) || typeof i == "number" && !Number.isFinite(i) || n.type === "integer" && !Number.isInteger(i)) throw new u("Linked source value does not match its Data Model column type");
	if (n.bits) {
		let e = BigInt(i), t = 1n << BigInt(n.bits - 1);
		if (e < -t || e >= t) throw new u("Linked source value exceeds its Data Model integer type");
	}
	if (n.type === "string") {
		let e = i;
		return (n.trimming === "Left" || n.trimming === "LeftRight") && (e = e.replace(/^ +/, "")), (n.trimming === "Right" || n.trimming === "LeftRight") && (e = e.replace(/ +$/, "")), e;
	}
	return i;
}
function x(e, t, n, { columns: r = null, maxValues: i = 4194304 } = {}) {
	if (!Number.isSafeInteger(i) || i < 0 || i > 16777216) throw new u("Invalid linked source value limit");
	let a = m(t.tables.filter((e) => p(e.id) === p(n)), `model table ${n}`), o = h(e, t, a), s = r ?? a.columns.map((e) => e.id);
	if (!Array.isArray(s) || s.some((e) => typeof e != "string") || new Set(s.map(p)).size !== s.length) throw new u("Invalid linked source columns");
	let c = Math.max(0, o.r2 - o.r1 + 1);
	if (c * s.length > i) throw new u("Linked source exceeds value limit");
	let l = s.map((t) => {
		let n = m(a.columns.filter((e) => p(e.id) === p(t)), `model column ${t}`), r = y(o, a, n), i = Array(c);
		for (let t = 0; t < c; t++) {
			let n = b(e, o, r, o.r1 + t);
			i[t] = n !== null && r.type === "integer" ? BigInt(n) : n;
		}
		return {
			id: n.id,
			name: n.name,
			type: r.type,
			values: i
		};
	});
	return {
		id: a.id,
		rowCount: c,
		sheetId: o.sheet.id,
		firstRow: o.r1,
		columns: l
	};
}
//#endregion
//#region src/core/data-model-table.js
var S = "http://schemas.microsoft.com/analysisservices/imbi", C = (e) => {
	throw Error(`Invalid Data Model table storage: ${e}`);
}, w = (e, t) => (e.length !== 1 && C(`missing or ambiguous ${t}`), e[0]);
function ee(e, r) {
	let a = w(e.files.filter((e) => e.path === r.path), "dimension definition").group;
	(!a || a.class !== 100006 || a.id !== r.id || typeof a.persistPath != "string" || !a.persistPath) && C("dimension object group"), (!Array.isArray(r.dataFiles) || !r.dataFiles.length || new Set(r.dataFiles).size !== r.dataFiles.length || r.dataFiles.some((e) => typeof e != "string" || !e || /[\\/\0]/.test(e) || e === "." || e === "..")) && C("file inventory");
	let o = a.persistPath + (/[\\/]$/.test(a.persistPath) ? "" : a.persistPath.includes("\\") ? "\\" : "/"), s = /* @__PURE__ */ new Map();
	for (let t of e.files) s.has(t.path) && C("duplicate archive path"), s.set(t.path, t);
	let c = [], l = 0;
	for (let e of r.dataFiles) {
		let r = s.get(o + e);
		if ((!r || r.group !== a) && C("declared file ownership"), !e.endsWith(".tbl.xml")) continue;
		(!Number.isSafeInteger(r.size) || r.size < 0 || r.size > 16777216 || (l += r.size) > 67108864) && C("metadata size limit");
		let u = r.read();
		u.length !== r.size && C("metadata size mismatch");
		let d = t(n(u).xml);
		(d.namespaceURI !== S || d.localName !== "XMObject" || d.getAttribute("class") !== "XMSimpleTable") && C("table root");
		let f = w(i(d, "Properties", S), "table Properties"), p = w(i(f, "Settings", S), "table Settings").textContent.trim();
		(!/^[+]?\d+$/.test(p) || !Number.isSafeInteger(Number(p)) || Number(p) > 4367) && C("table Settings"), (Number(p) & 15) == 1 && c.push(r);
	}
	return w(c, "main table");
}
//#endregion
//#region src/core/data-model-columns.js
var T = "http://schemas.microsoft.com/analysisservices/imbi", te = /* @__PURE__ */ new Set([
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
]), E = 16777216, D = (e) => {
	throw Error(`Invalid Data Model column: ${e}`);
}, O = (e, t = 0, n = E) => ((!Number.isSafeInteger(e) || e < t || e > n) && D("integer bounds"), e), k = (e) => O(e, -2147483648, 2147483647);
function ne(e, t, n) {
	(!Array.isArray(e) || !e.length || e.length > 65536) && D("input"), O(t);
	let r = 0;
	for (let i of e) r += O(i.records), r > t && D("identifier limit"), k(i.min), n && i.type !== "packed" && D("mapping compression"), (![
		"packed",
		"hybrid",
		"sequence"
	].includes(i.type) || i.type !== "sequence" && !te.has(i.bits)) && D("compression"), i.type === "sequence" && (i.min < 0 || i.min + i.records - 1 > 2e9) && D("row number bounds");
	for (let t = 0; !n && t < e.length - 1; t++) {
		let n = e[t].records;
		(n < 16384 || n & n - 1 || n !== e[0].records) && D("nonfinal segment row count");
	}
	return r;
}
function re(e, t, { maxIds: n = E } = {}, r = !1) {
	(!(e instanceof Uint8Array) || e.length > 268435456) && D("input");
	let i = ne(t, n, r), a = new Int32Array(i), o = new DataView(e.buffer, e.byteOffset, e.byteLength), s = 0, c = 0, l = () => {
		s + 8 > e.length && D("truncated segment size");
		let t = o.getBigUint64(s, !0);
		s += 8, t > BigInt(Math.floor((e.length - s) / 8)) && D("segment size");
		let n = Number(t) * 8, r = s;
		return s += n, {
			start: r,
			size: n,
			end: s
		};
	}, u = (t, n) => {
		for (let r = t; r < n; r++) e[r] && D("nonzero padding");
	};
	for (let n of t) {
		let t = l(), r = n.type === "packed" ? t : l(), i = Math.floor(64 / (n.bits || 1)), s = (1n << BigInt(n.bits || 1)) - 1n, d = -1, f = 0n, p = (e) => {
			if (n.type === "sequence") return n.min + e;
			let t = Math.floor(e / i);
			return (t + 1) * 8 > r.size && D("truncated packed identifiers"), d !== t && (f = o.getBigUint64(r.start + t * 8, !0), d = t), k(n.min + Number(f >> BigInt(e % i * n.bits) & s));
		}, m = 0;
		if (n.type === "packed") for (; m < n.records; m++) a[c++] = p(m);
		else {
			n.allocated != null && O(n.allocated, 0, e.length / 4) * 4 !== t.size && D("allocation size");
			let r = t.start, i = 0;
			for (; i < n.records;) {
				r + 8 > t.end && D("truncated RLE entries");
				let e = o.getInt32(r, !0), s = o.getUint32(r + 4, !0);
				if (r += 8, (!s || s > n.records - i) && D("RLE count"), e < 0) {
					-e - 1 !== m && D("RLE subsegment offset"), n.type === "sequence" && (e !== -1 || s !== n.records) && D("row number run");
					for (let e = 0; e < s; e++) a[c++] = p(m++);
				} else (n.type === "sequence" || s < 64) && D("RLE repeat count"), a.fill(e, c, c + s), c += s;
				i += s;
			}
			n.used != null && O(n.used, 0, t.size / 4) * 4 < r - t.start && D("used storage size"), u(r, t.end);
		}
		n.packedRecords != null && O(n.packedRecords) !== m && D("subsegment record count"), n.type === "sequence" ? r.size && D("row number subsegment") : u(r.start + Math.ceil(m / i) * 8, r.end);
	}
	return u(s, e.length), a;
}
function ie(e, t, { maxIds: n = E } = {}, r = !1) {
	!(e instanceof Int32Array) && !Array.isArray(e) && D("identifier input");
	let i = ne(t, n, r);
	if (e.length !== i && D("identifier count"), Array.isArray(e)) for (let t of e) k(t);
	let a = [], o = 0, s = 0;
	for (let n of t) {
		let t = o + n.records, r = [], i = new Int32Array(n.type === "sequence" ? 0 : n.records), c = 0;
		if (n.type === "packed") for (let n = o; n < t; n++) i[c++] = e[n];
		else if (n.type === "sequence") {
			for (let r = o; r < t; r++) e[r] !== n.min + r - o && D("row number sequence");
			n.records && r.push(-1, n.records), c = n.records;
		} else for (let n = o; n < t;) {
			let a = n + 1;
			for (; a < t && e[a] === e[n];) a++;
			let o = a - n, s = e[n];
			s >= 0 && o >= 64 ? r.push(s, o) : (r.length && r[r.length - 2] < 0 ? r[r.length - 1] += o : r.push(-c - 1, o), i.fill(s, c, c + o), c += o), n = a;
		}
		let l = { ...n }, u = Math.floor(64 / (n.bits || 1)), d = 0;
		if (n.type !== "packed") {
			let e = O(n.allocated ?? 0, 0, 67108864), t = O(n.used ?? 0, 0, e);
			l.used = Math.max(t, r.length), l.allocated = Math.max(e, Math.ceil(l.used / 2) * 2), l.allocated = Math.ceil(l.allocated / 2) * 2, l.packedRecords = c, d = l.allocated * 4;
		} else n.packedRecords != null && (l.packedRecords = c);
		let f = n.type === "sequence" ? 0 : Math.ceil(c / u) * 8;
		if (n.type !== "sequence") for (let e = 0; e < c; e++) {
			let t = i[e] - n.min;
			(t < 0 || t >= 2 ** n.bits) && D("identifier does not fit compression");
		}
		s += 8 + f + (n.type === "packed" ? 0 : 8 + d), s > 268435456 && D("encoded size limit"), a.push({
			metadata: l,
			runs: r,
			packed: i,
			packedCount: c,
			packedBytes: f,
			primaryBytes: d,
			perWord: u
		}), o = t;
	}
	let c = new Uint8Array(s), l = new DataView(c.buffer), u = 0;
	for (let e of a) {
		let { metadata: t, runs: n, packed: r, packedCount: i, packedBytes: a, primaryBytes: o, perWord: s } = e;
		if (t.type !== "packed") {
			l.setBigUint64(u, BigInt(o / 8), !0), u += 8;
			for (let e = 0; e < n.length; e += 2) l.setInt32(u + e * 4, n[e], !0), l.setUint32(u + e * 4 + 4, n[e + 1], !0);
			u += o;
		}
		if (l.setBigUint64(u, BigInt(a / 8), !0), u += 8, t.type !== "sequence") for (let e = 0; e < i;) {
			let n = 0n;
			for (let a = 0; a < s && e < i; a++, e++) n |= BigInt(r[e] - t.min) << BigInt(a * t.bits);
			l.setBigUint64(u, n, !0), u += 8;
		}
	}
	return {
		bytes: c,
		segments: a.map((e) => e.metadata)
	};
}
function ae(e, t, n = {}) {
	return ie(e, t, n);
}
function oe(e, t, n = {}) {
	return ie(e, t, n, !0);
}
var A = (e, t) => i(e, t, T), j = (e, t) => (e.length !== 1 && D(`missing or duplicate ${t}`), e[0]), M = (e, t) => j(A(e, t), t), se = (e) => M(e, "Properties"), N = (e, t, n = 0, r = E) => {
	let i = M(se(e), t).textContent.trim();
	return /^[+-]?\d+$/.test(i) || D(`invalid ${t}`), O(Number(i), n, r);
}, ce = (e, t, n, r) => j(A(M(e, t), n).filter((e) => M(e, "Name").textContent === r), r), P = (e, t) => M(ce(e, "Members", "Member", t), "XMObject"), F = (e, t) => A(ce(e, "Collections", "Collection", t), "XMObject");
function I(e) {
	let t = e.getAttribute("class"), n = /^XMRENoSplitCompressionInfo<(\d+)>$/.exec(t);
	!n && t !== "XM123CompressionInfo" && D(`unsupported compression ${t}`);
	let r = n ? Number(n[1]) : null;
	return n && !te.has(r) && D("unsupported bit width"), {
		bits: r,
		min: N(e, "Min", -2147483648, 2147483647)
	};
}
function L(e) {
	let t = e.getAttribute("class");
	if (t === "XMSegment1Map") return {
		segments: 1,
		records: N(e, "Records"),
		perSegment: null
	};
	if (/^XMSegmentEqualMapEx<XMSegmentEqualMap_(?:Fast|Complex)Instantiation>$/.test(t)) return {
		segments: N(e, "Segments", 1, 65536),
		records: N(e, "Records"),
		perSegment: N(e, "RecordsPerSegment")
	};
	D("unsupported segment map");
}
function le(e, t, n) {
	let r = A(e, "Members");
	r.length > 1 && D("duplicate Members");
	let i = A(r[0], "Member").filter((e) => M(e, "Name").textContent === "SegmentMap");
	if (!i.length) return null;
	let a = M(j(i, "SegmentMap"), "XMObject"), o = a.getAttribute("class") === "XMMultiPartSegmentMap" ? F(a, "Partitions").map(L) : [L(a)];
	(o.length !== t.length || o.reduce((e, t) => e + t.records, 0) > E) && D("table partition map counts");
	for (let e of n) {
		e.files.length !== o.length && D("partition file count");
		let n = new Map(e.files.map((e) => [e.partition, e])), r = 0;
		for (let i = 0; i < o.length; i++) {
			let a = n.get(t[i]), s = o[i];
			a || D("missing partition file");
			let c = e.segments.slice(r, r + a.segments);
			r += a.segments, (a.segments !== s.segments || c.length !== s.segments || c.reduce((e, t) => e + t.records, 0) !== s.records || s.perSegment !== null && c.slice(0, -1).some((e) => e.records !== s.perSegment)) && D("partition segment map mismatch");
		}
		r !== e.segments.length && D("unassigned partition segments");
	}
	return o.map((e, n) => ({
		partition: t[n],
		...e
	}));
}
function R(n, { hierarchy: r = !1 } = {}) {
	let i = t(n);
	(i.namespaceURI !== T || i.localName !== "XMObject" || i.getAttribute("class") !== "XMSimpleTable") && D("storage metadata root");
	let a;
	r && ((N(i, "Settings", 0, 4367) & 15) != 4 && D("not an intrinsic hierarchy table"), a = L(P(i, "SegmentMap")));
	let o = F(i, "Partitions").map((e) => N(e, "Partition", 0, 2147483647));
	new Set(o).size !== o.length && D("duplicate partition");
	let s = F(i, "Columns").map((t) => {
		t.getAttribute("class") !== "XMRawColumn" && D("unsupported column class");
		let n = F(t, "Segments").map((e) => {
			e.getAttribute("class") !== "XMColumnSegment" && D("segment class");
			let t = P(e, "CompressionInfo"), n = t.getAttribute("class"), r = /^XMHybridRLECompressionInfo<class (.*)>$/.exec(n), i = N(e, "Records");
			if (!r) {
				let e = I(t);
				return e.bits ?? D("standalone row number compression"), {
					...e,
					records: i,
					type: "packed"
				};
			}
			let a = P(t, "SubCompression"), o = I(a), s = P(e, "SubSegment");
			(a.getAttribute("class") !== r[1] || s.getAttribute("class") !== "XMColumnSegment") && D("subsegment compression");
			let c = I(P(s, "CompressionInfo"));
			(c.bits !== o.bits || c.min !== o.min) && D("conflicting subsegment parameters");
			let l = P(t, "RLECompression");
			l.getAttribute("class") !== "XMRLECompressionInfo" && D("RLE class");
			let u = N(l, "StorageAllocSize", 0, 134217728), d = N(l, "StorageUsedSize", 0, u);
			return ["false", "0"].includes(M(se(l), "SegmentNeedsResizing").textContent.trim()) || D("unsettled segment"), {
				...o,
				records: i,
				packedRecords: N(s, "Records"),
				type: o.bits == null ? "sequence" : "hybrid",
				allocated: u,
				used: d
			};
		}), r = A(M(t, "DataObjects"), "DataObject").map((e) => M(e, "XMObject")).filter((e) => e.getAttribute("class") === "XMRawColumnPartitionDataObject").map((e) => ({
			name: e.getAttribute("name"),
			partition: N(e, "Partition", 0, 2147483647),
			segments: N(e, "SegmentCount", 1, 65536)
		}));
		(r.some((e) => !e.name) || new Set(r.map((e) => e.partition)).size !== r.length) && D("column files");
		let i = A(t, "Properties");
		return i.length > 1 && D("duplicate column Properties"), {
			name: t.getAttribute("name"),
			...e(i[0], {
				namespace: T,
				localeName: "Locale"
			}),
			segments: n,
			files: r
		};
	});
	return (s.some((e) => !e.name) || new Set(s.map((e) => e.name)).size !== s.length) && D("column names"), {
		name: i.getAttribute("name"),
		partitions: o,
		columns: s,
		...r ? { segmentMap: a } : { partitionMaps: le(i, o, s) }
	};
}
function ue(e, t, r, i, a) {
	e.files.includes(t) || D("foreign metadata file"), t.size > 16777216 && D("metadata size");
	let o = t.read(), s = n(o).xml, c = R(s, { hierarchy: a }), l = j(c.columns.filter((e) => e.name === r), "column"), u = i.maxIds ?? E;
	O(u);
	let d = l.segments.reduce((e, t) => e + t.records, 0);
	d > u && D("identifier limit");
	let f = !c.partitions.length && a && l.files.length === 1 ? [l.files[0].partition] : c.partitions;
	if (l.files.length !== f.length && D("partition file count"), a) {
		let e = c.segmentMap;
		(e.records !== d || e.segments !== l.segments.length) && D("hierarchy segment map counts"), e.perSegment !== null && l.segments.slice(0, -1).some((t) => t.records !== e.perSegment) && D("hierarchy segment map size");
	}
	let p = t.path.slice(0, Math.max(t.path.lastIndexOf("/"), t.path.lastIndexOf("\\")) + 1), m = new Int32Array(d), h = 0, g = 0;
	for (let t of f) {
		let n = j(l.files.filter((e) => e.partition === t), "partition file"), r = j(e.files.filter((e) => e.path === p + n.name), "column data file"), i = l.segments.slice(h, h + n.segments);
		i.length !== n.segments && D("partition segment count");
		let o = re(r.read(), i, { maxIds: u - g }, a);
		m.set(o, g), g += o.length, h += n.segments;
	}
	return (h !== l.segments.length || g !== d) && D("unassigned segments"), m;
}
function de(e, t, n, r = {}) {
	return ue(e, t, n, r, !1);
}
function fe(e, t, n, r = {}) {
	return ue(e, t, n, r, !0);
}
//#endregion
//#region src/core/data-model-dictionaries.js
var z = 268435456, B = 1048576, V = 16777216, H = (e) => {
	throw Error(`Invalid Data Model dictionary: ${e}`);
}, U = (e, t) => ((!Number.isSafeInteger(e) || e < 0 || e > t) && H("size limit"), e), pe = new TextDecoder("utf-16le", {
	fatal: !0,
	ignoreBOM: !0
});
function me(e, t, n, r, i) {
	let a = [];
	for (let t = 0; t < 256; t++) {
		let n = e[t >> 1] >> (t & 1) * 4 & 15;
		n === 1 && H("Huffman code length"), n && a.push({
			symbol: t,
			length: n
		});
	}
	a.sort((e, t) => e.length - t.length || e.symbol - t.symbol);
	let o = Array.from({ length: 16 }, () => /* @__PURE__ */ new Map()), s = 0, c = 0;
	for (let e of a) s *= 2 ** (e.length - c), s >= 2 ** e.length && H("oversubscribed Huffman alphabet"), o[e.length].set(s++, e.symbol), c = e.length;
	return !a.length && n && H("empty Huffman alphabet"), n > t.length * 8 && H("Huffman buffer bounds"), (e, a, s) => {
		(e > a || a > n) && H("Huffman string bounds");
		let c = Math.min(i, s) * 2, l = new Uint8Array(Math.min(c, Math.floor((a - e) / 2) * (r === null ? 1 : 2))), u = 0, d = 0, f = 0;
		for (let n = e; n < a; n++) {
			let e = n >> 3, i = e ^ 1;
			u = u * 2 + (t[i < t.length ? i : e] >> 7 - (n & 7) & 1), ++d > 15 && H("invalid Huffman code");
			let a = o[d].get(u);
			a !== void 0 && (f + (r === null ? 1 : 2) > l.length && H("string size limit"), l[f++] = a, r !== null && (l[f++] = r), u = 0, d = 0);
		}
		return (d || f % 2) && H("incomplete Huffman string"), pe.decode(l.subarray(0, f));
	};
}
function he(e, { flags: t = 0, maxItems: n = B, maxChars: r = V } = {}) {
	(!(e instanceof Uint8Array) || e.length > z) && H("input"), U(t, 263), t & -264 && H("dictionary flags"), U(n, B), U(r, V);
	let i = new DataView(e.buffer, e.byteOffset, e.byteLength), a = 0, o = (t) => {
		t > e.length - a && H("truncated storage");
		let n = a;
		return a += t, n;
	}, s = () => i.getUint32(o(4), !0), c = (e = z) => {
		let t = i.getBigUint64(o(8), !0);
		return t > BigInt(e) && H("size limit"), Number(t);
	}, l = () => {
		let t = e[o(1)];
		return t > 1 && H("boolean"), !!t;
	};
	if (s() !== 2 && H("not a string dictionary"), t & 1) {
		let e = s(), t = s(), n = s(), r = s();
		(e > 2 || !t || !n || r * t > n || i.getBigInt64(o(8), !0) !== -1n) && H("hash header");
	}
	let u = c(n), d = l(), f = c(r), p = c(524288);
	!p && u && H("page count");
	let m = [], h = 0;
	for (let t = 0; t < p; t++) {
		let t = c(1), n = l(), p = c(u), g = c(u), _ = l();
		(t !== Number(_) || _ && !d || p !== h || g > u - p) && H("page metadata"), n && H("null string page is unsupported"), s() !== 2864434397 && H("page start marker"), h += g;
		let v;
		if (_) {
			let t = s(), n = s(), r = c();
			n !== 703121 && n !== 703122 && H("Huffman character set");
			let i = n === 703121 ? e[o(1)] : null, l = s();
			(l < 2 || l > 12) && H("Huffman lookup width");
			let u = e.subarray(a, a + 128);
			o(128);
			let d = c();
			d !== r && H("Huffman allocation");
			let m = e.subarray(a, a + d);
			o(d), v = {
				start: p,
				size: g,
				totalBits: t,
				decode: me(u, m, t, i, f)
			};
		} else {
			c();
			let e = c(r + g), t = c();
			(t % 2 || e * 2 > t) && H("string allocation");
			let n = o(t), a = /* @__PURE__ */ new Map(), s = 0;
			for (let t = 0; t < e; t++) i.getUint16(n + t * 2, !0) || (t - s > f && H("longest string"), a.size >= g && H("page string count"), a.set(s, {
				start: n + s * 2,
				end: n + t * 2
			}), s = t + 1);
			(s !== e || a.size !== g) && H("unterminated or missing strings"), v = {
				start: p,
				size: g,
				entries: a,
				seen: /* @__PURE__ */ new Set()
			};
		}
		s() !== 2882382797 && H("page end marker"), m.push(v);
	}
	(h !== u || c(n) !== u || s() !== 8) && H("record handle vector");
	let g = o(u * 8), _ = Array(u), v = 0;
	for (let t = 0; t < u; t++) {
		let n = i.getUint32(g + t * 8, !0), a = m[i.getUint32(g + t * 8 + 4, !0)];
		(!a || t < a.start || t >= a.start + a.size) && H("record page");
		let o;
		if (a.decode) {
			t === a.start && n !== 0 && H("first string offset");
			let e = t + 1 === a.start + a.size ? a.totalBits : i.getUint32(g + (t + 1) * 8, !0);
			o = a.decode(n, e, r - v);
		} else {
			let t = a.entries.get(n);
			(!t || a.seen.has(n)) && H("record string offset"), a.seen.add(n), o = pe.decode(e.subarray(t.start, t.end));
		}
		v += o.length, v > r && H("decoded character limit"), _[t] = o;
	}
	for (; a < e.length; a++) e[a] && H("nonzero file padding");
	return _;
}
function ge(e, t) {
	(!e || !Number.isInteger(e.algorithm) || (t ? e.algorithm < 0 || e.algorithm > 2 : e.algorithm !== -1)) && H("hash algorithm");
	let { entrySize: n, binSize: r, localCount: i } = e;
	return (!Number.isInteger(n) || n <= 0 || n > z || ![64, 128].includes(r) || i !== Math.floor((r - 12) / n)) && H("hash geometry"), e;
}
function _e(e, t, n) {
	e.setInt32(t, n.algorithm, !0), e.setUint32(t + 4, n.entrySize, !0), e.setUint32(t + 8, n.binSize, !0), e.setUint32(t + 12, n.localCount, !0), e.setBigInt64(t + 16, -1n, !0);
}
function ve(e, t) {
	if (!t) return null;
	let n = new DataView(e.buffer, e.byteOffset, e.byteLength);
	return {
		algorithm: n.getInt32(4, !0),
		entrySize: n.getUint32(8, !0),
		binSize: n.getUint32(12, !0),
		localCount: n.getUint32(16, !0)
	};
}
function ye(e, { flags: t = 0, hashHeader: n = null, pageChars: r = 65536, maxItems: i = B, maxChars: a = V } = {}) {
	U(t, 263), t & -264 && H("dictionary flags"), U(i, B), U(a, V), U(r, V), (!r || !Array.isArray(e) || e.length > i) && H("string input"), t & 1 ? ge(n, !0) : n !== null && H("unexpected hash header");
	let o = [], s = t & 1 ? null : /* @__PURE__ */ new Set(), c = 0, l = 0, u = null;
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		typeof n != "string" && H("string entry"), c += n.length, c > a && H("decoded character limit"), s && (s.has(n) && H("duplicate unhashed string"), s.add(n));
		for (let e = 0; e < n.length; e++) {
			let t = n.charCodeAt(e);
			if (t || H("embedded string terminator"), t >= 55296 && t <= 56319) {
				let t = n.charCodeAt(++e);
				t >= 56320 && t <= 57343 || H("invalid UTF-16");
			} else t >= 56320 && t <= 57343 && H("invalid UTF-16");
		}
		l = Math.max(l, n.length), (!u || u.units + n.length + 1 > r) && (o.length >= 524288 && H("page count"), u = {
			start: t,
			count: 0,
			units: 0
		}, o.push(u)), u.count++, u.units += n.length + 1;
	}
	let d = (t & 1 ? 28 : 4) + 25 + o.length * 58 + (c + e.length) * 2 + 12 + e.length * 8;
	d > z && H("encoded size limit");
	let f = new Uint8Array(d), p = new DataView(f.buffer), m = 0, h = (e) => {
		p.setUint32(m, e, !0), m += 4;
	}, g = (e) => {
		p.setBigUint64(m, BigInt(e), !0), m += 8;
	};
	h(2), t & 1 && (_e(p, m, n), m += 24), g(e.length), m++, g(l), g(o.length);
	let _ = new Uint32Array(e.length), v = new Uint32Array(e.length);
	o.forEach((t, n) => {
		g(0), m++, g(t.start), g(t.count), m++, h(2864434397), g(0), g(t.units), g(t.units * 2);
		let r = 0;
		for (let i = t.start; i < t.start + t.count; i++) {
			_[i] = r, v[i] = n;
			for (let t = 0; t < e[i].length; t++) p.setUint16(m, e[i].charCodeAt(t), !0), m += 2;
			m += 2, r += e[i].length + 1;
		}
		h(2882382797);
	}), g(e.length), h(8);
	for (let t = 0; t < e.length; t++) h(_[t]), h(v[t]);
	return f;
}
function be(e, { type: t, operatingOn32: n = !1, hashHeader: r, maxItems: i = B } = {}) {
	U(i, B), (!Array.isArray(e) || e.length > i || !["long", "real"].includes(t) || typeof n != "boolean") && H("numeric input"), ge(r, !1);
	let a = t === "long" && n ? 4 : 8, o = a === 4 ? -2147483648n : -9223372036854775808n, s = a === 4 ? 2147483647n : 9223372036854775807n;
	for (let n of e) (t === "real" ? typeof n != "number" || !Number.isFinite(n) : typeof n != "bigint" || n < o || n > s) && H("numeric entry");
	let c = new Uint8Array(40 + e.length * a), l = new DataView(c.buffer);
	return l.setUint32(0, t === "long" ? 0 : 1, !0), _e(l, 4, r), l.setBigUint64(28, BigInt(e.length), !0), l.setUint32(36, a, !0), e.forEach((e, n) => {
		let r = 40 + n * a;
		t === "real" ? l.setFloat64(r, e, !0) : a === 4 ? l.setInt32(r, Number(e), !0) : l.setBigInt64(r, e, !0);
	}), c;
}
var xe = "http://schemas.microsoft.com/analysisservices/imbi", W = (e, t) => i(e, t, xe), G = (e, t) => (e.length !== 1 && H(`missing or duplicate ${t}`), e[0]), K = (e, t) => G(W(e, t), t), q = (e, t) => K(K(e, "Properties"), t).textContent.trim(), J = (e, t, n = -2147483648, r = 2147483647) => {
	let i = q(e, t), a = Number(i);
	return (!/^[+-]?\d+$/.test(i) || !Number.isSafeInteger(a) || a < n || a > r) && H(t), a;
}, Y = (e, t) => {
	let n = q(e, t);
	return [
		"true",
		"false",
		"0",
		"1"
	].includes(n) || H(t), n === "true" || n === "1";
};
function Se(e, { type: t, operatingOn32: n = !1, maxItems: r = B } = {}) {
	(!(e instanceof Uint8Array) || e.length > z || !["long", "real"].includes(t) || typeof n != "boolean") && H("numeric input"), U(r, B), e.length < 40 && H("truncated numeric dictionary");
	let i = new DataView(e.buffer, e.byteOffset, e.byteLength), a = t === "long" && n ? 4 : 8;
	(i.getUint32(0, !0) !== (t === "long" ? 0 : 1) || i.getInt32(4, !0) !== -1 || i.getBigInt64(20, !0) !== -1n) && H("numeric header");
	let o = i.getUint32(8, !0), s = i.getUint32(12, !0), c = i.getUint32(16, !0);
	(!o || !s || o * c > s) && H("numeric hash header");
	let l = i.getBigUint64(28, !0);
	l > BigInt(r) && H("numeric item limit");
	let u = Number(l), d = 40 + u * a;
	(i.getUint32(36, !0) !== a || d > e.length) && H("numeric vector");
	let f = Array(u);
	for (let e = 0, n = 40; e < u; e++, n += a) f[e] = t === "real" ? i.getFloat64(n, !0) : a === 4 ? BigInt(i.getInt32(n, !0)) : i.getBigInt64(n, !0), t === "real" && !Number.isFinite(f[e]) && H("nonfinite numeric entry");
	for (let t = d; t < e.length; t++) e[t] && H("nonzero file padding");
	return f;
}
function Ce(e, r, i, a = {}) {
	(!e.files.includes(r) || r.size > 16777216) && H("metadata file");
	let o = r.read(), s = t(n(o).xml);
	(s.namespaceURI !== xe || s.localName !== "XMObject" || s.getAttribute("class") !== "XMSimpleTable") && H("metadata root");
	let c = G(W(G(W(K(s, "Collections"), "Collection").filter((e) => K(e, "Name").textContent === "Columns"), "Columns"), "XMObject").filter((e) => e.getAttribute("name") === i), "column");
	c.getAttribute("class") !== "XMRawColumn" && H("column class");
	let l = G(W(K(c, "DataObjects"), "DataObject").map((e) => K(e, "XMObject")).filter((e) => /^XM(?:Hash|Value)DataDictionary</.test(e.getAttribute("class"))), "dictionary"), u = /^XM(Hash|Value)DataDictionary<XM_(String|Long|Real)>$/.exec(l.getAttribute("class"));
	(!u || u[1] === "Value" && u[2] === "String") && H("unsupported dictionary class");
	let d = u[1].toLowerCase(), f = u[2].toLowerCase(), p = W(c, "Members");
	p.length > 1 && H("duplicate column Members");
	let m = W(p[0], "Member").filter((e) => K(e, "Name").textContent === "ColumnStats"), h = null;
	if (m.length) {
		let e = K(G(m, "ColumnStats"), "XMObject");
		e.getAttribute("class") !== "XMColumnStats" && H("column statistics class"), h = {
			min: J(e, "MinDataID"),
			max: J(e, "MaxDataID"),
			rows: J(e, "RowCount", 0, 16777216),
			hasNulls: Y(e, "HasNulls"),
			xmType: J(e, "XMType", 0, 2),
			dbType: J(e, "DBType", 0, 65535)
		};
	}
	if (d === "value") {
		let e = q(l, "BaseId"), t = q(l, "Magnitude");
		/^[+-]?\d+$/.test(e) || H("BaseId");
		let n = e.replace(/^[+-]?0*/, "") || "0";
		n.length > 19 && H("BaseId bounds");
		let r = BigInt((e[0] === "-" ? "-" : "") + n), i = Number(t);
		return (r < -9223372036854775808n || r > 9223372036854775807n) && H("BaseId bounds"), (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(t) || !Number.isFinite(i)) && H("Magnitude"), {
			kind: d,
			type: f,
			baseId: r,
			magnitude: i,
			stats: h
		};
	}
	let g = l.getAttribute("name"), _ = J(l, "LastId"), v = Y(l, "Nullable");
	g || H("dictionary file name");
	let y = f === "string" ? J(l, "DictionaryFlags", 0, 263) : 0;
	y & -264 && H("dictionary flags");
	let b = f === "long" && Y(l, "OperatingOn32"), x = r.path.slice(0, Math.max(r.path.lastIndexOf("/"), r.path.lastIndexOf("\\")) + 1), S = G(e.files.filter((e) => e.path === x + g), "dictionary file");
	S.size > z && H("file size limit");
	let C = S.read();
	return {
		kind: d,
		type: f,
		lastId: _,
		nullable: v,
		values: f === "string" ? he(C, {
			...a,
			flags: y
		}) : Se(C, {
			...a,
			type: f,
			operatingOn32: b
		}),
		stats: h,
		storage: {
			path: S.path,
			flags: y,
			operatingOn32: b,
			hashHeader: ve(C, f !== "string" || y & 1)
		}
	};
}
//#endregion
//#region src/core/data-model-values.js
var X = (e) => {
	throw Error(`Invalid Data Model values: ${e}`);
}, we = 2, Te = -9223372036854775808n, Ee = 9223372036854775807n;
function De(e) {
	(typeof e != "number" || !Number.isFinite(e) || e === 0) && X("dictionary magnitude");
	let [t, n = "0"] = String(e).split("e"), r = (t.split(".")[1] || "").length - Number(n), i = BigInt(t.replace(".", ""));
	return r > 0 ? {
		numerator: i,
		denominator: 10n ** BigInt(r)
	} : {
		numerator: i * 10n ** BigInt(-r),
		denominator: 1n
	};
}
function Oe(e, t) {
	(!(e instanceof Int32Array) || e.length > 16777216 || !t) && X("input");
	let { kind: n, type: r, stats: i } = t;
	(!["hash", "value"].includes(n) || ![
		"string",
		"long",
		"real"
	].includes(r)) && X("dictionary type"), (!i || i.rows !== e.length || typeof i.hasNulls != "boolean" || i.xmType !== {
		long: 0,
		real: 1,
		string: 2
	}[r]) && X("column statistics");
	for (let e of [i.min, i.max]) (!Number.isInteger(e) || e < -2147483648 || e > 2147483647) && X("statistics bounds");
	let a, o;
	n === "hash" ? ((!Array.isArray(t.values) || t.values.length > 1048576 || !Number.isInteger(t.lastId) || t.lastId < -2147483648 || t.lastId > 2147483647) && X("hash dictionary"), a = t.lastId - t.values.length + 1, a < -2147483648 && X("dictionary identifier range")) : ((r === "string" || typeof t.baseId != "bigint" || t.baseId < Te || t.baseId > Ee) && X("value dictionary"), o = De(t.magnitude));
	let s = Array(e.length);
	for (let c = 0; c < e.length; c++) {
		let l = e[c];
		if (l === we) {
			i.hasNulls || X("undeclared null identifier"), s[c] = null;
			continue;
		}
		(l < i.min || l > i.max) && X("identifier outside column statistics");
		let u;
		if (n === "hash") {
			let e = l - a;
			(e < 0 || e >= t.values.length) && X("identifier outside dictionary"), u = t.values[e];
		} else {
			let e = BigInt(l) + t.baseId;
			if (r === "long") {
				let t = e * o.denominator;
				t % o.numerator && X("fractional integer value"), u = t / o.numerator;
			} else u = Number(e) / t.magnitude;
		}
		(r === "long" && (typeof u != "bigint" || u < Te || u > Ee) || r === "real" && (typeof u != "number" || !Number.isFinite(u)) || r === "string" && typeof u != "string") && X("decoded value type or bounds"), s[c] = u;
	}
	return s;
}
function ke(e, t, n, r = {}) {
	let i = Ce(e, t, n, r);
	return Oe(de(e, t, n, r), i);
}
//#endregion
//#region src/core/data-model-evaluate.js
var Ae = /* @__PURE__ */ r({
	createDataModelEvaluation: () => $,
	evaluateDataModelMeasure: () => je
}), Z = (e) => String(e).normalize("NFC").toUpperCase(), Q = (e, t) => {
	if (e.length !== 1) throw new u(`${e.length ? "Ambiguous" : "Missing"} ${t}`);
	return e[0];
};
function $(e, { maxValues: t = 4194304, source: r = "worksheet" } = {}) {
	if (!e.dataModel) throw new u("The workbook has no Data Model");
	if (!Number.isSafeInteger(t) || t < 0 || !["worksheet", "stored"].includes(r)) throw new u("Invalid Data Model evaluation options");
	let i = l(e.dataModel), a = /* @__PURE__ */ new Map(), s = t, d, p = () => {
		if (--s < 0) throw new u("Data Model evaluation exceeds value limit");
	}, m = (e) => Q(i.tables.filter((t) => Z(t.id) === Z(e) || Z(t.name) === Z(e)), `model table ${e}`), g = i.scripts.flatMap((e) => e.commands.flatMap((e) => e.measures)), _ = (t) => {
		if (!a.has(t.id)) {
			let l;
			if (r === "stored") {
				d ??= o(c(e.dataModel));
				let r = ee(d, t), i = R(n(r.read()).xml);
				if (!i.partitionMaps) throw new u("Missing stored model partition maps");
				let a = i.partitionMaps.reduce((e, t) => e + t.records, 0);
				if (a > s) throw new u("Data Model evaluation exceeds value limit");
				l = {
					file: r,
					r1: 0,
					r2: a - 1
				};
			} else l = h(e, i, t);
			a.set(t.id, {
				...l,
				columns: /* @__PURE__ */ new Map()
			});
		}
		return a.get(t.id);
	}, v = (e, t) => {
		let n = _(e), i = Z(t);
		if (!n.columns.has(i)) {
			let a = Q(e.columns.filter((e) => Z(e.name) === i || Z(e.id) === i), `model column ${t}`);
			if (r === "stored") {
				let e = a.keys?.length === 1 && a.keys[0].dataType, t = ["BigInt", "Integer"].includes(e) ? "integer" : e === "Double" ? "number" : [
					"WChar",
					"VarWChar",
					"Char",
					"VarChar"
				].includes(e) ? "string" : null;
				if (!t) throw new u(`Unsupported stored model column type ${e || "(missing)"}`);
				let r = n.r2 + 1;
				if (r > s) throw new u("Data Model evaluation exceeds value limit");
				s -= r;
				let o = ke(d, n.file, a.id, { maxIds: r });
				if (o.length !== r || o.some((n) => n !== null && (typeof n !== (t === "integer" ? "bigint" : t) || e === "Integer" && (n < -2147483648n || n > 2147483647n)))) throw new u("Stored model column type or row count mismatch");
				n.columns.set(i, {
					type: t,
					values: o
				});
			} else n.columns.set(i, y(n, e, a));
		}
		return n.columns.get(i);
	}, x = function* (t, n, i) {
		let a = _(t), o = i?.(t.id);
		if (o != null && !Array.isArray(o)) throw new u("Invalid stored model row selection");
		let s = -1, c = o?.length ?? a.r2 - a.r1 + 1;
		for (let i = 0; i < c; i++) {
			let c = o == null ? a.r1 + i : o[i];
			if (o != null) {
				if (!Number.isInteger(c) || c < a.r1 || c > a.r2 || c <= s) throw new u("Invalid stored model row selection");
				s = c;
			}
			p();
			let l = (n) => {
				p();
				let i = v(t, n);
				return r === "stored" ? i.values[c] : b(e, a, i, c);
			};
			(!n || n(t.id, l)) && (yield l);
		}
	};
	return {
		schema: i,
		evaluate: (e, n, { acceptRow: i = null, selectRows: a = null } = {}) => {
			if (i != null && typeof i != "function" || a != null && (typeof a != "function" || r !== "stored")) throw new u("Invalid Data Model evaluation options");
			let o = /* @__PURE__ */ new Set(), s = (e, n) => {
				let r = m(e), c = Q(g.filter((e) => (Z(e.table) === Z(r.id) || Z(e.table) === Z(r.name)) && Z(e.name) === Z(n)), `model measure ${n}`), l = `${Z(r.id)}\0${Z(n)}`;
				if (o.has(l) || o.size >= 64) throw new u("Circular or excessively nested Data Model measure");
				o.add(l);
				try {
					return f(c.expression, {
						table: r.id,
						measure: s,
						columnType: (e, t) => v(m(e), t).type,
						column: (e, t) => {
							let n = m(e);
							return v(n, t), (function* () {
								for (let e of x(n, i, a)) yield e(t);
							})();
						},
						rowCount: (e) => {
							let t = 0;
							for (let n of x(m(e), i, a)) t++;
							return t;
						}
					}, { maxValues: t });
				} finally {
					o.delete(l);
				}
			};
			return s(e, n);
		},
		storedColumn: (e, t) => {
			if (r !== "stored") throw new u("Stored model source required");
			return v(m(e), t);
		},
		storedRowCount: (e) => {
			if (r !== "stored") throw new u("Stored model source required");
			return _(m(e)).r2 + 1;
		}
	};
}
function je(e, t, n, { acceptRow: r = null, ...i } = {}) {
	return $(e, i).evaluate(t, n, { acceptRow: r });
}
//#endregion
export { be as a, ae as c, R as d, fe as f, g as h, De as i, oe as l, x as m, Ae as n, ye as o, ee as p, Oe as r, Ce as s, $ as t, de as u };
