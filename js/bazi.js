/* AURELIA · BaZi (Four Pillars) engine
 * Real Gan-Zhi calculation:
 *  - Year & month pillars switch at the solar terms (立春 and the 12 节), computed from the
 *    Sun's apparent ecliptic longitude (Meeus low-precision, ~1 min accuracy for our use).
 *  - Day pillar from the Julian Day Number (JDN + 49) mod 60, anchored to 1900-01-01 = 甲戌.
 *  - Hour pillar by 五鼠遁; late 子 hour (23:00–23:59) rolls the day pillar to the next day.
 *  - Input is interpreted as Beijing time (UTC+8).
 */
(function () {
  'use strict';
  var A = (window.AURELIA = window.AURELIA || {});

  var STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var STEMS_PY = ['Jia', 'Yi', 'Bing', 'Ding', 'Wu', 'Ji', 'Geng', 'Xin', 'Ren', 'Gui'];
  var BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var BRANCHES_PY = ['Zi', 'Chou', 'Yin', 'Mao', 'Chen', 'Si', 'Wu', 'Wei', 'Shen', 'You', 'Xu', 'Hai'];
  var ANIMALS = {
    zh: ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'],
    en: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig']
  };
  var STEM_EL = ['wood', 'wood', 'fire', 'fire', 'earth', 'earth', 'metal', 'metal', 'water', 'water'];
  var BRANCH_EL = ['water', 'earth', 'wood', 'wood', 'earth', 'fire', 'fire', 'earth', 'metal', 'metal', 'earth', 'water'];
  // hidden stems (藏干): [stemIndex, weight]
  var HIDDEN = [
    [[9, 1]],
    [[5, 0.6], [9, 0.25], [7, 0.15]],
    [[0, 0.6], [2, 0.25], [4, 0.15]],
    [[1, 1]],
    [[4, 0.6], [1, 0.25], [9, 0.15]],
    [[2, 0.6], [4, 0.25], [6, 0.15]],
    [[3, 0.7], [5, 0.3]],
    [[5, 0.6], [3, 0.25], [1, 0.15]],
    [[6, 0.6], [8, 0.25], [4, 0.15]],
    [[7, 1]],
    [[4, 0.6], [7, 0.25], [3, 0.15]],
    [[8, 0.7], [0, 0.3]]
  ];
  var NAYIN_ZH = ['海中金', '炉中火', '大林木', '路旁土', '剑锋金', '山头火', '涧下水', '城头土', '白蜡金', '杨柳木',
    '泉中水', '屋上土', '霹雳火', '松柏木', '长流水', '砂石金', '山下火', '平地木', '壁上土', '金箔金',
    '覆灯火', '天河水', '大驿土', '钗钏金', '桑柘木', '大溪水', '沙中土', '天上火', '石榴木', '大海水'];
  var NAYIN_EN = ['Gold in the Sea', 'Fire in the Furnace', 'Wood of the Great Forest', 'Earth by the Roadside', 'Metal of the Sword Edge',
    'Fire on the Mountaintop', 'Water in the Ravine', 'Earth of the City Wall', 'Metal of White Wax', 'Wood of the Willow',
    'Water of the Spring', 'Earth on the Rooftop', 'Fire of the Thunderbolt', 'Wood of Pine and Cypress', 'Water of the Long River',
    'Metal in Sand and Stone', 'Fire beneath the Mountain', 'Wood of the Open Plain', 'Earth of the Plastered Wall', 'Metal of Gold Leaf',
    'Fire of the Lamp', 'Water of the Heavenly River', 'Earth of the Post Road', 'Metal of the Hairpin', 'Wood of the Mulberry',
    'Water of the Great Stream', 'Earth in the Sand', 'Fire of the Heavens', 'Wood of the Pomegranate', 'Water of the Great Sea'];
  var EL_ZH = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };
  var EL_EN = { wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water' };
  var EL_ORDER = ['wood', 'fire', 'earth', 'metal', 'water'];
  // generating cycle: what produces X
  var MOTHER = { wood: 'water', fire: 'wood', earth: 'fire', metal: 'earth', water: 'metal' };

  // 时辰 options. value = branch index; 'zl' = late 子 (23:00-23:59); 'x' = unknown
  var HOURS = [
    { v: 'x', zh: '不确定时辰', en: 'Hour unknown' },
    { v: '0', zh: '早子时 00:00–00:59', en: 'Early Zi · 00:00–00:59', mid: 0.5 },
    { v: '1', zh: '丑时 01:00–02:59', en: 'Chou · 01:00–02:59', mid: 2 },
    { v: '2', zh: '寅时 03:00–04:59', en: 'Yin · 03:00–04:59', mid: 4 },
    { v: '3', zh: '卯时 05:00–06:59', en: 'Mao · 05:00–06:59', mid: 6 },
    { v: '4', zh: '辰时 07:00–08:59', en: 'Chen · 07:00–08:59', mid: 8 },
    { v: '5', zh: '巳时 09:00–10:59', en: 'Si · 09:00–10:59', mid: 10 },
    { v: '6', zh: '午时 11:00–12:59', en: 'Wu · 11:00–12:59', mid: 12 },
    { v: '7', zh: '未时 13:00–14:59', en: 'Wei · 13:00–14:59', mid: 14 },
    { v: '8', zh: '申时 15:00–16:59', en: 'Shen · 15:00–16:59', mid: 16 },
    { v: '9', zh: '酉时 17:00–18:59', en: 'You · 17:00–18:59', mid: 18 },
    { v: '10', zh: '戌时 19:00–20:59', en: 'Xu · 19:00–20:59', mid: 20 },
    { v: '11', zh: '亥时 21:00–22:59', en: 'Hai · 21:00–22:59', mid: 22 },
    { v: 'zl', zh: '晚子时 23:00–23:59', en: 'Late Zi · 23:00–23:59', mid: 23.5 }
  ];

  function mod(n, m) { return ((n % m) + m) % m; }

  function jdn(y, m, d) { // Gregorian calendar date -> Julian Day Number (integer, noon-based)
    var a = Math.floor((14 - m) / 12);
    var yy = y + 4800 - a;
    var mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }

  function sunLongitude(jd) { // apparent geocentric ecliptic longitude in degrees
    var T = (jd - 2451545.0) / 36525;
    var L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    var M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * Math.PI / 180;
    var C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
      (0.019993 - 0.000101 * T) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    var omega = (125.04 - 1934.136 * T) * Math.PI / 180;
    var lon = L0 + C - 0.00569 - 0.00478 * Math.sin(omega);
    return mod(lon, 360);
  }

  function pillar(stem, branch) {
    var idx = 0;
    for (var i = 0; i < 60; i++) { if (i % 10 === stem && i % 12 === branch) { idx = i; break; } }
    return {
      stem: stem, branch: branch, index: idx,
      gz: STEMS[stem] + BRANCHES[branch],
      py: STEMS_PY[stem] + ' ' + BRANCHES_PY[branch],
      stemEl: STEM_EL[stem], branchEl: BRANCH_EL[branch],
      nayin: { zh: NAYIN_ZH[Math.floor(idx / 2)], en: NAYIN_EN[Math.floor(idx / 2)] }
    };
  }

  /**
   * compute({year, month, day, hour}) hour = '0'..'11' | 'zl' | 'x'
   */
  function compute(input) {
    var y = +input.year, m = +input.month, d = +input.day;
    var h = String(input.hour == null ? 'x' : input.hour);
    var hourOpt = HOURS.filter(function (o) { return o.v === h; })[0] || HOURS[0];
    var localHour = hourOpt.mid != null ? hourOpt.mid : 12;
    // moment in UTC (Beijing = UTC+8) -> Julian Date
    var ms = Date.UTC(y, m - 1, d, 0, 0, 0) + (localHour - 8) * 3600000;
    var jd = ms / 86400000 + 2440587.5;
    var lon = sunLongitude(jd);

    // month index from 立春 (315°): 0 = 寅 ... 11 = 丑
    var mIdx = Math.floor(mod(lon - 315, 360) / 30);
    var solarYear = y;
    if (m <= 2 && mIdx >= 10) solarYear = y - 1; // before 立春 → previous Gan-Zhi year

    var yStem = mod(solarYear - 4, 10), yBranch = mod(solarYear - 4, 12);
    var mStem = mod(yStem * 2 + 2 + mIdx, 10), mBranch = mod(mIdx + 2, 12);

    var dayJdn = jdn(y, m, d) + (h === 'zl' ? 1 : 0);
    var dIdx = mod(dayJdn + 49, 60);
    var dStem = dIdx % 10, dBranch = dIdx % 12;

    var pillars = {
      year: pillar(yStem, yBranch),
      month: pillar(mStem, mBranch),
      day: pillar(dStem, dBranch),
      hour: null
    };
    if (h !== 'x') {
      var hb = h === 'zl' ? 0 : +h;
      pillars.hour = pillar(mod(dStem * 2 + hb, 10), hb);
    }

    // five-element weights
    var score = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    ['year', 'month', 'day', 'hour'].forEach(function (k) {
      var p = pillars[k];
      if (!p) return;
      score[STEM_EL[p.stem]] += 1;
      var bw = k === 'month' ? 1.5 : 1; // 月令 carries more weight
      HIDDEN[p.branch].forEach(function (hs) { score[STEM_EL[hs[0]]] += hs[1] * bw; });
    });
    var total = EL_ORDER.reduce(function (s, k) { return s + score[k]; }, 0);
    var pct = {};
    EL_ORDER.forEach(function (k) { pct[k] = Math.round(score[k] / total * 1000) / 10; });

    var dm = STEM_EL[dStem];
    var support = pct[dm] + pct[MOTHER[dm]];
    var strength = support >= 50 ? 'strong' : support <= 36 ? 'weak' : 'balanced';
    var sorted = EL_ORDER.slice().sort(function (a, b) { return pct[b] - pct[a]; });

    return {
      input: { year: y, month: m, day: d, hour: h, hourLabel: { zh: hourOpt.zh, en: hourOpt.en } },
      solarYear: solarYear,
      pillars: pillars,
      dayMaster: { stem: STEMS[dStem], py: STEMS_PY[dStem], element: dm, yin: dStem % 2 === 1 },
      animal: { zh: ANIMALS.zh[yBranch], en: ANIMALS.en[yBranch] },
      elements: pct,
      strongest: sorted[0],
      weakest: sorted[4],
      strength: strength,
      support: Math.round(support * 10) / 10,
      sunLongitude: Math.round(lon * 100) / 100
    };
  }

  A.BAZI = {
    compute: compute,
    sunLongitude: sunLongitude,
    jdn: jdn,
    HOURS: HOURS,
    STEMS: STEMS,
    BRANCHES: BRANCHES,
    EL_ZH: EL_ZH,
    EL_EN: EL_EN,
    EL_ORDER: EL_ORDER
  };
})();
