/* The Art of Adornment · LE FIL DE VERRE, à gauche (27 décembre 2026). Essai, sans effet sans ?fv=.
   Demandé par Laura-Rachel : « sur le côté, ultra fin, ultra élégant, à gauche, comme une ligne de verre délicate avec les noms des rubriques,
   et au fur et à mesure qu'on avance on voit les différentes parties », puis « les noms à la verticale, la ligne mille fois plus élégante ».
   puis « pas kitsch, plus élégant, plus discret » : ni or ni lueur.
   Les noms sont posés dans le trait : il s'ouvre pour eux, pour la partie que l'on regarde, et se dessine à mesure que l'on descend.
   28 décembre : « j'aime beaucoup la version en petite capitale », à raffiner encore.
   ?fv=2 la version aimée   ?fv=3 l'encre passe du trait dans les lettres   ?fv=4 la rubrique s'ouvre sur tous ses encarts   ?fv=5 le trait reste entier, les noms le longent */
(function () {
  'use strict';
  var B = window.TAOA, FV = (location.search.match(/[?&]fv=([2-5])/) || [])[1]; if (!B || !B.host || !FV) return;
  var H = document.documentElement, host = B.host, large = matchMedia('(min-width:1100px)'); H.classList.add('fv', 'fv' + FV); if (FV > 2) H.classList.add('fvf');
  window.TAOA_SEUIL = function () { return large.matches ? innerHeight * .45 : B.nav.getBoundingClientRect().height + 110; };
  var R = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], EN = [
    ['heritage', '.tf', { fr: 'Le Fil des âges', en: 'The Thread of Ages', it: 'Il filo delle età', zh: '时光之线' }],
    ['diamonds', '.up-pi', { fr: 'Lexique des pierres', en: 'Lexicon of Stones', it: 'Lessico delle pietre', zh: '宝石词汇' }],
    ['markets', '.tg-at', { fr: 'Atlas de la parure', en: 'Atlas of Adornment', it: 'Atlante dell’ornamento', zh: '装饰地图集' }],
    ['maisons', '.iv', { fr: 'Entretiens', en: 'Interviews', it: 'Interviste', zh: '影像访谈' }],
    ['clients', '.phr', { fr: 'À quoi sert un bijou ?', en: 'What Is a Jewel For?', it: 'A che serve un gioiello?', zh: '珠宝何用？' }],
    ['clients', '.vtb', { fr: 'Voyage dans un tableau', en: 'Into a Painting', it: 'Viaggio in un quadro', zh: '走进一幅画' }],
    ['clients', '.vit', { fr: 'Cabinet de curiosités', en: 'Cabinet of Curiosities', it: 'Gabinetto delle curiosità', zh: '珍奇柜' }]];
  function q(s, r) { return (r || document).querySelector(s); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent.trim() : ''; }
  var P = [], nav = 0, box, ax, fil, M = [], sig = '', der = '';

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
    P = L; sig = s; der = '';
    if (box) box.remove(); box = document.createElement('div'); box.className = 'fv-b'; box.setAttribute('aria-hidden', 'true');
    ax = document.createElement('div'); ax.className = 'fv-a'; M = []; box.appendChild(ax); fil = null; if (FV === '5') { fil = document.createElement('div'); fil.className = 'fv-k'; fil.innerHTML = '<i></i>'; box.insertBefore(fil, ax); fil = fil.firstChild; }
    trait(null); P.haut = ax.firstChild;
    P.forEach(function (p) {
      p.m = mot('fv-n', p.n, p.el); ax.appendChild(p.m);
      p.e.forEach(function (e) { var o = document.createElement('div'); o.className = 'fv-o'; o.appendChild(document.createElement('div')).appendChild(mot('fv-e', e.n, e.el)); ax.appendChild(o); e.o = o; });
      trait(p);
    });
    document.body.appendChild(box); tenue();
    /* l'axe : au milieu de la marge ; sur grand écran, entre le bord des feuilles et le texte */
    var ct = q('.pv-ct', host), g = ct.getBoundingClientRect(), mg = g.left + parseFloat(getComputedStyle(ct).paddingLeft) * g.width / ct.offsetWidth; H.style.setProperty('--fv-x', Math.max(22, Math.round(mg - 46)) + 'px');
  }
  /* la place : on serre d'abord les blancs et les lettres, puis (?fv=4) on ne montre plus que l'encart que l'on regarde */
  function tenue() {
    var c = getComputedStyle(ax), d = innerHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - (FV === '5' ? 20 : 6 * 18);
    function tient(tous) { var N = 0, X = 0; P.forEach(function (p) { N += p.m.offsetHeight; var a = p.e.map(function (e) { return e.o.firstChild.firstChild.offsetHeight; }); X = Math.max(X, tous ? a.reduce(function (x, y) { return x + y; }, 0) : Math.max.apply(0, a.concat(0))); }); return N + X <= d; }
    H.classList.remove('fv-tass', 'fv-bas', 'fv-mini'); if (tient(FV === '4')) return; H.classList.add('fv-tass'); if (FV === '4' && !tient(true)) { H.classList.add('fv-bas'); H.classList.remove('fv-tass'); if (!tient()) H.classList.add('fv-tass'); } if (!tient(FV === '4' && !H.classList.contains('fv-bas'))) H.classList.add('fv-tass', 'fv-mini');
  }
  function trait(p) { var d = document.createElement('div'); d.className = 'fv-s'; d.innerHTML = '<i></i>'; ax.appendChild(d); if (p) { p.t = d.firstChild; p.s = d; } }
  function mot(c, t, e) { var x = document.createElement('p'); x.className = c; x.appendChild(document.createElement('span')).textContent = t; x.addEventListener('click', function () { aller(e); }); M.push(x); return x; }

  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6, T = P.map(function (p) { return p.el.getBoundingClientRect().top - m; });
    var vis = H.classList.contains('nv-une') && T[0] < h * .2 && fin > h * .55; H.classList.toggle('fv-vu', vis); if (!vis) return;
    var nh = Math.round(B.nav.getBoundingClientRect().bottom); if (nh !== nav) { nav = nh; H.style.setProperty('--fv-h', Math.max(48, nh) + 'px'); tenue(); }
    var i = 0, j = -1; T.forEach(function (t, k) { if (t <= 0) i = k; }); P[i].e.forEach(function (e, k) { if (e.el.getBoundingClientRect().top <= m) j = k; });
    if (der !== i + '|' + j) { der = i + '|' + j; P.forEach(function (p, n) { p.m.classList.toggle('on', n === i); p.m.classList.toggle('lu', n < i); p.s.classList.toggle('gr', n === i || n === i - 1); p.e.forEach(function (e, z) { e.o.classList.toggle('ici', n === i); e.o.classList.toggle('on', n === i && z === j); }); }); P.haut.classList.toggle('gr', !i); }
    /* entre deux noms, le trait se dessine à mesure que l'on descend */
    var A = FV === '3' ? h * .3 : 0;   /* ?fv=3 : le trait arrive au nom un peu avant la rubrique, puis l'encre descend dans les lettres */
    P.forEach(function (p, n) {
      var b = n < 4 ? T[n + 1] - A : fin - h, u = Math.max(0, Math.min(1, -T[n] / Math.max(1, b - T[n]))); p.t.style.transform = 'scaleY(' + u.toFixed(4) + ')';
      if (A) p.m.style.setProperty('--u', (n ? Math.max(0, Math.min(1, 1 - T[n] / A)) * 130 - 15 : 115).toFixed(1) + '%');
    });
    /* ?fv=5 : une part d'encre glisse le long du trait, d'un nom au suivant */
    if (fil) { var k = i < 4 ? Math.max(0, 1 - T[i + 1] / (h * .22)) : 0, S = P.map(function (p) { var o = p.e.filter(function (e) { return e.o.classList.contains('on'); })[0], y = p.m.getBoundingClientRect(), z = y.bottom; if (o) z = o.o.getBoundingClientRect().bottom; return [y.top, z]; }), o = S[i], w = S[Math.min(4, i + 1)]; k = k * k * (3 - 2 * k); var y0 = o[0] + (w[0] - o[0]) * k, y1 = o[1] + (w[1] - o[1]) * k; fil.style.transform = 'translateY(' + y0.toFixed(1) + 'px)'; fil.style.height = (y1 - y0).toFixed(1) + 'px'; }
    /* tout commence avec la feuille de la première rubrique ; sur les peintures, chaque mot se dissout dans le trait, puis revient */
    var t0 = haut(P[0].el), a = q('.tf iframe', host), b = q('.pv-ct .vtb', host), Z = []; box.style.clipPath = t0 > 0 ? 'inset(' + t0.toFixed(1) + 'px 0 0 0)' : 'none';
    if (a) { a = a.getBoundingClientRect(); if (a.height) Z.push([a.top, Math.min(a.bottom, haut(P[1].el))]); }
    if (b) { b = b.getBoundingClientRect(); if (b.height) Z.push([b.top, b.bottom]); }
    M.forEach(function (x) { var r = x.getBoundingClientRect(); x.classList.toggle('nu', Z.some(function (z) { return r.bottom > z[0] - 6 && r.top < z[1] + 6; })); });
  }
  function haut(e) { return (q(':scope > .gp-fe', e) || e).getBoundingClientRect().top; }
  setInterval(lire, 700); lire(); pas();
})();
