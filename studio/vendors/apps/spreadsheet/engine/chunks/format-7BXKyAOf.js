//#region src/core/font-color.js
var e = "000000 FFFFFF FF0000 00FF00 0000FF FFFF00 FF00FF 00FFFF 000000 FFFFFF FF0000 00FF00 0000FF FFFF00 FF00FF 00FFFF 800000 008000 000080 808000 800080 008080 C0C0C0 808080 9999FF 993366 FFFFCC CCFFFF 660066 FF8080 0066CC CCCCFF 000080 FF00FF FFFF00 00FFFF 800080 800000 008080 0000FF 00CCFF CCFFFF CCFFCC FFFF99 99CCFF FF99CC CC99FF FFCC99 3366FF 33CCCC 99CC00 FFCC00 FF9900 FF6600 666699 969696 003366 339966 003300 333300 993300 993366 333399 333333".split(" "), t = Object.freeze({
	theme: 1,
	base: "#000000",
	rgb: "#000000"
}), n = /* @__PURE__ */ new WeakSet(), r = /^#[\da-f]{6}$/i;
function i(e) {
	if (e && typeof e == "object" && n.has(e) || e === "windowtext") return e;
	if (typeof e == "string") return r.test(e) ? e : null;
	if (!e || typeof e != "object" || typeof e.rgb != "string" || typeof e.base != "string" || !r.test(e.rgb) || !r.test(e.base)) return null;
	let t = Object.hasOwn(e, "theme") ? "theme" : "indexed", i = e[t];
	if (!Number.isInteger(i) || i < 0 || i >= (t === "theme" ? 12 : 64) || e.tint != null && (!Number.isFinite(e.tint) || e.tint < -1 || e.tint > 1)) return null;
	let a = e.base.toLowerCase(), o = e.tint || 0, s = Object.freeze({
		[t]: i,
		base: a,
		rgb: o ? `#${l(a.slice(1), o)}` : a,
		...o ? { tint: o } : {}
	});
	return n.add(s), s;
}
function a(e) {
	return e && typeof e == "object" ? typeof e.rgb == "string" && r.test(e.rgb) ? e.rgb : null : typeof e == "string" && (e === "windowtext" || /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(e)) ? e : null;
}
function o(e, t) {
	return e === t ? !0 : typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : !e || !t || typeof e != "object" || typeof t != "object" ? !1 : e.theme === t.theme && e.indexed === t.indexed && e.base === t.base && (e.tint || 0) === (t.tint || 0);
}
function s(e, t) {
	let n = i(e);
	if (!n || typeof n != "object") return n;
	let r = "theme" in n ? "theme" : "indexed";
	return (t?.[r]?.[n[r]] || u[r][n[r]]) === n.base ? n : n.rgb;
}
function c(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	for (let n of ["theme", "indexed"]) {
		if (!Array.isArray(e[n])) continue;
		let i = n === "theme" ? 12 : 64;
		t[n] = e[n].slice(0, i).map((e) => typeof e == "string" && r.test(e) ? e.toLowerCase() : null);
	}
	return Object.keys(t).length ? t : null;
}
function l(e, t) {
	let n = [
		0,
		2,
		4
	].map((t) => parseInt(e.slice(t, t + 2), 16) / 255), r = Math.max(...n), i = Math.min(...n), a = r - i, o = (r + i) / 2, s = a ? a / (1 - Math.abs(2 * o - 1)) : 0, c = a ? r === n[0] ? ((n[1] - n[2]) / a + 6) % 6 : r === n[1] ? (n[2] - n[0]) / a + 2 : (n[0] - n[1]) / a + 4 : 0, l = t < 0 ? o * (1 + t) : o + (1 - o) * t, u = (1 - Math.abs(2 * l - 1)) * s, d = u * (1 - Math.abs(c % 2 - 1)), f = l - u / 2;
	return [
		[
			u,
			d,
			0
		],
		[
			d,
			u,
			0
		],
		[
			0,
			u,
			d
		],
		[
			0,
			d,
			u
		],
		[
			d,
			0,
			u
		],
		[
			u,
			0,
			d
		]
	][Math.floor(c) % 6].map((e) => Math.round((e + f) * 255).toString(16).padStart(2, "0")).join("");
}
var u = Object.freeze({
	theme: Object.freeze("FFFFFF 000000 EEECE1 1F497D 4F81BD C0504D 9BBB59 8064A2 4BACC6 F79646 0000FF 800080".split(" ").map((e) => `#${e.toLowerCase()}`)),
	indexed: Object.freeze(e.map((e) => `#${e.toLowerCase()}`))
});
function d(e) {
	let t = c(e);
	return Object.fromEntries(Object.entries(u).map(([e, n]) => [e, n.map((n, r) => t?.[e]?.[r] || n)]));
}
//#endregion
//#region src/core/hijri.js
var f = 864e5, p = Date.UTC(622, 6, 18), m = (e) => 354 * (e - 1) + Math.floor((11 * e + 4) / 30);
function h(e) {
	let t = Math.round((Date.UTC(e.y, e.m - 1, Math.max(1, e.d)) - p) / f), n = Math.floor(t * 30 / 10631) + 1;
	for (; m(n) > t;) n--;
	for (; m(n + 1) <= t;) n++;
	let r = t - m(n), i = 1;
	for (; i < 12 && r >= Math.ceil(29.5 * i);) i++;
	return {
		...e,
		y: n,
		m: i,
		d: r - Math.ceil(29.5 * (i - 1)) + 1
	};
}
var g = [
	"محرم",
	"صفر",
	"ربيع\xA0الأول",
	"ربيع\xA0الثاني",
	"جمادى\xA0الأولى",
	"جمادى\xA0الثانية",
	"رجب",
	"شعبان",
	"رمضان",
	"شوال",
	"ذو\xA0القعدة",
	"ذو\xA0الحجة"
], _ = [
	"الأحد",
	"الإثنين",
	"الثلاثاء",
	"الأربعاء",
	"الخميس",
	"الجمعة",
	"السبت"
], v = [
	"AlAhad",
	"AlEthnien",
	"AthThulatha",
	"AlArbia'a",
	"AlKhamis",
	"AlJumaa",
	"AsSabt"
], y = [
	"ムハッラム",
	"サフアル",
	"ラビー・ウル・アウワル",
	"ラビー・ウッ・サーニー",
	"ジュマーダル・アウワル",
	"ジュマーダッサーニー",
	"ラジャブ",
	"シャアバーン",
	"ラマダーン",
	"シャウワール",
	"ズル・カイダ",
	"ズル・ヒッジャ"
], b = [
	"อา.",
	"จ.",
	"อ.",
	"พ.",
	"พฤ.",
	"ศ.",
	"ส."
], x = [
	"Mhrm.",
	"Safr.",
	"Rab. I",
	"Rab. II",
	"Jmd. I",
	"Jmd. II",
	"Rajb.",
	"Shbn.",
	"Rmdn.",
	"Shwl.",
	"Dhuʻl-Q.",
	"Dhuʻl-H."
], S = /* @__PURE__ */ new Set([
	"de",
	"it",
	"pt",
	"da",
	"ko",
	"el",
	"bg",
	"ca",
	"ro",
	"sl",
	"et",
	"lv",
	"lt",
	"vi"
]), C = [
	"मुहर्रम",
	"सफ़र",
	"रबी अलअव्वल",
	"रबी अस्सानी",
	"जुमादा अलअव्वल",
	"जुमादा अस्सानी",
	"रजब",
	"शाबान",
	"रमज़ान",
	"शव्वाल",
	"ज़ू अलक़ादा",
	"ज़ू अलहिज्जा"
], w = [
	"मुह॰",
	"सफ़र",
	"रबी १",
	"रबी २",
	"जुमा॰ १",
	"जुमा॰ २",
	"रजब",
	"शाब॰",
	"रमज़॰",
	"शव्व॰",
	"ज़ू क़॰",
	"ज़ू हि॰"
], T = [
	"de muharram",
	"de safar",
	"de rabiʻ I",
	"de rabiʻ II",
	"de jumada I",
	"de jumada II",
	"de rajab",
	"de shaʻban",
	"de ramadan",
	"de shawwal",
	"de dhuʻl-qiʻdah",
	"de dhuʻl-hijjah"
], E = [
	"محرم",
	"صفر",
	"ربيع الأول",
	"ربيع الآخرة",
	"جمادى الأولى",
	"جمادى الآخرة",
	"رجب",
	"شعبان",
	"رمضان",
	"شوال",
	"ذو القعدة",
	"ذو الحجة"
], D = [
	"محرم",
	"صفر",
	"ربیع الاول",
	"ربیع الثانی",
	"جمادی الاول",
	"جمادی الثانی",
	"رجب",
	"شعبان",
	"رمضان",
	"شوال",
	"ذی القعده",
	"ذی الحجه"
], O = [
	"يكشنبه",
	"دوشنبه",
	"سه\xA0شنبه",
	"چهارشنبه",
	"پنجشنبه",
	"جمعه",
	"شنبه"
], k = [
	"يکشنبه",
	"دوشنبه",
	"سه شنبه",
	"چهار شنبه",
	"پنجشنبه",
	"جمعه",
	"شنبه"
], A = [
	"محرّم",
	"صفر",
	"ربیع الأوّل",
	"ربیع الثانی",
	"جمادى الأول",
	"جمادى الثانی",
	"رجب",
	"شعبان",
	"رمضان",
	"شوّال",
	"ذو القعد",
	"ذو الحجّ"
], j = [
	"اتوار",
	"پير",
	"منگل",
	"بدھ",
	"جمعرات",
	"جمعه",
	"هفته"
], M = [
	"محرم",
	"صفر",
	"ربیع الاول",
	"ربیع الثانی",
	"جمادی الاول",
	"جمادی الثانی",
	"رجب",
	"شعبان",
	"رمضان",
	"شوال",
	"ذو القعدہ",
	"ذو الحجہ"
], N = [
	"محرم",
	"صفر",
	"ربیع ۱",
	"ربیع ۲",
	"جما ۱",
	"جما ۲",
	"رجب",
	"شعبان",
	"رمضان",
	"شوال",
	"ذو ق",
	"ذو ح"
], P = {
	short: [
		"Min",
		"Sen",
		"Sel",
		"Rab",
		"Kam",
		"Jum",
		"Sab"
	],
	long: [
		"Ahad",
		"Senin",
		"Selasa",
		"Rabu",
		"Kamis",
		"Jumat",
		"Sabtu"
	]
}, F = /* @__PURE__ */ new Map();
function ee(e, t) {
	let n = (e || "").toLowerCase(), r = `${t ? 23 : 6}:${n}`;
	if (F.has(r)) return F.get(r);
	let i = n.split("-")[0], a = /^zh-(?:hant|tw|hk|mo)(?:-|$)/.test(n), o, s;
	if (!e || i === "ar") o = !t && /^ar-(?:eg|ly|dz)(?:-|$)/.test(n) ? E : g, s = o;
	else if (i === "fa") s = o = t ? g : D;
	else if (i === "ur") o = t ? M : A, s = t ? N : o;
	else if (i === "ja") s = o = y;
	else if (i === "hi") o = C, s = w;
	else {
		let n = Intl.DateTimeFormat.supportedLocalesOf([e]).length ? e : "en-US", r = (e) => {
			let t = new Intl.DateTimeFormat(n, {
				calendar: "islamic-tbla",
				month: e,
				timeZone: "UTC"
			});
			return Array.from({ length: 12 }, (e, n) => t.formatToParts(new Date(p + (Math.ceil(29.5 * n) + 14) * f)).find((e) => e.type === "month").value);
		};
		o = i === "ca" ? T : r("long"), a && (o = o.map((e) => e.replace(/ (I{1,2})$/, "$1"))), i === "bn" && (o = o.map((e, t) => t === 0 ? "মহররম" : e)), i === "tr" && !t && (o = o.map((e, t) => t === 2 ? "Rebiyülevvel" : t === 3 ? "Rebiyülahir" : e)), S.has(i) || a ? s = x : [
			"sv",
			"fi",
			"bn"
		].includes(i) || !t && ["tr", "id"].includes(i) ? s = o : (s = r("short"), i === "pl" && (s = s.map((e, t) => [
			0,
			1,
			2,
			3,
			8
		].includes(t) ? x[t] : e)), i === "hu" && (s = s.map((e, t) => t === 2 ? "Rébi I" : t === 3 ? "Rébi II" : e)));
	}
	let c = {
		short: s,
		long: o,
		shortInDate: s,
		inDate: o
	};
	return F.size >= 128 && F.clear(), F.set(r, c), c;
}
function I(e, t, n, r = !1) {
	let i = !e || /^ar(-|$)/i.test(e);
	return {
		months: ee(t ? null : e, r),
		days: i ? {
			short: _,
			long: _
		} : /^fa(-|$)/i.test(e) ? {
			short: r ? k : O,
			long: r ? k : O
		} : !r && /^ur(-|$)/i.test(e) ? {
			short: j,
			long: j
		} : r && /^id(-|$)/i.test(e) ? P : !r && /^en(-|$)/i.test(e) ? {
			short: n.days.short,
			long: v
		} : /^th(-|$)/i.test(e) ? {
			short: b,
			long: n.days.long
		} : n.days
	};
}
//#endregion
//#region src/core/saka.js
var L = 864e5, R = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0), z = (e) => Date.UTC(e, 2, R(e) ? 21 : 22);
function te(e) {
	let t = Date.UTC(e.y, e.m - 1, Math.max(1, e.d)), n = t < z(e.y) ? e.y - 1 : e.y, r = Math.round((t - z(n)) / L), i = 1, a = (e) => e === 1 ? R(n) ? 31 : 30 : e <= 6 ? 31 : 30;
	for (; r >= a(i);) r -= a(i++);
	return {
		...e,
		y: n - 78,
		m: i,
		d: r + 1
	};
}
var ne = [
	"Chaitra",
	"Vaisakha",
	"Jyaistha",
	"Asadha",
	"Sravana",
	"Bhadra",
	"Asvina",
	"Karthika",
	"Agrahayana",
	"Pausa",
	"Magha",
	"Phalguna"
], B = [
	"चैत्र",
	"वैशाख",
	"ज्येष्ट",
	"आषाढ़",
	"श्रावण",
	"भाद्र",
	"आश्वीन",
	"क़ार्तीक",
	"अग्रहायन",
	"पौसा",
	"माघ",
	"फल्गुण"
], re = [
	"Ravivara",
	"Somavara",
	"Mangalvara",
	"Budhavara",
	"Guruvara",
	"Sukravara",
	"Sanivara"
], ie = [
	"Ravi",
	"Som",
	"Mangal",
	"Budh",
	"Guru",
	"Sukra",
	"Sani"
], ae = [
	"रविवार",
	"सोमवार",
	"मंगलवार",
	"बुधवार",
	"गुरुवार",
	"शुक्रवार",
	"शनिवार"
], oe = (e, t, n) => ({
	months: {
		short: e,
		long: e,
		shortInDate: e,
		inDate: e
	},
	days: {
		short: t,
		long: n
	}
}), se = oe(ne, ie, re), ce = oe(B, ae, ae);
function le(e) {
	return /^(?:hi|ar)(?:-|$)/i.test(e) ? ce : se;
}
//#endregion
//#region src/vendor/persian-calendar.js
var ue = 864e5, de = 719162, fe = 365.242189, pe = (e, t, n) => Date.UTC(e, t - 1, n) / ue + de, V = (e) => Math.sin(e * Math.PI / 180), me = (e) => Math.cos(e * Math.PI / 180), he = (e) => e - 360 * Math.floor((e + 180) / 360), H = (e, t) => {
	let n = e[0], r = 1;
	for (let i = 1; i < e.length; i++) r *= t, n += e[i] * r;
	return n;
};
function ge(e) {
	let t = Math.min(9999, (/* @__PURE__ */ new Date((Math.floor(e) - de) * ue)).getUTCFullYear());
	if (t >= 2020 || t < 1620) return ((.5 + pe(t, 1, 1) - pe(1810, 1, 1)) ** 2 / 41048480 - 15) / 86400;
	if (t >= 1988) return (t - 1933) / 86400;
	let n = (pe(t, 7, 1) - pe(1900, 1, 1)) / 36525;
	return t >= 1900 ? H([
		-2e-5,
		297e-6,
		.025184,
		-.181133,
		.55304,
		-.861938,
		.677066,
		-.212591
	], n) : t >= 1800 ? H([
		-9e-6,
		.003844,
		.083563,
		.865736,
		4.867575,
		15.845535,
		31.332267,
		38.291999,
		28.316289,
		11.636204,
		2.043794
	], n) : t >= 1700 ? H([
		8.118780842,
		-.005092142,
		.003336121,
		-266484e-10
	], t - 1700) / 86400 : H([
		196.58333,
		-4.0675,
		.0219167
	], t - 1600) / 86400;
}
var _e = (e) => (e + ge(e) - 730120.5) / 36525;
function ve(e) {
	let t = _e(e), n = H([
		280.46645,
		36000.76983,
		3032e-7
	], t), r = H([
		357.5291,
		35999.0503,
		-1559e-7,
		-48e-8
	], t), i = H([
		.016708617,
		-42037e-9,
		-1.236e-7
	], t), a = H([
		23.43929111111111,
		-.013004166666666667,
		-1.638888888888889e-7,
		5.03611111111111e-7
	], t), o = Math.tan(a / 2 * Math.PI / 180) ** 2, s = (o * V(2 * n) - 2 * i * V(r) + 4 * i * o * V(r) * me(2 * n) - .5 * o ** 2 * V(4 * n) - 1.25 * i ** 2 * V(2 * r)) / (2 * Math.PI);
	return Math.sign(s) * Math.min(Math.abs(s), .5);
}
var ye = (e) => e + .5 - ve(e + .5 - 52.5 / 360) - 52.5 / 360, be = [
	[
		403406,
		270.54861,
		.9287892
	],
	[
		195207,
		340.19128,
		35999.1376958
	],
	[
		119433,
		63.91854,
		35999.4089666
	],
	[
		112392,
		331.2622,
		35998.7287385
	],
	[
		3891,
		317.843,
		71998.20261
	],
	[
		2819,
		86.631,
		71998.4403
	],
	[
		1721,
		240.052,
		36000.35726
	],
	[
		660,
		310.26,
		71997.4812
	],
	[
		350,
		247.23,
		32964.4678
	],
	[
		334,
		260.87,
		-19.441
	],
	[
		314,
		297.82,
		445267.1117
	],
	[
		268,
		343.14,
		45036.884
	],
	[
		242,
		166.79,
		3.1008
	],
	[
		234,
		81.53,
		22518.4434
	],
	[
		158,
		3.5,
		-19.9739
	],
	[
		132,
		132.75,
		65928.9345
	],
	[
		129,
		182.95,
		9038.0293
	],
	[
		114,
		162.03,
		3034.7684
	],
	[
		99,
		29.8,
		33718.148
	],
	[
		93,
		266.4,
		3034.448
	],
	[
		86,
		249.2,
		-2280.773
	],
	[
		78,
		157.6,
		29929.992
	],
	[
		72,
		257.8,
		31556.493
	],
	[
		68,
		185.1,
		149.588
	],
	[
		64,
		69.9,
		9037.75
	],
	[
		46,
		8,
		107997.405
	],
	[
		38,
		197.1,
		-4444.176
	],
	[
		37,
		250.4,
		151.771
	],
	[
		32,
		65.3,
		67555.316
	],
	[
		29,
		162.7,
		31556.08
	],
	[
		28,
		341.5,
		-4561.54
	],
	[
		27,
		291.6,
		107996.706
	],
	[
		27,
		98.5,
		1221.655
	],
	[
		25,
		146.7,
		62894.167
	],
	[
		24,
		110,
		31437.369
	],
	[
		21,
		5.2,
		14578.298
	],
	[
		21,
		342.6,
		-31931.757
	],
	[
		20,
		230.9,
		34777.243
	],
	[
		18,
		256.1,
		1221.999
	],
	[
		17,
		45.3,
		62894.511
	],
	[
		14,
		242.9,
		-4442.039
	],
	[
		13,
		115.2,
		107997.909
	],
	[
		13,
		151.8,
		119.066
	],
	[
		13,
		285.3,
		16859.071
	],
	[
		12,
		53.3,
		-4.578
	],
	[
		10,
		126.6,
		26895.292
	],
	[
		10,
		205.7,
		-39.127
	],
	[
		10,
		85.9,
		12297.536
	],
	[
		10,
		146.1,
		90073.778
	]
];
function xe(e) {
	let t = _e(e), n = 0;
	for (let [e, r, i] of be) n += e * V(r + i * t);
	let r = 282.7771834 + 36000.76953744 * t + 5729577951308232e-21 * n, i = 974e-7 * me(177.63 + 35999.01848 * t) - .005575, a = -.004778 * V(H([
		124.9,
		-1934.134,
		.002063
	], t)) - 3667e-7 * V(H([
		201.11,
		72001.5377,
		57e-5
	], t));
	return he(r + i + a);
}
function Se(e) {
	let t = ye(e), n = xe(t), r = t - fe / 360 * (n < 0 ? n + 360 : n), i = Math.min(t, r - fe / 360 * xe(r)), a = Math.floor(i) - 1;
	for (let e = a; e < a + 3; e++) {
		let t = xe(ye(e));
		if (t >= 0 && t <= 2) return e - 1;
	}
	return NaN;
}
//#endregion
//#region src/core/persian.js
var Ce = 864e5, we = 719162, Te = /* @__PURE__ */ new Map();
function Ee(e) {
	return Te.has(e) || (Te.size >= 128 && Te.clear(), Te.set(e, Se(Date.UTC(e, 6, 1) / Ce + we + 1))), Te.get(e);
}
function De(e) {
	let t = Date.UTC(e.y, e.m - 1, Math.max(1, e.d)) / Ce + we, n = t < Ee(e.y) ? e.y - 1 : e.y, r = t - Ee(n), i = r < 186 ? Math.floor(r / 31) + 1 : Math.floor((r - 186) / 30) + 7, a = i <= 6 ? (i - 1) * 31 : 186 + (i - 7) * 30;
	return {
		...e,
		y: n - 621,
		m: i,
		d: r - a + 1
	};
}
var Oe = [
	"Farvardin",
	"Ordibehesht",
	"Khordād",
	"Tir",
	"Mordād",
	"Shahrivar",
	"Mehr",
	"Ᾱban",
	"Ᾱzar",
	"Day",
	"Bahmān",
	"Esfand"
], ke = [
	"فروردین",
	"اردیبهشت",
	"خرداد",
	"تیر",
	"مرداد",
	"شهریور",
	"مهر",
	"آبان",
	"آذر",
	"دی",
	"بهمن",
	"اسفند"
], Ae = [
	"Yekshanbeh",
	"Doshanbeh",
	"Seshanbeh",
	"Chahārshanbeh",
	"Panjshanbeh",
	"Jom'eh",
	"shanbeh"
], je = [
	"Fàrvàrdine",
	"ordibéhécht",
	"khordad",
	"tir",
	"mordàd",
	"shàhŕivàr",
	"méhr",
	"aban",
	"azàr",
	"déy",
	"bàhmàn",
	"ésfànd"
], Me = [
	"Yékchanbé",
	"Dochànbé",
	"Séchànbe",
	"Chaharchanbé",
	"Pànjchànbé",
	"Jomé",
	"Chànbe"
], Ne = [
	"یکشنبه",
	"دوشنبه",
	"سه شنبه",
	"چهارشنبه",
	"پنجشنبه",
	"جمعه",
	"شنبه"
], Pe = (e, t) => ({
	months: {
		short: e,
		long: e,
		shortInDate: e,
		inDate: e
	},
	days: {
		short: t,
		long: t
	}
}), Fe = Pe(Oe, Ae), Ie = Pe(je, Me), Le = Pe(ke, Ne);
function Re(e) {
	return /^en(?:-|$)/i.test(e) ? Fe : /^fr(?:-|$)/i.test(e) ? Ie : Le;
}
//#endregion
//#region src/vendor/umalqura-data.js
var ze = 1318, Be = [
	746,
	1769,
	3794,
	3748,
	3402,
	2710,
	1334,
	2741,
	3498,
	2980,
	2889,
	2707,
	1323,
	2647,
	1206,
	2741,
	1450,
	3413,
	3370,
	2646,
	1198,
	2397,
	748,
	1749,
	1706,
	1365,
	1195,
	2395,
	698,
	1397,
	2994,
	1892,
	1865,
	1621,
	683,
	1371,
	2778,
	1748,
	3785,
	3474,
	3365,
	2637,
	685,
	1389,
	2922,
	2898,
	2725,
	2635,
	1175,
	2359,
	694,
	1397,
	3434,
	3410,
	2710,
	2349,
	605,
	1245,
	2778,
	1492,
	3497,
	3410,
	2730,
	1238,
	2486,
	884,
	1897,
	1874,
	1701,
	1355,
	2731,
	1370,
	2773,
	3538,
	3492,
	3401,
	2709,
	1325,
	2653,
	1370,
	2773,
	1706,
	1685,
	1323,
	2647,
	1198,
	2422,
	1388,
	2901,
	2730,
	2645,
	1197,
	2397,
	730,
	1497,
	3506,
	2980,
	2890,
	2645,
	693,
	1397,
	2922,
	3026,
	3012,
	2953,
	2709,
	1325,
	1453,
	2922,
	1748,
	3529,
	3474,
	2726,
	2390,
	686,
	1389,
	874,
	2901,
	2730,
	2381,
	1181,
	2397,
	698,
	1461,
	1450,
	3413,
	2714,
	2350,
	622,
	1373,
	2778,
	1748,
	1701
], Ve = 864e5, He = Date.UTC(1900, 3, 30), Ue = (e, t) => 29 + (e >> t - 1 & 1), We = [0];
for (let e of Be) {
	let t = 0;
	for (let n = 1; n <= 12; n++) t += Ue(e, n);
	We.push(We.at(-1) + t);
}
function Ge(e) {
	let t = Math.round((Date.UTC(e.y, e.m - 1, Math.max(1, e.d)) - He) / Ve);
	if (t < 0 || t >= We.at(-1)) return h(e);
	let n = 0, r = We.length - 1;
	for (; r - n > 1;) {
		let e = n + r >>> 1;
		t < We[e] ? r = e : n = e;
	}
	let i = t - We[n], a = 1, o = Be[n];
	for (; i >= Ue(o, a);) i -= Ue(o, a++);
	return {
		...e,
		y: ze + n,
		m: a,
		d: i + 1
	};
}
//#endregion
//#region src/vendor/hebrew-data.js
var Ke = 1585, qe = [
	0,
	4,
	11,
	2,
	21,
	6,
	1,
	3,
	13,
	2,
	25,
	4,
	5,
	3,
	16,
	2,
	27,
	6,
	9,
	1,
	20,
	2,
	0,
	6,
	11,
	3,
	23,
	4,
	4,
	2,
	14,
	3,
	27,
	4,
	8,
	2,
	18,
	3,
	28,
	6,
	11,
	1,
	22,
	5,
	2,
	3,
	12,
	3,
	25,
	4,
	6,
	2,
	16,
	3,
	26,
	6,
	8,
	2,
	20,
	1,
	0,
	6,
	11,
	2,
	24,
	4,
	4,
	3,
	15,
	2,
	25,
	6,
	8,
	1,
	19,
	2,
	29,
	6,
	9,
	3,
	22,
	4,
	3,
	2,
	13,
	3,
	25,
	4,
	6,
	3,
	17,
	2,
	27,
	6,
	7,
	3,
	19,
	2,
	31,
	4,
	11,
	3,
	23,
	4,
	5,
	2,
	15,
	3,
	25,
	6,
	6,
	2,
	19,
	1,
	29,
	6,
	10,
	2,
	22,
	4,
	3,
	3,
	14,
	2,
	24,
	6,
	6,
	1,
	17,
	3,
	28,
	5,
	8,
	3,
	20,
	1,
	32,
	5,
	12,
	3,
	22,
	6,
	4,
	1,
	16,
	2,
	26,
	6,
	6,
	3,
	17,
	2,
	0,
	4,
	10,
	3,
	22,
	4,
	3,
	2,
	14,
	3,
	24,
	6,
	5,
	2,
	17,
	1,
	28,
	6,
	9,
	2,
	19,
	3,
	31,
	4,
	13,
	2,
	23,
	6,
	3,
	3,
	15,
	1,
	27,
	5,
	7,
	3,
	17,
	3,
	29,
	4,
	11,
	2,
	21,
	6,
	3,
	1,
	14,
	2,
	25,
	6,
	5,
	3,
	16,
	2,
	28,
	4,
	9,
	3,
	20,
	2,
	0,
	6,
	12,
	1,
	23,
	6,
	4,
	2,
	14,
	3,
	26,
	4,
	8,
	2,
	18,
	3,
	0,
	4,
	10,
	3,
	21,
	5,
	1,
	3,
	13,
	1,
	24,
	5,
	5,
	3,
	15,
	3,
	27,
	4,
	8,
	2,
	19,
	3,
	29,
	6,
	10,
	2,
	22,
	4,
	3,
	3,
	14,
	2,
	26,
	4,
	6,
	3,
	18,
	2,
	28,
	6,
	10,
	1,
	20,
	6,
	2,
	2,
	12,
	3,
	24,
	4,
	5,
	2,
	16,
	3,
	28,
	4,
	8,
	3,
	19,
	2,
	0,
	6,
	12,
	1,
	23,
	5,
	3,
	3,
	14,
	3,
	26,
	4,
	7,
	2,
	17,
	3,
	28,
	6,
	9,
	2,
	21,
	4,
	1,
	3,
	13,
	2,
	25,
	4,
	5,
	3,
	16,
	2,
	27,
	6,
	9,
	1,
	19,
	3,
	0,
	5,
	11,
	3,
	23,
	4,
	4,
	2,
	14,
	3,
	25,
	6,
	7,
	1,
	18,
	2,
	28,
	6,
	9,
	3,
	21,
	4,
	2,
	2,
	12,
	3,
	25,
	4,
	6,
	2,
	16,
	3,
	26,
	6,
	8,
	2,
	20,
	1,
	0,
	6,
	11,
	2,
	22,
	6,
	4,
	1,
	15,
	2,
	25,
	6,
	6,
	3,
	18,
	1,
	29,
	5,
	9,
	3,
	22,
	4,
	2,
	3,
	13,
	2,
	23,
	6,
	4,
	3,
	15,
	2,
	27,
	4,
	7,
	3,
	19,
	2,
	31,
	4,
	11,
	3,
	21,
	6,
	3,
	2,
	15,
	1,
	25,
	6,
	6,
	2,
	17,
	3,
	29,
	4,
	10,
	2,
	20,
	6,
	3,
	1,
	13,
	3,
	24,
	5,
	4,
	3,
	16,
	1,
	27,
	5,
	7,
	3,
	17,
	3,
	0,
	4,
	11,
	2,
	21,
	6,
	1,
	3,
	13,
	2,
	25,
	4,
	5,
	3,
	16,
	2,
	29,
	4,
	9,
	3,
	19,
	6,
	30,
	2,
	13,
	1,
	23,
	6,
	4,
	2,
	14,
	3,
	27,
	4,
	8,
	2,
	18,
	3,
	0,
	4,
	11,
	3,
	22,
	5,
	2,
	3,
	14,
	1,
	26,
	5,
	6,
	3,
	16,
	3,
	28,
	4,
	10,
	2,
	20,
	6,
	30,
	3,
	11,
	2,
	24,
	4,
	4,
	3,
	15,
	2,
	25,
	6,
	8,
	1,
	19,
	2,
	29,
	6,
	9,
	3,
	22,
	4,
	3,
	2,
	13,
	3,
	25,
	4,
	7,
	2,
	17,
	3,
	27,
	6,
	9,
	1,
	21,
	5,
	1,
	3,
	11,
	3,
	23,
	4,
	5,
	2,
	15,
	3,
	25,
	6,
	6,
	2,
	19,
	1,
	29,
	6,
	10,
	2,
	22,
	4,
	3,
	3,
	14,
	2,
	24,
	6,
	6,
	1,
	18,
	2,
	28,
	6,
	8,
	3,
	20,
	4,
	2,
	2,
	12,
	3,
	24,
	4,
	4,
	3,
	16,
	2,
	26,
	6,
	6,
	3,
	17,
	2,
	0,
	4,
	10,
	3,
	22,
	4,
	3,
	2,
	14,
	3,
	24,
	6,
	5,
	2,
	17,
	1,
	28,
	6,
	9,
	2,
	21,
	4,
	1,
	3,
	13,
	2,
	23,
	6,
	5,
	1,
	15,
	3,
	27,
	5,
	7,
	3,
	19,
	1,
	0,
	5,
	10,
	3,
	22,
	4,
	2,
	3,
	13,
	2,
	24,
	6,
	4,
	3,
	15,
	2,
	27,
	4,
	8,
	3,
	20,
	4,
	1,
	2,
	11,
	3,
	22,
	6,
	3,
	2,
	15,
	1,
	25,
	6,
	7,
	2,
	17,
	3,
	29,
	4,
	10,
	2,
	21,
	6,
	1,
	3,
	13,
	1,
	24,
	5,
	5,
	3,
	15,
	3,
	27,
	4,
	8,
	2,
	19,
	6,
	1,
	1,
	12,
	2,
	22,
	6,
	3,
	3,
	14,
	2,
	26,
	4,
	6,
	3,
	18,
	2,
	28,
	6,
	10,
	1,
	20,
	6,
	2,
	2,
	12,
	3,
	24,
	4,
	5,
	2,
	16,
	3,
	28,
	4,
	9,
	2,
	19,
	6,
	30,
	3,
	12,
	1,
	23,
	5,
	3,
	3,
	14,
	3,
	26,
	4,
	7,
	2,
	17,
	3,
	28,
	6,
	9,
	2,
	21,
	4,
	1,
	3,
	13,
	2,
	25,
	4,
	5,
	3,
	16,
	2,
	27,
	6,
	9,
	1,
	19,
	6,
	30,
	2,
	11,
	3,
	23,
	4,
	4,
	2,
	14,
	3,
	27,
	4,
	7,
	3,
	18,
	2,
	28,
	6,
	11,
	1,
	22,
	5,
	2,
	3,
	12,
	3,
	25,
	4,
	6,
	2,
	16,
	3,
	26,
	6,
	8,
	2,
	20,
	4,
	30,
	3,
	11,
	2,
	24,
	4,
	4,
	3,
	15,
	2,
	25,
	6,
	8,
	1,
	18,
	3,
	29,
	5,
	9,
	3,
	22,
	4,
	3,
	2,
	13,
	3,
	23,
	6,
	6,
	1,
	17,
	2,
	27,
	6,
	7,
	3,
	20,
	4,
	1,
	2,
	11,
	3,
	23,
	4,
	5,
	2,
	15,
	3,
	25,
	6,
	6,
	2,
	19,
	1,
	29,
	6,
	10,
	2,
	20,
	6,
	3,
	1,
	14,
	2,
	24,
	6,
	4,
	3,
	17,
	1,
	28,
	5,
	8,
	3,
	20,
	4,
	1,
	3,
	12,
	2,
	22,
	6,
	2,
	3,
	14,
	2,
	26,
	4,
	6,
	3,
	17,
	2,
	0,
	4,
	10,
	3,
	20,
	6,
	1,
	2,
	14,
	1,
	24,
	6,
	5,
	2,
	15,
	3,
	28,
	4,
	9,
	2,
	19,
	6,
	1,
	1,
	12,
	3,
	23,
	5,
	3,
	3,
	15,
	1,
	27,
	5,
	7,
	3,
	17,
	3,
	29,
	4,
	11,
	2,
	21,
	6,
	1,
	3,
	12,
	2,
	25,
	4,
	5,
	3,
	16,
	2,
	28,
	4,
	9,
	3,
	19,
	6,
	30,
	2,
	12,
	1,
	23,
	6,
	4,
	2,
	14,
	3,
	26,
	4,
	8,
	2,
	18,
	3,
	0,
	4,
	10,
	3,
	22,
	5,
	2,
	3,
	14,
	1,
	25,
	5,
	6,
	3,
	16,
	3,
	28,
	4,
	9,
	2,
	20,
	6,
	30,
	3,
	11,
	2,
	23,
	4,
	4,
	3,
	15,
	2,
	27,
	4,
	7,
	3,
	19,
	2,
	29,
	6,
	11,
	1,
	21,
	6,
	3,
	2,
	13,
	3,
	25,
	4,
	6,
	2,
	17,
	3,
	27,
	6,
	9,
	1,
	20,
	5,
	30,
	3,
	10,
	3,
	22,
	4,
	3,
	2,
	14,
	3,
	24,
	6,
	5,
	2,
	17,
	1,
	28,
	6,
	9,
	2,
	21,
	4,
	1,
	3,
	13,
	2,
	23,
	6,
	5,
	1,
	16,
	2,
	27,
	6,
	7,
	3,
	19,
	4,
	30,
	2,
	11,
	3,
	23,
	4,
	3,
	3,
	14,
	2,
	25,
	6,
	5,
	3,
	16,
	2,
	28,
	4,
	9,
	3,
	21,
	4,
	2,
	2,
	12,
	3,
	23,
	6,
	4,
	2,
	16,
	1,
	26,
	6,
	8,
	2,
	20,
	4,
	30,
	3,
	11,
	2,
	22,
	6,
	4,
	1,
	14,
	3,
	25,
	5,
	6,
	3,
	18,
	1,
	29,
	5,
	9,
	3,
	22,
	4,
	2,
	3,
	13,
	2,
	23,
	6,
	4,
	3,
	15,
	2,
	27,
	4,
	7,
	3,
	20,
	4,
	1,
	2,
	11,
	3,
	21,
	6,
	3,
	2,
	15,
	1,
	25,
	6,
	6,
	2,
	17,
	3,
	29,
	4,
	10,
	2,
	20,
	6,
	3,
	1,
	13,
	3,
	24,
	5,
	4,
	3,
	17,
	1,
	28,
	5,
	8,
	3,
	18,
	6,
	1,
	1,
	12,
	2,
	22,
	6,
	2,
	3,
	14,
	2,
	26,
	4,
	6,
	3,
	17,
	2,
	28,
	6,
	10,
	1,
	20,
	6,
	1,
	2,
	12,
	3,
	24,
	4,
	5,
	2,
	15,
	3,
	28,
	4,
	9,
	2,
	19,
	6,
	33,
	3,
	12,
	1,
	23,
	5,
	3,
	3,
	13,
	3,
	25,
	4,
	6,
	2,
	16,
	3,
	26,
	6,
	8,
	2,
	20,
	4,
	30,
	3,
	11,
	2,
	24,
	4,
	4,
	3,
	15,
	2,
	25,
	6,
	8,
	1,
	18,
	6,
	33,
	2,
	9,
	3,
	22,
	4,
	3,
	2,
	13,
	3,
	25,
	4,
	6,
	3,
	17,
	2,
	27,
	6,
	9,
	1,
	21,
	5,
	1,
	3,
	11,
	3,
	23,
	4,
	5,
	2,
	15,
	3,
	25,
	6,
	6,
	2,
	19,
	4,
	33,
	3,
	10,
	2,
	22,
	4,
	3,
	3,
	14,
	2
], Je = qe.length / 2, Ye = Ke + Je, Xe = (e) => (e - Ke) % Je, Ze = (e) => {
	let t = [
		30,
		e % 3 == 0 ? 30 : 29,
		e % 3 == 1 ? 29 : 30,
		29,
		30,
		29,
		30,
		29,
		30,
		29,
		30,
		29
	];
	return e > 3 && t.splice(5, 0, 30), t;
}, Qe = Array.from({ length: 6 }, (e, t) => Ze(t + 1));
function $e(e) {
	let t = Xe(e), n = qe[t * 2], r = 4;
	return n === 0 ? (r = 5, n = 1) : n === 30 ? r = 3 : n === 31 || n === 32 ? (r = 5, n -= 29) : n === 33 && (r = 3, n = 29), {
		day: n,
		month: r,
		type: qe[t * 2 + 1]
	};
}
function et(e) {
	let t = e.y - 3760, n = $e(t), r = (e, t, n) => Qe[e - 1].slice(0, t - 1).reduce((e, t) => e + t, n), i = r(n.type, e.m, e.d), a = i - r(n.type, n.month, n.day);
	if (a < 0) {
		let e = $e(--t);
		a = Qe[e.type - 1].reduce((e, t) => e + t, i) - r(e.type, e.month, e.day);
	}
	let o = (e) => Math.floor(e / 100) - Math.floor(e / 400), s = Math.max(0, o(t - 1) - o(Ye - 1));
	return ((new Date(Date.UTC(t, 0, 1)).getUTCDay() + s + a) % 7 + 7) % 7;
}
function tt(e) {
	let t = Xe(e.y), { day: n, month: r, type: i } = $e(e.y), a = e.y + 3760;
	for (n += Math.round((Date.UTC(e.y, e.m - 1, Math.max(1, e.d)) - Date.UTC(e.y, 0, 1)) / 864e5), e.y >= Ye && e.y % 100 == 0 && e.y % 400 != 0 && e.m > 2 && n++; n > Qe[i - 1][r - 1];) n -= Qe[i - 1][r - 1], ++r > Qe[i - 1].length && (r = 1, a++, i = qe[(t + 1) % Je * 2 + 1]);
	return {
		...e,
		y: a,
		m: r,
		d: n,
		leap: i > 3
	};
}
var nt = [
	"Tishrei",
	"Cheshvan",
	"Kislev",
	"Tevet",
	"Shvat",
	"AdarI",
	"AdarII",
	"Nisan",
	"Iyar",
	"Sivan",
	"Tamuz",
	"Av",
	"Elul"
], rt = [
	"תשרי",
	"חשון",
	"כסלו",
	"טבת",
	"שבט",
	"אדר א",
	"אדר ב",
	"ניסן",
	"אייר",
	"סיון",
	"תמוז",
	"אב",
	"אלול"
], it = [
	"تشري",
	"مرحشوان",
	"كيسلو",
	"طيفت",
	"شباط",
	"آذار الأول",
	"آذار",
	"نيسان",
	"أيار",
	"سيفان",
	"تموز",
	"آب",
	"آب"
], at = [
	"יום\xA0ראשון",
	"יום\xA0שני",
	"יום\xA0שלישי",
	"יום\xA0רביעי",
	"יום\xA0חמישי",
	"יום\xA0שישי",
	"יום שבת"
], ot = [
	"أحد",
	"اثنين",
	"ثلاثاء",
	"أربعاء",
	"خميس",
	"جمعة",
	"سبت"
], U = /* @__PURE__ */ new Map();
function st(e, t = !0, n = !1) {
	let r = e || Y(), i = `${r}:${!!e}:${t}:${n}`;
	if (!U.has(i)) {
		U.size >= 128 && U.clear();
		let a = Z(r), o = /^ar(?:-|$)/i.test(r), s = /^he(?:-|$)/i.test(r);
		if (e) {
			let e = [...n ? it : o || s ? rt : nt];
			!n && !t && e.splice(5, 2, o || s ? "אדר" : "Adar");
			let r = o ? {
				short: ot,
				long: [...at.slice(0, 6), "السبت"]
			} : s ? {
				...a.days,
				long: at
			} : a.days;
			U.set(i, {
				months: {
					long: e,
					short: e,
					inDate: e,
					shortInDate: e,
					narrow: n ? e.map((e) => Array.from(e)[0]) : e
				},
				days: r
			});
		} else {
			let e = Object.fromEntries(Object.entries(a.months).map(([e, t]) => [e, [...t, ""]]));
			e.narrow = e.long.map((e) => Array.from(e)[0] || ""), U.set(i, {
				...a,
				months: e
			});
		}
	}
	return U.get(i);
}
//#endregion
//#region src/vendor/lunisolar-data.js
var ct = 1960, lt = [
	[
		6,
		1,
		28,
		44368
	],
	[
		0,
		2,
		15,
		43856
	],
	[
		0,
		2,
		5,
		19296
	],
	[
		4,
		1,
		25,
		42352
	],
	[
		0,
		2,
		13,
		42352
	],
	[
		0,
		2,
		2,
		21088
	],
	[
		3,
		1,
		21,
		59696
	],
	[
		0,
		2,
		9,
		55632
	],
	[
		7,
		1,
		30,
		23208
	],
	[
		0,
		2,
		17,
		22176
	],
	[
		0,
		2,
		6,
		38608
	],
	[
		5,
		1,
		27,
		19176
	],
	[
		0,
		2,
		15,
		19152
	],
	[
		0,
		2,
		3,
		42192
	],
	[
		4,
		1,
		23,
		53864
	],
	[
		0,
		2,
		11,
		53840
	],
	[
		8,
		1,
		31,
		54568
	],
	[
		0,
		2,
		18,
		46400
	],
	[
		0,
		2,
		7,
		46752
	],
	[
		6,
		1,
		28,
		38608
	],
	[
		0,
		2,
		16,
		38320
	],
	[
		0,
		2,
		5,
		18864
	],
	[
		4,
		1,
		25,
		42168
	],
	[
		0,
		2,
		13,
		42160
	],
	[
		10,
		2,
		2,
		45656
	],
	[
		0,
		2,
		20,
		27216
	],
	[
		0,
		2,
		9,
		27968
	],
	[
		6,
		1,
		29,
		44448
	],
	[
		0,
		2,
		17,
		43872
	],
	[
		0,
		2,
		6,
		37744
	],
	[
		5,
		1,
		27,
		18808
	],
	[
		0,
		2,
		15,
		18800
	],
	[
		0,
		2,
		4,
		25776
	],
	[
		3,
		1,
		23,
		27216
	],
	[
		0,
		2,
		10,
		59984
	],
	[
		8,
		1,
		31,
		27432
	],
	[
		0,
		2,
		19,
		23232
	],
	[
		0,
		2,
		7,
		43872
	],
	[
		5,
		1,
		28,
		37736
	],
	[
		0,
		2,
		16,
		37600
	],
	[
		0,
		2,
		5,
		51552
	],
	[
		4,
		1,
		24,
		54440
	],
	[
		0,
		2,
		12,
		54432
	],
	[
		0,
		2,
		1,
		55888
	],
	[
		2,
		1,
		22,
		23208
	],
	[
		0,
		2,
		9,
		22176
	],
	[
		7,
		1,
		29,
		43736
	],
	[
		0,
		2,
		18,
		9680
	],
	[
		0,
		2,
		7,
		37584
	],
	[
		5,
		1,
		26,
		51544
	],
	[
		0,
		2,
		14,
		43344
	],
	[
		0,
		2,
		3,
		46240
	],
	[
		4,
		1,
		23,
		46416
	],
	[
		0,
		2,
		10,
		44368
	],
	[
		9,
		1,
		31,
		21928
	],
	[
		0,
		2,
		19,
		19360
	],
	[
		0,
		2,
		8,
		42416
	],
	[
		6,
		1,
		28,
		21176
	],
	[
		0,
		2,
		16,
		21168
	],
	[
		0,
		2,
		5,
		43312
	],
	[
		4,
		1,
		25,
		29864
	],
	[
		0,
		2,
		12,
		27296
	],
	[
		0,
		2,
		1,
		44368
	],
	[
		2,
		1,
		22,
		19880
	],
	[
		0,
		2,
		10,
		19296
	],
	[
		6,
		1,
		29,
		42352
	],
	[
		0,
		2,
		17,
		42208
	],
	[
		0,
		2,
		6,
		53856
	],
	[
		5,
		1,
		26,
		59696
	],
	[
		0,
		2,
		13,
		54576
	],
	[
		0,
		2,
		3,
		23200
	],
	[
		3,
		1,
		23,
		27472
	],
	[
		0,
		2,
		11,
		38608
	],
	[
		11,
		1,
		31,
		19176
	],
	[
		0,
		2,
		19,
		19152
	],
	[
		0,
		2,
		8,
		42192
	],
	[
		6,
		1,
		28,
		53848
	],
	[
		0,
		2,
		15,
		53840
	],
	[
		0,
		2,
		4,
		54560
	],
	[
		5,
		1,
		24,
		55968
	],
	[
		0,
		2,
		12,
		46496
	],
	[
		0,
		2,
		1,
		22224
	],
	[
		2,
		1,
		22,
		19160
	],
	[
		0,
		2,
		10,
		18864
	],
	[
		7,
		1,
		30,
		42168
	],
	[
		0,
		2,
		17,
		42160
	],
	[
		0,
		2,
		6,
		43600
	],
	[
		5,
		1,
		26,
		46376
	],
	[
		0,
		2,
		14,
		27936
	],
	[
		0,
		2,
		2,
		44448
	],
	[
		3,
		1,
		23,
		21936
	]
], ut = [
	[
		6,
		1,
		28,
		44368
	],
	[
		0,
		2,
		15,
		43856
	],
	[
		0,
		2,
		5,
		19296
	],
	[
		4,
		1,
		25,
		42352
	],
	[
		0,
		2,
		13,
		42352
	],
	[
		0,
		2,
		2,
		21104
	],
	[
		3,
		1,
		22,
		26928
	],
	[
		0,
		2,
		9,
		55632
	],
	[
		7,
		1,
		30,
		27304
	],
	[
		0,
		2,
		17,
		22176
	],
	[
		0,
		2,
		6,
		39632
	],
	[
		5,
		1,
		27,
		19176
	],
	[
		0,
		2,
		15,
		19168
	],
	[
		0,
		2,
		3,
		42208
	],
	[
		4,
		1,
		23,
		53864
	],
	[
		0,
		2,
		11,
		53840
	],
	[
		8,
		1,
		31,
		54600
	],
	[
		0,
		2,
		18,
		46400
	],
	[
		0,
		2,
		7,
		54944
	],
	[
		6,
		1,
		28,
		38608
	],
	[
		0,
		2,
		16,
		38320
	],
	[
		0,
		2,
		5,
		18864
	],
	[
		4,
		1,
		25,
		42200
	],
	[
		0,
		2,
		13,
		42160
	],
	[
		10,
		2,
		2,
		45656
	],
	[
		0,
		2,
		20,
		27216
	],
	[
		0,
		2,
		9,
		27968
	],
	[
		6,
		1,
		29,
		46504
	],
	[
		0,
		2,
		18,
		11104
	],
	[
		0,
		2,
		6,
		38320
	],
	[
		5,
		1,
		27,
		18872
	],
	[
		0,
		2,
		15,
		18800
	],
	[
		0,
		2,
		4,
		25776
	],
	[
		3,
		1,
		23,
		27216
	],
	[
		0,
		2,
		10,
		59984
	],
	[
		8,
		1,
		31,
		27976
	],
	[
		0,
		2,
		19,
		23248
	],
	[
		0,
		2,
		8,
		11104
	],
	[
		5,
		1,
		28,
		37744
	],
	[
		0,
		2,
		16,
		37600
	],
	[
		0,
		2,
		5,
		51552
	],
	[
		4,
		1,
		24,
		58536
	],
	[
		0,
		2,
		12,
		54432
	],
	[
		0,
		2,
		1,
		55888
	],
	[
		2,
		1,
		22,
		23208
	],
	[
		0,
		2,
		9,
		22208
	],
	[
		7,
		1,
		29,
		43736
	],
	[
		0,
		2,
		18,
		9680
	],
	[
		0,
		2,
		7,
		37584
	],
	[
		5,
		1,
		26,
		51544
	],
	[
		0,
		2,
		14,
		43344
	],
	[
		0,
		2,
		3,
		46240
	],
	[
		3,
		1,
		23,
		47696
	],
	[
		0,
		2,
		10,
		46416
	],
	[
		9,
		1,
		31,
		21928
	],
	[
		0,
		2,
		19,
		19360
	],
	[
		0,
		2,
		8,
		42416
	],
	[
		5,
		1,
		28,
		21176
	],
	[
		0,
		2,
		16,
		21168
	],
	[
		0,
		2,
		5,
		43344
	],
	[
		4,
		1,
		25,
		46248
	],
	[
		0,
		2,
		12,
		27296
	],
	[
		0,
		2,
		1,
		44368
	],
	[
		2,
		1,
		22,
		21928
	],
	[
		0,
		2,
		10,
		19296
	],
	[
		6,
		1,
		29,
		42352
	],
	[
		0,
		2,
		17,
		42352
	],
	[
		0,
		2,
		7,
		21104
	],
	[
		5,
		1,
		27,
		26928
	],
	[
		0,
		2,
		13,
		55600
	],
	[
		0,
		2,
		3,
		23200
	],
	[
		3,
		1,
		23,
		43856
	],
	[
		0,
		2,
		11,
		38608
	],
	[
		11,
		1,
		31,
		19176
	],
	[
		0,
		2,
		19,
		19168
	],
	[
		0,
		2,
		8,
		42192
	],
	[
		6,
		1,
		28,
		53864
	],
	[
		0,
		2,
		15,
		53840
	],
	[
		0,
		2,
		4,
		54560
	],
	[
		5,
		1,
		24,
		55968
	],
	[
		0,
		2,
		12,
		46752
	],
	[
		0,
		2,
		1,
		38608
	],
	[
		2,
		1,
		22,
		19160
	],
	[
		0,
		2,
		10,
		18864
	],
	[
		7,
		1,
		30,
		42168
	],
	[
		0,
		2,
		17,
		42160
	],
	[
		0,
		2,
		6,
		45648
	],
	[
		5,
		1,
		26,
		46376
	],
	[
		0,
		2,
		14,
		27968
	],
	[
		0,
		2,
		2,
		44448
	],
	[
		3,
		1,
		23,
		38320
	]
], dt = (e) => [
	14,
	15,
	17,
	18,
	19
].includes(e), ft = (e) => e === 15 || e === 17 ? lt : ut, pt = (e, t) => ((e - ct) % t + t) % t, mt = (e, t) => 29 + (e[3] >> 16 - t & 1), ht = (e) => (Date.UTC(e + 1, 0, 1) - Date.UTC(e, 0, 1)) / 864e5;
function gt(e, t) {
	let n = ft(t), r = pt(e.y, n.length), i = n[r], a = e.y, o = a, s = Date.UTC(a, e.m - 1, Math.max(1, e.d));
	s < Date.UTC(a, i[1] - 1, i[2]) && (i = n[pt(--a, n.length)], r !== 0 && (o = a));
	let c = Math.round((s - Date.UTC(a, i[1] - 1, i[2])) / 864e5), l = 1;
	for (a < e.y && r === 0 && (c += ht(ct + n.length - 1) - ht(a)); l <= 13 && c >= mt(i, l);) c -= mt(i, l++);
	return {
		...e,
		y: o,
		m: l,
		d: c + 1
	};
}
function _t(e, t) {
	let n = ft(t), r = n[pt(e.y, n.length)];
	if (t === 19) return (e.m - (r[0] && e.m > r[0] ? 1 : 0) + e.d - 2) % 6;
	let i = e.d - 1;
	for (let t = 1; t < e.m; t++) i += mt(r, t);
	return new Date(Date.UTC(e.y, r[1] - 1, r[2] + i)).getUTCDay();
}
var vt = [
	"正月",
	"二月",
	"三月",
	"四月",
	"五月",
	"六月",
	"七月",
	"八月",
	"九月",
	"十月",
	"十一月",
	"十二月"
], yt = [
	"정월",
	"이월",
	"삼월",
	"사월",
	"오월",
	"유월",
	"칠월",
	"팔월",
	"구월",
	"시월",
	"동짓달",
	"섣달"
], bt = /* @__PURE__ */ new Map();
function xt(e, t) {
	let n = t || Y(), r = `${e}:${n}:${!!t}`;
	if (!bt.has(r)) {
		if (bt.size >= 128 && bt.clear(), !t || e === 18 || e === 19) {
			let e = Z(t ? "en-US" : n), i = Object.fromEntries(Object.entries(e.months).map(([e, n]) => [e, [...n, t ? n[11] : ""]]));
			i.narrow = i.long.map((e) => Array.from(e)[0] || ""), bt.set(r, {
				...e,
				months: i
			});
		} else {
			let t = /-x-johab$/i.test(n), i = e === 14 && /^ko(?:-|$)/i.test(n) && !t, a = e === 15 && /^zh-(?:TW|HK|MO)(?:-|$)/i.test(n), o = [...i ? yt : vt];
			a && (o[0] = "一月"), o.push(o[11]);
			let s = Z(e === 14 ? i ? "ko-KR" : "ja-JP" : a ? "zh-TW" : "zh-CN").days, c = t && e !== 14 ? {
				...s,
				short: Z("en-US").days.short
			} : s;
			bt.set(r, {
				months: {
					long: o,
					short: o,
					inDate: o,
					shortInDate: o
				},
				days: c
			});
		}
	}
	return bt.get(r);
}
//#endregion
//#region src/core/number-shape.js
var St = "0123456789", Ct = "０１２３４５６７８９", wt = [
	St,
	St,
	"٠١٢٣٤٥٦٧٨٩",
	"۰۱۲۳۴۵۶۷۸۹",
	"०१२३४५६७८९",
	"০১২৩৪৫৬৭৮৯",
	"੦੧੨੩੪੫੬੭੮੯",
	"૦૧૨૩૪૫૬૭૮૯",
	"୦୧୨୩୪୫୬୭୮୯",
	"0௧௨௩௪௫௬௭௮௯",
	"౦౧౨౩౪౫౬౭౮౯",
	"೦೧೨೩೪೫೬೭೮೯",
	"൦൧൨൩൪൫൬൭൮൯",
	"๐๑๒๓๔๕๖๗๘๙",
	"໐໑໒໓໔໕໖໗໘໙",
	"༠༡༢༣༤༥༦༧༨༩",
	"၀၁၂၃၄၅၆၇၈၉",
	"0፩፪፫፬፭፮፯፰፱",
	"០១២៣៤៥៦៧៨៩",
	"᠐᠑᠒᠓᠔᠕᠖᠗᠘᠙"
], Tt = /* @__PURE__ */ new Map([["௦", "0"]]);
for (let e of wt.slice(2)) for (let t = 0; t < e.length; t++) e[t] !== St[t] && Tt.set(e[t], St[t]);
var Et = RegExp(`[${[...Tt.keys()].join("")}]`, "g"), Dt = RegExp(`[0-9${[...Tt.keys()].join("")}]`);
function Ot(e) {
	return Dt.test(e);
}
function kt(e) {
	return e.replace(Et, (e) => Tt.get(e));
}
var At = [
	[
		"〇一二三四五六七八九",
		"十百千",
		"万億兆",
		!0,
		!0,
		!0
	],
	[
		"〇壱弐参四伍六七八九",
		"拾百阡",
		"萬億兆",
		!0,
		!1,
		!1
	],
	[
		Ct,
		"十百千",
		"万億兆",
		!0,
		!0,
		!1
	],
	[
		"○一二三四五六七八九",
		"十百千",
		"万亿兆",
		!1,
		!1,
		!0
	],
	[
		"零壹贰叁肆伍陆柒捌玖",
		"拾佰仟",
		"万亿兆",
		!1,
		!1,
		!1
	],
	[
		Ct,
		"十百千",
		"万亿兆",
		!1,
		!1,
		!1
	],
	[
		"○一二三四五六七八九",
		"十百千",
		"萬億兆",
		!1,
		!1,
		!0
	],
	[
		"零壹貳參肆伍陸柒捌玖",
		"拾佰仟",
		"萬億兆",
		!1,
		!1,
		!1
	],
	[
		Ct,
		"十百千",
		"萬億兆",
		!1,
		!1,
		!1
	],
	[
		"０一二三四五六七八九",
		"十百千",
		"万億兆",
		!0,
		!1,
		!0
	],
	[
		"零壹貳參四伍六七八九",
		"拾百阡",
		"萬億兆",
		!0,
		!1,
		!1
	],
	[
		Ct,
		"十百千",
		"万億兆",
		!0,
		!0,
		!1
	],
	[
		"영일이삼사오육칠팔구",
		"십백천",
		"만억조",
		!0,
		!1,
		!0
	]
];
function jt(e, t, n = 0) {
	let r = n;
	if (!r && e >= 1 && e <= 3) {
		let n = String(t || "").toLowerCase(), i = /^ja(?:-|$)/.test(n) ? 27 : /^ko(?:-|$)/.test(n) ? 36 : /^zh(?:-|$)/.test(n) ? /hant|-(?:tw|hk|mo)(?:-|$)/.test(n) ? 33 : 30 : 0;
		i && (r = i + e - 1);
	}
	if (!r && !(e >= 1 && e <= 3)) return null;
	let i = At[r - 27];
	return {
		digits: i?.[0] || wt[r] || St,
		system: i,
		dateUnits: !!i && i[0] !== Ct,
		expanded: !n && e >= 1 && e <= 3
	};
}
function W(e, t) {
	return t ? String(e).replace(/[0-9]/g, (e) => t.digits[Number(e)]) : String(e);
}
function Mt(e, t, n = !1) {
	if (!t?.system || e.length < 2 || /^0/.test(e)) return W(e, t);
	let [r, i, a, o, s, c] = t.system, l = n ? c : s, u = "", d = !1, f = [];
	for (let t = e.length; t > 0;) {
		let n = f.length === a.length ? 0 : Math.max(0, t - 4);
		f.unshift(e.slice(n, t)), t = n;
	}
	return f.forEach((e, n) => {
		let s = f.length - n - 1;
		if (/[1-9]/.test(e)) {
			if (e.length > 4) u += W(e, t);
			else for (let t = 0; t < e.length; t++) {
				let n = Number(e[t]), a = e.length - t - 1;
				if (!n) {
					d ||= !!u;
					continue;
				}
				d && !o && (u += r[0]), d = !1, n === 1 && a && l || (u += r[n]), a && (u += i[a - 1]);
			}
			s && (u += a[s - 1]), d = !1;
		}
	}), u || r[0];
}
function G(e, t) {
	return t?.digits === Ct ? W(e, t) : Mt(e, t, !0);
}
function Nt(e) {
	let [t, n] = Math.abs(e).toExponential(14).split("e"), r = t.replace(".", "").replace(/0+$/, "") || "0", i = Number(n) + 1;
	if ((i <= 0 ? 2 - i + r.length : Math.max(i, r.length + +(i < r.length))) > 255) return null;
	let a = i <= 0 ? `0.${"0".repeat(-i)}${r}` : i >= r.length ? r.padEnd(i, "0") : `${r.slice(0, i)}.${r.slice(i)}`;
	return e < 0 ? `-${a}` : a;
}
function Pt(e, t, n = ".") {
	if (!t) return e;
	if (/[eE][+-]\d+$/.test(e)) return W(e, t);
	let r = e.startsWith("-"), [i, a] = (r ? e.slice(1) : e).split(n);
	return !/^\d+$/.test(i) || a != null && !/^\d+$/.test(a) ? e : (r ? "-" : "") + Mt(i, t) + (a == null ? "" : n + W(a, t));
}
//#endregion
//#region src/core/numfmt.js
var K = Symbol("format overflow"), Ft = Symbol("rounded unsigned zero"), It = 9e3, Lt = {
	5: 2333,
	7: 543
}, Rt = null;
function zt(e) {
	return Rt ??= [
		[
			2019,
			5,
			1,
			"R",
			"令",
			"令和"
		],
		[
			1989,
			1,
			8,
			"H",
			"平",
			"平成"
		],
		[
			1926,
			12,
			25,
			"S",
			"昭",
			"昭和"
		],
		[
			1912,
			7,
			30,
			"T",
			"大",
			"大正"
		],
		[
			1868,
			9,
			8,
			"M",
			"明",
			"明治"
		]
	].map(([e, t, n, r, i, a]) => ({
		from: Q(e, t, n),
		year: e,
		initial: r,
		short: i,
		name: a
	})), Rt.find((t) => e >= t.from) || null;
}
function Bt(e, t) {
	let n = String(e);
	return e >= 1e3 ? W(n, t) : t?.dateUnits ? G(String(e % 100).padStart(2, "0"), t) : W(`0${n[0]}`, t);
}
function Vt(e) {
	let t = e.slice(1).split("-").slice(1).join("-");
	return /^[0-9a-f]+$/i.test(t) ? (parseInt(t, 16) & 65535) == 1041 : /^ja(-|$)/i.test(t);
}
var Ht = /* @__PURE__ */ new Map([
	[1033, "en-US"],
	[2057, "en-GB"],
	[16393, "en-IN"],
	[3081, "en-AU"],
	[1031, "de-DE"],
	[1036, "fr-FR"],
	[1034, "es-ES"],
	[3082, "es-ES"],
	[1040, "it-IT"],
	[1043, "nl-NL"],
	[1046, "pt-BR"],
	[2070, "pt-PT"],
	[1053, "sv-SE"],
	[1030, "da-DK"],
	[1044, "nb-NO"],
	[1035, "fi-FI"],
	[1045, "pl-PL"],
	[1029, "cs-CZ"],
	[1055, "tr-TR"],
	[1049, "ru-RU"],
	[1041, "ja-JP"],
	[2052, "zh-CN"],
	[1028, "zh-TW"],
	[1042, "ko-KR"],
	[3076, "zh-HK"],
	[4100, "zh-SG"],
	[5124, "zh-MO"],
	[2066, "ko-KR-x-johab"],
	[1025, "ar-SA"],
	[2049, "ar-IQ"],
	[3073, "ar-EG"],
	[4097, "ar-LY"],
	[5121, "ar-DZ"],
	[6145, "ar-MA"],
	[7169, "ar-TN"],
	[8193, "ar-OM"],
	[9217, "ar-YE"],
	[10241, "ar-SY"],
	[11265, "ar-JO"],
	[12289, "ar-LB"],
	[13313, "ar-KW"],
	[14337, "ar-AE"],
	[15361, "ar-BH"],
	[16385, "ar-QA"]
]), Ut = {
	1: "ar",
	2: "bg",
	3: "ca",
	4: "zh",
	5: "cs",
	6: "da",
	7: "de",
	8: "el",
	9: "en",
	10: "es",
	11: "fi",
	12: "fr",
	13: "he",
	14: "hu",
	15: "is",
	16: "it",
	17: "ja",
	18: "ko",
	19: "nl",
	20: "nb",
	21: "pl",
	22: "pt",
	24: "ro",
	25: "ru",
	26: "hr",
	27: "sk",
	28: "sq",
	29: "sv",
	30: "th",
	31: "tr",
	33: "id",
	34: "uk",
	36: "sl",
	37: "et",
	38: "lv",
	39: "lt",
	32: "ur",
	41: "fa",
	42: "vi",
	57: "hi",
	69: "bn",
	73: "ta",
	74: "te",
	78: "mr"
};
function Wt(e) {
	let t = e.slice(1).split("-").slice(1).join("-");
	if (/^[0-9a-f]+$/i.test(t)) {
		let e = parseInt(t, 16) & 65535;
		return (e & 1023) == 18 && e >>> 10 > 2 ? null : Ht.get(e) || Ut[e & 1023] || null;
	}
	return /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i.test(t) ? t : null;
}
function Gt(e) {
	let t = e.slice(1).split("-").slice(1).join("-");
	return /^[0-9a-f]+$/i.test(t) ? parseInt(t, 16) >>> 16 & 255 : 0;
}
function Kt(e) {
	let t = e.slice(1).split("-").slice(1).join("-");
	return /^[0-9a-f]+$/i.test(t) ? parseInt(t, 16) >>> 24 & 255 : 0;
}
function qt(e, t) {
	if (!t) return $(e);
	let n = t.expanded ? Nt(e) : $(e);
	return n == null ? $(e) : Pt(t.expanded ? n.replace(".", X().decimal) : n, t, X().decimal);
}
function Jt(e) {
	let t = e.slice(1).split("-").slice(1).join("-"), n = /^[0-9a-f]+$/i.test(t) ? parseInt(t, 16) & 65535 : 0;
	return n === 63488 ? "date" : n === 62464 ? "time" : null;
}
function Yt(e) {
	let t = /^\[(\$[^\]]*)\]/.exec(String(e || ""));
	return t ? Wt(t[1]) : null;
}
function Xt(e) {
	if (!e || e === "en-US") return "";
	for (let [t, n] of Ht) if (n === e) return `[$-${t.toString(16)}]`;
	return "";
}
function Zt(e) {
	if (/^(h+|m+|s+)$/i.test(e)) return { kind: "elapsed" };
	if (e.startsWith("$")) return { kind: "locale" };
	let t = /^(black|blue|cyan|green|magenta|red|white|yellow)/i.exec(e);
	if (t) return {
		kind: "color",
		name: t[1].toLowerCase()
	};
	let n = /^color\s*(\d+)/i.exec(e);
	if (n && Number(n[1]) >= 1 && Number(n[1]) <= 56) return {
		kind: "color",
		index: Number(n[1])
	};
	let r = /^DBNum([1-4])/i.exec(e);
	if (r) return {
		kind: "number shape",
		mode: Number(r[1])
	};
	let i = /^(<=|>=|<>|=|<|>)/.exec(e);
	if (i) {
		let t = /^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))([eE][+-]?\d*)?/.exec(e.slice(i[0].length)), n = t?.[2];
		if (n && !/^[eE][+-]?\d+$/.test(n)) return null;
		let r = 0;
		if (t) {
			let e = t[1].replace(/^[+-]/, ""), i = e.indexOf("."), a = e.replace(".", ""), o = /^0*/.exec(a)[0].length, s = Number(n?.slice(1) || 0) + (i < 0 ? a.length : i) - o;
			if (Math.abs(s) > Math.floor(Math.log10(Number.MAX_VALUE))) return null;
			r = Number(`0.${a.slice(o, o + 15) || "0"}e${s}`), Math.abs(r) < 2 ** -1022 && (r = 0), t[1].startsWith("-") && (r = -r);
		}
		return {
			kind: "condition",
			op: i[0],
			limit: r
		};
	}
	return null;
}
function Qt(e) {
	let t = [], n = "", r = !1;
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (a === "\"") {
			r = !r, n += a;
			continue;
		}
		if ((a === "\\" || !r && (a === "_" || a === "*")) && i + 1 < e.length) {
			n += a + e[++i];
			continue;
		}
		if (a === ";" && !r) {
			t.push(n), n = "";
			continue;
		}
		n += a;
	}
	return t.push(n), t;
}
function $t(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = 0, i = !1, a = !1, o = !1, s = !1, c = !0, l = null, u = !1, d = e;
	for (; r < d.length;) {
		let e = d[r], f = /^[bB][12]/.test(d.slice(r));
		if (e !== "[" && !f && (c = !1), e === "\"") {
			let e = r + 1, n = "";
			for (; e < d.length && d[e] !== "\"";) n += d[e++];
			t.push({
				type: "lit",
				text: n
			}), r = e + 1;
			continue;
		}
		if (e === "\\") {
			t.push({
				type: "lit",
				text: d[r + 1] ?? ""
			}), r += 2;
			continue;
		}
		if (e === "_" || e === "*") {
			let n = String.fromCodePoint(d.codePointAt(r + 1) ?? 32);
			t.push({
				type: "lit",
				text: e === "_" ? " " : "",
				spacing: {
					type: e === "_" ? "pad" : "fill",
					char: n
				}
			}), r += 1 + n.length;
			continue;
		}
		if (e === "[") {
			let e = d.indexOf("]", r), i = e < 0 ? d.slice(r + 1) : d.slice(r + 1, e), a = Zt(i);
			e < 0 ? t.bracketError ||= "Close the bracket: a directive goes between a pair, like [Red] or [>100]" : a ? a.kind !== "elapsed" && n.has(a.kind) && (t.bracketError ||= `Use only one ${a.kind} directive in each section`) : t.bracketError ||= `Invalid code in brackets: [${i}]`, a && n.add(a.kind), a?.kind === "condition" && (t.condition ||= {
				op: a.op,
				limit: a.limit
			}), a?.kind === "number shape" && (t.numberShape = a.mode), a?.kind === "elapsed" ? (t.push({
				type: "elapsed",
				text: i.toLowerCase()
			}), s = !0, c = !1) : a?.kind === "locale" && (t.locale = !0, t.push({
				type: "lit",
				text: i.slice(1).split("-")[0]
			}), u = !0), r = e < 0 ? d.length : e + 1;
			continue;
		}
		if (/[AaPp]/.test(e) && /^(AM\/PM|A\/P)/i.test(d.slice(r))) {
			let e = /^(?:AM\/PM|A\/P)+/i.exec(d.slice(r));
			t.push({
				type: "ampm",
				text: e[0]
			}), s = !0, r += e[0].length;
			continue;
		}
		if (/^general/i.test(d.slice(r))) {
			t.general = (t.general || 0) + 1, t.push({
				type: "general",
				text: d.slice(r, r + 7)
			}), r += 7;
			continue;
		}
		if (/[eE]/.test(e) && /^[eE][+-]/.test(d.slice(r))) {
			t.push({
				type: "exp",
				text: d.slice(r, r + 2)
			}), r += 2;
			continue;
		}
		if (f) {
			let e = d[r + 1] === "1" ? "gregorian" : "hijri";
			(!c || l != null && (l !== r || t.selector !== e)) && (t.calendarError ||= "Place one calendar selector (B1 or B2) before the format content"), t.selector = e, e === "hijri" && !u && (t.hijri = !0), t.push({
				type: "calendar",
				text: e
			}), s = !0, r += 2, l = r;
			continue;
		}
		if (/^a{3}/i.test(d.slice(r))) {
			let e = /^a+/i.exec(d.slice(r))[0];
			if (/^(AM\/PM|A\/P)/i.test(d.slice(r + e.length - 1)) && (e = e.slice(0, -1)), e.length >= 3) {
				t.push({
					type: "date",
					text: e.length === 3 ? "ddd" : "dddd",
					raw: e
				}), s = !0, r += e.length;
				continue;
			}
		}
		if (/[ymdhsegb]/i.test(e)) {
			let n = r;
			for (; n < d.length && d[n].toLowerCase() === e.toLowerCase() && (n === r || !/^general/i.test(d.slice(n)));) n++;
			let i = d.slice(r, n).toLowerCase();
			t.push({
				type: "date",
				text: i,
				raw: d.slice(r, n),
				localizedYear: u
			}), s = !0, r = n;
			continue;
		}
		if (i && /[1-9]/.test(e) || a && /[1-9]/.test(e)) {
			let e = /^\d+/.exec(d.slice(r))[0];
			t.push({
				type: "denominator",
				text: e
			}), i = !1, a = !0, r += e.length;
			continue;
		}
		if ("0#?".includes(e)) {
			t.push({
				type: "digit",
				text: e
			}), i = !1, o = !0, r++;
			continue;
		}
		if (e === ".") {
			let n = s && /^\.0+/.exec(d.slice(r));
			if (n) {
				t.push({
					type: "subsecond",
					text: n[0]
				}), r += n[0].length;
				continue;
			}
			t.push({
				type: "point",
				text: e
			}), r++;
			continue;
		}
		if (e === ",") {
			let e = r + 1;
			for (; d[e] === ",";) e++;
			if ([
				"digit",
				"denominator",
				"point",
				"exp"
			].includes(t.at(-1)?.type)) for (; r < e; r++) t.push({
				type: "comma",
				text: ","
			});
			else t.push({
				type: "lit",
				text: ","
			}), r = e;
			continue;
		}
		if (e === "%") {
			t.push({
				type: "percent",
				text: e
			}), r++;
			continue;
		}
		if (e === "@") {
			t.push({
				type: "at",
				text: e
			}), r++;
			continue;
		}
		if (e === "/" && o && !s) {
			t.push({
				type: "slash",
				text: e
			}), i = !0, a = !1, r++;
			continue;
		}
		t.push({
			type: "lit",
			text: e,
			unquotedDigit: /[1-9]/.test(e),
			unquotedSlash: e === "/"
		}), r++;
	}
	if (!s) return t;
	let f = Array(t.length);
	for (let e = t.length - 1, n = null; e >= 0; e--) {
		f[e] = n === "s";
		let r = t[e];
		r.type === "date" || r.type === "elapsed" ? n = r.text[0] : r.type === "subsecond" && (n = "s");
	}
	let p = !1, m = !1;
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		(n.type === "date" || n.type === "elapsed") && n.text[0] === "h" ? (p = !0, m = !1) : n.type === "subsecond" || (n.type === "date" || n.type === "elapsed") && n.text[0] === "s" ? p = !0 : n.type === "elapsed" && n.text[0] === "m" ? m = !0 : n.type === "date" && /^m{1,2}$/.test(n.text) && (n.minutes = p && !m || f[e], n.minutes && (m = !0));
	}
	let h = !1, g = null;
	for (let e of t) e.unit = e.type === "elapsed" ? e.text[0] : e.type === "date" ? /^[hs]/.test(e.text) ? e.text[0] : e.minutes ? "m" : null : null, h ||= e.type === "elapsed", e.unit && (g == null || "hms".indexOf(e.unit) < "hms".indexOf(g)) && (g = e.unit);
	return t.elapsedUnit = h ? g : null, t.needsClock = t.some((e) => e.type === "subsecond" || [
		"date",
		"elapsed",
		"ampm"
	].includes(e.type) && (!t.elapsedUnit || e.unit !== t.elapsedUnit)), t;
}
function en(e) {
	return e.some((e) => e.type === "date" || e.type === "elapsed" || e.type === "ampm" || e.type === "subsecond") && !e.some((e) => e.type === "digit");
}
function tn(e) {
	if (e.calendarError) return e.calendarError;
	let t = 0, n = !1, r = !1, i = !1, a = /* @__PURE__ */ new Set();
	for (let o of e) if (o.type === "elapsed") {
		if (t++, [...a].some((e) => "hms".indexOf(e) <= "hms".indexOf(o.text[0]))) return "Place the elapsed-time field before ordinary fields of the same or larger unit";
	} else if (o.type === "ampm") n = !0;
	else if (o.type === "date") r = !0, (/^[hs]/.test(o.text) || o.minutes) && a.add(o.minutes ? "m" : o.text[0]);
	else if (o.type === "digit") {
		if (n) return "Place numeric placeholders before AM/PM or A/P";
		i = !0;
	} else if (o.type === "subsecond" && o.text.length > 4) return "Use one to three zeros for fractional seconds, such as ss.000";
	return i && e.some((e) => e.type === "subsecond") ? "Use fractional seconds only with clock fields" : (r || t) && e.some((e) => e.type === "percent") ? "Quote a literal percent sign in a date/time format" : i && (r || t || e.selector) ? "Quote text among digits, like 0 \"days\": d, m, y, h, s, e, g and b are date letters" : (r || t || n || e.selector) && e.some((e) => e.unquotedDigit) ? "Quote literal digits in a date/time format, such as yyyy\"1\"" : t > 1 ? "Use one elapsed-time field per section, such as [h]:mm:ss" : t && n ? "Remove AM/PM or A/P from an elapsed-time format" : null;
}
function nn(e, t, n) {
	let r = e.some((e) => e.type === "at");
	return r && t !== n - 1 ? "Place the text section last in the format" : !r && t !== 3 ? null : e.condition ? "Use conditions only in numeric sections" : r && e.general ? "Use either @ or General in a text section, not both" : e.some((e) => ![
		"lit",
		"at",
		"general",
		"calendar",
		"ampm"
	].includes(e.type) || e.unquotedDigit || e.unquotedSlash) ? "Quote numeric and date characters in a text section" : null;
}
function rn(e) {
	if (!en(e)) return null;
	let t = e.some((e) => e.type === "elapsed" || e.type === "ampm" || e.type === "subsecond" || e.type === "date" && (/^[hs]/.test(e.text) || e.minutes));
	return e.some((e) => e.type === "date" && /^[ydebg]/.test(e.text)) || e.some((e) => e.type === "date" && /^m/.test(e.text) && !e.minutes) ? t ? "datetime" : "date" : "time";
}
function an(e, t) {
	if (typeof e != "number") return null;
	let n = kn(String(t || "General"));
	if (n.syntaxError) return null;
	let { section: r } = jn(n, e);
	return r == null ? null : ln(n, r) || rn(n.tokensOf(r));
}
function on(e, t) {
	let n = kn(String(t || "General"));
	if (n.syntaxError) return !1;
	let { section: r } = jn(n, e);
	if (r == null || ln(n, r)) return !1;
	let i = n.tokensOf(r);
	return i.some((e) => e.type === "slash") && !vn(i);
}
var sn = /* @__PURE__ */ new Map();
function cn(e) {
	let t = Y(), n = `${t}:${e}`;
	if (sn.has(n)) return sn.get(n);
	let r = new Intl.DateTimeFormat(t, {
		...e === "date" ? { dateStyle: "full" } : { timeStyle: "medium" },
		calendar: "gregory",
		numberingSystem: "latn",
		timeZone: "UTC"
	}), i = new Date(Date.UTC(2001, 0, 2, 3, 4, 5)), a = {
		year: "yyyy",
		weekday: "dddd",
		minute: "mm",
		second: "ss",
		dayPeriod: "AM/PM"
	}, o = (e) => `"${e.replaceAll("\"", "\"\\\"\"")}"`, s = $t(r.formatToParts(i).map(({ type: e, value: t }) => a[e] ? a[e] : e === "month" ? /^\d+$/.test(t) ? "m".repeat(t.length) : "mmmm" : e === "day" ? "d".repeat(t.length) : e === "hour" ? "h".repeat(t.length) : o(t.replace(/[\u00a0\u202f]/g, " "))).join("")), c = s.find((e) => e.type === "ampm");
	return c && (c.names = [3, 15].map((e) => r.formatToParts(new Date(Date.UTC(2001, 0, 2, e))).find((e) => e.type === "dayPeriod").value)), sn.set(n, s), s;
}
function ln(e, t) {
	return e.system && e.tokensOf(t).locale ? e.system : null;
}
function un(e, t = 0) {
	let n = t === 3 ? 5.787037037037248e-9 : .5 / 10 ** t / 86400, r = e + n, i = Math.floor(r), a = (r - i) * 86400, o = Math.floor(a), s = Math.floor(o / 3600), c = Math.floor(o % 3600 / 60), l = Math.floor(o % 60), u = (r - i) * 24, d = (u - Math.floor(u)) * 60, f = (d - Math.floor(d)) * 60, p = 10 ** t, m = t ? Math.floor(Number((f % 1 * p).toPrecision(15))) : 0;
	return {
		roundingDays: n,
		shownDay: i,
		secondsExact: a,
		clockSeconds: f,
		H: s,
		M: c,
		S: l,
		fraction: String(m % p).padStart(t, "0")
	};
}
var dn = {
	"en-IN": ["AM", "PM"],
	nl: ["AM", "PM"],
	"pt-PT": ["AM", "PM"],
	nb: ["am", "pm"]
}, fn = /* @__PURE__ */ new Map();
function pn(e, t, n) {
	if (e.names) return e.names[+(t >= 12)];
	if (n) {
		if (!fn.has(n)) {
			let e = null;
			try {
				if (Intl.DateTimeFormat.supportedLocalesOf(n).length) {
					let t = new Intl.DateTimeFormat(n, {
						hour: "numeric",
						hour12: !0,
						timeZone: "UTC"
					}), r = t.resolvedOptions().locale;
					e = dn[r] || dn[r.split("-")[0]] || [3, 15].map((e) => t.formatToParts(new Date(Date.UTC(2001, 0, 1, e))).find((e) => e.type === "dayPeriod").value);
				}
			} catch {}
			fn.size >= On && fn.clear(), fn.set(n, e);
		}
		let e = fn.get(n);
		if (e) return e[+(t >= 12)];
	}
	return e.text.length > 3 ? t >= 12 ? "PM" : "AM" : e.text[t >= 12 ? 2 : 0];
}
var q = /* @__PURE__ */ new Map(), mn = {
	2: "en-US",
	4: "zh-TW",
	5: "en-US",
	7: "th-TH"
};
function hn(e, t, n = !1) {
	if (e === 8) return st(t, !0, n);
	if (dt(e)) return xt(e, t);
	if (e === 16 && t) return le(t);
	if (e === 22 && t) return Re(t);
	let r = (e === 7 && n ? null : mn[e]) || t || Y(), i = /^ar(?:-|$)/i.test(r), a = (e === 3 || e === 7) && i, o = (e === 0 || e === 1) && i;
	if (e !== 4 && e !== 7 && !a && !o) return Z(r);
	let s = `${e}:${r}`;
	if (!q.has(s)) {
		q.size >= On && q.clear();
		let t = Z(r);
		if (o) {
			let e = Z(/^ar-(?:IQ|SY|JO|LB)(?:-|$)/i.test(r) ? r : "ar-EG"), t = e.months.long.map((e) => e.replaceAll(" ", "\xA0")), n = [...e.days.long];
			n[1] = "الإثنين", q.set(s, {
				months: {
					long: t,
					short: t,
					inDate: t,
					shortInDate: t
				},
				days: {
					long: n,
					short: n
				}
			});
		} else if (e === 4) {
			let e = [
				"一月",
				"二月",
				"三月",
				"四月",
				"五月",
				"六月",
				"七月",
				"八月",
				"九月",
				"十月",
				"十一月",
				"十二月"
			];
			q.set(s, {
				...t,
				months: {
					long: e,
					short: e,
					inDate: e,
					shortInDate: e
				}
			});
		} else {
			let e = a ? [
				"أحد",
				"اثنين",
				"ثلاثاء",
				"أربعاء",
				"خميس",
				"جمعة",
				"سبت"
			] : [
				"อา.",
				"จ.",
				"อ.",
				"พ.",
				"พฤ.",
				"ศ.",
				"ส."
			], n = a ? {
				...t.months,
				inDate: t.months.long,
				shortInDate: t.months.short
			} : t.months;
			if (a && /^ar-(?:JO|LB)(?:-|$)/i.test(r)) {
				let e = [...n.short];
				e[0] = "كانون ٢", e[9] = "تشرين ١", e[10] = "تشرين ٢", e[11] = "كانون ١", n = {
					...n,
					short: e,
					shortInDate: e
				};
			}
			q.set(s, {
				...t,
				months: n,
				days: {
					...t.days,
					short: e
				}
			});
		}
	}
	return q.get(s);
}
function gn(e, t, n = !1, r = null, i = 0, a = null) {
	if (!Number.isFinite(e) || e < 0) return K;
	let o = t.some((e) => e.type === "ampm"), s = dt(i), c = t.hijri || s || [
		6,
		8,
		16,
		22,
		23
	].includes(i), l = c && (i === 0 || i === 6), u = l || i === 23, d = t.hijri && !r && (s || [
		1,
		3,
		4,
		5,
		8,
		16,
		22
	].includes(i)), f = hn(i === 4 && !r && !t.hijri ? 0 : i, d ? "ar" : r, d), p = u ? I(r, !1, f, i === 23) : f;
	d && (p = {
		...p,
		days: [
			5,
			17,
			18
		].includes(i) ? null : I(null, !1, f).days
	});
	let m = t.some((e) => e.type === "date" && /^d{1,2}$/.test(e.text)), g = null, _ = null, v = !1, y = (e, n) => _ !== null && n > 3 ? _ : (n === 3 && (_ = null), t.hijri && !d && (n === 3 || !r && i === 0 && v) && (p = u ? I(null, !0, f, i === 23) : hn(i, "ar", !0), g = Math.min(e, p.days.long.length) - 1), i === 8 && r && g === null && (j.y >= 8263 || /^he(?:-|$)/i.test(r) && j.y % 1e3 == 0) ? K : (n === 3 ? m ? p.months.shortInDate : p.months.short : n === 4 ? m ? p.months.inDate : p.months.long : p.months.narrow || p.months.long.map((e) => Array.from(e)[0]))[e - 1]), b = t.reduce((e, t) => t.type === "subsecond" ? Math.max(e, t.text.length - 1) : e, 0), { roundingDays: x, shownDay: S, secondsExact: C, clockSeconds: w, H: T, M: E, S: D, fraction: O } = un(e, b), k;
	t.general && t.needsClock && (k = b ? w % 1 * 10 ** b : w);
	let A = or(S), j = A, { elapsedUnit: M, needsClock: N } = t;
	if (N && (S >= sr || !Number.isFinite(j.y))) return K;
	if (N && c) {
		if (S === 60 || i === 4 && A.y < 1912) return K;
		if (j = {
			...j,
			d: Math.max(1, j.d)
		}, d && (i === 1 || i === 3 || i === 16 || i === 22)) {
			let e = i === 3 ? zt(sr - 1).year + A.y - zt(S).year : A.y;
			j.weekday = new Date(Date.UTC(e, A.m - 1, j.d)).getUTCDay();
		}
		l ? j = h(j) : s ? j = gt(j, i) : i === 8 ? j = tt(j) : i === 23 ? j = Ge(j) : i === 16 ? j = te(j) : i === 22 ? j = De(j) : i === 3 ? j = {
			...j,
			y: j.y - zt(S).year + 1
		} : i === 4 ? j = {
			...j,
			y: j.y - 1911
		} : Lt[i] && (j = {
			...j,
			y: j.y + Lt[i]
		});
	}
	N && i === 8 && d && (j = {
		...j,
		weekday: et(j)
	}), N && s && d && (j = {
		...j,
		weekday: _t(j, i)
	}), i === 8 && !d && (p = st(r, j.leap));
	let P = e, F = !1, ee = (e, t) => {
		let n = P + x;
		return e === "s" && (n *= 60), e !== "h" && (n *= 60), n = Math.floor(n * 24), (n >= 0x38d7ea4c68000 ? bn(n) : String(n)).padStart(t, "0");
	}, L = i === 3 ? c ? zt(Q(j.y, j.m, j.d)) || Rt.at(-1) : zt(S) : !c && i === 0 && (n || /^ja(-|$)/i.test(r || Y())) ? zt(S) : null, R = L ? j.y - L.year + 1 >>> 0 : null, z = "";
	for (let n of t) {
		let s = n.unit;
		if (M && s === M) {
			z += Pt(ee(s, n.text.length), a);
			continue;
		}
		if (!F && [
			"date",
			"elapsed",
			"ampm",
			"subsecond"
		].includes(n.type)) {
			if (v = n.type === "date" && /^m{3,}$/.test(n.text), t.hijri && !r && i === 0 && n.type === "date" && /^d{3,}$/.test(n.text)) {
				if (j.y >= It) return K;
				let e = new Date(Date.UTC(A.y, A.m - 1, Math.max(1, A.d))).getUTCDay();
				_ = p.days.long[e];
			}
			P = C % 60, F = !0;
		}
		switch (n.type) {
			case "lit":
				z += n.rendered ?? n.text;
				break;
			case "general":
				z += qt(N ? k : e, a);
				break;
			case "ampm":
				z += pn(n, T, r);
				break;
			case "elapsed":
				z += G(String(s === "h" ? T : s === "m" ? E : D).padStart(n.text.length, "0"), a);
				break;
			case "date": {
				let e = n.text[0], t = n.text.length;
				if (e === "d" && t >= 3 && !p.days || e === "d" && t >= 3 && i === 8 && d && j.y >= 8263) return K;
				if (e === "y" || e === "b") {
					if (e === "y" && i === 3 && L) {
						z += G(String(R).padStart(2, "0"), a);
						break;
					}
					if (e === "y" && i === 4) {
						z += Bt(j.y, a);
						break;
					}
					let r = n.localizedYear ? e === "y" ? Lt[i] || 0 : i === 7 ? 543 : 0 : e === "b" ? 543 : 0, o = String(j.y + (e === "y" && t <= 2 && a?.dateUnits ? 0 : r)), s = e === "b" && !a?.dateUnits ? o.slice(2, 4).padEnd(2, "\0") : e === "b" ? o.padStart(4, "0").slice(2, 4) : o.slice(-2);
					z += t <= 2 ? G(s, a) : Bt(Number(o), a);
				} else if (e === "e") z += L ? G(String(R).padStart(Math.min(t, 2), "0"), a) : Bt(j.y, a);
				else if (e === "g") z += L ? t === 1 ? L.initial : t === 2 ? L.short : L.name : "";
				else if (e === "d") z += t <= 2 ? G(String(j.d).padStart(t, "0"), a) : _ ?? (t === 3 ? p.days.short[g ?? j.weekday] : p.days.long[g ?? j.weekday]);
				else if (e === "h") {
					let e = o ? T % 12 || 12 : T;
					z += G(String(e).padStart(Math.min(t, 2), "0"), a);
				} else if (e === "s") z += G(String(D).padStart(Math.min(t, 2), "0"), a);
				else if (e === "m") {
					if (n.minutes) z += G(String(E).padStart(t === 1 ? 1 : 2, "0"), a);
					else {
						let e = t <= 2 ? G(String(j.m).padStart(t, "0"), a) : y(j.m, Math.min(t, 5));
						if (e === K) return K;
						z += e;
					}
				}
				break;
			}
			case "subsecond":
				z += `${X().decimal}${W(O.slice(0, n.text.length - 1), a)}`, P = C % 1 * 10 ** b;
				break;
			case "point":
				z += ".";
				break;
			case "comma":
				z += ",";
				break;
			case "slash":
			case "percent":
			case "at": z += n.text;
		}
	}
	return z;
}
function _n(e, t) {
	t = Math.min(t, 2 ** 53 - 1);
	let n = 2 ** 31 - 1;
	if (!Number.isFinite(e) || e >= n) return null;
	if (Number.isInteger(e)) return [e, 1];
	let r = 0, i = 1, a = 1, o = 0, s = e;
	for (let c = 0; c < 100; c++) {
		let c = Math.floor(s), l = c * a, u = r + l, d = i + c * o;
		if (l >= n || d > t || !Number.isSafeInteger(u) || !Number.isSafeInteger(d)) break;
		if ([r, i, a, o] = [
			a,
			o,
			u,
			d
		], e === a / o) return [a, o];
		s = 1 / (s - c);
	}
	return o <= 1 ? [Math.round(e), 1] : [a, o];
}
function vn(e) {
	let t = e.filter((e) => e.type === "slash");
	if (!t.length) return null;
	if (t.length !== 1) return "A fraction format has one slash between its numerator and denominator";
	let n = e.slice(e.indexOf(t[0]) + 1);
	if (!n.some((e) => e.type === "digit" || e.type === "denominator")) return "A fraction needs a denominator, like ?/? or ?/16";
	let r = e.indexOf(t[0]), i = e.findLastIndex((e, t) => t < r && e.type === "digit"), a = n.findIndex((e) => e.type === "digit" || e.type === "denominator"), o = n.findIndex((e, t) => t > a && (e.type === "lit" || e.type === "percent"));
	return e.slice(0, i).some((e) => e.type === "point") || n.slice(0, o < 0 ? n.length : o).some((e) => e.type === "point") ? "Fraction fields need integer digits; quote a literal decimal point" : n.some((e) => e.type === "denominator" && e.text.length > 5) ? "A literal fraction denominator can have at most five digits" : n.some((e, t) => e.type === "denominator" && n[t + 1]?.type === "digit") ? "Use either placeholders or a fixed number for the denominator, like ?/?? or ?/16" : null;
}
function yn(e) {
	let t = e.findIndex((e) => e.type === "exp");
	if (t < 0) return null;
	let n = e.slice(0, t), r = e.slice(t + 1);
	if (e[t].text[0] !== "E") return "Use uppercase E for scientific notation, like 0.00E+00";
	if (r.some((e) => e.type === "exp")) return "A scientific format has one exponent";
	if (!n.some((e) => e.type === "digit") || !r.some((e) => e.type === "digit")) return "An exponent needs digits on both sides, like 0.00E+00";
	if (e.some((e) => e.type === "slash")) return "Use a decimal mantissa with an exponent, like 0.00E+00";
	let i = r.findLastIndex((e) => e.type === "digit"), a = e.findIndex((e) => e.type === "point");
	return r.some((e, n) => e.type === "comma" && n < i && (a < 0 || n + t + 1 < a)) ? "Remove commas between integer exponent digits, like 0E+000" : null;
}
function bn(e) {
	let [t, n] = e.toExponential(14).split("e");
	return t.replace(".", "").padEnd(Number(n) + 1, "0");
}
function xn(e) {
	return e.type === "date" ? e.raw : e.type === "elapsed" ? `[${e.text}]` : e.rendered ?? e.text;
}
function Sn(e, t, n = null) {
	let r = String(e), i = 0, a = r.length, o = "", s = !0, c = (e) => {
		let t = "";
		for (let n = 0; n < e; n++) t += r[i++] ?? "0";
		return t;
	};
	for (let e = 0; e < t.length;) {
		let l = t[e];
		if (l.type === "denominator") {
			let t = l.text.length, r = Math.min(t, a);
			o += W(l.text.slice(0, r).padEnd(t), n), i += r, a -= t, s = !1, e++;
			continue;
		}
		if (l.type !== "digit") {
			o += l.type === "comma" ? "" : xn(l), e++;
			continue;
		}
		let u = e + 1;
		if (s) {
			for (; t[u]?.type === "digit";) u++;
			let r = t.slice(e, u), i = Math.min(a, r.length), l = c(i), d = r[0].text === "?", f = (d ? r.slice(i) : r.slice(0, r.length - i)).map((e) => e.text === "?" ? " " : e.text === "0" ? "0" : "").join("");
			o += W(d ? l + f : f + l, n), a -= r.length, s = !1;
		} else if (l.text === "?") {
			for (; t[u]?.type === "digit" && t[u].text === "?";) u++;
			a = Math.abs(a);
			let r = Math.min(a, u - e);
			o += W(c(r), n) + " ".repeat(u - e - r), a -= u - e;
		} else {
			for (; t[u]?.type === "digit" && t[u].text !== "?";) u++;
			let s = t.slice(e, u).filter((e) => e.text === "0").length;
			o += W(a >= 0 ? c(a) + "0".repeat(u - e) : "0".repeat(Math.max(1, s)), n), r = "0", i = 0, a = 1;
		}
		e = u;
	}
	return o;
}
function Cn(e, t) {
	let n = Array(t.length), r = e.length;
	for (let i = t.length - 1; i >= 0; i--) n[i] = r > 0 ? e[--r] : t[i].text === "0" ? "0" : t[i].text === "?" ? " " : "";
	return n.length && (n[0] = e.slice(0, r) + n[0]), n;
}
function wn(e, t, n = !1, r = null, i = 0, a = null, o = null) {
	let s = t.some((e) => e.type === "ampm"), c, l = (t) => {
		if (!s) return !0;
		if (e < 0 && !(t && n)) return !1;
		let { shownDay: r, H: a } = un(Math.abs(e));
		return !Number.isFinite(r) || r >= sr || (dt(i) || [
			6,
			8,
			16,
			22,
			23
		].includes(i)) && r === 60 ? !1 : (c = a, !0);
	}, u = (e) => e.type === "ampm" ? pn(e, c, r) : xn(e), d = Math.abs(e), f = t.filter((e) => e.type === "percent").length, p = t.findIndex((e) => e.type === "exp"), m = p < 0 ? null : t[p], h = m ? t.slice(0, p) : t, g = h.findIndex((e) => e.type === "point"), _ = (g < 0 ? h : h.slice(0, g)).filter((e) => e.type === "digit"), v = g < 0 ? [] : h.slice(g + 1).filter((e) => e.type === "digit"), y = t.find((e) => e.type === "slash"), b = !1, x = 0, S = t.findLastIndex((e) => e.type === "digit" || e.type === "point");
	for (let e = 0; e < h.length; e++) {
		if (t[e].type !== "comma") continue;
		let n = e;
		for (; t[e + 1]?.type === "comma";) e++;
		t[n - 1]?.type === "digit" && t[e + 1]?.type === "digit" && (g < 0 || e < g) && (b = !0), !m && n > S && (x += e - n + 1);
	}
	let C = 0;
	if (m && d !== 0) {
		let e = Math.max(1, _.length), [t, n] = d.toExponential(17).split("e"), r = Number(n), i = Math.floor(r / e) * e;
		C = i, d = Number(t) * 10 ** (r - i), Math.round(Number((d * 10 ** v.length).toPrecision(15))) / 10 ** v.length >= 10 ** e && (d /= 10 ** e, C += e);
	} else {
		for (let e = 0; e < f; e++) d *= 100;
		y || (d /= 1e3 ** x);
	}
	let w, T = "";
	if (y) {
		let s = t.slice(0, t.indexOf(y)).filter((e) => e.type === "digit"), c = t.slice(t.indexOf(y) + 1).filter((e) => e.type === "digit"), f = t.findLast((e) => e.type === "denominator"), p = f && t.slice(t.indexOf(f) + 1).some((e) => e.type === "digit"), m = f ? p ? 0 : -Number(f.text) << 16 >> 16 : null, h = m < 0 ? -m : null, g = t.indexOf(y), _ = t.findIndex((e, t) => t > g && (e.type === "digit" || e.type === "denominator"));
		if (vn(t)) return K;
		let v = t.findIndex((e, t) => t > _ && e.type === "comma");
		if (v >= 0 && (d !== 0 || t.slice(v + 1).some((e) => e.type === "digit" || e.type === "denominator"))) return K;
		let b = t.indexOf(s[0]), x = t.indexOf(s[s.length - 1]), S = (e) => {
			let n = new Set(t.filter((e) => e.spacing && e.rendered != null).map((e) => e.rendered));
			return n.size ? Array.from(e, (e) => n.has(e) ? e : " ").join("") : " ".repeat(e.length);
		}, C = t.findLastIndex((e, t) => t > b && t < x && (e.type === "lit" || e.type === "percent")), w = C >= 0, T = w ? t.findLastIndex((e, t) => t < C && e.type === "digit") : -1, E = w ? t.findIndex((e, t) => t > C && e.type === "digit") : b, D = w ? Math.floor(d) : 0, O = d - D, k = 0;
		for (let e = _; t[e]?.type === "digit"; e++) k++;
		let A = 10 ** Math.min(f ? m || 7 : k, 7) - 1, j = h ? [0, h] : _n(O, A);
		if (!j) return K;
		let [M, N] = j;
		if (h && (M = Math.round(O * h), !Number.isFinite(M) || M >= 2 ** 15)) return K;
		w && M >= N && (D += Math.floor(M / N), M %= N);
		let P = t.slice(E, g).filter((e) => e.type === "digit"), F = P.some((e) => e.text === "0"), ee = P.find((e) => e.text !== "#")?.text === "?", I = "", L = w ? t[T].text : null, R = D === 0 && M === 0 && (P[0]?.text !== "0" || L === "?"), z = w && (D !== 0 || R || L === "0");
		if (w) {
			let e = t.slice(b, T + 1).map((e) => e.type === "percent" ? {
				type: "lit",
				text: e.text
			} : e);
			R && (e[e.length - 1] = {
				type: "digit",
				text: "0"
			}), I = wn(D, e, !1, r, i, null, R ? null : o);
		}
		let te = (e) => e.map((e) => e.text === "?" ? " " : e.text === "0" ? "0" : "").join(""), ne = (e, t, n) => {
			let r = Math.max(0, t.length - e.length), i = te(n ? t.slice(0, r) : t.slice(t.length - r));
			return n ? i + e : e + i;
		};
		if (e < 0 && n && !w && M === 0 && a) return a();
		if (!l(!w && M === 0)) return K;
		let B = (e) => e.filter((e) => [
			"lit",
			"percent",
			"point",
			"date",
			"elapsed",
			"ampm",
			"denominator"
		].includes(e.type)).map(u).join(""), re = B(t.slice(x + 1, g)), ie = f ? t.indexOf(f) : _, ae = t.slice(g + 1, ie).map((e) => e.type === "comma" ? "," : e.type === "digit" ? e.text === "?" ? " " : "0" : e === t[_] ? W(B([e]), o) : B([e])).join(""), oe, se = t.findLastIndex((e) => e.type === "denominator" || e.type === "digit"), ce = Sn(N, t.slice(ie, se + 1), ie === _ ? o : null), le = ee || t[_]?.text.startsWith("?"), ue = `${W(ne(String(M), P, !0), o)}${re}/${ae}${ce}`, de = M !== 0 || !w || F, fe = c.length ? t.indexOf(c.at(-1)) : se;
		oe = de ? ue : le ? S(ue.slice(0, ue.length - B(t.slice(fe + 1, se + 1)).length)) : c.map((e) => e.text === "?" ? " " : "").join("");
		let pe = de ? se : fe, V = "";
		if (w) {
			let e = B(t.slice(T + 1, E));
			de && z ? V = e : (de ? L === "?" || P[0]?.text === "?" : le) && (V = S(e));
		}
		return `${e < 0 && n && (w || M !== 0) ? "-" : ""}${B(t.slice(0, b))}${I}${V}${oe}${B(t.slice(pe + 1))}`;
	}
	let E = v.length, D = Math.min(E, 100), O = 10 ** D, k = !Number.isInteger(d) && Number.isFinite(d * O) ? Math.sign(d) * Math.round(Number((Math.abs(d) * O).toPrecision(15))) / O : d;
	if (e < 0 && n && k === 0 && a) return a();
	if (!l(k === 0)) return K;
	let A = Number.isFinite(k) && k >= 0x38d7ea4c68000 ? `${bn(k)}${D ? `.${"0".repeat(D)}` : ""}` : k.toFixed(D);
	if (Number.isFinite(k) && k !== 0 && k < 0x38d7ea4c68000) {
		let e = Math.abs(k).toPrecision(15);
		if (!e.includes("e") && e.replace(".", "").replace(/^0+/, "").length < A.replace(/^-/, "").replace(".", "").replace(/^0+/, "").length) {
			let [t, n = ""] = e.split(".");
			A = `${k < 0 ? "-" : ""}${t}${D ? `.${n.padEnd(D, "0").slice(0, D)}` : ""}`;
		}
	}
	let j = A.split(".");
	w = j[0], T = j.length > 1 ? j[1].padEnd(E, "0") : "";
	let M = Array.from(T);
	for (let e = v.length - 1; e >= 0 && M[e] === "0"; e--) if (v[e].text === "#") M[e] = "";
	else if (v[e].text === "?") M[e] = " ";
	else break;
	T = M.join(""), w === "0" && (w = m ? "0".repeat(_.length) : "");
	let N = Cn(w, _), P = X();
	if (b) {
		let e = (e) => P.lakh ? e === 3 || e > 3 && (e - 3) % 2 == 0 : e % 3 == 0, t = N.findIndex((e) => e !== ""), n = 0;
		for (let r = N.length - 1; t >= 0 && r >= t; r--) {
			let t = "";
			for (let i = Math.max(1, N[r].length) - 1; i >= 0; i--) {
				let a = N[r][i] ?? "", o = /\d/.test(a);
				o || a === "" || a === " " ? (n && e(n) && (t = (o ? P.group : " ") + t), n++) : n = 0, t = a + t;
			}
			N[r] = t;
		}
	}
	N.length && (w = N.join(""));
	let F = new Map(_.map((e, t) => [e, N[t]])), ee = new Map(v.map((e, t) => [e, t === v.length - 1 ? M.slice(t).join("") : M[t] ?? ""])), I = null;
	if (m) {
		let e = t.slice(p + 1), n = e.findIndex((e) => e.type === "point"), r = (n < 0 ? e : e.slice(0, n)).filter((e) => e.type === "digit"), i = n < 0 ? [] : e.slice(n + 1).filter((e) => e.type === "digit"), a = String(Math.abs(C)), o = Cn(a, r), s = C < 0 ? "-" : m.text[1] === "+" ? "+" : "";
		I = new Map(r.map((e, t) => [e, (t === 0 ? s : "") + o[t]])), i.forEach((e) => I.set(e, e.text === "0" ? "0" : e.text === "?" ? " " : "")), !r.length && n >= 0 && I.set(e[n], s + a);
	}
	let L = "", R = !1;
	return t.forEach((e) => {
		switch (e.type) {
			case "digit":
				F.has(e) ? (L += W(F.get(e), o), R = !0) : L += W(ee.get(e) ?? I?.get(e) ?? "", o);
				break;
			case "point":
				R ||= (L += W(w, o), !0), L += W(I?.get(e) ?? "", o), L += P.decimal;
				break;
			case "exp":
				L += e.text[0];
				break;
			case "percent":
				L += "%";
				break;
			case "comma": break;
			case "lit":
				L += e.rendered ?? e.text;
				break;
			case "date":
			case "elapsed":
			case "ampm": L += u(e);
		}
	}), R || (L = W(w, o) + L), e < 0 && n && k !== 0 ? `-${L}` : L;
}
function* Tn(e = "") {
	if (e.includes("[")) for (let t of e.matchAll(/"[^"]*(?:"|$)|\\.|_.|\*.|\[([^\]]*)\]/g)) t[1] !== void 0 && (yield t[1]);
}
function En(e, { op: t, limit: n }) {
	switch (t) {
		case "<": return e < n;
		case "<=": return e <= n;
		case ">": return e > n;
		case ">=": return e >= n;
		case "=": return e === n;
		case "<>": return e !== n;
		default: return !1;
	}
}
var Dn = /* @__PURE__ */ new Map(), On = 512;
function kn(e) {
	let t = Dn.get(e);
	if (t) return t;
	let n = Qt(e), r = /* @__PURE__ */ new Map(), i = (e) => {
		let t = r.get(e);
		return t || r.set(e, t = $t(e)), t;
	}, a = n[n.length - 1], o = a.includes("@") && i(a).some((e) => e.type === "at"), s = n.length < 4 && o ? n.length === 1 ? ["General"] : n.slice(0, -1) : n, c = s.slice(0, 2).map((e) => i(e).condition || null), l = [...Tn(n[0])].find((e) => /^\$/.test(e)), u = !!l && Vt(l), d = l ? Wt(l) : null, f = l ? Gt(l) : 0, p = l ? Kt(l) : 0, m = l && s[0] === n[0] ? Jt(l) : null;
	return t = {
		sections: n,
		last: a,
		trailingText: o,
		numeric: s,
		conditions: c,
		japanese: u,
		locale: d,
		calendar: f,
		numeral: p,
		system: m,
		tokensOf: i,
		syntaxError: n.map((e, t) => {
			let r = i(e);
			return r.bracketError || (t > 1 && r.condition ? "Use conditions only in the first two sections" : tn(r)) || nn(r, t, n.length) || (r.general > 1 ? "Use General only once in each section" : null) || (r.general && r.some((e) => e.type === "digit") ? "Use either General or numeric placeholders in a section" : null) || m && (yn(r) || vn(r));
		}).find(Boolean),
		generalOnly: s.length === 1 && s[0].trim() !== "" && i(s[0]).every((e) => e.type === "general")
	}, Dn.size >= On && Dn.clear(), Dn.set(e, t), t;
}
function An(e, t) {
	let { sections: n, last: r, trailingText: i } = e;
	if (typeof t == "string" || typeof t == "boolean") return { section: n.length === 4 || i ? r : null };
	let a = e.numeric, o = e.conditions;
	if (o.some(Boolean)) {
		let n = o[0] || {
			op: ">",
			limit: 0
		}, r = 0;
		En(t, n) || (r = !o[1] || En(t, o[1]) ? 1 : 2);
		let i = a[r] ?? (a.length === 1 && !e.generalOnly ? "General" : null), s = r === 0 ? n : o[r];
		return {
			section: i,
			minus: e.generalOnly || (s ? !(s.limit < 0 && [
				"<",
				"<=",
				"="
			].includes(s.op) || s.limit === 0 && s.op === "<") : a.length >= 3 || n.op === "=" || n.limit > 0 && [">", ">="].includes(n.op)),
			conditional: !0
		};
	}
	let s = t;
	return {
		section: a[a.length === 1 ? 0 : s < 0 ? 1 : s > 0 || a.length === 2 ? 0 : 2],
		minus: a.length === 1
	};
}
function jn(e, t) {
	let n = An(e, t);
	if (e.syntaxError || !(t < 0) || !n.conditional || !n.minus || n.section == null) return n;
	let r = An(e, -t);
	if (r.section === n.section) return n;
	let i = e.tokensOf(n.section);
	return i.some((e) => e.type === "digit") && wn(t, i, !0, e.locale, e.calendar, () => Ft) === Ft ? {
		...r,
		value: -t
	} : n;
}
function Mn(e, t, n) {
	return e.type === "at" || e.type === "general" ? t : e.type === "lit" ? e.rendered ?? e.text : e.type === "ampm" ? pn(e, 0, n) : "";
}
function Nn(e, t, { overflow: n = "#####", textFunction: r = !1, spacing: i = null } = {}) {
	if (e == null) return "";
	let a = kn(String(t || "General"));
	if (a.syntaxError) return n;
	let o = (e) => {
		let t = a.tokensOf(e);
		if (!i || !t.some((e) => e.spacing)) return t;
		let n = Object.assign([], t);
		for (let e = 0; e < t.length; e++) t[e].spacing && (n[e] = {
			...t[e],
			rendered: i(t[e].spacing)
		});
		return n;
	}, s = typeof e == "boolean";
	if (s && (e = e ? "TRUE" : "FALSE"), typeof e == "string") {
		let { section: t } = jn(a, e);
		if (t == null) return e;
		if ((r || s) && ln(a, t)) return "";
		let n = o(t);
		return !n.length && t.trim() !== "" ? e : n.map((t) => Mn(t, e, a.numeric[0] === a.sections[0] ? a.locale : null)).join("");
	}
	if (typeof e != "number" || !Number.isFinite(e)) return "#NUM!";
	let c = jn(a, e), { section: l, minus: u, conditional: d } = c;
	if (e = c.value ?? e, l == null) return d ? n : $(e);
	let f = ln(a, l);
	if (f) {
		let t = gn(e, cn(f));
		return t === K ? n : t;
	}
	let p = u ? e : Math.abs(e), m = o(l), h = jt(m.numberShape, a.locale || Y(), a.numeral);
	if (m.length === 1 && m[0].type === "general") return qt(p, h);
	let g = m;
	if (yn(g)) return n;
	if (!g.length && l.trim() !== "") return qt(p, h);
	if (en(g)) {
		let t = e < 0 && g.elapsedUnit && !g.needsClock, r = gn(t ? -e : e, g, a.japanese, a.locale, a.calendar, h);
		return r === K ? n : t && u ? `-${r}` : r;
	}
	if (!g.some((e) => e.type === "digit")) {
		let t = g.map((t) => t.type === "general" ? qt(Math.abs(e), h) : t.type === "lit" || t.type === "percent" ? t.rendered ?? t.text : "").join("");
		return e < 0 && u ? `-${t}` : t;
	}
	let _ = wn(e, g, u, a.locale, a.calendar, null, h);
	return _ === K ? n : _ ?? "#NUM!";
}
function Pn(e, t, n) {
	return Nn(e, t, n);
}
var Fn = {
	black: "#000000",
	blue: "#0000ff",
	cyan: "#00ffff",
	green: "#00ff00",
	magenta: "#ff00ff",
	red: "#ff0000",
	white: "#ffffff",
	yellow: "#ffff00"
};
function In(e, t, n = null) {
	if (![
		"number",
		"string",
		"boolean"
	].includes(typeof e) || !t || !/\[/.test(t)) return null;
	let r = kn(String(t));
	if (r.syntaxError) return null;
	let { section: i } = jn(r, e);
	if (i == null) return null;
	r.colors ??= /* @__PURE__ */ new Map();
	let a = r.colors.get(i);
	if (a === void 0 && r.colors.set(i, a = Ln(i)), !a) return null;
	if (a.name) return Fn[a.name];
	let o = a.index + 7, s = n?.indexed?.[o];
	return typeof s == "string" && /^#[0-9a-f]{6}$/i.test(s) ? s.toLowerCase() : u.indexed[o];
}
function Ln(e) {
	for (let t of Tn(e)) {
		let e = Zt(t);
		if (e?.kind === "color") return e;
	}
	return null;
}
function Rn(e) {
	let t = e?.bs || "thin";
	return {
		width: t === "medium" ? "2px" : t === "thick" || t === "double" ? "3px" : "1px",
		style: t === "dashed" || t === "dotted" || t === "double" ? t : "solid",
		color: e?.bc || null
	};
}
var zn = {
	"#DIV/0!": "Division by zero: a divisor is zero or an empty cell.",
	"#VALUE!": "Wrong kind of value: text where a number was expected, or an array where one value was.",
	"#REF!": "A reference points at cells or a sheet that no longer exist.",
	"#NAME?": "Unknown function or name. Check the spelling, or quote text.",
	"#N/A": "No match was found (lookup functions), or a value is not available.",
	"#NUM!": "A number is out of range or a calculation did not converge.",
	"#NULL!": "Two ranges do not intersect.",
	"#CYCLE!": "Circular reference: this formula depends on its own result.",
	"#SPILL!": "The array result cannot fit here. Clear blocking cells, move the formula away from the sheet edge, or reduce the result size.",
	"#CALC!": "The calculation produced something a cell cannot show, such as an uncalled LAMBDA or an empty array.",
	"#ERROR!": "The formula could not be parsed. Check parentheses, commas, and quotes.",
	"#BUSY!": "Waiting for an answer (AI or another slow source); the cell fills in when it arrives.",
	"#BLOCKED!": "Content from other files or the web is not loaded in this spreadsheet until you allow it in the notice above the sheet."
};
function Bn(e) {
	let t = zn[e];
	return t ? `${e}: ${t}` : e;
}
var Vn = [
	[
		"default",
		"Default",
		null
	],
	[
		"arial",
		"Arial",
		"Arial, Helvetica, sans-serif"
	],
	[
		"arial-black",
		"Arial Black",
		"\"Arial Black\", Arial, Helvetica, sans-serif"
	],
	[
		"calibri",
		"Calibri",
		"Calibri, Carlito, Arial, sans-serif"
	],
	[
		"cambria",
		"Cambria",
		"Cambria, Caladea, Georgia, \"Times New Roman\", serif"
	],
	[
		"aharoni",
		"Aharoni",
		"Aharoni, \"Arial Black\", Arial, sans-serif"
	],
	[
		"avenir",
		"Avenir Next LT Pro",
		"\"Avenir Next LT Pro\", \"Avenir Next\", Avenir, Arial, sans-serif"
	],
	[
		"century",
		"Century Gothic",
		"\"Century Gothic\", \"Avenir Next\", Avenir, Arial, sans-serif"
	],
	[
		"constantia",
		"Constantia",
		"Constantia, Georgia, \"Times New Roman\", serif"
	],
	[
		"corbel",
		"Corbel",
		"Corbel, \"Trebuchet MS\", Arial, sans-serif"
	],
	[
		"helvetica",
		"Helvetica",
		"Helvetica, Arial, sans-serif"
	],
	[
		"impact",
		"Impact",
		"Impact, Haettenschweiler, \"Arial Narrow\", sans-serif"
	],
	[
		"lato",
		"Lato",
		"Lato, Arial, Helvetica, sans-serif"
	],
	[
		"lato-light",
		"Lato Light",
		"\"Lato Light\", Lato, Arial, sans-serif"
	],
	[
		"lucida-sans",
		"Lucida Sans",
		"\"Lucida Sans\", \"Lucida Sans Unicode\", \"Lucida Grande\", sans-serif"
	],
	[
		"nyala",
		"Nyala",
		"Nyala, Palatino, \"Palatino Linotype\", Georgia, serif"
	],
	[
		"open-sans-semibold",
		"Open Sans Semibold",
		"\"Open Sans Semibold\", \"Open Sans\", Arial, sans-serif"
	],
	[
		"segoe",
		"Segoe UI",
		"\"Segoe UI\", Arial, Helvetica, sans-serif"
	],
	[
		"source-sans",
		"Source Sans Pro",
		"\"Source Sans Pro\", \"Source Sans 3\", Arial, sans-serif"
	],
	[
		"tahoma",
		"Tahoma",
		"Tahoma, Verdana, Arial, sans-serif"
	],
	[
		"verdana",
		"Verdana",
		"Verdana, Geneva, sans-serif"
	],
	[
		"trebuchet",
		"Trebuchet MS",
		"\"Trebuchet MS\", Helvetica, sans-serif"
	],
	[
		"georgia",
		"Georgia",
		"Georgia, \"Times New Roman\", serif"
	],
	[
		"rockwell",
		"Rockwell",
		"Rockwell, \"Rockwell Nova\", Georgia, serif"
	],
	[
		"times",
		"Times New Roman",
		"\"Times New Roman\", Times, serif"
	],
	[
		"garamond",
		"Garamond",
		"Garamond, \"EB Garamond\", Georgia, serif"
	],
	[
		"courier",
		"Courier New",
		"\"Courier New\", Courier, monospace"
	],
	[
		"mono",
		"Monospace",
		"ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
	],
	[
		"comic",
		"Comic Sans MS",
		"\"Comic Sans MS\", \"Comic Sans\", cursive"
	]
], Hn = new Map(Vn.map((e) => [e[0], e])), Un = /* @__PURE__ */ new Map([
	["open sans regular", "\"Open Sans\", Arial, sans-serif"],
	["aptos narrow", "Carlito, \"Arial Narrow\", Arial, sans-serif"],
	["arial nova cond", "\"Arial Narrow\", \"Avenir Next Condensed\", Arial, sans-serif"],
	["book antiqua", "Palatino, \"Palatino Linotype\", Georgia, serif"],
	["gill sans mt", "\"Gill Sans\", Arial, sans-serif"],
	["sylfaen", "\"Times New Roman\", Times, serif"]
]), Wn = (e) => typeof e == "string" && e.length <= 255 && e.trim() && !/[\u0000-\u001f\u007f-\u009f]/.test(e);
function Gn(e) {
	if (!e || e === "default") return null;
	let t = typeof e == "string" && e.startsWith("font:") ? e.slice(5) : e;
	return Hn.get(e)?.[1] || (Wn(t) ? t : null);
}
function Kn(e, { fallbacks: t = !0 } = {}) {
	if (!e) return null;
	if (t && Hn.has(e)) return Hn.get(e)[2];
	let n = Gn(e), r = Un.get(n?.toLowerCase()) || "Arial, sans-serif";
	return n ? `"${n.replace(/[\\"]/g, "\\$&")}"${t ? `, ${r}` : ""}` : null;
}
function qn(e, { literal: t = !1 } = {}) {
	if (typeof e != "string" || e.length > 8192) return null;
	let n = e.trim(), r = !1;
	if (!t) {
		let e = /^(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|((?:\\.|[^,\\])+))\s*(?:,|$)/s.exec(n);
		if (!e || (r = e[3] == null, n = (e[1] ?? e[2] ?? e[3]).replace(/\\([\da-f]{1,6})\s?|\\(.)/gi, (e, t, n) => {
			let r = t && parseInt(t, 16);
			return t ? String.fromCodePoint(r > 0 && r <= 1114111 && !(r >= 55296 && r <= 57343) ? r : 65533) : n;
		}).trim(), e[3] && /[;{}"']/.test(n)) || e[3] && /^(?:inherit|initial|unset|revert|revert-layer)$/i.test(n)) return null;
	}
	if (n = n.replace(/\s+\((?:headings|body)\)$/i, ""), !Wn(n)) return null;
	let i = n.toLowerCase();
	if (!i) return null;
	let a = Vn.find((e) => e[1].toLowerCase() === i), o = !t && !r && /^(?:serif|sans-serif|monospace|ui-monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-rounded)$/i.test(n), s = a || o && Vn.find((e) => e[2]?.split(",").some((e) => e.trim().toLowerCase() === i));
	return s ? s[0] === "default" ? null : s[0] : `font:${n}`;
}
var Jn = [
	[
		"USD",
		"US dollar",
		"$"
	],
	[
		"EUR",
		"Euro",
		"€"
	],
	[
		"GBP",
		"British pound",
		"£"
	],
	[
		"JPY",
		"Japanese yen",
		"¥"
	],
	[
		"INR",
		"Indian rupee",
		"₹"
	],
	[
		"CNY",
		"Chinese yuan",
		"¥"
	],
	[
		"CAD",
		"Canadian dollar",
		"$"
	],
	[
		"AUD",
		"Australian dollar",
		"$"
	],
	[
		"CHF",
		"Swiss franc",
		"CHF"
	],
	[
		"BRL",
		"Brazilian real",
		"R$"
	],
	[
		"MXN",
		"Mexican peso",
		"$"
	],
	[
		"KRW",
		"South Korean won",
		"₩"
	],
	[
		"SEK",
		"Swedish krona",
		"kr"
	],
	[
		"NOK",
		"Norwegian krone",
		"kr"
	],
	[
		"PLN",
		"Polish zloty",
		"zł"
	],
	[
		"TRY",
		"Turkish lira",
		"₺"
	],
	[
		"DKK",
		"Danish krone",
		"kr"
	],
	[
		"CZK",
		"Czech koruna",
		"Kč"
	],
	[
		"RUB",
		"Russian ruble",
		"₽"
	]
], Yn = [
	["en-US", "English (United States)"],
	["en-GB", "English (United Kingdom)"],
	["en-IN", "English (India)"],
	["en-AU", "English (Australia)"],
	["de-DE", "Deutsch"],
	["fr-FR", "Français"],
	["es-ES", "Español"],
	["it-IT", "Italiano"],
	["nl-NL", "Nederlands"],
	["pt-BR", "Português (Brasil)"],
	["pt-PT", "Português (Portugal)"],
	["sv-SE", "Svenska"],
	["da-DK", "Dansk"],
	["nb-NO", "Norsk"],
	["fi-FI", "Suomi"],
	["pl-PL", "Polski"],
	["cs-CZ", "Čeština"],
	["tr-TR", "Türkçe"],
	["ru-RU", "Русский"],
	["ja-JP", "日本語"],
	["zh-CN", "中文"],
	["ko-KR", "한국어"]
], J = "en-US";
function Y() {
	return J;
}
var Xn = {
	"en-US": "USD",
	"en-GB": "GBP",
	"en-IN": "INR",
	"en-AU": "AUD",
	"de-DE": "EUR",
	"fr-FR": "EUR",
	"es-ES": "EUR",
	"it-IT": "EUR",
	"nl-NL": "EUR",
	"pt-BR": "BRL",
	"pt-PT": "EUR",
	"sv-SE": "SEK",
	"da-DK": "DKK",
	"nb-NO": "NOK",
	"fi-FI": "EUR",
	"pl-PL": "PLN",
	"cs-CZ": "CZK",
	"tr-TR": "TRY",
	"ru-RU": "RUB",
	"ja-JP": "JPY",
	"zh-CN": "CNY",
	"ko-KR": "KRW"
};
function Zn(e = J) {
	return Xn[e] || "USD";
}
var Qn = /* @__PURE__ */ new Map();
function X(e = J) {
	let t = Qn.get(e);
	if (t) return t;
	try {
		let n = new Intl.NumberFormat(e).formatToParts(1234567.5), r = n.find((e) => e.type === "decimal")?.value || ".", i = n.find((e) => e.type === "group")?.value || ",", a = n.filter((e) => e.type === "integer").map((e) => e.value), o = a.length > 2 && a[a.length - 2].length === 2, s = new Intl.DateTimeFormat(e).formatToParts(new Date(Date.UTC(2e3, 10, 22))).filter((e) => e.type === "day" || e.type === "month" || e.type === "year").map((e) => e.type);
		t = {
			decimal: r,
			group: i,
			lakh: o,
			dayFirst: s[0] === "day",
			yearFirst: s[0] === "year"
		};
	} catch {
		t = {
			decimal: ".",
			group: ",",
			lakh: !1,
			dayFirst: !1,
			yearFirst: !1
		};
	}
	return Qn.set(e, t), t;
}
var $n = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December"
], er = [
	"Sunday",
	"Monday",
	"Tuesday",
	"Wednesday",
	"Thursday",
	"Friday",
	"Saturday"
], tr = {
	ru: [
		"Вс",
		"Пн",
		"Вт",
		"Ср",
		"Чт",
		"Пт",
		"Сб"
	],
	ca: [
		"dg",
		"dl",
		"dt",
		"dc",
		"dj",
		"dv",
		"ds"
	],
	pt: [
		"dom.",
		"seg.",
		"ter.",
		"qua.",
		"qui.",
		"sex.",
		"sáb."
	],
	id: [
		"Mgg",
		"Sen",
		"Sel",
		"Rab",
		"Kam",
		"Jum",
		"Sab"
	],
	vi: [
		"CN",
		"Th 2",
		"Th 3",
		"Th 4",
		"Th 5",
		"Th 6",
		"Th 7"
	]
}, nr = /* @__PURE__ */ new Map();
function Z(e = J) {
	let t = nr.get(e);
	if (t) return t;
	let n = {
		months: {
			long: $n,
			short: $n.map((e) => e.slice(0, 3)),
			inDate: $n,
			shortInDate: $n.map((e) => e.slice(0, 3))
		},
		days: {
			long: er,
			short: er.map((e) => e.slice(0, 3))
		}
	};
	if (/^en(-|$)/i.test(e)) t = n;
	else try {
		if (!Intl.DateTimeFormat.supportedLocalesOf([e]).length) throw RangeError(e);
		let r = (t) => {
			let n = new Intl.DateTimeFormat(e, {
				...t,
				timeZone: "UTC"
			});
			return (e) => n.format(e);
		}, i = (t, n) => {
			let r = new Intl.DateTimeFormat(e, {
				...t,
				timeZone: "UTC"
			});
			return (e) => r.formatToParts(e).find((e) => e.type === n)?.value ?? "";
		}, a = Array.from({ length: 12 }, (e, t) => new Date(Date.UTC(2001, t, 1))), o = Array.from({ length: 7 }, (e, t) => new Date(Date.UTC(2006, 0, 1 + t))), s = a.map(r({ month: "long" })), c = a.map(r({ month: "short" })), l = (e, t) => a.map(i({
			day: "numeric",
			month: e
		}, "month")).map((e, n) => /\p{L}/u.test(e) ? e : t[n]);
		t = {
			months: {
				long: s,
				short: c,
				inDate: l("long", s),
				shortInDate: l("short", c)
			},
			days: {
				long: o.map(r({ weekday: "long" })),
				short: tr[e.toLowerCase().split("-")[0]] || o.map(r({ weekday: "short" }))
			}
		}, (s.some((e) => !e) || t.days.long.some((e) => !e)) && (t = n);
	} catch {
		t = n;
	}
	return nr.set(e, t), t;
}
var rr = Date.UTC(1899, 11, 30), ir = 864e5;
function ar(e) {
	return new Date(rr + Math.round((e < 60 ? e + 1 : e) * ir));
}
function Q(e, t, n) {
	let r = e >= 0 && e < 100 ? 146097 : 0, i = Math.round((Date.UTC(r ? e + 400 : e, t - 1, 1) - rr) / ir) - r;
	return i - +(i < 61) + n - 1;
}
function or(e) {
	let t = Math.floor(e), n = ((t + 6) % 7 + 7) % 7;
	if (t === 0) return {
		y: 1900,
		m: 1,
		d: 0,
		weekday: n
	};
	if (t === 60) return {
		y: 1900,
		m: 2,
		d: 29,
		weekday: n
	};
	let r = ar(t);
	return {
		y: r.getUTCFullYear(),
		m: r.getUTCMonth() + 1,
		d: r.getUTCDate(),
		weekday: n
	};
}
var sr = Q(1e4, 1, 1);
function cr(e = /* @__PURE__ */ new Date()) {
	return Q(e.getFullYear(), e.getMonth() + 1, e.getDate());
}
function lr(e = /* @__PURE__ */ new Date()) {
	return cr(e) + (e.getHours() * 36e5 + e.getMinutes() * 6e4 + e.getSeconds() * 1e3 + e.getMilliseconds()) / ir;
}
var ur = /^(\d{4})-(\d{1,2})-(\d{1,2})$/, dr = /^(\d{1,4}):(\d{1,2})(?::(\d{1,2}(?:[.,]\d+)?))?\s*([AaPp][Mm]?)?$/, fr = 9999, pr = /^(\d{1,2})(?:\s*([AaPp][Mm])|\s+([AaPp]))$/, mr = "[h]:mm:ss";
function hr(e) {
	let t = pr.exec(e);
	return t ? [
		t[0],
		t[1],
		"0",
		void 0,
		t[2] || t[3]
	] : null;
}
function gr(e, { elapsed: t = !1 } = {}) {
	let n = kt(String(e).trim()), r = dr.exec(n) || hr(n);
	if (!r) return null;
	let i = Number(r[1]), a = Number(r[2]);
	if (r[3]?.includes(",") && X().decimal !== ",") return null;
	let o = r[3] ? Number(r[3].replace(",", ".")) : 0, s = r[4]?.[0].toLowerCase();
	if (s) {
		if (i < 1 || i > 12 || a > 59 || o >= 60) return null;
		s === "p" && i < 12 && (i += 12), s === "a" && i === 12 && (i = 0);
	} else if (i > (t ? fr : 23)) return null;
	let c = i * 3600 + a * 60 + o;
	return !t && !s && c >= 86400 ? null : c / 86400;
}
var _r = /^(\d{1,4})[\/-](\d{1,2})(?:[\/-](\d{1,4}))?$/, vr = /^(\d{1,4})[\/.-] ?(\d{1,2})(?:[\/.-] ?(\d{1,4}))?$/, yr = /^[-+]?(?:\d{1,3}(?:,\d{3})+|\d+)?(?:\.\d*)?(?:[eE][-+]?\d+)?$/, br = /^[-+]?(?:\d{1,3}(?:[.\s\u00a0\u202f']\d{3})+|\d+)?(?:,\d*)?(?:[eE][-+]?\d+)?$/, xr = /^[-+]?\d{1,2}(?:,\d{2})*,\d{3}(?:\.\d*)?(?:[eE][-+]?\d+)?$/;
function Sr(e, t, n = parseFloat) {
	if (!/\d/.test(e)) return null;
	if (t.decimal === ",") {
		if (!br.test(e)) return null;
		let t = n(e.replace(/[.\s\u00a0\u202f']/g, "").replace(",", "."));
		return Number.isFinite(t) ? t : null;
	}
	if (!yr.test(e) && !(t.lakh && xr.test(e))) return null;
	let r = n(e.replace(/,/g, ""));
	return Number.isFinite(r) ? r : null;
}
var Cr = /* @__PURE__ */ new Map();
function wr(e, t, n) {
	try {
		return new Intl.NumberFormat(e, {
			style: "currency",
			currency: t,
			currencyDisplay: n
		}).formatToParts(1).find((e) => e.type === "currency")?.value ?? null;
	} catch {
		return null;
	}
}
function Tr(e) {
	let t = Cr.get(e);
	if (t) return t;
	let n = Zn(e), r = /* @__PURE__ */ new Map(), i = (e, t) => {
		e && (!r.has(e) || t === n) && r.set(e, t);
	};
	for (let [t, , n] of Jn) i(n, t), i(t, t), i(wr(e, t, "symbol"), t), i(wr(e, t, "narrowSymbol"), t);
	i("￥", r.get("¥"));
	let a = [...r].sort((e, t) => t[0].length - e[0].length), o = (e, t, n) => {
		let r = e.get(t);
		r ? r.push(n) : e.set(t, [n]);
	};
	t = {
		first: /* @__PURE__ */ new Map(),
		last: /* @__PURE__ */ new Map()
	};
	for (let e of a) o(t.first, e[0][0], e), o(t.last, e[0].at(-1), e);
	return Cr.set(e, t), t;
}
function Er(e, t) {
	let { first: n, last: r } = Tr(t), i = e[0] === "-" || e[0] === "+" ? e[0] : "", a = i ? e.slice(1).trimStart() : e;
	for (let [e, t] of n.get(a[0]) || []) if (a.startsWith(e)) return {
		body: i + a.slice(e.length).trimStart(),
		currency: t
	};
	for (let [t, n] of r.get(e.at(-1)) || []) if (e.endsWith(t)) return {
		body: e.slice(0, -t.length).trimEnd(),
		currency: n
	};
	return null;
}
var Dr = /* @__PURE__ */ new Map();
function Or(e) {
	let t = Dr.get(e);
	if (t) return t;
	let n = new Intl.NumberFormat(e, {
		style: "currency",
		currency: Zn(e),
		maximumFractionDigits: 0
	}).formatToParts(1), r = n.findIndex((e) => e.type === "currency");
	t = {
		prefix: ["€"],
		suffix: ["€"]
	};
	let i = n.findIndex((e) => e.type === "integer"), a = r < i ? "prefix" : "suffix", o = n[r]?.value;
	return t.affixes = Object.freeze({
		prefix: n.slice(0, i).map((e) => e.value).join(""),
		suffix: n.slice(i + 1).map((e) => e.value).join("")
	}), o && (t[a].push(t.affixes[a], o), t[a] = [...new Set(t[a])].sort((e, t) => t.length - e.length)), Dr.set(e, t), t;
}
function kr(e = J) {
	return Or(e).affixes;
}
function Ar(e, t = J, n = (e, t = 0) => parseFloat(e) * 10 ** t) {
	let r = (e) => e.replace(/^ +| +$/g, ""), i = r(e), a = !1, o = !1, s = !1, c = null, l = Or(t);
	for (;;) {
		if (i[0] === "+" || i[0] === "-") {
			if (o || s) return null;
			o = !0, a = i[0] === "-", i = r(i.slice(1));
			continue;
		}
		if (i[0] === "(" && i.at(-1) === ")") {
			if (o || s) return null;
			s = a = !0, i = r(i.slice(1, -1));
			continue;
		}
		let e = i.startsWith("%") ? "%" : l.prefix.find((e) => i.startsWith(e)), t = i.endsWith("%") ? "%" : l.suffix.find((e) => i.endsWith(e));
		if (e || t) {
			if (c) return null;
			c = e || t, i = r(e ? i.slice(e.length) : i.slice(0, -t.length));
			continue;
		}
		break;
	}
	if (i !== i.trim()) return null;
	let u = c === "%" ? -2 : 0, d = Sr(i, X(t), (e) => n(e, u));
	if (d == null && /^\d+ \d+\/\d+$/.test(i)) {
		let e = Mr(i);
		e && (d = u ? e.v / 100 : e.v);
	}
	return d == null ? null : a && d !== 0 ? -d : d;
}
var jr = /^([-+]?)(\d+)\s+(\d+)\/(\d+)$/;
function Mr(e) {
	let t = jr.exec(e);
	if (!t || Number(t[4]) === 0) return null;
	let n = Number(t[2]) + Number(t[3]) / Number(t[4]), r = "?".repeat(Math.min(3, t[4].length));
	return {
		v: t[1] === "-" ? -n : n,
		code: `# ${r}/${r}`
	};
}
var Nr = /^(\d{0,2}\p{L}+)\.?[ -](\d{1,2})(?:st|nd|rd|th)?(?:,?[ -](\d{2,4}))?$/u, Pr = /^(\d{1,2})(?:st|nd|rd|th|\.)?(?: de)?[ -](\p{L}+)\.?(?: de)?(?:,?[ -](\d{2,4}))?(?: г\.| r\.)?$/u, Fr = /^(\d{4})\s?[年년]\s?(\d{1,2})\s?[月월]\s?(\d{1,2})\s?[日일]$/, Ir = /^(\d{4})\.\s?(\d{1,2})\.\s?(\d{1,2})\.?$/, Lr = /^(.+?)(?:[ T]|,\s*)(\d{1,2}:\d{1,2}(?::\d{1,2}(?:\.\d+)?)?\s*(?:[AaPp][Mm]?)?|\d{1,2}(?:\s*[AaPp][Mm]|\s+[AaPp]))$/;
function Rr(e, t, n) {
	if (e === 1900 && t === 2 && n === 29) return !0;
	if (t < 1 || t > 12 || n < 1 || n > 31) return !1;
	let r = new Date(Date.UTC(e, t - 1, n));
	return r.getUTCMonth() === t - 1 && r.getUTCDate() === n;
}
function zr(e, t = J) {
	let n = e.replace(/\.$/, "").toLowerCase();
	if (n.length < 2) return 0;
	let { months: r } = Z(t), i = (e) => [
		r.long[e],
		r.short[e],
		r.inDate[e],
		r.shortInDate[e]
	].map((e) => e.replace(/\.$/, "").toLowerCase()), a = r.long.findIndex((e, t) => i(t).includes(n));
	return a < 0 && n.length >= 3 && (a = $n.findIndex((e) => e.toLowerCase().startsWith(n) || n === "sept" && e === "September")), a < 0 && n.length >= 3 && (a = r.long.findIndex((e, t) => i(t).some((e) => e.startsWith(n)))), a + 1;
}
function Br(e, t, n, r = null) {
	if (e < 1900 || !Rr(e, t, n)) return null;
	let i = Q(e, t, n);
	return i < 0 ? null : {
		serial: i,
		style: r
	};
}
var Vr = 2029;
function Hr(e, t = Vr) {
	let n = t % 100;
	return e <= n ? t - n + e : t - n - 100 + e;
}
function Ur(e, t) {
	return e == null ? t.getFullYear() : e.length <= 2 ? Hr(Number(e)) : e.length === 4 ? Number(e) : NaN;
}
function Wr(e, t = /* @__PURE__ */ new Date(), n = J) {
	let r = kt(String(e).trim()).replace(/[  ]/g, " ").replace(/ +/g, " "), i = X(n), a = ur.exec(r) || Fr.exec(r) || Ir.exec(r);
	if (a) {
		let [e, t, n] = [
			Number(a[1]),
			Number(a[2]),
			Number(a[3])
		];
		return Br(e, t, n, Fr.test(r) ? "long" : null);
	}
	if (a = (i.decimal === "," ? vr : _r).exec(r), a) {
		let e, n, o;
		if (i.yearFirst && a[1].length <= 2 && a[3] != null && a[3].length <= 2) {
			let e = Br(Ur(a[1], t), Number(a[2]), Number(a[3]));
			if (e) return e;
		}
		if (a[1].length === 4 && a[3] != null) [e, n, o] = [
			Number(a[1]),
			Number(a[2]),
			Number(a[3])
		];
		else if (a[1].length <= 2 && (a[3] == null || a[3].length <= 2 || a[3].length === 4)) {
			let s = Number(a[1]), c = Number(a[2]);
			if ([n, o] = i.dayFirst ? [c, s] : [s, c], n > 12 && o <= 12 && ([n, o] = [o, n]), e = Ur(a[3], t), a[3] == null && r.includes("-")) return null;
		} else return null;
		return Br(e, n, o);
	}
	let o = Nr.exec(r);
	if (a = o || Pr.exec(r), a) {
		let e = !o, r = zr(e ? a[2] : a[1], n), i = Number(e ? a[1] : a[2]), s = Ur(a[3], t);
		if (r) return Br(s, r, i, "medium");
	}
	return null;
}
var Gr = /^(\d{0,2}\p{L}+)\.?(?:[ \u00a0\u202f]+|-)(\d{2}|\d{4})$/u, Kr = "mmm-yy";
function qr(e, t = J) {
	let n = Gr.exec(e);
	if (!n || n[2].length === 2 && Number(n[2]) <= 31) return null;
	let r = zr(n[1], t);
	return r ? Br(Ur(n[2]), r, 1)?.serial ?? null : null;
}
function Jr(e) {
	return /\d:\d{1,2}:\d/.test(kt(String(e ?? "")));
}
var Yr = /* @__PURE__ */ new Set([
	"#N/A",
	"#DIV/0!",
	"#VALUE!",
	"#REF!",
	"#NAME?",
	"#NUM!",
	"#NULL!"
]);
function Xr(e, t = J) {
	if (e == null) return {
		v: null,
		f: null,
		fmt: null
	};
	let n = String(e);
	if (n === "") return {
		v: null,
		f: null,
		fmt: null
	};
	if (n.startsWith("'")) return {
		v: n.slice(1),
		f: null,
		fmt: "text"
	};
	if (n.startsWith("=") && n.length > 1) return {
		v: null,
		f: n.slice(1),
		fmt: null
	};
	let r = X(t), i = kt(n.trim()).replace(/−/g, "-"), a = i.toUpperCase();
	if (a === "TRUE") return {
		v: !0,
		f: null,
		fmt: null
	};
	if (a === "FALSE") return {
		v: !1,
		f: null,
		fmt: null
	};
	if (Yr.has(a)) return {
		v: { error: a },
		f: null,
		fmt: null
	};
	if (i.endsWith("%") || /^[-+]?%/.test(i)) {
		let e = (i.endsWith("%") ? i.slice(0, -1) : i.replace("%", "")).trim(), t = e !== "" && /\d/.test(e) ? Sr(e, r) : null;
		if (t != null) return {
			v: t / 100,
			f: null,
			fmt: "percent"
		};
	}
	if (/\d/.test(i)) {
		let e = i, n = null, a = !1;
		/^\(.*\)$/.test(e) && (a = !0, e = e.slice(1, -1).trim());
		let o = Er(e, t);
		o && ({body: e, currency: n} = o);
		let s = Sr(e, r), c = r.decimal === "," ? /\d[.\s  ']\d/.test(e) : /\d,\d/.test(e), l = /\d[eE][-+]?\d+$/.test(e);
		if (s != null && !(a && s < 0)) return {
			v: a ? -s : s,
			f: null,
			fmt: n ? "currency" : c ? "number" : l ? "scientific" : null,
			...n ? { cur: n } : {}
		};
	}
	let o = Mr(i);
	if (o) return {
		v: o.v,
		f: null,
		fmt: "custom",
		code: o.code
	};
	let s = gr(i, { elapsed: !0 });
	if (s != null && s >= 1) return {
		v: s,
		f: null,
		fmt: "custom",
		code: mr
	};
	if (s != null) return {
		v: s,
		f: null,
		fmt: "time",
		...Jr(i) ? { sec: !0 } : {}
	};
	let c = Wr(i, /* @__PURE__ */ new Date(), t);
	if (c) return {
		v: c.serial,
		f: null,
		fmt: "date",
		...c.style ? { dateStyle: c.style } : {}
	};
	let l = qr(i, t);
	if (l != null) return {
		v: l,
		f: null,
		fmt: "custom",
		code: Kr
	};
	let u = Lr.exec(i);
	if (u) {
		let e = Wr(u[1], /* @__PURE__ */ new Date(), t), n = gr(u[2]);
		if (e && n != null) return {
			v: e.serial + n,
			f: null,
			fmt: "datetime",
			...Jr(u[2]) ? { sec: !0 } : {}
		};
	}
	return {
		v: n,
		f: null,
		fmt: null
	};
}
function Zr(e, t = J) {
	let n = kt(String(e ?? "")), r = n.indexOf(X(t).decimal);
	return r >= 0 && /\d/.test(n[r + 1] ?? "") ? 2 : 0;
}
var Qr = [
	"dec",
	"cur",
	"dateStyle",
	"sec",
	"group",
	"code"
], $r = ["fmt", ...Qr];
Object.freeze({
	fmt: null,
	...Object.fromEntries(Qr.map((e) => [e, null]))
});
function ei(e, t, n) {
	if (!e || !t || e.fmt !== t) return e;
	if ((t === "percent" || t === "number" || t === "currency") && e.dec == null) e.dec = Zr(n);
	else if ((t === "time" || t === "datetime") && e.sec == null && Jr(n)) e.sec = !0;
	else if (t === "custom" && e.code == null) {
		let { code: t } = Xr(n);
		t && (e.code = t);
	}
	return e;
}
function ti(e, t = 11) {
	let [n, r] = e.toExponential(14).split("e"), i = Number(r), a = Math.max(2, String(Math.abs(i) + 1).length), o = t - 4 - a, s = 10 ** o, c = Math.round(Number((Number(n) * s).toPrecision(15))) / s;
	return c === 10 && (c = 1, i++), `${c.toFixed(o).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "")}E${i < 0 ? "-" : "+"}${String(Math.abs(i)).padStart(2, "0")}`;
}
function $(e) {
	if (!Number.isFinite(e)) return "#NUM!";
	let t = Math.abs(e);
	if (Number.isInteger(e) && t < 1e11) return String(e);
	let n;
	if (t >= 1e11 || t < 1e-9) n = ti(t);
	else {
		let e = Number(t.toExponential().split("e")[1]);
		if (t < 1e-4) {
			let r = Number(t.toPrecision(15)).toFixed(14 - e).replace(/\.?0+$/, "");
			n = r.length <= 11 ? r : ti(t);
		} else {
			let r = Math.max(0, 9 - Math.max(0, e)), i = 10 ** r, a = Math.round(Number((t * i).toPrecision(15))) / i;
			n = a >= 1e11 ? ti(t) : a.toFixed(r).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "");
		}
	}
	e < 0 && (n = `-${n}`);
	let { decimal: r } = X(J);
	return r === "." ? n : n.replace(".", r);
}
function ni(e) {
	if (!Number.isFinite(e)) return "#NUM!";
	let t = Math.abs(e);
	if (t < 2 ** -1022) return e < 0 ? "-0" : "0";
	let [n, r] = t.toExponential(14).split("e"), i = n.replace(".", "").replace(/0+$/, ""), a = Number(r) + 1, o = a <= 0 ? 2 - a + i.length : a >= i.length ? a : i.length + 1, s;
	s = o > 20 ? ti(t, 20) : a <= 0 ? `0.${"0".repeat(-a)}${i}` : a >= i.length ? i + "0".repeat(a - i.length) : `${i.slice(0, a)}.${i.slice(a)}`, e < 0 && (s = `-${s}`);
	let { decimal: c } = X(J);
	return c === "." ? s : s.replace(".", c);
}
var ri = /* @__PURE__ */ new Map();
function ii(e) {
	let t = J + JSON.stringify(e), n = ri.get(t);
	return n || (n = new Intl.NumberFormat(J, {
		...e,
		signDisplay: "negative"
	}), ri.set(t, n)), n;
}
var ai = /* @__PURE__ */ new Map();
function oi(e) {
	let t = `${J} ${e}`, n = ai.get(t);
	return n || (n = new Intl.DateTimeFormat(J, {
		dateStyle: e,
		timeZone: "UTC"
	}), ai.set(t, n)), n;
}
function si(e) {
	let t = e + .5 / 86400, n = Math.floor(t);
	return {
		day: n,
		seconds: Math.floor((t - n) * 86400)
	};
}
function ci(e, t = "iso") {
	if (!Number.isFinite(e)) return "#NUM!";
	if (e < 0) return "#####";
	let { day: n } = si(e), { y: r, m: i, d: a } = or(n);
	if (!Number.isFinite(r) || r > 9999) return "#####";
	if (!t || t === "iso") return `${r}-${String(i).padStart(2, "0")}-${String(a).padStart(2, "0")}`;
	let o = oi(t === "long" ? "long" : "medium");
	if (n !== 0 && n !== 60) return o.format(ar(n));
	let s = new Date(Date.UTC(r, i - 1, Math.min(28, Math.max(1, a)))), c = new Intl.NumberFormat(J, { useGrouping: !1 }).format(a);
	return o.formatToParts(s).map((e) => e.type === "day" ? c : e.value).join("");
}
function li(e, t = !1) {
	if (!Number.isFinite(e)) return "#NUM!";
	if (e < 0) return "#####";
	let { day: n, seconds: r } = si(e);
	if (n >= sr) return "#####";
	let i = Math.floor(r / 3600), a = Math.floor(r % 3600 / 60), o = r % 60, s = `${String(i).padStart(2, "0")}:${String(a).padStart(2, "0")}`;
	return t ? `${s}:${String(o).padStart(2, "0")}` : s;
}
function ui(e) {
	let t = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : 2;
	return Number.isFinite(t) ? Math.max(0, Math.min(20, Math.trunc(t))) : 2;
}
var di = (e) => typeof e == "string" && /^[a-z]{3}$/i.test(e) ? e.toUpperCase() : "USD", fi = /* @__PURE__ */ new Map();
function pi(e) {
	let t = di(e);
	if (!fi.has(t)) {
		let e = new Intl.NumberFormat("en-US", {
			style: "currency",
			currency: t
		}).formatToParts(0);
		fi.set(t, e.filter((e) => e.type === "currency" || e.type === "literal").map((e) => e.value).join(""));
	}
	return fi.get(t);
}
var mi = (e) => String(e).replace(/^[\s  ]+|[\s  ]+$/g, ""), hi = /* @__PURE__ */ new Map();
function gi(e, t = J) {
	let n = di(e), r = `${t} ${n}`, i = hi.get(r);
	if (i) return i;
	let a = pi(n), o = mi(a), s = a.slice(o.length), c = !0, l = "";
	try {
		let e = new Intl.NumberFormat(t, {
			style: "currency",
			currency: n
		}).formatToParts(1), r = e.findIndex((e) => e.type === "currency"), i = e.findIndex((e) => e.type === "integer");
		r >= 0 && i >= 0 && (c = r < i, l = (c ? e.slice(r + 1, i) : e.slice(i, r)).filter((e) => e.type === "literal").map((e) => e.value).join(""));
	} catch {}
	let u = l || s;
	return i = Object.freeze(c ? {
		prefix: o + u,
		suffix: ""
	} : {
		prefix: "",
		suffix: u + o
	}), hi.set(r, i), i;
}
var _i = /* @__PURE__ */ new Map();
function vi(e) {
	let t = di(e);
	return _i.has(t) || _i.set(t, new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: t
	}).resolvedOptions().maximumFractionDigits), _i.get(t);
}
function yi(e, t = 2) {
	if (!Number.isFinite(e)) return "#NUM!";
	let n = ui(t);
	return Pn(e, `0${n ? `.${"0".repeat(n)}` : ""}E+00`);
}
function bi(e, t) {
	if (e == null) return "";
	if (typeof e == "object") return e.error || (e.sparkline || e.image ? "" : "#VALUE!");
	let n = t?.fmt || "general";
	if (typeof e == "string" || typeof e == "boolean") return n === "custom" && t?.code ? Pn(e, t.code) : typeof e == "boolean" ? e ? "TRUE" : "FALSE" : e;
	if (!Number.isFinite(e)) return "#NUM!";
	e === 0 && (e = 0);
	let r = ui(t?.dec ?? (n === "currency" ? vi(t?.cur) : void 0));
	switch (n) {
		case "number": return ii({
			minimumFractionDigits: r,
			maximumFractionDigits: r,
			useGrouping: t?.group !== !1
		}).format(e);
		case "currency": return ii({
			style: "currency",
			currency: di(t?.cur),
			minimumFractionDigits: r,
			maximumFractionDigits: r,
			useGrouping: t?.group !== !1
		}).format(e);
		case "percent": return ii({
			style: "percent",
			minimumFractionDigits: r,
			maximumFractionDigits: r,
			useGrouping: t?.group !== !1
		}).format(e);
		case "date": return ci(e, t?.dateStyle);
		case "time": return li(e, !!t?.sec);
		case "datetime": {
			let n = ci(e, t?.dateStyle);
			return n === "#####" ? n : `${n} ${li(e, !!t?.sec)}`;
		}
		case "scientific": return yi(e, r);
		case "text": return $(e);
		case "custom": return t?.code ? Pn(e, t.code) : $(e);
		default: return $(e);
	}
}
function xi(e) {
	return typeof e == "number" ? "right" : typeof e == "boolean" || e && typeof e == "object" ? "center" : "left";
}
function Si(e, t = 0) {
	return e?.fmt === "custom" ? an(t, e.code) : [
		"date",
		"time",
		"datetime"
	].includes(e?.fmt) ? e.fmt : null;
}
var Ci = (e) => {
	let t = e.replace(/ /g, " ");
	return /\p{L}/u.test(t) ? `"${t.replace(/"/g, "")}"` : t;
}, wi = /* @__PURE__ */ new Map();
function Ti(e, t = J) {
	if (e !== "medium" && e !== "long") return "yyyy-mm-dd";
	let n = `${t} ${e}`, r = wi.get(n);
	return r === void 0 && wi.set(n, r = Ei(e, t)), r;
}
function Ei(e, t) {
	let n = e === "long" ? "mmmm d, yyyy" : "mmm d, yyyy", r;
	try {
		r = new Intl.DateTimeFormat(t, {
			dateStyle: e,
			timeZone: "UTC"
		}).formatToParts(new Date(Date.UTC(2023, 2, 5)));
	} catch {
		return n;
	}
	let i = "";
	for (let t of r) {
		let n = t.type === "literal" ? "" : /^\d+/.exec(t.value)?.[0] ?? "";
		if (t.type === "month" && !n) {
			i += e === "long" ? "mmmm" : "mmm";
			continue;
		}
		if (!n) {
			i += Ci(t.value);
			continue;
		}
		i += t.type === "year" ? n.length === 2 ? "yy" : "yyyy" : t.type === "day" ? n.length === 2 ? "dd" : "d" : t.type === "month" ? n.length === 2 ? "mm" : "m" : Ci(n);
		let r = t.value.slice(n.length);
		r && (i += Ci(r));
	}
	return i ? Xt(t) + i : n;
}
function Di(e, t = J) {
	let n = e?.fmt || "general", r = ui(e?.dec ?? (n === "currency" ? vi(e?.cur) : void 0)), i = r > 0 ? `.${"0".repeat(r)}` : "", a = `${e?.group === !1 ? "0" : "#,##0"}${i}`;
	switch (n) {
		case "number": return a;
		case "currency": {
			let { prefix: n, suffix: r } = gi(e?.cur, t);
			return `${n ? `"${n}"` : ""}${a}${r ? `"${r}"` : ""}`;
		}
		case "percent": return `${a}%`;
		case "date": return Ti(e?.dateStyle, t);
		case "time": return e?.sec ? "hh:mm:ss" : "hh:mm";
		case "datetime": return `${Ti(e?.dateStyle, t)} ${e?.sec ? "hh:mm:ss" : "hh:mm"}`;
		case "scientific": return `0${i}E+00`;
		case "text": return "@";
		case "custom": return e?.code || "General";
		default: return "General";
	}
}
var Oi = [
	{ fmt: "date" },
	{
		fmt: "date",
		dateStyle: "medium"
	},
	{
		fmt: "date",
		dateStyle: "long"
	},
	{ fmt: "time" },
	{
		fmt: "time",
		sec: !0
	},
	{ fmt: "datetime" },
	{
		fmt: "datetime",
		sec: !0
	},
	{
		fmt: "datetime",
		dateStyle: "medium"
	},
	{
		fmt: "datetime",
		dateStyle: "medium",
		sec: !0
	},
	{
		fmt: "datetime",
		dateStyle: "long"
	},
	{
		fmt: "datetime",
		dateStyle: "long",
		sec: !0
	}
], ki = /* @__PURE__ */ new Map();
function Ai(e) {
	let t = ki.get(e);
	if (!t) {
		t = /* @__PURE__ */ new Map();
		for (let n of Oi) {
			let r = Di(n, e).toLowerCase();
			t.has(r) || t.set(r, n);
		}
		ki.set(e, t);
	}
	return t;
}
var ji = new Map(Jn.map(([e]) => [mi(pi(e)), e])), Mi = /[\s  ]/;
function Ni(e, t) {
	let n = ji.get(mi(e));
	if (!n) return;
	let r = pi(n) !== mi(pi(n)), i = Mi.test(t ? e.at(-1) : e[0]);
	return !r || i ? n : void 0;
}
var Pi = [
	/^General$/i,
	/^#,##0(\.0+)?$/,
	/^0(\.0+)?$/,
	/^(#,##)?0(\.0+)?%$/,
	/^"[$€£¥]"(#,##)?0(\.0+)?$/,
	/^[$€£¥](#,##)?0(\.0+)?$/,
	/^0(\.0+)?E\+00$/,
	/^@$/
];
function Fi(e) {
	if (!e || e === "General") return null;
	let t = String(e);
	if (t.length > 255) return null;
	let n = t.replace(/"([-/:. ])"/g, "$1").toLowerCase(), r = Yn.some(([e]) => e === Yt(t)) ? Yt(t) : null, i = Ai("en-US").get(n) || (r ? Ai(r).get(n) : null);
	if (i) return { ...i };
	let a = /^"([^"]+)"((?:#,##)?0)(?:\.(0+))?$/.exec(t), o = a ? null : /^((?:#,##)?0)(?:\.(0+))?"([^"]+)"$/.exec(t), s = a ? {
		cur: Ni(a[1], !0),
		digits: a[2],
		dec: a[3]
	} : o ? {
		cur: Ni(o[3], !1),
		digits: o[1],
		dec: o[2]
	} : null;
	if (s?.cur && (s.dec?.length || 0) <= 20) return {
		fmt: "currency",
		cur: s.cur,
		dec: s.dec?.length || 0,
		...s.digits.includes(",") ? {} : { group: !1 }
	};
	if (!Pi.some((e) => e.test(t))) return {
		fmt: "custom",
		code: t
	};
	let c = (() => {
		let e = /0\.(0+)/.exec(t);
		return e ? e[1].length : 0;
	})();
	if (c > 20) return {
		fmt: "custom",
		code: t
	};
	if (t.includes("@")) return { fmt: "text" };
	if (/E[+-]/i.test(t)) return {
		fmt: "scientific",
		dec: c
	};
	let l = t.includes(",") ? {} : { group: !1 };
	if (t.includes("%")) return {
		fmt: "percent",
		dec: c,
		...l
	};
	if (/[$€£¥]/.test(t) || /\[\$/.test(t)) return {
		fmt: "currency",
		dec: c,
		cur: t.includes("€") ? "EUR" : t.includes("£") ? "GBP" : t.includes("¥") ? "JPY" : "USD",
		...l
	};
	let u = t.replace(/"[^"]*"/g, "").replace(/\[[^\]]*\]/g, "");
	return /[#0]/.test(u) ? {
		fmt: "number",
		dec: c,
		group: u.includes(",")
	} : null;
}
//#endregion
export { Q as A, d as B, Xr as C, or as D, si as E, Ot as F, o as G, s as H, kt as I, l as K, u as L, an as M, on as N, Di as O, Pn as P, t as R, Ar as S, ei as T, c as U, a as V, i as W, kr as _, Yr as a, lr as b, xi as c, Gn as d, Kn as f, bi as g, ni as h, $r as i, In as j, cr as k, Bn as l, $ as m, Qr as n, Rn as o, ci as p, Yn as r, Si as s, sr as t, qn as u, Y as v, gr as w, Fi as x, X as y, e as z };
