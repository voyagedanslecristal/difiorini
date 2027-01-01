/* The Art of Adornment · l'Atlas de la parure : LES DONNÉES SOUS LE GLOBE, 1er janvier 2027.
   Laura-Rachel : « les données géolocalisation peux-tu les faire apparaître de façon plus belle, plus design, plus scientifique ? »
   Coordonnées, heure, soleil et lune du lieu deviennent des instruments tracés au trait fin. Tout est calculé pour le lieu et pour l'instant (globe-astro.js), rien n'est décoratif.
   ?ge=1 trois cadrans : la sphère, le jour, la lunaison · ?ge=2 la course du soleil sur vingt-quatre heures · ?ge=3 des règles graduées, comme le cadre d'une carte · ?ge=0 les deux rangées de texte du 24 décembre
   Chargé après v21.js, dont il reprend la bande (window.V21AL). */
(function () {
  'use strict';
  var DEF = '0', m = location.search.match(/[?&]ge=([0-3])\b/), G = m ? m[1] : DEF, avant = window.V21AL;
  if (G === '0' || !avant || window.V21BG !== '1') return;
  var H = document.documentElement, R = Math.PI / 180, INK = window.TAOA_ENCRE || '38,34,30', OR = '#A8843F', SOL = '#D2A94B', BASE = new URL('.', document.currentScript.src).href;
  var TX = {
    fr: { ecl: function (n) { return 'lune éclairée à ' + n + ' %'; }, la: 'latitude', lo: 'longitude', dur: 'durée du jour', h: ' h ', sep: ', ', midi: 'midi', soleil: 'soleil', lune: 'lune' },
    en: { ecl: function (n) { return 'Moon ' + n + '% illuminated'; }, la: 'latitude', lo: 'longitude', dur: 'length of day', h: ' h ', sep: ', ', midi: 'noon', soleil: 'sun', lune: 'moon' },
    it: { ecl: function (n) { return 'luna illuminata al ' + n + '%'; }, la: 'latitudine', lo: 'longitudine', dur: 'durata del giorno', h: ' h ', sep: ', ', midi: 'mezzogiorno', soleil: 'sole', lune: 'luna' },
    zh: { ecl: function (n) { return '月面亮 ' + n + '%'; }, la: '纬度', lo: '经度', dur: '昼长', h: ' 时 ', sep: '，', midi: '正午', soleil: '太阳', lune: '月亮' } };
  function f(n) { return (+n).toFixed(2); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function encre(a) { return 'rgba(' + INK + ',' + a + ')'; }
  function li(x1, y1, x2, y2, c, w, plus) { return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + c + '" stroke-width="' + w + '"' + (plus || '') + '/>'; }
  function pa(p, c, w, plus) { return '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width="' + w + '"' + (plus || '') + '/>'; }
  function ci(x, y, r, fill, c, w) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + (fill || 'none') + '"' + (c ? ' stroke="' + c + '" stroke-width="' + w + '"' : '') + '/>'; }
  function svg(w, h, s, c) { return '<svg class="' + (c || '') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + s + '</svg>'; }
  function dms(v, p, n) { var a = Math.round(Math.abs(v) * 3600), z = function (x) { return (x < 10 ? '0' : '') + x; }; return Math.floor(a / 3600) + '<i class="g">°</i>\u00a0' + z(Math.floor(a / 60) % 60) + '′\u00a0' + z(a % 60) + '″\u00a0' + (v >= 0 ? p : n); }

  /* ——— le ciel du lieu, maintenant ——— */
  var MEM = {};
  function heure(d, tz) { var o = {}; new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: tz }).formatToParts(d).forEach(function (x) { o[x.type] = +x.value; }); return o.hour + o.minute / 60 + o.second / 3600; }
  function ciel(p, tz) {
    var A = window.Astronomy, now = new Date(), h = heure(now, tz), ob = new A.Observer(p.lat, p.lon, 0), t0 = new Date(now - h * 36e5), k = p.k + Math.round(t0 / 6e5), j = MEM[k];
    if (!j) {
      var r = A.SearchRiseSet('Sun', ob, 1, t0, 1), s = A.SearchRiseSet('Sun', ob, -1, t0, 1), q = A.SearchAltitude('Sun', ob, 1, t0, 1, -6), z = A.SearchAltitude('Sun', ob, -1, t0, 1, -6), u = function (x) { return x ? (x.date - t0) / 36e5 : null; };
      j = MEM[k] = { r: u(r), s: u(s), a: u(q), c: u(z), midi: u(A.SearchHourAngle('Sun', ob, 0, t0).time) };
    }
    var e = A.Equator('Sun', now, ob, true, true), ph = A.MoonPhase(now);
    return { h: h, j: j, dec: e.dec, haut: function (t) { var a = p.lat * R, b = e.dec * R; return Math.asin(Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos((t - j.midi) * 15 * R)) / R; }, ph: ph, il: Math.round(A.Illumination('Moon', now).phase_fraction * 100) };
  }

  /* ——— la lune : la photographie, éclairée selon sa phase (NASA, GSFC, Arizona State University, domaine public) ——— */
  function lune(x, y, r, c) {
    var a = c.ph * R, k = Math.cos(a), w = Math.abs(k) * r, cr = c.ph < 180, id = 'ecl' + G, d = 'M' + x + ' ' + (y - r) + 'A' + r + ' ' + r + ' 0 0 ' + (cr ? 1 : 0) + ' ' + x + ' ' + (y + r) + 'A' + f(w) + ' ' + r + ' 0 0 ' + ((k > 0) === cr ? 0 : 1) + ' ' + x + ' ' + (y - r) + 'Z';
    var im = function (o) { return '<image href="' + BASE + 'lune.webp" x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '"' + o + '/>'; };
    return '<defs><clipPath id="' + id + '"><path d="' + d + '"/></clipPath></defs>' + ci(x, y, r, '#4A4540') + im(' opacity=".22"') + '<g clip-path="url(#' + id + ')">' + ci(x, y, r, '#EFE7D6') + im('') + '</g>' + ci(x, y, r, '', encre(.45), .4);
  }
  function soleil(x, y, r) { return ci(x, y, r + 2.6, '#F4ECDC', OR, .5) + ci(x, y, r, SOL); }

  /* ——— ?ge=1 : trois cadrans ——— */
  function pol(c, r, deg) { return [c + r * Math.sin(deg * R), c - r * Math.cos(deg * R)]; }              /* depuis le haut, dans le sens des aiguilles */
  function arc(c, r, a, b) { var p = pol(c, r, a), q = pol(c, r, b), d = ((b - a) % 360 + 360) % 360; return 'M' + f(p[0]) + ' ' + f(p[1]) + 'A' + r + ' ' + r + ' 0 ' + (d > 180 ? 1 : 0) + ' 1 ' + f(q[0]) + ' ' + f(q[1]); }
  function couronne(c, r, n, lg, mo) { var s = ''; for (var i = 0; i < n; i++) { var k = !(i % lg), l = k ? 5 : mo && !(i % mo) ? 3.4 : 2.2, a = pol(c, r, i * 360 / n), b = pol(c, r - l, i * 360 / n); s += li(a[0], a[1], b[0], b[1], encre(k ? .8 : .42), k ? .7 : .4); } return s; }
  function sphere(p) {
    var c = 50, r = 38, la0 = Math.max(-38, Math.min(38, p.lat * .55)) * R, lo0 = p.lon - 24, s = '';
    function pr(la, lo) { var a = la * R, d = (lo - lo0) * R, x = Math.cos(a) * Math.sin(d), y = Math.cos(la0) * Math.sin(a) - Math.sin(la0) * Math.cos(a) * Math.cos(d), z = Math.sin(la0) * Math.sin(a) + Math.cos(la0) * Math.cos(a) * Math.cos(d); return [c + r * x, c - r * y, z]; }
    function trace(fn, a, b) { var o = '', on = false; for (var t = a; t <= b; t += 3) { var q = fn(t); if (q[2] < 0) { on = false; continue; } o += (on ? 'L' : 'M') + f(q[0]) + ' ' + f(q[1]); on = true; } return o; }
    var par = function (la) { return trace(function (t) { return pr(la, t); }, lo0 - 180, lo0 + 180); }, mer = function (lo) { return trace(function (t) { return pr(t, lo); }, -90, 90); }, i;
    for (i = -60; i <= 60; i += 30) s += pa(par(i), encre(i ? .26 : .5), i ? .4 : .5);
    for (i = 0; i < 360; i += 30) s += pa(mer(i), encre(i ? .26 : .5), i ? .4 : .5);
    var q = pr(p.lat, p.lon);
    return svg(100, 100, '<defs><radialGradient id="eb" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FFFDF6"/><stop offset=".62" stop-color="#F3EAD8" stop-opacity=".75"/><stop offset="1" stop-color="#CDB98F" stop-opacity=".5"/></radialGradient></defs>' + couronne(c, 48, 72, 18, 6) + ci(c, c, r, 'url(#eb)', encre(.7), .5) + s + pa(par(p.lat), '#94692A', .9) + pa(mer(p.lon), '#94692A', .9) + ci(q[0], q[1], 4.4, '', encre(.75), .4) + ci(q[0], q[1], 1.8, '#1E1711'));
  }
  function jour(c) {
    var o = 50, r = 38, j = c.j, an = function (t) { return (t - 12) * 15; }, s = '', sec = function (a, b, fill) { return '<path d="' + arc(o, r, an(a), an(b)) + 'L' + o + ' ' + o + 'Z" fill="' + fill + '"/>'; };
    s += '<defs><radialGradient id="ej" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="38"><stop offset="0" stop-color="#F7EBCB" stop-opacity=".3"/><stop offset="1" stop-color="#E3BE68" stop-opacity=".75"/></radialGradient><radialGradient id="en" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="38"><stop offset="0" stop-color="#DAD6DA"/><stop offset="1" stop-color="#9A9BB6"/></radialGradient></defs>';
    if (j.r != null && j.s != null) {
      s += ci(o, o, r, 'url(#en)'); if (j.a != null && j.c != null) s += sec(j.a, j.r, 'rgba(240,226,206,.5)') + sec(j.s, j.c, 'rgba(240,226,206,.5)');
      s += '<path d="' + arc(o, r, an(j.r), an(j.s)) + 'L' + o + ' ' + o + 'Z" fill="#F4ECDC"/>' + sec(j.r, j.s, 'url(#ej)');
      [j.r, j.s].forEach(function (t) { var q = pol(o, r, an(t)); s += li(o, o, q[0], q[1], '#94692A', .6); });
    }
    var a = pol(o, r, an(c.h)), b = pol(o, 31, an(c.h));
    return svg(100, 100, couronne(o, 48, 48, 12, 2) + s + ci(o, o, r, '', encre(.7), .5) + li(o, o, b[0], b[1], encre(.9), .7) + ci(o, o, 1.3, '#1E1711') + soleil(a[0], a[1], 3.3));
  }
  function lunaison(c) {
    var o = 50, n = 30, s = couronne(o, 48, n, 99, 0), q = pol(o, 38, c.ph); [0, 90, 180, 270].forEach(function (d) { var a = pol(o, 48, d), b = pol(o, 43, d); s += li(a[0], a[1], b[0], b[1], encre(.8), .7); });
    return svg(100, 100, s + ci(o, o, 38, '', encre(.28), .4) + pa(arc(o, 38, 0, Math.max(1, c.ph)), '#94692A', .9) + lune(o, o, 31, c) + ci(q[0], q[1], 3.4, '#F4ECDC', encre(.75), .4) + ci(q[0], q[1], 1.6, '#1E1711'));
  }

  /* ——— ?ge=2 : la course du soleil, de minuit à minuit ——— */
  function course(c, W) {
    var hH = 88, y0 = 46, g = 7, w = W - 2 * g, mx = 0, t, d = '', s = '', X = function (x) { return g + w * x / 24; };
    for (t = 0; t <= 24; t += .25) mx = Math.max(mx, Math.abs(c.haut(t))); var k = Math.min(.62, 36 / mx), Y = function (x) { return y0 - c.haut(x) * k; };
    for (t = 0; t <= 24.001; t += .25) d += (t ? 'L' : 'M') + f(X(t)) + ' ' + f(Y(t));
    var F = d + 'L' + f(X(24)) + ' ' + y0 + 'L' + f(X(0)) + ' ' + y0 + 'Z';
    s += '<defs><clipPath id="ecj"><rect x="0" y="0" width="' + W + '" height="' + y0 + '"/></clipPath><clipPath id="ecn"><rect x="0" y="' + y0 + '" width="' + W + '" height="60"/></clipPath><linearGradient id="ecg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3BE68" stop-opacity=".8"/><stop offset="1" stop-color="#EBD6A4" stop-opacity=".25"/></linearGradient></defs>' +
      '<path d="' + F + '" fill="url(#ecg)" clip-path="url(#ecj)"/><path d="' + F + '" fill="rgba(122,124,160,.34)" clip-path="url(#ecn)"/>' + pa(d, encre(.8), .7);
    s += li(g, y0, W - g, y0, encre(.5), .5);
    for (t = 0; t <= 24; t += .5) { var b = !(t % 6), e = t % 1 ? 1.8 : 3; s += li(X(t), hH - 1, X(t), hH - 1 - (b ? 6 : e), encre(b ? .8 : .42), b ? .7 : .4); }
    [c.j.r, c.j.s].forEach(function (x) { if (x != null) s += li(X(x), y0 - 5, X(x), hH - 9, '#94692A', .5, ' stroke-dasharray="1.5 2"') + ci(X(x), y0, 1.5, '#94692A'); });
    return svg(W, hH, s + li(X(c.h), Y(c.h), X(c.h), hH - 1, encre(.85), .6) + soleil(X(c.h), Y(c.h), 4), 'ecs');
  }

  /* ——— ?ge=3 : des règles, comme le cadre gradué d'une carte ——— */
  function regle(v, W, max) {                                                    /* six degrés autour du lieu, l'index au milieu */
    var s = '', k = W / 6, a = v - 3, i, y = 20; function X(d) { return (d - a) * k; }
    for (i = Math.ceil(a * 6); i <= (v + 3) * 6; i++) { var d = i / 6, g = !(i % 6), x = X(d); if (Math.abs(d) > max) continue; s += li(x, y, x, y - (g ? 8 : i % 3 ? 3 : 5), encre(g ? .8 : .42), g ? .7 : .4); if (g && x > 9 && x < W - 9 && Math.abs(x - W / 2) > 15) s += '<text x="' + f(x) + '" y="8" text-anchor="middle">' + Math.abs(i / 6) + '°</text>'; }
    for (i = Math.floor(a); i < v + 3; i++) if ((i % 2 + 2) % 2 === 0) { var x0 = Math.max(0, X(i)), x1 = Math.min(W, X(i + 1)); if (x1 > x0) s += '<rect x="' + f(x0) + '" y="' + y + '" width="' + f(x1 - x0) + '" height="2.6" fill="' + encre(.85) + '"/>'; }
    return svg(W, 26, s + li(0, y, W, y, encre(.7), .5) + li(0, y + 2.6, W, y + 2.6, encre(.7), .5) + li(W / 2, 3, W / 2, 25, '#94692A', 1) + '<path d="M' + (W / 2 - 3) + ' 1h6l-3 5z" fill="#94692A"/>', 'erg');
  }
  function bande(c, W) {
    var s = '', y = 15, h = 6, X = function (t) { return 4 + (W - 8) * t / 24; }, j = c.j, R4 = function (a, b, q) { return '<rect x="' + f(X(a)) + '" y="' + y + '" width="' + f(X(b) - X(a)) + '" height="' + h + '" fill="' + q + '"/>'; };
    s += R4(0, 24, '#A3A4BC'); if (j.r != null && j.s != null) { if (j.a != null && j.c != null) s += R4(j.a, j.c, '#D9C9B4'); s += R4(j.r, j.s, '#E6C67A'); }
    for (var t = 0; t <= 24; t += .5) { var g = !(t % 6); s += li(X(t), y, X(t), y - (g ? 8 : t % 1 ? 2.4 : 4.2), encre(g ? .8 : .42), g ? .7 : .4); }
    return svg(W, 26, s + '<rect x="4" y="' + y + '" width="' + (W - 8) + '" height="' + h + '" fill="none" stroke="' + encre(.7) + '" stroke-width=".5"/>' + soleil(X(c.h), y + h / 2, 3.6), 'erg');
  }

  /* ——— la bande ——— */
  var EH = { 1: [166, 158], 2: [128, 196], 3: [150, 214] }[G], sup = [EH[0] - 80, EH[1] - 80], A = '#atlas#atlas ', I = ':host(.imm) #atlas#atlas#atlas ';
  var CSS = A + '.hl.alm{height:' + EH[0] + 'px;align-items:stretch}' + A + '#stage .hlw{bottom:' + -sup[0] + 'px!important}' + A + '#stage{margin-bottom:' + sup[0] + 'px}' + A + '#stage .tools{bottom:84px!important}' +
    '.v21e{display:flex;width:100%;box-sizing:border-box;color:' + 'rgb(' + INK + ');font:400 16px/1.25 "EB Garamond","Noto Serif SC",serif;font-variant-numeric:lining-nums}.v21e svg{overflow:visible;width:auto;height:auto}.v21e p{margin:0;white-space:nowrap}.v21e .n{font:400 18px/1.25 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;letter-spacing:.02em}.v21e .g{font:400 .95em/1 "EB Garamond",serif;margin-right:-.1em}.v21e .d{color:#5E554C}.v21e .i{font-style:italic}.v21e text{font:500 7.5px/1 Outfit,sans-serif;fill:' + encre(.62) + '}.zh .v21e .i{font-style:normal}' +
    '@keyframes v21o{from{opacity:0}to{opacity:1}}.v21e.nv>*{animation:v21o .9s ease both}@media (prefers-reduced-motion:reduce){.v21e.nv>*{animation:none}}#atlas[data-cz="1"] .v21e svg{filter:none!important}' +
    (G === '1' ? '.v21e{justify-content:space-between;padding:16px 10px 0}.v21e>div{width:160px;text-align:center}.v21e>div:first-child{margin-left:-10px}.v21e>div:last-child{margin-right:-10px}.v21e svg{width:92px;height:92px!important;display:block;margin:0 auto 10px}.v21e p{line-height:21px;font-size:16px}.v21e p.n{font-size:17px;line-height:21px}' : '') +
    (G === '2' ? '.v21e{justify-content:space-between;gap:26px;padding-top:18px}.v21e .n{font-size:20px;line-height:27px}.v21e .co .d{margin-top:7px}.v21e .so{flex:1;min-width:0;max-width:240px}.v21e .so svg{width:100%!important;display:block}.v21e .ro{position:relative;height:18px;font-size:14px;margin-top:3px}.v21e .ro span{position:absolute;translate:-50% 0;white-space:nowrap}.v21e .lu{text-align:center}.v21e .lu svg{width:52px!important;height:52px!important;display:block;margin:0 auto 8px}.v21e .lu p{font-size:15px;line-height:18px}@media (max-height:630px){:host(.imm) .v21e.v21e .d{display:none}}' : '') +
    (G === '3' ? '.v21e{display:grid;grid-template-columns:1fr 1fr;gap:16px 36px;padding-top:18px;align-content:start}.v21e svg.erg{width:100%!important;display:block}.v21e .li{display:flex;justify-content:space-between;align-items:baseline;margin-top:5px}.v21e .li .d{font-size:15px}.v21e .lu{display:flex;gap:14px;align-items:center}.v21e .lu svg{width:46px!important;height:46px!important;flex:none}' : '') +
    '@media (max-width:759px){' + A + '.hl.alm{height:' + EH[1] + 'px}' + A + '#stage .hlw{bottom:' + (48 - sup[1]) + 'px!important}' + A + '#stage{margin-bottom:' + sup[1] + 'px}' + A + '#stage .tools,' + A + '#mp-czb{bottom:' + -sup[1] + 'px!important}' +
      (G === '1' ? '.v21e{padding:16px 0 0}.v21e>div{width:31%!important;margin:0!important}.v21e>div:nth-child(2){width:38%!important}.v21e svg{width:84px;height:84px!important}.v21e p{font-size:14px;line-height:19px}.v21e p.n{font-size:15px;line-height:19px}' : '') +
      (G === '2' ? '.v21e{flex-wrap:wrap;gap:14px 10px}.v21e .so{order:3;flex:0 0 100%;max-width:none}.v21e .co .d{display:none}.v21e .lu{display:flex;gap:10px;align-items:center;text-align:left}.v21e .lu svg{width:42px!important;height:42px!important;margin:0}' : '') +
      (G === '3' ? '.v21e{gap:16px 20px}' : '') + '}' + (G === '1' ? '@media (max-width:330px){.v21e p{font-size:13px}.v21e p.n{font-size:14px}}' : '') +
    /* la vue en grand : une colonne à droite de la terre */
    '@media (min-width:760px){' + I + '.hl.alm{height:auto!important}' + I + '#stage{margin-bottom:0!important}' + I + '#stage .hlw{bottom:116px!important}' + I + '#stage .tools{bottom:62px!important}:host(.imm) .v21e.v21e{display:flex;flex-direction:column;align-items:center;gap:16px;width:172px;padding:0}:host(.imm) .v21e.v21e>div{width:100%;margin:0!important;flex:none;text-align:center}:host(.imm) .v21e .li{justify-content:center;gap:12px}:host(.imm) .v21e.v21e .lu{justify-content:center}:host(.imm) .v21e .li{flex-wrap:wrap}' + (G === '1' ? ':host(.imm) .v21e.v21e{gap:12px}:host(.imm) .v21e.v21e svg{width:clamp(46px,8.4vh,92px);height:clamp(46px,8.4vh,92px)!important;margin-bottom:5px}:host(.imm) .v21e.v21e p{font-size:15px;line-height:18px}@media (max-height:630px){:host(.imm) .v21e.v21e .d{display:none}}' : '') + '}' +
    '@media (min-width:760px) and (max-aspect-ratio:1/1){' + I + '#stage .hlw{bottom:-360px!important}' + I + '#stage .tools{bottom:8px!important}' + (G === '1' ? ':host(.imm) .v21e.v21e svg{width:50px;height:50px!important}' : '') + '}';
  function pose(hl) { var r = hl.getRootNode(); if (!r.getElementById || r.getElementById('v21-eph')) return; var s = document.createElement('style'); s.id = 'v21-eph'; s.textContent = CSS; r.appendChild(s); }

  window.V21AL = function (hl, d) {
    if (!window.Astronomy || !d.p) return avant(hl, d); var lg = (H.lang || 'fr').slice(0, 2), t = TX[lg] || TX.en, tel = innerWidth < 760, sig = [d.p.k, d.h, lg, tel].join('|'); if (hl.dataset.v21 === sig && hl.firstChild) return;
    var c; try { c = ciel(d.p, d.tz); } catch (e) { return avant(hl, d); } pose(hl); hl.dataset.v21 = sig; var nv = hl.dataset.lieu !== d.n; hl.dataset.lieu = d.n;
    var zh = lg === 'zh', la = zh ? (d.p.lat >= 0 ? '北纬 ' : '南纬 ') + dms(d.p.lat, '', '') : dms(d.p.lat, 'N', 'S'), lo = zh ? (d.p.lon >= 0 ? '东经 ' : '西经 ') + dms(d.p.lon, '', '') : dms(d.p.lon, 'E', lg === 'fr' || lg === 'it' ? 'O' : 'W'), ok = d.rs[0] && d.rs[1], ph = d.ph.toLowerCase(); if (ph.length > 14) ph = ph.replace(/^lun[ae] /, '').replace(/ (de lune|di luna|moon)$/, '');
    var maint = esc(d.h) + t.sep + esc(d.sl), rs = ok ? esc(d.rs[0]) + ' – ' + esc(d.rs[1]) : '', ecl = t.ecl(c.il), so = (tel ? '' : t.soleil + ' ') + rs, P = function (k, x) { return '<p class="' + k + '">' + x + '</p>'; }, h;
    if (lg !== 'zh' && (tel || /lun[ae]|moon/.test(ph))) ecl = ecl.replace(/^(lun[ae]|Moon) /, '');
    if (G === '1') h = '<div>' + sphere(d.p) + P('n', la) + P('n', lo) + '</div><div>' + jour(c) + P('i', maint) + P('d', rs ? so : '') + '</div><div>' + lunaison(c) + P('i', esc(ph)) + P('d', ecl) + '</div>';
    else if (G === '2') { var W = tel ? 346 : 230, X = function (x) { return (7 + (W - 14) * x / 24) / W * 100; };
      h = '<div class="co">' + P('n', la) + P('n', lo) + P('d i', maint) + '</div><div class="so">' + course(c, W) + '<div class="ro d">' + (ok ? '<span style="left:' + f(X(c.j.r)) + '%">' + esc(d.rs[0]) + '</span><span style="left:' + f(X(c.j.s)) + '%">' + esc(d.rs[1]) + '</span>' : '') + '</div></div><div class="lu">' + svg(60, 60, lune(30, 30, 29, c)) + '<div>' + P('i', esc(ph)) + P('d', ecl) + '</div></div>'; }
    else { var w = tel ? 163 : 254;
      h = '<div>' + regle(d.p.lat, w, 90) + '<div class="li">' + P('n', la) + (tel ? '' : P('d i', t.la)) + '</div></div><div>' + regle(d.p.lon, w, 180) + '<div class="li">' + P('n', lo) + (tel ? '' : P('d i', t.lo)) + '</div></div><div>' + bande(c, w) + '<div class="li">' + P('i', maint) + (tel ? '' : P('d', rs)) + '</div></div><div class="lu">' + svg(60, 60, lune(30, 30, 29, c)) + '<div>' + P('i', esc(ph)) + P('d', ecl) + '</div></div>'; }
    hl.innerHTML = '<div class="v21e' + (nv ? ' nv' : '') + '">' + h + '</div>';
  };
})();
