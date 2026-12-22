/* « Voyage dans un tableau » : la série (demande de Laura-Rachel, 22 décembre 2026). tableau.js monte un tableau à la fois et passe de l'un à l'autre.
   Pour chacun : clef (dossier cabinet/<clef>/), lieu et date, légende, taille en pixels, y0 le haut de la vue d'ensemble, puis ses étapes :
   [clef, centre x, y et demi-axes de la zone (pixels du tableau), largeur montrée de près, distance du détail (0 le fond, 1 devant), sa place à l'écran [x, y] (fractions),
    le calque [x, y, largeur, hauteur (unités de la une, depuis le centre et le haut), distance, ce qui passe devant : [figure, bijou, 0], largeur du texte, son retrait], textes : nom, accroche, explication].
   Le premier, l'orfèvre de Petrus Christus, garde ses données dans cabinet-essais.js et tableau.js.
   Toutes les images : The Metropolitan Museum of Art, domaine public. Sources des textes : notices du Met, sauf mention. */
window.TB_SERIE = [
  { k: 'fayoum', PW: 3290, PH: 3722, y0: 60, clair: 1, titre: '.71,.58,.36', titre2: '.2,.14,.09', lieu: { fr: 'Égypte, 130', en: 'Egypt, 130' },                       /* Met 09.181.7 */
    c: { fr: 'Portrait d’une jeune femme à la couronne dorée, Égypte romaine, 120-140. The Metropolitan Museum of Art, New York.', en: 'Portrait of a young woman with a gilded wreath, Roman Egypt, 120–140. The Metropolitan Museum of Art, New York.' },
    T: [
      ['couronne', 1683, 644, 530, 260, 1750, .6, [.66, .4], [-640, 330, 560, 440, .85, [0, 0, 0]], {
        fr: ['La couronne d’or', 'De vraies feuilles d’or, posées sur la peinture.', 'Le visage est peint à la cire sur une planche de bois. La couronne, elle, n’est pas peinte : chaque feuille est un petit losange d’or véritable, appliqué à la surface. Le portrait recouvrait le visage de la momie, et l’or devait l’accompagner dans l’au-delà.'] }],
      ['perles', 2092, 1781, 110, 170, 1450, .6, [.36, .46], [90, 350, 560, 430, .85, [0, 0, 0]], {
        fr: ['Les perles d’oreilles', 'Trois touches de blanc suffisent.', 'De petites perles blanches, l’une au-dessus de l’autre, avec un seul point de lumière chacune. Le peintre a travaillé vite, la cire encore chaude, et pourtant on reconnaît aussitôt la matière.'] }],
      ['collier', 1816, 2350, 380, 280, 1650, .6, [.66, .5], [-640, 350, 560, 440, .85, [0, 0, 0]], {
        fr: ['Les pierres vertes et la lune', 'Un collier pour se parer, un autre pour se protéger.', 'En haut, des pierres d’un vert d’émeraude alternent avec des perles. En dessous, une chaîne en feuille d’or porte un croissant de lune, la lunula, que les Romaines portaient comme amulette.'] }],
      ['fond', 2365, 1250, 170, 420, 1700, .6, [.36, .5], [90, 360, 560, 420, .85, [0, 0, 0]], {
        fr: ['Le fond d’or', 'Il a été doré sur la momie.', 'L’or qui entoure la tête a été posé en dernier, une fois le portrait déjà pris dans les bandelettes. Voilà pourquoi il s’arrête net : il suit le bord du tissu, qui a disparu.'] }]
    ] },
  { k: 'orfevre', lieu: { fr: 'Bruges, 1449', en: 'Bruges, 1449' } },
  { k: 'portinari', PW: 3160, PH: 2023, y0: 0, x0: 70, lieu: { fr: 'Bruges, 1470', en: 'Bruges, 1470' },                             /* Met 14.40.626-27 */
    c: { fr: 'Hans Memling, Tommaso et Maria Portinari, vers 1470. The Metropolitan Museum of Art, New York.', en: 'Hans Memling, Tommaso and Maria Portinari, ca. 1470. The Metropolitan Museum of Art, New York.' },
    T: [
      ['collier', 2386, 1341, 300, 180, 1180, .7, [.69, .52], [-700, 120, 680, 430, .3, [1, 0, 0], 440], {
        fr: ['Le collier de Maria', 'Un jardin d’or, d’émail et de perles.', 'Des fleurs émaillées de blanc, de rouge et de gris bleu s’ouvrent sur un entrelacs d’or. Un rubis au cœur de l’une, un saphir dans l’autre, une perle dans la troisième. Il ressemble de très près à celui que Marguerite d’York portait à son mariage, en 1468.'] }],   /* fleurs, Marguerite d'York : article Portrait of Maria Portinari (Ainsworth) */
      ['hennin', 2740, 500, 330, 420, 1350, .6, [.74, .5], [-700, 110, 640, 430, .3, [1, 0, 0], 430], {
        fr: ['Les perles effacées', 'Un T et un M ont disparu de cette coiffe.', 'Aux rayons X, on a retrouvé sous le noir du hennin des lettres de perles : T et M, pour Tommaso et Maria. Memling les a recouvertes, peut-être parce que tant de luxe convenait mal à une femme en prière.'] }],
      ['bague', 1853, 1871, 80, 70, 900, .75, [.66, .6], [-640, 330, 560, 440, .85, [0, 0, 0]], {
        fr: ['La bague de Maria', 'Elle a quatorze ans et vient de se marier.', 'Un anneau d’or, un rubis, un saphir : presque rien à côté du collier. Le double portrait date sans doute du mariage, en 1470. Entre les époux, il y avait un troisième panneau, une Vierge à l’Enfant, vers laquelle tous deux se tournent.'] }],
      ['anneau', 1150, 1710, 80, 70, 900, .75, [.34, .56], [130, 330, 540, 430, .85, [0, 0, 0]], {
        fr: ['L’anneau du banquier', 'Le seul bijou de Tommaso.', 'Tommaso Portinari dirige à Bruges la banque des Médicis. Il pourrait porter bien davantage. Il ne montre qu’un anneau d’or à pierre bleue, et laisse la fortune de la maison briller au cou de sa femme.'] }]
    ] },
  { k: 'sassetti', PW: 2665, PH: 3483, y0: 330, lieu: { fr: 'Florence, 1488', en: 'Florence, 1488' },                                /* Met 32.100.71 */
    c: { fr: 'Davide Ghirlandaio, Selvaggia Sassetti, vers 1487-1488. The Metropolitan Museum of Art, New York.', en: 'Davide Ghirlandaio, Selvaggia Sassetti, ca. 1487–88. The Metropolitan Museum of Art, New York.' },
    T: [
      ['corail', 1298, 1945, 340, 220, 1500, .7, [.6, .4], [-640, 440, 560, 440, .75, [0, 1, 0]], {
        fr: ['Le rang de corail', 'Du rouge pour la santé.', 'Selvaggia a dix-huit ans et va épouser Simone Carnesecchi. À Florence, le corail passait pour protéger celle qui le porte : ce rang de grains rouges est à la fois une parure et un vœu de bonne santé.'] }],
      ['pendentif', 1098, 2277, 120, 140, 950, .75, [.64, .5], [-600, 340, 560, 440, .8, [0, 1, 0]], {
        fr: ['Le pendentif', 'Trois perles libres de bouger.', 'Un rubis ovale, une petite pierre sombre taillée en carré, deux fleurs d’émail blanc. En dessous, trois perles sont suspendues pour se balancer au moindre geste. Dans un portrait de mariage, elles disent la pureté.'] }],
      ['lacets', 945, 2929, 170, 470, 1400, .7, [.68, .5], [-640, 340, 540, 420, .85, [0, 0, 0]], {
        fr: ['Les crochets d’or', 'Le bijou que l’on ne remarque pas.', 'Le lacet vert de la robe passe dans de minuscules crochets dorés, cousus au bord du tissu. À la Renaissance, l’orfèvre travaille aussi pour le vêtement.'] }]
    ] },
  { k: 'cranach', PW: 2591, PH: 3754, y0: 0, lieu: { fr: 'Saxe, 1530', en: 'Saxony, 1530' },                                         /* Met 11.15 */
    c: { fr: 'Lucas Cranach l’Ancien, Judith avec la tête d’Holopherne, vers 1530. The Metropolitan Museum of Art, New York.', en: 'Lucas Cranach the Elder, Judith with the Head of Holofernes, ca. 1530. The Metropolitan Museum of Art, New York.' },
    T: [
      ['collier', 1435, 1298, 290, 220, 1250, .7, [.74, .4], [-700, 610, 640, 430, .3, [1, 0, 0], 430], {
        fr: ['Le collier de cour', 'Une héroïne de la Bible, habillée à la dernière mode.', 'Judith vient de sauver sa ville, et Cranach la pare comme une dame de la cour de Saxe. Ce haut collier d’orfèvrerie enserre tout le cou : pierres rouges, bleues et vertes, perles en rangs serrés, et une frange de perles qui touche la peau.'] }],
      ['chaine', 1614, 1537, 530, 180, 1700, .7, [.74, .44], [-700, 290, 620, 420, .3, [1, 0, 0], 400], {
        fr: ['La chaîne d’or', 'Elle se porte sur les épaules, pas au cou.', 'De gros maillons torsadés font le tour des épaules et retombent dans le dos. À ce poids, une chaîne est aussi une fortune que l’on porte sur soi.'] }],
      ['resille', 1720, 673, 220, 330, 1350, .7, [.36, .5], [160, 360, 520, 420, .85, [0, 0, 0]], {
        fr: ['La résille de perles', 'Des centaines de points blancs.', 'Sous le chapeau rouge à plumes, les cheveux sont pris dans une coiffe d’or brodée de petites perles. Cranach les pose une à une, chacune d’une seule goutte de blanc.'] }],
      ['bagues', 408, 2623, 170, 240, 1150, .75, [.34, .44], [140, 380, 540, 430, .85, [0, 0, 0]], {
        fr: ['Les bagues sous les gants', 'Des gants fendus pour laisser voir l’or.', 'Regardez les doigts : le cuir est ouvert aux jointures, et les bagues apparaissent par les fentes. Judith tient encore l’épée, et l’on ne perd rien de ses bijoux.'] }]
    ] },
  { k: 'anglaise', PW: 2962, PH: 3806, y0: 0, lieu: { fr: 'Angleterre, 1600', en: 'England, 1600' },                                 /* Met 11.149.1 */
    c: { fr: 'Peintre anglais, Portrait d’une femme, vers 1600. The Metropolitan Museum of Art, New York.', en: 'British painter, Portrait of a Woman, ca. 1600. The Metropolitan Museum of Art, New York.' },
    T: [
      ['coiffe', 1270, 243, 430, 260, 1600, .7, [.7, .36], [-700, 100, 680, 420, .3, [1, 0, 0], 440], {
        fr: ['Les perles de la coiffe', 'On ne sait pas son nom, on connaît ses perles.', 'Des perles rondes suivent le bord de la coiffe et du grand voile, d’autres, en forme de goutte, tremblent dans les cheveux roux. L’identité de cette dame de l’Angleterre d’Élisabeth s’est perdue. Son rang, lui, se lit au premier regard.'] }],
      ['joyau', 1240, 1683, 170, 260, 1150, .75, [.66, .46], [-640, 330, 560, 440, .85, [0, 0, 0]], {
        fr: ['Le joyau du corsage', 'Pourquoi ces diamants sont-ils noirs ?', 'Les pierres de cette gerbe d’or sont sans doute des diamants. Taillés en table, ils renvoyaient peu de lumière, et les peintres de l’époque les représentaient sombres, presque noirs. L’éclat que nous leur connaissons viendra avec la taille brillant.'] }],
      ['poignet', 1775, 2647, 200, 250, 1200, .75, [.66, .46], [-640, 340, 540, 420, .85, [0, 0, 0]], {
        fr: ['Les bracelets de perles', 'Un rang ne suffit pas.', 'Les perles s’enroulent par dizaines autour de chaque poignet et retombent en boucles. Elles viennent toutes de la mer ou des rivières : il faudra attendre trois siècles pour que l’on sache les cultiver.'] }],
      ['rosettes', 2220, 2158, 380, 380, 1700, .7, [.68, .5], [-640, 350, 540, 420, .85, [0, 0, 0]], {
        fr: ['Les rosettes', 'Une robe cousue de bijoux.', 'Chaque petite fleur d’or et d’émail porte une pierre en son centre, posée sur un nœud de gaze. Il y en a des dizaines, sur les manches, le corsage et jusque sous le voile.'] }]
    ] },
  { k: 'broglie', PW: 2844, PH: 3816, y0: 260, lieu: { fr: 'Paris, 1853', en: 'Paris, 1853' },                                       /* Met 1975.1.186 */
    c: { fr: 'Jean Auguste Dominique Ingres, La Princesse de Broglie, 1851-1853. The Metropolitan Museum of Art, New York.', en: 'Jean Auguste Dominique Ingres, Princesse de Broglie, 1851–53. The Metropolitan Museum of Art, New York.' },
    T: [
      ['bulle', 1554, 1570, 110, 130, 1100, .7, [.64, .5], [-640, 340, 560, 440, .85, [0, 0, 0]], {
        fr: ['La bulle romaine', 'Un bijou d’enfant, vieux de deux mille ans.', 'Ce pendentif semble être une véritable bulla antique, l’amulette d’or que les petits Romains portaient jusqu’à l’âge adulte. Au milieu du siècle, Paris se passionne pour les bijoux de l’Antiquité, et la princesse en porte un au centre du tableau.'] }],   /* McConnell 1991, p. 38 */
      ['oreille', 1290, 1046, 70, 130, 1000, .7, [.64, .5], [-700, 330, 660, 420, .3, [1, 0, 0], 420], {
        fr: ['Les pampilles', 'De la semence de perles, en frange.', 'La boucle d’oreille se termine par une petite houppe de perles minuscules, enfilées en franges. Ingres en peint le balancement arrêté, juste contre la joue.'] }],
      ['perles', 1674, 2493, 190, 230, 1200, .75, [.64, .46], [-700, 330, 520, 430, .85, [0, 0, 0]], {
        fr: ['Le bracelet de perles', 'Cinq rangs qui glissent le long du poignet.', 'Les rangs de perles se séparent et retombent sous la main, retenus par un gros fermoir. La famille a longtemps conservé la plupart des bijoux que l’on voit dans ce tableau.'] }],   /* Tinterow 1999, p. 452 */
      ['email', 1650, 2200, 120, 140, 1100, .75, [.62, .5], [-640, 330, 540, 430, .85, [0, 0, 0]], {
        fr: ['Le bracelet rouge', 'De l’or, de l’émail et des diamants.', 'À l’autre bras, des maillons d’or émaillés de rouge et sertis de diamants. Pauline de Broglie est morte à trente-cinq ans, en 1860. Son mari garda le portrait caché derrière un rideau.'] }]
    ] }
];
