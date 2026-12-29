/* The Art of Adornment · LE FIL, au bord gauche de la une (choisi par Laura-Rachel le 29 décembre 2026 : « Le fil au bord »).
   Un trait fin et continu contre la fenêtre ; les cinq rubriques à la verticale, en petites capitales, juste à côté. À mesure que l'on descend,
   l'encre longe le trait et passe dans les lettres de la rubrique ; son encart (Lexique, Atlas…) paraît à la suite dès qu'elle s'ouvre, en italique, et s'écrit jusqu'à ce qu'on y arrive.
   Rien ne pâlit. Ni or ni lueur. À partir de 1100 px ; le téléphone n'en a pas. ?fv=0 le retire.
   29 décembre, pour que l'on comprenne l'organisation de la revue : le fil commence dès la une, « À la une » en petites capitales, puis Opinion et Sélection en italique
   (elles sont à part des rubriques, comme des encarts) ; et, sur ses mots, « Voyage dans un tableau et Cabinet de curiosités est séparé, et ne doit pas être relié
   à Homo adornatus » : après un blanc, chacun de ces deux noms s'écrit seul au pied du fil quand on y arrive (Q), Homo adornatus ne garde que « À quoi sert un bijou ? ». */
(function () {
  'use strict';
  var B = window.TAOA, H = document.documentElement; if (!B || !B.host || /[?&]fv=0/.test(location.search)) return;
  var host = B.host, large = matchMedia('(min-width:1100px)'); H.classList.add('fv');
  window.TAOA_SEUIL = function () { return large.matches ? innerHeight * .45 : B.nav.getBoundingClientRect().height + 110; };
  var R = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], EN = [
    ['heritage', '.tf', { fr: 'Le Fil des âges', en: 'The Thread of Ages', it: 'Il filo delle età', zh: '时光之线' }],
    ['diamonds', '.up-pi', { fr: 'Lexique des pierres', en: 'Lexicon of Stones', it: 'Lessico delle pietre', zh: '宝石词汇' }],
    ['markets', '.tg-at', { fr: 'Atlas de la parure', en: 'Atlas of Adornment', it: 'Atlante dell’ornamento', zh: '装饰地图集' }],
    ['maisons', '.iv', { fr: 'Entretiens', en: 'Interviews', it: 'Interviste', zh: '影像访谈' }],
    ['clients', '.phr', { fr: 'À quoi sert un bijou ?', en: 'What Is a Jewel For?', it: 'A che serve un gioiello?', zh: '珠宝何用？' }],
    ['', '.vtb', { fr: 'Voyage dans un tableau', en: 'Into a Painting', it: 'Viaggio in un quadro', zh: '走进一幅画' }],
    ['', '.vit', { fr: 'Cabinet de curiosités', en: 'Cabinet of Curiosities', it: 'Gabinetto delle curiosità', zh: '珍奇柜' }]];
  function q(s, r) { return (r || document).querySelector(s); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent.trim() : ''; }
  var P = [], Q = [], SG = [], nav = 0, box, ax, fil, M = [], sig = '', der = '';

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
    /* la tête : « À la une », avec Opinion puis Sélection ; la queue : les deux visites qui n'appartiennent à aucune rubrique */
    var op = q('.pv-ct > .nv .mot', host), se = q('.pv-ct > .nv .n-sel', host), fr = q('.hd-2 a[data-front]'), sn = se && q('.n-sn > p', se);
    op = op && op.closest('.nv'); se = se && se.closest('.nv');
    if (op && se && fr) L.unshift({ el: op, n: fr.textContent.trim(), e: [{ el: op, n: (q('.mot', op).getAttribute('aria-label') || 'Opinion') }, { el: se, n: sn ? sn.textContent.trim() : 'Sélection' }] });
    var K = EN.filter(function (x) { return !x[0]; }).map(function (x) { return { el: q('.pv-ct ' + x[1], host), n: x[2][lg] || x[2].en }; }).filter(function (x) { return x.el; });
    var ct = q('.pv-ct', host), fe = q('.gp-fe.gp-cl', ct), bf = fe ? Math.round(fe.getBoundingClientRect().left) : 0;   /* le bord gauche des feuilles des encarts : aucune lettre ne doit l'enjamber */
    var s = [lg, innerWidth, innerHeight, document.fonts.status, bf].join() + L.map(function (p) { return p.n + p.e.map(function (e) { return e.n; }).join('/'); }).join() + K.map(function (x) { return x.n; }).join();
    if (s === sig && box && box.isConnected && L.length === P.length && K.length === Q.length && L.every(function (p, i) { return p.el === P[i].el && p.e.every(function (e, j) { return e.el === P[i].e[j].el; }); }) && K.every(function (x, i) { return x.el === Q[i].el; })) return;
    P = L; Q = K; sig = s; der = '';
    if (box) box.remove(); box = document.createElement('div'); box.className = 'fv-b'; box.setAttribute('aria-hidden', 'true');
    ax = document.createElement('div'); ax.className = 'fv-a'; M = []; box.appendChild(ax);
    fil = document.createElement('div'); fil.className = 'fv-l'; fil.innerHTML = '<i></i>'; box.appendChild(fil);
    SG = []; for (var ns = 0; ns < L.length + (K.length ? 1 : 0); ns++) SG.push(fil.appendChild(document.createElement('b')));   /* un segment du trait par partie, et un pour les deux visites */
    blanc();
    P.forEach(function (p) {
      p.m = mot('fv-n', p.n, p.el); ax.appendChild(p.m);
      p.e.forEach(function (e) { var o = document.createElement('div'); o.className = 'fv-o'; o.appendChild(document.createElement('div')).appendChild(mot('fv-e', e.n, e.el)); ax.appendChild(o); e.o = o; });
      blanc();
    });
    if (Q.length) ax.lastChild.classList.add('fv-sq');   /* le blanc qui détache les deux visites d'Homo adornatus */
    Q.forEach(function (x) { var o = document.createElement('div'); o.className = 'fv-o fv-q'; o.appendChild(document.createElement('div')).appendChild(mot('fv-e', x.n, x.el)); ax.appendChild(o); x.o = o; });
    if (Q.length) { blanc(); box.classList.add('fv-aq'); }
    document.body.appendChild(box);
    /* tout contre la fenêtre : le fil dans la gouttière et les noms sur la feuille, ou tout du même côté de son bord si elle est trop étroite ou trop large */
    var x = 9, n = 21; if (bf >= 16 && bf <= 25) { x = Math.round(bf / 2); n = bf + 5; } else if (bf > 4 && bf < 39) { x = bf + 6; n = x + 12; }
    H.style.setProperty('--fv-x', x + 'px'); H.style.setProperty('--fv-n', n + 'px'); tenue();
  }
  /* la place : si la fenêtre est basse, on serre d'abord les blancs (--s), puis seulement un peu la lettre (--k) */
  function tenue() {
    var c = getComputedStyle(ax), d = innerHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom) - 80 - (Q.length ? 30 : 0), sans = false;
    function regle(a, b) { box.style.setProperty('--s', a.toFixed(3)); box.style.setProperty('--k', b.toFixed(3)); }
    function besoin() { var N = 0, X = 0; P.forEach(function (p) { N += p.m.offsetHeight; p.e.forEach(function (e) { X = Math.max(X, e.o.firstChild.firstChild.offsetHeight); }); }); Q.forEach(function (x) { X = Math.max(X, x.o.firstChild.firstChild.offsetHeight + 18); }); return N + (sans ? 0 : X); }
    function ajuste() { regle(1, 1); var a = besoin(); if (a <= d) return true; regle(.15, 1); var b = besoin(); if (b <= d) regle(.15 + .85 * (d - b) / Math.max(1, a - b), 1); else regle(.15, Math.max(.87, d / b)); return besoin() <= d + 1; }
    /* l'italique seulement s'il a la place (.fv-se : sans encart) */
    box.classList.remove('fv-se'); if (!ajuste()) { sans = true; box.classList.add('fv-se'); ajuste(); }
  }
  function blanc() { var d = document.createElement('div'); d.className = 'fv-s'; ax.appendChild(d); }
  function mot(c, t, e) { var x = document.createElement('p'); x.className = c; x.appendChild(document.createElement('span')).textContent = t; x.addEventListener('click', function () { aller(e); }); M.push(x); return x; }

  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6, T = P.map(function (p) { return p.el.getBoundingClientRect().top - m; });
    var vis = H.classList.contains('nv-une') && T[0] < h * .2 && fin > h * .55; H.classList.toggle('fv-vu', vis); if (!vis) return;
    var nh = Math.round(B.nav.getBoundingClientRect().bottom); if (nh !== nav) { nav = nh; H.style.setProperty('--fv-h', Math.max(48, nh) + 'px'); tenue(); }
    var i = 0, j = 0, z = P.length - 1, TQ = Q.map(function (x) { return x.el.getBoundingClientRect().top - m; }), g = 0; T.forEach(function (t, k) { if (t <= 0) i = k; }); TQ.forEach(function (t, k) { if (t <= 0) g = k + 1; });
    /* l'encart de la rubrique : le premier dès l'ouverture, puis le suivant quand le précédent est passé ; son encre avance jusqu'à ce qu'on y arrive */
    var E = P[i].e.map(function (e) { return e.el.getBoundingClientRect(); }); E.forEach(function (b, k) { if (k && E[k - 1].bottom <= m) j = k; });
    if (E[j]) { var d0 = j ? E[j - 1].bottom - m : T[i], d1 = E[j].top - m; P[i].e[j].o.style.setProperty('--u', (Math.max(0, Math.min(1, d1 <= d0 ? 1 : -d0 / (d1 - d0))) * 130 - 15).toFixed(1) + '%'); }
    if (der !== i + '|' + j + '|' + g) { der = i + '|' + j + '|' + g; P.forEach(function (p, n) { p.m.classList.toggle('on', n === i && !g); p.m.classList.toggle('lu', n < i || !!g); p.e.forEach(function (e, y) { e.o.classList.toggle('on', n === i && y === j && !g); }); }); }
    /* la queue : chaque nom prend l'encre quand on arrive à lui */
    Q.forEach(function (x, k) { x.o.classList.toggle('on', g === k + 1); x.o.style.setProperty('--u', (Math.max(0, Math.min(1, .35 - TQ[k] / (h * .3))) * 130 - 15).toFixed(1) + '%'); });
    /* le trait en segments (choisi le 29 décembre, « Rouge comme ailleurs ») : chaque partie a le sien, coupé à mi-chemin du blanc qui la sépare de la suivante ;
       celui de la partie ouverte est plus épais et rouge, du rouge qui souligne la rubrique dans la barre du haut */
    var o0 = P[0].m.offsetTop, LL = fil.offsetHeight, GR = P.map(function (p) { var t = p.m.offsetTop - o0, b = t + p.m.offsetHeight; p.e.forEach(function (e) { if (e.o.offsetHeight > 1) b = e.o.offsetTop - o0 + e.o.offsetHeight; }); return [t, b]; });
    var qt = Q.length ? Q[0].o.offsetTop - o0 : LL, c0 = 0;
    GR.forEach(function (r, n) { var c1 = n < z ? (r[1] + GR[n + 1][0]) / 2 : Q.length ? Math.min(qt - 10, (r[1] + qt) / 2 + 8) : LL, sg = SG[n]; if (!sg) return; sg.style.top = (c0 + (n ? 4 : 0)).toFixed(1) + 'px'; sg.style.height = Math.max(0, c1 - c0 - (n ? 8 : 4)).toFixed(1) + 'px'; sg.classList.toggle('on', n === i && !g); c0 = c1; });
    if (Q.length && SG[P.length]) { var sq = SG[P.length]; sq.style.top = (c0 + 4).toFixed(1) + 'px'; sq.style.height = Math.max(0, LL - c0 - 4).toFixed(1) + 'px'; sq.classList.toggle('on', !!g); }
    var A = h * .3;   /* le trait arrive au nom un peu avant la rubrique, puis l'encre descend dans les lettres */
    P.forEach(function (p, n) {
      var b = n < z ? T[n + 1] - A : Q.length ? TQ[0] - A : fin - h, u = Math.max(0, Math.min(1, -T[n] / Math.max(1, b - T[n]))); p.u = u;
      p.m.style.setProperty('--u', (n ? Math.max(0, Math.min(1, 1 - T[n] / A)) * 130 - 15 : 115).toFixed(1) + '%');
    });
    /* l'encre longe le nom pendant qu'elle le remplit, puis descend vers le suivant au pas de la rubrique */
    var k = 0; P.forEach(function (p, n) { if (n && T[n] < A) k = n; });
    var o = P[0].m.offsetTop, L = fil.offsetHeight, c = P[k].m, y = c.offsetTop - o, yq = Q.length ? Q[0].o.offsetTop - o : L, f = k < z ? P[k + 1].m.offsetTop - o : yq, bas = y + c.offsetHeight - 2;
    var enc = (k ? y + Math.min(1, 1 - T[k] / A) * (bas - y) : bas) + P[k].u * (f - bas);
    if (Q.length && TQ[0] <= 0) enc = yq + Math.max(0, Math.min(1, -TQ[0] / Math.max(1, fin - h - TQ[0]))) * (L - yq);   /* puis le long des deux visites, jusqu'au bout */
    fil.firstChild.style.transform = 'scaleY(' + enc / L + ')';
    /* tout commence avec la feuille de la première rubrique ; sur les peintures, chaque mot se dissout dans le trait, puis revient */
    var t0 = haut(P[0].el), a = q('.tf iframe', host), b = q('.pv-ct .vtb', host), Z = [], ge = P.filter(function (p) { return p.el.getAttribute('data-rb') === 'diamonds'; })[0]; box.style.clipPath = t0 > 0 ? 'inset(' + t0.toFixed(1) + 'px 0 0 0)' : 'none';
    if (a) { a = a.getBoundingClientRect(); if (a.height) Z.push([a.top, Math.min(a.bottom, ge ? haut(ge.el) : a.bottom)]); }
    if (b) { b = b.getBoundingClientRect(); if (b.height) Z.push([b.top, b.bottom]); }
    /* les grands titres de la Sélection défilent d'un bord à l'autre : sur leur ligne aussi, les mots s'effacent */
    var gt = q('.pv-ct > .nv .n-sel .sx-T', host); if (gt) { gt = gt.getBoundingClientRect(); if (gt.height > 40) Z.push([gt.top + 14, gt.bottom - 14]); }
    M.forEach(function (x) { var r = x.getBoundingClientRect(); x.classList.toggle('nu', Z.some(function (z) { return r.bottom > z[0] - 6 && r.top < z[1] + 6; })); });
  }
  function haut(e) { return (q(':scope > .gp-fe', e) || e).getBoundingClientRect().top; }
  setInterval(lire, 700); lire(); pas();
})();
