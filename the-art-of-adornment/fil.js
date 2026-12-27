/* The Art of Adornment · LE FIL DE VERRE, à gauche (27 décembre 2026). Essai, sans effet sans ?fv=.
   Demandé par Laura-Rachel : « sur le côté, ultra fin, ultra élégant, à gauche, comme une ligne de verre délicate avec les noms des rubriques,
   et au fur et à mesure qu'on avance on voit les différentes parties », puis « les noms à la verticale, la ligne mille fois plus élégante ».
   puis « pas kitsch, plus élégant, plus discret » : ni or ni lueur.
   ?fv=1 les cinq noms, à peine teintés   ?fv=2 le nom de la rubrique en cours, seul */
(function () {
  'use strict';
  var B = window.TAOA, FV = (location.search.match(/[?&]fv=([12])/) || [])[1]; if (!B || !B.host || !FV) return;
  var H = document.documentElement, host = B.host, large = matchMedia('(min-width:1100px)'); H.classList.add('fv', 'fv' + FV);
  window.TAOA_SEUIL = function () { return large.matches ? innerHeight * .45 : B.nav.getBoundingClientRect().height + 110; };
  var R = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], EN = [
    ['heritage', '.tf', { fr: 'Le Fil des âges', en: 'The Thread of Ages', it: 'Il filo delle età', zh: '时光之线' }],
    ['diamonds', '.up-pi', { fr: 'Lexique des pierres', en: 'Lexicon of Stones', it: 'Lessico delle pietre', zh: '宝石词汇' }],
    ['markets', '.tg-at', { fr: 'Atlas de la parure', en: 'Atlas of Adornment', it: 'Atlante dell’ornamento', zh: '装饰地图集' }],
    ['maisons', '.iv', { fr: 'Entretiens', en: 'Interviews', it: 'Interviste', zh: '影像访谈' }],
    ['clients', '.phr', { fr: 'À quoi sert un bijou ?', en: 'What Is a Jewel For?', it: 'A che serve un gioiello?', zh: '珠宝何用？' }],
    ['clients', '.vtb', { fr: 'Voyage dans un tableau', en: 'Into a Painting', it: 'Viaggio in un quadro', zh: '走进一幅画' }],
    ['clients', '.vit', { fr: 'Cabinet de curiosités', en: 'Cabinet of Curiosities', it: 'Gabinetto delle curiosità', zh: '珍奇柜' }]];
  var EC = ['.phr', '.vit'];
  function q(s, r) { return (r || document).querySelector(s); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent.trim() : ''; }
  var P = [], box, li, lu, C = [], sig = '', der = '', y0 = 0, y1 = 0, niv = null;

  /* le but est relu à chaque image : les blocs traversés prennent leur hauteur en route, ou juste après l'arrivée ; le moindre geste rend la main */
  function aller(e) {
    var a = scrollY, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 1300, fini = false, ro, S = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    function but() { return e.getBoundingClientRect().top - 60; }
    function stop() { fini = true; S.forEach(function (k) { removeEventListener(k, stop); }); if (ro) ro.disconnect(); } S.forEach(function (k) { addEventListener(k, stop, { passive: true }); });
    function tenir() { if (fini) return; ro = new ResizeObserver(function () { var b = but(); if (!fini && Math.abs(b) > 1) scrollTo({ top: scrollY + b, behavior: 'instant' }); }); ro.observe(q('.pv-ct', host)); setTimeout(stop, 20000); }
    (function f(n) { if (fini) return; var u = Math.min(1, Math.max(0, n - t0) / D), g = u < .5 ? 4 * u * u * u : 1 - Math.pow(2 - 2 * u, 3) / 2; scrollTo({ top: a + (scrollY + but() - a) * g, behavior: 'instant' }); if (u < 1) requestAnimationFrame(f); else tenir(); })(t0);
  }

  /* relu quand la une se recompose, change de langue ou de taille */
  function lire() {
    if (!large.matches || !q('.pv-ct', host)) return; var lg = B.lang(), L = [];
    R.forEach(function (r) { var e = q('.pv-ct > .pv-rs[data-rb="' + r + '"]', host); if (e) L.push({ el: e, n: nom(r), e: EN.filter(function (x) { return x[0] === r; }).map(function (x) { return { el: q('.pv-ct ' + x[1], host), n: x[2][lg] || x[2].en }; }).filter(function (x) { return x.el; }) }); });
    if (L.length < 5) return;
    var s = [lg, innerWidth, innerHeight, document.fonts.status].join() + L.map(function (p) { return p.n + p.e.length; }).join();
    if (s === sig && box && box.isConnected && L.every(function (p, i) { return p.el === P[i].el && p.e.every(function (e, j) { return e.el === P[i].e[j].el; }); })) return;
    P = L; sig = s; der = ''; niv = null;
    if (box) box.remove(); box = document.createElement('div'); box.className = 'fv-b'; box.setAttribute('aria-hidden', 'true');
    /* deux fois les mêmes mots : tous sur le papier, la partie en cours seule sur les images claires */
    C = ['pa', 'ec'].map(function (c) {
      var d = document.createElement('div'); d.className = 'fv-c fv-' + c;
      P.forEach(function (p) { var r = document.createElement('div'); r.className = 'fv-r'; mot(r, 'fv-n', p.n, p.el); p.e.forEach(function (e) { mot(r, 'fv-e', e.n, e.el); }); d.appendChild(r); });
      box.appendChild(d); return d;
    });
    li = document.createElement('div'); li.className = 'fv-l'; li.innerHTML = '<b></b><i></i>'; lu = li.lastChild; box.appendChild(li); document.body.appendChild(box);
    /* sur grand écran, le trait et ses noms tiennent entiers sur les feuilles ; sinon, dans la marge */
    var h = innerHeight, ct = q('.pv-ct', host), g = ct.getBoundingClientRect(), mg = g.left + parseFloat(getComputedStyle(ct).paddingLeft) * g.width / ct.offsetWidth; H.style.setProperty('--fv-x', Math.max(20, Math.round(innerWidth * .0165), Math.round(mg - 75)) + 'px');
    y0 = h * .08; y1 = h * .97;
    /* les noms commencent à intervalles égaux ; dans une fenêtre basse, ce sont les blancs entre eux qui sont égaux */
    var sg = h * .152, t = P.map(function (p, i) { return C[0].children[i].firstChild.offsetHeight; }), serre = t.some(function (x, i) { return i < 4 && x > sg - 22; }), bl = (h * .94 - h * .13 - t.reduce(function (a, b) { return a + b; }, 0)) / 4, y = h * .13;
    P.forEach(function (p, i) { p.y = serre ? y : h * .155 + sg * i; y += t[i] + bl; });
    P.forEach(function (p, i) { var z = i < 4 ? P[i + 1].y - p.y : sg; p.c = p.y + z * .2; p.e.forEach(function (e, j) { e.c = p.y + z * (.2 + .75 * (j + 1) / (p.e.length + 1)); }); C.forEach(function (c) { c.children[i].style.top = p.y + 'px'; }); });
    li.style.top = y0 + 'px'; li.style.height = (y1 - y0) + 'px';
  }
  function mot(r, c, t, e) { var x = document.createElement('p'); x.className = c; x.textContent = t; x.addEventListener('click', function () { aller(e); }); r.appendChild(x); }

  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6, A = [];
    P.forEach(function (p, i) { A.push([p.el.getBoundingClientRect().top - m, p.c, i, -1]); p.e.forEach(function (e, j) { A.push([e.el.getBoundingClientRect().top - m, e.c, i, j]); }); });
    var vis = H.classList.contains('nv-une') && A[0][0] < h * .2 && fin > h * .55; H.classList.toggle('fv-vu', vis); if (!vis) { niv = null; return; }
    /* où l'on est : le niveau dans le verre descend de nom en nom */
    var k = -1; A.forEach(function (a, n) { if (a[0] <= 0) k = n; });
    var a = k < 0 ? [A[0][0] - h * .3, y0] : A[k], b = A[k + 1] || [Math.max(1, fin - m), y1], u = Math.max(0, Math.min(1, -a[0] / Math.max(1, b[0] - a[0]))), y = a[1] + (b[1] - a[1]) * u; niv = niv === null ? y : niv + (y - niv) * .16;
    lu.style.transform = 'translateY(' + (niv - y0).toFixed(1) + 'px)';
    var c = k < 0 ? '0|-1' : A[k][2] + '|' + A[k][3];
    if (der !== c) { der = c; var i = +c.split('|')[0], j = +c.split('|')[1]; C.forEach(function (d) { [].forEach.call(d.children, function (r, n) { r.classList.toggle('on', n === i); r.classList.toggle('lu', n < i); [].forEach.call(r.children, function (x, z) { x.classList.toggle('vu', n < i || (n === i && z <= j + 1)); x.classList.toggle('ici', n === i && z === j + 1); }); }); }); }
    /* sur les peintures et les grands titres, le verre passe seul, sans mots ; tout commence avec la feuille de la première rubrique */
    function trous(l) { var d = ''; l.forEach(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); if (!r || !r.height) return; var t = Math.max(0, r.top), z = Math.min(h, r.bottom); if (z > t) d += 'M0 ' + t.toFixed(1) + 'H400V' + z.toFixed(1) + 'H0z'; }); return d; }
    function hors(d) { return d ? 'path(evenodd,"M0 0H400V' + h + 'H0z' + d + '")' : 'none'; }
    var t0 = (q(':scope > .gp-fe', P[0].el) || P[0].el).getBoundingClientRect().top, tt = q('.phr .bz-tt', host), rt = tt && tt.getBoundingClientRect(); box.style.clipPath = t0 > 0 ? 'inset(' + t0.toFixed(1) + 'px 0 0 0)' : 'none';
    /* sur une peinture, la lumière se retient */
    li.classList.toggle('nu', ['.tf iframe', '.vtb'].some(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); return r && r.height && r.top < niv && r.bottom > niv; }));
    C[0].style.clipPath = hors(trous(['.tf iframe', '.vtb'].concat(EC)));
    /* .phr moins son grand titre, puis le cabinet */
    var d = ''; EC.forEach(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); if (!r || !r.height) return; var B0 = [[r.top, r.bottom]]; if (x === '.phr' && rt && rt.height) B0 = [[r.top, rt.top], [rt.bottom, r.bottom]]; B0.forEach(function (b) { var t = Math.max(0, b[0]), z = Math.min(h, b[1]); if (z > t) d += 'M0 ' + t.toFixed(1) + 'H400V' + z.toFixed(1) + 'H0z'; }); });
    C[1].style.clipPath = 'path("' + (d || 'M0 0z') + '")';
  }
  setInterval(lire, 700); lire(); pas();
})();
