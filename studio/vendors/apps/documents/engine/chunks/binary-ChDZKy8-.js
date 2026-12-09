//#region node_modules/fflate/esm/browser.js
var e = Uint8Array, t = Uint16Array, n = Int32Array, r = new e([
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
	0,
	0,
	0,
	0
]), i = new e([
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
	13,
	0,
	0
]), a = new e([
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
]), o = function(e, r) {
	for (var i = new t(31), a = 0; a < 31; ++a) i[a] = r += 1 << e[a - 1];
	for (var o = new n(i[30]), a = 1; a < 30; ++a) for (var s = i[a]; s < i[a + 1]; ++s) o[s] = s - i[a] << 5 | a;
	return {
		b: i,
		r: o
	};
}, s = o(r, 2), c = s.b, l = s.r;
c[28] = 258, l[258] = 28;
for (var u = o(i, 0), d = u.b, f = u.r, p = new t(32768), m = 0; m < 32768; ++m) {
	var h = (m & 43690) >> 1 | (m & 21845) << 1;
	h = (h & 52428) >> 2 | (h & 13107) << 2, h = (h & 61680) >> 4 | (h & 3855) << 4, p[m] = ((h & 65280) >> 8 | (h & 255) << 8) >> 1;
}
for (var g = (function(e, n, r) {
	for (var i = e.length, a = 0, o = new t(n); a < i; ++a) e[a] && ++o[e[a] - 1];
	var s = new t(n);
	for (a = 1; a < n; ++a) s[a] = s[a - 1] + o[a - 1] << 1;
	var c;
	if (r) {
		c = new t(1 << n);
		var l = 15 - n;
		for (a = 0; a < i; ++a) if (e[a]) for (var u = a << 4 | e[a], d = n - e[a], f = s[e[a] - 1]++ << d, m = f | (1 << d) - 1; f <= m; ++f) c[p[f] >> l] = u;
	} else for (c = new t(i), a = 0; a < i; ++a) e[a] && (c[a] = p[s[e[a] - 1]++] >> 15 - e[a]);
	return c;
}), _ = new e(288), m = 0; m < 144; ++m) _[m] = 8;
for (var m = 144; m < 256; ++m) _[m] = 9;
for (var m = 256; m < 280; ++m) _[m] = 7;
for (var m = 280; m < 288; ++m) _[m] = 8;
for (var v = new e(32), m = 0; m < 32; ++m) v[m] = 5;
var y = /*#__PURE__*/ g(_, 9, 0), b = /*#__PURE__*/ g(_, 9, 1), x = /*#__PURE__*/ g(v, 5, 0), S = /*#__PURE__*/ g(v, 5, 1), C = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, w = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, T = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, ee = function(e) {
	return (e + 7) / 8 | 0;
}, E = function(t, n, r) {
	return (n == null || n < 0) && (n = 0), (r == null || r > t.length) && (r = t.length), new e(t.subarray(n, r));
}, te = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"extra field too long",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data"
], D = function(e, t, n) {
	var r = Error(t || te[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, D), !n) throw r;
	return r;
}, O = function(t, n, o, s) {
	var l = t.length, u = s ? s.length : 0;
	if (!l || n.f && !n.l) return o || new e(0);
	var f = !o, p = f || n.i != 2, m = n.i;
	f && (o = new e(l * 3));
	var h = function(t) {
		var n = o.length;
		if (t > n) {
			var r = new e(Math.max(n * 2, t));
			r.set(o), o = r;
		}
	}, _ = n.f || 0, v = n.p || 0, y = n.b || 0, x = n.l, te = n.d, O = n.m, k = n.n, A = l * 8;
	do {
		if (!x) {
			_ = w(t, v, 1);
			var j = w(t, v + 1, 3);
			if (v += 3, !j) {
				var M = ee(v) + 4, N = t[M - 4] | t[M - 3] << 8, P = M + N;
				if (P > l) {
					m && D(0);
					break;
				}
				p && h(y + N), o.set(t.subarray(M, P), y), n.b = y += N, n.p = v = P * 8, n.f = _;
				continue;
			}
			if (j == 1) x = b, te = S, O = 9, k = 5;
			else if (j == 2) {
				var ne = w(t, v, 31) + 257, F = w(t, v + 10, 15) + 4, I = ne + w(t, v + 5, 31) + 1;
				v += 14;
				for (var L = new e(I), R = new e(19), z = 0; z < F; ++z) R[a[z]] = w(t, v + z * 3, 7);
				v += F * 3;
				for (var B = C(R), V = (1 << B) - 1, H = g(R, B, 1), z = 0; z < I;) {
					var U = H[w(t, v, V)];
					v += U & 15;
					var M = U >> 4;
					if (M < 16) L[z++] = M;
					else {
						var W = 0, G = 0;
						for (M == 16 ? (G = 3 + w(t, v, 3), v += 2, W = L[z - 1]) : M == 17 ? (G = 3 + w(t, v, 7), v += 3) : M == 18 && (G = 11 + w(t, v, 127), v += 7); G--;) L[z++] = W;
					}
				}
				var K = L.subarray(0, ne), q = L.subarray(ne);
				O = C(K), k = C(q), x = g(K, O, 1), te = g(q, k, 1);
			} else D(1);
			if (v > A) {
				m && D(0);
				break;
			}
		}
		p && h(y + 131072);
		for (var re = (1 << O) - 1, ie = (1 << k) - 1, J = v;; J = v) {
			var W = x[T(t, v) & re], Y = W >> 4;
			if (v += W & 15, v > A) {
				m && D(0);
				break;
			}
			if (W || D(2), Y < 256) o[y++] = Y;
			else if (Y == 256) {
				J = v, x = null;
				break;
			} else {
				var X = Y - 254;
				if (Y > 264) {
					var z = Y - 257, Z = r[z];
					X = w(t, v, (1 << Z) - 1) + c[z], v += Z;
				}
				var Q = te[T(t, v) & ie], ae = Q >> 4;
				Q || D(3), v += Q & 15;
				var q = d[ae];
				if (ae > 3) {
					var Z = i[ae];
					q += T(t, v) & (1 << Z) - 1, v += Z;
				}
				if (v > A) {
					m && D(0);
					break;
				}
				p && h(y + 131072);
				var oe = y + X;
				if (y < q) {
					var se = u - q, ce = Math.min(q, oe);
					for (se + y < 0 && D(3); y < ce; ++y) o[y] = s[se + y];
				}
				for (; y < oe; ++y) o[y] = o[y - q];
			}
		}
		n.l = x, n.p = J, n.b = y, n.f = _, x && (_ = 1, n.m = O, n.d = te, n.n = k);
	} while (!_);
	return y != o.length && f ? E(o, 0, y) : o.subarray(0, y);
}, k = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8;
}, A = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8, e[r + 2] |= n >> 16;
}, j = function(n, r) {
	for (var i = [], a = 0; a < n.length; ++a) n[a] && i.push({
		s: a,
		f: n[a]
	});
	var o = i.length, s = i.slice();
	if (!o) return {
		t: L,
		l: 0
	};
	if (o == 1) {
		var c = new e(i[0].s + 1);
		return c[i[0].s] = 1, {
			t: c,
			l: 1
		};
	}
	i.sort(function(e, t) {
		return e.f - t.f;
	}), i.push({
		s: -1,
		f: 25001
	});
	var l = i[0], u = i[1], d = 0, f = 1, p = 2;
	for (i[0] = {
		s: -1,
		f: l.f + u.f,
		l,
		r: u
	}; f != o - 1;) l = i[i[d].f < i[p].f ? d++ : p++], u = i[d != f && i[d].f < i[p].f ? d++ : p++], i[f++] = {
		s: -1,
		f: l.f + u.f,
		l,
		r: u
	};
	for (var m = s[0].s, a = 1; a < o; ++a) s[a].s > m && (m = s[a].s);
	var h = new t(m + 1), g = M(i[f - 1], h, 0);
	if (g > r) {
		var a = 0, _ = 0, v = g - r, y = 1 << v;
		for (s.sort(function(e, t) {
			return h[t.s] - h[e.s] || e.f - t.f;
		}); a < o; ++a) {
			var b = s[a].s;
			if (h[b] > r) _ += y - (1 << g - h[b]), h[b] = r;
			else break;
		}
		for (_ >>= v; _ > 0;) {
			var x = s[a].s;
			h[x] < r ? _ -= 1 << r - h[x]++ - 1 : ++a;
		}
		for (; a >= 0 && _; --a) {
			var S = s[a].s;
			h[S] == r && (--h[S], ++_);
		}
		g = r;
	}
	return {
		t: new e(h),
		l: g
	};
}, M = function(e, t, n) {
	return e.s == -1 ? Math.max(M(e.l, t, n + 1), M(e.r, t, n + 1)) : t[e.s] = n;
}, N = function(e) {
	for (var n = e.length; n && !e[--n];);
	for (var r = new t(++n), i = 0, a = e[0], o = 1, s = function(e) {
		r[i++] = e;
	}, c = 1; c <= n; ++c) if (e[c] == a && c != n) ++o;
	else {
		if (!a && o > 2) {
			for (; o > 138; o -= 138) s(32754);
			o > 2 && (s(o > 10 ? o - 11 << 5 | 28690 : o - 3 << 5 | 12305), o = 0);
		} else if (o > 3) {
			for (s(a), --o; o > 6; o -= 6) s(8304);
			o > 2 && (s(o - 3 << 5 | 8208), o = 0);
		}
		for (; o--;) s(a);
		o = 1, a = e[c];
	}
	return {
		c: r.subarray(0, i),
		n
	};
}, P = function(e, t) {
	for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
	return n;
}, ne = function(e, t, n) {
	var r = n.length, i = ee(t + 2);
	e[i] = r & 255, e[i + 1] = r >> 8, e[i + 2] = e[i] ^ 255, e[i + 3] = e[i + 1] ^ 255;
	for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
	return (i + 4 + r) * 8;
}, F = function(e, n, o, s, c, l, u, d, f, p, m) {
	k(n, m++, o), ++c[256];
	for (var h = j(c, 15), b = h.t, S = h.l, C = j(l, 15), w = C.t, T = C.l, ee = N(b), E = ee.c, te = ee.n, D = N(w), O = D.c, M = D.n, F = new t(19), I = 0; I < E.length; ++I) ++F[E[I] & 31];
	for (var I = 0; I < O.length; ++I) ++F[O[I] & 31];
	for (var L = j(F, 7), R = L.t, z = L.l, B = 19; B > 4 && !R[a[B - 1]]; --B);
	var V = p + 5 << 3, H = P(c, _) + P(l, v) + u, U = P(c, b) + P(l, w) + u + 14 + 3 * B + P(F, R) + 2 * F[16] + 3 * F[17] + 7 * F[18];
	if (f >= 0 && V <= H && V <= U) return ne(n, m, e.subarray(f, f + p));
	var W, G, K, q;
	if (k(n, m, 1 + (U < H)), m += 2, U < H) {
		W = g(b, S, 0), G = b, K = g(w, T, 0), q = w;
		var re = g(R, z, 0);
		k(n, m, te - 257), k(n, m + 5, M - 1), k(n, m + 10, B - 4), m += 14;
		for (var I = 0; I < B; ++I) k(n, m + 3 * I, R[a[I]]);
		m += 3 * B;
		for (var ie = [E, O], J = 0; J < 2; ++J) for (var Y = ie[J], I = 0; I < Y.length; ++I) {
			var X = Y[I] & 31;
			k(n, m, re[X]), m += R[X], X > 15 && (k(n, m, Y[I] >> 5 & 127), m += Y[I] >> 12);
		}
	} else W = y, G = _, K = x, q = v;
	for (var I = 0; I < d; ++I) {
		var Z = s[I];
		if (Z > 255) {
			var X = Z >> 18 & 31;
			A(n, m, W[X + 257]), m += G[X + 257], X > 7 && (k(n, m, Z >> 23 & 31), m += r[X]);
			var Q = Z & 31;
			A(n, m, K[Q]), m += q[Q], Q > 3 && (A(n, m, Z >> 5 & 8191), m += i[Q]);
		} else A(n, m, W[Z]), m += G[Z];
	}
	return A(n, m, W[256]), m + G[256];
}, I = /*#__PURE__*/ new n([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), L = /*#__PURE__*/ new e(0), R = function(a, o, s, c, u, d) {
	var p = d.z || a.length, m = new e(c + p + 5 * (1 + Math.ceil(p / 7e3)) + u), h = m.subarray(c, m.length - u), g = d.l, _ = (d.r || 0) & 7;
	if (o) {
		_ && (h[0] = d.r >> 3);
		for (var v = I[o - 1], y = v >> 13, b = v & 8191, x = (1 << s) - 1, S = d.p || new t(32768), C = d.h || new t(x + 1), w = Math.ceil(s / 3), T = 2 * w, te = function(e) {
			return (a[e] ^ a[e + 1] << w ^ a[e + 2] << T) & x;
		}, D = new n(25e3), O = new t(288), k = new t(32), A = 0, j = 0, M = d.i || 0, N = 0, P = d.w || 0, L = 0; M + 2 < p; ++M) {
			var R = te(M), z = M & 32767, B = C[R];
			if (S[z] = B, C[R] = z, P <= M) {
				var V = p - M;
				if ((A > 7e3 || N > 24576) && (V > 423 || !g)) {
					_ = F(a, h, 0, D, O, k, j, N, L, M - L, _), N = A = j = 0, L = M;
					for (var H = 0; H < 286; ++H) O[H] = 0;
					for (var H = 0; H < 30; ++H) k[H] = 0;
				}
				var U = 2, W = 0, G = b, K = z - B & 32767;
				if (V > 2 && R == te(M - K)) for (var q = Math.min(y, V) - 1, re = Math.min(32767, M), ie = Math.min(258, V); K <= re && --G && z != B;) {
					if (a[M + U] == a[M + U - K]) {
						for (var J = 0; J < ie && a[M + J] == a[M + J - K]; ++J);
						if (J > U) {
							if (U = J, W = K, J > q) break;
							for (var Y = Math.min(K, J - 2), X = 0, H = 0; H < Y; ++H) {
								var Z = M - K + H & 32767, Q = Z - S[Z] & 32767;
								Q > X && (X = Q, B = Z);
							}
						}
					}
					z = B, B = S[z], K += z - B & 32767;
				}
				if (W) {
					D[N++] = 268435456 | l[U] << 18 | f[W];
					var ae = l[U] & 31, oe = f[W] & 31;
					j += r[ae] + i[oe], ++O[257 + ae], ++k[oe], P = M + U, ++A;
				} else D[N++] = a[M], ++O[a[M]];
			}
		}
		for (M = Math.max(M, P); M < p; ++M) D[N++] = a[M], ++O[a[M]];
		_ = F(a, h, g, D, O, k, j, N, L, M - L, _), g || (d.r = _ & 7 | h[_ / 8 | 0] << 3, _ -= 7, d.h = C, d.p = S, d.i = M, d.w = P);
	} else {
		for (var M = d.w || 0; M < p + g; M += 65535) {
			var se = M + 65535;
			se >= p && (h[_ / 8 | 0] = g, se = p), _ = ne(h, _ + 1, a.subarray(M, se));
		}
		d.i = p;
	}
	return E(m, 0, c + ee(_) + u);
}, z = /*#__PURE__*/ (function() {
	for (var e = /* @__PURE__ */ new Int32Array(256), t = 0; t < 256; ++t) {
		for (var n = t, r = 9; --r;) n = (n & 1 && -306674912) ^ n >>> 1;
		e[t] = n;
	}
	return e;
})(), B = function() {
	var e = -1;
	return {
		p: function(t) {
			for (var n = e, r = 0; r < t.length; ++r) n = z[n & 255 ^ t[r]] ^ n >>> 8;
			e = n;
		},
		d: function() {
			return ~e;
		}
	};
}, V = function() {
	var e = 1, t = 0;
	return {
		p: function(n) {
			for (var r = e, i = t, a = n.length | 0, o = 0; o != a;) {
				for (var s = Math.min(o + 2655, a); o < s; ++o) i += r += n[o];
				r = (r & 65535) + 15 * (r >> 16), i = (i & 65535) + 15 * (i >> 16);
			}
			e = r, t = i;
		},
		d: function() {
			return e %= 65521, t %= 65521, (e & 255) << 24 | (e & 65280) << 8 | (t & 255) << 8 | t >> 8;
		}
	};
}, H = function(t, n, r, i, a) {
	if (!a && (a = { l: 1 }, n.dictionary)) {
		var o = n.dictionary.subarray(-32768), s = new e(o.length + t.length);
		s.set(o), s.set(t, o.length), t = s, a.w = o.length;
	}
	return R(t, n.level == null ? 6 : n.level, n.mem == null ? a.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(t.length))) * 1.5) : 20 : 12 + n.mem, r, i, a);
}, U = function(e, t) {
	var n = {};
	for (var r in e) n[r] = e[r];
	for (var r in t) n[r] = t[r];
	return n;
}, W = function(e, t) {
	return e[t] | e[t + 1] << 8;
}, G = function(e, t) {
	return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, K = function(e, t) {
	return G(e, t) + G(e, t + 4) * 4294967296;
}, q = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
}, re = function(e, t) {
	var n = t.level, r = n == 0 ? 0 : n < 6 ? 1 : n == 9 ? 3 : 2;
	if (e[0] = 120, e[1] = r << 6 | (t.dictionary && 32), e[1] |= 31 - (e[0] << 8 | e[1]) % 31, t.dictionary) {
		var i = V();
		i.p(t.dictionary), q(e, 2, i.d());
	}
}, ie = function(e, t) {
	return ((e[0] & 15) != 8 || e[0] >> 4 > 7 || (e[0] << 8 | e[1]) % 31) && D(6, "invalid zlib data"), (e[1] >> 5 & 1) == +!t && D(6, "invalid zlib data: " + (e[1] & 32 ? "need" : "unexpected") + " dictionary"), (e[1] >> 3 & 4) + 2;
};
function J(e, t) {
	return H(e, t || {}, 0, 0);
}
var Y = /* @__PURE__ */ function() {
	function t(t, n) {
		typeof t == "function" && (n = t, t = {}), this.ondata = n;
		var r = t && t.dictionary && t.dictionary.subarray(-32768);
		this.s = {
			i: 0,
			b: r ? r.length : 0
		}, this.o = new e(32768), this.p = new e(0), r && this.o.set(r);
	}
	return t.prototype.e = function(t) {
		if (this.ondata || D(5), this.d && D(4), !this.p.length) this.p = t;
		else if (t.length) {
			var n = new e(this.p.length + t.length);
			n.set(this.p), n.set(t, this.p.length), this.p = n;
		}
	}, t.prototype.c = function(e) {
		this.s.i = +(this.d = e || !1);
		var t = this.s.b, n = O(this.p, this.s, this.o);
		this.ondata(E(n, t, this.s.b), this.d), this.o = E(n, this.s.b - 32768), this.s.b = this.o.length, this.p = E(this.p, this.s.p / 8 | 0), this.s.p &= 7;
	}, t.prototype.push = function(e, t) {
		this.e(e), this.c(t);
	}, t;
}();
function X(e, t) {
	return O(e, { i: 2 }, t && t.out, t && t.dictionary);
}
function Z(e, t) {
	t ||= {};
	var n = V();
	n.p(e);
	var r = H(e, t, t.dictionary ? 6 : 2, 4);
	return re(r, t), q(r, r.length - 4, n.d()), r;
}
var Q = /* @__PURE__ */ function() {
	function e(e, t) {
		Y.call(this, e, t), this.v = e && e.dictionary ? 2 : 1;
	}
	return e.prototype.push = function(e, t) {
		if (Y.prototype.e.call(this, e), this.v) {
			if (this.p.length < 6 && !t) return;
			this.p = this.p.subarray(ie(this.p, this.v - 1)), this.v = 0;
		}
		t && (this.p.length < 4 && D(6, "invalid zlib data"), this.p = this.p.subarray(0, -4)), Y.prototype.c.call(this, t);
	}, e;
}(), ae = function(t, n, r, i) {
	for (var a in t) {
		var o = t[a], s = n + a, c = i;
		Array.isArray(o) && (c = U(i, o[1]), o = o[0]), ArrayBuffer.isView(o) ? r[s] = [o, c] : (r[s += "/"] = [new e(0), c], ae(o, s, r, i));
	}
}, oe = typeof TextEncoder < "u" && /*#__PURE__*/ new TextEncoder(), se = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	se.decode(L, { stream: !0 });
} catch {}
var ce = function(e) {
	for (var t = "", n = 0;;) {
		var r = e[n++], i = (r > 127) + (r > 223) + (r > 239);
		if (n + i > e.length) return {
			s: t,
			r: E(e, n - 1)
		};
		i ? i == 3 ? (r = ((r & 15) << 18 | (e[n++] & 63) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) - 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023)) : i & 1 ? t += String.fromCharCode((r & 31) << 6 | e[n++] & 63) : t += String.fromCharCode((r & 15) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) : t += String.fromCharCode(r);
	}
};
function le(t, n) {
	if (n) {
		for (var r = new e(t.length), i = 0; i < t.length; ++i) r[i] = t.charCodeAt(i);
		return r;
	}
	if (oe) return oe.encode(t);
	for (var a = t.length, o = new e(t.length + (t.length >> 1)), s = 0, c = function(e) {
		o[s++] = e;
	}, i = 0; i < a; ++i) {
		if (s + 5 > o.length) {
			var l = new e(s + 8 + (a - i << 1));
			l.set(o), o = l;
		}
		var u = t.charCodeAt(i);
		u < 128 || n ? c(u) : u < 2048 ? (c(192 | u >> 6), c(128 | u & 63)) : u > 55295 && u < 57344 ? (u = 65536 + (u & 1047552) | t.charCodeAt(++i) & 1023, c(240 | u >> 18), c(128 | u >> 12 & 63), c(128 | u >> 6 & 63), c(128 | u & 63)) : (c(224 | u >> 12), c(128 | u >> 6 & 63), c(128 | u & 63));
	}
	return E(o, 0, s);
}
function ue(e, t) {
	if (t) {
		for (var n = "", r = 0; r < e.length; r += 16384) n += String.fromCharCode.apply(null, e.subarray(r, r + 16384));
		return n;
	}
	if (se) return se.decode(e);
	var i = ce(e), a = i.s, n = i.r;
	return n.length && D(8), a;
}
var de = function(e, t) {
	return t + 30 + W(e, t + 26) + W(e, t + 28);
}, fe = function(e, t, n) {
	var r = W(e, t + 28), i = W(e, t + 30), a = ue(e.subarray(t + 46, t + 46 + r), !(W(e, t + 8) & 2048)), o = t + 46 + r, s = pe(e, o, i, n, G(e, t + 20), G(e, t + 24), G(e, t + 42)), c = s[0], l = s[1], u = s[2];
	return [
		W(e, t + 10),
		c,
		l,
		a,
		o + i + W(e, t + 32),
		u
	];
}, pe = function(e, t, n, r, i, a, o) {
	var s = i == 4294967295, c = a == 4294967295, l = o == 4294967295, u = t + n, d = s + c + l;
	if (r && d) {
		for (; t + 4 < u; t += 4 + W(e, t + 2)) if (W(e, t) == 1) return [
			s ? K(e, t + 4 + 8 * c) : i,
			c ? K(e, t + 4) : a,
			l ? K(e, t + 4 + 8 * (c + s)) : o,
			1
		];
		r < 2 && D(13);
	}
	return [
		i,
		a,
		o,
		0
	];
}, me = function(e) {
	var t = 0;
	if (e) for (var n in e) {
		var r = e[n].length;
		r > 65535 && D(9), t += r + 4;
	}
	return t;
}, he = function(e, t, n, r, i, a, o, s) {
	var c = r.length, l = n.extra, u = s && s.length, d = me(l);
	q(e, t, o == null ? 67324752 : 33639248), t += 4, o != null && (e[t++] = 20, e[t++] = n.os), e[t] = 20, t += 2, e[t++] = n.flag << 1 | (a < 0 && 8), e[t++] = i && 8, e[t++] = n.compression & 255, e[t++] = n.compression >> 8;
	var f = new Date(n.mtime == null ? Date.now() : n.mtime), p = f.getFullYear() - 1980;
	if ((p < 0 || p > 119) && D(10), q(e, t, p << 25 | f.getMonth() + 1 << 21 | f.getDate() << 16 | f.getHours() << 11 | f.getMinutes() << 5 | f.getSeconds() >> 1), t += 4, a != -1 && (q(e, t, n.crc), q(e, t + 4, a < 0 ? -a - 2 : a), q(e, t + 8, n.size)), q(e, t + 12, c), q(e, t + 14, d), t += 16, o != null && (q(e, t, u), q(e, t + 6, n.attrs), q(e, t + 10, o), t += 14), e.set(r, t), t += c, d) for (var m in l) {
		var h = l[m], g = h.length;
		q(e, t, +m), q(e, t + 2, g), e.set(h, t + 4), t += 4 + g;
	}
	return u && (e.set(s, t), t += u), t;
}, ge = function(e, t, n, r, i) {
	q(e, t, 101010256), q(e, t + 8, n), q(e, t + 10, n), q(e, t + 12, r), q(e, t + 16, i);
};
function _e(t, n) {
	n ||= {};
	var r = {}, i = [];
	ae(t, "", r, n);
	var a = 0, o = 0;
	for (var s in r) {
		var c = r[s], l = c[0], u = c[1], d = u.level == 0 ? 0 : 8, f = le(s), p = f.length, m = u.comment, h = m && le(m), g = h && h.length, _ = me(u.extra);
		p > 65535 && D(11);
		var v = d ? J(l, u) : l, y = v.length, b = B();
		b.p(l), i.push(U(u, {
			size: l.length,
			crc: b.d(),
			c: v,
			f,
			m: h,
			u: p != s.length || h && m.length != g,
			o: a,
			compression: d
		})), a += 30 + p + _ + y, o += 76 + 2 * (p + _) + (g || 0) + y;
	}
	for (var x = new e(o + 22), S = a, C = o - a, w = 0; w < i.length; ++w) {
		var f = i[w];
		he(x, f.o, f, f.f, f.u, f.c.length);
		var T = 30 + f.f.length + me(f.extra);
		x.set(f.c, f.o + T), he(x, a, f, f.f, f.u, f.c.length, f.o, f.m), a += 16 + T + (f.m ? f.m.length : 0);
	}
	return ge(x, a, i.length, C, S), x;
}
function ve(t, n) {
	for (var r = {}, i = t.length - 22; G(t, i) != 101010256; --i) (!i || t.length - i > 65558) && D(13);
	var a = W(t, i + 8);
	if (!a) return {};
	var o = G(t, i + 16), s = G(t, i - 20) == 117853008;
	if (s) {
		var c = G(t, i - 12);
		s = G(t, c) == 101075792, s && (a = G(t, c + 32), o = G(t, c + 48));
	}
	for (var l = n && n.filter, u = 0; u < a; ++u) {
		var d = fe(t, o, s), f = d[0], p = d[1], m = d[2], h = d[3], g = d[4], _ = d[5], v = de(t, _);
		o = g, (!l || l({
			name: h,
			size: p,
			originalSize: m,
			compression: f
		})) && (f ? f == 8 ? r[h] = X(t.subarray(v, v + p), { out: new e(m) }) : D(14, "unknown compression type " + f) : r[h] = E(t, v, v + p));
	}
	return r;
}
//#endregion
//#region src/lib/hwp/binary.js
var ye = {
	file: 33554432,
	expanded: 100663296,
	output: 268435456,
	records: 2e6,
	depth: 64,
	cells: 2e4,
	documentCells: 5e5,
	attributes: 1e6
}, be = "This Hanword document has more table cells than can be imported.", xe = class extends Error {
	constructor(e) {
		super(e), this.name = "HwpError";
	}
};
function $(e, t = "This Hanword file is damaged or incomplete.") {
	if (!e) throw new xe(t);
}
var Se = class {
	constructor(e) {
		this.bytes = e, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.pos = 0;
	}
	take(e) {
		$(Number.isSafeInteger(e) && e >= 0 && this.pos + e <= this.bytes.length);
		let t = this.pos;
		return this.pos += e, t;
	}
	u8() {
		return this.view.getUint8(this.take(1));
	}
	i8() {
		return this.view.getInt8(this.take(1));
	}
	u16() {
		return this.view.getUint16(this.take(2), !0);
	}
	u32() {
		return this.view.getUint32(this.take(4), !0);
	}
	i32() {
		return this.view.getInt32(this.take(4), !0);
	}
	skip(e) {
		this.take(e);
	}
	string() {
		let e = this.u16() * 2;
		return new TextDecoder("utf-16le").decode(this.bytes.subarray(this.take(e), this.pos));
	}
	get remaining() {
		return this.bytes.length - this.pos;
	}
};
function Ce(e) {
	let t = new Uint8Array(e.reduce((e, t) => e + t.length, 0)), n = 0;
	for (let r of e) t.set(r, n), n += r.length;
	return t;
}
function we() {
	let e = 0;
	return (t) => {
		e += t, $(e <= ye.expanded, "This Hanword file expands beyond the 96 MB import limit.");
	};
}
function Te(e, t) {
	let n = [];
	try {
		let r = new Y((e) => {
			t(e.length), n.push(e);
		});
		for (let t = 0; t < e.length; t += 1024) r.push(e.subarray(t, t + 1024), t + 1024 >= e.length);
		return $(e.length > 0), Ce(n);
	} catch (e) {
		throw e instanceof xe ? e : new xe("The compressed Hanword document data is damaged.");
	}
}
function Ee(e) {
	$(e.length >= 512), $([
		208,
		207,
		17,
		224,
		161,
		177,
		26,
		225
	].every((t, n) => e[n] === t), "This is not an HWP 5 document.");
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = (e) => t.getUint16(e, !0), r = (e) => t.getUint32(e, !0), i = n(26), a = n(30), o = 2 ** a;
	$(n(28) === 65534 && (i === 3 && a === 9 || i === 4 && a === 12) && n(32) === 6 && r(56) === 4096), $(e.length % o === 0);
	let s = e.length / o - 1, c = 4294967295, l = (t) => ($(t < s), e.subarray((t + 1) * o, (t + 2) * o)), u = (e) => {
		let t = new Se(e), n = [];
		for (; t.remaining;) n.push(t.u32());
		return n;
	}, d = r(44), f = r(72);
	$(d > 0 && d <= s && f <= s);
	let p = [];
	for (let e = 76; e < 512; e += 4) r(e) !== c && p.push(r(e));
	let m = r(68), h = /* @__PURE__ */ new Set();
	for (let e = 0; e < f; e++) {
		$(!h.has(m)), h.add(m);
		let e = u(l(m));
		m = e.pop(), p.push(...e.filter((e) => e !== c));
	}
	$(p.length === d && new Set(p).size === d);
	let g = p.flatMap((e) => u(l(e)));
	function _(e, t, n, r, i = o) {
		if (r === 0) return /* @__PURE__ */ new Uint8Array();
		let a = /* @__PURE__ */ new Set(), c = [], l = e;
		for (; l !== 4294967294;) $(l < t.length && !a.has(l) && a.size < o / i * s), a.add(l), c.push(n(l)), l = t[l], r !== void 0 && $(c.length <= Math.ceil(r / i));
		r !== void 0 && $(c.length === Math.ceil(r / i));
		let u = Ce(c);
		return r === void 0 ? u : u.subarray(0, r);
	}
	let v = _(r(48), g, l), y = [];
	for (let e = 0; e + 128 <= v.length; e += 128) {
		let t = new Se(v.subarray(e, e + 128));
		t.pos = 64;
		let n = t.u16(), r = t.u8();
		t.skip(1);
		let a = t.u32(), o = t.u32(), s = t.u32();
		t.pos = 116;
		let c = t.u32(), l = t.u32(), u = t.u32();
		r && $(n >= 2 && n <= 64 && n % 2 == 0 && (!u || i === 3) && l <= ye.file), y.push({
			name: new TextDecoder("utf-16le").decode(t.bytes.subarray(0, Math.max(0, n - 2))),
			type: r,
			left: a,
			right: o,
			child: s,
			start: c,
			size: l
		});
	}
	$(y[0]?.type === 5);
	let b = r(64);
	$(b <= s);
	let x = u(_(r(60), g, l, b * o)), S = y[0], C = _(S.start, g, l, S.size), w = /* @__PURE__ */ new Map(), T = /* @__PURE__ */ new Set([0]), ee = [[
		S.child,
		"",
		0
	]];
	for (; ee.length;) {
		let [e, t, n] = ee.pop();
		if (e === c) continue;
		$(e < y.length && !T.has(e) && n <= ye.depth), T.add(e);
		let r = y[e];
		$(r.type === 1 || r.type === 2), $(r.name && !/[\\/]/.test(r.name)), ee.push([
			r.left,
			t,
			n
		], [
			r.right,
			t,
			n
		]);
		let i = t + r.name;
		r.type === 1 ? ee.push([
			r.child,
			i + "/",
			n + 1
		]) : ($(!w.has(i)), w.set(i, r));
	}
	return {
		names: [...w.keys()],
		read(e) {
			let t = w.get(e);
			return $(t, `The Hanword document is missing ${e}.`), t.size >= 4096 ? _(t.start, g, l, t.size) : _(t.start, x, (e) => ($((e + 1) * 64 <= C.length), C.subarray(e * 64, (e + 1) * 64)), t.size, 64);
		}
	};
}
function De(e, t = () => {}) {
	let n = new Se(e), r = {
		children: [],
		level: -1
	}, i = [r], a = 0;
	for (; n.remaining;) {
		$(++a <= ye.records), t();
		let r = n.u32(), o = r & 1023, s = r >>> 10 & 1023, c = r >>> 20 == 4095 ? n.u32() : r >>> 20;
		$(s <= ye.depth);
		let l = e.subarray(n.take(c), n.pos);
		for (; i.at(-1).level >= s;) i.pop();
		$(s <= i.at(-1).level + 1);
		let u = {
			tag: o,
			level: s,
			data: l,
			children: []
		};
		i.at(-1).children.push(u), i.push(u);
	}
	return r.children;
}
//#endregion
export { we as a, Te as c, Q as d, le as f, Z as h, be as i, Ce as l, _e as m, ye as n, $ as o, ve as p, Se as r, Ee as s, xe as t, De as u };
