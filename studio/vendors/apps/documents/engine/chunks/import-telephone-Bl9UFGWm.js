//#region src/lib/import-telephone.js
function e(e, t, n) {
	let r = t.trim();
	if (!/^tel:.+/i.test(r) || /[\u0000-\u001f\u007f]/.test(r)) return null;
	let i;
	do
		i = `https://import-telephone.invalid/${crypto.randomUUID()}`;
	while (e.includes(i) || n.has(i));
	return n.set(i, r), i;
}
function t(t, n) {
	if (!n || typeof DOMParser > "u" || !/<a\b/i.test(t)) return t;
	let r = new DOMParser().parseFromString(t, "text/html"), i = !1;
	for (let a of r.querySelectorAll("a[href]")) {
		let r = e(t, a.getAttribute("href"), n);
		r && (a.setAttribute("href", r), i = !0);
	}
	return i ? r.body.innerHTML : t;
}
//#endregion
export { e as n, t };
