/* La frise · l'ouverture de chaque époque (à l'essai, ?oe=1 à 3). 1er janvier 2027, Laura-Rachel : « propose une meilleure façon de présenter cela ».
   1 : le nom, immense, debout dans le ciel, derrière le paysage ; les dates et la phrase sur le sol, où rien ne passe derrière elles
   2 : le nom et la phrase sur une seule ligne, au sol, comme le titre « Le Fil des âges »
   3 : la phrase seule, en grand, au sol ; le nom reste celui de la barre, en bas */
(function () {
  'use strict';
  var V = +(/[?&]oe=(10|[1-9])/.exec(location.search) || [0, 0])[1]; if (!V) return;
  var d = document, K = null, S = null, cle = '', n = 0;
  var F = window.__FONDS || []; if (V === 1) [4, 6].forEach(function (k) { if (F[k] && !F[k].ma) { F[k].f += 'a'; F[k].ma = 2; } });   // Versailles, Paris : la même image, où la ville est distinguée de son ciel
  if (V === 1) { if (F[7]) F[7].ma = 3; if (F[9]) F[9].ma = 4; }   // la mer de Sargent : tout ce qui est au-dessus de son horizon est ciel ; la voûte étoilée : tout est ciel
  var css = d.createElement('style'), z = 'html .zst.zst .zk.ovr';
  css.textContent = z + '{left:0!important;top:0!important;width:100%!important;height:100%!important;transform:none!important;text-align:center;pointer-events:none;white-space:normal}' +
    z + ' .ovr-t{position:absolute;left:0;right:0;top:var(--oy);transform:translateY(var(--od,0px));box-sizing:border-box;padding:0 max(7vw,84px);pointer-events:none}' +
    z + ' small{display:block;margin:0!important;font:400 calc(21px*var(--os))/1.2 "EB Garamond",serif!important;font-variant:small-caps!important;text-transform:lowercase;letter-spacing:.09em!important;text-wrap:balance;color:#241E18!important;text-shadow:none!important}' +
    z + ' p{margin:calc(14px*var(--os)) auto 0!important;max-width:calc(820px*var(--os))!important;font:italic 400 calc(33px*var(--os))/1.34 "EB Garamond",serif!important;color:#241E18!important;text-shadow:none!important;text-wrap:balance}' +
    (V !== 2 ? z + ' b{position:absolute!important;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);font-size:1px!important}' : '') +
    (V === 2 ? z + ' .ovr-t{display:grid;grid-template-columns:auto fit-content(calc(560px*var(--os)));justify-content:space-between;column-gap:calc(64px*var(--os));align-items:last baseline;text-align:left}' + z + ' small{grid-column:1;grid-row:1}' +
      z + ' b{grid-column:1;grid-row:2;font-size:calc(var(--on)*var(--os))!important;line-height:1!important;letter-spacing:.06em!important;padding:0!important;margin:calc(12px*var(--os)) 0 0;white-space:nowrap;color:#241E18!important;text-shadow:none!important}' +
      z + ' p{grid-column:2;grid-row:2;margin:0!important;max-width:calc(620px*var(--os))!important;font-size:calc(29px*var(--os))!important}' : '') +
    (V === 4 || V === 6 || V === 7 ? '@media(min-width:761px){' + z + ' .ovr-t{width:var(--ol,1100px);left:50%;right:auto;margin-left:calc(var(--ol,1100px)/-2);padding:0;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:48px;align-items:first baseline;text-align:left}' + z + ' small{white-space:nowrap}' + z + ' small.lg{white-space:normal;max-width:272px}' + z + ' p{margin:0!important;max-width:calc(690px*var(--os))!important;font-size:calc(30px*var(--os))!important}}' : '') +
    (V === 3 ? z + ' p{font-size:calc(50px*var(--os))!important;line-height:1.22!important;max-width:calc(1120px*var(--os))!important;font-style:normal!important;letter-spacing:-.005em}' : '') +
    /* le nom n'est pas écrit deux fois : celui de la barre attend que l'ouverture soit passée */
    (V !== 3 ? '.vt-h,.vt-c,.vt-v{transition:opacity .5s}html.ovr-la .vt-h,html.ovr-la .vt-c,html.ovr-la .vt-v{opacity:0!important}' : '') +
    '@media(max-width:760px){html .zst.znuit.znuit .zk.ovr.ovr small,html .zst.znuit.znuit .zk.ovr.ovr p,html .zst.znuit.znuit .zk.ovr.ovr b,html .zst.znuit.znuit .zk.ovr.ovr .ovr-u{color:#F8F1E3!important}' + z + ' .ovr-t{padding:0 26px}' + z + ' small{font-size:17px!important}' + z + ' p{font-size:21px!important;line-height:1.34!important;max-width:340px!important;margin-top:10px!important}' +
    (V === 2 ? z + ' .ovr-t{display:block}' + z + ' b{font-size:var(--op)!important;margin-top:8px}' : '') +
    (V === 3 ? z + ' p{font-size:26px!important;line-height:1.25!important}' : '') + '}';
  /* 8 : une seule phrase, d'une seule taille : le nom en romain, la suite en italique · 9 : un texte à la fois, le nom et ses dates, puis la phrase seule · 10 : le nom à un bord, les dates à l'autre, la phrase entre les deux */
  if (V > 7) css.textContent += z + ' .ovr-t{display:block;text-align:center;padding:0 max(7vw,84px)}' + z + ' b{position:static!important;width:auto;height:auto;clip-path:none;overflow:visible;color:#241E18!important;text-shadow:none!important;padding:0!important;text-transform:none!important}' +
    (V === 8 ? z + ' .ovr-u{margin:0 auto!important;padding-top:calc(18px*var(--os));max-width:calc(880px*var(--os));font:italic 400 calc(38px*var(--os))/1.32 "EB Garamond",serif;color:#241E18;text-wrap:balance}' + z + ' .ovr-u b{display:inline!important;font:400 1em/1 "EB Garamond",serif!important;letter-spacing:0!important}' : '') +
    (V === 9 ? z + ' b{display:block;font:300 calc(84px*var(--os))/1.1 "Cormorant Garamond",serif!important;letter-spacing:.02em!important}' + z + ' small{margin-top:calc(12px*var(--os))!important}' + z + ' p{position:absolute;left:0;right:0;top:0;margin:0 auto!important;max-width:calc(780px*var(--os))!important;font-size:calc(36px*var(--os))!important}' : '') +
    (V === 10 ? z + ' .ovr-t{display:grid;grid-template-columns:1fr minmax(0,auto) 1fr;column-gap:48px;align-items:first baseline;padding:0 78px}' + z + ' b{text-align:left;font:300 calc(44px*var(--os))/1 "Cormorant Garamond",serif!important;letter-spacing:.01em!important;white-space:nowrap}' + z + ' p{margin:0!important;max-width:calc(560px*var(--os))!important;font-size:calc(27px*var(--os))!important}' + z + ' small{text-align:right;justify-self:end;max-width:250px}' : '') +
    '@media(max-width:760px){' + z + ' .ovr-t{padding:0 26px}' + z + ' .ovr-u{font-size:25px;max-width:340px}' + (V === 9 ? z + ' b{font-size:46px!important}' + z + ' p{font-size:25px!important;max-width:336px!important;margin:0 auto!important}' : '') + (V === 10 ? z + ' .ovr-t{display:grid;grid-template-columns:auto 1fr;column-gap:20px;row-gap:18px}' + z + ' b{font-size:31px!important}' + z + ' small{grid-column:2;grid-row:1;max-width:150px;font-size:15px!important}' + z + ' p{grid-column:1/3;text-align:left;max-width:none!important;margin:0!important}' : '') + '}';
  d.head.appendChild(css);
  function sm(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function court(t) { return t.replace(/^(La |Le |Les |L[’'])/, ''); }
  function pret(st) {
    K = st.k; S = st.s;
    K.forEach(function (o) {
      var c = o.n, b = c.querySelector('b'), t = d.createElement('div'); t.className = 'ovr-t';
      o._nom = court(b.textContent); [c.querySelector('small'), b, c.querySelector('p')].forEach(function (e) { t.appendChild(e); });
      if (V === 2) b.innerHTML = b.innerHTML.replace(/^(La |Le |Les |L[’'])/, '');
      var sm0 = t.firstElementChild; if (sm0.textContent.length > 26) sm0.classList.add('lg'); sm0.innerHTML = sm0.innerHTML.replace(/av\. J/, 'av.\u00a0J');
      if (V > 7) { var nm = b.innerHTML; if (V !== 8) t.insertBefore(b, t.firstChild); if (V === 10) t.appendChild(sm0);
        if (V === 8) { var u = el('div', 'ovr-u'), ph = t.querySelector('p').innerHTML; u.innerHTML = '<b>' + nm + '.</b> ' + ph; t.textContent = ''; t.appendChild(sm0); t.appendChild(u); u.style.marginTop = '14px'; } }
      c.appendChild(t); c.classList.add('ovr');
      if (V === 2) { var l = o._nom.length; t.style.setProperty('--on', (l > 14 ? 58 : 78) + 'px'); t.style.setProperty('--op', Math.min(40, 470 / l) + 'px'); }
    });
  }
  var PO = '"Cormorant Garamond",serif';
  function ecris(g, t, x, y, f, ls, me) {                      // capitales espacées une à une ; l'exposant d'un siècle, petit et haut
    var X = x, m = /^([IVX]+)(e)( .*)$/.exec(t), L = (m ? m[1] + '\u0001' + m[3] : t).split('');
    L.forEach(function (c) { var u = c === '\u0001'; g.font = '300 ' + (u ? f * .5 : f) + 'px ' + PO; c = u ? 'E' : c.toLocaleUpperCase('fr'); if (!me) g.fillText(c, X, u ? y - f * .3 : y); X += g.measureText(c).width + ls * f * (c === ' ' ? .2 : 1); });
    return X - x - ls * f;
  }
  /* R : la place du nom (voir REG). Deux mots peuvent s'écarter (ec, en largeurs de scène : le bord droit du premier, le bord gauche du second) pour encadrer un château */
  function dessine(o, W, H, hy, D, R) {
    var t = o._nom, pet = W <= 760, cv = d.createElement('canvas'), g = cv.getContext('2d'), esp = t.lastIndexOf(' '), lg = (pet && t.length > 13 || R.ec) && esp > 0 ? [t.slice(0, esp), t.slice(esp + 1)] : [t], ls = .06, ec = R.ec,
      lar = lg.map(function (l) { return ecris(g, l, 0, 0, 100, ls, 1); }), w0 = Math.max.apply(0, lar), L = (R.l || (pet ? .86 : .74)) * W,
      f = Math.min((ec ? Math.min((ec[0] - ec[2]) * W / lar[0], (ec[3] - ec[1]) * W / lar[1]) : L / w0) * 100, hy * (R.f || (pet ? (lg[1] ? .3 : .44) : .5))), n2 = lg[1] && !ec ? 1 : 0, h = f * (1.02 + n2 * .84), w = W;
    cv.width = Math.round(w * D); cv.height = Math.round(h * D); g.setTransform(D, 0, 0, D, 0, 0); g.fillStyle = '#000';
    lg.forEach(function (l, i) { var lw = lar[i] * f / 100, x = ec ? (i ? ec[1] * W : ec[0] * W - lw) : (R.cx || .5) * w - lw / 2; ecris(g, l, x, f * .94 + (ec ? 0 : i * f * .84), f, ls); });
    return { cv: cv, n: ++n, x: 0, w: w, h: h, f: f, base: f * .94 + n2 * f * .84 };
  }
  /* ———— 4 : des lettres découpées, debout sur le sol comme des châssis de théâtre ; on avance, elles s'écartent vers les coulisses et laissent passer ———— */
  var LE = {}, ZP = 1.35;                                     // ZP : où le mot est planté, en pas après l'arrêt du titre
  function lettre(c, f, pet, u) {                             // une lettre de papier : sa face peinte à l'encre, sa tranche claire, son ombre couchée
    var P = 2, g, m = d.createElement('canvas').getContext('2d'), po = '500 ' + f * P + 'px ' + PO; m.font = po; var w = m.measureText(c).width, pl = f * .16 * P, e = el('div', 'ovl'), cv = d.createElement('canvas'), H = Math.round(f * P * 1.02), W = Math.round(w + 2 * pl);
    cv.width = W; cv.height = H; g = cv.getContext('2d'); g.font = po; var y = f * P * .98, n = Math.max(2, Math.round(f * P * .016)), q;
    g.fillStyle = '#B9A98C'; for (q = n; q > 0; q--) g.fillText(c, pl + q, y - q * .35); g.fillStyle = '#F3EBDB'; g.fillText(c, pl - P * .5, y - P * .5);
    var gd = g.createLinearGradient(0, y - f * P * .7, 0, y); gd.addColorStop(0, '#3A3129'); gd.addColorStop(1, '#1F1913'); g.fillStyle = gd; g.fillText(c, pl, y);
    var o = d.createElement('canvas'), h; o.width = W; o.height = H; h = o.getContext('2d'); h.font = po; h.fillStyle = '#3A2C1C'; h.fillText(c, pl, y); h.globalCompositeOperation = 'destination-in'; var k = h.createLinearGradient(0, y - f * P * .66, 0, y); k.addColorStop(0, 'rgba(0,0,0,.03)'); k.addColorStop(1, 'rgba(0,0,0,.5)'); h.fillStyle = k; h.fillRect(0, 0, W, H);
    [cv, o].forEach(function (t) { t.style.cssText = 'position:absolute;left:0;top:0;width:' + W / P + 'px;height:' + H / P + 'px'; });
    o.style.transformOrigin = '0 ' + y / P + 'px'; o.style.transform = 'scaleY(-.62) skewX(24deg)'; e.appendChild(o); e.appendChild(cv); e._w = w / P; e._p = pl / P; e._y = y / P; e.style.cssText = 'position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;pointer-events:none'; return e;
  }
  function el(t, c) { var e = d.createElement(t); e.className = c; return e; }
  function lettres(o, i, st, W, H, cm, dd, a) {
    var k = i + '|' + W + '|' + H, pet = W <= 760, L = LE.k === k ? LE : null, KK = 1.05;
    if (!L) {
      if (LE.b) LE.b.remove(); L = LE = { k: k, b: el('div', 'ovls'), l: [] }; L.b.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:456'; S.appendChild(L.b);
      var t = o._nom.replace(/^([IVX]+)e /, '$1E '), esp = t.lastIndexOf(' '), rg = pet && t.length > 11 && esp > 0 ? [t.slice(0, esp), t.slice(esp + 1)] : [t], lar = [], f = 100, ls = .07;
      var m = d.createElement('canvas').getContext('2d'); m.font = '500 100px ' + PO; rg.forEach(function (r, n) { lar[n] = r.split('').reduce(function (s, c) { return s + m.measureText(c.toLocaleUpperCase('fr')).width + 7; }, -7); });
      var lm = Math.max.apply(0, lar); f = Math.min(100 * W * (pet ? .86 : .78) / lm, H * (pet ? .15 : .235)); L.f = f; L.larg = lm * f / 100;
      rg.forEach(function (r, n) { var x = -lar[n] * f / 200; r.split('').forEach(function (c, j) { var u = j && /^[IVX]+E /.test(r) && j === r.indexOf('E '), ff = u ? f * .5 : f; if (c !== ' ') { var e = lettre(c.toLocaleUpperCase('fr'), ff); e._x = x; e._u = u ? f * .3 : 0; e._r = rg.length - 1 - n; e._mi = (x + e._w / 2) / (lar[n] * f / 200); L.b.appendChild(e); L.l.push(e); } m.font = '500 ' + ff + 'px ' + PO; x += m.measureText(c.toLocaleUpperCase('fr')).width + .07 * f; }); });
    }
    var hy = H * cm[0], CH = H * cm[1], s0 = KK / (KK + ZP), av = Math.max(0, -dd), ou = av * av * 3.2 + av * .35, op = o.n.style.visibility === 'visible' ? 1 : 0, pa = sm(2.75, 1.9, dd) * (1 - sm(.62, .9, av));
    L.b.style.display = pa > .01 ? '' : 'none'; L.b.style.opacity = pa.toFixed(3);
    L.l.forEach(function (e, n) {
      var di = KK + ZP + Math.max(dd, -.95) + e._r * 1.05, s = KK / di, r = s / s0, x = W / 2 + (e._x * r + (e._mi < 0 ? -1 : 1) * (.25 + Math.abs(e._mi)) * ou * W * .62), y = hy + CH * s - e._u * r;
      e.style.transform = 'translate3d(' + (x - e._p * r).toFixed(2) + 'px,' + (y - e._y * r).toFixed(2) + 'px,0) scale(' + r.toFixed(4) + ')'; e.style.zIndex = 9 - e._r;
      e.firstChild.style.opacity = e._u ? 0 : 1;
    });
    o.n.firstElementChild.style.setProperty('--ol', L.larg.toFixed(0) + 'px');
  }
  /* ———— 5 : le nom creusé dans le sol, à sa vraie perspective ———— */
  function creuse(o, i, W, H, dd, a) {
    var k = 'c' + i + (W <= 760), pet = W <= 760;
    if (k !== cle) { cle = k; var cv = d.createElement('canvas'), g = cv.getContext('2d'), lw = ecris(g, o._nom, 0, 0, 300, .07, 1); cv.width = Math.min(4096, Math.ceil(lw + 40)); cv.height = 250; g = cv.getContext('2d'); g.fillStyle = '#000'; ecris(g, o._nom, 20, 238, 300 * Math.min(1, 4056 / lw), .07); window.ZNOM = { cv: cv, n: ++n, x: 0, y: 0, w: 1, h: 1, c: [0, 0, 0], a: 0, g: 0, s: [1, 2, 1] }; }
    var N = window.ZNOM, q = Math.max(dd, -.9); N.s[0] = (pet ? 1.95 : 1.72) + q; N.s[1] = (pet ? 3.3 : 3.15) + q; N.s[2] = W / H * (pet ? .78 : .74); N.a = (1 - sm(1.5, 2.6, dd)) * (1 - sm(.45, .85, -dd));
  }
  /* ———— 6 et 7 : chaque époque s'ouvre par un de ses bijoux, dressé dans le paysage ; son nom lui sert de socle (6), ou passe dans l'anneau (7) ————
     f : l'image, celle de la frise ; h : sa hauteur (parts de la scène) ; e : la part de son pied que le nom cache ; x : un décalage, en parts de sa largeur ; t : 1, on le traverse */
  var BJ = [{ f: 'c-bracelet-coquille', t: 1 }, { f: 'c-torque', t: 1 }, { f: 'c-byzance', t: 1 }, { f: 'c-idia' }, { f: 'c-mariage', t: 1, l: .6 }, { f: 'c-serpent', h: .88, e: .02 }, { f: 'c-castellani-2', t: 1, e: .06 }, { f: 'c-hauser' }, { f: 'c-etoile-asie', h: .84 }, { f: 'c-kimberley', t: 1 }], BX = {};
  function bijou(o, i, W, H, cm, dd, a) {
    var b = BJ[i], pet = W <= 760, k = i + '|' + W + '|' + H, L = BX;
    if (L.k !== k) {
      if (L.b) L.b.remove(); L = BX = { k: k, b: el('div', 'ovb') }; L.b.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:470'; S.appendChild(L.b);
      var m = d.createElement('canvas').getContext('2d'), t = o._nom; var lw = function (q) { m.font = '300 100px ' + PO; return q.split('').reduce(function (s, c) { return s + m.measureText(c.toLocaleUpperCase('fr')).width + 7; }, -7); };
      var w0 = lw(t) - (/^[IVX]+e /.test(t) ? 29 : 0), f = Math.min((pet ? (b.l ? .74 : .87) : b.l || .76) * W / w0 * 100, H * (pet ? .125 : .2)); L.f = f;
      L.n = el('div', 'ovn'); L.n.style.cssText = 'position:absolute;left:0;right:0;text-align:center;white-space:nowrap;text-transform:uppercase;line-height:1;color:#241E18;font:300 ' + f.toFixed(1) + 'px/1 ' + PO + ';letter-spacing:.07em;padding-left:.07em;z-index:2';
      L.n.innerHTML = t.replace(/^([IVX]+)e /, '$1<sup style="font-size:.5em;vertical-align:baseline;position:relative;top:-.52em;line-height:0">e</sup> ');
      L.i = new Image(); L.i.src = 'a/' + b.f + '.webp'; L.i.alt = ''; L.i.style.cssText = 'position:absolute;left:0;top:0;z-index:1;transform-origin:50% 100%;will-change:transform'; L.b.appendChild(L.i); L.b.appendChild(L.n);
      if (V === 7 && b.t) { L.j = L.i.cloneNode(); L.j.style.zIndex = 3; L.b.appendChild(L.j); }
      o.n.firstElementChild.style.setProperty('--ol', Math.min(W * .9, w0 * f / 100).toFixed(0) + 'px');
    }
    var cap = L.f * .632, ba = H * (pet ? .56 : V === 7 && b.t ? .665 : .7), ht = H * (pet ? .132 : .055), pied = ba - cap * (1 - (b.e || .22)), hh = (pied - ht) * (b.h || 1);
    if (V === 7 && b.t) { pied = ba + cap * .62; hh = pied - ht; }
    if (L.i.naturalWidth) { var r = L.i.naturalWidth / L.i.naturalHeight; if (hh * r > W * (pet ? .74 : .5)) hh = W * (pet ? .74 : .5) / r;
      var av = Math.max(0, -dd), ve = Math.max(0, dd), sc = 1.05 / (1.05 + ve * .9) * (1 + av * (b.t ? 3.4 : .7)), pa = sm(2.6, 1.7, dd) * (1 - sm(b.t ? .2 : .12, b.t ? .52 : .42, av));
      [L.i, L.j].forEach(function (e, n) { if (!e) return; e.style.width = (hh * r).toFixed(1) + 'px'; e.style.height = hh.toFixed(1) + 'px';
        e.style.transformOrigin = av ? '50% 52%' : '50% 100%'; e.style.transform = 'translate3d(' + (W / 2 - hh * r / 2).toFixed(1) + 'px,' + (pied - hh).toFixed(1) + 'px,0) scale(' + sc.toFixed(4) + ')'; e.style.opacity = pa.toFixed(3); if (n) e.style.clipPath = 'inset(0 50% 0 0)'; }); }
    L.b.style.display = ''; L.n.style.top = (ba - L.f * .87 + 22 * sm(0, 2, ve)).toFixed(1) + 'px'; L.n.style.opacity = (sm(1.9, .8, ve) * (1 - sm(.05, .4, av))).toFixed(3);
    o.n.firstElementChild.style.setProperty('--oy', (ba + (pet ? 20 : H * .055)).toFixed(0) + 'px');
  }
  var POLICE = 0; if (d.fonts) d.fonts.load((V === 4 ? 500 : V > 5 ? 300 : 300) + ' 100px ' + PO, 'PRÉHISTOIRE').then(function () { POLICE = 1; }, function () { POLICE = 1; }); else POLICE = 1;
  /* la place du nom dans chaque paysage. h : la hauteur de son pied, en parts du ciel, pour que le relief en couvre environ le tiers ; l : sa largeur, cx : son milieu (parts de la scène) ; g : ce qu'on devine derrière le relief ; p : les mêmes sur un téléphone */
  var REG = [
    { l: .64, cx: .56, h: .05 }, { h: .4, l: .58, cx: .58 }, { h: .5, ec: [.306, .672, .05, .95] }, { h: .1, l: .68, cx: .44 }, { h: .17, l: .6, cx: .49 },
    { h: .46, l: .54, cx: .56 }, { h: .17 }, { h: .06, cx: .55 }, { h: .36, l: .62, cx: .43 }, { h: .1 }];
  /* sur un téléphone le ciel est bas : là où le relief le remplit, le nom s'y laisse lire presque en entier */
  var TEL = [{ h: .05 }, { h: .3, g: .8 }, { h: .24, g: .82 }, { h: .14, g: .7, l: .84 }, { h: .18, g: .5 }, { h: .24, g: .82 }, { h: .2, g: .6, l: .6, cx: .65 }, { h: .36, g: .5, l: .68, cx: .58 }, { h: .12, g: .82, l: .62, cx: .41 }, { h: .08 }];
  function lieu(i, pet) { var r = (window.__OE || REG)[i] || {}; return pet ? TEL[i] : r; }
  (function tour() {
    requestAnimationFrame(tour);
    var st = window.__zst && window.__zst(); if (!st || !st.on || !st.k || !st.k.length) return; if (!K) pret(st);
    var W = S.clientWidth, H = S.clientHeight, cm = window.__zcam || [.5, .37], hy = H * cm[0], pet = W <= 760, i, o = null, dd = 0, a;
    for (i = 0; i < K.length; i++) { dd = K[i].z - st.z; if (dd > -.75 && dd < 2.8 && !(i && K[i - 1].z - st.z > -.12)) { o = K[i]; break; } }
    var la = !!o && +o.n.style.opacity > .25 && o.n.style.visibility === 'visible'; d.documentElement.classList.toggle('ovr-la', la);
    if (!o) { if (window.ZNOM) window.ZNOM.a = 0; if (LE.b) LE.b.style.display = 'none'; if (BX.b) BX.b.style.display = 'none'; return; }
    a = +o.n.style.opacity || 0;
    var ba = H * .955, os = Math.min(1.15, H / 833, W / 1380), t = o.n.firstElementChild;      // le texte : au milieu du sol laissé libre
    if (pet) os = 1; S.style.setProperty('--os', os.toFixed(3));
    if (!o._h || o._hk !== W + '|' + H) { o._hk = W + '|' + H; o._h = t.offsetHeight; }
    t.style.setProperty('--oy', (hy + (ba - hy) * (V === 10 ? .42 : V > 7 ? .5 : V === 1 ? .46 : V === 5 ? .73 : V === 4 ? .66 : .5) - o._h / 2).toFixed(1) + 'px'); t.style.setProperty('--od', (26 * sm(0, 2.2, dd)).toFixed(1) + 'px');
    if (V === 9) { var p9 = t.querySelector('p'), e1 = sm(.42, .72, dd) * (1 - sm(1.9, 2.5, dd)), e2 = (1 - sm(.12, .38, dd)) * (1 - sm(.3, .6, -dd)); o.n.style.opacity = 1; [0, 1].forEach(function (q) { t.children[q].style.opacity = e1.toFixed(3); }); p9.style.opacity = e2.toFixed(3); }
    if (V > 7) return;
    if (!POLICE) return; if (V > 5) return bijou(o, i, W, H, cm, dd, a); if (V === 4) return lettres(o, i, st, W, H, cm, dd, a); if (V === 5) return creuse(o, i, W, H, dd, a); if (V !== 1) return;
    var D = Math.min(window.devicePixelRatio || 1, 2), k = [i, W, H, D].join(); if (k !== cle) { cle = k; var q = dessine(o, W, H, hy, D, lieu(i, pet)); q.a = 0; q.y = 0; window.ZNOM = q; }
    var N = window.ZNOM, r = lieu(i, pet), nu = S.classList.contains('znuit'); N.c = nu ? [248, 241, 227] : [42, 36, 30]; N.g = r.g || .26; N.a = a * .94;
    N.y = hy * (1 - (r.h || 0)) - N.base + N.f * .5 * sm(.1, 2.3, dd);                            // il se lève derrière l'horizon à mesure que l'on approche
  })();
})();
