/* Les décors de chaque époque. Préhistoire, Antiquité, Moyen Âge, Renaissance : un décor composé avec les pièces retenues par
   Laura-Rachel le 21 décembre ; Grand Siècle et Lumières : cinq au choix, a à e (?dc=…). Pièces d'Eugène Cicéri (Met, domaine public),
   le numéro est celui de l'objet au musée. Une pièce : [fichier, x, largeur, bas, retournée, taille d'apparition] (voir decors.js).
   22 décembre : chaque pièce ne passe qu'une fois (aucun doublon, aucune copie en miroir) ; un bord droit de feuille ne se voit
   jamais (découpé aux ciseaux, ou la pièce n'apparaît qu'une fois ce bord sorti de l'écran) ; aucun terrain seul au milieu. */
(function () {
  function P(f, r, w, b) { return ['p-' + f, 0, w || 1.95, b || .93, r ? 1 : 0, 0, 0]; }      // un portique d'arbres, qu'on voit venir de loin
  function G(f, r, w, b) { return ['p-' + f, 0, w || 2.4, b || .95, r ? 1 : 0, -1, 0]; }      // une voûte, un rideau : sort de l'air quand les bords de sa feuille ont quitté l'écran
  function F(f, r, w, b) { w = w || 2.3; return ['p-' + f, 0, w, b || .95, r ? 1 : 0, 1.8 / w, 0, 1.65, 1]; }  // un rideau d'arbres : sort de l'air quand il déborde l'écran, puis descend dans les dessous
  function E(f, x, w, b, r) { return ['p-' + f, x, w, b || .9, r ? 1 : 0]; }                  // une pièce posée (châssis de côté, fabrique)
  function T(f, x, w, b, r) { return ['p-' + f, x, w, b || .9, r ? 1 : 0]; }                  // un terrain (balustrade, bassin)
  function V(f, x, w, b, a) { return ['p-' + f, x, w, b || .95, 0, a]; }                      // une galerie haute : n'apparaît qu'une fois le haut de sa feuille sorti de l'écran
  function H(f, x) { return ['p-' + f, x, .6, 1, 0, 0, 0, 0, 0, 0, 'h']; }                   // 22 décembre : une coulisse haute (moitié de rideau, d'arche) : le haut de sa feuille reste au-dessus de l'écran
  function C(f, w) { return [E(f + 'G', -.6, w || .6, .95), E(f + 'D', .6, w || .6, .95)]; }   // les deux moitiés d'un portique, en coulisses à gauche et à droite
  function D(c, h) { c[9] = h; return c; }                                                    // un demi-portique : 'g' la moitié gauche, 'd' la droite
  var LAM = [['p-387289', 0, 1.9, .4, 0, 0, 0], E(358943, -.72, .5, .95), E(358943, .72, .5, .95, 1)];
  window.__DECORS = {
    0: [   // la Préhistoire : la caverne, puis le grand pilier de la grotte et sa voûte rompue ; rien de bâti, aucune pierre seule
      { n: 'La caverne', pl: [C(387341)] }
    ],
    1: [   // l'Antiquité : les palmiers, le temple, la pirogue (la bande de mer, terrain seul au milieu, est retirée)
      { n: 'Palmiers, temple et pirogue', pl: [[E(358706, -.6, .62, .9, 1)], [E('387300a', -.72, .55, .93), E('387300b', .66, .62, .93)], [E(359052, .66, .62, .93)],
        [E(358697, -.5, .6, .92)], [E('387314a', -.5, .66, .93), E('387314b', .66, .6, .93)]] }
    ],
    2: [   // le Moyen Âge : la fontaine gothique, le grand arbre, l'arche au lierre, la galerie peinte
      { n: 'L\u2019arche au lierre', pl: [[E(359108, -.46, .42)], [E(387301, .4, .62, .93)], [H('358941G', -.6), H('358941D', .6)]] }
    ],
    3: [   // la Renaissance : la villa, les pins, les fleurs, le treillage
      { n: 'Villa, pins et treillage', pl: [[E(357991, -.34, .62)], C(387352), [E(387356, .5, .36)], C(359276)] }
    ],
    4: [
      { n: 'Le rideau', pl: [[H('387324G', -.6), H('387324D', .6)], [E(359278, .5, .6)]] },
      { n: 'Le lambrequin', pl: [[T(359294, 0, 1.2)], LAM, [E(359091, .3, .42)], LAM] },
      { n: 'Le dais', pl: [[T(359294, 0, 1.2)], [['p-358954', 0, 2.4, .42, 0, -1, 1]], [E(359091, -.3, .42)], [G(387324)]] },
      { n: 'La terrasse', pl: [[T(359280, 0, 1.4)], [P(387312)], [E(359278, 0, .6)], [P(387312, 1)]] },
      { n: 'Le bassin', pl: [[E(359278, 0, .7)], [['p-387289', 0, 1.9, .4, 0, 0, 0]], [T(359294, 0, 1.2)], [['p-387289', 0, 1.9, .4, 1, 0, 0]]] }
    ],
    5: [
      { n: 'Le bosquet', pl: [C(387312), C(387288)] },
      { n: 'La rocaille', pl: [[E(359091, -.28, .42)], [['p-387288', 0, 1.95, .95, 0, 0, 0]], [E(359278, .5, .6)], [['p-387288', 0, 1.95, .95, 1, 0, 0]]] },
      { n: 'La treille', pl: [[E(359278, 0, .6)], [['p-387320', 0, 2.4, .62, 0, -1, 1]], [T(359294, 0, 1.2)], [['p-387320', 0, 2.4, .62, 1, -1, 1]]] },
      { n: 'Le naufrage', pl: [[E(359049, .1, 1.0)], [P(387314)], [E(387356, -.3, .42)], [P(387314, 1)]] },
      { n: 'Le parc', pl: [[E(359091, -.3, .42)], [E(387301, .22, 1.6, .93)], [T(359294, 0, 1.2)], [E(387301, -.22, 1.6, .93, 1)]] }
    ]
  };
})();
