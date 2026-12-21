/* Les décors de chaque époque (?decor=6&dc=…). Préhistoire, Antiquité, Moyen Âge, Renaissance : un décor composé avec les pièces
   retenues par Laura-Rachel le 21 décembre. Grand Siècle et Lumières : cinq au choix, a à e. Pièces d'Eugène Cicéri (Met, domaine public),
   le numéro est celui de l'objet au musée. Une pièce : [fichier, x, largeur, bas, retournée, taille d'apparition] (voir decors.js).
   Chaque décor commence par un terrain (le titre de l'époque reste dégagé), puis alterne portiques et terrains. */
(function () {
  function P(f, r, w, b) { return ['p-' + f, 0, w || 1.95, b || .93, r ? 1 : 0, 0, 1]; }      // un portique d'arbres, en frise, qu'on voit venir de loin
  function G(f, r, w, b) { return ['p-' + f, 0, w || 2.4, b || .95, r ? 1 : 0, -1, 1]; }      // une voûte, un rideau : sort de l'air quand les bords de sa feuille ont quitté l'écran
  function F(f, r, w, b) { w = w || 2.3; return ['p-' + f, 0, w, b || .95, r ? 1 : 0, 1.8 / w, 0, 1.65, 1]; }  // un rideau d'arbres : sort de l'air quand il déborde l'écran, puis descend dans les dessous
  function W(f, r, w, b) { w = w || 2.3; return ['p-' + f, 0, w, b || .95, r ? 1 : 0, 1.8 / w, 1]; }             // un grand portique d'arbres : sort de l'air quand il déborde l'écran, on passe dessous
  function E(f, x, w, b, r) { return ['p-' + f, x, w, b || .9, r ? 1 : 0]; }                  // une pièce posée (châssis de côté, terrain, fabrique)
  function T(f, x, w, b, r) { return ['p-' + f, x, w, b || .9, r ? 1 : 0, 0, 1]; }            // un terrain en frise (mer, balustrade, pont)
  function D(c, h) { c[9] = h; return c; }                                                    // un demi-portique : 'g' la moitié gauche, 'd' la droite
  var LAM = [['p-387289', 0, 1.9, .4, 0, 0, 0], E(358943, -.72, .5, .95), E(358943, .72, .5, .95, 1)];
  window.__DECORS = {
    0: [   // la Préhistoire : la caverne (ses deux côtés), le grand pilier de la grotte à gauche, la roche ; rien de bâti
      { n: 'La caverne', pl: [[E(358409, 0, 1.7, .8)], [G(387341)], [D(G(357849), 'g'), D(G(387341), 'd')], [G(387341, 1)]] }
    ],
    1: [   // l'Antiquité : les palmiers, le temple, la pirogue sur la mer
      { n: 'Palmiers, temple et pirogue', pl: [[E(358706, -.6, .7, .9, 1)], [P(387300, 0, 2)], [T(359046, 0, 1.7, .92)], [E(359052, .66, .8, .93)],
        [E(358697, -.5, .6, .92)], [P(387314)], [T(358698, 0, 1.1)], [E(359052, .66, .8, .93), E(359052, -.66, .8, .93, 1)]] }
    ],
    2: [   // le Moyen Âge : l'arche au lierre, la fontaine gothique entière, le grand arbre
      { n: 'L\u2019arche au lierre', pl: [[E(359108, -.46, .42)], [E(387301, .22, 1.6, .93)], [G(358941)], [E(359108, .46, .42, .9, 1)], [E(387301, -.22, 1.6, .93, 1)], [G(358941, 1)]] }
    ],
    3: [   // la Renaissance : la villa, les pins, le treillage
      { n: 'Villa, pins et treillage', pl: [[E(357991, -.34, .72)], [F(387352)], [E(357991, .34, .72, .9, 1), E(387356, -.5, .36)], [F(387352, 1)], [P(359276)]] }
    ],
    4: [
      { n: 'Le rideau', pl: [[T(359280, 0, 1.4)], [G(387324)], [E(359278, .25, .6)], [G(387324, 1)]] },
      { n: 'Le lambrequin', pl: [[T(359294, 0, 1.2)], LAM, [E(359091, .3, .42)], LAM] },
      { n: 'Le dais', pl: [[T(359294, 0, 1.2)], [['p-358954', 0, 2.4, .42, 0, -1, 1]], [E(359091, -.3, .42)], [G(387324)]] },
      { n: 'La terrasse', pl: [[T(359280, 0, 1.4)], [P(387312)], [E(359278, 0, .6)], [P(387312, 1)]] },
      { n: 'Le bassin', pl: [[E(359278, 0, .7)], [['p-387289', 0, 1.9, .4, 0, 0, 0]], [T(359294, 0, 1.2)], [['p-387289', 0, 1.9, .4, 1, 0, 0]]] }
    ],
    5: [
      { n: 'Le bosquet', pl: [[E(387356, -.3, .42)], [P(387312)], [E(359091, .3, .42)], [P(387312, 1)]] },
      { n: 'La rocaille', pl: [[E(359091, -.28, .42)], [['p-387288', 0, 1.95, .95, 0, 0, 0]], [E(359278, .25, .6)], [['p-387288', 0, 1.95, .95, 1, 0, 0]]] },
      { n: 'La treille', pl: [[E(359278, 0, .6)], [['p-387320', 0, 2.4, .62, 0, -1, 1]], [T(359294, 0, 1.2)], [['p-387320', 0, 2.4, .62, 1, -1, 1]]] },
      { n: 'Le naufrage', pl: [[E(359049, .1, 1.0)], [P(387314)], [E(387356, -.3, .42)], [P(387314, 1)]] },
      { n: 'Le parc', pl: [[E(359091, -.3, .42)], [E(387301, .22, 1.6, .93)], [T(359294, 0, 1.2)], [E(387301, -.22, 1.6, .93, 1)]] }
    ]
  };
})();
