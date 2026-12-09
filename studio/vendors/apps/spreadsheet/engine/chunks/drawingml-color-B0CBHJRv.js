//#region src/core/picture-geometry.js
function e(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	for (let n of [
		"l",
		"t",
		"r",
		"b"
	]) {
		let r = e[n];
		Number.isFinite(r) && r !== 0 && r >= -21474.83648 && r <= 21474.83647 && (t[n] = r);
	}
	return Object.keys(t).length ? t : null;
}
function t(t) {
	return e(Object.fromEntries(Object.entries(t || {}).map(([e, t]) => [e, /%$/.test(t) ? Number(t.slice(0, -1)) / 100 : Number(t) / 1e5])));
}
function n(e) {
	let t = (e) => ({
		x: e?.l || 0,
		y: e?.t || 0,
		w: 1 - (e?.l || 0) - (e?.r || 0),
		h: 1 - (e?.t || 0) - (e?.b || 0)
	}), n = t(e.srcRect), r = t(e.fillRect);
	if (n.w <= 0 || n.h <= 0 || r.w <= 0 || r.h <= 0) return null;
	let i = r.w / n.w, a = r.h / n.h;
	return {
		source: n,
		fill: r,
		x: r.x - n.x * i,
		y: r.y - n.y * a,
		w: i,
		h: a
	};
}
//#endregion
//#region src/core/drawingml-color.js
function r(e, t) {
	let n = [
		1,
		3,
		5
	].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), r = (e) => Math.max(0, Math.min(1, e)), i = () => {
		let e = Math.max(...n), t = Math.min(...n), r = e - t, i = (e + t) / 2;
		return {
			h: r ? e === n[0] ? ((n[1] - n[2]) / r + 6) % 6 : e === n[1] ? (n[2] - n[0]) / r + 2 : (n[0] - n[1]) / r + 4 : 0,
			s: r ? r / (1 - Math.abs(2 * i - 1)) : 0,
			l: i
		};
	};
	for (let e of t || []) {
		let t = Number(e.attrs?.val) / 1e5;
		if (Number.isFinite(t)) {
			if (e.name === "tint") n = n.map((e) => r(e * t + (1 - t)));
			else if (e.name === "shade") n = n.map((e) => r(e * t));
			else if (/^(lum|sat)(Mod|Off)?$/.test(e.name)) {
				let a = i(), o = e.name.startsWith("lum") ? "l" : "s";
				a[o] = r(e.name.endsWith("Mod") ? a[o] * t : e.name.endsWith("Off") ? a[o] + t : t);
				let s = (1 - Math.abs(2 * a.l - 1)) * a.s, c = s * (1 - Math.abs(a.h % 2 - 1)), l = a.l - s / 2;
				n = [
					[
						s,
						c,
						0
					],
					[
						c,
						s,
						0
					],
					[
						0,
						s,
						c
					],
					[
						0,
						c,
						s
					],
					[
						c,
						0,
						s
					],
					[
						s,
						0,
						c
					]
				][Math.floor(a.h) % 6].map((e) => e + l);
			}
		}
	}
	return "#" + n.map((e) => Math.round(r(e) * 255).toString(16).padStart(2, "0")).join("");
}
//#endregion
export { t as i, n, e as r, r as t };
