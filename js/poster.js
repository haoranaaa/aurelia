/* AURELIA · 9:16 share poster, drawn offline on <canvas> */
(function () {
  'use strict';
  var A = (window.AURELIA = window.AURELIA || {});
  var W = 1080, H = 1920;
  var C = { ink: '#0B0B0A', card: '#141311', ivory: '#EFEAE0', mist: '#9A9386', gold: '#C5A880', cin: '#A83E32' };
  var SERIF_EN = '"Cormorant Garamond", "Cormorant", Georgia, "Noto Serif SC", "Songti SC", serif';
  var SERIF_ZH = '"Noto Serif SC", "Songti SC", "STSong", "SimSun", serif';
  var MONO = 'ui-monospace, "SF Mono", Menlo, monospace';

  function font(lang, size, style, weight) {
    return (style || '') + ' ' + (weight || 400) + ' ' + size + 'px ' + (lang === 'zh' ? SERIF_ZH : SERIF_EN);
  }
  function loadFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var p = Promise.all([
      document.fonts.load('400 40px "Cormorant Garamond"'),
      document.fonts.load('italic 400 40px "Cormorant Garamond"'),
      document.fonts.load('500 40px "Noto Serif SC"', '今日塔罗灵签')
    ]).catch(function () { });
    return Promise.race([p, new Promise(function (r) { setTimeout(r, 1500); })]);
  }
  function loadSvg(svg) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  }
  // tokenise CJK per char, latin per word
  function tokens(text) {
    var out = [], re = /[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF\u3000-\u303F]|[^\s\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF\u3000-\u303F]+|\s+/g, m;
    while ((m = re.exec(text))) out.push(m[0]);
    return out;
  }
  function wrap(ctx, text, maxW) {
    var lines = [], line = '';
    tokens(String(text || '')).forEach(function (tk) {
      var test = line + tk;
      var punct = /^[，。、；：！？”’）》,.;:!?)]$/.test(tk);
      if (punct && !line && lines.length) { lines[lines.length - 1] += tk; return; }
      if (ctx.measureText(test).width > maxW && line.trim()) {
        // keep closing punctuation with previous line
        if (/^[，。、；：！？”’）》,.;:!?)]$/.test(tk)) { lines.push(line + tk); line = ''; return; }
        lines.push(line.trim()); line = /^\s+$/.test(tk) ? '' : tk;
      } else line = test;
    });
    if (line.trim()) lines.push(line.trim());
    return lines;
  }
  function spaced(ctx, text, x, y, spacing, align) { // letter-spaced text
    var chars = Array.from(text), w = 0;
    chars.forEach(function (c) { w += ctx.measureText(c).width + spacing; }); w -= spacing;
    var sx = align === 'center' ? x - w / 2 : x;
    var prev = ctx.textAlign; ctx.textAlign = 'left';
    chars.forEach(function (c) { ctx.fillText(c, sx, y); sx += ctx.measureText(c).width + spacing; });
    ctx.textAlign = prev;
  }
  function star(ctx, x, y, r) {
    var s = r * 0.28; ctx.beginPath();
    ctx.moveTo(x, y - r); ctx.lineTo(x + s, y - s); ctx.lineTo(x + r, y); ctx.lineTo(x + s, y + s);
    ctx.lineTo(x, y + r); ctx.lineTo(x - s, y + s); ctx.lineTo(x - r, y); ctx.lineTo(x - s, y - s); ctx.closePath(); ctx.fill();
  }
  function grain(ctx) {
    try {
      var img = ctx.getImageData(0, 0, W, H), d = img.data, seed = 1234567;
      for (var i = 0; i < d.length; i += 4) {
        seed = (seed * 1103515245 + 12345) & 0x7fffffff;
        var n = ((seed >> 16) & 255) / 255 - 0.5;
        var v = n * 13; d[i] += v; d[i + 1] += v; d[i + 2] += v * 0.9;
      }
      ctx.putImageData(img, 0, 0);
    } catch (e) { /* tainted or unsupported: skip grain */ }
  }
  function frame(ctx) {
    ctx.strokeStyle = C.gold;
    ctx.globalAlpha = 0.85; ctx.lineWidth = 2; ctx.strokeRect(48, 48, W - 96, H - 96);
    ctx.globalAlpha = 0.4; ctx.lineWidth = 1; ctx.strokeRect(64, 64, W - 128, H - 128);
    ctx.globalAlpha = 1; ctx.fillStyle = C.gold;
    [[64, 64], [W - 64, 64], [64, H - 64], [W - 64, H - 64]].forEach(function (p) { star(ctx, p[0], p[1], 13); });
    // top & bottom crests
    ctx.globalAlpha = 0.6; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W / 2 - 60, 64); ctx.lineTo(W / 2, 84); ctx.lineTo(W / 2 + 60, 64); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W / 2 - 60, H - 64); ctx.lineTo(W / 2, H - 84); ctx.lineTo(W / 2 + 60, H - 64); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function divider(ctx, y, half) {
    half = half || 170;
    ctx.strokeStyle = C.gold; ctx.globalAlpha = 0.55; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W / 2 - half, y); ctx.lineTo(W / 2 - 22, y); ctx.moveTo(W / 2 + 22, y); ctx.lineTo(W / 2 + half, y); ctx.stroke();
    ctx.globalAlpha = 1; ctx.fillStyle = C.gold; star(ctx, W / 2, y, 11);
  }
  function rays(ctx, cx, cy, r1, r2, n, alpha) {
    ctx.save(); ctx.strokeStyle = C.gold; ctx.globalAlpha = alpha; ctx.lineWidth = 1;
    for (var i = 0; i < n; i++) { var a = i * Math.PI * 2 / n; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke(); }
    ctx.restore();
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function seal(ctx, x, y, size, chars) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06);
    ctx.fillStyle = C.cin; roundRect(ctx, -size / 2, -size / 2, size, size, 6); ctx.fill();
    ctx.strokeStyle = 'rgba(243,230,214,.6)'; ctx.lineWidth = 2; roundRect(ctx, -size / 2 + 7, -size / 2 + 7, size - 14, size - 14, 3); ctx.stroke();
    ctx.fillStyle = '#F3E6D6'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '600 ' + Math.round(size * 0.32) + 'px ' + SERIF_ZH;
    var q = size * 0.22;
    var pos = [[q, -q], [q, q], [-q, -q], [-q, q]]; // traditional right-to-left columns
    chars.forEach(function (c, i) { if (pos[i]) ctx.fillText(c, pos[i][0], pos[i][1]); });
    ctx.restore();
  }

  // ---------- art blocks (region y 300 .. 1130) ----------
  function artTarot(ctx, d, done) {
    var cw = 450, ch = 750, x = (W - cw) / 2, y = 320;
    rays(ctx, W / 2, y + ch / 2, 330, 420, 96, 0.18);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24;
    ctx.fillStyle = C.card; roundRect(ctx, x, y, cw, ch, 14); ctx.fill();
    ctx.restore();
    var svg = A.faceSVG ? A.faceSVG(d.artSvg) : null;
    if (!svg) return done();
    // ensure the svg uses fonts that exist inside an <img> context
    return loadSvg(svg).then(function (img) {
      if (img) {
        ctx.save();
        if (d.rev) { ctx.translate(x + cw / 2, y + ch / 2); ctx.rotate(Math.PI); ctx.translate(-(x + cw / 2), -(y + ch / 2)); }
        ctx.drawImage(img, x, y, cw, ch);
        ctx.restore();
      }
      ctx.strokeStyle = C.gold; ctx.globalAlpha = 0.5; ctx.lineWidth = 1; roundRect(ctx, x - 14, y - 14, cw + 28, ch + 28, 20); ctx.stroke(); ctx.globalAlpha = 1;
    });
  }
  function artLot(ctx, d) {
    var cx = W / 2;
    // hairline arch
    ctx.strokeStyle = C.gold; ctx.globalAlpha = 0.45; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(250, 1110); ctx.lineTo(250, 600); ctx.arc(cx, 600, 290, Math.PI, 0); ctx.lineTo(830, 1110); ctx.stroke();
    ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.moveTo(266, 1110); ctx.lineTo(266, 600); ctx.arc(cx, 600, 274, Math.PI, 0); ctx.lineTo(814, 1110); ctx.stroke();
    ctx.globalAlpha = 1;
    seal(ctx, cx, 420, 120, [d.seal[0], d.seal[1], '灵', '签']);
    // vertical poem, right-to-left
    ctx.fillStyle = C.ivory; ctx.font = '500 58px ' + SERIF_ZH; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    var cols = d.poem, gap = 112, startX = cx + gap * 1.5;
    cols.forEach(function (line, i) {
      var chars = Array.from(line), x = startX - i * gap;
      chars.forEach(function (c, j) { ctx.fillText(c, x, 580 + j * 72); });
    });
    ctx.textBaseline = 'alphabetic';
  }
  function artBazi(ctx, d) {
    var cx = W / 2, top = 360;
    var colW = 180, x0 = cx - colW * 1.5;
    ctx.textAlign = 'center';
    d.pillars.forEach(function (gz, i) {
      var x = x0 + i * colW;
      ctx.fillStyle = C.mist; ctx.font = '400 24px ' + (d.lang === 'zh' ? SERIF_ZH : MONO);
      spaced(ctx, d.pillarLabels[i].toUpperCase(), x, top, d.lang === 'zh' ? 8 : 4, 'center');
      ctx.fillStyle = i === 2 ? C.gold : C.ivory; ctx.font = '500 110px ' + SERIF_ZH;
      ctx.fillText(gz.charAt(0), x, top + 140); ctx.fillText(gz.charAt(1), x, top + 270);
      if (i > 0) { ctx.strokeStyle = C.gold; ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.moveTo(x - colW / 2, top - 30); ctx.lineTo(x - colW / 2, top + 310); ctx.stroke(); ctx.globalAlpha = 1; }
    });
    ctx.strokeStyle = C.gold; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(x0 + 2 * colW, top + 100, 80, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
    // radar
    var rcx = cx, rcy = 890, R = 135, keys = ['wood', 'fire', 'earth', 'metal', 'water'];
    var mx = Math.max(40, Math.max.apply(null, keys.map(function (k) { return d.elements[k]; })));
    function pt(i, r) { var a = -Math.PI / 2 + i * Math.PI * 2 / 5; return [rcx + Math.cos(a) * r, rcy + Math.sin(a) * r]; }
    ctx.strokeStyle = C.gold; ctx.lineWidth = 1;
    [0.33, 0.66, 1].forEach(function (f) { ctx.globalAlpha = f === 1 ? 0.55 : 0.22; ctx.beginPath(); keys.forEach(function (k, i) { var p = pt(i, R * f); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.stroke(); });
    ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(197,168,128,.15)'; ctx.lineWidth = 2;
    ctx.beginPath(); keys.forEach(function (k, i) { var p = pt(i, Math.max(8, R * d.elements[k] / mx)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 1;
    keys.forEach(function (k, i) {
      var p = pt(i, R + 44);
      ctx.fillStyle = C.ivory; ctx.font = (d.lang === 'zh' ? '500 34px ' + SERIF_ZH : '500 30px ' + SERIF_EN); ctx.fillText(d.elNames[i], p[0], p[1] + 6);
      ctx.fillStyle = C.mist; ctx.font = '400 20px ' + MONO; ctx.fillText(Math.round(d.elements[k]) + '%', p[0], p[1] + 34);
    });
  }
  function artZodiac(ctx, d) {
    var cx = W / 2, cy = 600;
    ctx.strokeStyle = C.gold; ctx.lineWidth = 1;
    ctx.globalAlpha = 0.45; ctx.beginPath(); ctx.arc(cx, cy, 250, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 0.25; ctx.beginPath(); ctx.arc(cx, cy, 236, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    rays(ctx, cx, cy, 252, 272, 120, 0.35);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="480" height="480"><g fill="none" stroke="#C5A880" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">' + d.glyph + '</g></svg>';
    return loadSvg(svg).then(function (img) {
      if (img) ctx.drawImage(img, cx - 210, cy - 210, 420, 420);
      // energy bars
      var y = 950;
      d.energies.forEach(function (e, i) {
        var yy = y + i * 62, x0 = 270, x1 = 810;
        ctx.textAlign = 'left'; ctx.fillStyle = C.mist; ctx.font = (d.lang === 'zh' ? '400 26px ' + SERIF_ZH : '400 22px ' + MONO);
        spaced(ctx, d.lang === 'zh' ? e[0] : e[0].toUpperCase(), 170, yy + 8, d.lang === 'zh' ? 6 : 3);
        ctx.strokeStyle = C.gold; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke();
        ctx.globalAlpha = 1; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, yy); var xe = x0 + (x1 - x0) * e[1] / 100; ctx.lineTo(xe, yy); ctx.stroke(); ctx.lineWidth = 1;
        ctx.fillStyle = C.gold; star(ctx, xe, yy, 9);
        ctx.textAlign = 'right'; ctx.font = '400 24px ' + MONO; ctx.fillText(String(e[1]), 910, yy + 8);
      });
      ctx.textAlign = 'center';
    });
  }

  function render(canvas, d) {
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    canvas.width = W; canvas.height = H;
    var zh = d.lang === 'zh';
    return loadFonts().then(function () {
      // background
      ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
      var g = ctx.createRadialGradient(W / 2, 560, 40, W / 2, 560, 900);
      g.addColorStop(0, 'rgba(197,168,128,.10)'); g.addColorStop(1, 'rgba(197,168,128,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // faint star field
      var s = 99;
      for (var i = 0; i < 140; i++) { s = (s * 16807) % 2147483647; var x = s % W; s = (s * 16807) % 2147483647; var y = s % H; s = (s * 16807) % 2147483647; ctx.globalAlpha = 0.1 + (s % 100) / 300; ctx.fillStyle = C.gold; ctx.fillRect(x, y, 2, 2); }
      ctx.globalAlpha = 1;
      grain(ctx);
      frame(ctx);
      // header
      ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = C.gold; ctx.font = '500 38px ' + SERIF_EN; spaced(ctx, 'AURELIA', W / 2, 160, 16, 'center');
      ctx.fillStyle = C.mist; ctx.font = '400 21px ' + (zh ? SERIF_ZH : MONO); spaced(ctx, d.date, W / 2, 206, zh ? 3 : 3, 'center');
      ctx.fillStyle = C.ivory; ctx.font = zh ? '500 28px ' + SERIF_ZH : '400 22px ' + MONO;
      spaced(ctx, zh ? d.eyebrow : d.eyebrow.toUpperCase(), W / 2, 268, zh ? 12 : 5, 'center');
      var art = d.kind === 'tarot' ? artTarot(ctx, d, function () { }) : d.kind === 'lot' ? artLot(ctx, d) : d.kind === 'bazi' ? artBazi(ctx, d) : artZodiac(ctx, d);
      return Promise.resolve(art);
    }).then(function () {
      ctx.textAlign = 'center';
      var y = d.kind === 'zodiac' ? 1215 : 1205;
      // title
      ctx.fillStyle = C.ivory;
      var tsize = zh ? 72 : 78;
      ctx.font = font(d.lang, tsize, '', 500);
      while ((ctx.measureText(d.title).width * (zh ? 1.12 : 1)) > 840 && tsize > 38) { tsize -= 4; ctx.font = font(d.lang, tsize, '', 500); }
      if (zh) spaced(ctx, d.title, W / 2, y, Math.round(tsize * 0.12), 'center'); else ctx.fillText(d.title, W / 2, y);
      // subtitle
      ctx.fillStyle = C.gold; ctx.font = zh ? '400 30px ' + SERIF_ZH : 'italic 400 34px ' + SERIF_EN;
      var sub = wrap(ctx, d.subtitle, 820);
      sub.slice(0, 2).forEach(function (l, i) { ctx.fillText(l, W / 2, y + 62 + i * 44); });
      y += 62 + Math.min(sub.length, 2) * 44 + 30;
      divider(ctx, y);
      y += 74;
      // english poem for lots
      if (d.poemEn) {
        ctx.fillStyle = C.ivory; ctx.font = 'italic 400 38px ' + SERIF_EN;
        d.poemEn.forEach(function (l, i) { ctx.fillText(l, W / 2, y + i * 52); });
        y += d.poemEn.length * 52 + 20;
      }
      // quote
      if (d.quote) {
        ctx.fillStyle = C.ivory;
        ctx.font = zh ? '500 44px ' + SERIF_ZH : 'italic 400 50px ' + SERIF_EN;
        var q = wrap(ctx, '“' + d.quote + '”', 820);
        var lh = zh ? 72 : 64;
        q.slice(0, 4).forEach(function (l, i) { ctx.fillText(l, W / 2, y + i * lh); });
        y += Math.min(q.length, 4) * lh + 18;
      }
      // detail lines
      ctx.fillStyle = C.mist; ctx.font = zh ? '400 27px ' + SERIF_ZH : '400 28px ' + SERIF_EN;
      (d.lines || []).forEach(function (line) {
        if (!line || y > 1700) return;
        wrap(ctx, line, 840).slice(0, 2).forEach(function (l) { if (y <= 1712) { ctx.fillText(l, W / 2, y); y += 44; } });
        y += 6;
      });
      // footer
      ctx.strokeStyle = C.gold; ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(300, 1742); ctx.lineTo(780, 1742); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = C.gold; ctx.font = '400 20px ' + MONO;
      spaced(ctx, 'HAORANAAA.GITHUB.IO/AURELIA', W / 2, 1778, 3.2, 'center');
      ctx.fillStyle = C.mist; ctx.font = '400 18px ' + MONO;
      spaced(ctx, 'FOR ENTERTAINMENT & SELF-REFLECTION PURPOSES ONLY', W / 2, 1814, 2.2, 'center');
      ctx.font = '400 21px ' + SERIF_ZH; spaced(ctx, '仅供娱乐与自我探索', W / 2, 1848, 6, 'center');
    });
  }

  function download(canvas, filename) {
    return new Promise(function (resolve, reject) {
      function viaUrl(url, revoke) {
        var a = document.createElement('a'); a.href = url; a.download = filename; a.rel = 'noopener';
        document.body.appendChild(a); a.click(); a.remove();
        if (revoke) setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        resolve();
      }
      try {
        if (canvas.toBlob) {
          canvas.toBlob(function (blob) {
            if (!blob) { try { viaUrl(canvas.toDataURL('image/png')); } catch (e) { reject(e); } return; }
            viaUrl(URL.createObjectURL(blob), true);
          }, 'image/png');
        } else viaUrl(canvas.toDataURL('image/png'));
      } catch (e) { reject(e); }
    });
  }

  A.Poster = { render: render, download: download, W: W, H: H };
})();
