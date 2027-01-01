/* La frise · l'ouverture de chaque époque (à l'essai, ?oe=1 à 3). 1er janvier 2027, Laura-Rachel : « propose une meilleure façon de présenter cela ».
   1 : le nom, immense, debout dans le ciel, derrière le paysage ; les dates et la phrase sur le sol, où rien ne passe derrière elles
   2 : le nom et la phrase sur une seule ligne, au sol, comme le titre « Le Fil des âges »
   3 : la phrase seule, en grand, au sol ; le nom reste celui de la barre, en bas */
(function () {
  'use strict';
  var V = +(/[?&]oe=([1-3])/.exec(location.search) || [0, 0])[1]; if (!V) return;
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
    (V === 3 ? z + ' p{font-size:calc(50px*var(--os))!important;line-height:1.22!important;max-width:calc(1120px*var(--os))!important;font-style:normal!important;letter-spacing:-.005em}' : '') +
    /* le nom n'est pas écrit deux fois : celui de la barre attend que l'ouverture soit passée */
    (V !== 3 ? '.vt-h,.vt-c,.vt-v{transition:opacity .5s}html.ovr-la .vt-h,html.ovr-la .vt-c,html.ovr-la .vt-v{opacity:0!important}' : '') +
    '@media(max-width:760px){html .zst.znuit.znuit .zk.ovr.ovr small,html .zst.znuit.znuit .zk.ovr.ovr p,html .zst.znuit.znuit .zk.ovr.ovr b{color:#F8F1E3!important}' + z + ' .ovr-t{padding:0 26px}' + z + ' small{font-size:17px!important}' + z + ' p{font-size:21px!important;line-height:1.34!important;max-width:340px!important;margin-top:10px!important}' +
    (V === 2 ? z + ' .ovr-t{display:block}' + z + ' b{font-size:var(--op)!important;margin-top:8px}' : '') +
    (V === 3 ? z + ' p{font-size:26px!important;line-height:1.25!important}' : '') + '}';
  d.head.appendChild(css);
  function sm(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function court(t) { return t.replace(/^(La |Le |Les |L[’'])/, ''); }
  function pret(st) {
    K = st.k; S = st.s;
    K.forEach(function (o) {
      var c = o.n, b = c.querySelector('b'), t = d.createElement('div'); t.className = 'ovr-t';
      o._nom = court(b.textContent); [c.querySelector('small'), b, c.querySelector('p')].forEach(function (e) { t.appendChild(e); });
      if (V === 2) b.innerHTML = b.innerHTML.replace(/^(La |Le |Les |L[’'])/, '');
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
  var POLICE = 0; if (d.fonts) d.fonts.load('300 100px ' + PO, 'PRÉHISTOIRE').then(function () { POLICE = 1; }, function () { POLICE = 1; }); else POLICE = 1;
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
    if (!o) { if (window.ZNOM) window.ZNOM.a = 0; return; }
    a = +o.n.style.opacity || 0;
    var ba = H * .955, os = Math.min(1.15, H / 833, W / 1380), t = o.n.firstElementChild;      // le texte : au milieu du sol laissé libre
    if (pet) os = 1; S.style.setProperty('--os', os.toFixed(3));
    if (!o._h || o._hk !== W + '|' + H) { o._hk = W + '|' + H; o._h = t.offsetHeight; }
    t.style.setProperty('--oy', (hy + (ba - hy) * (V === 1 ? .46 : .5) - o._h / 2).toFixed(1) + 'px'); t.style.setProperty('--od', (26 * sm(0, 2.2, dd)).toFixed(1) + 'px');
    if (V !== 1 || !POLICE) return;
    var D = Math.min(window.devicePixelRatio || 1, 2), k = [i, W, H, D].join(); if (k !== cle) { cle = k; var q = dessine(o, W, H, hy, D, lieu(i, pet)); q.a = 0; q.y = 0; window.ZNOM = q; }
    var N = window.ZNOM, r = lieu(i, pet), nu = S.classList.contains('znuit'); N.c = nu ? [248, 241, 227] : [42, 36, 30]; N.g = r.g || .26; N.a = a * .94;
    N.y = hy * (1 - (r.h || 0)) - N.base + N.f * .5 * sm(.1, 2.3, dd);                            // il se lève derrière l'horizon à mesure que l'on approche
  })();
})();
