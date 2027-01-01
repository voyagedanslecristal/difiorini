/* Le cabinet de curiosités, à la place de la Vitrine (pied de la une). Rien ne change sans ?cb=.
   ?cb=3 les deux réunis (demande du 21 décembre 2026) : on voit d'abord le cabinet d'Augsbourg (Melchior Baumgartner, vers 1655, Met),
         dont les tiroirs s'ouvrent l'un après l'autre, une curiosité sortant de chaque côté ; « Tout voir » fait glisser le cabinet
         hors de la scène et amène l'étagère à porcelaines dessinée par Thomas Chippendale (1753, Met), où les dix-sept curiosités
         viennent se poser, chacune de son côté ; « Revenir au cabinet » fait le chemin inverse.
   ?cb=a, b, c l'armoire, la devinette et l'étagère dessinée réunies, et le tableau dans sa propre partie (22 décembre 2026) : voir cabinet-essais.js.
   ?cb=u tout en un : l'armoire seule, un tiroir au hasard, une devinette, et « Tout voir » avec les définitions (22 décembre 2026, au soir).
   ?cb=1 l'étagère seule, ?cb=2 le cabinet seul : les deux propositions d'origine.
   Les trois minéraux (pierre-paysage, pyrite, pallasite) viennent de Wikimedia Commons, sous licence CC BY-SA 3.0 : leur auteur est nommé dans la fiche.
   ?cb=4 et suivants : d'autres orientations, montées par cabinet-essais.js avec les objets, les textes et la fiche d'ici.
   Au clic sur un objet, sa fiche : une feuille de calque se pose sur le cabinet, l'objet y vole en grand, avec son explication.
   Styles : cabinet.css. Images : cabinet/ (détourages, <clef>-s.webp pour le cabinet, <clef>-l.webp pour la fiche). */
(function () {
  var m = location.search.match(/[?&]cb=([0-9a-z])/); if (m && m[1] === '0') return;   /* sans paramètre : la version choisie, u */
  var V = m ? m[1] : 'u', H = document.documentElement, D = 'cabinet/';
  var REU = /[abcvu]/.test(V);                                                              /* les trois réunis : voir cabinet-essais.js */
  H.classList.add('cb', 'cb' + V); if (REU) H.classList.add('cb6', 'cbr'); if (REU || V === '4') H.classList.add('cbt4');
  var VUES = { '1': ['1'], '2': ['2'], '3': ['2', '1'], b: ['2', '1'], c: ['2', '1'], v: ['2', '1'], u: ['2', '1'] }[V];                             /* les vues montées ; la première est celle qu'on voit d'abord */
  function q1(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function nb(s) { return s.replace(/ ([;:?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }
  function ty(s) { return s.replace(/'/g, '\u2019'); }                                   /* l'apostrophe typographique */
  function ex(s) { return esc(s).replace(/\b([IVX]{1,6})e\b/g, '$1<sup>e</sup>'); }      /* XVIIe : le e en exposant */
  var MET = 'The Metropolitan Museum of Art, New York', WK = 'Wikimedia Commons';

  /* clef, largeur et hauteur de l'image, crédit, textes : nom, accroche, explication, cartel */
  var O = [
    ['tete', 659, 814, MET, {
      fr: ['La tête de verre', 'Des yeux ronds contre le mauvais œil.', 'Haute de deux centimètres et demi, cette petite tête se portait en pendentif. Les verriers phéniciens et carthaginois la façonnaient autour d\'une tige, puis posaient un à un les yeux, les oreilles et la coiffe. Son regard écarquillé passait sans doute pour détourner le mauvais sort.', 'Monde phénicien ou carthaginois, milieu du IVe–IIIe siècle av. J.-C. · Verre · H. 2,5 cm'],
      en: ['The glass head', 'Round eyes against the evil eye.', 'Barely an inch high, this little head was worn as a pendant. Phoenician and Carthaginian glassworkers shaped it around a rod, then added the eyes, the ears and the headdress one by one. Its wide stare was probably meant to turn bad luck away.', 'Phoenician or Carthaginian, mid-4th–3rd century BCE · Glass · H. 2.5 cm'] }],
    ['agate', 725, 873, MET, {
      fr: ['Le camée au clair de lune', 'La pierre a fourni le ciel.', 'Alessandro Masnago, graveur milanais que recherchait l\'empereur Rodolphe II, choisissait ses agates pour leurs veines et leurs couleurs. Ici, les couches claires de la pierre deviennent des nuages et une nuit de lune au-dessus d\'une bergère endormie. Une part du tableau était déjà dans la pierre.', 'Alessandro Masnago, Milan, probablement fin du XVIe siècle · Agate · 7,8 × 6,5 cm'],
      en: ['The moonlit cameo', 'The stone supplied the sky.', 'Alessandro Masnago, a Milanese gem engraver sought after by Emperor Rudolf II, chose his agates for their veins and colours. Here the pale layers of the stone become clouds and a moonlit night above a sleeping shepherdess. Part of the picture was already in the stone.', 'Alessandro Masnago, Milan, probably late 16th century · Agate · 7.8 × 6.5 cm'] }],
    ['maison', 564, 815, MET, {
      fr: ['La bague maison', 'Une maison au doigt, le temps d\'un mariage.', 'Trop haute pour être portée tous les jours, elle ne servait que pendant la cérémonie, quand le marié la passait au doigt de la mariée. Le petit édifice évoque le foyer que fondent les époux, peut-être aussi le Temple de Jérusalem. Sa date reste discutée : XVIIe ou XIXe siècle.', 'Bague de mariage juive, XVIIe ou XIXe siècle · Or, émail · H. 4,4 cm'],
      en: ['The house ring', 'A house on the finger, for the length of a wedding.', 'Too tall for everyday wear, it was used only during the ceremony, when the groom placed it on the bride\'s finger. The little building stands for the home the couple will make, perhaps also for the Temple of Jerusalem. Its date is still debated: 17th or 19th century.', 'Jewish betrothal ring, 17th or 19th century · Gold, enamel · H. 4.4 cm'] }],
    ['araignees', 1400, 1081, MET, {
      fr: ['L\'ornement aux araignées', 'Six araignées d\'or devant la bouche.', 'Suspendu à la cloison du nez, cet ornement cachait la bouche de celui qui le portait. Six araignées d\'or y guettent, pattes écartées. Sur la côte nord du Pérou, les Moche semblent avoir lié l\'araignée, qui capture et vide ses proies, au sacrifice des prisonniers.', 'Culture moche, côte nord du Pérou, 200–900 · Or, argent, coquillage, pierre · 6,7 × 8,6 cm'],
      en: ['The spider nose ornament', 'Six gold spiders in front of the mouth.', 'Hung from the septum of the nose, this ornament hid its wearer\'s mouth. Six gold spiders wait on it, legs spread. On the north coast of Peru, the Moche seem to have linked the spider, which traps and drains its prey, to the sacrifice of prisoners.', 'Moche, north coast of Peru, 200–900 CE · Gold, silver, shell, stone · 6.7 × 8.6 cm'] }],
    ['neptune', 682, 1400, MET, {
      fr: ['Neptune et le monstre', 'Une perle manquée devenue monstre marin.', 'Une perle baroque est une perle irrégulière, qu\'on aurait pu juger manquée. Les orfèvres de la fin de la Renaissance en ont fait un jeu : chercher dans chaque bosse un animal ou un corps. Ici, la perle devient le monstre marin que chevauche Neptune, entre rubis et diamants.', 'Début du XVIIe siècle · Perle baroque, or émaillé, rubis, diamants, perles · H. 11,1 cm'],
      en: ['Neptune and the monster', 'A failed pearl turned sea monster.', 'A baroque pearl is an irregular pearl, one that might have been judged a failure. Late Renaissance goldsmiths made a game of it, looking in each bump for an animal or a body. Here the pearl becomes the sea monster that Neptune rides, among rubies and diamonds.', 'Early 17th century · Baroque pearl, enamelled gold, rubies, diamonds, pearls · H. 11.1 cm'] }],
    ['amants', 448, 1400, MET, {
      fr: ['Les amants et la Mort', 'On le retourne : la jeunesse a disparu.', 'Ce grain d\'ivoire terminait un chapelet. D\'un côté, deux amants ; de l\'autre, une tête de mort. En le faisant tourner entre ses doigts pendant la prière, on se rappelait que la beauté et l\'amour passent. Une émeraude pend à son extrémité.', 'Nord de la France ou Pays-Bas du Sud, vers 1500–1525 · Ivoire, émeraude, monture en métal doré · H. 13,6 cm'],
      en: ['The Lovers and Death', 'Turn it over: youth is gone.', 'This ivory bead ended a rosary. On one side, two lovers; on the other, a death\'s head. Turning it between the fingers during prayer was a reminder that beauty and love pass. An emerald hangs from its tip.', 'Northern France or Southern Netherlands, ca. 1500–1525 · Ivory, emerald, gilded metal mount · H. 13.6 cm'] }],
    ['paesina', 1188, 457, 'Gpierlu, CC BY-SA 3.0, ' + WK, {
      fr: ['La pierre-paysage', 'Un tableau que personne n\'a peint.', 'Aucun pinceau n\'est passé ici. Ce calcaire des environs de Florence s\'est fissuré, puis des oxydes de fer et de manganèse ont dessiné dans ses failles des falaises, des ruines et un ciel. Les cabinets de curiosités en raffolaient ; des peintres y ajoutaient parfois de petits personnages.', 'Pietra paesina, Toscane · Calcaire · 26 × 9,5 cm'],
      en: ['The landscape stone', 'A picture nobody painted.', 'No brush has touched it. This limestone from the hills around Florence cracked, and iron and manganese oxides then drew cliffs, ruins and a sky along its fractures. Cabinets of curiosities loved it; painters sometimes added small figures.', 'Pietra paesina, Tuscany · Limestone · 26 × 9.5 cm'] }],
    ['goa', 1400, 763, MET, {
      fr: ['La pierre de Goa', 'Une pierre que l\'on buvait.', 'Ce n\'est pas une pierre, c\'est un remède. À Goa, les jésuites pétrissaient du bézoard, des pierres précieuses broyées, du corail, des perles et du musc, puis doraient la boule. On en râpait un peu dans une boisson contre les poisons et les fièvres. D\'où cet écrin d\'or ajouré, digne d\'un joyau.', 'Probablement Goa, Inde, fin du XVIIe–début du XVIIIe siècle · Or ajouré et repoussé · Pierre : diam. 3 cm'],
      en: ['The Goa stone', 'A stone you drank.', 'It is not a stone but a remedy. In Goa, Jesuits kneaded bezoar, crushed gems, coral, pearls and musk into a ball, then gilded it. A little was scraped into a drink against poison and fever. Hence this pierced gold case, worthy of a jewel.', 'Probably Goa, India, late 17th–early 18th century · Pierced and repoussé gold · Stone: diam. 3 cm'] }],
    ['noix', 1027, 1400, MET, {
      fr: ['La noix de prière', 'Une cathédrale dans une boule de buis.', 'Fermée, c\'est une boule de buis qui tient dans la paume. Ouverte, elle montre l\'Adoration des Mages et la Crucifixion, peuplées de figures de quelques millimètres. Il a fallu des scanners, en 2016, pour comprendre comment ces scènes avaient été taillées puis assemblées.', 'Pays-Bas, début du XVIe siècle · Buis · Fermée : 5,8 cm ; ouverte : 11,2 cm'],
      en: ['The prayer nut', 'A cathedral inside a boxwood ball.', 'Closed, it is a boxwood ball that fits in the palm. Open, it shows the Adoration of the Magi and the Crucifixion, crowded with figures a few millimetres high. It took scanners, in 2016, to understand how these scenes were carved and then assembled.', 'Netherlandish, early 16th century · Boxwood · Closed: 5.8 cm; open: 11.2 cm'] }],
    ['labret', 1223, 1062, MET, {
      fr: ['Le serpent de lèvre', 'Un bijou pour la lèvre, dont la langue bouge.', 'Les seigneurs mexicas portaient ce serpent sous la lèvre inférieure, à travers la chair percée. Sa langue fourchue est mobile : elle oscillait à chaque mouvement de celui qui parlait. Presque tout l\'or aztèque a été fondu par les conquérants ; celui-ci a survécu.', 'Mexica (aztèque), Mexique central, 1325–1521 · Or · H. 6,7 cm'],
      en: ['The lip serpent', 'A jewel for the lip, with a tongue that moves.', 'Mexica lords wore this serpent below the lower lip, through the pierced flesh. Its forked tongue is hinged and swung with every movement of the speaker. Almost all Aztec gold was melted down by the conquerors; this piece survived.', 'Mexica (Aztec), Central Mexico, 1325–1521 CE · Gold · H. 6.7 cm'] }],
    ['crane', 861, 973, MET, {
      fr: ['La montre crâne', 'Elle donne l\'heure, et rappelle la dernière.', 'Pour lire l\'heure, il faut ouvrir la mâchoire. Ces montres en forme de crâne rappelaient à leur propriétaire que chaque heure le rapprochait de la dernière. Le mouvement, signé Isaac Penard, date de 1650 environ ; le crâne d\'argent a été refait vers 1810–1820.', 'Mouvement d\'Isaac Penard, vers 1650 ; boîtier vers 1810–1820 · Argent · H. 5,1 cm'],
      en: ['The skull watch', 'It tells the time, and recalls the last hour.', 'To read the time, you open the jaw. Skull watches reminded their owners that every hour brought them closer to the last. The movement, signed Isaac Penard, dates from about 1650; the silver skull was remade around 1810–20.', 'Movement by Isaac Penard, ca. 1650; case ca. 1810–20 · Silver · H. 5.1 cm'] }],
    ['grenouille', 1205, 845, MET, {
      fr: ['La grenouille automate', 'Sous l\'émail, un mécanisme d\'horloger.', 'Vers 1820, les ateliers suisses fabriquaient pour une clientèle princière, jusqu\'en Chine, des animaux précieux qui s\'animaient une fois remontés : chenilles, souris, oiseaux chanteurs. Cette grenouille d\'or émaillé, aux yeux de rubis, cache le sien dans six centimètres.', 'Suisse, vers 1820 · Or, émail, diamants, rubis · L. 6,2 cm'],
      en: ['The clockwork frog', 'Under the enamel, a watchmaker\'s movement.', 'Around 1820, Swiss workshops made precious animals for princely clients as far away as China: caterpillars, mice and singing birds that came to life once wound. This enamelled gold frog with ruby eyes hides its mechanism in six centimetres.', 'Swiss, ca. 1820 · Gold, enamel, diamonds, rubies · L. 6.2 cm'] }],
    ['pyrite', 641, 835, 'JJ Harrison, CC BY-SA 3.0, ' + WK, {
      fr: ['Les cubes de pyrite', 'Aucune main ne les a taillés.', 'Ni scie ni polissoir : ces cubes aux arêtes vives ont poussé ainsi, dans la marne de Navajún, en Espagne. La pyrite est un sulfure de fer qui cristallise volontiers en cubes. Son éclat lui a valu son surnom, l\'or des fous.', 'Navajún, La Rioja, Espagne · Pyrite sur marne'],
      en: ['The pyrite cubes', 'No hand cut them.', 'No saw, no polishing wheel: these sharp-edged cubes grew this way, in the marl of Navajún, in Spain. Pyrite is an iron sulphide that readily crystallises as cubes. Its shine earned it the nickname fool\'s gold.', 'Navajún, La Rioja, Spain · Pyrite on marl'] }],
    ['oeil', 1011, 1386, MET, {
      fr: ['L\'œil d\'amant', 'Un portrait réduit à un regard.', 'Vers 1785, le prince de Galles envoie à Maria Fitzherbert, qu\'il ne peut épouser ouvertement, le portrait de son seul œil. La mode gagne l\'Angleterre : on porte sur soi un regard aimé que nul autre ne reconnaît. Celui-ci flotte dans les nuages, peut-être en souvenir d\'un disparu ; une mèche de cheveux est logée au revers.', 'Probablement Grande-Bretagne, vers 1840 · Aquarelle sur ivoire, or, émail bleu, semences de perles, pierres, cheveux · 6,4 × 4,6 cm'],
      en: ['The lover\'s eye', 'A portrait reduced to a gaze.', 'Around 1785 the Prince of Wales sent Maria Fitzherbert, whom he could not openly marry, a portrait of his eye alone. The fashion spread across England: people wore a beloved gaze that no one else could recognise. This one floats among clouds, perhaps in memory of someone lost; a lock of hair is set in the back.', 'Probably British, ca. 1840 · Watercolour on ivory, gold, blue enamel, seed pearls, stones, hair · 6.4 × 4.6 cm'] }],
    ['pallasite', 1251, 918, 'Captmondo, CC BY-SA 3.0, ' + WK, {
      fr: ['La pallasite', 'Des péridots tombés du ciel.', 'Cette tranche vient d\'une météorite trouvée à Esquel, en Argentine. Dans le métal, fer et nickel, sont pris des cristaux d\'olivine : la matière même du péridot des joailliers. Ils se sont formés dans un astéroïde il y a environ 4,5 milliards d\'années, avant de tomber sur Terre.', 'Météorite d\'Esquel, Chubut, Argentine · Fer-nickel et olivine'],
      en: ['The pallasite', 'Peridots fallen from the sky.', 'This slice comes from a meteorite found at Esquel, in Argentina. Olivine crystals, the very material of the jeweller\'s peridot, are caught in its iron-nickel metal. They formed inside an asteroid some 4.5 billion years ago, before falling to Earth.', 'Esquel meteorite, Chubut, Argentina · Iron-nickel and olivine'] }],
    ['berlin', 1247, 1323, MET, {
      fr: ['Le fer de Berlin', 'J\'ai donné de l\'or pour du fer.', 'En 1813, la Prusse en guerre contre Napoléon demande à ses sujets leurs bijoux d\'or. En échange, ils reçoivent des parures de fonte noire, fines comme de la dentelle, parfois marquées « J\'ai donné de l\'or pour du fer ». Porter du fer devient une fierté, puis une mode dans toute l\'Europe.', 'Vers 1815 · Fer, acier, argent patiné · L. 47 cm'],
      en: ['Berlin iron', 'I gave gold for iron.', 'In 1813 Prussia, at war with Napoleon, asked its subjects for their gold jewellery. In exchange they received ornaments of black cast iron, fine as lace, sometimes inscribed “I gave gold for iron”. Wearing iron became a matter of pride, then a fashion across Europe.', 'ca. 1815 · Iron, steel, patinated silver · L. 47 cm'] }],
    ['tigre', 1145, 989, MET, {
      fr: ['Les griffes de tigre', 'Le courage du tigre, monté sur or.', 'En Inde, les griffes de tigre montées en or passaient pour donner à qui les portait la force de l\'animal et pour écarter le danger. Elles alternent ici avec des rubis, des émeraudes et des diamants. Le commerce de ces griffes est aujourd\'hui interdit.', 'Inde, vers le XIXe siècle · Or, rubis, émeraudes, diamants, spinelles, griffes de tigre · L. 39,1 cm'],
      en: ['The tiger claws', 'The tiger\'s courage, set in gold.', 'In India, tiger claws mounted in gold were believed to give the wearer the animal\'s strength and to keep danger away. Here they alternate with rubies, emeralds and diamonds. Trade in such claws is now banned.', 'India, ca. 19th century · Gold, rubies, emeralds, diamonds, spinels, tiger claws · L. 39.1 cm'] }]
  ];
  var UI = {
    fr: { t: 'Cabinet', l: 'Cabinet de curiosités', i0: 'Dix-sept curiosités', i1: 'Cliquez sur l\'une d\'elles pour savoir ce que c\'est.', n: 'Curiosité {i} sur {n}', p: 'Précédente', s: 'Suivante', x: 'Fermer', ph: 'Photographie (détourée) : ', b1: 'Tout voir', b2: 'Revenir à l\'armoire',
      c1: 'Étagère à porcelaines dessinée par Thomas Chippendale en 1753. ' + MET + '.', c2: 'Cabinet de Melchior Baumgartner, Augsbourg, vers 1655–1659. ' + MET + '.' },
    en: { t: 'Cabinet', l: 'Cabinet of curiosities', i0: 'Seventeen curiosities', i1: 'Click one of them to learn what it is.', n: 'Curiosity {i} of {n}', p: 'Previous', s: 'Next', x: 'Close', ph: 'Photograph (cut out): ', b1: 'See everything', b2: 'Back to the cabinet',
      c1: 'China shelf drawn by Thomas Chippendale in 1753. ' + MET + '.', c2: 'Cabinet by Melchior Baumgartner, Augsburg, ca. 1655–59. ' + MET + '.' }
  };
  var IX = {}; O.forEach(function (o, i) { IX[o[0]] = i; });

  /* ?cb=1 : la place de chaque objet sur l'étagère, en unités du dessin (largeur 1600) : centre, p = posé (y du plateau) ou s = suspendu (y du haut), hauteur, côté d'entrée */
  var GW = 1600, GH = 1300;
  var PA = { tete: [182, 'p', 443, 150, -1], agate: [1445, 'p', 443, 150, 1], maison: [182, 'p', 698, 185, -1], araignees: [1445, 'p', 698, 130, 1], neptune: [182, 's', 727, 285, -1], amants: [1445, 's', 727, 290, 1],
    paesina: [477, 'p', 564, 104, -1], goa: [1150, 'p', 564, 114, 1], noix: [813, 'p', 564, 262, -1], labret: [477, 'p', 786, 165, -1], crane: [813, 'p', 786, 168, 1], grenouille: [1150, 'p', 786, 165, 1],
    pyrite: [477, 'p', 1055, 205, -1], oeil: [813, 's', 813, 200, -1], pallasite: [1150, 'p', 1055, 190, 1], berlin: [440, 's', 1088, 178, -1], tigre: [1190, 's', 1088, 168, 1] };
  /* ?cb=2 : les tiroirs et les portes du cabinet, en fractions de la photographie (gauche, haut, largeur, hauteur), côté où sort la curiosité, ordre d'ouverture */
  var KW = 2285, KH = 1608, r5 = [[262, 348], [362, 455], [468, 560], [573, 665], [680, 772]];
  function tg(i) { return [414, r5[i][0], 176, r5[i][1] - r5[i][0]]; } function td(i) { return [900, r5[i][0], 176, r5[i][1] - r5[i][0]]; }
  var TI = { labret: [tg(2), -1], crane: [[655, 405, 180, 260], 1], oeil: [[660, 685, 175, 87], -1], grenouille: [td(2), 1], neptune: [[378, 897, 145, 43], -1], noix: [[791.9, 49.1, 78.2, 47.8], 1], pyrite: [tg(3), -1], pallasite: [td(3), 1],
    tete: [tg(0), -1], agate: [td(0), 1], maison: [tg(1), -1], araignees: [td(1), 1], berlin: [tg(4), -1], tigre: [td(4), 1], paesina: [[791.6, 106.3, 79.2, 47.1], -1], goa: [[572, 897, 348, 43], 1], amants: [[970, 897, 147, 43], 1] };
  var SEQ = ['labret', 'crane', 'oeil', 'grenouille', 'neptune', 'noix', 'pyrite', 'pallasite', 'tete', 'agate', 'maison', 'araignees', 'berlin', 'tigre', 'paesina', 'goa', 'amants'];

  /* ───── la fiche : une feuille de calque posée sur le cabinet. B.source(k) rend l'image d'où l'objet s'envole ───── */
  function fiche(B) {
    var v = B.v, u = B.u, tx = B.tx;
    var fi = document.createElement('div'); fi.className = 'cb-fi'; fi.setAttribute('role', 'dialog'); fi.setAttribute('aria-label', u.l); fi.hidden = true;
    fi.innerHTML = '<div class="cb-fe"></div><button type="button" class="cb-x" aria-label="' + u.x + '"></button><div class="cb-im"></div><div class="cb-tx"><p class="cb-no"></p><h3></h3><p class="cb-ac"></p><p class="cb-ex"></p><p class="cb-me"></p><p class="cb-ph"></p><p class="cb-nv"><button type="button" class="cb-pr">' + u.p + '</button><button type="button" class="cb-su">' + u.s + '</button></p></div>';
    v.appendChild(fi);
    var vol = document.createElement('img'); vol.className = 'cb-vol'; vol.alt = ''; vol.hidden = true; v.appendChild(vol);
    var cur = -1, tf = 0;
    function kz() { var r = v.getBoundingClientRect(); return r.width / v.offsetWidth || 1; }
    function rel(e) { var r = e.getBoundingClientRect(), a = v.getBoundingClientRect(), k = kz(); return { x: (r.left - a.left) / k, y: (r.top - a.top) / k, w: r.width / k, h: r.height / k }; }
    function porte(k) { var s = B.source(k); return s && (s.closest('button') || s); }
    function remplir(i) { var o = O[i], t = tx(o);
      q1('.cb-no', fi).textContent = nb(u.n.replace('{i}', i + 1).replace('{n}', O.length)); q1('h3', fi).textContent = t[0]; q1('.cb-ac', fi).textContent = t[1]; q1('.cb-ex', fi).innerHTML = ex(t[2]); q1('.cb-me', fi).innerHTML = ex(t[3]);
      q1('.cb-ph', fi).textContent = (o[3] !== MET ? nb(u.ph) : '') + o[3] + '.';
      var bx = q1('.cb-im', fi); bx.style.setProperty('--ar', o[1] / o[2]); }
    function cible(i) { var o = O[i], bx = q1('.cb-im', fi), W = bx.offsetWidth, Hh = bx.offsetHeight, ar = o[1] / o[2], w = Math.min(W, Hh * ar), hh = w / ar;
      return { x: fi.offsetLeft + bx.offsetLeft + (W - w) / 2, y: fi.offsetTop + bx.offsetTop + (Hh - hh) / 2, w: w, h: hh }; }
    function poser(c) { vol.style.left = c.x + 'px'; vol.style.top = c.y + 'px'; vol.style.width = c.w + 'px'; vol.style.height = c.h + 'px'; }
    function grande(i) { var o = O[i], g = new Image(); g.onload = function () { if (cur === i) vol.src = g.src; }; g.src = D + o[0] + '-l.webp'; }
    function cacher(k, oui) { var b = porte(k); if (b) b.classList.toggle('cb-pris', oui); }
    /* téléphone : le bloc s'allonge s'il est plus court que la feuille */
    function loger() { v.style.minHeight = innerWidth < 760 ? fi.offsetTop + fi.offsetHeight + 24 + 'px' : ''; }
    function ouvrir(k) {
      var i = IX[k]; if (i == null) return; clearTimeout(tf);
      if (cur >= 0) { cacher(O[cur][0], false); cur = i; remplir(i); loger(); vol.classList.add('cb-ch'); setTimeout(function () { vol.src = D + O[i][0] + '-s.webp'; poser(cible(i)); vol.style.transform = ''; grande(i); cacher(O[i][0], true); requestAnimationFrame(function () { vol.classList.remove('cb-ch'); }); }, 240); fi.classList.add('cb-tr'); setTimeout(function () { fi.classList.remove('cb-tr'); }, 260); return; }
      cur = i; remplir(i); fi.hidden = false;
      /* la feuille se place au milieu de ce qu'on voit du bloc */
      var a = v.getBoundingClientRect(), k2 = kz(), vh = innerHeight, hF = fi.offsetHeight, mid = ((Math.max(a.top, 0) + Math.min(a.bottom, vh)) / 2 - a.top) / k2, top = Math.max(8, Math.min(v.offsetHeight - hF - 8, mid - hF / 2 + 18));
      fi.style.top = top + 'px'; loger();
      var haut = a.top + top * k2 - 60; if (haut < 0) scrollBy({ top: haut, behavior: 'smooth' });   /* petit écran : le haut de la feuille ne reste pas sous la barre */
      var src = B.source(k), c = cible(i); vol.hidden = false; vol.src = D + O[i][0] + '-s.webp'; poser(c); vol.classList.add('cb-sans');
      if (src) { var s = rel(src); vol.style.transform = 'translate(' + (s.x - c.x) + 'px,' + (s.y - c.y) + 'px) scale(' + (s.w / c.w) + ')'; } else vol.style.transform = 'scale(.9)';
      cacher(k, true); void vol.offsetWidth; vol.classList.remove('cb-sans');
      requestAnimationFrame(function () { v.classList.add('cb-ouv'); vol.style.transform = ''; }); grande(i);
      setTimeout(function () { var x = q1('.cb-x', fi); if (x) x.focus({ preventScroll: true }); }, 60);
    }
    function fermer() {
      if (cur < 0) return; var k = O[cur][0], s = B.source(k), c = cible(cur); v.classList.remove('cb-ouv');
      if (s) { var r = rel(s); vol.style.transform = 'translate(' + (r.x - c.x) + 'px,' + (r.y - c.y) + 'px) scale(' + (r.w / c.w) + ')'; } else vol.style.opacity = 0;
      var b = porte(k); cur = -1;
      tf = setTimeout(function () { vol.hidden = true; vol.style.opacity = ''; vol.style.transform = ''; if (b) b.classList.remove('cb-pris'); fi.hidden = true; v.style.minHeight = ''; if (b && b.focus) b.focus({ preventScroll: true }); }, 620);
    }
    function pas(d) { if (cur < 0) return; var n = O.length, i = cur; do { i = (i + d + n) % n; } while (i !== cur && B.absent && B.absent(O[i][0])); if (i !== cur) ouvrir(O[i][0]); }
    q1('.cb-x', fi).addEventListener('click', fermer); q1('.cb-pr', fi).addEventListener('click', function () { pas(-1); }); q1('.cb-su', fi).addEventListener('click', function () { pas(1); });
    v.addEventListener('keydown', function (e) { if (cur < 0) return; if (e.key === 'Escape') { fermer(); e.stopPropagation(); } if (e.key === 'ArrowRight') pas(1); if (e.key === 'ArrowLeft') pas(-1); });
    v.addEventListener('click', function (e) { if (cur >= 0 && !e.target.closest('.cb-fi') && !e.target.closest('.cb-o,.cb-ti,.cb-cu,.cb-bt,[data-cb]')) fermer(); });
    vol.addEventListener('click', function () { if (cur >= 0) pas(1); });
    B.fi = fi; B.kz = kz; B.rel = rel; B.ouvrir = ouvrir; B.fermer = fermer; B.pas = pas; B.cur = function () { return cur; };
    window.CB_OUVRIR = ouvrir; window.CB_FERMER = fermer; window.CB_PAS = pas;
  }

  /* ───── l'étagère de Chippendale : les objets viennent se poser quand on arrive ; survol = l'étiquette au bord du plateau ───── */
  function vueEtagere(B, retour) {
    var u = B.u, tx = B.tx, el = document.createElement('div'); el.className = 'cb-vue cb-v1';
    var h = '<div class="cb-sc cb-et" style="--gr:' + (GH / GW) + '"><img class="cb-dz" src="' + D + 'etagere.webp" width="2791" height="2602" alt="" loading="lazy" decoding="async">';
    O.forEach(function (o, i) { var p = PA[o[0]], hh = p[3], ww = hh * o[1] / o[2], x = p[0] - ww / 2, y = p[1] === 'p' ? p[2] - hh : p[2], t = tx(o);
      h += '<button type="button" class="cb-o cb-' + p[1] + '" data-k="' + o[0] + '" data-c="' + p[4] + '" aria-label="' + esc(t[0]) + '" style="left:' + (x / GW * 100).toFixed(3) + '%;top:' + (y / GH * 100).toFixed(3) + '%;width:' + (ww / GW * 100).toFixed(3) + '%;--i:' + i + ';--c:' + p[4] + '"><span class="cb-om"></span><img src="' + D + o[0] + '-s.webp" width="' + o[1] + '" height="' + o[2] + '" alt="" loading="lazy" decoding="async" draggable="false">' + (p[2] > 1080 ? '' : '<span class="cb-eq"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></span>') + '</button>'; });
    h += '<div class="cb-lg" aria-live="polite"><p class="cb-l0 on"><b>' + esc(nb(u.i0)) + '</b><span>' + esc(nb(u.i1)) + '</span></p>' + O.map(function (o) { var t = tx(o); return PA[o[0]][2] > 1080 ? '<p data-k="' + o[0] + '"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></p>' : ''; }).join('') + '</div><p class="cb-cr">' + u.c1.split(MET).map(function (x) { return esc(nb(x)); }).join('<br>' + esc(MET)) + '</p><span class="cb-sol"></span></div>';
    if (retour) h += '<p class="cb-tv"><button type="button" class="cb-bt cb-re">' + esc(nb(u.b2)) + '</button></p>';
    el.innerHTML = h; B.wr.appendChild(el);
    var sc = q1('.cb-sc', el), lgd = q1('.cb-lg', sc), la = true;
    function centre() { if (el.scrollWidth > el.clientWidth + 4) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }   /* téléphone : l'étagère se parcourt du doigt, on part du milieu */
    function sur(k) { sc.classList.toggle('cb-sur', !!k); $('.cb-o', sc).forEach(function (b) { b.classList.toggle('cb-on', b.dataset.k === k); }); var c = k && q1('p[data-k="' + k + '"]', lgd); $('p', lgd).forEach(function (p) { p.classList.toggle('on', c ? p === c : p.classList.contains('cb-l0')); }); }
    $('.cb-o', sc).forEach(function (b) { var k = b.dataset.k;
      b.addEventListener('mouseenter', function () { sur(k); }); b.addEventListener('mouseleave', function () { sur(''); }); b.addEventListener('focus', function () { sur(k); }); b.addEventListener('blur', function () { sur(''); });
      b.addEventListener('click', function (e) { e.stopPropagation(); B.ouvrir(k); }); });
    function arrive() { if (!la || el.hidden) return; var r = sc.getBoundingClientRect(), vh = innerHeight; if (r.top < vh * .72 && r.bottom > 0) sc.classList.add('cb-la'); else if (r.top > vh * 1.05) sc.classList.remove('cb-la'); }
    addEventListener('scroll', arrive, { passive: true }); addEventListener('resize', arrive); centre();
    window.CB_SUR = sur; window.CB_LA = function (b) { sc.classList.toggle('cb-la', !!b); };
    return { el: el, sc: sc, source: function (k) { return q1('.cb-o[data-k="' + k + '"] img', sc); },
      entrer: function () { la = true; sc.classList.remove('cb-part'); centre(); arrive(); },
      sortir: function () { la = false; sur(''); sc.classList.add('cb-part'); sc.classList.remove('cb-la'); } };
  }

  /* ───── le cabinet d'Augsbourg : les tiroirs s'ouvrent l'un après l'autre, une curiosité de chaque côté ───── */
  function vueCabinet(B, tout, muet) {
    var u = B.u, tx = B.tx, el = document.createElement('div'); el.className = 'cb-vue cb-v2';
    var h = '<div class="cb-sc cb-ks" style="--kr:' + (KH / KW) + '"><div class="cb-co cb-g" data-c="-1"></div><div class="cb-mb"><img class="cb-kp" src="' + D + (innerWidth < 760 ? 'kunstschrank-m' : 'kunstschrank') + '.webp" width="' + KW + '" height="' + KH + '" alt="" loading="lazy" decoding="async">';
    function place(t) { var f = 2285 / 1500, x = t[0] * f / KW, y = t[1] * f / KH, w = t[2] * f / KW, hh = t[3] * f / KH;
      return ['left:' + (x * 100).toFixed(3) + '%;top:' + (y * 100).toFixed(3) + '%;width:' + (w * 100).toFixed(3) + '%;height:' + (hh * 100).toFixed(3) + '%', 'background-size:' + (100 / w).toFixed(2) + '% ' + (100 / hh).toFixed(2) + '%;background-position:' + (x / (1 - w) * 100).toFixed(3) + '% ' + (y / (1 - hh) * 100).toFixed(3) + '%']; }
    SEQ.forEach(function (k) { var p = place(TI[k][0]), o = O[IX[k]];
      h += '<button type="button" class="cb-ti' + (k === 'crane' ? ' cb-po' : /^(noix|paesina)$/.test(k) ? ' cb-pt' : '') + '" data-k="' + k + '" data-c="' + TI[k][1] + '" aria-label="' + esc(tx(o)[0]) + '" style="' + p[0] + '"><span class="cb-fa" style="' + p[1] + '"></span></button>'; });
    h += '</div><div class="cb-co cb-d" data-c="1"></div></div><p class="cb-cr cb-crs"><span>' + u.c2.split(MET).map(function (x) { return esc(nb(x)); }).join('<br>' + esc(MET)) + '</span></p><span class="cb-sol"></span>' + (tout ? '<p class="cb-tv"><button type="button" class="cb-bt cb-to">' + esc(nb(u.b1)) + '</button></p>' : '');
    el.innerHTML = h; B.wr.appendChild(el);
    var sc = q1('.cb-sc', el), co = { '-1': q1('.cb-g', sc), '1': q1('.cb-d', sc) }, ouv = { '-1': '', '1': '' }, pos = 0, pause = false, tm = 0, actif = true, tv = 0;
    function tiroir(k) { return q1('.cb-ti[data-k="' + k + '"]', sc); }
    function montrer(k) {
      var c = String(TI[k][1]), bx = co[c], o = O[IX[k]], t = tx(o); if (ouv[c] === k) return;
      if (ouv[c]) { var a = tiroir(ouv[c]); if (a) a.classList.remove('cb-op'); }
      ouv[c] = k; var ti = tiroir(k); ti.classList.add('cb-op');
      $('.cb-cu', bx).forEach(function (e) { e.classList.add('cb-so'); setTimeout(function () { e.remove(); }, 520); });
      var cu = document.createElement('div'); cu.className = 'cb-cu cb-en'; cu.dataset.k = k;
      cu.innerHTML = '<button type="button" aria-label="' + esc(t[0]) + '"><img src="' + D + k + '-l.webp" width="' + o[1] + '" height="' + o[2] + '" alt="" decoding="async" draggable="false" style="--ar:' + (o[1] / o[2]) + '"></button><p class="cb-cn">' + esc(t[0]) + '</p><p class="cb-ca">' + esc(t[1]) + '</p>';
      bx.appendChild(cu);
      var im = q1('img', cu), ri = im.getBoundingClientRect(), rt = ti.getBoundingClientRect(), k2 = B.kz();
      im.style.transform = 'translate(' + ((rt.left + rt.width / 2 - ri.left - ri.width / 2) / k2) + 'px,' + ((rt.top + rt.height / 2 - ri.top - ri.height / 2) / k2) + 'px) scale(.08)';
      void im.offsetWidth; requestAnimationFrame(function () { cu.classList.remove('cb-en'); im.style.transform = ''; });
      q1('button', cu).addEventListener('click', function (e) { e.stopPropagation(); B.ouvrir(k); });
    }
    function suivant() { montrer(SEQ[pos % SEQ.length]); pos++; [0, 1].forEach(function (d) { new Image().src = D + SEQ[(pos + d) % SEQ.length] + '-l.webp'; }); }
    function tic() { clearTimeout(tm); tm = setTimeout(function () { var r = sc.getBoundingClientRect(); if (actif && !pause && B.cur() < 0 && r.top < innerHeight * .8 && r.bottom > innerHeight * .2) suivant(); tic(); }, 3400); }
    if (muet) return { el: el, sc: sc, tiroir: tiroir, place: place, source: function () { return null; }, entrer: function () { el.classList.remove('cb-loin'); setTimeout(function () { el.classList.remove('cb-vide'); }, 950); }, sortir: function () { el.classList.add('cb-loin', 'cb-vide'); } };                                      /* l'armoire seule : ses tiroirs sont menés par cabinet-essais.js */
    $('.cb-ti', sc).forEach(function (b) { var k = b.dataset.k;
      var ti = 0; /* on ouvre seulement si la souris s'arrête sur le tiroir, pas quand elle ne fait que passer */
      b.addEventListener('mouseenter', function () { clearTimeout(ti); ti = setTimeout(function () { if (actif) montrer(k); }, 140); }); b.addEventListener('mouseleave', function () { clearTimeout(ti); }); b.addEventListener('focus', function () { if (actif) montrer(k); });
      b.addEventListener('click', function (e) { e.stopPropagation(); if (!actif) return; montrer(k); setTimeout(function () { B.ouvrir(k); }, ouv[String(TI[k][1])] === k && q1('.cb-cu[data-k="' + k + '"]:not(.cb-en)', sc) ? 0 : 60); }); });
    sc.addEventListener('mouseenter', function () { pause = true; }); sc.addEventListener('mouseleave', function () { pause = false; });
    suivant(); suivant(); tic();
    window.CB_MONTRER = montrer; window.CB_PAUSE = function (b) { pause = !!b; };
    return { el: el, sc: sc, tiroir: tiroir, montrer: montrer, tenir: function (b) { actif = !b; if (!b) tic(); }, source: function (k) { return q1('.cb-co .cb-cu[data-k="' + k + '"] img', sc); },
      /* le cabinet revient de la coulisse, puis les deux curiosités et le cartel reparaissent */
      entrer: function () { actif = true; pause = false; el.classList.remove('cb-loin'); clearTimeout(tv); tv = setTimeout(function () { el.classList.remove('cb-vide'); }, 950); tic(); },
      sortir: function () { actif = false; clearTimeout(tv); el.classList.add('cb-loin', 'cb-vide'); } };
  }

  function monte() {
    var v = q1('.vit'); if (!v || !v.classList.contains('up')) return false; if (v.classList.contains('cb-ok')) return true;
    var st = q1('.st', v), mj = q1('h2.mj', v); if (!st || !mj) return false; if ((!VUES || REU) && !window.CB_ESSAIS) return false;
    v.classList.add('cb-ok');
    var hl = v.closest('[lang]'), lg = ((hl && hl.lang) || H.lang || 'en').slice(0, 2), L = UI[lg] ? lg : 'en', u = UI[L];
    function tx(o) { var t = o[4][L].map(ty); return L === 'fr' ? t.map(nb) : t; }
    u = (function (a) { var b = {}; Object.keys(a).forEach(function (k) { b[k] = ty(a[k]); }); return b; })(u);
    mj.setAttribute('aria-label', u.l); mj.innerHTML = u.t.toUpperCase().split('').map(function (c) { return '<i>' + c + '</i>'; }).join('');
    var wr = document.createElement('div'); wr.className = 'cb-wr'; st.after(wr);
    var B = { V: V, v: v, wr: wr, mj: mj, L: L, u: u, tx: tx, O: O, IX: IX, D: D, MET: MET, q1: q1, $: $, esc: esc, nb: nb, ty: ty, ex: ex, source: function () { return null; }, TI: TI, SEQ: SEQ, vueCabinet: vueCabinet, vueEtagere: vueEtagere };
    fiche(B);
    if (!VUES) { window.CB_ESSAIS(B); dispatchEvent(new Event('resize')); return true; }
    var vues = VUES.map(function (n) { return n === '1' ? vueEtagere(B, VUES.length > 1) : vueCabinet(B, VUES.length > 1, V === 'u'); }), vue = vues[0], chg = false;
    B.source = function (k) { return vue.source(k); };

    /* ───── ?cb=3 : « Tout voir » et « Revenir au cabinet » ; une vue quitte la scène, l'autre y entre, le bloc prend la hauteur de la nouvelle ───── */
    if (vues.length > 1) {
      var cab = vues[0], eta = vues[1], pre = false; eta.sortir(); eta.el.hidden = true;
      function basculer(n) {
        if (n === vue || chg) return; if (B.cur() >= 0) B.fermer();
        var a = vue, h0 = wr.offsetHeight, h1; chg = true; vue = n; v.classList.add('cb-chg');
        wr.style.height = h0 + 'px'; a.sortir(); a.el.classList.add('cb-sort'); n.el.hidden = false;
        wr.style.height = ''; h1 = wr.offsetHeight; wr.style.height = h0 + 'px'; void wr.offsetWidth;
        /* le bloc prend sa nouvelle hauteur (pour revenir au cabinet, une fois les objets partis) et reste entier à l'écran quand il grandit */
        setTimeout(function () {
          wr.classList.add('cb-h'); wr.style.height = h1 + 'px';
          var r = (B.tete || v).getBoundingClientRect(), k = B.kz(), bas = v.getBoundingClientRect().bottom + (h1 - h0) * k, lim = innerHeight - 8, d = 0;
          if (bas > lim) d = Math.min(bas - lim, r.top - 56); else if (r.top < 56 && bas < lim) d = Math.max(r.top - 56, bas - lim);
          if (Math.abs(d) > 4) scrollBy({ top: d, behavior: 'smooth' });
        }, n === cab ? 560 : 0);
        setTimeout(function () { n.entrer(); }, n === eta ? 620 : 520);
        setTimeout(function () { a.el.hidden = true; a.el.classList.remove('cb-sort'); wr.classList.remove('cb-h'); wr.style.height = ''; v.classList.remove('cb-chg'); chg = false; }, n === cab ? 1900 : 1550);
      }
      q1('.cb-to', cab.el).addEventListener('click', function (e) { e.stopPropagation(); basculer(eta); });
      q1('.cb-re', eta.el).addEventListener('click', function (e) { e.stopPropagation(); basculer(cab); });
      /* les images de l'étagère sont prêtes avant qu'on les demande */
      function avance() { if (pre) return; var r = cab.sc.getBoundingClientRect(); if (r.top < innerHeight * 1.2 && r.bottom > 0) { pre = true; removeEventListener('scroll', avance); [D + 'etagere.webp'].concat(O.map(function (o) { return D + o[0] + '-s.webp'; })).forEach(function (s) { new Image().src = s; }); } }
      if (window.TAOA_PRES) TAOA_PRES(cab.sc, 1200, function () { addEventListener('scroll', avance, { passive: true }); avance(); }); else { addEventListener('scroll', avance, { passive: true }); avance(); }
      window.CB_TOUT = function (b) { basculer(b ? eta : cab); }; B.cab = cab; B.eta = eta; B.dessin = function () { return vue === eta; };
    }
    if (REU) window.CB_ESSAIS(B);
    dispatchEvent(new Event('resize'));
    return true;
  }
  setInterval(monte, 300); monte();
})();
