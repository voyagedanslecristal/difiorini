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
    357991: [.05, .97, .963], '387352G': [.02, .77, .958], '387352D': [.13, .95, .958], '387312G': [.02, .6, .97], '387312D': [.4, 1, .968], '359274a': [.04, .97, .985], 359273: [.02, .94, .985], 'grotteG': [0, .464, .987], 'grotteD': [.02, 1, .987], '12306D': [.02, 1, .95], '12306G': [0, .97, .94], 11131: [.02, 1, .985], 358987: [.03, 1, .982], '12106G': [.06, .97, .965], '12106D': [.04, 1, .98], 'fluteG': [0, .36, .985], 'fluteD': [.5, 1, .985], '395714T': [.03, .98, .985], '395714R': [.02, .98, .975], 'glaceG': [0, .53, .985], 'glaceD': [.47, 1, .985] };
  /* un portique entier : la maquette telle que Cicéri l'a découpée, voûte comprise, en deux moitiés qui se recouvrent (la droite passe devant). On passe dessous.
     po : a (son bord gauche, compté depuis l'axe du passage), m (la demi-ouverture de ce côté), r (de combien cette moitié peut se rapprocher sur un écran étroit),
     x (ce qu'elle couvre vers l'extérieur) : tout en hauteurs de l'image ; z : l'instant où elle doit couvrir tout l'écran. Un téléphone prend l'image légère (…-p) */
  var PETIT = Math.min(window.innerWidth, window.innerHeight) <= 520;
  function porte(f, c, zc, t, po, o) { o = o || {}; o.X = 1; o.zc = zc; o.po = po; o.e = o.e || 0; o.pi = o.pi || PIED[f]; var q = p(f, c, 1, t, o); if (PETIT) q.f += '-p'; return q; }
  /* une pièce proche, à notre échelle, plantée au bord du chemin : z (le moment où l'on arrive à sa hauteur), t (sa hauteur alors, en hauteurs de scène), X (son écart à l'axe, en largeurs) */
  function pres(f, c, z, t, o) { o = o || {}; o.X = o.X || .4; o.zc = z; o.pr = 1; o.e = o.e || 0; o.an = o.an || 0; o.lp = o.lp || 3; var q = p(f, c, o.X, t, o); if (PETIT && o.leg) q.f += '-p'; return q; }   // leg : une image allégée existe pour les téléphones (…-p)
  /* ce qui vole : z (le moment où l'on passe dessous), t (sa hauteur alors, en hauteurs de scène), X (son écart à l'axe), y (son altitude au-dessus de l'horizon), dx (sa route de côté), bat (l'axe du corps d'un papillon : ses ailes se replient) */
  function vol(f, c, z, t, X, y, o) { o = o || {}; o.X = X; o.y = y; o.zc = z; o.vo = 1; o.e = 0; return p(f, c, X, t, o); }
  /* une petite chose posée au bord du chemin (un coquillage, une fleur, une pierre) : même place qu'une pièce proche, avec son ombre de contact */
  function sol(f, c, z, t, X, o) { o = o || {}; o.X = X; o.o = o.o || [.03, .97]; o.lp = o.lp || .34; o.e = o.e || .01; return pres(f, c, z, t, o); }
  function p(f, c, ua, t, o) { o = o || {}; o.f = 'p-' + f; if (o.s == null && ANCRE.indexOf(' ' + f + ' ') >= 0 && !/[?&]anc=0/.test(location.search)) o.s = 1; if (PIED[f]) o.pi = PIED[f]; o.c = c; o.ua = ua; o.t = t; if (o.e == null) o.e = .115; return o; }
  function deux(f, ua, t, o) { o = o || {}; var a = {}, b = {}, n; for (n in o) { a[n] = o[n]; b[n] = o[n]; } return [p(f + 'G', -1, ua, t, a), p(f + 'D', 1, ua, t, b)]; }   // les deux moitiés d'un portique, de part et d'autre
  function plat(l) { return [].concat.apply([], l); }
  window.__DECORS = {
    0: [{ n: 'La grotte', pl: [porte('grotteG', -1, -.3, 1.05, { a: -.766, m: .44, r: .2, x: .74, z: -.3 }), porte('grotteD', 1, -.3, 1.05, { a: .173, m: .5, r: .1, x: .8, z: -.3 })] }],
    '0z': [{ n: 'La caverne', pl: [p('387341G', -1, .27, 1.6, { an: .36, h: .27, zc: -.3, X: 6, g: 34, e: 0, bi: 0, du: .1, lg: .74 }), p('387341D', 1, .27, 1.6, { an: .4, h: .27, zc: -.3, X: 6, g: 34, e: 0, bi: 0, du: .1, lg: .74 })] }],
    1: [{ n: 'Palmiers, olivier et temple', pl: [
      p('387300a', -1, .3, .52, { an: 0, u: 0 }), p(358706, 1, .3, .36, { an: 0, u: .22 }), p('387300b', -1, .3, .52, { an: 0, u: .45 }),
      p(359052, 1, .3, .55, { an: 0, u: .68 }), p(358697, -1, .3, .4, { an: 0, u: .92 })] }],
    2: [{ n: 'La fontaine, l\u2019arbre et l\u2019arche au lierre', pl: [p(359108, -1, .3, .36, { an: 0, u: .08 }), p(387301, 1, .3, .5, { an: 0, r: 1, u: .42 }), p('358941R', -1, .3, .55, { an: 0, r: 1, u: .8, tr: .43, lp: .3 })] }],
    3: [{ n: 'La villa et les pins', pl: [p(357991, 1, .3, .34, { an: 0, u: .05 }), p('387352G', -1, .3, .55, { an: 0, u: .5, tr: .24 }), p('387352D', 1, .3, .52, { an: 0, u: 1, tr: .33 })] }],
    4: [{ n: 'Le rideau', pl: [p('387324G', -1, .36, 1.75, { an: .55, h: .3, zc: 101.2, X: 6, g: 30.5, e: 0, bi: 0 }), p('387324D', 1, .36, 1.75, { an: .55, h: .3, zc: 101.2, X: 6, g: 30.5, e: 0, bi: 0 })] }],
    5: [{ n: 'Le bosquet', pl: [p('387312G', -1, .3, .52, { an: 0, r: 1, u: .1 }), p('387312D', 1, .3, .52, { an: 0, r: 1, u: .85 })] }],
    /* le XIXe siècle : une promenade sous les platanes, le long d'une balustrade à vases, puis un bosquet qui abrite une statue de jardin.
       L'allée est très grande : son haut (bord de feuille) reste au-dessus de l'écran, son côté extérieur en dehors ; on voit les troncs, la balustrade, le vase.
       Le bosquet est une petite maquette entière (découpe de Cicéri à gauche, contour repris à la main à droite) : il se voit tout entier */
    6: [{ n: 'L\u2019allée de platanes et le bosquet à la statue', pl: [p('359274a', -1, .26, .78, { an: 0, k: 1, h: .03, e: .12, u: .15 }), p(359273, 1, .3, .6, { an: 0, e: .07, u: .62 })] }],
    /* l'Art déco : la terrasse de la villa Vizcaya, sur la mer, en Floride (John Singer Sargent, aquarelle, 1917, Met 12306) : l'urne sur son pilier, l'arbre penché, la balustrade, le pot au palmier */
    7: [{ n: 'La terrasse sur la mer', pl: [pres(11131, 1, 150.7, 1.8, { X: .24, leg: 1 }), pres('12306G', -1, 152.7, 1.25, { X: .27 }), pres('12306D', 1, 155.2, 1.05, { X: .27 }),
      sol('coq1', -1, 150.5, .2, .3), sol('coq5', 1, 152.3, .13, .36), sol('coq3', -1, 154, .13, .34), sol('coq2', 1, 153.7, .16, .3), sol('coq4', -1, 155.5, .13, .3),
      vol('aigrette', -1, 151.9, .3, .2, .36, { dx: .02 })] }],
    /* les Trente Glorieuses : Grenade, pour l'Alhambra de 1968. Les cyprès et les fleurs du jardin (Sargent, aquarelle, 1912, Met 12106), une porte mauresque (Cicéri, Met 358987, teintée d'ocre rose) */
    8: [{ n: 'Les jardins de Grenade', pl: [pres('12106G', -1, 159.9, 1.6, { X: .25, leg: 1 }), pres(358987, 1, 161.2, 1.75, { X: .27, leg: 1 }), sol('grenade1', 1, 159.7, .19, .34), sol('grenade2', -1, 161.7, .25, .3), vol('hirondelle', 1, 160.7, .22, .2, .4, { dx: -.03 })] }],
    /* le temps présent : on passe sous le rocher de La Flûte enchantée pour entrer dans la salle des étoiles, deux décors de Karl Friedrich Schinkel pour l'Opéra de Berlin (1815-1816 ; aquatintes coloriées à la main, 1847-1849, Met 395714 et 359883) */
    9: [{ n: 'Le rocher de La Flûte enchantée', pl: [porte('fluteG', -1, 163.7, 1.05, { a: -.787, m: .44, r: .2, x: .62 }), porte('fluteD', 1, 163.7, 1.05, { a: -.111, m: .5, r: .16, x: .62 }), pres('395714R', -1, 165.7, .6, { X: .2, nu: 1, hz: .7 }), pres('395714T', 1, 167.4, 1.5, { X: .23, nu: 1, hz: .7 }),
      vol('lichenee', -1, 166.2, .2, .2, .22, { nu: 1, bat: [.27, .93, .46, .55] }), vol('paon', 1, 164.9, .17, .17, .3, { nu: 1, bat: [.52, .1, .555, .95] }),
      vol('nuee5', 1, 168.9, .42, .34, .5, { nu: 1, ba: .25 }), vol('nuee4', -1, 169.9, .3, .36, .42, { nu: 1, ba: .25 }), sol('nassa', -1, 171.7, .15, .15, { nu: 1, hz: .5 }),
      porte('glaceG', -1, 171.55, 1.05, { a: -1.0411, m: .41, r: .26, o: .3, x: 1, z: 171.2 }, { nu: 1, hz: .75 }), porte('glaceD', 1, 171.55, 1.05, { a: -.1526, m: .4, r: .26, o: .3, x: 1, z: 171.2 }, { nu: 1, hz: .75 })] }]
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
    { f: 'f-437314', a: 2.5267, vh: .9085, w: 1.2, cx: -.09, fl: 0, ft: .3, fb: .04, v: .18, vb: .45, ciel: [214, 216, 211], brume: [232, 229, 220], sol: [[222, 214, 198], [200, 187, 162]] },    // le XIXe siècle : le ciel et les toits de Paris au-dessus des Tuileries (Pissarro, 437314)
    { f: 'f-12239', a: 1.7279, vh: .7223, w: 1.14, cx: 0, fl: 0, ft: 0, fb: .06, v: .05, vb: .4, ciel: [186, 192, 200], brume: [238, 230, 212], sol: [[232, 222, 200], [212, 196, 164]] },      // l'Art déco : le soir sur la mer (John Singer Sargent, aquarelle, 1905-1906, Met 12239)
    { f: 'f-10508', a: 1.6484, vh: .8, vm: .62, hc: .1, w: 1.04, cx: 0, fl: 0, ft: 0, fb: .06, v: .2, vb: .5, ciel: [190, 204, 214], brume: [240, 231, 212], sol: [[232, 220, 194], [212, 192, 156]] },      // les Trente Glorieuses : la colline de l'Alhambra, à Grenade (Samuel Colman, huile, 1865, Met 10508)
    { f: 'f-359883', a: 2.3115, vh: .98, vm: .9, w: 1.05, cx: 0, fl: 0, ft: 0, fb: .035, v: 0, vb: .3, nuit: 1, ciel: [34, 48, 78], brume: [176, 142, 118], sol: [[214, 196, 172], [186, 168, 144]] }       // le temps présent : la salle des étoiles, au palais de la Reine de la Nuit (Karl Friedrich Schinkel, décor de La Flûte enchantée, Met 359883), élargie étoile par étoile
  ];
  /* Les trois dernières époques : décors à l'essai, pas encore choisis. Rien n'entre en scène sans ?fx= dans l'adresse de la frise,
     une lettre par époque : ?fx=7a,8b,9a. (?ad=1, le premier essai, vaut 7a.)
     p : ce qui change sur un téléphone tenu en hauteur, où le ciel libre sous les textes est bien plus bas ; bd : la toile tient au bord droit de l'écran. */
  var ESS = {
    // l'Art déco : la place de la Concorde dans la brume, la rue Royale dans l'axe (Frank Edwin Scott, mort en 1929, toile non datée, Smithsonian American Art Museum 1952.13.124)
    '7a': { fond: { f: 'f-s1952-13-124', a: 2.0072, vh: .8641, w: 1.0521, cx: 0, fl: 0, ft: .5, fb: .07, v: .08, vb: .45, ciel: [224, 224, 214], brume: [236, 232, 221], sol: [[226, 216, 198], [204, 189, 164]] } },
    // la Seine au pont de la Concorde, l'obélisque au loin (Frank Edwin Scott, Smithsonian American Art Museum 1952.13.142) : les arbres du quai à gauche, le pont à droite
    '7b': { fond: { f: 'f-s1952-13-142', a: 1.6071, vh: .6214, vm: .48, hc: .22, w: 1.05, cx: 0, fl: 0, ft: .34, fb: .2, v: .06, vb: .3, ciel: [224, 224, 214], brume: [236, 232, 221], sol: [[222, 214, 198], [200, 188, 166]] , p: { w: .6, fb: .16 } } },
    // New York vers 1922 : trois gratte-ciel dessinés par Hugh Ferriss (1889-1962), entiers. À gauche, les masses à gradins (troisième étude pour la loi de zonage de 1916, Cooper Hewitt 1969-137-3) ;
    // à droite, la tour de la Convocation à Madison Square (1921, Cooper Hewitt 1964-5-13) devant la quatrième étude (1969-137-4). Smithsonian, domaine public (CC0).
    // hs : la toile se règle sur la hauteur du ciel ; mo : ses deux moitiés tiennent chacune à leur bord de l'écran, le milieu reste libre
    '7c': { fond: { f: 'f-newyork', a: 2, vh: .9297, hs: 1, mo: 1, pa: [[.035, .305, .9521], [.541, .975, .9521]], w: 1, cx: 0, fl: 0, ft: 0, fb: .12, v: .03, vb: .3, ciel: [222, 222, 212], brume: [236, 232, 221], sol: [[224, 216, 200], [202, 190, 168]] } },
    // la même ville, et l'on passe au pied de la tour de la Convocation : sa place, ses arbres nus, la foule
    '7f': { fond: { f: 'f-newyork2', a: 2, vh: .9297, hs: 1, mo: 1, pa: [[.035, .305, .9521], [.688, .957, .9385]], w: 1, cx: 0, fl: 0, ft: 0, fb: .12, v: .03, vb: .3, ciel: [222, 222, 212], brume: [236, 232, 221], sol: [[224, 216, 200], [202, 190, 168]] },
      n: 'New York', pl: [p('convocation', 1, .3, .92, { an: 0, e: .004, u: .5 })] },
    // le paquebot et la ville : la frise entière de Griffith Baily Coale (étude de décor mural « Shipping », 1929, Smithsonian American Art Museum 1964.21.5), ses deux colonnes sur les côtés
    '7d': { fond: { f: 'f-s1964-21-5', a: 2.9848, vh: .9124, w: 1.12, cx: 0, fl: 0, ft: .14, fb: .04, v: .08, vb: .4, ciel: [207, 202, 179], brume: [234, 229, 212], sol: [[226, 218, 198], [202, 190, 164]] , p: { w: .62, fb: .02 } } },
    // l'Inde des maharajas : le palais de Ramnagar sur le Gange (Thomas Daniell, aquatinte des Oriental Scenery, 1795-1803, Cooper Hewitt 1953-78-45)
    '7e': { fond: { f: 'f-c1953-78-45', a: 1.9649, vh: .8962, w: 1.2, cx: 0, fl: 0, ft: .3, fb: .07, v: .06, vb: .45, ciel: [222, 226, 216], brume: [236, 232, 221], sol: [[228, 218, 198], [206, 190, 162]] , p: { w: .85, cx: -.35, fb: .05 } } }
    ,
    // les Trente Glorieuses. La Lune, 1971 : la plaine de Hadley et le module lunaire Falcon (Apollo 15, photographie NASA AS15-82-11057), le ciel noir retiré le long de la crête
    '8a': { fond: { f: 'f-lune', a: 2.7756, vh: .7923, w: 1, cx: 0, fl: 0, ft: 0, fb: .09, v: .03, vb: .3, ciel: [226, 226, 221], brume: [236, 233, 224], sol: [[214, 212, 206], [192, 190, 184]] , p: { w: .62, cx: .07, fb: .05 } } }
    ,
    // lever de Terre, 24 décembre 1968 (Apollo 8, photographie NASA AS08-14-2383) : l'horizon lunaire redressé fait l'horizon de la scène, la Terre est dans son ciel, sur le côté
    '8c': { fond: { f: 'f-terre', a: 2.4506, vh: .7148, w: 1, cx: 0, fl: 0, ft: 0, fb: .1, v: .03, vb: .3, ciel: [226, 226, 221], brume: [236, 233, 224], sol: [[206, 204, 198], [190, 188, 182]] , p: { w: .7, cx: -.15 } } }
    ,
    // cap Kennedy, 16 juillet 1969 : le départ d'Apollo 11 (photographie NASA S69-39526), à droite de l'axe, le ciel de la photo retiré.
    // Le panache de gauche, que la photo coupait, n'y est plus ; la photo s'arrête à la ligne de la rive et son pied se perd dans la brume
    '8b': { fond: { f: 'f-cap', a: 1.3653, vh: .9534, w: .39, cx: .26, bd: 1, fl: 0, ft: 0, fb: .018, v: .04, vb: .3, ciel: [224, 224, 216], brume: [236, 232, 221], sol: [[218, 210, 194], [198, 186, 164]] , p: { w: .155, fb: .006 } } }
    ,
    // le temps présent. Mars, septembre 2015 : les buttes du mont Sharp vues par le rover Curiosity (image NASA/JPL-Caltech/MSSS PIA19912), le ciel retiré le long de la crête
    '9c': { fond: { f: 'f-mars', nuit: 1, a: 2.5751, vh: .8537, vm: .8, w: 1, cx: 0, fl: 0, ft: 0, fb: .07, v: .1, vb: .45, ciel: [226, 224, 216], brume: [236, 231, 219], sol: [[208, 192, 172], [192, 174, 152]] , p: { w: .5, fb: .03 } } }
    ,
    // les « falaises cosmiques » de la nébuleuse de la Carène, le bord d'une région où naissent des étoiles, vues le 12 juillet 2022 par le télescope Webb
    // (image NASA, ESA, CSA, STScI ; NASA Image and Video Library, carina_nebula, droits : « Public »). La seule scène de nuit de la frise : nuit passe les textes à l'encre claire
    '9d': { fond: { f: 'f-etoiles', a: 1.7268, vh: .62, vm: .5, w: 1.02, cx: 0, fl: 0, ft: .02, fb: .07, v: 0, vb: .3, nuit: 1, ciel: [30, 38, 60], brume: [222, 198, 166], sol: [[212, 186, 154], [176, 146, 114]] } }
    ,
    // le Louvre, la cour Napoléon (Édouard Baldus, « Ensemble du nouveau Louvre », années 1850-1860, Metropolitan Museum 262474) : les ailes sur les côtés, le pavillon du fond dans l'axe
    '9b': { fond: { f: 'f-louvre', a: 1.8192, vh: .78, vm: .57, hc: .27, w: 1, cx: 0, fl: 0, ft: 0, fb: .08, v: .34, vb: .45, ciel: [226, 224, 216], brume: [236, 232, 221], sol: [[226, 216, 198], [204, 189, 164]] , p: { w: .5, fb: .065 } } }
    ,
    // une salle de gemmes et de joyaux (Jules-Ferdinand Jacquemart, eau-forte, vers 1860, Metropolitan Museum 828525) : le trait seul, les murs sur les côtés, les fenêtres à gauche.
    // Le musée l'intitule « Room in the Louvre Containing Gems and Jewels » ; le lieu reste à confirmer (le décor ressemble au salon Louis XV du Cabinet des médailles)
    '9a': { fond: { f: 'f-gemmes', a: 1.6719, vh: .6378, w: 1, cx: 0, fl: 0, ft: 0, fb: .12, v: .02, vb: .2, ciel: [228, 226, 218], brume: [236, 232, 221], sol: [[226, 218, 202], [206, 194, 172]] , p: { w: .55 } } }
    ,
    // la colonne Vendôme (Édouard Baldus, années 1860, Metropolitan Museum 268864), seule, détourée, à droite de l'axe, le pied dans la brume
    '8d': { fond: { f: 'f-vendome', a: .2403, vh: .9771, pa: [[.108, .888, .9622]], w: .068, cx: .27, fl: 0, ft: 0, fb: .05, v: .05, vb: .5, ciel: [226, 224, 216], brume: [236, 232, 221], sol: [[226, 216, 198], [204, 189, 164]] , p: { w: .027, cx: .3 } } }
  };
  var fx = (/[?&]fx=([0-9a-z,]+)/.exec(location.search) || [])[1] || (/[?&]ad=1/.test(location.search) ? '7a' : '');
  if (fx) fx.split(',').forEach(function (k) {
    var e = ESS[k], n = +k.charAt(0); if (!e) return;
    if (e.fond) window.__FONDS[n] = e.fond;
    if (e.pl) window.__DECORS[n] = [{ n: e.n || '', pl: e.pl }];
  });
})();
