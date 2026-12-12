/* AURELIA · application logic (classic script, works on file:// and http://) */
(function () {
  'use strict';
  var A = (window.AURELIA = window.AURELIA || {});
  var GOLD = '#C5A880';

  // ---------- helpers ----------
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem('aurelia.' + k)); localStorage.setItem('aurelia.' + k, JSON.stringify(v)); } catch (e) { return null; } }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function pick(arr, r) { return arr[Math.floor(r() * arr.length)]; }
  function shuffle(arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function isMobile() { return window.matchMedia('(max-width: 640px)').matches; }

  function detectInitialLang() {
    try {
      var q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'en' || q === 'zh') return q;
    } catch (e) {}
    var saved = store('lang');
    if (saved === 'en' || saved === 'zh') return saved;
    var navLang = (typeof navigator !== 'undefined' && (navigator.language || (navigator.languages && navigator.languages[0]))) || 'zh';
    return /^zh\b/i.test(navLang) ? 'zh' : 'en';
  }

  var state = {
    lang: detectInitialLang(),
    tarot: { mode: 'daily', theme: 'general', wish: '', order: [], drawn: [], phase: 'idle' },
    bazi: null, lot: null, zodiac: null, syn: null, posterKind: null
  };
  function t(key, vars) {
    var s = (A.STR[state.lang] && A.STR[state.lang][key]) || A.STR.zh[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    return s;
  }
  function L(o) { return o ? (o[state.lang] != null ? o[state.lang] : o.zh) : ''; }
  A.t = t; A.L = L; A.state = state;

  var toastTimer;
  function toast(msg) {
    var el = $('#toast'); el.textContent = msg; el.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }
  A.toast = toast;

  // ---------- dates & moon ----------
  var ROMAN_M = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function moonPhase(d) {
    var jd = d.getTime() / 86400000 + 2440587.5;
    var age = ((jd - 2451550.1) % 29.530588 + 29.530588) % 29.530588;
    return Math.floor(age / 29.530588 * 8 + 0.5) % 8;
  }
  function dateLine(short) {
    var d = new Date(), mp = t('moon.' + moonPhase(d));
    if (state.lang === 'zh') {
      var wk = '日一二三四五六'.charAt(d.getDay());
      return short ? d.getFullYear() + ' · ' + ROMAN_M[d.getMonth()] + ' · ' + d.getDate() + ' · ' + mp
        : d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日 · 星期' + wk + ' · ' + mp;
    }
    var days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    var mons = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    return (short ? '' : days[d.getDay()] + ' · ') + d.getDate() + ' ' + mons[d.getMonth()] + ' ' + d.getFullYear() + ' · ' + mp.toUpperCase();
  }
  A.dateLine = dateLine;

  // ---------- tarot svg ----------
  function lattice(x0, y0, x1, y1, step) { // diamond lattice clipped to rect
    var out = '';
    for (var c = -(y1 - y0); c <= (x1 - x0); c += step) {
      // line x - x0 = (y - y0) + c   (slope +1) and mirrored slope -1
      var p = [], q = [];
      [[x0 + c, y0], [x1, y0 + (x1 - x0 - c)], [x0, y0 - c], [x0 + c + (y1 - y0), y1]].forEach(function (pt) {
        if (pt[0] >= x0 - .01 && pt[0] <= x1 + .01 && pt[1] >= y0 - .01 && pt[1] <= y1 + .01) p.push(pt);
      });
      if (p.length >= 2) {
        p.sort(function (a, b) { return a[1] - b[1]; });
        var a = p[0], b = p[p.length - 1];
        out += '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '"/>';
        q = [[x0 + x1 - a[0], a[1]], [x0 + x1 - b[0], b[1]]];
        out += '<line x1="' + q[0][0].toFixed(1) + '" y1="' + q[0][1].toFixed(1) + '" x2="' + q[1][0].toFixed(1) + '" y2="' + q[1][1].toFixed(1) + '"/>';
      }
    }
    return out;
  }
  function star4(cx, cy, r) {
    var s = r * 0.28;
    return '<path d="M' + cx + ' ' + (cy - r) + 'L' + (cx + s) + ' ' + (cy - s) + 'L' + (cx + r) + ' ' + cy + 'L' + (cx + s) + ' ' + (cy + s) + 'L' + cx + ' ' + (cy + r) + 'L' + (cx - s) + ' ' + (cy + s) + 'L' + (cx - r) + ' ' + cy + 'L' + (cx - s) + ' ' + (cy - s) + 'Z" fill="' + GOLD + '" stroke="none"/>';
  }
  var BACK_SVG = (function () {
    var cx = 120, cy = 200, s = '';
    s += '<rect width="240" height="400" fill="#141311"/>';
    s += '<g fill="none" stroke="' + GOLD + '" stroke-linecap="round">';
    s += '<g stroke-width=".5" opacity=".22">' + lattice(26, 26, 214, 374, 14) + '</g>';
    s += '<rect x="9" y="9" width="222" height="382" rx="5" stroke-width="1.2"/>';
    s += '<rect x="16" y="16" width="208" height="368" rx="2" stroke-width=".6" opacity=".7"/>';
    s += '<rect x="26" y="26" width="188" height="348" stroke-width=".6" opacity=".5"/>';
    // compass
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="74" fill="#141311" stroke-width=".9"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="68" stroke-width=".5" opacity=".7"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="46" stroke-width=".6"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="20" stroke-width=".7"/>';
    for (var i = 0; i < 72; i++) {
      var a = i * Math.PI / 36, r1 = i % 6 === 0 ? 60 : 64;
      s += '<line x1="' + (cx + Math.cos(a) * r1).toFixed(1) + '" y1="' + (cy + Math.sin(a) * r1).toFixed(1) + '" x2="' + (cx + Math.cos(a) * 68).toFixed(1) + '" y2="' + (cy + Math.sin(a) * 68).toFixed(1) + '" stroke-width=".5" opacity=".8"/>';
    }
    // 8-point compass rose
    var pts = [];
    for (var k = 0; k < 16; k++) {
      var ang = k * Math.PI / 8 - Math.PI / 2, rr = k % 4 === 0 ? 58 : k % 2 === 0 ? 38 : 13;
      pts.push((cx + Math.cos(ang) * rr).toFixed(1) + ',' + (cy + Math.sin(ang) * rr).toFixed(1));
    }
    s += '<polygon points="' + pts.join(' ') + '" stroke-width=".8" fill="#141311"/>';
    for (var m = 0; m < 8; m++) {
      var an = m * Math.PI / 4 - Math.PI / 2, rr2 = m % 2 === 0 ? 58 : 38;
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + Math.cos(an) * rr2).toFixed(1) + '" y2="' + (cy + Math.sin(an) * rr2).toFixed(1) + '" stroke-width=".5"/>';
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="5" stroke-width=".8"/>';
    // crescents top & bottom (mirrored)
    s += '<path d="M106 92a16 16 0 1 0 28 -12a13 13 0 1 1 -28 12z" stroke-width=".9"/>';
    s += '<path d="M134 308a16 16 0 1 0 -28 12a13 13 0 1 1 28 -12z" stroke-width=".9"/>';
    s += '<line x1="120" y1="58" x2="120" y2="72" stroke-width=".6"/><line x1="120" y1="328" x2="120" y2="342" stroke-width=".6"/>';
    s += '<path d="M62 200h-24M178 200h24" stroke-width=".6"/>';
    s += '<circle cx="34" cy="200" r="3" stroke-width=".6"/><circle cx="206" cy="200" r="3" stroke-width=".6"/>';
    s += '</g>';
    s += star4(120, 50, 6) + star4(120, 350, 6) + star4(48, 120, 4) + star4(192, 120, 4) + star4(48, 280, 4) + star4(192, 280, 4);
    [[36, 36], [204, 36], [36, 364], [204, 364]].forEach(function (p) { s += star4(p[0], p[1], 5); });
    [[70, 70], [170, 70], [70, 330], [170, 330], [40, 160], [200, 160], [40, 240], [200, 240]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.2" fill="' + GOLD + '"/>';
    });
    return '<svg viewBox="0 0 240 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + '</svg>';
  })();

  function cardArt(id) { return typeof A.tarotArt === 'function' ? A.tarotArt(id) : ''; }
  function faceSVG(id) {
    var c = A.TAROT[id], name = esc(L(c.name)), zh = state.lang === 'zh';
    var s = '<svg viewBox="0 0 240 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + name + '">';
    s += '<rect width="240" height="400" fill="#141311"/>';
    s += '<g fill="none" stroke="' + GOLD + '">';
    s += '<rect x="9" y="9" width="222" height="382" rx="5" stroke-width="1.2"/>';
    s += '<rect x="16" y="16" width="208" height="368" rx="2" stroke-width=".55" opacity=".7"/>';
    s += '<line x1="30" y1="52" x2="210" y2="52" stroke-width=".55" opacity=".7"/>';
    s += '<line x1="30" y1="330" x2="210" y2="330" stroke-width=".55" opacity=".7"/>';
    s += '<path d="M104 52l16 -5 16 5M104 330l16 5 16 -5" stroke-width=".55" opacity=".8"/>';
    s += '</g>';
    [[23, 23], [217, 23], [23, 377], [217, 377]].forEach(function (p) { s += star4(p[0], p[1], 4); });
    s += '<g fill="none" stroke="' + GOLD + '" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">' + cardArt(id) + '</g>';
    s += '<text x="120" y="40" text-anchor="middle" fill="' + GOLD + '" font-family="Cormorant Garamond, Georgia, serif" font-size="15" letter-spacing="3">' + esc(c.numeral) + '</text>';
    s += '<text x="120" y="' + (zh ? 361 : 359) + '" text-anchor="middle" fill="#EFEAE0" font-family="' + (zh ? 'Noto Serif SC, Songti SC, STSong, serif' : 'Cormorant Garamond, Georgia, serif') + '" font-size="' + (zh ? 19 : (name.length > 15 ? 14.5 : name.length > 12 ? 16 : 18)) + '" letter-spacing="' + (zh ? 6 : (name.length > 12 ? 1 : 2)) + '">' + (zh ? name : name.toUpperCase()) + '</text>';
    s += '</svg>';
    return s;
  }
  function makeCard(id, rev) {
    var el = document.createElement('div');
    el.className = 'tcard' + (rev ? ' rev' : '');
    el.innerHTML = '<div class="back">' + BACK_SVG + '</div>' + (id != null ? '<div class="face">' + faceSVG(id) + '</div>' : '');
    return el;
  }
  A.faceSVG = faceSVG;

  // ---------- tarot flow ----------
  var stage, deckEl, fanEl, slotsEl;
  function needed() { return state.tarot.mode === 'daily' ? 1 : 3; }
  function setHint(key, vars) { var h = $('#stageHint'); h.dataset.key = key; h.dataset.vars = vars ? JSON.stringify(vars) : ''; h.textContent = t(key, vars); }
  function resetTarot() {
    state.tarot.phase = 'idle'; state.tarot.drawn = [];
    fanEl.innerHTML = ''; fanEl.classList.remove('open'); slotsEl.innerHTML = ''; slotsEl.className = 'slots';
    deckEl.innerHTML = ''; deckEl.style.opacity = 1; deckEl.hidden = false;
    for (var i = 0; i < 6; i++) { var c = makeCard(null); c.style.transform = 'translate(' + (i * -1.2) + 'px,' + (i * -1.6) + 'px)'; deckEl.appendChild(c); }
    $('#tarotReading').hidden = true; $('#tarotReading').innerHTML = '';
    $('#shuffleBtn').textContent = t('tarot.shuffle'); $('#shuffleBtn').dataset.i18n = 'tarot.shuffle';
    setHint('tarot.hintIdle');
  }
  function startShuffle() {
    if (state.tarot.phase === 'shuffling') return;
    resetTarot();
    state.tarot.phase = 'shuffling';
    state.tarot.wish = $('#wish').value.trim();
    state.tarot.order = shuffle(A.TAROT.map(function (c) { return c.id; }));
    $('#shuffleBtn').disabled = true;
    setHint('tarot.hintShuffling');
    deckEl.classList.add('shuffling');
    setTimeout(function () {
      deckEl.classList.remove('shuffling');
      deckEl.style.opacity = 0;
      setTimeout(function () { deckEl.hidden = true; }, 400);
      openFan();
      $('#shuffleBtn').disabled = false;
      $('#shuffleBtn').textContent = t('tarot.reshuffle'); $('#shuffleBtn').dataset.i18n = 'tarot.reshuffle';
    }, 2300);
  }
  function openFan() {
    state.tarot.phase = 'picking';
    var n = 22, spread = isMobile() ? 34 : 50;
    fanEl.innerHTML = '';
    for (var i = 0; i < n; i++) {
      var c = makeCard(null);
      c.style.setProperty('--a', (-spread + (2 * spread) * i / (n - 1)).toFixed(2) + 'deg');
      c.style.transitionDelay = (i * 22) + 'ms';
      c.tabIndex = 0; c.setAttribute('role', 'button'); c.dataset.i = i;
      c.setAttribute('aria-label', 'card ' + (i + 1));
      fanEl.appendChild(c);
    }
    requestAnimationFrame(function () { requestAnimationFrame(function () { fanEl.classList.add('open'); }); });
    setTimeout(function () { $$('.tcard', fanEl).forEach(function (c) { c.style.transitionDelay = '0ms'; }); }, 1000);
    hintPick();
  }
  function hintPick() {
    var left = needed() - state.tarot.drawn.length;
    if (needed() === 1) setHint('tarot.hintPick1'); else setHint('tarot.hintPickN', { n: left });
  }
  function pickCard(el) {
    if (state.tarot.phase !== 'picking' || el.classList.contains('taken')) return;
    el.classList.add('taken');
    var id = state.tarot.order[+el.dataset.i];
    state.tarot.drawn.push({ id: id, rev: Math.random() < 0.38, flipped: false });
    if (state.tarot.drawn.length >= needed()) {
      state.tarot.phase = 'placing';
      setTimeout(function () { fanEl.classList.remove('open'); }, 300);
      setTimeout(showSlots, 800);
    } else hintPick();
  }
  function posKeys() { return state.tarot.mode === 'daily' ? ['pos.daily'] : ['pos.past', 'pos.present', 'pos.future']; }
  function slotLabelHTML(d, k) {
    var c = A.TAROT[d.id];
    return '<p class="meta">' + esc(t(k)) + '</p>' + (d.flipped
      ? '<b>' + esc(L(c.name)) + '</b><span class="meta rev-tag">' + esc(d.rev ? t('tarot.reversed') : t('tarot.upright')) + '</span>'
      : '<b>&nbsp;</b><span class="meta">&nbsp;</span>');
  }
  function showSlots() {
    fanEl.innerHTML = '';
    slotsEl.className = 'slots' + (needed() === 3 ? ' three' : '');
    var keys = posKeys();
    state.tarot.drawn.forEach(function (d, i) {
      var slot = document.createElement('div'); slot.className = 'slot';
      var card = makeCard(d.id, d.rev);
      card.style.animationDelay = (i * 140) + 'ms';
      card.tabIndex = 0; card.setAttribute('role', 'button');
      card.addEventListener('click', function () { flip(i); });
      card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(i); } });
      var lab = document.createElement('div'); lab.className = 'slot-label'; lab.innerHTML = slotLabelHTML(d, keys[i]);
      slot.appendChild(card); slot.appendChild(lab); slotsEl.appendChild(slot);
    });
    state.tarot.phase = 'flipping';
    setHint('tarot.hintDone');
  }
  function flip(i) {
    var d = state.tarot.drawn[i];
    if (!d || d.flipped) return;
    d.flipped = true;
    var slot = slotsEl.children[i];
    var card = $('.tcard', slot);
    card.style.animation = 'none';
    card.classList.add('flipped');
    setTimeout(function () { $('.slot-label', slot).innerHTML = slotLabelHTML(d, posKeys()[i]); }, 420);
    if (state.tarot.drawn.every(function (x) { return x.flipped; })) {
      state.tarot.phase = 'done';
      setHint('tarot.hintRead');
      trackEvent('reading_complete', { source: 'tarot', onceKey: 'read.tarot' });
      setTimeout(function () {
        renderReading();
        var r = $('#tarotReading');
        var top = r.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }, 1100);
    }
  }
  function refreshTarotLang() {
    var keys = posKeys();
    $$('.slot', slotsEl).forEach(function (slot, i) {
      var d = state.tarot.drawn[i]; if (!d) return;
      var f = $('.face', slot); if (f) f.innerHTML = faceSVG(d.id);
      $('.slot-label', slot).innerHTML = slotLabelHTML(d, keys[i]);
    });
    var h = $('#stageHint'); if (h.dataset.key) h.textContent = t(h.dataset.key, h.dataset.vars ? JSON.parse(h.dataset.vars) : null);
    if (state.tarot.phase === 'done') renderReading();
  }

  function payTeaser(src) {
    return '<div class="panel pay rv in">' +
      '<div><span class="tag">' + esc(t('pay.badge')) + '</span>' +
      '<h4>' + esc(t('pay.title')) + '</h4>' +
      '<p>' + esc(t('pay.lede')) + '</p>' +
      '<div class="actions" style="justify-content:flex-start;align-items:center"><button class="btn primary" type="button" data-pay="' + src + '">' + esc(t('pay.cta')) + '</button>' +
      '<span class="pay-price">' + esc(t('pay.early')) + '</span></div></div>' +
      '<div class="pay-blur" aria-hidden="true"><p>' + esc(t('pay.preview1')) + '</p><p>' + esc(t('pay.preview2')) + '</p><p>' + esc(t('pay.preview3')) + '</p></div>' +
      '</div>';
  }

  function renderReading() {
    var tr = state.tarot, box = $('#tarotReading');
    var theme = tr.theme, keys = posKeys();
    var html = '<div class="reading-head"><p class="meta">' + esc(dateLine(true)) + '</p><h3>' + esc(t('tarot.readingTitle')) + '</h3>' +
      (tr.wish ? '<p class="wish">' + esc(t('tarot.yourWish')) + '“' + esc(tr.wish) + '”</p>' : '') + '</div>';
    if (tr.drawn.length === 3) {
      var ups = tr.drawn.filter(function (d) { return !d.rev; }).length;
      var sum = (ups >= 2 ? t('tarot.sumUp', { u: ups }) : ups === 1 ? t('tarot.sumMixed') : t('tarot.sumRev'));
      sum += t('tarot.sumTail', { a: L(A.TAROT[tr.drawn[0].id].name), b: L(A.TAROT[tr.drawn[1].id].name), c: L(A.TAROT[tr.drawn[2].id].name) });
      html += '<div class="panel"><p class="label" style="color:var(--gold);margin:0 0 6px">' + esc(t('tarot.spreadSum')) + '</p><p class="prose" style="margin:0">' + esc(sum) + '</p></div>';
    }
    tr.drawn.forEach(function (d, i) {
      var c = A.TAROT[d.id], o = d.rev ? 'rev' : 'up';
      html += '<article class="panel rcard">' +
        '<div class="mini"><div class="tcard' + (d.rev ? ' rev' : '') + '"><div class="face" style="transform:none">' + faceSVG(d.id) + '</div></div></div>' +
        '<div><p class="meta">' + esc(t(keys[i])) + ' · ' + esc(c.numeral) + ' · ' + esc(L(c.astro)) + '</p>' +
        '<div class="rtitle"><h4>' + esc(L(c.name)) + '</h4><span class="tag">' + esc(d.rev ? t('tarot.reversed') : t('tarot.upright')) + '</span></div>' +
        '<div class="kw">' + L(c.keywords[o]).map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>' +
        '<p class="prose dropcap">' + esc(L(c[o])) + '</p>' +
        '<div class="subnote">' +
        (theme !== 'general' ? '<p><span class="label">' + esc(t('tarot.themeLabel', { t: t('theme.' + theme) })) + '</span>' + esc(L(c.theme[theme][o])) + '</p>' : '') +
        '<p><span class="label">' + esc(t('tarot.advice')) + '</span>' + esc(L(c.advice[o])) + '</p>' +
        '</div></div></article>';
    });
    var main = A.TAROT[tr.drawn[tr.drawn.length === 3 ? 2 : 0].id];
    html += '<p class="quote-line">“' + esc(L(main.quote)) + '”</p>';
    html += '<div class="actions"><button class="btn primary" type="button" data-poster="tarot">' + esc(t('common.poster')) + '</button>' +
      '<button class="btn ghost" type="button" id="againTarot">' + esc(t('tarot.reshuffle')) + '</button></div>';
    html += payTeaser('tarot');
    box.innerHTML = html; box.hidden = false;
    $('#againTarot').addEventListener('click', function () { $('#tarot').scrollIntoView({ behavior: 'smooth' }); setTimeout(startShuffle, 500); });
    state.posterKind = 'tarot';
  }

  function initTarot() {
    stage = $('#tarotStage'); deckEl = $('#deck'); fanEl = $('#fan'); slotsEl = $('#slots');
    $('#shuffleBtn').addEventListener('click', startShuffle);
    fanEl.addEventListener('click', function (e) { var c = e.target.closest('.tcard'); if (c) pickCard(c); });
    fanEl.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('tcard')) { e.preventDefault(); pickCard(e.target); } });
    segment($('#tarotMode'), function (v) { if (v === state.tarot.mode) return; state.tarot.mode = v; resetTarot(); });
    segment($('#tarotTheme'), function (v) { state.tarot.theme = v; if (state.tarot.phase === 'done') renderReading(); });
    resetTarot();
  }
  function segment(el, cb) {
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', el).forEach(function (x) { x.classList.toggle('on', x === b); });
      cb(b.dataset.v);
    });
  }

  // ---------- BaZi ----------
  function initBazi() {
    var y = $('#bzYear'), m = $('#bzMonth'), d = $('#bzDay');
    var nowY = new Date().getFullYear();
    for (var i = nowY; i >= 1930; i--) y.add(new Option(String(i), i));
    for (var j = 1; j <= 12; j++) m.add(new Option(String(j), j));
    y.value = 1995; m.value = 6;
    function fillDays() {
      var keep = +d.value || 15, max = new Date(+y.value, +m.value, 0).getDate();
      d.innerHTML = ''; for (var k = 1; k <= max; k++) d.add(new Option(String(k), k));
      d.value = Math.min(keep, max);
    }
    y.addEventListener('change', fillDays); m.addEventListener('change', fillDays);
    fillDays(); d.value = 15;
    fillHours();
    $('#bzHour').value = '6';
    $('#baziForm').addEventListener('submit', function (e) {
      e.preventDefault();
      state.bazi = A.BAZI.compute({ year: y.value, month: m.value, day: d.value, hour: $('#bzHour').value });
      store('bazi', { year: y.value, month: m.value, day: d.value, hour: $('#bzHour').value });
      trackEvent('reading_complete', { source: 'bazi', onceKey: 'read.bazi' });
      renderBazi(true);
    });
    var saved = store('bazi');
    if (saved && saved.year) { y.value = saved.year; m.value = saved.month; fillDays(); d.value = saved.day; $('#bzHour').value = saved.hour; }
  }
  function fillHours() {
    var h = $('#bzHour'), v = h.value;
    h.innerHTML = '';
    A.BAZI.HOURS.forEach(function (o) { h.add(new Option(L(o), o.v)); });
    if (v) h.value = v;
  }
  function elName(k) { return t('el.' + k); }
  function radarSVG(pct) {
    var order = A.BAZI.EL_ORDER, cx = 160, cy = 160, R = 112;
    var mx = Math.max(40, Math.max.apply(null, order.map(function (k) { return pct[k]; })));
    function pt(i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; }
    var s = '<svg class="radar" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(t('east.elements')) + '"><g fill="none" stroke="' + GOLD + '">';
    s += '<circle cx="160" cy="160" r="140" stroke-width=".5" opacity=".35"/><circle cx="160" cy="160" r="146" stroke-width=".5" opacity=".2" stroke-dasharray="1 4"/>';
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      s += '<polygon points="' + order.map(function (k, i) { return pt(i, R * f).map(function (n) { return n.toFixed(1); }).join(','); }).join(' ') + '" stroke-width=".5" opacity="' + (f === 1 ? .6 : .25) + '"/>';
    });
    order.forEach(function (k, i) { var p = pt(i, R); s += '<line x1="160" y1="160" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke-width=".5" opacity=".3"/>'; });
    // generating cycle star (pentagram = controlling cycle)
    s += '<polygon points="' + [0, 2, 4, 1, 3].map(function (i) { return pt(i, R).map(function (n) { return n.toFixed(1); }).join(','); }).join(' ') + '" stroke-width=".4" opacity=".18" stroke-dasharray="2 3"/>';
    var poly = order.map(function (k, i) { return pt(i, Math.max(6, R * pct[k] / mx)); });
    s += '<polygon class="rpoly" points="' + poly.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="rgba(197,168,128,.13)" stroke-width="1.2" style="transform-origin:160px 160px;animation:rise 1.2s var(--ease) both"/>';
    s += '</g>';
    poly.forEach(function (p) { s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.6" fill="' + GOLD + '"/>'; });
    order.forEach(function (k, i) {
      var p = pt(i, R + 26);
      s += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 6).toFixed(1) + '" text-anchor="middle" fill="#EFEAE0" font-size="' + (state.lang === 'zh' ? 17 : 13) + '" font-family="' + (state.lang === 'zh' ? 'Noto Serif SC, Songti SC, serif' : 'Cormorant Garamond, Georgia, serif') + '" letter-spacing="1">' + esc(elName(k)) + '</text>';
      s += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 21).toFixed(1) + '" text-anchor="middle" fill="#9A9386" font-size="9.5" font-family="ui-monospace, Menlo, monospace" letter-spacing="1">' + pct[k].toFixed(0) + '%</text>';
    });
    return s + '</svg>';
  }
  function renderBazi(scroll) {
    var r = state.bazi; if (!r) return;
    var box = $('#baziResult'), P = r.pillars, zh = state.lang === 'zh';
    var arch = A.ARCHETYPES && A.ARCHETYPES[r.dayMaster.stem];
    var dateStr = zh ? r.input.year + ' 年 ' + r.input.month + ' 月 ' + r.input.day + ' 日' : r.input.year + '-' + String(r.input.month).padStart(2, '0') + '-' + String(r.input.day).padStart(2, '0');
    function col(key, p, isDm) {
      if (!p) return '<div class="pillar empty"><p class="meta">' + esc(t(key)) + '</p><div class="gz"><span>—</span><span>—</span></div><p class="el">' + esc(t('east.unknownHour')) + '</p><p class="ny">&nbsp;</p></div>';
      return '<div class="pillar' + (isDm ? ' dm' : '') + '"><p class="meta">' + esc(t(key)) + '</p>' +
        '<div class="gz"><span>' + p.gz.charAt(0) + '</span><span>' + p.gz.charAt(1) + '</span></div>' +
        '<p class="el">' + esc(zh ? elName(p.stemEl) + ' · ' + elName(p.branchEl) : p.py) + '</p>' +
        '<p class="ny">' + esc(L(p.nayin)) + '</p></div>';
    }
    var html = '<p class="meta center">' + esc(t('east.chartFor', { d: dateStr, h: L(r.input.hourLabel) })) + '</p>';
    html += '<div class="pillars">' + col('east.pYear', P.year) + col('east.pMonth', P.month) + col('east.pDay', P.day, true) + col('east.pHour', P.hour) + '</div>';
    var dmLabel = zh ? r.dayMaster.stem + elName(r.dayMaster.element) + (r.dayMaster.yin ? '（阴）' : '（阳）') : r.dayMaster.py + ' ' + elName(r.dayMaster.element) + (r.dayMaster.yin ? ' (Yin)' : ' (Yang)');
    html += '<div class="bz-meta">' +
      '<div><span class="label">' + esc(t('east.dm')) + '</span><b>' + esc(dmLabel) + '</b></div>' +
      '<div><span class="label">' + esc(t('east.animal')) + '</span><b>' + esc(L(r.animal)) + '</b></div>' +
      '<div><span class="label">' + esc(t('east.nayin')) + '</span><b>' + esc(L(P.year.nayin)) + '</b></div>' +
      '<div><span class="label">' + esc(t('east.strength')) + '</span><b>' + esc(t('east.' + r.strength)) + '</b></div></div>';
    var bars = A.BAZI.EL_ORDER.map(function (k) {
      return '<div class="ebar"><span>' + esc(elName(k)) + '</span><div class="track"><div class="fill" data-w="' + r.elements[k] + '"></div></div><span class="v">' + r.elements[k].toFixed(1) + '%</span></div>';
    }).join('');
    var notes = A.ELEMENT_NOTES || {};
    var ns = notes[r.strongest], nw = notes[r.weakest];
    html += '<div class="bz-grid">' +
      '<div class="panel radar-wrap"><div><p class="meta">FIVE PHASES</p><h3 style="font-size:24px;margin:6px 0 2px">' + esc(t('east.elements')) + '</h3><p class="form-note">' + esc(t('east.elLede')) + '</p></div>' +
      radarSVG(r.elements) + '<div class="ebars">' + bars + '</div>' +
      (ns && nw ? '<div class="subnote">' +
        '<p><span class="label">' + esc(t('east.most')) + ' · ' + esc(elName(r.strongest)) + '</span>' + esc(L(ns.strong)) + '</p>' +
        '<p><span class="label">' + esc(t('east.least')) + ' · ' + esc(elName(r.weakest)) + '</span>' + esc(L(nw.weak)) + '</p>' +
        '<p><span class="label">' + esc(t('east.nourish')) + '</span>' + esc(L(nw.nourish)) + '</p></div>' : '') +
      '</div>';
    if (arch) {
      html += '<div class="panel"><div style="display:flex;justify-content:space-between;gap:16px;align-items:flex-start">' +
        '<div><p class="meta">' + esc(t('east.archetype')) + '</p><h3 class="arch-name">' + esc(L(arch.name)) + '</h3></div>' +
        '<div class="seal" aria-hidden="true"><span>' + r.dayMaster.stem + '</span><span>' + A.BAZI.EL_ZH[r.dayMaster.element] + '</span><span>命</span><span>格</span></div></div>' +
        '<p class="arch-img">' + esc(L(arch.image)) + '</p>' +
        '<p class="prose dropcap">' + esc(L(arch.essence)) + '</p>' +
        '<div class="subnote"><div><span class="label">' + esc(t('east.gifts')) + '</span><ul class="gifts">' + L(arch.gifts).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>' +
        '<p><span class="label">' + esc(t('east.shadow')) + '</span>' + esc(L(arch.shadow)) + '</p>' +
        '<p><span class="label">' + esc(t('east.ritual')) + '</span>' + esc(L(arch.ritual)) + '</p></div>' +
        '<p class="quote-line" style="margin-top:18px">“' + esc(L(arch.quote)) + '”</p></div>';
    }
    html += '</div>';
    html += '<div class="actions"><button class="btn primary" type="button" data-poster="bazi">' + esc(t('common.poster')) + '</button></div>';
    html += payTeaser('bazi');
    box.innerHTML = html; box.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { $$('.ebar .fill', box).forEach(function (f) { f.style.width = Math.min(100, +f.dataset.w * 1.6) + '%'; }); }); });
    if (scroll) { var top = box.getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: top, behavior: 'smooth' }); }
    state.posterKind = 'bazi';
  }

  // ---------- Oracle lot ----------
  function tubeSVG() {
    var s = '<svg viewBox="0 0 170 240" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="' + GOLD + '" stroke-linecap="round" stroke-linejoin="round">';
    // sticks behind
    var xs = [56, 64, 72, 80, 88, 96, 104, 112];
    xs.forEach(function (x, i) {
      var top = 40 + ((i * 37) % 23);
      s += '<line x1="' + x + '" y1="' + (top + 4) + '" x2="' + (x + (i - 3.5) * 1.6) + '" y2="96" stroke-width="3.2" stroke="#141311"/>';
      s += '<path d="M' + (x - 2.2) + ' 96L' + (x - 2.2) + ' ' + (top + 3) + 'Q' + x + ' ' + (top - 1) + ' ' + (x + 2.2) + ' ' + (top + 3) + 'L' + (x + 2.2) + ' 96" stroke-width=".8"/>';
    });
    // the chosen stick (pops out)
    s += '<g class="stick-out"><path d="M82 96L82 28Q85 22 88 28L88 96" fill="#141311" stroke-width="1"/><rect x="82.5" y="27" width="5" height="10" fill="#A83E32" stroke="none"/></g>';
    // tube body
    s += '<path d="M40 92L48 222Q85 232 122 222L130 92" fill="#141311" stroke-width="1.1"/>';
    s += '<ellipse cx="85" cy="92" rx="45" ry="9" fill="#141311" stroke-width="1.1"/>';
    s += '<ellipse cx="85" cy="92" rx="39" ry="6.5" stroke-width=".6" opacity=".7"/>';
    [118, 196].forEach(function (y) { s += '<path d="M' + (41 + (y - 92) * 0.06).toFixed(1) + ' ' + y + 'Q85 ' + (y + 10) + ' ' + (129 - (y - 92) * 0.06).toFixed(1) + ' ' + y + '" stroke-width=".8"/>'; s += '<path d="M' + (41.5 + (y - 92) * 0.06).toFixed(1) + ' ' + (y + 5) + 'Q85 ' + (y + 15) + ' ' + (128.5 - (y - 92) * 0.06).toFixed(1) + ' ' + (y + 5) + '" stroke-width=".5" opacity=".6"/>'; });
    // engraved cloud medallion
    s += '<circle cx="85" cy="160" r="20" stroke-width=".8"/><circle cx="85" cy="160" r="16" stroke-width=".5" opacity=".6"/>';
    s += '<path d="M73 162q4 -8 10 -3q3 -7 9 -2q6 -1 5 6M75 167q10 4 20 0" stroke-width=".7"/>';
    for (var h = 0; h < 9; h++) { var x = 54 + h * 2.2; s += '<line x1="' + x + '" y1="132" x2="' + (x + 1) + '" y2="188" stroke-width=".35" opacity=".35"/>'; }
    s += '</g></svg>';
    return s;
  }
  function rankChars(rank) { return rank === 'shangshang' ? ['上', '上'] : rank === 'shangji' ? ['上', '吉'] : ['中', '吉']; }
  function initOracle() {
    $('#tube').innerHTML = tubeSVG();
    var saved = store('lot');
    if (saved && saved.day === todayKey() && A.QIAN) { state.lot = A.QIAN.filter(function (q) { return q.no === saved.no; })[0] || null; if (state.lot) { renderLot(); $('#tube').classList.add('popped'); } }
    $('#shakeBtn').addEventListener('click', function () {
      var btn = this, tube = $('#tube');
      if (btn.disabled || !A.QIAN) return;
      btn.disabled = true; btn.textContent = t('lot.shaking');
      tube.classList.remove('popped'); tube.classList.add('shaking');
      setTimeout(function () {
        tube.classList.remove('shaking');
        var pool = A.QIAN.filter(function (q) { return !state.lot || q.no !== state.lot.no; });
        state.lot = pool[Math.floor(Math.random() * pool.length)];
        store('lot', { day: todayKey(), no: state.lot.no });
        trackEvent('reading_complete', { source: 'lot', onceKey: 'read.lot' });
        tube.classList.add('popped');
        setTimeout(function () { renderLot(); btn.disabled = false; btn.textContent = t('lot.again'); btn.dataset.i18n = 'lot.again'; }, 700);
      }, 1500);
    });
  }
  function renderLot() {
    var q = state.lot; if (!q) return;
    var rc = rankChars(q.rank), zh = state.lang === 'zh';
    var html = '<div class="lot-inner"><div class="lot-side">' +
      '<div class="seal" aria-label="' + esc(t('rank.' + q.rank)) + '"><span>' + rc[0] + '</span><span>' + rc[1] + '</span><span>灵</span><span>签</span></div>' +
      '<p class="poem-v" lang="zh">' + q.poem.zh.map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</p></div>' +
      '<div class="lot-main"><p class="meta">' + esc(t('lot.no', { n: q.no })) + ' · ' + esc(t('rank.' + q.rank)) + '</p>' +
      '<h4>' + esc(L(q.title)) + '</h4>' +
      (!zh ? '<p class="poem-h">' + q.poem.en.map(esc).join('<br>') + '</p><div style="height:14px"></div>' : '') +
      '<p class="label" style="color:var(--gold)">' + esc(t('lot.reading')) + '</p>' +
      '<p class="prose">' + esc(L(q.reading)) + '</p>' +
      '<div class="yiji"><div><span class="k">' + esc(zh ? '宜' : t('lot.yi')) + '</span><span>' + L(q.yi).map(esc).join(' · ') + '</span></div>' +
      '<div><span class="k ji">' + esc(zh ? '忌' : t('lot.ji')) + '</span><span>' + L(q.ji).map(esc).join(' · ') + '</span></div></div>' +
      '<div class="lucky"><div><span class="label">' + esc(t('lot.color')) + '</span><b><i class="swatch" style="background:' + esc(q.color.hex) + '"></i>' + esc(L(q.color)) + '</b></div>' +
      '<div><span class="label">' + esc(t('lot.dir')) + '</span><b>' + esc(L(q.direction)) + '</b></div>' +
      '<div><span class="label">' + esc(t('lot.num')) + '</span><b>' + esc(q.number) + '</b></div></div>' +
      '<div class="actions" style="justify-content:flex-start"><button class="btn primary small" type="button" data-poster="lot">' + esc(t('common.poster')) + '</button></div>' +
      '</div></div>';
    $('#lotCard').innerHTML = html;
    state.posterKind = 'lot';
  }

  // ---------- Zodiac ----------
  function glyph(z, cls) { return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + z.glyph + '</g></svg>'; }
  A.glyph = glyph;
  function zIndex(key) { for (var i = 0; i < A.ZODIAC.length; i++) if (A.ZODIAC[i].key === key) return i; return 0; }
  function renderZodiacGrid() {
    $('#zodiacGrid').innerHTML = A.ZODIAC.map(function (z) {
      return '<button type="button" class="zsign' + (state.zodiac === z.key ? ' on' : '') + '" data-k="' + z.key + '" role="option" aria-selected="' + (state.zodiac === z.key) + '">' + glyph(z) + '<b>' + esc(L(z.name)) + '</b><small>' + esc(L(z.dates)) + '</small></button>';
    }).join('');
  }
  function zodiacDaily(key) {
    var D = A.ZODIAC_DAILY, r = rng(hash(todayKey() + '|' + key));
    var e = function () { return Math.round(52 + r() * 46); };
    return { love: e(), career: e(), wealth: e(), whisper: pick(D.whisper, r), loveT: pick(D.love, r), careerT: pick(D.career, r), wealthT: pick(D.wealth, r), reminder: pick(D.reminder, r), lucky: pick(D.lucky, r), color: pick(D.color, r), num: 1 + Math.floor(r() * 9) };
  }
  function renderZodiacDaily(scroll) {
    var key = state.zodiac; if (!key) return;
    var z = A.ZODIAC[zIndex(key)], d = zodiacDaily(key), box = $('#zodiacDaily');
    function row(k, v) { return '<div class="en-row"><span class="label">' + esc(t('zod.' + k)) + '</span><div class="track"><div class="ticks"></div><div class="fill" data-w="' + v + '"></div></div><span class="v">' + v + '</span></div>'; }
    box.innerHTML = '<div class="zd-id">' + glyph(z) + '<h4>' + esc(L(z.name)) + '</h4><p>' + esc(L(z.dates)) + '</p>' +
      '<p class="meta" style="margin-top:12px">' + esc(t('zel.' + z.element)) + ' · ' + esc(L(z.modality)) + ' · ' + esc(L(z.ruler)) + '</p>' +
      '<p style="margin-top:12px;font-style:italic">' + esc(L(z.trait)) + '</p></div>' +
      '<div><p class="meta">' + esc(t('zod.today', { d: dateLine(true) })) + '</p>' +
      '<p class="label" style="color:var(--gold);margin-top:14px">' + esc(t('zod.whisper')) + '</p>' +
      '<p class="whisper">' + esc(L(d.whisper)) + '</p>' +
      '<div class="energy">' + row('love', d.love) + row('career', d.career) + row('wealth', d.wealth) + '</div>' +
      '<div class="zd-lines"><p><span class="label">' + esc(t('zod.love')) + '</span>' + esc(L(d.loveT)) + '</p>' +
      '<p><span class="label">' + esc(t('zod.career')) + '</span>' + esc(L(d.careerT)) + '</p>' +
      '<p><span class="label">' + esc(t('zod.wealth')) + '</span>' + esc(L(d.wealthT)) + '</p>' +
      '<p><span class="label">' + esc(t('zod.remind')) + '</span>' + esc(L(d.reminder)) + '</p></div>' +
      '<div class="lucky"><div><span class="label">' + esc(t('zod.lucky')) + '</span><b>' + esc(L(d.lucky)) + '</b></div>' +
      '<div><span class="label">' + esc(t('zod.color')) + '</span><b><i class="swatch" style="background:' + esc(d.color.hex) + '"></i>' + esc(L(d.color)) + '</b></div>' +
      '<div><span class="label">' + esc(t('zod.num')) + '</span><b>' + d.num + '</b></div></div>' +
      '<div class="actions" style="justify-content:flex-start"><button class="btn primary small" type="button" data-poster="zodiac">' + esc(t('common.poster')) + '</button>' +
      '<button class="btn ghost small" type="button" data-pay="zodiac">' + esc(t('pay.cta')) + ' · ' + esc(t('pay.early')) + '</button></div></div>';
    box.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { $$('.en-row .fill', box).forEach(function (f) { f.style.width = f.dataset.w + '%'; }); }); });
    if (scroll) { var top = box.getBoundingClientRect().top + window.scrollY - 120; if (top > window.scrollY + window.innerHeight * .5) window.scrollTo({ top: top, behavior: 'smooth' }); }
    state.posterKind = 'zodiac';
    state.zodiacData = d;
  }
  function fillSynSelects() {
    ['#synA', '#synB'].forEach(function (s, idx) {
      var el = $(s), v = el.value || (idx === 0 ? (state.zodiac || 'leo') : 'libra');
      el.innerHTML = A.ZODIAC.map(function (z) { return '<option value="' + z.key + '">' + esc(L(z.name)) + '</option>'; }).join('');
      el.value = v;
    });
  }
  function synastry(a, b) {
    var za = A.ZODIAC[zIndex(a)], zb = A.ZODIAC[zIndex(b)];
    var k1 = za.element + '-' + zb.element, k2 = zb.element + '-' + za.element;
    var pair = A.SYNASTRY[k1] || A.SYNASTRY[k2];
    var dist = Math.abs(zIndex(a) - zIndex(b)); dist = Math.min(dist, 12 - dist);
    var asp = A.ASPECTS.filter(function (x) { return x.dist === dist; })[0];
    var r = rng(hash([a, b].sort().join('&')));
    var score = Math.max(42, Math.min(98, Math.round(pair.base + asp.delta + (r() * 6 - 3))));
    return { za: za, zb: zb, pair: pair, asp: asp, score: score };
  }
  function renderSyn(scroll) {
    if (!state.syn) return;
    var s = synastry(state.syn[0], state.syn[1]), box = $('#synResult');
    var C = 2 * Math.PI * 88, off = C * (1 - s.score / 100);
    var ticks = '';
    for (var i = 0; i < 60; i++) { var a = i * Math.PI / 30; ticks += '<line x1="' + (100 + Math.cos(a) * 96).toFixed(1) + '" y1="' + (100 + Math.sin(a) * 96).toFixed(1) + '" x2="' + (100 + Math.cos(a) * (i % 5 ? 99 : 101)).toFixed(1) + '" y2="' + (100 + Math.sin(a) * (i % 5 ? 99 : 101)).toFixed(1) + '"/>'; }
    box.innerHTML = '<div class="ring"><svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="' + GOLD + '">' +
      '<g stroke-width=".6" opacity=".5">' + ticks + '</g>' +
      '<circle cx="100" cy="100" r="88" stroke-width="1" opacity=".18"/>' +
      '<circle class="arc" cx="100" cy="100" r="88" stroke-width="1.6" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-off="' + off.toFixed(1) + '" transform="rotate(-90 100 100)"/>' +
      '<circle cx="100" cy="100" r="78" stroke-width=".5" opacity=".35"/></g></svg>' +
      '<div class="score"><span class="meta">' + esc(t('syn.score')) + '</span><b>' + s.score + '</b><div class="glyph-pair">' + glyph(s.za) + glyph(s.zb) + '</div></div></div>' +
      '<div class="syn-body"><p class="meta">' + esc(L(s.za.name)) + ' &amp; ' + esc(L(s.zb.name)) + ' · ' + esc(t('syn.aspect')) + ' · ' + esc(L(s.asp.name)) + '</p>' +
      '<h4>' + esc(L(s.pair.title)) + '</h4>' +
      '<p class="prose">' + esc(L(s.asp.note)) + '</p>' +
      '<div class="subnote"><p><span class="label">' + esc(t('syn.mode')) + '</span>' + esc(L(s.pair.mode)) + '</p>' +
      '<div><span class="label">' + esc(t('syn.tips')) + '</span><ul class="tips">' + L(s.pair.tips).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div></div>';
    box.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { var arc = $('.arc', box); arc.style.strokeDashoffset = arc.dataset.off; }); });
    if (scroll) { var top = box.getBoundingClientRect().top + window.scrollY - 140; window.scrollTo({ top: top, behavior: 'smooth' }); }
  }
  function initZodiac() {
    renderZodiacGrid();
    fillSynSelects();
    $('#zodiacGrid').addEventListener('click', function (e) {
      var b = e.target.closest('.zsign'); if (!b) return;
      state.zodiac = b.dataset.k; store('sign', state.zodiac);
      $$('.zsign').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
      $('#synA').value = state.zodiac;
      trackEvent('reading_complete', { source: 'zodiac', onceKey: 'read.zodiac' });
      renderZodiacDaily(true);
    });
    var saved = store('sign');
    if (saved && A.ZODIAC.some(function (z) { return z.key === saved; })) { state.zodiac = saved; renderZodiacGrid(); renderZodiacDaily(false); $('#synA').value = saved; }
    $('#synBtn').addEventListener('click', function () { state.syn = [$('#synA').value, $('#synB').value]; renderSyn(true); });
  }

  // ---------- hero orrery ----------
  function renderOrrery() {
    var s = '<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="' + GOLD + '" stroke-linecap="round">';
    s += '<circle cx="400" cy="400" r="390" stroke-width=".6" opacity=".35"/><circle cx="400" cy="400" r="380" stroke-width=".4" opacity=".3"/>';
    s += '<circle cx="400" cy="400" r="300" stroke-width=".5" opacity=".3"/><circle cx="400" cy="400" r="292" stroke-width=".3" opacity=".25"/>';
    for (var i = 0; i < 180; i++) {
      var a = i * Math.PI / 90, r1 = i % 15 === 0 ? 362 : i % 5 === 0 ? 370 : 375;
      s += '<line x1="' + (400 + Math.cos(a) * r1).toFixed(1) + '" y1="' + (400 + Math.sin(a) * r1).toFixed(1) + '" x2="' + (400 + Math.cos(a) * 380).toFixed(1) + '" y2="' + (400 + Math.sin(a) * 380).toFixed(1) + '" stroke-width=".5" opacity=".4"/>';
    }
    for (var k = 0; k < 12; k++) {
      var b = k * Math.PI / 6;
      s += '<line x1="' + (400 + Math.cos(b) * 300).toFixed(1) + '" y1="' + (400 + Math.sin(b) * 300).toFixed(1) + '" x2="' + (400 + Math.cos(b) * 362).toFixed(1) + '" y2="' + (400 + Math.sin(b) * 362).toFixed(1) + '" stroke-width=".4" opacity=".3"/>';
      if (A.ZODIAC && A.ZODIAC[k]) {
        var c = b + Math.PI / 12, gx = 400 + Math.cos(c) * 331 - 14, gy = 400 + Math.sin(c) * 331 - 14;
        s += '<g transform="translate(' + gx.toFixed(1) + ' ' + gy.toFixed(1) + ') scale(.58)" stroke-width="1.6" opacity=".55">' + A.ZODIAC[k].glyph + '</g>';
      }
    }
    s += '<g class="counter">';
    s += '<circle cx="400" cy="400" r="210" stroke-width=".5" opacity=".3" stroke-dasharray="2 6"/>';
    s += '<ellipse cx="400" cy="400" rx="250" ry="120" stroke-width=".5" opacity=".25" transform="rotate(28 400 400)"/>';
    s += '<ellipse cx="400" cy="400" rx="250" ry="120" stroke-width=".5" opacity=".25" transform="rotate(-28 400 400)"/>';
    s += '<circle cx="400" cy="400" r="130" stroke-width=".5" opacity=".3"/>';
    s += '<circle cx="610" cy="400" r="6" stroke-width=".7" opacity=".6"/><circle cx="400" cy="270" r="3.5" fill="' + GOLD + '" opacity=".5" stroke="none"/>';
    s += '<circle cx="258" cy="502" r="9" stroke-width=".7" opacity=".5"/><path d="M252 496a9 9 0 0 0 12 12" stroke-width=".7" opacity=".5"/>';
    s += '</g>';
    var r = rng(77);
    for (var j = 0; j < 46; j++) { var ang = r() * Math.PI * 2, rad = 60 + r() * 300; s += '<circle cx="' + (400 + Math.cos(ang) * rad).toFixed(1) + '" cy="' + (400 + Math.sin(ang) * rad).toFixed(1) + '" r="' + (r() * 1.3 + .4).toFixed(1) + '" fill="' + GOLD + '" stroke="none" opacity="' + (r() * .5 + .2).toFixed(2) + '"/>'; }
    s += '<path d="M330 360L372 330L410 352L452 318L470 360" stroke-width=".5" opacity=".35"/>';
    s += '<circle cx="400" cy="400" r="40" stroke-width=".5" opacity=".4"/><circle cx="400" cy="400" r="3" fill="' + GOLD + '" stroke="none" opacity=".6"/>';
    s += '</g></svg>';
    $('#orrery').innerHTML = s;
  }

  // ---------- poster ----------
  function posterData(kind) {
    var zh = state.lang === 'zh';
    if (kind === 'tarot' && state.tarot.phase === 'done') {
      var d = state.tarot.drawn[state.tarot.drawn.length === 3 ? 2 : 0], c = A.TAROT[d.id], o = d.rev ? 'rev' : 'up';
      return { kind: 'tarot', eyebrow: t('poster.tarot'), title: L(c.name), subtitle: c.numeral + ' · ' + (d.rev ? t('tarot.reversed') : t('tarot.upright')),
        quote: L(c.quote), lines: [L(c.keywords[o]).join('  ·  '), L(c.advice[o])], artSvg: c.id, rev: d.rev,
        extra: state.tarot.drawn.length === 3 ? state.tarot.drawn.map(function (x) { return L(A.TAROT[x.id].name); }) : null };
    }
    if (kind === 'lot' && state.lot) {
      var q = state.lot;
      return { kind: 'lot', eyebrow: t('poster.lot'), title: L(q.title), subtitle: t('lot.no', { n: q.no }) + ' · ' + t('rank.' + q.rank),
        poem: q.poem.zh, poemEn: zh ? null : q.poem.en, seal: rankChars(q.rank),
        quote: (L(q.reading).match(zh ? /^.*?[。！？]/ : /^.*?[.!?](?=\s|$)/) || [L(q.reading)])[0], lines: [(zh ? '宜 ' : t('lot.yi') + ' · ') + L(q.yi).join(' · '), (zh ? '忌 ' : t('lot.ji') + ' · ') + L(q.ji).join(' · '), t('lot.color') + ' · ' + L(q.color) + '    ' + t('lot.dir') + ' · ' + L(q.direction)] };
    }
    if (kind === 'bazi' && state.bazi) {
      var r = state.bazi, arch = A.ARCHETYPES[r.dayMaster.stem];
      return { kind: 'bazi', eyebrow: t('poster.bazi'), title: L(arch.name), subtitle: L(arch.image),
        pillars: ['year', 'month', 'day', 'hour'].map(function (k) { return r.pillars[k] ? r.pillars[k].gz : '——'; }),
        pillarLabels: [t('east.pYear'), t('east.pMonth'), t('east.pDay'), t('east.pHour')], elements: r.elements, elNames: A.BAZI.EL_ORDER.map(elName),
        quote: L(arch.quote), lines: [L(arch.gifts).join('  ·  ')] };
    }
    if (kind === 'zodiac' && state.zodiac) {
      var z = A.ZODIAC[zIndex(state.zodiac)], zd = zodiacDaily(state.zodiac);
      return { kind: 'zodiac', eyebrow: t('poster.zodiac'), title: L(z.name), subtitle: L(z.dates), glyph: z.glyph,
        energies: [[t('zod.love'), zd.love], [t('zod.career'), zd.career], [t('zod.wealth'), zd.wealth]],
        quote: L(zd.whisper), lines: [t('zod.lucky') + ' · ' + L(zd.lucky) + '    ' + t('zod.color') + ' · ' + L(zd.color) + '    ' + t('zod.num') + ' · ' + zd.num] };
    }
    return null;
  }
  var lastPoster = null;
  function openPoster(kind) {
    var data = posterData(kind);
    if (!data) { toast(t('poster.empty')); return; }
    data.lang = state.lang; data.date = dateLine(true);
    lastPoster = data;
    openModal('#posterModal');
    var cv = $('#posterCanvas');
    A.Poster.render(cv, data).catch(function () { toast(t('poster.fail')); });
  }
  function downloadPoster() {
    var kind = lastPoster ? lastPoster.kind : 'card';
    trackEvent('poster_download', { source: kind });
    var cv = $('#posterCanvas');
    var name = 'aurelia-' + kind + '-' + todayKey() + '.png';
    A.Poster.download(cv, name).then(function () { toast(t('poster.saved')); }).catch(function () { toast(t('poster.fail')); });
  }

  // ---------- telemetry & early-bird lead capture ----------
  var DEFAULT_GOOGLE_FORM = {
    url: 'https://docs.google.com/forms/d/e/1FAIpQLScCGJjHztkz6T6Rmo045G6l6rNEV8ZlhbhuP4gB9YhFifNGag/formResponse',
    fields: {
      event: 'entry.1541324373',
      email: 'entry.260498923',
      price: 'entry.1562364951',
      source: 'entry.1638401774',
      meta: 'entry.1160523548'
    }
  };
  function anonVid() {
    var v = store('vid');
    if (v && typeof v === 'string') return v;
    v = Math.random().toString(36).slice(2, 10);
    store('vid', v);
    return v;
  }
  function isPublicWeb() {
    try {
      var h = window.location.hostname || '';
      var p = window.location.protocol || '';
      if (p !== 'http:' && p !== 'https:') return false;
      if (!h || h === 'localhost' || h === '127.0.0.1' || /\.local$/i.test(h)) return false;
      return true;
    } catch (e) { return false; }
  }
  function trackEvent(evName, opts) {
    opts = opts || {};
    if (!opts.force && !isPublicWeb()) return;
    if (opts.onceKey) {
      try {
        if (sessionStorage.getItem('aurelia.once.' + opts.onceKey)) return;
        sessionStorage.setItem('aurelia.once.' + opts.onceKey, '1');
      } catch (e) {}
    }
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var metaObj = {
      lang: state.lang,
      tz: tz,
      mob: isMobile() ? 1 : 0,
      vid: anonVid(),
      ref: (typeof document !== 'undefined' && document.referrer ? document.referrer : '').slice(0, 120)
    };
    var cfg = window.AURELIA_CONFIG || {};
    var gf = cfg.googleForm !== undefined ? cfg.googleForm : DEFAULT_GOOGLE_FORM;
    if (gf && gf.url && gf.fields && typeof fetch === 'function') {
      try {
        var params = new URLSearchParams();
        params.set(gf.fields.event, evName);
        if (opts.email) params.set(gf.fields.email, opts.email);
        if (opts.price) params.set(gf.fields.price, opts.price);
        if (opts.source) params.set(gf.fields.source, opts.source);
        params.set(gf.fields.meta, JSON.stringify(metaObj));
        fetch(gf.url, {
          method: 'POST',
          mode: 'no-cors',
          keepalive: true,
          headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
          body: params.toString()
        }).catch(function () {});
      } catch (e) {}
    }
    if (cfg.formEndpoint && typeof fetch === 'function' && evName === 'lead_submit') {
      try {
        fetch(cfg.formEndpoint, {
          method: 'POST',
          keepalive: true,
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            at: new Date().toISOString(),
            event: evName,
            price: opts.price || null,
            email: opts.email || null,
            source: opts.source || null,
            lang: state.lang,
            tz: tz
          })
        }).catch(function () {});
      } catch (e) {}
    }
  }
  A.trackEvent = trackEvent;

  // ---------- modals & paywall ----------
  function openModal(sel) { var m = $(sel); m.hidden = false; document.body.style.overflow = 'hidden'; var f = $('.x', m); if (f) f.focus({ preventScroll: true }); }
  function closeModals() { $$('.modal').forEach(function (m) { m.hidden = true; }); document.body.style.overflow = ''; }
  var paySource = 'unknown';
  function openPay(src) {
    paySource = src || 'unknown';
    trackEvent('unlock_click', { source: paySource });
    $('#payForm').hidden = false; $('#payDone').hidden = true;
    openModal('#payModal');
  }
  function submitPay() {
    var email = $('#payEmail').value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { toast(t('pay.badEmail')); return; }
    var price = ($('input[name="price"]:checked') || {}).value || 'usd';
    var record = { at: new Date().toISOString(), price: price, email: email || null, source: paySource, lang: state.lang };
    var list = store('intent') || [];
    list.push(record);
    store('intent', list);
    trackEvent('lead_submit', { source: paySource, price: price, email: email || '' });
    $('#payCount').textContent = t('pay.count', { n: list.length });
    $('#payForm').hidden = true; $('#payDone').hidden = false;
  }

  // ---------- language ----------
  function applyLang() {
    var zh = state.lang === 'zh';
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    document.title = zh ? 'AURELIA · 星辰与东方的私人神谕' : 'AURELIA · A private oracle of stars and the East';
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    $$('#langToggle span').forEach(function (s) { s.classList.toggle('on', s.dataset.l === state.lang); });
    $('#heroDate').textContent = dateLine(false);
    fillHours();
    renderOrrery();
    renderZodiacGrid(); fillSynSelects();
    refreshTarotLang();
    if (state.bazi) renderBazi(false);
    if (state.lot) renderLot();
    if (state.zodiac) renderZodiacDaily(false);
    if (state.syn) renderSyn(false);
    var intents = store('intent') || [];
    if (intents.length) { $('#payCount').textContent = t('pay.count', { n: intents.length }); }
  }

  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.sec-head, .tarot-controls, .tarot-stage, .bazi-form, .oracle .sub-head, .oracle-body, .zodiac-grid, .synastry, .chapters').forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }

  function init() {
    var missing = ['TAROT', 'QIAN', 'ARCHETYPES', 'ZODIAC', 'ZODIAC_DAILY', 'SYNASTRY', 'BAZI', 'Poster', 'STR'].filter(function (k) { return !A[k]; });
    if (missing.length && window.console) console.warn('AURELIA: missing modules', missing);
    initTarot(); initBazi(); initOracle(); initZodiac();
    applyLang();
    initReveal();
    trackEvent('page_view', { source: 'landing', onceKey: 'pv' });
    $('#langToggle').addEventListener('click', function () { state.lang = state.lang === 'zh' ? 'en' : 'zh'; store('lang', state.lang); applyLang(); });
    document.addEventListener('click', function (e) {
      var p = e.target.closest('[data-poster]'); if (p) { openPoster(p.dataset.poster); return; }
      var pay = e.target.closest('[data-pay]'); if (pay) { openPay(pay.dataset.pay); return; }
      if (e.target.closest('[data-close]')) closeModals();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModals(); });
    $('#posterDownload').addEventListener('click', downloadPoster);
    $('#paySubmit').addEventListener('click', submitPay);
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (state.tarot.phase === 'picking') { var spread = isMobile() ? 34 : 50; $$('.tcard', fanEl).forEach(function (c, i) { c.style.setProperty('--a', (-spread + 2 * spread * i / 21).toFixed(2) + 'deg'); }); } }, 150); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
