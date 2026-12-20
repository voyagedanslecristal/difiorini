/* The Art of Adornment · la une, 20 décembre 2026 : « À quoi sert un bijou ? » dans la grotte de Bizmoune.
   Trois mises en scène à essayer, sur la une seulement (?bz=1 à 3) ; sans ?bz, la une reste telle quelle.
   Les trente-deux coquillages sont les vrais (photographies A. Bouzouggar, INSAP, dans Sehasseh et al., Science Advances, 2021, CC BY-NC),
   détourés un à un dans une/bizmoune/, montrés en grand, jamais rognés ni floutés. Le noir n'est jamais une boîte : c'est la roche, à bords de roche.
   1 La bouche de la grotte : une arche de nuit s'ouvre dans le lin ; on y entre au défilement, le collier y tourne en perspective, les coquillages les plus proches en très grand.
   2 Le rang : une faille de nuit traverse toute la page ; le rang passe en très gros plan, le fil dans les perforations, la lumière au centre.
   3 La descente : on descend de cent quarante-deux mille ans, le compteur tourne, et les coquillages attendent au fond, la réponse avec eux.
   Styles : bizmoune.css. Le clic garde l'entrée dans l'essai de la une. */
(function () {
  'use strict';
  var BZ = (location.search.match(/[?&]bz=([1-3])/) || [])[1]; if (!BZ) return;
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  var host = B.host, calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TX = {
    fr: { lieu: 'Grotte de Bizmoune, Essaouira', age: 'il y a cent quarante-deux mille ans', cr: 'Les coquillages de Bizmoune · photographies A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', esp: 'Tritia gibbosula, percés et portés', auj: 'aujourd’hui', ans: 'ans', cm: '1 cm' },
    en: { lieu: 'Bizmoune Cave, Essaouira', age: 'one hundred and forty-two thousand years ago', cr: 'The Bizmoune shells · photographs A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', esp: 'Tritia gibbosula, pierced and worn', auj: 'today', ans: 'years', cm: '1 cm' },
    it: { lieu: 'Grotta di Bizmoune, Essaouira', age: 'centoquarantaduemila anni fa', cr: 'Le conchiglie di Bizmoune · fotografie A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', esp: 'Tritia gibbosula, forate e indossate', auj: 'oggi', ans: 'anni', cm: '1 cm' },
    zh: { lieu: '埃萨维拉，比兹穆恩洞穴', age: '十四万二千年前', cr: '比兹穆恩贝壳 · 摄影 A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', esp: 'Tritia gibbosula，穿孔佩戴', auj: '今天', ans: '年', cm: '1 厘米' }
  };
  /* largeur, hauteur du détourage, puis centre de la perforation (0 à 1) */
  var PP = [[403,545,.332,.677],[400,520,.312,.61],[372,497,.358,.647],[358,478,.5,.5],[349,450,.434,.632],[404,500,.44,.665],[372,488,.364,.638],[398,478,.502,.649],[373,461,.38,.654],[383,495,.372,.66],[403,482,.376,.598],[367,480,.429,.645],[281,402,.5,.5],[341,392,.421,.655],[410,498,.387,.685],[368,500,.5,.5],[440,507,.5,.5],[365,449,.363,.673],[391,495,.368,.656],[311,475,.5,.5],[361,422,.359,.627],[353,428,.385,.627],[359,432,.387,.692],[360,386,.322,.695],[390,448,.348,.659],[372,444,.454,.67],[347,415,.413,.668],[310,366,.412,.721],[328,400,.422,.652],[369,459,.395,.654],[371,421,.401,.713],[338,376,.365,.661]], N = PP.length;
  function L() { var l = B.lang ? B.lang() : 'en'; return TX[l] ? l : 'en'; }
  function q1(q, r) { return (r || document).querySelector(q); }
  function $(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = cl(x); return x * x * (3 - 2 * x); }
  function alea(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  /* un profil de roche : bruit fractal, n + 1 valeurs entre −1 et 1 */
  function roche(n, graine, oct) {
    var r = alea(graine), out = [], amp = 1, f = 3, tot = 0, o, i; for (i = 0; i <= n; i++) out[i] = 0;
    for (o = 0; o < (oct || 5); o++) { var g = []; for (i = 0; i <= f + 1; i++) g[i] = r() * 2 - 1; for (i = 0; i <= n; i++) { var x = i / n * f, a = Math.floor(x), u = x - a; u = u * u * (3 - 2 * u); out[i] += amp * (g[a] * (1 - u) + g[a + 1] * u); } tot += amp; amp *= .52; f = Math.round(f * 2.15); }
    return out.map(function (v) { return v / tot; });
  }
  function pl(P) { return P.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(''); }

  var cur = null, raf = 0, tick = null, t0 = performance.now();

  function lire(phr) {
    var s = q1('svg.s1', phr) || q1('svg', phr); if (!s) return null;
    var tt = $('text', s).filter(function (t) { return !t.classList.contains('q'); }).map(function (t) { return t.textContent; }).filter(Boolean);
    var q = q1('.q textPath', s), im = q1('image', s);
    return { t: tt.slice(0, 2), q: q ? q.textContent : '', src: im ? (im.getAttribute('href') || im.getAttribute('xlink:href')) : '', b: q1('button', phr) };
  }

  function monte(phr) {
    var d = lire(phr); if (!d || !d.src) return; var l = L(), u = TX[l];
    var old = q1('.bz', phr); if (old) old.remove();
    var w = document.createElement('div'); w.className = 'bz bz' + BZ; w.setAttribute('lang', l === 'zh' ? 'zh-Hans' : l);
    var ey = '<p class="bz-ey">' + esc(u.lieu) + '<i> · </i><span>' + esc(u.age) + '</span></p>', ti = '<h2 class="bz-t">' + esc(d.t[0] || '') + ' ' + esc(d.t[1] || '') + '</h2>', qu = '<p class="bz-q">' + esc(d.q) + '</p>';
    var fond = '<svg class="bz-fd" aria-hidden="true"></svg>', per = '<div class="bz-pp"><svg class="bz-fl" aria-hidden="true"><path/></svg></div>';
    if (BZ === '1') w.innerHTML = '<div class="bz-st"><div class="bz-in">' + fond + per + '<div class="bz-h">' + ey + ti + qu + '</div></div></div>';
    if (BZ === '2') w.innerHTML = '<div class="bz-st">' + fond + per + '<div class="bz-h">' + ey + ti + '</div>' + qu + '<p class="bz-cm"><b></b>' + esc(u.cm) + '<span>' + esc(u.esp) + '</span></p></div>';
    if (BZ === '3') w.innerHTML = '<div class="bz-st">' + fond + '<div class="bz-h">' + '<p class="bz-ey">' + esc(u.lieu) + '</p>' + ti + '</div><p class="bz-n"><span></span><small>' + esc(u.ans) + '</small></p>' + per + qu + '</div>';
    w.insertAdjacentHTML('beforeend', '<p class="bz-cr">' + esc(u.cr) + '</p>');
    phr.appendChild(w); phr.classList.add('bz-on');
    w.addEventListener('click', function () { if (d.b) d.b.click(); });
    w.setAttribute('role', 'link'); w.tabIndex = 0; w.setAttribute('aria-label', (d.t.join(' ') + ' ' + d.q).trim());
    w.addEventListener('keydown', function (e) { if (e.key === 'Enter' && d.b) d.b.click(); });
    var st = q1('.bz-st', w), pp = q1('.bz-pp', w), base = d.src.replace(/[^\/]*$/, '') + 'bizmoune/';
    var E = PP.map(function (p, i) { var im = document.createElement('img'); im.src = base + 'p' + (i < 10 ? '0' : '') + i + '.webp'; im.alt = ''; im.draggable = false; im.decoding = 'async'; pp.appendChild(im); return im; });
    var r = alea(23), J = PP.map(function () { return [r(), r(), r()]; });
    cur = { w: w, st: st, pp: pp, E: E, J: J, u: u, d: d, th: q1('.bz-fl path', w), fd: q1('.bz-fd', w), z: 1, W: 0, V: 0 };
    (BZ === '1' ? bouche : BZ === '2' ? rang : descente)(cur);
    if (!raf) boucle();
  }

  /* la une est agrandie (zoom) : on mesure en unités de la page, et le bloc prend toute la largeur de la fenêtre */
  function cadre(c) {
    var p = c.w.parentNode, r = p.getBoundingClientRect(), z = r.width / (p.offsetWidth || 1) || 1, W = document.documentElement.clientWidth / z, V = innerHeight / z;
    c.w.style.width = W.toFixed(1) + 'px'; c.w.style.marginLeft = (-r.left / z).toFixed(1) + 'px';
    var ch = Math.abs(W - c.W) > 1 || Math.abs(V - c.V) > 60; c.z = z; if (ch) { c.W = W; c.V = V; } return ch;
  }
  function pose(im, x, y, h, rot, o, zi) { im.style.height = h.toFixed(1) + 'px'; im.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%) rotate(' + rot.toFixed(2) + 'deg)'; im.style.filter = o > .995 ? '' : 'brightness(' + o.toFixed(3) + ')'; if (zi != null) im.style.zIndex = zi; }
  /* où se trouve la perforation d'un coquillage posé en (x, y), haut de h, tourné de rot degrés */
  function trou(i, x, y, h, rot) { var p = PP[i]; if (p[2] === .5 && p[3] === .5) return null; var w = h * p[0] / p[1], dx = (p[2] - .5) * w, dy = (p[3] - .5) * h, a = rot * Math.PI / 180; return [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)]; }
  function defs(W, H) { return '<filter id="bzb" filterUnits="userSpaceOnUse" x="-120" y="-120" width="' + (W + 240).toFixed(0) + '" height="' + (H + 240) + '"><feGaussianBlur stdDeviation="26"/></filter>' + DEFS; }
  var DEFS =
    '<filter id="bzn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .78  0 0 0 0 .6  0 0 0 0 .42  0 0 0 .55 -.2"/></filter>';

  /* ——— 1 La bouche de la grotte ——— */
  function bouche(c) {
    var G = null, inn = q1('.bz-in', c.w), hd = q1('.bz-h', c.w);
    function arche(cx, fy, a, b, g, ouverte) {
      var n = 170, bz = roche(n, g, 6), gr = roche(n, g + 5, 2), P = [], i;
      for (i = 0; i <= n; i++) { var f = Math.PI * i / n, co = Math.cos(f), si = Math.sin(f), k = 1 + .075 * bz[i] + .085 * gr[i]; P.push([cx - a * (co < 0 ? -1 : 1) * Math.pow(Math.abs(co), .82) * k, fy - b * Math.pow(si, .5) * k]); }
      if (ouverte) return pl(P);
      var m = 120, so = roche(m, g + 9, 6), x0 = P[n][0], x1 = P[0][0]; for (i = 1; i < m; i++) P.push([x0 + (x1 - x0) * i / m, fy + b * .03 * so[i] * Math.sin(Math.PI * i / m) + b * .012 * Math.sin(Math.PI * i / m)]);
      return pl(P) + 'Z';
    }
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, H = Math.round(tel ? V * .92 : Math.min(V * .95, W * .68)); c.st.style.height = H + 'px';
      var cx = W / 2, fy = H * .925, a = W * (tel ? .485 : .455), b = H * .9, D = arche(cx, fy, a, b, 7), h = '';
      [[1.04, 1.045, 41, .42], [1.085, 1.095, 57, .28], [1.14, 1.155, 73, .16]].forEach(function (x) { h += '<path d="' + arche(cx, fy, a * x[0], b * x[1], x[2], 1) + '" fill="none" stroke="#8C6B45" stroke-width="1" opacity="' + x[3] + '"/>'; });
      c.fd.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H); c.fd.innerHTML = '<defs>' + defs(W, H) + '<clipPath id="bzc"><path d="' + D + '"/></clipPath><radialGradient id="bzg" cx="50%" cy="60%" r="64%"><stop offset="0" stop-color="#050302"/><stop offset=".55" stop-color="#100905"/><stop offset="1" stop-color="#2A1A0F"/></radialGradient><linearGradient id="bzs" x1="0" y1="0" x2="0" y2="1"><stop offset=".74" stop-color="#3B2717" stop-opacity="0"/><stop offset="1" stop-color="#5A3E27" stop-opacity=".75"/></linearGradient></defs>' +
        h + '<path d="' + D + '" fill="none" stroke="#7C5B38" stroke-width="34" filter="url(#bzb)" opacity=".2"/><path d="' + D + '" fill="url(#bzg)"/>' +
        '<g clip-path="url(#bzc)"><path d="' + D + '" fill="none" stroke="#8A6444" stroke-width="44" filter="url(#bzb)" opacity=".36"/><rect width="' + W + '" height="' + H + '" fill="url(#bzs)"/><rect width="' + W + '" height="' + H + '" filter="url(#bzn)" opacity=".42"/></g>' +
        '<path d="' + D + '" fill="none" stroke="#F8EED8" stroke-width="1.3" opacity=".85"/>';
      c.pp.style.clipPath = 'path("' + D + '")'; c.pp.style.webkitClipPath = c.pp.style.clipPath;
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      hd.style.top = (fy - b + b * (tel ? .15 : .1)).toFixed(0) + 'px'; hd.style.width = Math.min(a * 1.15, 660).toFixed(0) + 'px'; c.w.style.setProperty('--b', (b / 100).toFixed(2) + 'px');
      inn.style.transformOrigin = '50% ' + (fy / H * 100).toFixed(1) + '%';
      G = { cx: cx, fy: fy, a: a, b: b, H: H, tel: tel };
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var r = c.st.getBoundingClientRect(), V = c.V, top = r.top / c.z, k = ease((V - top) / (V * .9));
      inn.style.transform = 'scale(' + (.86 + .14 * k).toFixed(4) + ')';
      var b = G.b, yF = G.fy - b * (G.tel ? .46 : .5), yN = G.fy - b * .2, q = 1.75, sF = 1 / (1 + 2 * q), Hh = (yN - yF) / (1 - sF), y0 = yN - Hh;
      var Rx = Math.min(b * 1.06, G.a * (G.tel ? 1.5 : 1.08)), hN = Math.min(b * .35, Rx * .4), rot = (calme ? 0 : t / 70000) * 2 * Math.PI + (V - top) / V * .55, T = [], i;
      for (i = 0; i < N; i++) {
        var th = 2 * Math.PI * i / N + rot, Z = Math.cos(th), s = 1 / (1 + q * (1 - Z)), x = G.cx + Rx * Math.sin(th) * s * 1.22, y = y0 + Hh * s, h = hN * s * (PP[i][1] / 480), ro = (c.J[i][0] - .5) * 16 - Math.sin(th) * 10, lum = (s - sF) / (1 - sF);
        pose(c.E[i], x, y, h, ro, .16 + .84 * Math.pow(lum, .7), Math.round(s * 100) + 2); var tr = trou(i, x, y, h, ro); if (tr) T.push(tr);
      }
      c.th.setAttribute('d', pl(T) + 'Z');
      hd.style.opacity = ease((k - .25) / .45).toFixed(3);
    };
  }

  /* une faille de nuit, d'un bord à l'autre de la page : haut et bas en profil de roche */
  function faille(c, H, yh, yb, amp, grad, extra) {
    var W = c.W, n = 220, a = roche(n, 11, 6), b = roche(n, 29, 6), P = [], i;
    for (i = 0; i <= n; i++) P.push([-20 + (W + 40) * i / n, yh + amp * a[i]]);
    var haut = pl(P), Q = []; for (i = n; i >= 0; i--) Q.push([-20 + (W + 40) * i / n, yb + amp * b[i]]);
    var bas = pl(Q), D = haut + bas.replace(/^M/, 'L') + 'Z';
    c.fd.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
    c.fd.innerHTML = '<defs>' + defs(W, H) + '<clipPath id="bzc"><path d="' + D + '"/></clipPath><linearGradient id="bzg" x1="0" y1="0" x2="0" y2="1">' + grad + '</linearGradient></defs>' +
      '<path d="' + D + '" fill="none" stroke="#7C5B38" stroke-width="30" filter="url(#bzb)" opacity=".2"/><path d="' + D + '" fill="url(#bzg)"/>' +
      '<g clip-path="url(#bzc)"><path d="' + haut + '" fill="none" stroke="#8A6444" stroke-width="60" filter="url(#bzb)" opacity=".5"/><path d="' + bas + '" fill="none" stroke="#8A6444" stroke-width="60" filter="url(#bzb)" opacity=".42"/><rect width="' + W + '" height="' + H + '" filter="url(#bzn)" opacity=".4"/>' + (extra || '') + '</g>' +
      '<path d="' + haut + '" fill="none" stroke="#F8EED8" stroke-width="1.3" opacity=".85"/><path d="' + bas + '" fill="none" stroke="#F8EED8" stroke-width="1.3" opacity=".7"/>';
    c.pp.style.clipPath = 'path("' + D + '")'; c.pp.style.webkitClipPath = c.pp.style.clipPath;
    q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
  }

  /* ——— 2 Le rang ——— */
  function rang(c) {
    var G = null, cm = q1('.bz-cm', c.w);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, H = Math.round(tel ? V * .9 : Math.min(V * .9, W * .62)); c.st.style.height = H + 'px';
      faille(c, H, H * .06, H * .94, H * .03, '<stop offset="0" stop-color="#2A1A0F"/><stop offset=".3" stop-color="#0D0704"/><stop offset=".7" stop-color="#070403"/><stop offset="1" stop-color="#22150C"/>');
      var h = Math.min(H * (tel ? .3 : .36), 250), X = [], x = 0, i; for (i = 0; i < N; i++) { var w = h * PP[i][0] / 480 * 1.02; X.push(x + w / 2); x += w; }
      G = { H: H, h: h, X: X, len: x, tel: tel }; c.w.style.setProperty('--b', (H / 100).toFixed(2) + 'px'); cm.firstChild.style.width = (h * .68).toFixed(0) + 'px';
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, r = c.st.getBoundingClientRect(), top = r.top / c.z, off = (V - top) * .85 + (calme ? 0 : t * .024), yc = G.H * (G.tel ? .7 : .66), T = [], i, mg = G.h;
      for (i = 0; i < N; i++) {
        var x = (((G.X[i] - off) % G.len) + G.len) % G.len - mg, d = (x - W / 2) / (W * .58), y = yc - G.H * .03 * d * d + (c.J[i][1] - .5) * G.h * .05, ro = (c.J[i][0] - .5) * 13 - d * 3, h = G.h * PP[i][1] / 480;
        pose(c.E[i], x, y, h, ro, .2 + .8 * Math.max(0, 1 - Math.pow(Math.abs(d), 1.7))); var tr = trou(i, x, y, h, ro); if (tr) T.push(tr);
      }
      T.sort(function (a, b) { return a[0] - b[0]; }); c.th.setAttribute('d', pl(T));
    };
  }

  /* ——— 3 La descente ——— */
  function descente(c) {
    var G = null, nb = q1('.bz-n', c.w), nv = q1('.bz-n span', c.w), qu = q1('.bz-q', c.w), der = -1;
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, cols = tel ? 4 : 8, rows = N / cols, gx = W * (tel ? .9 : .82) / cols, h = Math.min(gx / .8, V * .23), gy = h * 1.02, y1 = V * 1.12, y2 = y1 + rows * gy, H = Math.round(y2 + V * .38); c.st.style.height = H + 'px';
      var st = '', i, n = 200; for (i = 0; i < 11; i++) { var yy = V * .34 + (y1 - V * .3) * i / 10, rr = roche(n, 100 + i * 7, 5), P = []; for (var j = 0; j <= n; j++) P.push([W * j / n, yy + 14 * rr[j]]); st += '<path d="' + pl(P) + '" fill="none" stroke="#C4A067" stroke-width="1" opacity="' + (.07 + .012 * i).toFixed(3) + '"/>'; }
      /* la règle des profondeurs, comme sur un relevé de fouille */
      var xr = W * (tel ? .06 : .07), ya = V * .34, yb = y1 + V * .04; st += '<path d="M' + xr + ' ' + ya + 'V' + yb + '" stroke="#C4A067" stroke-width="1" opacity=".5"/>';
      for (i = 0; i <= 14; i++) { var ty = ya + (yb - ya) * i / 14.2; st += '<path d="M' + xr + ' ' + ty.toFixed(1) + 'h' + (i % 5 ? 7 : 16) + '" stroke="#C4A067" stroke-width="1" opacity=".6"/>'; }
      st += '<text x="' + (xr + 24) + '" y="' + (ya + 4) + '" class="bz-rg">' + esc(c.u.auj) + '</text><text x="' + (xr + 24) + '" y="' + (yb + 4) + '" class="bz-rg">− 142 000</text><path d="M' + xr + ' ' + yb + 'h16" stroke="#C4A067" stroke-width="1" opacity=".9"/>';
      faille(c, H, V * .05, H - V * .05, V * .026, '<stop offset="0" stop-color="#2C1C10"/><stop offset=".14" stop-color="#0E0805"/><stop offset=".86" stop-color="#060302"/><stop offset="1" stop-color="#22150C"/>', st);
      var r = alea(5), P2 = []; for (i = 0; i < N; i++) { var col = i % cols, row = Math.floor(i / cols); P2.push([W / 2 + (col - (cols - 1) / 2 + (r() - .5) * .5 + (row % 2 ? .2 : -.2)) * gx, y1 + (row + .5 + (r() - .5) * .46) * gy, (r() - .5) * 70, .84 + r() * .2]); }
      G = { H: H, h: h, y1: y1, y2: y2, P: P2, ya: ya }; c.w.style.setProperty('--b', (V / 100).toFixed(2) + 'px');
      qu.style.top = (y2 + V * .05).toFixed(0) + 'px';
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var V = c.V, r = c.st.getBoundingClientRect(), top = r.top / c.z, yv = V * .46 - top, ymin = V * .5, ymax = G.y1 - V * .25, y = Math.max(ymin, Math.min(ymax, yv)), p = cl((yv - V * .36) / (ymax - V * .36));
      nb.style.transform = 'translate(-50%,' + y.toFixed(1) + 'px) translateY(-50%)'; nb.style.opacity = ease((yv - V * .2) / (V * .3)).toFixed(3);
      var v = p >= 1 ? 142000 : Math.round(142000 * p / 100) * 100; if (v !== der) { der = v; nv.textContent = '− ' + String(v).replace(/\B(?=(\d{3})+$)/g, '\u2009'); }
      for (var i = 0; i < N; i++) { var b = G.P[i], sy = b[1] + top, o = ease((V * 1.02 - sy) / (V * .42)), fl = calme ? 0 : Math.sin(t / 2300 + i * 1.7) * 1.2; pose(c.E[i], b[0], b[1] + (1 - o) * V * .05, G.h * PP[i][1] / 480 * b[3], b[2] + fl, .08 + .92 * o); }
      qu.style.opacity = ease((V * .95 - (G.y2 + top)) / (V * .3)).toFixed(3);
    };
  }

  function boucle() { raf = requestAnimationFrame(function (now) { raf = 0; if (cur && cur.f && document.contains(cur.w)) { var r = cur.w.getBoundingClientRect(); if (r.bottom > -300 && r.top < innerHeight + 300 || !cur.vu) { cur.vu = 1; cur.f(window.BZ_T != null ? window.BZ_T : now - t0); } } boucle(); }); }
  window.TAOABiz = { pas: function (ms) { if (cur && cur.f) cur.f(ms); } };   /* pour les captures : avancer l'horloge à la main */

  function voir() { var p = q1('.nv .phr', host); if (p && !q1('.bz', p) && q1('svg', p)) monte(p); }
  new MutationObserver(function () { clearTimeout(tick); tick = setTimeout(voir, 60); }).observe(host, { childList: true, subtree: true });
  voir();
})();
