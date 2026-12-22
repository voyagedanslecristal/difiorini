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
        fr: ['La couronne d’or', 'De vraies feuilles d’or, posées sur la peinture.', 'Le visage est peint à la cire sur une planche de bois. La couronne, elle, n’est pas peinte : chaque feuille est un petit losange d’or véritable, appliqué à la surface. Le portrait recouvrait le visage de la momie, et l’or devait l’accompagner dans l’au-delà.'],
        en: ['The gold wreath', 'Real gold leaves, laid over the paint.', 'The face is painted in wax on a wooden panel. The wreath is not painted: each leaf is a small lozenge of real gold, applied to the surface. The portrait covered the face of the mummy, and the gold was meant to go with her into the afterlife.'] }],
      ['perles', 2092, 1781, 110, 170, 1450, .6, [.36, .46], [90, 350, 560, 430, .85, [0, 0, 0]], {
        fr: ['Les perles d’oreilles', 'Trois touches de blanc suffisent.', 'De petites perles blanches, l’une au-dessus de l’autre, avec un seul point de lumière chacune. Le peintre a travaillé vite, la cire encore chaude, et pourtant on reconnaît aussitôt la matière.'],
        en: ['The pearl earrings', 'Three touches of white are enough.', 'Small white pearls, one above the other, each with a single point of light. The painter worked fast, while the wax was still warm, and yet the material is recognisable at once.'] }],
      ['collier', 1816, 2350, 380, 280, 1650, .6, [.66, .5], [-640, 350, 560, 440, .85, [0, 0, 0]], {
        fr: ['Les pierres vertes et la lune', 'Un collier pour se parer, un autre pour se protéger.', 'En haut, des pierres d’un vert d’émeraude alternent avec des perles. En dessous, une chaîne en feuille d’or porte un croissant de lune, la lunula, que les Romaines portaient comme amulette.'],
        en: ['Green stones and the moon', 'One necklace to adorn, another to protect.', 'Above, emerald-green stones alternate with pearls. Below, a chain in gold leaf carries a crescent moon, the lunula, which Roman women wore as an amulet.'] }],
      ['fond', 2365, 1250, 170, 420, 1700, .6, [.36, .5], [90, 360, 560, 420, .85, [0, 0, 0]], {
        fr: ['Le fond d’or', 'Il a été doré sur la momie.', 'L’or qui entoure la tête a été posé en dernier, une fois le portrait déjà pris dans les bandelettes. Voilà pourquoi il s’arrête net : il suit le bord du tissu, qui a disparu.'],
        en: ['The gold ground', 'It was gilded on the mummy.', 'The gold around the head was laid last, once the portrait was already held in the wrappings. That is why it stops so sharply: it follows the edge of a cloth that has since disappeared.'] }]
    ] },
  { k: 'orfevre', lieu: { fr: 'Bruges, 1449', en: 'Bruges, 1449' } },
  { k: 'portinari', PW: 3160, PH: 2023, y0: 0, x0: 70, lieu: { fr: 'Bruges, 1470', en: 'Bruges, 1470' },                             /* Met 14.40.626-27 */
    c: { fr: 'Hans Memling, Tommaso et Maria Portinari, vers 1470. The Metropolitan Museum of Art, New York.', en: 'Hans Memling, Tommaso and Maria Portinari, ca. 1470. The Metropolitan Museum of Art, New York.' },
    T: [
      ['collier', 2386, 1341, 300, 180, 1180, .7, [.69, .52], [-700, 120, 680, 430, .3, [1, 0, 0], 440], {
        fr: ['Le collier de Maria', 'Un jardin d’or, d’émail et de perles.', 'Des fleurs émaillées de blanc, de rouge et de gris bleu s’ouvrent sur un entrelacs d’or. Un rubis au cœur de l’une, un saphir dans l’autre, une perle dans la troisième. Il ressemble de très près à celui que Marguerite d’York portait à son mariage, en 1468.'],
        en: ['Maria’s necklace', 'A garden of gold, enamel and pearls.', 'Flowers enamelled in white, red and grey-blue open on an interlace of gold. A ruby at the heart of one, a sapphire in the next, a pearl in the third. It closely resembles the necklace Margaret of York wore at her wedding in 1468.'] }],   /* fleurs, Marguerite d'York : article Portrait of Maria Portinari (Ainsworth) */
      ['hennin', 2740, 500, 330, 420, 1350, .6, [.74, .5], [-700, 110, 640, 430, .3, [1, 0, 0], 430], {
        fr: ['Les perles effacées', 'Un T et un M ont disparu de cette coiffe.', 'Aux rayons X, on a retrouvé sous le noir du hennin des lettres de perles : T et M, pour Tommaso et Maria. Memling les a recouvertes, peut-être parce que tant de luxe convenait mal à une femme en prière.'],
        en: ['The vanished pearls', 'A T and an M are missing from this headdress.', 'X-rays revealed letters made of pearls beneath the black of the hennin: T and M, for Tommaso and Maria. Memling painted them out, perhaps because such luxury ill suited a woman at prayer.'] }],
      ['bague', 1853, 1871, 80, 70, 900, .75, [.66, .6], [-640, 330, 560, 440, .85, [0, 0, 0]], {
        fr: ['La bague de Maria', 'Elle a quatorze ans et vient de se marier.', 'Un anneau d’or, un rubis, un saphir : presque rien à côté du collier. Le double portrait date sans doute du mariage, en 1470. Entre les époux, il y avait un troisième panneau, une Vierge à l’Enfant, vers laquelle tous deux se tournent.'],
        en: ['Maria’s ring', 'She is fourteen and newly married.', 'A gold band, a ruby, a sapphire: almost nothing beside the necklace. The double portrait probably dates from the marriage, in 1470. Between husband and wife there was once a third panel, a Virgin and Child, towards which both of them turn.'] }],
      ['anneau', 1150, 1710, 80, 70, 900, .75, [.34, .56], [130, 330, 540, 430, .85, [0, 0, 0]], {
        fr: ['L’anneau du banquier', 'Le seul bijou de Tommaso.', 'Tommaso Portinari dirige à Bruges la banque des Médicis. Il pourrait porter bien davantage. Il ne montre qu’un anneau d’or à pierre bleue, et laisse la fortune de la maison briller au cou de sa femme.'],
        en: ['The banker’s ring', 'Tommaso’s only jewel.', 'Tommaso Portinari runs the Medici bank in Bruges. He could wear far more. He shows only a gold ring with a blue stone, and lets the fortune of the house shine at his wife’s neck.'] }]
    ] },
  { k: 'sassetti', PW: 2665, PH: 3483, y0: 330, lieu: { fr: 'Florence, 1488', en: 'Florence, 1488' },                                /* Met 32.100.71 */
    c: { fr: 'Davide Ghirlandaio, Selvaggia Sassetti, vers 1487-1488. The Metropolitan Museum of Art, New York.', en: 'Davide Ghirlandaio, Selvaggia Sassetti, ca. 1487–88. The Metropolitan Museum of Art, New York.' },
    T: [
      ['corail', 1298, 1945, 340, 220, 1500, .7, [.6, .4], [-640, 440, 560, 440, .75, [0, 1, 0]], {
        fr: ['Le rang de corail', 'Du rouge pour la santé.', 'Selvaggia a dix-huit ans et va épouser Simone Carnesecchi. À Florence, le corail passait pour protéger celle qui le porte : ce rang de grains rouges est à la fois une parure et un vœu de bonne santé.'],
        en: ['The string of coral', 'Red for good health.', 'Selvaggia is eighteen and about to marry Simone Carnesecchi. In Florence, coral was thought to protect its wearer: this string of red beads is both an adornment and a wish for good health.'] }],
      ['pendentif', 1098, 2277, 120, 140, 950, .75, [.64, .5], [-600, 340, 560, 440, .8, [0, 1, 0]], {
        fr: ['Le pendentif', 'Trois perles libres de bouger.', 'Un rubis ovale, une petite pierre sombre taillée en carré, deux fleurs d’émail blanc. En dessous, trois perles sont suspendues pour se balancer au moindre geste. Dans un portrait de mariage, elles disent la pureté.'],
        en: ['The pendant', 'Three pearls, free to move.', 'An oval ruby, a small dark stone cut square, two flowers of white enamel. Below, three pearls hang so that they sway at the slightest gesture. In a marriage portrait, they speak of purity.'] }],
      ['lacets', 945, 2929, 170, 470, 1400, .7, [.68, .5], [-640, 340, 540, 420, .85, [0, 0, 0]], {
        fr: ['Les crochets d’or', 'Le bijou que l’on ne remarque pas.', 'Le lacet vert de la robe passe dans de minuscules crochets dorés, cousus au bord du tissu. À la Renaissance, l’orfèvre travaille aussi pour le vêtement.'],
        en: ['The gold hooks', 'The jewel nobody notices.', 'The green lace of the dress runs through tiny gilded hooks sewn along the edge of the cloth. In the Renaissance, the goldsmith also works for clothing.'] }]
    ] },
  { k: 'cranach', PW: 2591, PH: 3754, y0: 0, lieu: { fr: 'Saxe, 1530', en: 'Saxony, 1530' },                                         /* Met 11.15 */
    c: { fr: 'Lucas Cranach l’Ancien, Judith avec la tête d’Holopherne, vers 1530. The Metropolitan Museum of Art, New York.', en: 'Lucas Cranach the Elder, Judith with the Head of Holofernes, ca. 1530. The Metropolitan Museum of Art, New York.' },
    T: [
      ['collier', 1435, 1298, 290, 220, 1250, .7, [.74, .4], [-700, 610, 640, 430, .3, [1, 0, 0], 430], {
        fr: ['Le collier de cour', 'Une héroïne de la Bible, habillée à la dernière mode.', 'Judith vient de sauver sa ville, et Cranach la pare comme une dame de la cour de Saxe. Ce haut collier d’orfèvrerie enserre tout le cou : pierres rouges, bleues et vertes, perles en rangs serrés, et une frange de perles qui touche la peau.'],
        en: ['The court collar', 'A biblical heroine, dressed in the latest fashion.', 'Judith has just saved her city, and Cranach adorns her like a lady of the Saxon court. This high goldsmith’s collar encloses the whole neck: red, blue and green stones, tight rows of pearls, and a fringe of pearls that touches the skin.'] }],
      ['chaine', 1614, 1537, 530, 180, 1700, .7, [.74, .44], [-700, 290, 620, 420, .3, [1, 0, 0], 400], {
        fr: ['La chaîne d’or', 'Elle se porte sur les épaules, pas au cou.', 'De gros maillons torsadés font le tour des épaules et retombent dans le dos. À ce poids, une chaîne est aussi une fortune que l’on porte sur soi.'],
        en: ['The gold chain', 'Worn on the shoulders, not at the neck.', 'Heavy twisted links go round the shoulders and fall down the back. At this weight, a chain is also a fortune carried on the body.'] }],
      ['resille', 1720, 673, 220, 330, 1350, .7, [.36, .5], [160, 360, 520, 420, .85, [0, 0, 0]], {
        fr: ['La résille de perles', 'Des centaines de points blancs.', 'Sous le chapeau rouge à plumes, les cheveux sont pris dans une coiffe d’or brodée de petites perles. Cranach les pose une à une, chacune d’une seule goutte de blanc.'],
        en: ['The net of pearls', 'Hundreds of white dots.', 'Under the plumed red hat, the hair is held in a gold cap embroidered with small pearls. Cranach sets them down one by one, each with a single drop of white.'] }],
      ['bagues', 408, 2623, 170, 240, 1150, .75, [.34, .44], [140, 380, 540, 430, .85, [0, 0, 0]], {
        fr: ['Les bagues sous les gants', 'Des gants fendus pour laisser voir l’or.', 'Regardez les doigts : le cuir est ouvert aux jointures, et les bagues apparaissent par les fentes. Judith tient encore l’épée, et l’on ne perd rien de ses bijoux.'],
        en: ['Rings under the gloves', 'Gloves slit to let the gold show.', 'Look at the fingers: the leather is open at the knuckles, and the rings appear through the slits. Judith is still holding the sword, and not one of her jewels is lost to us.'] }]
    ] },
  { k: 'anglaise', PW: 2962, PH: 3806, y0: 0, lieu: { fr: 'Angleterre, 1600', en: 'England, 1600' },                                 /* Met 11.149.1 */
    c: { fr: 'Peintre anglais, Portrait d’une femme, vers 1600. The Metropolitan Museum of Art, New York.', en: 'British painter, Portrait of a Woman, ca. 1600. The Metropolitan Museum of Art, New York.' },
    T: [
      ['coiffe', 1270, 243, 430, 260, 1600, .7, [.7, .36], [-700, 100, 680, 420, .3, [1, 0, 0], 440], {
        fr: ['Les perles de la coiffe', 'On ne sait pas son nom, on connaît ses perles.', 'Des perles rondes suivent le bord de la coiffe et du grand voile, d’autres, en forme de goutte, tremblent dans les cheveux roux. L’identité de cette dame de l’Angleterre d’Élisabeth s’est perdue. Son rang, lui, se lit au premier regard.'],
        en: ['The pearls of the headdress', 'Her name is lost, her pearls are not.', 'Round pearls follow the edge of the headdress and the great veil; others, drop-shaped, tremble in the red hair. The identity of this lady of Elizabethan England is lost. Her rank can be read at first glance.'] }],
      ['joyau', 1240, 1683, 170, 260, 1150, .75, [.66, .46], [-640, 330, 560, 440, .85, [0, 0, 0]], {
        fr: ['Le joyau du corsage', 'Pourquoi ces diamants sont-ils noirs ?', 'Les pierres de cette gerbe d’or sont sans doute des diamants. Taillés en table, ils renvoyaient peu de lumière, et les peintres de l’époque les représentaient sombres, presque noirs. L’éclat que nous leur connaissons viendra avec la taille brillant.'],
        en: ['The bodice jewel', 'Why are these diamonds black?', 'The stones in this spray of gold are probably diamonds. Table-cut, they returned little light, and painters of the time showed them dark, almost black. The sparkle we know came later, with the brilliant cut.'] }],
      ['poignet', 1775, 2647, 200, 250, 1200, .75, [.66, .46], [-640, 340, 540, 420, .85, [0, 0, 0]], {
        fr: ['Les bracelets de perles', 'Un rang ne suffit pas.', 'Les perles s’enroulent par dizaines autour de chaque poignet et retombent en boucles. Elles viennent toutes de la mer ou des rivières : il faudra attendre trois siècles pour que l’on sache les cultiver.'],
        en: ['The pearl bracelets', 'One string is not enough.', 'Pearls wind by the dozen around each wrist and fall in loops. All of them come from the sea or from rivers: it would take three more centuries before anyone learned to culture them.'] }],
      ['rosettes', 2220, 2158, 380, 380, 1700, .7, [.68, .5], [-640, 350, 540, 420, .85, [0, 0, 0]], {
        fr: ['Les rosettes', 'Une robe cousue de bijoux.', 'Chaque petite fleur d’or et d’émail porte une pierre en son centre, posée sur un nœud de gaze. Il y en a des dizaines, sur les manches, le corsage et jusque sous le voile.'],
        en: ['The rosettes', 'A dress sewn with jewels.', 'Each small flower of gold and enamel holds a stone at its centre, set on a knot of gauze. There are dozens of them, on the sleeves, the bodice and even beneath the veil.'] }]
    ] },
  { k: 'broglie', PW: 2844, PH: 3816, y0: 260, lieu: { fr: 'Paris, 1853', en: 'Paris, 1853' },                                       /* Met 1975.1.186 */
    c: { fr: 'Jean Auguste Dominique Ingres, La Princesse de Broglie, 1851-1853. The Metropolitan Museum of Art, New York.', en: 'Jean Auguste Dominique Ingres, Princesse de Broglie, 1851–53. The Metropolitan Museum of Art, New York.' },
    T: [
      ['bulle', 1554, 1570, 110, 130, 1100, .7, [.64, .5], [-640, 340, 560, 440, .85, [0, 0, 0]], {
        fr: ['La bulle romaine', 'Un bijou d’enfant, vieux de deux mille ans.', 'Ce pendentif semble être une véritable bulla antique, l’amulette d’or que les petits Romains portaient jusqu’à l’âge adulte. Au milieu du siècle, Paris se passionne pour les bijoux de l’Antiquité, et la princesse en porte un au centre du tableau.'],
        en: ['The Roman bulla', 'A child’s jewel, two thousand years old.', 'This pendant appears to be a genuine ancient bulla, the gold amulet that Roman boys wore until they came of age. In the middle of the century, Paris is enthralled by ancient jewellery, and the princess wears a piece of it at the centre of the picture.'] }],   /* McConnell 1991, p. 38 */
      ['oreille', 1290, 1046, 70, 130, 1000, .7, [.64, .5], [-700, 330, 660, 420, .3, [1, 0, 0], 420], {
        fr: ['Les pampilles', 'De la semence de perles, en frange.', 'La boucle d’oreille se termine par une petite houppe de perles minuscules, enfilées en franges. Ingres en peint le balancement arrêté, juste contre la joue.'],
        en: ['The tassel earrings', 'Seed pearls, in a fringe.', 'The earring ends in a small tassel of tiny pearls, threaded in a fringe. Ingres paints its swing at rest, just against the cheek.'] }],
      ['perles', 1674, 2493, 190, 230, 1200, .75, [.64, .46], [-700, 330, 520, 430, .85, [0, 0, 0]], {
        fr: ['Le bracelet de perles', 'Cinq rangs qui glissent le long du poignet.', 'Les rangs de perles se séparent et retombent sous la main, retenus par un gros fermoir. La famille a longtemps conservé la plupart des bijoux que l’on voit dans ce tableau.'],
        en: ['The pearl bracelet', 'Five strands sliding down the wrist.', 'The strands of pearls part and fall below the hand, held by a large clasp. The family long kept most of the jewels seen in this painting.'] }],   /* Tinterow 1999, p. 452 */
      ['email', 1650, 2200, 120, 140, 1100, .75, [.62, .5], [-640, 330, 540, 430, .85, [0, 0, 0]], {
        fr: ['Le bracelet rouge', 'De l’or, de l’émail et des diamants.', 'À l’autre bras, des maillons d’or émaillés de rouge et sertis de diamants. Pauline de Broglie est morte à trente-cinq ans, en 1860. Son mari garda le portrait caché derrière un rideau.'],
        en: ['The red bracelet', 'Gold, enamel and diamonds.', 'On the other arm, gold links enamelled in red and set with diamonds. Pauline de Broglie died at thirty-five, in 1860. Her husband kept the portrait hidden behind a curtain.'] }]
    ] }
];
