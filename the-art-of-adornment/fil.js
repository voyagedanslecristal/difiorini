/* The Art of Adornment · LE FIL, au bord gauche de la une (choisi par Laura-Rachel le 29 décembre 2026 : « Le fil au bord »).
   Un trait fin et continu contre la fenêtre ; les cinq rubriques à la verticale, en petites capitales, juste à côté. À mesure que l'on descend,
   le rouge glisse jusqu'à la rubrique ; son encart (Lexique, Atlas…) paraît à la suite dès qu'elle s'ouvre, en italique.
   Rien ne pâlit. Ni or ni lueur. À partir de 1100 px ; le téléphone n'en a pas. ?fv=0 le retire.
   29 décembre, pour que l'on comprenne l'organisation de la revue : le fil commence dès la une, « À la une » en petites capitales, puis Opinion et Sélection en italique
   (elles sont à part des rubriques, comme des encarts) ; et, sur ses mots, « Voyage dans un tableau et Cabinet de curiosités est séparé, et ne doit pas être relié
   à Homo adornatus » : après un blanc, chacun de ces deux noms s'écrit seul au pied du fil quand on y arrive (Q), Homo adornatus ne garde que « À quoi sert un bijou ? ».
   30 décembre, « la barre sur la gauche bug un peu, corrige les sursauts et les bugs » : la barre n'est construite qu'une fois (elle se refaisait à chaque frémissement d'une feuille) ;
   ses mots sont posés par transform, sur des places calculées, et y glissent d'un mouvement continu ; au-dessus de la partie ouverte rien ne bouge ;
   depuis que la barre a son fond, les mots ne s'effacent plus sur les peintures.
   31 décembre, « des mots qui disparaissent » (Héritage vivant, dans Safari, à sa place mais invisible) : les lettres étaient peintes par un fond découpé à leur forme (background-clip:text),
   sur des calques à part ; Safari oublie parfois de les repeindre. RÈGLE : ici, rien que du texte ordinaire, d'une couleur pleine, jamais de fond découpé, de will-change ni de translate3d.
   L'encre qui descendait de lettre en lettre s'arrête donc : le nom de la partie ouverte passe au rouge d'un seul fondu. */
(function () {
  'use strict';
  var B = window.TAOA, H = document.documentElement; if (!B || !B.host || /[?&]fv=0/.test(location.search)) return;
  var host = B.host, large = matchMedia('(min-width:1100px)'); H.classList.add('fv');
  /* à l'essai (1er janvier) : les titres écartés, l'encart dans sa propre colonne ; ?sz=1 le trait se dédouble et porte l'encart ; ?sz=2 un point par rubrique, un anneau pour l'encart.
     Refusés le 1er janvier : la lame de verre, le signe + (« pas élégant »), le filet, les parenthèses (« propose mieux ») */
  var Z = +(/[?&]sz=([12])/.exec(location.search) || [])[1] || 0, BR, PT; if (Z) H.classList.add('fv-z', 'fvz' + Z);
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
  var P = [], Q = [], nav = 0, box, ax, fil, rouge, fond, M = [], G = [], cle = '', mes = '', bord = {}, pose = false, der = 0, I = 0, J = 0, V = 0, X = 0, blancs = 0;

  /* le but est relu à chaque image : les blocs traversés prennent leur hauteur en route, ou juste après l'arrivée ; le moindre geste rend la main */
  function aller(e) {
    var a = scrollY, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 1300, fini = false, ro, S = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    function but() { return e.el.getBoundingClientRect().top - 60; }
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
    /* le bord gauche des feuilles des encarts, au repos : elles s'élargissent en se posant, la plus à gauche donne la mesure et on la garde ; aucune lettre ne doit l'enjamber */
    var w = innerWidth, bf = bord[w] === undefined ? 1e4 : bord[w]; document.querySelectorAll('.pv-ct .gp-fe.gp-cl').forEach(function (f) { var r = f.getBoundingClientRect(); if (r.width) bf = Math.min(bf, Math.max(0, Math.round(r.left))); });
    if (bf < 1e4) bord[w] = bf; else bf = 0;
    var c = lg + L.map(function (p) { return p.n + '/' + p.e.map(function (e) { return e.n; }).join('/'); }).join('|') + '||' + K.map(function (x) { return x.n; }).join('/');
    if (c === cle && box.isConnected) {   /* la une s'est recomposée : les mêmes mots, d'autres blocs */
      L.forEach(function (p, i) { P[i].el = p.el; p.e.forEach(function (e, j) { P[i].e[j].el = e.el; }); }); K.forEach(function (x, i) { Q[i].el = x.el; });
    } else {
      P = L; Q = K; cle = c; mes = ''; M = []; I = J = V = 0; if (box) box.remove();
      box = bloc('fv-b'); box.setAttribute('aria-hidden', 'true'); fond = box.appendChild(bloc('fv-g')); ax = box.appendChild(bloc('fv-a')); fil = ax.appendChild(bloc('fv-l')); rouge = ax.appendChild(bloc('fv-r')); if (Z === 1) { BR = ax.appendChild(bloc('fv-br')); } PT = [];
      P.forEach(function (p) { p.m = mot('fv-n', p.n, p); p.e.forEach(function (e) { e.o = mot('fv-e', e.n, e); e.o.fixe = true; }); }); Q.forEach(function (x) { x.o = mot('fv-e', x.n, x); x.o.fixe = true; });
      document.body.appendChild(box);
    }
    var k = [w, innerHeight, nav, bf].join(); if (k !== mes) { mes = k; mesure(bf); }
  }
  function bloc(c) { var d = document.createElement('div'); d.className = c; return d; }
  function mot(c, t, e) { var x = document.createElement('p'); x.className = c; x.appendChild(document.createElement('span')).textContent = t; x.addEventListener('click', function () { aller(e); }); ax.appendChild(x); var m = { x: x, y: 0, b: 0, v: 0, h: 0 }; M.push(m); return m; }

  /* la place, une fois pour toutes : tout contre la fenêtre, le fil dans la gouttière et les noms sur la feuille, ou tout du même côté de son bord si elle est trop étroite ou trop large.
     Si la fenêtre est basse, on serre d'abord les blancs (--s), puis à peine la lettre (--k) ; et si cela ne suffit pas, l'encart s'écrit en seconde ligne, à côté de son nom (.fv-se) :
     il est toujours là (« les encarts indiqués en italiques n'apparaissent plus », 30 décembre) */
  function mesure(bf) {
    if (!ax.offsetHeight) { mes = ''; return; }   /* barre masquée (la frise en immersion) : rien à mesurer, on y revient */
    var x = 9, n = 21; if (bf >= 16 && bf <= 25) { x = Math.round(bf / 2); n = bf + 5; } else if (bf > 4 && bf < 39) { x = bf + 6; n = x + 12; }
    H.style.setProperty('--fv-x', x + 'px'); H.style.setProperty('--fv-n', n + 'px');
    var N = P.length - 1, d, sans = false, noms, enc, fin;
    function regle(a, b) { box.style.setProperty('--s', a.toFixed(3)); box.style.setProperty('--k', b.toFixed(3)); }
    function besoin() { M.forEach(function (m) { m.h = m.x.offsetHeight; }); noms = enc = fin = 0; P.forEach(function (p) { noms += p.m.h; p.e.forEach(function (e) { enc = Math.max(enc, e.o.h); }); }); Q.forEach(function (x) { fin = Math.max(fin, x.o.h); }); return noms + (sans ? 0 : Math.max(enc, fin + 18)); }
    function ajuste() { regle(1, 1); var a = besoin(); if (a <= d) return true; regle(.15, 1); var b = besoin(); if (b <= d) regle(.15 + .85 * (d - b) / Math.max(1, a - b), 1); else regle(.15, Math.max(sans ? .87 : .95, d / b)); return besoin() <= d + 1; }
    X = innerHeight - Math.max(48, nav) - 52; d = X - 14 * N;
     box.classList.remove('fv-se'); if (Z === 1) { sans = true; box.classList.add('fv-se'); d = X - 36 * N; ajuste(); } else if (!(Z ? [42, 34, 27, 21] : [14]).some(function (b) { d = X - b * N; return ajuste(); })) { sans = true; box.classList.add('fv-se'); if (Z) d = X - 30 * N; ajuste(); }
    blancs = Math.max(12, Math.min(Z ? 84 : 1e3, Math.floor((X - noms - (sans ? 0 : enc)) / N))); fil.style.height = X + 'px'; places(); pose = false;
  }
  /* où va chaque mot pour la partie ouverte (I), son encart (J) ou la visite (V) : les blancs sont égaux, les noms du dessous s'écartent juste de la longueur de l'encart */
  function places() {
    var y = 0, sans = box.classList.contains('fv-se'), g = blancs, N = P.length - 1, r0 = 0, r1 = X, S = 0;
    /* la visite, au pied : si elle manque de place, les blancs se resserrent pour elle */
    if (V && (!sans || Z)) { S = P.reduce(function (t, p) { return t + p.m.h; }, 0); g = Math.min(g, Math.floor((X - S - 26 - Q[V - 1].o.h) / N)); if (g < 12) g = Z ? blancs : 12; }
    P.forEach(function (p, n) {
      var on = n === I && !V, y0 = y; p.m.b = y; y += p.m.h; p.e.forEach(function (e, j) { e.o.b = sans ? Math.max(0, Math.min(y0, X - e.o.h)) : y; e.on = on && j === J; }); if (on && !sans && p.e[J]) y += p.e[J].o.h;
      if (on) { r0 = n ? y0 - g / 2 : 0; r1 = n < N ? y + g / 2 : X; } y += g;
    });
    Q.forEach(function (x) { x.o.b = sans ? X - x.o.h : y - g + Math.max(18, Math.min(46, X - y + g - x.o.h)); });
    if (Z) signes(sans);
    if (V) { r0 = sans ? X - Q[V - 1].o.h - (Z ? 8 : 0) : y - g + 9; r1 = X; }
    if (Z === 1 && V) r0 = Q[V - 1].o.b - 24; if (Z === 1 && !V && I === 0) r0 = -22;
    G = [{ b: Math.round(r0) }, { b: Math.round(r1) }].map(function (n, i) { return { b: n.b, y: rouge.G ? rouge.G[i].y : n.b, v: rouge.G ? rouge.G[i].v : 0 }; }); rouge.G = G;
    /* l'italique ne glisse pas : il s'écrit à sa place, et n'en change que lorsqu'il s'ouvre */
    P.forEach(function (p) { p.e.forEach(function (e) { if (e.on) e.o.x.style.top = e.o.b + 'px'; }); }); if (V) Q[V - 1].o.x.style.top = Q[V - 1].o.b + 'px';
    P.forEach(function (p, n) { p.m.x.classList.toggle('on', n === I && !V); p.m.x.classList.toggle('lu', n < I || !!V); p.e.forEach(function (e) { e.o.x.classList.toggle('on', e.on); }); }); Q.forEach(function (x, k) { x.o.x.classList.toggle('on', V === k + 1); });
  }
  function signes(sans) {
    var e = V ? Q[V - 1].o : P[I].e[J] && P[I].e[J].o;
    if (Z === 1 && e) {   /* la branche quitte le trait au-dessus du nom, passe de l'autre côté et descend le long de l'encart */
      var st = getComputedStyle(H), x0 = parseFloat(st.getPropertyValue('--fv-x')) + .5, x1 = parseFloat(st.getPropertyValue('--fv-n')) + P[0].m.x.offsetWidth - 3 + .5, y = 24, c = I + '|' + J + '|' + V + '|' + e.b + '|' + e.h; if (c === BR.c) return; BR.c = c;
      BR.style.top = e.b - 24 + 'px'; BR.innerHTML = '<svg width="80" height="' + (e.h + 30) + '" fill="none"><path pathLength="1" d="M' + x0 + ' 0C' + x0 + ' 15 ' + x1 + ' 7 ' + x1 + ' ' + y + 'V' + (y + e.h) + '"/></svg>';
    }
    if (Z === 2) { while (PT.length < P.length + 1) PT.push(ax.appendChild(bloc('fv-pt'))); P.forEach(function (p, n) { PT[n].style.top = p.m.b + 'px'; PT[n].classList.toggle('on', n === I && !V); }); var a = PT[P.length]; a.className = 'fv-pt fv-an'; a.style.top = (e ? e.b + (sans ? 0 : 20) : 0) + 'px'; }
  }
  /* le glissement : un ressort sans rebond, qui repart de là où il est si l'on change d'avis en route ; à l'arrivée, le pixel juste */
  function glisse(m, dt) {
    if (m.y === m.b && !m.v) return false; var w = 8.5, e = m.y - m.b, t = m.v + w * e, k = Math.exp(-w * dt); m.y = m.b + (e + t * dt) * k; m.v = (m.v - w * t * dt) * k;
    if (Math.abs(m.y - m.b) < .08 && Math.abs(m.v) < 2) { m.y = m.b; m.v = 0; } return true;
  }

  function pas(t) {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var dt = Math.min(.25, (t - der) / 1000 || 0); der = t;
    /* d'abord tout lire */
    var h = innerHeight, m = h * .45, v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6, T = P.map(function (p) { return p.el.getBoundingClientRect().top - m; });
    /* la barre paraît, d'un fondu, quand la feuille de la première partie touche la barre du haut */
    /* « quand on rentre dans le tableau, les menus de côté doivent disparaître » (31 décembre) : tb-dep, posé par tableau.js dès que l'on avance dans la peinture ; elle revient quand on en ressort ou que le tableau s'en va */
    var tb = q('.pv-ct .vtb.tb-dep', host), rt = tb && tb.getBoundingClientRect(), dedans = rt && rt.top < h * .5 && rt.bottom > h * .5;
    var vis = !dedans && H.classList.contains('nv-une') && haut(P[0].el) <= Math.max(48, nav) + (H.classList.contains('fv-vu') ? 40 : 24) && fin > h * .55; H.classList.toggle('fv-vu', vis); if (!vis) { pose = false; return; }
    var nh = Math.round(B.nav.getBoundingClientRect().bottom), TQ = Q.map(function (x) { return x.el.getBoundingClientRect().top - m; });
    /* on n'ouvre une partie, et on n'en ressort, qu'après 12 px : à la frontière, rien ne clignote */
    var i = 0, j = 0, g = 0; T.forEach(function (y, k) { if (y <= (k <= I ? 12 : 0)) i = k; }); TQ.forEach(function (y, k) { if (y <= (k < V ? 12 : 0)) g = k + 1; });
    /* l'encart de la rubrique : le premier dès l'ouverture, puis le suivant quand le précédent est passé */
    var E = P[i].e.map(function (e) { return e.el.getBoundingClientRect(); }); E.forEach(function (b, k) { if (k && E[k - 1].bottom <= m + (i === I && k <= J ? 12 : 0)) j = k; });
    /* puis écrire */
    if (nh !== nav) { nav = nh; H.style.setProperty('--fv-h', Math.max(48, nh) + 'px'); }
    if (i !== I || j !== J || g !== V) { I = i; J = j; V = g; places(); }
    if (!pose) { M.concat(G).forEach(function (o) { o.y = o.b; o.v = 0; }); }
    /* en route par transform, à l'arrivée par top : au repos, un texte ordinaire */
    M.forEach(function (o) { if (o.fixe) return; if (glisse(o, dt) || !pose) { var la = o.y === o.b; o.x.style.top = la ? o.b + 'px' : '0'; o.x.style.transform = la ? 'none' : 'translate(0,' + o.y.toFixed(2) + 'px)'; } });
    var a = glisse(G[0], dt), b = glisse(G[1], dt); if (a || b || !pose) rouge.style.transform = 'translate(0,' + G[0].y.toFixed(2) + 'px) scaleY(' + Math.max(0, G[1].y - G[0].y).toFixed(2) + ')'; pose = true;
  }
  function haut(e) { return (q(':scope > .gp-fe', e) || e).getBoundingClientRect().top; }
  setInterval(lire, 700); lire(); pas(0);
  /* une police arrivée en retard change la longueur des mots : on reprend les mesures, sans rien refaire */
  if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { mes = ''; });
})();
