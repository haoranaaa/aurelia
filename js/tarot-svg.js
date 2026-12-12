/* AURELIA — Major Arcana line engravings (22 cards).
 * AURELIA.tarotArt(id) -> string of SVG child elements for viewBox 0 0 240 400.
 * Host wraps in <g fill="none" stroke="#C5A880" stroke-width="1" ...>.
 * Artwork lives inside x 30..210, y 62..318.
 */
(function () {
  'use strict';
  var A = (window.AURELIA = window.AURELIA || {});
  var GOLD = '#C5A880', BG = '#141311', VERM = '#A83E32';
  var F = 'fill="' + BG + '"';
  var GF = 'fill="' + GOLD + '" stroke="none"';
  var RAD = Math.PI / 180;

  /* ---------- primitives ---------- */
  function n(v) { return Math.round(v * 10) / 10; }
  function at(ex) { return ex ? ' ' + ex : ''; }
  function op(o, ex) { return 'opacity="' + o + '"' + (ex ? ' ' + ex : ''); }
  function sw(w, ex) { return 'stroke-width="' + w + '"' + (ex ? ' ' + ex : ''); }
  function L(x1, y1, x2, y2, ex) {
    return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '"' + at(ex) + '/>';
  }
  function C(cx, cy, r, ex) { return '<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '"' + at(ex) + '/>'; }
  function E(cx, cy, rx, ry, rot, ex) {
    return '<ellipse cx="' + n(cx) + '" cy="' + n(cy) + '" rx="' + n(rx) + '" ry="' + n(ry) + '"' +
      (rot ? ' transform="rotate(' + n(rot) + ' ' + n(cx) + ' ' + n(cy) + ')"' : '') + at(ex) + '/>';
  }
  function R(x, y, w, h, ex) { return '<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"' + at(ex) + '/>'; }
  function P(d, ex) { return '<path d="' + d + '"' + at(ex) + '/>'; }
  function D(x, y, r) { return C(x, y, r || 1.2, GF); }
  function poly(pts, close) {
    var d = '';
    for (var i = 0; i < pts.length; i++) d += (i ? 'L' : 'M') + n(pts[i][0]) + ' ' + n(pts[i][1]);
    return d + (close ? 'Z' : '');
  }
  function mir(s) { return '<g transform="matrix(-1 0 0 1 240 0)">' + s + '</g>'; }
  function rot(s, a, cx, cy) { return '<g transform="rotate(' + a + ' ' + cx + ' ' + cy + ')">' + s + '</g>'; }
  function pol(cx, cy, r, deg) { return [cx + r * Math.cos(deg * RAD), cy + r * Math.sin(deg * RAD)]; }
  function qpt(p0, p1, p2, t) {
    var u = 1 - t;
    return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]];
  }

  /* ---------- engraving helpers ---------- */
  // parallel hatching clipped to a convex polygon
  function hatchPoly(pts, step, ang, ex) {
    var a = (ang || 0) * RAD, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
    var lo = 1e9, hi = -1e9, i;
    for (i = 0; i < pts.length; i++) {
      var pr = pts[i][0] * nx + pts[i][1] * ny;
      if (pr < lo) lo = pr; if (pr > hi) hi = pr;
    }
    var d = '';
    for (var t = lo + step / 2; t < hi; t += step) {
      var px = nx * t, py = ny * t, smin = 1e9, smax = -1e9;
      for (i = 0; i < pts.length; i++) {
        var a0 = pts[i], b0 = pts[(i + 1) % pts.length];
        var ex_ = b0[0] - a0[0], ey = b0[1] - a0[1];
        var den = dx * ey - dy * ex_;
        if (Math.abs(den) < 1e-9) continue;
        var wx = a0[0] - px, wy = a0[1] - py;
        var s = (wx * ey - wy * ex_) / den, u = (wx * dy - wy * dx) / den;
        if (u >= -1e-6 && u <= 1 + 1e-6) { if (s < smin) smin = s; if (s > smax) smax = s; }
      }
      if (smax - smin > 0.8) {
        d += 'M' + n(px + dx * smin) + ' ' + n(py + dy * smin) + 'L' + n(px + dx * smax) + ' ' + n(py + dy * smax);
      }
    }
    return d ? P(d, ex) : '';
  }
  function hatch(x, y, w, h, step, ang, ex) {
    return hatchPoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], step, ang, ex);
  }
  function hatchCircle(cx, cy, r, step, ang, ex) {
    var a = (ang || 0) * RAD, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx, d = '';
    for (var t = -r + step / 2; t < r; t += step) {
      var h = Math.sqrt(r * r - t * t), px = cx + nx * t, py = cy + ny * t;
      d += 'M' + n(px - dx * h) + ' ' + n(py - dy * h) + 'L' + n(px + dx * h) + ' ' + n(py + dy * h);
    }
    return P(d, ex);
  }
  function rays(cx, cy, r1, r2, num, off, ex, from, to) {
    var d = '', f = from === undefined ? 0 : from, span = to === undefined ? 360 : to - f;
    var full = to === undefined;
    var cnt = full ? num : num + 1;
    for (var i = 0; i < num + (full ? 0 : 1); i++) {
      var a = f + (off || 0) + i * span / (full ? num : num);
      if (!full && i >= cnt) break;
      var p = pol(cx, cy, r1, a), q = pol(cx, cy, r2, a);
      d += 'M' + n(p[0]) + ' ' + n(p[1]) + 'L' + n(q[0]) + ' ' + n(q[1]);
    }
    return P(d, ex);
  }
  function star(cx, cy, R1, r1, k, rotd, ex) {
    var pts = [];
    for (var i = 0; i < 2 * k; i++) pts.push(pol(cx, cy, i % 2 ? r1 : R1, -90 + (rotd || 0) + i * 180 / k));
    return P(poly(pts, true), ex);
  }
  function spark(cx, cy, s) { return star(cx, cy, s, s * 0.28, 4, 0, GF); }
  function pentagram(cx, cy, r, rotd, ex) {
    var pts = [];
    for (var i = 0; i < 5; i++) pts.push(pol(cx, cy, r, -90 + (rotd || 0) + ((i * 2) % 5) * 72));
    return P(poly(pts, true), ex);
  }
  function hexagram(cx, cy, r, ex) {
    var a = [], b = [];
    for (var i = 0; i < 3; i++) { a.push(pol(cx, cy, r, -90 + i * 120)); b.push(pol(cx, cy, r, 90 + i * 120)); }
    return P(poly(a, true) + poly(b, true), ex);
  }
  // crescent bulging left (rotate to orient); k = inner arc ratio
  function crescent(cx, cy, r, rotd, ex, k) {
    k = k || 0.55;
    var d = 'M' + n(cx) + ' ' + n(cy - r) + 'A' + n(r) + ' ' + n(r) + ' 0 0 0 ' + n(cx) + ' ' + n(cy + r) +
      'A' + n(r * k) + ' ' + n(r) + ' 0 0 1 ' + n(cx) + ' ' + n(cy - r) + 'Z';
    return P(d, (rotd ? 'transform="rotate(' + rotd + ' ' + n(cx) + ' ' + n(cy) + ')" ' : '') + (ex || ''));
  }
  function lem(cx, cy, w, ex) {
    var pts = [];
    for (var i = 0; i <= 64; i++) {
      var t = i / 64 * Math.PI * 2, s = Math.sin(t), c = Math.cos(t), den = 1 + s * s;
      pts.push([cx + w * c / den, cy + w * s * c / den * 1.15]);
    }
    return P(poly(pts, true), ex);
  }
  // emblematic robed figure: head at (x,y), total height h, occluding fill
  function figure(x, y, h, ex) {
    var r = h * 0.08, y0 = y + r;
    return P(poly([[x, y0], [x + h * 0.13, y0 + h * 0.1], [x + h * 0.2, y + h], [x - h * 0.2, y + h], [x - h * 0.13, y0 + h * 0.1]], true), F + at(ex)) +
      C(x, y, r, F + at(ex));
  }
  function cloud(x, y, s, ex) {
    var d = 'M' + n(x - 15 * s) + ' ' + n(y) +
      'A' + n(5 * s) + ' ' + n(5 * s) + ' 0 0 1 ' + n(x - 7 * s) + ' ' + n(y - 5 * s) +
      'A' + n(7 * s) + ' ' + n(7 * s) + ' 0 0 1 ' + n(x + 6 * s) + ' ' + n(y - 6 * s) +
      'A' + n(5.5 * s) + ' ' + n(5.5 * s) + ' 0 0 1 ' + n(x + 15 * s) + ' ' + n(y) + 'Z';
    return P(d, F + at(ex)) + L(x - 10 * s, y - 2.5 * s, x + 10 * s, y - 2.5 * s, op(0.4));
  }
  function wavy(x1, x2, y, amp, wl, ex) {
    var d = 'M' + n(x1) + ' ' + n(y) + 'Q' + n(x1 + wl / 4) + ' ' + n(y - amp) + ' ' + n(x1 + wl / 2) + ' ' + n(y);
    for (var x = x1 + wl; x <= x2 + 0.01; x += wl / 2) d += 'T' + n(x) + ' ' + n(y);
    return P(d, ex);
  }
  function cons(pts, ex) {
    var s = P(poly(pts), op(0.5, sw(0.6)));
    for (var i = 0; i < pts.length; i++) s += D(pts[i][0], pts[i][1], i % 2 ? 1 : 1.5);
    return s;
  }
  function flame(x, y, s, ex) {
    s = s || 1;
    return P('M' + n(x) + ' ' + n(y + 6 * s) + 'Q' + n(x - 4 * s) + ' ' + n(y) + ' ' + n(x) + ' ' + n(y - 7 * s) +
      'Q' + n(x + 4 * s) + ' ' + n(y) + ' ' + n(x) + ' ' + n(y + 6 * s) + 'Z', ex);
  }
  function tear(x, y) {
    return P('M' + n(x) + ' ' + n(y - 4) + 'Q' + n(x + 3) + ' ' + n(y + 1) + ' ' + n(x) + ' ' + n(y + 3) +
      'Q' + n(x - 3) + ' ' + n(y + 1) + ' ' + n(x) + ' ' + n(y - 4) + 'Z', GF);
  }
  function arch(x, y, w, h, ex) { // window: base at y, width w
    var r = w / 2;
    return P('M' + n(x - r) + ' ' + n(y) + 'L' + n(x - r) + ' ' + n(y - h + r) + 'A' + n(r) + ' ' + n(r) + ' 0 0 1 ' +
      n(x + r) + ' ' + n(y - h + r) + 'L' + n(x + r) + ' ' + n(y) + 'Z', ex);
  }
  function tower(x, y, w, h, ex) { // crenellated tower, top-left x,y
    var c = w / 5, d = 'M' + n(x) + ' ' + n(y + h) + 'L' + n(x) + ' ' + n(y);
    for (var i = 0; i < 5; i++) {
      var yy = i % 2 ? y + 4 : y;
      d += 'L' + n(x + i * c) + ' ' + n(yy) + 'L' + n(x + (i + 1) * c) + ' ' + n(yy);
    }
    d += 'L' + n(x + w) + ' ' + n(y + h) + 'Z';
    return P(d, F + at(ex)) + arch(x + w / 2, y + 22, w * 0.3, 10);
  }
  function ram(x, y, r) {
    return C(x, y, r, F) + C(x, y, r * 0.65) + C(x, y, r * 0.32, op(0.8)) + D(x, y, r * 0.12);
  }
  function wheat(x, y0, y1, lean, ex) {
    var tx = x + lean, d = 'M' + n(x) + ' ' + n(y0) + 'Q' + n(x + lean * 0.2) + ' ' + n((y0 + y1) / 2) + ' ' + n(tx) + ' ' + n(y1);
    for (var i = 0; i < 4; i++) {
      var yy = y1 + 2 + i * 4.5, xx = tx - lean * (i * 4.5 + 2) / (y0 - y1);
      d += 'M' + n(xx - 2.8) + ' ' + n(yy - 2.6) + 'L' + n(xx) + ' ' + n(yy + 1) + 'L' + n(xx + 2.8) + ' ' + n(yy - 2.6);
    }
    return P(d, ex);
  }
  function canine(cx, y, dir, ex) {
    var k = dir;
    function X(dx) { return n(cx + k * dx); }
    var head = 'M' + X(5) + ' ' + n(y - 2) + 'L' + X(9) + ' ' + n(y - 13) + 'L' + X(9) + ' ' + n(y - 20) +
      'L' + X(12) + ' ' + n(y - 16) + 'L' + X(19) + ' ' + n(y - 23) + 'L' + X(15) + ' ' + n(y - 12) + 'L' + X(13) + ' ' + n(y - 1) + 'Z';
    var legs = 'M' + X(-7) + ' ' + n(y + 3) + 'L' + X(-8) + ' ' + n(y + 11) + 'M' + X(-3) + ' ' + n(y + 4) + 'L' + X(-3) + ' ' + n(y + 11) +
      'M' + X(5) + ' ' + n(y + 4) + 'L' + X(5) + ' ' + n(y + 11) + 'M' + X(9) + ' ' + n(y + 3) + 'L' + X(10) + ' ' + n(y + 11) +
      'M' + X(-11) + ' ' + n(y - 1) + 'Q' + X(-17) + ' ' + n(y - 2) + ' ' + X(-18) + ' ' + n(y - 9);
    return P(legs, ex) + E(cx, y, 12, 5, 0, F + at(ex)) + P(head, F + at(ex));
  }
  function sphinx(cx, faceDir, dark) {
    var bx = faceDir > 0 ? cx - 30 : cx - 6, s = '';
    s += R(bx, 272, 36, 24, 'rx="8" ' + F);
    if (dark) s += hatch(bx + 3, 275, 30, 18, 2.5, 90, op(0.75));
    s += P('M' + n(cx - 9) + ' 282L' + n(cx - 7) + ' 262Q' + n(cx) + ' 255 ' + n(cx + 7) + ' 262L' + n(cx + 9) + ' 282Z', F);
    if (dark) s += hatchPoly([[cx - 9, 282], [cx - 7, 262], [cx + 7, 262], [cx + 9, 282]], 2.5, 0, op(0.6));
    s += C(cx, 267, 5, F) + L(cx - 4, 296, cx - 4, 284) + L(cx + 4, 296, cx + 4, 284);
    return s;
  }

  /* ---------- the 22 cards ---------- */
  var cards = [];

  // 0 The Fool
  cards[0] = function () {
    var s = '';
    s += C(172, 98, 13) + C(172, 98, 8.5, op(0.5)) + rays(172, 98, 17, 28, 16, 0) + rays(172, 98, 17, 22, 16, 11.25, op(0.55));
    s += cons([[44, 92], [58, 106], [52, 126], [72, 136], [86, 116]]);
    s += spark(132, 80, 3) + spark(198, 146, 2.4);
    s += P('M174 300L186 286L194 294L204 280L210 288', op(0.5)) + L(160, 300, 210, 300, op(0.35));
    s += hatchPoly([[32, 264], [150, 252], [158, 268], [151, 316], [32, 316]], 4.5, 60, op(0.4));
    s += P('M30 258Q90 250 150 246L166 244L172 254L160 266L154 290L150 318', sw(1.2));
    s += L(122, 198, 102, 171, sw(1.2)) + C(100, 168, 6, F) + hatchCircle(100, 168, 5, 2.4, 45, op(0.6));
    s += figure(130, 184, 62);
    s += P('M130 179Q136 168 145 166') + L(138, 197, 150, 190) + C(152, 188, 2.6, F) + D(152, 188, 1);
    s += P('M95 241L92 247M99 242L99 248M105 241L108 246M93 236Q88 230 90 226');
    s += E(101, 238, 8, 4.5, -10, F) + C(110, 230, 3.5, F) + P('M111 227L114 222L113 229', GF);
    return s;
  };

  // I The Magician
  cards[1] = function () {
    var s = '', i;
    s += lem(120, 80, 24, sw(1.3)) + spark(56, 92, 3) + spark(184, 92, 3) + D(74, 78) + D(166, 78);
    s += figure(120, 106, 104) + L(120, 132, 120, 208, op(0.35)) + L(110, 150, 130, 150);
    s += L(133.5, 124.7, 150, 98) + L(145, 110, 155, 84, sw(1.4)) + D(145, 110, 1.6) + D(155, 84, 1.6);
    s += L(106.5, 124.7, 92, 160) + L(92, 160, 90, 170);
    s += R(48, 212, 144, 7, F) + R(56, 219, 128, 36, F) + hatch(58, 221, 124, 32, 4, 90, op(0.35));
    s += L(60, 255, 57, 272) + L(180, 255, 183, 272);
    s += P('M60 196Q68 212 76 196Z', F) + L(68, 204, 68, 211) + L(63, 211.5, 73, 211.5);
    s += L(84, 210, 102, 198, sw(1.3)) + D(84, 210, 1.5) + D(102, 198, 1.5);
    s += L(140, 210, 164, 196) + L(142.5, 201.5, 147.5, 210.5) + D(138.5, 211, 1.5);
    s += C(178, 203, 8, F) + pentagram(178, 203, 7, 0, sw(0.8));
    s += wavy(34, 206, 304, 3, 19, op(0.5));
    var xs = [44, 82, 120, 158, 196];
    for (i = 0; i < xs.length; i++) s += C(xs[i], 292, 6, F) + C(xs[i], 292, 2.6, op(0.8)) + D(xs[i], 292, 0.9);
    for (i = 0; i < 4; i++) {
      var x = 63 + i * 38;
      s += P('M' + x + ' 316L' + x + ' 298M' + (x - 4) + ' 296Q' + x + ' 286 ' + (x + 4) + ' 296', op(0.75));
    }
    return s;
  };

  // II The High Priestess
  cards[2] = function () {
    var s = '', i, j;
    s += R(42, 96, 16, 204, F) + hatch(43, 97, 14, 202, 2.4, 90, op(0.8)) + R(38, 88, 24, 8, F) + R(38, 300, 24, 6, F);
    s += R(182, 96, 16, 204, F) + L(187, 98, 187, 298, op(0.5)) + L(193, 98, 193, 298, op(0.5)) + R(178, 88, 24, 8, F) + R(178, 300, 24, 6, F);
    s += R(66, 104, 108, 176, op(0.7)) + L(62, 104, 178, 104, sw(1.4));
    var xs = [80, 100, 140, 160], ys = [124, 158, 192, 226, 260];
    for (i = 0; i < xs.length; i++) for (j = 0; j < ys.length; j++) {
      var ox = j % 2 ? 0 : 0;
      s += C(xs[i] + ox, ys[j], 4, op(0.75)) + D(xs[i] + ox, ys[j] - 4, 0.9);
    }
    s += figure(120, 152, 126) + L(120, 196, 120, 274, op(0.35));
    s += C(120, 134, 4) + crescent(110, 134, 5, 0, GF) + crescent(130, 134, 5, 180, GF);
    s += L(120, 176, 120, 192) + L(113, 183, 127, 183);
    s += R(106, 206, 20, 9, F) + L(110, 208, 110, 213, op(0.6)) + L(122, 208, 122, 213, op(0.6));
    s += crescent(120, 288, 12, -90, sw(1.2));
    s += L(30, 302, 210, 302) + hatch(34, 304, 172, 12, 3, 0, op(0.3));
    return s;
  };

  // III The Empress
  cards[3] = function () {
    var s = '', i;
    for (i = 0; i < 12; i++) {
      var p = pol(120, 154, 60, 198 + i * 144 / 11);
      s += spark(p[0], p[1], 3.4);
    }
    s += C(120, 172, 26, sw(1.3)) + C(120, 172, 21, op(0.5)) + hatchCircle(120, 172, 20, 3.5, -45, op(0.3));
    s += L(120, 198, 120, 252, sw(1.3)) + L(102, 226, 138, 226, sw(1.3)) + D(102, 226, 1.6) + D(138, 226, 1.6);
    var cy = [[44, 200], [196, 200]];
    for (i = 0; i < 2; i++) {
      var x = cy[i][0];
      s += L(x, 234, x, 262) + E(x, 198, 9, 36, 0, F) + L(x, 168, x, 230, op(0.5)) +
        P('M' + (x - 6) + ' 186L' + x + ' 180L' + (x + 6) + ' 186M' + (x - 7) + ' 202L' + x + ' 196L' + (x + 7) + ' 202M' + (x - 6) + ' 218L' + x + ' 212L' + (x + 6) + ' 218', op(0.55));
    }
    for (i = 0; i < 14; i++) {
      var wx = 38 + i * 12.6, top = 266 + Math.round(5 * Math.sin(i * 1.3)), lean = (i % 3 - 1) * 3;
      s += wheat(wx, 316, top, lean, op(i % 2 ? 0.75 : 1));
    }
    return s;
  };

  // IV The Emperor
  cards[4] = function () {
    var s = '';
    s += P('M30 214L50 164L64 180L80 140L96 164L120 124L144 164L160 140L176 180L190 164L210 214', op(0.45));
    s += hatchPoly([[50, 164], [64, 180], [56, 214], [44, 214]], 3, 60, op(0.3)) + hatchPoly([[190, 164], [210, 214], [196, 214], [184, 180]], 3, 60, op(0.3));
    s += spark(46, 92, 3) + spark(194, 92, 3) + D(62, 112) + D(178, 112);
    s += R(74, 128, 92, 116, F) + hatch(76, 130, 88, 112, 4, 45, op(0.3)) + R(84, 140, 72, 96, F);
    s += E(120, 160, 7, 9, 0, sw(1.4)) + L(120, 169, 120, 224, sw(1.4)) + L(104, 180, 136, 180, sw(1.4));
    s += ram(74, 128, 11) + ram(166, 128, 11);
    s += P('M98 118L98 96L109 106L120 84L131 106L142 96L142 118Z', F) + L(98, 111, 142, 111) + hatch(99, 112, 42, 6, 2, 90, op(0.5));
    s += D(98, 95, 1.8) + D(120, 83, 2) + D(142, 95, 1.8);
    s += R(64, 240, 112, 58, F) + hatch(65, 241, 110, 56, 3, 0, op(0.3)) + R(78, 252, 84, 34, F);
    s += C(120, 272, 8) + L(112, 272, 128, 272, op(0.6)) + L(120, 264, 120, 257) + L(116, 260, 124, 260);
    s += ram(64, 240, 7) + ram(176, 240, 7);
    s += L(52, 300, 188, 300) + L(44, 308, 196, 308, op(0.7)) + L(36, 316, 204, 316, op(0.45));
    return s;
  };

  // V The Hierophant
  cards[5] = function () {
    var s = '';
    s += P('M62 254L62 140Q120 76 178 140L178 254', op(0.45));
    var cols = [38, 186];
    for (var i = 0; i < 2; i++) {
      var x = cols[i];
      s += R(x, 110, 16, 190, F) + hatch(x + 1, 111, 14, 188, 3, 90, op(0.55)) + R(x - 4, 102, 24, 8, F) + R(x - 4, 300, 24, 6, F);
    }
    s += L(84, 124, 84, 270, sw(1.2)) + L(78, 132, 90, 132) + L(76, 140, 92, 140) + L(74, 148, 94, 148);
    s += figure(120, 150, 104) + L(120, 176, 120, 252, op(0.35)) + L(112, 176, 108, 252, op(0.3)) + L(128, 176, 132, 252, op(0.3));
    s += R(103, 134, 34, 8, F) + R(106.5, 124, 27, 8, F) + R(110, 114, 20, 8, F) + P('M112 114Q120 100 128 114', F);
    s += D(120, 138, 1.3) + D(120, 128, 1.2) + D(120, 118, 1.1);
    s += L(120, 103, 120, 94) + L(116, 97, 124, 97);
    s += L(106.5, 170, 86, 184) + L(133.5, 170, 150, 158) + L(150, 158, 152, 148) + L(150, 158, 155, 149);
    s += L(60, 254, 180, 254);
    s += figure(66, 264, 46) + figure(174, 264, 46);
    s += L(102, 266, 138, 302, sw(1.2)) + L(138, 266, 102, 302, sw(1.2)) + C(100, 263.5, 3.5, F) + C(140, 263.5, 3.5, F);
    s += P('M138 302l5 -4M134.5 298.5l5 -4', sw(1.2)) + P('M102 302l-5 -4M105.5 298.5l-5 -4', sw(1.2));
    return s;
  };

  // VI The Lovers
  cards[6] = function () {
    var s = '', i, w = '';
    for (i = 0; i < 4; i++) w += P('M136 ' + (92 + i * 2) + 'Q' + (156 + i * 4) + ' ' + (78 + i * 6) + ' ' + (182 - i * 8) + ' ' + (82 + i * 9), op(1 - i * 0.15));
    s += w + mir(w);
    s += C(120, 94, 11, F) + C(120, 94, 6, op(0.6)) + rays(120, 94, 14, 20, 12, 15);
    s += L(30, 290, 210, 290);
    s += L(46, 300, 46, 196, sw(1.3)) + C(46, 180, 18, F) + hatchCircle(46, 180, 17, 4, -45, op(0.3));
    s += D(38, 172, 2) + D(54, 170, 2) + D(46, 186, 2) + D(36, 188, 2) + D(56, 188, 2);
    s += P('M40 290Q54 276 40 262Q28 248 44 236Q56 226 48 214') + D(48, 213, 1.8);
    s += L(194, 300, 194, 196, sw(1.3));
    var fl = [[194, 166], [184, 174], [204, 174], [186, 188], [202, 188], [194, 180]];
    for (i = 0; i < fl.length; i++) s += flame(fl[i][0], fl[i][1], 1.1, F);
    s += P('M92 290L120 200L148 290', F) + hatchPoly([[120, 204], [146, 288], [120, 288]], 3.5, 60, op(0.45));
    s += L(120, 110, 96, 170, op(0.25)) + L(120, 110, 144, 170, op(0.25));
    s += figure(80, 186, 100) + figure(160, 186, 100);
    s += L(93, 206, 104, 190) + L(147, 206, 130, 214);
    return s;
  };

  // VII The Chariot
  cards[7] = function () {
    var s = '', i, fr = 'M70 104';
    s += P('M30 232L30 220L38 220L38 226L46 226L46 214L54 214L54 232M186 232L186 214L194 214L194 226L202 226L202 220L210 220L210 232', op(0.5)) + L(30, 232, 210, 232, op(0.5));
    s += R(70, 90, 100, 14, F);
    for (i = 0; i < 6; i++) s += spark(80 + i * 16, 97, 2.6);
    for (i = 0; i < 10; i++) fr += 'Q' + (75 + i * 10) + ' 111 ' + (80 + i * 10) + ' 104';
    s += P(fr, op(0.8)) + L(74, 104, 74, 196) + L(166, 104, 166, 196);
    s += star(120, 126, 5, 2, 8, 0, GF) + C(120, 140, 8, F);
    s += P('M108 152L132 152L136 196L104 196Z', F) + R(116, 160, 8, 8) + crescent(106, 156, 4, 0, GF) + crescent(134, 156, 4, 180, GF);
    s += L(136, 170, 150, 128) + D(150, 128, 1.6);
    s += C(76, 244, 10) + C(164, 244, 10) + rays(76, 244, 0, 10, 6, 0, op(0.6)) + rays(164, 244, 0, 10, 6, 0, op(0.6));
    s += R(78, 196, 84, 48, F) + hatch(80, 198, 80, 44, 4, 90, op(0.25)) + R(92, 204, 56, 22, F);
    var wg = P('M114 213Q102 206 94 210M114 216Q104 214 98 219');
    s += wg + mir(wg) + C(120, 214, 5, F) + D(120, 214, 1.5);
    s += L(30, 300, 210, 300);
    s += sphinx(96, 1, true) + sphinx(144, -1, false);
    return s;
  };

  // VIII Strength
  cards[8] = function () {
    var s = '', i, d = '', d2 = '';
    s += lem(120, 92, 26, sw(1.3)) + spark(54, 96, 3) + spark(186, 96, 3);
    for (i = 0; i < 28; i++) {
      var a = i * 360 / 28, p = pol(120, 212, 26, a), c = pol(120, 212, 40, a + 9), q = pol(120, 212, 47, a + 4);
      d += 'M' + n(p[0]) + ' ' + n(p[1]) + 'Q' + n(c[0]) + ' ' + n(c[1]) + ' ' + n(q[0]) + ' ' + n(q[1]);
      var p2 = pol(120, 212, 28, a + 6.4), q2 = pol(120, 212, 38, a + 12);
      d2 += 'M' + n(p2[0]) + ' ' + n(p2[1]) + 'L' + n(q2[0]) + ' ' + n(q2[1]);
    }
    s += P(d) + P(d2, op(0.45));
    s += C(103, 191, 5.5, F) + C(137, 191, 5.5, F);
    s += C(120, 212, 25, F);
    var eye = P('M106 206Q110 201.5 114 206Q110 208.5 106 206Z', GF);
    s += eye + mir(eye) + P('M114 218L126 218L120 225Z', F) + P('M120 225L120 230M112 232Q120 238 128 232');
    s += D(110, 224, 0.8) + D(108, 228, 0.8) + D(130, 224, 0.8) + D(132, 228, 0.8);
    s += P('M30 150Q60 156 84 178L92 188') + P('M30 162Q56 168 78 186L86 194');
    s += P('M92 188Q99 183 103 190M89 192Q97 189 100 196M86 195Q93 194 95 200', sw(1.1));
    s += P('M60 244Q120 300 180 244', op(0.6));
    for (i = 0; i <= 6; i++) { var g = qpt([60, 244], [120, 300], [180, 244], i / 6); s += C(g[0], g[1], 2.6, F) + D(g[0], g[1], 0.9); }
    s += P('M30 312L62 294L86 306L120 290L154 306L178 294L210 312', op(0.45));
    return s;
  };

  // IX The Hermit
  cards[9] = function () {
    var s = '';
    s += cons([[42, 84], [60, 96], [74, 86], [88, 104], [72, 120]]) + spark(190, 84, 3) + D(176, 112) + D(200, 124) + D(50, 150);
    s += P('M30 316L70 296L110 310L150 292L210 316', op(0.45));
    s += P('M30 292L62 258L84 276L124 228L166 272L186 256L210 284', F);
    s += hatchPoly([[124, 228], [166, 272], [124, 272]], 3.5, 60, op(0.4)) + hatchPoly([[62, 258], [84, 276], [62, 276]], 3.5, 60, op(0.35));
    s += P('M124 136Q110 140 108 162L98 230L150 230L140 162Q138 140 124 136Z', F);
    s += P('M116 152Q124 144 132 152L130 166Q124 171 118 166Z', op(0.8)) + P('M120 168L124 178L128 168', op(0.6));
    s += L(124, 180, 124, 228, op(0.35)) + L(112, 190, 106, 228, op(0.35)) + L(136, 190, 142, 228, op(0.35));
    s += L(104, 154, 94, 232, sw(1.3));
    s += rays(158, 180, 14, 24, 12, 0, op(0.55));
    s += P('M138 170L158 160L158 166') + P('M152 168L164 168L166 172L166 188L164 192L152 192L150 188L150 172Z', F) + P('M152 168L158 163L164 168');
    s += hexagram(158, 180, 6, GF.replace('stroke="none"', 'stroke="none" opacity="0.95"'));
    return s;
  };

  // X Wheel of Fortune
  cards[10] = function () {
    var s = '', i, cx = 120, cy = 192;
    s += cloud(54, 92, 1) + cloud(186, 92, 1) + cloud(54, 302, 1) + cloud(186, 302, 1);
    s += C(cx, cy, 60, sw(1.3)) + C(cx, cy, 52) + rays(cx, cy, 52, 60, 48, 0, op(0.45)) + C(cx, cy, 40, op(0.55));
    s += rays(cx, cy, 16, 40, 8, 22.5) + C(cx, cy, 16, F) + C(cx, cy, 8) + D(cx, cy, 1.6);
    for (i = 0; i < 4; i++) { var p = pol(cx, cy, 56, i * 90); s += C(p[0], p[1], 3.5, F) + D(p[0], p[1], 1); }
    s += C(140, 173, 3.2) + L(140, 176, 140, 182) + L(137, 179, 143, 179) + P('M136.5 168Q140 171.5 143.5 168');
    s += P('M100 166L104 173L96 173Z') + L(100, 173, 100, 179) + L(97, 176.5, 103, 176.5);
    s += C(100, 212, 4) + L(96, 212, 104, 212);
    s += P('M136 208L144 208L140 215Z');
    s += P('M48 134Q58 150 46 168Q36 186 48 204Q56 218 46 236') + D(48, 133, 1.8);
    s += cons([[194, 236], [190, 214], [196, 192], [188, 170], [194, 148]]);
    s += P('M112 131L120 117L128 131', F) + C(120, 115, 3, F) + L(120, 112, 120, 100) + L(117, 104, 123, 104);
    return s;
  };

  // XI Justice
  cards[11] = function () {
    var s = '', cols = [36, 190], i;
    s += hatch(50, 106, 140, 144, 6, 90, op(0.2)) + L(50, 104, 190, 104);
    for (i = 0; i < 2; i++) {
      var x = cols[i];
      s += R(x, 100, 14, 200, F) + hatch(x + 1, 101, 12, 198, 3, 90, op(0.5)) + R(x - 3, 92, 20, 8, F);
    }
    s += spark(60, 82, 2.6) + spark(180, 82, 2.6);
    s += R(72, 252, 96, 46, F) + hatch(73, 253, 94, 44, 3, 0, op(0.3)) + L(40, 300, 200, 300) + L(34, 308, 206, 308, op(0.6));
    s += L(66, 140, 174, 140, sw(1.2)) + D(66, 140, 1.8) + D(174, 140, 1.8);
    var pan = L(70, 140, 58, 190) + L(70, 140, 82, 190) + P('M54 190Q70 205 86 190Z', F) + hatchPoly([[58, 192], [82, 192], [70, 200]], 2, 0, op(0.5));
    s += pan + mir(pan);
    s += P('M120 80L124 92L124 220L116 220L116 92Z', F) + L(120, 94, 120, 216, op(0.5));
    s += R(102, 220, 36, 4, F) + R(117, 224, 6, 16, F) + hatch(117.5, 225, 5, 14, 2, 0, op(0.6));
    s += C(120, 245, 4.5, F) + C(120, 245, 1.8, 'fill="' + VERM + '" stroke="none"');
    s += C(120, 140, 3.5, F);
    return s;
  };

  // XII The Hanged Man
  cards[12] = function () {
    var s = '';
    s += L(30, 300, 210, 300) + hatch(34, 302, 172, 14, 4, 60, op(0.35));
    s += R(60, 88, 8, 212, F) + R(172, 88, 8, 212, F) + R(54, 78, 132, 10, F) + hatch(55, 79, 130, 8, 2.6, 0, op(0.4));
    s += E(56, 140, 5, 2, -30) + E(72, 180, 5, 2, 30) + E(56, 230, 5, 2, -30) + E(184, 150, 5, 2, 30) + E(168, 210, 5, 2, -30) + E(80, 74, 5, 2, -20) + E(160, 74, 5, 2, 20);
    s += rays(120, 242, 20, 30, 16, 0, op(0.6)) + C(120, 242, 16);
    s += L(120, 88, 120, 104, sw(1.2));
    s += P('M122 168L146 146L124 128', sw(1.5));
    s += P('M117 104L123 104L123 172L117 172Z', F);
    s += P('M108 226L92 208L112 190') + P('M132 226L148 208L128 190');
    s += P('M112 170L128 170L134 230L106 230Z', F) + L(113, 178, 127, 178);
    s += C(120, 242, 9, F);
    return s;
  };

  // XIII Death
  cards[13] = function () {
    var s = '', i;
    s += C(120, 122, 36, op(0.4)) + rays(120, 122, 38, 42, 30, 0, op(0.4));
    for (i = 0; i < 5; i++) {
      var a = -54 + i * 72, t = pol(120, 122, 32, a), b1 = pol(120, 122, 20, a - 14), b2 = pol(120, 122, 20, a + 14);
      s += P(poly([b1, t, b2], true), F);
    }
    for (i = 0; i < 5; i++) { var p = pol(120, 122, 12, -90 + i * 72); s += C(p[0], p[1], 12, F); }
    for (i = 0; i < 5; i++) { var q = pol(120, 122, 5.5, -54 + i * 72); s += C(q[0], q[1], 6.5, F); }
    s += C(120, 122, 3.5, F) + D(120, 122, 1.4);
    s += spark(52, 92, 2.6) + spark(188, 92, 2.6) + D(70, 176) + D(170, 176) + D(120, 186);
    s += L(30, 272, 210, 272);
    s += rays(120, 272, 28, 44, 10, 0, op(0.7), 198, 342) + P('M96 272A24 24 0 0 1 144 272', F) + P('M104 272A16 16 0 0 1 136 272', op(0.6));
    s += tower(44, 196, 22, 76) + tower(174, 196, 22, 76);
    s += wavy(70, 170, 282, 1.6, 12) + wavy(58, 182, 292, 1.6, 12, op(0.75)) + wavy(46, 194, 302, 1.6, 12, op(0.55)) + wavy(34, 206, 312, 1.6, 12, op(0.4));
    return s;
  };

  // XIV Temperance
  cards[14] = function () {
    var s = '';
    var wing = P('M110 146Q80 104 60 128Q62 150 74 162Q86 180 106 186Z', F) + P('M106 156Q84 132 68 134M106 168Q86 152 72 152M106 178Q90 168 80 170', op(0.55));
    s += wing + mir(wing);
    s += C(120, 128, 14, op(0.8)) + figure(120, 128, 116) + D(120, 125, 1.4);
    s += R(114, 154, 12, 12) + P('M120 156L125 164L115 164Z');
    s += L(105, 149, 94, 170) + P('M86 165L98 165L96 176L88 176Z', F);
    s += L(135, 149, 148, 198) + P('M143 200L155 200L153 210L145 210Z', F);
    s += P('M98 168Q130 168 146 200', sw(1.2)) + P('M97 173Q126 175 144 202', op(0.5));
    s += L(112, 244, 106, 266) + L(128, 244, 132, 254);
    s += E(72, 274, 40, 12, 0, F) + wavy(44, 100, 270, 1.4, 10, op(0.6)) + wavy(40, 104, 276, 1.4, 10, op(0.5)) + wavy(48, 96, 282, 1.4, 10, op(0.4));
    s += P('M150 316Q200 300 172 286Q150 274 182 262', op(0.75)) + P('M162 316Q210 302 182 287Q162 276 188 264', op(0.5));
    s += rays(190, 252, 12, 17, 6, 0, op(0.7), 205, 335) + P('M181 252A9 9 0 0 1 199 252', F);
    s += P('M156 270L174 250L186 260L198 246L210 256L210 270', F);
    s += L(44, 254, 44, 236) + P('M40 236Q44 226 48 236M44 234L44 226') + L(56, 258, 56, 244) + P('M52 244Q56 234 60 244');
    return s;
  };

  // XV The Devil
  cards[15] = function () {
    var s = '';
    s += C(120, 92, 22) + C(120, 92, 25, op(0.4)) + pentagram(120, 92, 20, 180, sw(1.1));
    var wing = P('M110 150Q84 124 44 136L56 146L46 158L62 162L56 176Q86 164 108 172Z', F) + P('M106 152L56 146M106 160L62 162M106 168L56 176', op(0.45));
    s += wing + mir(wing);
    var horn = P('M110 136Q94 126 98 108', sw(1.4));
    s += horn + mir(horn);
    s += P('M108 152L132 152L136 188L104 188Z', F);
    s += C(120, 142, 11, F) + D(116, 140, 1.2) + D(124, 140, 1.2) + P('M114 150L120 162L126 150', F);
    s += L(132, 158, 148, 140) + P('M148 140L146 132M148 140L151 132M148 140L154 135', sw(0.8));
    s += L(106, 160, 90, 196, sw(1.2)) + P('M90 196Q85 204 90 211Q95 204 90 196Z', 'stroke="' + VERM + '"');
    s += R(98, 188, 44, 32, F) + hatch(99, 189, 42, 30, 3, 0, op(0.45)) + C(120, 206, 4, F);
    var ch = '', i;
    for (i = 1; i <= 8; i++) { var p = qpt([117, 209], [92, 222], [76, 252], i / 8); ch += C(p[0], p[1], 1.5, sw(0.7)); }
    s += ch + mir(ch);
    var tail = P('M84 298Q96 292 92 280') + flame(92, 277, 0.5, GF) + figure(72, 248, 60) + P('M68 243L66 238M76 243L78 238');
    s += tail + mir(tail);
    s += L(30, 308, 210, 308) + hatch(34, 310, 172, 6, 3, 60, op(0.35));
    return s;
  };

  // XVI The Tower
  cards[16] = function () {
    var s = '', y, d = '';
    s += cloud(56, 76, 0.9);
    s += P('M64 318L76 298L96 290L144 290L164 298L176 318', F) + hatchPoly([[76, 298], [96, 290], [144, 290], [164, 298], [176, 318], [64, 318]], 3.5, 60, op(0.4));
    s += P('M100 290L104 122L136 122L140 290Z', F);
    for (y = 132; y < 290; y += 10) {
      var w = 16 + (y - 122) / 168 * 4;
      d += 'M' + n(120 - w) + ' ' + y + 'L' + n(120 + w) + ' ' + y;
    }
    s += P(d, op(0.35));
    s += P('M98 124L98 112L106 112L106 117L114 117L114 112L126 112L126 117L134 117L134 112L142 112L142 124Z', F);
    s += arch(120, 160, 8, 16, F) + arch(112, 208, 8, 16, F) + arch(128, 250, 8, 16, F);
    s += flame(120, 140, 0.9, op(0.8)) + flame(106, 192, 0.8, op(0.8)) + flame(134, 234, 0.8, op(0.8)) + flame(112, 104, 1.2) + flame(126, 102, 1);
    s += P('M48 70L78 92L70 96L104 118', sw(1.6)) + P('M78 92L90 90', op(0.6));
    s += rot(P('M150 98L150 86L156 92L162 82L168 92L174 86L174 98Z', F) + L(150, 94, 174, 94, op(0.6)), 28, 162, 92);
    var faller = function (x, y) { return P('M' + (x - 4) + ' ' + (y + 7) + 'L' + (x - 12) + ' ' + (y - 2) + 'M' + (x + 4) + ' ' + (y + 7) + 'L' + (x + 12) + ' ' + (y - 2)) + figure(x, y, 34); };
    s += rot(faller(64, 196), 180, 64, 213) + rot(faller(176, 232), 200, 176, 249);
    var yod = [[60, 120], [84, 150], [160, 130], [186, 170], [52, 250], [150, 270], [90, 264], [196, 210], [150, 184], [80, 220]];
    for (var i = 0; i < yod.length; i++) s += tear(yod[i][0], yod[i][1]);
    return s;
  };

  // XVII The Star
  cards[17] = function () {
    var s = '', i;
    s += star(120, 102, 34, 8, 8, 0, sw(1.2)) + star(120, 102, 18, 6, 8, 22.5, op(0.6)) + C(120, 102, 3, F) + D(120, 102, 1.4);
    var sm = [[58, 82], [182, 82], [46, 124], [194, 124], [64, 164], [176, 164], [120, 160]];
    for (i = 0; i < sm.length; i++) s += star(sm[i][0], sm[i][1], 7, 1.8, 8, 0, GF);
    s += L(106, 268, 210, 268);
    s += L(196, 268, 196, 214) + C(196, 206, 9, F) + hatchCircle(196, 206, 8, 3, -45, op(0.4));
    s += P('M32 280Q70 272 108 280', op(0.8)) + wavy(36, 104, 288, 1.4, 10, op(0.6)) + wavy(32, 108, 297, 1.4, 10, op(0.5)) + wavy(36, 104, 306, 1.4, 10, op(0.4)) + wavy(32, 108, 315, 1.4, 10, op(0.3));
    s += P('M81 240Q70 258 74 282', sw(1.1)) + P('M158 240Q170 254 166 268M166 268Q178 274 192 272M166 268Q172 280 186 286', sw(1));
    s += L(122, 244, 142, 256, sw(1.5)) + L(142, 256, 124, 268, sw(1.5)) + L(117, 244, 102, 284, sw(1.5));
    s += P('M114 210L126 210L124 246L116 246Z', F) + C(120, 200, 7, F);
    s += L(114, 214, 90, 236) + L(126, 214, 150, 234);
    s += P('M80 236Q78 248 86 250Q94 248 92 236Z', F) + L(80, 236, 78, 240);
    s += P('M148 236Q146 248 154 250Q162 248 160 236Z', F) + L(160, 236, 162, 240);
    return s;
  };

  // XVIII The Moon
  cards[18] = function () {
    var s = '', i;
    s += rays(120, 106, 30, 44, 16, 0) + rays(120, 106, 30, 37, 16, 11.25, op(0.6));
    s += C(120, 106, 26, F) + crescent(116, 106, 21, 0, op(0.85)) + D(124, 101, 1.3) + P('M120 114Q124 116 128 113', op(0.7));
    var y = [[80, 152], [100, 162], [120, 152], [140, 162], [160, 152], [92, 182], [148, 182]];
    for (i = 0; i < y.length; i++) s += tear(y[i][0], y[i][1]);
    s += P('M62 258L90 222L106 234L124 208L146 234L160 222L184 258', op(0.45));
    s += P('M30 262Q80 250 120 254Q160 250 210 262', F);
    s += tower(38, 180, 18, 80) + tower(184, 180, 18, 80);
    s += P('M112 290Q104 270 116 250Q124 230 118 214') + P('M128 290Q122 270 126 250Q130 230 122 214');
    s += canine(74, 270, 1) + canine(166, 270, -1, op(0.85));
    s += P('M36 288Q120 278 204 288', F);
    s += wavy(44, 196, 296, 1.4, 12, op(0.6)) + wavy(40, 200, 305, 1.4, 12, op(0.45)) + wavy(44, 196, 314, 1.4, 12, op(0.3));
    s += P('M116 292Q108 284 112 278M124 292Q132 284 128 278') + E(120, 297, 4, 7, 0, F) + P('M116 300L124 300M117 304L123 304', op(0.7)) + D(112, 278, 1.2) + D(128, 278, 1.2);
    return s;
  };

  // XIX The Sun
  cards[19] = function () {
    var s = '', i, cx = 120, cy = 128;
    s += rays(cx, cy, 32, 62, 8, 0, sw(1.2)) + rays(cx, cy, 32, 44, 16, 11.25, op(0.45));
    for (i = 0; i < 8; i++) {
      var a = 22.5 + i * 45, d = '';
      for (var k = 0; k <= 12; k++) {
        var r = 32 + k * 2.2, off = Math.sin(k / 12 * Math.PI * 3) * 3, p = pol(cx, cy, r, a), q = pol(0, 0, off, a + 90);
        d += (k ? 'L' : 'M') + n(p[0] + q[0]) + ' ' + n(p[1] + q[1]);
      }
      s += P(d);
    }
    s += C(cx, cy, 28, F) + C(cx, cy, 22, op(0.6)) + C(cx, cy, 12, op(0.4)) + D(cx, cy, 2);
    var fl = [[50, 232], [80, 224], [160, 224], [190, 232]];
    for (i = 0; i < fl.length; i++) {
      var f = fl[i];
      s += L(f[0], f[1], f[0], 246) + rays(f[0], f[1], 4, 9, 12, 0) + C(f[0], f[1], 4, F) + hatchCircle(f[0], f[1], 3.4, 1.6, 45, op(0.8));
    }
    var b = 'M30 255L210 255M30 264L210 264';
    for (var x = 42; x < 210; x += 24) b += 'M' + x + ' 246L' + x + ' 255M' + (x + 12) + ' 255L' + (x + 12) + ' 264M' + x + ' 264L' + x + ' 274';
    s += R(30, 246, 180, 28, F) + P(b, op(0.55));
    s += L(30, 300, 210, 300) + hatch(34, 302, 172, 14, 4, 0, op(0.3));
    s += L(114, 268, 106, 250) + L(126, 268, 134, 250) + figure(120, 256, 44);
    s += P('M120 252Q126 244 132 242', 'stroke="' + VERM + '" stroke-width="1.4"');
    return s;
  };

  // XX Judgement
  cards[20] = function () {
    var s = '', i;
    s += rays(120, 96, 40, 150, 6, 0, op(0.22), 60, 120);
    s += P('M30 254L54 224L72 240L92 220L112 250M128 250L150 220L170 238L186 222L210 254', op(0.45));
    var wg = P('M112 80Q96 66 80 72M112 84Q98 74 86 80', op(0.8));
    s += wg + mir(wg);
    s += cloud(70, 98, 1.25) + cloud(170, 98, 1.25) + cloud(120, 92, 1.5);
    s += L(104, 98, 148, 146, sw(1.3)) + P('M144 144L158 148L152 160Z', F);
    s += L(124, 120, 124, 126) + R(114, 126, 20, 18, F) + L(124, 129, 124, 141, 'stroke="' + VERM + '"') + L(118, 134, 130, 134, 'stroke="' + VERM + '"');
    s += figure(68, 244, 40) + figure(120, 238, 48) + figure(172, 244, 40);
    s += P('M73 251L80 236M63 251L56 236M126 246L134 228M114 246L106 228M177 251L184 236M167 251L160 236');
    s += R(46, 276, 44, 12, F) + R(98, 280, 44, 12, F) + R(150, 276, 44, 12, F);
    s += hatch(47, 281, 42, 6, 2.5, 90, op(0.4)) + hatch(99, 285, 42, 6, 2.5, 90, op(0.4)) + hatch(151, 281, 42, 6, 2.5, 90, op(0.4));
    for (i = 0; i < 4; i++) s += wavy(34, 206, 296 + i * 6.5, 1.4, 12, op(0.65 - i * 0.12));
    return s;
  };

  // XXI The World
  cards[21] = function () {
    var s = '', i, cx = 120, cy = 190, rx = 48, ry = 76;
    var cor = [[46, 82], [194, 82], [46, 298], [194, 298]];
    for (i = 0; i < 4; i++) s += C(cor[i][0], cor[i][1], 13, op(0.7));
    s += C(46, 80, 3.5) + P('M43 84Q36 79 34 86M49 84Q56 79 58 86');
    s += P('M182 81Q188 76 194 84Q200 76 206 81') + D(194, 84, 1.6) + L(194, 86, 194, 92);
    s += C(46, 300, 5) + P('M38 292Q46 300 54 292');
    s += C(194, 298, 4.5) + rays(194, 298, 6, 10, 10, 0, op(0.85));
    s += E(cx, cy, rx, ry, 0, op(0.5));
    for (i = 0; i < 28; i++) {
      var side = i < 14 ? 1 : -1, j = i % 14, t = (-78 + j * 12) * RAD;
      var x = cx + side * rx * Math.cos(t), y = cy + ry * Math.sin(t);
      var tang = Math.atan2(ry * Math.cos(t), -side * rx * Math.sin(t)) / RAD;
      var o = j % 2 ? 3 : -3, nxv = side * Math.cos(t), nyv = Math.sin(t) * rx / ry;
      var len = Math.sqrt(nxv * nxv + nyv * nyv);
      s += E(x + o * nxv / len, y + o * nyv / len, 5.5, 2, tang + 180 + (j % 2 ? 25 : -25), j % 2 ? F : GF.replace('stroke="none"', 'stroke="none" opacity="0.85"'));
    }
    s += P('M110 108L130 120M110 120L130 108', sw(1.2)) + C(120, 114, 2.5, F);
    s += P('M110 260L130 272M110 272L130 260', sw(1.2)) + C(120, 266, 2.5, F);
    s += P('M114 166Q98 192 116 214Q134 236 122 256', op(0.7));
    s += L(120, 212, 122, 252, sw(1.5)) + P('M121 222L136 236L124 246', sw(1.5));
    s += P('M116 163L124 163L127 200L122 214L118 214L113 200Z', F) + C(120, 155, 6, F);
    s += L(116, 168, 98, 180) + L(92, 172, 100, 190, sw(1.2)) + D(92, 172, 1.4) + D(100, 190, 1.4);
    s += L(124, 168, 142, 160) + L(140, 150, 145, 168, sw(1.2)) + D(140, 150, 1.4) + D(145, 168, 1.4);
    return s;
  };

  A.tarotArt = function (id) {
    var k = parseInt(id, 10);
    return cards[k] ? cards[k]() : '';
  };
  A.tarotArtCount = 22;
})();
