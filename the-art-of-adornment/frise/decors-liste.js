/* Le paysage de chaque époque : sa toile de fond, son sol, ses pièces plantées de chaque côté (voir decors.js).
   Toiles de fond et pièces : aquarelles et maquettes découpées d'Eugène Cicéri, peintre décorateur de l'Opéra de Paris (1813-1890) ;
   le château de Versailles vu des jardins, par Louis Nicolas de Lespinasse (1779) ; le château en ruine du Moyen Âge, par John Sell Cotman
   (aquarelle, 1823-1842) ; le ciel et les toits de Paris au-dessus du jardin des Tuileries, par Camille Pissarro (huile, 1899).
   Metropolitan Museum of Art, domaine public ; la place de la Concorde dans la brume, par Frank Edwin Scott (huile, vers 1920),
   Smithsonian American Art Museum, domaine public (CC0) ;
   le numéro est celui de l'objet au musée. Les pièces sont celles que Laura-Rachel a retenues le 21 décembre.
   Au bord de l'eau, trois œuvres du Metropolitan Museum of Art, domaine public : les pierres d'un paysage de rivière d'Eduard Peithner von Lichtenfels (382507),
   la pierre aux lichens d'un dessinateur anglais du début du XIXe siècle (343295), la touffe de papyrus du palais d'Amenhotep III,
   relevée par William J. Palmer-Jones (557750).
   Règles du 22 décembre : chaque pièce ne passe qu'une fois (aucun doublon, aucun miroir d'une même pièce) ; un bord coupé de feuille
   ne se voit jamais ; les pièces restent sur les côtés, le milieu est libre ; tout appartient à son époque. */
(function () {
  /* Une pièce plantée : f (fichier), c (côté : -1 à gauche, 1 à droite) et son « portrait » : quand son ancre est à ua (part de la largeur) de l'axe,
     elle a la hauteur t (part de la hauteur de scène). an : place de l'ancre dans sa largeur depuis son bord intérieur ; e : part enfoncée sous le sol ;
     k : côté extérieur coupé (jamais à l'écran) ; tr : place du pied (tronc, pilier) dans la largeur, depuis le bord intérieur, quand la pièce surplombe : une fois ce pied sorti de l'écran, elle s'en va ;
     lp : sa largeur au portrait sur un téléphone, en largeurs d'écran ; h : part haute de l'image gardée au-dessus de l'écran (voûte, haut coupé) ; u : place dans l'époque (0 à 1) ; r : retournée */
  /* les pièces qui ont leur ancrage au sol (images s-…, fabriquées par outils/sol.py) : l'ombre de contact et la terre qui tiennent leur pied dans le paysage */
  var ANCRE = ' 359108 ';
  /* où leur pied touche le sol : du bord gauche au bord droit (parts de la largeur de l'image) et à quelle hauteur ; le sol peint y porte leur ombre */
  var PIED = { bison: [.04, .97, .975], oieA: [.36, .72, .985], oieB: [.16, .75, .985], licorne: [.16, .82, .985], levrier: [.3, .77, .97], vasque: [.24, .78, .985], '387300a': [0, 1, .981], 358706: [0, 1, .952], '387300b': [.01, 1, .971], 359052: [0, 1, .968], 358697: [0, 1, .963], 359108: [.02, .98, .965], 387301: [.67, 1, .971], '358941R': [.43, 1, .984],
    357991: [0, .98, .898], '387352G': [.18, 1, .974], '387352D': [.05, .86, .98], '387312G': [0, .59, .971], '387312D': [.37, 1, .971], '359274a': [.15, 1, .976], 359273: [0, 1, .987], 'grotteG': [0, .464, .987], 'grotteD': [.02, 1, .987], '12306D': [.05, .99, .939], '12306G': [0, .67, .94], 11131: [0, 1, .981], 358987: [.03, 1, .982], '12106G': [.06, .97, .965], '12106D': [.04, 1, .98], 'fluteG': [0, .36, .985], 'fluteD': [.5, 1, .985], '395714T': [.03, .98, .985], '395714R': [.02, .98, .975], 'glaceG': [0, .53, .985], 'glaceD': [.47, 1, .985] };
  /* un portique entier : la maquette telle que Cicéri l'a découpée, voûte comprise, en deux moitiés qui se recouvrent (la droite passe devant). On passe dessous.
     po : a (son bord gauche, compté depuis l'axe du passage), m (la demi-ouverture de ce côté), r (de combien cette moitié peut se rapprocher sur un écran étroit),
     x (ce qu'elle couvre vers l'extérieur) : tout en hauteurs de l'image ; z : l'instant où elle doit couvrir tout l'écran. Un téléphone prend l'image légère (…-p) */
  var PETIT = Math.min(window.innerWidth, window.innerHeight) <= 520;
  function porte(f, c, zc, t, po, o) { o = o || {}; o.X = 1; o.zc = zc; o.po = po; o.e = o.e || 0; o.pi = o.pi || PIED[f]; var q = p(f, c, 1, t, o); if (PETIT) q.f += '-p'; return q; }
  function p(f, c, ua, t, o) { o = o || {}; o.f = 'p-' + f; if (o.s == null && ANCRE.indexOf(' ' + f + ' ') >= 0 && !/[?&]anc=0/.test(location.search)) o.s = 1; if (PIED[f]) o.pi = PIED[f]; o.c = c; o.ua = ua; o.t = t; if (o.e == null) o.e = .115; return o; }
  /* ce qui vole au loin : le même chemin, lent et par le côté, qu'une pièce plantée ; zr : l'instant de son portrait, compté depuis le titre de l'époque, t : sa hauteur alors, y : son altitude au-dessus de l'horizon */
  function air(f, c, zr, t, y, o) { o = o || {}; o.zr = zr; o.y = y; o.e = 0; o.an = o.an == null ? .5 : o.an; o.lp = o.lp || .4; return p(f, c, .3, t, o); }
  /* ce qui borde le chemin et l'eau, à notre échelle : pierres, plantes de rive. zr : l'instant de son portrait, compté depuis le titre de l'époque ; t : sa hauteur alors ; X : son écart à l'axe, en largeurs de scène */
  function rive(f, c, zr, t, X, o) { o = o || {}; o.zr = zr; o.X = X; o.an = 0; o.e = o.e == null ? .02 : o.e; o.pr = 1; o.sa = o.sa || .05; o.hz = .5; o.lp = o.lp || .34; return p(f, c, .3, t, o); }
  function plat(l) { return [].concat.apply([], l); }
  window.__DECORS = {
    0: [{ n: 'La grotte', pl: [porte('grotteG', -1, -.3, 1.05, { a: -.766, m: .44, r: .2, x: .74, z: -.3 }), porte('grotteD', 1, -.3, 1.05, { a: .173, m: .5, r: .1, x: .8, z: -.3 }), p('bison', 1, .3, .17, { an: 0, r: 1, e: .03, zr: 2.6 }), rive('lichens', 1, 1.5, .1, .64)] }],
    1: [{ n: 'Palmiers, olivier et temple', pl: [
      p('387300a', -1, .297, .502, { an: 0, u: 0 }), p(358706, 1, .3, .366, { an: 0, u: .22 }), p('387300b', -1, .26, .52, { an: 0, u: .45 }),
      p(359052, 1, .3, .561, { an: 0, u: .68 }), p(358697, -1, .289, .421, { an: 0, u: .92 }),
      p('oieA', 1, .3, .066, { an: 0, e: .03, zr: 4.9 }), p('oieB', 1, .3, .085, { an: 0, e: .03, zr: 3.3 }), rive('papyrus', 1, 9.2, .2, .66), rive('pierresA', 1, 1.2, .085, .6), rive('pierresD', 1, 26.4, .062, .62), air('faucon', 1, 16.9, .17, .26)] }],
    2: [{ n: 'La licorne, l\u2019arbre et l\u2019arche au lierre', pl: [p('licorne', -1, .3, .35, { an: 0, r: 1, e: .02, zr: 6.4, hz: .42 }), p(387301, 1, .284, .506, { an: 0, r: 1, u: .42 }), p('358941R', -1, .3, .55, { an: 0, r: 1, u: .8, tr: .43, lp: .3 }), rive('pierresB', -1, 10.2, .115, .62)] }],
    3: [{ n: 'La villa et les pins', pl: [p(357991, 1, .3, .367, { an: 0, u: .05 }), p('387352G', -1, .287, .553, { an: 0, u: .5, tr: .267 }), p('387352D', 1, .3, .562, { an: 0, u: 1, tr: .3 }), p('levrier', -1, .3, .14, { an: 0, r: 1, e: .02, zr: 7.8, hz: .5 }), rive('pierresC', 1, 6.2, .075, .62)] }],
    4: [{ n: 'Le rideau', pl: [p('rideauG', -1, .36, 2.117, { an: .55, h: .248, zr: 1.5, X: 6, g: 47, e: 0, bi: 0 }), p('rideauD', 1, .36, 2.117, { an: .55, h: .248, zr: 1.5, X: 6, g: 47, e: 0, bi: 0, du: -.05 }), p('vasque', 1, .3, .36, { an: 0, e: .012, zr: 7.9 })] }],
    5: [{ n: 'Le bosquet', pl: [p('387312G', -1, .275, .537, { an: 0, r: 1, u: .1 }), p('387312D', 1, .265, .537, { an: 0, r: 1, u: .85 }), air('ballon', -1, 4.6, .3, .2)] }],
    /* le XIXe siècle : une promenade sous les platanes, le long d'une balustrade à vases, puis un bosquet qui abrite une statue de jardin.
       L'allée se voit tout entière : quatre arbres, leur balustrade, leurs ombres au sol (contour repris à la main sur la photographie du musée le 25 décembre).
       Le bosquet est une petite maquette entière (découpe de Cicéri à gauche, contour repris à la main à droite) : il se voit tout entier */
    6: [{ n: 'L\u2019allée de platanes et le bosquet à la statue', pl: [p('359274a', -1, .239, .66, { an: 0, e: .07, u: .125 }), p(359273, 1, .3, .606, { an: 0, e: .016, u: .62 }), air('hiro', -1, 15.6, .12, .3), air('hirondelle', -1, 17.2, .1, .24)] }],
    /* l'Art déco : les rivages de Floride et des Bahamas : le palmier dans le vent (Winslow Homer, aquarelle, 1898, Met 11131), puis l'urne de la terrasse de la villa Vizcaya (John Singer Sargent, aquarelle, 1917, Met 12306) ; une aigrette passe au-dessus de l'eau (Félix Bracquemond, décor d'assiette, Met 384918) */
    7: [{ n: 'La terrasse sur la mer', pl: [p(11131, -1, .261, .628, { an: 0, e: .015, zr: 3.4 }), p('12306D', 1, .3, .624, { an: 0, e: .06, zr: 7.4 }), air('aigrette', 1, .8, .15, .3)] }],
    /* les Trente Glorieuses : Grenade, pour l'Alhambra de 1968, et une porte mauresque (Cicéri, Met 358987, teintée d'ocre rose) */
    8: [{ n: 'La porte de Grenade', pl: [p(358987, 1, .3, .62, { an: 0, e: .03, zr: 2.6 })] }],
    /* le temps présent : la voûte étoilée, et rien d'autre */
    9: [{ n: 'La vo\u00fbte \u00e9toil\u00e9e', pl: [] }]
  };
  /* L'eau de chaque époque, dans le sol (voir decors.js) : le chemin la longe, d'un âge à l'autre */
  window.__EAUX = [
    { k: 0, kk: 1, c: 1, de: .4, a: 50.03, b: .62, m: .1, h: .03, ph: 9.927, col: [140, 160, 168], col2: [112, 142, 146] },      // de la Préhistoire à l'Antiquité, une seule eau : la fonte des glaces, où le bison vient boire, devient le Nil
    { k: 2, c: -1, de: 1.2, a: 22.4, b: .64, m: .1, h: .03, col: [112, 134, 124] },     // le Moyen Âge : l’étang de la licorne ; l’arche au lierre se dresse sur l’autre rive
    { k: 3, c: 1, de: .2, a: 11.4, b: .64, m: .09, h: .028, col: [118, 146, 152] },     // la Renaissance : la rivière au pied de la villa
    { k: 4, c: 1, de: 3.6, a: 11.2, b: .82, x: 2.35, t: 1, h: .03, col: [122, 142, 136] },   // le Grand Siècle : un bassin de Versailles
    { k: 5, c: 1, de: .2, a: 10, b: .62, m: .1, h: .028, col: [116, 140, 130] },        // les Lumières : le lac du parc
    { k: 6, c: 1, de: 9.4, a: 20.4, b: .82, x: 2.35, t: 1, h: .03, col: [132, 146, 144] },    // le XIXe siècle : un bassin des Tuileries
    { k: 7, c: -1, de: -.4, a: 9.2, b: .66, m: .12, h: .012, col: [112, 134, 150] },    // l'Art déco : le bord de mer
    { k: 8, c: 1, de: .4, a: 4.8, b: .72, x: 2.35, t: 1, m: 3.6, h: .03, col: [108, 140, 136] },     // les Trente Glorieuses : le long bassin de l'Alhambra
    { k: 9, c: 1, de: 4.2, a: 60, b: .66, m: -.06, h: .012, col: [26, 38, 66] }, { k: 9, c: -1, de: 5.3, a: 60, b: .74, m: -.06, h: .012, col: [26, 38, 66] }   // le temps présent : une eau calme, sous les étoiles
  ];
  /* Les toiles de fond : f (fichier), a (largeur / hauteur), vh (ligne d'horizon, part de la hauteur de la toile), w (largeur à l'écran, en largeurs de scène),
     cx (décalage, idem), fl, ft (fondus des côtés et du haut, parts de la toile, pour une toile plus étroite que la scène), fb (bande de sol lointain sous l'horizon, part de la hauteur de scène),
     n (le ciel peint derrière elle, voir decors.js), v (voile d'air), vb (voile de plus vers le bas), ciel (haut du ciel), brume (l'air de l'horizon), sol (au loin, devant nous) */
  window.__FONDS = [
    { f: 'f-387372n', n: { f: 'n-436830', a: 2.171, h: .95, q: .85, b: .5 }, a: 2.2, vh: .8327, w: 1.04, cx: 0, fl: 0, ft: 0, fb: .07, v: .1, vb: .55, ciel: [224, 222, 212], brume: [237, 236, 226], sol: [[224, 221, 206], [190, 177, 150]] },   // la Préhistoire : les glaces (Cicéri, 387372)
    { f: 'f-357876n', n: { f: 'n-435962', a: 3.319, h: 1, q: 1, b: .45 }, a: 1.5915, vh: .7322, w: 1.1, cx: 0, fl: 0, ft: 0, fb: .1, v: .12, vb: .5, ciel: [214, 218, 216], brume: [237, 235, 224], sol: [[220, 211, 182], [205, 181, 138]] },   // l'Antiquité : la plaine aux palmiers et les monts (Cicéri, 357876)
    { f: 'f-341084', n: { f: 'n-816789', a: 2.011, h: .95, q: .85, b: .4 }, a: 4.4598, vh: .9604, w: 1.04, cx: 0, fl: 0, ft: 0, fb: .03, v: .2, vb: .45, ciel: [208, 213, 211], brume: [234, 233, 223], sol: [[208, 208, 178], [164, 160, 120]] },   // le Moyen Âge : le château sur sa colline (Cotman, 341084), sans son ciel d'orage ; ses collines prolongées sur toute la largeur
    { f: 'f-387327n', n: { f: 'n-438642', a: 1.267, h: .8, q: .75, b: .5 }, a: 1.9769, vh: .75, w: 1.1, cx: 0, fl: 0, ft: 0, fb: .05, v: .1, vb: .5, ciel: [234, 228, 218], brume: [242, 238, 227], sol: [[228, 216, 192], [208, 187, 150]] },      // la Renaissance : la côte italienne (Cicéri, 387327)
    { f: 'f-337694', a: 2.2409, vh: .9627, w: 1.1, cx: 0, fl: 0, ft: 0, fb: .02, v: .22, vb: .4, ciel: [206, 214, 208], brume: [234, 230, 218], sol: [[228, 220, 202], [206, 193, 166]] },        // le Grand Siècle : Versailles vu des jardins (Lespinasse, 337694)
    { f: 'f-387326n', n: { f: 'n-436595', a: 2.717, h: 1, q: 1, b: .5 }, a: 2.0117, vh: .7405, w: 1.1, cx: 0, fl: 0, ft: 0, fb: .07, v: .06, vb: .5, ciel: [226, 221, 208], brume: [234, 233, 221], sol: [[216, 215, 188], [174, 174, 132]] },   // les Lumières : le lac du parc (Cicéri, 387326)
    { f: 'f-437314', a: 2.5267, vh: .9085, w: 1.2, cx: -.09, fl: 0, ft: .3, fb: .04, v: .18, vb: .45, ciel: [214, 216, 211], brume: [232, 229, 220], sol: [[222, 214, 198], [200, 187, 162]] },    // le XIXe siècle : le ciel et les toits de Paris au-dessus des Tuileries (Pissarro, 437314)
    { f: 'f-12239', a: 1.7279, vh: .7223, w: 1.14, cx: 0, fl: 0, ft: 0, fb: .06, v: .05, vb: .4, ciel: [186, 192, 200], brume: [238, 230, 212], sol: [[232, 222, 200], [212, 196, 164]] },      // l'Art déco : le soir sur la mer (John Singer Sargent, aquarelle, 1905-1906, Met 12239)
    { f: 'f-alhambra', n: { f: 'n-12295', a: 1.517, h: 1, q: .8, b: .5 }, a: 2.879, vh: .7486, vm: .6, hc: .08, w: .519, cx: -.32, fl: 0, ft: 0, fb: .03, v: .2, vb: .36, lu: .42, ciel: [190, 204, 214], brume: [240, 231, 212], sol: [[232, 220, 194], [212, 192, 156]], p: { w: .66, cx: -.195 } },      // les Trente Glorieuses : la colline de l'Alhambra et la ville à ses pieds (Samuel Colman, huile, 1865, Met 10508), découpées sur le ciel
    { f: PETIT ? 'f-voute-m' : 'f-voute', a: 2.6, vh: .985, vm: .56, hc: 0, w: 1.05, cx: 0, fl: 0, ft: 0, fb: .03, v: 0, vb: 0, lu: .92, nuit: 1, ciel: [24, 37, 64], brume: [226, 206, 186], sol: [[214, 198, 176], [178, 164, 146]],
      p: { f: 'f-voute-p', a: 1.664, w: .672, lu: .7, brume: [128, 134, 158], sol: [[126, 128, 146], [160, 150, 142]] } }       // le temps présent : la voûte étoilée de la Reine de la Nuit (Karl Friedrich Schinkel, décor de La Flûte enchantée, Met 359883) : ses étoiles, sur leur dôme retracé, sans les nuées ; le jour se lève à l'horizon
  ];
})();
