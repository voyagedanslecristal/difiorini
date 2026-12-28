/* The Art of Adornment · LE TRAIT, à gauche de la une (choisi par Laura-Rachel le 28 décembre 2026 : « L'encre dans les lettres »).
   Les cinq rubriques à la verticale, en petites capitales, posées dans un trait fin qui s'ouvre pour elles. À mesure que l'on descend,
   l'encre suit le trait puis passe dans les lettres de la rubrique suivante ; son encart (Lexique, Atlas…) paraît dessous dès qu'elle s'ouvre, en italique, et s'écrit à son tour jusqu'à ce qu'on y arrive.
   Homo adornatus en a trois : ils se succèdent. Rien ne pâlit : « pas suffisamment visible », puis « Tout à l'encre » (28 décembre au soir).
   Ni or ni lueur. À partir de 1100 px ; le téléphone n'en a pas. ?fv=0 le retire.
   À l'essai, « clairement serré à gauche, et mieux fait » : ?fz=1 le fil au bord de la fenêtre, les noms contre lui ; ?fz=2 le trait dans les noms, ramené à gauche ;
   ?fz=3 le dos d'un livre : les noms de bas en haut, à place fixe, l'encart en seconde ligne. Sans ?fz=, rien ne change. ?ft= vaut ?fz= : l'Atlas de la une lit aussi ?fz= (atlas-une.js le lui passe) et change alors de visage, pas avec ?ft=. */
(function () {
  'use strict';
  var B = window.TAOA, H = document.documentElement; if (!B || !B.host || /[?&]fv=0/.test(location.search)) return;
  var host = B.host, large = matchMedia('(min-width:1100px)'), Z = +(/[?&]f[zt]=([123])/.exec(location.search) || [])[1] || 0; H.classList.add('fv'); if (Z) H.classList.add('fv-z', 'fz' + Z);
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
    var ct = q('.pv-ct', host), fe = q('.gp-fe.gp-cl', ct), bf = fe ? Math.round(fe.getBoundingClientRect().left) : 0;   /* le bord gauche des feuilles des encarts : aucune lettre ne doit l'enjamber */
    var s = [lg, innerWidth, innerHeight, document.fonts.status, bf].join() + L.map(function (p) { return p.n + p.e.length; }).join();
    if (s === sig && box && box.isConnected && L.every(function (p, i) { return p.el === P[i].el && p.e.every(function (e, j) { return e.el === P[i].e[j].el; }); })) return;
    P = L; sig = s; der = '';
    if (box) box.remove(); box = document.createElement('div'); box.className = 'fv-b'; box.setAttribute('aria-hidden', 'true');
    ax = document.createElement('div'); ax.className = 'fv-a'; M = []; box.appendChild(ax); fil = null;
    if (Z === 1 || Z === 3) { fil = document.createElement('div'); fil.className = 'fv-l'; fil.innerHTML = '<i></i>'; box.appendChild(fil); }   /* le fil d'une seule venue, au bord */
    trait(null);
    P.forEach(function (p) {
      p.m = mot('fv-n', p.n, p.el); ax.appendChild(p.m);
      p.e.forEach(function (e) { var o = document.createElement('div'); o.className = 'fv-o'; o.appendChild(document.createElement('div')).appendChild(mot('fv-e', e.n, e.el)); ax.appendChild(o); e.o = o; });
      trait(p);
    });
    document.body.appendChild(box);
    /* l'axe : au milieu de la marge ; sur grand écran, entre le bord des feuilles et le texte */
    var g = ct.getBoundingClientRect(), mg = g.left + parseFloat(getComputedStyle(ct).paddingLeft) * g.width / ct.offsetWidth, x = Math.max(22, Math.round(mg - 46)), n = 0;
    /* à l'essai : tout contre la fenêtre. Le fil dans la gouttière et les noms sur la feuille, ou tout du même côté de son bord si elle est trop étroite ou trop large */
    if (Z === 2) x = bf > 4 && bf < 34 ? bf + 13 : 19;
    else if (Z) { x = 9; n = 21; if (bf >= 16 && bf <= 25) { x = Math.round(bf / 2); n = bf + 5; } else if (bf > 4 && bf < (Z === 3 ? 62 : 39)) { x = bf + 6; n = x + 12; } }
    H.style.setProperty('--fv-x', x + 'px'); H.style.setProperty('--fv-n', n + 'px'); tenue();
  }
  /* la place : si la fenêtre est basse, on serre d'abord les blancs (--s), puis seulement un peu la lettre (--k) */
  function tenue() {
    var c = getComputedStyle(ax), d = innerHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - [72, 64, 100, 80][Z], sans = Z === 3;
    function regle(a, b) { box.style.setProperty('--s', a.toFixed(3)); box.style.setProperty('--k', b.toFixed(3)); }
    function besoin() { var N = 0, X = 0; P.forEach(function (p) { N += p.m.offsetHeight; p.e.forEach(function (e) { X = Math.max(X, e.o.firstChild.firstChild.offsetHeight); }); }); return N + (sans ? 0 : X); }
    function ajuste() { regle(1, 1); var a = besoin(); if (a <= d) return true; regle(.15, 1); var b = besoin(); if (b <= d) regle(.15 + .85 * (d - b) / Math.max(1, a - b), 1); else regle(.15, Math.max(Z ? .87 : .8, d / b)); return besoin() <= d + 1; }
    /* à l'essai : l'italique seulement s'il a la place (.fv-se : sans encart) ; ?fz=3 cale chaque encart sur le pied de son nom */
    box.classList.remove('fv-se'); if (!ajuste() && Z && !sans) { sans = true; box.classList.add('fv-se'); ajuste(); }
    if (Z === 3) P.forEach(function (p) { p.e.forEach(function (e) { e.o.style.top = p.m.offsetTop + p.m.offsetHeight - e.o.offsetHeight + 'px'; }); });
  }
  function trait(p) { var d = document.createElement('div'); d.className = 'fv-s'; d.innerHTML = '<i></i>'; ax.appendChild(d); if (p) p.t = d.firstChild; }
  function mot(c, t, e) { var x = document.createElement('p'); x.className = c; x.appendChild(document.createElement('span')).textContent = t; x.addEventListener('click', function () { aller(e); }); M.push(x); return x; }

  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6, T = P.map(function (p) { return p.el.getBoundingClientRect().top - m; });
    var vis = H.classList.contains('nv-une') && T[0] < h * .2 && fin > h * .55; H.classList.toggle('fv-vu', vis); if (!vis) return;
    var nh = Math.round(B.nav.getBoundingClientRect().bottom); if (nh !== nav) { nav = nh; H.style.setProperty('--fv-h', Math.max(48, nh) + 'px'); tenue(); }
    var i = 0, j = 0; T.forEach(function (t, k) { if (t <= 0) i = k; });
    /* l'encart de la rubrique : le premier dès l'ouverture, puis le suivant quand le précédent est passé ; son encre avance jusqu'à ce qu'on y arrive */
    var E = P[i].e.map(function (e) { return e.el.getBoundingClientRect(); }); E.forEach(function (b, k) { if (k && E[k - 1].bottom <= m) j = k; });
    if (E[j]) { var d0 = j ? E[j - 1].bottom - m : T[i], d1 = E[j].top - m; P[i].e[j].o.style.setProperty('--u', (Math.max(0, Math.min(1, d1 <= d0 ? 1 : -d0 / (d1 - d0))) * 130 - 15).toFixed(1) + '%'); }
    if (der !== i + '|' + j) { der = i + '|' + j; P.forEach(function (p, n) { p.m.classList.toggle('on', n === i); p.m.classList.toggle('lu', n < i); p.e.forEach(function (e, z) { e.o.classList.toggle('on', n === i && z === j); }); }); }
    /* entre deux noms, le trait se dessine à mesure que l'on descend */
    var A = h * .3;   /* le trait arrive au nom un peu avant la rubrique, puis l'encre descend dans les lettres */
    P.forEach(function (p, n) {
      var b = n < 4 ? T[n + 1] - A : fin - h, u = Math.max(0, Math.min(1, -T[n] / Math.max(1, b - T[n]))); p.t.style.transform = 'scaleY(' + u.toFixed(4) + ')'; p.u = u;
      p.m.style.setProperty('--u', (n ? Math.max(0, Math.min(1, 1 - T[n] / A)) * 130 - 15 : 115).toFixed(1) + '%');
    });
    /* le fil d'une seule venue : l'encre longe le nom pendant qu'elle le remplit, puis descend vers le suivant au pas de la rubrique */
    if (fil) {
      var k = 0; P.forEach(function (p, n) { if (n && T[n] < A) k = n; });
      var o = P[0].m.offsetTop, L = fil.offsetHeight, c = P[k].m, y = c.offsetTop - o, f = k < 4 ? P[k + 1].m.offsetTop - o : L, bas = y + c.offsetHeight - 2;
      fil.firstChild.style.transform = 'scaleY(' + ((k ? y + Math.min(1, 1 - T[k] / A) * (bas - y) : bas) + P[k].u * (f - bas)) / L + ')';
    }
    /* tout commence avec la feuille de la première rubrique ; sur les peintures, chaque mot se dissout dans le trait, puis revient */
    var t0 = haut(P[0].el), a = q('.tf iframe', host), b = q('.pv-ct .vtb', host), Z = []; box.style.clipPath = t0 > 0 ? 'inset(' + t0.toFixed(1) + 'px 0 0 0)' : 'none';
    if (a) { a = a.getBoundingClientRect(); if (a.height) Z.push([a.top, Math.min(a.bottom, haut(P[1].el))]); }
    if (b) { b = b.getBoundingClientRect(); if (b.height) Z.push([b.top, b.bottom]); }
    M.forEach(function (x) { var r = x.getBoundingClientRect(); x.classList.toggle('nu', Z.some(function (z) { return r.bottom > z[0] - 6 && r.top < z[1] + 6; })); });
  }
  function haut(e) { return (q(':scope > .gp-fe', e) || e).getBoundingClientRect().top; }
  setInterval(lire, 700); lire(); pas();
})();
