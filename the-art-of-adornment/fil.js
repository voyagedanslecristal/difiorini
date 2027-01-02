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
  /* 1er janvier : « éloigne davantage les titres entre eux, qu'on comprenne que ce sont des sections », « que ce qui est en italique est un encart en plus », « il faut pas que ça prenne trop de place ».
     Choisi : une seule colonne, plus fine, de grands blancs, la rubrique ouverte seule en rouge, l'encart plus petit, à l'encre. Refusés : la lame de verre, le signe +, le filet, les parenthèses, la branche, les points, les deux colonnes, les cases. */
  /* puis, 1er janvier, « avec des étiquettes comme d'un dossier », « beaucoup plus beau, et il faut qu'en haut ça ne touche pas la barre de menu », « les onglets doivent être séparés » :
     des onglets de papier tenus au bord de la fenêtre, un par rubrique, un blanc entre eux ; l'ouvert passe en ivoire, avance un peu et porte son encart.
     Refusés : les onglets ronds et ombrés, les fiches en biais, les encoches, les petites étiquettes droites, le trait continu, la feuille ondulée, les onglets qui se touchent. */
  var D = { u: { y: 0, v: 0, b: 1 } }, O = [];
  var SZ = +(/[?&]sz=([1-9])/.exec(location.search) || [0, 8])[1]; H.classList.add('fv-z' + SZ); if (SZ > 5) H.classList.add('fv-z5'); if (SZ > 7) H.classList.add('fv-z7');   /* à l'essai, 2 janvier : 1 papier mat ; 3 papier vergé, noms pressés dans la feuille ; 4 une teinte d'archives par rubrique, que l'encart partage ; 2 les onglets reculent à mesure qu'on s'éloigne de l'ouvert */
  /* 2 janvier, 15 h 43, « trop petit, illisible » : les noms passent de 9,5 à 13,5 px environ. La largeur des onglets suit la lettre : W0 fermé, W1 ouvert ou survolé, WE l'encart, IT la taille de l'italique */
  var W0 = 31, W1 = 35, WE = 26, IT = 15;
  function largeurs() {
    var t = parseFloat(getComputedStyle(P[P.length - 1].m.x).fontSize); IT = parseFloat(getComputedStyle(P[P.length - 1].e[0].o.x).fontSize);
    W0 = Math.round(t * 1.75 + 6.5); W1 = W0 + 4; WE = Math.round(W0 - 4.5);
    var st = box.style; st.setProperty('--w0', W0 + 'px'); st.setProperty('--w1', W1 + 'px'); st.setProperty('--we', WE + 'px'); st.setProperty('--wv', visite() + 'px');
  }
  function visite() { return W0 + Math.round(IT) + 14; }   /* en fenêtre basse, l'onglet de la visite dépasse derrière Homo adornatus */
  function large0(n) { var d = Math.abs(n - (V ? P.length : I)); if (SZ > 4) return d ? W0 : W1; return SZ === 2 ? [38, 31, 27.5, 25.5, 24.5][Math.min(4, d)] : d ? 27 : SZ > 2 ? 36 : 33; }
  function survole(n) { return SZ > 4 ? W1 : Math.min(large0(n) + 6.5, SZ > 1 ? 34 : 32.5); }
  function decale(p, w) { p.m.x.style.setProperty('--dx', Math.round(w - (SZ > 4 ? W0 : 27)) / 2 + 'px'); }   /* le nom reste au milieu de son onglet */
  var BS = /[?&]bs=2/.test(location.search) ? 2 : 1; H.classList.add('fv-bs' + BS);   /* à l'essai, 2 janvier : l'encart glissé dessous, plus étroit (1), ou de la largeur de son onglet (2) */
  var SV = -1, K = {};   /* l'onglet survolé (2 janvier, « quand on survole un menu qui n'est pas ouvert, il doit légèrement s'ouvrir ») : il avance, s'éclaire, et laisse paraître la tranche de son encart */
  /* derrière chaque onglet fermé, la tranche grise de son encart ; sous la souris, l'encart sort à droite avec son nom, et se clique (2 janvier, « un petit encart gris qui paraît légèrement derrière chaque encart principal, quand on survole, il apparaît ») */
  function survol(n) { if (n === SV) return; SV = n; O.forEach(function (o, k) { var p = P[k]; if (!p) return; var s = k === n && !o.on; if (!o.on) { o.w.b = s ? survole(k) : large0(k); decale(p, o.w.b); } o.v.classList.toggle('sv', s); p.m.x.classList.toggle('sv', s); tranche(o, p, s); }); if (box && !box.classList.contains('fv-se')) places(); }
  function survole1(p, L) { L.forEach(function (x) { x.onpointerenter = function (ev) { if (ev.pointerType === 'mouse') { clearTimeout(K.t); survol(P.indexOf(p)); } }; x.onpointerleave = function () { clearTimeout(K.t); K.t = setTimeout(function () { survol(-1); }, 90); }; }); }
  function tranche(o, p, s) { var e = p.e[o.on ? J : 0]; if (!e) return; o.u.b = o.on && !K.pli || s ? 1 : 0; if (s && !e.on && box.classList.contains('fv-se')) e.o.x.style.top = (milieu(p, e) - e.o.h / 2).toFixed(1) + 'px'; p.e.forEach(function (x) { x.o.x.classList.toggle('sv', x === e && s && !e.on); }); }
  /* le nom de l'encart à la hauteur de celui de sa rubrique ; plus long, il descend, et ne monte jamais au-dessus de l'onglet. En fenêtre basse, il ne touche pas l'encart déjà ouvert à côté */
  function milieu(p, e) { var n = P.indexOf(p), l = e.o.h / 2, m = Math.max(p.m.b + p.m.h / 2, p.m.b - K.c + 10 + l), en = !V && P[I].e[J]; if (en && en !== e && n > I) m = Math.max(m, en.o.b + en.o.h + 10 + l); if (en && en !== e && n < I) m = Math.min(m, en.o.b - 6 - l); return m; }
  function perche(o, p) {
    var e = p.e[o.on ? J : 0], u = o.u.y, d = ''; if (!e || !o.k) return;
    /* « il faut que les encarts s'ouvrent sur le bas » (2 janvier, 12 h 51) : sa tranche dépasse toujours sous l'onglet ; il descend, et son nom avec lui */
    if (!box.classList.contains('fv-se')) { var f = o.f.y, Lv = 5 + Math.min(5, K.c * .7), W = BS > 1 ? o.w.y - 1 : WE; if (o.w.y > 8) d = penche(f - 34, f + Lv + (e.o.h + 3 - Lv) * u, W, 8, 10); e.o.x.style.top = (p.m.y + p.m.h + K.c - 6.5).toFixed(1) + 'px'; }
    else if (o.w.y > 8) { var m = milieu(p, e), l = e.o.h / 2 + 7, a = o.t.y + 4, z = o.f.y + 2; a += (Math.min(a, m - l) - a) * u; z += (Math.max(z, m + l) - z) * u; d = penche(a, z, o.w.y + 5.5 + (IT + 1.5) * u, 8, 10); }
    o.k.setAttribute('class', 'fv-sl' + (o.on && la ? ' ici' : '') + (o.ca ? ' ca' : ''));
    for (var b = o.k.firstChild; b; b = b.nextSibling) b.setAttribute('d', d);
  }
  var la = false;   /* est-on dans l'encart même ? son onglet s'éclaire alors (1er janvier, 18 h 48) */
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
    function but() { return (window.TAOA_HAUT ? TAOA_HAUT(e.el) : e.el.getBoundingClientRect().top) - 60; }
    function stop() { fini = true; S.forEach(function (k) { removeEventListener(k, stop); }); if (ro) ro.disconnect(); } S.forEach(function (k) { addEventListener(k, stop, { passive: true }); });
    function tenir() { if (fini) return; ro = new ResizeObserver(function () { var b = but(); if (!fini && Math.abs(b) > 1) scrollTo({ top: scrollY + b, behavior: 'instant' }); }); ro.observe(q('.pv-ct', host)); setTimeout(stop, 20000); }
    (function f(n) { if (fini) return; var u = Math.min(1, Math.max(0, n - t0) / D), g = u < .5 ? 4 * u * u * u : 1 - Math.pow(2 - 2 * u, 3) / 2; scrollTo({ top: a + (scrollY + but() - a) * g, behavior: 'instant' }); if (u < 1) requestAnimationFrame(f); else tenir(); })(t0);
  }

  /* relu quand la une se recompose, change de langue ou de taille */
  function lire() {
    if (!large.matches || !q('.pv-ct', host)) return; var lg = B.lang(), L = [];
    R.forEach(function (r) { var e = q('.pv-ct > .pv-rs[data-rb="' + r + '"]', host); if (e) L.push({ el: e, n: nom(r), e: EN.filter(function (x) { return x[0] === r; }).map(function (x) { return { el: q('.pv-ct ' + x[1], host), n: x[2][lg] || x[2].en }; }).filter(function (x) { return x.el; }) }); });
    if (L.length < 5) return;
    /* la tête : Opinion puis Sélection, chacune son onglet, taupe comme tout ce qui n'est pas une rubrique (2 janvier, « il faut Opinion et Sélection en taupe », « à la une pas nécessaire ») ; la queue : les deux visites qui n'appartiennent à aucune rubrique */
    var op = q('.pv-ct > .nv .mot', host), se = q('.pv-ct > .nv .n-sel', host), sn = se && q('.n-sn > p', se);
    op = op && op.closest('.nv'); se = se && se.closest('.nv');
    if (op && se) L.unshift({ el: op, n: (q('.mot', op).getAttribute('aria-label') || 'Opinion'), tp: 1, e: [] }, { el: se, n: sn ? sn.textContent.trim() : 'Sélection', tp: 1, e: [] });
    var K = EN.filter(function (x) { return !x[0]; }).map(function (x) { return { el: q('.pv-ct ' + x[1], host), n: x[2][lg] || x[2].en }; }).filter(function (x) { return x.el; });
    /* le bord gauche des feuilles des encarts, au repos : elles s'élargissent en se posant, la plus à gauche donne la mesure et on la garde ; aucune lettre ne doit l'enjamber */
    var w = innerWidth, bf = bord[w] === undefined ? 1e4 : bord[w]; document.querySelectorAll('.pv-ct .gp-fe.gp-cl').forEach(function (f) { var r = f.getBoundingClientRect(); if (r.width) bf = Math.min(bf, Math.max(0, Math.round(r.left))); });
    if (bf < 1e4) bord[w] = bf; else bf = 0;
    var c = lg + L.map(function (p) { return p.n + '/' + p.e.map(function (e) { return e.n; }).join('/'); }).join('|') + '||' + K.map(function (x) { return x.n; }).join('/');
    if (c === cle && box.isConnected) {   /* la une s'est recomposée : les mêmes mots, d'autres blocs */
      L.forEach(function (p, i) { P[i].el = p.el; p.e.forEach(function (e, j) { P[i].e[j].el = e.el; }); }); K.forEach(function (x, i) { Q[i].el = x.el; });
    } else {
      P = L; Q = K; cle = c; mes = ''; M = []; O = []; I = J = V = 0; if (box) box.remove();
      box = bloc('fv-b'); box.setAttribute('aria-hidden', 'true'); fond = box.appendChild(bloc('fv-g')); ax = box.appendChild(bloc('fv-a')); fil = ax.appendChild(bloc('fv-l')); rouge = ax.appendChild(bloc('fv-r')); 
      P.forEach(function (p) { p.m = mot(p.tp ? 'fv-n fv-x' : 'fv-n', p.n, p); p.e.forEach(function (e) { e.o = mot('fv-e co', e.n, e); e.o.fixe = true; }); }); Q.forEach(function (x) { x.o = mot('fv-e', x.n, x); x.o.fixe = true; });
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
    var x = 7, n = 9;
    H.style.setProperty('--fv-x', x + 'px'); H.style.setProperty('--fv-n', n + 'px');
    var N = P.length - 1, d, sans = false, noms, enc, fin;
    function regle(a, b) { box.style.setProperty('--s', a.toFixed(3)); box.style.setProperty('--k', b.toFixed(3)); }
    function besoin() { M.forEach(function (m) { m.h = m.x.offsetHeight; }); noms = enc = fin = 0; P.forEach(function (p) { noms += p.m.h; p.e.forEach(function (e) { enc = Math.max(enc, e.o.h + 14); }); }); Q.forEach(function (x) { fin = Math.max(fin, x.o.h); }); return noms + (sans ? 0 : bas ? enc - 13 : Math.max(enc, fin + 18)); }
    var km = .98, ks = .87, bas = false; function ajuste() { regle(1, 1); var a = besoin(); if (a <= d) return true; regle(.15, 1); var b = besoin(); if (b <= d) regle(.15 + .85 * (d - b) / Math.max(1, a - b), 1); else regle(.15, Math.max(sans ? ks : km, d / b)); return besoin() <= d + 1; }
    X = innerHeight - Math.max(48, nav) - 70;
    box.classList.remove('fv-se'); if (![44, 38, 32, 25, 19, 14].some(function (b) { d = X - b * N; return ajuste(); })) if (km = .8, bas = true, ![13, 10].some(function (b) { d = X + 30 - b * N; return ajuste(); })) { sans = true; box.classList.add('fv-se'); if (![28, 22, 14].some(function (b) { d = X - b * N; return ajuste(); })) { ks = .72; d = X + 14 - 12 * N; ajuste(); } }
    largeurs();
    /* de quoi déplier deux encarts, celui de la rubrique ouverte et celui que l'on survole, si la fenêtre le permet */
    var L2 = P.map(function (p) { return Math.max.apply(0, [0].concat(p.e.map(function (e) { return e.o.h + 1; }))); }).sort(function (a, b) { return b - a; }), g1 = Math.floor((X + (bas && !sans ? 30 : 0) - noms - (sans ? 0 : bas ? enc - 13 : Math.max(enc, fin + 18))) / N), g2 = Math.floor((X + 30 - noms - Math.max(L2[0] + L2[1], fin + 18)) / N);
    blancs = Math.max(sans ? 12 : 10, Math.min(84, sans ? g1 : g2 >= 22 ? g2 : Math.min(g1, 22))); fil.style.height = X + 'px'; places(); pose = false;
  }
  /* où va chaque mot pour la partie ouverte (I), son encart (J) ou la visite (V) : les blancs sont égaux, les noms du dessous s'écartent juste de la longueur de l'encart */
  function places() {
    var y = 0, c, sans = box.classList.contains('fv-se'), g = blancs, N = P.length - 1, r0 = 0, r1 = X, S = 0;
    /* la visite, au pied : si elle manque de place, les blancs se resserrent pour elle */
    /* et si cela ne suffit pas, son onglet se tient derrière Homo adornatus (K.vs), comme en fenêtre basse */
    K.vs = sans; if (V) { S = P.reduce(function (t, p) { return t + p.m.h; }, 0); g = Math.min(g, Math.floor((X + 14 - S - 26 - Q[V - 1].o.h) / N)); if (g < 12) { g = blancs; K.vs = true; } } box.classList.toggle('fv-vs', !!K.vs);
    /* un onglet ouvert, en fenêtre basse, tient son encart à côté du nom : les suivants lui laissent la place */
    /* l'encart ouvert est sous son onglet, et pousse les suivants ; en fenêtre très basse seulement, il se tient à côté */
    function cale() { c = K.c = sans ? Math.min(16, (g - Math.min(9, g * .3)) / 2) : Math.min(14, (g - Math.min(18, g * .54)) / 2); } cale();
    var tot = function () { return P.reduce(function (t, p) { return t + p.m.h; }, 0); }, ea = !V && P[I].e[J], ex = !ea ? 0 : sans ? Math.max(0, ea.o.h + 23 - P[I].m.h - 2 * c) : ea.o.h + 1; if (ex && sans) { g = Math.min(g, Math.floor((X - ex - tot()) / N)); cale(); }
    /* l'encart survolé se déplie aussi vers le bas. S'il n'y a pas la place pour deux, celui de la rubrique ouverte, ou la visite, se replie le temps du survol */
    var es = !sans && SV >= 0 && (V || SV !== I) && P[SV] && P[SV].e[0], ne = es ? es.o.h + 1 : 0, trop = es ? tot() + N * g + c + ex + ne + (V && !K.vs ? Q[V - 1].o.h + 34 : 0) - X - 30 : 0, mo = 0;
    K.pli = trop > 0; if (K.pli && !V && SV > I) mo = Math.min(ex, trop);
    P.forEach(function (p, n) {
      var on = n === I && !V, y0 = y; p.m.b = y; y += p.m.h; p.e.forEach(function (e, j) { e.on = on && j === J; e.o.b = sans ? milieu(p, e) - e.o.h / 2 : y + c - 6.5; }); if (on) y += !K.pli ? ex : SV > I ? ex - mo : 0; if (es && n === SV) y += ne;
      if (on) { r0 = n ? y0 - g / 2 : 0; r1 = n < N ? y + g / 2 : X; } y += g;
    });
    Q.forEach(function (x) { x.o.b = K.vs ? (sans ? X : P[N].m.b + P[N].m.h) - x.o.h : y - g + Math.max(28, Math.min(46, X - y + g - x.o.h)); });
    if (V) { r0 = sans ? X - Q[V - 1].o.h - 8 : y - g + 9; r1 = X; }
    etiquettes(g, sans);
    G = [{ b: Math.round(r0) }, { b: Math.round(r1) }].map(function (n, i) { return { b: n.b, y: rouge.G ? rouge.G[i].y : n.b, v: rouge.G ? rouge.G[i].v : 0 }; }); rouge.G = G;
    /* l'italique ne glisse pas : il s'écrit à sa place, et n'en change que lorsqu'il s'ouvre */
    if (sans) P.forEach(function (p) { p.e.forEach(function (e) { if (e.on) e.o.x.style.top = e.o.b + 'px'; }); }); if (V) Q[V - 1].o.x.style.top = Q[V - 1].o.b + 'px';
    P.forEach(function (p, n) { p.m.x.classList.toggle('on', n === I && !V); p.m.x.classList.toggle('lu', n < I || !!V); p.e.forEach(function (e) { e.o.x.classList.toggle('on', e.on && !K.pli); }); }); Q.forEach(function (x, k) { x.o.x.classList.toggle('on', V === k + 1 && !K.pli); });
  }
  /* les étiquettes : une par rubrique, et une au pied pour la visite ; l'ouverte, plus claire, porte son encart */
  function etiquettes(g, sans) {
    var ns = 'http://www.w3.org/2000/svg';
    if (!O.length) {
      var sv = ax.insertBefore(document.createElementNS(ns, 'svg'), ax.firstChild); sv.setAttribute('class', 'fv-t');
      
      sv.innerHTML = '<defs><linearGradient id="fvp"><stop offset="0" stop-color="#ECE3D2"/><stop offset=".6" stop-color="#F3ECDF"/><stop offset="1" stop-color="#F5EFE3"/></linearGradient><linearGradient id="fvo"><stop offset="0" stop-color="#F8F3E8"/><stop offset=".6" stop-color="#FDFAF3"/><stop offset="1" stop-color="#FEFCF7"/></linearGradient><linearGradient id="fvb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient><linearGradient id="fve" gradientUnits="userSpaceOnUse" x1="0" x2="0"><stop offset="0" stop-color="#7A6446" stop-opacity=".3"/><stop offset=".4" stop-color="#7A6446" stop-opacity=".1"/><stop offset="1" stop-color="#7A6446" stop-opacity="0"/></linearGradient><pattern id="fvv" width="13" height="2" patternUnits="userSpaceOnUse"><path d="M0 .5H13" stroke="#7A6446" stroke-opacity=".06" stroke-width=".5"/><path d="M0 1.5H13" stroke="#fff" stroke-opacity=".22" stroke-width=".5"/><path d="M6.5 0V2" stroke="#7A6446" stroke-opacity=".05" stroke-width=".5"/></pattern></defs>';
      D.v = sv.appendChild(document.createElementNS(ns, 'g')); D.v.setAttribute('class', 'fv-en'); ['fv-of', 'fv-tx', 'fv-om', 'fv-li'].forEach(function (c) { D.v.appendChild(document.createElementNS(ns, 'path')).setAttribute('class', c); });
      P.concat([null]).forEach(function (p) { var v = sv.appendChild(document.createElementNS(ns, 'g')); ['fv-of', 'fv-on', 'fv-tx', 'fv-li'].forEach(function (c) { v.appendChild(document.createElementNS(ns, 'path')).setAttribute('class', c); }); if (p) { v.addEventListener('click', function () { aller(p); }); survole1(p, [v, p.m.x]); } var k = p && p.e.length ? sv.insertBefore(document.createElementNS(ns, 'g'), sv.querySelector('g')) : null; if (k) { k.setAttribute('class', 'fv-sl'); ['fv-of', 'fv-li'].forEach(function (c) { k.appendChild(document.createElementNS(ns, 'path')).setAttribute('class', c); }); k.addEventListener('click', function () { var n = P.indexOf(p); aller(n === I && !V ? p.e[J] || p : SV === n ? p.e[0] : p); }); survole1(p, [k, p.e[0].o.x]); } O.push({ k: k, u: { y: 0, v: 0, b: 0 }, v: v, t: { y: 0, v: 0 }, f: { y: 0, v: 0 }, w: { y: 0, v: 0 } }); });
    }
    var c = K.c;
    O.forEach(function (o, n) {
      var p = P[n], on = p ? n === I && !V : !!V, m = p ? p.m : V ? Q[V - 1].o : null, e = on && p && p.e[J]; o.on = on; if (!m) { o.w.b = 0; o.t.b = X + 10; o.f.b = X + 26; } else {
        o.t.b = m.b - (p ? c : Math.min(10, c)); o.h = c; o.f.b = m.b + m.h + c + (K.vs && !p ? 6 : 0); o.w.b = on ? !p && K.pli ? 0 : K.vs && !p ? visite() : large0(n) : n === SV ? survole(n) : large0(n); if (p) decale(p, o.w.b); }
      o.v.setAttribute('class', (on ? 'on' : '') + (m ? '' : ' no') + (n === SV && !on ? ' sv' : '') + (!p || p.tp ? ' tp' : '') + ' r' + n + (o.ca ? ' ca' : '')); if (p) { p.m.x.classList.toggle('sv', n === SV && !on); tranche(o, p, n === SV && !on); }
    });
    var en = !V && P[I].e[J], cl = I + '/' + J + '/' + V + sans; D.sans = sans; D.w = SZ > 4 ? 18.5 : 21.5; if (en) D.l = sans ? en.o.h + 2 * c + 9 : en.o.h + 1; if (D.cl !== cl) { D.cl = cl; D.u.y = D.u.v = 0; D.u.b = 1; } D.neuf = true;
    /* l'ouvert, devant tous ; en fenêtre basse, celui de la visite dépasse derrière Homo adornatus */
    var sv0 = q('.fv-t', ax); for (var k = O.length; k--;) sv0.appendChild(O[k].v); if (V && K.vs) sv0.insertBefore(O[P.length].v, O[P.length - 1].v); else sv0.appendChild(O[V ? P.length : I].v);
  }
  /* un onglet de dossier, mince, aux deux bords penchés */
  function penche(a, z, w, p, R) {
    if (SZ > 5) R = 4.5; R = Math.min(R, Math.max(1, (z - a) / 2 - p)); var L = Math.hypot(w, p), ux = w / L * R, uy = p / L * R;
    /* l'angle : une courbe continue, qui naît lentement de la pente et meurt lentement dans le bord */
    var k = .36, a1 = a + p, z1 = z - p;
    return 'M-3 ' + f2(a - 3 * p / w) + 'L' + f2(w - ux) + ' ' + f2(a1 - uy) + 'C' + f2(w - ux * k) + ' ' + f2(a1 - uy * k) + ' ' + f2(w) + ' ' + f2(a1 + R * k) + ' ' + f2(w) + ' ' + f2(a1 + R) + 'V' + f2(z1 - R) + 'C' + f2(w) + ' ' + f2(z1 - R * k) + ' ' + f2(w - ux * k) + ' ' + f2(z1 + uy * k) + ' ' + f2(w - ux) + ' ' + f2(z1 + uy) + 'L-3 ' + f2(z + 3 * p / w);
  }
  /* l'encart : un onglet de plus, glissé sous celui de sa rubrique, qui se déplie quand on y arrive (18 h 23, « doit apparaître comme un onglet supplémentaire qui se déplie quand on est sur cette section ») */
  function deplie() {
    var o = O[I], e = null, d = '', u = D.u.y; if (!D.v || !o) return;
    if (e && u > .002) { var sans = D.sans, f = o.f.y, w = o.w.y;
      if (sans) d = penche(o.t.y + 2, Math.max(o.f.y - 2, o.t.y + 2 + D.l), w - 4 + (SZ > 4 ? 21.5 : 24) * u, 9, 10); else d = penche(f - 34, f + 2 + D.l * u, D.w, 8, 10); }
    D.v.setAttribute('class', 'fv-en' + (la ? ' ici' : '') + ' r' + I + (o.ca ? ' ca' : ''));
    var oe = q('#fve', ax); if (oe && o) { var ha = D.sans; oe.setAttribute('x1', ha ? o.w.y - 2 : 0); oe.setAttribute('x2', ha ? o.w.y + 9 : 0); oe.setAttribute('y1', ha ? 0 : o.f.y - 10); oe.setAttribute('y2', ha ? 0 : o.f.y + 9); }
    for (var b = D.v.firstChild; b; b = b.nextSibling) b.setAttribute('d', d);
  }
  function f2(x) { return x.toFixed(2); }
  function trace(o) {
    var t = o.t.y, f = o.f.y, w = o.w.y, d = '';
    if (w > 8) d = penche(t - 2.5, f + 2.5, w, Math.min(12, Math.max(6, o.h * .9)), Math.min(SZ > 4 ? 9 : 13, 5 + o.h * .6));
    for (var b = o.v.firstChild; b; b = b.nextSibling) b.setAttribute('d', d);
  }
  /* le glissement : un ressort sans rebond, qui repart de là où il est si l'on change d'avis en route ; à l'arrivée, le pixel juste */
  function glisse(m, dt) {
    if (m.y === m.b && !m.v) return false; var w = 13, e = m.y - m.b, t = m.v + w * e, k = Math.exp(-w * dt); m.y = m.b + (e + t * dt) * k; m.v = (m.v - w * t * dt) * k;
    if (Math.abs(m.y - m.b) < .08 && Math.abs(m.v) < 2) { m.y = m.b; m.v = 0; } return true;
  }

  function pas(t) {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var dt = Math.min(.25, (t - der) / 1000 || 0); der = t;
    /* d'abord tout lire */
    var h = innerHeight, m = h * .45, v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6, T = P.map(function (p) { return p.el.getBoundingClientRect().top - m; });
    /* « ça doit apparaître à partir de Opinion » (2 janvier) : la barre tient à la feuille de la revue ; la peinture de la une la cache, et ses onglets viennent l'un après l'autre à mesure que la feuille d'Opinion monte */
    /* « quand on rentre dans le tableau, les menus de côté doivent disparaître » (31 décembre) : tb-dep, posé par tableau.js dès que l'on avance dans la peinture ; elle revient quand on en ressort ou que le tableau s'en va */
    var h0 = 0, tb = q('.pv-ct .vtb.tb-dep', host), rt = tb && tb.getBoundingClientRect(), dedans = rt && rt.top < h * .5 && rt.bottom > h * .5;
    var vis = !dedans && H.classList.contains('nv-une') && (h0 = haut(P[0].el)) < h && fin > h * .55; H.classList.toggle('fv-vu', vis); if (!vis) { pose = false; return; }
    var nh = Math.round(B.nav.getBoundingClientRect().bottom), TQ = Q.map(function (x) { return (window.TAOA_HAUT ? TAOA_HAUT(x.el, 1) : x.el.getBoundingClientRect().top) - m; });
    /* on n'ouvre une partie, et on n'en ressort, qu'après 12 px : à la frontière, rien ne clignote */
    var i = 0, j = 0, g = 0; T.forEach(function (y, k) { if (y <= (k <= I ? 12 : 0)) i = k; }); TQ.forEach(function (y, k) { if (y <= (k < V ? 12 : 0)) g = k + 1; });
    /* l'encart de la rubrique : le premier dès l'ouverture, puis le suivant quand le précédent est passé */
    var E = P[i].e.map(function (e) { return e.el.getBoundingClientRect(); }); E.forEach(function (b, k) { if (k && E[k - 1].bottom <= m + (i === I && k <= J ? 12 : 0)) j = k; });
    /* et si l'on est dans cet encart */
    var lb = !g && !!E[j] && E[j].top <= m && E[j].bottom > m; if (lb !== la) { la = lb; H.classList.toggle('fv-la', la); if (O[I]) O[I].vu = null; }
    /* onglet par onglet : chacun paraît, entier, dès que le bord de la peinture est passé au-dessus de lui */
    var bp = h0 - 36 - Math.max(48, nav) - 30; O.forEach(function (o, n) { var p = P[n], ca = p ? o.t.b - 4 < bp : false; if (ca === o.ca) return; o.ca = ca; [o.v, o.k, p && p.m.x].concat(p ? p.e.map(function (e) { return e.o.x; }) : [], n ? [] : [D.v]).forEach(function (x) { if (x) x.classList.toggle('ca', ca); }); });
    /* sur une peinture, l'onglet est plein : le fondu vers le bord laisserait les noms sur le noir */
    var de = P[P.length - 1], dd = de.e.length ? de.e[de.e.length - 1].el : de.el, pl = !!g || dd.getBoundingClientRect().bottom < h - 8; if (pl !== K.pl) { K.pl = pl; H.classList.toggle('fv-pl', pl); }
    /* puis écrire */
    if (nh !== nav) { nav = nh; H.style.setProperty('--fv-h', Math.max(48, nh) + 'px'); }
    if (i !== I || j !== J || g !== V) { I = i; J = j; V = g; places(); }
    if (!pose) { M.concat(G).forEach(function (o) { o.y = o.b; o.v = 0; }); }
    /* en route par transform, à l'arrivée par top : au repos, un texte ordinaire */
    M.forEach(function (o) { if (o.fixe) return; if (glisse(o, dt) || !pose) { var la = o.y === o.b; o.x.style.top = la ? o.b + 'px' : '0'; o.x.style.transform = la ? 'none' : 'translate(0,' + o.y.toFixed(2) + 'px)'; } });
    O.forEach(function (o, n) { if (!pose) ['t', 'f', 'w', 'u'].forEach(function (k) { o[k].y = o[k].b; o[k].v = 0; }); var z = [glisse(o.t, dt), glisse(o.f, dt), glisse(o.w, dt), glisse(o.u, dt)]; if (z[0] || z[1] || z[2] || z[3] || !pose || o.vu !== o.on) { o.vu = o.on; trace(o); if (P[n]) perche(o, P[n]); D.neuf = true; } });
    if (!pose) { D.u.y = 1; D.u.v = 0; } var gu = glisse(D.u, dt); if (gu || D.neuf) { D.neuf = false; deplie(); }
    var a = glisse(G[0], dt), b = glisse(G[1], dt); if (a || b || !pose) rouge.style.transform = 'translate(0,' + G[0].y.toFixed(2) + 'px) scaleY(' + Math.max(0, G[1].y - G[0].y).toFixed(2) + ')'; pose = true;
  }
  function haut(e) { return (q(':scope > .gp-fe', e) || e).getBoundingClientRect().top; }
  setInterval(lire, 700); lire(); pas(0);
  /* une police arrivée en retard change la longueur des mots : on reprend les mesures, sans rien refaire */
  if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { mes = ''; });
})();
