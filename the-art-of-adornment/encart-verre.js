/* The Art of Adornment · la une : LES ENCARTS SE RECONNAISSENT (30 décembre 2026).
   11 h 14, Laura-Rachel : « Propose une couleur différente pour les parties qui ne sont pas des catégories principales, ou propose des façons de mieux comprendre que ce sont des plus. »
   Les cinq rubriques (Héritage vivant, Gemmes, Marchés, Maisons, Homo adornatus) restent sur le papier, à l'encre noire. Les encarts (Le Fil des âges, le Lexique, l'Atlas, les Entretiens,
   « À quoi sert un bijou ? ») et les deux parties à part (Voyage dans un tableau, Cabinet de curiosités) changent de matière ou d'encre :
     1  sous verre, à l'encre bleue : SA VERSION, choisie sur la carte à 16 h 14     ?ev=2  à l'encre bleue, sur le même papier     ?ev=3  sous verre, à l'encre noire     ?ev=0  comme avant
   Le verre et l'encre suffisent : la petite ligne au-dessus du titre (« En plus de Gemmes », « À part »), en ligne ce jour-là à 16 h 44, a été retirée à sa demande de 18 h 31 :
   « ne mets pas "en plus de" marché etc etc. »
   Sous verre : la feuille de l'encart (parties.js) devient une lame claire dont le bord passe au bas des lettres du titre ; elle monte avec ce qu'elle porte quand on arrive, le titre ne bouge pas.
   Refusés le même jour, à ne pas reprendre : le fond bleu nuit, le papier gris bleu, les titres rouges, le petit titre, le cadre, la marge, les rangées repliées, le pigment soufflé
   (« Immonde pas beau du tout criard pas élégant »). Styles : encart-verre.css. */
(function () {
  'use strict';
  var V = window.TAOA_EV || '0', B = window.TAOA; if (V === '0' || !B || !B.host || !window.MutationObserver) return;
  var host = B.host, H = document.documentElement, calme = matchMedia('(prefers-reduced-motion:reduce)'), petit = matchMedia('(max-width:760px)'), verre = V !== '2', bleu = V !== '3';
  H.classList.add('ev'); H.classList.toggle('ev-v', verre); H.classList.toggle('ev-b', bleu); if (bleu && V !== '4') window.TAOA_ENCRE = '35,56,92';
  /* 31 décembre : « la partie en verre est étrangement centrée » ; la lame est allée un jour d'un bord à l'autre. 1er janvier 2027, Laura-Rachel : « c'était mieux avant, quand la vitre était séparée, mais améliore la. Peut-être sans coins arrondis ».
     La vitre est de nouveau détachée, à angles droits, avec le même écart des deux côtés de ce qu'on voit : à gauche depuis la bande des rubriques, à droite depuis le bord de la fenêtre. */
  if (!verre) return;   /* à l'encre bleue seule, tout est dans la feuille de style */
  /* b : le bloc ; t : le mot dont le pied passe derrière le verre ; m : ce qui monte avec le verre ; f : la force du flou, au téléphone et à l'ordinateur ;
     k : de combien la lame dépasse le bas du bloc, au téléphone et à l'ordinateur (14 et 20 px sinon). Le Fil des âges et le Voyage ont leur lame au pied de l'image (frise/vitre.js, .ev-t) */
  var E = [
    { b: '.pv-ct>.up-pi', t: '.lp-h', m: '.lp-ss,.up-to,.up-rg', f: [.7, 1], k: [-22, 4] },
    { b: '.pv-ct>.tg-at', t: '.at-lt', m: '.at-ls,.at-ps,iframe', f: [.7, 1], k: [-22, 8] },
    { b: '.pv-ct>.iv', t: '.iv-m', m: '.iv-p', f: [1.1, 1.8] },
    { b: '.pv-ct>.nv.bz-nv', t: '.bz-l1', m: '.bz-lum,.bz-mur,.bz-l2,.bz-bas,.bz-pp,.bz-ca', f: [1.1, 1.8], a: 1 }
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
  function px(e, k, v) { v = v.toFixed(1) + 'px'; if (e.style.getPropertyValue(k) !== v) e.style.setProperty(k, v); }
  /* la marge de chaque côté des lames : au grand écran, elles passent à côté du trait et des noms de gauche (fil.js), et gardent la même marge à droite */
  function marge(tel) { if (tel) return 10; if (innerWidth < 1100 || !H.classList.contains('fv')) return 18; return (parseFloat(getComputedStyle(H).getPropertyValue('--fv-n')) || 15) + 21 + 12; }
  /* l'écart entre la vitre et ce qu'on voit autour : le même à gauche, depuis la bande des rubriques (fil.js, mesurée : sa largeur change), et à droite, depuis le bord de la fenêtre */
  function ecart(tel) { var g = tel ? 10 : 20, b = !tel && innerWidth >= 1100 && H.classList.contains('fv') && document.querySelector('.fv-g'); return [(b ? b.getBoundingClientRect().right : 0) + g, g]; }
  /* la place de chaque lame ; un encart déjà placé et loin de l'écran n'est pas mesuré de nouveau avant qu'on s'en approche */
  function loin(r) { return r.bottom < -innerHeight || r.top > 2 * innerHeight; }
  function pose() {
    var l = B.lang ? B.lang() : 'en', tel = petit.matches, W = H.clientWidth, M = marge(tel), G = ecart(tel), cle = l + W + '|' + G; px(H, '--ev-m', M);
    E.forEach(function (o) {
      var e = q(o.b); if (!e || !e.offsetWidth) { o.e = null; return; } if (o.e !== e) { o.e = e; o.d = 0; o.cle = 0; if (getComputedStyle(e).position === 'static') e.style.position = 'relative'; }
      var r = e.getBoundingClientRect(); if ((o.pr = !loin(r)) === false && o.cle === cle) return; var z = r.width / e.offsetWidth || 1;
      var t = q(o.t, e); if (!t) return; e.classList.add('ev-m'); var c = mot(t); e.classList.remove('ev-m'); if (!c) return;
      var y = c.pied - c.h * .36 - r.top; e._ev = y; e._em = G[0]; e._emr = G[1]; if (o.k) e._evb = o.k[tel ? 0 : 1]; if (V === '4' && e.matches('.up-pi,.tg-at')) px(e, '--gr-y', y / z);   /* le Lexique et l'Atlas sur le grège : le titre déborde de la feuille (grege.css) */ var s = o.s ? q(':scope>.ev-s', e) : q(':scope>.gp-fe', e); if (o.s && !s) { s = document.createElement('div'); s.className = 'ev-s'; s.setAttribute('aria-hidden', 'true'); e.insertBefore(s, e.firstChild); }
      if (!s) return; o.v = s; o.y = y; px(s, '--ev-h', (c.h * .36 + (tel ? 12 : 26)) / z); px(s, '--ev-f', o.f[tel ? 0 : 1] * .5 / z); reflet(s, o);
      if (o.s) { px(s, 'left', (G[0] - r.left) / z); px(s, 'width', (W - G[0] - G[1]) / z); px(s, 'top', y / z); px(s, 'bottom', -(tel ? 15 : 12) / z); }
      if (o.a) { var u = q('.bz-lum', e), ur = u && u.getBoundingClientRect(); if (u) { px(u, '--ev-d', (r.top + y - ur.top + (GL && GL.ok ? GL.tr(u) : o.d || 0) * z) / z); /* 2 janvier 2027, au téléphone : « Remplis jusqu'aux bords » */ var bd = innerWidth <= 760 ? 0 : 1; px(u, '--ev-g', bd * Math.max(0, G[0] - ur.left) / z); px(u, '--ev-r', bd * Math.max(0, ur.right - W + G[1]) / z); } }
      o.m2 = [s].concat([].slice.call(e.querySelectorAll(o.m))); o.cle = cle;
    });
    var pin = q('.vtb .tb-pin'); if (pin && !q('.ev-t', pin)) { var v = document.createElement('div'); v.className = 'ev-t'; v.setAttribute('aria-hidden', 'true'); pin.appendChild(v); }
    if (window.GP_POSE) window.GP_POSE(); monte(); luire();
  }
  /* 10 h 27, « c'est bien, améliore encore » : sur l'arête du haut, un reflet étroit suit la souris, et glisse avec la page quand il n'y a pas de souris. Il ne bouge que par transform : rien n'est repeint */
  var sx = null;
  function reflet(s, o) { if (o.r && o.r.parentNode === s) return; o.rx = null; o.r = document.createElement('i'); o.r.className = 'ev-r'; o.r.setAttribute('aria-hidden', 'true'); s.appendChild(o.r); }
  function luire() {
    var h = innerHeight, W = H.clientWidth, w = [];
    E.forEach(function (o) {   /* on mesure tout, puis on écrit tout */
      if (!o.e || !o.r || !o.v) return; var r = o.v.getBoundingClientRect(); if (r.top < -40 || r.top > h + 40) return;
      var z = r.width / o.v.offsetWidth || 1, d = o.r.offsetWidth * z / 2, x = calme.matches ? W * .3 : sx != null ? sx : W * (.12 + .76 * (1 - cl(r.top / h))); x = Math.max(r.left + d, Math.min(r.right - d, x));   /* le reflet reste sur la vitre */
      if (o.rx != null && Math.abs(o.rx - x) < .5) return; w.push([o, x, (x - r.left) / z]);
    });
    w.forEach(function (k) { k[0].rx = k[1]; k[0].r.style.transform = 'translate3d(' + k[2].toFixed(1) + 'px,0,0)'; });
  }
  /* la lame monte avec ce qu'elle porte, et passe devant le pied des lettres, qui ne bougent pas : tout est en place quand le titre est à mi-hauteur de l'écran */
  var GL = window.TAOA_GLISSE;
  function monte() {
    var h = innerHeight;
    if (GL && GL.ok) return monteLie();
    E.forEach(function (o) {
      if (!o.e || !o.m2) return; var r = o.e.getBoundingClientRect(); if (!o.pr && !loin(r)) bientot(); if (r.bottom < -100 || r.top > h * 1.3) return;
      var k = cl((h * .98 - r.top - o.y) / (h * .5)), z = r.width / o.e.offsetWidth || 1, d = calme.matches ? 0 : Math.pow(1 - k, 3) * Math.min(132, h * .17) / z;
      if (Math.abs(d - o.d) < .15 && (d || !o.d)) return; o.d = d; var t = d ? '0 ' + d.toFixed(1) + 'px' : ''; o.m2.forEach(function (x) { x.style.translate = t; });
    });
  }
  /* 30 décembre : la montée est tenue par le défilement lui-même (glisse.js), sans image de retard. Mêmes distances, même courbe. Une fois la lame en place, le mouvement est retiré */
  function monteLie() {
    var h = GL.H(), y = scrollY;
    E.forEach(function (o) {
      if (!o.e || !o.m2) return; var r = o.e.getBoundingClientRect(); if (!o.pr && !loin(r)) bientot(); if (r.bottom < -innerHeight) return;
      var z = r.width / o.e.offsetWidth || 1, s0 = r.top - GL.dec(o.e) * z + y + o.y - h * .98, s1 = s0 + h * .5, pose = calme.matches || y > s1 + 4;
      if (o.gl && o.gl !== o.m2) o.gl.forEach(function (x) { if (pose || o.m2.indexOf(x) < 0) GL.non(x, 'lame'); });
      if (pose) { if (o.gl) o.m2.forEach(function (x) { GL.non(x, 'lame'); }); o.gl = null; return; }
      o.m2.forEach(function (x) { GL.va(x, 'lame', 'translate', Math.min(132, h * .17) / z, 0, s0, s1, function (k) { return 1 - Math.pow(1 - k, 3); }); }); o.gl = o.m2;
    });
  }
  var a = 0, n = 0, tb = 0;
  function bientot() { if (!n) n = requestAnimationFrame(function () { n = 0; pose(); }); }
  addEventListener('scroll', function () { if (!a) a = requestAnimationFrame(function () { a = 0; monte(); luire(); }); }, { passive: true });
  var ms = 0; if (matchMedia('(hover:hover) and (pointer:fine)').matches) addEventListener('mousemove', function (e) { sx = e.clientX; if (!ms) ms = requestAnimationFrame(function () { ms = 0; luire(); }); }, { passive: true });
  addEventListener('resize', function () { bientot(); clearTimeout(tb); tb = setTimeout(bientot, 400); }); addEventListener('load', bientot);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { FM = {}; E.forEach(function (o) { o.cle = 0; }); bientot(); });
  new MutationObserver(bientot).observe(host, { childList: true, subtree: true });
  setInterval(pose, 1500); pose();
})();
