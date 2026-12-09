//#region src/core/emf.js
function e(e) {
	if (!(e instanceof Uint8Array) || e.length < 88 || e.length > 16777216) return null;
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = (e) => t.getUint32(e, !0), r = (e) => t.getInt32(e, !0), i = () => {
		throw Error("Unsupported or invalid EMF");
	}, a = (e) => "#" + [
		e & 255,
		e >>> 8 & 255,
		e >>> 16 & 255
	].map((e) => e.toString(16).padStart(2, "0")).join(""), o = (e) => ((!Number.isFinite(e) || Math.abs(e) > 1e9) && i(), String(Math.round(e * 1e6) / 1e6));
	try {
		if (n(0) !== 1 || n(4) < 88 || n(40) !== 1179469088 || n(48) !== e.length || n(52) > 5e4) return null;
		let s = r(8), c = r(12), l = r(16) - s + 1, u = r(20) - c + 1;
		if (l <= 0 || u <= 0 || l > 1e7 || u > 1e7) return null;
		let d = t.getUint16(56, !0);
		if (!d || d > 4096) return null;
		let f = /* @__PURE__ */ new Map(), p = [], m = {
			kind: "brush",
			color: "#ffffff"
		}, h = {
			kind: "pen",
			color: "#000000",
			width: 1
		}, g = 1, _ = [0, 0], v = [0, 0], y = [1, 1], b = [1, 1], x = "evenodd", S = [0, 0], C = S, w = null, T = !1, E = 0, D = 0, O = 0, k = !1, A = () => g === 1 ? [1, 1] : b.map((e, t) => e / y[t]), j = (e, t) => {
			let n = A();
			return [e, t].map((e, t) => Number(o((e - _[t]) * n[t] + v[t])));
		}, M = (e) => j(...e).map(o).join(" "), N = (e, t, n) => {
			if (!e.length) return;
			let r = h.width;
			if (n && h.color !== "none" && h.geometric) {
				let [e, t] = A().map(Math.abs);
				Math.abs(e - t) > 1e-9 && i(), r *= e;
			}
			let a = `<path d="${e.join(" ")}" fill="${t ? m.color : "none"}" fill-rule="${x}" stroke="${n ? h.color : "none"}" stroke-width="${o(r)}" stroke-linecap="${h.cap || "round"}" stroke-linejoin="${h.join || "round"}"/>`;
			D += a.length, (D > 2097152 || p.length >= 2e4) && i(), p.push(a);
		}, P = (e, t) => {
			(!e || e >= d || f.has(e)) && i(), f.set(e, t);
		}, F = (e) => e <= 5 ? {
			kind: "brush",
			color: [
				"#ffffff",
				"#c0c0c0",
				"#808080",
				"#404040",
				"#000000",
				"none"
			][e]
		} : e <= 8 ? {
			kind: "pen",
			color: [
				"#ffffff",
				"#000000",
				"none"
			][e - 6],
			width: 1
		} : null;
		for (let o = 0; o < e.length;) {
			(o + 8 > e.length || ++O > 5e4) && i();
			let s = n(o), c = n(o + 4), l = o + c;
			(c < 8 || c % 4 || l > e.length) && i();
			let u = (e) => {
				c < e && i();
			}, d = (e) => (u(e + 4), n(o + e)), p = (e) => (u(e + 8), [r(o + e), r(o + e + 4)]), D = (e, n) => ((!n || (E += n) > 1e5 || e + n * 4 > c) && i(), Array.from({ length: n }, (n, r) => [t.getInt16(o + e + r * 4, !0), t.getInt16(o + e + r * 4 + 2, !0)]));
			switch (s) {
				case 1:
					o && i();
					break;
				case 14:
					u(20), (l !== e.length || T || O !== n(52)) && i(), k = !0;
					break;
				case 17:
					g = d(8), [1, 8].includes(g) || i();
					break;
				case 18:
					[1, 2].includes(d(8)) || i();
					break;
				case 19:
					[1, 2].includes(d(8)) || i(), x = d(8) === 2 ? "nonzero" : "evenodd";
					break;
				case 9:
				case 11: {
					let e = p(8);
					(!e[0] || !e[1]) && i(), g !== 1 && (s === 9 ? y = e : b = e);
					break;
				}
				case 10:
					_ = p(8);
					break;
				case 12:
					v = p(8);
					break;
				case 39: {
					u(24);
					let e = d(12);
					[0, 1].includes(e) || i(), P(d(8), {
						kind: "brush",
						color: e === 1 ? "none" : a(d(16))
					});
					break;
				}
				case 38:
				case 95: {
					u(s === 38 ? 28 : 52);
					let e = s === 95, t = d(e ? 28 : 12), n = t & 15;
					(![0, 5].includes(n) || t & -78608) && i(), e && (d(16) || d(24) || d(36) || d(48)) && i();
					let r = [
						"round",
						"square",
						"butt"
					][t >>> 8 & 15], o = [
						"round",
						"bevel",
						"miter"
					][t >>> 12 & 15];
					(!r || !o) && i(), P(d(8), {
						kind: "pen",
						color: n === 5 ? "none" : a(d(e ? 40 : 24)),
						width: Math.max(1, d(e ? 32 : 16)),
						geometric: !!(t & 65536),
						cap: r,
						join: o
					});
					break;
				}
				case 37: {
					let e = d(8), t = e & 2147483648 ? F(e & 2147483647) : f.get(e);
					t || i(), t.kind === "brush" ? m = t : h = t;
					break;
				}
				case 40:
					f.delete(d(8));
					break;
				case 59:
					w = [], T = !0;
					break;
				case 60:
					T || i(), T = !1;
					break;
				case 61:
					T || i(), w.push("Z"), S = C;
					break;
				case 62:
				case 63:
				case 64:
					u(24), (T || !w) && i(), s === 63 && i(), N(w, s === 62, s === 64), w = null;
					break;
				case 27:
					S = p(8), C = S, T && w.push("M " + M(S));
					break;
				case 88: {
					let e = d(24), t = D(28, e), n = T ? w : ["M " + M(S)];
					T && !n.length && n.push("M " + M(S));
					for (let r = 0; r + 2 < e; r += 3) n.push("C " + t.slice(r, r + 3).map(M).join(" ")), S = t[r + 2];
					T || N(n, !1, !0);
					break;
				}
				case 91: {
					let e = d(24), t = d(28);
					(!e || e > 2e4 || 32 + e * 4 > c) && i();
					let n = D(32 + e * 4, t), r = [], a = 0;
					for (let o = 0; o < e; o++) {
						let e = d(32 + o * 4);
						(e < 2 || a + e > t) && i();
						for (let t = 0; t < e; t++) r.push((t ? "L " : "M ") + M(n[a++]));
						r.push("Z");
					}
					if (a !== t && i(), T) for (let e of r) w.push(e);
					else N(r, !0, !0);
					break;
				}
				default: i();
			}
			o = l;
		}
		return k && p.length ? `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${u}" viewBox="${s} ${c} ${l} ${u}">${p.join("")}</svg>` : null;
	} catch {
		return null;
	}
}
//#endregion
export { e as emfSvg };
