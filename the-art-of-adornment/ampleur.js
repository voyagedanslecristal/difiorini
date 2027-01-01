/* LA UNE DE L'ORDINATEUR DANS LE STYLE DU TÉLÉPHONE (choisie par Laura-Rachel le 1er janvier 2027) : un seul titre au pied du tableau, une phrase, cinq tirets, « Derniers articles » ;
   ils remplacent la bande des cinq titres (bande.js, qui change toujours le titre avec le tableau). Styles : ampleur.css.
   ?amp=1 : essai, pas en ligne par défaut : le nom de la rubrique, en grand, derrière la figure ; une-<clé>-devant.webp est ce qui passe devant le mot. ?amp=0 : l'ancienne bande. */
(function () {
  var v = (/[?&]amp=([012])/.exec(location.search) || [0, '2'])[1], host = document.getElementById('host'), nav = document.querySelector('nav.tb'), root = document.documentElement; if (v === '0' || !host || !nav) return;
  var grand = matchMedia('(min-width:1100px),(min-width:1020px) and (orientation:landscape)'), S = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], K = ['rubens', 'lavoisier', 'vermeer', 'pearce', 'cosimo'];
  var P = [{ a: .768 }, { a: .385, b: .535 }, { a: .695 }, { a: .368, b: .588 }, { a: .345, a2: .318, deux: 1 }];
  root.classList.add('amp', 'amp-' + v);
  var INTITULE = { fr: 'Derniers articles', en: 'Latest articles', it: 'Ultimi articoli', zh: '最新文章' }, toile = document.createElement('canvas').getContext('2d'), cadre = 0;
  function el(t, c) { var e = document.createElement(t); e.className = c; return e; }
  function poser() {
    cadre = 0; var h = host.querySelector('.hr-f'), n = h && h.querySelector('.hr-n'); if (!h || !n) return;
    if (!n.querySelector('.amp-in')) { var s = n.appendChild(el('span', 'amp-in')); s.textContent = INTITULE[window.TAOA ? TAOA.lang() : 'fr'] || INTITULE.fr; }
    /* chaque tiret porte le titre de son essai */
    [].forEach.call(n.querySelectorAll('button'), function (b, i) { var a = h.querySelector('.hr-l a[data-slug="' + TAOA_UNE.essais[i] + '"]'); if (a && a.dataset.t && b.title !== a.dataset.t) { b.title = a.dataset.t; b.setAttribute('aria-label', a.getAttribute('aria-label')); } });
    if (v !== '1' || !grand.matches) return;
    var r = h.getBoundingClientRect(), z = r.width / h.offsetWidth || 1, W = r.width, hw = parseFloat(nav.style.getPropertyValue('--hw')) || Math.min(W - 64, 1284), b = nav.querySelector('.hd-2');
    /* la hauteur du mot : entre la barre des rubriques et le titre ; figée une fois la une dépliée, pour ne pas suivre la barre qui se replie */
    if (nav.classList.contains('ov') && b && scrollY < 4) h._ampy = b.getBoundingClientRect().bottom - r.top;
    var y0 = h._ampy || W * .21;
    [].forEach.call(h.querySelectorAll('.hr-tb'), function (d) {
      var im = d.querySelector('img'), i = +im.dataset.i, mo = d.querySelector('.amp-mot'), dv = d.querySelector('.amp-dv'), a = nav.querySelector('.hd-2 a[data-sec="' + S[i] + '"]'), t = a ? a.textContent.toUpperCase() : ''; if (!t) return;
      if (!mo) { mo = d.appendChild(el('span', 'amp-mot')); mo.setAttribute('aria-hidden', 'true'); dv = d.appendChild(el('i', 'amp-dv')); dv.appendChild(document.createElement('canvas')); mo.style.opacity = 0; }
      /* le mot doit se lire (« qu'il ne disparaisse qu'en petite partie ») : il se place là où la figure laisse la toile libre, et seul son bord passe derrière elle.
         P : a, le bord gauche de la figure, b, son bord droit, en part de la largeur de l'image. Avec b, le mot s'ouvre autour de la tête ; deux : il tient sur deux lignes de même largeur. */
      var p = P[i], gx = parseFloat(im.style.left) * z, gw = parseFloat(im.style.width) * z, x0 = (W - hw) / 2, xa = gx + p.a * gw, T = [], n = Array.from(t);
      toile.font = '400 100px "Libre Caslon Display","Noto Serif SC",serif'; function large(x) { return toile.measureText(x).width / 100; }
      var cle = [W, r.height, y0, t].join(), ti = h.querySelector('.hr-t>.bd-et.on') || h.querySelector('.hr-t>.hr-h'); if (d._cle !== cle) { d._cle = cle; d._libre = ti.getBoundingClientRect().top - r.top - y0; }
      var haut = hw * .046, dispo = d._libre - haut - 22, F = Math.min(hw * .15, dispo / .8);
      if (p.b) { var k = Math.min(3, n.length - 1), g1 = n.slice(0, k).join(''), g2 = n.slice(k).join(''), r1 = Math.min(.16, large(n[k - 1]) * .25), xb = gx + p.b * gw, f = Math.min(F, (xa - x0) / (large(g1) - r1), (x0 + hw - xb) / (large(g2) - .08)); T = [[g1, f, x0, xa + f * r1, 0], [g2, f, xb - f * .08, x0 + hw, 0]]; }
      else if (p.deux && /\s/.test(t)) { var m = t.split(/\s+/), l1 = xa - x0, l2 = gx + p.a2 * gw - x0, f1 = l1 / (large(m[0]) - .3), f2 = l2 / (large(m[1]) - .3), q = Math.min(1, dispo / (f1 * .8 + f2 * .95)); f1 *= q; f2 *= q; T = [[m[0], f1, x0, x0 + f1 * large(m[0]), 0], [m[1], f2, x0, x0 + f2 * large(m[1]), f1 * .72 + f2 * .3]]; f = f1; }
      else { var r2 = Math.min(.2, large(n[n.length - 1]) * .4); f = Math.min(F, (xa - x0) / (large(t) - r2)); T = [[t, f, x0, xa + f * r2, 0]]; }
      if (!d.nextElementSibling || !d.nextElementSibling.classList.contains('hr-tb')) h.classList.toggle('amp-sans', f < hw * .05);   /* écran trop bas pour le mot : la petite étiquette revient */
      mo.style.cssText = (d._pret ? '' : 'opacity:0;') + 'left:0;top:' + (y0 + haut) / z + 'px' + (f < hw * .05 ? ';display:none' : '');
      while (mo.children.length > T.length) mo.lastChild.remove();
      T.forEach(function (o, j) {   /* le haut des capitales est à .14 corps du haut de la ligne */
        var b = mo.children[j] || mo.appendChild(el('b', '')), c = Array.from(o[0]).length, e = Math.min(c > 1 ? (o[3] - o[2] - o[1] * large(o[0])) / (c - 1) : 0, o[1] * .42), x = p.b && j ? o[3] - o[1] * large(o[0]) - e * (c - 1) : o[2];
        if (b.textContent !== o[0]) b.textContent = o[0]; b.style.cssText = 'font-size:' + o[1] / z + 'px;letter-spacing:' + e / z + 'px;left:' + x / z + 'px;top:' + (o[4] - o[1] * .14) / z + 'px';
      });
      peindre(d, mo, dv, im, K[i], z);
    });
  }
  /* la figure est peinte une fois dans une toile, détourée, et le mot ne paraît qu'avec elle : un masque CSS arrive en retard, et le mot passait un instant devant les visages */
  var M = {};
  function masque(k) { return M[k] = M[k] || new Promise(function (ok, non) { var i = new Image(); i.onload = function () { (i.decode ? i.decode().catch(function () {}) : Promise.resolve()).then(function () { ok(i); }); }; i.onerror = function () { delete M[k]; non(); }; i.src = 'une-' + k + '-devant.webp?v=2'; }); }
  function peindre(d, mo, dv, im, k, z) {
    var c = dv.firstChild, w = Math.round(Math.min(2800, parseFloat(im.style.width) * z * Math.min(2, devicePixelRatio || 1))), hh = Math.round(w * parseFloat(im.style.height) / parseFloat(im.style.width)); c.style.cssText = im.style.cssText + ';position:absolute;display:block'; if (!w || c._w === w) return; c._w = w;
    masque(k).then(function (m) { if (!im.complete || !im.naturalWidth) return new Promise(function (ok) { im.addEventListener('load', function () { ok(m); }); }); return m; }).then(function (m) {
      if (c._w !== w) return; c.width = w; c.height = hh; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, w, hh); x.globalCompositeOperation = 'source-in'; x.drawImage(im, 0, 0, w, hh);
      if (!d._pret) { d._pret = 1; requestAnimationFrame(function () { mo.style.opacity = ''; }); }
    }).catch(function () {});
  }
  function bientot() { if (!cadre) cadre = requestAnimationFrame(function () { cadre = requestAnimationFrame(poser); }); }
  new MutationObserver(bientot).observe(host, { childList: true, subtree: true }); new MutationObserver(bientot).observe(nav, { attributes: true, attributeFilter: ['class', 'style'] });
  addEventListener('resize', bientot); addEventListener('une-tableau', bientot); if (document.fonts) { document.fonts.load('400 40px "Libre Caslon Display"').then(bientot, bientot); document.fonts.ready.then(bientot); }
  K.forEach(function (k, i) { if (v === '1' && grand.matches) setTimeout(function () { masque(k).catch(function () {}); }, 1500 + i * 300); });
  bientot(); setTimeout(bientot, 500); setTimeout(bientot, 1600);
})();
