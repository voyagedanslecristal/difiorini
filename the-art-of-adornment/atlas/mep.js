/* Mise en page, série 6.
   Sont acquis et toujours appliqués :
   – la série 1 (1 · 5 · 6 · 7 · 8 · 9 · 10 · 13 · 14 · 17 · 21 · 23 · 24 · 27 · 28 · 29) ;
   – la série 2 (33 · 35 · 41 · 42 · 45 · 46 · 47 · 55 · 56 · 60 · 61 · 62 · 64) ;
   – la série 3 (65 · 79 · 83 · 98) ;
   – deux consignes : plus de losanges, souris de Di Fiorini. Le négatif au survol des images a été retiré le 15 décembre au soir.
   La série 6, numérotée de 123 à 140, se coche par-dessus. Les séries 4 et 5 sont retirées.
   Cette couche n'écrit rien dans perspectives.js ni dans essai.js : elle ajoute ses pièces à la page
   et pose sur <html> la classe « mN » de chaque proposition appliquée. */
(function () {
  var B = window.TAOA; if (!B) return;
  var host = B.host, nav = B.nav, root = document.documentElement;
  function L() { return B.lang(); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function mm(q) { return !!(window.matchMedia && window.matchMedia(q).matches); }
  function each(list, fn) { [].forEach.call(list, fn); }
  var RM = mm('(prefers-reduced-motion:reduce)'), HOVER = mm('(hover:hover)');
  function sget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- la base validée (séries 1, 2 et 3) ---------- */
  var BASE = [176, 177, 293, 213, 214, 215, 217, 298, 1, 5, 6, 7, 8, 9, 10, 13, 14, 17, 21, 23, 24, 27, 28, 29, 33, 35, 41, 42, 45, 46, 47, 55, 56, 60, 61, 62, 64, 65, 79, 83, 98, 152, 154, 300, 125, 126, 127, 135, 137, 143, 149, 151, 160, 161, 163, 172, 173, 178, 179, 180, 182, 197];

  /* ---------- les propositions de la série 6 : [numéro, nom, description, portée]
     portée : p partout · o ordinateur et tablette · w écran large (à partir de 901 px) · l grand écran (à partir de 1100 px) ---------- */
  var GROUPS = [
    { k: 'Savoirs, accès', t: 'L’encyclopédie et les pierres : où les trouver', one: 1, note: 'un accès au choix ; sans rien cocher, les deux entrées terminent la barre des rubriques, après Homo adornatus. Sur la couverture, elles s’effacent devant le grand titre et reparaissent dès que la page défile', items: [
      [218, 'À part, en italique', 'Les deux entrées terminent la barre, séparées des rubriques par un filet vertical et composées en italique, comme des pages de référence.', 'p'],
      [219, 'Sous le titre', 'Les deux entrées quittent la barre et se placent sous les langues, en petites capitales discrètes. Sur téléphone, elles passent dans le menu.', 'p'],
      [221, 'Un seul mot : Savoirs', 'Une seule entrée, Savoirs, ouvre une page qui réunit l’encyclopédie et le lexique, chacun sous son onglet.', 'p']
    ] },
    { k: 'Savoirs, dans la revue', t: 'L’encyclopédie et les pierres dans la revue', note: 'à ajouter', items: [
      [220, 'Le bandeau à la une', 'Après la rubrique Gemmes, une rangée de pierres dessinées mène au lexique, et le mot du jour mène à l’encyclopédie.', 'p'],
      [243, 'Les mots des essais', 'Dans les essais, le premier emploi d’un mot de l’encyclopédie ou d’une pierre se souligne d’un pointillé. Au survol, sa définition paraît, et un clic ouvre la notice.', 'p']
    ] },
    { k: 'Encyclopédie', t: 'L’encyclopédie : la page', one: 1, note: 'une présentation au choix ; sans rien cocher, l’index et la notice', items: [
      [224, 'L’index et la notice', 'À gauche, l’index des mots rangés par famille. À droite, la notice en grand, qui change au clic sans quitter la page.', 'p'],
      [222, 'Le dictionnaire', 'Toutes les notices à la suite, sur deux colonnes justifiées, chaque lettre ouverte par une grande capitale italique, comme dans un dictionnaire ancien.', 'p'],
      [223, 'Les six familles', 'Les mots rangés en six colonnes, des techniques aux notions. Un mot choisi ouvre sa notice en grand sous les colonnes.', 'p'],
      [225, 'Les cartels', 'Chaque mot sur un cartel de musée, avec sa famille et sa première phrase. Un clic déploie la notice entière sur toute la largeur.', 'p']
    ] },
    { k: 'Notice', t: 'L’encyclopédie : la notice', note: 'à ajouter', items: [
      [226, 'L’étymologie', 'Sous le mot, son origine en italique, du grec, du latin ou de l’arabe.', 'p'],
      [227, 'Les renvois', 'Au pied de chaque notice, « Voir aussi » mène aux mots voisins, et chaque fiche de pierre rappelle les notices qui la citent.', 'p'],
      [228, 'La recherche', 'Un champ de recherche filtre les mots à la frappe, avec ou sans accents.', 'p'],
      [229, 'Les figures', 'Les notices de la taille et du serti reçoivent leur figure, comme le profil du brillant avec sa table, sa couronne, son rondiste, sa culasse et sa colette.', 'p'],
      [230, 'Le mot du jour', 'En tête de l’encyclopédie, une notice choisie chaque jour, en grand.', 'p']
    ] },
    { k: 'Pierres', t: 'Le lexique des pierres : la page', one: 1, note: 'une présentation au choix ; sans rien cocher, la vitrine', items: [
      [231, 'La vitrine', 'Les trente et une pierres dessinées, rangées comme dans une vitrine de cabinet, des pierres précieuses aux gemmes organiques. La fiche de la pierre choisie se tient à droite.', 'p'],
      [232, 'L’échelle de Mohs', 'Les pierres posées sur une règle graduée de 1 à 10, des plus tendres aux plus dures, avec le minéral de référence sous chaque degré, comme dans l’application.', 'p'],
      [233, 'Le nuancier', 'Les pierres disposées en cercle selon leur couleur, du rouge au violet, les incolores, les blanches et les noires au centre.', 'p'],
      [234, 'Le registre', 'Un registre de minéralogiste, avec le nom, l’espèce, la dureté, le système cristallin et les gisements. Un clic sur l’en-tête d’une colonne la trie.', 'p'],
      [235, 'La planche', 'Une seule grande planche gravée, les pierres numérotées et leur légende dessous, comme dans un atlas de minéralogie du XIXᵉ siècle.', 'p']
    ] },
    { k: 'Pierres, image', t: 'Le lexique des pierres : l’image', one: 1, note: 'une manière au choix ; sans rien cocher, la gravure aquarellée', items: [
      [236, 'La gravure aquarellée', 'Chaque pierre dessinée à la plume, facette par facette, lavée de sa couleur, les ombres hachurées.', 'p'],
      [237, 'L’encre seule', 'Le trait et les hachures, sans couleur, comme une planche gravée en taille-douce.', 'p'],
      [238, 'La pierre de lumière', 'Des facettes dégradées et quelques éclats, pour une pierre plus vive, plus proche de la photographie.', 'p']
    ] },
    { k: 'Fiche', t: 'Le lexique des pierres : la fiche', note: 'à ajouter', items: [
      [239, 'Le cristal brut', 'À côté de la pierre taillée, le cristal tel que la nature le forme, l’octaèdre du diamant ou le prisme du béryl.', 'p'],
      [240, 'La règle de dureté', 'Une fine règle de Mohs, de 1 à 10, marque d’un point d’or la dureté de la pierre.', 'p'],
      [241, 'Les lieux de l’atlas', 'Les gisements et les lieux cités dans les notices et les fiches renvoient à l’atlas de la une, qui s’ouvre sur le lieu, Golconde ou Mogok.', 'p'],
      [242, 'Le joyau célèbre', 'Pour certaines pierres, un joyau de l’histoire, le Régent ou le saphir Stuart.', 'p']
    ] },
    { k: 'Carte de près', t: 'La carte de près', one: 1, note: 'un style au choix ; sans rien cocher, la vue de près garde son plâtre actuel', items: [
      [202, 'Le plâtre net', 'Votre référence, refaite en net : blanc sur blanc, le rivage en biseau sous une lumière rasante du nord-ouest, la terre posée sur la mer avec son ombre, les plaines lisses et les montagnes modelées, le plateau continental en une marche douce. Les côtes et les fleuves sont tracés, nets à toute taille.', 'p'],
      [203, 'Le plâtre aux lignes d’eau', 'Le même plâtre, et au large six lignes d’eau qui suivent le rivage en s’effaçant, comme sur les cartes gravées.', 'p'],
      [204, 'Le plâtre sculpté', 'Une lumière plus rasante : ombres plus longues, reliefs plus profonds, la terre plus détachée de la mer.', 'p'],
      [205, 'Le plâtre au fil d’or', 'Le plâtre blanc, un fil d’or le long du rivage et des grands fleuves, en écho aux épingles d’or du globe.', 'p'],
      [206, 'Le biscuit de porcelaine', 'Un blanc plus froid de biscuit de Sèvres, la mer gris bleuté, les ombres bleutées.', 'p'],
      [207, 'La gravure à l’encre', 'Une carte gravée de cabinet : trait de côte à l’encre sépia, lignes d’eau, rebord du plateau continental en pointillé, fleuves, méridiens et parallèles, relief à peine lavé.', 'p'],
      [208, 'La gravure dorée', 'La même gravure, tirée à l’encre d’or sur le papier.', 'p'],
      [209, 'Le lavis', 'La mer passée à l’aquarelle gris bleu, plus claire au bord, la terre au lavis chaud, le rivage à la plume.', 'p'],
      [210, 'La nuit', 'Un bleu de nuit profond, le relief éclairé comme par la lune, un fil d’or au rivage, les fleuves en argent.', 'p'],
      [211, 'L’or sur la nuit', 'La terre en relief d’or sur une mer de nuit, comme une médaille.', 'p'],
      [212, 'Le cyanotype', 'Bleu de Prusse et trait blanc, à la manière d’un tirage cyanotype : rivage, lignes d’eau, fleuves et canevas.', 'p']
    ] },
    { k: 'Carte, en plus', t: 'La carte de près : en plus', note: 'à ajouter à l’un des styles de la carte de près', items: [
      [213, 'Les lignes d’eau', 'Les lignes d’eau au large, pour les styles qui n’en ont pas.', 'p'],
      [214, 'Le canevas', 'Les méridiens et les parallèles, tous les deux degrés, en traits très fins.', 'p'],
      [215, 'Le plateau continental', 'Son rebord en pointillé, et la mer plus claire au-dessus des hauts-fonds.', 'p'],
      [216, 'Tous les fleuves', 'Les rivières aussi, et non plus les seuls grands fleuves.', 'p'],
      [217, 'Le relief plus marqué', 'Les montagnes plus appuyées, dans tous les styles.', 'p']
    ] },
    { k: 'Opinion', t: 'Opinion', one: 1, note: 'une présentation au choix ; sans rien cocher, Opinion garde sa présentation actuelle', items: [
      [185, 'Les trois voix', 'Ni image ni fond rosé : la phrase de chaque essai en grande italique, entre guillemets, sur trois colonnes, et dessous un court filet d’or, la rubrique et le titre. Au survol, le titre passe au rouge et les deux autres voix s’effacent.', 'p'],
      [186, 'L’index', 'Les trois titres en très grand, l’un sous l’autre ; à droite, l’œuvre de l’essai survolé, entière et en grand, avec son chapô et son cartel. L’œuvre change en fondu d’un titre à l’autre.', 'p'],
      [187, 'En majesté', 'Un essai à la fois : son œuvre en grand, son titre à la taille d’une affiche et son chapô entier. Dessous, les trois titres d’Opinion ; un clic sur l’un d’eux le fait venir en majesté.', 'p'],
      [188, 'Le triptyque de nuit', 'Opinion sur une bande de nuit, d’un bord à l’autre de la fenêtre, piquée d’étoiles qu’on devine : les trois œuvres entières, les titres en clair, les rubriques en or.', 'p'],
      [189, 'Œuvre et parole', 'Chaque essai sur une ligne à lui, l’œuvre d’un côté, le titre et le chapô entier de l’autre, en alternance, à la manière d’un grand magazine. Les essais paraissent doucement à leur arrivée.', 'p'],
      [190, 'Le salon', 'Les trois œuvres accrochées comme dans un salon de peinture, une grande et deux plus petites à des hauteurs différentes, chacune avec son cartel : titre, œuvre, phrase de l’essai.', 'p'],
      [191, 'Les colonnes', 'Trois colonnes séparées de filets fins, sous un double filet, comme les pages Opinion des grands quotidiens : l’œuvre, la rubrique, le titre en grand et la première phrase de l’essai.', 'p'],
      [192, 'Le défilé en profondeur', 'En faisant défiler la page, les trois essais passent l’un après l’autre au centre de la fenêtre, l’œuvre de face et le titre à côté, comme le voyage dans la frise. Sur téléphone, les trois essais se suivent simplement.', 'p'],
      [193, 'Le billet', 'La phrase de chaque essai écrite à la main, à l’encre, comme un billet ; dessous, le titre en petites capitales. Sans image.', 'p']
    ] },
    { k: 'Le lieu de près', t: 'Ce que montre la vue de près', note: 'à combiner, avec l’une des trois façons de voir de près', items: [
      [176, 'La lumière qui tourne', 'La lumière passe lentement du matin au soir sur le relief, comme dans l’application, avec la petite course du soleil en bas à droite.', 'p'],
      [177, 'La nuit sur le lieu', 'Quand la nuit est tombée sur le lieu, le relief passe en bleu nuit et les étoiles scintillent au-dessus, comme l’écran de nuit validé dans l’application.', 'p']
    ] },
    { k: 'Ciel', t: 'Le ciel autour du globe', note: 'à combiner avec le dessin des constellations', items: [
      [144, 'À l’approche de la souris', 'Les constellations restent devinées. Celle que la souris approche s’éclaire doucement et dit son nom, puis s’efface quand la souris s’éloigne.', 'o'],
      [145, 'Sans les noms', 'Les noms du zodiaque quittent le ciel. Avec la proposition précédente, seul paraît le nom de la constellation approchée.', 'p'],
      [146, 'Étoiles gravées', 'Les étoiles des constellations portent de fins rayons, comme sur les atlas célestes gravés du XVIIᵉ siècle.', 'p']
    ] },
    { k: 'Dessins', t: 'Les dessins des lieux', note: 'le dessin est l’image retenue des lieux ; la carte gravée et le relief restent proposés sous chaque fiche', items: [
      [153, 'À l’encre', 'Les mêmes dessins à l’encre bleu nuit, rehaussés d’or, posés en fondu sans tracé animé.', 'p']
    ] },
    { k: 'Étoiles', t: 'Les étoiles hors du cadre', items: [
      [155, 'Les étoiles débordent', 'Le semis d’étoiles quitte l’ovale qui l’enfermait. Il gagne les marges, passe au-dessus du filet de l’atlas et descend vers la suite de la page, derrière les textes et les images, en s’effaçant peu à peu.', 'p'],
      [156, 'Le ciel sur toute la page', 'Quelques étoiles qu’on devine à peine accompagnent la page d’accueil d’un bout à l’autre, plus denses autour de l’atlas. Un très léger décalage au défilement leur donne de la profondeur.', 'p'],
      [157, 'Les comètes traversent la page', 'De temps à autre, une comète quitte le globe et file à travers la page, derrière les textes et les images.', 'p'],
      [158, 'Le ciel scintille', 'Les étoiles vraies du globe scintillent très doucement, et le ciel n’est jamais tout à fait immobile.', 'p']
    ] },
    { k: 'Points', t: 'Les points dorés : se promener parmi les lieux', items: [
      [159, 'La rose des lieux', 'Là où plusieurs lieux se superposent, à Paris, Londres ou New York, le point s’ouvre en couronne quand la souris s’arrête un instant sur lui, ou au toucher. Chaque lieu prend sa place dans l’ordre des dates, relié au point d’origine par un fil, son nom et sa date rayonnant vers l’extérieur. Le reste de la carte s’efface le temps de choisir.', 'p'],
      [162, 'Les grappes', 'Les points voisins se rassemblent sous un seul, qui dit leur nombre. Un clic approche le globe jusqu’à ce qu’ils se séparent.', 'p'],
      [164, 'Des points plus fins', 'Des points d’or plus petits, sans halo. Seuls le lieu choisi et celui que survole la souris disent leur nom, et le globe respire.', 'p']
    ] },
    { k: 'Atlas', t: 'L’atlas dans la page', note: 'sans rien cocher, l’atlas a déjà plus de hauteur et d’air autour de lui', items: [
      [123, 'Grand format', 'La scène du globe gagne en hauteur et file jusqu’au bord droit de la fenêtre ; le texte du lieu garde sa place et son alignement, l’image qui l’illustre grandit avec lui.', 'w'],
      [124, 'Plein écran', 'L’atlas occupe toute la hauteur de la fenêtre sous la barre, comme une salle à part dans la revue. S’il est coché avec le grand format, le plein écran l’emporte.', 'w']
    ] },
    { k: 'Lettre', t: 'Titres et textes', items: [
      [130, 'Intitulés en très grand', 'Le nom de chaque rubrique en grandes italiques, à la taille d’un titre d’affiche, sa phrase à droite. Se combine avec les présentations des rubriques.', 'w'],
      [132, 'Chapôs en caractères droits', 'Les chapôs, les phrases de rubrique et le sous-titre de la couverture quittent l’italique pour un caractère droit et fin, sans empattement, qui modernise la page.', 'p'],
      [134, 'Titre monumental', 'La couverture occupe la fenêtre, son titre prend la taille d’une affiche.', 'w'],
      [140, 'Citations en très grand', 'Dans les essais, les citations en exergue passent en très grand, entre deux filets d’or.', 'w']
    ] },
    { k: 'Images', t: 'Les images', items: [
      [133, 'Grain de cinéma', 'Un bruit de pellicule très léger sur toutes les images de la revue, à peine perceptible, qui frémit.', 'p'],
      [136, 'Opinion en grandes œuvres', 'Les trois essais d’Opinion en œuvres entières, titres en grand dessous, sans le fond rosé, sous un filet.', 'w'],
      [139, 'L’essai s’ouvre en grand', 'En tête d’un essai, l’image occupe toute la fenêtre sous la barre et le titre prend la taille d’une affiche.', 'w']
    ] },
    { k: 'Page', t: 'La page entière', items: [
      [131, 'Blanc de galerie', 'Un fond blanc chaud et uni à la place du vélin, des filets plus légers : les œuvres ressortent comme aux murs d’une galerie.', 'p'],
      [138, 'Grand pied de page', 'Le nom de la revue, en très grand, ferme la une et chaque essai.', 'p']
    ] }
  ];
  var MOUSE = [144];                                                /* propositions qui demandent une souris */
  var MOTION = [135, 148, 152, 157, 158, 176];                                            /* propositions faites de mouvement : sans effet quand le lecteur a demandé des mouvements réduits */
  var HOME = [123, 124, 125, 126, 127, 128, 129, 130, 134, 135, 136, 137].concat([141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242]), ESSAY = [139, 140, 243];  /* ce qui se voit sur la une, ce qui se voit sur une page d'essai */
  function nb(s) { return s.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« '); }
  var ALL = [], BYN = {};
  GROUPS.forEach(function (g) { g.t = nb(g.t); g.items.forEach(function (it) { it[1] = nb(it[1]); it[2] = nb(it[2]); ALL.push(it[0]); BYN[it[0]] = { n: it[0], name: it[1], d: it[2], sc: it[3], g: g }; }); });

  /* textes ajoutés à la page, dans les quatre langues */
  var TX = {
    fr: { all: 'Toute la rubrique', share: 'Partager', read: 'Lire l’essai', sky: 'Sommaire', next: 'Essai suivant', detail: 'Détail', enter: 'Entrer' },
    en: { all: 'The full section', share: 'Share', read: 'Read the essay', sky: 'Contents', next: 'Next essay', detail: 'Detail', enter: 'Enter' },
    it: { all: 'Tutta la sezione', share: 'Condividi', read: 'Leggi il saggio', sky: 'Sommario', next: 'Saggio successivo', detail: 'Particolare', enter: 'Entra' },
    zh: { all: '查看栏目', share: '分享', read: '阅读全文', sky: '目录', next: '下一篇', detail: '细部', enter: '进入' }
  };
  /* une phrase par rubrique (validée à titre provisoire avec la série 1) */
  var TG = {
    heritage: { fr: 'Ce que les Maisons font de leur passé, et ce que ce passé exige d’elles.', en: 'What the Maisons make of their past, and what that past asks of them.', it: 'Ciò che le Maison fanno del proprio passato, e ciò che quel passato esige da loro.', zh: '世家如何对待自己的过去，这份过去又向它们要求什么。' },
    diamonds: { fr: 'Les pierres à l’épreuve de la science et du temps.', en: 'Stones put to the test of science and time.', it: 'Le pietre alla prova della scienza e del tempo.', zh: '经受科学与时间考验的宝石。' },
    markets: { fr: 'Ce qui fonde la valeur d’une pierre, du gisement au comptoir.', en: 'What a stone’s value rests on, from the deposit to the counter.', it: 'Su che cosa si fonda il valore di una pietra, dal giacimento al banco.', zh: '一颗宝石的价值建立在什么之上，从矿脉到柜台。' },
    maisons: { fr: 'L’art de conduire une Maison dans la durée.', en: 'The art of steering a Maison through time.', it: 'L’arte di guidare una Maison nel tempo.', zh: '在漫长岁月里引领一家世家的艺术。' },
    clients: { fr: 'Pourquoi l’on se pare, depuis les premiers coquillages percés.', en: 'Why we adorn ourselves, ever since the first pierced shells.', it: 'Perché ci si adorna, fin dalle prime conchiglie forate.', zh: '人为何装扮自己，从最早的穿孔贝壳说起。' }
  };
  /* cartels des œuvres : [auteur (ou [français, anglais]), [titre, date] en français, [titre, date] du catalogue du musée] — mêmes données que la couche d'essai */
  var WK = {
    'public-luxury': ['Franz Xaver Winterhalter', ['L’Impératrice Eugénie', '1854'], ['The Empress Eugénie', '1854']],
    'art-deco-india': ['Nanha', ['L’Empereur Shah Jahan et son fils Dara Shikoh', 'vers 1620'], ['The Emperor Shah Jahan with his Son Dara Shikoh', 'ca. 1620']],
    'archive': [['Maître P.R.K.', 'Master P.R.K.'], ['Projet de pendentif à l’Amour', '1609'], ['Design for a Pendant with Cupid', '1609']],
    'lab-grown': ['', ['Broche en plume de paon', 'dernier quart du XIXe siècle'], ['Peacock feather brooch', 'last quarter of the 19th century']],
    'forever': ['', ['Pectoral et collier de Sithathoryunet', 'vers 1887-1878 av. J.-C.'], ['Pectoral and Necklace of Sithathoryunet', 'ca. 1887–1878 B.C.']],
    'inclusion': ['', ['Pendentif-amulette, sphère de cristal de roche', 'IVe-Ve siècle'], ['Rock Crystal Amuletic Sphere Pendant', '4th–5th century']],
    'trust': ['Petrus Christus', ['Un orfèvre dans son atelier', '1449'], ['A Goldsmith in his Shop', '1449']],
    'rarity': ['Nicolas Antoine Taunay', ['Grand Collier en Brillants des Srs Boehmer et Bassange', 'vers 1785'], ['Grand Collier en Brillants des Srs Boehmer et Bassange', 'ca. 1785']],
    'gold': ['', ['Couronne en or, art étrusque', 'IVe-IIIe siècle av. J.-C.'], ['Etruscan gold wreath', '4th–3rd century BCE']],
    'icon': ['Wetherell & Janaway', ['Montre', 'vers 1790'], ['Watch', 'ca. 1790']],
    'hand': ['Charles Sprague Pearce', ['Le Joaillier arabe', 'vers 1882'], ['The Arab Jeweler', 'ca. 1882']],
    'time': ['George Harrison', ['Boîtier de montre', 'vers 1770'], ['Watch case', 'ca. 1770']],
    'virtues': ['', ['Bague, Angleterre', 'XIVe siècle'], ['Finger Ring, British', '14th century']],
    'self-purchase': ['Jean Auguste Dominique Ingres', ['La Princesse de Broglie', '1851-1853'], ['Princesse de Broglie', '1851–53']],
    'purpose': ['', ['Collier de coquillages, Venado Beach', 'Ve-Xe siècle'], ['Shell Necklace, Venado Beach', '5th–10th century']]
  };
  function work(slug) { var w = WK[slug]; if (!w) return null; var fr = L() === 'fr', a = w[0], t = fr ? w[1] : w[2]; if (a && a.pop) a = fr ? a[0] : a[1]; return { a: a || '', t: t[0] + ', ' + t[1] }; }
  /* texte posé dans un élément, les quantièmes en exposant (XIXe siècle) */
  function put(node, text) {
    var re = /\b([XVI]{1,5})(er|e)\b/g, last = 0, m; node.textContent = '';
    while ((m = re.exec(text))) { node.appendChild(document.createTextNode(text.slice(last, m.index) + m[1])); node.appendChild(el('sup', '', m[2])); last = m.index + m[0].length; }
    node.appendChild(document.createTextNode(text.slice(last))); return node;
  }
  /* le cartel d'une œuvre : auteur, virgule, titre et date, chaque mot dans sa propre boîte (pour les apparitions mot à mot) */
  function cartelNode(slug) {
    var w = work(slug); if (!w) return null;
    var ck = el('span', 'mp-ck'), cx = el('span', 'mp-kx'), n = 0;
    function words(cls, text, comma) {
      var s = el('span', cls), ws = text.split(' ');
      ws.forEach(function (wd, i) { if (i) s.appendChild(document.createTextNode(' ')); var b = put(el('span', 'mp-wd'), wd); b.style.setProperty('--w', n++); if (comma && i === ws.length - 1) b.appendChild(el('span', 'mp-kv', ',')); s.appendChild(b); });
      return s;
    }
    if (w.a) { cx.appendChild(words('mp-ka', w.a, true)); cx.appendChild(document.createTextNode(' ')); }
    cx.appendChild(words('mp-kt', w.t)); ck.appendChild(cx); return ck;
  }

  /* ---------- état ----------
     cmp : 0 la base et les propositions cochées · 1 la base validée seule · 2 la revue telle qu'elle est en ligne */
  var sel = {}, cmp = 0, open = window.innerWidth > 900;
  (sget('taoa-mep6') || '').split(',').forEach(function (k) { if (BYN[+k]) sel[+k] = 1; });
  var po = sget('taoa-mep-pan'); if (po != null) open = po === '1';
  function isBase(n) { return BASE.indexOf(n) >= 0; }
  function isOn(n) { if (cmp === 2) return false; if (isBase(n)) return true; return cmp === 0 && !!sel[n]; }
  function list() { return ALL.filter(function (n) { return sel[n]; }); }
  function line() { var l = list(); return 'Mise en page, séries 6 à 11 : ' + (l.length ? l.join(' · ') : 'rien de coché') + imgLine(); }
  function toggle(n) {
    var p = BYN[n], g = p.g;
    if (sel[n]) delete sel[n];
    else {
      if (g.one) g.items.forEach(function (it) { delete sel[it[0]]; });
      (g.pairs || []).forEach(function (pr) { if (pr.indexOf(n) >= 0) pr.forEach(function (k) { delete sel[k]; }); });
      sel[n] = 1;
    }
    sset('taoa-mep6', list().join(','));
  }
  /* une proposition sans effet dans la situation présente : le bouton s'estompe et le panneau dit pourquoi */
  function inert(n) {
    var w = window.innerWidth, phone = w <= 560, sc = BYN[n].sc;
    if ((sc === 'o' || sc === 'w' || sc === 'x') && phone) return 'à voir sur ordinateur';
    if (sc === 'w' && w < 901) return 'à voir sur un écran plus large';
    if (sc === 'x' && w < 1180) return 'à voir sur un écran plus large';
    if (sc === 'l' && (phone || w < 1100)) return phone ? 'à voir sur ordinateur' : 'à voir sur un écran plus large';
    if (sc === 't' && !phone) return 'à voir sur téléphone';
    if (MOUSE.indexOf(n) >= 0 && !HOVER) return 'à voir avec une souris';
    if (ESSAY.indexOf(n) >= 0 && !isArt()) return 'à voir sur une page d’essai : ouvrez un essai';
    if (HOME.indexOf(n) >= 0 && isArt()) return 'à voir sur la une';
    if (MOTION.indexOf(n) >= 0 && RM) return 'sans effet : votre appareil demande des mouvements réduits';
    if (n >= 213 && n <= 217 && !mstyle()) return 'à ajouter à l’un des styles de la carte de près (202 à 212)';
    return '';
  }

  /* ---------- panneau ---------- */
  var mp = el('div', 'mp'); mp.setAttribute('role', 'region'); mp.setAttribute('aria-label', 'Propositions de mise en page, séries 6 à 11');
  var h = '<div class="mp-bar"><button type="button" class="mp-tg" aria-expanded="false"><svg width="11" height="7" viewBox="0 0 11 7" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 6l4.500-4.500L10 6"/></svg><span class="mp-l1">Mise en page · séries 6 à 11 · ' + ALL.length + ' propositions</span><span class="mp-l2">Séries 6 à 11 · ' + ALL.length + '</span></button><span class="mp-sum"></span><button type="button" class="mp-b mp-cm" aria-pressed="false">Voir la base seule</button><button type="button" class="mp-b mp-cp">Copier mes choix</button></div><div class="mp-pan"><div class="mp-tabs" role="tablist">';
  GROUPS.forEach(function (g, i) { h += '<button type="button" class="mp-tab" role="tab" data-g="' + i + '" aria-selected="false"><span>' + g.k + '</span><i></i></button>'; });
  h += '</div><div class="mp-row"><div class="mp-cs" role="group"></div><span class="mp-one"></span></div>';
  h += '<div class="mp-ft"><p class="mp-hint" aria-live="polite"></p><span class="mp-acts"><button type="button" class="mp-ln mp-rj">Rejouer l’ouverture</button><button type="button" class="mp-ln mp-ol" aria-pressed="false">Voir le site en ligne</button><button type="button" class="mp-ln mp-rz">Tout décocher</button></span></div>';
  h += '<input class="mp-out" type="text" readonly aria-label="Ligne à copier"></div>';
  mp.innerHTML = h; document.body.appendChild(mp);
  var hint = mp.querySelector('.mp-hint'), out = mp.querySelector('.mp-out'), sum = mp.querySelector('.mp-sum'), tg = mp.querySelector('.mp-tg'), bCmp = mp.querySelector('.mp-cm'), bCp = mp.querySelector('.mp-cp'), bOl = mp.querySelector('.mp-ol'), chips = mp.querySelector('.mp-cs'), one = mp.querySelector('.mp-one');
  var st0 = sget('taoa-mep6-tab'), tab = st0 == null ? 0 : +st0; if (!(tab >= 0 && tab < GROUPS.length)) tab = 0;
  function showTab(i) {
    tab = i; sset('taoa-mep6-tab', String(i)); var g = GROUPS[i]; chips.textContent = ''; chips.setAttribute('aria-label', g.t);
    g.items.forEach(function (it) { var b = el('button', 'mp-c'); b.type = 'button'; b.dataset.n = it[0]; b.setAttribute('aria-pressed', 'false'); b.appendChild(el('b', '', String(it[0]))); b.appendChild(el('span', '', it[1])); chips.appendChild(b); });
    one.textContent = g.note || '';
    tabView();
  }
  function tabView() { var te = mp.querySelector('.mp-tab[data-g="' + tab + '"]'), tl = te && te.parentNode; if (tl && tl.scrollWidth > tl.clientWidth) tl.scrollLeft = Math.max(0, te.offsetLeft - (tl.clientWidth - te.offsetWidth) / 2); }
  showTab(tab);
  var HINT0 = nb('Série 11, les savoirs : une encyclopédie de cinquante-trois mots de la parure et un lexique de trente et une pierres dessinées, en pages à part, avec leurs accès, leurs présentations et leurs fiches à cocher. Sans rien cocher, les deux entrées terminent la barre des rubriques.');
  function describe(n) {
    if (!n) { hint.textContent = HINT0; return; }
    var p = BYN[n], why = inert(n); hint.textContent = '';
    hint.appendChild(el('b', '', n + ' · ' + p.name + ' '));
    hint.appendChild(document.createTextNode('— ' + p.d));
    if (why) hint.appendChild(el('em', '', '(' + why + ')'));
  }
  describe(0);
  /* la hauteur du panneau, replié ou ouvert : la page lui laisse cette place en bas, et les grandes images tiennent au-dessus */
  var lastH = 0;
  function panelH() { return mp.offsetHeight || 46; }
  function small() { return window.innerWidth <= 700; }
  function paintPanel() {
    var was = mp.classList.contains('open'); mp.classList.toggle('open', open); tg.setAttribute('aria-expanded', open ? 'true' : 'false'); if (open && !was) tabView();
    each(mp.querySelectorAll('.mp-c'), function (b) { var n = +b.dataset.n; b.setAttribute('aria-pressed', sel[n] ? 'true' : 'false'); b.classList.toggle('off', !!inert(n)); });
    each(mp.querySelectorAll('.mp-tab'), function (b, i) { var c = GROUPS[i].items.filter(function (it) { return sel[it[0]]; }).length; b.setAttribute('aria-selected', i === tab ? 'true' : 'false'); b.lastChild.textContent = c ? String(c) : ''; b.classList.toggle('has', !!c); });
    var l = list();
    sum.textContent = cmp === 2 ? 'La revue telle qu’elle est en ligne' : cmp === 1 ? 'La base validée, sans les nouvelles propositions' : l.length ? 'Base validée + ' + l.join(' · ') : 'Base validée. Rien de coché dans les séries 6 à 11';
    bCmp.setAttribute('aria-pressed', cmp === 1 ? 'true' : 'false'); bCmp.textContent = cmp === 1 ? (small() ? 'Mes choix' : 'Revenir à mes choix') : (small() ? 'Base seule' : 'Voir la base seule');
    bOl.setAttribute('aria-pressed', cmp === 2 ? 'true' : 'false'); bOl.textContent = cmp === 2 ? 'Quitter le site en ligne' : 'Voir le site en ligne';
    if (bCp.textContent !== 'Copié') bCp.textContent = small() ? 'Copier' : 'Copier mes choix';
    root.classList.toggle('mp-cmp', cmp > 0); root.classList.toggle('mp-cmp2', cmp === 2);
    var ph = panelH(); root.style.setProperty('--mp-h', ph + 'px');
    /* la couche d'essai réserve la hauteur de sa propre barre sous les grandes images : la nôtre prend sa place */
    var tr = document.querySelector('body > .tr'); if (tr) tr.style.cssText = 'display:block;visibility:hidden;pointer-events:none;position:fixed;left:0;right:0;bottom:0;height:' + ph + 'px;overflow:hidden;padding:0;border:0';
    if (ph !== lastH) { var first = !lastH; lastH = ph; if (!first) window.dispatchEvent(new Event('resize')); }   /* la hauteur a changé : les grandes images se recalent */
  }
  mp.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b === tg) { open = !open; sset('taoa-mep-pan', open ? '1' : '0'); paintPanel(); return; }
    if (b.classList.contains('mp-tab')) { showTab(+b.dataset.g); describe(0); paintPanel(); return; }
    if (b.classList.contains('mp-rj')) { changed4('rejouer'); return; }
    if (b === bCmp) { cmp = cmp === 1 ? 0 : 1; apply(true); return; }
    if (b === bOl) { cmp = cmp === 2 ? 0 : 2; apply(true); return; }
    if (b.classList.contains('mp-rz')) { sel = {}; cmp = 0; sset('taoa-mep6', ''); describe(0); out.classList.remove('on'); apply(true); return; }
    if (b === bCp) {
      var t = line(); out.value = t; out.classList.add('on'); if (!open) { open = true; paintPanel(); }
      var done = function () { bCp.textContent = 'Copié'; setTimeout(function () { bCp.textContent = small() ? 'Copier' : 'Copier mes choix'; }, 1600); };
      try { navigator.clipboard.writeText(t).then(done, function () { out.focus(); out.select(); }); } catch (e) { out.focus(); out.select(); }
      return;
    }
    if (b.dataset.n) { var n = +b.dataset.n; cmp = 0; toggle(n); describe(n); out.classList.remove('on'); apply(true, n); }
  });
  mp.addEventListener('pointerover', function (ev) { var b = ev.target.closest && ev.target.closest('.mp-c'); if (b) describe(+b.dataset.n); });
  mp.addEventListener('focusin', function (ev) { var b = ev.target.closest && ev.target.closest('.mp-c'); if (b) describe(+b.dataset.n); });

  /* ---------- pièces posées une fois dans la page : calque de fond (65), souris, œuvre flottante (83) ---------- */
  var bg = el('div', 'mp-bg'); bg.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(bg, document.body.firstChild);
  var cur = el('div', 'mp-cur'); cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14"><polygon points="7,1.5 12.5,7 7,12.5 1.5,7"/></svg>';
  document.body.appendChild(cur);
  var fl = el('div', 'mp-fl'); fl.setAttribute('aria-hidden', 'true'); var flImg = el('img'); flImg.alt = ''; fl.appendChild(flImg); document.body.appendChild(fl);

  /* ---------- la souris de Di Fiorini, et l'œuvre qui la suit au survol d'un titre (83 et ses reprises de la série 5) ---------- */
  var LNK = 'a,button,label,[role=button],[onclick],select,summary,input,textarea';
  var px = -600, py = -600, qx = 0, qy = 0, ptRaf = 0, ptSeen = false;
  function ptLoop() {
    ptRaf = 0; qx += (px - qx) * .2; qy += (py - qy) * .2;
    fl.style.setProperty('--mp-qx', qx.toFixed(1) + 'px'); fl.style.setProperty('--mp-qy', qy.toFixed(1) + 'px'); fl.classList.toggle('lt', px > window.innerWidth - 300); fl.classList.toggle('dn', py < 230);
    if (Math.abs(px - qx) + Math.abs(py - qy) > .6) ptRaf = requestAnimationFrame(ptLoop);
  }
  document.addEventListener('mousemove', function (e) {
    cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; cur.classList.add('in');
    px = e.clientX; py = e.clientY; if (!ptSeen) { ptSeen = true; qx = px; qy = py; }
    if (!ptRaf && isOn(83)) ptRaf = requestAnimationFrame(ptLoop);
    if (MP4.move) MP4.move(e);
  }, { passive: true });
  var FLSEL = '.pv-ix > a.pv-it[data-slug],[data-mp-fl]';       /* titres dont l'œuvre paraît près de la souris */
  function slugSrc(slug) {                                      /* l'image d'un essai, reprise de sa carte à la une */
    var im = host.querySelector('.pv-rs .pv-c3 a[data-slug="' + slug + '"] .ti img');
    return im ? { src: im.currentSrc || im.src, pos: im.dataset.mpo != null ? im.dataset.mpo : im.style.objectPosition } : { src: 'met-' + slug + '.jpg', pos: '' };
  }
  document.addEventListener('mouseover', function (e) {
    var t = e.target, c = t.closest ? t : null;
    cur.classList.toggle('lnk', !!(c && c.closest(LNK)));
    /* 83 : au survol d'un titre de la Sélection, son œuvre paraît près de la souris */
    var s = c && isOn(83) && window.innerWidth >= 901 ? c.closest(FLSEL) : null;
    if (MP4.over) MP4.over(c);
    if (s) { var d = slugSrc(s.dataset.slug); if (flImg.getAttribute('src') !== d.src) flImg.src = d.src; flImg.style.objectPosition = d.pos || ''; fl.classList.add('on'); } else fl.classList.remove('on');
  });
  root.addEventListener('mouseleave', function () { cur.classList.remove('in', 'lnk'); fl.classList.remove('on'); if (MP4.over) MP4.over(null); });

  /* ---------- pièces ajoutées à la page ---------- */
  function isArt() { return !!host.querySelector('.pv-ar'); }
  function zoomOf(ct) { var r = ct.getBoundingClientRect(); return ct.offsetWidth ? r.width / ct.offsetWidth : 1; }
  function secLink(cls, key, t) { var a = el('a', cls); a.href = '#'; a.dataset.mpSec = key; a.appendChild(document.createTextNode(t.all)); a.appendChild(el('i', '', '→')); return a; }
  function decorate() {
    var t = TX[L()] || TX.en, lang = L();
    each(host.querySelectorAll('.pv-rs'), function (rs) {
      var sec = rs.querySelector('.pv-sec[id^="pv-s-"]'), c3 = rs.querySelector('.pv-c3'); if (!sec || !c3) return;
      var key = sec.id.slice(5);
      if (!sec.querySelector('.mp-all')) sec.appendChild(secLink('mp-all', key, t));
      if (!rs.querySelector('.mp-as')) { var as = el('div', 'mp-as'); as.appendChild(el('p', 'mp-tl', (TG[key] || {})[lang] || '')); as.appendChild(secLink('mp-al', key, t)); rs.insertBefore(as, c3); }
      each(c3.querySelectorAll('a[data-slug]'), function (a, i) {
        if (!a.classList.contains('mp-card')) { a.classList.add('mp-card'); a.style.setProperty('--mpi', i); }
        var ti = a.querySelector('.ti');
        if (ti && !ti.querySelector('.mp-ck')) { var ck = cartelNode(a.dataset.slug); if (ck) ti.appendChild(ck); }
      });
      /* 61 et 62 : sous la rangée, sur téléphone, le repère de défilement et l'accès à la rubrique */
      var sb = c3.nextElementSibling; if (!sb || !sb.classList.contains('mp-sb')) { sb = el('div', 'mp-sb'); var st = el('span', 'mp-st'); st.appendChild(el('i')); sb.appendChild(st); sb.appendChild(secLink('mp-sl', key, t)); rs.insertBefore(sb, c3.nextSibling); }
      if (!c3.dataset.mpSb) { c3.dataset.mpSb = '1'; c3.addEventListener('scroll', function () { sbPaint(c3); }, { passive: true }); }
      sbPaint(c3);
    });
    ixEol(); watch(); railFill(); measure(); frontMeasure(); stage4(); scrollVars(); pan();
  }
  function sbPaint(c3) {
    var sb = c3.nextElementSibling; if (!sb || !sb.classList.contains('mp-sb')) return;
    var sw = c3.scrollWidth, cw = c3.clientWidth, max = sw - cw;
    sb.style.setProperty('--mp-sw', (sw ? Math.min(1, cw / sw) * 100 : 100).toFixed(2) + '%'); sb.style.setProperty('--mp-sp', (max > 0 ? Math.max(0, Math.min(1, c3.scrollLeft / max)) : 0).toFixed(4));
  }
  /* 33 : la Sélection au fil du texte. Les lignes se composent ici : autant de lignes qu'il en faut, de longueurs aussi voisines que possible,
     un saut après le dernier titre de chaque ligne, et pas de séparateur en fin de ligne. */
  function ixEol() {
    var ix = host.querySelector('.pv-ix'); if (!ix) return;
    var its = ix.querySelectorAll(':scope > a.pv-it'); if (!its.length) return;
    var n = its.length, want = [], k;
    if (isOn(33) && window.innerWidth >= 901) {
      var cs = getComputedStyle(ix), avail = ix.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - 2;
      var w = [].map.call(its, function (a) { var t = a.querySelector('.pv-hl'); return t ? t.offsetWidth : a.offsetWidth; }), sep = 41;
      for (k = 0; k < n; k++) { var sq = its[k].querySelector('.pv-sq'); if (sq && sq.offsetWidth) { var q = getComputedStyle(sq); sep = sq.offsetWidth + (parseFloat(q.marginLeft) || 0) + (parseFloat(q.marginRight) || 0); break; } }
      var lines = 1, cur0 = w[0];
      for (k = 1; k < n; k++) { if (cur0 + sep + w[k] <= avail) cur0 += sep + w[k]; else { lines++; cur0 = w[k]; } }
      /* parmi les découpes en ce nombre de lignes, celle dont la plus longue ligne est la plus courte */
      var bestMax = Infinity;
      (function cut(start, left, ends, mx) {
        if (left === 1) { var x = 0; for (var i = start; i < n; i++) x += w[i] + (i > start ? sep : 0); var m = Math.max(mx, x); if (m < bestMax) { bestMax = m; want = ends.concat([n - 1]); } return; }
        var acc = 0;
        for (var e = start; e <= n - left; e++) { acc += w[e] + (e > start ? sep : 0); cut(e + 1, left - 1, ends.concat([e]), Math.max(mx, acc)); }
      })(0, lines, [], 0);
    }
    /* la page n'est retouchée que si la découpe change : cette fonction est rappelée à chaque mouvement de la page */
    var have = []; each(its, function (a, i) { if (a.classList.contains('mp-eol')) have.push(i); });
    var brs = ix.querySelectorAll(':scope > .mp-br'), okBr = brs.length === Math.max(0, want.length - 1);
    if (okBr) each(brs, function (b, i) { if (b.previousElementSibling !== its[want[i]]) okBr = false; });
    if (okBr && have.join() === want.join()) return;
    each(brs, function (b) { b.parentNode.removeChild(b); });
    each(its, function (a, i) { a.classList.toggle('mp-eol', want.indexOf(i) >= 0); });
    want.forEach(function (e, li) { if (li < want.length - 1) { var br = el('i', 'mp-br'); br.setAttribute('aria-hidden', 'true'); ix.insertBefore(br, its[e].nextSibling); } });
  }
  /* 24 et 55 : la page de rubrique reçoit sa phrase et les phrases des autres rubriques */
  var rpBox = document.querySelector('.rp'), KEYS = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  function rpDress() {
    if (!rpBox) return; var hd = rpBox.querySelector('.rp-h'); if (!hd) return;
    if (!hd.querySelector('.mp-rpt')) {
      var others = [].map.call(rpBox.querySelectorAll('.rp-o a[data-sec]'), function (a) { return a.dataset.sec; }), key = KEYS.filter(function (k) { return others.indexOf(k) < 0; })[0];
      var t = key && (TG[key] || {})[L()]; if (t) hd.appendChild(el('p', 'mp-rpt', t));
    }
    each(rpBox.querySelectorAll('.rp-o a[data-sec]'), function (a) { if (!a.querySelector('.mp-rot')) { var tt = (TG[a.dataset.sec] || {})[L()]; if (tt) a.appendChild(el('span', 'mp-rot', tt)); } });
  }
  /* ouverte, la page de rubrique se pose sur le vélin (65) : la feuille de style le sait par la classe « mp-rpo » */
  function rpState() { var o = !!(rpBox && rpBox.classList.contains('open')); if (root.classList.contains('mp-rpo') === o) return; root.classList.toggle('mp-rpo', o); scrollVars(); }
  if (rpBox) {
    new MutationObserver(rpDress).observe(rpBox, { childList: true, subtree: true });
    new MutationObserver(rpState).observe(rpBox, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- 21 : apparition au défilement ---------- */
  var io = null, ioT = [];
  function unwatch() { if (io) { io.disconnect(); io = null; } ioT.forEach(clearTimeout); ioT = []; each(host.querySelectorAll('.mp-w,[data-mp-seen]'), function (n) { n.classList.remove('mp-w', 'mp-in'); delete n.dataset.mpSeen; }); }
  function watch() {
    if (!isOn(21) || RM || !('IntersectionObserver' in window) || isArt()) return;
    if (!io) io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; var n = e.target; io.unobserve(n); n.classList.add('mp-in');
        ioT.push(setTimeout(function () { n.classList.remove('mp-w', 'mp-in'); }, 3200));   /* l'entrée jouée, la carte retrouve ses transitions de survol */
      });
    }, { threshold: .1, rootMargin: '0px 0px -5% 0px' });
    each(host.querySelectorAll('.pv-ob,.pv-ix,.pv-rs>.pv-sec,.pv-rs>.mp-as,.pv-rs .pv-c3>a,.pv-lr'), function (n) {
      if (n.dataset.mpSeen) return; n.dataset.mpSeen = '1'; n.classList.add('mp-w'); io.observe(n);
    });
  }

  function hero() { var a = host.querySelector('.hr.hr-a'), f = host.querySelector('.hr.hr-f'); return a && a.offsetHeight > 40 ? a : f && f.offsetHeight > 40 ? f : null; }

  /* ---------- 13 et 47 : l'œuvre défile dans son cadre ---------- */
  var panOn = false;
  function panOne(im, want, amp, vh) {
    if (im.dataset.mpy == null) {                                /* le cadrage d'origine se retient, pour être rendu tel quel */
      var o = im.style.objectPosition, m = (o || getComputedStyle(im).objectPosition || '50% 50%').split(/\s+/), y0 = parseFloat(m[1]);
      im.dataset.mpo = o; im.dataset.mpx = m[0] || '50%'; im.dataset.mpy = String(isNaN(y0) ? 50 : y0);
    }
    if (!want) { if (im.dataset.mpm) { im.style.objectPosition = im.dataset.mpo; delete im.dataset.mpm; } return; }
    var r = im.getBoundingClientRect(); if (r.bottom < -60 || r.top > vh + 60) return;
    var p = Math.max(0, Math.min(1, (r.top + r.height / 2) / vh)), y = +im.dataset.mpy + (p - .5) * amp;
    im.style.objectPosition = im.dataset.mpx + ' ' + Math.max(0, Math.min(100, y)).toFixed(2) + '%'; im.dataset.mpm = '1';
  }
  function pan() {
    var w13 = isOn(13) && !RM, w47 = isOn(47) && !RM, want = w13 || w47;
    if (!want && !panOn) return;
    var vh = window.innerHeight;
    each(host.querySelectorAll('.pv-rs .pv-c3 .ti img'), function (im) { panOne(im, w13, 30, vh); });
    each(host.querySelectorAll('.pv-lr .pv-md img'), function (im) { panOne(im, w47, 26, vh); });
    panOn = want;
  }

  /* ---------- ce qui suit le défilement : les mises en scène de la série 5 ---------- */
  function scrollVars() { scroll4(); }

  /* ---------- 46 : mesures de la une, pour le bandeau en pleine largeur ---------- */
  function frontMeasure() {
    var ct = host.querySelector('.pv-ct'); if (!ct || isArt()) return;
    var z = zoomOf(ct), pl = parseFloat(getComputedStyle(ct).paddingLeft) || 0, r = ct.getBoundingClientRect();
    root.style.setProperty('--mp-fx', Math.max(0, (r.left + pl * z) / z).toFixed(2) + 'px'); root.style.setProperty('--mp-fw', (root.clientWidth / z).toFixed(2) + 'px');
  }

  /* ---------- 27 : la marge de gauche de la page d'essai ---------- */
  var rail = el('div', 'mp-rail'); rail.setAttribute('aria-hidden', 'true'); document.body.appendChild(rail);
  function railFill() {
    var ar = host.querySelector('.pv-ar'); if (!ar) { rail.classList.remove('on'); return; }
    var k = host.querySelector('.hr-a .hr-k'), t = host.querySelector('.hr-a .hr-h'), sh = ar.querySelector('.pv-am .sh'), bk = ar.querySelector('.pv-bk');
    var sig = L() + '|' + (k ? k.textContent : '') + '|' + (t ? t.textContent : '') + '|' + (sh ? sh.children.length : 0);
    if (rail.dataset.sig === sig || !t) return; rail.dataset.sig = sig; rail.textContent = '';
    rail.appendChild(el('div', 'mp-rk', k ? k.textContent : '')); rail.appendChild(el('div', 'mp-rt', t.textContent));
    var pr = el('div', 'mp-rp'); pr.appendChild(el('i')); rail.appendChild(pr);
    if (sh) {
      rail.appendChild(el('div', 'mp-rs', (TX[L()] || TX.en).share));
      each(sh.children, function (c) {
        if (c.tagName === 'B') return;
        var a = c.tagName === 'A' ? el('a', 'mp-ra', c.textContent) : el('button', 'mp-ra', c.textContent);
        if (c.tagName === 'A') { a.href = c.href; a.target = '_blank'; a.rel = 'noopener'; } else { a.type = 'button'; a.addEventListener('click', function () { c.click(); setTimeout(function () { a.textContent = c.textContent; }, 60); }); }
        a.tabIndex = -1; rail.appendChild(a);
      });
    }
    if (bk) { var up = el('a', 'mp-ra mp-ru', bk.textContent); up.href = '#'; up.tabIndex = -1; up.addEventListener('click', function (ev) { ev.preventDefault(); bk.click(); }); rail.appendChild(up); }
  }
  function measure() {
    var ct = host.querySelector('.pv-ct'), ar = host.querySelector('.pv-ar'); if (!ct || !ar) return;
    var z = zoomOf(ct), cs = getComputedStyle(ct), pl = parseFloat(cs.paddingLeft) || 0;
    var cr = ct.getBoundingClientRect(), a = ar.getBoundingClientRect(), left = cr.left + pl * z;
    var room = a.left - left - 44; root.style.setProperty('--mp-rx', Math.round(left) + 'px'); root.style.setProperty('--mp-rw', Math.max(120, Math.min(210, Math.round(room))) + 'px');
    railScroll();
  }
  function railScroll() {
    var ar = host.querySelector('.pv-ar'); if (!ar || !isOn(27)) { rail.classList.remove('on'); return; }
    var tx = ar.querySelector('.pv-tx'), hr = host.querySelector('.hr-a'); if (!tx) return;
    var nb = nav.getBoundingClientRect().bottom, r = tx.getBoundingClientRect(), vh = window.innerHeight;
    root.style.setProperty('--mp-ry', Math.round(nb + 44) + 'px');
    var top = nb + 44, past = !hr || (root.classList.contains('mp-zin') ? root.classList.contains('mp-zdone') : hr.getBoundingClientRect().bottom < nb + 60), xgs = ar.querySelectorAll('.xg,.mp-dt');
    /* l'exergue déborde de la colonne de texte : la marge s'efface le temps de son passage */
    function free(box) { var bot = top + box.offsetHeight; return r.bottom > bot + 30 && ![].some.call(xgs, function (x) { var q = x.getBoundingClientRect(); return q.bottom > top - 24 && q.top < bot + 24; }); }
    rail.classList.toggle('on', past && free(rail));
    var p = Math.max(0, Math.min(1, (vh * .5 - r.top) / Math.max(1, r.height)));
    root.style.setProperty('--mp-p', p.toFixed(4));
  }

  /* ---------- 23 : l'essai s'ouvre par un fondu enchaîné (transition de vue) ; une pièce de la série 5 marquée « data-mp-vt » grandit jusqu'à la grande image de l'essai ---------- */
  var bypass = false, vtRun = false;
  function vtFrom(a, d) { if (!d.slug) return null; var v = a.matches('[data-mp-vt]') ? a : a.querySelector('[data-mp-vt]'); return v && v.getClientRects().length ? v : null; }
  function navigate(d) {
    var p = host.querySelector('.pv') || host, a = el('a'); a.href = '#'; a.style.display = 'none';
    if (d.slug) a.dataset.slug = d.slug; else a.dataset.front = '1';
    p.appendChild(a); bypass = true; try { a.click(); } finally { bypass = false; } if (a.parentNode) a.parentNode.removeChild(a);
  }
  host.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a'); if (!a || !host.contains(a)) return;
    if (a.dataset.mpSec) {                                       /* « Toute la rubrique » ouvre la page de la rubrique */
      ev.preventDefault(); ev.stopPropagation();
      var to = nav.querySelector('.hd-2 a[data-sec="' + a.dataset.mpSec + '"]'); if (to) to.click(); return;
    }
    if (bypass || vtRun) return;
    if (ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var d = a.dataset; if (!d.slug && !d.front) return;
    if (!isOn(23) || RM || !document.startViewTransition) { fl.classList.remove('on'); return; }
    ev.preventDefault();                                         /* la page ne navigue pas d'elle-même : la transition s'en charge */
    vtRun = true;
    var from = vtFrom(a, d), to = null;
    if (from) from.style.viewTransitionName = 'mp-hero'; else fl.classList.remove('on');
    var vt = null, update = function () {
      navigate({ slug: d.slug, front: d.front });
      if (from) { from.style.viewTransitionName = ''; fl.classList.remove('on'); }
      return new Promise(function (res) {
        var n = 0;
        (function wait() {
          var hi = host.querySelector('.hr-a img');
          if (!d.slug || hi || n++ > 16) {
            if (from && hi) { to = host.querySelector('.hr.hr-a'); if (to) to.style.viewTransitionName = 'mp-hero'; }
            var fin = function () { setTimeout(res, 90); };
            if (hi && hi.decode) hi.decode().then(fin, fin); else fin();
            return;
          }
          setTimeout(wait, 25);
        })();
      });
    };
    var clean = function () { vtRun = false; if (to) to.style.viewTransitionName = ''; if (from) from.style.viewTransitionName = ''; };
    try { vt = document.startViewTransition(update); } catch (e) { vt = null; }
    if (vt && vt.finished) vt.finished.then(clean, clean); else { if (!vt) navigate({ slug: d.slug, front: d.front }); clean(); }
  }, true);

  /* =====================================================================
     SÉRIE 4 : des mises en scène entières.
     Chacune construit ses pièces à partir des essais lus sur les cartes de la une (titre, chapô, œuvre, rubrique),
     les pose devant les blocs qu'elle remplace et les retire dès qu'elle n'est plus cochée.
     Les pièces d'une mise en scène des rubriques portent la classe « mp-ms ». Celles qui valent pour une rubrique se logent dans sa rangée d'origine,
     dont l'intitulé reste en place, invisible et sans hauteur : la barre du haut continue ainsi de savoir quelle rubrique est à l'écran.
     ===================================================================== */
  var MP4 = {};
  /* le texte d'un élément, blancs ordinaires resserrés ; les espaces insécables restent en place (pas de « ? » rejeté seul à la ligne) */
  function clean(t) { return t.replace(/[ \t\r\n\f]+/g, ' ').replace(/^ +| +$/g, ''); }
  function txt(n) { return n ? clean(n.textContent) : ''; }
  function ownText(n, skip) { var t = ''; each(n.childNodes, function (c) { if (c.nodeType === 1 && c.matches(skip)) return; t += c.textContent; }); return clean(t); }
  function wide() { return window.innerWidth >= 1100; }
  function gone(sel, scope) { each((scope || host).querySelectorAll(sel), function (x) { if (x.parentNode) x.parentNode.removeChild(x); }); }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  /* les essais et les rubriques, tels que la une les présente */
  var DATA = null, dataSig = '';
  function data() {
    var rss = host.querySelectorAll('.pv-ct > .pv-rs[data-rb]'); if (!rss.length) return null;
    var sig = L() + '|' + rss.length + '|' + txt(rss[0].querySelector('.pv-c3 .pv-hl'));
    if (DATA && dataSig === sig) return DATA;
    var d = { rubs: [], by: {} };
    each(rss, function (rs) {
      var rb = rs.dataset.rb, r = { rb: rb, name: txt(rs.querySelector('.pv-sec .pv-sl')), tl: (TG[rb] || {})[L()] || '', slugs: [] };
      each(rs.querySelectorAll('.pv-c3 > a[data-slug]'), function (a) {
        var im = a.querySelector('.ti img'), s = a.dataset.slug;
        d.by[s] = { slug: s, rb: rb, rbName: r.name, title: txt(a.querySelector('.pv-hl')), sf: txt(a.querySelector('.pv-sf')), src: im ? im.getAttribute('src') : 'met-' + s + '.jpg', pos: im ? (im.dataset.mpo != null ? im.dataset.mpo : im.style.objectPosition) : '', href: a.getAttribute('href') || '#' };
        r.slugs.push(s);
      });
      d.rubs.push(r);
    });
    DATA = d; dataSig = sig; return d;
  }
  function lk(e, cls) { var a = el('a', cls); a.href = e.href; a.dataset.slug = e.slug; return a; }
  function pic(e) { var im = el('img'); im.alt = ''; im.decoding = 'async'; im.src = e.src; if (e.pos) im.style.objectPosition = e.pos; return im; }
  /* un texte découpé mot à mot : chaque mot dans sa boîte, numérotée pour les apparitions en cascade */
  function wordsIn(node, text, n0) { var n = n0 || 0; node.textContent = ''; text.split(' ').forEach(function (w, i) { if (i) node.appendChild(document.createTextNode(' ')); var b = el('span', 'mp-wd', w); b.style.setProperty('--w', n++); node.appendChild(b); }); return n; }
  /* la pièce se loge dans la rangée, juste après son intitulé (qui garde ainsi sa place en tête) */
  function into(rs, sec) { var h = rs.querySelector(':scope > .pv-sec'); rs.insertBefore(sec, h ? h.nextSibling : rs.firstChild); }
  function rsOf(rb) { return host.querySelector('.pv-ct > .pv-rs[data-rb="' + rb + '"]'); }
  /* le cadre d'une œuvre, avec son cartel mot à mot */
  function frame(e, cls) { var f = el('span', 'mp-kf ' + cls); f.appendChild(pic(e)); var ck = cartelNode(e.slug); if (ck) f.appendChild(ck); return f; }

  /* mesures communes : hauteur de fenêtre, de barre et de panneau, ramenées à l'échelle de la feuille (qui est agrandie par un zoom) */
  var NAVH = 93;
  function vars4() {
    var ct = host.querySelector('.pv-ct'), z = ct ? zoomOf(ct) || 1 : 1;
    if (nav.classList.contains('nav-scrolled')) { var nh = nav.getBoundingClientRect().height; if (nh > 40 && nh < 140) NAVH = nh; }
    root.style.setProperty('--mp-vh', (window.innerHeight / z).toFixed(1)); root.style.setProperty('--mp-nh', (NAVH / z).toFixed(1)); root.style.setProperty('--mp-ph', (46 / z).toFixed(1));
    if (ct) { var pl = parseFloat(getComputedStyle(ct).paddingLeft) || 0, r = ct.getBoundingClientRect(); root.style.setProperty('--mp-fx', Math.max(0, (r.left + pl * z) / z).toFixed(2) + 'px'); root.style.setProperty('--mp-fw', (root.clientWidth / z).toFixed(2) + 'px'); }
    root.style.setProperty('--mp-nr', NAVH + 'px');
    return z;
  }
  var NAVREAL = 93;
  function eio(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function mixc(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function rgb(c, a) { return 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + (a == null ? 1 : a.toFixed(3)) + ')'; }
  function ramp(R, t) { return t < .5 ? mixc(R[0], R[1], t * 2) : mixc(R[1], R[2], t * 2 - 1); }
  var T5 = { fr: { kos: 'Tous les essais de la revue, une constellation par rubrique' }, en: { kos: 'Every essay in the review, one constellation per section' }, it: { kos: 'Tutti i saggi della rivista, una costellazione per rubrica' }, zh: { kos: '本刊全部文章，每个栏目一个星座' } };

  /* =====================================================================
     L'OUVERTURE. La nuit, le collier qui se dessine et le titre restent tels qu'ils ont été validés (99).
     Le volet est retiré : sans rien cocher, la nuit se dissout sur la couverture. Les passages 113 à 118 prennent sa place.
     ===================================================================== */
  var NIGHT = [18, 14, 10], PAPER = [244, 239, 230], ouv = null, ouvRaf = 0, ouvT = [], EVS = ['wheel', 'pointerdown', 'keydown', 'touchstart'];
  var PASS = { 113: ['gem', 'd'], 114: ['gem', 's'], 115: ['gem', 'r'], 121: ['gem', 'e'], 116: ['sky'], 117: ['ridge'], 122: ['ridge', 'd'], 118: ['drop'] };
  function passOn() { if (cmp) return 0; for (var k in PASS) if (isOn(+k)) return +k; return 0; }
  function ouvEnd() { cancelAnimationFrame(ouvRaf); ouvT.forEach(clearTimeout); ouvT = []; if (ouv && ouv.parentNode) ouv.parentNode.removeChild(ouv); ouv = null; EVS.forEach(function (e) { window.removeEventListener(e, ouvSkip, true); }); }
  function ouvOut(ms) { if (!ouv || ouv.dataset.out) return; ouv.dataset.out = '1'; ouv.style.transition = 'opacity ' + ms + 'ms ease'; ouv.style.opacity = '0'; ouvT.push(setTimeout(ouvEnd, ms + 60)); }
  function ouvSkip(ev) { if (!ouv || ouv.dataset.out) return; if (ev && ev.target && ev.target.closest && ev.target.closest('.mp')) return; ouvOut(450); }
  function ouvPlay(force) {
    ouvEnd(); if (RM || cmp === 2 || isArt()) return;
    if (!force) { try { if (sessionStorage.getItem('taoa-mep-ouv')) return; sessionStorage.setItem('taoa-mep-ouv', '1'); } catch (e) {} }
    var n = passOn(), kind = n ? PASS[n] : ['fade'], nm = nav.querySelector('.hd-n'), tg = nav.querySelector('.hd-g');
    ouv = el('div', 'mp-ouv'); ouv.setAttribute('aria-hidden', 'true');
    ouv.innerHTML = '<canvas></canvas><div class="mp-ouc"><div class="mp-ous"><svg viewBox="0 0 120 60" focusable="false"><path class="a" pathLength="1" d="M26 12C32 44 88 44 94 12"/><path class="b" pathLength="1" d="M30 12C35 36 85 36 90 12"/><circle class="c au" pathLength="1" cx="26" cy="12" r="1.4"/><circle class="c au" pathLength="1" cx="94" cy="12" r="1.4"/><path class="d" pathLength="1" d="M60 35V31"/><path class="e au" pathLength="1" d="M60 35C54 41 54 49 60 52C66 49 66 41 60 35Z"/></svg></div><div class="mp-out"><p class="mp-oun"></p><p class="mp-oug"></p></div></div>';
    ouv.querySelector('.mp-oun').textContent = nm ? txt(nm) : 'The Art of Adornment'; ouv.querySelector('.mp-oug').textContent = tg ? txt(tg) : '';
    document.body.appendChild(ouv);
    EVS.forEach(function (e) { window.addEventListener(e, ouvSkip, true); });
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (ouv) ouv.classList.add('go'); }); });
    var T0 = performance.now(), P0 = 2750;                       /* le collier et le titre sont posés : le passage commence */
    if (kind[0] === 'fade') { ouvT.push(setTimeout(function () { ouvOut(1100); }, P0 + 150)); return; }
    var cv = ouv.querySelector('canvas'), ctx = cv.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 1.5), W = 0, H = 0, sc = null;
    function size() { W = window.innerWidth; H = window.innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size();
    (function loop() {
      if (!ouv) return; var tau = performance.now() - T0 - P0;
      if (tau >= 0) {
        if (!sc) { if (W !== window.innerWidth || H !== window.innerHeight) size(); sc = SCENES[kind[0]](ctx, W, H, dpr, kind[1]); ouv.classList.add('pass', 'p-' + kind[0], 'cv'); }
        sc.draw(tau); if (tau >= sc.dur) ouvOut(sc.out || 500);
      }
      ouvRaf = requestAnimationFrame(loop);
    })();
  }
  /* la couverture telle qu'elle se tient à l'écran (l'image et ses deux voiles), pour le passage par la gemme */
  function shot(W, H, dpr, around) {
    var c = document.createElement('canvas'), x = c.getContext('2d'), hr = host.querySelector('.hr.hr-f'), im = hr && hr.querySelector(':scope > img');
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); x.scale(dpr, dpr); x.fillStyle = rgb(around || PAPER); x.fillRect(0, 0, W, H);
    if (im && im.complete && im.naturalWidth) {
      var b = hr.getBoundingClientRect(), iw = im.naturalWidth, ih = im.naturalHeight, k = Math.max(b.width / iw, b.height / ih), dw = iw * k, dh = ih * k, op = (im.style.objectPosition || '50% 50%').split(' '), fx = parseFloat(op[0]) / 100, fy = parseFloat(op[1]) / 100, g;
      if (!(fx >= 0)) fx = .5; if (!(fy >= 0)) fy = .5;
      x.save(); x.beginPath(); x.rect(b.left, b.top, b.width, b.height); x.clip(); x.fillStyle = '#111'; x.fillRect(b.left, b.top, b.width, b.height);
      x.drawImage(im, b.left + (b.width - dw) * fx, b.top + (b.height - dh) * fy, dw, dh);
      g = x.createLinearGradient(0, b.top, 0, b.top + b.height * .38); g.addColorStop(0, 'rgba(16,12,9,.68)'); g.addColorStop(.55, 'rgba(16,12,9,.34)'); g.addColorStop(1, 'rgba(16,12,9,0)'); x.fillStyle = g; x.fillRect(b.left, b.top, b.width, b.height * .38);
      g = x.createLinearGradient(0, b.top, 0, b.bottom); g.addColorStop(.26, 'rgba(16,12,9,0)'); g.addColorStop(.58, 'rgba(16,12,9,.56)'); g.addColorStop(1, 'rgba(16,12,9,.92)'); x.fillStyle = g; x.fillRect(b.left, b.top, b.width, b.height);
      x.restore();
    }
    return c;
  }
  function dropAt() { var s = ouv.querySelector('svg').getBoundingClientRect(), k = s.width / 120; return [s.left + 60 * k, s.top + 43.5 * k, k]; }
  var SCENES = {
    /* 118 · par la pendeloque : la goutte d'or s'ouvre comme une fenêtre sur la couverture, et l'on passe au travers */
    drop: function (ctx, W, H) {
      var o = dropAt();
      return { dur: 2000, out: 300, draw: function (tau) {
        var e = clamp(tau / 1850), g = o[2] * (1 + 1.6 * e + 170 * e * e * e * e * e);
        ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = rgb(NIGHT); ctx.fillRect(0, 0, W, H);
        ctx.save(); ctx.translate(o[0], o[1]); ctx.scale(g, g); ctx.translate(-60, -43.5);
        ctx.beginPath(); ctx.moveTo(60, 35); ctx.bezierCurveTo(54, 41, 54, 49, 60, 52); ctx.bezierCurveTo(66, 49, 66, 41, 60, 35); ctx.closePath();
        ctx.globalCompositeOperation = 'destination-out'; ctx.fill();
        ctx.globalCompositeOperation = 'source-over'; ctx.lineWidth = 1.5 / g; ctx.strokeStyle = 'rgba(214,194,154,' + (1 - e * e * e).toFixed(3) + ')'; ctx.shadowColor = 'rgba(214,194,154,.95)'; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
        ctx.restore();
      } };
    },
    /* 116 · la traversée du ciel de nuit : les étoiles d'or filent, des figures en pointillé croisent la route, puis le jour se lève */
    sky: function (ctx, W, H) {
      var S = [], i, D = 4800;
      for (i = 0; i < 520; i++) S.push([(hash(i * 3 + 1) - .5) * 2.6, (hash(i * 3 + 2) - .5) * 2.6, hash(i * 3 + 3), hash(i * 7 + 5), hash(i * 11 + 9) < .15, hash(i * 13 + 4) < .045]);
      var FIG = [{ x: -.5, y: -.24, z: .62, p: [[0, 0], [.12, -.07], [.2, .03], [.31, -.02], [.26, .14]] }, { x: .28, y: .12, z: .9, p: [[0, 0], [.09, .1], [.2, .06], [.17, -.08], [.3, -.12], [.38, 0]] }, { x: -.14, y: .3, z: 1.2, p: [[0, 0], [.1, -.05], [.18, .06], [.3, .02]] }, { x: .34, y: -.3, z: 1.45, p: [[0, 0], [.08, .08], [.19, .03], [.27, .12]] }];
      /* la voie lactée : une écharpe de poussière fine, semée une fois, sur une lueur très douce */
      var dust = document.createElement('canvas'), dx = dust.getContext('2d'), g0; dust.width = 1000; dust.height = 360;
      g0 = dx.createRadialGradient(500, 180, 0, 500, 180, 500); g0.addColorStop(0, 'rgba(226,205,160,.10)'); g0.addColorStop(1, 'rgba(226,205,160,0)'); dx.save(); dx.translate(0, 180); dx.scale(1, .2); dx.translate(0, -180); dx.fillStyle = g0; dx.fillRect(0, -720, 1000, 1800); dx.restore();
      for (i = 0; i < 4200; i++) { var u = hash(i * 1.7 + 4), env = Math.pow(Math.sin(u * 3.1416), .7), gy = (hash(i * 2.3 + 1) + hash(i * 3.1 + 2) + hash(i * 4.7 + 3) + hash(i * 6.1 + 8) - 2) * 62 * env; dx.fillStyle = hash(i * 5.3) < .2 ? 'rgba(196,208,232,' + (.18 + hash(i) * .5).toFixed(2) + ')' : 'rgba(232,212,168,' + (.14 + hash(i + .5) * .5).toFixed(2) + ')'; dx.fillRect(u * 1000, 180 + gy, hash(i + .2) < .1 ? 1.5 : .9, .9); }
      function spark(x, y, r, al) { var g = ctx.createRadialGradient(x, y, 0, x, y, r * 5); g.addColorStop(0, 'rgba(246,230,190,' + (al * .5).toFixed(3) + ')'); g.addColorStop(1, 'rgba(246,230,190,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); ctx.strokeStyle = 'rgba(250,238,206,' + (al * .8).toFixed(3) + ')'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(x - r * 4.5, y); ctx.lineTo(x + r * 4.5, y); ctx.moveTo(x, y - r * 4.5); ctx.lineTo(x, y + r * 4.5); ctx.stroke(); }
      return { dur: D, out: 800, draw: function (tau) {
        var cx = W / 2, cy = H * .47, f = Math.max(W, H) * .5, tr = 1.35 * eio(clamp(tau / 3900)), sp = tr - 1.35 * eio(clamp((tau - 40) / 3900)), dawn = eio(clamp((tau - 3000) / 1700)), a0 = clamp(tau / 700), nt = 1 - dawn, top, bot, g, k;
        top = dawn < .5 ? mixc([9, 9, 14], [30, 34, 54], dawn * 2) : mixc([30, 34, 54], [228, 218, 200], dawn * 2 - 1); bot = dawn < .5 ? mixc(NIGHT, [214, 164, 104], dawn * 2) : mixc([214, 164, 104], PAPER, dawn * 2 - 1);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgb(mixc(NIGHT, top, a0))); g.addColorStop(.55, rgb(mixc(NIGHT, mixc(top, bot, .3), a0))); g.addColorStop(1, rgb(mixc(NIGHT, bot, a0))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.42); k = (W / 1000) * (1.25 + tr * .6); ctx.scale(k, k); ctx.globalAlpha = a0 * nt * nt; ctx.drawImage(dust, -500, -180); ctx.restore(); ctx.globalAlpha = 1; ctx.lineCap = 'round';
        for (i = 0; i < S.length; i++) {
          var s = S[i], zz = ((s[2] - tr) % 1 + 1) % 1, z = .035 + zz, x = cx + s[0] / z * f * .32, y = cy + s[1] / z * f * .32; if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;
          var al = clamp((1 - zz) * 5) * clamp(zz * 30) * a0 * nt * (.6 + .4 * Math.sin(tau * .004 + i)), r = Math.min(2.4, (.35 + s[3] * .9) * .2 / Math.pow(z, .85));
          ctx.fillStyle = s[4] ? 'rgba(206,216,236,' + al.toFixed(3) + ')' : 'rgba(236,214,166,' + al.toFixed(3) + ')';
          if (Math.abs(sp) > .0009 && zz < .5) { var z2 = z + Math.abs(sp) * .75, x2 = cx + s[0] / z2 * f * .32, y2 = cy + s[1] / z2 * f * .32; ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = Math.max(.55, r); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x, y); ctx.stroke(); }
          else { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
          if (s[5] && zz < .7) spark(x, y, r, al);
        }
        FIG.forEach(function (F) {
          var z = F.z - tr * .98; if (z < .1 || z > 1.25) return; var al = clamp((1.25 - z) * 4) * clamp((z - .1) * 7) * a0 * nt, P = F.p.map(function (p) { return [cx + (F.x + p[0]) / z * f * .55, cy + (F.y + p[1]) / z * f * .55]; });
          ctx.strokeStyle = 'rgba(226,205,160,' + (al * .85).toFixed(3) + ')'; ctx.lineWidth = 1.3; ctx.setLineDash([.6, 6 / Math.max(.45, z)]); ctx.beginPath(); P.forEach(function (p, q) { if (q) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.setLineDash([]);
          P.forEach(function (p, q) { var r = (q % 2 ? 1.5 : 2.3) / Math.pow(z, .6); ctx.fillStyle = 'rgba(246,230,190,' + al.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.2832); ctx.fill(); if (!(q % 2)) spark(p[0], p[1], r * .8, al * .8); });
        });
        ctx.globalCompositeOperation = 'source-over';
        if (dawn > 0) { g = ctx.createRadialGradient(cx, H * 1.05, 0, cx, H * 1.05, Math.max(W, H) * .95); g.addColorStop(0, 'rgba(255,232,186,' + (dawn * (1 - dawn * .5)).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,232,186,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
      } };
    },
    /* 117 · le survol des crêtes : une vallée minérale sous les étoiles d'or, que l'on remonte vers la première lueur */
    ridge: function (ctx, W, H, dpr, kind) {
      var dn = kind === 'd', D = 5200, ST = [], i; for (i = 0; i < 240; i++) ST.push([hash(i * 2.1 + 7), hash(i * 3.3 + 2) * .6, .45 + hash(i * 5.1) * 1.15, hash(i * 7.7) < .15]);
      function vn(x) { var i0 = Math.floor(x), t = x - i0, u = t * t * (3 - 2 * t); return hash(i0 * 1.31 + 9.1) * (1 - u) + hash((i0 + 1) * 1.31 + 9.1) * u; }
      function prof(x) { if (dn) { var a2 = .5 + .5 * Math.sin(x * 1.7 + 4.2 * vn(x * .31 + 3)), b2 = .5 + .5 * Math.sin(x * 4.3 + 2.1 * vn(x * .8 + 50)); return Math.min(1, Math.pow(a2, 1.8) * .78 + b2 * .14); }   /* les dunes : des crêtes longues et lisses */
        var a = 1 - Math.abs(2 * vn(x) - 1), b = 1 - Math.abs(2 * vn(x * 2.3 + 40) - 1), c = vn(x * 6.1 + 90); return Math.min(1, Math.pow(a, 1.35) * .6 + b * b * .28 + c * .12); }
      return { dur: D, out: 800, draw: function (tau) {
        var hy = H * .5, S = H * .19, tr = 3.6 * eio(clamp(tau / 4700)), dawn = eio(clamp((tau - 2500) / 2400)), a0 = clamp(tau / 900), dz = .5, top, hz, glow, g, j, x;
        top = dawn < .5 ? mixc([6, 7, 12], [26, 30, 48], dawn * 2) : mixc([26, 30, 48], [226, 216, 198], dawn * 2 - 1); hz = dawn < .5 ? mixc([36, 30, 34], [226, 178, 116], dawn * 2) : mixc([226, 178, 116], PAPER, dawn * 2 - 1); glow = mixc([200, 160, 112], [255, 230, 184], dawn);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; g = ctx.createLinearGradient(0, 0, 0, hy * 1.04); g.addColorStop(0, rgb(mixc(NIGHT, top, a0))); g.addColorStop(1, rgb(mixc(NIGHT, hz, a0))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        for (i = 0; i < ST.length; i++) { var s = ST[i], al = a0 * (1 - dawn * 1.5) * (.55 + .45 * Math.sin(tau * .003 + i * 1.7)) * (1 - s[1]); if (al <= .02) continue; ctx.fillStyle = s[3] ? 'rgba(206,216,236,' + al.toFixed(3) + ')' : 'rgba(236,214,166,' + al.toFixed(3) + ')'; ctx.beginPath(); ctx.arc(s[0] * W, s[1] * H + tr * 6, s[2], 0, 6.2832); ctx.fill(); }
        g = ctx.createRadialGradient(W * .5, hy, 0, W * .5, hy, W * (.42 + .3 * dawn)); g.addColorStop(0, rgb(glow, a0 * (.5 + .46 * dawn))); g.addColorStop(.45, rgb(glow, a0 * (.15 + .25 * dawn))); g.addColorStop(1, rgb(glow, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        var j0 = Math.ceil((tr + .14) / dz), far = dn ? mixc([104, 74, 58], hz, .3 + .45 * dawn) : mixc([78, 66, 70], hz, .34 + .42 * dawn), near = dn ? mixc([16, 10, 7], [128, 82, 46], dawn) : mixc([9, 8, 10], [60, 46, 38], dawn);
        for (j = j0 + 15; j >= j0; j--) {
          var z = j * dz - tr, t = clamp((z - .2) / 6.5), c = mixc(near, far, Math.pow(t, .55)), off = j * 17.31, al = a0 * clamp((z - .14) / .3), yb = hy + S / z;
          g = ctx.createLinearGradient(0, yb - S * .3 / z, 0, yb + S * .5 / z); g.addColorStop(0, rgb(glow, 0)); g.addColorStop(.6, rgb(mixc(glow, hz, .5), .19 * a0 * (1 - t * .45))); g.addColorStop(1, rgb(glow, 0)); ctx.fillStyle = g; ctx.fillRect(0, yb - S * .3 / z, W, S * .8 / z);   /* la brume au pied de chaque rang */
          g = ctx.createLinearGradient(0, yb - 2.1 * S / z, 0, yb + .4 * S / z); g.addColorStop(0, rgb(mixc(c, glow, dn ? .3 + .34 * dawn : .16 + .16 * dawn), al)); g.addColorStop(1, rgb(c, al)); ctx.fillStyle = g;
          ctx.beginPath(); ctx.moveTo(-4, H + 4);
          for (x = -4; x <= W + 8; x += 6) { var xw = (x - W / 2) / W * z * 2.6, side = Math.min(1, Math.abs(xw) / 1.15), h = dn ? (.3 + 1.15 * Math.pow(side, 1.3)) * prof(xw * .9 + off) + .05 * side : (.14 + 2.25 * Math.pow(side, 1.25)) * prof(xw * .9 + off) + .1 * side; ctx.lineTo(x, hy + (1 - h) * S / z); }
          ctx.lineTo(W + 8, H + 4); ctx.closePath(); ctx.fill();
        }
        if (dawn > .5) { g = ctx.createRadialGradient(W * .5, hy, 0, W * .5, hy, W * 1.1); g.addColorStop(0, rgb(PAPER, clamp((dawn - .5) / .42))); g.addColorStop(clamp((dawn - .5) / .5 + .02), rgb(PAPER, clamp((dawn - .62) / .38))); g.addColorStop(1, rgb(PAPER, clamp((dawn - .72) / .28))); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
      } };
    },
    /* 113 à 115 · le voyage dans la gemme : on entre par la pendeloque, les facettes défilent, puis la couverture se recompose à travers elles */
    gem: function (ctx, W, H, dpr, tint) {
      var o = dropAt(), snap = shot(W, H, dpr), pat = ctx.createPattern(shot(W, H, dpr, [16, 12, 9]), 'repeat'),   /* pour les facettes, la couverture bordée de nuit : aucun éclat de papier clair pendant qu'elle se recompose */
         D = 4400, N = 20, G = 1.5, r0 = 6;
      var R3 = { d: [[5, 6, 10], [66, 74, 96], [236, 240, 250]], s: [[2, 5, 24], [20, 50, 152], [200, 220, 255]], r: [[22, 1, 5], [156, 14, 36], [255, 210, 206]], e: [[1, 12, 8], [8, 104, 66], [198, 246, 222]] }[tint] || null;
      return { dur: D, out: 550, draw: function (tau) {
        var tr = eio(clamp(tau / 2700)), u = 5.6 * tr, img = clamp((tau - 1900) / 900), res = eio(clamp((tau - 2500) / 1500)), a0 = clamp(tau / 500), cx = o[0] + (W / 2 - o[0]) * tr, cy = o[1] + (H * .46 - o[1]) * tr;
        var diag = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)), K = Math.ceil(Math.log(diag * 1.2 / r0) / Math.log(G)) + 1, n1 = Math.floor(u) + 1, rot = (1 - res) * (.45 * Math.sin(tau / 1900) + tau * .00008), phi = tau * .0019, glint = [], edge = new Path2D(), n, j, ty;
        function V(n, j) { var a = (j + (n & 1 ? .5 : 0)) * 6.283185307 / N + rot, rr = r0 * Math.pow(G, u - n); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a) * .97]; }
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = rgb(NIGHT); ctx.fillRect(0, 0, W, H);
        for (n = n1; n > n1 - K; n--) {
          var depth = clamp((u - n + 1) / K), born = clamp(r0 * Math.pow(G, u - n + 1) / 52);
          for (j = 0; j < N; j++) for (ty = 0; ty < 2; ty++) {
            var A = ty ? V(n - 1, j) : V(n, j), B = ty ? V(n - 1, j + 1) : V(n, j + 1), C = ty ? V(n, (n & 1) ? j : j + 1) : V(n - 1, (n & 1) ? j + 1 : j);
            var id = n * 97 + j * 2 + ty, h1 = hash(id), h2 = hash(id + .37), h3 = hash(id + .71), lum = Math.pow(.5 + .5 * Math.cos(h1 * 6.2832 - phi + n * .8), 2.4) * (.45 + .55 * h2) * (ty ? .8 : 1);
            var e = eio(clamp(res * 1.7 - depth * .7)), ia = clamp(img * 1.5 - h3 * .5), c = ramp(R3, lum);
            if (tint === 'd' && h2 > .58) c = mixc(c, [255, 238, 208], .35 * lum);            /* un tiers des facettes tire vers le champagne */
            ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.closePath();
            if (ia < 1) {
              var gf = ctx.createLinearGradient(C[0], C[1], (A[0] + B[0]) / 2, (A[1] + B[1]) / 2); gf.addColorStop(0, rgb(mixc(c, R3[2], .22 * lum), a0 * born)); gf.addColorStop(1, rgb(mixc(c, R3[0], .5), a0 * born)); ctx.fillStyle = gf; ctx.fill();
              if (tint === 'd' && h3 > .9 && depth < .5 && lum > .2) { ctx.fillStyle = 'hsla(' + ((h2 * 360 + tau * .05) % 360).toFixed(0) + ',72%,74%,' + (.5 * a0 * born * (1 - img)).toFixed(3) + ')'; ctx.fill(); }   /* les feux : rares, pâles, au cœur de la pierre */
            }
            if (ia > 0) {                                           /* la facette prend la couverture, d'abord déplacée et tournée, puis exacte */
              var fx = (A[0] + B[0] + C[0]) / 3, fy = (A[1] + B[1] + C[1]) / 3, q = 1 - e, dd = Math.hypot(fx - cx, fy - cy) || 1, sh = (40 + 300 * h2) * q;
              pat.setTransform(new DOMMatrix().translateSelf(fx + (fx - cx) / dd * sh, fy + (fy - cy) / dd * sh).rotateSelf((h1 - .5) * 95 * q).scaleSelf(1 + (.5 + 2.2 * h3) * q).translateSelf(-fx, -fy).scaleSelf(1 / dpr));
              ctx.globalAlpha = ia; ctx.fillStyle = pat; ctx.fill(); ctx.globalAlpha = 1;
            }
            if (lum > .68 && e < 1) glint.push([A, B, C, (lum - .68) * 2.6 * (1 - e) * a0 * born * (1 - .8 * depth * img)]);
            edge.moveTo(A[0], A[1]); edge.lineTo(B[0], B[1]); edge.lineTo(C[0], C[1]);
          }
        }
        ctx.globalCompositeOperation = 'lighter';
        glint.forEach(function (t) { ctx.fillStyle = 'rgba(255,250,236,' + Math.min(.6, t[3] * (.3 - .26 * img)).toFixed(3) + ')'; ctx.beginPath(); ctx.moveTo(t[0][0], t[0][1]); ctx.lineTo(t[1][0], t[1][1]); ctx.lineTo(t[2][0], t[2][1]); ctx.closePath(); ctx.fill(); });
        if (res < 1) { ctx.strokeStyle = 'rgba(255,240,214,' + (.2 * (1 - res) * a0).toFixed(3) + ')'; ctx.lineWidth = .7; ctx.stroke(edge); }
        if (img < 1) { var gl = ctx.createRadialGradient(cx, cy, 0, cx, cy, 70 + 300 * tr); gl.addColorStop(0, 'rgba(255,246,226,' + (.9 * a0 * (1 - img)).toFixed(3) + ')'); gl.addColorStop(1, 'rgba(255,246,226,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H); }
        ctx.globalCompositeOperation = 'source-over';
        if (res > .9) { ctx.globalAlpha = clamp((res - .9) / .1); ctx.drawImage(snap, 0, 0, W, H); ctx.globalAlpha = 1; }
      } };
    }
  };

  /* =====================================================================
     119 · Kosmos : le sommaire en carte du ciel, de nuit. Chaque rubrique est une constellation, chaque essai une étoile d'or.
     ===================================================================== */
  var KO = [[[52, 14, 0], [24, 27, 1], [66, 47, 1], [80, 68, 0], [32, 80, 1]], [[62, 17, 1], [30, 33, 0], [42, 55, 1], [74, 72, 1], [52, 90, 0]], [[30, 12, 0], [60, 26, 1], [26, 50, 1], [64, 62, 0], [48, 84, 1]], [[36, 19, 1], [68, 39, 1], [24, 57, 0], [54, 76, 1], [80, 88, 0]], [[64, 12, 0], [36, 29, 1], [70, 46, 0], [42, 62, 1], [66, 83, 1]]];
  function buildKosmos(d) {
    var want = isOn(119) && wide() && cmp !== 2, gr = host.querySelector('.pv-ct > .pv-gr'), k = host.querySelector('.pv-ct > .mp-ko');
    if (!want || !gr) { if (k) k.parentNode.removeChild(k); return; }
    if (k && k.dataset.sig === dataSig) return; if (k) k.parentNode.removeChild(k);
    var t = T5[L()] || T5.en, W = 1000, Hh = 500, i, seed = 77, svg, dust = '', st = '', tk = '', links = [], nr = d.rubs.length, cw = W / nr;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (i = 0; i < 300; i++) { var u = rnd(), gy = (rnd() + rnd() + rnd() - 1.5) * 76; dust += '<circle cx="' + (u * W).toFixed(1) + '" cy="' + (340 - u * 200 + gy).toFixed(1) + '" r="' + (.35 + rnd() * .5).toFixed(2) + '" opacity="' + (.16 + rnd() * .4).toFixed(2) + '"/>'; }
    for (i = 0; i < 120; i++) st += '<circle' + (i % 5 ? '' : ' class="tw" style="animation-delay:' + (rnd() * 6).toFixed(1) + 's"') + ' cx="' + (rnd() * W).toFixed(1) + '" cy="' + (rnd() * Hh).toFixed(1) + '" r="' + (.5 + rnd() * .75).toFixed(2) + '" opacity="' + (.22 + rnd() * .5).toFixed(2) + '"/>';
    for (i = 0; i <= 100; i++) { var hh = i % 10 === 0 ? 9 : i % 5 === 0 ? 6 : 3.5; tk += 'M' + i * 10 + ' 0v' + hh + 'M' + i * 10 + ' ' + Hh + 'v-' + hh; }
    svg = '<g class="mp-kod">' + dust + '</g><g class="mp-koe">' + st + '</g><path class="mp-kor" d="M0 0H' + W + 'M0 ' + Hh + 'H' + W + tk + '"/>';
    d.rubs.forEach(function (r, c) {
      var P = KO[c % KO.length], pts = P.map(function (p) { return [c * cw + p[0] / 100 * cw, 26 + p[1] / 100 * (Hh - 96)]; }), e = 0;
      svg += '<g class="mp-kol" data-rb="' + r.rb + '" style="--c:' + c + '"><polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '"/>';
      P.forEach(function (p, q) { if (p[2] && d.by[r.slugs[e]]) { var gx = pts[q][0] / W; links.push([d.by[r.slugs[e]], pts[q], gx > .84 || (p[0] > 56 && gx > .17), e]); e++; } else svg += '<circle cx="' + pts[q][0].toFixed(1) + '" cy="' + pts[q][1].toFixed(1) + '" r="1.7"/>'; });
      svg += '</g>';
    });
    var sec = el('section', 'mp-ko'), hd = el('header', 'mp-koh'), map = el('div', 'mp-kom'); sec.dataset.sig = dataSig;
    hd.appendChild(el('span', 'mp-kot', 'Kosmos')); hd.appendChild(el('span', 'mp-kos', t.kos));
    map.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + Hh + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + svg + '</svg>';
    links.forEach(function (o, i2) {
      var e = o[0], a = lk(e, 'mp-koa' + (o[2] ? ' l' : '') + (o[3] ? '' : ' f')); a.dataset.mpFl = '1'; a.dataset.rb = e.rb; a.style.left = (o[1][0] / W * 100).toFixed(2) + '%'; a.style.top = (o[1][1] / Hh * 100).toFixed(2) + '%'; a.style.setProperty('--i', i2);
      a.appendChild(el('i')); a.appendChild(el('span', '', e.title)); map.appendChild(a);
    });
    d.rubs.forEach(function (r, c) { var nm = el('a', 'mp-kon', r.name); nm.href = '#'; nm.dataset.mpSec = r.rb; nm.dataset.rb = r.rb; nm.style.left = ((c + .5) / nr * 100).toFixed(2) + '%'; map.appendChild(nm); });
    sec.appendChild(hd); sec.appendChild(map); gr.parentNode.insertBefore(sec, gr.nextSibling);
  }
  MP4.over = function (c) {
    var map = host.querySelector('.mp-kom'); if (!map) return; var a = c && c.closest ? c.closest('.mp-koa,.mp-kon') : null, rb = a ? a.dataset.rb : '';
    if ((map.dataset.on || '') === rb) return; map.dataset.on = rb;
    each(map.querySelectorAll('.mp-kol'), function (g) { g.classList.toggle('on', g.getAttribute('data-rb') === rb); }); each(map.querySelectorAll('.mp-kon'), function (x) { x.classList.toggle('on', x.dataset.rb === rb); });
  };
  host.addEventListener('focusin', function (e) { if (e.target && e.target.closest) MP4.over(e.target); });

  /* =====================================================================
     120 · Entrer dans l'œuvre : en tête d'un essai, le défilement fait entrer dans l'image, qui se dissout dans le papier où commence le texte
     ===================================================================== */
  function essay5() {
    var ar = host.querySelector('.pv-ar'), hr = host.querySelector('.hr.hr-a'), on = !!(ar && hr) && isOn(120) && !RM && !cmp && window.innerWidth >= 901;
    if (!on) { if (root.classList.contains('mp-zin')) { root.classList.remove('mp-zin', 'mp-zdone'); if (hr) hr.classList.remove('mp-zd'); } return; }
    root.classList.add('mp-zin'); var im = hr.querySelector(':scope > img'); root.style.setProperty('--mp-zo', (im && im.style.objectPosition) || '50% 50%');
  }
  function essayScroll5() {
    if (!root.classList.contains('mp-zin')) return; var hr = host.querySelector('.hr.hr-a'); if (!hr) return;
    var z = clamp((window.scrollY - 30) / Math.max(240, hr.getBoundingClientRect().height * .8)), done = z >= 1;
    root.style.setProperty('--mp-zp', z.toFixed(4)); if (done !== root.classList.contains('mp-zdone')) { root.classList.toggle('mp-zdone', done); hr.classList.toggle('mp-zd', done); }
  }

  /* =====================================================================
     L'ATLAS (16 décembre). Il vit dans une racine isolée : la feuille de style s'y glisse, les pièces ajoutées aussi.
     Acquis : l'atlas se fond dans la page (ni bord ni coin clair), le ciel déborde du bloc, une image détourée illustre le lieu.
     Tour 6 : l'image ne sursaute plus (elle change pendant que la fiche est éteinte, et sa place est réservée), un grain de cinéma très léger
     la couvre, l'heure du lieu respire au-dessus du texte, les flèches s'allègent, les noms de lieux ne se chevauchent plus, l'atlas prend de la hauteur.
     Tour 7 : les 148 lieux de la feuille ; là où plusieurs lieux se superposent, chaque clic sur le point passe au suivant, dans l'ordre des dates.
     ===================================================================== */
  var ATD = {"la":[1931,"1931","1931","1931","1931"],"cha":[1000,"Vers 1000","c. 1000","1000 circa","约1000年"],"oa":[1350,"XIVe siècle","14th century","XIV secolo","14世纪"],"kc":[1912,"1912","1912","1912","1912"],"pal":[683,"683","683","683","683"],"si":[250,"IIIe siècle","3rd century","III secolo","公元3世纪"],"caj":[1533,"1533","1533","1533","1533"],"wa":[1958,"10 novembre 1958","10 November 1958","10 novembre 1958","1958年11月10日"],"ph":[1947,"1947","1947","1947","1947"],"pas":[1200,"Entre 600 et 1600","Between 600 and 1600","Tra il 600 e il 1600","600至1600年间"],"nyt":[1886,"1886","1886","1886","1886"],"nyk":[1913,"1913","1913","1913","1913"],"fif":[1917,"1917","1917","1917","1917"],"co":[1945,"Années 1940","1940s","Anni Quaranta","20世纪40年代"],"sch":[1954,"16 décembre 1954","16 December 1954","16 dicembre 1954","1954年12月16日"],"ny":[1969,"1969","1969","1969","1969"],"cub":[1499,"1499","1499","1499","1499"],"di":[1725,"Vers 1725","c. 1725","1725 circa","约1725年"],"bz":[-142000,"Voici 142 000 ans","142,000 years ago","142 000 anni fa","14.2万年前"],"bet":[750,"VIIIe siècle","8th century","VIII secolo","公元8世纪"],"gua":[650,"VIIe siècle","7th century","VII secolo","公元7世纪"],"taf":[-82000,"Voici 82 000 ans","82,000 years ago","82 000 anni fa","8.2万年前"],"sta":[651,"VIIe siècle","7th century","VII secolo","公元7世纪"],"bir":[1773,"1773","1773","1773","1773"],"kum":[1701,"Vers 1701","c. 1701","1701 circa","约1701年"],"avi":[-115000,"Voici 115 000 ans","115,000 years ago","115 000 anni fa","11.5万年前"],"ang":[1090,"Vers 1090","c. 1090","1090 circa","约1090年"],"whi":[1861,"1861","1861","1861","1861"],"lgh":[1300,"1300","1300","1300","1300"],"tl":[1671,"9 mai 1671","9 May 1671","9 maggio 1671","1671年5月9日"],"lo":[1852,"1852","1852","1852","1852"],"chs":[1912.5,"18 juin 1912","18 June 1912","18 giugno 1912","1912年6月18日"],"tlk":[1919,"1919","1919","1919","1919"],"sut":[625,"Vers 625","c. 625","625 circa","约625年"],"ve":[1785,"15 août 1785","15 August 1785","15 agosto 1785","1785年8月15日"],"con":[900,"IXe-Xe siècle","9th–10th century","IX-X secolo","公元9至10世纪"],"sdn":[1144,"Années 1140","1140s","Anni 1140","12世纪40年代"],"gap":[1530,"15 juin 1530","15 June 1530","15 giugno 1530","1530年6月15日"],"pne":[1543,"1543","1543","1543","1543"],"p68":[1668,"1668","1668","1668","1668"],"p17":[1717,"1717","1717","1717","1717"],"lav":[1772,"1772","1772","1772","1772"],"p80":[1780,"1780","1780","1780","1780"],"pa":[1792,"Septembre 1792","September 1792","Settembre 1792","1792年9月"],"ndm":[1804,"2 décembre 1804","2 December 1804","2 dicembre 1804","1804年12月2日"],"p47":[1847,"1847","1847","1847","1847"],"pv":[1887,"Mai 1887","May 1887","Maggio 1887","1887年5月"],"v93":[1893.2,"1893","1893","1893","1893"],"r99":[1899,"1899","1899","1899","1899"],"p00":[1900,"1900","1900","1900","1900"],"inf":[1902,"1902","1902","1902","1902"],"v06":[1906,"1906","1906","1906","1906"],"r17":[1917.5,"1917","1917","1917","1917"],"pdj":[1924,"Mai 1924","May 1924","Maggio 1924","1924年5月"],"p25":[1925.5,"1925","1925","1925","1925"],"v28":[1928,"1928","1928","1928","1928"],"fsh":[1932,"Novembre 1932","November 1932","Novembre 1932","1932年11月"],"v33":[1933,"2 décembre 1933","2 December 1933","2 dicembre 1933","1933年12月2日"],"v68":[1968,"1968","1968","1968","1968"],"arc":[-42000,"Voici 42 000 ans","42,000 years ago","42 000 anni fa","4.2万年前"],"rei":[1722,"25 octobre 1722","25 October 1722","25 ottobre 1722","1722年10月25日"],"vix":[-500,"Vers 500 av. J.-C.","c. 500 BC","500 a.C. circa","约公元前500年"],"anv":[1447,"1447","1447","1447","1447"],"am":[1908.1,"10 février 1908","10 February 1908","10 febbraio 1908","1908年2月10日"],"gnc":[1566,"1566","1566","1566","1566"],"ge":[1973,"1973","1973","1973","1973"],"g87":[1987,"Avril 1987","April 1987","Aprile 1987","1987年4月"],"igb":[850,"IXe siècle","9th century","IX secolo","公元9世纪"],"io":[1827,"1827","1827","1827","1827"],"pf":[1767,"1767","1767","1767","1767"],"luc":[1945.5,"Années 1940","1940s","Anni Quaranta","20世纪40年代"],"fl":[1588,"1588","1588","1588","1588"],"cer":[-650,"VIIe siècle av. J.-C.","7th century BC","VII secolo a.C.","公元前7世纪"],"rav":[547,"547","547","547","547"],"rpl":[77,"77","77","77","77"],"mur":[1291,"1291","1291","1291","1291"],"rca":[1814,"1814","1814","1814","1814"],"ro":[1884,"1884","1884","1884","1884"],"cop":[1904,"1904","1904","1904","1904"],"pra":[1609,"1609","1609","1609","1609"],"tdg":[1805,"1805","1805","1805","1805"],"lu":[1908.3,"Avril 1908","April 1908","Aprile 1908","1908年4月"],"grz":[1812,"1812","1812","1812","1812"],"kra":[-130000,"Voici 130 000 ans","130,000 years ago","130 000 anni fa","13万年前"],"vie":[1903,"1903","1903","1903","1903"],"bl":[-75000,"Voici 75 000 ans","75,000 years ago","75 000 anni fa","7.5万年前"],"ver":[-336,"IVe siècle av. J.-C.","4th century BC","IV secolo a.C.","公元前4世纪"],"myc":[-1550,"XVIe siècle av. J.-C.","16th century BC","XVI secolo a.C.","公元前16世纪"],"ath":[-315,"Vers 315 av. J.-C.","c. 315 BC","315 a.C. circa","约公元前315年"],"ho":[1867,"1867","1867","1867","1867"],"bw":[1967,"1967","1967","1967","1967"],"jwa":[1982,"1982","1982","1982","1982"],"kbh":[1871,"Juillet 1871","July 1871","Luglio 1871","1871年7月"],"ki":[1888,"1888","1888","1888","1888"],"mal":[-1700,"Vers 1700 av. J.-C.","c. 1700 BC","1700 a.C. circa","约公元前1700年"],"jag":[1893.5,"30 juin 1893","30 June 1893","30 giugno 1893","1893年6月30日"],"tro":[-2400,"Vers 2400 av. J.-C.","c. 2400 BC","2400 a.C. circa","约公元前2400年"],"va":[-4500,"Vers 4500 av. J.-C.","c. 4500 BC","4500 a.C. circa","约公元前4500年"],"sad":[-560,"Vers 560 av. J.-C.","c. 560 BC","560 a.C. circa","约公元前560年"],"cu":[1905,"26 janvier 1905","26 January 1905","26 gennaio 1905","1905年1月26日"],"ist":[1747,"1747","1747","1747","1747"],"map":[1250,"XIIIe siècle","13th century","XIII secolo","13世纪"],"ale":[-41,"Vers 41 av. J.-C.","c. 41 BC","41 a.C. circa","约公元前41年"],"tsa":[1755,"1755","1755","1755","1755"],"sp":[1885,"Pâques 1885","Easter 1885","Pasqua 1885","1885年复活节"],"lah":[-1880,"Vers 1880 av. J.-C.","c. 1880 BC","1880 a.C. circa","约公元前1880年"],"dah":[-1850,"Vers 1850 av. J.-C.","c. 1850 BC","1850 a.C. circa","约公元前1850年"],"tan":[-1000,"Vers 1000 av. J.-C.","c. 1000 BC","1000 a.C. circa","约公元前1000年"],"the":[-1549,"Vers 1550 av. J.-C.","c. 1550 BC","1550 a.C. circa","约公元前1550年"],"lx":[-1323,"Vers 1323 av. J.-C.","c. 1323 BC","1323 a.C. circa","约公元前1323年"],"ser":[-1900,"Vers 1900 av. J.-C.","c. 1900 BC","1900 a.C. circa","约公元前1900年"],"mer":[-10,"Ier siècle av. J.-C.","1st century BC","I secolo a.C.","公元前1世纪"],"tol":[-350,"IVe siècle av. J.-C.","4th century BC","IV secolo a.C.","公元前4世纪"],"skh":[-100000,"Voici 100 000 ans au moins","At least 100,000 years ago","Almeno 100 000 anni fa","至少10万年前"],"wad":[-300,"Depuis l’époque ptolémaïque","Since Ptolemaic times","Dall’età tolemaica","自托勒密时代起"],"zab":[-280,"Depuis le IIIe siècle av. J.-C.","Since the 3rd century BC","Dal III secolo a.C.","自公元前3世纪起"],"mos":[1762,"22 septembre 1762","22 September 1762","22 settembre 1762","1762年9月22日"],"su":[-34000,"Voici 34 000 ans","34,000 years ago","34 000 anni fa","3.4万年前"],"nim":[-750,"VIIIe siècle av. J.-C.","8th century BC","VIII secolo a.C.","公元前8世纪"],"ur":[-2500,"Vers 2500 av. J.-C.","c. 2500 BC","2500 a.C. circa","约公元前2500年"],"teh":[1967.8,"26 octobre 1967","26 October 1967","26 ottobre 1967","1967年10月26日"],"nic":[-100,"Depuis plus de 2 000 ans","For over 2,000 years","Da oltre 2 000 anni","两千多年来"],"eka":[1834,"1834","1834","1834","1834"],"til":[50,"Ier siècle","1st century","I secolo","公元1世纪"],"meh":[-7000,"Vers 7000 av. J.-C.","c. 7000 BC","7000 a.C. circa","约公元前7000年"],"sar":[-4000,"Depuis 6 000 ans","For 6,000 years","Da 6 000 anni","六千年来"],"lhr":[1849,"29 mars 1849","29 March 1849","29 marzo 1849","1849年3月29日"],"jai":[1727,"1727","1727","1727","1727"],"kas":[1881,"Vers 1881","c. 1881","1881 circa","约1881年"],"pt":[1925,"1925","1925","1925","1925"],"de":[1739,"Mars 1739","March 1739","Marzo 1739","1739年3月"],"d11":[1911,"Décembre 1911","December 1911","Dicembre 1911","1911年12月"],"iss":[-400,"IVe siècle av. J.-C.","4th century BC","IV secolo a.C.","公元前4世纪"],"agr":[1632,"1632","1632","1632","1632"],"go":[1650,"XVIIe siècle","17th century","XVII secolo","17世纪"],"hot":[-1200,"Depuis plus de 3 000 ans","For over 3,000 years","Da oltre 3 000 anni","三千多年来"],"ra":[-300,"Depuis l’Antiquité","Since antiquity","Dall’antichità","自古以来"],"mo":[-30000000,"Temps géologiques","Deep time","Tempi geologici","地质年代"],"hpa":[1784,"Fin du XVIIIe siècle","Late 18th century","Fine del XVIII secolo","18世纪末"],"mi":[1955.5,"13 juin 1955","13 June 1955","13 giugno 1955","1955年6月13日"],"man":[-113,"113 av. J.-C.","113 BC","113 a.C.","公元前113年"],"lia":[-3000,"Vers 3000 av. J.-C.","c. 3000 BC","3000 a.C. circa","约公元前3000年"],"ar":[1983,"1983","1983","1983","1983"],"gye":[450,"Ve siècle","5th century","V secolo","公元5世纪"],"cp":[1915,"1er février 1915","1 February 1915","1° febbraio 1915","1915年2月1日"],"nar":[756,"756","756","756","756"],"to":[1893,"11 juillet 1893","11 July 1893","11 luglio 1893","1893年7月11日"],"jp":[1955,"1955","1955","1955","1955"]};                                           /* repère → [année de tri, date en français, en anglais, en italien, en chinois] */
  /* le halo clair et le masque suivent la géométrie réelle du globe (centre, rayons jusqu'aux bords de la scène), à toutes les largeurs */
  var ATE = 'ellipse var(--mp-rx) var(--mp-ry) at var(--mp-cx) var(--mp-cy)', ATM = 'radial-gradient(' + ATE + ',#000 var(--mp-ac),rgba(0,0,0,0) 100%)';
  var ATCSS = '#stage{background:radial-gradient(' + ATE + ',#fff 0,#fff 56%,rgba(255,255,255,.5) 78%,rgba(255,255,255,0) 100%)!important}' +
    '#gl,#bg,#nuit{-webkit-mask-image:' + ATM + '!important;mask-image:' + ATM + '!important}' +
    /* la toile du ciel dépasse la fenêtre de 160 px de chaque côté (l'hôte coupe au bord) : le semis d'étoiles, que le moteur estompe en ellipse, arrive ainsi plein jusqu'aux marges de la page */
    '#sky{left:calc((var(--mp-sg,40px) + 160px)*-1)!important;top:-120px!important;width:calc(100% + (var(--mp-sg,40px) + 160px)*2)!important;height:calc(100% + 210px)!important}' +
    /* la scène prend de la hauteur (ordinateur et tablette en largeur) */
    '@media (min-width:861px){.stage{height:var(--mp-ah,600px)!important}}' +
    /* l'heure du lieu respire au-dessus du texte */
    '#atlas #nc .nt{margin-top:var(--mp-gap,36px)!important}' +
    /* la date en tête de fiche (proposition 125) */
    '#nc #mp-ad{margin:12px 0 0;font:400 23px/1.1 "Libre Caslon Display",serif;color:#A4823F;letter-spacing:.012em;white-space:nowrap}#atlas.zh #nc #mp-ad{font-family:"Noto Serif SC","Songti SC","Libre Caslon Display",serif;font-size:20px}' +
    /* sous le texte du lieu, l'image qui l'illustre : détourée, posée à même le papier, sans mouvement propre ; sa place est réservée, rien ne bouge autour d'elle */
    '#nc #mp-ai{display:block!important;position:relative;margin:28px 0 0;flex:0 1 var(--mp-aih,180px);min-height:0;pointer-events:none}' +
    '#mp-ai .w{position:absolute;left:0;top:0;display:block;transition:opacity .6s ease}#mp-ai .w.off{visibility:hidden}#mp-ai .w.f0{opacity:0;transition:none}#mp-ai img{display:block;width:100%;height:100%}' +
    /* le grain : un bruit de pellicule très léger, découpé à la forme de l'image */
    '#mp-ai .w::after{content:"";position:absolute;inset:0;background-image:var(--mp-gr);background-size:160px 160px;mix-blend-mode:overlay;opacity:var(--mp-go,.3);-webkit-mask-image:var(--mp-mk);mask-image:var(--mp-mk);-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;animation:mpgr .9s steps(1) infinite}' +
    '@keyframes mpgr{0%{background-position:0 0}17%{background-position:-37px 61px}33%{background-position:53px -29px}50%{background-position:-71px -43px}67%{background-position:29px 47px}83%{background-position:-13px -67px}}' +
    '@media (prefers-reduced-motion:reduce){#mp-ai .w::after{animation:none}}' +
    '@media (max-width:860px){#nc #mp-ai{flex:0 0 auto;height:132px;margin-top:22px}#atlas #nc .nt{margin-top:26px!important}}' +
    /* les noms de lieux qui se chevaucheraient s'effacent, le point reste ; le survol du point rend son nom ; un nom effacé ne capte plus le clic destiné au point voisin */
    '.pin span{transition:opacity .28s ease}.pin[data-h] span{opacity:0!important;pointer-events:none!important}.pin[data-h="1"]:hover span{opacity:1!important}';
  var atT = 0, atObs = null, atImg = {}, atNoise = '';
  var AIMG = { su: 1, mo: 1, jp: 1, ar: 1, pt: 1, ki: 1, bw: 1, bz: 1, lo: 1, ny: 1, kc: 1, co: 1 };   /* la lapidaire de Los Angeles est retirée : son détourage ne tenait pas */   /* toutes détourées, posées à même le papier : ni aplat ni ombre */
  /* le bruit : un carreau de gris autour du gris moyen (sans effet en fusion « incrustation »), tiré une fois */
  function noiseTile() {
    if (atNoise) return atNoise;
    try {
      var c = document.createElement('canvas'), n = 160; c.width = c.height = n; var x = c.getContext('2d'), d = x.createImageData(n, n), i, s = 9973;
      for (i = 0; i < n * n; i++) { s = (s * 16807) % 2147483647; var u = s / 2147483647; s = (s * 16807) % 2147483647; var v = s / 2147483647, g = Math.sqrt(-2 * Math.log(u || 1e-6)) * Math.cos(6.2831853 * v), q = Math.max(0, Math.min(255, 128 + g * 46)); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = q; d.data[i * 4 + 3] = 255; }
      x.putImageData(d, 0, 0); atNoise = 'url(' + c.toDataURL('image/png') + ')';
    } catch (e) { atNoise = 'none'; }
    return atNoise;
  }
  MP4.noise = noiseTile;
  function atlasPre() { for (var k in AIMG) if (!atImg[k]) { var im = new Image(); im.decoding = 'async'; im.src = 'atlas-' + k + '.webp'; atImg[k] = im; } }
  function atlasIdx(r) { var li = r.querySelectorAll('#idx li'); for (var i = 0; i < li.length; i++) if (li[i].className === 'on') return i; return -1; }
  function atlasPlace(r) { var i = atlasIdx(r); return i >= 0 && window.PL && window.PL[i] ? window.PL[i] : null; }
  /* l'image garde ses proportions dans la place réservée : jamais coupée, jamais déformée */
  function atlasFit(fg) {
    var w = fg.firstChild, im = atImg[fg.dataset.k]; if (!w || !im || !im.naturalWidth) return;
    var H = fg.clientHeight, W = fg.clientWidth * .94, ra = im.naturalWidth / im.naturalHeight, h = H, ww = h * ra; if (ww > W) { ww = W; h = ww / ra; }
    w.style.width = ww.toFixed(1) + 'px'; w.style.height = h.toFixed(1) + 'px';
  }
  function atlasPic(r) {
    var nc = r.getElementById('nc'), tx = nc && nc.querySelector('.nt'), fg = r.getElementById('mp-ai'); if (!tx) return;
    if (cmp === 2) { if (fg) fg.parentNode.removeChild(fg); return; }
    if (!fg) { fg = document.createElement('figure'); fg.id = 'mp-ai'; fg.innerHTML = '<span class="w off"><img alt="" decoding="sync"></span>'; }
    if (fg.previousElementSibling !== tx) tx.parentNode.insertBefore(fg, tx.nextSibling);
    /* le moteur éteint la fiche, remplace le texte, puis la rallume : l'image change à cet instant précis, fiche éteinte */
    if (!atObs) { atObs = new MutationObserver(function () { var hh = host.querySelector('.tg-h'), rr = hh && hh.shadowRoot; if (rr) { atlasPic(rr); atlasCard(rr); } }); atObs.observe(tx, { childList: true, characterData: true, subtree: true }); }
    var p = atlasPlace(r), k = p ? p.k : '', w = fg.firstChild, im = w.firstChild, pk = imgPick(k);
    if (pk === 'd' && !DSN) dsnLoad();
    var dk = pk === 'd' ? (DSN && DSN[k] ? (isOn(153) ? 'i' : 'a') : '') : pk ? '' : dwOn(k) ? (isOn(153) ? 'i' : 'a') : '', vk = pk === 'r' || pk === 'c' ? pk : '';
    /* 21 décembre (Laura-Rachel) : à la place du dessin, la carte gravée sur le globe ; la photo détourée de l'objet dans la vue de près */
    if (k && cmp !== 2) { dk = ''; vk = cz.on && window.PL && window.PL[cz.i] && window.PL[cz.i].k === k ? 'o' : 'c'; }
    if (fg.dataset.k === k && (fg.dataset.dw || '') === dk && (fg.dataset.vg || '') === vk) { atlasFit(fg); return; }
    fg.dataset.k = k; fg.dataset.dw = dk; fg.dataset.vg = vk;
    if (vk) { w.classList.add('off'); dwHide(fg); vgShow(fg, k, vk); return; }   /* série 8 : la vignette validée, relief ou carte gravée */
    vgHide(fg);
    if (dk) { w.classList.add('off'); dwShow(fg, k); return; }             /* série 7 : le dessin du lieu */
    dwHide(fg);
    if (!AIMG[k]) { w.classList.add('off'); return; }
    var src = atImg[k], show = function () { if (fg.dataset.k !== k) return; w.classList.add('f0'); im.src = src.src; w.style.setProperty('--mp-mk', 'url(' + src.src + ')'); atlasFit(fg); w.classList.remove('off'); void w.offsetWidth; requestAnimationFrame(function () { if (fg.dataset.k === k) w.classList.remove('f0'); }); };   /* l'image paraît en fondu, sur place : ni glissement ni saut */
    if (src && src.complete && src.naturalWidth) show(); else { w.classList.add('off'); if (src) src.addEventListener('load', show, { once: true }); }
  }
  /* l'ordre des dates : du plus ancien au plus récent */
  function chrono() { return (window.PL || []).map(function (p, i) { return [ATD[p.k] ? ATD[p.k][0] : 0, i]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[1]; }); }
  function atlasNav(ev) {
    var b = ev.target && ev.target.closest && ev.target.closest('button'); if (!b || cmp === 2 || !isOn(126) || (isOn(160) && eraSel >= 0) || !window.__go || !window.PL) return;
    var h = host.querySelector('.tg-h'), r = h && h.shadowRoot; if (!r) return; ev.stopPropagation(); ev.preventDefault();
    var ord = chrono(), pos = ord.indexOf(atlasIdx(r)), d = b === b.parentNode.querySelector('button') ? -1 : 1; if (pos < 0) pos = 0;
    window.__go(ord[(pos + d + ord.length) % ord.length]);
  }
  /* la fiche : la date en tête (125), le rang du lieu entre les deux flèches */
  function atlasCard(r) {
    var nc = r.getElementById('nc'); if (!nc) return; var p = atlasPlace(r), d = r.getElementById('mp-ad'), on = cmp !== 2 && isOn(125) && p && ATD[p.k];
    if (!on) { if (d) d.parentNode.removeChild(d); }
    else { var nn = nc.querySelector('.nn'); if (!d) { d = document.createElement('p'); d.id = 'mp-ad'; } if (nn && d.previousElementSibling !== nn) nn.parentNode.insertBefore(d, nn.nextSibling); var t = ATD[p.k][{ fr: 1, en: 2, it: 3, zh: 4 }[L()] || 2]; if (d.textContent !== t) d.textContent = t; }
    var gn = host.querySelector('.tg > .gl-n'); if (!gn) return; var c = gn.querySelector('.mp-atc');
    if (cmp === 2) { if (c) gn.removeChild(c); return; }
    if (!gn.dataset.mpNav) { gn.dataset.mpNav = '1'; gn.addEventListener('click', atlasNav, true); }
    var bs = gn.querySelectorAll('button'); if (bs.length < 2 || !window.PL) return;
    if (!c) { c = el('span', 'mp-atc'); c.setAttribute('aria-hidden', 'true'); }
    if (c.previousElementSibling !== bs[0]) gn.insertBefore(c, bs[1]);
    var i = atlasIdx(r), n = window.PL.length, rk = isOn(126) ? chrono().indexOf(i) : i;
    if (isOn(160) && eraSel >= 0) { var eo = chrono().filter(function (j) { return eraOf(yearOf(j)) === eraSel; }); n = eo.length; rk = eo.indexOf(i); }
    var tt = (rk + 1) + ' / ' + n; if (rk >= 0 && c.textContent !== tt) c.textContent = tt;
  }
  /* les noms de lieux : celui du lieu choisi d'abord, puis les villes de l'atlas d'origine, puis les autres, tant qu'ils ne se touchent pas.
     Là où plusieurs lieux se superposent (Paris, Londres, New York…), un seul nom ; le survol n'en fait pas surgir un second par-dessus. */
  function atlasDot(p) { var d = p.firstChild, b = d && d.getBoundingClientRect ? d.getBoundingClientRect() : null; return b && (b.width || b.height) ? [b.left + b.width / 2, b.top + b.height / 2] : null; }
  function atlasPins(r) {
    var pins = r.querySelectorAll('#pins .pin'); if (!pins.length) return; var arr = [], kept = [], PLs = window.PL || [];
    each(pins, function (p, i) { var s = p.lastChild; if (!s || s.nodeType !== 1) return; if (!(parseFloat(p.style.opacity) > .05)) { if (p.dataset.h) delete p.dataset.h; return; } var b = s.getBoundingClientRect(); if (!b.width) return; var k = PLs[i] && PLs[i].k || ''; arr.push([p.classList.contains('on') ? 0 : k.length === 2 ? 1 : 2, i, p, b, atlasDot(p)]); });
    arr.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    /* aucun nom ne passe sur le point du lieu choisi */
    var so = r.querySelector('#pins .pin.on'), sd = so && so.firstChild && so.firstChild.getBoundingClientRect ? so.firstChild.getBoundingClientRect() : null;
    arr.forEach(function (o) {
      var b = o[3], d = o[4], hit = o[0] && sd && sd.width && b.left < sd.right + 2 && b.right > sd.left - 2 && b.top < sd.bottom + 2 && b.bottom > sd.top - 2 ? '1' : '', j; for (j = 0; j < kept.length; j++) { var c = kept[j][0], e = kept[j][1]; if (d && e && Math.abs(d[0] - e[0]) < 6 && Math.abs(d[1] - e[1]) < 6) { hit = '2'; break; } if (!hit && b.left < c.right + 7 && b.right > c.left - 7 && b.top < c.bottom + 3 && b.bottom > c.top - 3) hit = '1'; }
      if (hit) { if (o[2].dataset.h !== hit) o[2].dataset.h = hit; } else { kept.push([b, d]); if (o[2].dataset.h) delete o[2].dataset.h; }
    });
  }
  /* un clic va au point visé : s'il tombe sur un point (même sous le nom d'un lieu voisin), c'est ce point qui compte ;
     là où plusieurs lieux se superposent, chaque clic passe au lieu suivant de ce point, dans l'ordre des dates */
  function atlasStack(ev) {
    if (cmp === 2 || !window.__go || !window.PL) return;
    if (cluClick(ev)) return;
    var p = ev.target && ev.target.closest && ev.target.closest('.pin'); if (!p) return;
    var all = p.parentNode.querySelectorAll('.pin'), x = ev.clientX, y = ev.clientY, st = [], i, c;
    for (i = 0; i < all.length; i++) { var q = all[i]; if (!(parseFloat(q.style.opacity) > .05)) continue; c = atlasDot(q); if (c && Math.abs(c[0] - x) < 6 && Math.abs(c[1] - y) < 6) st.push(i); }
    if (!st.length || (st.length === 1 && all[st[0]] === p)) return;
    ev.stopPropagation(); ev.preventDefault();
    if (isOn(159) && st.length > 1) { var rr0 = atR(), g = st.map(function (n) { var xy = pinXY(all[n]); return [n, xy ? xy[0] : 0, xy ? xy[1] : 0, all[n]]; }); if (rr0) { fanOpen(rr0, g); return; } }
    var yr = function (n) { var k = window.PL[n] && window.PL[n].k; return ATD[k] ? ATD[k][0] : 0; };
    st.sort(function (a, b) { return yr(a) - yr(b) || a - b; });
    var h = host.querySelector('.tg-h'), r = h && h.shadowRoot, pos = st.indexOf(r ? atlasIdx(r) : -1);
    window.__go(st[pos < 0 ? 0 : (pos + 1) % st.length]);
  }
  /* la hauteur de la scène : un peu plus d'air par défaut ; « Grand format » (123) et « Plein écran » (124) vont plus loin */
  var atH = '';
  function atlasSize(h) {
    var vh = window.innerHeight, w = window.innerWidth, m = cmp === 2 ? 0 : isOn(124) ? 2 : isOn(123) ? 1 : 0, ah, ih;
    if (cmp === 2) { ah = 600; ih = 150; }
    else if (m === 2) { ah = Math.max(640, Math.min(1000, vh - NAVH - 64)); ih = 230; }
    else if (m === 1) { ah = Math.max(680, Math.min(900, Math.round(vh * .86))); ih = 220; }
    else { ah = Math.max(640, Math.min(740, Math.round(vh * .8))); ih = 190; }
    var t = h.parentNode; t.classList.toggle('mp-atw', cmp !== 2); t.classList.toggle('mp-atg1', m === 1 && w >= 901); t.classList.toggle('mp-atg2', m === 2 && w >= 901);
    var key = [ah, ih, m, cmp === 2 ? 1 : 0].join('|'); if (key === atH) return; atH = key;
    h.style.setProperty('--mp-ah', ah + 'px'); h.style.setProperty('--mp-aih', ih + 'px');
    /* le moteur et son ciel reprennent leurs mesures */
    setTimeout(function () { try { if (window.__gsize) window.__gsize(); window.dispatchEvent(new Event('resize')); } catch (e) {} }, 60);
  }
  function atlasBlend() {
    var h = host.querySelector('.tg-h'), r = h && h.shadowRoot; if (!r) return; var st = r.getElementById('mp-at');
    if (cmp === 2) { if (st) st.parentNode.removeChild(st); h.classList.remove('mp-atl'); atlasSize(h); atlasPic(r); atlasCard(r); each(r.querySelectorAll('.pin[data-h]'), function (p) { delete p.dataset.h; }); return; }
    if (!st) { st = document.createElement('style'); st.id = 'mp-at'; st.textContent = ATCSS; r.appendChild(st); }
    atlasPre(); h.style.setProperty('--mp-gr', noiseTile());
    var pe = r.getElementById('pins'); if (pe && !pe.dataset.mpStk) { pe.dataset.mpStk = '1'; pe.addEventListener('click', atlasStack, true); }
    atlasSize(h); atlasPic(r); atlasCard(r);
    /* le ciel va jusqu'aux bords de la fenêtre et s'y arrête : rien ne pousse la page en largeur, même globe agrandi (mesure prise sur le bloc, pas sur l'hôte élargi) */
    var t = h.parentNode, b = t.getBoundingClientRect(), k = t.offsetWidth ? b.width / t.offsetWidth : 1, sg = Math.max(0, Math.min(b.left, root.clientWidth - b.right) - 2);
    if (!(k > .2 && k < 5)) k = 1; h.style.setProperty('--mp-sg', sg.toFixed(0) + 'px'); h.style.setProperty('--mp-sgl', (sg / k).toFixed(2) + 'px'); h.classList.add('mp-atl');
    atlasGeo(h, r);
    if (!atT) atT = setInterval(function () { var hh = host.querySelector('.tg-h'), rr = hh && hh.shadowRoot; if (rr && cmp !== 2) { atlasGeo(hh, rr); atlasPins(rr); } }, 200);
  }
  var atK = '';
  function atlasGeo(h, r) {
    var st = r.getElementById('stage'), W = st ? st.clientWidth : 0, H = st ? st.clientHeight : 0, z = 1; if (!W || !H) return;
    try { z = (window.__state && window.__state().zoom) || 1; } catch (e) {}
    var cx = W * (W < 600 ? .5 : .54), cy = H * .48, R = Math.min(W * .41, H * .385) * z, rx = Math.min(cx, W - cx), ry = Math.min(cy, H - cy);
    var fit = (R + 4) / Math.min(rx, ry), a = fit <= .88 ? fit : Math.max(.54, .88 - (fit - .88) * .9), k = [W, H, z.toFixed(3)].join('|');
    if (k === atK && h.style.getPropertyValue('--mp-rx')) return; atK = k;
    h.style.setProperty('--mp-cx', cx.toFixed(1) + 'px'); h.style.setProperty('--mp-cy', cy.toFixed(1) + 'px');
    h.style.setProperty('--mp-rx', rx.toFixed(1) + 'px'); h.style.setProperty('--mp-ry', ry.toFixed(1) + 'px'); h.style.setProperty('--mp-ac', (a * 100).toFixed(1) + '%');
    var fg = r.getElementById('mp-ai'); if (fg) atlasFit(fg);
  }

  /* =====================================================================
     SÉRIE 7 : L'ATLAS — constellations, soleil et lune, dessins des lieux, étoiles hors du cadre, points dorés
     Aucune de ces pièces n'agit tant que sa proposition n'est pas cochée : l'atlas validé reste tel quel.
     ===================================================================== */
  var DSN = null, dsnAsk = false;                                /* les dessins des lieux (tracés au trait, viewBox 0 0 200 140), chargés seulement si une proposition les demande */
  function dsnLoad() {
    if (DSN || dsnAsk) return; dsnAsk = true;
    fetch('atlas-dessins.json').then(function (r) { return r.json(); }).then(function (j) { DSN = j; var r = atR(); if (r) atlasPic(r); }).catch(function () { dsnAsk = false; });
  }
  function atR() { var h = host.querySelector('.tg-h'); return h && h.shadowRoot; }
  function L4() { return { fr: 'fr', en: 'en', it: 'it', zh: 'zh' }[L()] || 'en'; }

  /* ---------- 141 à 151, 158 : réglages du ciel du globe (moteur du ciel, copie de l'aperçu) ---------- */
  var S7SKY = { 141: ['cs', 'arg'], 142: ['cs', 'carte'], 143: ['cs', 'pt'], 144: ['cm', 'oui'], 145: ['cn', 'non'], 146: ['cg', 'oui'],
    147: ['as', 'perle'], 148: ['as', 'fil'], 149: ['as', 'vrai'], 150: ['as', 'arm'], 151: ['pn', 'oui'], 158: ['tw', 'oui'] };
  function sky7() {
    var S = window.__sky; if (!S || !S.O) return;
    var want = { cs: 'val', cm: 'non', cn: 'oui', cg: 'non', as: 'val', pn: 'non', tw: 'non', co: 'val' };
    if (cmp !== 2) { for (var n in S7SKY) if (isOn(+n)) want[S7SKY[n][0]] = S7SKY[n][1]; if (isOn(157)) want.co = 'non'; }
    for (var k in want) if (S.O[k] !== want[k]) S.set(k, want[k]);
  }

  /* ---------- 152 à 154 : un dessin pour chaque lieu ---------- */
  function dwOn(k) { var want = cmp !== 2 && (isOn(152) || isOn(153) || isOn(154)); if (want && !DSN) dsnLoad(); return want && !!DSN && !!DSN[k] && (isOn(154) || !AIMG[k]); }
  function dwShow(fg, k) {
    var old = fg.querySelector('.dw'); if (old && old.dataset.k === k) return;
    if (old) old.parentNode.removeChild(old);
    var ink = isOn(153), an = !ink && !RM;
    var w = el('span', 'dw' + (ink ? ' ink' : '') + (an ? ' an' : '')); w.dataset.k = k;
    w.innerHTML = '<svg viewBox="0 0 200 140" preserveAspectRatio="xMinYMid meet" aria-hidden="true"><defs><linearGradient id="mpdg" gradientUnits="userSpaceOnUse" x1="10" y1="6" x2="190" y2="134"><stop offset="0" stop-color="#C4A05A"/><stop offset=".55" stop-color="#A8843F"/><stop offset="1" stop-color="#86652A"/></linearGradient></defs>' + DSN[k] + '</svg>';
    if (an) {
      var ps = w.querySelectorAll('path'), t = 0, n = ps.length;
      var d = Math.max(.4, Math.min(1.1, 3.5 / Math.max(4, n))), sg = Math.min(d * .42, 1.7 / Math.max(1, n - 1));   /* le tracé entier tient en un peu plus de deux secondes */
      each(ps, function (p, i) { p.setAttribute('pathLength', '1'); p.style.setProperty('--d', d.toFixed(2) + 's'); p.style.setProperty('--dl', (t).toFixed(2) + 's'); t += sg; });
      each(w.querySelectorAll('circle,ellipse'), function (c) { c.style.setProperty('--dl', (t + .1).toFixed(2) + 's'); });
    }
    fg.appendChild(w);
  }
  function dwHide(fg) { var old = fg && fg.querySelector('.dw'); if (old) old.parentNode.removeChild(old); }

  /* ---------- 155 à 157 : les étoiles quittent le cadre ---------- */
  var osk = null, oskX = null, oskRaf = 0, oskT0 = 0, oskTiles = {}, CMT = [], cmNext = 0;
  function osky7() {
    var on = cmp !== 2 && !isArt() && (isOn(155) || isOn(156) || isOn(157)), tg = host.querySelector('.tg'), r = atR();
    if (r) { var sk = r.getElementById('sky'); if (sk) sk.style.visibility = on && (isOn(155) || isOn(156)) ? 'hidden' : ''; }
    if (!on || !tg) { if (osk) { osk.parentNode && osk.parentNode.removeChild(osk); osk = null; } if (oskRaf) cancelAnimationFrame(oskRaf); oskRaf = 0; return; }
    var pv = host.querySelector('.pv') || host;
    if (!osk) { osk = el('canvas', 'mp-osk'); osk.setAttribute('aria-hidden', 'true'); oskX = osk.getContext('2d'); }
    var sh = host.querySelector('.pv-sh'); if (osk.parentNode !== (sh ? sh.parentNode : pv)) (sh ? sh.parentNode.insertBefore(osk, sh) : pv.insertBefore(osk, pv.firstChild));
    if (!oskRaf) { oskT0 = performance.now(); oskRaf = requestAnimationFrame(oskFrame); }
  }
  function hsh(a, b) { var n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); }
  /* le ciel est découpé en carreaux de 480 px ; chaque carreau tire ses étoiles toujours de la même façon */
  function tile(i, j) {
    var key = i + ',' + j, t = oskTiles[key]; if (t) return t; t = [];
    var s = Math.floor(hsh(i * 1.31 + 7.7, j * 2.17 + 3.3) * 2147483646) + 1, rn = function () { s = s * 16807 % 2147483647; return s / 2147483647; };
    for (var n = 0; n < 150; n++) t.push({ x: (i + rn()) * 480, y: (j + rn()) * 480, d: .15 + .85 * rn(), m: Math.pow(rn(), 1.9), ph: rn() * 6.3, w: .5 + rn() * 1.6, big: rn() < .035, u: rn() });
    oskTiles[key] = t; return t;
  }
  function oskFrame(now) {
    oskRaf = 0; if (!osk || !osk.isConnected) return; oskRaf = requestAnimationFrame(oskFrame);
    var tg = host.querySelector('.tg'), r = atR(); if (!tg || !r) return;
    var vw = root.clientWidth, vh = window.innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1), W2 = Math.round(vw * dpr), H2 = Math.round(vh * dpr);
    if (osk.width !== W2 || osk.height !== H2) { osk.width = W2; osk.height = H2; }
    var c = oskX, T = (now - oskT0) / 1000, page = isOn(156), b = tg.getBoundingClientRect(), st = r.getElementById('stage'), sb = st ? st.getBoundingClientRect() : b, cd = r.getElementById('nc'), cb = cd ? cd.getBoundingClientRect() : null;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, vw, vh);
    var near = b.bottom > -700 && b.top < vh + 700; if (!page && !near && !CMT.length) return;
    var gx = sb.left + sb.width * (sb.width < 600 ? .5 : .54), gy = sb.top + sb.height * .48, sy = window.scrollY, at = b.top + sy, par = (sy - (at + b.height / 2 - vh / 2)) * .05;
    var i0 = Math.floor(0 / 480) - 1, i1 = Math.floor(vw / 480) + 1, j0 = Math.floor((sy - 60) / 480), j1 = Math.floor((sy + vh + 60) / 480);
    for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) {
      var tt = tile(i, j);
      for (var n = 0; n < tt.length; n++) {
        var q = tt[n], x = q.x, y = q.y - sy + par * q.d;
        if (x < -4 || x > vw + 4 || y < -4 || y > vh + 4) continue;
        /* autour de l'atlas, la densité de son ciel ; plus loin, quelques étoiles qu'on devine (sur toute la page : 156) */
        var dx = Math.max(b.left - 120 - x, 0, x - b.right - 120), dyA = Math.max(b.top - 40 - y, 0, y - b.bottom - 10), dd = Math.hypot(dx * .55, dyA), wA = Math.exp(-(dd * dd) / (2 * 300 * 300));
        var w = Math.max(wA, page ? .2 : 0); if (q.u > w) continue;
        var f = 1;
        if (cb && x > cb.left - 18 && x < cb.right + 14 && y > cb.top - 10 && y < cb.bottom) f *= .1;      /* jamais d'étoiles sous le texte du lieu */
        if (Math.hypot(x - gx, y - gy) < (sb.width ? Math.min(sb.width * .41, sb.height * .385) : 0)) f *= .5;
        if (f < .03) continue;
        var tw = .6 + .4 * Math.sin(T * q.w + q.ph), out = dd > 0, a = Math.min(1, (.24 + .62 * q.m) * tw * f * (out ? 1.25 : 1) * (page && wA < .2 ? .85 : 1)), rad = (.42 + q.m * 1.05) * (out ? 1.1 : 1);
        c.fillStyle = 'rgba(184,146,63,' + a.toFixed(3) + ')'; c.beginPath(); c.arc(x, y, rad, 0, 6.2832); c.fill();
        if (q.big && q.m > .25) { var Lg = (2.5 + 5 * q.m) * (.7 + .3 * tw); c.fillRect(x - Lg, y - .3, 2 * Lg, .6); c.fillRect(x - .3, y - Lg, .6, 2 * Lg); }
      }
    }
    if (isOn(157)) comets7(c, T, vw, vh, b, gx, gy);
  }
  /* 157 : de temps à autre, une comète part de l'atlas et traverse la page, derrière les textes et les images */
  function comets7(c, T, vw, vh, b, gx, gy) {
    if (T > cmNext && CMT.length < 2 && b.bottom > -200 && b.top < vh + 200) {
      var side = Math.random() < .5 ? -1 : 1, a0 = [gx + side * (60 + Math.random() * 120), gy - 160 + Math.random() * 320], ang = (side > 0 ? -.25 : Math.PI + .25) + (Math.random() - .5) * .9, L = Math.max(vw, vh) * (.75 + Math.random() * .4);
      CMT.push({ t0: T, d: 7 + Math.random() * 4, a: a0, b: [a0[0] + Math.cos(ang) * L, a0[1] + Math.sin(ang) * L * .55], bow: (Math.random() - .5) * .3, sy: window.scrollY });
      cmNext = T + 9 + Math.random() * 12;
    }
    c.lineCap = 'round';
    for (var k = CMT.length - 1; k >= 0; k--) {
      var o = CMT[k], u = (T - o.t0) / o.d; if (u > 1.25) { CMT.splice(k, 1); continue; }
      var dy = o.sy - window.scrollY, A = [o.a[0], o.a[1] + dy], B = [o.b[0], o.b[1] + dy], vx = B[0] - A[0], vy = B[1] - A[1], dl = Math.hypot(vx, vy) || 1, nx = -vy / dl, ny = vx / dl;
      var P = function (s) { var bw = Math.sin(Math.PI * s) * o.bow * dl; return [A[0] + vx * s + nx * bw, A[1] + vy * s + ny * bw]; }, env = Math.max(0, Math.min(1, u / .12)) * (1 - Math.max(0, Math.min(1, (u - .85) / .4))), N = 40;
      for (var s = -3; s <= 3; s++) {
        var prv = null;
        for (var m = 0; m < N; m++) {
          var uu = u - m * .006; if (uu < 0) break; var p = P(uu), q2 = P(Math.max(0, uu - .006)), ex = q2[0] - p[0], ey = q2[1] - p[1], el2 = Math.hypot(ex, ey) || 1, off = Math.pow(m / N, 1.25) * s * 3.1, pp = [p[0] - ey / el2 * off, p[1] + ex / el2 * off];
          if (prv) { c.strokeStyle = 'rgba(134,102,40,' + (env * .62 * (1 - m / N) * (1 - Math.abs(s) / 4.6)).toFixed(3) + ')'; c.lineWidth = .6; c.beginPath(); c.moveTo(prv[0], prv[1]); c.lineTo(pp[0], pp[1]); c.stroke(); }
          prv = pp;
        }
      }
      var h = P(Math.min(1, u)); c.fillStyle = 'rgba(134,102,40,' + env.toFixed(3) + ')'; c.beginPath(); c.arc(h[0], h[1], 2.2, 0, 6.2832); c.fill();
      c.fillStyle = 'rgba(164,130,63,' + (env * .17).toFixed(3) + ')'; c.beginPath(); c.arc(h[0], h[1], 7.5, 0, 6.2832); c.fill();
    }
  }

  /* ---------- 159 à 164 : les points dorés ---------- */
  var ERAS = [
    { a: -1e12, b: -3001, n: { fr: 'Préhistoire', en: 'Prehistory', it: 'Preistoria', zh: '史前' } },
    { a: -3000, b: 475, n: { fr: 'Antiquité', en: 'Antiquity', it: 'Antichità', zh: '古代' } },
    { a: 476, b: 1491, n: { fr: 'Moyen Âge', en: 'Middle Ages', it: 'Medioevo', zh: '中世纪' } },
    { a: 1492, b: 1799, n: { fr: 'Temps modernes', en: 'Early modern', it: 'Età moderna', zh: '近代早期' } },
    { a: 1800, b: 1899, n: { fr: 'XIX<sup>e</sup> siècle', en: '19th century', it: 'Ottocento', zh: '十九世纪' } },
    { a: 1900, b: 1e12, n: { fr: 'XX<sup>e</sup> siècle', en: '20th century', it: 'Novecento', zh: '二十世纪' } }];
  var ALLE = { fr: 'Toutes les époques', en: 'All periods', it: 'Tutte le epoche', zh: '全部' };
  var IDXT = { fr: ['Index des lieux', 'Fermer'], en: ['Index of places', 'Close'], it: ['Indice dei luoghi', 'Chiudi'], zh: ['地名索引', '关闭'] };
  var eraSel = -1;
  function yearOf(i) { var p = window.PL && window.PL[i]; return p && ATD[p.k] ? ATD[p.k][0] : 0; }
  function eraOf(y) { for (var e = 0; e < ERAS.length; e++) if (y >= ERAS[e].a && y <= ERAS[e].b) return e; return 5; }
  function dateOf(i) { var p = window.PL && window.PL[i]; return p && ATD[p.k] ? ATD[p.k][{ fr: 1, en: 2, it: 3, zh: 4 }[L4()]] : ''; }
  function pinXY(p) { var m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(p.style.transform || ''); return m ? [+m[1], +m[2]] : null; }
  function vis(p) { return parseFloat(p.style.opacity) > .05; }

  /* 164 · des points plus fins, les noms au survol ; 160 · les lieux d'une époque ; 162 · les grappes ; 159 · l'éventail */
  var S7CSS =
    '#atlas.mp-fine .stage .pin i{left:-1.8px!important;top:-1.8px!important;width:3.6px!important;height:3.6px!important;box-shadow:none!important;background:#A8843F!important}' +
    '#atlas.mp-fine .stage .pin:not(.on) span{opacity:0!important;transition:opacity .25s}#atlas.mp-fine .stage .pin:not(.on):hover span{opacity:1!important}' +
    '#atlas.mp-fine .stage .pin.on i{left:-3px!important;top:-3px!important;width:6px!important;height:6px!important}' +
    '.pin[data-eo]{opacity:.1!important;pointer-events:none!important}.pin[data-eo] span{opacity:0!important}' +
    '.pin[data-cl]{visibility:hidden!important;pointer-events:none!important}' +
    '.pin[data-cn] i::after{content:attr(data-n);position:absolute;left:8px;top:-11px;font:500 8px/1 Outfit,sans-serif;letter-spacing:.06em;color:#86652A;text-shadow:0 0 3px #fff,0 0 3px #fff;display:block!important;background:none!important;width:auto!important;height:auto!important;border-radius:0!important}' +
    '.pin[data-cn] i{box-shadow:0 0 0 2.5px rgba(184,146,63,.16),0 0 0 5px rgba(246,243,236,.9),0 0 0 5.6px rgba(168,132,63,.75)!important}' +
    '.pin[data-cn]:not(.on) span{display:none}' +
    '.pin{transition:opacity .25s,translate .5s cubic-bezier(.3,.7,.2,1)}' +
    '#pins .pin[data-fn]{z-index:3;filter:none;opacity:1!important}' +
    '#pins .pin[data-fn] i{left:-2.6px!important;top:-2.6px!important;width:5.2px!important;height:5.2px!important;border-radius:50%!important;background:#B8923F!important;box-shadow:0 0 0 2px #F6F3EC!important;transform:none!important;animation:none!important;transition:transform .2s ease}' +
    '#pins .pin[data-fn] i::before,#pins .pin[data-fn] i::after,#pins .pin[data-fn]::after{display:none!important}' +
    '#pins .pin[data-fn]:hover i{transform:scale(1.5)!important}#pins .pin[data-fn].on i{background:var(--ac,#A12C1C)!important}' +
    '#pins .pin[data-fn] span{display:block!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important;left:0!important;right:auto!important;top:-4px!important;transform-origin:0 50%!important;transform:rotate(var(--fa)) translateX(8px)!important;font:500 7.6px/8px Outfit,sans-serif!important;letter-spacing:.15em!important;color:#5E554B!important;border:0!important;text-shadow:0 0 3px #F6F3EC,0 0 3px #F6F3EC,0 0 5px #F6F3EC!important;transition:color .2s;animation:mpfs .45s cubic-bezier(.3,.7,.2,1) var(--fd,0ms) both}' +
    '#pins .pin[data-fn][data-fl] span{left:auto!important;right:0!important;transform-origin:100% 50%!important;transform:rotate(var(--fa)) translateX(-8px)!important;animation-name:mpfsl}' +
    '#pins .pin[data-fn] span::after{content:attr(data-d);margin-left:.75em;font:italic 400 9.6px/8px "EB Garamond",serif;letter-spacing:0;text-transform:none;color:#9A8B78}' +
    '#pins .pin[data-fn]:hover span{color:#1F1B17!important}#pins .pin[data-fn]:hover span::after{color:#86652A}#pins .pin[data-fn].on span{color:var(--ac,#A12C1C)!important}' +
    '#atlas.zh #pins .pin[data-fn] span{font-family:"Noto Serif SC","Songti SC",serif!important;font-size:9px!important;letter-spacing:.1em!important}' +
    '@keyframes mpfs{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}@keyframes mpfsl{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0 0 0 0)}}' +
    '#pins[data-fo] .pin:not([data-fn]){filter:opacity(.14);pointer-events:none!important}#pins[data-fo] .pin:not([data-fn]) span{visibility:hidden!important}' +
    '.pin[data-hl] i{transform:scale(1.9);box-shadow:0 0 0 3px rgba(184,146,63,.25)!important}.pin[data-hl] span{opacity:1!important;font-weight:600}' +
    '#mp-fan{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:2}' +
    '#mp-fan line{stroke:rgba(168,132,63,.5);stroke-width:.55;stroke-dasharray:140;stroke-dashoffset:140;animation:mpfl .5s cubic-bezier(.3,.7,.2,1) forwards}@keyframes mpfl{to{stroke-dashoffset:0}}' +
    '#mp-fan circle.g{fill:rgba(246,243,236,.38);stroke:rgba(168,132,63,.3);stroke-width:.5;stroke-dasharray:.6 2.6;animation:mpdf .4s ease both}#mp-fan circle.c{fill:#F6F3EC;stroke:#A8843F;stroke-width:.8}' +
    '#mp-ai .dw{position:absolute;left:0;top:0;width:100%;height:100%;display:block}#mp-ai .dw svg{display:block;height:100%;width:auto;max-width:100%;overflow:visible}' +
    '#mp-ai .dw path{fill:none;stroke:url(#mpdg);stroke-width:.85;stroke-linecap:round;stroke-linejoin:round}#mp-ai .dw path.s{stroke:#8F98A4}#mp-ai .dw path.t{stroke-width:.5}' +
    '#mp-ai .dw circle.f{fill:#A8843F}#mp-ai .dw circle.sf{fill:#9AA2AC}' +
    '#mp-ai .dw.ink path{stroke:#1E2A44}#mp-ai .dw.ink path.s{stroke:#A8843F}#mp-ai .dw.ink circle.f{fill:#1E2A44}#mp-ai .dw.ink{animation:mpdf .7s ease both}' +
    '#mp-ai .dw.an path{stroke-dasharray:1;stroke-dashoffset:1;animation:mpdw var(--d,.8s) cubic-bezier(.45,.05,.45,.95) var(--dl,0s) forwards}' +
    '#mp-ai .dw.an circle{opacity:0;animation:mpdf .6s ease var(--dl,0s) forwards}' +
    '@keyframes mpdw{to{stroke-dashoffset:0}}@keyframes mpdf{from{opacity:0}to{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){#mp-ai .dw.an path{animation:none;stroke-dashoffset:0}#mp-ai .dw.an circle{animation:none;opacity:1}}';
  function s7css(r) { var st = r.getElementById('mp-s7'); if (!st) { st = document.createElement('style'); st.id = 'mp-s7'; st.textContent = S7CSS; r.appendChild(st); } }

  /* — l'éventail (159) : un point où plusieurs lieux se superposent s'ouvre en spirale à l'approche de la souris — */
  var fan = null, fanSvg = null, fanPend = '', fanTm = 0;
  function stacks(r) {
    var ps = r.querySelectorAll('#pins .pin'), V = [], out = [], used = {};
    each(ps, function (p, i) { if (!vis(p) || p.dataset.eo) return; var xy = pinXY(p); if (xy) V.push([i, xy[0], xy[1], p]); });
    for (var a = 0; a < V.length; a++) {
      if (used[V[a][0]]) continue; var g = [V[a]];
      for (var b2 = a + 1; b2 < V.length; b2++) if (!used[V[b2][0]] && Math.abs(V[b2][1] - V[a][1]) < 6 && Math.abs(V[b2][2] - V[a][2]) < 6) g.push(V[b2]);
      if (g.length > 1) { g.forEach(function (q) { used[q[0]] = 1; }); out.push(g); }
    }
    return out;
  }
  /* la rose : les lieux superposés se disposent en couronne, dans l'ordre des dates, leurs noms rayonnant vers l'extérieur */
  function fanOpen(r, g) {
    fanClose(r); var st = r.getElementById('stage'), pe = r.getElementById('pins'); if (!st || !pe) return;
    g = g.slice().sort(function (a, b) { return yearOf(a[0]) - yearOf(b[0]) || a[0] - b[0]; });
    var n = g.length, ids = g.map(function (q) { return q[0]; }), R = Math.max(26, n * 11.5 / (2 * Math.PI)), pos = [];
    for (var i = 0; i < n; i++) { var th = -Math.PI / 2 + i * 2 * Math.PI / n; pos.push([R * Math.cos(th), R * Math.sin(th), th]); }
    if (!fanSvg) { fanSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); fanSvg.id = 'mp-fan'; fanSvg.setAttribute('aria-hidden', 'true'); }
    var h = '<g><circle class="g" r="' + R.toFixed(1) + '"/>';
    pos.forEach(function (q, k) { h += '<line x1="0" y1="0" x2="' + q[0].toFixed(1) + '" y2="' + q[1].toFixed(1) + '" style="animation-delay:' + (k * 14) + 'ms"/>'; });
    fanSvg.innerHTML = h + '<circle class="c" r="2.3"/></g>';
    st.insertBefore(fanSvg, pe);
    fan = { ids: ids, pos: pos, R: R, c: null };
    var ps = r.querySelectorAll('#pins .pin');
    ids.forEach(function (id, k) {
      var p = ps[id], th = pos[k][2], left = Math.cos(th) < -1e-6, sp = p.lastChild;
      p.dataset.fn = '1'; if (left) p.dataset.fl = '1'; else delete p.dataset.fl; if (p.dataset.cl) delete p.dataset.cl; if (p.dataset.cn) { delete p.dataset.cn; if (p.firstChild && p.firstChild.removeAttribute) p.firstChild.removeAttribute('data-n'); }
      p.style.setProperty('--fa', (left ? th + Math.PI : th).toFixed(4) + 'rad'); p.style.setProperty('--fd', (90 + k * 22) + 'ms');
      p.style.translate = pos[k][0].toFixed(1) + 'px ' + pos[k][1].toFixed(1) + 'px';
      if (sp && sp.nodeType === 1) sp.setAttribute('data-d', dateOf(id));
    });
    pe.dataset.fo = '1';
    fanDraw(r);
  }
  function fanDraw(r) {
    if (!fan || !fanSvg) return; var ps = r.querySelectorAll('#pins .pin'), p0 = ps[fan.ids[0]], xy = p0 && pinXY(p0);
    if (!xy || !vis(p0)) { fanClose(r); return; }
    fan.c = xy; var g = fanSvg.firstChild; if (g) g.setAttribute('transform', 'translate(' + xy[0].toFixed(1) + ' ' + xy[1].toFixed(1) + ')');
  }
  function fanClose(r) {
    clearTimeout(fanTm); fanPend = '';
    if (!fan) return; var ps = r && r.querySelectorAll('#pins .pin'), pe = r && r.getElementById('pins');
    if (ps) fan.ids.forEach(function (id) { var p = ps[id]; if (!p) return; delete p.dataset.fn; delete p.dataset.fl; p.style.translate = ''; p.style.removeProperty('--fa'); p.style.removeProperty('--fd'); var sp = p.lastChild; if (sp && sp.nodeType === 1) sp.removeAttribute('data-d'); });
    if (pe) delete pe.dataset.fo;
    fan = null; if (fanSvg && fanSvg.parentNode) fanSvg.parentNode.removeChild(fanSvg);
  }
  function fanXY(ev, st) { var sb = st.getBoundingClientRect(), z = st.offsetWidth ? sb.width / st.offsetWidth : 1; return [(ev.clientX - sb.left) / z, (ev.clientY - sb.top) / z]; }
  /* la souris doit s'arrêter un instant sur un point pour que la rose s'ouvre : on traverse la carte sans rien déclencher */
  function fanMove(ev) {
    if (!isOn(159) || cmp === 2 || ev.pointerType === 'touch') return; var r = atR(), st = r && r.getElementById('stage'); if (!st) return;
    if (ev.target && ev.target.closest && ev.target.closest('.pin[data-fn]')) { clearTimeout(fanTm); fanPend = ''; return; }
    var xy = fanXY(ev, st), x = xy[0], y = xy[1], S = stacks(r), best = null, bd = 9;
    S.forEach(function (g) { var d = Math.hypot(g[0][1] - x, g[0][2] - y); if (d < bd) { bd = d; best = g; } });
    if (fan && fan.c) {
      var d = Math.hypot(x - fan.c[0], y - fan.c[1]), cur = best && fan.ids.indexOf(best[0][0]) >= 0;
      if (d < fan.R + 14 && (!best || cur)) { clearTimeout(fanTm); fanPend = ''; return; }
      if (!best) { fanClose(r); return; }
    }
    if (!best) { clearTimeout(fanTm); fanPend = ''; return; }
    var key = best.map(function (q) { return q[0]; }).join(','); if (fanPend === key) return;
    fanPend = key; clearTimeout(fanTm);
    fanTm = setTimeout(function () { var rr = atR(); fanPend = ''; if (rr && isOn(159) && cmp !== 2) fanOpen(rr, best); }, fan ? 380 : 140);
  }
  /* au doigt, ou d'un clic hors de la rose, elle se referme */
  function fanDown(ev) {
    if (!fan || !fan.c) return; if (ev.target && ev.target.closest && ev.target.closest('.pin[data-fn]')) return;
    var r = atR(), st = r && r.getElementById('stage'); if (!st) return; var xy = fanXY(ev, st);
    if (Math.hypot(xy[0] - fan.c[0], xy[1] - fan.c[1]) > fan.R + 14) fanClose(r);
  }

  /* — les grappes (162) : les points voisins se rassemblent sous un seul, qui dit leur nombre ; un clic approche le globe — */
  var CLU = [];
  function clusters(r) {
    var ps = r.querySelectorAll('#pins .pin'), on = isOn(162) && cmp !== 2;
    each(ps, function (p) { if (p.dataset.cl) delete p.dataset.cl; if (p.dataset.cn) { delete p.dataset.cn; p.firstChild && p.firstChild.removeAttribute('data-n'); } });
    CLU = []; if (!on) return;
    var V = [];
    each(ps, function (p, i) { if (!vis(p) || p.dataset.eo || p.dataset.fn) return; var xy = pinXY(p); if (xy) V.push({ i: i, x: xy[0], y: xy[1], p: p, g: -1 }); });
    var gi = 0;
    for (var a = 0; a < V.length; a++) {
      if (V[a].g >= 0) continue; V[a].g = gi; var q = [V[a]];
      for (var h = 0; h < q.length; h++) for (var b2 = 0; b2 < V.length; b2++) if (V[b2].g < 0 && Math.hypot(V[b2].x - q[h].x, V[b2].y - q[h].y) < 13) { V[b2].g = gi; q.push(V[b2]); }
      if (q.length > 1) {
        var rep = q.filter(function (o) { return o.p.classList.contains('on'); })[0] || q.filter(function (o) { var k = window.PL[o.i] && window.PL[o.i].k; return k && k.length === 2; })[0] || q[0];
        q.forEach(function (o) { if (o !== rep) o.p.dataset.cl = '1'; });
        rep.p.dataset.cn = '1'; rep.p.firstChild && rep.p.firstChild.setAttribute('data-n', String(q.length));
        CLU.push({ rep: rep.i, ids: q.map(function (o) { return o.i; }) });
      }
      gi++;
    }
  }
  function cluClick(ev) {
    if (!isOn(162) || cmp === 2) return false; var p = ev.target && ev.target.closest && ev.target.closest('.pin'); if (!p || !p.dataset.cn) return false;
    var r = atR(), ps = r.querySelectorAll('#pins .pin'), i = [].indexOf.call(ps, p), c = CLU.filter(function (o) { return o.rep === i; })[0]; if (!c) return false;
    var z = 1; try { z = window.__state().zoom; } catch (e) {}
    if (z < 3.15 && window.__look) {
      var la = 0, lo = 0, n = c.ids.length, x0 = 0, y0 = 0; c.ids.forEach(function (id) { var P = window.PL[id]; la += P.lat; x0 += Math.cos(P.lon * Math.PI / 180); y0 += Math.sin(P.lon * Math.PI / 180); });
      lo = Math.atan2(y0, x0) * 180 / Math.PI; ev.stopPropagation(); ev.preventDefault(); window.__look(lo, la / n, Math.min(3.2, z * 2)); return true;
    }
    return false;
  }

  /* — par époques (160), redessinées le 19 décembre : 302 · les âges et leurs dates, 246 · sur un fil, 248 · les bornes,
     250 · la phrase de l'époque, 251 · le survol qui éclaire, 252 · d'une époque à l'autre — */
  var BORN = {
    fr: ['avant −3000', '−3000 – 476', '476 – 1492', '1492 – 1800', '1800 – 1900', 'depuis 1900'],
    en: ['before 3000 BC', '3000 BC – 476', '476 – 1492', '1492 – 1800', '1800 – 1900', 'since 1900'],
    it: ['prima del 3000 a.C.', '3000 a.C. – 476', '476 – 1492', '1492 – 1800', '1800 – 1900', 'dal 1900'],
    zh: ['公元前3000年以前', '公元前3000年–476年', '476–1492年', '1492–1800年', '1800–1900年', '1900年以来'] };
  var EYR = ['−3000', '476', '1492', '1800', '1900'];
  var TODAY = { fr: 'aujourd’hui', en: 'today', it: 'oggi', zh: '今天' };
  var EARR = { fr: ['Époque précédente', 'Époque suivante'], en: ['Previous period', 'Next period'], it: ['Epoca precedente', 'Epoca successiva'], zh: ['上一时期', '下一时期'] };
  var EPH = {
    fr: ['Des coquillages percés de Bizmoune aux perles d’ivoire de Sungir, la parure précède l’écriture de plus de cent mille ans.',
      'De la tombe de Puabi aux émeraudes du désert égyptien, l’or et les gemmes disent le rang des rois et la faveur des dieux.',
      'Des couronnes votives de Guarrazar aux autels de Suger, la pierre précieuse se fait lumière divine.',
      'Les diamants de Golconde gagnent l’Europe, et les cours rivalisent d’éclat autour du Régent et du Sancy.',
      'Avec les mines d’Afrique australe et les maisons de la rue de la Paix, le diamant devient un marché mondial.',
      'Entre la perle de culture et le diamant de laboratoire, le siècle redessine la valeur des pierres.'],
    en: ['From the pierced shells of Bizmoune to the ivory beads of Sungir, adornment comes more than a hundred thousand years before writing.',
      'From the tomb of Puabi to the emeralds of the Egyptian desert, gold and gems speak of royal rank and divine favour.',
      'From the votive crowns of Guarrazar to Suger’s altars, the precious stone becomes divine light.',
      'The diamonds of Golconda reach Europe, and the courts vie in brilliance around the Regent and the Sancy.',
      'With the mines of southern Africa and the houses of the rue de la Paix, the diamond becomes a world market.',
      'Between the cultured pearl and the laboratory diamond, the century redraws the value of stones.'],
    it: ['Dalle conchiglie forate di Bizmoune alle perle d’avorio di Sungir, l’ornamento precede la scrittura di oltre centomila anni.',
      'Dalla tomba di Puabi agli smeraldi del deserto egiziano, l’oro e le gemme dicono il rango dei re e il favore degli dèi.',
      'Dalle corone votive di Guarrazar agli altari di Suger, la pietra preziosa si fa luce divina.',
      'I diamanti di Golconda raggiungono l’Europa, e le corti gareggiano in splendore attorno al Reggente e al Sancy.',
      'Con le miniere dell’Africa australe e le maison di rue de la Paix, il diamante diventa un mercato mondiale.',
      'Tra la perla coltivata e il diamante di laboratorio, il secolo ridisegna il valore delle pietre.'],
    zh: ['从比兹穆恩的穿孔贝壳到松吉尔的象牙珠，装饰比文字早了十万多年。',
      '从普阿比之墓到埃及沙漠的祖母绿，黄金与宝石诉说着王者的地位与神的眷顾。',
      '从瓜拉萨尔的还愿王冠到絮热的祭坛，宝石化作神圣之光。',
      '戈尔康达的钻石来到欧洲，各国宫廷围绕摄政王钻石与桑西钻石竞相争辉。',
      '随着南部非洲的矿山与和平街的珠宝之家，钻石成为世界性的市场。',
      '从养殖珍珠到实验室钻石，这个世纪重新定义了宝石的价值。'] };
  var eraEl = null, eraPh = null, eraHov = -1;
  var ARL = '<svg viewBox="0 0 30 10" width="30" height="10" aria-hidden="true"><path d="M30 5H1M6 1L1 5l5 4" fill="none" stroke="currentColor" stroke-width="1"/></svg>';
  var ARR = '<svg viewBox="0 0 30 10" width="30" height="10" aria-hidden="true"><path d="M0 5h29M24 1l5 4-5 4" fill="none" stroke="currentColor" stroke-width="1"/></svg>';
  function eraFirst(k) { var o = chrono().filter(function (i) { return eraOf(yearOf(i)) === k; }); return o.length ? o[0] : -1; }
  function eraSet(k, go) {
    eraSel = k; era7(); rule7();
    if (go && k >= 0 && window.__go) { var f = eraFirst(k); if (f >= 0) window.__go(f); }
    var pb = eraEl && eraEl.querySelector('.en[aria-pressed="true"]'), w = eraEl && eraEl.querySelector('.ew');
    if (pb && w && w.scrollWidth > w.clientWidth + 2) { try { w.scrollTo({ left: pb.offsetLeft - (w.clientWidth - pb.offsetWidth) / 2, behavior: 'smooth' }); } catch (e) {} }
  }
  function eraPins() {
    var r = atR(), k = eraHov >= 0 ? eraHov : eraSel; if (!r) return;
    each(r.querySelectorAll('#pins .pin'), function (p, i) { var out = k >= 0 && eraOf(yearOf(i)) !== k; if (out && !p.dataset.eo) p.dataset.eo = '1'; else if (!out && p.dataset.eo) delete p.dataset.eo; });
  }
  function era7() {
    var tg = host.querySelector('.tg'), r = atR(), on = isOn(160) && cmp !== 2 && !isArt();
    if (!on) { [eraEl, eraPh].forEach(function (x) { if (x && x.parentNode) x.parentNode.removeChild(x); }); eraEl = eraPh = null; if (eraSel >= 0) { eraSel = -1; } if (r) each(r.querySelectorAll('.pin[data-eo]'), function (p) { delete p.dataset.eo; }); return; }
    if (!tg) return; var lg = L4(), sig = lg + '|' + eraSel;
    if (!eraEl) {
      eraEl = el('nav', 'mp-era v19');
      eraEl.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        if (b.dataset.n) { var d = +b.dataset.n, k = eraSel < 0 ? (d > 0 ? 0 : 5) : (eraSel + d + 6) % 6; eraSet(k, true); return; }
        var k2 = +b.dataset.e; eraSet(eraSel === k2 || k2 < 0 ? -1 : k2, eraSel !== k2 && k2 >= 0);
      });
      eraEl.addEventListener('pointerover', function (e) { var b = e.target.closest('.en'); var k = b ? +b.dataset.e : -1; if (k !== eraHov) { eraHov = k; eraPins(); } });
      eraEl.addEventListener('pointerleave', function () { eraHov = -1; eraPins(); });
    }
    if (eraEl.dataset.sig !== sig) {
      eraEl.dataset.sig = sig; eraEl.setAttribute('aria-label', ALLE[lg]); eraEl.classList.toggle('sel', eraSel >= 0);
      var h = '<button type="button" class="ea" data-n="-1" aria-label="' + EARR[lg][0] + '">' + ARL + '</button><div class="ew">';
      ERAS.forEach(function (e, k) {
        h += '<button type="button" class="en" data-e="' + k + '"' + (eraSel === k ? ' aria-pressed="true"' : '') + '><span class="nm">' + e.n[lg] + '</span><span class="bn">' + BORN[lg][k] + '</span></button>';
        if (k < 5) h += '<span class="yr" aria-hidden="true">' + EYR[k] + '</span>';
      });
      eraEl.innerHTML = h + '</div><button type="button" class="ea" data-n="1" aria-label="' + EARR[lg][1] + '">' + ARR + '</button>';
      if (!eraPh) { eraPh = el('p', 'mp-erp'); eraPh.addEventListener('click', function (e) { if (e.target.closest('button')) eraSet(-1, false); }); }
      eraPh.innerHTML = ''; eraPh.classList.toggle('on', eraSel >= 0);
      if (eraSel >= 0) { eraPh.appendChild(el('span', '', EPH[lg][eraSel])); var ab = el('button', '', ALLE[lg]); ab.type = 'button'; eraPh.appendChild(ab); }
    }
    var cap = tg.querySelector('.pv-cap'); if (eraEl.parentNode !== tg) tg.insertBefore(eraEl, cap ? cap.nextSibling : tg.firstChild);
    if (eraPh.parentNode !== tg || eraPh.previousSibling !== eraEl) tg.insertBefore(eraPh, eraEl.nextSibling);
    eraPins();
  }

  /* — la règle du temps (161), 310 · l'échelle gravée, 264 · l'époque en écho, 272 · le voyage dans le temps — */
  var rulEl = null, rulK = '';
  var VOY = { fr: ['Voyager dans le temps', 'Arrêter le voyage'], en: ['Travel through time', 'Stop the journey'], it: ['Viaggio nel tempo', 'Ferma il viaggio'], zh: ['穿越时间', '停止'] };
  var voyT = 0;
  function voyStop() { if (!voyT) return; clearInterval(voyT); voyT = 0; rulK = ''; rule7(); }
  function voyStep() {
    var r = atR(); if (!r || !window.__go) { voyStop(); return; }
    var ord = chrono().filter(function (i) { return eraSel < 0 || eraOf(yearOf(i)) === eraSel; }); if (!ord.length) { voyStop(); return; }
    var pos = ord.indexOf(atlasIdx(r)); window.__go(ord[(pos + 1) % ord.length]);
  }
  function voyStart() {
    if (voyT) return; var r = atR(); if (!r) return;
    var ord = chrono().filter(function (i) { return eraSel < 0 || eraOf(yearOf(i)) === eraSel; });
    if (ord.length && window.__go) window.__go(ord[0]);                       /* du plus ancien au plus récent */
    voyT = setInterval(voyStep, 4200); rulK = ''; rule7();
  }
  /* un clic ailleurs arrête le voyage */
  document.addEventListener('pointerdown', function (e) { if (!voyT) return; var pa = e.composedPath ? e.composedPath() : [e.target]; for (var i = 0; i < pa.length; i++) if (pa[i].classList && pa[i].classList.contains('mp-voy')) return; voyStop(); }, true);
  function rx(y) {                                                   /* position sur la règle : six époques de même largeur */
    var e = eraOf(y), E = ERAS[e], u;
    if (e === 0) u = 1 - (Math.log(Math.max(3001, -y)) - Math.log(3001)) / (Math.log(3e7) - Math.log(3001));
    else if (e === 5) u = (y - 1900) / (1995 - 1900);
    else u = (y - E.a) / (E.b - E.a + 1);
    return (e + Math.max(0, Math.min(1, u))) / 6;
  }
  function rule7() {
    var tg = host.querySelector('.tg'), on = isOn(161) && cmp !== 2 && !isArt() && window.PL;
    if (!on) { if (rulEl && rulEl.parentNode) rulEl.parentNode.removeChild(rulEl); rulEl = null; rulK = ''; voyStop(); return; }
    if (!tg) return; var lg = L4(), PLs = window.PL, k = lg + '|' + PLs.length + '|' + eraSel + '|' + (voyT ? 1 : 0);
    if (!rulEl) {
      rulEl = el('div', 'mp-rule v19');
      rulEl.addEventListener('pointermove', function (e) { if (e.target.closest('.mp-voy')) return; ruleHover(e, false); });
      rulEl.addEventListener('pointerleave', function () { ruleHover(null); });
      rulEl.addEventListener('click', function (e) { if (e.target.closest('.mp-voy')) { if (voyT) voyStop(); else voyStart(); return; } ruleHover(e, true); });
    }
    if (rulEl.parentNode !== tg) tg.appendChild(rulEl);
    if (rulK !== k) {
      rulK = k; var h = '<button type="button" class="mp-voy' + (voyT ? ' on' : '') + '"><i></i>' + VOY[lg][voyT ? 1 : 0] + '</button><div class="mp-rl">';
      ERAS.forEach(function (e, n) { h += '<span class="er' + (n % 2 ? ' w' : ' k') + (eraSel >= 0 ? (n === eraSel ? ' sel' : ' dim') : '') + '" style="left:' + (n / 6 * 100).toFixed(3) + '%;width:' + (100 / 6).toFixed(3) + '%"><b>' + e.n[lg] + '</b></span>'; });
      EYR.forEach(function (y, n) { h += '<em class="yb" style="left:' + ((n + 1) / 6 * 100).toFixed(3) + '%">' + y + '</em>'; });
      h += '<em class="yb end" style="left:100%">' + TODAY[lg] + '</em>';
      for (var i = 0; i < PLs.length; i++) h += '<i class="tk" data-i="' + i + '" style="left:' + (rx(yearOf(i)) * 100).toFixed(3) + '%"></i>';
      h += '<i class="cur"><svg viewBox="0 0 10 16" width="10" height="16" aria-hidden="true"><path d="M5 0v14M1 9.5L5 15l4-5.5" fill="none" stroke="currentColor" stroke-width="1.1"/></svg></i><i class="hov"></i><em class="tip"></em></div>'; rulEl.innerHTML = h;
    }
    var r = atR(), cur = r ? atlasIdx(r) : -1, c = rulEl.querySelector('.cur'); if (c && cur >= 0) c.style.left = (rx(yearOf(cur)) * 100).toFixed(3) + '%';
    each(rulEl.querySelectorAll('.tk'), function (t) { var i = +t.dataset.i, out = eraSel >= 0 && eraOf(yearOf(i)) !== eraSel; t.classList.toggle('dim', out); t.classList.toggle('on', i === cur); });
  }
  var hlI = -1;
  function hlPin(i) { var r = atR(); if (!r) return; var ps = r.querySelectorAll('#pins .pin'); if (hlI >= 0 && ps[hlI]) delete ps[hlI].dataset.hl; hlI = i; if (i >= 0 && ps[i]) ps[i].dataset.hl = '1'; }
  function ruleHover(e, click) {
    if (!rulEl) return; var hv = rulEl.querySelector('.hov'), tip = rulEl.querySelector('.tip');
    if (!e) { hv.style.opacity = 0; tip.style.opacity = 0; hlPin(-1); return; }
    var bar = rulEl.querySelector('.mp-rl').getBoundingClientRect(), u = (e.clientX - bar.left) / bar.width, best = -1, bd = 1e9;
    for (var i = 0; i < window.PL.length; i++) { if (eraSel >= 0 && eraOf(yearOf(i)) !== eraSel) continue; var d = Math.abs(rx(yearOf(i)) - u); if (d < bd) { bd = d; best = i; } }
    if (best < 0 || bd * bar.width > 24) { hv.style.opacity = 0; tip.style.opacity = 0; hlPin(-1); return; }
    var X = rx(yearOf(best)) * 100; hv.style.left = X.toFixed(3) + '%'; hv.style.opacity = 1;
    tip.innerHTML = ''; var oi = el('img', 'ob' + (OCAD[window.PL[best].k] ? ' cad' : '')); oi.alt = ''; oi.onerror = function () { if (oi.parentNode) oi.parentNode.removeChild(oi); }; oi.src = objSrc(window.PL[best].k); tip.appendChild(oi); tip.appendChild(el('b', '', window.PL[best].n)); tip.appendChild(el('span', '', dateOf(best)));
    tip.style.left = Math.max(6, Math.min(94, X)).toFixed(2) + '%'; tip.style.opacity = 1; hlPin(best);
    if (click && window.__go) window.__go(best);
  }

  /* — l'index des lieux (163) — */
  var idxBtn = null, idxEl = null;
  function index7() {
    var tg = host.querySelector('.tg'), gn = tg && tg.querySelector('.gl-n'), on = isOn(163) && cmp !== 2 && !isArt() && window.PL;
    if (!on) { if (idxBtn && idxBtn.parentNode) idxBtn.parentNode.removeChild(idxBtn); if (idxEl && idxEl.parentNode) idxEl.parentNode.removeChild(idxEl); idxBtn = idxEl = null; return; }
    if (!gn) return; var lg = L4();
    if (!idxBtn) { idxBtn = el('button', 'mp-ixb'); idxBtn.type = 'button'; idxBtn.addEventListener('click', function (e) { e.stopPropagation(); idxOpen(!(idxEl && idxEl.classList.contains('open'))); }); }
    if (idxBtn.textContent !== IDXT[lg][0]) idxBtn.textContent = IDXT[lg][0];
    if (idxBtn.parentNode !== tg) tg.insertBefore(idxBtn, gn);
  }
  function idxOpen(open) {
    var tg = host.querySelector('.tg'); if (!tg) return; var lg = L4();
    if (!open) { if (idxEl) idxEl.classList.remove('open'); hlPin(-1); return; }
    if (!idxEl || idxEl.dataset.lg !== lg) {
      if (idxEl && idxEl.parentNode) idxEl.parentNode.removeChild(idxEl);
      idxEl = el('div', 'mp-ix'); idxEl.dataset.lg = lg; var cols = ERAS.map(function () { return []; });
      chrono().forEach(function (i) { cols[eraOf(yearOf(i))].push(i); });
      var h = '<button type="button" class="mp-ixc" aria-label="' + IDXT[lg][1] + '">' + IDXT[lg][1] + '</button><div class="mp-ixg">';
      cols.forEach(function (ids, e) { h += '<section><h4>' + ERAS[e].n[lg] + '</h4><ol>'; ids.forEach(function (i) { h += '<li><button type="button" data-i="' + i + '"><b></b><span></span></button></li>'; }); h += '</ol></section>'; });
      idxEl.innerHTML = h + '</div>';
      each(idxEl.querySelectorAll('li button'), function (b) { var i = +b.dataset.i; b.firstChild.textContent = window.PL[i].n; b.lastChild.textContent = dateOf(i); });
      idxEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.classList.contains('mp-ixc')) { idxOpen(false); return; } var i = +b.dataset.i; if (i >= 0 && window.__go) { window.__go(i); idxOpen(false); } });
      idxEl.addEventListener('pointerover', function (e) { var b = e.target.closest('li button'); hlPin(b ? +b.dataset.i : -1); });
      tg.appendChild(idxEl);
    }
    void idxEl.offsetWidth; idxEl.classList.add('open');
  }

  /* — ce que la série 7 fait à chaque passage — */
  /* — l'objet du lieu, sélection du 19 décembre : 276 · plus discret, contre le bord gauche de la carte, 269 · avec son cartel de musée.
     Il paraît au survol de la carte (au doigt, il reste à sa place). Les objets détourés sont dans lieux-obj/. — */
  var objEl = null, objK = '', OBJ_TOUCH = !(window.matchMedia && matchMedia('(hover:hover)').matches);
  var O19CSS = '.mp-obj{position:absolute;left:-14px;bottom:150px;z-index:5;width:132px;pointer-events:none;opacity:0;transform:translateY(6px);transition:opacity .5s,transform .5s}' +
    '#stage:hover .mp-obj.ok,.mp-obj.ok.tch{opacity:1;transform:none}' +
    '.mp-obj img{display:block;max-width:132px;max-height:132px;width:auto;height:auto;margin:0 auto 0 0;filter:drop-shadow(0 7px 9px rgba(38,34,30,.22))}' +
    '.mp-obj.cad img{max-width:118px;max-height:104px;filter:none;outline:1px solid rgba(38,34,30,.45);outline-offset:3px;box-shadow:0 8px 18px rgba(38,34,30,.16)}' +
    '.mp-obj .ct{display:block;margin-top:9px;padding-top:7px;border-top:1px solid rgba(38,34,30,.28);width:118px}' +
    '.mp-obj .ct i{display:block;font:italic 400 15px/1.15 "EB Garamond",serif;color:#26221E}' +
    '.mp-obj .ct b{display:block;margin-top:4px;font:500 8.5px/1.3 Outfit,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#6E655C}' +
    '#atlas.zh .mp-obj .ct i{font-family:"Noto Serif SC","Songti SC",serif;font-style:normal}' +
    '@media (max-width:700px){.mp-obj{left:0;bottom:auto;top:8px;width:92px}.mp-obj img{max-width:84px;max-height:84px}.mp-obj .ct{width:90px}.mp-obj .ct i{font-size:13px}}';
  function objSrc(k) { return 'lieux-obj/' + k + '.webp'; }
  /* les images qui ne se détourent pas (une scène, une gravure, une salle) se posent en vignette encadrée d'un filet */
  var OCAD = {}; fetch('lieux-obj/cadres.json').then(function (r) { return r.json(); }).then(function (j) { j.forEach(function (k) { OCAD[k] = 1; }); objK = ''; }).catch(function () {});
  function obj19() {
    if (objEl && objEl.parentNode) objEl.parentNode.removeChild(objEl);   /* 21 décembre : l'objet ne flotte plus près de la carte, il prend la place du dessin sous la fiche */
    var r = atR(); if (r && window.PL) atlasPic(r);                        /* la vue de près s'ouvre ou se ferme : l'image sous la fiche suit */
  }
  var s7T = 0;
  function stage7() {
    sky7(); osky7(); var r = atR();
    if (r) {
      s7css(r); var at = r.getElementById('atlas'); if (at) at.classList.toggle('mp-fine', isOn(164) && cmp !== 2);
      var st = r.getElementById('stage');                                /* liaison par élément : l'atlas peut être reconstruit */
      if (st && !st.__s7) { st.__s7 = 1; st.addEventListener('pointermove', fanMove); st.addEventListener('pointerdown', fanDown, true); st.addEventListener('pointerleave', function (e) { if (e.pointerType === 'touch') return; var rr = atR(); if (rr) fanClose(rr); }); }
      var gn = host.querySelector('.tg > .gl-n'); if (gn && !gn.__s7) { gn.__s7 = 1; gn.addEventListener('click', eraNav, true); }
      if (!isOn(159) || cmp === 2) fanClose(r);
      if (cmp === 2 || !(isOn(161) || isOn(163))) hlPin(-1);
    }
    era7(); rule7(); index7(); stage8(); obj19();
    if (r) clusters(r);
    if (!s7T) s7T = setInterval(function () { var rr = atR(); if (!rr) return; if (cmp === 2) { if (CLU.length) clusters(rr); return; } if (fan) fanDraw(rr); clusters(rr); if (isOn(161)) rule7(); if (isOn(160)) era7(); stage8(); obj19(); }, 200);
  }
  /* les flèches restent dans l'époque choisie */
  function eraNav(ev) {
    if (!isOn(160) || eraSel < 0 || cmp === 2) return; var b = ev.target && ev.target.closest && ev.target.closest('button'); if (!b || !window.__go) return;
    var r = atR(); if (!r) return; ev.stopPropagation(); ev.preventDefault();
    var ord = chrono().filter(function (i) { return eraOf(yearOf(i)) === eraSel; }), pos = ord.indexOf(atlasIdx(r)), d = b === b.parentNode.querySelector('button') ? -1 : 1; if (pos < 0) pos = d > 0 ? -1 : 0;
    window.__go(ord[(pos + d + ord.length) % ord.length]);
  }

  /* ================= SÉRIE 8 : le titre, le lieu de près, le choix des images ================= */

  /* — le titre de l'atlas (165 à 172) — */
  var ATN = { fr: ' lieux · de la Préhistoire à nos jours', en: ' places · from prehistory to the present day', it: ' luoghi · dalla Preistoria ai giorni nostri', zh: '处 · 从史前到今天' };
  var ATS = { fr: 'Les lieux où la parure a fait l’histoire', en: 'The places where adornment made history', it: 'I luoghi in cui l’ornamento ha fatto la storia', zh: '饰物书写历史的地方' };
  function title8() {
    var cap = host.querySelector('.tg > .pv-cap'); if (!cap) return; var lg = L4(), n = (window.PL || []).length || 148;
    var a = cap.querySelector('.mp-atn'), s = cap.querySelector('.mp-ats');
    if (isOn(168)) { if (!a) { a = el('span', 'mp-atn'); cap.appendChild(a); } var t = n + ATN[lg]; if (a.textContent !== t) a.textContent = t; } else if (a) a.parentNode.removeChild(a);
    if (isOn(172)) { if (!s) { s = el('span', 'mp-ats'); cap.appendChild(s); } if (s.textContent !== ATS[lg]) s.textContent = ATS[lg]; } else if (s) s.parentNode.removeChild(s);
    var r = atR(), at = r && r.getElementById('atlas'); if (at) at.classList.toggle('mp-t168', isOn(168));
  }

  /* — le lieu de près (173 à 180) : le globe plonge, le lieu paraît en relief de plâtre — */
  var CZT = { fr: ['Voir ', ' de près', 'Revenir au globe', 'Voir de près'], en: ['See ', ' up close', 'Back to the globe', 'Up close'], it: ['Vedere ', ' da vicino', 'Tornare al globo', 'Da vicino'], zh: ['近看', '', '回到地球仪', '近看'] };
  var CLK = { fr: ['matin', 'midi', 'soir'], en: ['morning', 'noon', 'evening'], it: ['mattino', 'mezzogiorno', 'sera'], zh: ['清晨', '正午', '黄昏'] };
  var LF = {"la": "la", "cha": "cha", "oa": "oa", "kc": "kc", "pal": "pal", "si": "si", "caj": "caj", "wa": "wa", "ph": "ph", "pas": "pas", "nyt": "nyt", "nyk": "nyk", "fif": "fif", "co": "co", "sch": "sch", "ny": "nyk", "cub": "cub", "di": "di", "bz": "bz", "bet": "bet", "gua": "gua", "taf": "taf", "sta": "sta", "bir": "bir", "kum": "kum", "avi": "avi", "ang": "ang", "whi": "whi", "lgh": "lgh", "tl": "tl", "lo": "lo", "chs": "chs", "tlk": "lo", "sut": "sut", "ve": "ve", "con": "con", "sdn": "sdn", "gap": "gap", "pne": "gap", "p68": "p68", "p17": "gap", "lav": "gap", "p80": "p80", "pa": "p68", "ndm": "ndm", "p47": "p47", "pv": "pv", "v93": "p80", "r99": "p80", "p00": "p00", "inf": "gap", "v06": "p80", "r17": "p80", "pdj": "p68", "p25": "p25", "v28": "p80", "fsh": "fsh", "v33": "p80", "v68": "p80", "arc": "arc", "rei": "rei", "vix": "vix", "anv": "anv", "am": "am", "gnc": "gnc", "ge": "ge", "g87": "ge", "igb": "igb", "io": "io", "pf": "pf", "luc": "luc", "fl": "fl", "cer": "cer", "rav": "rav", "rpl": "rpl", "mur": "mur", "rca": "rca", "ro": "ro", "cop": "cop", "pra": "pra", "tdg": "tdg", "lu": "lu", "grz": "grz", "kra": "kra", "vie": "vie", "bl": "bl", "ver": "ver", "myc": "myc", "ath": "ath", "ho": "ho", "bw": "bw", "jwa": "jwa", "kbh": "kbh", "ki": "kbh", "mal": "mal", "jag": "jag", "tro": "tro", "va": "va", "sad": "sad", "cu": "cu", "ist": "ist", "map": "map", "ale": "ale", "tsa": "tsa", "sp": "sp", "lah": "lah", "dah": "dah", "tan": "tan", "the": "the", "lx": "lx", "ser": "ser", "mer": "mer", "tol": "tol", "skh": "skh", "wad": "wad", "zab": "zab", "mos": "mos", "su": "su", "nim": "nim", "ur": "ur", "teh": "teh", "nic": "nic", "eka": "eka", "til": "til", "meh": "meh", "sar": "sar", "lhr": "lhr", "jai": "jai", "kas": "kas", "pt": "pt", "de": "de", "d11": "d11", "iss": "iss", "agr": "agr", "go": "go", "hot": "hot", "ra": "ra", "mo": "mo", "hpa": "hpa", "mi": "mi", "man": "man", "lia": "lia", "ar": "ar", "gye": "gye", "cp": "cp", "nar": "nar", "to": "to", "jp": "jp"};
  var VIL = null; fetch('lieux/villes.json').then(function (r) { return r.json(); }).then(function (j) { VIL = j; cz.ld = -1; }).catch(function () {});
  var VB = 18, cz = { on: false, i: -1, ld: -1, cx: 0, cy: 0, D: 0, closedI: -1, autoI: -1, tm: 0, at: 0, night: false };
  function czWant() { return cmp !== 2 && !isArt() && (isOn(173) || isOn(174) || isOn(175)); }
  function czSrc(k, s) { return 'lieux/' + (LF[k] || k) + (s || '') + '.webp'; }
  function czName(r, i) { var ps = i >= 0 ? r.querySelectorAll('#pins .pin') : null, pp = ps && ps[i]; if (pp && pp.lastChild && pp.lastChild.textContent) return pp.lastChild.textContent.trim(); var nn = r.querySelector('#nc .nn'); return nn ? nn.textContent.trim() : ''; }
  var IC_LOUPE = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.4 15.4l5.1 5.1M10.5 7.8v5.4M7.8 10.5h5.4"/></svg>';
  var IC_GLOBE = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.8" ry="8.5"/><path d="M3.8 9h16.4M3.8 15h16.4"/></svg>';
  function czEls(r) {
    var st = r.getElementById('stage'); if (!st) return null;
    var stop = function (e) { e.stopPropagation(); };
    var o = r.getElementById('mp-cz');
    if (!o) {
      o = document.createElement('div'); o.id = 'mp-cz';
      o.innerHTML = '<div class="rl"><img class="a" alt="" decoding="async"><img class="b" alt="" decoding="async"><canvas class="nt"></canvas><i class="tm"></i><i class="te"></i></div><div class="sk"></div><div class="lb"></div>';
      ['pointerdown', 'mousedown', 'touchstart', 'wheel', 'dblclick'].forEach(function (t) { o.addEventListener(t, stop, t === 'touchstart' || t === 'wheel' ? { passive: true } : false); });
      o.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.nb'); e.stopPropagation(); if (b && window.__go) window.__go(+b.dataset.i); });
      st.appendChild(o);
    }
    var b = r.getElementById('mp-czb');
    if (!b) { b = document.createElement('button'); b.id = 'mp-czb'; b.type = 'button'; b.innerHTML = '<span class="i"></span><span class="t"></span>'; ['pointerdown', 'mousedown'].forEach(function (t) { b.addEventListener(t, stop); }); b.addEventListener('click', function (e) { e.stopPropagation(); if (cz.on) czClose(true); else czOpen(); }); st.appendChild(b); }
    var m = r.getElementById('mp-czm');
    if (!m) { m = document.createElement('button'); m.id = 'mp-czm'; m.type = 'button'; m.innerHTML = '<i class="d"></i><span></span>'; ['pointerdown', 'mousedown'].forEach(function (t) { m.addEventListener(t, stop); }); m.addEventListener('click', function (e) { e.stopPropagation(); czOpen(); }); st.appendChild(m); }
    var c = r.getElementById('mp-czc');
    if (!c) { c = document.createElement('div'); c.id = 'mp-czc'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = '<svg width="90" height="44" viewBox="0 0 90 44" fill="none"><path d="M4 30 Q45 -18 86 30" stroke-dasharray=".5 5" stroke-linecap="round"/><path d="M0 30.5h90"/></svg><i></i><span class="h1"></span><span class="h2"></span><span class="h3"></span>'; st.appendChild(c); }
    return { st: st, o: o, b: b, m: m, c: c };
  }
  /* la position du lieu à l'écran, telle que le moteur la calcule (globe orthographique, latitude de visée réduite) */
  function czGlobeXY(st, P, z) {
    var W = st.clientWidth, H = st.clientHeight, R = Math.min(W * .41, H * .385) * z, cx = W * (W < 600 ? .5 : .54), cy = H * .48;
    var f0 = Math.max(-55, Math.min(60, P.lat * .85)) * Math.PI / 180, f = P.lat * Math.PI / 180;
    return [cx, cy - R * (Math.cos(f0) * Math.sin(f) - Math.sin(f0) * Math.cos(f)), R];
  }
  function czOpen() {
    var r = atR(); if (!r || !window.PL || !czWant()) return; var i = atlasIdx(r); if (i < 0) return;
    var P = window.PL[i], E = czEls(r); if (!E) return;
    cz.on = true; cz.ld = -1; cz.i = i; cz.closedI = -1; clearTimeout(cz.tm);
    var at0 = r.getElementById('atlas'); if (at0) at0.dataset.cz = 'go';                /* les points et le ciel s'effacent, le globe seul plonge */
    if (window.__look) { try { window.__look(P.lon, P.lat, 3.2); } catch (e) {} }
    var a = E.o.querySelector('img.a'); a.src = czSrc(P.k); a.dataset.k = P.k;     /* l'image se charge pendant que le globe plonge */
    cz.tm = setTimeout(function () { czShow(); }, RM ? 0 : 1080);
    czPaint(r);
  }
  function czShow() {
    var r = atR(); if (!r || !cz.on) return; var E = czEls(r), at = r.getElementById('atlas'), P = window.PL[cz.i]; if (!E || !P) return;
    var g = czGlobeXY(E.st, P, 3.2), W = E.st.clientWidth, H = E.st.clientHeight;
    czBand(E); cz.cx = W * (W < 600 ? .5 : .54); cz.cy = czCY(H); cz.D = Math.round(Math.max(W, H) * 1.18);
    var s0 = Math.max(.12, Math.min(1, (g[2] * Math.PI / 180) / (cz.D / VB)));  /* l'échelle du globe à cet instant : le relief part de là, à l'endroit du lieu */
    var rl = E.o.querySelector('.rl');
    rl.style.transition = 'none'; czPlace(E); rl.style.transform = 'translate(' + (g[0] - cz.cx).toFixed(1) + 'px,' + (g[1] - cz.cy).toFixed(1) + 'px) scale(' + s0.toFixed(3) + ')'; rl.style.opacity = '0';
    void rl.offsetWidth;
    rl.style.transition = RM ? 'none' : 'opacity .9s ease, transform 1.25s cubic-bezier(.22,.7,.2,1)';
    rl.style.transform = 'none'; rl.style.opacity = '1';
    if (at) at.dataset.cz = '1'; E.o.classList.add('on'); cz.ld = -1; czDraw(r);
  }
  function czClose(user) {
    var r = atR(); clearTimeout(cz.tm); if (!cz.on) return; var i = cz.i; cz.on = false; if (user) cz.closedI = i;
    if (!r) return; var E = czEls(r), at = r.getElementById('atlas'), P = window.PL && window.PL[i];
    if (at) { delete at.dataset.cz; at.classList.remove('mp-czn'); }
    if (E) {
      E.o.classList.remove('on', 'nt', 'lt'); var rl = E.o.querySelector('.rl');
      if (P && cz.D) { var g = czGlobeXY(E.st, P, 3.2), s0 = Math.max(.12, Math.min(1, (g[2] * Math.PI / 180) / (cz.D / VB))); rl.style.transition = RM ? 'none' : 'opacity .7s ease, transform .9s cubic-bezier(.4,0,.6,1)'; rl.style.transform = 'translate(' + (g[0] - cz.cx).toFixed(1) + 'px,' + (g[1] - cz.cy).toFixed(1) + 'px) scale(' + s0.toFixed(3) + ')'; rl.style.opacity = '0'; }
      E.o.querySelector('.lb').innerHTML = '';
    }
    if (P && window.__look) setTimeout(function () { try { window.__look(P.lon, P.lat, 1); } catch (e) {} }, RM ? 0 : 420);
    czPaint(r);
  }
  function czPlace(E) { var rl = E.o.querySelector('.rl'); rl.style.width = rl.style.height = cz.D + 'px'; rl.style.left = (cz.cx - cz.D / 2).toFixed(1) + 'px'; rl.style.top = (cz.cy - cz.D / 2).toFixed(1) + 'px'; }
  /* le haut et le bas de la scène : en haut la navigation des lieux ; en bas la ligne du ciel, l'échelle au-dessus d'elle et le bouton du globe. Les noms et la lunette restent entre les deux, avec de l'air */
  function czBand(E) {
    var st = E.st, rt = E.o.getRootNode(), rb = st.getBoundingClientRect(), z = rb.height && st.clientHeight ? rb.height / st.clientHeight : 1, cap = 0, bt = 0, tb = 0;
    var hw = st.querySelector('.hlw'); if (hw && hw.offsetHeight) cap = Math.max(0, (rb.bottom - hw.getBoundingClientRect().top) / z);
    var bb = rt.getElementById ? rt.getElementById('mp-czb') : null; if (bb && bb.offsetHeight) bt = Math.max(0, (rb.bottom - bb.getBoundingClientRect().top) / z);
    var gn = null, hp = rt.host; for (var up = 0; hp && up < 4 && !gn; up++, hp = hp.parentElement) gn = hp.querySelector('.gl-n');    /* la navigation des lieux vit hors de l'ombre, posée sur la scène */
    if (!gn && rt.querySelector) gn = rt.querySelector('.gl-n');
    if (gn && gn.offsetHeight) { var q = gn.getBoundingClientRect(); if (q.bottom > rb.top && q.top < rb.top + 120 && q.right > rb.left && q.left < rb.right) tb = Math.max(0, (q.bottom - rb.top) / z); }
    cz.cap = cap; cz.tb = Math.round(tb + 10); cz.bd = Math.round(Math.max(cap + (isOn(180) ? 26 : 0), bt) + 10);
  }
  /* le centre de la vue : au milieu de la scène ; pour la lunette des styles de nuit, au milieu de l'espace libre */
  function czCY(H) { var s = mstyle(); return s && MSTY[s].dark ? Math.round(((cz.tb || 10) + H - (cz.bd || 40)) / 2) : H * .5; }
  /* lon / lat → point de la scène, dans la vue de près du lieu P */
  function czXY(P, lat, lon) { var Hs = VB / Math.max(.2, Math.cos(P.lat * Math.PI / 180)), dl = ((lon - P.lon) % 360 + 540) % 360 - 180; return [cz.cx + dl / Hs * cz.D, cz.cy - (lat - P.lat) / VB * cz.D]; }
  function sunAlt(lat, lon, d) {
    var rd = Math.PI / 180, n = d.getTime() / 864e5 - 10957.5, L = (280.46 + .9856474 * n) % 360, g = (357.528 + .9856003 * n) % 360;
    var lam = (L + 1.915 * Math.sin(g * rd) + .02 * Math.sin(2 * g * rd)) * rd, eps = (23.439 - 4e-7 * n) * rd;
    var ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)), dec = Math.asin(Math.sin(eps) * Math.sin(lam)), gm = ((280.46061837 + 360.98564736629 * n) % 360) * rd;
    return Math.asin(Math.sin(lat * rd) * Math.sin(dec) + Math.cos(lat * rd) * Math.cos(dec) * Math.cos(gm + lon * rd - ra)) / rd;
  }
  /* la nuit : le plâtre passe au bleu nuit, d'après la même image */
  function czNight(E, img) {
    var cv = E.o.querySelector('canvas.nt'); if (!img.naturalWidth) return;
    if (cv.dataset.k === img.dataset.k) return; cv.dataset.k = img.dataset.k;
    var w = img.naturalWidth, h = img.naturalHeight; cv.width = w; cv.height = h; var x = cv.getContext('2d'); x.drawImage(img, 0, 0);
    try {
      var d = x.getImageData(0, 0, w, h), p = d.data;
      for (var q = 0; q < p.length; q += 4) { var t = Math.max(0, Math.min(1, (p[q] - 214) / 34)), u = Math.pow(t, 1.9); p[q] = 7 + 80 * u; p[q + 1] = 14 + 92 * u; p[q + 2] = 34 + 104 * u; }
      x.putImageData(d, 0, 0);
    } catch (e) {}
  }
  function czStars(E) {
    var sk = E.o.querySelector('.sk'); if (sk.childNodes.length) return; var h = '', s = 7, rn = function () { s = s * 16807 % 2147483647; return s / 2147483647; };
    for (var n = 0; n < 70; n++) { var x = rn() * 100, y = rn() * 100, m = rn(); h += '<i style="left:' + x.toFixed(2) + '%;top:' + y.toFixed(2) + '%;--t:' + (2.6 + rn() * 4).toFixed(1) + 's;--l:-' + (rn() * 6).toFixed(1) + 's;transform:scale(' + (.5 + m * m * 1.3).toFixed(2) + ')"></i>'; }
    sk.innerHTML = h;
  }
  /* les étiquettes : le lieu, ses voisins, les mers et les montagnes, l'échelle */
  function czDraw(r) {
    var E = czEls(r); if (!E || !cz.on) return; var i = atlasIdx(r); if (i < 0) return; var P = window.PL[i], lg = L4();
    var a = E.o.querySelector('img.a'), b = E.o.querySelector('img.b'), mv = czMap(E, P);
    if (mv) cz.i = i;
    else if (i !== cz.i || a.dataset.k !== P.k && b.dataset.k !== P.k) {                    /* un autre lieu : les deux images se relaient en fondu */
      cz.i = i; var top = a.classList.contains('up') ? a : b, nx = top === a ? b : a;
      nx.onload = function () { nx.classList.add('up'); top.classList.remove('up'); if (cz.night) czNight(E, nx); };
      nx.dataset.k = P.k; nx.src = czSrc(P.k); if (nx.complete && nx.naturalWidth) nx.onload();
    } else if (!a.classList.contains('up') && !b.classList.contains('up')) { var cur = a.dataset.k === P.k ? a : b; cur.classList.add('up'); }
    var night = isOn(177) && sunAlt(P.lat, P.lon, new Date()) < -.8; cz.night = night;
    E.o.classList.toggle('nt', night); E.o.classList.toggle('lt', isOn(176) && !night); var atn = r.getElementById('atlas'); if (atn) atn.classList.toggle('mp-czn', night);
    if (night) { czStars(E); var up = E.o.querySelector('img.up') || a; if (up.complete) czNight(E, up); else up.addEventListener('load', function () { czNight(E, up); }, { once: true }); }
    var W = E.st.clientWidth, H = E.st.clientHeight, nm = czName(r, i) || P.n, key = [i, lg, W, H, isOn(178), isOn(179), isOn(180), night, nm, mstyle(), cz.lr, Math.round(cz.cy)].join('|'); if (key === cz.ld) return; cz.ld = key; czBand(E);
    var lb = E.o.querySelector('.lb'), boxes = [], h = '', fit = function (x, y, w, hh) { if (x < 8 || y < cz.tb || x + w > W - 8 || y + hh > H - cz.bd) return false; if (cz.lr) { var R2 = (cz.lr - 12) * (cz.lr - 12), cs = [[x, y], [x + w, y], [x, y + hh], [x + w, y + hh]]; for (var c4 = 0; c4 < 4; c4++) { var ddx = cs[c4][0] - cz.cx, ddy = cs[c4][1] - cz.cy; if (ddx * ddx + ddy * ddy > R2) return false; } } for (var k = 0; k < boxes.length; k++) { var q = boxes[k]; if (x < q[0] + q[2] + 10 && x + w + 10 > q[0] && y < q[1] + q[3] + 6 && y + hh + 6 > q[1]) return false; } boxes.push([x, y, w, hh]); return true; };
    var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var cw = function (t, px) { return t.length * px * .48 + 6; };
    var nw = cw(nm, window.innerWidth <= 700 ? 20 : 24), ny = cz.cy, nx2, inL = function (x, y, w, hh) {
      if (!cz.lr) return true; var R2 = (cz.lr - 14) * (cz.lr - 14), cs = [[x, y], [x + w, y], [x, y + hh], [x + w, y + hh]];
      for (var c4 = 0; c4 < 4; c4++) { var ddx = cs[c4][0] - cz.cx, ddy = cs[c4][1] - cz.cy; if (ddx * ddx + ddy * ddy > R2) return false; } return true;
    };
    if (cz.cx + 18 + nw < W - 14 && inL(cz.cx + 18, ny - 14, nw, 28)) nx2 = cz.cx + 18;                 /* le nom à droite du point, sinon à gauche, sinon dessous : jamais contre un bord */
    else if (cz.cx - 18 - nw > 14 && inL(cz.cx - 18 - nw, ny - 14, nw, 28)) nx2 = cz.cx - 18 - nw;
    else { nx2 = Math.max(14, Math.min(W - 14 - nw, cz.cx - nw / 2)); ny = cz.cy + 38; }
    boxes.push([cz.cx - 18, cz.cy - 18, 36, 36]); boxes.push([nx2, ny - 14, nw, 28]);
    h += '<i class="pn" style="left:' + cz.cx.toFixed(1) + 'px;top:' + cz.cy.toFixed(1) + 'px"></i><span class="nm" style="left:' + nx2.toFixed(1) + 'px;top:' + ny.toFixed(1) + 'px">' + esc(nm) + '</span>';
    if (isOn(178)) {                                                                   /* les autres lieux de l'atlas dans la vue */
      var pins = r.querySelectorAll('#pins .pin'), seen = [];
      window.PL.forEach(function (Q, j) {
        if (j === i || (Math.abs(Q.lat - P.lat) < .2 && Math.abs(Q.lon - P.lon) < .2)) return;
        var xy = czXY(P, Q.lat, Q.lon); if (xy[0] < 20 || xy[0] > W - 20 || xy[1] < cz.tb + 10 || xy[1] > H - cz.bd) return;
        for (var k = 0; k < seen.length; k++) if (Math.abs(seen[k][0] - xy[0]) < 14 && Math.abs(seen[k][1] - xy[1]) < 14) return;
        var t = pins[j] && pins[j].lastChild ? pins[j].lastChild.textContent : Q.n, w = cw(t, 14.5) + 14;
        if (!fit(xy[0] - 4, xy[1] - 9, w, 18)) return; seen.push(xy);
        h += '<button type="button" class="nb" data-i="' + j + '" style="left:' + xy[0].toFixed(1) + 'px;top:' + xy[1].toFixed(1) + 'px"><i></i>' + esc(t) + '</button>';
      });
    }
    if (isOn(179)) {                                                                   /* les mers, les océans, les montagnes et les déserts */
      var used = {}, cnt = 0, L5 = { fr: 3, en: 4, it: 5, zh: 6 }[lg];
      GZ.forEach(function (g) {
        if (cnt >= 5 || used[g[3]]) return; var xy = czXY(P, g[1], g[2]), t = g[L5], px = g[0] === 'o' ? 18 : g[0] === 's' ? 15 : 11, w = g[0] === 'm' || g[0] === 'd' ? t.length * 9.6 + 8 : cw(t, px) + (g[0] === 'o' ? t.length * 2 : 0);
        if (Math.hypot(xy[0] - cz.cx, xy[1] - cz.cy) < 70) return;
        if (!fit(xy[0] - w / 2, xy[1] - 10, w, 20)) return; used[g[3]] = 1; cnt++;
        h += '<span class="gz ' + g[0] + '" style="left:' + xy[0].toFixed(1) + 'px;top:' + xy[1].toFixed(1) + 'px">' + esc(t) + '</span>';
      });
    }
    if (isOn(298) && VIL) {                                                            /* 298 · les villes d'aujourd'hui, en petites capitales grises */
      var nv = 0, L7 = { fr: 3, en: 4, it: 5, zh: 6 }[lg];
      for (var vi = 0; vi < VIL.length && nv < 10; vi++) {
        var V = VIL[vi], xy2 = czXY(P, V[0], V[1]); if (xy2[0] < 30 || xy2[0] > W - 30 || xy2[1] < cz.tb + 14 || xy2[1] > H - cz.bd - 6) continue;
        if (Math.hypot(xy2[0] - cz.cx, xy2[1] - cz.cy) < 46) continue;
        var tv = V[L7] || V[4], wv = tv.length * 7.2 + 14; if (!fit(xy2[0] - 4, xy2[1] - 8, wv, 16)) continue; nv++;
        h += '<span class="vl" style="left:' + xy2[0].toFixed(1) + 'px;top:' + xy2[1].toFixed(1) + 'px"><i></i>' + esc(tv) + '</span>';
      }
    }
    if (isOn(180)) {                                                                   /* l'échelle */
      var kmpx = VB * 111.2 / cz.D, best = 100; [50, 100, 200, 250, 500, 1000].forEach(function (v) { if (v / kmpx <= 120) best = v; });
      h += '<div class="sc" style="left:6px;bottom:' + Math.round(cz.cap ? cz.cap + 12 : (W < 600 ? 40 : 46)) + 'px"><i style="width:' + (best / kmpx).toFixed(1) + 'px"></i>' + best + ' km</div>';
    }
    lb.innerHTML = h;
  }
  /* à chaque passage : le bouton, le médaillon, l'horloge du soleil, l'ouverture d'emblée */
  function czPaint(r) {
    if (!r) return; var want = czWant(), E = want || r.getElementById('mp-cz') ? czEls(r) : null; if (!E) return;
    var lg = L4(), T = CZT[lg], i = atlasIdx(r), P = window.PL && window.PL[i];
    if (!want) { if (cz.on) czClose(false); E.b.classList.remove('v'); E.m.classList.remove('v'); E.c.classList.remove('v'); return; }
    var nm = czName(r, i), txt = cz.on ? T[2] : (lg === 'zh' ? T[0] + nm : T[0] + nm + T[1]);
    if (E.b.dataset.t !== txt) { E.b.dataset.t = txt; E.b.firstChild.innerHTML = cz.on ? IC_GLOBE : IC_LOUPE; E.b.lastChild.textContent = txt; E.b.setAttribute('aria-label', txt); }
    E.b.classList.toggle('v', isOn(173) || isOn(174) || (isOn(175) && cz.on));
    var med = isOn(175) && !cz.on && P;
    if (med) { var u = 'url(' + czSrc(P.k) + ')'; if (E.m.dataset.k !== P.k) { E.m.dataset.k = P.k; E.m.style.backgroundImage = u; } var ms = E.m.offsetWidth || 168; E.m.style.setProperty('--bs', Math.round(ms * VB / 6.5) + 'px'); E.m.lastChild.textContent = T[3]; }
    E.m.classList.toggle('v', !!med);
    var ck = CLK[lg]; if (E.c.dataset.lg !== lg) { E.c.dataset.lg = lg; E.c.querySelector('.h1').textContent = ck[0]; E.c.querySelector('.h2').textContent = ck[1]; E.c.querySelector('.h3').textContent = ck[2]; }
    E.c.classList.toggle('v', cz.on && isOn(176) && !cz.night);
    if (cz.on && i >= 0) czDraw(r);
    if (isOn(174) && !cz.on && i >= 0 && P) {                                          /* d'emblée : chaque lieu choisi s'ouvre de près */
      if (cz.autoI !== i) { cz.autoI = i; cz.at = performance.now(); }
      else if (cz.closedI !== i && performance.now() - cz.at > 1500) czOpen();
    }
  }

  /* — le choix des images : plusieurs images par lieu, une seule validée — */
  var IMK = 'taoa-img', IMDEF = 'c', IMS = null, IMN = { d: ['Dessin', 'Drawing', 'Disegno', '线描'], r: ['Relief', 'Relief', 'Rilievo', '浮雕'], c: ['Carte gravée', 'Engraved map', 'Carta incisa', '版画地图'], p: ['Photographie', 'Photograph', 'Fotografia', '照片'] };
  function imgAll() { if (!IMS) { try { IMS = JSON.parse(sget(IMK) || '{}') || {}; } catch (e) { IMS = {}; } } return IMS; }
  var IMV = {"mo": "d", "bz": "d", "kra": "d", "avi": "d", "skh": "d", "bl": "d", "taf": "d", "arc": "d", "su": "d", "meh": "d", "va": "d", "sar": "d", "lia": "d", "ur": "d", "tro": "d", "lah": "d", "ser": "d", "dah": "d", "mal": "d", "myc": "d", "the": "d", "lx": "d", "hot": "d", "tan": "d", "nim": "d", "cer": "d", "sad": "d", "vix": "d", "iss": "d", "tol": "d", "ver": "d", "ath": "d", "wad": "d", "ra": "d", "man": "d", "nic": "d", "ale": "d", "mer": "d", "til": "d", "rpl": "d", "gye": "d", "rav": "d", "sut": "d", "gua": "d", "sta": "d", "pal": "d", "bet": "d", "nar": "d", "con": "d", "cha": "d", "ang": "d", "sdn": "d", "pas": "d", "map": "d", "mur": "d", "lgh": "d", "anv": "d", "cub": "d", "pne": "d", "caj": "d", "gap": "d", "gnc": "d", "pra": "d", "fl": "d", "agr": "d", "go": "d", "tl": "d", "p68": "d", "kum": "d", "p17": "d", "rei": "d", "jai": "d", "de": "d", "ist": "d", "tsa": "d", "mos": "d", "pf": "d", "lav": "d", "bir": "d", "p80": "d", "hpa": "d", "ve": "d", "ndm": "d", "tdg": "d", "grz": "d", "rca": "d", "io": "d", "p47": "d", "lhr": "d", "lo": "d", "whi": "d", "ho": "d", "kbh": "d", "kas": "d", "ro": "d", "sp": "d", "nyt": "d", "pv": "d", "ki": "d", "to": "d", "v93": "d", "r99": "d", "jag": "d", "p00": "d", "inf": "d", "vie": "d", "cop": "d", "cu": "d", "v06": "d", "am": "d", "lu": "d", "d11": "d", "kc": "d", "chs": "d", "nyk": "d", "cp": "d", "fif": "d", "r17": "d", "tlk": "d", "pdj": "d", "pt": "d", "p25": "d", "v28": "d", "fsh": "d", "v33": "d", "co": "d", "luc": "d", "ph": "d", "sch": "d", "jp": "d", "mi": "d", "wa": "d", "bw": "d", "teh": "d", "v68": "d", "ny": "d", "ge": "d", "jwa": "d", "ar": "d", "g87": "d"};                                                                    /* les images qu'elle a validées, lieu par lieu (le dessin, le 17 décembre) */
  function imgDef(k) { return IMV[k] || IMDEF; }
  function imgPick(k) { var a = imgAll()[k]; return cmp === 2 ? '' : (a && a !== 'r' ? a : imgDef(k)); }   /* le relief de plâtre a quitté les choix : la vue de près le montre */             /* l'image retenue de chaque lieu */
  function imgSet(k, c) { var A = imgAll(); if (c === imgDef(k) || A[k] === c) delete A[k]; else A[k] = c; sset(IMK, JSON.stringify(A)); var r = atR(); if (r) { atlasPic(r); imgRow(r); } imgPlancheMark(); }
  function imgCands(k) { var c = imgDef(k) === 'd' ? ['d', 'c'] : ['c', 'd']; if (AIMG[k]) c.splice(1, 0, 'p'); return c; }
  function imgLine() { var A = imgAll(), ks = Object.keys(A).filter(function (k) { return A[k] && A[k] !== 'r' && A[k] !== imgDef(k); }); if (!ks.length) return ''; return ' · Images changées (c carte gravée, d dessin, p photo) : ' + ks.map(function (k) { return k + ' ' + A[k]; }).join(', '); }
  function imgThumb(k, c, big) {
    if (c === 'd') return DSN && DSN[k] ? '<svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + DSN[k] + '</svg>' : '';
    if (c === 'r') return '<img class="mul" alt="" loading="lazy" decoding="async" src="' + czSrc(k, '-v') + '">';
    if (c === 'c') return '<img class="cg" alt="" loading="lazy" decoding="async" src="' + czSrc(k, '-c') + '">';
    return '<img alt="" loading="lazy" decoding="async" src="atlas-' + k + '.webp">';
  }
  /* sous la fiche : les images proposées pour ce lieu */
  function imgRow(r) {
    var nc = r && r.getElementById('nc'), fg = r && r.getElementById('mp-ai'), row = r && r.getElementById('mp-ich');
    if (!nc || cmp === 2 || isArt()) { if (row) row.parentNode.removeChild(row); return; }
    var p = atlasPlace(r); if (!p || !fg) return; if (!DSN) dsnLoad();
    if (!row) {
      row = document.createElement('div'); row.id = 'mp-ich';
      row.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.classList.contains('all')) { imgPlanche(true); return; } var pp = atlasPlace(atR()); if (pp) imgSet(pp.k, b.dataset.c); });
    }
    if (row.previousElementSibling !== fg) fg.parentNode.insertBefore(row, fg.nextSibling);
    var lg = { fr: 0, en: 1, it: 2, zh: 3 }[L4()], pk = imgPick(p.k), sig = [p.k, pk, lg, !!DSN].join('|'); if (row.dataset.sig === sig) return; row.dataset.sig = sig;
    var h = '<span class="t">' + ['Images', 'Images', 'Immagini', '图像'][lg] + '</span>';
    imgCands(p.k).forEach(function (c) { h += '<button type="button" data-c="' + c + '" aria-pressed="' + (pk === c) + '" title="' + IMN[c][lg] + '"><span class="im">' + imgThumb(p.k, c) + '</span><span class="n">' + IMN[c][lg] + '</span></button>'; });
    h += '<button type="button" class="all">' + ['Toutes les images', 'All images', 'Tutte le immagini', '全部图像'][lg] + '</button>';
    row.innerHTML = h;
  }
  /* la planche : les 148 lieux et leurs images, pour valider d'un clic */
  var imsEl = null;
  function imgPlanche(open) {
    if (!open) { if (imsEl) imsEl.classList.remove('open'); document.documentElement.style.overflow = ''; return; }
    if (!DSN) { dsnLoad(); setTimeout(function () { imgPlanche(true); }, 400); return; }
    if (!imsEl) {
      imsEl = el('div', 'mp-ims'); imsEl.setAttribute('role', 'dialog'); imsEl.setAttribute('aria-label', 'Les images des lieux');
      var ord = chrono(), h = '<div class="hd"><h3>Les images des lieux</h3><p>L’image retenue de chaque lieu est marquée : le dessin, ou la carte gravée pour les huit lieux laissés tels quels. Pour lui préférer une autre image, cliquez-la ; un second clic revient à l’image retenue. « Copier mes choix » emporte la liste.</p><span class="n"></span><button type="button" class="x">Fermer</button></div><ol>';
      ord.forEach(function (i) { var Q = window.PL[i], k = Q.k; h += '<li data-k="' + k + '"><div class="pn"><b></b><span></span><em></em></div><div class="cs">'; imgCands(k).forEach(function (c) { h += '<button type="button" class="cd" data-c="' + c + '"><span class="im">' + imgThumb(k, c, 1) + '</span><span class="lb">' + IMN[c][0] + '</span></button>'; }); h += '</div></li>'; });
      imsEl.innerHTML = h + '</ol>';
      each(imsEl.querySelectorAll('li'), function (li) { var k = li.dataset.k, i = -1; window.PL.forEach(function (Q, j) { if (Q.k === k) i = j; }); var Q = window.PL[i]; li.querySelector('b').textContent = Q.n; li.querySelector('span').textContent = dateOf(i); li.querySelector('em').textContent = Q.c || ''; });
      imsEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.classList.contains('x')) { imgPlanche(false); return; } var li = b.closest('li'); if (li && b.dataset.c) imgSet(li.dataset.k, b.dataset.c); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && imsEl && imsEl.classList.contains('open')) imgPlanche(false); });
      document.body.appendChild(imsEl);
    }
    imgPlancheMark(); void imsEl.offsetWidth; imsEl.classList.add('open'); document.documentElement.style.overflow = 'hidden';
  }
  function imgPlancheMark() {
    if (!imsEl) return; var A = imgAll(), n = 0;
    each(imsEl.querySelectorAll('li'), function (li) { var k = li.dataset.k, v = A[k] && A[k] !== 'r' ? A[k] : imgDef(k); if (v !== imgDef(k)) n++; each(li.querySelectorAll('.cd'), function (b) { b.setAttribute('aria-pressed', v === b.dataset.c ? 'true' : 'false'); }); });
    imsEl.querySelector('.n').textContent = n ? n + (n > 1 ? ' images changées' : ' image changée') : 'Les images retenues partout';
  }
  /* la vignette du lieu sous le texte, quand le relief ou la carte gravée sont validés */
  function vgShow(fg, k, c) {
    var v = fg.querySelector('.vg'); if (v && v.dataset.k === k + c) return; if (v) v.parentNode.removeChild(v);
    v = el('span', 'vg ' + c + (c === 'o' && OCAD[k] ? ' cad' : '')); v.dataset.k = k + c; v.innerHTML = '<span class="in"><img alt="" decoding="async" src="' + (c === 'o' ? objSrc(k) : czSrc(k, c === 'r' ? '-v' : '-c')) + '"></span>'; fg.appendChild(v);
    fg.classList.add('mp-vgon');
  }
  function vgHide(fg) { var v = fg && fg.querySelector('.vg'); if (v) v.parentNode.removeChild(v); if (fg) fg.classList.remove('mp-vgon'); }

  /* — ce que fait la série 8 à chaque passage — */
  function stage8() {
    title8(); var r = atR(); if (!r) return;
    var st = r.getElementById('mp-s8'); if (!st) { st = document.createElement('style'); st.id = 'mp-s8'; st.textContent = S8CSS; r.appendChild(st); }
    czPaint(r); imgRow(r);
  }

  /* les mers, les océans, les montagnes et les déserts nommés sur la vue de près : [genre, lat, lon, fr, en, it, zh] */
  var GZ = [
    ['s', 50.2, -1.2, 'Manche', 'English Channel', 'Manica', '英吉利海峡'], ['s', 56, 3.5, 'mer du Nord', 'North Sea', 'Mare del Nord', '北海'], ['s', 57.5, 19, 'mer Baltique', 'Baltic Sea', 'Mar Baltico', '波罗的海'],
    ['s', 53.8, -5.1, 'mer d’Irlande', 'Irish Sea', 'Mare d’Irlanda', '爱尔兰海'], ['s', 45.6, -4.6, 'golfe de Gascogne', 'Bay of Biscay', 'Golfo di Biscaglia', '比斯开湾'], ['s', 66, 3, 'mer de Norvège', 'Norwegian Sea', 'Mare di Norvegia', '挪威海'],
    ['s', 43.6, 8.8, 'mer Ligure', 'Ligurian Sea', 'Mar Ligure', '利古里亚海'], ['s', 40, 12.6, 'mer Tyrrhénienne', 'Tyrrhenian Sea', 'Mar Tirreno', '第勒尼安海'], ['s', 43, 15.4, 'mer Adriatique', 'Adriatic Sea', 'Mare Adriatico', '亚得里亚海'],
    ['s', 38, 19, 'mer Ionienne', 'Ionian Sea', 'Mar Ionio', '伊奥尼亚海'], ['s', 38.6, 25.2, 'mer Égée', 'Aegean Sea', 'Mar Egeo', '爱琴海'], ['s', 43.3, 34.5, 'mer Noire', 'Black Sea', 'Mar Nero', '黑海'],
    ['s', 34, 18, 'Méditerranée', 'Mediterranean Sea', 'Mar Mediterraneo', '地中海'], ['s', 38, 5, 'Méditerranée', 'Mediterranean Sea', 'Mar Mediterraneo', '地中海'], ['s', 33.6, 28, 'Méditerranée', 'Mediterranean Sea', 'Mar Mediterraneo', '地中海'],
    ['s', 42, 50.6, 'mer Caspienne', 'Caspian Sea', 'Mar Caspio', '里海'], ['s', 20.5, 38.5, 'mer Rouge', 'Red Sea', 'Mar Rosso', '红海'], ['s', 12.6, 47.5, 'golfe d’Aden', 'Gulf of Aden', 'Golfo di Aden', '亚丁湾'],
    ['s', 26.8, 51.6, 'golfe Persique', 'Persian Gulf', 'Golfo Persico', '波斯湾'], ['s', 15, 63.5, 'mer d’Arabie', 'Arabian Sea', 'Mar Arabico', '阿拉伯海'], ['s', 15, 88.5, 'golfe du Bengale', 'Bay of Bengal', 'Golfo del Bengala', '孟加拉湾'],
    ['s', 12, 96.8, 'mer d’Andaman', 'Andaman Sea', 'Mare delle Andamane', '安达曼海'], ['s', 10, 101.6, 'golfe de Thaïlande', 'Gulf of Thailand', 'Golfo di Thailandia', '泰国湾'], ['s', 13, 114, 'mer de Chine méridionale', 'South China Sea', 'Mar Cinese Meridionale', '南海'],
    ['s', 29, 125, 'mer de Chine orientale', 'East China Sea', 'Mar Cinese Orientale', '东海'], ['s', 35.5, 123.5, 'mer Jaune', 'Yellow Sea', 'Mar Giallo', '黄海'], ['s', 40, 135, 'mer du Japon', 'Sea of Japan', 'Mar del Giappone', '日本海'],
    ['s', -5.4, 111, 'mer de Java', 'Java Sea', 'Mare di Giava', '爪哇海'], ['s', -16, 153, 'mer de Corail', 'Coral Sea', 'Mar dei Coralli', '珊瑚海'], ['s', -39, 161, 'mer de Tasman', 'Tasman Sea', 'Mar di Tasman', '塔斯曼海'],
    ['s', -18, 41.2, 'canal du Mozambique', 'Mozambique Channel', 'Canale di Mozambico', '莫桑比克海峡'], ['s', 1.5, 3.5, 'golfe de Guinée', 'Gulf of Guinea', 'Golfo di Guinea', '几内亚湾'],
    ['s', 15, -75, 'mer des Caraïbes', 'Caribbean Sea', 'Mar dei Caraibi', '加勒比海'], ['s', 25, -90, 'golfe du Mexique', 'Gulf of Mexico', 'Golfo del Messico', '墨西哥湾'], ['s', 59, -85.5, 'baie d’Hudson', 'Hudson Bay', 'Baia di Hudson', '哈德逊湾'],
    ['o', 45, -32, 'océan Atlantique', 'Atlantic Ocean', 'Oceano Atlantico', '大西洋'], ['o', 26, -48, 'océan Atlantique', 'Atlantic Ocean', 'Oceano Atlantico', '大西洋'], ['o', 36, -62, 'océan Atlantique', 'Atlantic Ocean', 'Oceano Atlantico', '大西洋'],
    ['o', 2, -22, 'océan Atlantique', 'Atlantic Ocean', 'Oceano Atlantico', '大西洋'], ['o', -24, -18, 'océan Atlantique', 'Atlantic Ocean', 'Oceano Atlantico', '大西洋'], ['o', -34, 8, 'océan Atlantique', 'Atlantic Ocean', 'Oceano Atlantico', '大西洋'],
    ['o', -10, 62, 'océan Indien', 'Indian Ocean', 'Oceano Indiano', '印度洋'], ['o', -22, 76, 'océan Indien', 'Indian Ocean', 'Oceano Indiano', '印度洋'], ['o', -32, 46, 'océan Indien', 'Indian Ocean', 'Oceano Indiano', '印度洋'], ['o', -14, 104, 'océan Indien', 'Indian Ocean', 'Oceano Indiano', '印度洋'],
    ['o', 32, 150, 'océan Pacifique', 'Pacific Ocean', 'Oceano Pacifico', '太平洋'], ['o', 30, -128, 'océan Pacifique', 'Pacific Ocean', 'Oceano Pacifico', '太平洋'], ['o', 8, -96, 'océan Pacifique', 'Pacific Ocean', 'Oceano Pacifico', '太平洋'],
    ['o', -18, -84, 'océan Pacifique', 'Pacific Ocean', 'Oceano Pacifico', '太平洋'], ['o', -36, -80, 'océan Pacifique', 'Pacific Ocean', 'Oceano Pacifico', '太平洋'], ['o', 22, -160, 'océan Pacifique', 'Pacific Ocean', 'Oceano Pacifico', '太平洋'],
    ['m', 46.4, 9.6, 'Alpes', 'Alps', 'Alpi', '阿尔卑斯山'], ['m', 42.75, .8, 'Pyrénées', 'Pyrenees', 'Pirenei', '比利牛斯山'], ['m', 45.3, 2.9, 'Massif central', 'Massif Central', 'Massiccio Centrale', '中央高原'],
    ['m', 42.9, 13.1, 'Apennins', 'Apennines', 'Appennini', '亚平宁山'], ['m', 47.6, 24.6, 'Carpates', 'Carpathians', 'Carpazi', '喀尔巴阡山'], ['m', 42.6, 25.2, 'Balkans', 'Balkans', 'Balcani', '巴尔干山'],
    ['m', 31.4, -6.2, 'Atlas', 'Atlas', 'Atlante', '阿特拉斯山'], ['m', 42.9, 44, 'Caucase', 'Caucasus', 'Caucaso', '高加索山'], ['m', 38.6, 32.5, 'Anatolie', 'Anatolia', 'Anatolia', '安纳托利亚'],
    ['m', 37.2, 34.2, 'Taurus', 'Taurus', 'Tauro', '托罗斯山'], ['m', 32.6, 49.6, 'Zagros', 'Zagros', 'Zagros', '扎格罗斯山'], ['m', 29.2, 33.9, 'Sinaï', 'Sinai', 'Sinai', '西奈'],
    ['m', 58.5, 59.5, 'Oural', 'Urals', 'Urali', '乌拉尔山'], ['m', 35.6, 70.6, 'Hindou Kouch', 'Hindu Kush', 'Hindu Kush', '兴都库什山'], ['m', 38.6, 73.2, 'Pamir', 'Pamirs', 'Pamir', '帕米尔高原'],
    ['m', 42.2, 80.5, 'Tian Shan', 'Tian Shan', 'Tian Shan', '天山'], ['m', 35.8, 76.4, 'Karakoram', 'Karakoram', 'Karakorum', '喀喇昆仑山'], ['m', 28.6, 84.6, 'Himalaya', 'Himalaya', 'Himalaya', '喜马拉雅山'],
    ['m', 33.2, 88.5, 'plateau du Tibet', 'Tibetan Plateau', 'Altopiano del Tibet', '青藏高原'], ['m', 36, 84, 'Kunlun', 'Kunlun', 'Kunlun', '昆仑山'], ['m', 48.6, 89, 'Altaï', 'Altai', 'Altaj', '阿尔泰山'],
    ['m', 13.6, 75.1, 'Ghâts occidentaux', 'Western Ghats', 'Ghati occidentali', '西高止山'], ['m', 17.5, 77.8, 'Dekkan', 'Deccan', 'Deccan', '德干高原'], ['m', 9.2, 39.2, 'hauts plateaux d’Éthiopie', 'Ethiopian Highlands', 'Altopiano etiopico', '埃塞俄比亚高原'],
    ['m', -29.5, 29.4, 'Drakensberg', 'Drakensberg', 'Drakensberg', '德拉肯斯堡山'], ['m', -24, 147.5, 'Cordillère australienne', 'Great Dividing Range', 'Grande Catena Divisoria', '大分水岭'],
    ['m', -14.5, -71.5, 'Andes', 'Andes', 'Ande', '安第斯山'], ['m', -30, -69.8, 'Andes', 'Andes', 'Ande', '安第斯山'], ['m', 4.5, -75.2, 'Andes', 'Andes', 'Ande', '安第斯山'],
    ['m', 42.5, -108.5, 'Rocheuses', 'Rocky Mountains', 'Montagne Rocciose', '落基山'], ['m', 38.2, -80.4, 'Appalaches', 'Appalachians', 'Appalachi', '阿巴拉契亚山'], ['m', 24.5, -104.8, 'Sierra Madre', 'Sierra Madre', 'Sierra Madre', '马德雷山'],
    ['d', 24, 9.5, 'Sahara', 'Sahara', 'Sahara', '撒哈拉沙漠'], ['d', 22.5, 46.5, 'désert d’Arabie', 'Arabian Desert', 'Deserto arabico', '阿拉伯沙漠'], ['d', 27, 71, 'Thar', 'Thar', 'Thar', '塔尔沙漠'],
    ['d', 38.8, 83.2, 'Taklamakan', 'Taklamakan', 'Taklamakan', '塔克拉玛干沙漠'], ['d', 43.2, 105, 'Gobi', 'Gobi', 'Gobi', '戈壁'], ['d', 42.5, 64.5, 'Kyzyl Koum', 'Kyzylkum', 'Kyzyl Kum', '克孜勒库姆沙漠'],
    ['d', -23.2, 22.5, 'Kalahari', 'Kalahari', 'Kalahari', '卡拉哈里沙漠'], ['d', -24.6, 15.2, 'Namib', 'Namib', 'Namib', '纳米布沙漠'], ['d', -24, -69.4, 'Atacama', 'Atacama', 'Atacama', '阿塔卡马沙漠']];

  var S8CSS =
    '#gl,#ciel,#nuit,#fg,#pins,.tools{transition:opacity .8s ease}' +
    '#atlas[data-cz] #ciel,#atlas[data-cz] #nuit,#atlas[data-cz] #pins,#atlas[data-cz] .tools,#atlas[data-cz] #mp-fan{opacity:0!important;pointer-events:none!important;transition:opacity .35s ease!important}' +
    '#atlas[data-cz="1"] #gl,#atlas[data-cz="1"] #fg{opacity:0!important;pointer-events:none!important}' +
    '#mp-cz{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:5;overflow:visible}#mp-cz.on{pointer-events:auto;cursor:default}' +
    '#mp-cz .rl{position:absolute;left:0;top:0;opacity:0;transform-origin:50% 50%;will-change:transform,opacity;-webkit-mask-image:radial-gradient(closest-side,#000 52%,rgba(0,0,0,.55) 76%,transparent 100%);mask-image:radial-gradient(closest-side,#000 52%,rgba(0,0,0,.55) 76%,transparent 100%)}' +
    '#mp-cz .rl img,#mp-cz .rl canvas{position:absolute;left:0;top:0;width:100%;height:100%;mix-blend-mode:multiply;opacity:0;transition:opacity .9s ease}#mp-cz .rl img.up{opacity:1}' +
    '#mp-cz .rl canvas{mix-blend-mode:normal}#mp-cz.nt .rl img.up{opacity:0}#mp-cz.nt .rl canvas{opacity:1}' +
    '#mp-cz.nt:not(.mv) .rl{-webkit-mask-image:radial-gradient(closest-side,#000 38%,rgba(0,0,0,.5) 66%,transparent 92%);mask-image:radial-gradient(closest-side,#000 38%,rgba(0,0,0,.5) 66%,transparent 92%)}' +
    '#mp-cz .rl .tm,#mp-cz .rl .te{position:absolute;inset:0;mix-blend-mode:multiply;opacity:0;pointer-events:none}' +
    '#mp-cz.lt .rl .tm{background:linear-gradient(262deg,rgba(240,166,104,.3) 0%,rgba(240,166,104,.07) 46%,rgba(96,110,170,.13) 100%);animation:czl1 18s ease-in-out infinite}' +
    '#mp-cz.lt .rl .te{background:linear-gradient(98deg,rgba(226,118,76,.32) 0%,rgba(226,118,76,.09) 46%,rgba(70,66,128,.2) 100%);animation:czl3 18s ease-in-out infinite}' +
    '@keyframes czl1{0%,22%{opacity:1}36%,88%{opacity:0}100%{opacity:1}}@keyframes czl2{0%,22%{opacity:0}36%,56%{opacity:1}70%,100%{opacity:0}}@keyframes czl3{0%,56%{opacity:0}70%,88%{opacity:1}100%{opacity:0}}' +
    '#mp-cz .sk{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 1.2s ease .5s}#mp-cz.on.nt .sk{opacity:1}' +
    '#mp-cz .sk i{position:absolute;width:2px;height:2px;border-radius:50%;background:#F6EAC8;animation:czs var(--t,4s) ease-in-out var(--l,0s) infinite}@keyframes czs{0%,100%{opacity:.2}50%{opacity:1}}' +
    '#mp-cz .lb{position:absolute;inset:0;opacity:0;transition:opacity .8s ease}#mp-cz.on .lb{opacity:1;transition-delay:.7s}' +
    '#mp-cz .pn{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F8E7B0,#C9A24E 55%,#8A6424);box-shadow:0 0 0 1px rgba(246,243,236,.92)}' +
    '#mp-cz .pn::after{content:"";position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px;border-radius:50%;box-shadow:inset 0 0 0 .8px rgba(168,132,63,.85);animation:czp 3.4s ease-out infinite}@keyframes czp{0%{transform:scale(.35);opacity:1}100%{transform:scale(1.25);opacity:0}}' +
    '#mp-cz .nm{position:absolute;transform:translateY(-52%);white-space:nowrap;font:italic 400 24px/1 "EB Garamond","Noto Serif SC",serif;color:#26221E;text-shadow:0 0 6px #F4EFE6,0 0 6px #F4EFE6,0 0 12px #F4EFE6;pointer-events:none}' +
    '#mp-cz .nb{position:absolute;display:flex;align-items:center;gap:7px;transform:translate(-3px,-50%);white-space:nowrap;cursor:pointer;appearance:none;background:none;border:0;padding:4px 2px;font:italic 400 14.5px/1 "EB Garamond","Noto Serif SC",serif;color:#4E463D;text-shadow:0 0 5px #F4EFE6,0 0 5px #F4EFE6,0 0 9px #F4EFE6;transition:color .2s}' +
    '#mp-cz .nb i{width:6px;height:6px;border-radius:50%;background:#B8923F;flex:none;box-shadow:0 0 0 1px rgba(246,243,236,.9)}#mp-cz .nb:hover{color:#A12C1C}' +
    '#mp-cz .vl{position:absolute;transform:translate(-3px,-50%);white-space:nowrap;pointer-events:none;font:500 8.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:rgba(70,66,62,.62);display:flex;align-items:center;gap:5px}#mp-cz .vl i{width:3px;height:3px;border-radius:50%;background:rgba(70,66,62,.55)}#mp-cz.nt .vl,#mp-cz.dk .vl{color:rgba(222,216,204,.7)}#mp-cz.nt .vl i,#mp-cz.dk .vl i{background:rgba(222,216,204,.6)}' +
    '#mp-cz .gz{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none}' +
    '#mp-cz .gz.s{font:italic 400 15px/1 "EB Garamond","Noto Serif SC",serif;color:#6E655C}#mp-cz .gz.o{font:italic 400 18px/1 "EB Garamond","Noto Serif SC",serif;letter-spacing:.14em;color:#7A7066}' +
    '#mp-cz .gz.m,#mp-cz .gz.d{font:500 9.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.38em;text-transform:uppercase;color:rgba(38,34,30,.6)}' +
    '#atlas[data-cz="1"] .hlw{z-index:6}#atlas[data-cz="1"]:not(.mp-czn) .hlw .hl{text-shadow:0 0 6px #F4EFE6,0 0 6px #F4EFE6,0 0 12px #F4EFE6}' +    /* la ligne du ciel reste lisible sur le relief */
    '#mp-cz .sc{position:absolute;display:flex;align-items:center;gap:8px;font:400 10.5px/1 Outfit,sans-serif;letter-spacing:.08em;color:#62584E;pointer-events:none}#mp-cz .sc i{display:block;height:5px;border:1px solid #62584E;border-top:0}' +
    '#mp-cz.nt .nm{color:#F3EEE4;text-shadow:0 0 6px rgba(36,26,16,.8),0 0 12px rgba(36,26,16,.5)}#mp-cz.nt .nb{color:#EDE6D8;text-shadow:0 0 3px rgba(36,26,16,.75)}#mp-cz.nt .nb:hover{color:#F2D79A}' +
    '#mp-cz.nt.mv .gz,#mp-cz.nt.mv .vl,#mp-cz.nt.mv .sc{text-shadow:0 0 3px rgba(36,26,16,.7),0 0 1px rgba(36,26,16,.6)}' +
    '#mp-cz.nt .gz.s,#mp-cz.nt .gz.o{color:rgba(220,213,199,.8)}#mp-cz.nt .gz.m,#mp-cz.nt .gz.d{color:rgba(220,213,199,.62)}#mp-cz.nt .sc{color:#CFC8BA}#mp-cz.nt .sc i{border-color:#CFC8BA}' +
    '#mp-czb{position:absolute;right:0;bottom:50px;z-index:6;display:flex;align-items:center;gap:9px;height:38px;padding:0 18px 0 14px;border-radius:19px;border:1px solid rgba(38,34,30,.18);background:rgba(246,243,236,.66);-webkit-backdrop-filter:blur(14px) saturate(1.3);backdrop-filter:blur(14px) saturate(1.3);box-shadow:0 6px 18px rgba(38,34,30,.1),inset 0 1px 0 rgba(255,255,255,.65);font:500 10px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#26221E;cursor:pointer;opacity:0;visibility:hidden;transition:opacity .4s ease,visibility 0s linear .4s,background .3s}' +
    '#mp-czb.v{opacity:1;visibility:visible;transition:opacity .4s ease,background .3s}#mp-czb:hover{background:rgba(246,243,236,.94)}#mp-czb .i{display:flex}' +
    '#mp-czm{position:absolute;left:6px;bottom:72px;z-index:6;width:168px;height:168px;padding:0;border:0;border-radius:50%;background:#F4EFE6 no-repeat 50% 50%/var(--bs,465px) auto;background-blend-mode:multiply;box-shadow:0 0 0 1px rgba(168,132,63,.85),0 0 0 5px rgba(246,243,236,.92),0 0 0 5.8px rgba(168,132,63,.42);cursor:pointer;opacity:0;visibility:hidden;transition:opacity .6s ease,visibility 0s linear .6s,transform .5s cubic-bezier(.2,.7,.2,1)}' +
    '#mp-czm.v{opacity:1;visibility:visible;transition:opacity .6s ease,transform .5s cubic-bezier(.2,.7,.2,1)}#mp-czm:hover{transform:scale(1.035)}' +
    '#mp-czm .d{position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F8E7B0,#C9A24E 55%,#8A6424);box-shadow:0 0 0 1px rgba(246,243,236,.9)}' +
    '#mp-czm span{position:absolute;left:50%;top:100%;margin-top:15px;transform:translateX(-50%);white-space:nowrap;font:500 9.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#6E655C}' +
    '#mp-czc{position:absolute;right:8px;top:64px;z-index:6;width:90px;height:56px;pointer-events:none;opacity:0;transition:opacity .6s ease}#mp-czc.v{opacity:1}' +
    '#mp-czc svg{position:absolute;left:0;top:0;stroke:#62584E;stroke-width:1}#mp-czc i{position:absolute;left:0;top:0;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#B8923F;box-shadow:0 0 0 4px rgba(184,146,63,.22);offset-path:path("M 4 30 Q 45 -18 86 30");animation:czsun 18s ease-in-out infinite}' +
    '@keyframes czsun{0%,10%{offset-distance:6%}46%{offset-distance:50%}88%,100%{offset-distance:94%}}' +
    '#mp-czc span{position:absolute;left:0;right:0;top:38px;text-align:center;font:400 10.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.1em;color:#62584E;opacity:0}#mp-czc .h1{animation:czl1 18s ease-in-out infinite}#mp-czc .h2{animation:czl2 18s ease-in-out infinite}#mp-czc .h3{animation:czl3 18s ease-in-out infinite}' +
    '#atlas.mp-t168 #nc .nk{display:none}' +
    '#mp-ai .vg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;animation:mpdf .7s ease both}#mp-ai .vg .in{position:relative;display:block;height:100%;aspect-ratio:800/380;max-width:100%}#mp-ai .vg img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 50%}' +
    '#mp-ai .vg.r img{mix-blend-mode:multiply;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 50%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 50%,transparent 100%)}' +
    '#mp-ai .vg.c .in::after{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;box-shadow:inset 0 0 0 1px #8A682C,0 0 0 2.5px rgba(244,239,230,.92);background:radial-gradient(circle,#8A682C 0 1.5px,transparent 2px)}' +
    '#mp-ai .vg.c img{-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 58%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 58%,transparent 100%)}' +
    '#mp-ai .vg.o .in{aspect-ratio:auto;width:100%}#mp-ai .vg.o img{object-position:0 50%;filter:drop-shadow(0 8px 10px rgba(38,34,30,.2))}' +
    '#mp-ai .vg.o.cad img{inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);filter:none}' +
    '#mp-ich{display:flex;align-items:flex-end;flex-wrap:wrap;gap:12px 16px;margin:14px 0 0;max-width:420px}' +
    '#mp-ich .t{flex:0 0 100%;font:500 9px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#9A8F82}' +
    '#mp-ich button{appearance:none;background:none;border:0;padding:0;cursor:pointer;display:flex;flex-direction:column;gap:7px;align-items:flex-start;font:500 8.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#7A7066}' +
    '#mp-ich button .im{position:relative;display:block;width:76px;height:36px;overflow:hidden;opacity:.82;transition:opacity .2s}#mp-ich button:hover .im{opacity:1}' +
    '#mp-ich button .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}#mp-ich button .im img.mul{mix-blend-mode:multiply}#mp-ich button .im img:is(.mul,.cg){object-fit:cover;-webkit-mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 50%,transparent 100%);mask-image:radial-gradient(ellipse 50% 50% at 50% 50%,#000 50%,transparent 100%)}' +
    '#mp-ich button .im svg{position:absolute;inset:0;width:100%;height:100%}#mp-ich button .im svg path{fill:none;stroke:#A8843F;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}#mp-ich button .im svg path.s{stroke:#8F98A4}#mp-ich button .im svg circle.f{fill:#A8843F}' +
    '#mp-ich button .n{padding-top:6px;border-top:1px solid rgba(38,34,30,.16);width:76px}#mp-ich button[aria-pressed="true"] .n{color:#86652A;border-top-color:#A8843F}#mp-ich button[aria-pressed="true"] .im{opacity:1;box-shadow:0 0 0 1px rgba(168,132,63,.6)}' +
    '#mp-ich button.all{align-self:flex-end;padding:0 0 1px;font:italic 400 14px/1.2 "EB Garamond","Noto Serif SC",serif;letter-spacing:0;text-transform:none;color:#6E655C;border-bottom:1px solid rgba(38,34,30,.3)}#mp-ich button.all:hover{color:#26221E}' +
    '@media (max-width:860px){#nc #mp-ai.mp-vgon{height:auto;aspect-ratio:800/380}}' +
    '@media (max-width:700px){#mp-czm{width:118px;height:118px;bottom:62px}#mp-czb{bottom:46px;height:34px;padding:0 14px 0 11px}#mp-cz .nm{font-size:20px}#mp-ich button .im{width:64px;height:30px}#mp-ich button .n{width:64px}}' +
    '@media (prefers-reduced-motion:reduce){#mp-cz .pn::after,#mp-cz .sk i,#mp-czc i,#mp-cz.lt .rl .tm,#mp-cz.lt .rl .te{animation:none}}';

  /* =====================================================================
     SÉRIE 9 : la place de l'atlas (181 à 183), Opinion (185 à 193) et la Sélection (194 à 201).
     Opinion et la Sélection se recomposent à part, à partir des essais de la une (titre, phrase, œuvre, rubrique)
     et du chapô lu dans le texte de la revue. Les blocs d'origine restent en place, masqués tant qu'une présentation est cochée.
     ===================================================================== */
  var AT9 = [181, 182, 183], OP9 = [185, 186, 187, 188, 189, 190, 191, 192, 193], SE9 = [194, 195, 196, 197, 198, 199, 200, 201];
  function pick9(a) { for (var i = 0; i < a.length; i++) if (isOn(a[i])) return a[i]; return 0; }
  var Q9 = { fr: ['«\u202F', '\u202F»'], en: ['\u201C', '\u201D'], it: ['«', '»'], zh: ['\u201C', '\u201D'] };
  var RD9 = { fr: 'Lire l’essai', en: 'Read the essay', it: 'Leggi il saggio', zh: '阅读全文' };
  function typo9(t) {
    if (!t) return '';
    t = t.replace(/\*/g, '').replace(/'/g, '’');
    if (L4() === 'fr') t = t.replace(/« /g, '«\u202F').replace(/ »/g, '\u202F»').replace(/ ([?!;:])/g, '\u202F$1');
    return t;
  }
  function first9(t) { var m = (t || '').match(/^[\s\S]+?[.!?。！？](?=\s|$)/); return m ? m[0] : (t || ''); }
  /* le chapô de chaque essai, lu dans perspectives-<langue>.txt */
  var SF9 = {}, SF9L = '', SF9P = '';
  function sf9() {
    var l = L4(); if (SF9L === l || SF9P === l) return; SF9P = l;
    fetch('perspectives-' + l + '.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var o = {};
      t.split(/^=== /m).slice(1).forEach(function (b) {
        var ls = b.split('\n'), m = {};
        for (var i = 1; i < ls.length && ls[i].trim(); i++) { var k = ls[i].indexOf(':'); if (k > 0) m[ls[i].slice(0, k).trim()] = ls[i].slice(k + 1).trim(); }
        o[ls[0].trim()] = typo9(m.standfirst || '');
      });
      if (SF9P !== l) return; SF9 = o; SF9L = l; SF9P = ''; stage9();
    }).catch(function () { if (SF9P === l) { SF9P = ''; SF9L = l; } });
  }
  function wk9(slug) { var w = work(slug); return w ? (w.a ? w.a + ', ' : '') + w.t : ''; }
  function im9(e, cls) { var s = el('span', cls); s.appendChild(pic(e)); return s; }
  function sf9of(e) { return (SF9L === L4() && SF9[e.slug]) || e.sf; }

  /* une entrée d'Opinion : toutes les pièces y sont, chaque présentation montre celles qu'il lui faut */
  function opItem9(e, i) {
    var a = lk(e, 'o9-it'), q = Q9[L4()] || Q9.en; a.style.setProperty('--i', i); a.dataset.i = i;
    a.appendChild(im9(e, 'o9-im'));
    var tx = el('span', 'o9-tx');
    tx.appendChild(el('span', 'o9-k', e.rbName));
    tx.appendChild(el('span', 'o9-t', e.title));
    tx.appendChild(el('span', 'o9-q', q[0] + e.sf.replace(/\.$/, '') + q[1]));
    tx.appendChild(el('span', 'o9-d', e.sf));
    tx.appendChild(el('span', 'o9-s', sf9of(e)));
    tx.appendChild(el('span', 'o9-f', first9(sf9of(e))));
    tx.appendChild(el('span', 'o9-c', wk9(e.slug)));
    var r = el('span', 'o9-r', RD9[L4()] || RD9.en); r.appendChild(el('i', '', '→')); tx.appendChild(r);
    a.appendChild(tx); return a;
  }
  /* une entrée de la Sélection */
  function seItem9(e, i, fl, imLast) {
    var a = lk(e, 's9-it'); a.style.setProperty('--i', i); a.dataset.i = i; if (fl) a.dataset.mpFl = '1';
    var im = im9(e, 's9-im'); if (!imLast) a.appendChild(im);
    var tx = el('span', 's9-tx');
    tx.appendChild(el('span', 's9-t', e.title));
    tx.appendChild(el('span', 's9-ld'));
    tx.appendChild(el('span', 's9-k', e.rbName));
    tx.appendChild(el('span', 's9-d', e.sf));
    tx.appendChild(el('span', 's9-f', first9(sf9of(e))));
    a.appendChild(tx); if (imLast) a.appendChild(im); return a;
  }
  /* la scène des index : les œuvres superposées, la phrase et le cartel de l'essai survolé */
  function stageIdx9(es, p) {
    var st = el('div', p + '-st'), fm = el('span', p + '-fm');
    es.forEach(function (e, i) { var f = im9(e, p + '-sl'); f.dataset.i = i; fm.appendChild(f); });
    st.appendChild(fm); st.appendChild(el('span', p + '-ss')); st.appendChild(el('span', p + '-sc'));
    return st;
  }
  function act9(s, i) {
    if (!s || s.dataset.on === String(i)) return; s.dataset.on = i;
    var p = s.classList.contains('mp9o') ? 'o9' : 's9', e = (s.__es || [])[i];
    each(s.querySelectorAll('.' + p + '-it,.' + p + '-sl,.' + p + '-tb button'), function (x) { x.classList.toggle('on', +x.dataset.i === i); });
    var ss = s.querySelector('.' + p + '-ss'), sc = s.querySelector('.' + p + '-sc');
    if (e && ss) ss.textContent = p === 'o9' ? sf9of(e) : e.sf;
    if (e && sc) sc.textContent = wk9(e.slug);
  }
  function wire9(s, p) {
    var hov = function (ev) { var it = ev.target.closest ? ev.target.closest('.' + p + '-it') : null; if (it && s.contains(it) && !s.classList.contains('v187')) act9(s, +it.dataset.i); };
    s.addEventListener('mouseover', hov); s.addEventListener('focusin', hov);
    s.addEventListener('click', function (ev) { var b = ev.target.closest ? ev.target.closest('.' + p + '-tb button') : null; if (b && s.contains(b)) { ev.preventDefault(); act9(s, +b.dataset.i); } });
  }
  /* apparition douce des entrées à leur arrivée dans la fenêtre */
  var io9 = window.IntersectionObserver ? new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io9.unobserve(x.target); } }); }, { threshold: .12 }) : null;
  function rev9(s, sel) { each(s.querySelectorAll(sel), function (x) { if (io9 && !RM) io9.observe(x); else x.classList.add('in'); }); }
  /* les étoiles de la bande de nuit : fines, rares, qu'on devine */
  var ST9 = '';
  function stars9() {
    if (ST9) return ST9; var w = 640, h = 420, s = '', seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < 150; i++) { var r = rnd(), o = .18 + rnd() * .55, c = rnd() < .7 ? '#F3E9D2' : '#CFD8E6'; s += '<circle cx="' + (rnd() * w).toFixed(1) + '" cy="' + (rnd() * h).toFixed(1) + '" r="' + (r < .85 ? .35 + r * .35 : .9 + r * .5).toFixed(2) + '" fill="' + c + '" fill-opacity="' + o.toFixed(2) + '"/>'; }
    ST9 = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' + s + '</svg>') + '")';
    return ST9;
  }

  var op9El = null, se9El = null;
  function drop9(x) { if (x && x.parentNode) x.parentNode.removeChild(x); return null; }
  function op9() {
    var v = isArt() ? 0 : pick9(OP9), ob = host.querySelector('.pv-ob'), gr = host.querySelector('.pv-ct > .pv-gr'), d = v && ob && gr ? data() : null;
    var ss = d ? [].map.call(ob.querySelectorAll('a.pv-os[data-slug]'), function (a) { return a.dataset.slug; }).filter(function (x) { return d.by[x]; }) : [];
    root.classList.toggle('m9o', !!ss.length);
    if (!ss.length) { op9El = drop9(op9El); return; }
    var sig = v + '|' + L() + '|' + ss.join(',') + '|' + SF9L;
    if (op9El && op9El.dataset.sig === sig && op9El.isConnected && op9El.nextElementSibling === gr) return;
    op9El = drop9(op9El);
    var lab = txt(ob.querySelector('.pv-ol')) || 'Opinion', n = txt(ob.querySelector('.pv-sn')), es = ss.map(function (x) { return d.by[x]; });
    var s = el('section', 'mp9o v' + v); s.dataset.sig = sig; s.setAttribute('aria-label', lab); s.__es = es;
    var h = el('header', 'o9-h'); h.appendChild(el('span', 'o9-l', lab)); if (n) h.appendChild(el('span', 'o9-n', n)); s.appendChild(h);
    var w = el('div', 'o9-w'), is = el('div', 'o9-is');
    es.forEach(function (e, i) { is.appendChild(opItem9(e, i)); });
    w.appendChild(is);
    if (v === 186) w.appendChild(stageIdx9(es, 'o9'));
    if (v === 187) { var tb = el('div', 'o9-tb'); es.forEach(function (e, i) { var b = el('button'); b.type = 'button'; b.dataset.i = i; b.appendChild(el('span', 'k', e.rbName)); b.appendChild(el('span', 't', e.title)); tb.appendChild(b); }); w.appendChild(tb); }
    s.appendChild(w);
    if (v === 188) s.style.setProperty('--mp9-st', stars9());
    gr.parentNode.insertBefore(s, gr); op9El = s;
    s.dataset.on = ''; act9(s, 0); wire9(s, 'o9'); rev9(s, '.o9-it'); motion9();
  }
  function se9() {
    var v = isArt() ? 0 : pick9(SE9), ix = host.querySelector('.pv-ix'), gr = host.querySelector('.pv-ct > .pv-gr'), d = v && ix && gr ? data() : null;
    var ss = d ? [].map.call(ix.querySelectorAll(':scope > a.pv-it[data-slug]'), function (a) { return a.dataset.slug; }).filter(function (x) { return d.by[x]; }) : [];
    root.classList.toggle('m9s', !!ss.length);
    if (!ss.length) { se9El = drop9(se9El); return; }
    var sig = v + '|' + L() + '|' + ss.join(',') + '|' + SF9L;
    if (se9El && se9El.dataset.sig === sig && se9El.isConnected && se9El.previousElementSibling === gr) return;
    se9El = drop9(se9El);
    var lab = txt(ix.querySelector('.pv-sl')) || 'Sélection', ab = ix.querySelector('a.pv-ab'), es = ss.map(function (x) { return d.by[x]; });
    var s = el('section', 'mp9s v' + v); s.dataset.sig = sig; s.setAttribute('aria-label', lab); s.__es = es;
    var h = el('header', 's9-h'); h.appendChild(el('span', 's9-l', lab));
    if (ab) { var a = el('a', 's9-a'); a.href = ab.getAttribute('href') || '#'; if (ab.dataset.sec) a.dataset.sec = ab.dataset.sec; var lt = ab.querySelectorAll('span'); a.appendChild(document.createTextNode(txt(lt[lt.length - 1]) || txt(ab))); a.appendChild(el('i', '', '→')); h.appendChild(a); }
    s.appendChild(h);
    var w = el('div', 's9-w'), is = el('div', 's9-is'), fl = v === 194 || v === 198;
    es.forEach(function (e, i) { is.appendChild(seItem9(e, i, fl, v === 195)); });
    if (v === 197) { var vw = el('div', 's9-vw'); vw.appendChild(is); w.appendChild(vw); }
    else if (v === 200) { var wv = el('div', 's9-wv'); wv.appendChild(is); wv.appendChild(stageIdx9(es, 's9')); w.appendChild(wv); }
    else { w.appendChild(is); if (v === 199) w.appendChild(stageIdx9(es, 's9')); }
    s.appendChild(w);
    gr.parentNode.insertBefore(s, gr.nextSibling); se9El = s;
    s.dataset.on = ''; act9(s, 0); wire9(s, 's9'); rev9(s, '.s9-it'); motion9();
  }
  /* 183 : la première rangée de rubrique, repérée pour que l'atlas vienne juste après elle */
  function at9() {
    var rs = host.querySelector('.pv-ct > .pv-rs');
    each(host.querySelectorAll('.pv-ct > .mp9-r1'), function (x) { if (x !== rs) x.classList.remove('mp9-r1'); });
    if (rs && !rs.classList.contains('mp9-r1')) rs.classList.add('mp9-r1');
  }

  /* les mouvements liés au défilement : 192 (le défilé en profondeur), 197 (le travelling), 200 (la roue) */
  var mo9R = 0;
  function motion9() { if (!mo9R) mo9R = requestAnimationFrame(mo9); }
  window.addEventListener('scroll', motion9, { passive: true }); window.addEventListener('resize', motion9);
  function prog9(box) { var r = box.getBoundingClientRect(), vh = window.innerHeight, nav = NAVH || 0, tot = r.height - (vh - nav); return tot > 0 ? clamp((nav - r.top) / tot) : 0; }
  function mo9() {
    mo9R = 0; var wd = window.innerWidth >= 901;
    if (op9El && op9El.classList.contains('v192')) {
      var its = op9El.querySelectorAll('.o9-it'), n = its.length;
      if (!wd || RM) { each(its, function (x) { x.style.opacity = ''; x.style.transform = ''; x.style.zIndex = ''; x.style.pointerEvents = ''; }); }
      else {
        var f = prog9(op9El.querySelector('.o9-w')) * (n - 1 + .5) - .25;
        each(its, function (x, i) {
          var dd = f - i, ad = Math.min(1.4, Math.abs(dd)), op = clamp(1 - ad * 1.55);
          x.style.opacity = op.toFixed(3); x.style.transform = 'translateY(' + (-dd * 70).toFixed(1) + 'px) scale(' + (1 - ad * .07).toFixed(4) + ')';
          x.style.zIndex = String(10 - Math.round(ad * 5)); x.style.pointerEvents = op > .5 ? 'auto' : 'none';
        });
        act9(op9El, Math.max(0, Math.min(n - 1, Math.round(f))));
      }
    }
    if (se9El && se9El.classList.contains('v197')) {
      var vw = se9El.querySelector('.s9-vw'), tr = se9El.querySelector('.s9-is');
      if (!wd || RM) tr.style.transform = '';
      else {
        var r = vw.getBoundingClientRect(), vh = window.innerHeight, p = clamp((vh - r.top) / (vh + r.height)), z = zoomOf(vw) || 1;
        var span = Math.max(0, tr.scrollWidth - vw.clientWidth), x = (.18 - p * 1.18) * span;
        tr.style.transform = 'translate3d(' + Math.min(span * .18, Math.max(-span, x)).toFixed(1) + 'px,0,0)';
      }
    }
    if (se9El && se9El.classList.contains('v200')) {
      var it2 = se9El.querySelectorAll('.s9-it'), m = it2.length;
      if (!wd || RM) { each(it2, function (x) { x.style.transform = ''; x.style.opacity = ''; x.classList.remove('near'); }); }
      else {
        var g = prog9(se9El.querySelector('.s9-w')) * (m - 1), k = Math.max(0, Math.min(m - 1, Math.round(g)));
        each(it2, function (x, i) {
          var dd = i - g, ad = Math.min(2.6, Math.abs(dd));
          x.style.transform = 'translateY(calc(' + (dd * 112).toFixed(1) + 'px - 50%)) scale(' + (1 - Math.min(ad, 2) * .22).toFixed(4) + ')';
          x.style.opacity = clamp(1 - ad * .34).toFixed(3); x.classList.toggle('near', ad < .5);
        });
        act9(se9El, k);
      }
    }
  }

  function stage9() {
    if (isArt()) { root.classList.remove('m9o', 'm9s'); op9El = drop9(op9El); se9El = drop9(se9El); return; }
    if (pick9(OP9) || pick9(SE9)) sf9();
    op9(); se9(); at9(); motion9();
  }

  /* =====================================================================
     LES CARTES DE PRÈS, NOUVELLE MANIÈRE : tracées dans la page, nettes à toute taille.
     Le trait vient des côtes GSHHS haute résolution, des lacs et des fleuves Natural Earth ; les lignes d'eau
     et le rebord du plateau continental sont calculés à l'avance (lieux/<k>-g.json). La matière — relief des terres,
     faible profondeur des mers — vient d'une texture à trois canaux (lieux/<k>-t.webp).
     Chaque style n'est qu'un jeu de réglages posé sur ce même dessin.
     ===================================================================== */
  var MU = 20000;
  function mdec(s) {
    var v = [], i = 0, n = s.length;
    while (i < n) { var r = 0, sh = 0, b; do { b = s.charCodeAt(i++) - 63; r |= (b & 31) << sh; sh += 5; } while (b >= 32 && i < n); v.push((r >>> 1) ^ -(r & 1)); }
    var o = new Float32Array(v.length), x = 0, y = 0;
    for (var j = 0; j + 1 < v.length; j += 2) { x += v[j]; y += v[j + 1]; o[j] = x / MU; o[j + 1] = y / MU; }
    return o;
  }
  var MD = {};
  function mload(f, cb) {
    var d = MD[f]; if (d && d.ok) { cb(d); return; } if (d) { d.cbs.push(cb); return; }
    d = MD[f] = { cbs: [cb], ok: false };
    var g = null, im = null, done = function () {
      if (!g || !im) return;
      d.geo = { land: g.land.map(mdec), lake: g.lake.map(mdec), isl: (g.isl || []).map(mdec), riv: g.riv.map(function (r) { return { rk: r[0], it: r[1], p: mdec(r[2]) }; }),
        wl: (g.wl || []).map(function (w) { return { i: w[0], p: mdec(w[1]) }; }), shelf: (g.shelf || []).map(mdec) };
      d.tex = msplit(im); d.ok = true; var c = d.cbs; d.cbs = []; c.forEach(function (fn) { try { fn(d); } catch (e) {} });
    };
    fetch('lieux/' + f + '-m.json').then(function (r) { return r.json(); }).then(function (j) {    /* un seul fichier par lieu : le trait, et la texture en données */
      g = j; var I = new Image(); I.decoding = 'async'; I.onload = function () { im = I; done(); }; I.src = j.tex;
    }).catch(function () {});
  }
  function mcv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  /* la texture en calques : l'ombre du relief (à multiplier), sa lumière (à éclaircir), la faible profondeur (en alpha) */
  function msplit(im) {
    var w = im.naturalWidth, h = im.naturalHeight, c = mcv(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    var src = x.getImageData(0, 0, w, h).data, A = mcv(w, h), B = mcv(w, h), C = mcv(w, h);
    var a = A.getContext('2d'), b = B.getContext('2d'), cc = C.getContext('2d');
    var da = a.createImageData(w, h), db = b.createImageData(w, h), dc = cc.createImageData(w, h), pa = da.data, pb = db.data, pc = dc.data;
    var Dv = mcv(w, h), dx = Dv.getContext('2d'), dd = dx.createImageData(w, h), pd = dd.data;
    for (var q = 0; q < src.length; q += 4) {
      var r = src[q], s = r < 128 ? 255 - (128 - r) * 1.55 : 255, l = r > 128 ? (r - 128) * 1.9 : 0, t = (src[q + 2] / 255 - .36) / .26;
      t = t < 0 ? 0 : t > 1 ? 1 : t; t = t * t * (3 - 2 * t);                 /* le plateau continental en une seule marche, douce */
      pa[q] = pa[q + 1] = pa[q + 2] = s < 0 ? 0 : s; pa[q + 3] = 255;
      pb[q] = pb[q + 1] = pb[q + 2] = l > 255 ? 255 : l; pb[q + 3] = 255;
      pc[q] = pc[q + 1] = pc[q + 2] = 255; pc[q + 3] = Math.round(t * 255);
      pd[q] = pd[q + 1] = pd[q + 2] = 255; pd[q + 3] = Math.round(255 * Math.pow(src[q + 1] / 255, .55));
    }
    a.putImageData(da, 0, 0); b.putImageData(db, 0, 0); cc.putImageData(dc, 0, 0); dx.putImageData(dd, 0, 0);
    c.width = c.height = 1;
    return { sh: A, hl: B, sw: C, el: Dv, w: w, h: h };
  }
  function mpath(rings, S, P) { P = P || new Path2D(); rings.forEach(function (a) { if (a.length < 6) return; P.moveTo(a[0] * S, a[1] * S); for (var i = 2; i < a.length; i += 2) P.lineTo(a[i] * S, a[i + 1] * S); P.closePath(); }); return P; }
  function mline(a, S, P) { P = P || new Path2D(); P.moveTo(a[0] * S, a[1] * S); for (var i = 2; i < a.length; i += 2) P.lineTo(a[i] * S, a[i + 1] * S); return P; }
  /* un trait flou : on le dessine hors du cadre pour que seule son ombre y tombe (le flou des ombres marche partout) */
  function mblur(x, path, S, col, w, blur, dx, dy) {
    var OFF = S * 3; x.save(); x.translate(-OFF, 0); x.shadowColor = col; x.shadowBlur = blur; x.shadowOffsetX = OFF + dx; x.shadowOffsetY = dy;
    x.lineWidth = w; x.strokeStyle = '#000'; x.lineJoin = 'round'; x.stroke(path); x.restore();
  }
  function mtint(cv, col) { var c = mcv(cv.width, cv.height), x = c.getContext('2d'); x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return c; }
  function mtintMul(cv, col) { var c = mcv(cv.width, cv.height), x = c.getContext('2d'); x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'screen'; x.drawImage(cv, 0, 0); return c; }
  function mtint2(cv, col) { var c = mcv(cv.width, cv.height), x = c.getContext('2d'); x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return c; }
  /* le grain, très fin, commun à toutes les cartes */
  var MGR = null;
  function mgrain() {
    if (MGR) return MGR; var n = 256, c = mcv(n, n), x = c.getContext('2d'), d = x.createImageData(n, n), p = d.data, s = 11;
    for (var q = 0; q < p.length; q += 4) { s = s * 16807 % 2147483647; var v = 128 + ((s / 2147483647) - .5) * 70; p[q] = p[q + 1] = p[q + 2] = v; p[q + 3] = 255; }
    x.putImageData(d, 0, 0); MGR = c; return c;
  }
  var RW = [1.6, 1.6, 1.6, 1.32, 1.32, 1.1, 1.1, .9, .9, .74, .74, .6, .6, .6];
  /* le dessin d'une carte : S est le côté du canevas, k l'échelle des réglages (exprimés pour 1000 points) */
  function mdraw(cv, d, st, ad) {
    ad = ad || {};
    var S = cv.width, k = S / 1000, x = cv.getContext('2d'), G = d.geo, T = d.tex;
    var land = mpath(G.land, S); mpath(G.lake, S, land); mpath(G.isl, S, land);
    x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.shadowColor = 'transparent';
    x.clearRect(0, 0, S, S);
    /* la mer et ses hauts-fonds */
    x.fillStyle = st.sea; x.fillRect(0, 0, S, S);
    var shA = (st.shA || 0) * (ad.shelf ? 1.2 : 1);
    if (shA) { x.globalAlpha = Math.min(1, shA); x.drawImage(mtint(T.sw, st.shC), 0, 0, S, S); x.globalAlpha = 1; }
    /* les lignes d'eau */
    var wlA = st.wl || (ad.wl ? (st.wl2 || .34) : 0);
    if (wlA && G.wl.length) {
      x.lineJoin = 'round'; x.strokeStyle = st.wlC || st.coast || '#7A6A54';
      var lv = [1, .8, .62, .47, .34, .22];
      for (var li = 0; li < 6; li++) {
        var P = new Path2D(), any = false; G.wl.forEach(function (w) { if (w.i === li) { mpath([w.p], S, P); any = true; } });
        if (!any) continue; x.globalAlpha = Math.min(1, wlA * lv[li]); x.lineWidth = (st.wlW || .7) * k * (1 - li * .06); x.stroke(P);
      }
      x.globalAlpha = 1;
    }
    /* le rebord du plateau continental, en pointillé */
    if ((st.shelf || ad.shelf) && G.shelf.length) {
      var Ps = new Path2D(); G.shelf.forEach(function (a) { mpath([a], S, Ps); });
      x.setLineDash([.1 * k, 3.6 * k]); x.lineCap = 'round'; x.lineWidth = 1.2 * k; x.strokeStyle = st.shelfC || st.wlC || st.coast || '#7A6A54'; x.globalAlpha = st.shelfA || .55; x.stroke(Ps); x.setLineDash([]); x.globalAlpha = 1; x.lineCap = 'butt';
    }
    /* la terre posée sur la mer : son ombre portée, puis sa matière */
    x.save();
    if (st.cast) { x.shadowColor = st.cast; x.shadowBlur = st.castB * k; x.shadowOffsetX = st.castX * k; x.shadowOffsetY = st.castY * k; }
    x.fillStyle = st.land; x.fill(land, 'evenodd'); x.restore();
    x.save(); x.clip(land, 'evenodd');
    var rs = (st.rS || 0) * (ad.deep ? 1.4 : 1), rh = (st.rH || 0) * (ad.deep ? 1.25 : 1);
    if (st.elev && T.el) { x.globalCompositeOperation = 'multiply'; x.globalAlpha = Math.min(1, st.elev * (ad.deep ? 1.25 : 1)); x.drawImage(mtint(T.el, st.elevC), 0, 0, S, S); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; }
    if (rs) { x.globalCompositeOperation = 'multiply'; var sh = st.rTint ? mtintMul(T.sh, st.rTint) : T.sh; x.globalAlpha = Math.min(1, rs); x.drawImage(sh, 0, 0, S, S); if (rs > 1) { x.globalAlpha = Math.min(1, rs - 1); x.drawImage(sh, 0, 0, S, S); } }
    if (rh) { x.globalCompositeOperation = 'screen'; x.globalAlpha = Math.min(1, rh); x.drawImage(st.hTint ? mtint2(T.hl, st.hTint) : T.hl, 0, 0, S, S); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    /* le biseau du rivage : lumière au nord-ouest, ombre au sud-est */
    if (st.hi) mblur(x, land, S, st.hi, st.bevW * k, st.bevB * k, -st.bev * k, -st.bev * k);
    if (st.lo) mblur(x, land, S, st.lo, st.bevW * k, st.bevB * k, st.bev * k, st.bev * k);
    x.restore();
    /* les fleuves, par rang : les plus grands seulement, sauf à les demander tous */
    var rmax = ad.allRiv ? 12 : (st.rivMax || 7);
    if (st.riv) {
      x.lineJoin = 'round'; x.lineCap = 'round'; x.strokeStyle = st.riv;
      for (var rk = 0; rk <= rmax; rk++) {
        var Pr = new Path2D(), Pi = new Path2D(), n1 = 0, n2 = 0;
        G.riv.forEach(function (r) { if (r.rk !== rk) return; if (r.it) { mline(r.p, S, Pi); n2++; } else { mline(r.p, S, Pr); n1++; } });
        x.lineWidth = RW[rk] * st.rivW * k; x.globalAlpha = rk <= 8 ? 1 : .8;
        if (n1) x.stroke(Pr);
        if (n2) { x.setLineDash([2.2 * k, 2.6 * k]); x.stroke(Pi); x.setLineDash([]); }
      }
      x.globalAlpha = 1;
    }
    /* le trait de côte */
    if (st.coast) { x.lineJoin = 'round'; x.strokeStyle = st.coast; x.lineWidth = st.coastW * k; x.stroke(land); }
    /* le canevas des méridiens et des parallèles */
    var gs = st.grat || (ad.grat ? 2 : 0);
    if (gs && d.view) {
      var vw = d.view, V = 18, Hs = V / Math.max(.2, Math.cos(vw.lat * Math.PI / 180));
      x.strokeStyle = st.gratC || st.coast || '#6E5E4A'; x.globalAlpha = st.gratA || .3; x.lineWidth = .6 * k; x.beginPath();
      for (var la = Math.ceil((vw.lat - V / 2) / gs) * gs; la <= vw.lat + V / 2; la += gs) { var y = (vw.lat - la) / V * S + S / 2; x.moveTo(0, y); x.lineTo(S, y); }
      for (var lo = Math.ceil((vw.lon - Hs / 2) / gs) * gs; lo <= vw.lon + Hs / 2; lo += gs) { var xx = (lo - vw.lon) / Hs * S + S / 2; x.moveTo(xx, 0); x.lineTo(xx, S); }
      x.stroke(); x.globalAlpha = 1;
    }
    /* 21 décembre · la nuit : la lumière de la lune vient d'un côté, l'ombre gagne l'autre */
    if (st.moon && d.view) {
      var gm = x.createRadialGradient(S * .42, S * .12, S * .05, S * .42, S * .12, S * 1.25); gm.addColorStop(0, '#FFFFFF'); gm.addColorStop(.5, st.moonM || '#B4BAD2'); gm.addColorStop(1, st.moon);
      x.globalCompositeOperation = 'multiply'; x.fillStyle = gm; x.fillRect(0, 0, S, S); x.globalCompositeOperation = 'source-over';
    }
    /* … et les villes d'aujourd'hui s'allument, à la mesure de leur population */
    if (st.lights && d.view && VIL) {
      var vw2 = d.view, V2 = 18, Hs2 = V2 / Math.max(.2, Math.cos(vw2.lat * Math.PI / 180));
      x.globalCompositeOperation = 'screen';
      VIL.forEach(function (c) {
        var yy = (vw2.lat - c[0]) / V2 * S + S / 2, xx2 = (c[1] - vw2.lon) / Hs2 * S + S / 2; if (xx2 < -40 || yy < -40 || xx2 > S + 40 || yy > S + 40) return;
        var rr = Math.max(2.2, Math.min(14, Math.sqrt(c[2] / 1e6) * 2.6)) * k * st.lights, g = x.createRadialGradient(xx2, yy, 0, xx2, yy, rr * 3);
        g.addColorStop(0, 'rgba(255,236,190,1)'); g.addColorStop(.1, 'rgba(255,214,140,.85)'); g.addColorStop(.3, 'rgba(230,180,96,.28)'); g.addColorStop(1, 'rgba(200,150,70,0)');
        x.fillStyle = g; x.fillRect(xx2 - rr * 3, yy - rr * 3, rr * 6, rr * 6);
      });
      x.globalCompositeOperation = 'source-over';
    }
    /* le grain */
    if (st.grain) { x.globalCompositeOperation = 'overlay'; x.globalAlpha = st.grain; x.fillStyle = x.createPattern(mgrain(), 'repeat'); x.fillRect(0, 0, S, S); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; }
    x.restore();
  }
  /* les styles proposés */
  /* 21 décembre : propositions pour la nuit, à comparer par ?nuit=a…h */
  var NQ = (location.search.match(/[?&]nuit=([a-l])/) || [])[1] || '';
  var MSTY = {
    /* a · encre et or : la terre en encre chaude, le relief effleuré d'or, la mer noire bleutée, dans la lunette cerclée d'or */
    ocreN_a: { dark: 1, sea: '#0E141E', shA: .8, shC: '#18212E', land: '#2E271F', elev: .3, elevC: '#0E0B08', rS: .5, rH: .32, hTint: '#D9BC84', cast: 'rgba(0,0,0,.6)', castB: 7, castX: 2, castY: 2.8, coast: 'rgba(214,178,108,.9)', coastW: .75, wl2: .3, wlC: '#C9A45E', wlW: .5, shelfC: '#C9A45E', shelfA: .35, riv: 'rgba(201,164,94,.55)', rivW: .6, rivMax: 7, gratC: '#C9A45E', gratA: .1, grain: .1 },
    /* b · clair de lune : la carte du jour passée à l'argent, pâle, sur le papier */
    ocreN_b: { lite: 1, sea: '#7F91A1', shA: .8, shC: '#B6C2CB', land: '#DEDBD2', elev: .75, elevC: '#7D8792', rS: .6, rH: .4, hTint: '#F6F4EE', cast: 'rgba(40,50,62,.25)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(48,58,72,.7)', coastW: .7, wl2: .5, wlC: '#506273', wlW: .55, shelfC: '#506273', shelfA: .55, riv: 'rgba(62,82,104,.6)', rivW: .62, rivMax: 7, gratC: '#3E4A58', gratA: .18, grain: .1 },
    /* c · la gravure de nuit : rien que des traits clairs, gravés sur un bleu de Prusse profond */
    ocreN_c: { dark: 1, sea: '#0E1C2F', land: '#1F3554', rS: .3, rH: .2, hTint: '#C8D4E6', coast: 'rgba(238,230,212,.9)', coastW: .85, wl: .8, wlC: '#DCD6C6', wlW: .5, shelf: 1, shelfA: .45, shelfC: '#DCD6C6', riv: 'rgba(226,220,204,.7)', rivW: .55, rivMax: 8, grat: 2, gratA: .14, gratC: '#DCD6C6', grain: .1, shC: '#162A44' },
    /* d · velours : bleu de minuit, le relief éclairé par la lune, le rivage d'or */
    ocreN_d: { dark: 1, sea: '#0E1628', shA: .9, shC: '#1A2640', land: '#26344F', rS: .5, rH: .45, hTint: '#C3CEE0', cast: 'rgba(0,0,0,.55)', castB: 8, castX: 2.6, castY: 3.4, hi: 'rgba(176,192,220,.3)', lo: 'rgba(0,0,0,.5)', bev: 1.1, bevW: 1.4, bevB: 2.4, coast: 'rgba(206,170,100,.85)', coastW: .7, riv: 'rgba(176,192,214,.4)', rivW: .7, rivMax: 6, grain: .1 },
    /* e · l'or sur le noir : seul le relief s'allume, comme une feuille d'or martelée */
    ocreN_e: { dark: 1, sea: '#0D0C0B', shA: .6, shC: '#1A1713', land: '#1E1913', elev: .2, elevC: '#000000', rS: .45, rH: .6, hTint: '#E2BE74', cast: 'rgba(0,0,0,.7)', castB: 8, castX: 2.4, castY: 3.2, coast: 'rgba(222,186,112,.8)', coastW: .6, riv: 'rgba(206,168,96,.5)', rivW: .55, rivMax: 6, grain: .08 },
    /* f · l'encre indigo : la carte du jour tirée à l'indigo sur le papier, la nuit par la couleur et non par le noir */
    ocreN_f: { lite: 1, sea: '#64739A', shA: .85, shC: '#8D99B8', land: '#ECE6DA', elev: .8, elevC: '#45537A', rS: .6, rH: .4, hTint: '#F7F3EA', cast: 'rgba(30,38,70,.25)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(34,42,74,.78)', coastW: .7, wl2: .5, wlC: '#2E3A66', wlW: .55, shelfC: '#2E3A66', shelfA: .55, riv: 'rgba(40,54,100,.6)', rivW: .62, rivMax: 7, gratC: '#2E3A66', gratA: .16, grain: .1 },
    /* i · l'indigo profond : la même encre, plus chargée, le papier lui-même passé au bleu de lune */
    ocreN_i: { lite: 1, sea: '#2F3B66', shA: .85, shC: '#4A5888', land: '#BEC1D0', elev: .85, elevC: '#2C365C', rS: .6, rH: .4, hTint: '#F2F1F6', cast: 'rgba(16,20,48,.35)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(22,28,60,.8)', coastW: .7, wl2: .5, wlC: '#8E9AC0', wlW: .55, shelfC: '#8E9AC0', shelfA: .55, riv: 'rgba(36,48,96,.65)', rivW: .62, rivMax: 7, gratC: '#232C52', gratA: .16, grain: .1 },
    /* j · l'indigo au clair de lune : la lune éclaire le haut de la carte, la nuit tombe en bas */
    ocreN_j: { lite: 1, sea: '#56669A', shA: .85, shC: '#7C89B0', land: '#E6E2DA', elev: .8, elevC: '#3E4C78', rS: .6, rH: .4, hTint: '#F7F3EA', cast: 'rgba(30,38,70,.25)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(30,38,70,.8)', coastW: .7, wl2: .5, wlC: '#2E3A66', wlW: .55, shelfC: '#2E3A66', shelfA: .55, riv: 'rgba(40,54,100,.6)', rivW: .62, rivMax: 7, gratC: '#2E3A66', gratA: .16, grain: .1, moon: '#3A4470', moonM: '#AEB4CE' },
    /* k · l'indigo et les villes allumées : la nuit d'indigo, les villes d'aujourd'hui en points d'or */
    ocreN_k: { sea: '#1E2848', shA: .85, shC: '#2E3A64', land: '#555E84', elev: .8, elevC: '#232B4A', rS: .6, rH: .3, hTint: '#C9CDE0', cast: 'rgba(10,14,36,.4)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(214,220,238,.55)', coastW: .65, wl2: .4, wlC: '#7F8CB8', wlW: .5, shelfC: '#7F8CB8', shelfA: .5, riv: 'rgba(170,182,220,.5)', rivW: .58, rivMax: 7, gratC: '#C8CEE4', gratA: .12, grain: .1, lights: 1 },
    /* l · la nuit complète : l'indigo, la lune d'un côté, les villes qui veillent */
    ocreN_l: { lite: 1, sea: '#3E4C80', shA: .85, shC: '#5E6C9C', land: '#CACBD6', elev: .85, elevC: '#323C66', rS: .6, rH: .4, hTint: '#F4F2F6', cast: 'rgba(16,20,48,.3)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(24,30,64,.8)', coastW: .7, wl2: .5, wlC: '#38457A', wlW: .55, shelfC: '#38457A', shelfA: .55, riv: 'rgba(36,48,96,.6)', rivW: .62, rivMax: 7, gratC: '#232C52', gratA: .16, grain: .1, moon: '#2A3360', moonM: '#A4AAC6', lights: .8 },
    /* g · l'heure bleue : juste après le coucher, l'ocre et le bleu adoucis dans un bleu gris tendre */
    ocreN_g: { lite: 1, sea: '#7E90A2', shA: .8, shC: '#9EAEBC', land: '#CFC6B8', elev: .8, elevC: '#7A6C66', rS: .6, rH: .35, hTint: '#EEE9E0', cast: 'rgba(40,46,62,.25)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(52,56,72,.7)', coastW: .7, wl2: .5, wlC: '#46586C', wlW: .55, shelfC: '#46586C', shelfA: .55, riv: 'rgba(60,78,100,.6)', rivW: .62, rivMax: 7, gratC: '#3E4658', gratA: .18, grain: .1 },
    /* h · le cyanotype : un tirage au bleu de Prusse, les traits en réserve blanche */
    ocreN_h: { dark: 1, sea: '#1D3A6B', shA: .55, shC: '#2A4C82', land: '#24467C', rS: .35, rH: .35, hTint: '#D8E4F4', coast: 'rgba(236,242,250,.92)', coastW: .8, wl: .62, wlC: '#E6EEF8', wlW: .55, shelf: 1, shelfA: .5, shelfC: '#E6EEF8', riv: 'rgba(230,238,248,.6)', rivW: .6, rivMax: 7, grat: 2, gratA: .2, gratC: '#E6EEF8', grain: .12 },
    /* 293 · l'ocre et le bleu : un lavis d'ocre qui se fonce sur les montagnes et pâlit dans les plaines, face à une mer gris bleu, comme une estampe tirée en deux couleurs */
    /* 177 avec 293 : la nuit tombée sur le lieu, le relief au clair de lune, bleu nuit */
    ocreN: { sea: '#46596A', shA: .7, shC: '#647889', land: '#8C7656', elev: .85, elevC: '#5E3C1E', rS: .9, rH: .4, hTint: '#EAD7AE', cast: 'rgba(12,10,8,.42)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(238,218,176,.62)', coastW: .7, wl2: .46, wlC: '#A6BAC8', wlW: .55, shelfC: '#A6BAC8', shelfA: .55, riv: 'rgba(176,200,218,.62)', rivW: .62, rivMax: 7, gratC: '#E8DCC2', gratA: .14, grain: .1 },   /* 21 décembre : la nuit garde la carte du jour, ocre et bleue, sous la lune */
    ocre: { sea: '#AEBCC4', shA: .75, shC: '#CAD4D8', land: '#EEDDB8', elev: .9, elevC: '#A8692E', rS: .75, rH: .55, cast: 'rgba(60,52,44,.22)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(84,62,40,.72)', coastW: .7, wl2: .5, wlC: '#5F7584', wlW: .55, shelfC: '#5F7584', shelfA: .6, riv: 'rgba(72,98,120,.6)', rivW: .62, rivMax: 7, gratC: '#4E463E', gratA: .2, grain: .12 },
    /* le plâtre de sa référence, net : blanc sur blanc, lumière rasante du nord-ouest */
    platre: { sea: '#DBD3C6', shA: .9, shC: '#EAE4DA', land: '#F2EDE5', rS: 1, rH: 1, cast: 'rgba(58,44,30,.42)', castB: 8, castX: 3, castY: 4, hi: 'rgba(255,255,255,1)', lo: 'rgba(80,64,46,.5)', bev: 1.2, bevW: 1.5, bevB: 2.6, riv: 'rgba(120,104,84,.34)', rivW: .85, rivMax: 6, grain: .1 },
    /* le plâtre et ses lignes d'eau */
    eau: { sea: '#DFD8CC', shA: .85, shC: '#ECE6DD', land: '#F2EDE5', rS: 1, rH: 1, cast: 'rgba(58,44,30,.38)', castB: 8, castX: 3, castY: 4, hi: 'rgba(255,255,255,1)', lo: 'rgba(80,64,46,.46)', bev: 1.2, bevW: 1.5, bevB: 2.6, wl: .42, wlC: '#8E7E68', wlW: .75, riv: 'rgba(120,104,84,.34)', rivW: .85, rivMax: 6, grain: .1 },
    /* le plâtre sculpté : lumière plus rasante, ombres plus profondes */
    sculpte: { sea: '#D2C9BA', shA: .9, shC: '#E6DFD4', land: '#F0EAE0', rS: 1.6, rH: 1, cast: 'rgba(46,34,22,.55)', castB: 11, castX: 4.6, castY: 6, hi: 'rgba(255,255,255,1)', lo: 'rgba(70,56,40,.55)', bev: 1.8, bevW: 2.2, bevB: 3.4, riv: 'rgba(110,94,74,.38)', rivW: .85, rivMax: 6, grain: .12 },
    /* le plâtre piqué d'or : un fil d'or au rivage et le long des fleuves */
    or: { sea: '#DED7CB', shA: .88, shC: '#ECE6DD', land: '#F2EDE5', rS: .95, rH: 1, cast: 'rgba(58,44,30,.36)', castB: 8, castX: 3, castY: 4, hi: 'rgba(255,255,255,1)', lo: 'rgba(80,64,46,.42)', bev: 1.2, bevW: 1.5, bevB: 2.6, coast: 'rgba(168,128,58,.9)', coastW: .8, riv: 'rgba(168,128,58,.62)', rivW: .75, rivMax: 6, grain: .1 },
    /* le biscuit de porcelaine : blanc froid, mer gris bleuté */
    biscuit: { sea: '#D2D9DC', shA: .9, shC: '#E6EBEC', land: '#F4F3EF', rS: 1, rH: 1, rTint: '#D3DAE4', cast: 'rgba(40,52,66,.36)', castB: 7, castX: 2.6, castY: 3.4, hi: 'rgba(255,255,255,1)', lo: 'rgba(60,72,86,.36)', bev: 1.2, bevW: 1.5, bevB: 2.6, riv: 'rgba(96,112,128,.32)', rivW: .85, rivMax: 6, grain: .08 },
    /* la gravure à l'encre sépia */
    gravure: { sea: '#F1EBE0', land: '#F6F1E8', rS: .5, coast: '#3E3022', coastW: 1.05, wl: .9, wlC: '#4A3A28', wlW: .62, shelf: 1, shelfA: .55, riv: '#5A4834', rivW: .56, rivMax: 8, grat: 2, gratA: .22, gratC: '#4A3A28', grain: .08 },
    /* la gravure dorée */
    gravor: { sea: '#F2ECE1', land: '#F6F1E8', rS: .45, rTint: '#F1DFB8', coast: '#8A652A', coastW: 1.05, wl: .9, wlC: '#9A7434', wlW: .62, shelf: 1, shelfA: .55, riv: '#9A7434', rivW: .56, rivMax: 8, grat: 2, gratA: .22, gratC: '#9A7434', grain: .06 },
    /* le lavis : la mer passée à l'aquarelle, la terre au lavis chaud */
    lavis: { sea: '#C9D5D9', shA: .95, shC: '#E2E9EA', land: '#F2ECE1', rS: .75, rH: .5, rTint: '#E4D3BC', cast: 'rgba(70,84,92,.18)', castB: 5, castX: 1.6, castY: 2.2, coast: 'rgba(84,72,58,.7)', coastW: .7, riv: 'rgba(86,112,124,.6)', rivW: .8, rivMax: 7, grain: .1 },
    /* la nuit : bleu profond, rivage d'or */
    nuit: { dark: 1, sea: '#0D1527', shA: .9, shC: '#1B2741', land: '#1F2A40', rS: .8, rH: .7, hTint: '#B9C6DC', cast: 'rgba(0,0,0,.55)', castB: 8, castX: 2.6, castY: 3.4, hi: 'rgba(170,186,214,.32)', lo: 'rgba(0,0,0,.5)', bev: 1.1, bevW: 1.4, bevB: 2.4, coast: 'rgba(201,164,94,.75)', coastW: .7, riv: 'rgba(168,184,206,.38)', rivW: .8, rivMax: 6, grain: .1 },
    /* le cyanotype : bleu de Prusse, le trait en blanc */
    cyan: { dark: 1, sea: '#1D3A6B', shA: .55, shC: '#2A4C82', land: '#24467C', rS: .55, rH: .55, hTint: '#D8E4F4', coast: 'rgba(236,242,250,.92)', coastW: .8, wl: .62, wlC: '#E6EEF8', wlW: .55, shelf: 1, shelfA: .5, shelfC: '#E6EEF8', riv: 'rgba(230,238,248,.6)', rivW: .6, rivMax: 7, grat: 2, gratA: .2, gratC: '#E6EEF8', grain: .12 },
    /* l'or sur la nuit : la terre en relief doré */
    ornuit: { dark: 1, sea: '#0B1222', shA: .85, shC: '#18233A', land: '#A6834A', rS: 1, rH: .8, hTint: '#FFE6B0', cast: 'rgba(0,0,0,.6)', castB: 9, castX: 3, castY: 4, hi: 'rgba(255,236,190,.55)', lo: 'rgba(40,24,6,.55)', bev: 1.2, bevW: 1.5, bevB: 2.6, riv: 'rgba(60,40,16,.45)', rivW: .8, rivMax: 6, grain: .1 }
  };

  /* =====================================================================
     SÉRIE 10 : la carte de près, plus belle. Un style au choix (202 à 212), des ajouts (213 à 217).
     Sans rien cocher, la vue de près garde ses images de plâtre.
     ===================================================================== */
  var MS10 = [[293, 'ocre'], [202, 'platre'], [203, 'eau'], [204, 'sculpte'], [205, 'or'], [206, 'biscuit'], [207, 'gravure'], [208, 'gravor'], [209, 'lavis'], [210, 'nuit'], [211, 'ornuit'], [212, 'cyan']];
  function mstyle() { if (cmp === 2) return null; for (var i = 0; i < MS10.length; i++) if (isOn(MS10[i][0])) return MS10[i][1]; return null; }
  function madd() { return { wl: isOn(213), grat: isOn(214), shelf: isOn(215), allRiv: isOn(216), deep: isOn(217) }; }
  var mz = { key: '' };
  function czMap(E, P) {
    var s = mstyle(), o = E.o, rl = o.querySelector('.rl');
    if (s && MSTY[s + 'N'] && isOn(177) && sunAlt(P.lat, P.lon, new Date()) < -.8) { s = s + 'N'; if (NQ && MSTY[s + '_' + NQ]) s = s + '_' + NQ; }
    var dk = !!(s && MSTY[s].dark);
    o.classList.toggle('mv', !!s); o.classList.toggle('dk', dk); o.classList.toggle('nl', !!(s && MSTY[s].lite));
    /* les styles de nuit se regardent dans une lunette au bord net, cerclée d'un fil d'or : pas de bord flou */
    var lu = rl.querySelector('.lu'), H0 = E.st.clientHeight, W0 = E.st.clientWidth;
    if (cz.D) {                                                                     /* la lunette se pose dans l'espace libre, entre la navigation et la ligne du ciel */
      var bk = [W0, H0, s, L4()].join('|'); if (bk !== cz.bk) { cz.bk = bk; czBand(E); }
      var cy = czCY(H0); if (Math.abs(cy - cz.cy) > 1) { cz.cy = cy; czPlace(E); cz.ld = -1; }
    }
    if (dk && cz.D) {
      var lr = Math.round(Math.max(70, Math.min(H0 * .47, W0 * .43, cz.cy - cz.tb, H0 - cz.bd - cz.cy))); cz.lr = lr;
      var mk = 'radial-gradient(circle ' + (lr + 2) + 'px at 50% 50%,#000 ' + (lr + 1) + 'px,transparent ' + (lr + 2) + 'px)';
      rl.style.webkitMaskImage = rl.style.maskImage = mk;
      if (!lu) { lu = document.createElement('i'); lu.className = 'lu'; rl.appendChild(lu); }
      lu.style.width = lu.style.height = (2 * lr) + 'px'; lu.style.margin = (-lr) + 'px 0 0 ' + (-lr) + 'px';
    } else { cz.lr = 0; rl.style.webkitMaskImage = rl.style.maskImage = ''; if (lu) lu.parentNode.removeChild(lu); }
    if (!s) { mz.key = ''; each(rl.querySelectorAll('canvas.mp'), function (c) { c.classList.remove('up'); }); return false; }
    if (!cz.D) return true;
    var cs = rl.querySelectorAll('canvas.mp');
    while (cs.length < 2) { var c = document.createElement('canvas'); c.className = 'mp'; c.width = c.height = 1; rl.insertBefore(c, rl.querySelector('.tm')); cs = rl.querySelectorAll('canvas.mp'); }
    var ad = madd(), f = LF[P.k] || P.k, rb = E.st.getBoundingClientRect(), zf = rb.width && E.st.clientWidth ? rb.width / E.st.clientWidth : 1;
    var S = Math.max(800, Math.round(Math.min(window.innerWidth < 700 ? 2400 : 3000, (cz.D || 1200) * zf * (window.devicePixelRatio || 1))));
    var key = [f, s, ad.wl, ad.grat, ad.shelf, ad.allRiv, ad.deep, S].join('|'); if (key === mz.key) return true; mz.key = key;
    mload(f, function (d) {
      if (mz.key !== key) return;
      d.view = { lat: P.lat, lon: P.lon };
      var top = cs[0].classList.contains('up') ? cs[0] : cs[1], nx = top === cs[0] ? cs[1] : cs[0];
      nx.width = nx.height = S; mdraw(nx, d, MSTY[s], ad);
      nx.classList.add('up'); if (top !== nx) top.classList.remove('up');
    });
    return true;
  }
  S8CSS += '#mp-cz.nt.nl .nm{color:#26221E;text-shadow:none}#mp-cz.nt.nl .nb{color:#3E362E;text-shadow:none}#mp-cz.nt.nl .gz,#mp-cz.nt.nl .vl,#mp-cz.nt.nl .sc{color:rgba(62,58,54,.72);text-shadow:none}#mp-cz.nt.nl .vl i{background:rgba(62,58,54,.6)}#mp-cz.nt.nl .sc i{border-color:#62584E}#mp-cz.nt.nl .sk{opacity:0}';
  S8CSS += '#mp-cz.mv .rl canvas.mp{transition:opacity .9s ease,filter 1.2s ease}' +
    '#mp-cz.mv .rl img{opacity:0!important}#mp-cz.mv .rl canvas.nt{opacity:0!important}' +
    '#mp-cz .rl canvas.mp{opacity:0;mix-blend-mode:multiply;transition:opacity .9s ease}#mp-cz .rl canvas.mp.up{opacity:1}' +
    '#mp-cz.dk .rl canvas.mp{mix-blend-mode:normal}' +
    '#mp-cz .rl .lu{position:absolute;left:50%;top:50%;box-sizing:border-box;border:1px solid rgba(201,164,94,.9);border-radius:50%;pointer-events:none;box-shadow:inset 0 0 0 4px rgba(201,164,94,.12)}' +
    '#mp-cz.dk .nm{color:#F3EEE4;text-shadow:0 0 8px rgba(10,20,46,.9),0 0 16px rgba(10,20,46,.8)}#mp-cz.dk .nb{color:#DCD5C7;text-shadow:0 0 6px rgba(10,20,46,.95)}#mp-cz.dk .nb:hover{color:#F2D79A}' +
    '#mp-cz.dk .gz.s,#mp-cz.dk .gz.o{color:rgba(226,220,206,.84)}#mp-cz.dk .gz.m,#mp-cz.dk .gz.d{color:rgba(226,220,206,.66)}';

  /* =====================================================================
     SÉRIE 11 : les pierres dessinées dans la page, en planches vectorielles nettes à toute taille.
     La pierre taillée vue de dessus (brillant, ovale, coussin, poire, émeraude, rose, cabochon, perle, plaque)
     et le cristal brut en perspective (octaèdre, dodécaèdre, prismes, tonnelet, pointe de quartz, galet, branche…).
     Trois manières : la gravure aquarellée (aq), l'encre seule (en), la pierre de lumière (lu).
     ===================================================================== */
  var GEM = (function () {
    var INK = [52, 42, 34], PAPER = [246, 243, 236], WHITE = [255, 255, 255], UID = 0;
    function rgb(h) { h = String(h).replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    function mix(a, b, t) { t = Math.max(0, Math.min(1, t)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
    function css(c, a) { var s = Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]); return a == null ? 'rgb(' + s + ')' : 'rgba(' + s + ',' + a + ')'; }
    function lum(c) { return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; }
    /* une teinte de la pierre, de la plus sombre (0) à la plus claire (1), la couleur propre à mi-chemin */
    function tone(base, b) {
      if (b >= .5) return mix(base, WHITE, (b - .5) * 1.45);
      return mix(base, mix(base, [16, 13, 22], .7), (.5 - b) * 2);
    }
    function f1(v) { return (Math.round(v * 10) / 10).toString(); }
    function pts(p) { return p.map(function (q) { return f1(q[0]) + ',' + f1(q[1]); }).join(' '); }
    function rnd(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
    function hash(t) { var h = 7; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 2147483647; return h; }
    var L2 = [-.55, -.83];                                                   /* la lumière vient d'en haut à gauche */
    function cen(p) { var x = 0, y = 0; p.forEach(function (q) { x += q[0]; y += q[1]; }); return [x / p.length, y / p.length]; }

    /* ---------- les tailles, vues de dessus, dans un cercle de rayon 1 ---------- */
    function arc(a0, a1) { var o = []; for (var k = 0; k <= 4; k++) { var a = (a0 + (a1 - a0) * k / 4 - 90) * Math.PI / 180; o.push([Math.cos(a), Math.sin(a)]); } return o; }
    function brilliant() {
      var F = [], t = .54, s = .79, T = [], P = [], G = [], M = [], i;
      for (i = 0; i < 8; i++) {
        var a = (i * 45 - 90) * Math.PI / 180, a2 = ((i + .5) * 45 - 90) * Math.PI / 180;
        T.push([t * Math.cos(a), t * Math.sin(a)]); G.push([Math.cos(a), Math.sin(a)]);
        P.push([s * Math.cos(a2), s * Math.sin(a2)]); M.push([Math.cos(a2), Math.sin(a2)]);
      }
      F.push({ p: T.slice(), k: 'table' });
      for (i = 0; i < 8; i++) {
        var j = (i + 1) % 8, h = (i + 7) % 8;
        F.push({ p: [T[i], T[j], P[i]], k: 'star' });
        F.push({ p: [T[i], P[i], G[i], P[h]], k: 'bezel' });
        F.push({ p: [P[i]].concat(arc(i * 45, (i + .5) * 45)), k: 'girdle' });
        F.push({ p: [P[i]].concat(arc((i + .5) * 45, (i + 1) * 45)), k: 'girdle' });
      }
      return F;
    }
    function rose() {
      var F = [], A = [], G = [], i;
      for (i = 0; i < 6; i++) { var a = (i * 60 - 90) * Math.PI / 180; A.push([.5 * Math.cos(a), .5 * Math.sin(a)]); }
      for (i = 0; i < 12; i++) { var b = (i * 30 - 90) * Math.PI / 180; G.push([Math.cos(b), Math.sin(b)]); }
      for (i = 0; i < 6; i++) {
        var j = (i + 1) % 6;
        F.push({ p: [[0, 0], A[i], A[j]], k: 'star' });
        F.push({ p: [A[i], G[2 * i], G[2 * i + 1]], k: 'girdle' });
        F.push({ p: [A[i], G[2 * i + 1], A[j]], k: 'bezel' });
        F.push({ p: [A[j], G[2 * i + 1], G[(2 * i + 2) % 12]], k: 'girdle' });
      }
      return F;
    }
    function steps() {                                                         /* la taille à degrés : trois gradins et la table */
      var W = .64, H = .98, C = .24, F = [], rings = [], ins = [0, .13, .25, .37], k, i;
      ins.forEach(function (d) {
        var a = W - d, b = H - d, c = Math.max(.04, C - d * .45);
        rings.push([[-a + c, -b], [a - c, -b], [a, -b + c], [a, b - c], [a - c, b], [-a + c, b], [-a, b - c], [-a, -b + c]]);
      });
      var NRM = [[0, -1], [.7, -.7], [1, 0], [.7, .7], [0, 1], [-.7, .7], [-1, 0], [-.7, -.7]];
      for (k = 0; k < rings.length - 1; k++) for (i = 0; i < 8; i++) {
        var o = rings[k], n = rings[k + 1], j = (i + 1) % 8;
        F.push({ p: [o[i], o[j], n[j], n[i]], k: 'step', n: NRM[i], r: k });
      }
      F.push({ p: rings[rings.length - 1], k: 'table' });
      return F;
    }
    function warp(F, fn) { F.forEach(function (f) { f.p = f.p.map(fn); }); return F; }
    function superR(phi, n) { var c = Math.abs(Math.cos(phi)), s = Math.abs(Math.sin(phi)); return Math.pow(Math.pow(c, n) + Math.pow(s, n), -1 / n); }
    function facets(cut) {
      if (cut === 'rose') return rose();
      if (cut === 'emeraude') return steps();
      var F = brilliant();
      if (cut === 'ovale') return warp(F, function (q) { return [q[0] * .76, q[1]]; });
      if (cut === 'coussin') return warp(F, function (q) { var r = Math.hypot(q[0], q[1]), ph = Math.atan2(q[1], q[0]), k = superR(ph, 3.1) * .86; return [Math.cos(ph) * r * k, Math.sin(ph) * r * k]; });
      if (cut === 'poire') return warp(F, function (q) { var y = q[1], w = y < 0 ? 1 - Math.pow(-y, 1.55) * .9 : 1; return [q[0] * .8 * w, y * 1.04 + .02]; });
      return F;
    }

    /* ---------- les définitions communes : hachures d'encre ---------- */
    function hatchDefs(U) {
      var d = '';
      [[3.2, .5], [2.3, .55], [1.55, .58]].forEach(function (h, i) {
        d += '<pattern id="' + U + 'h' + i + '" width="' + h[0] + '" height="' + h[0] + '" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">' +
          '<line x1="0" y1="0" x2="0" y2="' + h[0] + '" stroke="' + css(INK) + '" stroke-width="' + h[1] + '"/></pattern>';
      });
      return d;
    }
    function hatchFor(b) { return b < .26 ? 2 : b < .4 ? 1 : b < .52 ? 0 : -1; }

    /* la couleur d'une facette, selon le motif de la pierre (bicolore, changeante) */
    function baseAt(s, q) {
      var c0 = rgb(s.col[0]); if (!s.col[1]) return c0; var c1 = rgb(s.col[1]);
      if (s.mo === 'bicolore') { var t = (q[1] + .16) / .32; return mix(c0, c1, t * t * (3 - 2 * t)); }
      if (s.mo === 'change') return mix(c0, c1, (q[0] - q[1] + 1.1) / 2.2);
      return c0;
    }

    /* ---------- la pierre taillée ---------- */
    function cutSVG(s, st) {
      var U = 'g' + (++UID) + '_', R = 82, seed = rnd(hash(s.k)), defs = hatchDefs(U), body = '', top = '';
      if (s.cut === 'cabochon' || s.cut === 'perle' || s.cut === 'plaque') return smooth(s, st, U, defs);
      var F = facets(s.cut), dark = 1 - lum(rgb(s.col[0])), clear = lum(rgb(s.col[0])) > .86;
      F.forEach(function (f, i) {
        var c = cen(f.p), r = Math.hypot(c[0], c[1]) || 1, b;
        if (f.k === 'table') b = clear ? .78 : .62;
        else if (f.k === 'step') { var d = f.n[0] * L2[0] + f.n[1] * L2[1]; b = .52 + (f.r % 2 ? -.3 : .36) * d; }
        else { var dd = (c[0] / r) * L2[0] + (c[1] / r) * L2[1]; b = .5 + .3 * dd + (f.k === 'star' ? .08 : f.k === 'girdle' ? -.05 : 0); }
        b += (seed() - .5) * (clear ? .32 : .22);
        if (clear) b = .45 + (b - .5) * .9;                                   /* le diamant : des facettes grises et blanches, presque sans couleur */
        b = Math.max(.06, Math.min(.97, b));
        var P = f.p.map(function (q) { return [q[0] * R, q[1] * R]; }), base = baseAt(s, c), two = f.k === 'table' && s.col[1] && st !== 'en';
        if (two) {                                                             /* bicolore ou changeante : la table passe d'une couleur à l'autre */
          var tg = U + 't', c0 = rgb(s.col[0]), c9 = rgb(s.col[1]), v = s.mo === 'bicolore';
          defs += '<linearGradient id="' + tg + '" x1="' + (v ? 0 : 0) + '" y1="0" x2="' + (v ? 0 : 1) + '" y2="1"><stop offset="0" stop-color="' + css(tone(c0, b + .06)) + '"/><stop offset=".44" stop-color="' + css(tone(c0, b)) + '"/><stop offset=".56" stop-color="' + css(tone(c9, b)) + '"/><stop offset="1" stop-color="' + css(tone(c9, b - .06)) + '"/></linearGradient>';
          body += '<polygon points="' + pts(P) + '" fill="url(#' + tg + ')"/>';
        } else
        if (two) {}
        else if (st === 'en') {
          var be = b - dark * .28, hh = hatchFor(be);
          body += '<polygon points="' + pts(P) + '" fill="' + css(PAPER) + '"/>';
          if (hh >= 0) body += '<polygon points="' + pts(P) + '" fill="url(#' + U + 'h' + hh + ')"/>';
        } else if (st === 'lu') {
          var gid = U + 'f' + i, c1 = tone(base, Math.min(1, b + .16)), c2 = tone(base, Math.max(0, b - .18));
          defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + css(c1) + '"/><stop offset="1" stop-color="' + css(c2) + '"/></linearGradient>';
          body += '<polygon points="' + pts(P) + '" fill="url(#' + gid + ')"/>';
        } else {
          body += '<polygon points="' + pts(P) + '" fill="' + css(tone(base, b)) + '" fill-opacity=".93"/>';
          var ha = hatchFor(b + .1); if (ha >= 0 && !clear) body += '<polygon points="' + pts(P) + '" fill="url(#' + U + 'h' + Math.min(1, ha) + ')" opacity=".55"/>';
          if (clear && b < .38) body += '<polygon points="' + pts(P) + '" fill="url(#' + U + 'h0)" opacity=".5"/>';
        }
        if (f.k === 'table' && s.cut !== 'emeraude') {                         /* le reflet de la culasse, vu au travers de la table */
          var tp = P, cc = cen(tp);
          for (var k = 0; k < tp.length; k++) {
            var a = tp[k], bq = tp[(k + 1) % tp.length], tri = [cc, a, bq], sh = k % 2 ? .14 : -.12;
            if (st === 'en') { if (k % 2) body += '<polygon points="' + pts(tri) + '" fill="url(#' + U + 'h0)" opacity=".7"/>'; }
            else body += '<polygon points="' + pts(tri) + '" fill="' + css(sh > 0 ? WHITE : [20, 16, 24]) + '" fill-opacity="' + (Math.abs(sh) * (st === 'lu' ? 1.3 : 1)) + '"/>';
          }
        }
      });
      var line = st === 'lu' ? css(mix(rgb(s.col[0]), WHITE, .7), .85) : css(INK, st === 'en' ? .95 : .82), lw = st === 'lu' ? .45 : st === 'en' ? .62 : .55;
      F.forEach(function (f) { top += '<polygon points="' + pts(f.p.map(function (q) { return [q[0] * R, q[1] * R]; })) + '" fill="none" stroke="' + line + '" stroke-width="' + lw + '" stroke-linejoin="round"/>'; });
      var outline = outlineOf(F, R);
      top += '<polygon points="' + pts(outline) + '" fill="none" stroke="' + css(INK, st === 'lu' ? .55 : .95) + '" stroke-width="' + (st === 'lu' ? .7 : 1.05) + '" stroke-linejoin="round"/>';
      if (st === 'lu') top += sparkles(F, R, seed);
      return wrap(defs, body + top);
    }
    /* le contour de la pierre : les sommets les plus éloignés du centre, rangés par angle */
    function outlineOf(F, R) {
      var all = [], seen = {};
      F.forEach(function (f) { f.p.forEach(function (q) { var k = f1(q[0] * 100) + ':' + f1(q[1] * 100); if (!seen[k]) { seen[k] = 1; all.push(q); } }); });
      var by = {}; all.forEach(function (q) { var a = Math.round(Math.atan2(q[1], q[0]) * 180 / Math.PI / 3) * 3, r = Math.hypot(q[0], q[1]); if (!by[a] || by[a][1] < r) by[a] = [q, r]; });
      var ring = Object.keys(by).map(function (a) { return [+a, by[a][0]]; }).sort(function (x, y) { return x[0] - y[0]; });
      var mx = Math.max.apply(null, ring.map(function (x) { return Math.hypot(x[1][0], x[1][1]); }));
      return ring.filter(function (x) { return Math.hypot(x[1][0], x[1][1]) > mx * .62; }).map(function (x) { return [x[1][0] * R, x[1][1] * R]; });
    }
    function sparkles(F, R, seed) {
      var out = '', n = 0;
      F.forEach(function (f) {
        if (n >= 4 || (f.k !== 'star' && f.k !== 'step' && f.k !== 'bezel') || seed() > .3) return; n++;
        var q = f.p[0], x = q[0] * R, y = q[1] * R, s = 3.4 + seed() * 3;
        out += '<path d="M' + f1(x - s) + ' ' + f1(y) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x) + ' ' + f1(y - s) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x + s) + ' ' + f1(y) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x) + ' ' + f1(y + s) + 'Q' + f1(x) + ' ' + f1(y) + ' ' + f1(x - s) + ' ' + f1(y) + 'Z" fill="#fff" fill-opacity=".92"/>';
      });
      return out;
    }
    function wrap(defs, body) { return '<svg viewBox="-100 -100 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>' + defs + '</defs>' + body + '</svg>'; }

    /* ---------- les pierres polies sans facettes : cabochon, perle, plaque ---------- */
    function smooth(s, st, U, defs) {
      var base = rgb(s.col[0]), b2 = s.col[1] ? rgb(s.col[1]) : null, seed = rnd(hash(s.k) + 11), body = '', shape, clip = U + 'c';
      function tri(k) { var d = ''; for (var i = 0; i <= 72; i++) { var a = i / 72 * 6.2832 - Math.PI / 2, r = (70 + 12 * Math.cos(3 * (a + Math.PI / 2))) * k; d += (i ? 'L' : 'M') + f1(Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r + 6); } return d + 'Z'; }
      if (s.mo === 'melon') shape = '<path d="' + tri(1) + '"/>';
      else if (s.cut === 'perle') shape = '<circle cx="0" cy="0" r="76"/>';
      else if (s.cut === 'plaque') shape = '<rect x="-60" y="-80" width="120" height="160" rx="26"/>';
      else shape = '<ellipse cx="0" cy="0" rx="64" ry="82"/>';
      defs += '<clipPath id="' + clip + '">' + shape + '</clipPath>';
      var g = U + 'r';
      if (st === 'en') {
        body += shape.replace('/>', ' fill="' + css(PAPER) + '"/>');
        defs += '<radialGradient id="' + U + 'm" cx=".68" cy=".72" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
          '<mask id="' + U + 'k">' + shape.replace('/>', ' fill="url(#' + U + 'm)"/>') + '</mask>';
        var dk = 1 - lum(base);
        body += '<g mask="url(#' + U + 'k)">' + shape.replace('/>', ' fill="url(#' + U + 'h' + (dk > .55 ? 2 : dk > .3 ? 1 : 0) + ')"/>') + '</g>';
      } else {
        var hi = st === 'lu' ? .95 : .82, lo = st === 'lu' ? .16 : .26;
        defs += '<radialGradient id="' + g + '" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="' + css(tone(base, hi)) + '"/><stop offset=".42" stop-color="' + css(tone(base, .52)) + '"/><stop offset="1" stop-color="' + css(tone(base, lo)) + '"/></radialGradient>';
        body += shape.replace('/>', ' fill="url(#' + g + ')"/>');
      }
      var inner = '';
      if (s.mo === 'melon') {                                                  /* la tranche de tourmaline melon d'eau : l'écorce verte, un liseré clair, le cœur rose */
        var c0 = rgb(s.col[0]), c1 = rgb(s.col[1]);
        [[1, c1, .42], [.9, c1, .58], [.82, [236, 232, 222], .9], [.77, c0, .5], [.6, c0, .62], [.4, c0, .72]].forEach(function (bd) {
          inner += '<path d="' + tri(bd[0]) + '" fill="' + (st === 'en' ? 'none' : css(bd[2] > .85 ? bd[1] : tone(bd[1], bd[2]))) + '" stroke="' + css(INK, st === 'en' ? .6 : .25) + '" stroke-width="' + (st === 'en' ? .5 : .35) + '"/>';
        });
      }
      else if (s.mo === 'opale') {
        var H = ['#2E8BC9', '#36B39A', '#7CC36B', '#E5B33F', '#E0644C', '#6B6FD6'];
        for (var i = 0; i < 64; i++) {
          var x = (seed() - .5) * 124, y = (seed() - .5) * 160, r = 4 + seed() * 9, ang = seed() * 3.14, pp = [];
          for (var k = 0; k < 6; k++) { var a = k / 6 * 6.283, rr = r * (k % 2 ? .55 : 1.1) * (.8 + seed() * .4); pp.push([x + Math.cos(a + ang) * rr * 1.5, y + Math.sin(a + ang) * rr * .8]); }
          var hu = H[Math.floor((Math.sin(x * .05 + y * .03) * .5 + .5) * H.length) % H.length];
          inner += st === 'en' ? '<polygon points="' + pts(pp) + '" fill="none" stroke="' + css(INK, .45) + '" stroke-width=".4"/>' : '<polygon points="' + pts(pp) + '" fill="' + hu + '" fill-opacity="' + (st === 'lu' ? .72 : .55) + '"/>';
        }
        if (st !== 'en') inner += '<rect x="-80" y="-90" width="160" height="180" fill="#F4F6F6" fill-opacity="' + (st === 'lu' ? .22 : .34) + '"/>';
      } else if (s.mo === 'veine') {
        for (var v = 0; v < 9; v++) {
          var px = (seed() - .5) * 130, py = (seed() - .5) * 170, d = 'M' + f1(px) + ' ' + f1(py);
          for (var w = 0; w < 6; w++) { px += (seed() - .5) * 34; py += (seed() - .5) * 34; d += 'L' + f1(px) + ' ' + f1(py); }
          inner += '<path d="' + d + '" fill="none" stroke="' + (st === 'en' ? css(INK, .8) : 'rgba(92,70,48,.72)') + '" stroke-width="' + f1(.6 + seed() * 1.1) + '" stroke-linejoin="round"/>';
        }
      } else if (s.mo === 'pyrite') {
        for (var q = 0; q < 70; q++) { var qx = (seed() - .5) * 125, qy = (seed() - .5) * 160, qr = .6 + seed() * 1.7; inner += '<circle cx="' + f1(qx) + '" cy="' + f1(qy) + '" r="' + f1(qr) + '" fill="' + (st === 'en' ? css(INK) : '#D9B45A') + '"/>'; }
        for (var z = 0; z < 3; z++) { var zx = (seed() - .5) * 90, zy = (seed() - .5) * 120; inner += '<path d="M' + f1(zx) + ' ' + f1(zy) + 'q' + f1(18 + seed() * 20) + ' ' + f1(-6 + seed() * 12) + ' ' + f1(36 + seed() * 20) + ' ' + f1(-4 + seed() * 8) + '" fill="none" stroke="' + (st === 'en' ? css(INK, .5) : 'rgba(235,236,240,.55)') + '" stroke-width="' + f1(1.2 + seed() * 2) + '" stroke-linecap="round"/>'; }
      } else if (s.mo === 'jade') {
        for (var m = 0; m < 14; m++) { inner += '<ellipse cx="' + f1((seed() - .5) * 110) + '" cy="' + f1((seed() - .5) * 150) + '" rx="' + f1(8 + seed() * 22) + '" ry="' + f1(6 + seed() * 16) + '" fill="' + (st === 'en' ? 'none' : css(mix(base, WHITE, .5))) + '" fill-opacity=".18"' + (st === 'en' ? ' stroke="' + css(INK, .35) + '" stroke-width=".3"' : '') + '/>'; }
      } else if (s.mo === 'lune') {
        defs += '<radialGradient id="' + U + 'l" cx=".4" cy=".34" r=".5"><stop offset="0" stop-color="#8FB8F0" stop-opacity="' + (st === 'lu' ? .85 : .6) + '"/><stop offset="1" stop-color="#8FB8F0" stop-opacity="0"/></radialGradient>';
        if (st !== 'en') inner += '<ellipse cx="-8" cy="-14" rx="58" ry="62" fill="url(#' + U + 'l)"/>';
      } else if (s.mo === 'ambre') {
        inner += '<g transform="translate(6 10) rotate(-24) scale(.9)" fill="none" stroke="' + (st === 'lu' ? 'rgba(70,40,10,.55)' : css(INK, .8)) + '" stroke-width=".7" stroke-linecap="round">' +
          '<ellipse cx="0" cy="0" rx="2.2" ry="7" fill="' + (st === 'lu' ? 'rgba(70,40,10,.55)' : css(INK, .8)) + '"/><path d="M-1 -3q-9 -9 -14 -4q4 6 14 6M1 -3q9 -9 14 -4q-4 6 -14 6M-1 2l-6 6M1 2l6 6M-1 0l-7 1M1 0l7 1M-1 -5l-4 -6M1 -5l4 -6"/></g>';
        for (var a2 = 0; a2 < 12; a2++) inner += '<circle cx="' + f1((seed() - .5) * 100) + '" cy="' + f1((seed() - .5) * 140) + '" r="' + f1(.6 + seed() * 1.4) + '" fill="' + (st === 'en' ? css(INK, .6) : 'rgba(255,236,190,.7)') + '"/>';
      } else if (s.mo === 'rubane' || s.mo === 'onyx') {
        var nb = s.mo === 'onyx' ? 2 : 13, col2 = b2 || mix(base, WHITE, .6), ph = seed() * 6;
        for (var bi = 0; bi < nb; bi++) {
          var kk = s.mo === 'onyx' ? 1 : 1 - bi / nb, ring = [];
          for (var t = 0; t < 40; t++) {
            var an = t / 40 * 6.283, wob = 1 + .07 * Math.sin(an * 3 + ph + bi * .7) + .05 * Math.sin(an * 5 - ph);
            ring.push([Math.cos(an) * 58 * kk * wob + (s.mo === 'onyx' ? 0 : 6 * (1 - kk)), Math.sin(an) * 78 * kk * wob - (s.mo === 'onyx' ? (bi ? -46 : 46) : 4 * (1 - kk))]);
          }
          if (s.mo === 'onyx') { var yb = bi ? 44 : -48; inner += '<path d="M-70 ' + yb + 'C-30 ' + (yb - 8) + ' 20 ' + (yb + 9) + ' 70 ' + (yb - 3) + '" fill="none" stroke="' + (st === 'en' ? css(INK, .6) : css(col2, .9)) + '" stroke-width="' + (st === 'en' ? .6 : 4.5) + '"/>'; continue; }
          inner += '<polygon points="' + pts(ring) + '" fill="' + (st === 'en' ? 'none' : css(bi % 2 ? col2 : tone(base, .38 + (bi % 3) * .1), .55)) + '" stroke="' + (st === 'en' ? css(INK, .55) : css(tone(base, .2), .35)) + '" stroke-width="' + (st === 'en' ? .45 : .4) + '"/>';
        }
      }
      if (inner) body += '<g clip-path="url(#' + clip + ')">' + inner + '</g>';
      if (st === 'aq') {
        defs += '<radialGradient id="' + U + 'm2" cx=".72" cy=".78" r=".62"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="' + U + 'k2">' + shape.replace('/>', ' fill="url(#' + U + 'm2)"/>') + '</mask>';
        body += '<g mask="url(#' + U + 'k2)" opacity=".42">' + shape.replace('/>', ' fill="url(#' + U + 'h1)"/>') + '</g>';
      }
      if (st !== 'en') {                                                       /* l'éclat du poli */
        var hl = s.cut === 'perle' ? '<ellipse cx="-24" cy="-28" rx="18" ry="12" fill="#fff" fill-opacity="' + (st === 'lu' ? .85 : .6) + '" transform="rotate(-35 -24 -28)"/>'
          : '<ellipse cx="-22" cy="-40" rx="' + (s.cut === 'plaque' ? 22 : 17) + '" ry="10" fill="#fff" fill-opacity="' + (st === 'lu' ? .7 : .42) + '" transform="rotate(-28 -22 -40)"/>';
        body += hl;
        if (s.cut === 'perle') { defs += '<radialGradient id="' + U + 'o" cx=".7" cy=".75" r=".6"><stop offset="0" stop-color="#F3C6CF" stop-opacity=".55"/><stop offset="1" stop-color="#F3C6CF" stop-opacity="0"/></radialGradient>'; body += '<circle cx="0" cy="0" r="76" fill="url(#' + U + 'o)"/>'; }
      } else body += '<path d="M-36 -46q12 -18 34 -22" fill="none" stroke="' + css(INK, .7) + '" stroke-width=".6"/>';
      body += shape.replace('/>', ' fill="none" stroke="' + css(INK, st === 'lu' ? .45 : .95) + '" stroke-width="' + (st === 'lu' ? .7 : 1.05) + '"/>');
      return wrap(defs, body);
    }

    /* ---------- le cristal brut, en perspective ---------- */
    function ring(n, r, y, a0, rx) { var o = []; for (var i = 0; i < n; i++) { var a = a0 + i * 2 * Math.PI / n; o.push([Math.cos(a) * r * (rx || 1), y, Math.sin(a) * r]); } return o; }
    function solid(type) {
      var V = [], F = [], i, n, A, B, C, D;
      function add(list) { var b = V.length; list.forEach(function (v) { V.push(v); }); return b; }
      function prism(a, b, n) { for (var i = 0; i < n; i++) { var j = (i + 1) % n; F.push([a + i, a + j, b + j, b + i]); } }
      function cap(a, n) { var f = []; for (var i = 0; i < n; i++) f.push(a + i); F.push(f); }
      function apex(a, n, p) { var t = add([p]); for (var i = 0; i < n; i++) F.push([a + i, a + (i + 1) % n, t]); }
      if (type === 'octaedre') { V = [[1.05, 0, 0], [-1.05, 0, 0], [0, 1.05, 0], [0, -1.05, 0], [0, 0, 1.05], [0, 0, -1.05]]; [[0, 2, 4], [4, 2, 1], [1, 2, 5], [5, 2, 0], [0, 4, 3], [4, 1, 3], [1, 5, 3], [5, 0, 3]].forEach(function (f) { F.push(f); }); }
      else if (type === 'dodecaedre') {
        var s = .52;
        V = [[2, 0, 0], [-2, 0, 0], [0, 2, 0], [0, -2, 0], [0, 0, 2], [0, 0, -2]].map(function (v) { return v.map(function (x) { return x * s; }); });
        var cube = []; [-1, 1].forEach(function (x) { [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) { cube.push([x * s, y * s, z * s]); }); }); });
        var cb = add(cube), ax = [[0, 1], [2, 3], [4, 5]];
        function cubeIdx(x, y, z) { return cb + (x > 0 ? 4 : 0) + (y > 0 ? 2 : 0) + (z > 0 ? 1 : 0); }
        for (var p = 0; p < 3; p++) for (var q = p + 1; q < 3; q++) [-1, 1].forEach(function (sp) { [-1, 1].forEach(function (sq) {
          var r3 = 3 - p - q, va = ax[p][sp > 0 ? 0 : 1], vb = ax[q][sq > 0 ? 0 : 1], c1 = [0, 0, 0], c2 = [0, 0, 0]; c1[p] = sp; c1[q] = sq; c1[r3] = 1; c2[p] = sp; c2[q] = sq; c2[r3] = -1;
          F.push([va, cubeIdx(c1[0], c1[1], c1[2]), vb, cubeIdx(c2[0], c2[1], c2[2])]);
        }); });
      }
      else if (type === 'prisme_hex') { A = add(ring(6, .56, 1.05, 0)); B = add(ring(6, .56, -1.05, 0)); prism(A, B, 6); cap(A, 6); cap(B, 6); }
      else if (type === 'tonnelet' || type === 'tabulaire') {
        var tb = type === 'tabulaire', h1 = tb ? .32 : .62, h2 = tb ? .46 : 1.05, r1 = tb ? .95 : .64, r2 = tb ? .7 : .3;
        A = add(ring(6, r1, h1, 0)); B = add(ring(6, r1, -h1, 0)); C = add(ring(6, r2, h2, 0)); D = add(ring(6, r2, -h2, 0));
        prism(A, B, 6); prism(C, A, 6); prism(B, D, 6); cap(C, 6); cap(D, 6);
      }
      else if (type === 'prisme_trig') {
        var tr = []; for (i = 0; i < 9; i++) { var an = i * 40 * Math.PI / 180, rr = .5 + .1 * Math.cos(3 * an); tr.push([Math.cos(an) * rr, 0, Math.sin(an) * rr]); }
        A = add(tr.map(function (v) { return [v[0], 1.0, v[2]]; })); B = add(tr.map(function (v) { return [v[0], -1.05, v[2]]; })); prism(A, B, 9); apex(A, 9, [0, 1.32, 0]); cap(B, 9);
      }
      else if (type === 'quartz') { A = add(ring(6, .5, .5, 0)); B = add(ring(6, .5, -1.1, 0)); prism(A, B, 6); apex(A, 6, [0, 1.25, 0]); cap(B, 6); }
      else if (type === 'prisme_ortho') {
        var oc = [[.66, 0, 0], [.44, 0, .3], [0, 0, .4], [-.44, 0, .3], [-.66, 0, 0], [-.44, 0, -.3], [0, 0, -.4], [.44, 0, -.3]];
        A = add(oc.map(function (v) { return [v[0], .62, v[2]]; })); B = add(oc.map(function (v) { return [v[0], -1.05, v[2]]; })); C = add(oc.map(function (v) { return [v[0] * .42, 1.05, v[2] * .42]; }));
        prism(A, B, 8); prism(C, A, 8); cap(C, 8); cap(B, 8);
      }
      else if (type === 'bipyr_tetra') { A = add(ring(4, .52, .55, Math.PI / 4)); B = add(ring(4, .52, -.55, Math.PI / 4)); prism(A, B, 4); apex(A, 4, [0, 1.15, 0]); var bt = add([[0, -1.15, 0]]); for (i = 0; i < 4; i++) F.push([B + (i + 1) % 4, B + i, bt]); }
      /* chaque face tournée vers l'extérieur */
      F = F.map(function (f) {
        var c = [0, 0, 0]; f.forEach(function (k) { c[0] += V[k][0]; c[1] += V[k][1]; c[2] += V[k][2]; }); c = c.map(function (x) { return x / f.length; });
        var nn = newell(f.map(function (k) { return V[k]; })); return nn[0] * c[0] + nn[1] * c[1] + nn[2] * c[2] < 0 ? f.slice().reverse() : f;
      });
      return { V: V, F: F };
    }
    function newell(P) { var n = [0, 0, 0]; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); } var l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l]; }
    function crystalSVG(s, st) {
      var U = 'c' + (++UID) + '_', defs = hatchDefs(U), body = '', base = rgb(s.col[0]);
      if (s.cr === 'galet' || s.cr === 'branche' || s.cr === 'grappe' || s.cr === 'geode' || s.cr === 'perles') return organic(s, st, U, defs);
      var S = solid(s.cr), yaw = (s.cr === 'octaedre' ? 21 : 32) * Math.PI / 180, pit = (s.cr === 'octaedre' ? 13 : s.cr === 'dodecaedre' ? 20 : s.cr === 'tabulaire' ? 26 : 23) * Math.PI / 180, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
      var P = S.V.map(function (v) { var x = v[0] * cy + v[2] * sy, z1 = -v[0] * sy + v[2] * cy, y = v[1] * cp - z1 * sp, z = v[1] * sp + z1 * cp; return [x, y, z]; });
      var Lv = [-.45, .58, .68], ll = Math.hypot(Lv[0], Lv[1], Lv[2]); Lv = Lv.map(function (x) { return x / ll; });
      var faces = [];
      S.F.forEach(function (f) { var n = newell(f.map(function (k) { return P[k]; })); if (n[2] <= .02) return; var z = 0; f.forEach(function (k) { z += P[k][2]; }); faces.push({ f: f, n: n, z: z / f.length }); });
      faces.sort(function (a, b) { return a.z - b.z; });
      var K = 66, clear = lum(base) > .86, dark = 1 - lum(base), line = st === 'lu' ? css(mix(base, WHITE, .65), .9) : css(INK, .9);
      faces.forEach(function (o, i) {
        var b = .3 + .62 * Math.max(0, o.n[0] * Lv[0] + o.n[1] * Lv[1] + o.n[2] * Lv[2]); if (clear) b = .42 + (b - .5) * .8;
        var p2 = o.f.map(function (k) { return [P[k][0] * K, -P[k][1] * K]; }), cbase = baseAt(s, [P[o.f[0]][0], -P[o.f[0]][1]]);
        if (st === 'en') { body += '<polygon points="' + pts(p2) + '" fill="' + css(PAPER) + '"/>'; var hh = hatchFor(b - dark * .25); if (hh >= 0) body += '<polygon points="' + pts(p2) + '" fill="url(#' + U + 'h' + hh + ')"/>'; }
        else if (st === 'lu') { var gid = U + 'f' + i; defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + css(tone(cbase, Math.min(1, b + .14))) + '"/><stop offset="1" stop-color="' + css(tone(cbase, Math.max(0, b - .14))) + '"/></linearGradient>'; body += '<polygon points="' + pts(p2) + '" fill="url(#' + gid + ')"/>'; }
        else { body += '<polygon points="' + pts(p2) + '" fill="' + css(tone(cbase, b)) + '" fill-opacity=".9"/>'; var ha = hatchFor(b + .08); if (ha >= 0) body += '<polygon points="' + pts(p2) + '" fill="url(#' + U + 'h' + Math.min(1, ha) + ')" opacity=".5"/>'; }
        body += '<polygon points="' + pts(p2) + '" fill="none" stroke="' + line + '" stroke-width="' + (st === 'lu' ? .55 : .8) + '" stroke-linejoin="round"/>';
      });
      return wrap(defs, body);
    }
    /* les matières sans cristal : galet poli, branche de corail, grappe de malachite, géode d'agate, perles */
    function blob(seed, rx, ry, n, j) { var p = []; for (var i = 0; i < n; i++) { var a = i / n * 6.283, r = 1 + (seed() - .5) * j; p.push([Math.cos(a) * rx * r, Math.sin(a) * ry * r]); } return p; }
    function smoothPath(p) {
      var d = '', n = p.length;
      for (var i = 0; i < n; i++) {
        var p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
        if (!i) d += 'M' + f1(p1[0]) + ' ' + f1(p1[1]);
        d += 'C' + f1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + f1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + f1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f1(p2[0]) + ' ' + f1(p2[1]);
      }
      return d + 'Z';
    }
    function shaded(d, base, st, U, key) {
      var o = '';
      if (st === 'en') {
        o += '<path d="' + d + '" fill="' + css(PAPER) + '"/>';
        o += '<radialGradient id="' + U + key + 'm" cx=".7" cy=".75" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="' + U + key + 'k"><path d="' + d + '" fill="url(#' + U + key + 'm)"/></mask>';
        o += '<path d="' + d + '" fill="url(#' + U + 'h' + (1 - lum(base) > .5 ? 2 : 1) + ')" mask="url(#' + U + key + 'k)"/>';
      } else {
        o += '<radialGradient id="' + U + key + '" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="' + css(tone(base, st === 'lu' ? .9 : .78)) + '"/><stop offset=".5" stop-color="' + css(tone(base, .5)) + '"/><stop offset="1" stop-color="' + css(tone(base, st === 'lu' ? .2 : .28)) + '"/></radialGradient>';
        o += '<path d="' + d + '" fill="url(#' + U + key + ')"/>';
        if (st === 'aq') o += '<radialGradient id="' + U + key + 'm" cx=".72" cy=".78" r=".66"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="' + U + key + 'k"><path d="' + d + '" fill="url(#' + U + key + 'm)"/></mask><path d="' + d + '" fill="url(#' + U + 'h1)" mask="url(#' + U + key + 'k)" opacity=".45"/>';
      }
      return o + '<path d="' + d + '" fill="none" stroke="' + css(INK, st === 'lu' ? .45 : .9) + '" stroke-width="' + (st === 'lu' ? .6 : .9) + '"/>';
    }
    function organic(s, st, U, defs) {
      var base = rgb(s.col[0]), seed = rnd(hash(s.k) + 5), body = '';
      if (s.cr === 'perles') {
        [[-24, 14, 30], [26, 20, 24], [4, -30, 21]].forEach(function (c, i) { var d = 'M' + (c[0] - c[2]) + ' ' + c[1] + 'a' + c[2] + ' ' + c[2] + ' 0 1 0 ' + (2 * c[2]) + ' 0a' + c[2] + ' ' + c[2] + ' 0 1 0 ' + (-2 * c[2]) + ' 0Z'; body += shaded(d, base, st, U, 'p' + i); if (st !== 'en') body += '<ellipse cx="' + (c[0] - c[2] * .35) + '" cy="' + (c[1] - c[2] * .4) + '" rx="' + (c[2] * .26) + '" ry="' + (c[2] * .16) + '" fill="#fff" fill-opacity=".75"/>'; });
      } else if (s.cr === 'grappe') {
        [[-28, 18, 24], [10, 26, 28], [34, -4, 20], [-6, -16, 26], [-34, -20, 16], [20, -34, 16]].forEach(function (c, i) { var d = 'M' + (c[0] - c[2]) + ' ' + c[1] + 'a' + c[2] + ' ' + c[2] + ' 0 1 0 ' + (2 * c[2]) + ' 0a' + c[2] + ' ' + c[2] + ' 0 1 0 ' + (-2 * c[2]) + ' 0Z'; body += shaded(d, base, st, U, 'b' + i); });
      } else if (s.cr === 'branche') {
        var segs = [];
        (function br(x, y, a, len, w, depth) {
          var x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; segs.push([x, y, x2, y2, w]);
          if (depth > 4) return;
          br(x2, y2, a - .38 - seed() * .32, len * .76, w * .74, depth + 1); if (seed() > .18) br(x2, y2, a + .36 + seed() * .32, len * .72, w * .72, depth + 1);
        })(-4, 88, -Math.PI / 2 + .06, 40, 15, 0);
        var col = st === 'en' ? css(INK) : css(tone(base, .45));
        segs.forEach(function (g) { body += '<line x1="' + f1(g[0]) + '" y1="' + f1(g[1]) + '" x2="' + f1(g[2]) + '" y2="' + f1(g[3]) + '" stroke="' + col + '" stroke-width="' + f1(g[4] + (st === 'en' ? 1.4 : 0)) + '" stroke-linecap="round"/>'; });
        segs.forEach(function (g) { body += '<line x1="' + f1(g[0]) + '" y1="' + f1(g[1]) + '" x2="' + f1(g[2]) + '" y2="' + f1(g[3]) + '" stroke="' + (st === 'en' ? css(PAPER) : css(tone(base, st === 'lu' ? .78 : .62))) + '" stroke-width="' + f1(Math.max(.6, g[4] * (st === 'en' ? 1 : .45))) + '" stroke-linecap="round"/>'; });
      } else if (s.cr === 'geode') {
        var outer = blob(seed, 78, 64, 14, .16), d0 = smoothPath(outer);
        body += '<path d="' + d0 + '" fill="' + (st === 'en' ? css(PAPER) : css(tone(rgb('#7D7468'), .55))) + '" stroke="' + css(INK, .9) + '" stroke-width=".9"/>';
        var b2 = s.col[1] ? rgb(s.col[1]) : mix(base, WHITE, .6);
        for (var i = 1; i < 9; i++) { var k = 1 - i * .1, d = smoothPath(outer.map(function (q) { return [q[0] * k, q[1] * k]; })); body += '<path d="' + d + '" fill="' + (st === 'en' ? 'none' : css(i % 2 ? b2 : tone(base, .4 + (i % 3) * .08))) + '" stroke="' + css(INK, st === 'en' ? .55 : .3) + '" stroke-width=".45"/>'; }
        for (var q = 0; q < 26; q++) { var a = q / 26 * 6.283, r0 = 13, x = Math.cos(a) * r0, y = Math.sin(a) * r0 * .8; body += '<polygon points="' + pts([[x, y], [x + Math.cos(a + 1.9) * 5, y + Math.sin(a + 1.9) * 5], [x * .4, y * .4]]) + '" fill="' + (st === 'en' ? 'none' : 'rgba(255,255,255,.55)') + '" stroke="' + css(INK, .5) + '" stroke-width=".35"/>'; }
      } else {
        var p = blob(seed, 70, 54, 11, .22), d1 = smoothPath(p);
        body += shaded(d1, base, st, U, 'g');
        if (st !== 'en') body += '<ellipse cx="-24" cy="-20" rx="16" ry="8" fill="#fff" fill-opacity="' + (st === 'lu' ? .55 : .3) + '" transform="rotate(-24 -24 -20)"/>';
        if (s.mo === 'pyrite' && st !== 'en') for (var z = 0; z < 26; z++) body += '<circle cx="' + f1((seed() - .5) * 110) + '" cy="' + f1((seed() - .5) * 80) + '" r="' + f1(.6 + seed()) + '" fill="#D9B45A"/>';
        if (s.mo === 'veine') for (var v = 0; v < 5; v++) { var vx = (seed() - .5) * 90, vy = (seed() - .5) * 60; body += '<path d="M' + f1(vx) + ' ' + f1(vy) + 'l' + f1((seed() - .5) * 40) + ' ' + f1((seed() - .5) * 30) + 'l' + f1((seed() - .5) * 30) + ' ' + f1((seed() - .5) * 30) + '" fill="none" stroke="' + (st === 'en' ? css(INK, .7) : 'rgba(92,70,48,.6)') + '" stroke-width=".8"/>'; }
      }
      return wrap(defs, body);
    }
    return { cut: cutSVG, crystal: crystalSVG };
  })();

  /* =====================================================================
     SÉRIE 11 : l'encyclopédie et le lexique des pierres (218 à 243).
     Deux pages de la revue, ouvertes depuis la barre : elles prennent la place de la une sous l'en-tête,
     le pied de page restant en place. Les notices sont écrites en français.
     ===================================================================== */
  var SAV = {"fam":[],"grp":[],"enc":[],"pie":[],"pl":{}};
  var EK = {}, PK = {}, FAMN = {}, GRPN = {};
  (SAV.enc || []).forEach(function (e) { EK[e.k] = e; });
  (SAV.pie || []).forEach(function (p) { PK[p.k] = p; });
  (SAV.fam || []).forEach(function (f) { FAMN[f[0]] = f[1]; });
  (SAV.grp || []).forEach(function (g) { GRPN[g[0]] = g[1]; });
  var T11 = {
    fr: { enc: 'Encyclopédie', encSub: 'Les mots de la parure', pie: 'Lexique des pierres', pieS: 'Pierres', pieSub: 'Les pierres de la parure, de la plus dure à la plus tendre', sav: 'Savoirs', see: 'Voir aussi', stones: 'Les pierres', inEnc: 'Dans l’encyclopédie', atlas: 'Sur l’atlas', hard: 'Dureté', sys: 'Système', gis: 'Gisements', jewel: 'Un joyau', search: 'Chercher un mot', day: 'Le mot du jour', read: 'Lire la notice', allP: 'Tout le lexique', allE: 'Toute l’encyclopédie', nE: 'notices', nP: 'pierres', none: 'Aucun mot ne répond à cette recherche.', note: '', name: 'Pierre', sp: 'Espèce', plate: 'Planche I', plateT: 'Les pierres de la parure', soft: 'tendre', hardW: 'dure', close: 'Fermer', mohs: 'Échelle de Mohs' },
    en: { enc: 'Encyclopaedia', encSub: 'The words of adornment', pie: 'Lexicon of stones', pieS: 'Stones', pieSub: 'The stones of adornment, from the hardest to the softest', sav: 'Knowledge', see: 'See also', stones: 'Stones', inEnc: 'In the encyclopaedia', atlas: 'On the atlas', hard: 'Hardness', sys: 'System', gis: 'Deposits', jewel: 'A jewel', search: 'Find a word', day: 'Word of the day', read: 'Read the entry', allP: 'The whole lexicon', allE: 'The whole encyclopaedia', nE: 'entries', nP: 'stones', none: 'No word matches this search.', note: 'Entries are in French for now.', name: 'Stone', sp: 'Species', plate: 'Plate I', plateT: 'The stones of adornment', soft: 'soft', hardW: 'hard', close: 'Close', mohs: 'Mohs scale' },
    it: { enc: 'Enciclopedia', encSub: 'Le parole dell’ornamento', pie: 'Lessico delle pietre', pieS: 'Pietre', pieSub: 'Le pietre dell’ornamento, dalla più dura alla più tenera', sav: 'Saperi', see: 'Vedi anche', stones: 'Le pietre', inEnc: 'Nell’enciclopedia', atlas: 'Sull’atlante', hard: 'Durezza', sys: 'Sistema', gis: 'Giacimenti', jewel: 'Un gioiello', search: 'Cerca una parola', day: 'La parola del giorno', read: 'Leggi la voce', allP: 'Tutto il lessico', allE: 'Tutta l’enciclopedia', nE: 'voci', nP: 'pietre', none: 'Nessuna parola corrisponde alla ricerca.', note: 'Le voci sono in francese per ora.', name: 'Pietra', sp: 'Specie', plate: 'Tavola I', plateT: 'Le pietre dell’ornamento', soft: 'tenera', hardW: 'dura', close: 'Chiudi', mohs: 'Scala di Mohs' },
    zh: { enc: '百科', encSub: '饰物之词', pie: '宝石词汇', pieS: '宝石', pieSub: '饰物之石，由硬至软', sav: '知识', see: '另见', stones: '宝石', inEnc: '见百科', atlas: '见地图集', hard: '硬度', sys: '晶系', gis: '产地', jewel: '名珍', search: '查找词条', day: '今日一词', read: '阅读词条', allP: '全部宝石', allE: '全部词条', nE: '条', nP: '种', none: '没有符合的词条。', note: '词条暂为法文。', name: '宝石', sp: '矿种', plate: '图版一', plateT: '饰物之石', soft: '软', hardW: '硬', close: '关闭', mohs: '莫氏硬度' }
  };
  function t11() { return T11[L()] || T11.fr; }
  function tl11(o) { return o ? (o[L()] || o.fr) : ''; }
  function esc11(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fold11(t) { t = String(t || '').toLowerCase(); return t.normalize ? t.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : t; }
  function first11(t) { var m = String(t).match(/^.+?[.!?](?=\s|$)/); return m ? m[0] : t; }
  function on11() { return cmp === 0 && !!SAV.enc; }
  function sg11(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function ss11(k, v) { try { if (v) sessionStorage.setItem(k, v); else sessionStorage.removeItem(k); } catch (e) {} }
  var PG = { pg: sg11('taoa-mep-pg'), k: sg11('taoa-mep-pgk') };
  function acc11() { return isOn(219) ? 'tete' : isOn(221) ? 'sav' : isOn(218) ? 'part' : 'barre'; }
  function encL() { return isOn(222) ? 'dict' : isOn(223) ? 'fam' : isOn(225) ? 'cart' : 'index'; }
  function pieL() { return isOn(232) ? 'mohs' : isOn(233) ? 'nuan' : isOn(234) ? 'reg' : isOn(235) ? 'planche' : 'vitrine'; }
  function imgSt() { return isOn(237) ? 'en' : isOn(238) ? 'lu' : 'aq'; }
  function encSorted() { return (SAV.enc || []).slice().sort(function (a, b) { return a.m.localeCompare(b.m, 'fr'); }); }
  function dayWord() { var E = encSorted(), d = Math.floor((Date.now() + 36e5) / 864e5); return E[(d * 17) % E.length]; }
  var GC = {};                                                              /* les dessins, gardés une fois tracés */
  function gemCut(p) { var k = 'c' + imgSt() + p.k; return GC[k] || (GC[k] = GEM.cut(p, imgSt())); }
  function gemCry(p) { var k = 'x' + imgSt() + p.k; return GC[k] || (GC[k] = GEM.crystal(p, imgSt())); }
  function plName(k) { if (SAV.pl && SAV.pl[k]) return SAV.pl[k]; var P = window.PL || [], i; for (i = 0; i < P.length; i++) if (P[i].k === k) return P[i].n; return ''; }

  /* ---------- les entrées dans la barre, le menu ou l'en-tête ---------- */
  var navObs = null;
  function navLinks11() {
    var bar = nav.querySelector('.hd-2'), menu = nav.querySelector('.hd-m'), hd1 = nav.querySelector('.hd-1'), T = t11(), mode = acc11(), want = on11();
    var sig = want ? [L(), mode].join('|') : '';
    var have = nav.querySelectorAll('.mp11-l');
    if (want && have.length && nav.dataset.mp11 === sig && (mode === 'tete' || (bar && bar.querySelector('.mp11-l'))) && (!menu || menu.querySelector('.mp11-ml'))) { act11(); return; }
    each(have, function (a) { if (a.parentNode) a.parentNode.removeChild(a); });
    nav.dataset.mp11 = sig; if (!want || !bar) return;
    var items = mode === 'sav' ? [['sav', T.sav]] : [['enc', T.enc], ['pie', T.pieS]];
    function mk(it, cls) { var a = el('a', 'mp11-l ' + cls, it[1]); a.href = '#' + it[0]; a.dataset.sec = 'mp-' + it[0]; a.dataset.mpPg = it[0]; return a; }
    if (mode === 'tete') { var g = el('span', 'mp11-l mp11-th'); items.forEach(function (it, i) { if (i) g.appendChild(el('i', '', '·')); g.appendChild(mk(it, 'mp11-tl')); }); if (hd1) hd1.appendChild(g); }
    else items.forEach(function (it, i) { var a = mk(it, mode === 'part' ? 'mp11-it' + (i ? '' : ' mp11-first') : 'mp11-bl'); bar.appendChild(a); });
    if (menu) { var ref = menu.querySelector('.tb-l'); items.forEach(function (it) { menu.insertBefore(mk(it, 'mp11-ml'), ref); }); }
    act11();
  }
  function act11() {
    var cur = PG.pg && on11() ? (acc11() === 'sav' ? 'sav' : PG.pg) : '';
    each(nav.querySelectorAll('a.mp11-l, .mp11-th a'), function (a) { a.classList.toggle('mp11-cur', !!cur && a.dataset.mpPg === cur); });
    var bar = nav.querySelector('.hd-2'), ca = bar && bar.querySelector('a.mp11-cur');           /* sur téléphone, la barre défile jusqu'à l'entrée ouverte */
    if (ca && bar.scrollWidth > bar.clientWidth + 4) bar.scrollLeft = Math.max(0, ca.offsetLeft - 16);
  }
  function watchNav11() {
    var bar = nav.querySelector('.hd-2'), menu = nav.querySelector('.hd-m'); if (!bar || navObs || !window.MutationObserver) return;
    navObs = new MutationObserver(function () { if (on11() && ((acc11() !== 'tete' && !bar.querySelector('.mp11-l')) || (menu && !menu.querySelector('.mp11-ml')))) { nav.dataset.mp11 = ''; navLinks11(); } });
    navObs.observe(bar, { childList: true }); if (menu) navObs.observe(menu, { childList: true });
  }
  function closeMenu11() { var m = nav.querySelector('.hd-m'), b = nav.querySelector('.hd-b'); if (m) m.classList.remove('open'); if (b) b.setAttribute('aria-expanded', 'false'); }

  /* ---------- ouvrir, fermer, aller à une notice ---------- */
  function openPg(pg, k) {
    if (pg === 'sav') pg = PG.pg === 'pie' ? 'pie' : 'enc';
    PG.pg = pg; PG.k = k || ''; ss11('taoa-mep-pg', pg); ss11('taoa-mep-pgk', PG.k);
    if (isArt()) { var f = host.querySelector('.pv-nv a[data-front]'); PG.wait = 1; if (f) { f.dataset.mpKeep = '1'; bypass = true; try { f.click(); } finally { bypass = false; } } }   /* le retour à la une, sans fondu, ne referme pas la page */
    render11(true); window.scrollTo(0, 0);
  }
  function closePg() { if (!PG.pg) return; PG.pg = ''; PG.k = ''; ss11('taoa-mep-pg', ''); ss11('taoa-mep-pgk', ''); render11(); }
  function goEntry(pg, k) {
    if (PG.pg !== pg || !pgEl) { openPg(pg, k); return; }
    PG.k = k; ss11('taoa-mep-pgk', k); select11(true);
  }
  function toAtlas(k) {
    closePg();
    if (isArt()) { var f = host.querySelector('.pv-nv a[data-front]'); if (f) f.click(); }
    setTimeout(function () {
      var t = host.querySelector('.tg'); if (!t) return;
      window.scrollTo({ top: Math.max(0, t.getBoundingClientRect().top + window.scrollY - NAVH - 18), behavior: RM ? 'auto' : 'smooth' });
      var t0 = Date.now(), done = 0;                                            /* le moteur du globe se charge quand l'atlas reparaît : on lui donne le lieu dès qu'il est là */
      (function wait() {
        if (PG.pg || Date.now() - t0 > 15000) return; var P = window.PL || [], i = -1, j; for (j = 0; j < P.length; j++) if (P[j].k === k) i = j;
        if (window.__go && i >= 0) { window.__go(i); if (++done < 3) setTimeout(wait, 900); return; } setTimeout(wait, 250);
      })();   /* le globe, de nouveau visible, se recale d'abord : le lieu lui est redonné jusqu'à ce qu'il le garde */
    }, 120);
  }
  document.addEventListener('click', function (ev) {
    if (ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var t = ev.target.closest ? ev.target.closest('a,button') : null; if (!t) return; var d = t.dataset;
    if (d.mpPg) { ev.preventDefault(); ev.stopPropagation(); closeMenu11(); openPg(d.mpPg); return; }
    if (d.mpK && EK[d.mpK]) { ev.preventDefault(); ev.stopPropagation(); goEntry('enc', d.mpK); return; }
    if (d.mpP && PK[d.mpP]) { ev.preventDefault(); ev.stopPropagation(); goEntry('pie', d.mpP); return; }
    if (d.mpAt) { ev.preventDefault(); ev.stopPropagation(); toAtlas(d.mpAt); return; }
    if (d.mpSort) { ev.preventDefault(); sort11(d.mpSort); return; }
    if (PG.pg && !d.mpKeep && t.style.display !== 'none' && (d.front || d.slug || d.find || (d.sec && d.sec.indexOf('mp-') !== 0))) closePg();   /* un lien caché relance seulement un clic différé (le fondu enchaîné) */
  }, true);

  /* ---------- la page ---------- */
  var pgEl = null, pgSig = '', wasOn = false, ovObs = null;
  function ovGuard() {
    if (ovObs || !window.MutationObserver) return;
    ovObs = new MutationObserver(function () { if (!root.classList.contains('mp11-on')) return; if (root.classList.contains('ovh')) root.classList.remove('ovh'); if (nav.classList.contains('ov')) nav.classList.remove('ov'); });
    ovObs.observe(root, { attributes: true, attributeFilter: ['class'] }); ovObs.observe(nav, { attributes: true, attributeFilter: ['class'] });
  }
  function render11(force) {
    navLinks11(); watchNav11();
    var ct = host.querySelector('.pv-ct');
    if (PG.pg && isArt() && !PG.wait) { PG.pg = ''; ss11('taoa-mep-pg', ''); }
    if (!isArt()) PG.wait = 0;
    var on = on11() && !!PG.pg && !isArt();
    root.classList.toggle('mp11-on', on); root.classList.toggle('mp11-enc', on && PG.pg === 'enc'); root.classList.toggle('mp11-pie', on && PG.pg === 'pie');
    /* la couverture est masquée le temps de la page : l'en-tête quitte son état « sur l'image » (blanc) et garde l'encre et le papier */
    ovGuard(); if (on) { root.classList.remove('ovh'); nav.classList.remove('ov'); } else if (wasOn) setTimeout(function () { window.dispatchEvent(new Event('scroll')); }, 0);
    wasOn = on;
    act11();
    if (!on || !ct) { if (pgEl && pgEl.parentNode) pgEl.parentNode.removeChild(pgEl); pgEl = null; pgSig = ''; return; }
    var sig = [PG.pg, L(), acc11(), encL(), pieL(), imgSt(), isOn(226), isOn(227), isOn(228), isOn(229), isOn(230), isOn(239), isOn(240), isOn(241), isOn(242), window.innerWidth > 900 ? 1 : 0].join('|');
    if (!force && pgEl && pgEl.parentNode === ct && pgSig === sig) return;
    if (pgEl && pgEl.parentNode) pgEl.parentNode.removeChild(pgEl);
    pgEl = el('section', 'mp11 mp11-' + PG.pg + ' lay-' + (PG.pg === 'enc' ? encL() : pieL())); pgEl.id = 'mp-pg'; pgEl.setAttribute('lang', 'fr'); pgSig = sig;
    pgEl.innerHTML = PG.pg === 'enc' ? encPage() : piePage();
    var mr = ct.querySelector(':scope > .pv-mr') || ct.querySelector(':scope > .pv-mh');
    ct.insertBefore(pgEl, mr ? mr.nextSibling : ct.firstChild);
    if (isOn(228) && PG.pg === 'enc') { var si = pgEl.querySelector('.mp11-q'); if (si) si.addEventListener('input', search11); }
    if (PG.pg === 'pie' && pieL() === 'nuan') nuanHover();
    select11(false);
  }
  function header11(kind) {
    var T = t11(), h = '<header class="mp11-hd">', E = kind === 'enc';
    if (acc11() === 'sav') h += '<div class="mp11-tabs" role="tablist"><a href="#enc" data-mp-pg="enc" class="' + (E ? 'on' : '') + '">' + T.enc + '</a><a href="#pie" data-mp-pg="pie" class="' + (E ? '' : 'on') + '">' + T.pie + '</a></div>';
    h += '<div class="mp11-ti"><h1>' + (E ? T.enc : T.pie) + '</h1><p>' + (E ? T.encSub : T.pieSub) + '</p></div>';
    h += '<div class="mp11-mt"><span class="mp11-n">' + (E ? SAV.enc.length + ' ' + T.nE : SAV.pie.length + ' ' + T.nP) + '</span>';
    if (E && isOn(228)) h += '<label class="mp11-sr"><svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg><input class="mp11-q" type="search" placeholder="' + T.search + '" aria-label="' + T.search + '"></label>';
    h += '</div>';
    if (T.note) h += '<p class="mp11-nl">' + T.note + '</p>';
    return h + '</header>';
  }

  /* ---------- l'encyclopédie ---------- */
  function famList(cls) {
    var h = '';
    (SAV.fam || []).forEach(function (f) {
      var es = SAV.enc.filter(function (e) { return e.f === f[0]; }).sort(function (a, b) { return a.m.localeCompare(b.m, 'fr'); });
      h += '<section class="' + cls + '"><h3>' + esc11(tl11(f[1])) + '</h3><ul>' + es.map(function (e) { return '<li data-k="' + e.k + '"><a href="#' + e.k + '" data-mp-k="' + e.k + '">' + esc11(e.m) + '</a></li>'; }).join('') + '</ul></section>';
    });
    return h;
  }
  function stoneChip(p) { return '<a class="mp11-chip" href="#' + p.k + '" data-mp-p="' + p.k + '"><span class="im">' + gemCut(p) + '</span>' + esc11(p.n) + '</a>'; }
  function noticeHTML(e, wide) {
    var T = t11(), h = '<article class="mp11-nt' + (wide ? ' wide' : '') + '" data-k="' + e.k + '"><div class="mp11-ntm">';
    h += '<p class="mp11-fm">' + esc11(tl11(FAMN[e.f])) + '</p><h2 class="mp11-hw">' + esc11(e.m) + '</h2>';
    if (isOn(226) && e.et) h += '<p class="mp11-et">' + esc11(e.et) + '</p>';
    h += '<p class="mp11-tx">' + esc11(e.d) + '</p>';
    if (isOn(227) && e.v.length) h += '<p class="mp11-va"><span class="lb">' + T.see + '</span>' + e.v.map(function (k) { return '<a href="#' + k + '" data-mp-k="' + k + '">' + esc11(EK[k].m) + '</a>'; }).join(' <i>·</i> ') + '</p>';
    if (isOn(241) && e.at.length) h += atlasLinks(e.at);
    h += '</div>';
    var side = '';
    if (isOn(229) && e.fig) side += '<figure class="mp11-fig">' + FIG11(e) + '</figure>';
    if (e.p.length) side += '<div class="mp11-ps"><span class="lb">' + T.stones + '</span><div>' + e.p.map(function (k) { return stoneChip(PK[k]); }).join('') + '</div></div>';
    if (side) h += '<div class="mp11-nts">' + side + '</div>';
    return h + '</article>';
  }
  function atlasLinks(ks) {
    var T = t11(), a = ks.map(function (k) { var n = plName(k); return n ? '<a href="#atlas" data-mp-at="' + k + '"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><circle cx="6" cy="6" r="4.6" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="6" cy="6" r="1.7" fill="currentColor"/></svg>' + esc11(n) + '</a>' : ''; }).filter(Boolean);
    return a.length ? '<p class="mp11-at"><span class="lb">' + T.atlas + '</span>' + a.join(' ') + '</p>' : '';
  }
  function dayBlock() {
    var e = dayWord(), T = t11();
    return '<div class="mp11-dw"><p class="lb">' + T.day + '</p><a class="mp11-dwh" href="#' + e.k + '" data-mp-k="' + e.k + '">' + esc11(e.m) + '</a><p class="mp11-dwt">' + esc11(e.d) + '</p></div>';
  }
  function encPage() {
    var h = header11('enc'), L0 = encL(), E = encSorted();
    if (isOn(230)) h += dayBlock();
    if (L0 === 'dict') {
      var cur = '', body = '';
      E.forEach(function (e) {
        var c = fold11(e.m.charAt(0)).toUpperCase(); if (c !== cur) { cur = c; body += '<h3 class="mp11-lt">' + c + '</h3>'; }
        body += '<p class="mp11-de" id="mp11-e-' + e.k + '" data-k="' + e.k + '"><b>' + esc11(e.m) + '</b>' + (isOn(226) && e.et ? ' <i class="et">(' + esc11(e.et) + ')</i>' : '') + '. ' + esc11(e.d) +
          (isOn(227) && e.v.length ? ' <span class="va">' + t11().see + ' ' + e.v.map(function (k) { return '<a href="#' + k + '" data-mp-k="' + k + '">' + esc11(EK[k].m) + '</a>'; }).join(', ') + '.</span>' : '') + '</p>';
      });
      h += '<div class="mp11-dc">' + body + '</div>';
    } else if (L0 === 'fam') {
      h += '<div class="mp11-fa"><div class="mp11-fc">' + famList('mp11-fs') + '</div><div class="mp11-rd"></div></div>';
    } else if (L0 === 'cart') {
      h += '<div class="mp11-ca">' + E.map(function (e) { return '<a class="mp11-cd" href="#' + e.k + '" data-mp-k="' + e.k + '" data-k="' + e.k + '"><span class="fm">' + esc11(tl11(FAMN[e.f])) + '</span><span class="hw">' + esc11(e.m) + '</span><span class="tx">' + esc11(first11(e.d)) + '</span></a>'; }).join('') + '</div>';
    } else {
      h += '<div class="mp11-ix"><div class="mp11-li" role="navigation" aria-label="Index">' + famList('mp11-is') + '</div><div class="mp11-rd"></div></div>';
    }
    h += '<p class="mp11-none" hidden>' + t11().none + '</p>';
    return h;
  }
  function search11(ev) {
    var q = fold11(ev.target.value.replace(/^\s+|\s+$/g, '')), n = 0;
    each(pgEl.querySelectorAll('[data-k]'), function (x) {
      if (x.classList.contains('mp11-nt')) return; var e = EK[x.dataset.k]; if (!e) return;
      var ok = !q || fold11(e.m + ' ' + e.d + ' ' + (e.et || '')).indexOf(q) >= 0; x.hidden = !ok; if (ok) n++;
    });
    each(pgEl.querySelectorAll('.mp11-lt'), function (h) { var s = h.nextElementSibling, any = false; while (s && !s.classList.contains('mp11-lt')) { if (!s.hidden) any = true; s = s.nextElementSibling; } h.hidden = !any; });
    each(pgEl.querySelectorAll('.mp11-is, .mp11-fs'), function (s) { s.hidden = !s.querySelector('li:not([hidden])'); });
    var no = pgEl.querySelector('.mp11-none'); if (no) no.hidden = !!n;
  }

  /* ---------- le lexique des pierres ---------- */
  function hsl(hex) {
    var c = hex.replace('#', ''), r = parseInt(c.slice(0, 2), 16) / 255, g = parseInt(c.slice(2, 4), 16) / 255, b = parseInt(c.slice(4, 6), 16) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0, h = 0;
    if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(h * 60 + 360) % 360, s, l];
  }
  function stoneA(p, extra) { return '<a class="mp11-sa" href="#' + p.k + '" data-mp-p="' + p.k + '" data-k="' + p.k + '"' + (extra || '') + '><span class="im">' + gemCut(p) + '</span><span class="nm">' + esc11(p.n) + '</span></a>'; }
  var MOHS = [[1, 'talc'], [2, 'gypse'], [3, 'calcite'], [4, 'fluorine'], [5, 'apatite'], [6, 'orthose'], [7, 'quartz'], [8, 'topaze'], [9, 'corindon'], [10, 'diamant']];
  function piePage() {
    var h = header11('pie'), L0 = pieL(), P = SAV.pie, col = '';
    if (L0 === 'mohs') {                                                    /* l'échelle de Mohs : un degré par ligne, du plus dur au plus tendre */
      col = '<div class="mp11-mv">' + MOHS.slice().reverse().map(function (m) {
        var st = P.filter(function (p) { return p.hv != null && Math.floor(p.hv + 1e-6) === m[0]; }).sort(function (a, b) { return b.hv - a.hv; });
        return '<div class="mp11-mvr' + (st.length ? '' : ' vide') + '"><div class="dg"><b>' + m[0] + '</b><i>' + m[1] + '</i></div><div class="ss">' +
          st.map(function (p) { return '<a class="mp11-sa" href="#' + p.k + '" data-mp-p="' + p.k + '" data-k="' + p.k + '"><span class="im">' + gemCut(p) + '</span><span class="nm">' + esc11(p.n) + '</span><span class="hv">' + esc11(p.h) + '</span></a>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    } else if (L0 === 'nuan') {
      var ring = [], mid = [];
      P.forEach(function (p) { var c = hsl(p.col[0]); (c[1] < .22 || c[2] > .86 || c[2] < .12 ? mid : ring).push([p, c]); });
      ring.sort(function (a, b) { return ((a[1][0] + 350) % 360) - ((b[1][0] + 350) % 360); });
      var n = ring.length, angs = ring.map(function (r, i) { return i * 360 / n; });
      mid.sort(function (a, b) { return b[1][2] - a[1][2]; });
      var pos = function (deg, r) { var a = deg * Math.PI / 180; return ' style="left:' + (50 + Math.sin(a) * r * 44).toFixed(2) + '%;top:' + (50 - Math.cos(a) * r * 44).toFixed(2) + '%"'; };
      col = '<div class="mp11-nu"><div class="mp11-wh">' + ring.map(function (r, i) { return stoneA(r[0], pos(angs[i], 1)); }).join('') +
        mid.map(function (r, i) { return stoneA(r[0], pos(i * 360 / mid.length + 18, .5)); }).join('') +
        '<p class="mp11-nuc"></p></div></div>';
    } else if (L0 === 'reg') {
      var T = t11();
      col = '<div class="mp11-rg"><table><thead><tr><th><a href="#" data-mp-sort="n">' + T.name + '</a></th><th><a href="#" data-mp-sort="sp">' + T.sp + '</a></th><th><a href="#" data-mp-sort="hv">' + T.hard + '</a></th><th class="sy"><a href="#" data-mp-sort="sys">' + T.sys + '</a></th><th class="gi">' + T.gis + '</th></tr></thead><tbody>' +
        regRows(sortKey) + '</tbody></table></div>';
    } else if (L0 === 'planche') {
      var T2 = t11();
      col = '<div class="mp11-pl8"><div class="mp11-pf"><p class="mp11-pft">' + T2.plate + ' · <i>' + T2.plateT + '</i></p><div class="mp11-pg">' +
        P.map(function (p, i) { return '<a class="mp11-sa" href="#' + p.k + '" data-mp-p="' + p.k + '" data-k="' + p.k + '"><span class="im">' + gemCut(p) + '</span><span class="no">' + (i + 1) + '</span></a>'; }).join('') +
        '</div></div><ol class="mp11-lg">' + P.map(function (p) { return '<li data-k="' + p.k + '"><a href="#' + p.k + '" data-mp-p="' + p.k + '">' + esc11(p.n) + '</a></li>'; }).join('') + '</ol></div>';
    } else {
      var gs = {}; P.forEach(function (p) { (gs[p.g] = gs[p.g] || []).push(p); });
      col = '<div class="mp11-vt">' + (SAV.grp || []).filter(function (g) { return gs[g[0]]; }).map(function (g) { return '<section><h3>' + esc11(tl11(g[1])) + '</h3><div class="mp11-vg">' + gs[g[0]].map(function (p) { return stoneA(p); }).join('') + '</div></section>'; }).join('') + '</div>';
    }
    var wd = L0 === 'mohs' || L0 === 'planche' ? ' wide' : L0 === 'reg' ? ' reg' : '';
    return h + '<div class="mp11-pz' + wd + '"><div class="mp11-col">' + col + '</div>' + (L0 === 'reg' ? '' : '<aside class="mp11-fi" aria-live="polite"></aside>') + '</div>';
  }
  var sortKey = 'hv', sortDir = -1;
  function regRows(k) {
    var P = SAV.pie.slice().sort(function (a, b) { var x = a[k], y = b[k]; if (k === 'hv') { x = x == null ? -1 : x; y = y == null ? -1 : y; return (x - y) * sortDir; } return String(x).localeCompare(String(y), 'fr') * sortDir; });
    return P.map(function (p) { return '<tr data-k="' + p.k + '"><td><a href="#' + p.k + '" data-mp-p="' + p.k + '"><span class="im">' + gemCut(p) + '</span>' + esc11(p.n) + '</a></td><td>' + esc11(p.sp) + '</td><td class="hd">' + esc11(p.h) + '</td><td class="sy">' + esc11(p.sys) + '</td><td class="gi">' + esc11(p.gis) + '</td></tr>'; }).join('');
  }
  function sort11(k) {
    if (!pgEl) return; if (sortKey === k) sortDir = -sortDir; else { sortKey = k; sortDir = k === 'hv' ? -1 : 1; }
    var tb = pgEl.querySelector('.mp11-rg tbody'); if (tb) { tb.innerHTML = regRows(k); select11(false); }
  }
  function nuanHover() {
    var c = pgEl.querySelector('.mp11-nuc'); if (!c) return;
    each(pgEl.querySelectorAll('.mp11-wh .mp11-sa'), function (a) {
      a.addEventListener('mouseenter', function () { var p = PK[a.dataset.k]; c.textContent = p ? p.n : ''; c.classList.add('on'); });
      a.addEventListener('mouseleave', function () { var p = PK[PG.k]; c.textContent = p ? p.n : ''; });
    });
  }
  function mohsRule(p) {
    if (p.hv == null) return '';
    return '<div class="mp11-mr" aria-label="' + t11().mohs + ' ' + esc11(p.h) + '"><span class="ln"></span>' + MOHS.map(function (m) { return '<span class="tk" style="--x:' + ((m[0] - 1) / 9) + '"><b>' + m[0] + '</b></span>'; }).join('') + '<span class="pt" style="--x:' + ((p.hv - 1) / 9).toFixed(4) + '"></span><span class="cap">' + t11().mohs + '</span></div>';
  }
  function ficheHTML(p) {
    var T = t11(), h = '<article class="mp11-fh" data-k="' + p.k + '"><div class="mp11-plt"><span class="cut">' + gemCut(p) + '</span>' + (isOn(239) ? '<span class="cry">' + gemCry(p) + '</span>' : '') + '</div>';
    h += '<p class="mp11-fm">' + esc11(tl11(GRPN[p.g])) + '</p><h2 class="mp11-hw">' + esc11(p.n) + '</h2><p class="mp11-spc">' + esc11(p.sp) + '</p>';
    h += '<p class="mp11-tx">' + esc11(p.d) + '</p>';
    h += '<dl class="mp11-dl"><div><dt>' + T.hard + '</dt><dd>' + esc11(p.h) + '</dd></div><div><dt>' + T.sys + '</dt><dd>' + esc11(p.sys) + '</dd></div><div class="gi"><dt>' + T.gis + '</dt><dd>' + esc11(p.gis) + '</dd></div></dl>';
    if (isOn(240)) h += mohsRule(p);
    if (isOn(242) && p.j) h += '<p class="mp11-jw"><span class="lb">' + T.jewel + '</span>' + esc11(p.j) + '</p>';
    if (isOn(241) && p.at.length) h += atlasLinks(p.at);
    if (isOn(227)) { var back = SAV.enc.filter(function (e) { return e.p.indexOf(p.k) >= 0; }); if (back.length) h += '<p class="mp11-va"><span class="lb">' + T.inEnc + '</span>' + back.map(function (e) { return '<a href="#' + e.k + '" data-mp-k="' + e.k + '">' + esc11(e.m) + '</a>'; }).join(' <i>·</i> ') + '</p>'; }
    return h + '</article>';
  }

  /* ---------- la notice ou la fiche choisie ---------- */
  function select11(scroll) {
    if (!pgEl) return; var k = PG.k, wide = window.innerWidth > 900;
    if (PG.pg === 'enc') {
      if (!EK[k]) k = 'parure'; var L0 = encL(), e = EK[k];
      each(pgEl.querySelectorAll('[data-k]'), function (x) { x.classList.toggle('on', x.dataset.k === k); });
      each(pgEl.querySelectorAll('a[data-mp-k]'), function (a) { var li = a.closest('li'); if (li) li.classList.toggle('on', a.dataset.mpK === k); });
      if (L0 === 'dict') {
        var tgt = pgEl.querySelector('#mp11-e-' + k); if (tgt && scroll) { tgt.classList.remove('fl'); void tgt.offsetWidth; tgt.classList.add('fl'); scrollTo11(tgt); }
        return;
      }
      if (L0 === 'cart') {
        each(pgEl.querySelectorAll('.mp11-ca > .mp11-nt'), function (n) { n.parentNode.removeChild(n); });
        var cd = pgEl.querySelector('.mp11-cd[data-k="' + k + '"]'); if (!cd || !PG.k) return;
        var wrap = el('div'); wrap.innerHTML = noticeHTML(e, true); var nt = wrap.firstChild; cd.parentNode.insertBefore(nt, cd.nextSibling);
        if (scroll) scrollTo11(cd); return;
      }
      var rd = pgEl.querySelector('.mp11-rd'); if (!rd) return;
      rd.innerHTML = noticeHTML(e, L0 === 'fam'); rd.classList.remove('in'); void rd.offsetWidth; rd.classList.add('in');
      if (scroll && (!wide || L0 === 'fam')) scrollTo11(rd);
      else if (scroll && wide) { var r = rd.getBoundingClientRect(); if (r.top < NAVH || r.top > window.innerHeight * .6) scrollTo11(rd); }
    } else {
      if (!PK[k]) k = 'diamant'; var p = PK[k], fi = pgEl.querySelector('.mp11-fi');
      each(pgEl.querySelectorAll('[data-k]'), function (x) { x.classList.toggle('on', x.dataset.k === k); });
      if (pieL() === 'reg') {                                                  /* le registre ouvre la fiche dans sa ligne */
        each(pgEl.querySelectorAll('tr.mp11-rx'), function (r) { r.parentNode.removeChild(r); });
        var tr = pgEl.querySelector('.mp11-rg tr[data-k="' + k + '"]'); if (!tr || (!PG.k && !scroll)) return;
        var rx = el('tr', 'mp11-rx'), td = el('td'); td.colSpan = 5; td.innerHTML = ficheHTML(p); rx.appendChild(td); tr.parentNode.insertBefore(rx, tr.nextSibling);
        if (scroll) scrollTo11(tr); return;
      }
      if (!fi) return;
      fi.innerHTML = ficheHTML(p); fi.classList.remove('in'); void fi.offsetWidth; fi.classList.add('in');
      var c = pgEl.querySelector('.mp11-nuc'); if (c) c.textContent = p.n;
      if (scroll) { var fr = fi.getBoundingClientRect(); if (!wide || fr.top < NAVH || fr.top > window.innerHeight * .7) scrollTo11(fi); }
    }
  }
  function scrollTo11(n) { var z = zoomOf(n) || 1, r = n.getBoundingClientRect(); window.scrollTo({ top: Math.max(0, r.top + window.scrollY - NAVH - 24), behavior: RM ? 'auto' : 'smooth' }); }

  /* ---------- les figures des notices ---------- */
  function FIG11(e) {
    var f = e.fig, ink = '#3A2F26', red = '#A12C1C', hl = 'rgba(201,164,94,.34)';
    if (f === 'brillant') {
      var part = { table: 'table', couronne: 'couronne', rondiste: 'rondiste', culasse: 'culasse', colette: 'colette' }[e.k] || '';
      var W = 360, cx = 180, gy = 86, R = 120, tw = 66, ty = 44, cy2 = 196;
      var crown = 'M' + (cx - R) + ' ' + gy + 'L' + (cx - tw) + ' ' + ty + 'L' + (cx + tw) + ' ' + ty + 'L' + (cx + R) + ' ' + gy + 'Z';
      var pav = 'M' + (cx - R) + ' ' + (gy + 5) + 'L' + cx + ' ' + cy2 + 'L' + (cx + R) + ' ' + (gy + 5) + 'Z';
      var s = '<svg viewBox="-64 0 ' + (W + 128) + ' 240" role="img" aria-label="' + esc11(e.m) + '">';
      if (part === 'table') s += '<path d="M' + (cx - tw) + ' ' + ty + 'L' + (cx + tw) + ' ' + ty + 'L' + (cx + tw - 8) + ' ' + (ty + 7) + 'L' + (cx - tw + 8) + ' ' + (ty + 7) + 'Z" fill="' + hl + '"/>';
      if (part === 'couronne') s += '<path d="' + crown + '" fill="' + hl + '"/>';
      if (part === 'culasse') s += '<path d="' + pav + '" fill="' + hl + '"/>';
      if (part === 'rondiste') s += '<rect x="' + (cx - R) + '" y="' + gy + '" width="' + (2 * R) + '" height="5" fill="' + hl + '"/>';
      if (part === 'colette') s += '<circle cx="' + cx + '" cy="' + cy2 + '" r="7" fill="' + hl + '"/>';
      s += '<g fill="none" stroke="' + ink + '" stroke-width="1" stroke-linejoin="round"><path d="' + crown + '"/><rect x="' + (cx - R) + '" y="' + gy + '" width="' + (2 * R) + '" height="5"/><path d="' + pav + '"/>';
      [-.66, -.33, 0, .33, .66].forEach(function (k) { s += '<path d="M' + (cx + k * tw) + ' ' + ty + 'L' + (cx + k * R * 1.08) + ' ' + gy + '" stroke-width=".6"/>'; });
      [-.8, -.5, -.2, .2, .5, .8].forEach(function (k) { s += '<path d="M' + (cx + k * R) + ' ' + (gy + 5) + 'L' + cx + ' ' + cy2 + '" stroke-width=".55"/>'; });
      s += '</g>';
      function lab(x, y, t, ax, ay, k) { var on = part === k; return '<path d="M' + x + ' ' + y + 'L' + ax + ' ' + ay + '" stroke="' + (on ? red : ink) + '" stroke-width=".6"/><text x="' + (x + (x < cx ? -4 : 4)) + '" y="' + (y + 4) + '" text-anchor="' + (x < cx ? 'end' : 'start') + '" fill="' + (on ? red : ink) + '" font-family="EB Garamond,serif" font-style="italic" font-size="15">' + t + '</text>'; }
      s += lab(cx + 150, 26, 'table', cx + 30, ty, 'table') + lab(52, 52, 'couronne', cx - 92, 64, 'couronne') + lab(40, 92, 'rondiste', cx - R + 2, gy + 2, 'rondiste') + lab(52, 150, 'culasse', cx - 62, 140, 'culasse') + lab(cx + 64, 220, 'colette', cx + 3, cy2, 'colette');
      return s + '</svg>';
    }
    if (f === 'rose' || f === 'degres' || f === 'cabochon') {
      var ps = { k: 'fig' + f, col: [f === 'cabochon' ? '#7F9EC2' : '#EEF2F6'], cut: f === 'degres' ? 'emeraude' : f, mo: '' };
      var prof = f === 'rose' ? '<path d="M20 70L42 34L80 22L118 34L140 70Z" fill="none" stroke="' + ink + '"/><path d="M42 34L60 70M80 22L80 70M118 34L100 70M42 34L80 22L118 34" fill="none" stroke="' + ink + '" stroke-width=".6"/>'
        : f === 'cabochon' ? '<path d="M20 70C24 30 52 18 80 18C108 18 136 30 140 70Z" fill="none" stroke="' + ink + '"/><path d="M48 40q14-14 32-16" fill="none" stroke="' + ink + '" stroke-width=".6"/>'
        : '<path d="M22 50L40 36L120 36L138 50L118 88L42 88Z" fill="none" stroke="' + ink + '"/><path d="M30 43L130 43M26 50L134 50M40 36L48 50M120 36L112 50M30 64L130 64M36 76L124 76" fill="none" stroke="' + ink + '" stroke-width=".55"/>';
      return '<div class="mp11-f2"><span>' + GEM.cut(ps, 'aq') + '</span><svg viewBox="0 0 160 100" aria-hidden="true">' + prof + '</svg></div>';
    }
    if (f === 'clos' || f === 'griffes') {
      var g = '<svg viewBox="0 0 240 170" role="img" aria-label="' + esc11(e.m) + '"><g fill="none" stroke="' + ink + '" stroke-linejoin="round">';
      g += '<path d="M60 70L92 40L148 40L180 70Z" stroke-width="1"/><path d="M60 74L120 150L180 74Z" stroke-width="1"/><rect x="60" y="70" width="120" height="4" stroke-width=".8"/>';
      if (f === 'clos') g += '<path d="M52 58L52 104L188 104L188 58L180 64L180 96L60 96L60 64Z" fill="rgba(201,164,94,.45)" stroke-width="1"/>';
      else [[66, 1], [174, -1]].forEach(function (q) { g += '<path d="M' + q[0] + ' 140L' + q[0] + ' 66Q' + q[0] + ' 58 ' + (q[0] + q[1] * 10) + ' 60" fill="none" stroke="#A8843F" stroke-width="3.2" stroke-linecap="round"/>'; });
      if (f === 'griffes') g += '<path d="M66 140Q120 158 174 140" stroke="#A8843F" stroke-width="2.2"/>';
      return g + '</g></svg>';
    }
    return '';
  }

  /* ---------- à la une : le bandeau (220) ---------- */
  var bandEl = null;
  function band11() {
    var want = on11() && isOn(220) && !isArt() && !PG.pg, after = host.querySelector('.pv-ct > .pv-rs[data-rb="diamonds"]');
    var sig = want ? [L(), imgSt(), Math.floor(Date.now() / 864e5)].join('|') : '';
    if (!want || !after) { if (bandEl && bandEl.parentNode) bandEl.parentNode.removeChild(bandEl); bandEl = null; return; }
    if (bandEl && bandEl.parentNode && bandEl.previousElementSibling === after && bandEl.dataset.sig === sig) return;
    if (bandEl && bandEl.parentNode) bandEl.parentNode.removeChild(bandEl);
    var T = t11(), sel = ['diamant', 'rubis', 'saphir', 'emeraude', 'spinelle', 'perle', 'opale', 'lapis', 'tourmaline', 'demantoide'];
    bandEl = el('section', 'mp11-band'); bandEl.dataset.sig = sig; bandEl.setAttribute('lang', 'fr');
    bandEl.innerHTML = '<div class="mp11-bp"><div class="mp11-bh"><h2><a href="#pie" data-mp-pg="pie">' + T.pie + '</a></h2><a class="mp11-more" href="#pie" data-mp-pg="pie">' + T.allP + '<i>→</i></a></div><div class="mp11-br">' +
      sel.map(function (k) { return stoneA(PK[k]); }).join('') + '</div></div>' + '<div class="mp11-bw">' + dayBlock() + '<a class="mp11-more" href="#enc" data-mp-pg="enc">' + T.allE + '<i>→</i></a></div>';
    after.parentNode.insertBefore(bandEl, after.nextSibling);
  }

  /* ---------- dans les essais : les mots de l'encyclopédie (243) ---------- */
  var TERMS = null;
  function terms11() {
    if (TERMS) return TERMS; TERMS = [];
    (SAV.enc || []).forEach(function (e) { if (e.k === 'parure' || e.k === 'table' || e.k === 'couronne' || e.k === 'or' || e.k === 'feux') return; TERMS.push({ w: e.m, k: e.k, t: 'k' }); });
    (SAV.pie || []).forEach(function (p) { if (p.k === 'escarboucle') return; TERMS.push({ w: p.n, k: p.k, t: 'p' }); });
    TERMS.forEach(function (x) { var w = x.w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '[\\s\\u00a0]+'); x.re = new RegExp('(^|[^\\wÀ-ÿœŒ’\'-])(' + w + '(?:s|x)?)(?![\\wÀ-ÿœŒ-])', 'i'); });
    TERMS.sort(function (a, b) { return b.w.length - a.w.length; });
    return TERMS;
  }
  function words11() {
    var art = host.querySelector('.pv-ar'), want = on11() && isOn(243) && art && L() === 'fr';
    if (!want) { each(host.querySelectorAll('a.mp11-w'), function (a) { var tx = document.createTextNode(a.dataset.w || a.firstChild.textContent); a.parentNode.replaceChild(tx, a); }); if (art) delete art.dataset.mp11w; return; }
    if (art.dataset.mp11w) return; art.dataset.mp11w = '1';
    var ps = art.querySelectorAll('.pv-tx p'), used = {}, n = 0;
    terms11().forEach(function (x) {
      if (n >= 14 || used[x.k]) return;
      for (var i = 0; i < ps.length && !used[x.k]; i++) {
        var w = document.createTreeWalker(ps[i], NodeFilter.SHOW_TEXT, null), node;
        while ((node = w.nextNode())) {
          if (node.parentNode.closest && node.parentNode.closest('a, .mp11-w, h1, h2, b, sup')) continue;
          var m = x.re.exec(node.nodeValue); if (!m) continue;
          var at = m.index + m[1].length, word = m[2], after = node.splitText(at); after.nodeValue = after.nodeValue.slice(word.length);
          var a = el('a', 'mp11-w'); a.href = '#' + x.k; a.dataset[x.t === 'k' ? 'mpK' : 'mpP'] = x.k; a.dataset.w = word;
          var def = x.t === 'k' ? EK[x.k].d : PK[x.k].d;
          a.appendChild(document.createTextNode(word));
          var pop = el('span', 'mp11-pop'); pop.appendChild(el('b', '', x.t === 'k' ? EK[x.k].m : PK[x.k].n)); pop.appendChild(el('span', '', first11(def))); a.appendChild(pop);
          node.parentNode.insertBefore(a, after); used[x.k] = 1; n++; break;
        }
      }
    });
  }

  /* ---------- ce que la base appelle ---------- */
  function stage11() {
    if (!SAV.enc) return;
    render11(false); band11(); words11();
  }
  function changed11(n) {
    if (!SAV.enc || typeof n !== 'number') return;
    if (n >= 222 && n <= 230 && isOn(n) && PG.pg !== 'enc') openPg('enc');
    else if (n >= 231 && n <= 242 && isOn(n) && PG.pg !== 'pie') openPg('pie');
    else if ((n === 218 || n === 219 || n === 221) && isOn(n) && !PG.pg) openPg('enc');
    else if (n === 220 && isOn(n)) { closePg(); setTimeout(function () { if (bandEl) scrollTo11(bandEl); }, 160); }
    else render11(true);
  }
  window.addEventListener('resize', function () { if (pgEl) render11(false); });
  /* =====================================================================
     SÉRIE 6 : le grain des images (133) et le sommaire au bord (137)
     ===================================================================== */
  function grain6() {
    if (isOn(133)) {
      root.style.setProperty('--mp-gr', noiseTile());
      each(host.querySelectorAll('.hr'), function (h) { if (h.querySelector(':scope > .mp-gn')) return; var g = el('i', 'mp-gn'); g.setAttribute('aria-hidden', 'true'); h.insertBefore(g, h.querySelector(':scope > .hr-b')); });
    } else gone('.hr > .mp-gn');
  }
  var somEl = null;
  function side6() {
    var d = isOn(137) && !isArt() ? data() : null;
    if (!d) { if (somEl && somEl.parentNode) somEl.parentNode.removeChild(somEl); somEl = null; return; }
    var sig = L() + '|' + d.rubs.map(function (r) { return r.rb + ':' + r.name; }).join(',');
    if (somEl && somEl.dataset.sig === sig && somEl.parentNode) return;
    if (somEl && somEl.parentNode) somEl.parentNode.removeChild(somEl);
    somEl = el('nav', 'mp-som'); somEl.dataset.sig = sig; somEl.setAttribute('aria-label', 'Rubriques');
    d.rubs.forEach(function (r) {
      var a = el('a'); a.href = '#pv-s-' + r.rb; a.dataset.rb = r.rb; a.appendChild(el('span', '', r.name)); a.appendChild(el('i'));
      a.addEventListener('click', function (e) { e.preventDefault(); var rs = rsOf(r.rb); if (!rs) return; window.scrollTo({ top: rs.getBoundingClientRect().top + window.scrollY - NAVH - 24, behavior: RM ? 'auto' : 'smooth' }); });
      somEl.appendChild(a);
    });
    document.body.appendChild(somEl); sideScroll6();
  }
  function sideScroll6() {
    if (!somEl) return; var best = null, vh = window.innerHeight;
    each(somEl.children, function (a) { var rs = rsOf(a.dataset.rb); if (rs && rs.getBoundingClientRect().top < vh * .55) best = a; });
    each(somEl.children, function (a) { a.classList.toggle('on', a === best); });
  }

  /* 138 : le nom de la revue en pied de page, à la largeur exacte de la page */
  function foot6() {
    var w = host.querySelector('.wm'), sp = w && w.querySelector('span'); if (!sp) return;
    if (!isOn(138)) { w.style.removeProperty('--mp-wm'); return; }
    w.style.setProperty('--mp-wm', '100px'); var k = w.clientWidth / Math.max(1, sp.getBoundingClientRect().width / (zoomOf(w) || 1));
    if (k > 0 && isFinite(k)) w.style.setProperty('--mp-wm', Math.max(24, Math.floor(100 * k * .985)) + 'px');
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { foot6(); });

  /* ---------- ce que la base appelle : pièces de la page, défilement, changement de choix ---------- */
  var pageType = -1;
  function stage4() {
    var z = vars4(), pt = isArt() ? 1 : 0; if (pt !== pageType) { pageType = pt; paintPanel(); }
    grain6(); side6(); foot6(); if (pt) { stage7(); stage9(); stage11(); return; }
    atlasBlend(); stage7(); stage9(); stage11();
  }
  function scroll4() { sideScroll6(); }
  function changed4(n) { atH = ''; stage4(); changed11(n); if (n === 'rejouer') ouvPlay(true); else if (n == null) ouvEnd(); }
  ouvPlay(false);                                                 /* l'ouverture de nuit, validée : à l'arrivée sur la revue, une fois par visite */

  /* ---------- application ---------- */
  function apply(user, n) {
    BASE.concat(ALL).forEach(function (k) { root.classList.toggle('m' + k, isOn(k) && !(RM && MOTION.indexOf(k) >= 0)); });
    ['mxl', 'mxc'].forEach(function (c) { root.classList.toggle(c, cmp !== 2); });   /* les deux consignes */
    paintPanel();
    if (user && n == null) unwatch();                            /* un changement de vue rejoue l'apparition */
    if (user) changed4(n);
    decorate(); rpDress();
    if (user) { window.dispatchEvent(new Event('resize')); setTimeout(function () { measure(); frontMeasure(); ixEol(); scrollVars(); pan(); }, 140); }
  }
  var mo = new MutationObserver(function () { decorate(); });
  mo.observe(host, { childList: true, subtree: true });
  var scRaf = 0;
  window.addEventListener('scroll', function () { if (!scRaf) scRaf = requestAnimationFrame(function () { scRaf = 0; scrollVars(); pan(); railScroll(); }); }, { passive: true });
  window.addEventListener('resize', function () { setTimeout(function () { paintPanel(); measure(); frontMeasure(); ixEol(); stage4(); scrollVars(); pan(); }, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { paintPanel(); measure(); ixEol(); });
  rpState();
  apply(false);
  setTimeout(function () { paintPanel(); window.dispatchEvent(new Event('resize')); }, 60);
})();
