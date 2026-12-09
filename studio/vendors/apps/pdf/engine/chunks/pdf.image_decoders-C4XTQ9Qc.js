typeof process == "object" && process + "" == "[object process]" && !process.versions.nw && process.versions.electron && process.type && process.type, new Float32Array([
	Infinity,
	Infinity,
	-Infinity,
	-Infinity
]);
var e = {
	ERRORS: 0,
	WARNINGS: 1,
	INFOS: 5
}, t = e.WARNINGS;
function n(e) {
	Number.isInteger(e) && (t = e);
}
function r() {
	return t;
}
function i(n) {
	t >= e.INFOS && console.info(`Info: ${n}`);
}
function a(n) {
	t >= e.WARNINGS && console.warn(`Warning: ${n}`);
}
function o(e) {
	throw Error(e);
}
function s(e, t, n, r = !1) {
	return Object.defineProperty(e, t, {
		value: n,
		enumerable: !r,
		configurable: !0,
		writable: !1
	}), n;
}
var c = function() {
	function e(e, t) {
		this.message = e, this.name = t;
	}
	return e.prototype = /* @__PURE__ */ Error(), e.constructor = e, e;
}(), l = class extends c {
	constructor(e) {
		super(e, "FormatError");
	}
};
function u(e) {
	(typeof e != "object" || e?.length === void 0) && o("Invalid argument for bytesToString");
	let t = e.length, n = 8192;
	if (t < n) return String.fromCharCode.apply(null, e);
	let r = [];
	for (let i = 0; i < t; i += n) {
		let a = Math.min(i + n, t), o = e.subarray(i, a);
		r.push(String.fromCharCode.apply(null, o));
	}
	return r.join("");
}
var d = class {
	static get isLittleEndian() {
		let e = /* @__PURE__ */ new Uint8Array(4);
		e[0] = 1;
		let t = new Uint32Array(e.buffer, 0, 1);
		return s(this, "isLittleEndian", t[0] === 1);
	}
	static get isOffscreenCanvasSupported() {
		return s(this, "isOffscreenCanvasSupported", typeof OffscreenCanvas < "u");
	}
	static get isImageDecoderSupported() {
		return s(this, "isImageDecoderSupported", typeof ImageDecoder < "u");
	}
	static get isFloat16ArraySupported() {
		return s(this, "isFloat16ArraySupported", typeof Float16Array < "u");
	}
	static get isSanitizerSupported() {
		return s(this, "isSanitizerSupported", typeof Sanitizer < "u");
	}
	static get platform() {
		let { platform: e, userAgent: t } = navigator;
		return s(this, "platform", {
			isAndroid: t.includes("Android"),
			isLinux: e.includes("Linux"),
			isMac: e.includes("Mac"),
			isWindows: e.includes("Win"),
			isFirefox: t.includes("Firefox")
		});
	}
	static get isCanvasFilterSupported() {
		let e;
		return this.isOffscreenCanvasSupported ? e = new OffscreenCanvas(1, 1).getContext("2d") : typeof document < "u" && (e = document.createElement("canvas").getContext("2d")), s(this, "isCanvasFilterSupported", e?.filter !== void 0);
	}
	static get isAlphaColorInputSupported() {
		if (typeof document > "u") return s(this, "isAlphaColorInputSupported", !1);
		let e = document.createElement("input");
		return e.type = "color", e.setAttribute("alpha", ""), e.value = "#ff000080", s(this, "isAlphaColorInputSupported", e.value !== "#ff0000");
	}
	static get isBackdropFilterSupported() {
		return s(this, "isBackdropFilterSupported", typeof CSS < "u" && CSS.supports("backdrop-filter", "blur(1px)"));
	}
}, f = class {
	static get hexNums() {
		return s(this, "hexNums", Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0")));
	}
	static makeHexColor(e, t, n) {
		return `#${this.hexNums[e]}${this.hexNums[t]}${this.hexNums[n]}`;
	}
	static transform(e, t) {
		return [
			e[0] * t[0] + e[2] * t[1],
			e[1] * t[0] + e[3] * t[1],
			e[0] * t[2] + e[2] * t[3],
			e[1] * t[2] + e[3] * t[3],
			e[0] * t[4] + e[2] * t[5] + e[4],
			e[1] * t[4] + e[3] * t[5] + e[5]
		];
	}
	static multiplyByDOMMatrix(e, t) {
		return [
			e[0] * t.a + e[2] * t.b,
			e[1] * t.a + e[3] * t.b,
			e[0] * t.c + e[2] * t.d,
			e[1] * t.c + e[3] * t.d,
			e[0] * t.e + e[2] * t.f + e[4],
			e[1] * t.e + e[3] * t.f + e[5]
		];
	}
	static applyTransform(e, t, n = 0) {
		let r = e[n], i = e[n + 1];
		e[n] = r * t[0] + i * t[2] + t[4], e[n + 1] = r * t[1] + i * t[3] + t[5];
	}
	static applyTransformToBezier(e, t, n = 0) {
		let r = t[0], i = t[1], a = t[2], o = t[3], s = t[4], c = t[5];
		for (let t = 0; t < 6; t += 2) {
			let l = e[n + t], u = e[n + t + 1];
			e[n + t] = l * r + u * a + s, e[n + t + 1] = l * i + u * o + c;
		}
	}
	static applyInverseTransform(e, t) {
		let n = e[0], r = e[1], i = t[0] * t[3] - t[1] * t[2];
		e[0] = (n * t[3] - r * t[2] + t[2] * t[5] - t[4] * t[3]) / i, e[1] = (-n * t[1] + r * t[0] + t[4] * t[1] - t[5] * t[0]) / i;
	}
	static axialAlignedBoundingBox(e, t, n) {
		let r = t[0], i = t[1], a = t[2], o = t[3], s = t[4], c = t[5], l = e[0], u = e[1], d = e[2], f = e[3], p = r * l + s, m = p, h = r * d + s, g = h, _ = o * u + c, v = _, y = o * f + c, b = y;
		if (i !== 0 || a !== 0) {
			let e = i * l, t = i * d, n = a * u, r = a * f;
			p += n, g += n, h += r, m += r, _ += e, b += e, y += t, v += t;
		}
		n[0] = Math.min(n[0], p, h, m, g), n[1] = Math.min(n[1], _, y, v, b), n[2] = Math.max(n[2], p, h, m, g), n[3] = Math.max(n[3], _, y, v, b);
	}
	static inverseTransform(e) {
		let t = e[0] * e[3] - e[1] * e[2];
		return [
			e[3] / t,
			-e[1] / t,
			-e[2] / t,
			e[0] / t,
			(e[2] * e[5] - e[4] * e[3]) / t,
			(e[4] * e[1] - e[5] * e[0]) / t
		];
	}
	static singularValueDecompose2dScale(e, t) {
		let n = e[0], r = e[1], i = e[2], a = e[3], o = n ** 2 + r ** 2, s = n * i + r * a, c = i ** 2 + a ** 2, l = (o + c) / 2, u = Math.sqrt(l ** 2 - (o * c - s ** 2));
		t[0] = Math.sqrt(l + u || 1), t[1] = Math.sqrt(l - u || 1);
	}
	static normalizeRect(e) {
		let t = e.slice(0);
		return e[0] > e[2] && (t[0] = e[2], t[2] = e[0]), e[1] > e[3] && (t[1] = e[3], t[3] = e[1]), t;
	}
	static intersect(e, t) {
		let n = Math.max(Math.min(e[0], e[2]), Math.min(t[0], t[2])), r = Math.min(Math.max(e[0], e[2]), Math.max(t[0], t[2]));
		if (n > r) return null;
		let i = Math.max(Math.min(e[1], e[3]), Math.min(t[1], t[3])), a = Math.min(Math.max(e[1], e[3]), Math.max(t[1], t[3]));
		return i > a ? null : [
			n,
			i,
			r,
			a
		];
	}
	static pointBoundingBox(e, t, n) {
		n[0] = Math.min(n[0], e), n[1] = Math.min(n[1], t), n[2] = Math.max(n[2], e), n[3] = Math.max(n[3], t);
	}
	static rectBoundingBox(e, t, n, r, i) {
		i[0] = Math.min(i[0], e, n), i[1] = Math.min(i[1], t, r), i[2] = Math.max(i[2], e, n), i[3] = Math.max(i[3], t, r);
	}
	static #e(e, t, n, r, i, a, o, s, c, l) {
		if (c <= 0 || c >= 1) return;
		let u = 1 - c, d = c * c, f = d * c, p = u * (u * (u * e + 3 * c * t) + 3 * d * n) + f * r, m = u * (u * (u * i + 3 * c * a) + 3 * d * o) + f * s;
		l[0] = Math.min(l[0], p), l[1] = Math.min(l[1], m), l[2] = Math.max(l[2], p), l[3] = Math.max(l[3], m);
	}
	static #t(e, t, n, r, i, a, o, s, c, l, u, d) {
		if (Math.abs(c) < 1e-12) {
			Math.abs(l) >= 1e-12 && this.#e(e, t, n, r, i, a, o, s, -u / l, d);
			return;
		}
		let f = l ** 2 - 4 * u * c;
		if (f < 0) return;
		let p = Math.sqrt(f), m = 2 * c;
		this.#e(e, t, n, r, i, a, o, s, (-l + p) / m, d), this.#e(e, t, n, r, i, a, o, s, (-l - p) / m, d);
	}
	static bezierBoundingBox(e, t, n, r, i, a, o, s, c) {
		c[0] = Math.min(c[0], e, o), c[1] = Math.min(c[1], t, s), c[2] = Math.max(c[2], e, o), c[3] = Math.max(c[3], t, s), this.#t(e, n, i, o, t, r, a, s, 3 * (-e + 3 * (n - i) + o), 6 * (e - 2 * n + i), 3 * (n - e), c), this.#t(e, n, i, o, t, r, a, s, 3 * (-t + 3 * (r - a) + s), 6 * (t - 2 * r + a), 3 * (r - t), c);
	}
}, p = () => [];
typeof Iterator.prototype.join != "function" && (Iterator.prototype.join = function(e) {
	return [...this].join(e);
});
async function m(e = {}) {
	var t, n = e, r = !0, i = (e, t) => {
		throw t;
	}, a = import.meta.url;
	if (r) try {
		new URL(".", a).href;
	} catch {}
	console.log.bind(console);
	var o = console.error.bind(console), s = !1, c, l, u, d, f, p = !1;
	function m() {
		var e = G.buffer;
		d = new Int8Array(e), new Int16Array(e), f = new Uint8Array(e), new Uint16Array(e), new Int32Array(e), new Uint32Array(e), new Float32Array(e), new Float64Array(e), new BigInt64Array(e), new BigUint64Array(e);
	}
	function h() {
		if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [n.preRun]); n.preRun.length;) E(n.preRun.shift());
		S(T);
	}
	function g() {
		p = !0, K.j();
	}
	function _() {
		if (n.postRun) for (typeof n.postRun == "function" && (n.postRun = [n.postRun]); n.postRun.length;) w(n.postRun.shift());
		S(C);
	}
	function v(e) {
		n.onAbort?.(e), e = "Aborted(" + e + ")", o(e), s = !0, e += ". Build with -sASSERTIONS for more info.";
		var t = new WebAssembly.RuntimeError(e);
		throw u?.(t), t;
	}
	function y() {
		return { a: ae };
	}
	async function b() {
		function e(e, t) {
			return K = e.exports, ie(K), m(), K;
		}
		var t = y();
		return new Promise((r, i) => {
			n.instantiateWasm(t, (t, n) => {
				r(e(t, n));
			});
		});
	}
	class x {
		name = "ExitStatus";
		constructor(e) {
			this.message = `Program terminated with exit(${e})`, this.status = e;
		}
	}
	var S = (e) => {
		for (; e.length > 0;) e.shift()(n);
	}, C = [], w = (e) => C.push(e), T = [], E = (e) => T.push(e), D = !0, O = () => v(""), k = 0, ee = () => {
		D = !1, k = 0;
	}, A = {}, j = (e) => {
		if (e instanceof x || e == "unwind") return c;
		i(1, e);
	}, M = () => D || k > 0, N = (e) => {
		c = e, M() || (n.onExit?.(e), s = !0), i(e, new x(e));
	}, P = (e, t) => {
		c = e, N(e);
	}, F = () => {
		if (!M()) try {
			P(c);
		} catch (e) {
			j(e);
		}
	}, I = (e) => {
		if (!s) try {
			return e();
		} catch (e) {
			j(e);
		} finally {
			F();
		}
	}, L = () => performance.now(), R = (e, t) => (A[e] && (clearTimeout(A[e].id), delete A[e]), t && (A[e] = {
		id: setTimeout(() => {
			delete A[e], I(() => W(e, L()));
		}, t),
		timeout_ms: t
	}), 0);
	function z(e) {
		n.imageData = new Uint8Array(e);
	}
	var B = () => 2147483648, V = (e, t) => Math.ceil(e / t) * t, H = (e) => {
		var t = (e - G.buffer.byteLength + 65535) / 65536 | 0;
		try {
			return G.grow(t), m(), 1;
		} catch {}
	}, te = (e) => {
		var t = f.length;
		e >>>= 0;
		var n = B();
		if (e > n) return !1;
		for (var r = 1; r <= 4; r *= 2) {
			var i = t * (1 + .2 / r);
			if (i = Math.min(i, e + 100663296), H(Math.min(n, V(Math.max(e, i), 65536)))) return !0;
		}
		return !1;
	};
	function ne(e, t, r, i) {
		if (r === t) {
			n.imageData = new Uint8ClampedArray(f.subarray(e, e + r * i));
			return;
		}
		let a = t * i, o = n.imageData = new Uint8ClampedArray(a);
		for (let n = e, i = 0; i < a; n += r, i += t) o.set(f.subarray(n, n + t), i);
	}
	function U(e, t, r) {
		n.imageData.set(f.subarray(e, e + t), r);
	}
	var re = (e, t) => {
		d.set(e, t);
	};
	if (n.noExitRuntime && (D = n.noExitRuntime), n.print && n.print, n.printErr && (o = n.printErr), n.wasmBinary && n.wasmBinary, n.arguments && n.arguments, n.thisProgram && n.thisProgram, n.preInit) for (typeof n.preInit == "function" && (n.preInit = [n.preInit]); n.preInit.length > 0;) n.preInit.shift()();
	n.writeArrayToMemory = re;
	var W, G;
	function ie(e) {
		n._malloc = e.k, n._free = e.l, n._jbig2_decode = e.m, n._ccitt_decode = e.n, W = e.o, G = e.i, e.__indirect_function_table;
	}
	var ae = {
		e: O,
		b: ee,
		c: R,
		g: z,
		d: te,
		a: N,
		h: ne,
		f: U
	};
	function oe() {
		h();
		function e() {
			n.calledRun = !0, !s && (g(), l?.(n), n.onRuntimeInitialized?.(), _());
		}
		n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
			setTimeout(() => n.setStatus(""), 1), e();
		}, 1)) : e();
	}
	var K = await b();
	return oe(), t = p ? n : new Promise((e, t) => {
		l = e, u = t;
	}), t;
}
var h = m, g = Object.create(null), _ = Object.create(null), v = class e {
	constructor(e) {
		this.name = e;
	}
	static get(t) {
		return g[t] ||= new e(t);
	}
}, y = () => y, b = class e {
	__nonSerializable__ = y;
	#e = /* @__PURE__ */ new Map();
	objId = null;
	suppressEncryption = !1;
	xref;
	constructor(e = null) {
		this.xref = e;
	}
	assignXref(e) {
		this.xref = e;
	}
	get size() {
		return this.#e.size;
	}
	#t(e, t, n) {
		let r = this.#e.get(t);
		return r === void 0 && n !== void 0 && (r = this.#e.get(n)), r instanceof x && this.xref ? e ? this.xref.fetchAsync(r, this.suppressEncryption) : this.xref.fetch(r, this.suppressEncryption) : r;
	}
	get(e, t) {
		return this.#t(!1, e, t);
	}
	async getAsync(e, t) {
		return this.#t(!0, e, t);
	}
	getArray(e, t) {
		let n = this.#t(!1, e, t);
		if (Array.isArray(n)) {
			n = n.slice();
			for (let e = 0, t = n.length; e < t; e++) n[e] instanceof x && this.xref && (n[e] = this.xref.fetch(n[e], this.suppressEncryption));
		}
		return n;
	}
	getRaw(e) {
		return this.#e.get(e);
	}
	getKeys() {
		return this.#e.keys();
	}
	getRawValues() {
		return this.#e.values();
	}
	getRawEntries() {
		return this.#e.entries();
	}
	set(e, t) {
		this.#e.set(e, t);
	}
	setIfNotExists(e, t) {
		this.has(e) || this.set(e, t);
	}
	setIfNumber(e, t) {
		typeof t == "number" && this.set(e, t);
	}
	setIfArray(e, t) {
		(Array.isArray(t) || ArrayBuffer.isView(t)) && this.set(e, t);
	}
	setIfDefined(e, t) {
		t != null && this.set(e, t);
	}
	setIfName(e, t) {
		typeof t == "string" ? this.set(e, v.get(t)) : t instanceof v && this.set(e, t);
	}
	setIfDict(t, n) {
		n instanceof e && this.set(t, n);
	}
	has(e) {
		return this.#e.has(e);
	}
	*[Symbol.iterator]() {
		for (let [e, t] of this.#e) yield [e, t instanceof x && this.xref ? this.xref.fetch(t, this.suppressEncryption) : t];
	}
	static get empty() {
		let t = new e(null);
		return t.set = (e, t) => {
			o("Should not call `set` on the empty dictionary.");
		}, s(this, "empty", t);
	}
	static merge({ xref: t, dictArray: n, mergeSubDicts: r = !1 }) {
		let i = new e(t), a = /* @__PURE__ */ new Map();
		for (let t of n) if (t instanceof e) for (let [n, i] of t.getRawEntries()) {
			let t = a.getOrInsertComputed(n, p);
			(!t.length || r && i instanceof e) && t.push(i);
		}
		for (let [n, r] of a) {
			if (r.length === 1 || !(r[0] instanceof e)) {
				i.set(n, r[0]);
				continue;
			}
			let a = new e(t);
			for (let e of r) for (let [t, n] of e.getRawEntries()) a.setIfNotExists(t, n);
			a.size > 0 && i.set(n, a);
		}
		return a.clear(), i.size > 0 ? i : e.empty;
	}
	clone() {
		let t = new e(this.xref);
		for (let [e, n] of this.#e) t.set(e, n);
		return t;
	}
	delete(e) {
		this.#e.delete(e);
	}
}, x = class e {
	#e;
	constructor(e, t, n) {
		this.#e = e, this.num = t, this.gen = n;
	}
	toString() {
		return this.#e;
	}
	static fromString(t) {
		let n = _[t];
		if (n) return n;
		let r = /^(\d+)R(\d*)$/.exec(t);
		if (!r || r[1] === "0") return null;
		let i = parseInt(r[1], 10), a = r[2] ? parseInt(r[2], 10) : 0;
		return _[t] = new e(t, i, a);
	}
	static get(t, n) {
		let r = n === 0 ? `${t}R` : `${t}R${n}`;
		return _[r] ||= new e(r, t, n);
	}
}, S = class {
	get length() {
		o("Abstract getter `length` accessed");
	}
	get isEmpty() {
		o("Abstract getter `isEmpty` accessed");
	}
	get isDataLoaded() {
		return s(this, "isDataLoaded", !0);
	}
	getByte() {
		o("Abstract method `getByte` called");
	}
	getBytes(e) {
		o("Abstract method `getBytes` called");
	}
	async getImageData(e, t) {
		return this.getBytes(e, t);
	}
	async asyncGetBytes() {
		o("Abstract method `asyncGetBytes` called");
	}
	get isAsync() {
		return !1;
	}
	get isAsyncDecoder() {
		return !1;
	}
	get isImageStream() {
		return !1;
	}
	get canAsyncDecodeImageFromBuffer() {
		return !1;
	}
	async getTransferableImage(e, t) {
		return null;
	}
	peekByte() {
		let e = this.getByte();
		return e !== -1 && this.pos--, e;
	}
	peekBytes(e) {
		let t = this.getBytes(e);
		return this.pos -= t.length, t;
	}
	getUint16() {
		let e = this.getByte(), t = this.getByte();
		return e === -1 || t === -1 ? -1 : (e << 8) + t;
	}
	getInt32() {
		let e = this.getByte(), t = this.getByte(), n = this.getByte(), r = this.getByte();
		return (e << 24) + (t << 16) + (n << 8) + r;
	}
	getByteRange(e, t) {
		o("Abstract method `getByteRange` called");
	}
	getString(e) {
		return u(this.getBytes(e));
	}
	skip(e) {
		this.pos += e || 1;
	}
	reset() {
		o("Abstract method `reset` called");
	}
	moveStart() {
		o("Abstract method `moveStart` called");
	}
	makeSubStream(e, t, n = null) {
		o("Abstract method `makeSubStream` called");
	}
	clone() {
		o("Abstract method `clone` called");
	}
	getBaseStreams() {
		return null;
	}
	getOriginalStream() {
		return this.stream?.getOriginalStream() || this;
	}
}, C = class extends c {
	constructor(e, t) {
		super(`Missing data [${e}, ${t})`, "MissingDataException"), this.begin = e, this.end = t;
	}
};
async function w(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`Failed to fetch file "${e}" with "${t.statusText}".`);
	return t.bytes();
}
var T = class e {
	static #e = null;
	static #t = /* @__PURE__ */ new Set();
	static #n = !0;
	static #r = !0;
	static #i = null;
	#a = null;
	#o = null;
	_filename = null;
	_noWasmFilename = null;
	static setOptions({ handler: t, useWasm: n, useWorkerFetch: r, wasmUrl: i }) {
		e.#n = n, e.#r = r, e.#i = i, r || (e.#e = t);
	}
	static get instance() {
		o("Abstract getter `instance` accessed");
	}
	static cleanup() {
		for (let t of e.#t) t.#o = null;
	}
	constructor(t = !1) {
		t && e.#t.add(this);
	}
	async #s(t) {
		let n = null;
		try {
			n = (await import(
				/*webpackIgnore: true*/
				/*@vite-ignore*/
				`${e.#i}${this._noWasmFilename}`
)).default();
		} catch (e) {
			a(`#getJsModule: ${e}`);
		}
		t(n);
	}
	async #c(t, n, r) {
		try {
			return this.#a ||= e.#r ? await w(`${e.#i}${this._filename}`) : await e.#e.sendWithPromise("FetchBinaryData", {
				kind: "wasmUrl",
				filename: this._filename
			}), r((await WebAssembly.instantiate(this.#a, n)).instance);
		} catch (e) {
			return a(`#instantiateWasm: ${e}`), this.#s(t), null;
		}
	}
	_getModule(t) {
		if (!this.#o) {
			let { promise: n, resolve: r } = Promise.withResolvers(), i = [n];
			e.#n ? i.push(t({
				warn: a,
				instantiateWasm: this.#c.bind(this, r)
			})) : this.#s(r), this.#o = Promise.race(i);
		}
		return this.#o;
	}
	async decode(e, t) {
		o("Abstract method `decode` called");
	}
}, E = class extends c {
	constructor(e) {
		super(e, "Jbig2Error");
	}
}, D = class e extends T {
	_filename = "jbig2.wasm";
	_noWasmFilename = "jbig2_nowasm_fallback.js";
	static get instance() {
		return s(this, "instance", new e(!0));
	}
	async decode(e, t, n, r, i) {
		let a = await this._getModule(h);
		if (!a) throw new E("JBig2 failed to initialize");
		let o, s;
		try {
			let c = e.length;
			if (o = a._malloc(c), a.writeArrayToMemory(e, o), i) a._ccitt_decode(o, c, t, n, i.K, +!!i.EndOfLine, +!!i.EncodedByteAlign, +!!i.BlackIs1, i.Columns, i.Rows);
			else {
				let e = r ? r.length : 0;
				e > 0 && (s = a._malloc(e), a.writeArrayToMemory(r, s)), a._jbig2_decode(o, c, t, n, s, e);
			}
			if (!a.imageData) throw new E("Unknown error");
			let { imageData: l } = a;
			return a.imageData = null, l;
		} finally {
			o && a._free(o), s && a._free(s);
		}
	}
};
function O(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function k(e, t, n, r, i, a, o) {
	o = o === 1 ? o : 0;
	let s = n / i, c = r / a, l = 0, u, d = new Uint16Array(i), f = n * 3;
	for (let e = 0; e < i; e++) d[e] = Math.floor(e * s) * 3;
	for (let n = 0; n < a; n++) {
		let r = Math.floor(n * c) * f;
		for (let n = 0; n < i; n++) u = r + d[n], t[l++] = e[u++], t[l++] = e[u++], t[l++] = e[u++], l += o;
	}
}
function ee(e, t, n, r, i, a, o) {
	let s = n / i, c = r / a, l = 0, u = new Uint16Array(i);
	if (o === 1) {
		for (let e = 0; e < i; e++) u[e] = Math.floor(e * s);
		let r = new Uint32Array(e.buffer), o = new Uint32Array(t.buffer), f = d.isLittleEndian ? 16777215 : 4294967040;
		for (let e = 0; e < a; e++) {
			let t = r.subarray(Math.floor(e * c) * n);
			for (let e = 0; e < i; e++) o[l++] |= t[u[e]] & f;
		}
	} else {
		let r = n * 4;
		for (let e = 0; e < i; e++) u[e] = Math.floor(e * s) * 4;
		for (let n = 0; n < a; n++) {
			let a = e.subarray(Math.floor(n * c) * r);
			for (let e = 0; e < i; e++) {
				let n = u[e];
				t[l++] = a[n], t[l++] = a[n + 1], t[l++] = a[n + 2];
			}
		}
	}
}
function A(e, t, n) {
	if (n === 1) {
		let n = new Uint32Array(e.buffer), r = new Uint32Array(t.buffer), i = d.isLittleEndian ? 16777215 : 4294967040;
		for (let e = 0, t = n.length; e < t; e++) r[e] |= n[e] & i;
	} else {
		let n = 0;
		for (let r = 0, i = e.length; r < i; r += 4) t[n++] = e[r], t[n++] = e[r + 1], t[n++] = e[r + 2];
	}
}
function j(e, t) {
	if (!Array.isArray(e)) return !0;
	let n = e.length;
	return n < t ? (a("Decode map length is too short."), !0) : (n > t && (i("Truncating too long decode map."), e.length = t), !1);
}
var M = class e {
	static #e = /* @__PURE__ */ new Uint8ClampedArray(3);
	constructor(e, t) {
		this.name = e, this.numComps = t;
	}
	getRgb(e, t, n = /* @__PURE__ */ new Uint8ClampedArray(3)) {
		return this.getRgbItem(e, t, n, 0), n;
	}
	getRgbHex(t, n) {
		let r = this.getRgb(t, n, e.#e);
		return f.makeHexColor(r[0], r[1], r[2]);
	}
	getRgbItem(e, t, n, r) {
		o("Should not call ColorSpace.getRgbItem");
	}
	getRgbBuffer(e, t, n, r, i, a, s) {
		o("Should not call ColorSpace.getRgbBuffer");
	}
	getRgbItems(e, t, n, r, i) {
		let { numComps: a } = this;
		for (let o = 0, s = 0; o < t; o++, s += a) this.getRgbItem(e, s, n, r), r += 3 + i;
	}
	isPassthrough(e) {
		return !1;
	}
	isDefaultDecode(t, n) {
		return e.isDefaultDecode(t, this.numComps);
	}
	fillRgb(e, t, n, r, i, a, o, s, c) {
		let l = t * n, u = null, d = 1 << o, f = n !== i || t !== r;
		if (this.isPassthrough(o)) u = s;
		else if (this.numComps === 1 && l > d && this.name !== "DeviceGray" && this.name !== "DeviceRGB") {
			let t = o <= 8 ? new Uint8Array(d) : new Uint16Array(d);
			for (let e = 0; e < d; e++) t[e] = e;
			let n = new Uint8ClampedArray(d * 3);
			if (this.getRgbBuffer(t, 0, d, n, 0, o, 0), f) {
				u = new Uint8Array(l * 3);
				let e = 0;
				for (let t = 0; t < l; ++t) {
					let r = s[t] * 3;
					u[e++] = n[r], u[e++] = n[r + 1], u[e++] = n[r + 2];
				}
			} else {
				let t = 0;
				for (let r = 0; r < l; ++r) {
					let i = s[r] * 3;
					e[t++] = n[i], e[t++] = n[i + 1], e[t++] = n[i + 2], t += c;
				}
			}
		} else f ? (u = new Uint8ClampedArray(l * 3), this.getRgbBuffer(s, 0, l, u, 0, o, 0)) : this.getRgbBuffer(s, 0, r * a, e, 0, o, c);
		if (u) {
			if (f) k(u, e, t, n, r, i, c);
			else {
				let t = 0, n = 0;
				for (let i = 0, o = r * a; i < o; i++) e[t++] = u[n++], e[t++] = u[n++], e[t++] = u[n++], t += c;
			}
		}
	}
	get usesZeroToOneRange() {
		return s(this, "usesZeroToOneRange", !0);
	}
	static isDefaultDecode(e, t) {
		if (j(e, t * 2)) return !0;
		for (let t = 0, n = e.length; t < n; t += 2) if (e[t] !== 0 || e[t + 1] !== 1) return !1;
		return !0;
	}
}, N = class extends M {
	constructor(e, t, n) {
		super("Alternate", e), this.base = t, this.tintFn = n, this.tmpBuf = new Float32Array(t.numComps);
	}
	getRgbItem(e, t, n, r) {
		let i = this.tmpBuf;
		this.tintFn(e, t, i, 0), this.base.getRgbItem(i, 0, n, r);
	}
	getRgbItems(e, t, n, r, i) {
		let { base: a, numComps: o, tintFn: s } = this, c = a.numComps, l = new Float32Array(t * c);
		for (let n = 0, r = 0, i = 0; n < t; n++) s(e, r, l, i), r += o, i += c;
		a.getRgbItems(l, t, n, r, i);
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		let s = this.tintFn, c = this.base, l = 1 / ((1 << a) - 1), u = c.numComps, d = c.usesZeroToOneRange, f = (c.isPassthrough(8) || !d) && o === 0, p = f ? i : 0, m = f ? r : new Uint8ClampedArray(u * n), h = this.numComps, g = new Float32Array(h), _ = new Float32Array(u), v, y;
		for (v = 0; v < n; v++) {
			for (y = 0; y < h; y++) g[y] = e[t++] * l;
			if (s(g, 0, _, 0), d) for (y = 0; y < u; y++) m[p++] = _[y] * 255;
			else c.getRgbItem(_, 0, m, p), p += u;
		}
		f || c.getRgbBuffer(m, 0, n, r, i, 8, o);
	}
}, P = class extends M {
	constructor(e) {
		super("Pattern", null), this.base = e;
	}
	isDefaultDecode(e, t) {
		o("Should not call PatternCS.isDefaultDecode");
	}
}, F = class extends M {
	#e;
	constructor(e, t, n) {
		super("Indexed", 1), this.highVal = t;
		let r = t + 1, i = e.numComps * r, a = new Uint8Array(i);
		if (n instanceof S) a.set(n.getBytes(i));
		else if (typeof n == "string") for (let e = 0; e < i; ++e) a[e] = n.charCodeAt(e);
		else throw new l(`IndexedCS - unrecognized lookup table: ${n}`);
		this.#e = new Uint8ClampedArray(r * 3), e.getRgbBuffer(a, 0, r, this.#e, 0, 8, 0);
	}
	getRgbItem(e, t, n, r) {
		let i = this.#e, a = O(Math.round(e[t]), 0, this.highVal) * 3;
		n[r] = i[a], n[r + 1] = i[a + 1], n[r + 2] = i[a + 2];
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		let { highVal: s } = this, c = this.#e;
		for (let a = 0; a < n; ++a) {
			let n = O(Math.round(e[t++]), 0, s) * 3;
			r[i++] = c[n], r[i++] = c[n + 1], r[i++] = c[n + 2], i += o;
		}
	}
	isDefaultDecode(e, t) {
		return j(e, 2) ? !0 : !Number.isInteger(t) || t < 1 ? (a("Bits per component is not correct"), !0) : e[0] === 0 && e[1] === (1 << t) - 1;
	}
}, I = class extends M {
	constructor() {
		super("DeviceGray", 1);
	}
	getRgbItem(e, t, n, r) {
		let i = e[t] * 255;
		n[r] = n[r + 1] = n[r + 2] = i;
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		let s = 255 / ((1 << a) - 1), c = t, l = i;
		for (let t = 0; t < n; ++t) {
			let t = s * e[c++];
			r[l++] = t, r[l++] = t, r[l++] = t, l += o;
		}
	}
}, L = class extends M {
	constructor() {
		super("DeviceRGB", 3);
	}
	getRgbItem(e, t, n, r) {
		n[r] = e[t] * 255, n[r + 1] = e[t + 1] * 255, n[r + 2] = e[t + 2] * 255;
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		if (a === 8 && o === 0) {
			r.set(e.subarray(t, t + n * 3), i);
			return;
		}
		let s = 255 / ((1 << a) - 1), c = t, l = i;
		for (let t = 0; t < n; ++t) r[l++] = s * e[c++], r[l++] = s * e[c++], r[l++] = s * e[c++], l += o;
	}
	isPassthrough(e) {
		return e === 8;
	}
}, R = class extends M {
	constructor() {
		super("DeviceRGBA", 4);
	}
	isPassthrough(e) {
		return e === 8;
	}
	fillRgb(e, t, n, r, i, a, o, s, c) {
		n !== i || t !== r ? ee(s, e, t, n, r, i, c) : A(s, e, c);
	}
}, z = class extends M {
	constructor() {
		super("DeviceCMYK", 4);
	}
	#e(e, t, n, r, i) {
		let a = e[t] * n, o = e[t + 1] * n, s = e[t + 2] * n, c = e[t + 3] * n;
		r[i] = 255 + a * (-4.387332384609988 * a + 54.48615194189176 * o + 18.82290502165302 * s + 212.25662451639585 * c + -285.2331026137004) + o * (1.7149763477362134 * o - 5.6096736904047315 * s + -17.873870861415444 * c - 5.497006427196366) + s * (-2.5217340131683033 * s - 21.248923337353073 * c + 17.5119270841813) + c * (-21.86122147463605 * c - 189.48180835922747), r[i + 1] = 255 + a * (8.841041422036149 * a + 60.118027045597366 * o + 6.871425592049007 * s + 31.159100130055922 * c + -79.2970844816548) + o * (-15.310361306967817 * o + 17.575251261109482 * s + 131.35250912493976 * c - 190.9453302588951) + s * (4.444339102852739 * s + 9.8632861493405 * c - 24.86741582555878) + c * (-20.737325471181034 * c - 187.80453709719578), r[i + 2] = 255 + a * (.8842522430003296 * a + 8.078677503112928 * o + 30.89978309703729 * s - .23883238689178934 * c + -14.183576799673286) + o * (10.49593273432072 * o + 63.02378494754052 * s + 50.606957656360734 * c - 112.23884253719248) + s * (.03296041114873217 * s + 115.60384449646641 * c + -193.58209356861505) + c * (-22.33816807309886 * c - 180.12613974708367);
	}
	getRgbItem(e, t, n, r) {
		this.#e(e, t, 1, n, r);
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		let s = 1 / ((1 << a) - 1);
		for (let a = 0; a < n; a++) this.#e(e, t, s, r, i), t += 4, i += 3 + o;
	}
}, B = class extends M {
	constructor(e, t, n) {
		if (super("CalGray", 1), !e) throw new l("WhitePoint missing - required for color space CalGray");
		if ([this.XW, this.YW, this.ZW] = e, [this.XB, this.YB, this.ZB] = t || [
			0,
			0,
			0
		], this.G = n || 1, this.XW < 0 || this.ZW < 0 || this.YW !== 1) throw new l(`Invalid WhitePoint components for ${this.name}, no fallback available`);
		(this.XB < 0 || this.YB < 0 || this.ZB < 0) && (i(`Invalid BlackPoint for ${this.name}, falling back to default.`), this.XB = this.YB = this.ZB = 0), (this.XB !== 0 || this.YB !== 0 || this.ZB !== 0) && a(`${this.name}, BlackPoint: XB: ${this.XB}, YB: ${this.YB}, ZB: ${this.ZB}, only default values are supported.`), this.G < 1 && (i(`Invalid Gamma: ${this.G} for ${this.name}, falling back to default.`), this.G = 1);
	}
	#e(e, t, n, r, i) {
		let a = (e[t] * i) ** this.G, o = this.YW * a, s = Math.max(295.8 * o ** .3333333333333333 - 40.8, 0);
		n[r] = s, n[r + 1] = s, n[r + 2] = s;
	}
	getRgbItem(e, t, n, r) {
		this.#e(e, t, n, r, 1);
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		let s = 1 / ((1 << a) - 1);
		for (let a = 0; a < n; ++a) this.#e(e, t, r, i, s), t += 1, i += 3 + o;
	}
}, V = class e extends M {
	static #e = new Float32Array([
		.8951,
		.2664,
		-.1614,
		-.7502,
		1.7135,
		.0367,
		.0389,
		-.0685,
		1.0296
	]);
	static #t = new Float32Array([
		.9869929,
		-.1470543,
		.1599627,
		.4323053,
		.5183603,
		.0492912,
		-.0085287,
		.0400428,
		.9684867
	]);
	static #n = new Float32Array([
		3.2404542,
		-1.5371385,
		-.4985314,
		-.969266,
		1.8760108,
		.041556,
		.0556434,
		-.2040259,
		1.0572252
	]);
	static #r = new Float32Array([
		1,
		1,
		1
	]);
	static #i = /* @__PURE__ */ new Float32Array(3);
	static #a = /* @__PURE__ */ new Float32Array(3);
	static #o = /* @__PURE__ */ new Float32Array(3);
	static #s = (24 / 116) ** 3 / 8;
	constructor(e, t, n, r) {
		if (super("CalRGB", 3), !e) throw new l("WhitePoint missing - required for color space CalRGB");
		let [a, o, s] = this.whitePoint = e, [c, u, d] = this.blackPoint = t || /* @__PURE__ */ new Float32Array(3);
		if ([this.GR, this.GG, this.GB] = n || new Float32Array([
			1,
			1,
			1
		]), [this.MXA, this.MYA, this.MZA, this.MXB, this.MYB, this.MZB, this.MXC, this.MYC, this.MZC] = r || new Float32Array([
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		]), a < 0 || s < 0 || o !== 1) throw new l(`Invalid WhitePoint components for ${this.name}, no fallback available`);
		(c < 0 || u < 0 || d < 0) && (i(`Invalid BlackPoint for ${this.name} [${c}, ${u}, ${d}], falling back to default.`), this.blackPoint = /* @__PURE__ */ new Float32Array(3)), (this.GR < 0 || this.GG < 0 || this.GB < 0) && (i(`Invalid Gamma [${this.GR}, ${this.GG}, ${this.GB}] for ${this.name}, falling back to default.`), this.GR = this.GG = this.GB = 1);
	}
	#c(e, t, n) {
		n[0] = e[0] * t[0] + e[1] * t[1] + e[2] * t[2], n[1] = e[3] * t[0] + e[4] * t[1] + e[5] * t[2], n[2] = e[6] * t[0] + e[7] * t[1] + e[8] * t[2];
	}
	#l(e, t, n) {
		n[0] = t[0] * 1 / e[0], n[1] = t[1] * 1 / e[1], n[2] = t[2] * 1 / e[2];
	}
	#u(e, t, n) {
		n[0] = t[0] * .95047 / e[0], n[1] = t[1] * 1 / e[1], n[2] = t[2] * 1.08883 / e[2];
	}
	#d(e) {
		return e <= .0031308 ? O(12.92 * e, 0, 1) : e >= .99554525 ? 1 : O(1.055 * e ** (1 / 2.4) - .055, 0, 1);
	}
	#f(t) {
		return t < 0 ? -this.#f(-t) : t > 8 ? ((t + 16) / 116) ** 3 : t * e.#s;
	}
	#p(e, t, n) {
		if (e[0] === 0 && e[1] === 0 && e[2] === 0) {
			n[0] = t[0], n[1] = t[1], n[2] = t[2];
			return;
		}
		let r = this.#f(0), i = r, a = this.#f(e[0]), o = r, s = this.#f(e[1]), c = r, l = this.#f(e[2]), u = (1 - i) / (1 - a), d = 1 - u, f = (1 - o) / (1 - s), p = 1 - f, m = (1 - c) / (1 - l), h = 1 - m;
		n[0] = t[0] * u + d, n[1] = t[1] * f + p, n[2] = t[2] * m + h;
	}
	#m(t, n, r) {
		if (t[0] === 1 && t[2] === 1) {
			r[0] = n[0], r[1] = n[1], r[2] = n[2];
			return;
		}
		let i = r;
		this.#c(e.#e, n, i);
		let a = e.#i;
		this.#l(t, i, a), this.#c(e.#t, a, r);
	}
	#h(t, n, r) {
		let i = r;
		this.#c(e.#e, n, i);
		let a = e.#i;
		this.#u(t, i, a), this.#c(e.#t, a, r);
	}
	#g(t, n, r, i, a) {
		let o = O(t[n] * a, 0, 1), s = O(t[n + 1] * a, 0, 1), c = O(t[n + 2] * a, 0, 1), l = o === 1 ? 1 : o ** this.GR, u = s === 1 ? 1 : s ** this.GG, d = c === 1 ? 1 : c ** this.GB, f = this.MXA * l + this.MXB * u + this.MXC * d, p = this.MYA * l + this.MYB * u + this.MYC * d, m = this.MZA * l + this.MZB * u + this.MZC * d, h = e.#a;
		h[0] = f, h[1] = p, h[2] = m;
		let g = e.#o;
		this.#m(this.whitePoint, h, g);
		let _ = e.#a;
		this.#p(this.blackPoint, g, _);
		let v = e.#o;
		this.#h(e.#r, _, v);
		let y = e.#a;
		this.#c(e.#n, v, y), r[i] = this.#d(y[0]) * 255, r[i + 1] = this.#d(y[1]) * 255, r[i + 2] = this.#d(y[2]) * 255;
	}
	getRgbItem(e, t, n, r) {
		this.#g(e, t, n, r, 1);
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		let s = 1 / ((1 << a) - 1);
		for (let a = 0; a < n; ++a) this.#g(e, t, r, i, s), t += 3, i += 3 + o;
	}
}, H = class extends M {
	constructor(e, t, n) {
		if (super("Lab", 3), !e) throw new l("WhitePoint missing - required for color space Lab");
		if ([this.XW, this.YW, this.ZW] = e, [this.amin, this.amax, this.bmin, this.bmax] = n || [
			-100,
			100,
			-100,
			100
		], [this.XB, this.YB, this.ZB] = t || [
			0,
			0,
			0
		], this.XW < 0 || this.ZW < 0 || this.YW !== 1) throw new l("Invalid WhitePoint components, no fallback available");
		(this.XB < 0 || this.YB < 0 || this.ZB < 0) && (i("Invalid BlackPoint, falling back to default"), this.XB = this.YB = this.ZB = 0), (this.amin > this.amax || this.bmin > this.bmax) && (i("Invalid Range, falling back to defaults"), this.amin = -100, this.amax = 100, this.bmin = -100, this.bmax = 100);
	}
	#e(e) {
		return e >= 6 / 29 ? e ** 3 : 108 / 841 * (e - 4 / 29);
	}
	#t(e, t, n, r) {
		return n + e * (r - n) / t;
	}
	#n(e, t, n, r, i) {
		let a = e[t], o = e[t + 1], s = e[t + 2];
		n !== !1 && (a = this.#t(a, n, 0, 100), o = this.#t(o, n, this.amin, this.amax), s = this.#t(s, n, this.bmin, this.bmax)), o > this.amax ? o = this.amax : o < this.amin && (o = this.amin), s > this.bmax ? s = this.bmax : s < this.bmin && (s = this.bmin);
		let c = (a + 16) / 116, l = c + o / 500, u = c - s / 200, d = this.XW * this.#e(l), f = this.YW * this.#e(c), p = this.ZW * this.#e(u), m, h, g;
		this.ZW < 1 ? (m = d * 3.1339 + f * -1.617 + p * -.4906, h = d * -.9785 + f * 1.916 + p * .0333, g = d * .072 + f * -.229 + p * 1.4057) : (m = d * 3.2406 + f * -1.5372 + p * -.4986, h = d * -.9689 + f * 1.8758 + p * .0415, g = d * .0557 + f * -.204 + p * 1.057), r[i] = Math.sqrt(m) * 255, r[i + 1] = Math.sqrt(h) * 255, r[i + 2] = Math.sqrt(g) * 255;
	}
	getRgbItem(e, t, n, r) {
		this.#n(e, t, !1, n, r);
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		let s = (1 << a) - 1;
		for (let a = 0; a < n; a++) this.#n(e, t, s, r, i), t += 3, i += 3 + o;
	}
	isDefaultDecode(e, t) {
		return !0;
	}
	get usesZeroToOneRange() {
		return s(this, "usesZeroToOneRange", !1);
	}
}, te = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1 ? 4278190080 : 255, ne = ~te, U = class {
	static #e = null;
	static _memory = null;
	static _destBuffer = null;
	static _destOffset = 0;
	static _keepAlpha = !1;
	static get _memoryArray() {
		let e = this.#e;
		return e?.byteLength ? e : this.#e = new Uint8Array(this._memory.buffer);
	}
};
function re(e, t) {
	let { _destBuffer: n, _destOffset: r, _keepAlpha: i, _memoryArray: a } = U;
	if (!i) {
		n.set(a.subarray(e, e + t), r);
		return;
	}
	let o = t >> 2, s = n.byteOffset + r;
	if (!((s | e) & 3)) {
		let t = new Uint32Array(n.buffer, s, o), r = new Uint32Array(U._memory.buffer, e, o);
		for (let e = 0; e < o; e++) t[e] = t[e] & te | r[e] & ne;
		return;
	}
	for (let i = e, o = e + t, s = r; i < o; i += 4, s += 4) n[s] = a[i], n[s + 1] = a[i + 1], n[s + 2] = a[i + 2];
}
var W = Object.freeze({
	RGB8: 0,
	0: "RGB8",
	RGBA8: 1,
	1: "RGBA8",
	BGRA8: 2,
	2: "BGRA8",
	Gray8: 3,
	3: "Gray8",
	GrayA8: 4,
	4: "GrayA8",
	CMYK: 5,
	5: "CMYK"
}), G = Object.freeze({
	Perceptual: 0,
	0: "Perceptual",
	RelativeColorimetric: 1,
	1: "RelativeColorimetric",
	Saturation: 2,
	2: "Saturation",
	AbsoluteColorimetric: 3,
	3: "AbsoluteColorimetric"
});
function ie(e, t, n) {
	let r = fe(t, J.__wbindgen_malloc), i = _e;
	J.qcms_convert_array(e, r, i, n);
}
function ae(e, t, n, r, i) {
	return J.qcms_convert_four(e, t, n, r, i) >>> 0;
}
function oe(e, t) {
	return J.qcms_convert_one(e, t) >>> 0;
}
function K(e, t, n, r) {
	return J.qcms_convert_three(e, t, n, r) >>> 0;
}
function se(e) {
	J.qcms_drop_transformer(e);
}
function ce(e, t, n) {
	let r = fe(e, J.__wbindgen_malloc), i = _e;
	return J.qcms_transformer_from_memory(r, i, t, n) >>> 0;
}
function le() {
	return {
		__proto__: null,
		"./qcms_bg.js": {
			__proto__: null,
			__wbg___wbindgen_throw_344f42d3211c4765: function(e, t) {
				throw Error(ue(e, t));
			},
			__wbg_copy_result_0d15f3bf9d9012ae: function(e, t) {
				re(e >>> 0, t >>> 0);
			},
			__wbindgen_init_externref_table: function() {
				let e = J.__wbindgen_externrefs, t = e.grow(4);
				e.set(0, void 0), e.set(t + 0, void 0), e.set(t + 1, null), e.set(t + 2, !0), e.set(t + 3, !1);
			}
		}
	};
}
function ue(e, t) {
	return ge(e >>> 0, t);
}
var de = null;
function q() {
	return (de === null || de.byteLength === 0) && (de = new Uint8Array(J.memory.buffer)), de;
}
function fe(e, t) {
	let n = t(e.length * 1, 1) >>> 0;
	return q().set(e, n / 1), _e = e.length, n;
}
var pe = new TextDecoder("utf-8", {
	ignoreBOM: !0,
	fatal: !0
});
pe.decode();
var me = 2146435072, he = 0;
function ge(e, t) {
	return he += t, he >= me && (pe = new TextDecoder("utf-8", {
		ignoreBOM: !0,
		fatal: !0
	}), pe.decode(), he = t), pe.decode(q().subarray(e, e + t));
}
var _e = 0, J;
function ve(e, t) {
	return J = e.exports, de = null, J.__wbindgen_start(), J;
}
function ye(e) {
	if (J !== void 0) return J;
	e !== void 0 && (Object.getPrototypeOf(e) === Object.prototype ? {module: e} = e : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
	let t = le();
	return e instanceof WebAssembly.Module || (e = new WebAssembly.Module(e)), ve(new WebAssembly.Instance(e, t), e);
}
function be(e) {
	let t = new XMLHttpRequest();
	return t.open("GET", e, !1), t.responseType = "arraybuffer", t.send(null), t.response;
}
var xe = class e extends M {
	#e;
	#t;
	static #n = !0;
	static #r = null;
	static #i = null;
	constructor(t, n, r) {
		if (!e.isUsable) throw Error("No ICC color space support");
		super(n, r);
		let i;
		switch (r) {
			case 1:
				i = W.Gray8, this.#t = (e, t) => oe(this.#e, e[t] * 255);
				break;
			case 3:
				i = W.RGB8, this.#t = (e, t) => K(this.#e, e[t] * 255, e[t + 1] * 255, e[t + 2] * 255);
				break;
			case 4:
				i = W.CMYK, this.#t = (e, t) => ae(this.#e, e[t] * 255, e[t + 1] * 255, e[t + 2] * 255, e[t + 3] * 255);
				break;
			default: throw Error(`Unsupported number of components: ${r}`);
		}
		if (this.#e = ce(t, i, G.Perceptual), !this.#e) throw Error("Failed to create ICC color space");
		e.#i ||= new FinalizationRegistry((e) => {
			se(e);
		}), e.#i.register(this, this.#e);
	}
	getRgbHex(e, t) {
		let n = this.#t(e, t);
		return f.makeHexColor(n >> 16, n >> 8 & 255, n & 255);
	}
	getRgbItem(e, t, n, r) {
		let i = this.#t(e, t);
		n[r] = i >> 16, n[r + 1] = i >> 8 & 255, n[r + 2] = i & 255;
	}
	getRgbItems(e, t, n, r, i) {
		let { numComps: a } = this, o = t * a, s = new Uint8Array(o);
		for (let t = 0; t < o; t++) s[t] = e[t] * 255;
		U._destBuffer = n, U._destOffset = r, U._keepAlpha = i === 1, ie(this.#e, s, i === 1), U._destBuffer = null;
	}
	getRgbBuffer(e, t, n, r, i, a, o) {
		if (e = e.subarray(t, t + n * this.numComps), a !== 8) {
			let t = 255 / ((1 << a) - 1);
			for (let n = 0, r = e.length; n < r; n++) e[n] *= t;
		}
		U._destBuffer = r, U._destOffset = i, U._keepAlpha = o === 1 && r.buffer !== e.buffer, ie(this.#e, e, o === 1), U._destBuffer = null;
	}
	static setOptions({ useWasm: e, useWorkerFetch: t, wasmUrl: n }) {
		if (!t) {
			this.#n = !1;
			return;
		}
		this.#n = e, this.#r = n;
	}
	static get isUsable() {
		let e = !1;
		if (this.#n) {
			if (this.#r) try {
				this._module = ye({ module: be(`${this.#r}qcms_bg.wasm`) }), e = !!this._module, U._memory = this._module.memory;
			} catch (e) {
				a(`ICCBased color space: "${e}".`);
			}
			else a("No ICC color space support due to missing `wasmUrl` API option");
		}
		return s(this, "isUsable", e);
	}
}, Se = class e extends xe {
	static #e;
	constructor() {
		let t = new Uint8Array(be(`${e.#e}CGATS001Compat-v2-micro.icc`));
		super(t, "DeviceCMYK", 4);
	}
	static setOptions({ iccUrl: e }) {
		this.#e = e;
	}
	static get isUsable() {
		let e = !1;
		return xe.isUsable && (this.#e ? e = !0 : a("No CMYK ICC profile support due to missing `iccUrl` API option")), s(this, "isUsable", e);
	}
}, Ce = class {
	static parse({ cs: e, xref: t, resources: n = null, pdfFunctionFactory: r, globalColorSpaceCache: i, localColorSpaceCache: a, asyncIfNotCached: o = !1 }) {
		let s = {
			xref: t,
			resources: n,
			pdfFunctionFactory: r,
			globalColorSpaceCache: i,
			localColorSpaceCache: a
		}, c, l, u;
		if (e instanceof x) {
			l = e;
			let n = i.getByRef(l) || a.getByRef(l);
			if (n) return n;
			e = t.fetch(e);
		}
		if (e instanceof v) {
			c = e.name;
			let t = a.getByName(c);
			if (t) return t;
		}
		try {
			u = this.#t(e, s);
		} catch (e) {
			if (o && !(e instanceof C)) return Promise.reject(e);
			throw e;
		}
		return (c || l) && (a.set(c, l, u), l && i.set(null, l, u)), o ? Promise.resolve(u) : u;
	}
	static #e(e, t) {
		let { globalColorSpaceCache: n } = t, r;
		if (e instanceof x) {
			r = e;
			let t = n.getByRef(r);
			if (t) return t;
		}
		let i = this.#t(e, t);
		return r && n.set(null, r, i), i;
	}
	static #t(e, t) {
		let { xref: n, resources: r, pdfFunctionFactory: i, globalColorSpaceCache: o } = t;
		if (e = n.fetchIfRef(e), e instanceof v) switch (e.name) {
			case "G":
			case "DeviceGray": return this.gray;
			case "RGB":
			case "DeviceRGB": return this.rgb;
			case "DeviceRGBA": return this.rgba;
			case "CMYK":
			case "DeviceCMYK": return this.cmyk;
			case "Pattern": return new P(null);
			default:
				if (r instanceof b) {
					let n = r.get("ColorSpace");
					if (n instanceof b) {
						let r = n.get(e.name);
						if (r) {
							if (r instanceof v) return this.#t(r, t);
							e = r;
							break;
						}
					}
				}
				return a(`Unrecognized ColorSpace: ${e.name}`), this.gray;
		}
		if (Array.isArray(e)) {
			let r = n.fetchIfRef(e[0]).name, s, c, l, u, d, f;
			switch (r) {
				case "G":
				case "DeviceGray": return this.gray;
				case "RGB":
				case "DeviceRGB": return this.rgb;
				case "CMYK":
				case "DeviceCMYK": return this.cmyk;
				case "CalGray": return s = n.fetchIfRef(e[1]), u = s.getArray("WhitePoint"), d = s.getArray("BlackPoint"), f = s.get("Gamma"), new B(u, d, f);
				case "CalRGB":
					s = n.fetchIfRef(e[1]), u = s.getArray("WhitePoint"), d = s.getArray("BlackPoint"), f = s.getArray("Gamma");
					let p = s.getArray("Matrix");
					return new V(u, d, f, p);
				case "ICCBased":
					let m = e[1] instanceof x;
					if (m) {
						let t = o.getByRef(e[1]);
						if (t) return t;
					}
					let h = n.fetchIfRef(e[1]), g = h.dict;
					if (c = g.get("N"), xe.isUsable) try {
						let t = new xe(h.getBytes(), "ICCBased", c);
						return m && o.set(null, e[1], t), t;
					} catch (t) {
						if (t instanceof C) throw t;
						a(`ICCBased color space (${e[1]}): "${t}".`);
					}
					let _ = g.getRaw("Alternate");
					if (_) {
						let e = this.#e(_, t);
						if (e.numComps === c) return e;
						a("ICCBased color space: Ignoring incorrect /Alternate entry.");
					}
					if (c === 1) return this.gray;
					if (c === 3) return this.rgb;
					if (c === 4) return this.cmyk;
					break;
				case "Pattern": return l = e[1] || null, l &&= this.#e(l, t), new P(l);
				case "I":
				case "Indexed":
					l = this.#e(e[1], t);
					let v = O(n.fetchIfRef(e[2]), 0, 255), y = n.fetchIfRef(e[3]);
					return new F(l, v, y);
				case "Separation":
				case "DeviceN":
					let b = n.fetchIfRef(e[1]);
					c = Array.isArray(b) ? b.length : 1, l = this.#e(e[2], t);
					let S = i.create(e[3]);
					return new N(c, l, S);
				case "Lab":
					s = n.fetchIfRef(e[1]), u = s.getArray("WhitePoint"), d = s.getArray("BlackPoint");
					let w = s.getArray("Range");
					return new H(u, d, w);
				default: return a(`Unimplemented ColorSpace object: ${r}`), this.gray;
			}
		}
		return a(`Unrecognized ColorSpace object: ${e}`), this.gray;
	}
	static get gray() {
		return s(this, "gray", new I());
	}
	static get rgb() {
		return s(this, "rgb", new L());
	}
	static get rgba() {
		return s(this, "rgba", new R());
	}
	static get cmyk() {
		if (Se.isUsable) try {
			return s(this, "cmyk", new Se());
		} catch {
			a("CMYK fallback: DeviceCMYK");
		}
		return s(this, "cmyk", new z());
	}
};
function we(e, t) {
	if (d.isLittleEndian) for (let n = 0, r = e.length; n < r; n++) t[n] = e[n] * 65793 | 4278190080;
	else for (let n = 0, r = e.length; n < r; n++) t[n] = e[n] * 16843008 | 255;
}
var Y = class extends c {
	constructor(e) {
		super(e, "JpegError");
	}
}, Te = class extends c {
	constructor(e, t) {
		super(e, "DNLMarkerError"), this.scanLines = t;
	}
}, Ee = class extends c {
	constructor(e) {
		super(e, "EOIMarkerError");
	}
}, De = new Uint8Array([
	0,
	1,
	8,
	16,
	9,
	2,
	3,
	10,
	17,
	24,
	32,
	25,
	18,
	11,
	4,
	5,
	12,
	19,
	26,
	33,
	40,
	48,
	41,
	34,
	27,
	20,
	13,
	6,
	7,
	14,
	21,
	28,
	35,
	42,
	49,
	56,
	57,
	50,
	43,
	36,
	29,
	22,
	15,
	23,
	30,
	37,
	44,
	51,
	58,
	59,
	52,
	45,
	38,
	31,
	39,
	46,
	53,
	60,
	61,
	54,
	47,
	55,
	62,
	63
]), Oe = 4017, ke = 799, Ae = 3406, je = 2276, Me = 1567, X = 3784, Z = 5793, Ne = 2896;
function Pe(e, t) {
	let n = 0, r, i, a = 16;
	for (; a > 0 && !e[a - 1];) a--;
	let o = [{
		children: [],
		index: 0
	}], s = o[0], c;
	for (r = 0; r < a; r++) {
		for (i = 0; i < e[r]; i++) {
			for (s = o.pop(), s.children[s.index] = t[n]; s.index > 0;) s = o.pop();
			for (s.index++, o.push(s); o.length <= r;) o.push(c = {
				children: [],
				index: 0
			}), s.children[s.index] = c.children, s = c;
			n++;
		}
		r + 1 < a && (o.push(c = {
			children: [],
			index: 0
		}), s.children[s.index] = c.children, s = c);
	}
	return o[0].children;
}
function Q(e, t, n) {
	return 64 * ((e.blocksPerLine + 1) * t + n);
}
function Fe(e, t, n, r, i, o, s, c, l, u, d = !1) {
	let f = r.mcusPerLine, p = r.progressive, m = n, h = 0, g = 0;
	function _() {
		if (g > 0) return g--, h >> g & 1;
		if (h = e[n++], h === 255) {
			let i = e[n++];
			if (i) {
				if (i === 220 && d) {
					n += 2;
					let e = t.getUint16(n);
					if (n += 2, e > 0 && e !== r.scanLines) throw new Te("Found DNL marker (0xFFDC) while parsing scan data", e);
				} else if (i === 217) {
					if (d) {
						let e = k * (r.precision === 8 ? 8 : 0);
						if (e > 0 && Math.round(r.scanLines / e) >= 5) throw new Te("Found EOI marker (0xFFD9) while parsing scan data, possibly caused by incorrect `scanLines` parameter", e);
					}
					throw new Ee("Found EOI marker (0xFFD9) while parsing scan data");
				}
				throw new Y(`unexpected marker ${(h << 8 | i).toString(16)}`);
			}
		}
		return g = 7, h >>> 7;
	}
	function v(e) {
		let t = e;
		for (;;) {
			switch (t = t[_()], typeof t) {
				case "number": return t;
				case "object": continue;
			}
			throw new Y("invalid huffman sequence");
		}
	}
	function y(e) {
		let t = 0;
		for (; e > 0;) t = t << 1 | _(), e--;
		return t;
	}
	function b(e) {
		if (e === 1) return _() === 1 ? 1 : -1;
		let t = y(e);
		return t >= 1 << e - 1 ? t : t + (-1 << e) + 1;
	}
	function x(e, t) {
		let n = v(e.huffmanTableDC), r = n === 0 ? 0 : b(n);
		e.blockData[t] = e.pred += r;
		let i = 1;
		for (; i < 64;) {
			let n = v(e.huffmanTableAC), r = n & 15, a = n >> 4;
			if (r === 0) {
				if (a < 15) break;
				i += 16;
				continue;
			}
			i += a;
			let o = De[i];
			e.blockData[t + o] = b(r), i++;
		}
	}
	function S(e, t) {
		let n = v(e.huffmanTableDC), r = n === 0 ? 0 : b(n) << u;
		e.blockData[t] = e.pred += r;
	}
	function C(e, t) {
		e.blockData[t] |= _() << u;
	}
	let w = 0;
	function T(e, t) {
		if (w > 0) {
			w--;
			return;
		}
		let n = s, r = c;
		for (; n <= r;) {
			let r = v(e.huffmanTableAC), i = r & 15, a = r >> 4;
			if (i === 0) {
				if (a < 15) {
					w = y(a) + (1 << a) - 1;
					break;
				}
				n += 16;
				continue;
			}
			n += a;
			let o = De[n];
			e.blockData[t + o] = b(i) * (1 << u), n++;
		}
	}
	let E = 0, D;
	function O(e, t) {
		let n = s, r = c, i = 0, a, o;
		for (; n <= r;) {
			let r = t + De[n], s = e.blockData[r] < 0 ? -1 : 1;
			switch (E) {
				case 0:
					if (o = v(e.huffmanTableAC), a = o & 15, i = o >> 4, a === 0) i < 15 ? (w = y(i) + (1 << i), E = 4) : (i = 16, E = 1);
					else {
						if (a !== 1) throw new Y("invalid ACn encoding");
						D = b(a), E = i ? 2 : 3;
					}
					continue;
				case 1:
				case 2:
					e.blockData[r] ? e.blockData[r] += s * (_() << u) : (i--, i === 0 && (E = E === 2 ? 3 : 0));
					break;
				case 3:
					e.blockData[r] ? e.blockData[r] += s * (_() << u) : (e.blockData[r] = D << u, E = 0);
					break;
				case 4: e.blockData[r] && (e.blockData[r] += s * (_() << u));
			}
			n++;
		}
		E === 4 && (w--, w === 0 && (E = 0));
	}
	let k = 0;
	function ee(e, t, n, r, i) {
		let a = n / f | 0, o = n % f;
		k = a * e.v + r;
		let s = o * e.h + i;
		t(e, Q(e, k, s));
	}
	function A(e, t, n) {
		k = n / e.blocksPerLine | 0;
		let r = n % e.blocksPerLine;
		t(e, Q(e, k, r));
	}
	let j = i.length, M, N, P, F, I, L;
	L = p ? s === 0 ? l === 0 ? S : C : l === 0 ? T : O : x;
	let R = 0, z, B = j === 1 ? i[0].blocksPerLine * i[0].blocksPerColumn : f * r.mcusPerColumn, V, H;
	for (; R <= B;) {
		let r = o ? Math.min(B - R, o) : B;
		if (r > 0) {
			for (N = 0; N < j; N++) i[N].pred = 0;
			if (w = 0, j === 1) for (M = i[0], I = 0; I < r; I++) A(M, L, R), R++;
			else for (I = 0; I < r; I++) {
				for (N = 0; N < j; N++) for (M = i[N], V = M.h, H = M.v, P = 0; P < H; P++) for (F = 0; F < V; F++) ee(M, L, R, P, F);
				R++;
			}
		}
		if (g = 0, z = Re(e, t, n), !z) break;
		if (z.invalid && (a(`decodeScan - ${r > 0 ? "unexpected" : "excessive"} MCU data, current marker is: ${z.invalid}`), n = z.offset), z.marker >= 65488 && z.marker <= 65495) n += 2;
		else break;
	}
	return n - m;
}
function Ie(e, t, n) {
	let r = e.quantizationTable, i = e.blockData, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x;
	if (!r) throw new Y("missing required Quantization Table.");
	for (let e = 0; e < 64; e += 8) {
		if (p = i[t + e], m = i[t + e + 1], h = i[t + e + 2], g = i[t + e + 3], _ = i[t + e + 4], v = i[t + e + 5], y = i[t + e + 6], b = i[t + e + 7], p *= r[e], (m | h | g | _ | v | y | b) === 0) {
			x = Z * p + 512 >> 10, n[e] = x, n[e + 1] = x, n[e + 2] = x, n[e + 3] = x, n[e + 4] = x, n[e + 5] = x, n[e + 6] = x, n[e + 7] = x;
			continue;
		}
		m *= r[e + 1], h *= r[e + 2], g *= r[e + 3], _ *= r[e + 4], v *= r[e + 5], y *= r[e + 6], b *= r[e + 7], a = Z * p + 128 >> 8, o = Z * _ + 128 >> 8, s = h, c = y, l = Ne * (m - b) + 128 >> 8, f = Ne * (m + b) + 128 >> 8, u = g << 4, d = v << 4, a = a + o + 1 >> 1, o = a - o, x = s * X + c * Me + 128 >> 8, s = s * Me - c * X + 128 >> 8, c = x, l = l + d + 1 >> 1, d = l - d, f = f + u + 1 >> 1, u = f - u, a = a + c + 1 >> 1, c = a - c, o = o + s + 1 >> 1, s = o - s, x = l * je + f * Ae + 2048 >> 12, l = l * Ae - f * je + 2048 >> 12, f = x, x = u * ke + d * Oe + 2048 >> 12, u = u * Oe - d * ke + 2048 >> 12, d = x, n[e] = a + f, n[e + 7] = a - f, n[e + 1] = o + d, n[e + 6] = o - d, n[e + 2] = s + u, n[e + 5] = s - u, n[e + 3] = c + l, n[e + 4] = c - l;
	}
	for (let e = 0; e < 8; ++e) {
		if (p = n[e], m = n[e + 8], h = n[e + 16], g = n[e + 24], _ = n[e + 32], v = n[e + 40], y = n[e + 48], b = n[e + 56], (m | h | g | _ | v | y | b) === 0) {
			x = Z * p + 8192 >> 14, x = x < -2040 ? 0 : x >= 2024 ? 255 : x + 2056 >> 4, i[t + e] = x, i[t + e + 8] = x, i[t + e + 16] = x, i[t + e + 24] = x, i[t + e + 32] = x, i[t + e + 40] = x, i[t + e + 48] = x, i[t + e + 56] = x;
			continue;
		}
		a = Z * p + 2048 >> 12, o = Z * _ + 2048 >> 12, s = h, c = y, l = Ne * (m - b) + 2048 >> 12, f = Ne * (m + b) + 2048 >> 12, u = g, d = v, a = (a + o + 1 >> 1) + 4112, o = a - o, x = s * X + c * Me + 2048 >> 12, s = s * Me - c * X + 2048 >> 12, c = x, l = l + d + 1 >> 1, d = l - d, f = f + u + 1 >> 1, u = f - u, a = a + c + 1 >> 1, c = a - c, o = o + s + 1 >> 1, s = o - s, x = l * je + f * Ae + 2048 >> 12, l = l * Ae - f * je + 2048 >> 12, f = x, x = u * ke + d * Oe + 2048 >> 12, u = u * Oe - d * ke + 2048 >> 12, d = x, p = a + f, b = a - f, m = o + d, y = o - d, h = s + u, v = s - u, g = c + l, _ = c - l, p < 16 ? p = 0 : p >= 4080 ? p = 255 : p >>= 4, m < 16 ? m = 0 : m >= 4080 ? m = 255 : m >>= 4, h < 16 ? h = 0 : h >= 4080 ? h = 255 : h >>= 4, g < 16 ? g = 0 : g >= 4080 ? g = 255 : g >>= 4, _ < 16 ? _ = 0 : _ >= 4080 ? _ = 255 : _ >>= 4, v < 16 ? v = 0 : v >= 4080 ? v = 255 : v >>= 4, y < 16 ? y = 0 : y >= 4080 ? y = 255 : y >>= 4, b < 16 ? b = 0 : b >= 4080 ? b = 255 : b >>= 4, i[t + e] = p, i[t + e + 8] = m, i[t + e + 16] = h, i[t + e + 24] = g, i[t + e + 32] = _, i[t + e + 40] = v, i[t + e + 48] = y, i[t + e + 56] = b;
	}
}
function Le(e, t) {
	let n = t.blocksPerLine, r = t.blocksPerColumn, i = /* @__PURE__ */ new Int16Array(64);
	for (let e = 0; e < r; e++) for (let r = 0; r < n; r++) Ie(t, Q(t, e, r), i);
	return t.blockData;
}
function Re(e, t, n, r = n) {
	let i = e.length - 1, a = r < n ? r : n;
	if (n >= i) return null;
	let o = t.getUint16(n);
	if (o >= 65472 && o <= 65534) return {
		invalid: null,
		marker: o,
		offset: n
	};
	let s = t.getUint16(a);
	for (; !(s >= 65472 && s <= 65534);) {
		if (++a >= i) return null;
		s = t.getUint16(a);
	}
	return {
		invalid: o.toString(16),
		marker: s,
		offset: a
	};
}
function ze(e) {
	let t = Math.ceil(e.samplesPerLine / 8 / e.maxH), n = Math.ceil(e.scanLines / 8 / e.maxV);
	for (let r of e.components) {
		let i = Math.ceil(Math.ceil(e.samplesPerLine / 8) * r.h / e.maxH), a = Math.ceil(Math.ceil(e.scanLines / 8) * r.v / e.maxV), o = t * r.h, s = 64 * (n * r.v) * (o + 1);
		r.blockData = new Int16Array(s), r.blocksPerLine = i, r.blocksPerColumn = a;
	}
	e.mcusPerLine = t, e.mcusPerColumn = n;
}
function Be(e, t, n) {
	let r = t.getUint16(n);
	n += 2;
	let i = n + r - 2, o = Re(e, t, i, n);
	o?.invalid && (a("readDataBlock - incorrect length, current marker is: " + o.invalid), i = o.offset);
	let s = e.subarray(n, i);
	return {
		appData: s,
		oldOffset: n,
		newOffset: n + s.length
	};
}
function Ve(e, t, n) {
	let r = t.getUint16(n);
	n += 2;
	let i = n + r - 2, a = Re(e, t, i, n);
	return a?.invalid ? a.offset : i;
}
var He = class {
	constructor(e) {
		this._colorTransform = e?.colorTransform ?? -1, this._decodeTransform = e?.decodeTransform || null, this._isSourcePDF = !1;
	}
	static canUseImageDecoder(e, t = -1) {
		let n = new DataView(e.buffer, e.byteOffset, e.byteLength), r = {
			width: 0,
			height: 0,
			exifStart: 0,
			exifEnd: 0
		}, i = 0, a = null, o = n.getUint16(i);
		if (i += 2, o !== 65496) throw new Y("SOI not found");
		o = n.getUint16(i), i += 2;
		markerLoop: for (; o !== 65497;) {
			switch (o) {
				case 65505:
					let { appData: t, oldOffset: s, newOffset: c } = Be(e, n, i);
					if (i = c, t[0] === 69 && t[1] === 120 && t[2] === 105 && t[3] === 102 && t[4] === 0 && t[5] === 0) {
						if (r.exifStart) throw new Y("Duplicate EXIF-blocks found.");
						r.exifStart = s + 6, r.exifEnd = c;
					}
					o = n.getUint16(i), i += 2;
					continue;
				case 65472:
				case 65473:
				case 65474:
					r.height = n.getUint16(i + 3), r.width = n.getUint16(i + 5), a = e[i + 7];
					break markerLoop;
				case 65535: e[i] !== 255 && i--;
			}
			i = Ve(e, n, i), o = n.getUint16(i), i += 2;
		}
		return a === 4 || a === 3 && t === 0 ? null : r;
	}
	parse(e, { dnlScanLines: t = null } = {}) {
		let n = new DataView(e.buffer, e.byteOffset, e.byteLength), r = e.length - 1, i = 0, o = null, s = null, c, l, u = 0, d = [], f = [], p = [], m = n.getUint16(i);
		if (i += 2, m !== 65496) throw new Y("SOI not found");
		m = n.getUint16(i), i += 2;
		markerLoop: for (; m !== 65497;) {
			let h, g, _;
			switch (m) {
				case 65504:
				case 65505:
				case 65506:
				case 65507:
				case 65508:
				case 65509:
				case 65510:
				case 65511:
				case 65512:
				case 65513:
				case 65514:
				case 65515:
				case 65516:
				case 65517:
				case 65518:
				case 65519:
				case 65534:
					let { appData: v, newOffset: y } = Be(e, n, i);
					i = y, m === 65504 && v[0] === 74 && v[1] === 70 && v[2] === 73 && v[3] === 70 && v[4] === 0 && (o = {
						version: {
							major: v[5],
							minor: v[6]
						},
						densityUnits: v[7],
						xDensity: v[8] << 8 | v[9],
						yDensity: v[10] << 8 | v[11],
						thumbWidth: v[12],
						thumbHeight: v[13],
						thumbData: v.subarray(14, 14 + 3 * v[12] * v[13])
					}), m === 65518 && v[0] === 65 && v[1] === 100 && v[2] === 111 && v[3] === 98 && v[4] === 101 && (s = {
						version: v[5] << 8 | v[6],
						flags0: v[7] << 8 | v[8],
						flags1: v[9] << 8 | v[10],
						transformCode: v[11]
					});
					break;
				case 65499:
					let b = n.getUint16(i);
					i += 2;
					let x = b + i - 2, S;
					for (; i < x;) {
						let t = e[i++], r = /* @__PURE__ */ new Uint16Array(64);
						if (!(t >> 4)) for (g = 0; g < 64; g++) S = De[g], r[S] = e[i++];
						else if (t >> 4 == 1) for (g = 0; g < 64; g++) S = De[g], r[S] = n.getUint16(i), i += 2;
						else throw new Y("DQT - invalid table spec");
						d[t & 15] = r;
					}
					break;
				case 65472:
				case 65473:
				case 65474:
					if (c) throw new Y("Only single frame JPEGs supported");
					i += 2, c = {}, c.extended = m === 65473, c.progressive = m === 65474, c.precision = e[i++];
					let C = n.getUint16(i);
					i += 2, c.scanLines = t || C, c.samplesPerLine = n.getUint16(i), i += 2, c.components = [], c.componentIds = {};
					let w = e[i++], T = 0, E = 0;
					for (h = 0; h < w; h++) {
						let t = e[i], n = e[i + 1] >> 4, r = e[i + 1] & 15;
						T < n && (T = n), E < r && (E = r);
						let a = e[i + 2];
						_ = c.components.push({
							h: n,
							v: r,
							quantizationId: a,
							quantizationTable: null
						}), c.componentIds[t] = _ - 1, i += 3;
					}
					c.maxH = T, c.maxV = E, ze(c);
					break;
				case 65476:
					let D = n.getUint16(i);
					for (i += 2, h = 2; h < D;) {
						let t = e[i++], n = /* @__PURE__ */ new Uint8Array(16), r = 0;
						for (g = 0; g < 16; g++, i++) r += n[g] = e[i];
						let a = new Uint8Array(r);
						for (g = 0; g < r; g++, i++) a[g] = e[i];
						h += 17 + r, (t >> 4 ? f : p)[t & 15] = Pe(n, a);
					}
					break;
				case 65501:
					i += 2, l = n.getUint16(i), i += 2;
					break;
				case 65498:
					let O = ++u === 1 && !t;
					i += 2;
					let k = e[i++], ee = [];
					for (h = 0; h < k; h++) {
						let t = e[i++], n = c.componentIds[t], r = c.components[n];
						r.index = t;
						let a = e[i++];
						r.huffmanTableDC = p[a >> 4], r.huffmanTableAC = f[a & 15], ee.push(r);
					}
					let A = e[i++], j = e[i++], M = e[i++];
					try {
						let t = Fe(e, n, i, c, ee, l, A, j, M >> 4, M & 15, O);
						i += t;
					} catch (t) {
						if (t instanceof Te) return a(`${t.message} -- attempting to re-parse the JPEG image.`), this.parse(e, { dnlScanLines: t.scanLines });
						if (t instanceof Ee) {
							a(`${t.message} -- ignoring the rest of the image data.`);
							break markerLoop;
						}
						throw t;
					}
					break;
				case 65500:
					i += 4;
					break;
				case 65535:
					e[i] !== 255 && i--;
					break;
				default:
					let N = Re(e, n, i - 2, i - 3);
					if (N?.invalid) {
						a("JpegImage.parse - unexpected data, current marker is: " + N.invalid), i = N.offset;
						break;
					}
					if (!N || i >= r) {
						a("JpegImage.parse - reached the end of the image data without finding an EOI marker (0xFFD9).");
						break markerLoop;
					}
					throw new Y("JpegImage.parse - unknown marker: " + m.toString(16));
			}
			i < r ? (m = n.getUint16(i), i += 2) : m = 0;
		}
		if (!c) throw new Y("JpegImage.parse - no frame data found.");
		this.width = c.samplesPerLine, this.height = c.scanLines, this.jfif = o, this.adobe = s, this.components = [];
		for (let e of c.components) {
			let t = d[e.quantizationId];
			t && (e.quantizationTable = t), this.components.push({
				index: e.index,
				output: Le(c, e),
				scaleX: e.h / c.maxH,
				scaleY: e.v / c.maxV,
				blocksPerLine: e.blocksPerLine,
				blocksPerColumn: e.blocksPerColumn
			});
		}
		this.numComponents = this.components.length;
	}
	#e(e, t) {
		let n = this.width / e, r = this.height / t, i, a, o, s, c, l, u, d, f, p, m = 0, h, g = this.components.length, _ = e * t * g, v = new Uint8ClampedArray(_), y = new Uint32Array(e), b = 4294967288, x;
		for (u = 0; u < g; u++) {
			if (i = this.components[u], a = i.scaleX * n, o = i.scaleY * r, m = u, h = i.output, s = i.blocksPerLine + 1 << 3, a !== x) {
				for (c = 0; c < e; c++) d = 0 | c * a, y[c] = (d & b) << 3 | d & 7;
				x = a;
			}
			for (l = 0; l < t; l++) for (d = 0 | l * o, p = s * (d & b) | (d & 7) << 3, c = 0; c < e; c++) v[m] = h[p + y[c]], m += g;
		}
		let S = this._decodeTransform;
		if (!this._isSourcePDF && g === 4 && (S ||= new Int32Array([
			-256,
			255,
			-256,
			255,
			-256,
			255,
			-256,
			255
		])), S) for (u = 0; u < _;) for (d = 0, f = 0; d < g; d++, u++, f += 2) v[u] = (v[u] * S[f] >> 8) + S[f + 1];
		return v;
	}
	get _isColorConversionNeeded() {
		return this.adobe ? !!this.adobe.transformCode : this.numComponents === 3 ? !(this._colorTransform === 0 || this.components[0].index === 82 && this.components[1].index === 71 && this.components[2].index === 66) : this._colorTransform === 1;
	}
	_convertYccToRgb(e) {
		let t, n, r;
		for (let i = 0, a = e.length; i < a; i += 3) t = e[i], n = e[i + 1], r = e[i + 2], e[i] = t - 179.456 + 1.402 * r, e[i + 1] = t + 135.459 - .344 * n - .714 * r, e[i + 2] = t - 226.816 + 1.772 * n;
		return e;
	}
	_convertYccToRgba(e, t) {
		for (let n = 0, r = 0, i = e.length; n < i; n += 3, r += 4) {
			let i = e[n], a = e[n + 1], o = e[n + 2];
			t[r] = i - 179.456 + 1.402 * o, t[r + 1] = i + 135.459 - .344 * a - .714 * o, t[r + 2] = i - 226.816 + 1.772 * a, t[r + 3] = 255;
		}
		return t;
	}
	_convertYcckToRgb(e) {
		return this._convertYcckToCmyk(e), this._convertCmykToRgb(e);
	}
	_convertYcckToRgba(e) {
		return this._convertYcckToCmyk(e), this._convertCmykToRgba(e);
	}
	_convertYcckToCmyk(e) {
		let t, n, r;
		for (let i = 0, a = e.length; i < a; i += 4) t = e[i], n = e[i + 1], r = e[i + 2], e[i] = 434.456 - t - 1.402 * r, e[i + 1] = 119.541 - t + .344 * n + .714 * r, e[i + 2] = 481.816 - t - 1.772 * n;
		return e;
	}
	_convertCmykToRgb(e) {
		let t = e.length / 4;
		return Ce.cmyk.getRgbBuffer(e, 0, t, e, 0, 8, 0), e.subarray(0, t * 3);
	}
	_convertCmykToRgba(e) {
		if (Ce.cmyk.getRgbBuffer(e, 0, e.length / 4, e, 0, 8, 1), Ce.cmyk instanceof z) for (let t = 3, n = e.length; t < n; t += 4) e[t] = 255;
		return e;
	}
	getData({ width: e, height: t, forceRGBA: n = !1, forceRGB: r = !1 }) {
		if (this.numComponents > 4) throw new Y("Unsupported color mode");
		this._isSourcePDF = arguments[0]?.isSourcePDF === !0;
		let i = this.#e(e, t);
		if (this.numComponents === 1 && (n || r)) {
			let e = i.length * (n ? 4 : 3), t = new Uint8ClampedArray(e), r = 0;
			if (n) we(i, new Uint32Array(t.buffer));
			else for (let e of i) t[r++] = e, t[r++] = e, t[r++] = e;
			return t;
		}
		if (this.numComponents === 3 && this._isColorConversionNeeded) {
			if (n) {
				let e = new Uint8ClampedArray(i.length / 3 * 4);
				return this._convertYccToRgba(i, e);
			}
			return this._convertYccToRgb(i);
		}
		if (this.numComponents === 4) {
			if (this._isColorConversionNeeded) return n ? this._convertYcckToRgba(i) : r ? this._convertYcckToRgb(i) : this._convertYcckToCmyk(i);
			if (n) return this._convertCmykToRgba(i);
			if (r) return this._convertCmykToRgb(i);
		}
		return i;
	}
};
async function Ue(e = {}) {
	var t, n = e, r = !0, i = "./this.program", a = (e, t) => {
		throw t;
	}, o = import.meta.url;
	if (r) try {
		new URL(".", o).href;
	} catch {}
	var s = console.log.bind(console), c = console.error.bind(console), l = !1, u, d, f, p = !1;
	function m() {
		var e = X.buffer;
		T = new Int8Array(e), S = new Int16Array(e), A = new Uint8Array(e), O = new Uint16Array(e), C = new Int32Array(e), k = new Uint32Array(e), E = new Float32Array(e), D = new Float64Array(e), w = new BigInt64Array(e), ee = new BigUint64Array(e);
	}
	function h() {
		if (n.preRun) for (typeof n.preRun == "function" && (n.preRun = [n.preRun]); n.preRun.length;) F(n.preRun.shift());
		j(P);
	}
	function g() {
		p = !0, Q.s();
	}
	function _() {
		if (n.postRun) for (typeof n.postRun == "function" && (n.postRun = [n.postRun]); n.postRun.length;) N(n.postRun.shift());
		j(M);
	}
	function v(e) {
		n.onAbort?.(e), e = `Aborted(${e})`, c(e), l = !0, e += ". Build with -sASSERTIONS for more info.";
		var t = new WebAssembly.RuntimeError(e);
		throw f?.(t), t;
	}
	function y() {
		return { a: Ne };
	}
	async function b() {
		function e(e, t) {
			return Q = e.exports, Z(Q), m(), Q;
		}
		var t = y();
		return new Promise((r, i) => {
			n.instantiateWasm(t, (t, n) => {
				r(e(t, n));
			});
		});
	}
	class x {
		name = "ExitStatus";
		constructor(e) {
			this.message = `Program terminated with exit(${e})`, this.status = e;
		}
	}
	var S, C, w, T, E, D, O, k, ee, A, j = (e) => {
		for (; e.length > 0;) e.shift()(n);
	}, M = [], N = (e) => M.push(e), P = [], F = (e) => P.push(e), I = !0, L = () => v(""), R = 0, z = () => {
		I = !1, R = 0;
	}, B = {}, V = (e) => {
		if (e instanceof x || e == "unwind") return u;
		a(1, e);
	}, H = () => I || R > 0, te = (e) => {
		u = e, H() || (n.onExit?.(e), l = !0), a(e, new x(e));
	}, ne = (e, t) => {
		u = e, te(e);
	}, U = () => {
		if (!H()) try {
			ne(u);
		} catch (e) {
			V(e);
		}
	}, re = (e) => {
		if (!l) try {
			return e();
		} catch (e) {
			V(e);
		} finally {
			U();
		}
	}, W = () => performance.now(), G = (e, t) => (B[e] && (clearTimeout(B[e].id), delete B[e]), t && (B[e] = {
		id: setTimeout(() => {
			delete B[e], re(() => Me(e, W()));
		}, t),
		timeout_ms: t
	}), 0);
	function ie(e, t) {
		e >>= 2;
		let r = n.imageData = new Uint8ClampedArray(t), i = C.subarray(e, e + t);
		r.set(i);
	}
	function ae(e, t, r, i) {
		e >>= 2, t >>= 2, r >>= 2;
		let a = n.imageData = new Uint8ClampedArray(i * 3), o = C.subarray(e, e + i), s = C.subarray(t, t + i), c = C.subarray(r, r + i);
		for (let e = 0; e < i; e++) a[3 * e] = o[e], a[3 * e + 1] = s[e], a[3 * e + 2] = c[e];
	}
	function oe(e, t, r, i, a) {
		e >>= 2, t >>= 2, r >>= 2, i >>= 2;
		let o = n.imageData = new Uint8ClampedArray(a * 4), s = C.subarray(e, e + a), c = C.subarray(t, t + a), l = C.subarray(r, r + a), u = C.subarray(i, i + a);
		for (let e = 0; e < a; e++) o[4 * e] = s[e], o[4 * e + 1] = c[e], o[4 * e + 2] = l[e], o[4 * e + 3] = u[e];
	}
	var K = () => 2147483648, se = (e, t) => Math.ceil(e / t) * t, ce = (e) => {
		var t = (e - X.buffer.byteLength + 65535) / 65536 | 0;
		try {
			return X.grow(t), m(), 1;
		} catch {}
	}, le = (e) => {
		var t = A.length;
		e >>>= 0;
		var n = K();
		if (e > n) return !1;
		for (var r = 1; r <= 4; r *= 2) {
			var i = t * (1 + .2 / r);
			if (i = Math.min(i, e + 100663296), ce(Math.min(n, se(Math.max(e, i), 65536)))) return !0;
		}
		return !1;
	}, ue = {}, de = () => i || "./this.program", q = () => {
		if (!q.strings) {
			var e = {
				USER: "web_user",
				LOGNAME: "web_user",
				PATH: "/",
				PWD: "/",
				HOME: "/home/web_user",
				LANG: (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8",
				_: de()
			};
			for (var t in ue) ue[t] === void 0 ? delete e[t] : e[t] = ue[t];
			var n = [];
			for (var t in e) n.push(`${t}=${e[t]}`);
			q.strings = n;
		}
		return q.strings;
	}, fe = (e, t, n, r) => {
		if (!(r > 0)) return 0;
		for (var i = n, a = n + r - 1, o = 0; o < e.length; ++o) {
			var s = e.codePointAt(o);
			if (s <= 127) {
				if (n >= a) break;
				t[n++] = s;
			} else if (s <= 2047) {
				if (n + 1 >= a) break;
				t[n++] = 192 | s >> 6, t[n++] = 128 | s & 63;
			} else if (s <= 65535) {
				if (n + 2 >= a) break;
				t[n++] = 224 | s >> 12, t[n++] = 128 | s >> 6 & 63, t[n++] = 128 | s & 63;
			} else {
				if (n + 3 >= a) break;
				t[n++] = 240 | s >> 18, t[n++] = 128 | s >> 12 & 63, t[n++] = 128 | s >> 6 & 63, t[n++] = 128 | s & 63, o++;
			}
		}
		return t[n] = 0, n - i;
	}, pe = (e, t, n) => fe(e, A, t, n), me = (e, t) => {
		var n = 0, r = 0;
		for (var i of q()) {
			var a = t + n;
			k[e + r >> 2] = a, n += pe(i, a, Infinity) + 1, r += 4;
		}
		return 0;
	}, he = (e) => {
		for (var t = 0, n = 0; n < e.length; ++n) {
			var r = e.charCodeAt(n);
			r <= 127 ? t++ : r <= 2047 ? t += 2 : r >= 55296 && r <= 57343 ? (t += 4, ++n) : t += 3;
		}
		return t;
	}, ge = (e, t) => {
		var n = q();
		k[e >> 2] = n.length;
		var r = 0;
		for (var i of n) r += he(i) + 1;
		return k[t >> 2] = r, 0;
	}, _e = 9007199254740992, J = -9007199254740992, ve = (e) => e < J || e > _e ? NaN : Number(e);
	function ye(e, t, n, r) {
		return t = ve(t), 70;
	}
	var be = [
		null,
		[],
		[]
	], xe = globalThis.TextDecoder && new TextDecoder(), Se = (e, t, n, r) => {
		var i = t + n;
		if (r) return i;
		for (; e[t] && !(t >= i);) ++t;
		return t;
	}, Ce = (e, t = 0, n, r) => {
		var i = Se(e, t, n, r);
		if (i - t > 16 && e.buffer && xe) return xe.decode(e.subarray(t, i));
		for (var a = ""; t < i;) {
			var o = e[t++];
			if (!(o & 128)) {
				a += String.fromCharCode(o);
				continue;
			}
			var s = e[t++] & 63;
			if ((o & 224) == 192) {
				a += String.fromCharCode((o & 31) << 6 | s);
				continue;
			}
			var c = e[t++] & 63;
			if (o = (o & 240) == 224 ? (o & 15) << 12 | s << 6 | c : (o & 7) << 18 | s << 12 | c << 6 | e[t++] & 63, o < 65536) a += String.fromCharCode(o);
			else {
				var l = o - 65536;
				a += String.fromCharCode(55296 | l >> 10, 56320 | l & 1023);
			}
		}
		return a;
	}, we = (e, t) => {
		var n = be[e];
		t === 0 || t === 10 ? ((e === 1 ? s : c)(Ce(n)), n.length = 0) : n.push(t);
	}, Y = (e, t, n) => e ? Ce(A, e, t, n) : "", Te = (e, t, n, r) => {
		for (var i = 0, a = 0; a < n; a++) {
			var o = k[t >> 2], s = k[t + 4 >> 2];
			t += 8;
			for (var c = 0; c < s; c++) we(e, A[o + c]);
			i += s;
		}
		return k[r >> 2] = i, 0;
	};
	function Ee(e, t) {
		e >>= 2;
		let r = n.imageData = new Uint8ClampedArray(t * 4), i = C.subarray(e, e + t);
		for (let e = 0; e < t; e++) r[4 * e] = r[4 * e + 1] = r[4 * e + 2] = i[e], r[4 * e + 3] = 255;
	}
	function De(e, t, r) {
		e >>= 2, t >>= 2;
		let i = n.imageData = new Uint8ClampedArray(r * 4), a = C.subarray(e, e + r), o = C.subarray(t, t + r);
		for (let e = 0; e < r; e++) i[4 * e] = i[4 * e + 1] = i[4 * e + 2] = a[e], i[4 * e + 3] = o[e];
	}
	function Oe(e) {
		let t = Y(e);
		(n.warn || console.warn)(`OpenJPEG: ${t}`);
	}
	function ke(e, t, r, i) {
		e >>= 2, t >>= 2, r >>= 2;
		let a = n.imageData = new Uint8ClampedArray(i * 4), o = C.subarray(e, e + i), s = C.subarray(t, t + i), c = C.subarray(r, r + i);
		for (let e = 0; e < i; e++) a[4 * e] = o[e], a[4 * e + 1] = s[e], a[4 * e + 2] = c[e], a[4 * e + 3] = 255;
	}
	function Ae(e) {
		let t = Y(e);
		n.errorMessages ? n.errorMessages += "\n" + t : n.errorMessages = t;
	}
	var je = (e, t) => {
		T.set(e, t);
	};
	if (n.noExitRuntime && (I = n.noExitRuntime), n.print && (s = n.print), n.printErr && (c = n.printErr), n.wasmBinary && n.wasmBinary, n.arguments && n.arguments, n.thisProgram && (i = n.thisProgram), n.preInit) for (typeof n.preInit == "function" && (n.preInit = [n.preInit]); n.preInit.length > 0;) n.preInit.shift()();
	n.writeArrayToMemory = je;
	var Me, X;
	function Z(e) {
		n._malloc = e.t, n._free = e.u, n._jp2_decode = e.v, Me = e.w, X = e.r, e.__indirect_function_table;
	}
	var Ne = {
		m: L,
		l: z,
		i: G,
		f: ie,
		e: ae,
		d: oe,
		j: le,
		o: me,
		p: ge,
		n: ye,
		b: Te,
		q: Ee,
		h: De,
		c: Oe,
		k: te,
		g: ke,
		a: Ae
	};
	function Pe() {
		h();
		function e() {
			n.calledRun = !0, !l && (g(), d?.(n), n.onRuntimeInitialized?.(), _());
		}
		n.setStatus ? (n.setStatus("Running..."), setTimeout(() => {
			setTimeout(() => n.setStatus(""), 1), e();
		}, 1)) : e();
	}
	var Q = await b();
	return Pe(), t = p ? n : new Promise((e, t) => {
		d = e, f = t;
	}), t;
}
var We = Ue, Ge = class e extends S {
	constructor(e, t, n, r) {
		super(), this.bytes = e instanceof Uint8Array ? e : new Uint8Array(e), this.start = t || 0, this.pos = this.start, this.end = t + n || this.bytes.length, this.dict = r;
	}
	get length() {
		return this.end - this.start;
	}
	get isEmpty() {
		return this.length === 0;
	}
	getByte() {
		return this.pos >= this.end ? -1 : this.bytes[this.pos++];
	}
	getBytes(e) {
		let t = this.pos, n = e ? Math.min(t + e, this.end) : this.end;
		return this.pos = n, this.bytes.subarray(t, n);
	}
	getByteRange(e, t) {
		return e < 0 && (e = 0), t > this.end && (t = this.end), this.bytes.subarray(e, t);
	}
	reset() {
		this.pos = this.start;
	}
	moveStart() {
		this.start = this.pos;
	}
	makeSubStream(t, n, r = null) {
		return new e(this.bytes.buffer, t, n, r);
	}
	clone() {
		return new e(this.bytes.buffer, this.start, this.length, this.dict?.clone());
	}
}, $ = class extends c {
	constructor(e) {
		super(e, "JpxError");
	}
}, Ke = class e extends T {
	_filename = "openjpeg.wasm";
	_noWasmFilename = "openjpeg_nowasm_fallback.js";
	static get instance() {
		return s(this, "instance", new e(!0));
	}
	async decode(e, { numComponents: t = 4, isIndexedColormap: n = !1, smaskInData: r = !1, reducePower: i = 0 } = {}) {
		let a = await this._getModule(We);
		if (!a) throw new $("OpenJPEG failed to initialize");
		let o;
		try {
			let s = e.length;
			if (o = a._malloc(s), a.writeArrayToMemory(e, o), a._jp2_decode(o, s, t > 0 ? t : 0, !!n, !!r, i)) {
				let { errorMessages: e } = a;
				throw e ? (delete a.errorMessages, new $(e)) : new $("Unknown error");
			}
			let { imageData: c } = a;
			return a.imageData = null, c;
		} finally {
			o && a._free(o);
		}
	}
	static parseImageProperties(e) {
		if (e instanceof ArrayBuffer || ArrayBuffer.isView(e)) e = new Ge(e);
		else throw new $("Invalid data format, must be a TypedArray.");
		let t = e.getByte();
		for (; t >= 0;) {
			let n = t;
			if (t = e.getByte(), (n << 8 | t) == 65361) {
				e.skip(4);
				let t = e.getInt32() >>> 0, n = e.getInt32() >>> 0, r = e.getInt32() >>> 0, i = e.getInt32() >>> 0;
				e.skip(16);
				let a = e.getUint16();
				return {
					width: t - r,
					height: n - i,
					bitsPerComponent: 8,
					componentsCount: a
				};
			}
		}
		throw new $("No size marker found in JPX stream");
	}
};
globalThis.pdfjsImageDecoders = {
	getVerbosityLevel: r,
	Jbig2Error: E,
	Jbig2Image: D,
	JpegError: Y,
	JpegImage: He,
	JpxError: $,
	JpxImage: Ke,
	setVerbosityLevel: n,
	VerbosityLevel: e
};
//#endregion
export { E as Jbig2Error, D as Jbig2Image, Y as JpegError, He as JpegImage, $ as JpxError, Ke as JpxImage, e as VerbosityLevel, r as getVerbosityLevel, n as setVerbosityLevel };
