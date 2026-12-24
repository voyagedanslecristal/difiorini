/* Le paysage de chaque époque : sa toile de fond, son sol, ses pièces plantées de chaque côté (voir decors.js).
   Toiles de fond et pièces : aquarelles et maquettes découpées d'Eugène Cicéri, peintre décorateur de l'Opéra de Paris (1813-1890) ;
   le château de Versailles vu des jardins, par Louis Nicolas de Lespinasse (1779) ; le château en ruine du Moyen Âge, par John Sell Cotman
   (aquarelle, 1823-1842) ; le ciel et les toits de Paris au-dessus du jardin des Tuileries, par Camille Pissarro (huile, 1899).
   Metropolitan Museum of Art, domaine public ; la place de la Concorde dans la brume, par Frank Edwin Scott (huile, vers 1920),
   Smithsonian American Art Museum, domaine public (CC0) ;
   le numéro est celui de l'objet au musée. Les pièces sont celles que Laura-Rachel a retenues le 21 décembre.
   Règles du 22 décembre : chaque pièce ne passe qu'une fois (aucun doublon, aucun miroir d'une même pièce) ; un bord coupé de feuille
   ne se voit jamais ; les pièces restent sur les côtés, le milieu est libre ; tout appartient à son époque. */
(function () {
  /* Une pièce plantée : f (fichier), c (côté : -1 à gauche, 1 à droite) et son « portrait » : quand son ancre est à ua (part de la largeur) de l'axe,
     elle a la hauteur t (part de la hauteur de scène). an : place de l'ancre dans sa largeur depuis son bord intérieur ; e : part enfoncée sous le sol ;
     k : côté extérieur coupé (jamais à l'écran) ; tr : place du pied (tronc, pilier) dans la largeur, depuis le bord intérieur, quand la pièce surplombe : une fois ce pied sorti de l'écran, elle s'en va ;
     lp : sa largeur au portrait sur un téléphone, en largeurs d'écran ; h : part haute de l'image gardée au-dessus de l'écran (voûte, haut coupé) ; u : place dans l'époque (0 à 1) ; r : retournée */
  /* les pièces qui ont leur ancrage au sol (images s-…, fabriquées par outils/sol.py) : l'ombre de contact et la terre qui tiennent leur pied dans le paysage */
  var ANCRE = ' 387300a 358706 387300b 359052 358697 359108 387301 358941R 357991 387352G 387352D 387312G 387312D 359274a 359273 ';
  /* où leur pied touche le sol : du bord gauche au bord droit (parts de la largeur de l'image) et à quelle hauteur ; le sol peint y porte leur ombre */
  var PIED = { '387300a': [.02, .98, .985], 358706: [0, .46, .965], '387300b': [.05, .98, .962], 359052: [.03, .97, .975], 358697: [.02, .97, .98], 359108: [.02, .98, .965], 387301: [.76, 1, .972], '358941R': [.43, 1, .985],
    357991: [.05, .97, .963], '387352G': [.02, .77, .958], '387352D': [.13, .95, .958], '387312G': [.02, .6, .97], '387312D': [.4, 1, .968], '359274a': [.04, .97, .985], 359273: [.02, .94, .985], 'grotteG': [0, .464, .987], 'grotteD': [.02, 1, .987] };
  /* un portique entier : la maquette telle que Cicéri l'a découpée, voûte comprise, en deux moitiés qui se recouvrent (la droite passe devant). On passe dessous.
     po : a (son bord gauche, compté depuis l'axe du passage), m (la demi-ouverture de ce côté), r (de combien cette moitié peut se rapprocher sur un écran étroit),
     x (ce qu'elle couvre vers l'extérieur) : tout en hauteurs de l'image ; z : l'instant où elle doit couvrir tout l'écran. Un téléphone prend l'image légère (…-p) */
  var PETIT = Math.min(window.innerWidth, window.innerHeight) <= 520;
  function porte(f, c, zc, t, po, o) { o = o || {}; o.X = 1; o.zc = zc; o.po = po; o.e = o.e || 0; o.pi = o.pi || PIED[f]; var q = p(f, c, 1, t, o); if (PETIT) q.f += '-p'; return q; }
  function p(f, c, ua, t, o) { o = o || {}; o.f = 'p-' + f; if (o.s == null && ANCRE.indexOf(' ' + f + ' ') >= 0 && !/[?&]anc=0/.test(location.search)) o.s = 1; if (PIED[f]) o.pi = PIED[f]; o.c = c; o.ua = ua; o.t = t; if (o.e == null) o.e = .115; return o; }
  function deux(f, ua, t, o) { o = o || {}; var a = {}, b = {}, n; for (n in o) { a[n] = o[n]; b[n] = o[n]; } return [p(f + 'G', -1, ua, t, a), p(f + 'D', 1, ua, t, b)]; }   // les deux moitiés d'un portique, de part et d'autre
  function plat(l) { return [].concat.apply([], l); }
  window.__DECORS = {
    0: [{ n: 'La grotte', pl: [porte('grotteG', -1, -.3, 1.05, { a: -.766, m: .44, r: .2, x: .74, z: -.3 }), porte('grotteD', 1, -.3, 1.05, { a: .173, m: .5, r: .1, x: .8, z: -.3 })] }],
    1: [{ n: 'Palmiers, olivier et temple', pl: [
      p('387300a', -1, .3, .52, { an: 0, u: 0 }), p(358706, 1, .3, .36, { an: 0, u: .22 }), p('387300b', -1, .3, .52, { an: 0, u: .45 }),
      p(359052, 1, .3, .55, { an: 0, u: .68 }), p(358697, -1, .3, .4, { an: 0, u: .92 })] }],
    2: [{ n: 'La fontaine, l\u2019arbre et l\u2019arche au lierre', pl: [p(359108, -1, .3, .36, { an: 0, u: .08 }), p(387301, 1, .3, .5, { an: 0, r: 1, u: .42 }), p('358941R', -1, .3, .55, { an: 0, r: 1, u: .8, tr: .43, lp: .3 })] }],
    3: [{ n: 'La villa et les pins', pl: [p(357991, 1, .3, .34, { an: 0, u: .05 }), p('387352G', -1, .3, .55, { an: 0, u: .5, tr: .24 }), p('387352D', 1, .3, .52, { an: 0, u: 1, tr: .33 })] }],
    4: [{ n: 'Le rideau', pl: [p('387324G', -1, .36, 1.75, { an: .55, h: .3, zr: 1.5, X: 6, g: 30.5, e: 0, bi: 0 }), p('387324D', 1, .36, 1.75, { an: .55, h: .3, zr: 1.5, X: 6, g: 30.5, e: 0, bi: 0 })] }],
    5: [{ n: 'Le bosquet', pl: [p('387312G', -1, .3, .52, { an: 0, r: 1, u: .1 }), p('387312D', 1, .3, .52, { an: 0, r: 1, u: .85 })] }],
    /* le XIXe siècle : une promenade sous les platanes, le long d'une balustrade à vases, puis un bosquet qui abrite une statue de jardin.
       L'allée est très grande : son haut (bord de feuille) reste au-dessus de l'écran, son côté extérieur en dehors ; on voit les troncs, la balustrade, le vase.
       Le bosquet est une petite maquette entière (découpe de Cicéri à gauche, contour repris à la main à droite) : il se voit tout entier */
    6: [{ n: 'L\u2019allée de platanes et le bosquet à la statue', pl: [p('359274a', -1, .26, .78, { an: 0, k: 1, h: .03, e: .12, u: .15 }), p(359273, 1, .3, .6, { an: 0, e: .07, u: .62 })] }]
  };
  /* Les toiles de fond : f (fichier), a (largeur / hauteur), vh (ligne d'horizon, part de la hauteur de la toile), w (largeur à l'écran, en largeurs de scène),
     cx (décalage, idem), fl, ft (fondus des côtés et du haut, parts de la toile, pour une toile plus étroite que la scène), fb (bande de sol lointain sous l'horizon, part de la hauteur de scène),
     v (voile d'air), vb (voile de plus vers le bas), ciel (haut du ciel), brume (l'air de l'horizon), sol (au loin, devant nous) */
  window.__FONDS = [
    { f: 'f-387372', a: 1.8619, vh: .8327, w: .8, cx: 0, fl: .17, ft: .38, fb: .07, v: .1, vb: .55, ciel: [224, 222, 212], brume: [237, 236, 226], sol: [[224, 221, 206], [190, 177, 150]] },   // la Préhistoire : les glaces (Cicéri, 387372)
    { f: 'f-357876', a: 1.5915, vh: .7322, w: 1.1, cx: 0, fl: 0, ft: 0, fb: .1, v: .12, vb: .5, ciel: [214, 218, 216], brume: [237, 235, 224], sol: [[220, 211, 182], [205, 181, 138]] },   // l'Antiquité : la plaine aux palmiers et les monts (Cicéri, 357876)
    { f: 'f-341084', a: 4.4598, vh: .9604, w: 1.04, cx: 0, fl: 0, ft: 0, fb: .03, v: .2, vb: .45, ciel: [208, 213, 211], brume: [234, 233, 223], sol: [[208, 208, 178], [164, 160, 120]] },   // le Moyen Âge : le château sur sa colline (Cotman, 341084), sans son ciel d'orage ; ses collines prolongées sur toute la largeur
    { f: 'f-387327', a: 1.9769, vh: .75, w: 1.1, cx: 0, fl: 0, ft: 0, fb: .05, v: .1, vb: .5, ciel: [234, 228, 218], brume: [242, 238, 227], sol: [[228, 216, 192], [208, 187, 150]] },      // la Renaissance : la côte italienne (Cicéri, 387327)
    { f: 'f-337694', a: 2.2409, vh: .9627, w: 1.1, cx: 0, fl: 0, ft: 0, fb: .02, v: .22, vb: .4, ciel: [206, 214, 208], brume: [234, 230, 218], sol: [[228, 220, 202], [206, 193, 166]] },        // le Grand Siècle : Versailles vu des jardins (Lespinasse, 337694)
    { f: 'f-387326', a: 2.0117, vh: .7405, w: 1.1, cx: 0, fl: 0, ft: 0, fb: .07, v: .06, vb: .5, ciel: [226, 221, 208], brume: [234, 233, 221], sol: [[216, 215, 188], [174, 174, 132]] },   // les Lumières : le lac du parc (Cicéri, 387326)
    { f: 'f-437314', a: 2.5267, vh: .9085, w: 1.2, cx: -.09, fl: 0, ft: .3, fb: .04, v: .18, vb: .45, ciel: [214, 216, 211], brume: [232, 229, 220], sol: [[222, 214, 198], [200, 187, 162]] }     // le XIXe siècle : le ciel et les toits de Paris au-dessus des Tuileries (Pissarro, 437314)
  ];
})();
