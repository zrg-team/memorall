import { t as e } from "./rolldown-runtime-B0aSnxlc.js";
//#region node_modules/rtf.js/dist/WMFJS.bundle.js
var t = /* @__PURE__ */ e(((e, t) => {
	(function(n, r) {
		typeof e == "object" && typeof t == "object" ? t.exports = r() : typeof define == "function" && define.amd ? define([], r) : typeof e == "object" ? e.WMFJS = r() : n.WMFJS = r();
	})(e, () => (() => {
		var e = {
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
			}),
			"./src/wmfjs/Bitmap.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					Bitmap16: () => l,
					BitmapInfo: () => s,
					DIBitmap: () => c,
					PatternBitmap16: () => u
				});
				var r = n("./src/wmfjs/Helper.ts"), i = (function() {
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
				})(), a = function() {
					function e(e, t) {
						t && e.skip(4), this.width = e.readUint16(), this.height = e.readUint16(), this.planes = e.readUint16(), this.bitcount = e.readUint16();
					}
					return e.prototype.colors = function() {
						return this.bitcount <= 8 ? 1 << this.bitcount : 0;
					}, e;
				}(), o = function() {
					function e(e, t) {
						t && e.skip(4), this.width = e.readInt32(), this.height = e.readInt32(), this.planes = e.readUint16(), this.bitcount = e.readUint16(), this.compression = e.readUint32(), this.sizeimage = e.readUint32(), this.xpelspermeter = e.readInt32(), this.ypelspermeter = e.readInt32(), this.clrused = e.readUint32(), this.clrimportant = e.readUint32();
					}
					return e.prototype.colors = function() {
						return this.clrused === 0 ? this.bitcount > 8 ? 0 : 1 << this.bitcount : this.clrused < 256 ? this.clrused : 256;
					}, e;
				}(), s = function() {
					function e(e, t) {
						this._reader = e, this._offset = e.pos, this._usergb = t;
						var n = e.readUint32();
						if (this._infosize = n, n === r.Helper.GDI.BITMAPCOREHEADER_SIZE) this._header = new a(e, !1), this._infosize += this._header.colors() * (t ? 3 : 2);
						else {
							this._header = new o(e, !1);
							var i = this._header.compression === r.Helper.GDI.BitmapCompression.BI_BITFIELDS ? 3 : 0;
							n <= r.Helper.GDI.BITMAPINFOHEADER_SIZE + i * 4 && (this._infosize = r.Helper.GDI.BITMAPINFOHEADER_SIZE + i * 4), this._infosize += this._header.colors() * (t ? 4 : 2);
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
				}(), c = function() {
					function e(e, t) {
						this._reader = e, this._offset = e.pos, this._size = t, this._info = new s(e, !0);
					}
					return e.prototype.getWidth = function() {
						return this._info.getWidth();
					}, e.prototype.getHeight = function() {
						return this._info.getHeight();
					}, e.prototype.base64ref = function() {
						var e = this._reader.pos;
						this._reader.seek(this._offset);
						var t = "image/bmp", n = this._info.header(), i;
						if (n instanceof o && n.compression != null) switch (n.compression) {
							case r.Helper.GDI.BitmapCompression.BI_JPEG:
								t = "data:image/jpeg";
								break;
							case r.Helper.GDI.BitmapCompression.BI_PNG:
								t = "data:image/png";
								break;
							default: i = this.makeBitmapFileHeader();
						}
						else i = this.makeBitmapFileHeader();
						i == null ? i = this._reader.readBinary(this._size) : i += this._reader.readBinary(this._size);
						var a = "data:" + t + ";base64," + btoa(i);
						return this._reader.seek(e), a;
					}, e.prototype.makeBitmapFileHeader = function() {
						var e = new Uint8Array(/* @__PURE__ */ new ArrayBuffer(14));
						return e[0] = 66, e[1] = 77, r.Helper._writeUint32Val(e, 2, this._size + 14), r.Helper._writeUint32Val(e, 10, this._info.infosize() + 14), r.Helper._blobToBinary(e);
					}, e;
				}(), l = function() {
					function e(e, t) {
						if (e != null) {
							if (t = t, this._reader = e, this._offset = e.pos, this._size = t, this.type = e.readInt16(), this.width = e.readInt16(), this.height = e.readInt16(), this.widthBytes = e.readInt16(), this.planes = e.readUint8(), this.bitsPixel = e.readUint8(), this.bitsOffset = e.pos, this.bitsSize = (this.width * this.bitsPixel + 15 >> 4 << 1) * this.height, this.bitsSize > t - 10) throw new r.WMFJSError("Bitmap should have " + this.bitsSize + " bytes, but has " + (t - 10));
						} else {
							var n = t;
							this._reader = n._reader, this._offset = n._offset, this._size = n._size, this.type = n.type, this.width = n.width, this.height = n.height, this.widthBytes = n.widthBytes, this.planes = n.planes, this.bitsPixel = n.bitsPixel, this.bitsOffset = n.bitsOffset, this.bitsSize = n.bitsSize;
						}
					}
					return e.prototype.getWidth = function() {
						return this.width;
					}, e.prototype.getHeight = function() {
						return this.height;
					}, e.prototype.clone = function() {
						return new e(null, this);
					}, e;
				}(), u = function(e) {
					i(t, e);
					function t(t, n) {
						var r = e.call(this, t, n) || this;
						return t != null && (r.bitsOffset += 22), r;
					}
					return t.prototype.clone = function() {
						return new t(null, this);
					}, t;
				}(l);
			}),
			"./src/wmfjs/Blob.ts": ((e, t, n) => {
				n.r(t), n.d(t, { Blob: () => i });
				var r = n("./src/wmfjs/Helper.ts"), i = function() {
					function e(t, n) {
						t instanceof e ? (this.blob = t.blob, this.data = t.data, this.pos = n || t.pos) : (this.blob = t, this.data = new Uint8Array(t), this.pos = n || 0);
					}
					return e.prototype.eof = function() {
						return this.pos >= this.data.length;
					}, e.prototype.seek = function(e) {
						if (e < 0 || e > this.data.length) throw new r.WMFJSError("Invalid seek position");
						this.pos = e;
					}, e.prototype.skip = function(e) {
						var t = this.pos + e;
						if (t > this.data.length) throw new r.WMFJSError("Unexpected end of file");
						this.pos = t;
					}, e.prototype.readBinary = function(e) {
						if (this.pos + e > this.data.length) throw new r.WMFJSError("Unexpected end of file");
						for (var t = ""; e-- > 0;) t += String.fromCharCode(this.data[this.pos++]);
						return t;
					}, e.prototype.readInt8 = function() {
						if (this.pos + 1 > this.data.length) throw new r.WMFJSError("Unexpected end of file");
						return this.data[this.pos++];
					}, e.prototype.readUint8 = function() {
						return this.readInt8() >>> 0;
					}, e.prototype.readInt32 = function() {
						if (this.pos + 4 > this.data.length) throw new r.WMFJSError("Unexpected end of file");
						var e = this.data[this.pos++];
						return e |= this.data[this.pos++] << 8, e |= this.data[this.pos++] << 16, e |= this.data[this.pos++] << 24, e;
					}, e.prototype.readUint32 = function() {
						return this.readInt32() >>> 0;
					}, e.prototype.readUint16 = function() {
						if (this.pos + 2 > this.data.length) throw new r.WMFJSError("Unexpected end of file");
						var e = this.data[this.pos++];
						return e |= this.data[this.pos++] << 8, e;
					}, e.prototype.readInt16 = function() {
						var e = this.readUint16();
						return e > 32767 && (e -= 65536), e;
					}, e.prototype.readString = function(e) {
						if (this.pos + e > this.data.length) throw new r.WMFJSError("Unexpected end of file");
						for (var t = "", n = 0; n < e; n++) t += String.fromCharCode(this.data[this.pos++] >>> 0);
						return t;
					}, e.prototype.readNullTermString = function(e) {
						var t = "";
						if (e > 0) {
							e--;
							for (var n = 0; n < e; n++) {
								if (this.pos + n + 1 > this.data.length) throw new r.WMFJSError("Unexpected end of file");
								var i = this.data[this.pos + n] >>> 0;
								if (i === 0) break;
								t += String.fromCharCode(i);
							}
						}
						return t;
					}, e;
				}();
			}),
			"./src/wmfjs/GDIContext.ts": ((e, t, n) => {
				n.r(t), n.d(t, { GDIContext: () => c });
				var r = n("./src/wmfjs/Helper.ts"), i = n("./src/wmfjs/Primitives.ts"), a = n("./src/wmfjs/Region.ts"), o = n("./src/wmfjs/Style.ts"), s = function() {
					function e(e, t) {
						if (e != null) for (var n in this._svggroup = e._svggroup, this._svgclipChanged = e._svgclipChanged, this._svgtextbkfilter = e._svgtextbkfilter, this.mapmode = e.mapmode, this.stretchmode = e.stretchmode, this.textalign = e.textalign, this.bkmode = e.bkmode, this.textcolor = e.textcolor.clone(), this.bkcolor = e.bkcolor.clone(), this.polyfillmode = e.polyfillmode, this.wx = e.wx, this.wy = e.wy, this.ww = e.ww, this.wh = e.wh, this.vx = e.vx, this.vy = e.vy, this.vw = e.vw, this.vh = e.vh, this.x = e.x, this.y = e.y, this.clip = e.clip, this.ownclip = !1, this.selected = {}, e.selected) this.selected[n] = e.selected[n];
						else for (var n in this._svggroup = null, this._svgclipChanged = !1, this._svgtextbkfilter = null, this.mapmode = r.Helper.GDI.MapMode.MM_ANISOTROPIC, this.stretchmode = r.Helper.GDI.StretchMode.COLORONCOLOR, this.textalign = 0, this.bkmode = r.Helper.GDI.MixMode.OPAQUE, this.textcolor = new o.ColorRef(null, 0, 0, 0), this.bkcolor = new o.ColorRef(null, 255, 255, 255), this.polyfillmode = r.Helper.GDI.PolyFillMode.ALTERNATE, this.wx = 0, this.wy = 0, this.ww = 0, this.wh = 0, this.vx = 0, this.vy = 0, this.vw = 0, this.vh = 0, this.x = 0, this.y = 0, this.clip = null, this.ownclip = !1, this.selected = {}, t) {
							var i = t[n];
							this.selected[n] = i == null ? null : i.clone();
						}
					}
					return e;
				}(), c = function() {
					function e(e) {
						this._svg = e, this._svgdefs = null, this._svgPatterns = {}, this._svgClipPaths = {}, this.defObjects = {
							brush: new o.Brush(null, null),
							pen: new o.Pen(null, r.Helper.GDI.PenStyle.PS_SOLID, new i.PointS(null, 1, 1), new o.ColorRef(null, 0, 0, 0), 0, 0),
							font: new o.Font(null, null),
							palette: null,
							region: null
						}, this.state = new s(null, this.defObjects), this.statestack = [this.state], this.objects = {};
					}
					return e.prototype.setMapMode = function(e) {
						r.Helper.log("[gdi] setMapMode: mode=" + e), this.state.mapmode = e, this.state._svggroup = null;
					}, e.prototype.setWindowOrg = function(e, t) {
						r.Helper.log("[gdi] setWindowOrg: x=" + e + " y=" + t), this.state.wx = e, this.state.wy = t, this.state._svggroup = null;
					}, e.prototype.setWindowExt = function(e, t) {
						r.Helper.log("[gdi] setWindowExt: x=" + e + " y=" + t), this.state.ww = e, this.state.wh = t, this.state._svggroup = null;
					}, e.prototype.offsetWindowOrg = function(e, t) {
						r.Helper.log("[gdi] offsetWindowOrg: offX=" + e + " offY=" + t), this.state.wx += e, this.state.wy += t, this.state._svggroup = null;
					}, e.prototype.setViewportOrg = function(e, t) {
						r.Helper.log("[gdi] setViewportOrg: x=" + e + " y=" + t), this.state.vx = e, this.state.vy = t, this.state._svggroup = null;
					}, e.prototype.setViewportExt = function(e, t) {
						r.Helper.log("[gdi] setViewportExt: x=" + e + " y=" + t), this.state.vw = e, this.state.vh = t, this.state._svggroup = null;
					}, e.prototype.offsetViewportOrg = function(e, t) {
						r.Helper.log("[gdi] offsetViewportOrg: offX=" + e + " offY=" + t), this.state.vx += e, this.state.vy += t, this.state._svggroup = null;
					}, e.prototype.saveDC = function() {
						r.Helper.log("[gdi] saveDC");
						var e = this.state;
						this.state = new s(this.state), this.statestack.push(e), this.state._svggroup = null;
					}, e.prototype.restoreDC = function(e) {
						if (r.Helper.log("[gdi] restoreDC: saved=" + e), this.statestack.length > 1) {
							if (e === -1) this.state = this.statestack.pop();
							else if (e < -1) throw new r.WMFJSError("restoreDC: relative restore not implemented");
							else if (e > 1) throw new r.WMFJSError("restoreDC: absolute restore not implemented");
						} else throw new r.WMFJSError("No saved contexts");
						this.state._svggroup = null;
					}, e.prototype.escape = function(e, t, n, i) {
						r.Helper.log("[gdi] escape: func=" + e + " offset=" + n + " count=" + i);
					}, e.prototype.setStretchBltMode = function(e) {
						r.Helper.log("[gdi] setStretchBltMode: stretchMode=" + e);
					}, e.prototype.stretchDib = function(e, t, n, i, a, o, s, c, l, u, d) {
						r.Helper.log("[gdi] stretchDib: srcX=" + e + " srcY=" + t + " srcW=" + n + " srcH=" + i + " dstX=" + a + " dstY=" + o + " dstW=" + s + " dstH=" + c + " rasterOp=0x" + l.toString(16)), e = this._todevX(e), t = this._todevY(t), n = this._todevW(n), i = this._todevH(i), a = this._todevX(a), o = this._todevY(o), s = this._todevW(s), c = this._todevH(c), r.Helper.log("[gdi] stretchDib: TRANSLATED: srcX=" + e + " srcY=" + t + " srcW=" + n + " srcH=" + i + " dstX=" + a + " dstY=" + o + " dstW=" + s + " dstH=" + c + " rasterOp=0x" + l.toString(16) + " colorUsage=0x" + u.toString(16)), this._pushGroup(), this._svg.image(this.state._svggroup, a, o, s, c, d.base64ref());
					}, e.prototype.dibBits = function(e, t, n, i, a, o, s, c) {
						r.Helper.log("[gdi] stretchDibBits: srcX=" + e + " srcY=" + t + " dstX=" + n + " dstY=" + i + " width=" + a + " height=" + o + " rasterOp=0x" + s.toString(16)), e = this._todevX(e), t = this._todevY(t), n = this._todevX(n), i = this._todevY(i), a = this._todevW(a), o = this._todevH(o), r.Helper.log("[gdi] dibBits: TRANSLATED: srcX=" + e + " srcY=" + t + NaN + n + " dstY=" + i + " width=" + a + " height=" + o + " rasterOp=0x" + s.toString(16)), this._pushGroup(), this._svg.image(this.state._svggroup, n, i, a, o, c.base64ref());
					}, e.prototype.stretchDibBits = function(e, t, n, i, a, o, s, c, l, u) {
						r.Helper.log("[gdi] stretchDibBits: srcX=" + e + " srcY=" + t + " srcW=" + n + " srcH=" + i + " dstX=" + a + " dstY=" + o + " dstW=" + s + " dstH=" + c + " rasterOp=0x" + l.toString(16)), e = this._todevX(e), t = this._todevY(t), n = this._todevW(n), i = this._todevH(i), a = this._todevX(a), o = this._todevY(o), s = this._todevW(s), c = this._todevH(c), r.Helper.log("[gdi] stretchDibBits: TRANSLATED: srcX=" + e + " srcY=" + t + " srcW=" + n + " srcH=" + i + " dstX=" + a + " dstY=" + o + " dstW=" + s + " dstH=" + c + " rasterOp=0x" + l.toString(16)), this._pushGroup(), this._svg.image(this.state._svggroup, a, o, s, c, u.base64ref());
					}, e.prototype.rectangle = function(e, t, n) {
						r.Helper.log("[gdi] rectangle: rect=" + e.toString() + " with pen " + this.state.selected.pen.toString() + " and brush " + this.state.selected.brush.toString());
						var i = this._todevY(e.bottom), a = this._todevX(e.right), o = this._todevY(e.top), s = this._todevX(e.left);
						t = this._todevH(t), n = this._todevH(n), r.Helper.log("[gdi] rectangle: TRANSLATED: bottom=" + i + " right=" + a + " top=" + o + " left=" + s + " rh=" + n + " rw=" + t), this._pushGroup();
						var c = this._applyOpts(null, !0, !0, !1);
						this._svg.rect(this.state._svggroup, s, o, a - s, i - o, t / 2, n / 2, c);
					}, e.prototype.textOut = function(e, t, n) {
						r.Helper.log("[gdi] textOut: x=" + e + " y=" + t + " text=" + n + " with font " + this.state.selected.font.toString()), e = this._todevX(e), t = this._todevY(t), r.Helper.log("[gdi] textOut: TRANSLATED: x=" + e + " y=" + t), this._pushGroup();
						var i = this._applyOpts(null, !1, !1, !0);
						if (this.state.selected.font.escapement !== 0 && (i.transform = "rotate(" + [
							-this.state.selected.font.escapement / 10,
							e,
							t
						] + ")", i.style = "dominant-baseline: middle; text-anchor: start;"), this.state.bkmode === r.Helper.GDI.MixMode.OPAQUE) {
							if (this.state._svgtextbkfilter == null) {
								var a = r.Helper._makeUniqueId("f"), o = this._svg.filter(this._getSvgDef(), a, 0, 0, 1, 1);
								this._svg.filters.flood(o, null, "#" + this.state.bkcolor.toHex(), 1), this._svg.filters.composite(o, null, null, "SourceGraphic"), this.state._svgtextbkfilter = o;
							}
							i.filter = "url(#" + this.state._svgtextbkfilter.id + ")";
						}
						this._svg.text(this.state._svggroup, e, t, n, i);
					}, e.prototype.extTextOut = function(e, t, n, i, a, o) {
						r.Helper.log("[gdi] extTextOut: x=" + e + " y=" + t + " text=" + n + " with font " + this.state.selected.font.toString()), e = this._todevX(e), t = this._todevY(t), r.Helper.log("[gdi] extTextOut: TRANSLATED: x=" + e + " y=" + t), this._pushGroup();
						var s = this._applyOpts(null, !1, !1, !0);
						if (this.state.selected.font.escapement !== 0 && (s.transform = "rotate(" + [
							-this.state.selected.font.escapement / 10,
							e,
							t
						] + ")", s.style = "dominant-baseline: middle; text-anchor: start;"), this.state.bkmode === r.Helper.GDI.MixMode.OPAQUE) {
							if (this.state._svgtextbkfilter == null) {
								var c = r.Helper._makeUniqueId("f"), l = this._svg.filter(this._getSvgDef(), c, 0, 0, 1, 1);
								this._svg.filters.flood(l, null, "#" + this.state.bkcolor.toHex(), 1), this._svg.filters.composite(l, null, null, "SourceGraphic"), this.state._svgtextbkfilter = l;
							}
							s.filter = "url(#" + this.state._svgtextbkfilter.id + ")";
						}
						this._svg.text(this.state._svggroup, e, t, n, s);
					}, e.prototype.lineTo = function(e, t) {
						r.Helper.log("[gdi] lineTo: x=" + e + " y=" + t + " with pen " + this.state.selected.pen.toString());
						var n = this._todevX(e), i = this._todevY(t), a = this._todevX(this.state.x), o = this._todevY(this.state.y);
						this.state.x = e, this.state.y = t, r.Helper.log("[gdi] lineTo: TRANSLATED: toX=" + n + " toY=" + i + " fromX=" + a + " fromY=" + o), this._pushGroup();
						var s = this._applyOpts(null, !0, !1, !1);
						this._svg.line(this.state._svggroup, a, o, n, i, s);
					}, e.prototype.moveTo = function(e, t) {
						r.Helper.log("[gdi] moveTo: x=" + e + " y=" + t), this.state.x = e, this.state.y = t;
					}, e.prototype.polygon = function(e, t) {
						r.Helper.log("[gdi] polygon: points=" + e + " with pen " + this.state.selected.pen.toString() + " and brush " + this.state.selected.brush.toString());
						for (var n = [], i = 0; i < e.length; i++) {
							var a = e[i];
							n.push([this._todevX(a.x), this._todevY(a.y)]);
						}
						r.Helper.log("[gdi] polygon: TRANSLATED: pts=" + n), t && this._pushGroup();
						var o = { "fill-rule": this.state.polyfillmode === r.Helper.GDI.PolyFillMode.ALTERNATE ? "evenodd" : "nonzero" };
						this._applyOpts(o, !0, !0, !1), this._svg.polygon(this.state._svggroup, n, o);
					}, e.prototype.polyPolygon = function(e) {
						r.Helper.log("[gdi] polyPolygon: polygons.length=" + e.length + " with pen " + this.state.selected.pen.toString() + " and brush " + this.state.selected.brush.toString());
						for (var t = e.length, n = 0; n < t; n++) this.polygon(e[n], n === 0);
					}, e.prototype.polyline = function(e) {
						r.Helper.log("[gdi] polyline: points=" + e + " with pen " + this.state.selected.pen.toString());
						for (var t = [], n = 0; n < e.length; n++) {
							var i = e[n];
							t.push([this._todevX(i.x), this._todevY(i.y)]);
						}
						r.Helper.log("[gdi] polyline: TRANSLATED: pts=" + t), this._pushGroup();
						var a = this._applyOpts({ fill: "none" }, !0, !1, !1);
						this._svg.polyline(this.state._svggroup, t, a);
					}, e.prototype.ellipse = function(e) {
						r.Helper.log("[gdi] ellipse: rect=" + e.toString() + " with pen " + this.state.selected.pen.toString() + " and brush " + this.state.selected.brush.toString());
						var t = this._todevY(e.bottom), n = this._todevX(e.right), i = this._todevY(e.top), a = this._todevX(e.left);
						r.Helper.log("[gdi] ellipse: TRANSLATED: bottom=" + t + " right=" + n + " top=" + i + " left=" + a), this._pushGroup();
						var o = (n - a) / 2, s = (t - i) / 2, c = this._applyOpts(null, !0, !0, !1);
						this._svg.ellipse(this.state._svggroup, a + o, i + s, o, s, c);
					}, e.prototype.excludeClipRect = function(e) {
						r.Helper.log("[gdi] excludeClipRect: rect=" + e.toString()), this._getClipRgn().subtract(e);
					}, e.prototype.intersectClipRect = function(e) {
						r.Helper.log("[gdi] intersectClipRect: rect=" + e.toString()), this._getClipRgn().intersect(e);
					}, e.prototype.offsetClipRgn = function(e, t) {
						r.Helper.log("[gdi] offsetClipRgn: offX=" + e + " offY=" + t), this._getClipRgn().offset(e, t);
					}, e.prototype.setTextAlign = function(e) {
						r.Helper.log("[gdi] setTextAlign: textAlignmentMode=0x" + e.toString(16)), this.state.textalign = e;
					}, e.prototype.setBkMode = function(e) {
						r.Helper.log("[gdi] setBkMode: bkMode=0x" + e.toString(16)), this.state.bkmode = e;
					}, e.prototype.setTextColor = function(e) {
						r.Helper.log("[gdi] setTextColor: textColor=" + e.toString()), this.state.textcolor = e;
					}, e.prototype.setBkColor = function(e) {
						r.Helper.log("[gdi] setBkColor: bkColor=" + e.toString()), this.state.bkcolor = e, this.state._svgtextbkfilter = null;
					}, e.prototype.setPolyFillMode = function(e) {
						r.Helper.log("[gdi] setPolyFillMode: polyFillMode=" + e), this.state.polyfillmode = e;
					}, e.prototype.createBrush = function(e) {
						var t = this._storeObject(e);
						r.Helper.log("[gdi] createBrush: brush=" + e.toString() + " with handle " + t);
					}, e.prototype.createFont = function(e) {
						var t = this._storeObject(e);
						r.Helper.log("[gdi] createFont: font=" + e.toString() + " with handle " + t);
					}, e.prototype.createPen = function(e) {
						var t = this._storeObject(e);
						r.Helper.log("[gdi] createPen: pen=" + e.toString() + " width handle " + t);
					}, e.prototype.createPalette = function(e) {
						var t = this._storeObject(e);
						r.Helper.log("[gdi] createPalette: palette=" + e.toString() + " width handle " + t);
					}, e.prototype.createRegion = function(e) {
						var t = this._storeObject(e);
						r.Helper.log("[gdi] createRegion: region=" + e.toString() + " width handle " + t);
					}, e.prototype.createPatternBrush = function(e) {
						var t = this._storeObject(e);
						r.Helper.log("[gdi] createRegion: region=" + e.toString() + " width handle " + t);
					}, e.prototype.selectObject = function(e, t) {
						var n = this._getObject(e);
						n != null && (t == null || n.type === t) ? (this._selectObject(n), r.Helper.log("[gdi] selectObject: objIdx=" + e + (n ? " selected " + n.type + ": " + n.toString() : "[invalid index]"))) : r.Helper.log("[gdi] selectObject: objIdx=" + e + (n ? " invalid object type: " + n.type : "[invalid index]"));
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
					}, e.prototype._storeObject = function(e) {
						for (var t = 0; this.objects[t.toString()] != null && t <= 65535;) t++;
						return t > 65535 ? (r.Helper.log("[gdi] Too many objects!"), -1) : (this.objects[t.toString()] = e, t);
					}, e.prototype._getObject = function(e) {
						var t = this.objects[e.toString()];
						return t ?? r.Helper.log("[gdi] No object with handle " + e), t;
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
							default: throw new r.WMFJSError("Invalid brush style");
						}
						var o = r.Helper._makeUniqueId("p"), s = this._svg.pattern(this._getSvgDef(), o, 0, 0, n, i, { patternUnits: "userSpaceOnUse" });
						return this._svg.image(s, 0, 0, n, i, a), this._svgPatterns[o] = e, o;
					}, e.prototype._selectObject = function(e) {
						this.state.selected[e.type] = e, e.type === "region" && (this.state._svgclipChanged = !0);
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
								e.stroke = "#" + a.color.toHex(), e["stroke-width"] = this._todevW(a.width.x);
								var o = void 0;
								(a.linecap & r.Helper.GDI.PenStyle.PS_ENDCAP_SQUARE) === 0 ? (a.linecap & r.Helper.GDI.PenStyle.PS_ENDCAP_FLAT) === 0 ? (e["stroke-linecap"] = "round", o = 1) : (e["stroke-linecap"] = "butt", o = e["stroke-width"]) : (e["stroke-linecap"] = "square", o = 1), (a.join & r.Helper.GDI.PenStyle.PS_JOIN_BEVEL) === 0 ? (a.join & r.Helper.GDI.PenStyle.PS_JOIN_MITER) === 0 ? e["stroke-linejoin"] = "round" : e["stroke-linejoin"] = "miter" : e["stroke-linejoin"] = "bevel";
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
							e["font-family"] = u.facename, e["font-size"] = this._todevH(Math.abs(u.height)), e.fill = "#" + this.state.textcolor.toHex();
						}
						return e;
					}, e;
				}();
			}),
			"./src/wmfjs/Helper.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					Helper: () => s,
					WMFJSError: () => i,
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
						return "wmfjs_" + e + this._uniqueId++;
					}, e._writeUint32Val = function(e, t, n) {
						e[t++] = n & 255, e[t++] = n >>> 8 & 255, e[t++] = n >>> 16 & 255, e[t++] = n >>> 24 & 255;
					}, e._blobToBinary = function(e) {
						for (var t = "", n = e.length, r = 0; r < n; r++) t += String.fromCharCode(e[r]);
						return t;
					}, e.GDI = {
						METAHEADER_SIZE: 18,
						BITMAPINFOHEADER_SIZE: 40,
						BITMAPCOREHEADER_SIZE: 12,
						MetafileType: {
							MEMORYMETAFILE: 1,
							DISKMETAFILE: 2
						},
						MetafileVersion: {
							METAVERSION100: 256,
							METAVERSION300: 768
						},
						RecordType: {
							META_EOF: 0,
							META_REALIZEPALETTE: 53,
							META_SETPALENTRIES: 55,
							META_SETBKMODE: 258,
							META_SETMAPMODE: 259,
							META_SETROP2: 260,
							META_SETRELABS: 261,
							META_SETPOLYFILLMODE: 262,
							META_SETSTRETCHBLTMODE: 263,
							META_SETTEXTCHAREXTRA: 264,
							META_RESTOREDC: 295,
							META_RESIZEPALETTE: 313,
							META_DIBCREATEPATTERNBRUSH: 322,
							META_SETLAYOUT: 329,
							META_SETBKCOLOR: 513,
							META_SETTEXTCOLOR: 521,
							META_OFFSETVIEWPORTORG: 529,
							META_LINETO: 531,
							META_MOVETO: 532,
							META_OFFSETCLIPRGN: 544,
							META_FILLREGION: 552,
							META_SETMAPPERFLAGS: 561,
							META_SELECTPALETTE: 564,
							META_POLYGON: 804,
							META_POLYLINE: 805,
							META_SETTEXTJUSTIFICATION: 522,
							META_SETWINDOWORG: 523,
							META_SETWINDOWEXT: 524,
							META_SETVIEWPORTORG: 525,
							META_SETVIEWPORTEXT: 526,
							META_OFFSETWINDOWORG: 527,
							META_SCALEWINDOWEXT: 1040,
							META_SCALEVIEWPORTEXT: 1042,
							META_EXCLUDECLIPRECT: 1045,
							META_INTERSECTCLIPRECT: 1046,
							META_ELLIPSE: 1048,
							META_FLOODFILL: 1049,
							META_FRAMEREGION: 1065,
							META_ANIMATEPALETTE: 1078,
							META_TEXTOUT: 1313,
							META_POLYPOLYGON: 1336,
							META_EXTFLOODFILL: 1352,
							META_RECTANGLE: 1051,
							META_SETPIXEL: 1055,
							META_ROUNDRECT: 1564,
							META_PATBLT: 1565,
							META_SAVEDC: 30,
							META_PIE: 2074,
							META_STRETCHBLT: 2851,
							META_ESCAPE: 1574,
							META_INVERTREGION: 298,
							META_PAINTREGION: 299,
							META_SELECTCLIPREGION: 300,
							META_SELECTOBJECT: 301,
							META_SETTEXTALIGN: 302,
							META_ARC: 2071,
							META_CHORD: 2096,
							META_BITBLT: 2338,
							META_EXTTEXTOUT: 2610,
							META_SETDIBTODEV: 3379,
							META_DIBBITBLT: 2368,
							META_DIBSTRETCHBLT: 2881,
							META_STRETCHDIB: 3907,
							META_DELETEOBJECT: 496,
							META_CREATEPALETTE: 247,
							META_CREATEPATTERNBRUSH: 505,
							META_CREATEPENINDIRECT: 762,
							META_CREATEFONTINDIRECT: 763,
							META_CREATEBRUSHINDIRECT: 764,
							META_CREATEREGION: 1791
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
						TextAlignmentMode: {
							TA_UPDATECP: 1,
							TA_RIGHT: 2,
							TA_CENTER: 6,
							TA_BOTTOM: 8,
							TA_BASELINE: 24,
							TA_RTLREADING: 256
						},
						MixMode: {
							TRANSPARENT: 1,
							OPAQUE: 2
						},
						VerticalTextAlignmentMode: {
							VTA_BOTTOM: 2,
							VTA_CENTER: 6,
							VTA_LEFT: 8,
							VTA_BASELINE: 24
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
							PS_JOIN_MITER: 8192
						},
						PolyFillMode: {
							ALTERNATE: 1,
							WINDING: 2
						},
						ColorUsage: {
							DIB_RGB_COLORS: 0,
							DIB_PAL_COLORS: 1,
							DIB_PAL_INDICES: 2
						},
						PaletteEntryFlag: {
							PC_RESERVED: 1,
							PC_EXPLICIT: 2,
							PC_NOCOLLAPSE: 4
						},
						BitmapCompression: {
							BI_RGB: 0,
							BI_RLE8: 1,
							BI_RLE4: 2,
							BI_BITFIELDS: 3,
							BI_JPEG: 4,
							BI_PNG: 5
						}
					}, e._uniqueId = 0, e;
				}();
			}),
			"./src/wmfjs/Primitives.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					Obj: () => o,
					PointS: () => i,
					Rect: () => a
				});
				var r = n("./src/wmfjs/Helper.ts"), i = function() {
					function e(e, t, n) {
						e == null ? (this.x = t, this.y = n) : (this.x = e.readInt16(), this.y = e.readInt16());
					}
					return e.prototype.clone = function() {
						return new e(null, this.x, this.y);
					}, e.prototype.toString = function() {
						return "{x: " + this.x + ", y: " + this.y + "}";
					}, e;
				}(), a = function() {
					function e(e, t, n, r, i) {
						e == null ? (this.bottom = i, this.right = r, this.top = n, this.left = t) : (this.bottom = e.readInt16(), this.right = e.readInt16(), this.top = e.readInt16(), this.left = e.readInt16());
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
				}(), o = function() {
					function e(e) {
						this.type = e;
					}
					return e.prototype.clone = function() {
						throw new r.WMFJSError("clone not implemented");
					}, e.prototype.toString = function() {
						throw new r.WMFJSError("toString not implemented");
					}, e;
				}();
			}),
			"./src/wmfjs/Region.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					CreateSimpleRegion: () => s,
					Region: () => o,
					Scan: () => c
				});
				var r = n("./src/wmfjs/Helper.ts"), i = n("./src/wmfjs/Primitives.ts"), a = (function() {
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
							if (t.skip(2), t.readInt16() !== 6) throw new r.WMFJSError("Invalid region identifier");
							t.skip(2), t.readInt16();
							var o = t.readInt16();
							t.skip(2);
							var s = t.readInt16(), l = t.readInt16(), u = t.readInt16(), d = t.readInt16();
							a.bounds = new i.Rect(null, s, l, u, d), a.scans = [];
							for (var f = 0; f < o; f++) a.scans.push(new c(t));
							a._updateComplexity();
						} else if (n != null) {
							if (a.bounds = n.bounds == null ? null : n.bounds.clone(), n.scans != null) {
								a.scans = [];
								for (var f = 0; f < n.scans.length; f++) a.scans.push(n.scans[f].clone());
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
						if (r.Helper.log("[wmf] Region " + this.toString() + " subtract " + e.toString()), this.bounds != null && this.bounds.intersect(e) != null) {
							this.scans ?? (this.scans = [], this.scans.push(new c(null, null, this.bounds.top, this.bounds.bottom, [{
								left: this.bounds.left,
								right: this.bounds.right
							}])), this.complexity = 2);
							for (var t = 0; t < this.scans.length;) {
								var n = this.scans[t];
								if (n.bottom >= e.top) {
									var a = n.clone();
									n.bottom = e.top - 1, a.top = e.top, n.top >= n.bottom ? this.scans[t] = a : (r.Helper.log("[wmf] Region split top scan " + t + " for substraction"), this.scans.splice(++t, 0, a));
									break;
								}
								t++;
							}
							for (var o = t; t < this.scans.length;) {
								var n = this.scans[t];
								if (n.top > e.bottom) break;
								if (n.bottom > e.bottom) {
									var a = n.clone();
									n.bottom = e.bottom, a.top = e.bottom + 1, n.top >= n.bottom ? this.scans[t] = a : (r.Helper.log("[wmf] Region split bottom scan " + t + " for substraction"), this.scans.splice(++t, 0, a));
									break;
								}
								t++;
							}
							if (o < this.scans.length) {
								var s = t;
								for (t = o; t < s;) {
									var n = this.scans[t];
									if (!n.subtract(e.left, e.right)) {
										r.Helper.log("[wmf] Region remove now empty scan " + t + " due to subtraction"), this.scans.splice(t, 1), s--;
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
								l != null && u != null && d != null && f != null ? (this.bounds = new i.Rect(null, l, u, d, f), this._updateComplexity()) : (this.bounds = null, this.scans = null, this.complexity = 0);
							} else this._updateComplexity();
						}
						r.Helper.log("[wmf] Region subtraction -> " + this.toString());
					}, t.prototype.intersect = function(e) {
						if (r.Helper.log("[wmf] Region " + this.toString() + " intersect with " + e.toString()), this.bounds != null) {
							if (this.bounds = this.bounds.intersect(e), this.bounds != null) {
								if (this.scans != null) {
									for (var t = 0; t < this.scans.length;) {
										var n = this.scans[t];
										if (n.bottom < this.bounds.top) t++;
										else break;
									}
									for (t > 0 && (r.Helper.log("[wmf] Region remove " + t + " scans from top"), this.scans.splice(0, t), this.scans.length > 0 && (this.scans[0].top = this.bounds.top)), t = 0; t < this.scans.length;) {
										var n = this.scans[t];
										if (n.top > this.bounds.bottom) {
											r.Helper.log("[wmf] Region remove " + (this.scans.length - t) + " scans from bottom"), this.scans.splice(t, this.scans.length - t);
											break;
										}
										if (!n.intersect(this.bounds.left, this.bounds.right)) {
											r.Helper.log("[wmf] Region remove now empty scan " + t + " due to intersection"), this.scans.splice(t, 1);
											continue;
										}
										t++;
									}
									this.scans.length > 0 && (this.scans[this.scans.length - 1].bottom = this.bounds.bottom), this._updateComplexity();
								}
							} else this.scans = null, this.complexity = 0;
						}
						r.Helper.log("[wmf] Region intersection -> " + this.toString());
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
					return a.bounds = new i.Rect(null, e, t, n, r), a._updateComplexity(), a;
				}
				var c = function() {
					function e(e, t, n, r, i) {
						if (e != null) {
							var a = e.readUint16();
							this.top = e.readUint16(), this.bottom = e.readUint16(), this.scanlines = [];
							for (var o = 0; o < a; o++) {
								var s = e.readUint16(), c = e.readUint16();
								this.scanlines.push({
									left: s,
									right: c
								});
							}
							e.skip(2);
						} else if (t != null) {
							this.top = t.top, this.bottom = t.bottom, this.scanlines = [];
							for (var o = 0; o < t.scanlines.length; o++) {
								var l = t.scanlines[o];
								this.scanlines.push({
									left: l.left,
									right: l.right
								});
							}
						} else this.top = n, this.bottom = r, this.scanlines = i;
					}
					return e.prototype.clone = function() {
						return new e(null, this);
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
					}, e.prototype.toString = function() {
						return "{ #scanlines: " + this.scanlines.length + "}";
					}, e;
				}();
			}),
			"./src/wmfjs/Renderer.ts": ((e, t, n) => {
				n.r(t), n.d(t, { Renderer: () => c });
				var r = n("./src/util/index.ts"), i = n("./src/wmfjs/Blob.ts"), a = n("./src/wmfjs/GDIContext.ts"), o = n("./src/wmfjs/Helper.ts"), s = n("./src/wmfjs/WMFRecords.ts"), c = function() {
					function e(e) {
						this.parse(e), o.Helper.log("WMFJS.Renderer instantiated");
					}
					return e.prototype.render = function(e) {
						var t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
						return this._render(new r.SVG(t), e.mapMode, e.xExt, e.yExt), t.setAttribute("viewBox", [
							0,
							0,
							e.xExt,
							e.yExt
						].join(" ")), t.setAttribute("preserveAspectRatio", "none"), t.setAttribute("width", e.width), t.setAttribute("height", e.height), t;
					}, e.prototype.parse = function(e) {
						this._img = null;
						var t = new i.Blob(e), n, r, a, s, c = t.readUint32();
						switch (c === 2596720087 ? (a = new u(t), s = t.pos, n = t.readUint16(), r = t.readUint16()) : (s = 0, n = c & 65535, r = c >>> 16 & 65535), n) {
							case o.Helper.GDI.MetafileType.MEMORYMETAFILE:
							case o.Helper.GDI.MetafileType.DISKMETAFILE: if (r === o.Helper.GDI.METAHEADER_SIZE / 2) {
								var l = t.readUint16();
								switch (l) {
									case o.Helper.GDI.MetafileVersion.METAVERSION100:
									case o.Helper.GDI.MetafileVersion.METAVERSION300: this._img = new d(t, a, l, s + r * 2);
								}
							}
						}
						if (this._img == null) throw new o.WMFJSError("Format not recognized");
					}, e.prototype._render = function(e, t, n, r) {
						var i = new a.GDIContext(e);
						i.setViewportExt(n, r), i.setMapMode(t), o.Helper.log("[WMF] BEGIN RENDERING --->"), this._img.render(i), o.Helper.log("[WMF] <--- DONE RENDERING");
					}, e;
				}(), l = function() {
					function e(e) {
						this.left = e.readInt16(), this.top = e.readInt16(), this.right = e.readInt16(), this.bottom = e.readInt16();
					}
					return e.prototype.toString = function() {
						return "{left: " + this.left + ", top: " + this.top + ", right: " + this.right + ", bottom: " + this.bottom + "}";
					}, e;
				}(), u = function() {
					function e(e) {
						e.skip(2), this.boundingBox = new l(e), this.unitsPerInch = e.readInt16(), e.skip(4), e.skip(2), o.Helper.log("Got bounding box " + this.boundingBox + " and " + this.unitsPerInch + " units/inch");
					}
					return e;
				}(), d = function() {
					function e(e, t, n, r) {
						this._version = n, this._hdrsize = r, this._placable = t, this._records = new s.WMFRecords(e, this._hdrsize);
					}
					return e.prototype.render = function(e) {
						this._records.play(e);
					}, e;
				}();
			}),
			"./src/wmfjs/Style.ts": ((e, t, n) => {
				n.r(t), n.d(t, {
					Brush: () => l,
					ColorRef: () => s,
					Font: () => c,
					Palette: () => f,
					PaletteEntry: () => d,
					Pen: () => u
				});
				var r = n("./src/wmfjs/Bitmap.ts"), i = n("./src/wmfjs/Helper.ts"), a = n("./src/wmfjs/Primitives.ts"), o = (function() {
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
							r.height = t.readInt16(), r.width = t.readInt16(), r.escapement = t.readInt16(), r.orientation = t.readInt16(), r.weight = t.readInt16(), r.italic = t.readUint8(), r.underline = t.readUint8(), r.strikeout = t.readUint8(), r.charset = t.readUint8(), r.outprecision = t.readUint8(), r.clipprecision = t.readUint8(), r.quality = t.readUint8();
							var i = t.readUint8();
							r.pitch = i & 15, r.family = i >> 6 & 3;
							var a = n, o = t.pos;
							r.facename = t.readNullTermString(Math.min(a - (t.pos - o), 32));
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
					function t(t, n, a) {
						var o = e.call(this, "brush") || this;
						if (t != null) {
							var c = n, l = t.pos;
							if (a === !0 || a === !1) switch (o.style = t.readUint16(), a && o.style !== i.Helper.GDI.BrushStyle.BS_PATTERN && (o.style = i.Helper.GDI.BrushStyle.BS_DIBPATTERNPT), o.style) {
								case i.Helper.GDI.BrushStyle.BS_SOLID:
									o.color = new s(t);
									break;
								case i.Helper.GDI.BrushStyle.BS_PATTERN:
									t.skip(a ? 2 : 6), o.pattern = new r.Bitmap16(t, c - (t.pos - l));
									break;
								case i.Helper.GDI.BrushStyle.BS_DIBPATTERNPT:
									o.colorusage = a ? t.readUint16() : t.readUint32(), a || t.skip(2), o.dibpatternpt = new r.DIBitmap(t, c - (t.pos - l));
									break;
								case i.Helper.GDI.BrushStyle.BS_HATCHED: o.color = new s(t), o.hatchstyle = t.readUint16();
							}
							else a instanceof r.PatternBitmap16 && (o.style = i.Helper.GDI.BrushStyle.BS_PATTERN, o.pattern = a);
						} else if (n != null) switch (n = n, o.style = n.style, o.style) {
							case i.Helper.GDI.BrushStyle.BS_SOLID:
								o.color = n.color.clone();
								break;
							case i.Helper.GDI.BrushStyle.BS_PATTERN:
								o.pattern = n.pattern.clone();
								break;
							case i.Helper.GDI.BrushStyle.BS_DIBPATTERNPT:
								o.colorusage = n.colorusage, o.dibpatternpt = n.dibpatternpt;
								break;
							case i.Helper.GDI.BrushStyle.BS_HATCHED: o.color = n.color.clone(), o.hatchstyle = n.hatchstyle;
						}
						return o;
					}
					return t.prototype.clone = function() {
						return new t(null, this);
					}, t.prototype.toString = function() {
						var e = "{style: " + this.style;
						switch (this.style) {
							case i.Helper.GDI.BrushStyle.BS_SOLID:
								e += ", color: " + this.color.toString();
								break;
							case i.Helper.GDI.BrushStyle.BS_DIBPATTERNPT:
								e += ", colorusage: " + this.colorusage;
								break;
							case i.Helper.GDI.BrushStyle.BS_HATCHED: e += ", color: " + this.color.toString() + ", hatchstyle: " + this.hatchstyle;
						}
						return e + "}";
					}, t;
				}(a.Obj), u = function(e) {
					o(t, e);
					function t(t, n, r, o, c, l) {
						var u = e.call(this, "pen") || this;
						return t == null ? (u.style = n, u.width = r, u.color = o, u.linecap = c, u.join = l) : (n = t.readUint16(), u.style = n & 255, u.width = new a.PointS(t), u.color = new s(t), u.linecap = n & (i.Helper.GDI.PenStyle.PS_ENDCAP_SQUARE | i.Helper.GDI.PenStyle.PS_ENDCAP_FLAT), u.join = n & (i.Helper.GDI.PenStyle.PS_JOIN_BEVEL | i.Helper.GDI.PenStyle.PS_JOIN_MITER)), u;
					}
					return t.prototype.clone = function() {
						return new t(null, this.style, this.width.clone(), this.color.clone(), this.linecap, this.join);
					}, t.prototype.toString = function() {
						return "{style: " + this.style + ", width: " + this.width.toString() + ", color: " + this.color.toString() + ", linecap: " + this.linecap + ", join: " + this.join + "}";
					}, t;
				}(a.Obj), d = function() {
					function e(e, t) {
						e == null ? (this.flag = t.flag, this.b = t.b, this.g = t.g, this.r = t.r) : (this.flag = e.readUint8(), this.b = e.readUint8(), this.g = e.readUint8(), this.r = e.readUint8());
					}
					return e.prototype.clone = function() {
						return new e(null, this);
					}, e;
				}(), f = function(e) {
					o(t, e);
					function t(t, n) {
						var r = e.call(this, "palette") || this;
						if (t != null) {
							r.start = t.readUint16();
							var i = t.readUint16();
							for (r.entries = []; i > 0;) r.entries.push(new d(t)), i--;
						} else {
							r.start = n.start, r.entries = [];
							for (var a = n.entries.length, o = 0; o < a; o++) r.entries.push(n.entries[o]);
						}
						return r;
					}
					return t.prototype.clone = function() {
						return new t(null, this);
					}, t.prototype.toString = function() {
						return "{ #entries: " + this.entries.length + "}";
					}, t;
				}(a.Obj);
			}),
			"./src/wmfjs/WMFRecords.ts": ((e, t, n) => {
				n.r(t), n.d(t, { WMFRecords: () => l });
				var r = n("./src/wmfjs/Bitmap.ts"), i = n("./src/wmfjs/Blob.ts"), a = n("./src/wmfjs/Helper.ts"), o = n("./src/wmfjs/Primitives.ts"), s = n("./src/wmfjs/Region.ts"), c = n("./src/wmfjs/Style.ts"), l = function() {
					function e(e, t) {
						this._records = [];
						var n = !1, l = t, u = function() {
							e.seek(l);
							var t = e.readUint32();
							if (t < 3) throw new a.WMFJSError("Invalid record size");
							var u = e.readUint16();
							switch (u) {
								case a.Helper.GDI.RecordType.META_EOF: return n = !0, "break-main_loop";
								case a.Helper.GDI.RecordType.META_SETMAPMODE:
									var f = e.readUint16();
									d._records.push(function(e) {
										e.setMapMode(f);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETWINDOWORG:
									var p = e.readInt16(), m = e.readInt16();
									d._records.push(function(e) {
										e.setWindowOrg(m, p);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETWINDOWEXT:
									var h = e.readInt16(), g = e.readInt16();
									d._records.push(function(e) {
										e.setWindowExt(g, h);
									});
									break;
								case a.Helper.GDI.RecordType.META_OFFSETWINDOWORG:
									var ee = e.readInt16(), te = e.readInt16();
									d._records.push(function(e) {
										e.offsetWindowOrg(te, ee);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETVIEWPORTORG:
									var ne = e.readInt16(), re = e.readInt16();
									d._records.push(function(e) {
										e.setViewportOrg(re, ne);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETVIEWPORTEXT:
									var ie = e.readInt16(), ae = e.readInt16();
									d._records.push(function(e) {
										e.setViewportExt(ae, ie);
									});
									break;
								case a.Helper.GDI.RecordType.META_OFFSETVIEWPORTORG:
									var oe = e.readInt16(), se = e.readInt16();
									d._records.push(function(e) {
										e.offsetViewportOrg(se, oe);
									});
									break;
								case a.Helper.GDI.RecordType.META_SAVEDC:
									d._records.push(function(e) {
										e.saveDC();
									});
									break;
								case a.Helper.GDI.RecordType.META_RESTOREDC:
									var ce = e.readInt16();
									d._records.push(function(e) {
										e.restoreDC(ce);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETSTRETCHBLTMODE:
									var le = e.readUint16();
									d._records.push(function(e) {
										e.setStretchBltMode(le);
									});
									break;
								case a.Helper.GDI.RecordType.META_DIBBITBLT:
									var _ = (u >> 8) + 3 !== t, ue = e.readUint16() | e.readUint16() << 16, de = e.readInt16(), fe = e.readInt16();
									_ || e.skip(2);
									var pe = e.readInt16(), me = e.readInt16(), he = e.readInt16(), ge = e.readInt16();
									if (_) {
										var v = t * 2 - (e.pos - l), _e = new r.DIBitmap(e, v);
										d._records.push(function(e) {
											e.dibBits(fe, de, ge, he, me, pe, ue, _e);
										});
									}
									break;
								case a.Helper.GDI.RecordType.META_DIBSTRETCHBLT:
									var _ = (u >> 8) + 3 !== t, y = e.readUint16() | e.readUint16() << 16, b = e.readInt16(), x = e.readInt16(), S = e.readInt16(), C = e.readInt16(), w = e.readInt16(), T = e.readInt16(), E = e.readInt16(), D = e.readInt16(), v = t * 2 - (e.pos - l), O = new r.DIBitmap(e, v);
									d._records.push(function(e) {
										e.stretchDibBits(C, S, x, b, D, E, T, w, y, O);
									});
									break;
								case a.Helper.GDI.RecordType.META_STRETCHDIB:
									var k = e.readUint16() | e.readUint16() << 16, A = e.readInt16(), j = e.readInt16(), M = e.readInt16(), N = e.readInt16(), P = e.readInt16(), F = e.readInt16(), I = e.readInt16(), ve = e.readInt16(), ye = e.readInt16(), v = t * 2 - (e.pos - l), be = new r.DIBitmap(e, v);
									d._records.push(function(e) {
										e.stretchDib(P, N, M, j, ye, ve, I, F, k, A, be);
									});
									break;
								case a.Helper.GDI.RecordType.META_ESCAPE:
									var xe = e.readUint16(), Se = e.readUint16(), L = e.pos, Ce = new i.Blob(e, L);
									d._records.push(function(e) {
										e.escape(xe, Ce, L, Se);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETTEXTALIGN:
									var we = e.readUint16();
									d._records.push(function(e) {
										e.setTextAlign(we);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETBKMODE:
									var Te = e.readUint16();
									d._records.push(function(e) {
										e.setBkMode(Te);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETTEXTCOLOR:
									var Ee = new c.ColorRef(e);
									d._records.push(function(e) {
										e.setTextColor(Ee);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETBKCOLOR:
									var De = new c.ColorRef(e);
									d._records.push(function(e) {
										e.setBkColor(De);
									});
									break;
								case a.Helper.GDI.RecordType.META_CREATEBRUSHINDIRECT:
									var v = t * 2 - (e.pos - l), Oe = new c.Brush(e, v, !1);
									d._records.push(function(e) {
										e.createBrush(Oe);
									});
									break;
								case a.Helper.GDI.RecordType.META_DIBCREATEPATTERNBRUSH:
									var v = t * 2 - (e.pos - l), ke = new c.Brush(e, v, !0);
									d._records.push(function(e) {
										e.createBrush(ke);
									});
									break;
								case a.Helper.GDI.RecordType.META_CREATEPENINDIRECT:
									var Ae = new c.Pen(e);
									d._records.push(function(e) {
										e.createPen(Ae);
									});
									break;
								case a.Helper.GDI.RecordType.META_CREATEFONTINDIRECT:
									var v = t * 2 - (e.pos - l), je = new c.Font(e, v);
									d._records.push(function(e) {
										e.createFont(je);
									});
									break;
								case a.Helper.GDI.RecordType.META_SELECTOBJECT:
									var Me = e.readUint16();
									d._records.push(function(e) {
										e.selectObject(Me, null);
									});
									break;
								case a.Helper.GDI.RecordType.META_SELECTPALETTE:
									var Ne = e.readUint16();
									d._records.push(function(e) {
										e.selectObject(Ne, "palette");
									});
									break;
								case a.Helper.GDI.RecordType.META_SELECTCLIPREGION:
									var R = e.readUint16();
									d._records.push(function(e) {
										e.selectObject(R, "region");
									});
									break;
								case a.Helper.GDI.RecordType.META_DELETEOBJECT:
									var Pe = e.readUint16();
									d._records.push(function(e) {
										e.deleteObject(Pe);
									});
									break;
								case a.Helper.GDI.RecordType.META_RECTANGLE:
									var Fe = new o.Rect(e);
									d._records.push(function(e) {
										e.rectangle(Fe, 0, 0);
									});
									break;
								case a.Helper.GDI.RecordType.META_ROUNDRECT:
									var Ie = e.readInt16(), Le = e.readInt16(), Re = new o.Rect(e);
									d._records.push(function(e) {
										e.rectangle(Re, Le, Ie);
									});
									break;
								case a.Helper.GDI.RecordType.META_LINETO:
									var ze = e.readInt16(), Be = e.readInt16();
									d._records.push(function(e) {
										e.lineTo(Be, ze);
									});
									break;
								case a.Helper.GDI.RecordType.META_MOVETO:
									var Ve = e.readInt16(), He = e.readInt16();
									d._records.push(function(e) {
										e.moveTo(He, Ve);
									});
									break;
								case a.Helper.GDI.RecordType.META_TEXTOUT:
									var z = e.readInt16();
									if (z > 0) {
										var Ue = e.readString(z);
										e.skip(z % 2);
										var We = e.readInt16(), Ge = e.readInt16();
										d._records.push(function(e) {
											e.textOut(Ge, We, Ue);
										});
									}
									break;
								case a.Helper.GDI.RecordType.META_EXTTEXTOUT:
									var Ke = e.readInt16(), qe = e.readInt16(), z = e.readInt16(), Je = e.readUint16(), B = null, V = null;
									t * 2 === 14 + z + z % 2 && (B = !1, V = !1), t * 2 === 22 + z + z % 2 && (B = !0, V = !1), t * 2 === 14 + z + z % 2 + z * 2 && (B = !1, V = !0), t * 2 === 22 + z + z % 2 + z * 2 && (B = !0, V = !0);
									var Ye = B ? new o.Rect(e) : null;
									if (z > 0) {
										var H = e.readString(z);
										e.skip(z % 2);
										var U = [];
										if (V) for (var W = 0; W < H.length; W++) U.push(e.readInt16());
										d._records.push(function(e) {
											e.extTextOut(qe, Ke, H, Je, Ye, U);
										});
									}
									break;
								case a.Helper.GDI.RecordType.META_EXCLUDECLIPRECT:
									var Xe = new o.Rect(e);
									d._records.push(function(e) {
										e.excludeClipRect(Xe);
									});
									break;
								case a.Helper.GDI.RecordType.META_INTERSECTCLIPRECT:
									var Ze = new o.Rect(e);
									d._records.push(function(e) {
										e.intersectClipRect(Ze);
									});
									break;
								case a.Helper.GDI.RecordType.META_POLYGON:
									for (var G = e.readInt16(), K = []; G > 0;) K.push(new o.PointS(e)), G--;
									d._records.push(function(e) {
										e.polygon(K, !0);
									});
									break;
								case a.Helper.GDI.RecordType.META_SETPOLYFILLMODE:
									var Qe = e.readUint16();
									d._records.push(function(e) {
										e.setPolyFillMode(Qe);
									});
									break;
								case a.Helper.GDI.RecordType.META_POLYPOLYGON:
									for (var G = e.readUint16(), q = [], W = 0; W < G; W++) q.push(e.readUint16());
									for (var J = [], W = 0; W < G; W++) {
										for (var $e = q[W], Y = [], X = 0; X < $e; X++) Y.push(new o.PointS(e));
										J.push(Y);
									}
									d._records.push(function(e) {
										e.polyPolygon(J);
									});
									break;
								case a.Helper.GDI.RecordType.META_POLYLINE:
									for (var G = e.readInt16(), Z = []; G > 0;) Z.push(new o.PointS(e)), G--;
									d._records.push(function(e) {
										e.polyline(Z);
									});
									break;
								case a.Helper.GDI.RecordType.META_ELLIPSE:
									var et = new o.Rect(e);
									d._records.push(function(e) {
										e.ellipse(et);
									});
									break;
								case a.Helper.GDI.RecordType.META_CREATEPALETTE:
									var tt = new c.Palette(e);
									d._records.push(function(e) {
										e.createPalette(tt);
									});
									break;
								case a.Helper.GDI.RecordType.META_CREATEREGION:
									var nt = new s.Region(e);
									d._records.push(function(e) {
										e.createRegion(nt);
									});
									break;
								case a.Helper.GDI.RecordType.META_CREATEPATTERNBRUSH:
									var v = t * 2 - (e.pos - l), rt = new r.PatternBitmap16(e, v), it = new c.Brush(e, v, rt);
									d._records.push(function(e) {
										e.createPatternBrush(it);
									});
									break;
								case a.Helper.GDI.RecordType.META_OFFSETCLIPRGN:
									var at = e.readInt16(), ot = e.readInt16();
									d._records.push(function(e) {
										e.offsetClipRgn(ot, at);
									});
									break;
								case a.Helper.GDI.RecordType.META_REALIZEPALETTE:
								case a.Helper.GDI.RecordType.META_SETPALENTRIES:
								case a.Helper.GDI.RecordType.META_SETROP2:
								case a.Helper.GDI.RecordType.META_SETRELABS:
								case a.Helper.GDI.RecordType.META_SETTEXTCHAREXTRA:
								case a.Helper.GDI.RecordType.META_RESIZEPALETTE:
								case a.Helper.GDI.RecordType.META_SETLAYOUT:
								case a.Helper.GDI.RecordType.META_FILLREGION:
								case a.Helper.GDI.RecordType.META_SETMAPPERFLAGS:
								case a.Helper.GDI.RecordType.META_SETTEXTJUSTIFICATION:
								case a.Helper.GDI.RecordType.META_SCALEWINDOWEXT:
								case a.Helper.GDI.RecordType.META_SCALEVIEWPORTEXT:
								case a.Helper.GDI.RecordType.META_FLOODFILL:
								case a.Helper.GDI.RecordType.META_FRAMEREGION:
								case a.Helper.GDI.RecordType.META_ANIMATEPALETTE:
								case a.Helper.GDI.RecordType.META_EXTFLOODFILL:
								case a.Helper.GDI.RecordType.META_SETPIXEL:
								case a.Helper.GDI.RecordType.META_PATBLT:
								case a.Helper.GDI.RecordType.META_PIE:
								case a.Helper.GDI.RecordType.META_STRETCHBLT:
								case a.Helper.GDI.RecordType.META_INVERTREGION:
								case a.Helper.GDI.RecordType.META_PAINTREGION:
								case a.Helper.GDI.RecordType.META_ARC:
								case a.Helper.GDI.RecordType.META_CHORD:
								case a.Helper.GDI.RecordType.META_BITBLT:
								case a.Helper.GDI.RecordType.META_SETDIBTODEV:
								default:
									var Q = "UNKNOWN";
									for (var $ in a.Helper.GDI.RecordType) if (a.Helper.GDI.RecordType[$] === u) {
										Q = $;
										break;
									}
									a.Helper.log("[WMF] " + Q + " record (0x" + u.toString(16) + ") at offset 0x" + l.toString(16) + " with " + t * 2 + " bytes");
							}
							l += t * 2;
						}, d = this;
						main_loop: for (; !n;) switch (u()) {
							case "break-main_loop": break main_loop;
						}
						if (!n) throw new a.WMFJSError("Could not read all records");
					}
					return e.prototype.play = function(e) {
						for (var t = this._records.length, n = 0; n < t; n++) this._records[n](e);
					}, e;
				}();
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
				Error: () => t.WMFJSError,
				Renderer: () => e.Renderer,
				loggingEnabled: () => t.loggingEnabled
			});
			var e = n("./src/wmfjs/Renderer.ts"), t = n("./src/wmfjs/Helper.ts");
		})(), r;
	})());
}));
//#endregion
export default t();
