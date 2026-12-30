/* The Art of Adornment · la une : LES ENCARTS SE RECONNAISSENT (30 décembre 2026).
   11 h 14, Laura-Rachel : « Propose une couleur différente pour les parties qui ne sont pas des catégories principales, ou propose des façons de mieux comprendre que ce sont des plus. »
   Les cinq rubriques (Héritage vivant, Gemmes, Marchés, Maisons, Homo adornatus) restent sur le papier, à l'encre noire. Les encarts (Le Fil des âges, le Lexique, l'Atlas, les Entretiens,
   « À quoi sert un bijou ? ») et les deux parties à part (Voyage dans un tableau, Cabinet de curiosités) changent de matière ou d'encre :
     1  sous verre, à l'encre bleue : SA VERSION, choisie sur la carte à 16 h 14     ?ev=2  à l'encre bleue, sur le même papier     ?ev=3  sous verre, à l'encre noire     ?ev=0  comme avant
   Une petite ligne au-dessus du titre dit de quelle rubrique l'encart est un plus ; « À part » pour les deux derniers
   (« Voyage dans un tableau et cabinet de curiosité est séparé, et ne doit pas être relié à Homo adornatus »).
   Sous verre : la feuille de l'encart (parties.js) devient une lame claire dont le bord passe au bas des lettres du titre ; elle monte avec ce qu'elle porte quand on arrive, le titre ne bouge pas.
   Refusés le même jour, à ne pas reprendre : le fond bleu nuit, le papier gris bleu, les titres rouges, le petit titre, le cadre, la marge, les rangées repliées, le pigment soufflé
   (« Immonde pas beau du tout criard pas élégant »). Styles : encart-verre.css. */
(function () {
  'use strict';
  var V = window.TAOA_EV || '0', B = window.TAOA; if (V === '0' || !B || !B.host || !window.MutationObserver) return;
  var host = B.host, H = document.documentElement, calme = matchMedia('(prefers-reduced-motion:reduce)'), petit = matchMedia('(max-width:760px)'), verre = V !== '2', bleu = V !== '3';
  H.classList.add('ev'); H.classList.toggle('ev-v', verre); H.classList.toggle('ev-b', bleu); if (bleu) window.TAOA_ENCRE = '35,56,92';
  var MOT = {
    fr: { heritage: 'En plus d’Héritage vivant', diamonds: 'En plus de Gemmes', markets: 'En plus de Marchés', maisons: 'En plus de Maisons', clients: 'En plus d’Homo adornatus', part: 'À part' },
    en: { heritage: 'More from Living Heritage', diamonds: 'More from Gems', markets: 'More from Markets', maisons: 'More from Maisons', clients: 'More from Homo adornatus', part: 'Apart' },
    it: { heritage: 'Oltre a Patrimonio vivente', diamonds: 'Oltre a Gemme', markets: 'Oltre a Mercati', maisons: 'Oltre a Maison', clients: 'Oltre a Homo adornatus', part: 'A parte' },
    zh: { heritage: '「活态传承」之外', diamonds: '「宝石」之外', markets: '「市场」之外', maisons: '「世家」之外', clients: '「人与饰」之外', part: '另设' }
  };
  /* b : le bloc ; r : sa rubrique ; t : le mot dont le pied passe derrière le verre ; m : ce qui monte avec le verre ; f : la force du flou, au téléphone et à l'ordinateur ; g : alignée à gauche ;
     k : de combien la lame dépasse le bas du bloc, au téléphone et à l'ordinateur (14 et 20 px sinon) */
  var E = [
    { b: '.pv-ct>.tf', r: 'heritage' },
    { b: '.pv-ct>.up-pi', r: 'diamonds', t: '.lp-h', m: '.lp-ss,.up-to,.up-rg', f: [.7, 1], k: [-22, 4] },
    { b: '.pv-ct>.tg-at', r: 'markets', t: '.at-lt', m: '.at-ls,iframe', f: [.7, 1], g: 1, k: [-22, 8] },
    { b: '.pv-ct>.iv', r: 'maisons', t: '.iv-m', m: '.iv-p', f: [1.1, 1.8] },
    { b: '.pv-ct>.nv.bz-nv', r: 'clients', t: '.bz-l1', m: '.bz-lum,.bz-mur,.bz-l2,.bz-bas,.bz-pp,.bz-ca', f: [1.1, 1.8], a: 1 },
    { b: '.pv-ct>.nv:has(>.vtb)', r: 'part' },
    { b: '.pv-ct .vit', r: 'part', t: '.st .mj', m: '.cb-wr', f: [1.1, 1.8], s: 1 }
  ];
  function q(s, r) { return (r || host).querySelector(s); }
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  /* le pied et la hauteur des capitales d'un mot, à l'écran : la boîte de ses lettres suffit, quels que soient le corps, le zoom et l'interligne */
  var cx = document.createElement('canvas').getContext('2d'), FM = {};
  function mot(e) {
    var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode()) && !n.textContent.trim()); if (!n) return null;
    var g = document.createRange(); g.selectNodeContents(n); var r = g.getBoundingClientRect(); if (!r.height) return null;
    var ff = getComputedStyle(n.parentNode).fontFamily, c = n.textContent.trim().charAt(0), z = /[\u2E80-\u9FFF]/.test(c), k = ff + z, m = FM[k];
    if (!m) { cx.font = '400 200px ' + ff; var x = cx.measureText(z ? c : 'E'), a = x.fontBoundingBoxAscent, d = x.fontBoundingBoxDescent; m = a ? { p: a / (a + d), h: x.actualBoundingBoxAscent / (a + d) } : { p: .77, h: .56 }; if (document.fonts && document.fonts.status === 'loaded') FM[k] = m; }
    return { pied: r.top + r.height * m.p, h: r.height * m.h };
  }
  function ligne(o, e, l) {
    var p = q(':scope>.ev-l', e); if (!p) { p = document.createElement('p'); p.className = 'ev-l'; var fe = q(':scope>.gp-fe', e); if (fe && fe.nextSibling) e.insertBefore(p, fe.nextSibling); else e.insertBefore(p, e.firstChild); }
    var t = (MOT[l] || MOT.en)[o.r]; if (p.textContent !== t) { p.textContent = t; p.lang = l === 'zh' ? 'zh-Hans' : l; } return p;
  }
  function px(e, k, v) { v = v.toFixed(1) + 'px'; if (e.style.getPropertyValue(k) !== v) e.style.setProperty(k, v); }
  /* la marge de chaque côté des lames : au grand écran, elles passent à côté du trait et des noms de gauche (fil.js), et gardent la même marge à droite */
  function marge(tel) { if (tel) return 10; if (innerWidth < 1100 || !H.classList.contains('fv')) return 18; return (parseFloat(getComputedStyle(H).getPropertyValue('--fv-n')) || 23) + 27 + 12; }
  /* le sommaire et le trait de gauche mènent au haut d'un bloc : ils s'arrêtent un peu avant quand la petite ligne est au-dessus */
  function haut(e, p, but) { but._evl = Math.max(0, Math.round(but.getBoundingClientRect().top - p.getBoundingClientRect().top + 12)); }
  /* la place de chaque lame et de chaque petite ligne ; un encart déjà placé et loin de l'écran n'est pas mesuré de nouveau avant qu'on s'en approche */
  function loin(r) { return r.bottom < -innerHeight || r.top > 2 * innerHeight; }
  function pose() {
    var l = B.lang ? B.lang() : 'en', tel = petit.matches, W = H.clientWidth, M = marge(tel), cle = l + W + '|' + M; px(H, '--ev-m', M);
    E.forEach(function (o) {
      var e = q(o.b); if (!e || !e.offsetWidth) { o.e = null; return; } if (o.e !== e) { o.e = e; o.d = 0; o.cle = 0; if (getComputedStyle(e).position === 'static') e.style.position = 'relative'; }
      var r = e.getBoundingClientRect(); if ((o.pr = !loin(r)) === false && o.cle === cle) return; var p = ligne(o, e, l), z = r.width / e.offsetWidth || 1;
      if (!o.t) { px(p, 'left', -r.left / z); px(p, 'width', W / z); px(p, 'top', (tel ? 12 : -36) / z); haut(e, p, q('.vtb', e) || e); o.cle = cle; return; }
      var t = q(o.t, e); if (!t) return; e.classList.add('ev-m'); var c = mot(t), x = t.getBoundingClientRect(); e.classList.remove('ev-m'); if (!c) return;
      var y = c.pied - c.h * .36 - r.top; px(p, 'top', Math.max(o.s ? 9 : -1e3, c.pied - c.h - r.top - (o.a ? 8 : 0) - (tel ? 33 : 46)) / z);
      if (o.g) { px(p, 'left', (x.left - r.left) / z); p.style.textAlign = 'left'; } else { px(p, 'left', -r.left / z); px(p, 'width', W / z); }
      haut(e, p, e); if (!verre) { o.cle = cle; return; }
      e._ev = y; e._em = M; if (o.k) e._evb = o.k[tel ? 0 : 1]; var s = o.s ? q(':scope>.ev-s', e) : q(':scope>.gp-fe', e); if (o.s && !s) { s = document.createElement('div'); s.className = 'ev-s'; s.setAttribute('aria-hidden', 'true'); e.insertBefore(s, e.firstChild); }
      if (!s) return; o.v = s; o.y = y; px(s, '--ev-h', (c.h * .36 + (tel ? 12 : 26)) / z); px(s, '--ev-f', o.f[tel ? 0 : 1] / z);
      if (o.s) { px(s, 'left', (M - r.left) / z); px(s, 'width', (W - 2 * M) / z); px(s, 'top', y / z); px(s, 'bottom', -(tel ? 15 : 12) / z); }
      if (o.a) { var u = q('.bz-lum', e), ur = u && u.getBoundingClientRect(); if (u) { px(u, '--ev-d', (r.top + y - ur.top + (o.d || 0) * z) / z); px(u, '--ev-g', Math.max(0, M - ur.left) / z); px(u, '--ev-r', Math.max(0, ur.right - W + M) / z); } }
      o.m2 = [s].concat([].slice.call(e.querySelectorAll(o.m))); o.cle = cle;
    });
    var pin = verre && q('.vtb .tb-pin'); if (pin && !q('.ev-t', pin)) { var v = document.createElement('div'); v.className = 'ev-t'; v.setAttribute('aria-hidden', 'true'); pin.appendChild(v); }
    if (window.GP_POSE) window.GP_POSE(); monte();
  }
  /* la lame monte avec ce qu'elle porte, et passe devant le pied des lettres, qui ne bougent pas : tout est en place quand le titre est à mi-hauteur de l'écran */
  function monte() {
    if (!verre) return; var h = innerHeight;
    E.forEach(function (o) {
      if (!o.e || !o.m2) return; var r = o.e.getBoundingClientRect(); if (!o.pr && !loin(r)) bientot(); if (r.bottom < -100 || r.top > h * 1.3) return;
      var k = cl((h * .98 - r.top - o.y) / (h * .5)), z = r.width / o.e.offsetWidth || 1, d = calme.matches ? 0 : Math.pow(1 - k, 3) * Math.min(132, h * .17) / z;
      if (Math.abs(d - o.d) < .15 && (d || !o.d)) return; o.d = d; var t = d ? '0 ' + d.toFixed(1) + 'px' : ''; o.m2.forEach(function (x) { x.style.translate = t; });
    });
  }
  var a = 0, n = 0;
  function bientot() { if (!n) n = requestAnimationFrame(function () { n = 0; pose(); }); }
  addEventListener('scroll', function () { if (!a) a = requestAnimationFrame(function () { a = 0; monte(); }); }, { passive: true });
  addEventListener('resize', bientot); addEventListener('load', bientot);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { FM = {}; E.forEach(function (o) { o.cle = 0; }); bientot(); });
  new MutationObserver(function (L) { for (var i = 0; i < L.length; i++) if (!(L[i].target.classList && L[i].target.classList.contains('ev-l'))) { bientot(); return; } }).observe(host, { childList: true, subtree: true });
  setInterval(pose, 1500); pose();
})();
