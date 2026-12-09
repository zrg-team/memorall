//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
	function n(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}
	e.assign = function(e) {
		for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
			var r = t.shift();
			if (r) {
				if (typeof r != "object") throw TypeError(r + "must be non-object");
				for (var i in r) n(r, i) && (e[i] = r[i]);
			}
		}
		return e;
	}, e.shrinkBuf = function(e, t) {
		return e.length === t ? e : e.subarray ? e.subarray(0, t) : (e.length = t, e);
	};
	var r = {
		arraySet: function(e, t, n, r, i) {
			if (t.subarray && e.subarray) {
				e.set(t.subarray(n, n + r), i);
				return;
			}
			for (var a = 0; a < r; a++) e[i + a] = t[n + a];
		},
		flattenChunks: function(e) {
			var t, n, r = 0, i, a, o;
			for (t = 0, n = e.length; t < n; t++) r += e[t].length;
			for (o = new Uint8Array(r), i = 0, t = 0, n = e.length; t < n; t++) a = e[t], o.set(a, i), i += a.length;
			return o;
		}
	}, i = {
		arraySet: function(e, t, n, r, i) {
			for (var a = 0; a < r; a++) e[i + a] = t[n + a];
		},
		flattenChunks: function(e) {
			return [].concat.apply([], e);
		}
	};
	e.setTyped = function(t) {
		t ? (e.Buf8 = Uint8Array, e.Buf16 = Uint16Array, e.Buf32 = Int32Array, e.assign(e, r)) : (e.Buf8 = Array, e.Buf16 = Array, e.Buf32 = Array, e.assign(e, i));
	}, e.setTyped(t);
})), u = /* @__PURE__ */ o(((e) => {
	var t = l(), n = 4, r = 0, i = 1, a = 2;
	function o(e) {
		for (var t = e.length; --t >= 0;) e[t] = 0;
	}
	var s = 0, c = 1, u = 2, d = 3, f = 258, p = 29, m = 256, h = m + 1 + p, g = 30, _ = 19, v = 2 * h + 1, y = 15, b = 16, x = 7, S = 256, C = 16, w = 17, T = 18, E = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		1,
		1,
		1,
		1,
		2,
		2,
		2,
		2,
		3,
		3,
		3,
		3,
		4,
		4,
		4,
		4,
		5,
		5,
		5,
		5,
		0
	], D = [
		0,
		0,
		0,
		0,
		1,
		1,
		2,
		2,
		3,
		3,
		4,
		4,
		5,
		5,
		6,
		6,
		7,
		7,
		8,
		8,
		9,
		9,
		10,
		10,
		11,
		11,
		12,
		12,
		13,
		13
	], ee = [
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		0,
		2,
		3,
		7
	], O = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	], te = 512, k = Array((h + 2) * 2);
	o(k);
	var ne = Array(g * 2);
	o(ne);
	var re = Array(te);
	o(re);
	var ie = Array(f - d + 1);
	o(ie);
	var ae = Array(p);
	o(ae);
	var A = Array(g);
	o(A);
	function j(e, t, n, r, i) {
		this.static_tree = e, this.extra_bits = t, this.extra_base = n, this.elems = r, this.max_length = i, this.has_stree = e && e.length;
	}
	var M, N, oe;
	function se(e, t) {
		this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
	}
	function ce(e) {
		return e < 256 ? re[e] : re[256 + (e >>> 7)];
	}
	function P(e, t) {
		e.pending_buf[e.pending++] = t & 255, e.pending_buf[e.pending++] = t >>> 8 & 255;
	}
	function F(e, t, n) {
		e.bi_valid > b - n ? (e.bi_buf |= t << e.bi_valid & 65535, P(e, e.bi_buf), e.bi_buf = t >> b - e.bi_valid, e.bi_valid += n - b) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += n);
	}
	function I(e, t, n) {
		F(e, n[t * 2], n[t * 2 + 1]);
	}
	function le(e, t) {
		var n = 0;
		do
			n |= e & 1, e >>>= 1, n <<= 1;
		while (--t > 0);
		return n >>> 1;
	}
	function ue(e) {
		e.bi_valid === 16 ? (P(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = e.bi_buf & 255, e.bi_buf >>= 8, e.bi_valid -= 8);
	}
	function L(e, t) {
		var n = t.dyn_tree, r = t.max_code, i = t.stat_desc.static_tree, a = t.stat_desc.has_stree, o = t.stat_desc.extra_bits, s = t.stat_desc.extra_base, c = t.stat_desc.max_length, l, u, d, f, p, m, h = 0;
		for (f = 0; f <= y; f++) e.bl_count[f] = 0;
		for (n[e.heap[e.heap_max] * 2 + 1] = 0, l = e.heap_max + 1; l < v; l++) u = e.heap[l], f = n[n[u * 2 + 1] * 2 + 1] + 1, f > c && (f = c, h++), n[u * 2 + 1] = f, !(u > r) && (e.bl_count[f]++, p = 0, u >= s && (p = o[u - s]), m = n[u * 2], e.opt_len += m * (f + p), a && (e.static_len += m * (i[u * 2 + 1] + p)));
		if (h !== 0) {
			do {
				for (f = c - 1; e.bl_count[f] === 0;) f--;
				e.bl_count[f]--, e.bl_count[f + 1] += 2, e.bl_count[c]--, h -= 2;
			} while (h > 0);
			for (f = c; f !== 0; f--) for (u = e.bl_count[f]; u !== 0;) d = e.heap[--l], !(d > r) && (n[d * 2 + 1] !== f && (e.opt_len += (f - n[d * 2 + 1]) * n[d * 2], n[d * 2 + 1] = f), u--);
		}
	}
	function de(e, t, n) {
		for (var r = Array(y + 1), i = 0, a = 1, o; a <= y; a++) r[a] = i = i + n[a - 1] << 1;
		for (o = 0; o <= t; o++) {
			var s = e[o * 2 + 1];
			s !== 0 && (e[o * 2] = le(r[s]++, s));
		}
	}
	function fe() {
		var e, t, n, r, i, a = Array(y + 1);
		for (n = 0, r = 0; r < p - 1; r++) for (ae[r] = n, e = 0; e < 1 << E[r]; e++) ie[n++] = r;
		for (ie[n - 1] = r, i = 0, r = 0; r < 16; r++) for (A[r] = i, e = 0; e < 1 << D[r]; e++) re[i++] = r;
		for (i >>= 7; r < g; r++) for (A[r] = i << 7, e = 0; e < 1 << D[r] - 7; e++) re[256 + i++] = r;
		for (t = 0; t <= y; t++) a[t] = 0;
		for (e = 0; e <= 143;) k[e * 2 + 1] = 8, e++, a[8]++;
		for (; e <= 255;) k[e * 2 + 1] = 9, e++, a[9]++;
		for (; e <= 279;) k[e * 2 + 1] = 7, e++, a[7]++;
		for (; e <= 287;) k[e * 2 + 1] = 8, e++, a[8]++;
		for (de(k, h + 1, a), e = 0; e < g; e++) ne[e * 2 + 1] = 5, ne[e * 2] = le(e, 5);
		M = new j(k, E, m + 1, h, y), N = new j(ne, D, 0, g, y), oe = new j([], ee, 0, _, x);
	}
	function pe(e) {
		for (var t = 0; t < h; t++) e.dyn_ltree[t * 2] = 0;
		for (t = 0; t < g; t++) e.dyn_dtree[t * 2] = 0;
		for (t = 0; t < _; t++) e.bl_tree[t * 2] = 0;
		e.dyn_ltree[S * 2] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
	}
	function me(e) {
		e.bi_valid > 8 ? P(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
	}
	function he(e, n, r, i) {
		me(e), i && (P(e, r), P(e, ~r)), t.arraySet(e.pending_buf, e.window, n, r, e.pending), e.pending += r;
	}
	function R(e, t, n, r) {
		var i = t * 2, a = n * 2;
		return e[i] < e[a] || e[i] === e[a] && r[t] <= r[n];
	}
	function z(e, t, n) {
		for (var r = e.heap[n], i = n << 1; i <= e.heap_len && (i < e.heap_len && R(t, e.heap[i + 1], e.heap[i], e.depth) && i++, !R(t, r, e.heap[i], e.depth));) e.heap[n] = e.heap[i], n = i, i <<= 1;
		e.heap[n] = r;
	}
	function ge(e, t, n) {
		var r, i, a = 0, o, s;
		if (e.last_lit !== 0) do
			r = e.pending_buf[e.d_buf + a * 2] << 8 | e.pending_buf[e.d_buf + a * 2 + 1], i = e.pending_buf[e.l_buf + a], a++, r === 0 ? I(e, i, t) : (o = ie[i], I(e, o + m + 1, t), s = E[o], s !== 0 && (i -= ae[o], F(e, i, s)), r--, o = ce(r), I(e, o, n), s = D[o], s !== 0 && (r -= A[o], F(e, r, s)));
		while (a < e.last_lit);
		I(e, S, t);
	}
	function B(e, t) {
		var n = t.dyn_tree, r = t.stat_desc.static_tree, i = t.stat_desc.has_stree, a = t.stat_desc.elems, o, s, c = -1, l;
		for (e.heap_len = 0, e.heap_max = v, o = 0; o < a; o++) n[o * 2] === 0 ? n[o * 2 + 1] = 0 : (e.heap[++e.heap_len] = c = o, e.depth[o] = 0);
		for (; e.heap_len < 2;) l = e.heap[++e.heap_len] = c < 2 ? ++c : 0, n[l * 2] = 1, e.depth[l] = 0, e.opt_len--, i && (e.static_len -= r[l * 2 + 1]);
		for (t.max_code = c, o = e.heap_len >> 1; o >= 1; o--) z(e, n, o);
		l = a;
		do
			o = e.heap[1], e.heap[1] = e.heap[e.heap_len--], z(e, n, 1), s = e.heap[1], e.heap[--e.heap_max] = o, e.heap[--e.heap_max] = s, n[l * 2] = n[o * 2] + n[s * 2], e.depth[l] = (e.depth[o] >= e.depth[s] ? e.depth[o] : e.depth[s]) + 1, n[o * 2 + 1] = n[s * 2 + 1] = l, e.heap[1] = l++, z(e, n, 1);
		while (e.heap_len >= 2);
		e.heap[--e.heap_max] = e.heap[1], L(e, t), de(n, c, e.bl_count);
	}
	function V(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), t[(n + 1) * 2 + 1] = 65535, r = 0; r <= n; r++) a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o) && (s < l ? e.bl_tree[a * 2] += s : a === 0 ? s <= 10 ? e.bl_tree[w * 2]++ : e.bl_tree[T * 2]++ : (a !== i && e.bl_tree[a * 2]++, e.bl_tree[C * 2]++), s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4));
	}
	function H(e, t, n) {
		var r, i = -1, a, o = t[1], s = 0, c = 7, l = 4;
		for (o === 0 && (c = 138, l = 3), r = 0; r <= n; r++) if (a = o, o = t[(r + 1) * 2 + 1], !(++s < c && a === o)) {
			if (s < l) do
				I(e, a, e.bl_tree);
			while (--s !== 0);
			else a === 0 ? s <= 10 ? (I(e, w, e.bl_tree), F(e, s - 3, 3)) : (I(e, T, e.bl_tree), F(e, s - 11, 7)) : (a !== i && (I(e, a, e.bl_tree), s--), I(e, C, e.bl_tree), F(e, s - 3, 2));
			s = 0, i = a, o === 0 ? (c = 138, l = 3) : a === o ? (c = 6, l = 3) : (c = 7, l = 4);
		}
	}
	function _e(e) {
		var t;
		for (V(e, e.dyn_ltree, e.l_desc.max_code), V(e, e.dyn_dtree, e.d_desc.max_code), B(e, e.bl_desc), t = _ - 1; t >= 3 && e.bl_tree[O[t] * 2 + 1] === 0; t--);
		return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
	}
	function U(e, t, n, r) {
		var i;
		for (F(e, t - 257, 5), F(e, n - 1, 5), F(e, r - 4, 4), i = 0; i < r; i++) F(e, e.bl_tree[O[i] * 2 + 1], 3);
		H(e, e.dyn_ltree, t - 1), H(e, e.dyn_dtree, n - 1);
	}
	function W(e) {
		for (var t = 4093624447, n = 0; n <= 31; n++, t >>>= 1) if (t & 1 && e.dyn_ltree[n * 2] !== 0) return r;
		if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0) return i;
		for (n = 32; n < m; n++) if (e.dyn_ltree[n * 2] !== 0) return i;
		return r;
	}
	var ve = !1;
	function G(e) {
		ve ||= (fe(), !0), e.l_desc = new se(e.dyn_ltree, M), e.d_desc = new se(e.dyn_dtree, N), e.bl_desc = new se(e.bl_tree, oe), e.bi_buf = 0, e.bi_valid = 0, pe(e);
	}
	function K(e, t, n, r) {
		F(e, (s << 1) + +!!r, 3), he(e, t, n, !0);
	}
	function ye(e) {
		F(e, c << 1, 3), I(e, S, k), ue(e);
	}
	function be(e, t, r, i) {
		var o, s, l = 0;
		e.level > 0 ? (e.strm.data_type === a && (e.strm.data_type = W(e)), B(e, e.l_desc), B(e, e.d_desc), l = _e(e), o = e.opt_len + 3 + 7 >>> 3, s = e.static_len + 3 + 7 >>> 3, s <= o && (o = s)) : o = s = r + 5, r + 4 <= o && t !== -1 ? K(e, t, r, i) : e.strategy === n || s === o ? (F(e, (c << 1) + +!!i, 3), ge(e, k, ne)) : (F(e, (u << 1) + +!!i, 3), U(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, l + 1), ge(e, e.dyn_ltree, e.dyn_dtree)), pe(e), i && me(e);
	}
	function q(e, t, n) {
		return e.pending_buf[e.d_buf + e.last_lit * 2] = t >>> 8 & 255, e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = t & 255, e.pending_buf[e.l_buf + e.last_lit] = n & 255, e.last_lit++, t === 0 ? e.dyn_ltree[n * 2]++ : (e.matches++, t--, e.dyn_ltree[(ie[n] + m + 1) * 2]++, e.dyn_dtree[ce(t) * 2]++), e.last_lit === e.lit_bufsize - 1;
	}
	e._tr_init = G, e._tr_stored_block = K, e._tr_flush_block = be, e._tr_tally = q, e._tr_align = ye;
})), d = /* @__PURE__ */ o(((e, t) => {
	function n(e, t, n, r) {
		for (var i = e & 65535 | 0, a = e >>> 16 & 65535 | 0, o = 0; n !== 0;) {
			o = n > 2e3 ? 2e3 : n, n -= o;
			do
				i = i + t[r++] | 0, a = a + i | 0;
			while (--o);
			i %= 65521, a %= 65521;
		}
		return i | a << 16 | 0;
	}
	t.exports = n;
})), f = /* @__PURE__ */ o(((e, t) => {
	function n() {
		for (var e, t = [], n = 0; n < 256; n++) {
			e = n;
			for (var r = 0; r < 8; r++) e = e & 1 ? 3988292384 ^ e >>> 1 : e >>> 1;
			t[n] = e;
		}
		return t;
	}
	var r = n();
	function i(e, t, n, i) {
		var a = r, o = i + n;
		e ^= -1;
		for (var s = i; s < o; s++) e = e >>> 8 ^ a[(e ^ t[s]) & 255];
		return e ^ -1;
	}
	t.exports = i;
})), p = /* @__PURE__ */ o(((e, t) => {
	t.exports = {
		2: "need dictionary",
		1: "stream end",
		0: "",
		"-1": "file error",
		"-2": "stream error",
		"-3": "data error",
		"-4": "insufficient memory",
		"-5": "buffer error",
		"-6": "incompatible version"
	};
})), m = /* @__PURE__ */ o(((e) => {
	var t = l(), n = u(), r = d(), i = f(), a = p(), o = 0, s = 1, c = 3, m = 4, h = 5, g = 0, _ = 1, v = -2, y = -3, b = -5, x = -1, S = 1, C = 2, w = 3, T = 4, E = 0, D = 2, ee = 8, O = 9, te = 15, k = 8, ne = 286, re = 30, ie = 19, ae = 2 * ne + 1, A = 15, j = 3, M = 258, N = M + j + 1, oe = 32, se = 42, ce = 69, P = 73, F = 91, I = 103, le = 113, ue = 666, L = 1, de = 2, fe = 3, pe = 4, me = 3;
	function he(e, t) {
		return e.msg = a[t], t;
	}
	function R(e) {
		return (e << 1) - (e > 4 ? 9 : 0);
	}
	function z(e) {
		for (var t = e.length; --t >= 0;) e[t] = 0;
	}
	function ge(e) {
		var n = e.state, r = n.pending;
		r > e.avail_out && (r = e.avail_out), r !== 0 && (t.arraySet(e.output, n.pending_buf, n.pending_out, r, e.next_out), e.next_out += r, n.pending_out += r, e.total_out += r, e.avail_out -= r, n.pending -= r, n.pending === 0 && (n.pending_out = 0));
	}
	function B(e, t) {
		n._tr_flush_block(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, ge(e.strm);
	}
	function V(e, t) {
		e.pending_buf[e.pending++] = t;
	}
	function H(e, t) {
		e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = t & 255;
	}
	function _e(e, n, a, o) {
		var s = e.avail_in;
		return s > o && (s = o), s === 0 ? 0 : (e.avail_in -= s, t.arraySet(n, e.input, e.next_in, s, a), e.state.wrap === 1 ? e.adler = r(e.adler, n, s, a) : e.state.wrap === 2 && (e.adler = i(e.adler, n, s, a)), e.next_in += s, e.total_in += s, s);
	}
	function U(e, t) {
		var n = e.max_chain_length, r = e.strstart, i, a, o = e.prev_length, s = e.nice_match, c = e.strstart > e.w_size - N ? e.strstart - (e.w_size - N) : 0, l = e.window, u = e.w_mask, d = e.prev, f = e.strstart + M, p = l[r + o - 1], m = l[r + o];
		e.prev_length >= e.good_match && (n >>= 2), s > e.lookahead && (s = e.lookahead);
		do
			if (i = t, l[i + o] === m && l[i + o - 1] === p && l[i] === l[r] && l[++i] === l[r + 1]) {
				r += 2, i++;
				do				;
while (l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && l[++r] === l[++i] && r < f);
				if (a = M - (f - r), r = f - M, a > o) {
					if (e.match_start = t, o = a, a >= s) break;
					p = l[r + o - 1], m = l[r + o];
				}
			}
		while ((t = d[t & u]) > c && --n !== 0);
		return o <= e.lookahead ? o : e.lookahead;
	}
	function W(e) {
		var n = e.w_size, r, i, a, o, s;
		do {
			if (o = e.window_size - e.lookahead - e.strstart, e.strstart >= n + (n - N)) {
				t.arraySet(e.window, e.window, n, n, 0), e.match_start -= n, e.strstart -= n, e.block_start -= n, i = e.hash_size, r = i;
				do
					a = e.head[--r], e.head[r] = a >= n ? a - n : 0;
				while (--i);
				i = n, r = i;
				do
					a = e.prev[--r], e.prev[r] = a >= n ? a - n : 0;
				while (--i);
				o += n;
			}
			if (e.strm.avail_in === 0) break;
			if (i = _e(e.strm, e.window, e.strstart + e.lookahead, o), e.lookahead += i, e.lookahead + e.insert >= j) for (s = e.strstart - e.insert, e.ins_h = e.window[s], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + j - 1]) & e.hash_mask, e.prev[s & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = s, s++, e.insert--, !(e.lookahead + e.insert < j)););
		} while (e.lookahead < N && e.strm.avail_in !== 0);
	}
	function ve(e, t) {
		var n = 65535;
		for (n > e.pending_buf_size - 5 && (n = e.pending_buf_size - 5);;) {
			if (e.lookahead <= 1) {
				if (W(e), e.lookahead === 0 && t === o) return L;
				if (e.lookahead === 0) break;
			}
			e.strstart += e.lookahead, e.lookahead = 0;
			var r = e.block_start + n;
			if ((e.strstart === 0 || e.strstart >= r) && (e.lookahead = e.strstart - r, e.strstart = r, B(e, !1), e.strm.avail_out === 0) || e.strstart - e.block_start >= e.w_size - N && (B(e, !1), e.strm.avail_out === 0)) return L;
		}
		return e.insert = 0, t === m ? (B(e, !0), e.strm.avail_out === 0 ? fe : pe) : (e.strstart > e.block_start && (B(e, !1), e.strm.avail_out), L);
	}
	function G(e, t) {
		for (var r, i;;) {
			if (e.lookahead < N) {
				if (W(e), e.lookahead < N && t === o) return L;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= j && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + j - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), r !== 0 && e.strstart - r <= e.w_size - N && (e.match_length = U(e, r)), e.match_length >= j) {
				if (i = n._tr_tally(e, e.strstart - e.match_start, e.match_length - j), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= j) {
					e.match_length--;
					do
						e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + j - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart;
					while (--e.match_length !== 0);
					e.strstart++;
				} else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
			} else i = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
			if (i && (B(e, !1), e.strm.avail_out === 0)) return L;
		}
		return e.insert = e.strstart < j - 1 ? e.strstart : j - 1, t === m ? (B(e, !0), e.strm.avail_out === 0 ? fe : pe) : e.last_lit && (B(e, !1), e.strm.avail_out === 0) ? L : de;
	}
	function K(e, t) {
		for (var r, i, a;;) {
			if (e.lookahead < N) {
				if (W(e), e.lookahead < N && t === o) return L;
				if (e.lookahead === 0) break;
			}
			if (r = 0, e.lookahead >= j && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + j - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = j - 1, r !== 0 && e.prev_length < e.max_lazy_match && e.strstart - r <= e.w_size - N && (e.match_length = U(e, r), e.match_length <= 5 && (e.strategy === S || e.match_length === j && e.strstart - e.match_start > 4096) && (e.match_length = j - 1)), e.prev_length >= j && e.match_length <= e.prev_length) {
				a = e.strstart + e.lookahead - j, i = n._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - j), e.lookahead -= e.prev_length - 1, e.prev_length -= 2;
				do
					++e.strstart <= a && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + j - 1]) & e.hash_mask, r = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart);
				while (--e.prev_length !== 0);
				if (e.match_available = 0, e.match_length = j - 1, e.strstart++, i && (B(e, !1), e.strm.avail_out === 0)) return L;
			} else if (e.match_available) {
				if (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), i && B(e, !1), e.strstart++, e.lookahead--, e.strm.avail_out === 0) return L;
			} else e.match_available = 1, e.strstart++, e.lookahead--;
		}
		return e.match_available &&= (i = n._tr_tally(e, 0, e.window[e.strstart - 1]), 0), e.insert = e.strstart < j - 1 ? e.strstart : j - 1, t === m ? (B(e, !0), e.strm.avail_out === 0 ? fe : pe) : e.last_lit && (B(e, !1), e.strm.avail_out === 0) ? L : de;
	}
	function ye(e, t) {
		for (var r, i, a, s, c = e.window;;) {
			if (e.lookahead <= M) {
				if (W(e), e.lookahead <= M && t === o) return L;
				if (e.lookahead === 0) break;
			}
			if (e.match_length = 0, e.lookahead >= j && e.strstart > 0 && (a = e.strstart - 1, i = c[a], i === c[++a] && i === c[++a] && i === c[++a])) {
				s = e.strstart + M;
				do				;
while (i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && i === c[++a] && a < s);
				e.match_length = M - (s - a), e.match_length > e.lookahead && (e.match_length = e.lookahead);
			}
			if (e.match_length >= j ? (r = n._tr_tally(e, 1, e.match_length - j), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), r && (B(e, !1), e.strm.avail_out === 0)) return L;
		}
		return e.insert = 0, t === m ? (B(e, !0), e.strm.avail_out === 0 ? fe : pe) : e.last_lit && (B(e, !1), e.strm.avail_out === 0) ? L : de;
	}
	function be(e, t) {
		for (var r;;) {
			if (e.lookahead === 0 && (W(e), e.lookahead === 0)) {
				if (t === o) return L;
				break;
			}
			if (e.match_length = 0, r = n._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, r && (B(e, !1), e.strm.avail_out === 0)) return L;
		}
		return e.insert = 0, t === m ? (B(e, !0), e.strm.avail_out === 0 ? fe : pe) : e.last_lit && (B(e, !1), e.strm.avail_out === 0) ? L : de;
	}
	function q(e, t, n, r, i) {
		this.good_length = e, this.max_lazy = t, this.nice_length = n, this.max_chain = r, this.func = i;
	}
	var J = [
		new q(0, 0, 0, 0, ve),
		new q(4, 4, 8, 4, G),
		new q(4, 5, 16, 8, G),
		new q(4, 6, 32, 32, G),
		new q(4, 4, 16, 16, K),
		new q(8, 16, 32, 32, K),
		new q(8, 16, 128, 128, K),
		new q(8, 32, 128, 256, K),
		new q(32, 128, 258, 1024, K),
		new q(32, 258, 258, 4096, K)
	];
	function xe(e) {
		e.window_size = 2 * e.w_size, z(e.head), e.max_lazy_match = J[e.level].max_lazy, e.good_match = J[e.level].good_length, e.nice_match = J[e.level].nice_length, e.max_chain_length = J[e.level].max_chain, e.strstart = 0, e.block_start = 0, e.lookahead = 0, e.insert = 0, e.match_length = e.prev_length = j - 1, e.match_available = 0, e.ins_h = 0;
	}
	function Se() {
		this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = ee, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new t.Buf16(ae * 2), this.dyn_dtree = new t.Buf16((2 * re + 1) * 2), this.bl_tree = new t.Buf16((2 * ie + 1) * 2), z(this.dyn_ltree), z(this.dyn_dtree), z(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new t.Buf16(A + 1), this.heap = new t.Buf16(2 * ne + 1), z(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new t.Buf16(2 * ne + 1), z(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
	}
	function Y(e) {
		var t;
		return !e || !e.state ? he(e, v) : (e.total_in = e.total_out = 0, e.data_type = D, t = e.state, t.pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? se : le, e.adler = t.wrap === 2 ? 0 : 1, t.last_flush = o, n._tr_init(t), g);
	}
	function X(e) {
		var t = Y(e);
		return t === g && xe(e.state), t;
	}
	function Z(e, t) {
		return !e || !e.state || e.state.wrap !== 2 ? v : (e.state.gzhead = t, g);
	}
	function Ce(e, n, r, i, a, o) {
		if (!e) return v;
		var s = 1;
		if (n === x && (n = 6), i < 0 ? (s = 0, i = -i) : i > 15 && (s = 2, i -= 16), a < 1 || a > O || r !== ee || i < 8 || i > 15 || n < 0 || n > 9 || o < 0 || o > T) return he(e, v);
		i === 8 && (i = 9);
		var c = new Se();
		return e.state = c, c.strm = e, c.wrap = s, c.gzhead = null, c.w_bits = i, c.w_size = 1 << c.w_bits, c.w_mask = c.w_size - 1, c.hash_bits = a + 7, c.hash_size = 1 << c.hash_bits, c.hash_mask = c.hash_size - 1, c.hash_shift = ~~((c.hash_bits + j - 1) / j), c.window = new t.Buf8(c.w_size * 2), c.head = new t.Buf16(c.hash_size), c.prev = new t.Buf16(c.w_size), c.lit_bufsize = 1 << a + 6, c.pending_buf_size = c.lit_bufsize * 4, c.pending_buf = new t.Buf8(c.pending_buf_size), c.d_buf = 1 * c.lit_bufsize, c.l_buf = 3 * c.lit_bufsize, c.level = n, c.strategy = o, c.method = r, X(e);
	}
	function we(e, t) {
		return Ce(e, t, ee, te, k, E);
	}
	function Q(e, t) {
		var r, a, l, u;
		if (!e || !e.state || t > h || t < 0) return e ? he(e, v) : v;
		if (a = e.state, !e.output || !e.input && e.avail_in !== 0 || a.status === ue && t !== m) return he(e, e.avail_out === 0 ? b : v);
		if (a.strm = e, r = a.last_flush, a.last_flush = t, a.status === se) {
			if (a.wrap === 2) e.adler = 0, V(a, 31), V(a, 139), V(a, 8), a.gzhead ? (V(a, +!!a.gzhead.text + (a.gzhead.hcrc ? 2 : 0) + (a.gzhead.extra ? 4 : 0) + (a.gzhead.name ? 8 : 0) + (a.gzhead.comment ? 16 : 0)), V(a, a.gzhead.time & 255), V(a, a.gzhead.time >> 8 & 255), V(a, a.gzhead.time >> 16 & 255), V(a, a.gzhead.time >> 24 & 255), V(a, a.level === 9 ? 2 : a.strategy >= C || a.level < 2 ? 4 : 0), V(a, a.gzhead.os & 255), a.gzhead.extra && a.gzhead.extra.length && (V(a, a.gzhead.extra.length & 255), V(a, a.gzhead.extra.length >> 8 & 255)), a.gzhead.hcrc && (e.adler = i(e.adler, a.pending_buf, a.pending, 0)), a.gzindex = 0, a.status = ce) : (V(a, 0), V(a, 0), V(a, 0), V(a, 0), V(a, 0), V(a, a.level === 9 ? 2 : a.strategy >= C || a.level < 2 ? 4 : 0), V(a, me), a.status = le);
			else {
				var d = ee + (a.w_bits - 8 << 4) << 8, f = -1;
				f = a.strategy >= C || a.level < 2 ? 0 : a.level < 6 ? 1 : a.level === 6 ? 2 : 3, d |= f << 6, a.strstart !== 0 && (d |= oe), d += 31 - d % 31, a.status = le, H(a, d), a.strstart !== 0 && (H(a, e.adler >>> 16), H(a, e.adler & 65535)), e.adler = 1;
			}
		}
		if (a.status === ce) {
			if (a.gzhead.extra) {
				for (l = a.pending; a.gzindex < (a.gzhead.extra.length & 65535) && !(a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > l && (e.adler = i(e.adler, a.pending_buf, a.pending - l, l)), ge(e), l = a.pending, a.pending === a.pending_buf_size));) V(a, a.gzhead.extra[a.gzindex] & 255), a.gzindex++;
				a.gzhead.hcrc && a.pending > l && (e.adler = i(e.adler, a.pending_buf, a.pending - l, l)), a.gzindex === a.gzhead.extra.length && (a.gzindex = 0, a.status = P);
			} else a.status = P;
		}
		if (a.status === P) {
			if (a.gzhead.name) {
				l = a.pending;
				do {
					if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > l && (e.adler = i(e.adler, a.pending_buf, a.pending - l, l)), ge(e), l = a.pending, a.pending === a.pending_buf_size)) {
						u = 1;
						break;
					}
					u = a.gzindex < a.gzhead.name.length ? a.gzhead.name.charCodeAt(a.gzindex++) & 255 : 0, V(a, u);
				} while (u !== 0);
				a.gzhead.hcrc && a.pending > l && (e.adler = i(e.adler, a.pending_buf, a.pending - l, l)), u === 0 && (a.gzindex = 0, a.status = F);
			} else a.status = F;
		}
		if (a.status === F) {
			if (a.gzhead.comment) {
				l = a.pending;
				do {
					if (a.pending === a.pending_buf_size && (a.gzhead.hcrc && a.pending > l && (e.adler = i(e.adler, a.pending_buf, a.pending - l, l)), ge(e), l = a.pending, a.pending === a.pending_buf_size)) {
						u = 1;
						break;
					}
					u = a.gzindex < a.gzhead.comment.length ? a.gzhead.comment.charCodeAt(a.gzindex++) & 255 : 0, V(a, u);
				} while (u !== 0);
				a.gzhead.hcrc && a.pending > l && (e.adler = i(e.adler, a.pending_buf, a.pending - l, l)), u === 0 && (a.status = I);
			} else a.status = I;
		}
		if (a.status === I && (a.gzhead.hcrc ? (a.pending + 2 > a.pending_buf_size && ge(e), a.pending + 2 <= a.pending_buf_size && (V(a, e.adler & 255), V(a, e.adler >> 8 & 255), e.adler = 0, a.status = le)) : a.status = le), a.pending !== 0) {
			if (ge(e), e.avail_out === 0) return a.last_flush = -1, g;
		} else if (e.avail_in === 0 && R(t) <= R(r) && t !== m) return he(e, b);
		if (a.status === ue && e.avail_in !== 0) return he(e, b);
		if (e.avail_in !== 0 || a.lookahead !== 0 || t !== o && a.status !== ue) {
			var p = a.strategy === C ? be(a, t) : a.strategy === w ? ye(a, t) : J[a.level].func(a, t);
			if ((p === fe || p === pe) && (a.status = ue), p === L || p === fe) return e.avail_out === 0 && (a.last_flush = -1), g;
			if (p === de && (t === s ? n._tr_align(a) : t !== h && (n._tr_stored_block(a, 0, 0, !1), t === c && (z(a.head), a.lookahead === 0 && (a.strstart = 0, a.block_start = 0, a.insert = 0))), ge(e), e.avail_out === 0)) return a.last_flush = -1, g;
		}
		return t === m ? a.wrap <= 0 ? _ : (a.wrap === 2 ? (V(a, e.adler & 255), V(a, e.adler >> 8 & 255), V(a, e.adler >> 16 & 255), V(a, e.adler >> 24 & 255), V(a, e.total_in & 255), V(a, e.total_in >> 8 & 255), V(a, e.total_in >> 16 & 255), V(a, e.total_in >> 24 & 255)) : (H(a, e.adler >>> 16), H(a, e.adler & 65535)), ge(e), a.wrap > 0 && (a.wrap = -a.wrap), a.pending === 0 ? _ : g) : g;
	}
	function Te(e) {
		var t;
		return !e || !e.state ? v : (t = e.state.status, t !== se && t !== ce && t !== P && t !== F && t !== I && t !== le && t !== ue ? he(e, v) : (e.state = null, t === le ? he(e, y) : g));
	}
	function $(e, n) {
		var i = n.length, a, o, s, c, l, u, d, f;
		if (!e || !e.state || (a = e.state, c = a.wrap, c === 2 || c === 1 && a.status !== se || a.lookahead)) return v;
		for (c === 1 && (e.adler = r(e.adler, n, i, 0)), a.wrap = 0, i >= a.w_size && (c === 0 && (z(a.head), a.strstart = 0, a.block_start = 0, a.insert = 0), f = new t.Buf8(a.w_size), t.arraySet(f, n, i - a.w_size, a.w_size, 0), n = f, i = a.w_size), l = e.avail_in, u = e.next_in, d = e.input, e.avail_in = i, e.next_in = 0, e.input = n, W(a); a.lookahead >= j;) {
			o = a.strstart, s = a.lookahead - (j - 1);
			do
				a.ins_h = (a.ins_h << a.hash_shift ^ a.window[o + j - 1]) & a.hash_mask, a.prev[o & a.w_mask] = a.head[a.ins_h], a.head[a.ins_h] = o, o++;
			while (--s);
			a.strstart = o, a.lookahead = j - 1, W(a);
		}
		return a.strstart += a.lookahead, a.block_start = a.strstart, a.insert = a.lookahead, a.lookahead = 0, a.match_length = a.prev_length = j - 1, a.match_available = 0, e.next_in = u, e.input = d, e.avail_in = l, a.wrap = c, g;
	}
	e.deflateInit = we, e.deflateInit2 = Ce, e.deflateReset = X, e.deflateResetKeep = Y, e.deflateSetHeader = Z, e.deflate = Q, e.deflateEnd = Te, e.deflateSetDictionary = $, e.deflateInfo = "pako deflate (from Nodeca project)";
})), h = /* @__PURE__ */ o(((e) => {
	var t = l(), n = !0, r = !0;
	try {
		String.fromCharCode.apply(null, [0]);
	} catch {
		n = !1;
	}
	try {
		String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
	} catch {
		r = !1;
	}
	for (var i = new t.Buf8(256), a = 0; a < 256; a++) i[a] = a >= 252 ? 6 : a >= 248 ? 5 : a >= 240 ? 4 : a >= 224 ? 3 : a >= 192 ? 2 : 1;
	i[254] = i[254] = 1, e.string2buf = function(e) {
		var n, r, i, a, o, s = e.length, c = 0;
		for (a = 0; a < s; a++) r = e.charCodeAt(a), (r & 64512) == 55296 && a + 1 < s && (i = e.charCodeAt(a + 1), (i & 64512) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++)), c += r < 128 ? 1 : r < 2048 ? 2 : r < 65536 ? 3 : 4;
		for (n = new t.Buf8(c), o = 0, a = 0; o < c; a++) r = e.charCodeAt(a), (r & 64512) == 55296 && a + 1 < s && (i = e.charCodeAt(a + 1), (i & 64512) == 56320 && (r = 65536 + (r - 55296 << 10) + (i - 56320), a++)), r < 128 ? n[o++] = r : r < 2048 ? (n[o++] = 192 | r >>> 6, n[o++] = 128 | r & 63) : r < 65536 ? (n[o++] = 224 | r >>> 12, n[o++] = 128 | r >>> 6 & 63, n[o++] = 128 | r & 63) : (n[o++] = 240 | r >>> 18, n[o++] = 128 | r >>> 12 & 63, n[o++] = 128 | r >>> 6 & 63, n[o++] = 128 | r & 63);
		return n;
	};
	function o(e, i) {
		if (i < 65534 && (e.subarray && r || !e.subarray && n)) return String.fromCharCode.apply(null, t.shrinkBuf(e, i));
		for (var a = "", o = 0; o < i; o++) a += String.fromCharCode(e[o]);
		return a;
	}
	e.buf2binstring = function(e) {
		return o(e, e.length);
	}, e.binstring2buf = function(e) {
		for (var n = new t.Buf8(e.length), r = 0, i = n.length; r < i; r++) n[r] = e.charCodeAt(r);
		return n;
	}, e.buf2string = function(e, t) {
		var n, r, a, s, c = t || e.length, l = Array(c * 2);
		for (r = 0, n = 0; n < c;) {
			if (a = e[n++], a < 128) {
				l[r++] = a;
				continue;
			}
			if (s = i[a], s > 4) {
				l[r++] = 65533, n += s - 1;
				continue;
			}
			for (a &= s === 2 ? 31 : s === 3 ? 15 : 7; s > 1 && n < c;) a = a << 6 | e[n++] & 63, s--;
			if (s > 1) {
				l[r++] = 65533;
				continue;
			}
			a < 65536 ? l[r++] = a : (a -= 65536, l[r++] = 55296 | a >> 10 & 1023, l[r++] = 56320 | a & 1023);
		}
		return o(l, r);
	}, e.utf8border = function(e, t) {
		var n;
		for (t ||= e.length, t > e.length && (t = e.length), n = t - 1; n >= 0 && (e[n] & 192) == 128;) n--;
		return n < 0 || n === 0 ? t : n + i[e[n]] > t ? n : t;
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
	}
	t.exports = n;
})), _ = /* @__PURE__ */ o(((e) => {
	var t = m(), n = l(), r = h(), i = p(), a = g(), o = Object.prototype.toString, s = 0, c = 4, u = 0, d = 1, f = 2, _ = -1, v = 0, y = 8;
	function b(e) {
		if (!(this instanceof b)) return new b(e);
		this.options = n.assign({
			level: _,
			method: y,
			chunkSize: 16384,
			windowBits: 15,
			memLevel: 8,
			strategy: v,
			to: ""
		}, e || {});
		var s = this.options;
		s.raw && s.windowBits > 0 ? s.windowBits = -s.windowBits : s.gzip && s.windowBits > 0 && s.windowBits < 16 && (s.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new a(), this.strm.avail_out = 0;
		var c = t.deflateInit2(this.strm, s.level, s.method, s.windowBits, s.memLevel, s.strategy);
		if (c !== u) throw Error(i[c]);
		if (s.header && t.deflateSetHeader(this.strm, s.header), s.dictionary) {
			var l = typeof s.dictionary == "string" ? r.string2buf(s.dictionary) : o.call(s.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(s.dictionary) : s.dictionary;
			if (c = t.deflateSetDictionary(this.strm, l), c !== u) throw Error(i[c]);
			this._dict_set = !0;
		}
	}
	b.prototype.push = function(e, i) {
		var a = this.strm, l = this.options.chunkSize, p, m;
		if (this.ended) return !1;
		m = i === ~~i ? i : i === !0 ? c : s, a.input = typeof e == "string" ? r.string2buf(e) : o.call(e) === "[object ArrayBuffer]" ? new Uint8Array(e) : e, a.next_in = 0, a.avail_in = a.input.length;
		do {
			if (a.avail_out === 0 && (a.output = new n.Buf8(l), a.next_out = 0, a.avail_out = l), p = t.deflate(a, m), p !== d && p !== u) return this.onEnd(p), this.ended = !0, !1;
			(a.avail_out === 0 || a.avail_in === 0 && (m === c || m === f)) && (this.options.to === "string" ? this.onData(r.buf2binstring(n.shrinkBuf(a.output, a.next_out))) : this.onData(n.shrinkBuf(a.output, a.next_out)));
		} while ((a.avail_in > 0 || a.avail_out === 0) && p !== d);
		return m === c ? (p = t.deflateEnd(this.strm), this.onEnd(p), this.ended = !0, p === u) : m !== f || (this.onEnd(u), a.avail_out = 0, !0);
	}, b.prototype.onData = function(e) {
		this.chunks.push(e);
	}, b.prototype.onEnd = function(e) {
		e === u && (this.result = this.options.to === "string" ? this.chunks.join("") : n.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
	};
	function x(e, t) {
		var n = new b(t);
		if (n.push(e, !0), n.err) throw n.msg || i[n.err];
		return n.result;
	}
	function S(e, t) {
		return t ||= {}, t.raw = !0, x(e, t);
	}
	function C(e, t) {
		return t ||= {}, t.gzip = !0, x(e, t);
	}
	e.Deflate = b, e.deflate = x, e.deflateRaw = S, e.gzip = C;
})), v = /* @__PURE__ */ o(((e, t) => {
	t.exports = function(e, t) {
		var n = e.state, r = e.next_in, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T = e.input, E;
		i = r + (e.avail_in - 5), a = e.next_out, E = e.output, o = a - (t - e.avail_out), s = a + (e.avail_out - 257), c = n.dmax, l = n.wsize, u = n.whave, d = n.wnext, f = n.window, p = n.hold, m = n.bits, h = n.lencode, g = n.distcode, _ = (1 << n.lenbits) - 1, v = (1 << n.distbits) - 1;
		top: do {
			m < 15 && (p += T[r++] << m, m += 8, p += T[r++] << m, m += 8), y = h[p & _];
			dolen: for (;;) {
				if (b = y >>> 24, p >>>= b, m -= b, b = y >>> 16 & 255, b === 0) E[a++] = y & 65535;
				else if (b & 16) {
					x = y & 65535, b &= 15, b && (m < b && (p += T[r++] << m, m += 8), x += p & (1 << b) - 1, p >>>= b, m -= b), m < 15 && (p += T[r++] << m, m += 8, p += T[r++] << m, m += 8), y = g[p & v];
					dodist: for (;;) {
						if (b = y >>> 24, p >>>= b, m -= b, b = y >>> 16 & 255, b & 16) {
							if (S = y & 65535, b &= 15, m < b && (p += T[r++] << m, m += 8, m < b && (p += T[r++] << m, m += 8)), S += p & (1 << b) - 1, S > c) {
								e.msg = "invalid distance too far back", n.mode = 30;
								break top;
							}
							if (p >>>= b, m -= b, b = a - o, S > b) {
								if (b = S - b, b > u && n.sane) {
									e.msg = "invalid distance too far back", n.mode = 30;
									break top;
								}
								if (C = 0, w = f, d === 0) {
									if (C += l - b, b < x) {
										x -= b;
										do
											E[a++] = f[C++];
										while (--b);
										C = a - S, w = E;
									}
								} else if (d < b) {
									if (C += l + d - b, b -= d, b < x) {
										x -= b;
										do
											E[a++] = f[C++];
										while (--b);
										if (C = 0, d < x) {
											b = d, x -= b;
											do
												E[a++] = f[C++];
											while (--b);
											C = a - S, w = E;
										}
									}
								} else if (C += d - b, b < x) {
									x -= b;
									do
										E[a++] = f[C++];
									while (--b);
									C = a - S, w = E;
								}
								for (; x > 2;) E[a++] = w[C++], E[a++] = w[C++], E[a++] = w[C++], x -= 3;
								x && (E[a++] = w[C++], x > 1 && (E[a++] = w[C++]));
							} else {
								C = a - S;
								do
									E[a++] = E[C++], E[a++] = E[C++], E[a++] = E[C++], x -= 3;
								while (x > 2);
								x && (E[a++] = E[C++], x > 1 && (E[a++] = E[C++]));
							}
						} else if (b & 64) {
							e.msg = "invalid distance code", n.mode = 30;
							break top;
						} else {
							y = g[(y & 65535) + (p & (1 << b) - 1)];
							continue dodist;
						}
						break;
					}
				} else if (!(b & 64)) {
					y = h[(y & 65535) + (p & (1 << b) - 1)];
					continue dolen;
				} else if (b & 32) {
					n.mode = 12;
					break top;
				} else {
					e.msg = "invalid literal/length code", n.mode = 30;
					break top;
				}
				break;
			}
		} while (r < i && a < s);
		x = m >> 3, r -= x, m -= x << 3, p &= (1 << m) - 1, e.next_in = r, e.next_out = a, e.avail_in = r < i ? 5 + (i - r) : 5 - (r - i), e.avail_out = a < s ? 257 + (s - a) : 257 - (a - s), n.hold = p, n.bits = m;
	};
})), y = /* @__PURE__ */ o(((e, t) => {
	var n = l(), r = 15, i = 852, a = 592, o = 0, s = 1, c = 2, u = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258,
		0,
		0
	], d = [
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		16,
		17,
		17,
		17,
		17,
		18,
		18,
		18,
		18,
		19,
		19,
		19,
		19,
		20,
		20,
		20,
		20,
		21,
		21,
		21,
		21,
		16,
		72,
		78
	], f = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577,
		0,
		0
	], p = [
		16,
		16,
		16,
		16,
		17,
		17,
		18,
		18,
		19,
		19,
		20,
		20,
		21,
		21,
		22,
		22,
		23,
		23,
		24,
		24,
		25,
		25,
		26,
		26,
		27,
		27,
		28,
		28,
		29,
		29,
		64,
		64
	];
	t.exports = function(e, t, l, m, h, g, _, v) {
		var y = v.bits, b = 0, x = 0, S = 0, C = 0, w = 0, T = 0, E = 0, D = 0, ee = 0, O = 0, te, k, ne, re, ie, ae = null, A = 0, j, M = new n.Buf16(r + 1), N = new n.Buf16(r + 1), oe = null, se = 0, ce, P, F;
		for (b = 0; b <= r; b++) M[b] = 0;
		for (x = 0; x < m; x++) M[t[l + x]]++;
		for (w = y, C = r; C >= 1 && M[C] === 0; C--);
		if (w > C && (w = C), C === 0) return h[g++] = 20971520, h[g++] = 20971520, v.bits = 1, 0;
		for (S = 1; S < C && M[S] === 0; S++);
		for (w < S && (w = S), D = 1, b = 1; b <= r; b++) if (D <<= 1, D -= M[b], D < 0) return -1;
		if (D > 0 && (e === o || C !== 1)) return -1;
		for (N[1] = 0, b = 1; b < r; b++) N[b + 1] = N[b] + M[b];
		for (x = 0; x < m; x++) t[l + x] !== 0 && (_[N[t[l + x]]++] = x);
		if (e === o ? (ae = oe = _, j = 19) : e === s ? (ae = u, A -= 257, oe = d, se -= 257, j = 256) : (ae = f, oe = p, j = -1), O = 0, x = 0, b = S, ie = g, T = w, E = 0, ne = -1, ee = 1 << w, re = ee - 1, e === s && ee > i || e === c && ee > a) return 1;
		for (;;) {
			ce = b - E, _[x] < j ? (P = 0, F = _[x]) : _[x] > j ? (P = oe[se + _[x]], F = ae[A + _[x]]) : (P = 96, F = 0), te = 1 << b - E, k = 1 << T, S = k;
			do
				k -= te, h[ie + (O >> E) + k] = ce << 24 | P << 16 | F | 0;
			while (k !== 0);
			for (te = 1 << b - 1; O & te;) te >>= 1;
			if (te === 0 ? O = 0 : (O &= te - 1, O += te), x++, --M[b] === 0) {
				if (b === C) break;
				b = t[l + _[x]];
			}
			if (b > w && (O & re) !== ne) {
				for (E === 0 && (E = w), ie += S, T = b - E, D = 1 << T; T + E < C && (D -= M[T + E], !(D <= 0));) T++, D <<= 1;
				if (ee += 1 << T, e === s && ee > i || e === c && ee > a) return 1;
				ne = O & re, h[ne] = w << 24 | T << 16 | ie - g | 0;
			}
		}
		return O !== 0 && (h[ie + O] = b - E << 24 | 4194304), v.bits = w, 0;
	};
})), b = /* @__PURE__ */ o(((e) => {
	var t = l(), n = d(), r = f(), i = v(), a = y(), o = 0, s = 1, c = 2, u = 4, p = 5, m = 6, h = 0, g = 1, _ = 2, b = -2, x = -3, S = -4, C = -5, w = 8, T = 1, E = 2, D = 3, ee = 4, O = 5, te = 6, k = 7, ne = 8, re = 9, ie = 10, ae = 11, A = 12, j = 13, M = 14, N = 15, oe = 16, se = 17, ce = 18, P = 19, F = 20, I = 21, le = 22, ue = 23, L = 24, de = 25, fe = 26, pe = 27, me = 28, he = 29, R = 30, z = 31, ge = 32, B = 852, V = 592, H = 15;
	function _e(e) {
		return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
	}
	function U() {
		this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new t.Buf16(320), this.work = new t.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
	}
	function W(e) {
		var n;
		return !e || !e.state ? b : (n = e.state, e.total_in = e.total_out = n.total = 0, e.msg = "", n.wrap && (e.adler = n.wrap & 1), n.mode = T, n.last = 0, n.havedict = 0, n.dmax = 32768, n.head = null, n.hold = 0, n.bits = 0, n.lencode = n.lendyn = new t.Buf32(B), n.distcode = n.distdyn = new t.Buf32(V), n.sane = 1, n.back = -1, h);
	}
	function ve(e) {
		var t;
		return !e || !e.state ? b : (t = e.state, t.wsize = 0, t.whave = 0, t.wnext = 0, W(e));
	}
	function G(e, t) {
		var n, r;
		return !e || !e.state || (r = e.state, t < 0 ? (n = 0, t = -t) : (n = (t >> 4) + 1, t < 48 && (t &= 15)), t && (t < 8 || t > 15)) ? b : (r.window !== null && r.wbits !== t && (r.window = null), r.wrap = n, r.wbits = t, ve(e));
	}
	function K(e, t) {
		var n, r;
		return e ? (r = new U(), e.state = r, r.window = null, n = G(e, t), n !== h && (e.state = null), n) : b;
	}
	function ye(e) {
		return K(e, H);
	}
	var be = !0, q, J;
	function xe(e) {
		if (be) {
			var n;
			for (q = new t.Buf32(512), J = new t.Buf32(32), n = 0; n < 144;) e.lens[n++] = 8;
			for (; n < 256;) e.lens[n++] = 9;
			for (; n < 280;) e.lens[n++] = 7;
			for (; n < 288;) e.lens[n++] = 8;
			for (a(s, e.lens, 0, 288, q, 0, e.work, { bits: 9 }), n = 0; n < 32;) e.lens[n++] = 5;
			a(c, e.lens, 0, 32, J, 0, e.work, { bits: 5 }), be = !1;
		}
		e.lencode = q, e.lenbits = 9, e.distcode = J, e.distbits = 5;
	}
	function Se(e, n, r, i) {
		var a, o = e.state;
		return o.window === null && (o.wsize = 1 << o.wbits, o.wnext = 0, o.whave = 0, o.window = new t.Buf8(o.wsize)), i >= o.wsize ? (t.arraySet(o.window, n, r - o.wsize, o.wsize, 0), o.wnext = 0, o.whave = o.wsize) : (a = o.wsize - o.wnext, a > i && (a = i), t.arraySet(o.window, n, r - i, a, o.wnext), i -= a, i ? (t.arraySet(o.window, n, r - i, i, 0), o.wnext = i, o.whave = o.wsize) : (o.wnext += a, o.wnext === o.wsize && (o.wnext = 0), o.whave < o.wsize && (o.whave += a))), 0;
	}
	function Y(e, l) {
		var d, f, v, y, B, V, H, U, W, ve, G, K, ye, be, q = 0, J, Y, X, Z, Ce, we, Q, Te, $ = new t.Buf8(4), Ee, De, Oe = [
			16,
			17,
			18,
			0,
			8,
			7,
			9,
			6,
			10,
			5,
			11,
			4,
			12,
			3,
			13,
			2,
			14,
			1,
			15
		];
		if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0) return b;
		d = e.state, d.mode === A && (d.mode = j), B = e.next_out, v = e.output, H = e.avail_out, y = e.next_in, f = e.input, V = e.avail_in, U = d.hold, W = d.bits, ve = V, G = H, Te = h;
		inf_leave: for (;;) switch (d.mode) {
			case T:
				if (d.wrap === 0) {
					d.mode = j;
					break;
				}
				for (; W < 16;) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				if (d.wrap & 2 && U === 35615) {
					d.check = 0, $[0] = U & 255, $[1] = U >>> 8 & 255, d.check = r(d.check, $, 2, 0), U = 0, W = 0, d.mode = E;
					break;
				}
				if (d.flags = 0, d.head && (d.head.done = !1), !(d.wrap & 1) || (((U & 255) << 8) + (U >> 8)) % 31) {
					e.msg = "incorrect header check", d.mode = R;
					break;
				}
				if ((U & 15) !== w) {
					e.msg = "unknown compression method", d.mode = R;
					break;
				}
				if (U >>>= 4, W -= 4, Q = (U & 15) + 8, d.wbits === 0) d.wbits = Q;
				else if (Q > d.wbits) {
					e.msg = "invalid window size", d.mode = R;
					break;
				}
				d.dmax = 1 << Q, e.adler = d.check = 1, d.mode = U & 512 ? ie : A, U = 0, W = 0;
				break;
			case E:
				for (; W < 16;) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				if (d.flags = U, (d.flags & 255) !== w) {
					e.msg = "unknown compression method", d.mode = R;
					break;
				}
				if (d.flags & 57344) {
					e.msg = "unknown header flags set", d.mode = R;
					break;
				}
				d.head && (d.head.text = U >> 8 & 1), d.flags & 512 && ($[0] = U & 255, $[1] = U >>> 8 & 255, d.check = r(d.check, $, 2, 0)), U = 0, W = 0, d.mode = D;
			case D:
				for (; W < 32;) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				d.head && (d.head.time = U), d.flags & 512 && ($[0] = U & 255, $[1] = U >>> 8 & 255, $[2] = U >>> 16 & 255, $[3] = U >>> 24 & 255, d.check = r(d.check, $, 4, 0)), U = 0, W = 0, d.mode = ee;
			case ee:
				for (; W < 16;) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				d.head && (d.head.xflags = U & 255, d.head.os = U >> 8), d.flags & 512 && ($[0] = U & 255, $[1] = U >>> 8 & 255, d.check = r(d.check, $, 2, 0)), U = 0, W = 0, d.mode = O;
			case O:
				if (d.flags & 1024) {
					for (; W < 16;) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					d.length = U, d.head && (d.head.extra_len = U), d.flags & 512 && ($[0] = U & 255, $[1] = U >>> 8 & 255, d.check = r(d.check, $, 2, 0)), U = 0, W = 0;
				} else d.head && (d.head.extra = null);
				d.mode = te;
			case te:
				if (d.flags & 1024 && (K = d.length, K > V && (K = V), K && (d.head && (Q = d.head.extra_len - d.length, d.head.extra || (d.head.extra = Array(d.head.extra_len)), t.arraySet(d.head.extra, f, y, K, Q)), d.flags & 512 && (d.check = r(d.check, f, K, y)), V -= K, y += K, d.length -= K), d.length)) break inf_leave;
				d.length = 0, d.mode = k;
			case k:
				if (d.flags & 2048) {
					if (V === 0) break inf_leave;
					K = 0;
					do
						Q = f[y + K++], d.head && Q && d.length < 65536 && (d.head.name += String.fromCharCode(Q));
					while (Q && K < V);
					if (d.flags & 512 && (d.check = r(d.check, f, K, y)), V -= K, y += K, Q) break inf_leave;
				} else d.head && (d.head.name = null);
				d.length = 0, d.mode = ne;
			case ne:
				if (d.flags & 4096) {
					if (V === 0) break inf_leave;
					K = 0;
					do
						Q = f[y + K++], d.head && Q && d.length < 65536 && (d.head.comment += String.fromCharCode(Q));
					while (Q && K < V);
					if (d.flags & 512 && (d.check = r(d.check, f, K, y)), V -= K, y += K, Q) break inf_leave;
				} else d.head && (d.head.comment = null);
				d.mode = re;
			case re:
				if (d.flags & 512) {
					for (; W < 16;) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					if (U !== (d.check & 65535)) {
						e.msg = "header crc mismatch", d.mode = R;
						break;
					}
					U = 0, W = 0;
				}
				d.head && (d.head.hcrc = d.flags >> 9 & 1, d.head.done = !0), e.adler = d.check = 0, d.mode = A;
				break;
			case ie:
				for (; W < 32;) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				e.adler = d.check = _e(U), U = 0, W = 0, d.mode = ae;
			case ae:
				if (d.havedict === 0) return e.next_out = B, e.avail_out = H, e.next_in = y, e.avail_in = V, d.hold = U, d.bits = W, _;
				e.adler = d.check = 1, d.mode = A;
			case A: if (l === p || l === m) break inf_leave;
			case j:
				if (d.last) {
					U >>>= W & 7, W -= W & 7, d.mode = pe;
					break;
				}
				for (; W < 3;) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				switch (d.last = U & 1, U >>>= 1, --W, U & 3) {
					case 0:
						d.mode = M;
						break;
					case 1:
						if (xe(d), d.mode = F, l === m) {
							U >>>= 2, W -= 2;
							break inf_leave;
						}
						break;
					case 2:
						d.mode = se;
						break;
					case 3: e.msg = "invalid block type", d.mode = R;
				}
				U >>>= 2, W -= 2;
				break;
			case M:
				for (U >>>= W & 7, W -= W & 7; W < 32;) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				if ((U & 65535) != (U >>> 16 ^ 65535)) {
					e.msg = "invalid stored block lengths", d.mode = R;
					break;
				}
				if (d.length = U & 65535, U = 0, W = 0, d.mode = N, l === m) break inf_leave;
			case N: d.mode = oe;
			case oe:
				if (K = d.length, K) {
					if (K > V && (K = V), K > H && (K = H), K === 0) break inf_leave;
					t.arraySet(v, f, y, K, B), V -= K, y += K, H -= K, B += K, d.length -= K;
					break;
				}
				d.mode = A;
				break;
			case se:
				for (; W < 14;) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				if (d.nlen = (U & 31) + 257, U >>>= 5, W -= 5, d.ndist = (U & 31) + 1, U >>>= 5, W -= 5, d.ncode = (U & 15) + 4, U >>>= 4, W -= 4, d.nlen > 286 || d.ndist > 30) {
					e.msg = "too many length or distance symbols", d.mode = R;
					break;
				}
				d.have = 0, d.mode = ce;
			case ce:
				for (; d.have < d.ncode;) {
					for (; W < 3;) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					d.lens[Oe[d.have++]] = U & 7, U >>>= 3, W -= 3;
				}
				for (; d.have < 19;) d.lens[Oe[d.have++]] = 0;
				if (d.lencode = d.lendyn, d.lenbits = 7, Ee = { bits: d.lenbits }, Te = a(o, d.lens, 0, 19, d.lencode, 0, d.work, Ee), d.lenbits = Ee.bits, Te) {
					e.msg = "invalid code lengths set", d.mode = R;
					break;
				}
				d.have = 0, d.mode = P;
			case P:
				for (; d.have < d.nlen + d.ndist;) {
					for (; q = d.lencode[U & (1 << d.lenbits) - 1], J = q >>> 24, Y = q >>> 16 & 255, X = q & 65535, !(J <= W);) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					if (X < 16) U >>>= J, W -= J, d.lens[d.have++] = X;
					else {
						if (X === 16) {
							for (De = J + 2; W < De;) {
								if (V === 0) break inf_leave;
								V--, U += f[y++] << W, W += 8;
							}
							if (U >>>= J, W -= J, d.have === 0) {
								e.msg = "invalid bit length repeat", d.mode = R;
								break;
							}
							Q = d.lens[d.have - 1], K = 3 + (U & 3), U >>>= 2, W -= 2;
						} else if (X === 17) {
							for (De = J + 3; W < De;) {
								if (V === 0) break inf_leave;
								V--, U += f[y++] << W, W += 8;
							}
							U >>>= J, W -= J, Q = 0, K = 3 + (U & 7), U >>>= 3, W -= 3;
						} else {
							for (De = J + 7; W < De;) {
								if (V === 0) break inf_leave;
								V--, U += f[y++] << W, W += 8;
							}
							U >>>= J, W -= J, Q = 0, K = 11 + (U & 127), U >>>= 7, W -= 7;
						}
						if (d.have + K > d.nlen + d.ndist) {
							e.msg = "invalid bit length repeat", d.mode = R;
							break;
						}
						for (; K--;) d.lens[d.have++] = Q;
					}
				}
				if (d.mode === R) break;
				if (d.lens[256] === 0) {
					e.msg = "invalid code -- missing end-of-block", d.mode = R;
					break;
				}
				if (d.lenbits = 9, Ee = { bits: d.lenbits }, Te = a(s, d.lens, 0, d.nlen, d.lencode, 0, d.work, Ee), d.lenbits = Ee.bits, Te) {
					e.msg = "invalid literal/lengths set", d.mode = R;
					break;
				}
				if (d.distbits = 6, d.distcode = d.distdyn, Ee = { bits: d.distbits }, Te = a(c, d.lens, d.nlen, d.ndist, d.distcode, 0, d.work, Ee), d.distbits = Ee.bits, Te) {
					e.msg = "invalid distances set", d.mode = R;
					break;
				}
				if (d.mode = F, l === m) break inf_leave;
			case F: d.mode = I;
			case I:
				if (V >= 6 && H >= 258) {
					e.next_out = B, e.avail_out = H, e.next_in = y, e.avail_in = V, d.hold = U, d.bits = W, i(e, G), B = e.next_out, v = e.output, H = e.avail_out, y = e.next_in, f = e.input, V = e.avail_in, U = d.hold, W = d.bits, d.mode === A && (d.back = -1);
					break;
				}
				for (d.back = 0; q = d.lencode[U & (1 << d.lenbits) - 1], J = q >>> 24, Y = q >>> 16 & 255, X = q & 65535, !(J <= W);) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				if (Y && !(Y & 240)) {
					for (Z = J, Ce = Y, we = X; q = d.lencode[we + ((U & (1 << Z + Ce) - 1) >> Z)], J = q >>> 24, Y = q >>> 16 & 255, X = q & 65535, !(Z + J <= W);) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					U >>>= Z, W -= Z, d.back += Z;
				}
				if (U >>>= J, W -= J, d.back += J, d.length = X, Y === 0) {
					d.mode = fe;
					break;
				}
				if (Y & 32) {
					d.back = -1, d.mode = A;
					break;
				}
				if (Y & 64) {
					e.msg = "invalid literal/length code", d.mode = R;
					break;
				}
				d.extra = Y & 15, d.mode = le;
			case le:
				if (d.extra) {
					for (De = d.extra; W < De;) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					d.length += U & (1 << d.extra) - 1, U >>>= d.extra, W -= d.extra, d.back += d.extra;
				}
				d.was = d.length, d.mode = ue;
			case ue:
				for (; q = d.distcode[U & (1 << d.distbits) - 1], J = q >>> 24, Y = q >>> 16 & 255, X = q & 65535, !(J <= W);) {
					if (V === 0) break inf_leave;
					V--, U += f[y++] << W, W += 8;
				}
				if (!(Y & 240)) {
					for (Z = J, Ce = Y, we = X; q = d.distcode[we + ((U & (1 << Z + Ce) - 1) >> Z)], J = q >>> 24, Y = q >>> 16 & 255, X = q & 65535, !(Z + J <= W);) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					U >>>= Z, W -= Z, d.back += Z;
				}
				if (U >>>= J, W -= J, d.back += J, Y & 64) {
					e.msg = "invalid distance code", d.mode = R;
					break;
				}
				d.offset = X, d.extra = Y & 15, d.mode = L;
			case L:
				if (d.extra) {
					for (De = d.extra; W < De;) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					d.offset += U & (1 << d.extra) - 1, U >>>= d.extra, W -= d.extra, d.back += d.extra;
				}
				if (d.offset > d.dmax) {
					e.msg = "invalid distance too far back", d.mode = R;
					break;
				}
				d.mode = de;
			case de:
				if (H === 0) break inf_leave;
				if (K = G - H, d.offset > K) {
					if (K = d.offset - K, K > d.whave && d.sane) {
						e.msg = "invalid distance too far back", d.mode = R;
						break;
					}
					K > d.wnext ? (K -= d.wnext, ye = d.wsize - K) : ye = d.wnext - K, K > d.length && (K = d.length), be = d.window;
				} else be = v, ye = B - d.offset, K = d.length;
				K > H && (K = H), H -= K, d.length -= K;
				do
					v[B++] = be[ye++];
				while (--K);
				d.length === 0 && (d.mode = I);
				break;
			case fe:
				if (H === 0) break inf_leave;
				v[B++] = d.length, H--, d.mode = I;
				break;
			case pe:
				if (d.wrap) {
					for (; W < 32;) {
						if (V === 0) break inf_leave;
						V--, U |= f[y++] << W, W += 8;
					}
					if (G -= H, e.total_out += G, d.total += G, G && (e.adler = d.check = d.flags ? r(d.check, v, G, B - G) : n(d.check, v, G, B - G)), G = H, (d.flags ? U : _e(U)) !== d.check) {
						e.msg = "incorrect data check", d.mode = R;
						break;
					}
					U = 0, W = 0;
				}
				d.mode = me;
			case me:
				if (d.wrap && d.flags) {
					for (; W < 32;) {
						if (V === 0) break inf_leave;
						V--, U += f[y++] << W, W += 8;
					}
					if (U !== (d.total & 4294967295)) {
						e.msg = "incorrect length check", d.mode = R;
						break;
					}
					U = 0, W = 0;
				}
				d.mode = he;
			case he:
				Te = g;
				break inf_leave;
			case R:
				Te = x;
				break inf_leave;
			case z: return S;
			case ge:
			default: return b;
		}
		return e.next_out = B, e.avail_out = H, e.next_in = y, e.avail_in = V, d.hold = U, d.bits = W, (d.wsize || G !== e.avail_out && d.mode < R && (d.mode < pe || l !== u)) && Se(e, e.output, e.next_out, G - e.avail_out) ? (d.mode = z, S) : (ve -= e.avail_in, G -= e.avail_out, e.total_in += ve, e.total_out += G, d.total += G, d.wrap && G && (e.adler = d.check = d.flags ? r(d.check, v, G, e.next_out - G) : n(d.check, v, G, e.next_out - G)), e.data_type = d.bits + (d.last ? 64 : 0) + (d.mode === A ? 128 : 0) + (d.mode === F || d.mode === N ? 256 : 0), (ve === 0 && G === 0 || l === u) && Te === h && (Te = C), Te);
	}
	function X(e) {
		if (!e || !e.state) return b;
		var t = e.state;
		return t.window &&= null, e.state = null, h;
	}
	function Z(e, t) {
		var n;
		return !e || !e.state || (n = e.state, !(n.wrap & 2)) ? b : (n.head = t, t.done = !1, h);
	}
	function Ce(e, t) {
		var r = t.length, i, a, o;
		return !e || !e.state || (i = e.state, i.wrap !== 0 && i.mode !== ae) ? b : i.mode === ae && (a = 1, a = n(a, t, r, 0), a !== i.check) ? x : (o = Se(e, t, r, r), o ? (i.mode = z, S) : (i.havedict = 1, h));
	}
	e.inflateReset = ve, e.inflateReset2 = G, e.inflateResetKeep = W, e.inflateInit = ye, e.inflateInit2 = K, e.inflate = Y, e.inflateEnd = X, e.inflateGetHeader = Z, e.inflateSetDictionary = Ce, e.inflateInfo = "pako inflate (from Nodeca project)";
})), x = /* @__PURE__ */ o(((e, t) => {
	t.exports = {
		Z_NO_FLUSH: 0,
		Z_PARTIAL_FLUSH: 1,
		Z_SYNC_FLUSH: 2,
		Z_FULL_FLUSH: 3,
		Z_FINISH: 4,
		Z_BLOCK: 5,
		Z_TREES: 6,
		Z_OK: 0,
		Z_STREAM_END: 1,
		Z_NEED_DICT: 2,
		Z_ERRNO: -1,
		Z_STREAM_ERROR: -2,
		Z_DATA_ERROR: -3,
		Z_BUF_ERROR: -5,
		Z_NO_COMPRESSION: 0,
		Z_BEST_SPEED: 1,
		Z_BEST_COMPRESSION: 9,
		Z_DEFAULT_COMPRESSION: -1,
		Z_FILTERED: 1,
		Z_HUFFMAN_ONLY: 2,
		Z_RLE: 3,
		Z_FIXED: 4,
		Z_DEFAULT_STRATEGY: 0,
		Z_BINARY: 0,
		Z_TEXT: 1,
		Z_UNKNOWN: 2,
		Z_DEFLATED: 8
	};
})), S = /* @__PURE__ */ o(((e, t) => {
	function n() {
		this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
	}
	t.exports = n;
})), C = /* @__PURE__ */ o(((e) => {
	var t = b(), n = l(), r = h(), i = x(), a = p(), o = g(), s = S(), c = Object.prototype.toString;
	function u(e) {
		if (!(this instanceof u)) return new u(e);
		this.options = n.assign({
			chunkSize: 16384,
			windowBits: 0,
			to: ""
		}, e || {});
		var l = this.options;
		l.raw && l.windowBits >= 0 && l.windowBits < 16 && (l.windowBits = -l.windowBits, l.windowBits === 0 && (l.windowBits = -15)), l.windowBits >= 0 && l.windowBits < 16 && !(e && e.windowBits) && (l.windowBits += 32), l.windowBits > 15 && l.windowBits < 48 && (l.windowBits & 15 || (l.windowBits |= 15)), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new o(), this.strm.avail_out = 0;
		var d = t.inflateInit2(this.strm, l.windowBits);
		if (d !== i.Z_OK || (this.header = new s(), t.inflateGetHeader(this.strm, this.header), l.dictionary && (typeof l.dictionary == "string" ? l.dictionary = r.string2buf(l.dictionary) : c.call(l.dictionary) === "[object ArrayBuffer]" && (l.dictionary = new Uint8Array(l.dictionary)), l.raw && (d = t.inflateSetDictionary(this.strm, l.dictionary), d !== i.Z_OK)))) throw Error(a[d]);
	}
	u.prototype.push = function(e, a) {
		var o = this.strm, s = this.options.chunkSize, l = this.options.dictionary, u, d, f, p, m, h = !1;
		if (this.ended) return !1;
		d = a === ~~a ? a : a === !0 ? i.Z_FINISH : i.Z_NO_FLUSH, o.input = typeof e == "string" ? r.binstring2buf(e) : c.call(e) === "[object ArrayBuffer]" ? new Uint8Array(e) : e, o.next_in = 0, o.avail_in = o.input.length;
		do {
			if (o.avail_out === 0 && (o.output = new n.Buf8(s), o.next_out = 0, o.avail_out = s), u = t.inflate(o, i.Z_NO_FLUSH), u === i.Z_NEED_DICT && l && (u = t.inflateSetDictionary(this.strm, l)), u === i.Z_BUF_ERROR && h === !0 && (u = i.Z_OK, h = !1), u !== i.Z_STREAM_END && u !== i.Z_OK) return this.onEnd(u), this.ended = !0, !1;
			o.next_out && (o.avail_out === 0 || u === i.Z_STREAM_END || o.avail_in === 0 && (d === i.Z_FINISH || d === i.Z_SYNC_FLUSH)) && (this.options.to === "string" ? (f = r.utf8border(o.output, o.next_out), p = o.next_out - f, m = r.buf2string(o.output, f), o.next_out = p, o.avail_out = s - p, p && n.arraySet(o.output, o.output, f, p, 0), this.onData(m)) : this.onData(n.shrinkBuf(o.output, o.next_out))), o.avail_in === 0 && o.avail_out === 0 && (h = !0);
		} while ((o.avail_in > 0 || o.avail_out === 0) && u !== i.Z_STREAM_END);
		return u === i.Z_STREAM_END && (d = i.Z_FINISH), d === i.Z_FINISH ? (u = t.inflateEnd(this.strm), this.onEnd(u), this.ended = !0, u === i.Z_OK) : d !== i.Z_SYNC_FLUSH || (this.onEnd(i.Z_OK), o.avail_out = 0, !0);
	}, u.prototype.onData = function(e) {
		this.chunks.push(e);
	}, u.prototype.onEnd = function(e) {
		e === i.Z_OK && (this.result = this.options.to === "string" ? this.chunks.join("") : n.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
	};
	function d(e, t) {
		var n = new u(t);
		if (n.push(e, !0), n.err) throw n.msg || a[n.err];
		return n.result;
	}
	function f(e, t) {
		return t ||= {}, t.raw = !0, d(e, t);
	}
	e.Inflate = u, e.inflate = d, e.inflateRaw = f, e.ungzip = d;
})), w = /* @__PURE__ */ o(((e, t) => {
	var n = l().assign, r = _(), i = C(), a = x(), o = {};
	n(o, r, i, a), t.exports = o;
}));
//#endregion
export { o as n, c as r, w as t };
