import { t as e } from "./rolldown-runtime-B0aSnxlc.js";
//#region node_modules/rtf.js/dist/EMFJS.bundle.js
var t = /* @__PURE__ */ e(((e, t) => {
	(function(n, r) {
		typeof e == "object" && typeof t == "object" ? t.exports = r() : typeof define == "function" && define.amd ? define([], r) : typeof e == "object" ? e.EMFJS = r() : n.EMFJS = r();
	})(e, () => (() => {
		var e = {
			"./src/emfjs/Bitmap.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					BitmapInfo: () => o,
					DIBitmap: () => s
				});
				var r = n("./src/emfjs/Helper.ts"), i = function() {
					function e(e, t) {
						t && e.skip(4), this.width = e.readUint16(), this.height = e.readUint16(), this.planes = e.readUint16(), this.bitcount = e.readUint16();
					}
					return e.prototype.colors = function() {
						return this.bitcount <= 8 ? 1 << this.bitcount : 0;
					}, e;
				}(), a = function() {
					function e(e, t) {
						t && e.skip(4), this.width = e.readInt32(), this.height = e.readInt32(), this.planes = e.readUint16(), this.bitcount = e.readUint16(), this.compression = e.readUint32(), this.sizeimage = e.readUint32(), this.xpelspermeter = e.readInt32(), this.ypelspermeter = e.readInt32(), this.clrused = e.readUint32(), this.clrimportant = e.readUint32();
					}
					return e.prototype.colors = function() {
						return this.clrused === 0 ? this.bitcount > 8 ? 0 : 1 << this.bitcount : this.clrused < 256 ? this.clrused : 256;
					}, e;
				}(), o = function() {
					function e(e, t) {
						this._usergb = t;
						var n = e.readUint32();
						if (this._infosize = n, n === r.Helper.GDI.BITMAPCOREHEADER_SIZE) this._header = new i(e, !1), this._infosize += this._header.colors() * (t ? 3 : 2);
						else {
							this._header = new a(e, !1);
							var o = this._header.compression === r.Helper.GDI.BitmapCompression.BI_BITFIELDS ? 3 : 0;
							n <= r.Helper.GDI.BITMAPINFOHEADER_SIZE + o * 4 && (this._infosize = r.Helper.GDI.BITMAPINFOHEADER_SIZE + o * 4), this._infosize += this._header.colors() * (t ? 4 : 2);
						}
					}
					return e.prototype.getWidth = function() {
						return this._header.width;
					}, e.prototype.getHeight = function() {
						return Math.abs(this._header.height);
					}, e.prototype.infosize = function() {
						return this._infosize;
					}, e.prototype.header = function() {
						return this._header;
					}, e;
				}(), s = function() {
					function e(e, t) {
						this._reader = e, this._offset = e.pos, this._location = t, this._info = new o(e, !0);
					}
					return e.prototype.getWidth = function() {
						return this._info.getWidth();
					}, e.prototype.getHeight = function() {
						return this._info.getHeight();
					}, e.prototype.totalSize = function() {
						return this._location.header.size + this._location.data.size;
					}, e.prototype.makeBitmapFileHeader = function() {
						var e = new Uint8Array(/* @__PURE__ */ new ArrayBuffer(14));
						return e[0] = 66, e[1] = 77, r.Helper._writeUint32Val(e, 2, this.totalSize() + 14), r.Helper._writeUint32Val(e, 10, this._info.infosize() + 14), r.Helper._blobToBinary(e);
					}, e.prototype.base64ref = function() {
						var e = this._reader.pos;
						this._reader.seek(this._offset);
						var t = "image/bmp", n = this._info.header(), i;
						if (n instanceof a && n.compression != null) switch (n.compression) {
							case r.Helper.GDI.BitmapCompression.BI_JPEG:
								t = "data:image/jpeg";
								break;
							case r.Helper.GDI.BitmapCompression.BI_PNG:
								t = "data:image/png";
								break;
							default: i = this.makeBitmapFileHeader();
						}
						else i = this.makeBitmapFileHeader();
						this._reader.seek(this._location.header.offset), i == null ? i = this._reader.readBinary(this._location.header.size) : i += this._reader.readBinary(this._location.header.size), this._reader.seek(this._location.data.offset), i += this._reader.readBinary(this._location.data.size);
						var o = "data:" + t + ";base64," + btoa(i);
						return this._reader.seek(e), o;
					}, e;
				}();
			}),
			"./src/emfjs/Blob.ts": ((e, t, n) => {
				n.r(t), n.d(t, { Blob: () => i });
				var r = n("./src/emfjs/Helper.ts"), i = function() {
					function e(t, n) {
						t instanceof e ? (this.blob = t.blob, this.data = t.data, this.pos = n || t.pos) : (this.blob = t, this.data = new Uint8Array(t), this.pos = n || 0);
					}
					return e.prototype.eof = function() {
						return this.pos >= this.data.length;
					}, e.prototype.seek = function(e) {
						if (e < 0 || e > this.data.length) throw new r.EMFJSError("Invalid seek position");
						this.pos = e;
					}, e.prototype.skip = function(e) {
						var t = this.pos + e;
						if (t > this.data.length) throw new r.EMFJSError("Unexpected end of file");
						this.pos = t;
					}, e.prototype.readBinary = function(e) {
						if (this.pos + e > this.data.length) throw new r.EMFJSError("Unexpected end of file");
						for (var t = ""; e-- > 0;) t += String.fromCharCode(this.data[this.pos++]);
						return t;
					}, e.prototype.readInt8 = function() {
						if (this.pos + 1 > this.data.length) throw new r.EMFJSError("Unexpected end of file");
						return this.data[this.pos++];
					}, e.prototype.readUint8 = function() {
						return this.readInt8() >>> 0;
					}, e.prototype.readInt32 = function() {
						if (this.pos + 4 > this.data.length) throw new r.EMFJSError("Unexpected end of file");
						var e = this.data[this.pos++];
						return e |= this.data[this.pos++] << 8, e |= this.data[this.pos++] << 16, e |= this.data[this.pos++] << 24, e;
					}, e.prototype.readUint32 = function() {
						return this.readInt32() >>> 0;
					}, e.prototype.readUint16 = function() {
						if (this.pos + 2 > this.data.length) throw new r.EMFJSError("Unexpected end of file");
						var e = this.data[this.pos++];
						return e |= this.data[this.pos++] << 8, e;
					}, e.prototype.readInt16 = function() {
						var e = this.readUint16();
						return e > 32767 && (e -= 65536), e;
					}, e.prototype.readString = function(e) {
						if (this.pos + e > this.data.length) throw new r.EMFJSError("Unexpected end of file");
						for (var t = "", n = 0; n < e; n++) t += String.fromCharCode(this.data[this.pos++] >>> 0);
						return t;
					}, e.prototype.readNullTermString = function(e) {
						var t = "";
						if (e > 0) {
							e--;
							for (var n = 0; n < e; n++) {
								if (this.pos + n + 1 > this.data.length) throw new r.EMFJSError("Unexpected end of file");
								var i = this.data[this.pos + n] >>> 0;
								if (i === 0) break;
								t += String.fromCharCode(i);
							}
						}
						return t;
					}, e.prototype.readFixedSizeUnicodeString = function(e) {
						for (var t = "", n = 0; n < e; n++) {
							var r = this.readUint16();
							if (r === 0) {
								++n < e && this.skip((e - n) * 2);
								break;
							}
							t += String.fromCharCode(r);
						}
						return t;
					}, e;
				}();
			}),
			"./src/emfjs/EMFRecords.ts": ((e, t, n) => {
				n.r(t), n.d(t, { EMFRecords: () => c });
				var r = n("./src/emfjs/Helper.ts"), i = n("./src/emfjs/Primitives.ts"), a = n("./src/emfjs/Region.ts"), o = n("./src/emfjs/Style.ts"), s = function() {
					function e(e, t) {
						var n = e.pos - 8;
						if (this.size = t, this.bounds = new i.RectL(e), this.frame = new i.RectL(e), e.readUint32() !== r.Helper.GDI.FormatSignature.ENHMETA_SIGNATURE) throw new r.EMFJSError("Invalid header signature");
						e.skip(4), e.skip(4), e.skip(4), e.skip(2), e.skip(2);
						var a = e.readUint32(), o = e.readUint32();
						this.nPalEntries = e.readUint32(), this.refDevCx = e.readUint32(), this.refDevCy = e.readUint32(), this.refDevCxMm = e.readUint32(), this.refDevCyMm = e.readUint32();
						var s = t;
						if (a > 0) {
							if (o < 88) throw new r.EMFJSError("Invalid header description offset");
							if (s = o + a * 2, s > t) throw new r.EMFJSError("Invalid header description length");
							var c = e.pos;
							e.seek(n + o), this.description = e.readFixedSizeUnicodeString(a), e.seek(c);
						} else this.description = "";
						if (s >= 100) {
							var l = e.readUint32(), u = e.readUint32();
							if (e.readUint32() !== 0) throw new r.EMFJSError("OpenGL records are not yet supported");
							if (u !== 0) {
								if (u < 100 || u < s) throw new r.EMFJSError("Invalid pixel format offset");
								if (s = u + l, s > t) throw new r.EMFJSError("Invalid pixel format size");
							}
							s >= 108 && (this.displayDevCxUm = e.readUint32(), this.displayDevCyUm = e.readUint32());
						}
					}
					return e.prototype.toString = function() {
						return "{bounds: " + this.bounds.toString() + ", frame: " + this.frame.toString() + ", description: " + this.description + "}";
					}, e;
				}(), c = function() {
					function e(e, t) {
						this._records = [], this._header = new s(e, t);
						var n = !1, c = t, l = function() {
							e.seek(c);
							var t = e.readUint32(), s = e.readUint32();
							if (s < 8) throw new r.EMFJSError("Invalid record size");
							switch (t) {
								case r.Helper.GDI.RecordType.EMR_EOF: return n = !0, "break-main_loop";
								case r.Helper.GDI.RecordType.EMR_SETMAPMODE:
									var l = e.readInt32();
									u._records.push(function(e) {
										e.setMapMode(l);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETWINDOWORGEX:
									var d = e.readInt32(), f = e.readInt32();
									u._records.push(function(e) {
										e.setWindowOrgEx(d, f);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETWINDOWEXTEX:
									var p = e.readUint32(), m = e.readUint32();
									u._records.push(function(e) {
										e.setWindowExtEx(p, m);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETVIEWPORTORGEX:
									var h = e.readInt32(), g = e.readInt32();
									u._records.push(function(e) {
										e.setViewportOrgEx(h, g);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETVIEWPORTEXTEX:
									var _ = e.readUint32(), v = e.readUint32();
									u._records.push(function(e) {
										e.setViewportExtEx(_, v);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SAVEDC:
									u._records.push(function(e) {
										e.saveDC();
									});
									break;
								case r.Helper.GDI.RecordType.EMR_RESTOREDC:
									var y = e.readInt32();
									u._records.push(function(e) {
										e.restoreDC(y);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETBKMODE:
									var b = e.readUint32();
									u._records.push(function(e) {
										e.setBkMode(b);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETBKCOLOR:
									var ee = new o.ColorRef(e);
									u._records.push(function(e) {
										e.setBkColor(ee);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_CREATEBRUSHINDIRECT:
									var x = e.readUint32(), S = new o.Brush(e);
									u._records.push(function(e) {
										e.createBrush(x, S);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_CREATEPEN:
									var C = e.readUint32(), w = new o.Pen(e, null);
									u._records.push(function(e) {
										e.createPen(C, w);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_EXTCREATEPEN:
									var T = e.readUint32(), E = e.readUint32(), D = e.readUint32(), te = e.readUint32(), ne = e.readUint32(), re = new o.Pen(e, {
										header: {
											off: E,
											size: D
										},
										data: {
											off: te,
											size: ne
										}
									});
									u._records.push(function(e) {
										e.createPen(T, re);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SELECTOBJECT:
									var ie = e.readUint32();
									u._records.push(function(e) {
										e.selectObject(ie, null);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_DELETEOBJECT:
									var ae = e.readUint32();
									u._records.push(function(e) {
										e.deleteObject(ae);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_RECTANGLE:
									var oe = new i.RectL(e);
									u._records.push(function(e) {
										e.rectangle(oe, 0, 0);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_ROUNDRECT:
									var se = new i.RectL(e), O = new i.SizeL(e);
									u._records.push(function(e) {
										e.rectangle(se, O.cx, O.cy);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_LINETO:
									var k = e.readInt32(), A = e.readInt32();
									u._records.push(function(e) {
										e.lineTo(k, A);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_MOVETOEX:
									var j = e.readInt32(), M = e.readInt32();
									u._records.push(function(e) {
										e.moveToEx(j, M);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_POLYGON:
								case r.Helper.GDI.RecordType.EMR_POLYGON16:
									for (var N = t === r.Helper.GDI.RecordType.EMR_POLYGON16, P = new i.RectL(e), F = e.readUint32(), I = []; F > 0;) I.push(N ? new i.PointS(e) : new i.PointL(e)), F--;
									u._records.push(function(e) {
										e.polygon(I, P, !0);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_POLYPOLYGON:
								case r.Helper.GDI.RecordType.EMR_POLYPOLYGON16:
									var N = t === r.Helper.GDI.RecordType.EMR_POLYPOLYGON16, L = new i.RectL(e), R = e.readUint32();
									e.skip(4);
									for (var z = [], B = 0; B < R; B++) z.push(e.readUint32());
									for (var V = [], B = 0; B < R; B++) {
										for (var H = z[B], U = [], W = 0; W < H; W++) U.push(N ? new i.PointS(e) : new i.PointL(e));
										V.push(U);
									}
									u._records.push(function(e) {
										e.polyPolygon(V, L);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETPOLYFILLMODE:
									var G = e.readUint32();
									u._records.push(function(e) {
										e.setPolyFillMode(G);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_POLYLINE16:
								case r.Helper.GDI.RecordType.EMR_POLYLINETO16:
									for (var K = t === r.Helper.GDI.RecordType.EMR_POLYLINETO16, ce = new i.RectL(e), F = e.readUint32(), q = []; F > 0;) q.push(new i.PointS(e)), F--;
									u._records.push(function(e) {
										e.polyline(K, q, ce);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_POLYBEZIER:
								case r.Helper.GDI.RecordType.EMR_POLYBEZIERTO:
									for (var le = t === r.Helper.GDI.RecordType.EMR_POLYBEZIERTO, ue = new i.RectL(e), F = e.readUint32(), J = []; F > 0;) J.push(new i.PointL(e)), F--;
									u._records.push(function(e) {
										e.polybezier(le, J, ue);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_POLYBEZIER16:
									for (var de = new i.RectL(e), fe = new i.PointL(e), F = e.readUint32(), Y = [fe]; F > 0;) Y.push(new i.PointS(e)), F--;
									u._records.push(function(e) {
										e.polybezier(!1, Y, de);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_POLYBEZIERTO16:
									for (var pe = new i.RectL(e), F = e.readUint32(), X = []; F > 0;) X.push(new i.PointS(e)), F--;
									u._records.push(function(e) {
										e.polybezier(!0, X, pe);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETTEXTALIGN:
									var me = e.readUint32();
									u._records.push(function(e) {
										e.setTextAlign(me);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETSTRETCHBLTMODE:
									var he = e.readUint32();
									u._records.push(function(e) {
										e.setStretchBltMode(he);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETBRUSHORGEX:
									var ge = new i.PointL(e);
									u._records.push(function(e) {
										e.setBrushOrgEx(ge);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_BEGINPATH:
									u._records.push(function(e) {
										e.beginPath();
									});
									break;
								case r.Helper.GDI.RecordType.EMR_ENDPATH:
									u._records.push(function(e) {
										e.endPath();
									});
									break;
								case r.Helper.GDI.RecordType.EMR_ABORTPATH:
									u._records.push(function(e) {
										e.abortPath();
									});
									break;
								case r.Helper.GDI.RecordType.EMR_CLOSEFIGURE:
									u._records.push(function(e) {
										e.closeFigure();
									});
									break;
								case r.Helper.GDI.RecordType.EMR_FILLPATH:
									var _e = new i.RectL(e);
									u._records.push(function(e) {
										e.fillPath(_e);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_STROKEPATH:
									var ve = new i.RectL(e);
									u._records.push(function(e) {
										e.strokePath(ve);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SELECTCLIPPATH:
									var ye = e.readUint32();
									u._records.push(function(e) {
										e.selectClipPath(ye);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_EXTSELECTCLIPRGN:
									e.skip(4);
									var Z = e.readUint32(), be = Z === r.Helper.GDI.RegionMode.RGN_COPY ? null : new a.Region(e);
									u._records.push(function(e) {
										e.selectClipRgn(Z, be);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_OFFSETCLIPRGN:
									var xe = new i.PointL(e);
									u._records.push(function(e) {
										e.offsetClipRgn(xe);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_SETMITERLIMIT:
									var Se = e.readUint32();
									u._records.push(function(e) {
										e.setMiterLimit(Se);
									});
									break;
								case r.Helper.GDI.RecordType.EMR_POLYLINE:
								case r.Helper.GDI.RecordType.EMR_POLYLINETO:
								case r.Helper.GDI.RecordType.EMR_POLYPOLYLINE:
								case r.Helper.GDI.RecordType.EMR_SETPIXELV:
								case r.Helper.GDI.RecordType.EMR_SETMAPPERFLAGS:
								case r.Helper.GDI.RecordType.EMR_SETROP2:
								case r.Helper.GDI.RecordType.EMR_SETCOLORADJUSTMENT:
								case r.Helper.GDI.RecordType.EMR_SETTEXTCOLOR:
								case r.Helper.GDI.RecordType.EMR_SETMETARGN:
								case r.Helper.GDI.RecordType.EMR_EXCLUDECLIPRECT:
								case r.Helper.GDI.RecordType.EMR_INTERSECTCLIPRECT:
								case r.Helper.GDI.RecordType.EMR_SCALEVIEWPORTEXTEX:
								case r.Helper.GDI.RecordType.EMR_SCALEWINDOWEXTEX:
								case r.Helper.GDI.RecordType.EMR_SETWORLDTRANSFORM:
								case r.Helper.GDI.RecordType.EMR_MODIFYWORLDTRANSFORM:
								case r.Helper.GDI.RecordType.EMR_ANGLEARC:
								case r.Helper.GDI.RecordType.EMR_ELLIPSE:
								case r.Helper.GDI.RecordType.EMR_ARC:
								case r.Helper.GDI.RecordType.EMR_CHORD:
								case r.Helper.GDI.RecordType.EMR_PIE:
								case r.Helper.GDI.RecordType.EMR_SELECTPALETTE:
								case r.Helper.GDI.RecordType.EMR_CREATEPALETTE:
								case r.Helper.GDI.RecordType.EMR_SETPALETTEENTRIES:
								case r.Helper.GDI.RecordType.EMR_RESIZEPALETTE:
								case r.Helper.GDI.RecordType.EMR_REALIZEPALETTE:
								case r.Helper.GDI.RecordType.EMR_EXTFLOODFILL:
								case r.Helper.GDI.RecordType.EMR_ARCTO:
								case r.Helper.GDI.RecordType.EMR_POLYDRAW:
								case r.Helper.GDI.RecordType.EMR_SETARCDIRECTION:
								case r.Helper.GDI.RecordType.EMR_STROKEANDFILLPATH:
								case r.Helper.GDI.RecordType.EMR_FLATTENPATH:
								case r.Helper.GDI.RecordType.EMR_WIDENPATH:
								case r.Helper.GDI.RecordType.EMR_COMMENT:
								case r.Helper.GDI.RecordType.EMR_FILLRGN:
								case r.Helper.GDI.RecordType.EMR_FRAMERGN:
								case r.Helper.GDI.RecordType.EMR_INVERTRGN:
								case r.Helper.GDI.RecordType.EMR_PAINTRGN:
								case r.Helper.GDI.RecordType.EMR_BITBLT:
								case r.Helper.GDI.RecordType.EMR_STRETCHBLT:
								case r.Helper.GDI.RecordType.EMR_MASKBLT:
								case r.Helper.GDI.RecordType.EMR_PLGBLT:
								case r.Helper.GDI.RecordType.EMR_SETDIBITSTODEVICE:
								case r.Helper.GDI.RecordType.EMR_STRETCHDIBITS:
								case r.Helper.GDI.RecordType.EMR_EXTCREATEFONTINDIRECTW:
								case r.Helper.GDI.RecordType.EMR_EXTTEXTOUTA:
								case r.Helper.GDI.RecordType.EMR_EXTTEXTOUTW:
								case r.Helper.GDI.RecordType.EMR_POLYPOLYLINE16:
								case r.Helper.GDI.RecordType.EMR_POLYDRAW16:
								case r.Helper.GDI.RecordType.EMR_CREATEMONOBRUSH:
								case r.Helper.GDI.RecordType.EMR_CREATEDIBPATTERNBRUSHPT:
								case r.Helper.GDI.RecordType.EMR_POLYTEXTOUTA:
								case r.Helper.GDI.RecordType.EMR_POLYTEXTOUTW:
								case r.Helper.GDI.RecordType.EMR_SETICMMODE:
								case r.Helper.GDI.RecordType.EMR_CREATECOLORSPACE:
								case r.Helper.GDI.RecordType.EMR_SETCOLORSPACE:
								case r.Helper.GDI.RecordType.EMR_DELETECOLORSPACE:
								case r.Helper.GDI.RecordType.EMR_GLSRECORD:
								case r.Helper.GDI.RecordType.EMR_GLSBOUNDEDRECORD:
								case r.Helper.GDI.RecordType.EMR_PIXELFORMAT:
								case r.Helper.GDI.RecordType.EMR_DRAWESCAPE:
								case r.Helper.GDI.RecordType.EMR_EXTESCAPE:
								case r.Helper.GDI.RecordType.EMR_SMALLTEXTOUT:
								case r.Helper.GDI.RecordType.EMR_FORCEUFIMAPPING:
								case r.Helper.GDI.RecordType.EMR_NAMEDESCAPE:
								case r.Helper.GDI.RecordType.EMR_COLORCORRECTPALETTE:
								case r.Helper.GDI.RecordType.EMR_SETICMPROFILEA:
								case r.Helper.GDI.RecordType.EMR_SETICMPROFILEW:
								case r.Helper.GDI.RecordType.EMR_ALPHABLEND:
								case r.Helper.GDI.RecordType.EMR_SETLAYOUT:
								case r.Helper.GDI.RecordType.EMR_TRANSPARENTBLT:
								case r.Helper.GDI.RecordType.EMR_GRADIENTFILL:
								case r.Helper.GDI.RecordType.EMR_SETLINKEDUFIS:
								case r.Helper.GDI.RecordType.EMR_SETTEXTJUSTIFICATION:
								case r.Helper.GDI.RecordType.EMR_COLORMATCHTOTARGETW:
								case r.Helper.GDI.RecordType.EMR_CREATECOLORSPACEW:
								default:
									var Q = "UNKNOWN";
									for (var $ in r.Helper.GDI.RecordType) if (r.Helper.GDI.RecordType[$] === t) {
										Q = $;
										break;
									}
									r.Helper.log("[EMF] " + Q + " record (0x" + t.toString(16) + ") at offset 0x" + c.toString(16) + " with " + s + " bytes");
							}
							c += s;
						}, u = this;
						main_loop: for (; !n;) switch (l()) {
							case "break-main_loop": break main_loop;
						}
						if (!n) throw new r.EMFJSError("Could not read all records");
					}
					return e.prototype.play = function(e) {
						for (var t = this._records.length, n = 0; n < t; n++) this._records[n](e);
					}, e;
				}();
			}),
			"./src/emfjs/GDIContext.ts": ((e, t, n) => {
				n.r(t), n.d(t, { GDIContext: () => f });
				var r = n("./src/emfjs/Helper.ts"), i = n("./src/emfjs/Primitives.ts"), a = n("./src/emfjs/Region.ts"), o = n("./src/emfjs/Style.ts"), s = (function() {
					var e = function(t, n) {
						return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
							e.__proto__ = t;
						} || function(e, t) {
							for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
						}, e(t, n);
					};
					return function(t, n) {
						if (typeof n != "function" && n !== null) throw TypeError("Class extends value " + String(n) + " is not a constructor or null");
						e(t, n);
						function r() {
							this.constructor = t;
						}
						t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
					};
				})(), c = function(e) {
					s(t, e);
					function t(t, n) {
						var r = e.call(this, "path") || this;
						return r.svgPath = t ?? n.svgPath, r;
					}
					return t.prototype.clone = function() {
						return new t(null, this);
					}, t.prototype.toString = function() {
						return "{[path]}";
					}, t;
				}(i.Obj);
				function l() {
					var e = function(e, t, n) {
						return new o.Brush(null, {
							style: r.Helper.GDI.BrushStyle.BS_SOLID,
							color: new o.ColorRef(null, e, t, n)
						});
					}, t = function(e, t, n) {
						return new o.Pen(null, r.Helper.GDI.PenStyle.PS_SOLID, 1, new o.ColorRef(null, e, t, n), null);
					}, n = {
						WHITE_BRUSH: e(255, 255, 255),
						LTGRAY_BRUSH: e(212, 208, 200),
						GRAY_BRUSH: e(128, 128, 128),
						DKGRAY_BRUSH: e(64, 64, 64),
						BLACK_BRUSH: e(0, 0, 0),
						NULL_BRUSH: new o.Brush(null, { style: r.Helper.GDI.BrushStyle.BS_NULL }),
						WHITE_PEN: t(255, 255, 255),
						BLACK_PEN: t(0, 0, 0),
						NULL_PEN: new o.Pen(null, r.Helper.GDI.PenStyle.PS_NULL, 0, null, null),
						OEM_FIXED_FONT: null,
						ANSI_FIXED_FONT: null,
						ANSI_VAR_FONT: null,
						SYSTEM_FONT: null,
						DEVICE_DEFAULT_FONT: null,
						DEFAULT_PALETTE: null,
						SYSTEM_FIXED_FONT: null,
						DEFAULT_GUI_FONT: null
					}, i = {};
					for (var a in n) {
						var s = r.Helper.GDI.StockObject[a] - 2147483648;
						i[s.toString()] = n[a];
					}
					return i;
				}
				var u = l(), d = function() {
					function e(e, t) {
						if (e != null) for (var n in this._svggroup = e._svggroup, this._svgclipChanged = e._svgclipChanged, this._svgtextbkfilter = e._svgtextbkfilter, this.mapmode = e.mapmode, this.stretchmode = e.stretchmode, this.textalign = e.textalign, this.bkmode = e.bkmode, this.textcolor = e.textcolor.clone(), this.bkcolor = e.bkcolor.clone(), this.polyfillmode = e.polyfillmode, this.miterlimit = e.miterlimit, this.wx = e.wx, this.wy = e.wy, this.ww = e.ww, this.wh = e.wh, this.vx = e.vx, this.vy = e.vy, this.vw = e.vw, this.vh = e.vh, this.x = e.x, this.y = e.y, this.nextbrx = e.nextbrx, this.nextbry = e.nextbry, this.brx = e.brx, this.bry = e.bry, this.clip = e.clip, this.ownclip = !1, this.selected = {}, e.selected) this.selected[n] = e.selected[n];
						else for (var n in this._svggroup = null, this._svgclipChanged = !1, this._svgtextbkfilter = null, this.mapmode = r.Helper.GDI.MapMode.MM_ANISOTROPIC, this.stretchmode = r.Helper.GDI.StretchMode.COLORONCOLOR, this.textalign = 0, this.bkmode = r.Helper.GDI.MixMode.OPAQUE, this.textcolor = new o.ColorRef(null, 0, 0, 0), this.bkcolor = new o.ColorRef(null, 255, 255, 255), this.polyfillmode = r.Helper.GDI.PolygonFillMode.ALTERNATE, this.miterlimit = 10, this.wx = 0, this.wy = 0, this.ww = 0, this.wh = 0, this.vx = 0, this.vy = 0, this.vw = 0, this.vh = 0, this.x = 0, this.y = 0, this.nextbrx = 0, this.nextbry = 0, this.brx = 0, this.bry = 0, this.clip = null, this.ownclip = !1, this.selected = {}, t) {
							var i = t[n];
							this.selected[n] = i == null ? null : i.clone();
						}
					}
					return e;
				}(), f = function() {
					function e(e) {
						this._svg = e, this._svgdefs = null, this._svgPatterns = {}, this._svgClipPaths = {}, this._svgPath = null, this.defObjects = {
							brush: new o.Brush(null, {
								style: r.Helper.GDI.BrushStyle.BS_SOLID,
								color: new o.ColorRef(null, 0, 0, 0)
							}),
							pen: new o.Pen(null, r.Helper.GDI.PenStyle.PS_SOLID, 1, new o.ColorRef(null, 0, 0, 0), null),
							font: new o.Font(null, null),
							palette: null,
							region: null
						}, this.state = new d(null, this.defObjects), this.statestack = [this.state], this.objects = {};
					}
					return e.prototype.setMapMode = function(e) {
						r.Helper.log("[gdi] setMapMode: mode=" + e), this.state.mapmode = e, this.state._svggroup = null;
					}, e.prototype.setWindowOrgEx = function(e, t) {
						r.Helper.log("[gdi] setWindowOrgEx: x=" + e + " y=" + t), this.state.wx = e, this.state.wy = t, this.state._svggroup = null;
					}, e.prototype.setWindowExtEx = function(e, t) {
						r.Helper.log("[gdi] setWindowExtEx: x=" + e + " y=" + t), this.state.ww = e, this.state.wh = t, this.state._svggroup = null;
					}, e.prototype.setViewportOrgEx = function(e, t) {
						r.Helper.log("[gdi] setViewportOrgEx: x=" + e + " y=" + t), this.state.vx = e, this.state.vy = t, this.state._svggroup = null;
					}, e.prototype.setViewportExtEx = function(e, t) {
						r.Helper.log("[gdi] setViewportExtEx: x=" + e + " y=" + t), this.state.vw = e, this.state.vh = t, this.state._svggroup = null;
					}, e.prototype.setBrushOrgEx = function(e) {
						r.Helper.log("[gdi] setBrushOrgEx: x=" + e.x + " y=" + e.y), this.state.nextbrx = e.x, this.state.nextbry = e.y;
					}, e.prototype.saveDC = function() {
						r.Helper.log("[gdi] saveDC");
						var e = this.state;
						this.state = new d(this.state), this.statestack.push(e), this.state._svggroup = null;
					}, e.prototype.restoreDC = function(e) {
						if (r.Helper.log("[gdi] restoreDC: saved=" + e), this.statestack.length > 1) {
							if (e === -1) this.state = this.statestack.pop();
							else if (e < -1) throw new r.EMFJSError("restoreDC: relative restore not implemented");
							else if (e > 1) throw new r.EMFJSError("restoreDC: absolute restore not implemented");
						} else throw new r.EMFJSError("No saved contexts");
						this.state._svggroup = null;
					}, e.prototype.setStretchBltMode = function(e) {
						r.Helper.log("[gdi] setStretchBltMode: stretchMode=" + e);
					}, e.prototype.rectangle = function(e, t, n) {
						r.Helper.log("[gdi] rectangle: rect=" + e.toString() + " with pen " + this.state.selected.pen.toString() + " and brush " + this.state.selected.brush.toString());
						var i = this._todevY(e.bottom), a = this._todevX(e.right), o = this._todevY(e.top), s = this._todevX(e.left);
						t = this._todevH(t), n = this._todevH(n), r.Helper.log("[gdi] rectangle: TRANSLATED: bottom=" + i + " right=" + a + " top=" + o + " left=" + s + " rh=" + n + " rw=" + t), this._pushGroup();
						var c = this._applyOpts(null, !0, !0, !1);
						this._svg.rect(this.state._svggroup, s, o, a - s, i - o, t / 2, n / 2, c);
					}, e.prototype.lineTo = function(e, t) {
						r.Helper.log("[gdi] lineTo: x=" + e + " y=" + t + " with pen " + this.state.selected.pen.toString());
						var n = this._todevX(e), i = this._todevY(t), a = this._todevX(this.state.x), o = this._todevY(this.state.y);
						this.state.x = e, this.state.y = t, r.Helper.log("[gdi] lineTo: TRANSLATED: toX=" + n + " toY=" + i + " fromX=" + a + " fromY=" + o), this._pushGroup();
						var s = this._applyOpts(null, !0, !1, !1);
						this._svg.line(this.state._svggroup, a, o, n, i, s);
					}, e.prototype.moveToEx = function(e, t) {
						r.Helper.log("[gdi] moveToEx: x=" + e + " y=" + t), this.state.x = e, this.state.y = t, this._svgPath != null && (this._svgPath.move(this.state.x, this.state.y), r.Helper.log("[gdi] new path: " + this._svgPath.path()));
					}, e.prototype.polygon = function(e, t, n) {
						r.Helper.log("[gdi] polygon: points=" + e + " with pen " + this.state.selected.pen.toString() + " and brush " + this.state.selected.brush.toString());
						for (var i = [], a = 0; a < e.length; a++) {
							var o = e[a];
							i.push([this._todevX(o.x), this._todevY(o.y)]);
						}
						n && this._pushGroup();
						var s = { "fill-rule": this.state.polyfillmode === r.Helper.GDI.PolygonFillMode.ALTERNATE ? "evenodd" : "nonzero" };
						this._applyOpts(s, !0, !0, !1), this._svg.polygon(this.state._svggroup, i, s);
					}, e.prototype.polyPolygon = function(e, t) {
						r.Helper.log("[gdi] polyPolygon: polygons.length=" + e.length + " with pen " + this.state.selected.pen.toString() + " and brush " + this.state.selected.brush.toString());
						for (var n = e.length, i = 0; i < n; i++) this.polygon(e[i], t, i === 0);
					}, e.prototype.polyline = function(e, t, n) {
						r.Helper.log("[gdi] polyline: isLineTo=" + e.toString() + ", points=" + t + ", bounds=" + n.toString() + " with pen " + this.state.selected.pen.toString());
						for (var i = [], a = 0; a < t.length; a++) {
							var o = t[a];
							i.push([this._todevX(o.x), this._todevY(o.y)]);
						}
						if (this._svgPath != null) {
							if (!e || i.length === 0) this._svgPath.move(this._todevX(this.state.x), this._todevY(this.state.y));
							else {
								var s = i[0];
								this._svgPath.move(s[0], s[1]);
							}
							this._svgPath.line(i), r.Helper.log("[gdi] new path: " + this._svgPath.path());
						} else {
							this._pushGroup();
							var c = this._applyOpts(null, !0, !1, !1);
							if (e && t.length > 0) {
								var l = t[0];
								(l.x !== this.state.x || l.y !== this.state.y) && i.unshift([this._todevX(this.state.x), this._todevY(this.state.y)]);
							}
							this._svg.polyline(this.state._svggroup, i, c);
						}
						if (t.length > 0) {
							var u = t[t.length - 1];
							this.state.x = u.x, this.state.y = u.y;
						}
					}, e.prototype.polybezier = function(e, t, n) {
						r.Helper.log("[gdi] polybezier: isPolyBezierTo=" + e.toString() + ", points=" + t + ", bounds=" + n.toString() + " with pen " + this.state.selected.pen.toString());
						for (var i = [], a = 0; a < t.length; a++) {
							var o = t[a];
							i.push({
								x: this._todevX(o.x),
								y: this._todevY(o.y)
							});
						}
						if (this._svgPath != null) {
							if (e && i.length > 0) {
								var s = i[0];
								this._svgPath.move(s.x, s.y);
							} else this._svgPath.move(this._todevX(this.state.x), this._todevY(this.state.y));
							if (i.length < (e ? 3 : 4)) throw new r.EMFJSError("Not enough points to draw bezier");
							for (var a = +!!e; a + 3 <= i.length; a += 3) {
								var c = i[a], l = i[a + 1], u = i[a + 2];
								this._svgPath.curveC(c.x, c.y, l.x, l.y, u.x, u.y);
							}
							r.Helper.log("[gdi] new path: " + this._svgPath.path());
						} else throw new r.EMFJSError("polybezier not implemented (not a path)");
						if (t.length > 0) {
							var d = t[t.length - 1];
							this.state.x = d.x, this.state.y = d.y;
						}
					}, e.prototype.selectClipPath = function(e) {
						r.Helper.log("[gdi] selectClipPath: rgnMode=0x" + e.toString(16));
					}, e.prototype.selectClipRgn = function(e, t) {
						if (r.Helper.log("[gdi] selectClipRgn: rgnMode=0x" + e.toString(16)), e === r.Helper.GDI.RegionMode.RGN_COPY) this.state.selected.region = t, this.state.clip = null, this.state.ownclip = !1;
						else throw t == null ? new r.EMFJSError("No clip region to select") : new r.EMFJSError("Not implemented: rgnMode=0x" + e.toString(16));
						this.state._svgclipChanged = !0;
					}, e.prototype.offsetClipRgn = function(e) {
						r.Helper.log("[gdi] offsetClipRgn: offset=" + e.toString()), this._getClipRgn().offset(e.x, e.y);
					}, e.prototype.setTextAlign = function(e) {
						r.Helper.log("[gdi] setTextAlign: textAlignmentMode=0x" + e.toString(16)), this.state.textalign = e;
					}, e.prototype.setMiterLimit = function(e) {
						r.Helper.log("[gdi] setMiterLimit: miterLimit=" + e), this.state.miterlimit = e;
					}, e.prototype.setBkMode = function(e) {
						r.Helper.log("[gdi] setBkMode: bkMode=0x" + e.toString(16)), this.state.bkmode = e;
					}, e.prototype.setBkColor = function(e) {
						r.Helper.log("[gdi] setBkColor: bkColor=" + e.toString()), this.state.bkcolor = e, this.state._svgtextbkfilter = null;
					}, e.prototype.setPolyFillMode = function(e) {
						r.Helper.log("[gdi] setPolyFillMode: polyFillMode=" + e), this.state.polyfillmode = e;
					}, e.prototype.createBrush = function(e, t) {
						var n = this._storeObject(t, e);
						r.Helper.log("[gdi] createBrush: brush=" + t.toString() + " with handle " + n);
					}, e.prototype.createPen = function(e, t) {
						var n = this._storeObject(t, e);
						r.Helper.log("[gdi] createPen: pen=" + t.toString() + " width handle " + n);
					}, e.prototype.createPenEx = function(e, t) {
						var n = this._storeObject(t, e);
						r.Helper.log("[gdi] createPenEx: pen=" + t.toString() + " width handle " + n);
					}, e.prototype.selectObject = function(e, t) {
						var n = this._getObject(e);
						n != null && (t == null || n.type === t) ? (this._selectObject(n), r.Helper.log("[gdi] selectObject: objIdx=" + e + (n ? " selected " + n.type + ": " + n.toString() : "[invalid index]"))) : r.Helper.log("[gdi] selectObject: objIdx=" + e + (n ? " invalid object type: " + n.type : "[invalid index]"));
					}, e.prototype.abortPath = function() {
						r.Helper.log("[gdi] abortPath"), this._svgPath != null && (this._svgPath = null);
					}, e.prototype.beginPath = function() {
						r.Helper.log("[gdi] beginPath"), this._svgPath != null && (this._svgPath = null), this._svgPath = this._svg.createPath();
					}, e.prototype.closeFigure = function() {
						if (r.Helper.log("[gdi] closeFigure"), this._svgPath == null) throw new r.EMFJSError("No path bracket: cannot close figure");
						this._svgPath.close();
					}, e.prototype.fillPath = function(e) {
						if (r.Helper.log("[gdi] fillPath"), this.state.selected.path == null) throw new r.EMFJSError("No path selected");
						var t = this.state.selected.path, n = this._applyOpts(null, !0, !0, !1);
						this._svg.path(this.state._svggroup, t.svgPath, n), this._pushGroup(), this.state.selected.path = null;
					}, e.prototype.strokePath = function(e) {
						if (r.Helper.log("[gdi] strokePath"), this.state.selected.path == null) throw new r.EMFJSError("No path selected");
						var t = this.state.selected.path, n = this._applyOpts({ fill: "none" }, !0, !1, !1);
						this._svg.path(this.state._svggroup, t.svgPath, n), this._pushGroup(), this.state.selected.path = null;
					}, e.prototype.endPath = function() {
						if (r.Helper.log("[gdi] endPath"), this._svgPath == null) throw new r.EMFJSError("No path bracket: cannot end path");
						this._pushGroup(), this._selectObject(new c(this._svgPath)), this._svgPath = null;
					}, e.prototype.deleteObject = function(e) {
						var t = this._deleteObject(e);
						r.Helper.log("[gdi] deleteObject: objIdx=" + e + (t ? " deleted object" : "[invalid index]"));
					}, e.prototype._pushGroup = function() {
						if (this.state._svggroup == null || this.state._svgclipChanged) {
							this.state._svgclipChanged = !1, this.state._svgtextbkfilter = null;
							var e = {
								viewBox: [
									this.state.vx,
									this.state.vy,
									this.state.vw,
									this.state.vh
								].join(" "),
								preserveAspectRatio: "none"
							};
							this.state.clip == null ? r.Helper.log("[gdi] new svg x=" + this.state.vx + " y=" + this.state.vy + " width=" + this.state.vw + " height=" + this.state.vh + " without clipping") : (r.Helper.log("[gdi] new svg x=" + this.state.vx + " y=" + this.state.vy + " width=" + this.state.vw + " height=" + this.state.vh + " with clipping"), e["clip-path"] = "url(#" + this._getSvgClipPathForRegion(this.state.clip) + ")"), this.state._svggroup = this._svg.svg(this.state._svggroup, this.state.vx, this.state.vy, this.state.vw, this.state.vh, e);
						}
					}, e.prototype._getStockObject = function(e) {
						return e >= 2147483648 && e <= 2147483665 ? u[(e - 2147483648).toString()] : e === r.Helper.GDI.StockObject.DC_BRUSH ? this.state.selected.brush : e === r.Helper.GDI.StockObject.DC_PEN ? this.state.selected.pen : null;
					}, e.prototype._storeObject = function(e, t) {
						if (!t) {
							for (t = 0; this.objects[t.toString()] != null && t <= 65535;) t++;
							if (t > 65535) return r.Helper.log("[gdi] Too many objects!"), -1;
						}
						return this.objects[t.toString()] = e, t;
					}, e.prototype._getObject = function(e) {
						var t = this.objects[e.toString()];
						return t ?? (t = this._getStockObject(e), t ?? r.Helper.log("[gdi] No object with handle " + e)), t;
					}, e.prototype._getSvgDef = function() {
						return this._svgdefs ??= this._svg.defs(), this._svgdefs;
					}, e.prototype._getSvgClipPathForRegion = function(e) {
						for (var t in this._svgClipPaths) if (this._svgClipPaths[t] === e) return t;
						var n = r.Helper._makeUniqueId("c"), i = this._svg.clipPath(this._getSvgDef(), n, "userSpaceOnUse");
						switch (e.complexity) {
							case 1:
								this._svg.rect(i, this._todevX(e.bounds.left), this._todevY(e.bounds.top), this._todevW(e.bounds.right - e.bounds.left), this._todevH(e.bounds.bottom - e.bounds.top), {
									fill: "black",
									"stroke-width": 0
								});
								break;
							case 2: for (var a = 0; a < e.scans.length; a++) for (var o = e.scans[a], s = 0; s < o.scanlines.length; s++) {
								var c = o.scanlines[s];
								this._svg.rect(i, this._todevX(c.left), this._todevY(o.top), this._todevW(c.right - c.left), this._todevH(o.bottom - o.top), {
									fill: "black",
									"stroke-width": 0
								});
							}
						}
						return this._svgClipPaths[n] = e, n;
					}, e.prototype._getSvgPatternForBrush = function(e) {
						for (var t in this._svgPatterns) if (this._svgPatterns[t] === e) return t;
						var n, i, a;
						switch (e.style) {
							case r.Helper.GDI.BrushStyle.BS_PATTERN:
								n = e.pattern.getWidth(), i = e.pattern.getHeight();
								break;
							case r.Helper.GDI.BrushStyle.BS_DIBPATTERNPT:
								n = e.dibpatternpt.getWidth(), i = e.dibpatternpt.getHeight(), a = e.dibpatternpt.base64ref();
								break;
							default: throw new r.EMFJSError("Invalid brush style");
						}
						var o = r.Helper._makeUniqueId("p"), s = this._svg.pattern(this._getSvgDef(), o, this.state.brx, this.state.bry, n, i, { patternUnits: "userSpaceOnUse" });
						return this._svg.image(s, 0, 0, n, i, a), this._svgPatterns[o] = e, o;
					}, e.prototype._selectObject = function(e) {
						switch (this.state.selected[e.type] = e, e.type) {
							case "region":
								this.state._svgclipChanged = !0;
								break;
							case "brush": this.state.brx = this.state.nextbrx, this.state.bry = this.state.nextbry;
						}
					}, e.prototype._deleteObject = function(e) {
						var t = this.objects[e.toString()];
						if (t != null) {
							for (var n = 0; n < this.statestack.length; n++) {
								var i = this.statestack[n];
								i.selected[t.type] === t && (i.selected[t.type] = this.defObjects[t.type].clone());
							}
							return delete this.objects[e.toString()], !0;
						}
						return r.Helper.log("[gdi] Cannot delete object with invalid handle " + e), !1;
					}, e.prototype._getClipRgn = function() {
						return this.state.clip == null ? this.state.selected.region == null ? this.state.clip = (0, a.CreateSimpleRegion)(this.state.wx, this.state.wy, this.state.wx + this.state.ww, this.state.wy + this.state.wh) : this.state.clip = this.state.selected.region.clone() : this.state.ownclip || (this.state.clip = this.state.clip.clone()), this.state.ownclip = !0, this.state.clip;
					}, e.prototype._todevX = function(e) {
						return Math.floor((e - this.state.wx) * (this.state.vw / this.state.ww)) + this.state.vx;
					}, e.prototype._todevY = function(e) {
						return Math.floor((e - this.state.wy) * (this.state.vh / this.state.wh)) + this.state.vy;
					}, e.prototype._todevW = function(e) {
						return Math.floor(e * (this.state.vw / this.state.ww)) + this.state.vx;
					}, e.prototype._todevH = function(e) {
						return Math.floor(e * (this.state.vh / this.state.wh)) + this.state.vy;
					}, e.prototype._tologicalX = function(e) {
						return Math.floor((e - this.state.vx) / (this.state.vw / this.state.ww)) + this.state.wx;
					}, e.prototype._tologicalY = function(e) {
						return Math.floor((e - this.state.vy) / (this.state.vh / this.state.wh)) + this.state.wy;
					}, e.prototype._tologicalW = function(e) {
						return Math.floor(e / (this.state.vw / this.state.ww)) + this.state.wx;
					}, e.prototype._tologicalH = function(e) {
						return Math.floor(e / (this.state.vh / this.state.wh)) + this.state.wy;
					}, e.prototype._applyOpts = function(e, t, n, i) {
						if (e ??= {}, t) {
							var a = this.state.selected.pen;
							if (a.style !== r.Helper.GDI.PenStyle.PS_NULL) {
								e.stroke = "#" + a.color.toHex(), e["stroke-width"] = a.width, e["stroke-miterlimit"] = this.state.miterlimit, e["stroke-linecap"] = "round";
								var o = 1;
								e["stroke-linejoin"] = "round";
								var s = e["stroke-width"] * 4, c = e["stroke-width"] * 2;
								switch (a.style) {
									case r.Helper.GDI.PenStyle.PS_DASH:
										e["stroke-dasharray"] = [s, c].toString();
										break;
									case r.Helper.GDI.PenStyle.PS_DOT:
										e["stroke-dasharray"] = [o, c].toString();
										break;
									case r.Helper.GDI.PenStyle.PS_DASHDOT:
										e["stroke-dasharray"] = [
											s,
											c,
											o,
											c
										].toString();
										break;
									case r.Helper.GDI.PenStyle.PS_DASHDOTDOT: e["stroke-dasharray"] = [
										s,
										c,
										o,
										c,
										o,
										c
									].toString();
								}
							}
						}
						if (n) {
							var l = this.state.selected.brush;
							switch (l.style) {
								case r.Helper.GDI.BrushStyle.BS_SOLID:
									e.fill = "#" + l.color.toHex();
									break;
								case r.Helper.GDI.BrushStyle.BS_PATTERN:
								case r.Helper.GDI.BrushStyle.BS_DIBPATTERNPT:
									e.fill = "url(#" + this._getSvgPatternForBrush(l) + ")";
									break;
								case r.Helper.GDI.BrushStyle.BS_NULL:
									e.fill = "none";
									break;
								default: r.Helper.log("[gdi] unsupported brush style: " + l.style), e.fill = "none";
							}
						}
						if (i) {
							var u = this.state.selected.font;
							e["font-family"] = u.facename, e["font-size"] = Math.abs(u.height), e.fill = "#" + this.state.textcolor.toHex();
						}
						return e;
					}, e;
				}();
			}),
			"./src/emfjs/Helper.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					EMFJSError: () => i,
					Helper: () => s,
					loggingEnabled: () => o
				});
				var r = (function() {
					var e = function(t, n) {
						return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
							e.__proto__ = t;
						} || function(e, t) {
							for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
						}, e(t, n);
					};
					return function(t, n) {
						if (typeof n != "function" && n !== null) throw TypeError("Class extends value " + String(n) + " is not a constructor or null");
						e(t, n);
						function r() {
							this.constructor = t;
						}
						t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
					};
				})(), i = function(e) {
					r(t, e);
					function t(t) {
						var n = this.constructor, r = e.call(this, t) || this;
						return Object.setPrototypeOf(r, n.prototype), r;
					}
					return t;
				}(Error), a = !0;
				function o(e) {
					a = e;
				}
				var s = function() {
					function e() {}
					return e.log = function(e) {
						a && console.log(e);
					}, e._makeUniqueId = function(e) {
						return "EMFJS_" + e + this._uniqueId++;
					}, e._writeUint32Val = function(e, t, n) {
						e[t++] = n & 255, e[t++] = n >>> 8 & 255, e[t++] = n >>> 16 & 255, e[t++] = n >>> 24 & 255;
					}, e._blobToBinary = function(e) {
						for (var t = "", n = e.length, r = 0; r < n; r++) t += String.fromCharCode(e[r]);
						return t;
					}, e.GDI = {
						FormatSignature: {
							ENHMETA_SIGNATURE: 1179469088,
							EPS_SIGNATURE: 1179865157
						},
						BITMAPINFOHEADER_SIZE: 40,
						BITMAPCOREHEADER_SIZE: 12,
						RecordType: {
							EMR_POLYBEZIER: 2,
							EMR_POLYGON: 3,
							EMR_POLYLINE: 4,
							EMR_POLYBEZIERTO: 5,
							EMR_POLYLINETO: 6,
							EMR_POLYPOLYLINE: 7,
							EMR_POLYPOLYGON: 8,
							EMR_SETWINDOWEXTEX: 9,
							EMR_SETWINDOWORGEX: 10,
							EMR_SETVIEWPORTEXTEX: 11,
							EMR_SETVIEWPORTORGEX: 12,
							EMR_SETBRUSHORGEX: 13,
							EMR_EOF: 14,
							EMR_SETPIXELV: 15,
							EMR_SETMAPPERFLAGS: 16,
							EMR_SETMAPMODE: 17,
							EMR_SETBKMODE: 18,
							EMR_SETPOLYFILLMODE: 19,
							EMR_SETROP2: 20,
							EMR_SETSTRETCHBLTMODE: 21,
							EMR_SETTEXTALIGN: 22,
							EMR_SETCOLORADJUSTMENT: 23,
							EMR_SETTEXTCOLOR: 24,
							EMR_SETBKCOLOR: 25,
							EMR_OFFSETCLIPRGN: 26,
							EMR_MOVETOEX: 27,
							EMR_SETMETARGN: 28,
							EMR_EXCLUDECLIPRECT: 29,
							EMR_INTERSECTCLIPRECT: 30,
							EMR_SCALEVIEWPORTEXTEX: 31,
							EMR_SCALEWINDOWEXTEX: 32,
							EMR_SAVEDC: 33,
							EMR_RESTOREDC: 34,
							EMR_SETWORLDTRANSFORM: 35,
							EMR_MODIFYWORLDTRANSFORM: 36,
							EMR_SELECTOBJECT: 37,
							EMR_CREATEPEN: 38,
							EMR_CREATEBRUSHINDIRECT: 39,
							EMR_DELETEOBJECT: 40,
							EMR_ANGLEARC: 41,
							EMR_ELLIPSE: 42,
							EMR_RECTANGLE: 43,
							EMR_ROUNDRECT: 44,
							EMR_ARC: 45,
							EMR_CHORD: 46,
							EMR_PIE: 47,
							EMR_SELECTPALETTE: 48,
							EMR_CREATEPALETTE: 49,
							EMR_SETPALETTEENTRIES: 50,
							EMR_RESIZEPALETTE: 51,
							EMR_REALIZEPALETTE: 52,
							EMR_EXTFLOODFILL: 53,
							EMR_LINETO: 54,
							EMR_ARCTO: 55,
							EMR_POLYDRAW: 56,
							EMR_SETARCDIRECTION: 57,
							EMR_SETMITERLIMIT: 58,
							EMR_BEGINPATH: 59,
							EMR_ENDPATH: 60,
							EMR_CLOSEFIGURE: 61,
							EMR_FILLPATH: 62,
							EMR_STROKEANDFILLPATH: 63,
							EMR_STROKEPATH: 64,
							EMR_FLATTENPATH: 65,
							EMR_WIDENPATH: 66,
							EMR_SELECTCLIPPATH: 67,
							EMR_ABORTPATH: 68,
							EMR_COMMENT: 70,
							EMR_FILLRGN: 71,
							EMR_FRAMERGN: 72,
							EMR_INVERTRGN: 73,
							EMR_PAINTRGN: 74,
							EMR_EXTSELECTCLIPRGN: 75,
							EMR_BITBLT: 76,
							EMR_STRETCHBLT: 77,
							EMR_MASKBLT: 78,
							EMR_PLGBLT: 79,
							EMR_SETDIBITSTODEVICE: 80,
							EMR_STRETCHDIBITS: 81,
							EMR_EXTCREATEFONTINDIRECTW: 82,
							EMR_EXTTEXTOUTA: 83,
							EMR_EXTTEXTOUTW: 84,
							EMR_POLYBEZIER16: 85,
							EMR_POLYGON16: 86,
							EMR_POLYLINE16: 87,
							EMR_POLYBEZIERTO16: 88,
							EMR_POLYLINETO16: 89,
							EMR_POLYPOLYLINE16: 90,
							EMR_POLYPOLYGON16: 91,
							EMR_POLYDRAW16: 92,
							EMR_CREATEMONOBRUSH: 93,
							EMR_CREATEDIBPATTERNBRUSHPT: 94,
							EMR_EXTCREATEPEN: 95,
							EMR_POLYTEXTOUTA: 96,
							EMR_POLYTEXTOUTW: 97,
							EMR_SETICMMODE: 98,
							EMR_CREATECOLORSPACE: 99,
							EMR_SETCOLORSPACE: 100,
							EMR_DELETECOLORSPACE: 101,
							EMR_GLSRECORD: 102,
							EMR_GLSBOUNDEDRECORD: 103,
							EMR_PIXELFORMAT: 104,
							EMR_DRAWESCAPE: 105,
							EMR_EXTESCAPE: 106,
							EMR_SMALLTEXTOUT: 108,
							EMR_FORCEUFIMAPPING: 109,
							EMR_NAMEDESCAPE: 110,
							EMR_COLORCORRECTPALETTE: 111,
							EMR_SETICMPROFILEA: 112,
							EMR_SETICMPROFILEW: 113,
							EMR_ALPHABLEND: 114,
							EMR_SETLAYOUT: 115,
							EMR_TRANSPARENTBLT: 116,
							EMR_GRADIENTFILL: 118,
							EMR_SETLINKEDUFIS: 119,
							EMR_SETTEXTJUSTIFICATION: 120,
							EMR_COLORMATCHTOTARGETW: 121,
							EMR_CREATECOLORSPACEW: 122
						},
						MetafileEscapes: {
							NEWFRAME: 1,
							ABORTDOC: 2,
							NEXTBAND: 3,
							SETCOLORTABLE: 4,
							GETCOLORTABLE: 5,
							FLUSHOUT: 6,
							DRAFTMODE: 7,
							QUERYESCSUPPORT: 8,
							SETABORTPROC: 9,
							STARTDOC: 10,
							ENDDOC: 11,
							GETPHYSPAGESIZE: 12,
							GETPRINTINGOFFSET: 13,
							GETSCALINGFACTOR: 14,
							META_ESCAPE_ENHANCED_METAFILE: 15,
							SETPENWIDTH: 16,
							SETCOPYCOUNT: 17,
							SETPAPERSOURCE: 18,
							PASSTHROUGH: 19,
							GETTECHNOLOGY: 20,
							SETLINECAP: 21,
							SETLINEJOIN: 22,
							SETMITERLIMIT: 23,
							BANDINFO: 24,
							DRAWPATTERNRECT: 25,
							GETVECTORPENSIZE: 26,
							GETVECTORBRUSHSIZE: 27,
							ENABLEDUPLEX: 28,
							GETSETPAPERBINS: 29,
							GETSETPRINTORIENT: 30,
							ENUMPAPERBINS: 31,
							SETDIBSCALING: 32,
							EPSPRINTING: 33,
							ENUMPAPERMETRICS: 34,
							GETSETPAPERMETRICS: 35,
							POSTSCRIPT_DATA: 37,
							POSTSCRIPT_IGNORE: 38,
							GETDEVICEUNITS: 42,
							GETEXTENDEDTEXTMETRICS: 256,
							GETPAIRKERNTABLE: 258,
							EXTTEXTOUT: 512,
							GETFACENAME: 513,
							DOWNLOADFACE: 514,
							METAFILE_DRIVER: 2049,
							QUERYDIBSUPPORT: 3073,
							BEGIN_PATH: 4096,
							CLIP_TO_PATH: 4097,
							END_PATH: 4098,
							OPEN_CHANNEL: 4110,
							DOWNLOADHEADER: 4111,
							CLOSE_CHANNEL: 4112,
							POSTSCRIPT_PASSTHROUGH: 4115,
							ENCAPSULATED_POSTSCRIPT: 4116,
							POSTSCRIPT_IDENTIFY: 4117,
							POSTSCRIPT_INJECTION: 4118,
							CHECKJPEGFORMAT: 4119,
							CHECKPNGFORMAT: 4120,
							GET_PS_FEATURESETTING: 4121,
							MXDC_ESCAPE: 4122,
							SPCLPASSTHROUGH2: 4568
						},
						MapMode: {
							MM_TEXT: 1,
							MM_LOMETRIC: 2,
							MM_HIMETRIC: 3,
							MM_LOENGLISH: 4,
							MM_HIENGLISH: 5,
							MM_TWIPS: 6,
							MM_ISOTROPIC: 7,
							MM_ANISOTROPIC: 8
						},
						StretchMode: {
							BLACKONWHITE: 1,
							WHITEONBLACK: 2,
							COLORONCOLOR: 3,
							HALFTONE: 4
						},
						MixMode: {
							TRANSPARENT: 1,
							OPAQUE: 2
						},
						BrushStyle: {
							BS_SOLID: 0,
							BS_NULL: 1,
							BS_HATCHED: 2,
							BS_PATTERN: 3,
							BS_INDEXED: 4,
							BS_DIBPATTERN: 5,
							BS_DIBPATTERNPT: 6,
							BS_PATTERN8X8: 7,
							BS_DIBPATTERN8X8: 8,
							BS_MONOPATTERN: 9
						},
						PenStyle: {
							PS_COSMETIC: 0,
							PS_ENDCAP_ROUND: 0,
							PS_JOIN_ROUND: 0,
							PS_SOLID: 0,
							PS_DASH: 1,
							PS_DOT: 2,
							PS_DASHDOT: 3,
							PS_DASHDOTDOT: 4,
							PS_NULL: 5,
							PS_INSIDEFRAME: 6,
							PS_USERSTYLE: 7,
							PS_ALTERNATE: 8,
							PS_ENDCAP_SQUARE: 256,
							PS_ENDCAP_FLAT: 512,
							PS_JOIN_BEVEL: 4096,
							PS_JOIN_MITER: 8192,
							PS_GEOMETRIC: 65536
						},
						PolygonFillMode: {
							ALTERNATE: 1,
							WINDING: 2
						},
						BitmapCompression: {
							BI_RGB: 0,
							BI_RLE8: 1,
							BI_RLE4: 2,
							BI_BITFIELDS: 3,
							BI_JPEG: 4,
							BI_PNG: 5
						},
						RegionMode: {
							RGN_AND: 1,
							RGN_OR: 2,
							RGN_XOR: 3,
							RGN_DIFF: 4,
							RGN_COPY: 5
						},
						StockObject: {
							WHITE_BRUSH: 2147483648,
							LTGRAY_BRUSH: 2147483649,
							GRAY_BRUSH: 2147483650,
							DKGRAY_BRUSH: 2147483651,
							BLACK_BRUSH: 2147483652,
							NULL_BRUSH: 2147483653,
							WHITE_PEN: 2147483654,
							BLACK_PEN: 2147483655,
							NULL_PEN: 2147483656,
							OEM_FIXED_FONT: 2147483658,
							ANSI_FIXED_FONT: 2147483659,
							ANSI_VAR_FONT: 2147483660,
							SYSTEM_FONT: 2147483661,
							DEVICE_DEFAULT_FONT: 2147483662,
							DEFAULT_PALETTE: 2147483663,
							SYSTEM_FIXED_FONT: 2147483664,
							DEFAULT_GUI_FONT: 2147483665,
							DC_BRUSH: 2147483666,
							DC_PEN: 2147483667
						}
					}, e._uniqueId = 0, e;
				}();
			}),
			"./src/emfjs/Primitives.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					Obj: () => c,
					PointL: () => a,
					PointS: () => i,
					RectL: () => o,
					SizeL: () => s
				});
				var r = n("./src/emfjs/Helper.ts"), i = function() {
					function e(e, t, n) {
						e == null ? (this.x = t, this.y = n) : (this.x = e.readInt16(), this.y = e.readInt16());
					}
					return e.prototype.clone = function() {
						return new e(null, this.x, this.y);
					}, e.prototype.toString = function() {
						return "{x: " + this.x + ", y: " + this.y + "}";
					}, e;
				}(), a = function() {
					function e(e, t, n) {
						e == null ? (this.x = t, this.y = n) : (this.x = e.readInt32(), this.y = e.readInt32());
					}
					return e.prototype.clone = function() {
						return new e(null, this.x, this.y);
					}, e.prototype.toString = function() {
						return "{x: " + this.x + ", y: " + this.y + "}";
					}, e;
				}(), o = function() {
					function e(e, t, n, r, i) {
						e == null ? (this.bottom = i, this.right = r, this.top = n, this.left = t) : (this.left = e.readInt32(), this.top = e.readInt32(), this.right = e.readInt32(), this.bottom = e.readInt32());
					}
					return e.prototype.clone = function() {
						return new e(null, this.left, this.top, this.right, this.bottom);
					}, e.prototype.toString = function() {
						return "{left: " + this.left + ", top: " + this.top + ", right: " + this.right + ", bottom: " + this.bottom + "}";
					}, e.prototype.empty = function() {
						return this.left >= this.right || this.top >= this.bottom;
					}, e.prototype.intersect = function(t) {
						return this.empty() || t.empty() || this.left >= t.right || this.top >= t.bottom || this.right <= t.left || this.bottom <= t.top ? null : new e(null, Math.max(this.left, t.left), Math.max(this.top, t.top), Math.min(this.right, t.right), Math.min(this.bottom, t.bottom));
					}, e;
				}(), s = function() {
					function e(e, t, n) {
						e == null ? (this.cx = t, this.cy = n) : (this.cx = e.readUint32(), this.cy = e.readUint32());
					}
					return e.prototype.clone = function() {
						return new e(null, this.cx, this.cy);
					}, e.prototype.toString = function() {
						return "{cx: " + this.cx + ", cy: " + this.cy + "}";
					}, e;
				}(), c = function() {
					function e(e) {
						this.type = e;
					}
					return e.prototype.clone = function() {
						throw new r.EMFJSError("clone not implemented");
					}, e.prototype.toString = function() {
						throw new r.EMFJSError("toString not implemented");
					}, e;
				}();
			}),
			"./src/emfjs/Region.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					CreateSimpleRegion: () => s,
					Region: () => o,
					Scan: () => c
				});
				var r = n("./src/emfjs/Helper.ts"), i = n("./src/emfjs/Primitives.ts"), a = (function() {
					var e = function(t, n) {
						return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
							e.__proto__ = t;
						} || function(e, t) {
							for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
						}, e(t, n);
					};
					return function(t, n) {
						if (typeof n != "function" && n !== null) throw TypeError("Class extends value " + String(n) + " is not a constructor or null");
						e(t, n);
						function r() {
							this.constructor = t;
						}
						t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
					};
				})(), o = function(e) {
					a(t, e);
					function t(t, n) {
						var a = e.call(this, "region") || this;
						if (t != null) {
							if (t.readUint32() !== 32) throw new r.EMFJSError("Invalid region header");
							t.skip(4);
							var o = t.readUint32(), s = t.readUint32();
							if (o * 16 !== s) throw new r.EMFJSError("Invalid region data");
							a.bounds = new i.RectL(t), a.scans = [];
							for (var l = void 0, u = 0; u < o; u++) {
								var d = new i.RectL(t);
								l || l.top !== d.top || l.bottom !== d.bottom ? (l = new c(d), a.scans.push(l)) : l.append(d);
							}
							a._updateComplexity();
						} else if (n != null) {
							if (a.bounds = n.bounds == null ? null : n.bounds.clone(), n.scans != null) {
								a.scans = [];
								for (var u = 0; u < n.scans.length; u++) a.scans.push(n.scans[u].clone());
							} else a.scans = null;
							a.complexity = n.complexity;
						} else a.bounds = null, a.scans = null, a.complexity = 0;
						return a;
					}
					return t.prototype.clone = function() {
						return new t(null, this);
					}, t.prototype.toString = function() {
						return "{complexity: " + [
							"null",
							"simple",
							"complex"
						][this.complexity] + " bounds: " + (this.bounds == null ? "[none]" : this.bounds.toString()) + " #scans: " + (this.scans == null ? "[none]" : this.scans.length) + "}";
					}, t.prototype._updateComplexity = function() {
						if (this.bounds == null) this.complexity = 0, this.scans = null;
						else if (this.bounds.empty()) this.complexity = 0, this.scans = null, this.bounds = null;
						else if (this.scans == null) this.complexity = 1;
						else if (this.complexity = 2, this.scans.length === 1) {
							var e = this.scans[0];
							if (e.top === this.bounds.top && e.bottom === this.bounds.bottom && e.scanlines.length === 1) {
								var t = e.scanlines[0];
								t.left === this.bounds.left && t.right === this.bounds.right && (this.scans = null, this.complexity = 1);
							}
						}
					}, t.prototype.subtract = function(e) {
						if (r.Helper.log("[emf] Region " + this.toString() + " subtract " + e.toString()), this.bounds != null && this.bounds.intersect(e) != null) {
							this.scans ?? (this.scans = [], this.scans.push(new c(new i.RectL(null, this.bounds.left, this.bounds.top, this.bounds.right, this.bounds.bottom))), this.complexity = 2);
							for (var t = 0; t < this.scans.length;) {
								var n = this.scans[t];
								if (n.bottom >= e.top) {
									var a = n.clone();
									n.bottom = e.top - 1, a.top = e.top, n.top >= n.bottom ? this.scans[t] = a : (r.Helper.log("[emf] Region split top scan " + t + " for substraction"), this.scans.splice(++t, 0, a));
									break;
								}
								t++;
							}
							for (var o = t; t < this.scans.length;) {
								var n = this.scans[t];
								if (n.top > e.bottom) break;
								if (n.bottom > e.bottom) {
									var a = n.clone();
									n.bottom = e.bottom, a.top = e.bottom + 1, n.top >= n.bottom ? this.scans[t] = a : (r.Helper.log("[emf] Region split bottom scan " + t + " for substraction"), this.scans.splice(++t, 0, a));
									break;
								}
								t++;
							}
							if (o < this.scans.length) {
								var s = t;
								for (t = o; t < s;) {
									var n = this.scans[t];
									if (!n.subtract(e.left, e.right)) {
										r.Helper.log("[emf] Region remove now empty scan " + t + " due to subtraction"), this.scans.splice(t, 1), s--;
										continue;
									}
									t++;
								}
							}
							if (this.scans != null) {
								for (var l = void 0, u, d = void 0, f = void 0, p = this.scans.length, m = 0; m < p; m++) {
									var n = this.scans[m];
									m === 0 && (u = n.top), m === p - 1 && (f = n.bottom);
									var h = n.scanlines.length;
									if (h > 0) {
										var g = n.scanlines[0];
										(l == null || g.left < l) && (l = g.left), g = n.scanlines[h - 1], (d == null || g.right > d) && (d = g.right);
									}
								}
								l != null && u != null && d != null && f != null ? (this.bounds = new i.RectL(null, l, u, d, f), this._updateComplexity()) : (this.bounds = null, this.scans = null, this.complexity = 0);
							} else this._updateComplexity();
						}
						r.Helper.log("[emf] Region subtraction -> " + this.toString());
					}, t.prototype.intersect = function(e) {
						if (r.Helper.log("[emf] Region " + this.toString() + " intersect with " + e.toString()), this.bounds != null) {
							if (this.bounds = this.bounds.intersect(e), this.bounds != null) {
								if (this.scans != null) {
									for (var t = 0; t < this.scans.length;) {
										var n = this.scans[t];
										if (n.bottom < this.bounds.top) t++;
										else break;
									}
									for (t > 0 && (r.Helper.log("[emf] Region remove " + t + " scans from top"), this.scans.splice(0, t), this.scans.length > 0 && (this.scans[0].top = this.bounds.top)), t = 0; t < this.scans.length;) {
										var n = this.scans[t];
										if (n.top > this.bounds.bottom) {
											r.Helper.log("[emf] Region remove " + (this.scans.length - t) + " scans from bottom"), this.scans.splice(t, this.scans.length - t);
											break;
										}
										if (!n.intersect(this.bounds.left, this.bounds.right)) {
											r.Helper.log("[emf] Region remove now empty scan " + t + " due to intersection"), this.scans.splice(t, 1);
											continue;
										}
										t++;
									}
									this.scans.length > 0 && (this.scans[this.scans.length - 1].bottom = this.bounds.bottom), this._updateComplexity();
								}
							} else this.scans = null, this.complexity = 0;
						}
						r.Helper.log("[emf] Region intersection -> " + this.toString());
					}, t.prototype.offset = function(e, t) {
						if (this.bounds != null && (this.bounds.left += e, this.bounds.top += t, this.bounds.right += e, this.bounds.bottom += t), this.scans != null) for (var n = this.scans.length, r = 0; r < n; r++) {
							var i = this.scans[r];
							i.top += t, i.bottom += t;
							for (var a = i.scanlines.length, o = 0; o < a; o++) {
								var s = i.scanlines[o];
								s.left += e, s.right += e;
							}
						}
					}, t;
				}(i.Obj);
				function s(e, t, n, r) {
					var a = new o(null, null);
					return a.bounds = new i.RectL(null, e, t, n, r), a._updateComplexity(), a;
				}
				var c = function() {
					function e(e, t) {
						if (e != null) this.top = e.top, this.bottom = e.bottom, this.scanlines = [{
							left: e.left,
							right: e.right
						}];
						else if (t != null) {
							this.top = t.top, this.bottom = t.bottom, this.scanlines = [];
							for (var n = 0; n < t.scanlines.length; n++) {
								var r = t.scanlines[n];
								this.scanlines.push({
									left: r.left,
									right: r.right
								});
							}
						}
					}
					return e.prototype.clone = function() {
						return new e(null, this);
					}, e.prototype.append = function(e) {
						this.scanlines.push({
							left: e.left,
							right: e.right
						});
					}, e.prototype.subtract = function(e, t) {
						for (var n = 0; n < this.scanlines.length;) {
							var r = this.scanlines[n];
							if (r.left <= e) {
								if (r.right >= e && (r.right = e - 1, r.left >= r.right)) {
									this.scanlines.splice(n, 1);
									continue;
								}
								n++;
							} else break;
						}
						for (var i = n, a = 0; n < this.scanlines.length;) {
							var r = this.scanlines[n];
							if (r.right > t) {
								r.left = t, a = n - i, r.left >= r.right && a++;
								break;
							}
							n++;
						}
						return a > 0 && i < this.scanlines.length && this.scanlines.splice(i, a), this.scanlines.length > 0;
					}, e.prototype.intersect = function(e, t) {
						for (var n = 0; n < this.scanlines.length; n++) {
							var r = this.scanlines[n];
							if (r.left >= e || r.right >= e) {
								n > 0 && this.scanlines.splice(0, n);
								break;
							}
						}
						if (this.scanlines.length > 0) {
							var r = this.scanlines[0];
							r.left < e && (r.left = e);
							for (var n = 0; n < this.scanlines.length; n++) if (r = this.scanlines[n], r.left > t) {
								this.scanlines.splice(n, this.scanlines.length - n);
								break;
							}
							this.scanlines.length > 0 && (r = this.scanlines[this.scanlines.length - 1], r.right > t && (r.right = t));
						}
						return this.scanlines.length > 0;
					}, e;
				}();
			}),
			"./src/emfjs/Renderer.ts": ((e, t, n) => {
				n.r(t), n.d(t, { Renderer: () => c });
				var r = n("./src/util/index.ts"), i = n("./src/emfjs/Blob.ts"), a = n("./src/emfjs/EMFRecords.ts"), o = n("./src/emfjs/GDIContext.ts"), s = n("./src/emfjs/Helper.ts"), c = function() {
					function e(e) {
						this.parse(e), s.Helper.log("EMFJS.Renderer instantiated");
					}
					return e.prototype.render = function(e) {
						var t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
						return this._render(new r.SVG(t), e.mapMode, e.wExt, e.hExt, e.xExt, e.yExt), t.setAttribute("viewBox", [
							0,
							0,
							e.xExt,
							e.yExt
						].join(" ")), t.setAttribute("preserveAspectRatio", "none"), t.setAttribute("width", e.width), t.setAttribute("height", e.height), t;
					}, e.prototype.parse = function(e) {
						this._img = null;
						var t = new i.Blob(e);
						if (t.readUint32() !== 1) throw new s.EMFJSError("Not an EMF file");
						var n = t.readUint32();
						if (n % 4 != 0) throw new s.EMFJSError("Not an EMF file");
						if (this._img = new l(t, n), this._img == null) throw new s.EMFJSError("Format not recognized");
					}, e.prototype._render = function(e, t, n, r, i, a) {
						var c = new o.GDIContext(e);
						c.setWindowExtEx(n, r), c.setViewportExtEx(i, a), c.setMapMode(t), s.Helper.log("[EMF] BEGIN RENDERING --->"), this._img.render(c), s.Helper.log("[EMF] <--- DONE RENDERING");
					}, e;
				}(), l = function() {
					function e(e, t) {
						this._hdrsize = t, this._records = new a.EMFRecords(e, this._hdrsize);
					}
					return e.prototype.render = function(e) {
						this._records.play(e);
					}, e;
				}();
			}),
			"./src/emfjs/Style.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					Brush: () => l,
					ColorRef: () => s,
					Font: () => c,
					Pen: () => u
				});
				var r = n("./src/emfjs/Bitmap.ts"), i = n("./src/emfjs/Helper.ts"), a = n("./src/emfjs/Primitives.ts"), o = (function() {
					var e = function(t, n) {
						return e = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, t) {
							e.__proto__ = t;
						} || function(e, t) {
							for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
						}, e(t, n);
					};
					return function(t, n) {
						if (typeof n != "function" && n !== null) throw TypeError("Class extends value " + String(n) + " is not a constructor or null");
						e(t, n);
						function r() {
							this.constructor = t;
						}
						t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
					};
				})(), s = function() {
					function e(e, t, n, r) {
						e == null ? (this.r = t, this.g = n, this.b = r) : (this.r = e.readUint8(), this.g = e.readUint8(), this.b = e.readUint8(), e.skip(1));
					}
					return e.prototype.clone = function() {
						return new e(null, this.r, this.g, this.b);
					}, e.prototype.toHex = function() {
						return (16777216 + (this.r << 16 | this.g << 8 | this.b)).toString(16).slice(1);
					}, e.prototype.toString = function() {
						return "{r: " + this.r + ", g: " + this.g + ", b: " + this.b + "}";
					}, e;
				}(), c = function(e) {
					o(t, e);
					function t(t, n) {
						var r = e.call(this, "font") || this;
						if (t != null) {
							r.height = t.readInt32(), r.width = t.readInt32(), r.escapement = t.readInt32(), r.orientation = t.readInt32(), r.weight = t.readInt32(), r.italic = t.readUint8(), r.underline = t.readUint8(), r.strikeout = t.readUint8(), r.charset = t.readUint8(), r.outprecision = t.readUint8(), r.clipprecision = t.readUint8(), r.quality = t.readUint8();
							var i = t.readUint8();
							r.pitch = i & 15, r.family = i >> 6 & 3;
							var a = n, o = t.pos;
							r.facename = t.readFixedSizeUnicodeString(Math.min(a - (t.pos - o), 32));
						} else n == null ? (r.height = -80, r.width = 0, r.escapement = 0, r.orientation = 0, r.weight = 400, r.italic = 0, r.underline = 0, r.strikeout = 0, r.charset = 0, r.outprecision = 0, r.clipprecision = 0, r.quality = 0, r.pitch = 0, r.family = 0, r.facename = "Helvetica") : (n = n, r.height = n.height, r.width = n.width, r.escapement = n.escapement, r.orientation = n.orientation, r.weight = n.weight, r.italic = n.italic, r.underline = n.underline, r.strikeout = n.strikeout, r.charset = n.charset, r.outprecision = n.outprecision, r.clipprecision = n.clipprecision, r.quality = n.quality, r.pitch = n.pitch, r.family = n.family, r.facename = n.facename);
						return r;
					}
					return t.prototype.clone = function() {
						return new t(null, this);
					}, t.prototype.toString = function() {
						return JSON.stringify(this);
					}, t;
				}(a.Obj), l = function(e) {
					o(t, e);
					function t(t, n) {
						var a = e.call(this, "brush") || this;
						if (t != null) {
							var o = t.pos;
							switch (a.style = t.readUint32(), a.style) {
								case i.Helper.GDI.BrushStyle.BS_SOLID:
									a.color = new s(t);
									break;
								case i.Helper.GDI.BrushStyle.BS_PATTERN:
									a.pattern = new r.DIBitmap(t);
									break;
								case i.Helper.GDI.BrushStyle.BS_DIBPATTERNPT:
									a.dibpatternpt = new r.DIBitmap(t);
									break;
								case i.Helper.GDI.BrushStyle.BS_HATCHED: a.color = new s(t), a.hatchstyle = t.readUint32();
							}
							t.seek(o + 12);
						} else switch (a.style = n.style, a.style) {
							case i.Helper.GDI.BrushStyle.BS_SOLID:
								a.color = n.color.clone();
								break;
							case i.Helper.GDI.BrushStyle.BS_PATTERN:
								a.pattern = n.pattern;
								break;
							case i.Helper.GDI.BrushStyle.BS_DIBPATTERNPT:
								a.dibpatternpt = n.dibpatternpt;
								break;
							case i.Helper.GDI.BrushStyle.BS_HATCHED: a.color = n.color.clone(), a.hatchstyle = n.hatchstyle;
						}
						return a;
					}
					return t.prototype.clone = function() {
						return new t(null, this);
					}, t.prototype.toString = function() {
						var e = "{style: " + this.style;
						switch (this.style) {
							case i.Helper.GDI.BrushStyle.BS_SOLID:
								e += ", color: " + this.color.toString();
								break;
							case i.Helper.GDI.BrushStyle.BS_HATCHED: e += ", color: " + this.color.toString() + ", hatchstyle: " + this.hatchstyle;
						}
						return e + "}";
					}, t;
				}(a.Obj), u = function(e) {
					o(t, e);
					function t(t, n, r, i, o) {
						var c = e.call(this, "pen") || this;
						return t == null ? (c.style = n, c.width = r, i != null && (c.color = i), o != null && (c.brush = o)) : n == null ? (c.style = t.readUint32() & 255, c.width = new a.PointL(t).x, c.color = new s(t)) : (c.style = t.readUint32() & 255, c.width = t.readUint32(), c.brush = new l(t), c.color = c.brush.color == null ? new s(null, 0, 0, 0) : c.brush.color.clone()), c;
					}
					return t.prototype.clone = function() {
						return new t(null, this.style, this.width, this.color == null ? null : this.color.clone(), this.brush == null ? null : this.brush.clone());
					}, t.prototype.toString = function() {
						return "{style: " + this.style + ", width: " + this.width + ", color: " + (this.color == null ? "none" : this.color.toString()) + "}";
					}, t;
				}(a.Obj);
			}),
			"./src/util/SVG.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					SVG: () => a,
					SVGFilters: () => r,
					SVGPathBuilder: () => i
				});
				var r = function() {
					function e() {}
					return e.prototype.flood = function(e, t, n, r, i) {
						var a = document.createElementNS("http://www.w3.org/2000/svg", "feFlood");
						t && a.setAttribute("id", t), a.setAttribute("flood-color", n), a.setAttribute("flood-opacity", r.toString()), e.appendChild(a);
					}, e.prototype.composite = function(e, t, n, r, i, a, o, s, c) {
						var l = document.createElementNS("http://www.w3.org/2000/svg", "feComposite");
						t && l.setAttribute("id", t), l.setAttribute("in", n), l.setAttribute("in2", r), e.appendChild(l);
					}, e;
				}(), i = function() {
					function e() {
						this._path = "";
					}
					return e.prototype.move = function(e, t) {
						this._path += ` M ${e} ${t}`;
					}, e.prototype.path = function() {
						return this._path.substr(1);
					}, e.prototype.line = function(e) {
						var t = this;
						e.forEach(function(e) {
							t._path += ` L ${e[0]} ${e[1]}`;
						});
					}, e.prototype.curveC = function(e, t, n, r, i, a) {
						this._path += ` C ${e} ${t}, ${n} ${r}, ${i} ${a}`;
					}, e.prototype.close = function() {
						this._path += " Z";
					}, e;
				}(), a = function() {
					function e(e) {
						this.filters = new r(), this._defs = void 0, this._svg = e;
					}
					return e.prototype.svg = function(e, t, n, r, i, a) {
						var o = document.createElementNS("http://www.w3.org/2000/svg", "svg");
						return o.setAttribute("x", t.toString()), o.setAttribute("y", n.toString()), o.setAttribute("width", r.toString()), o.setAttribute("height", i.toString()), this._appendSettings(a, o), e == null ? this._svg.appendChild(o) : e.appendChild(o), o;
					}, e.prototype.image = function(e, t, n, r, i, a, o) {
						var s = document.createElementNS("http://www.w3.org/2000/svg", "image");
						return s.setAttribute("x", t.toString()), s.setAttribute("y", n.toString()), s.setAttribute("width", r.toString()), s.setAttribute("height", i.toString()), s.setAttributeNS("http://www.w3.org/1999/xlink", "href", a), this._appendSettings(o, s), e.appendChild(s), s;
					}, e.prototype.rect = function(e, t, n, r, i, a, o, s) {
						var c = document.createElementNS("http://www.w3.org/2000/svg", "rect");
						return c.setAttribute("x", t.toString()), c.setAttribute("y", n.toString()), c.setAttribute("width", r.toString()), c.setAttribute("height", i.toString()), a !== void 0 && (a instanceof Number ? c.setAttribute("rx", a.toString()) : a instanceof Object && this._appendSettings(a, c)), o !== void 0 && c.setAttribute("ry", o.toString()), this._appendSettings(s, c), e.appendChild(c), c;
					}, e.prototype.line = function(e, t, n, r, i, a) {
						var o = document.createElementNS("http://www.w3.org/2000/svg", "line");
						return o.setAttribute("x1", t.toString()), o.setAttribute("y1", n.toString()), o.setAttribute("x2", r.toString()), o.setAttribute("y2", i.toString()), this._appendSettings(a, o), e.appendChild(o), o;
					}, e.prototype.polygon = function(e, t, n) {
						var r = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
						return r.setAttribute("points", t.map(function(e) {
							return e.join(",");
						}).join(" ")), this._appendSettings(n, r), e.appendChild(r), r;
					}, e.prototype.polyline = function(e, t, n) {
						var r = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
						return r.setAttribute("points", t.map(function(e) {
							return e.join(",");
						}).join(" ")), this._appendSettings(n, r), e.appendChild(r), r;
					}, e.prototype.ellipse = function(e, t, n, r, i, a) {
						var o = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
						return o.setAttribute("cx", t.toString()), o.setAttribute("cy", n.toString()), o.setAttribute("rx", r.toString()), o.setAttribute("ry", i.toString()), this._appendSettings(a, o), e.appendChild(o), o;
					}, e.prototype.path = function(e, t, n) {
						var r = document.createElementNS("http://www.w3.org/2000/svg", "path");
						return r.setAttribute("d", t.path()), this._appendSettings(n, r), e.appendChild(r), r;
					}, e.prototype.text = function(e, t, n, r, i) {
						var a = document.createElementNS("http://www.w3.org/2000/svg", "text");
						a.setAttribute("x", t.toString()), a.setAttribute("y", n.toString()), this._appendSettings(i, a);
						var o = document.createTextNode(r);
						return a.appendChild(o), e.appendChild(a), a;
					}, e.prototype.filter = function(e, t, n, r, i, a, o) {
						var s = document.createElementNS("http://www.w3.org/2000/svg", "filter");
						return s.setAttribute("x", n.toString()), s.setAttribute("y", r.toString()), s.setAttribute("width", i.toString()), s.setAttribute("height", a.toString()), this._appendSettings(o, s), e.appendChild(s), s;
					}, e.prototype.pattern = function(e, t, n, r, i, a, o) {
						var s = document.createElementNS("http://www.w3.org/2000/svg", "pattern");
						return t && s.setAttribute("id", t), s.setAttribute("x", n.toString()), s.setAttribute("y", r.toString()), s.setAttribute("width", i.toString()), s.setAttribute("height", a.toString()), this._appendSettings(o, s), e.appendChild(s), s;
					}, e.prototype.defs = function() {
						if (this._defs === void 0) {
							var e = document.createElementNS("http://www.w3.org/2000/svg", "defs");
							this._svg.appendChild(e), this._defs = e;
						}
						return this._defs;
					}, e.prototype.clipPath = function(e, t, n, r) {
						var i = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
						return t && i.setAttribute("id", t), n === void 0 && (n = "userSpaceOnUse"), i.setAttribute("clipPathUnits", n), this._appendSettings(r, i), e.appendChild(i), i;
					}, e.prototype.createPath = function() {
						return new i();
					}, e.prototype._appendSettings = function(e, t) {
						e !== void 0 && Object.keys(e).forEach(function(n) {
							t.setAttribute(n, e[n]);
						});
					}, e;
				}();
			}),
			"./src/util/index.ts": ((e, t, n) => {
				n.r(t), n.d(t, { SVG: () => r.SVG });
				var r = n("./src/util/SVG.ts");
			})
		}, t = {};
		function n(r) {
			var i = t[r];
			if (i !== void 0) return i.exports;
			var a = t[r] = { exports: {} };
			return e[r](a, a.exports, n), a.exports;
		}
		n.d = (e, t) => {
			for (var r in t) n.o(t, r) && !n.o(e, r) && Object.defineProperty(e, r, {
				enumerable: !0,
				get: t[r]
			});
		}, n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), n.r = (e) => {
			typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e, "__esModule", { value: !0 });
		};
		var r = {};
		return (() => {
			n.r(r), n.d(r, {
				Error: () => t.EMFJSError,
				Renderer: () => e.Renderer,
				loggingEnabled: () => t.loggingEnabled
			});
			var e = n("./src/emfjs/Renderer.ts"), t = n("./src/emfjs/Helper.ts");
		})(), r;
	})());
}));
//#endregion
export default t();
