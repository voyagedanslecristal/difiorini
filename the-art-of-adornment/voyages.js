/* « Voyage dans un tableau » : la série (demande de Laura-Rachel, 22 décembre 2026). tableau.js monte un tableau à la fois et passe de l'un à l'autre.
   Pour chacun : clef (dossier cabinet/<clef>/), lieu et date, légende, taille en pixels, y0 le haut de la vue d'ensemble, puis ses étapes :
   [clef, centre x, y et demi-axes de la zone (pixels du tableau), largeur montrée de près, distance du détail (0 le fond, 1 devant), sa place à l'écran [x, y] (fractions),
    le calque [x, y, largeur, hauteur (unités de la une, depuis le centre et le haut), distance, ce qui passe devant : [figure, bijou, 0], largeur du texte, son retrait], textes : nom, accroche, explication].
   reserve : gardé de côté, il ne paraît pas dans la série (« évite de mettre que des portraits de femmes », 22 décembre) ; l'ordre est celui des dates.
   Le premier, l'orfèvre de Petrus Christus, garde ses données dans cabinet-essais.js et tableau.js.
   Toutes les images : The Metropolitan Museum of Art, domaine public. Sources des textes : notices du Met, sauf mention. */
window.TB_SERIE = [
/*DEBUT*/
  { k: 'mages', PW: 2825, PH: 3657, y0: 460, lieu: { fr: 'Anvers, 1526', en: 'Antwerp, 1526' },   /* Met 11.143 */
    c: { fr: 'Quinten Metsys, L’Adoration des mages, 1526. The Metropolitan Museum of Art, New York.', en: 'Quinten Massys, The Adoration of the Magi, 1526. The Metropolitan Museum of Art, New York.' },
    T: [
      ['collier', 1852, 1700, 330, 240, 1500, 0.7, [0.66, 0.5], [-640, 360, 560, 440, 0.85, [0, 0, 0]], {
        fr: ['Le collier du mage', 'Une dentelle d’or sur les épaules.', 'L’orfèvrerie est partout dans ce tableau, et d’abord ici : un large collier d’or ajouré, bordé de pendeloques, avec un joyau suspendu au milieu. Metsys peint à Anvers, où se croisent alors les marchands de toute l’Europe.'],
        en: ['The magus’s collar', 'Lace made of gold, across the shoulders.', 'Goldsmith’s work is everywhere in this picture, and first of all here: a broad openwork collar of gold, edged with drops, with a jewel hanging at its centre. Massys was painting in Antwerp, where merchants from all over Europe crossed paths.'] }],
      ['vase', 2175, 1403, 170, 330, 1350, 0.7, [0.66, 0.4], [-640, 690, 540, 420, 0.85, [0, 0, 0]], {
        fr: ['Le vase en forme de tour', 'Une église d’or que l’on tient dans la main.', 'Arcs, pinacles et pierre sombre au centre : ce présent est construit comme un petit édifice. Les orfèvres du temps travaillaient avec les formes des architectes.'],
        en: ['The tower-shaped vessel', 'A golden church held in one hand.', 'Arches, pinnacles and a dark stone at the centre: this gift is built like a small building. Goldsmiths of the time worked with the forms of architects.'] }],
      ['roi', 2620, 1800, 220, 560, 1700, 0.7, [0.66, 0.4], [-640, 360, 560, 440, 0.85, [0, 0, 0]], {
        fr: ['Le roi africain', 'Une perle à l’oreille, une coupe d’or à la main.', 'Metsys lui donne un visage très personnel, peut-être celui d’un homme croisé dans la rue. Anvers commerce avec le Portugal, et des Africains, libres ou esclaves, y vivent. Tout son costume est brodé d’or.'],
        en: ['The African king', 'A pearl at his ear, a golden cup in his hand.', 'Massys gives him a highly individual face, perhaps that of a man he had passed in the street. Antwerp traded with Portugal, and Africans, free and enslaved, lived there. His whole costume is embroidered with gold.'] }],
      ['sceptre', 1010, 3311, 900, 260, 1700, 0.8, [0.6, 0.62], [-640, 150, 560, 430, 0.85, [0, 0, 0]], {
        fr: ['Le sceptre posé à terre', 'Le roi a déposé son pouvoir.', 'Le vieux mage s’est agenouillé. Il a posé devant l’Enfant son sceptre d’or torsadé et la coupe qu’il apporte, couvercle ôté. Les bijoux racontent ici un geste : un roi s’incline devant un autre.'],
        en: ['The sceptre on the ground', 'The king has laid down his power.', 'The old magus is kneeling. Before the Child he has set down his twisted gold sceptre and the cup he brings, its lid removed. Here the jewels tell of a gesture: one king bows to another.'] }],
      ['sabre', 2437, 3311, 360, 280, 1500, 0.8, [0.66, 0.6], [-640, 200, 540, 420, 0.85, [0, 0, 0]], {
        fr: ['Le sabre et sa chaîne', 'L’arme aussi est un bijou.', 'La poignée s’enroule comme une crosse, le métal est gravé sur toute sa surface et une chaîne d’or remplace la garde. Pour un Anversois de 1526, cette courbe suffit à dire l’Orient.'],
        en: ['The sabre and its chain', 'The weapon is a jewel too.', 'The hilt curls like a crozier, the metal is chased all over and a gold chain replaces the guard. For a viewer in the Antwerp of 1526, that curve was enough to say the East.'] }]
    ] },
  { k: 'acheloos', PW: 3500, PH: 2290, y0: 0, lieu: { fr: 'Anvers, 1615', en: 'Antwerp, 1615' },   /* Met 45.141 */
    c: { fr: 'Pierre Paul Rubens et Jan Brueghel l’Ancien, Le Festin d’Achéloüs, vers 1615. The Metropolitan Museum of Art, New York.', en: 'Peter Paul Rubens and Jan Brueghel the Elder, The Feast of Acheloüs, ca. 1615. The Metropolitan Museum of Art, New York.' },
    T: [
      ['coquilles', 1200, 800, 340, 400, 1500, 0.36, [0.66, 0.5], [-640, 340, 560, 440, 0.85, [0, 0, 0]], {
        fr: ['La grotte aux coquillages', 'Les bijoux du fleuve.', 'Achéloüs est un dieu-fleuve, et sa maison est incrustée de coquilles, de nacre et de coraux. Rubens a peint les personnages, Brueghel tout le reste : chaque coquille est un petit portrait.'],
        en: ['The grotto of shells', 'The jewels of a river.', 'Acheloüs is a river god, and his house is encrusted with shells, mother-of-pearl and coral. Rubens painted the figures, Brueghel everything else: each shell is a small portrait.'] }],
      ['aiguiere', 2760, 1390, 230, 170, 1500, 0.6, [0.68, 0.66], [-640, 70, 620, 430, 0.2, [1, 0, 0]], {
        fr: ['L’aiguière et la coupe', 'L’or verse, la coquille reçoit.', 'Un serviteur penche une aiguière d’or vers une coupe montée comme un joyau. À la table des princes, les vases précieux se montraient autant qu’ils servaient.'],
        en: ['The ewer and the cup', 'Gold pours, a shell receives.', 'A servant tilts a golden ewer towards a cup mounted like a jewel. At princely tables, precious vessels were there to be seen as much as to be used.'] }],
      ['buffet', 3290, 1330, 230, 230, 1050, 0.6, [0.7, 0.68], [-640, 70, 660, 430, 0.15, [1, 0, 0]], {
        fr: ['Le buffet', 'Un trésor à ciel ouvert.', 'Hanaps, coupes et plats dorés s’étagent sur la nappe blanche. Ce meuble servait à montrer la richesse de l’hôte. Brueghel l’installe au bord d’une grotte, comme si la nature elle-même recevait.'],
        en: ['The sideboard', 'A treasury in the open air.', 'Standing cups, tazzas and gilded dishes rise in tiers on the white cloth. Such a display showed the wealth of the host. Brueghel sets it at the mouth of a cave, as if nature herself were receiving.'] }],
      ['vases', 2900, 2010, 220, 250, 1300, 0.75, [0.66, 0.52], [-640, 330, 540, 430, 0.85, [0, 0, 0]], {
        fr: ['Les vases oubliés au sol', 'Le plus beau est par terre.', 'Un grand vase d’or, un autre décoré de figures colorées, posés parmi les courges et les nénuphars. Pendant ce temps, Achéloüs raconte à Thésée comment celle qu’il aimait fut changée en île.'],
        en: ['Vessels left on the ground', 'The finest are on the floor.', 'A large golden ewer, another vessel decorated with coloured figures, set down among gourds and water lilies. Meanwhile, Acheloüs tells Theseus how the woman he loved was turned into an island.'] }]
    ] },
  { k: 'latour', PW: 3500, PH: 2880, y0: 60, lieu: { fr: 'Lorraine, 1635', en: 'Lorraine, 1635' },   /* Met 60.30 */
    c: { fr: 'Georges de La Tour, La Diseuse de bonne aventure, probablement années 1630. The Metropolitan Museum of Art, New York.', en: 'Georges de La Tour, The Fortune-Teller, probably 1630s. The Metropolitan Museum of Art, New York.' },
    T: [
      ['chaine', 1253, 1277, 260, 360, 1700, 0.65, [0.64, 0.5], [-640, 360, 560, 440, 0.85, [0, 0, 0]], {
        fr: ['La chaîne d’or', 'Tout le tableau est accroché à ce fil.', 'Le jeune homme porte en travers du buste une très longue chaîne d’or, faite de barrettes reliées par des maillons. Il regarde la vieille femme qui lui dit l’avenir. Suivez plutôt la chaîne.'],
        en: ['The gold chain', 'The whole picture hangs on this thread.', 'Across his chest the young man wears a very long gold chain, made of bars joined by links. He is watching the old woman who tells his fortune. Follow the chain instead.'] }],
      ['pince', 2081, 2176, 230, 230, 1200, 0.65, [0.66, 0.5], [-640, 340, 540, 430, 0.85, [0, 0, 0]], {
        fr: ['Le vol', 'Une pince, deux doigts, et la médaille disparaît.', 'La jeune fille au visage si calme est en train de couper la chaîne pour en détacher la médaille d’or. Elle ne regarde pas ses mains : ses yeux surveillent la victime.'],
        en: ['The theft', 'A pair of cutters, two fingers, and the medal is gone.', 'The girl with the calm face is cutting the chain to take its gold medal. She is not looking at her hands: her eyes are on the victim.'] }],
      ['bourse', 863, 2389, 180, 230, 1300, 0.75, [0.36, 0.52], [90, 330, 560, 440, 0.85, [0, 0, 0]], {
        fr: ['La bourse', 'De l’autre côté, une deuxième main.', 'Pendant que l’on coupe la chaîne, une autre femme tire la bourse de sa poche. Une troisième tend déjà la main pour la recevoir. Le jeune homme, lui, n’a rien senti.'],
        en: ['The purse', 'On the other side, a second hand.', 'While the chain is being cut, another woman draws the purse from his pocket. A third already holds out her hand to receive it. The young man has felt nothing.'] }],
      ['perle', 184, 747, 80, 110, 1300, 0.6, [0.2, 0.3], [60, 640, 560, 420, 0.85, [0, 0, 0]], {
        fr: ['La perle', 'Un seul point de lumière.', 'Au bord de la coiffe orange, une perle en goutte pend à l’oreille de la voleuse. La Tour, que l’on connaît pour ses bougies, peint ici le plein jour et lui fait tenir dans une perle.'],
        en: ['The pearl', 'A single point of light.', 'At the edge of the orange headdress, a drop pearl hangs from the thief’s ear. La Tour is known for his candles; here he paints broad daylight and holds it in a pearl.'] }]
    ] },
  { k: 'vanite', PW: 3500, PH: 2885, y0: 0, lieu: { fr: 'Hollande, 1662', en: 'Holland, 1662' },   /* Met 71.19 */
    c: { fr: 'Edwaert Collier, Vanité, 1662. The Metropolitan Museum of Art, New York.', en: 'Edwaert Collier, Vanitas Still Life, 1662. The Metropolitan Museum of Art, New York.' },
    T: [
      ['perles', 1180, 2200, 210, 400, 1500, 0.7, [0.62, 0.52], [-640, 380, 790, 430, 0.6, [0, 1, 0], 420], {
        fr: ['Les perles et le ruban rouge', 'La beauté au bord du vide.', 'Un long rang de perles noué d’un ruban glisse hors de la table. Dans une vanité, tout ce qui brille finira par tomber : c’est la leçon du tableau. Les perles, elles, n’ont jamais été aussi belles.'],
        en: ['Pearls and a red ribbon', 'Beauty at the edge of the void.', 'A long string of pearls tied with a ribbon slips off the table. In a vanitas, everything that shines will fall in the end: that is the lesson of the picture. The pearls have never looked lovelier.'] }],
      ['bague', 928, 2095, 100, 80, 900, 0.7, [0.64, 0.56], [-640, 330, 540, 430, 0.85, [0, 0, 0]], {
        fr: ['La bague signée', 'Le peintre s’est caché dans un bijou.', 'Regardez le chaton de cette chevalière : on y lit E K. Ce sont les initiales de l’artiste, Edwaert Kollier, comme il écrivait souvent son nom. Il a signé son tableau en orfèvre.'],
        en: ['The signed ring', 'The painter is hiding in a jewel.', 'Look at the bezel of this signet ring: it reads E K. These are the artist’s initials, Edwaert Kollier, as he often spelled his name. He signed his painting like a goldsmith.'] }],
      ['montre', 1500, 2060, 190, 200, 1100, 0.7, [0.66, 0.64], [-640, 110, 560, 430, 0.85, [0, 0, 0]], {
        fr: ['La montre ouverte', 'Un bijou qui compte les heures.', 'Couvercle relevé, chaînette et clef pendantes, à côté de quelques pièces d’or. La montre se porte alors comme une parure. Ici, elle rappelle que le temps passe aussi pour ceux qui peuvent se l’offrir.'],
        en: ['The open watch', 'A jewel that counts the hours.', 'Lid raised, chain and key hanging down, beside a few gold coins. At the time a watch was worn as an ornament. Here it is a reminder that time runs out even for those who can afford one.'] }],
      ['coupe', 1860, 1880, 330, 270, 1400, 0.7, [0.64, 0.52], [-640, 340, 540, 430, 0.85, [0, 0, 0]], {
        fr: ['La coupe renversée', 'La fête est finie.', 'Cette coupe d’argent à godrons est couchée sur le côté, son pied ciselé en l’air. Plus personne n’y boira. Derrière elle, un signet porte le mot latin qui donne son titre au tableau : vanitas.'],
        en: ['The overturned cup', 'The feast is over.', 'This lobed silver cup lies on its side, its chased foot in the air. No one will drink from it again. Behind it, a slip of paper bears the Latin word that names the picture: vanitas.'] }]
    ] },
  { k: 'conte', PW: 3500, PH: 2744, y0: 60, lieu: { fr: 'Marseille, 1690', en: 'Marseille, 1690' },   /* Met 2012.542 */
    c: { fr: 'Meiffren Conte, Nature morte aux pièces d’orfèvrerie, aux coquillages et à l’épée, fin du XVIIe siècle. The Metropolitan Museum of Art, New York.', en: 'Meiffren Conte, Still Life with Silver and Gold Plate, Shells, and a Sword, late 17th century. The Metropolitan Museum of Art, New York.' },
    T: [
      ['aiguiere', 945, 988, 440, 480, 1700, 0.65, [0.64, 0.5], [-740, 100, 620, 440, 0.25, [1, 0, 0], 360], {
        fr: ['L’aiguière d’argent', 'Ce qui n’existe plus que peint.', 'Godrons, têtes de femmes, reflets roses du velours : Conte peint le métal comme s’il le ciselait. Tant d’orfèvrerie fut fondue pour payer les guerres de Louis XIV, puis sous la Révolution, que ses tableaux en gardent la mémoire.'],
        en: ['The silver ewer', 'What survives only in paint.', 'Lobes, women’s heads, the pink glow of velvet: Conte paints metal as if he were chasing it. So much plate was melted down to pay for the wars of Louis XIV, then during the Revolution, that his pictures preserve its memory.'] }],
      ['nacre', 1337, 1842, 210, 190, 1300, 0.75, [0.64, 0.6], [-640, 110, 540, 430, 0.85, [0, 0, 0]], {
        fr: ['La coquille de nacre', 'Un bijou que personne n’a taillé.', 'Une grande coquille venue des mers chaudes, posée à côté de l’or. Sa nacre brille autant que le métal. Les collectionneurs du temps l’auraient rangée dans le même cabinet.'],
        en: ['The mother-of-pearl shell', 'A jewel no one has cut.', 'A large shell from warm seas, set beside the gold. Its nacre gleams as brightly as the metal. Collectors of the time would have kept it in the same cabinet.'] }],
      ['epee', 1301, 2080, 420, 130, 1500, 0.8, [0.62, 0.42], [-640, 690, 560, 400, 0.85, [0, 0, 0]], {
        fr: ['La poignée de l’épée', 'L’or que portaient les hommes.', 'La lame est cachée, on ne voit que la poignée d’or ciselé et sa ceinture de cuir. L’épée était, avec la bague, le grand bijou masculin.'],
        en: ['The sword hilt', 'The gold that men wore.', 'The blade is hidden; only the chased gold hilt and its leather belt can be seen. With the ring, the sword was the great masculine jewel.'] }],
      ['coffre', 185, 1581, 200, 270, 1300, 0.5, [0.2, 0.52], [20, 300, 560, 430, 0.85, [0, 0, 0]], {
        fr: ['Le coffret dans l’ombre', 'Il faut s’approcher pour le voir.', 'Tout au bord, dans le noir : un coffret, un rang de grosses perles de pierre et une chaîne d’or qui dépasse. Conte cache les vrais bijoux à l’endroit que l’on regarde en dernier.'],
        en: ['The casket in the shadows', 'You have to come close to see it.', 'At the very edge, in the dark: a casket, a string of large stone beads and a gold chain spilling out. Conte hides the real jewels in the last place one looks.'] }],
      ['plat', 2535, 1249, 560, 600, 1900, 0.7, [0.64, 0.5], [-640, 340, 540, 430, 0.85, [0, 0, 0]], {
        fr: ['Le grand plat', 'Une scène entière battue dans l’argent.', 'Des figures courent tout autour du plat, repoussées au marteau depuis l’envers. Incliné ainsi, il ne sert plus à rien qu’à prendre la lumière.'],
        en: ['The great dish', 'A whole scene beaten into silver.', 'Figures run all around the dish, hammered up from the back. Tilted like this, it has no use left but to catch the light.'] }]
    ] },
  { k: 'delhi', PW: 2756, PH: 3445, y0: 0, lieu: { fr: 'Delhi, 1825', en: 'Delhi, 1825' },   /* Met 825637 */
    c: { fr: 'Audience de l’empereur Akbar Shah II, Inde, 1820-1830. The Metropolitan Museum of Art, New York.', en: 'Durbar of Emperor Akbar Shah II, India, 1820–30. The Metropolitan Museum of Art, New York.' },
    T: [
      ['empereur', 1369, 1210, 200, 250, 1000, 0.5, [0.66, 0.5], [-640, 340, 560, 440, 0.85, [0, 0, 0]], {
        fr: ['L’empereur', 'Il règne encore sur les bijoux.', 'Akbar II porte des rangs de perles, un joyau au turban et une robe tissée d’or. Son pouvoir, lui, est presque entièrement passé aux Britanniques. Le peintre n’en dit rien : la cour brille comme avant.'],
        en: ['The emperor', 'He still reigns over the jewels.', 'Akbar II wears strings of pearls, a jewel in his turban and a robe woven with gold. His power has passed almost entirely to the British. The painter says nothing of it: the court shines as it always did.'] }],
      ['paons', 1369, 701, 330, 130, 1100, 0.4, [0.66, 0.42], [-640, 380, 560, 440, 0.85, [0, 0, 0]], {
        fr: ['Les paons du trône', 'Le souvenir du plus célèbre trône du monde.', 'Deux paons gardent le dais. Ils rappellent le trône du Paon de Shah Jahan, emporté en 1739 par le conquérant persan Nadir Shah. Celui-ci en est sans doute un remplaçant.'],
        en: ['The peacocks of the throne', 'The memory of the most famous throne in the world.', 'Two peacocks guard the canopy. They recall the Peacock Throne of Shah Jahan, carried off in 1739 by the Persian conqueror Nader Shah. This one is probably a replacement.'] }],
      ['prince', 940, 1480, 160, 330, 1000, 0.5, [0.66, 0.44], [-640, 340, 540, 430, 0.85, [0, 0, 0]], {
        fr: ['Le jeune homme couronné', 'Plus paré que l’empereur.', 'Coiffe d’or, colliers de perles, brocart de la tête aux pieds : devant le trône, ce jeune homme est couvert de bijoux. À la cour moghole, la parure dit le rang avant le nom.'],
        en: ['The crowned young man', 'More adorned than the emperor.', 'Golden headdress, pearl necklaces, brocade from head to foot: before the throne, this young man is covered in jewels. At the Mughal court, adornment states rank before name.'] }],
      ['fleurs', 1369, 1646, 270, 140, 1000, 0.5, [0.66, 0.5], [-640, 340, 540, 430, 0.85, [0, 0, 0]], {
        fr: ['Les fleurs du trône', 'Des bouquets qui ne fanent pas.', 'Le socle est couvert de petites plantes fleuries, chacune dans son cadre. Ce motif court partout dans l’art moghol, du marbre incrusté de pierres jusqu’aux bijoux émaillés.'],
        en: ['The flowers of the throne', 'Bouquets that never fade.', 'The base is covered with small flowering plants, each in its own frame. The motif runs all through Mughal art, from marble inlaid with stones to enamelled jewels.'] }]
    ] },
/*FIN*/
  { k: 'fayoum', reserve: 1, PW: 3290, PH: 3722, y0: 60, clair: 1, titre: '.71,.58,.36', titre2: '.2,.14,.09', lieu: { fr: 'Égypte, 130', en: 'Egypt, 130' },                       /* Met 09.181.7 */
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
  { k: 'portinari', reserve: 1, PW: 3160, PH: 2023, y0: 0, x0: 70, lieu: { fr: 'Bruges, 1470', en: 'Bruges, 1470' },                             /* Met 14.40.626-27 */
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
  { k: 'sassetti', reserve: 1, PW: 2665, PH: 3483, y0: 330, lieu: { fr: 'Florence, 1488', en: 'Florence, 1488' },                                /* Met 32.100.71 */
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
  { k: 'cranach', reserve: 1, PW: 2591, PH: 3754, y0: 0, lieu: { fr: 'Saxe, 1530', en: 'Saxony, 1530' },                                         /* Met 11.15 */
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
  { k: 'broglie', reserve: 1, PW: 2844, PH: 3816, y0: 260, lieu: { fr: 'Paris, 1853', en: 'Paris, 1853' },                                       /* Met 1975.1.186 */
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
].filter(function (t) { return !t.reserve; }).sort(function (a, b) { return a.lieu.fr.replace(/\D+/, '') - b.lieu.fr.replace(/\D+/, ''); });
/*CALQUES*/
/* la feuille glissée dans la peinture, étape par étape : [x, y, largeur, hauteur], [largeur, gauche, haut] du texte, le rectangle du tableau couvert par devant-<étape>.webp (ce qui passe devant la feuille), son échelle ; écrit par outils/exporte.py */
window.TB_CALQUES = {
  mages: { collier: [[-753, 260, 690, 500], [385, 48, 50], [862, 1328, 756, 590], 0.923],
    vase: [[-473, 670, 740, 450], [440, 50, 50], [1508, 1424, 731, 570], 0.83],
    roi: [[-413, 695, 940, 395], [400, 293, 42], [1446, 1853, 1129, 664], 1.046],
    sceptre: [[-513, 350, 750, 560], [440, 50, 50], [264, 2686, 931, 732], 1.046],
    sabre: [[-573, 550, 735, 440], [430, 48, 50], [1458, 2982, 807, 535], 0.923] },
  acheloos: { coquilles: [[217, 475, 550, 550], [305, 215, 60], [1096, 534, 614, 729], 0.923],
    aiguiere: [[-323, 60, 700, 560], [440, 95, 27], [2127, 668, 775, 637], 0.923],
    buffet: [[-623, 165, 590, 455], [325, 242, 32], [2503, 871, 471, 384], 0.646],
    vases: [[-513, 550, 710, 440], [390, 190, 62], [2226, 1702, 680, 464], 0.8] },
  latour: { chaine: [[-693, 50, 910, 470], [410, 50, 48], [217, 657, 1098, 617], 1.046],
    pince: [[-663, 700, 1060, 410], [440, 50, 48], [1348, 2130, 886, 480], 0.738],
    bourse: [[-323, 330, 820, 450], [440, 230, 48], [731, 2104, 768, 472], 0.8],
    perle: [[27, 75, 460, 575], [250, 112, 55], [640, 467, 480, 572], 0.8] },
  vanite: { perles: [[-643, 395, 840, 440], [430, 50, 48], [342, 1931, 904, 535], 0.923],
    bague: [[-653, 675, 940, 440], [380, 50, 80], [402, 2007, 598, 376], 0.554],
    montre: [[-313, 210, 850, 480], [440, 50, 48], [1065, 1641, 670, 419], 0.677],
    coupe: [[-643, 350, 800, 470], [420, 48, 48], [1050, 1590, 809, 525], 0.861] },
  conte: { aiguiere: [[-713, 260, 710, 470], [390, 48, 50], [55, 567, 889, 638], 1.046],
    nacre: [[77, 130, 670, 500], [440, 50, 50], [1161, 1321, 644, 512], 0.8],
    epee: [[-253, 480, 810, 570], [440, 50, 160], [823, 1906, 876, 747], 0.923],
    coffre: [[-113, 130, 770, 580], [440, 50, 50], [528, 1136, 728, 576], 0.8],
    plat: [[-733, 140, 840, 475], [390, 48, 50], [1331, 638, 1145, 719], 1.169] },
  delhi: { empereur: [[-468, 270, 665, 480], [410, 80, 48], [878, 968, 495, 381], 0.615],
    paons: [[-693, 250, 820, 490], [410, 48, 48], [677, 486, 649, 426], 0.677],
    prince: [[-413, 470, 720, 460], [430, 50, 48], [483, 1405, 529, 369], 0.615],
    fleurs: [[-273, 715, 840, 385], [450, 200, 45], [998, 1616, 603, 384], 0.615] },
  anglaise: { coiffe: [[-693, 45, 760, 495], [390, 48, 44], [199, 6, 886, 600], 0.984],
    joyau: [[-553, 290, 775, 480], [440, 50, 48], [615, 1453, 647, 438], 0.707],
    poignet: [[-633, 580, 920, 490], [450, 50, 115], [1064, 2547, 782, 539], 0.738],
    rosettes: [[-653, 430, 740, 530], [440, 48, 48], [1158, 1914, 920, 700], 1.046] }
};
/*FIN CALQUES*/
