/* Lexique des pierres : « Formation ». Une coupe animée raconte, en quatre temps, comment chaque pierre est née.
   Une scène par mode de formation (manteau, plissement, filon, pegmatite, géode, eaux de pluie, et quatre scènes du vivant) ;
   le récit propre à chaque pierre est dans RECITS. Textes rédigés par Claude le 22 décembre 2026, à relire par Laura-Rachel.
   cabinet.js pose <div class="fo" data-s="slug" data-c="couleur"> dans la notice ; ce fichier le remplit dès qu'il apparaît. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', W = 560, H = 300, PAS = 3.6;
  var cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }, ease = function (v) { v = cl(v); return v * v * (3 - 2 * v); };

  /* ——— le récit de chaque pierre : scène, titre, quatre temps ——— */
  var T = {
    A: 'Née dans le manteau de la Terre', B: 'Née de la pression des montagnes', C: 'Née des eaux chaudes', D: 'Née d’un magma qui refroidit',
    E: 'Née dans une bulle de lave', F: 'Née des eaux de pluie', G: 'Née du vivant', H: 'Né du vivant', I: 'Né du vivant', J: 'Né du vivant',
    K: 'Née d’une lave figée trop vite', L: 'Née d’un magma qui refroidit', M: 'Né dans les bancs de fer', N: 'Né du vivant', O: 'Née du vivant'
  };
  var PLI = 'Deux continents se rapprochent : la roche est enfouie, comprimée et chauffée.', GRAV = 'La montagne s’use ; les cristaux, plus durs que la roche, descendent jusqu’aux graviers des rivières.';
  var PEG1 = 'Le granite cristallise lentement ; l’eau et les éléments rares se concentrent dans ce qui reste liquide.', PEG2 = 'Dans les dernières poches, les cristaux ont la place de grandir : c’est la pegmatite.';
  var GEO0 = 'Une coulée de lave se fige ; les gaz y laissent des bulles vides.', GEO1 = 'Pendant des millénaires, des eaux chargées de silice s’infiltrent dans la cavité.';
  var RECITS = {
    'obsidienne': ['K', ['Un magma très riche en silice, épais, s’accumule sous un volcan.', 'Il sort et s’étale en une coulée lente et pâteuse.', 'Au bord de la coulée, la lave refroidit si vite que les cristaux n’ont pas le temps de naître : elle se fige en verre.', 'Le verre se brise en éclats courbes, aux bords tranchants.']],
    'labradorite': ['L', ['Un magma sombre, riche en calcium et en sodium, monte dans la croûte.', 'Il refroidit très lentement : de grands cristaux de feldspath s’y forment.', 'En refroidissant encore, chaque cristal se sépare en lamelles invisibles à l’œil nu, empilées par milliers.', 'L’érosion met la roche au jour. La lumière se réfléchit d’une lamelle à l’autre : c’est la labradorescence.']],
    'oeil-de-tigre': ['M', ['D’anciens fonds marins, où alternent des bancs de fer et de silice. Entre eux, un lit de fibres bleues : la crocidolite.', 'Des eaux chargées de silice circulent dans les fissures.', 'Le quartz enferme les fibres ; leur fer s’oxyde et vire du bleu au doré.', 'L’érosion met le lit au jour. Polies, les fibres parallèles font glisser un trait de lumière.']],
    'ivoire': ['N', ['Une défense est une dent : une incisive qui pousse pendant toute la vie de l’animal.', 'À sa base, dans la cavité de la pulpe, des cellules déposent la dentine.', 'Les couches s’emboîtent comme des cornets, la plus récente au plus près de la pulpe.', 'Coupé en travers, l’ivoire d’éléphant ou de mammouth montre des lignes croisées, qui le font reconnaître.']],
    'ecaille': ['O', ['La tortue imbriquée vit dans les mers chaudes. De grandes plaques, posées comme des tuiles, couvrent sa carapace.', 'Sous chaque plaque, la peau fabrique de la kératine, la matière de nos ongles.', 'Les couches s’ajoutent par-dessous ; des pigments bruns s’y déposent par taches.', 'Par transparence, la plaque montre ses nuages bruns sur un fond blond.']],
    /* les pierres ajoutées au lexique le 23 décembre */
    'saphir-padparadscha': ['B', ['De l’alumine, avec des traces de chrome et de fer.', PLI, 'Le corindon cristallise, rose orangé : le chrome donne le rose, le fer l’orangé.', GRAV]],
    'tsavorite': ['B', ['Des sédiments riches en calcium, en alumine et en vanadium.', PLI, 'Le grenat vert cristallise dans la roche transformée, en nodules.', 'L’érosion met la roche au jour ; les cristaux, souvent fissurés, restent petits.']],
    'rhodolite': ['B', ['Des argiles riches en magnésium, en fer et en alumine.', PLI, 'Le grenat rose violacé pousse dans la roche transformée.', GRAV]],
    'iolite': ['B', ['Des argiles riches en magnésium et en alumine.', PLI, 'La cordiérite cristallise dans la roche transformée, bleue dans un sens, grise dans l’autre.', GRAV]],
    'sphene': ['B', ['Du calcium, du titane et de la silice, dans une roche ancienne.', PLI, 'Le sphène cristallise en coins aplatis dans les fentes de la roche transformée.', 'L’érosion ouvre les fentes : des cristaux rares, aux feux très vifs.']],
    'jaspe': ['C', ['De la silice, du fer et des argiles, dans des cendres ou des boues.', 'Des eaux chaudes, chargées de silice, imprègnent la roche.', 'La silice durcit en une masse opaque ; le fer la teinte de rouge, de jaune, de vert.', 'L’érosion dégage les bancs et roule les galets.']],
    'marcassite': ['C', ['Du fer et du soufre, dissous dans des eaux profondes.', 'Les eaux montent par les fissures de la roche.', 'Le sulfure de fer cristallise sur les parois, en cubes à l’éclat de métal.', 'L’érosion ouvre le filon. La « marcassite » des bijoutiers est le plus souvent de la pyrite.']],
    'hematite': ['C', ['Du fer, dissous dans des eaux chaudes et profondes.', 'Les eaux montent par les fissures de la roche.', 'L’oxyde de fer se dépose en masses gris acier, parfois en rognons.', 'L’érosion met le filon au jour. Réduite en poudre, l’hématite est rouge sang.']],
    'rhodochrosite': ['C', ['Du manganèse et du carbone, dissous dans des eaux chaudes.', 'Les eaux montent par les fissures de la roche.', 'Le carbonate de manganèse se dépose en couches roses, de la paroi vers le centre.', 'L’érosion ouvre le filon : sciée, la pierre montre ses rubans roses et blancs.']],
    'oeil-de-chat': ['D', ['Un magma granitique, riche en béryllium.', PEG1, 'Le chrysobéryl cristallise dans la pegmatite ; de fines aiguilles parallèles s’y logent.', 'L’érosion libère les cristaux : taillés en cabochon, les aiguilles font courir un trait de lumière.']],
    'morganite': ['D', ['Un magma granitique, riche en béryllium et en manganèse.', PEG1, PEG2, 'L’érosion ouvre la poche : des prismes roses, courts et trapus.']],
    'heliodore': ['D', ['Un magma granitique, riche en béryllium, avec un peu de fer.', PEG1, PEG2, 'L’érosion ouvre la poche : des prismes jaune d’or.']],
    'spessartite': ['D', ['Un magma granitique, riche en manganèse.', PEG1, PEG2, 'L’érosion ouvre la poche : des grenats orangés, à douze ou vingt-quatre faces.']],
    'tourmaline-paraiba': ['D', ['Un magma granitique, riche en bore, avec du cuivre.', PEG1, PEG2, 'L’érosion ouvre la poche : le cuivre donne aux baguettes leur bleu électrique.']],
    'rubellite': ['D', ['Un magma granitique, riche en bore, en lithium et en manganèse.', PEG1, PEG2, 'L’érosion ouvre la poche : des baguettes striées, du rose au rouge.']],
    'kunzite': ['D', ['Un magma granitique, riche en lithium.', PEG1, PEG2, 'L’érosion ouvre la poche : de longs prismes aplatis, roses dans un sens, presque incolores dans l’autre.']],
    'calcedoine': ['E', [GEO0, GEO1, 'La silice se dépose en fibres très fines, qui tapissent la cavité.', 'Polie, la calcédoine a une teinte unie, laiteuse, gris-bleu.']],
    'sardoine': ['E', [GEO0, GEO1, 'La silice se dépose en couches ; le fer les teinte de brun-rouge.', 'Les couches brunes et blanches alternent : c’est la pierre des camées.']],
    'heliotrope': ['E', [GEO0, GEO1, 'La silice se dépose, verte, mêlée de fines paillettes de minéraux.', 'Des points d’oxyde de fer la tachent de rouge : le « jaspe sanguin ».']],
    'chrysoprase': ['F', ['La pluie tombe sur une roche verte, riche en nickel.', 'En s’infiltrant, l’eau dissout de la silice et un peu de nickel.', 'La silice se dépose dans les fissures ; le nickel la teinte de vert pomme.', 'On la trouve en veines et en nodules, près de la surface.']],
    'nacre': ['G', ['Un coquillage, au fond d’une mer chaude.', 'Son manteau, la peau qui tapisse la coquille, sécrète du calcaire.', 'Le calcaire se dépose en lamelles très fines, liées par une matière organique.', 'Des milliers de lamelles décomposent la lumière : c’est l’orient de la nacre.']],
    'diamant': ['A', ['Du carbone, à plus de cent cinquante kilomètres sous nos pieds.', 'Sous une pression immense, et vers 1 200 °C, le carbone cristallise.', 'Une éruption de kimberlite l’arrache au manteau et le monte à la surface en quelques heures.', 'La cheminée refroidit. L’érosion libère les cristaux, vieux d’un à trois milliards d’années.'], 'manteau · 150 km'],
    'peridot': ['A', ['De l’olivine, le minéral le plus abondant du manteau supérieur.', 'Elle cristallise dans la roche du manteau, à des dizaines de kilomètres de profondeur.', 'Une lave basaltique en arrache des fragments et les remonte.', 'Le basalte refroidi garde les nodules verts, que l’érosion dégage.'], 'manteau · 60 km'],
    'rubis': ['B', ['De l’alumine et une trace de chrome, dans un calcaire.', PLI, 'Le calcaire devient marbre ; le corindon rouge y cristallise.', GRAV]],
    'saphir': ['B', ['De l’alumine, avec un peu de fer et de titane.', PLI, 'Le corindon bleu cristallise dans la roche transformée.', GRAV]],
    'spinelle': ['B', ['Du magnésium et de l’alumine, dans un calcaire.', PLI, 'Le spinelle cristallise en octaèdres dans le marbre, souvent à côté du rubis.', GRAV]],
    'grenat': ['B', ['Des argiles riches en fer et en alumine.', PLI, 'L’argile devient schiste ; le grenat y pousse en grains à douze faces.', GRAV]],
    'escarboucle': ['B', ['Des argiles riches en fer et en alumine.', PLI, 'L’argile devient schiste ; le grenat y pousse en grains à douze faces.', 'La montagne s’use ; les grenats rejoignent les graviers, d’où on les tire pour les polir en cabochon.']],
    'demantoide': ['B', ['Du calcium, du fer et un peu de chrome, dans une roche verte, la serpentinite.', PLI, 'Le grenat vert cristallise dans les fissures de la roche.', GRAV]],
    'tanzanite': ['B', ['Du calcium, de l’alumine et une trace de vanadium.', PLI, 'La zoïsite bleue cristallise dans les plis de la roche.', 'L’érosion l’amène près de la surface, en un seul lieu au monde : Merelani, en Tanzanie.']],
    'jade': ['B', ['Des roches du fond de l’océan, entraînées sous un continent.', 'La roche est enfouie et comprimée, sous une pression très forte.', 'Des fibres minuscules s’enchevêtrent : la pierre devient l’une des plus tenaces qui soient.', 'La montagne s’use ; les blocs descendent les rivières et s’y polissent en galets.']],
    'lapis-lazuli': ['B', ['Un calcaire mêlé de sels et de soufre.', 'La roche est enfouie, comprimée et chauffée.', 'La lazurite bleue naît dans le marbre, piquetée de pyrite dorée.', 'L’érosion met la veine au jour, en haute montagne, comme à Sar-e-Sang, en Afghanistan.']],
    'emeraude': ['C', ['Du béryllium d’un côté, du chrome de l’autre : deux éléments qui ne se côtoient presque jamais.', 'Des eaux brûlantes circulent dans les fissures de la roche et les réunissent.', 'Le béryl vert cristallise sur les parois du filon.', 'L’érosion met le filon au jour. Les cristaux sont souvent givrés : c’est le « jardin » de l’émeraude.']],
    'cristal-de-roche': ['C', ['De la silice, dissoute dans des eaux chaudes et profondes.', 'Les eaux montent par les fissures de la roche.', 'En refroidissant, la silice se dépose : les prismes poussent sur les parois, limpides.', 'L’érosion ouvre la fente, où les cristalliers viennent les cueillir.']],
    'citrine': ['C', ['De la silice et une trace de fer, dissoutes dans des eaux chaudes.', 'Les eaux montent par les fissures de la roche.', 'En refroidissant, la silice se dépose : le fer teinte le quartz en jaune.', 'L’érosion ouvre le filon. La citrine naturelle est rare.']],
    'aigue-marine': ['D', ['Un magma granitique, riche en béryllium.', PEG1, PEG2, 'L’érosion ouvre la poche : des prismes bleu clair, parfois longs comme le bras.']],
    'tourmaline': ['D', ['Un magma granitique, riche en bore.', PEG1, PEG2, 'L’érosion ouvre la poche : des baguettes striées, souvent de deux couleurs.']],
    'topaze': ['D', ['Un magma granitique, riche en fluor.', PEG1, PEG2, 'L’érosion ouvre la poche, et les rivières emportent les cristaux.']],
    'alexandrite': ['D', ['Un magma riche en béryllium rencontre une roche qui contient du chrome.', PEG1, 'Le chrysobéryl cristallise au contact des deux roches ; le chrome lui donne ses deux couleurs.', 'L’érosion met les cristaux au jour, comme dans l’Oural, en 1830.']],
    'pierre-de-lune': ['D', ['Un magma riche en potassium et en sodium.', 'Le feldspath cristallise lentement, en profondeur.', 'En refroidissant, deux feldspaths se séparent en lamelles très fines.', 'La lumière glisse entre les lamelles : c’est la lueur bleutée de la pierre.']],
    'zircon': ['D', ['Du zirconium et de la silice, dans un magma.', 'Le zircon est l’un des premiers minéraux à cristalliser quand le magma refroidit.', 'Ses petits prismes se figent dans le granite.', 'Presque indestructible, il survit à l’érosion : les plus vieux zircons ont 4,4 milliards d’années.']],
    'amethyste': ['E', [GEO0, GEO1, 'La paroi se tapisse, couche après couche ; puis les pointes violettes poussent vers le centre.', 'C’est une géode. Le fer et le rayonnement naturel de la roche donnent le violet.']],
    'agate': ['E', [GEO0, GEO1, 'La silice se dépose en couches très fines, de la paroi vers le centre.', 'Chaque couche a sa teinte : sciée, l’agate montre ses rubans.']],
    'onyx': ['E', [GEO0, GEO1, 'La silice se dépose en couches très fines, tour à tour sombres et claires.', 'Sciée à plat, la pierre montre des bandes droites, noires et blanches.']],
    'cornaline': ['E', [GEO0, GEO1, 'La silice se dépose en couches très fines, de la paroi vers le centre.', 'Un oxyde de fer la teinte de rouge orangé.']],
    'opale': ['F', ['La pluie tombe sur un grès, dans un pays sec.', 'En s’infiltrant, l’eau dissout un peu de silice.', 'L’eau s’évapore ; la silice se dépose dans les fentes, en billes minuscules, rangées comme des oranges.', 'Ces rangs réguliers décomposent la lumière : c’est le jeu de couleurs de l’opale.']],
    'turquoise': ['F', ['La pluie tombe sur une roche riche en cuivre, dans un pays aride.', 'En s’infiltrant, l’eau dissout du cuivre, de l’aluminium et du phosphore.', 'L’eau s’évapore ; la turquoise se dépose dans les fissures, en veines et en nodules.', 'La roche qui l’entoure y dessine souvent une résille : la matrice.']],
    'malachite': ['F', ['La pluie tombe au-dessus d’un gisement de cuivre.', 'En s’infiltrant, l’eau chargée de gaz carbonique dissout le cuivre.', 'Le carbonate de cuivre se dépose dans les vides de la roche, couche après couche.', 'Sciée, la masse montre ses bandes vertes concentriques.']],
    'perle': ['G', ['Une huître perlière, au fond d’une mer chaude.', 'Un intrus se glisse entre la coquille et le manteau de l’animal.', 'Pour s’en défendre, l’huître l’enrobe de nacre, couche après couche.', 'En quelques années, des milliers de couches font une perle.']],
    'corail': ['H', ['Une larve se fixe sur un rocher, en Méditerranée, à l’abri de la lumière.', 'Elle devient polype et bâtit un squelette de calcaire rouge.', 'La colonie bourgeonne et se ramifie, de quelques millimètres par an.', 'Chaque point blanc est un polype vivant ; le bijoutier travaille le squelette.']],
    'ambre': ['I', ['Une forêt de conifères, il y a quarante millions d’années. La résine coule le long d’un tronc.', 'Tombée au sol, elle est recouverte par les sédiments.', 'À l’abri de l’air, pendant des millions d’années, la résine durcit et devient ambre.', 'La mer ronge les couches et rejette l’ambre sur les rivages de la Baltique.']],
    'jais': ['J', ['Un tronc d’araucaria tombe à l’eau et dérive en mer, il y a 180 millions d’années.', 'Gorgé d’eau, il coule et s’enfonce dans la vase.', 'Sous le poids des sédiments, le bois s’aplatit et se change en un charbon dense et noir.', 'C’est le jais, que la mer dégage des falaises, comme à Whitby, en Angleterre.']]
  };

  /* ——— les mesures de chaque temps : [profondeur en km, température en °C, pression en kbar]. Ordres de grandeur, à relire. ——— */
  var MES = {
    K: [[5, 850, 1.5], [0, 800, 0], [0, 500, 0], [0, 20, 0]], L: [[20, 1200, 6], [15, 1100, 4.5], [12, 700, 3.5], [0, 20, 0]], M: [[5, 150, 1.5], [5, 200, 1.5], [3, 120, .9], [0, 20, 0]],
    N: [[null, 36, null], [null, 36, null], [null, 36, null], [null, 36, null]], O: [[0, 27, null], [0, 27, null], [0, 27, null], [0, 27, null]],
    A: [[150, 1200, 50], [170, 1250, 55], [40, 1100, 12], [0, 20, 0]], B: [[1, 40, .3], [20, 500, 6], [25, 650, 7], [0, 20, 0]], C: [[8, 400, 2.5], [5, 350, 1.5], [4, 320, 1.2], [0, 20, 0]],
    D: [[10, 750, 3], [9, 650, 2.8], [8, 500, 2.5], [0, 20, 0]], E: [[0, 1100, 0], [.3, 60, .1], [.3, 80, .1], [0, 20, 0]], F: [[0, 25, 0], [.02, 25, 0], [.03, 30, 0], [0, 20, 0]],
    G: [[.02, 26, null], [.02, 26, null], [.02, 26, null], [.02, 26, null]], H: [[.08, 15, null], [.08, 15, null], [.08, 15, null], [.08, 15, null]],
    I: [[0, 20, null], [0, 20, null], [1, 40, .3], [0, 10, null]], J: [[0, 20, null], [.1, 10, null], [1.5, 60, .4], [0, 10, null]],
    'peridot': [[60, 1200, 20], [60, 1200, 20], [20, 1150, 6], [0, 20, 0]], 'jade': [[5, 100, 1.5], [40, 350, 12], [45, 400, 14], [0, 20, 0]], 'zircon': [[15, 900, 5], [14, 850, 4.5], [12, 750, 4], [0, 20, 0]]
  };
  var Ma = 'des millions d’années', AUJ = 'aujourd’hui';
  var DUR = {
    K: ['le magma s’accumule', 'des semaines, des mois', 'refroidissement rapide', AUJ], L: ['le magma monte', Ma, Ma, AUJ], M: ['il y a plus de 2 milliards d’années', Ma, Ma, AUJ],
    N: ['les premières années', 'chaque jour', 'toute une vie', 'toute une vie'], O: ['toute une vie', 'chaque jour', 'des années', 'des années'],
    A: ['il y a 1 à 3 milliards d’années', Ma, 'quelques heures', AUJ], B: ['dépôt des sédiments', Ma, Ma, AUJ], C: ['en profondeur', 'des milliers d’années', 'des milliers d’années', AUJ],
    D: ['le magma monte', 'des milliers d’années', 'des milliers d’années', AUJ], E: ['la lave se fige', 'des millénaires', 'des millénaires', AUJ], F: ['saison des pluies', 'des millénaires', 'des millénaires', AUJ],
    G: ['—', 'premier jour', '2 à 4 ans', '2 à 4 ans'], H: ['—', 'premières semaines', 'des décennies', 'des décennies'], I: ['il y a 40 millions d’années', 'quelques années', '40 millions d’années', AUJ], J: ['il y a 180 millions d’années', 'quelques mois', '180 millions d’années', AUJ],
    'peridot': ['dans le manteau', Ma, 'quelques jours', AUJ]
  };
  var FORM = { 'obsidienne': 'verre riche en SiO₂', 'labradorite': '(Ca,Na)(Al,Si)₄O₈', 'oeil-de-tigre': 'SiO₂ · oxydes de fer', 'ivoire': 'dentine : apatite et collagène', 'ecaille': 'kératine', 'diamant': 'C', 'peridot': '(Mg,Fe)₂SiO₄', 'rubis': 'Al₂O₃ · chrome', 'saphir': 'Al₂O₃ · fer, titane', 'spinelle': 'MgAl₂O₄', 'grenat': 'Fe₃Al₂(SiO₄)₃', 'escarboucle': 'Fe₃Al₂(SiO₄)₃', 'demantoide': 'Ca₃Fe₂(SiO₄)₃ · chrome', 'tanzanite': 'Ca₂Al₃(SiO₄)₃(OH) · vanadium', 'jade': 'NaAlSi₂O₆', 'lapis-lazuli': '(Na,Ca)₈(AlSiO₄)₆(S,SO₄,Cl)₂',
    'emeraude': 'Be₃Al₂Si₆O₁₈ · chrome', 'cristal-de-roche': 'SiO₂', 'citrine': 'SiO₂ · fer', 'aigue-marine': 'Be₃Al₂Si₆O₁₈ · fer', 'tourmaline': 'borosilicate complexe', 'topaze': 'Al₂SiO₄(F,OH)₂', 'alexandrite': 'BeAl₂O₄ · chrome', 'pierre-de-lune': '(K,Na)AlSi₃O₈', 'zircon': 'ZrSiO₄',
    'amethyste': 'SiO₂ · fer', 'agate': 'SiO₂', 'onyx': 'SiO₂', 'cornaline': 'SiO₂ · fer', 'opale': 'SiO₂ · nH₂O', 'turquoise': 'CuAl₆(PO₄)₄(OH)₈ · 4H₂O', 'malachite': 'Cu₂CO₃(OH)₂', 'perle': 'CaCO₃, aragonite', 'corail': 'CaCO₃, calcite', 'ambre': 'résine fossile', 'jais': 'bois fossile, lignite', 'saphir-padparadscha': 'Al₂O₃ · chrome, fer', 'tsavorite': 'Ca₃Al₂(SiO₄)₃ · vanadium', 'rhodolite': '(Mg,Fe)₃Al₂(SiO₄)₃', 'iolite': 'Mg₂Al₄Si₅O₁₈', 'sphene': 'CaTiSiO₅', 'jaspe': 'SiO₂ · fer', 'marcassite': 'FeS₂', 'hematite': 'Fe₂O₃', 'rhodochrosite': 'MnCO₃', 'oeil-de-chat': 'BeAl₂O₄', 'morganite': 'Be₃Al₂Si₆O₁₈ · manganèse', 'heliodore': 'Be₃Al₂Si₆O₁₈ · fer', 'spessartite': 'Mn₃Al₂(SiO₄)₃', 'tourmaline-paraiba': 'borosilicate · cuivre', 'rubellite': 'borosilicate · manganèse', 'kunzite': 'LiAlSi₂O₆ · manganèse', 'calcedoine': 'SiO₂', 'sardoine': 'SiO₂ · fer', 'heliotrope': 'SiO₂ · fer', 'chrysoprase': 'SiO₂ · nickel', 'nacre': 'CaCO₃, aragonite' };
  /* la caméra : où regarder à chaque temps [x, y, grossissement] ; elle part de la vue d'ensemble */
  var CAM = { K: [[190, 240, 1.7], [250, 160, 1.2], [370, 170, 2.3], [410, 178, 2.6]], L: [[280, 230, 1.4], [280, 210, 1.7], [350, 160, 1.7], [350, 150, 1.5]], M: [[280, 160, 1.9], [280, 160, 1.4], [280, 161, 2.7], [280, 140, 1.5]],
    N: [[280, 150, 1], [150, 130, 2.2], [240, 120, 1.7], [380, 200, 2]], O: [[280, 150, 1], [420, 110, 2.2], [420, 110, 2.5], [280, 205, 2]],
    A: [[290, 236, 2.1], [290, 240, 2.7], [290, 150, 1.45], [350, 84, 1.9]], B: [[280, 168, 1.6], [280, 150, 1], [282, 152, 2.1], [330, 100, 1.6]], C: [[284, 220, 1.5], [284, 180, 1.7], [284, 162, 2.8], [284, 140, 1.4]],
    D: [[280, 230, 1.4], [280, 220, 1.5], [280, 184, 3], [280, 160, 1.3]], E: [[150, 90, 2.2], [280, 150, 1], [392, 170, 1.5], [392, 170, 1.5]], F: [[280, 70, 1.6], [280, 110, 1.6], [284, 180, 1.9], [284, 190, 2.4]],
    G: [[280, 150, 1], [240, 170, 1.7], [280, 190, 3.2], [280, 190, 2.2]], H: [[200, 170, 1.5], [280, 230, 2.6], [280, 200, 1.9], [280, 190, 2.3]], I: [[130, 140, 1.6], [150, 220, 2], [220, 200, 1.6], [330, 170, 1.5]], J: [[250, 90, 1.6], [270, 200, 1.6], [290, 220, 2.2], [290, 235, 2.6]] };
  var fr = function (v, n) { return v.toFixed(n || 0).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var fProf = function (km) { return km == null ? '—' : km >= 10 ? fr(km) + ' km' : km >= 1 ? fr(Math.round(km * 2) / 2, Math.round(km * 2) % 2 ? 1 : 0) + ' km' : km <= .001 ? 'surface' : fr(Math.round(km * 200) * 5) + ' m'; };
  var fTemp = function (c) { return c == null ? '—' : fr(c >= 100 ? Math.round(c / 10) * 10 : Math.round(c)) + ' °C'; };
  var fPres = function (k) { return k == null ? '—' : k < .05 ? '1 bar' : k < 10 ? fr(Math.round(k * 10) / 10, Math.round(k * 10) % 10 ? 1 : 0) + ' kbar' : fr(k) + ' kbar'; };

  /* ——— le dessin ——— */
  function onde(y0, amp, k, ph, x0, x1) { var d = '', x; x0 = x0 == null ? 20 : x0; x1 = x1 == null ? 540 : x1; for (x = x0; x <= x1; x += 13) d += (d ? 'L' : 'M') + x + ' ' + (y0 + amp * Math.sin((x - 20) / 520 * Math.PI * k + (ph || 0))).toFixed(1); return d; }
  function fleche(x0, y0, x1, y1) { var a = Math.atan2(y1 - y0, x1 - x0), c = Math.cos, s = Math.sin, r = 6; return 'M' + x0 + ' ' + y0 + 'L' + x1 + ' ' + y1 + 'M' + (x1 - r * c(a - .45)).toFixed(1) + ' ' + (y1 - r * s(a - .45)).toFixed(1) + 'L' + x1 + ' ' + y1 + 'L' + (x1 - r * c(a + .45)).toFixed(1) + ' ' + (y1 - r * s(a + .45)).toFixed(1); }
  function scene(ty, s, prof) {
    var E = [], i;
    var L = function (d, a, b, c, o) { E.push({ k: 'l', d: d, a: a, b: b, c: c || '', o: o }); };
    var F = function (d, a, b, c, o) { E.push({ k: 'f', d: d, a: a, b: b, c: c || '', o: o }); };
    var R = function (x, y, r, a, b, c, o, mv) { E.push({ k: 'f', r: [x, y, r], a: a, b: b, c: c || '', o: o, mv: mv }); };
    var C = function (x, y, r, a, b, rot, mv, o) { E.push({ k: 'c', x: x, y: y, r: r * 1.5, a: a, b: b, rot: rot || 0, mv: mv, o: o }); };
    var X = function (x, y, t, a, b, o, an) { E.push({ k: 'f', t: [x, y, t, an], a: a, b: b, c: 'tx', o: o }); };
    var Wv = function (fn, a, b, c, o) { E.push({ k: 'w', fn: fn, a: a, b: b, c: c || '', o: o }); };
    var FL = function (d, a, b, o, c) { E.push({ k: 'fl', d: d, a: a, b: b, o: o, c: c || '' }); };
    var pts = function (cx, cy, rx, ry, n, a, b, o, g) { for (var j = 0; j < n; j++) { var u = j * 2.399, q = Math.sqrt((j + .5) / n); R(cx + rx * q * Math.cos(u), cy + ry * q * Math.sin(u), 1.1, a + (b - a) * .5 * j / n, b, 'pt', o); } };
    var S = function () { return 52; }, top = function (x, t) { return S(x, t); }, K = function (y) { return function () { return y; }; }, ond = function (x) { return 52 - 3 * Math.sin((x - 20) / 520 * Math.PI * 2); };
    var wv = function (y0, amp, k, ph) { return function (x, t) { return y0 + (typeof amp === 'function' ? amp(t) : amp) * Math.sin((x - 20) / 520 * Math.PI * k + (ph || 0)); }; };
    var samp = function (f, t, rev, lo) { var d = '', x; if (!rev) for (x = -6; x <= 566; x += 13) d += (d ? 'L' : 'M') + x + ' ' + f(x, t).toFixed(1); else for (x = 566; x >= -6; x -= 13) d += 'L' + x + ' ' + Math.max(f(x, t), lo(x, t)).toFixed(1); return d; };
    var Lf = function (f, c, a, b, o) { Wv(function (t) { return samp(f, t); }, a == null ? -1 : a, b || 0, c, o); };
    /* une bande de roche entre deux courbes, remplie d'un motif gravé ; « couvre » pose d'abord le papier */
    var Bd = function (f1, f2, pat, a, b, o, couvre) { var fn = function (t) { return samp(f1, t) + samp(f2, t, true, f1) + 'Z'; }; if (couvre) E.push({ k: 'w', fn: fn, a: a == null ? -1 : a, b: b || 0, c: 'pa', o: o }); E.push({ k: 'w', fn: fn, a: a == null ? -1 : a, b: b || 0, c: 'bd', pat: pat, o: o }); };
    var Fp = function (d, pat, a, b, o, couvre) { if (couvre) E.push({ k: 'f', d: d, a: a, b: b, c: 'pa', o: o }); if (pat) E.push({ k: 'f', d: d, a: a, b: b, c: 'bd', pat: pat, o: o }); };
    var halo = function (x, y, r, a, b, o, mv) { E.push({ k: 'f', r: [x, y, r], a: a, b: b, c: 'ha', pat: 'G', o: o, mv: mv }); };
    var coupe = function () {};
    var sol = function () { S = ond; Lf(S, 'sf'); X(26, 44, 'surface', -1, 0); };
    var vallee = function (y1, a, b, x0) { x0 = x0 || 280; S = function (x, t) { var u = (x - x0) / 95; return ond(x) + (y1 - 52) * ease((t - a) / (b - a)) * Math.exp(-u * u); }; Bd(ond, S, 'ci', a, a + .02, null, true); Lf(S, 'sf'); X(26, 44, 'surface', -1, 0); };

    if (ty !== 'N') Bd(K(0), top, 'ci');
    var tranche = function (cx, cy, r, y0, y1) { var d = '', g = '', j, y, h; for (j = 0; j <= 6; j++) { y = y0 + (y1 - y0) * j / 6; h = Math.sqrt(Math.max(0, r * r - (y - cy) * (y - cy))); d += (j ? 'L' : 'M') + (cx + h).toFixed(1) + ' ' + y.toFixed(1); g = 'L' + (cx - h).toFixed(1) + ' ' + y.toFixed(1) + g; } return d + g + 'Z'; };
    var tache = function (x, y, a, b, g) { var p = [], j, u, q, d; for (j = 0; j < 11; j++) { u = j / 11 * 6.2832; q = .78 + .3 * Math.sin(j * 2.7 + g * 1.9) * Math.cos(j * 1.3 + g); p.push([x + a * 1.15 * q * Math.cos(u), y + b * 1.35 * q * Math.sin(u)]); } d = ''; p.forEach(function (c, i) { var e = p[(i + 1) % 11], m = ((c[0] + e[0]) / 2).toFixed(1) + ' ' + ((c[1] + e[1]) / 2).toFixed(1); if (!i) { var z = p[10]; d = 'M' + ((z[0] + c[0]) / 2).toFixed(1) + ' ' + ((z[1] + c[1]) / 2).toFixed(1); } d += 'Q' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + ' ' + m; }); return d + 'Z'; };
    var loupe = function (x, y, cx, cy, r, a, b) { R(x, y, 5, a, b, 'lp'); var u = Math.atan2(cy - y, cx - x), q = u + Math.PI / 2; F('M' + (x + 5 * Math.cos(q)) + ' ' + (y + 5 * Math.sin(q)) + 'L' + (cx + r * Math.cos(q)) + ' ' + (cy + r * Math.sin(q)) + 'M' + (x - 5 * Math.cos(q)) + ' ' + (y - 5 * Math.sin(q)) + 'L' + (cx - r * Math.cos(q)) + ' ' + (cy - r * Math.sin(q)), a, b, 'ti'); R(cx, cy, r, a, b, 'bu'); };
    if (ty === 'A') {
      Bd(top, wv(92, 3, 3), 'p1'); Bd(wv(92, 3, 3), wv(124, 4, 2, 1), 'p2'); Bd(wv(124, 4, 2, 1), K(158), 'p1b'); Bd(K(158), K(300), 'p3'); Fp('M20 158H540V300H20Z', 'gch', -1, 0); coupe();
      sol(); F(onde(92, 3, 3), -1, 0, 'ti'); F(onde(124, 4, 2, 1), -1, 0, 'ti'); F('M20 158H540', -1, 0, 'ti da'); halo(290, 246, 70, 1.1, 1.9, 2.7); X(26, 150, 'croûte', -1, 0); X(26, 288, prof || 'manteau', -1, 0);
      pts(290, 246, 64, 26, 16, .1, .9, 1.5);
      [[196, 246, 236, 246], [384, 246, 344, 246], [290, 190, 290, 216], [240, 206, 258, 222], [340, 206, 322, 222]].forEach(function (f) { L(fleche.apply(0, f), 1.05, 1.6, '', 2.1); });
      Fp('M268 268C276 210 284 140 262 52H318C296 140 304 210 312 268Z', 'p4', 2.1, 2.7, null, true);
      L('M268 268C276 210 284 140 262 52', 2.05, 2.6); L('M312 268C304 210 296 140 318 52', 2.05, 2.6); FL('M290 262V70', 2.2, 2.7, 3.2);
      [[266, 246, 276, 150], [292, 256, 290, 40], [314, 244, 300, 118], [284, 234, 284, 84], [302, 232, 296, 190]].forEach(function (c, j) { C(c[0], c[1], j === 1 ? 9 : 7, 1.3 + j * .1, 2, j * 40, [c[2] - c[0], c[3] - c[1], 2.3, 3.1]); });
      Fp('M262 52L276 40H304L318 52Z', 'p4', 3.1, 3.5, null, true); F('M262 52L276 40M318 52L304 40M276 40H304', 3.1, 3.5); FL('M290 38V8', 2.7, 3.1, 3.6, 'va'); FL('M282 38Q276 22 268 10', 2.8, 3.2, 3.6, 'va'); FL('M298 38Q304 22 312 10', 2.8, 3.2, 3.6, 'va'); FL('M318 50Q420 44 520 50', 3.3, 3.8); C(420, 44, 5, 3.4, 3.9, 30); C(476, 45, 4, 3.5, 4, 80);
    } else if (ty === 'B') {
      var amp = function (t) { return 30 * ease(t - 1); };
      S = function (x, t) { var h = 34 * (ease(t - 1) - .8 * ease(t - 3)), u = (x - 280) / 120; return 60 - h * Math.exp(-u * u); };
      var ws = [112, 140, 168, 196, 224].map(function (y) { return wv(y, amp, 3, 0); }), mo = ['p2', 'p1', 'p5', 'p1b', 'p2', 'p3'];
      [top].concat(ws).forEach(function (f, j) { Bd(f, ws[j] || K(300), mo[j]); }); coupe();
      Lf(S, 'sf'); X(26, 50, 'surface', -1, 0); ws.forEach(function (f, j) { Lf(f, j === 2 ? '' : 'ti'); });
      pts(280, 168, 200, 10, 22, .1, .9, 1.9);
      L(fleche(24, 168, 84, 168), 1, 1.5, 'gr', 2.2); L(fleche(536, 168, 476, 168), 1, 1.5, 'gr', 2.2); X(26, 288, 'profondeur · 10 à 30 km', -1, 0);
      [[108, 142, 0], [196, 190, 0], [282, 146, 348, 54], [368, 192, 0], [452, 144, 392, 56]].forEach(function (c, j) { C(c[0], c[1], 7.5, 2.05 + j * .12, 2.9, j * 50, c[2] ? [c[2] - c[0], c[3] - c[1], 3.15, 3.8] : null); });
      FL('M300 44Q380 52 520 58', 3.2, 3.7);
    } else if (ty === 'C') {
      Bd(top, wv(96, 3, 3), 'p1'); Bd(wv(96, 3, 3), wv(140, 4, 2, 1), 'p5'); Bd(wv(140, 4, 2, 1), wv(190, 3, 3, 2), 'p2'); Bd(wv(190, 3, 3, 2), K(300), 'p1b'); coupe();
      Fp('M150 300Q284 226 418 300Z', 'p6', .1, .7, null, true); Fp('M150 300Q284 226 418 300Z', 'gch', .3, .9);
      vallee(104, 3.05, 3.8, 284); F(onde(96, 3, 3), -1, 0, 'ti', 3.1); F(onde(140, 4, 2, 1), -1, 0, 'ti'); F(onde(190, 3, 3, 2), -1, 0, 'ti');
      L('M150 300Q284 226 418 300', .1, .7); F('M190 300Q284 250 378 300M230 300Q284 272 338 300', .4, .9, 'ti'); X(26, 288, 'roche chaude', .5, 1);
      pts(150, 170, 60, 50, 9, .3, .9, 2.2); pts(420, 160, 60, 50, 9, .4, 1, 2.2);
      var fis = 'M284 252L276 226L290 204L278 176L290 148L280 122L286 98';
      L(fis, 1.05, 1.6); FL(fis, 1.3, 1.9, 3); FL('M178 176Q230 190 276 180', 1.5, 2, 2.6); FL('M392 162Q340 150 290 150', 1.5, 2, 2.6);
      F('M284 206C262 190 262 150 284 118C306 150 306 190 284 206Z', 2, 2.5, 'ca'); halo(284, 162, 50, 2.2, 3);
      [[270, 150, -70], [298, 160, 70], [270, 176, -80], [297, 182, 75], [283, 130, 0]].forEach(function (c, j) { C(c[0], c[1], 7, 2.2 + j * .12, 3, c[2]); });
    } else if (ty === 'D') {
      Bd(top, wv(100, 3, 3), 'p1'); Bd(wv(100, 3, 3), K(300), 'p2'); coupe();
      vallee(132, 3.05, 3.8); F(onde(100, 3, 3), -1, 0, 'ti', 3.1);
      var ch = function (k) { return 'M' + (280 - 150 * k) + ' 300C' + (280 - 176 * k) + ' ' + (300 - 78 * k) + ' ' + (280 - 100 * k) + ' ' + (300 - 150 * k) + ' 280 ' + (300 - 150 * k) + 'C' + (280 + 100 * k) + ' ' + (300 - 150 * k) + ' ' + (280 + 176 * k) + ' ' + (300 - 78 * k) + ' ' + (280 + 150 * k) + ' 300'; };
      Fp(ch(1) + 'Z', null, .1, .8, null, true); L(ch(1), .1, .8); Fp(ch(1) + 'Z', 'gch', .3, .9, 2.2); Fp(ch(1) + 'Z', 'p6', 1.2, 2.2); X(280, 276, 'magma', .5, 1, 1.6, 'm'); pts(280, 240, 90, 40, 14, .4, 1, 2);
      [.86, .72, .58, .44].forEach(function (k, j) { L(ch(k), 1.05 + j * .2, 1.5 + j * .2, 'ti'); }); X(280, 276, 'granite', 1.7, 2.2, null, 'm');
      F('M236 186C250 166 310 166 324 186C310 204 250 204 236 186Z', 2, 2.4, 'ca'); halo(280, 184, 54, 2.2, 3);
      [[254, 184, 90], [270, 178, 20], [288, 190, 160], [304, 182, 100], [280, 176, 0]].forEach(function (c, j) { C(c[0], c[1], 8, 2.2 + j * .12, 3, c[2]); });
    } else if (ty === 'E') {
      var ame = s === 'amethyste', cx = 392, cy = 170;
      Bd(top, wv(116, 3, 2, 1), 'p3d'); Bd(wv(116, 3, 2, 1), K(300), 'p1'); coupe();
      sol(); L(onde(116, 3, 2, 1), .05, .5); X(26, 108, 'lave', .2, .7);
      [[70, 84, 6], [112, 96, 4], [150, 82, 11], [206, 92, 5], [232, 74, 4]].forEach(function (b, j) { R(b[0], b[1], b[2], .3 + j * .08, .8, 'bu'); });
      F('M150 71L' + (cx - 20) + ' ' + (cy - 94) + 'M150 93L' + (cx - 62) + ' ' + (cy + 73), .6, 1, 'ti da'); R(cx, cy, 96, .6, 1, 'bu'); X(cx + 104, cy + 92, 'la bulle,', .7, 1); X(cx + 104, cy + 103, 'grossie', .7, 1);
      FL('M150 52V70', 1.05, 1.5, 2.2); FL('M' + cx + ' 52V' + (cy - 96), 1.05, 1.5, 3); FL('M' + (cx - 40) + ' 52V' + (cy - 87), 1.2, 1.7, 3); FL('M' + (cx + 40) + ' 52V' + (cy - 87), 1.3, 1.8, 3);
      var n = ame ? 3 : 11; for (i = 0; i < n; i++) R(cx, cy, 91 - i * (ame ? 6 : 7.6), 2 + i * (ame ? .12 : .16), 2.3 + i * (ame ? .12 : .16), i % 2 ? 'an c1' : 'an c2');
      if (ame) halo(cx, cy, 80, 2.5, 3.4);
      if (ame) for (i = 0; i < 12; i++) { var u = i / 12 * 6.283; C(cx + 60 * Math.cos(u), cy + 60 * Math.sin(u), 8.5, 2.5 + i * .04, 3.4, u * 57.3 + 90); }
      else R(cx, cy, 8, 3.6, 3.9, 'an c1 pl');
    } else if (ty === 'F') {
      Bd(top, wv(110, 3, 3), 'p1'); Bd(wv(110, 3, 3), wv(160, 4, 2, 1), 'p5'); Bd(wv(160, 4, 2, 1), K(300), 'p2'); coupe();
      sol(); for (i = 0; i < 9; i++) FL('M' + (70 + i * 52) + ' 8l-8 30', .1, .5, 1.6, 'pl');
      var fs = ['M150 52L158 92L144 130L160 170L150 214', 'M284 52L276 96L292 138L280 178L296 226', 'M410 52L420 90L404 136L418 176L408 210'];
      fs.forEach(function (d) { F(d, -1, 0, 'ti'); }); F(onde(110, 3, 3), -1, 0, 'ti'); F(onde(160, 4, 2, 1), -1, 0, 'ti');
      pts(280, 96, 220, 14, 20, .2, .9, 2); fs.forEach(function (d, j) { FL(d, 1.05 + j * .1, 1.6, 2.5); });
      R(345, 24, 9, 2, 2.4, 'so'); F('M345 6v-5M345 42v5M327 24h-6M363 24h6M332 11l-4-4M358 11l4-4M332 37l-4 4M358 37l4 4', 2, 2.4, 'ti'); [0, 1, 2].forEach(function (j) { FL('M' + (150 + j * 130) + ' 48v-26', 2.1, 2.5, 3.2, 'va'); });
      ['M144 130L160 170L150 214', 'M292 138L280 178L296 226', 'M404 136L418 176L408 210'].forEach(function (d, j) { L(d, 2.2 + j * .1, 2.9, 'vn'); });
      [[154, 190, 10], [284, 200, 12], [412, 186, 9], [296, 228, 7]].forEach(function (c, j) { R(c[0], c[1], c[2], 3 + j * .1, 3.6, 'no'); });
    } else if (ty === 'G') {
      Bd(wv(26, 3, 5), K(300), 'pw'); F(onde(26, 3, 5), -1, 0, 'ti'); X(26, 18, 'la mer', -1, 0);
      Fp('M110 186C160 76 400 76 450 186C410 282 150 282 110 186Z', null, .05, .7, null, true); Fp('M110 186C160 76 400 76 450 186C400 102 160 102 110 186Z', 'p1', .3, .9); Fp('M110 186C150 282 410 282 450 186C410 256 150 256 110 186Z', 'p2', .3, .9);
      halo(280, 190, 46, 2.2, 3.2);
      L('M110 186C150 282 410 282 450 186', .05, .7); L('M110 186C160 76 400 76 450 186', .15, .8); F('M110 186C100 180 96 192 110 190', .5, .9); F('M132 190C190 150 370 150 428 190', .6, 1, 'ti'); F('M132 196C190 244 370 244 428 196', .6, 1, 'ti'); X(280, 280, 'la coquille', .6, 1, null, 'm'); X(280, 136, 'le manteau', .7, 1, 1.8, 'm');
      R(70, 120, 2.6, 1.05, 1.3, 'pt', null, [210, 70, 1.2, 1.9]);
      for (i = 0; i < 7; i++) R(280, 190, 5 + i * 3.4, 2 + i * .17, 2.3 + i * .17, 'ng');
      R(280, 190, 26, 3.1, 3.7, 'no'); F('M266 180q6-8 14-8', 3.4, 3.9, 'ec');
    } else if (ty === 'H') {
      var fb = wv(264, 4, 2, 0); Bd(wv(26, 3, 5), fb, 'pw'); Bd(fb, K(300), 'p3d'); F(onde(26, 3, 5), -1, 0, 'ti'); X(26, 18, 'la mer', -1, 0); Lf(fb, 'sf'); Fp('M200 266q30-28 80-24 60 0 86 26Z', 'p6', -1, 0, null, true); F('M200 266q30-28 80-24 60 0 86 26', -1, 0); X(26, 286, 'rocher · 30 à 200 m', -1, 0);
      R(120, 70, 2.6, .1, .4, 'pt', 1.2, [160, 170, .3, .95]);
      var tips = [], br = function (x, y, a, l, n, t0) { var x1 = x + l * Math.cos(a), y1 = y + l * Math.sin(a); L('M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + x1.toFixed(1) + ' ' + y1.toFixed(1), t0, t0 + .5, 'vn v' + n);
        if (n < 4) { br(x1, y1, a - .5 + .1 * n, l * .74, n + 1, t0 + .45); br(x1, y1, a + .42 - .06 * n, l * .7, n + 1, t0 + .5); } else tips.push([x1, y1]); };
      br(280, 242, -1.57, 46, 0, 1.05);
      tips.forEach(function (p, j) { R(p[0], p[1], 2.4, 3.1 + j * .03, 3.6, 'po'); });
    } else if (ty === 'I') {
      var fg = function (x) { return 250 - 3 * Math.sin((x - 20) / 520 * Math.PI); }; Bd(fg, K(300), 'p2'); Lf(fg, 'sf'); Fp('M84 250V20H132V250Z', 'p7', .05, .6, 1.6, true); L('M84 250V20M132 250V20', .05, .6, '', 1.6); F('M84 60q12 6 0 14M132 110q-12 6 0 14M84 170q12 6 0 14M108 20v40M100 120v50M116 180v60', .3, .8, 'ti', 1.6); X(150, 34, 'un conifère', .4, .9, 1.4);
      var wi = [226, 200, 172, 142].map(function (y, j) { return wv(y, 3, 2 + j, j); }); wi.forEach(function (f, j) { Bd(f, j ? wi[j - 1] : fg, ['p3', 'p1', 'p5', 'p2'][j], 1.3 + j * .16, 1.8 + j * .16, null, true); });
      R(136, 74, 5, .3, .6, 'no', 2.4, [18, 170, .5, 1.3]);
      [226, 200, 172, 142].forEach(function (y, j) { L(onde(y, 3, 2 + j, j), 1.3 + j * .16, 1.8 + j * .16, j === 3 ? 'sf' : 'ti'); }); X(26, 134, 'surface', 1.9, 2.3);
      X(300, 216, '40 millions d’années', 2.1, 2.6, null, 'm'); R(154, 244, 9, 2.2, 2.9, 'no', null, [296, -106, 3.2, 3.9]);
      F(onde(126, 3, 6, 0, 330, 540), 3.05, 3.5, 'ti'); F('M330 142q40 10 60-14', 3.05, 3.5); X(470, 116, 'la Baltique', 3.2, 3.7);
    } else if (ty === 'J') {
      var fj = function (x) { return 256 - 3 * Math.sin((x - 20) / 520 * Math.PI); }; Bd(wv(40, 3, 5), fj, 'pw'); Bd(fj, K(300), 'p3d'); F(onde(40, 3, 5), -1, 0, 'ti'); X(26, 30, 'la mer', -1, 0); Lf(fj, 'sf'); X(26, 284, 'vase', -1, 0);
      var wj = [226, 200, 172, 142].map(function (y, j) { return wv(y, 3, 2 + j, j); }); wj.forEach(function (f, j) { Bd(f, j ? wj[j - 1] : fj, ['p3', 'p1', 'p3d', 'p1b'][j], 1.5 + j * .12, 2 + j * .12, null, true); });
      [226, 200, 172, 142].forEach(function (y, j) { L(onde(y, 3, 2 + j, j), 1.5 + j * .12, 2 + j * .12, 'ti'); });
      Wv(function (t) { var y = 30 + 208 * ease((t - 1) / .9), h = 22 - 13 * ease((t - 2.1) / .8), w = 96 + 20 * ease((t - 2.1) / .8), x = 190 + 90 * ease(t / 1) - (w - 96) / 2; y += (22 - h); return 'M' + x + ' ' + y + 'h' + w + 'a' + h / 2 + ' ' + h / 2 + ' 0 0 1 0 ' + h + 'h' + (-w) + 'a' + h / 2 + ' ' + h / 2 + ' 0 0 1 0 ' + (-h) + 'Z'; }, .05, .4, 'bo');
      [240, 290, 340].forEach(function (x) { L(fleche(x, 150, x, 190), 2.1, 2.5, 'gr', 3); }); X(400, 244, '180 millions d’années', 2.4, 2.9, null);
      F('M236 262h108', 3.2, 3.7, 'ti');
    } else if (ty === 'K') {
      var vol = function (x) { var u = (x - 170) / 78; return 196 - 96 * Math.exp(-u * u) - 3 * Math.sin(x / 60); }; S = vol;
      Bd(vol, wv(236, 3, 2), 'p3d'); Bd(wv(236, 3, 2), K(300), 'p2'); Lf(wv(236, 3, 2), 'ti');
      Fp('M84 286C84 252 256 252 256 286C256 320 84 320 84 286Z', 'p6', -1, 0, null, true); Fp('M84 286C84 252 256 252 256 286C256 320 84 320 84 286Z', 'gch', -1, 0); F('M84 286C84 252 256 252 256 286', -1, 0); pts(170, 282, 66, 14, 12, .1, .9, 2);
      Fp('M162 262C166 210 164 150 160 97H180C176 150 174 210 178 262Z', 'p6', .7, 1.1, null, true); F('M162 262C166 210 164 150 160 97M180 97C176 150 174 210 178 262', .7, 1.1);
      FL('M170 262V100', .8, 1.2, 2.4);
      var front = function (t) { return 176 + 238 * ease((t - 1.05) / .85); }, ep = function (x, X1) { var v = cl((X1 - x) / 34); return 27 * Math.sqrt(1 - (1 - v) * (1 - v)) * cl((x - 158) / 14); };
      var coulee = function (e0, e1) { return function (t) { var X1 = front(t), d = '', g = '', x, n = 34, j; for (j = 0; j <= n; j++) { x = 158 + (X1 - 158) * (1 - Math.pow(1 - j / n, 1.7)); var h = ep(x, X1); d += (j ? 'L' : 'M') + x.toFixed(1) + ' ' + (vol(x) - h * e1).toFixed(1); g = 'L' + x.toFixed(1) + ' ' + (vol(x) - h * e0).toFixed(1) + g; } return d + g + 'Z'; }; };
      E.push({ k: 'w', fn: coulee(0, 1), a: 1, b: 1.1, c: 'pa' }); E.push({ k: 'w', fn: coulee(0, 1), a: 1, b: 1.1, c: 'bd', pat: 'p1' }); Wv(coulee(0, 1), 1, 1.1);
      E.push({ k: 'w', fn: coulee(.56, 1), a: 2.05, b: 2.7, c: 'ma' }); Wv(function (t) { return coulee(.86, .92)(t); }, 2.4, 2.9, 'lu');
      [320, 352, 384].forEach(function (x, j) { FL('M' + x + ' ' + (vol(x) - 32) + 'q5 -9 0 -18t0 -18', 1.6 + j * .1, 2, 2.9, 'va'); });
      [[424, 184, 20], [444, 190, 75], [464, 187, 130], [434, 199, 200], [482, 195, 40]].forEach(function (c, j) { C(c[0], c[1], 7 - j * .4, 3.05 + j * .1, 3.6 + j * .05, c[2]); });
    } else if (ty === 'L') {
      Bd(top, wv(96, 3, 3), 'p1'); Bd(wv(96, 3, 3), K(300), 'p1b'); vallee(150, 3.05, 3.8, 210); Lf(wv(96, 3, 3), 'ti', null, null, 3.1);
      var pl = 'M60 300C70 200 150 150 280 150C410 150 490 200 500 300Z'; Fp(pl, null, .1, .8, null, true); Fp(pl, 'gch', .2, .9, 2.4); Fp(pl, 'p6', 1.1, 2); L('M60 300C70 200 150 150 280 150C410 150 490 200 500 300', .1, .8); pts(280, 230, 150, 50, 20, .3, .9, 1.9);
      [[150, 232, 20], [186, 206, 70], [226, 188, 10], [214, 236, 50], [262, 214, 80], [300, 244, 25], [252, 262, 60], [168, 268, 5]].forEach(function (c, j) { C(c[0], c[1], 9, 1.15 + j * .06, 2, c[2]); });
      loupe(262, 214, 408, 118, 62, 2.05, 2.35); var n9 = 13; for (i = 0; i < n9; i++) F(tranche(408, 118, 61, 57 + i * 122 / n9, 57 + (i + 1) * 122 / n9), 2.3 + i * .035, 2.6 + i * .035, i % 2 ? 'lm' : 'lo');
      R(408, 118, 62, 2.05, 2.35, 'so');
      [0, 1, 2].forEach(function (j) { var y = 104 + j * 18.8; L('M' + (372 - j * 4) + ' 66L408 ' + y + 'L' + (444 + j * 4) + ' 66', 3.05 + j * .15, 3.6 + j * .1, 'ry'); });
    } else if (ty === 'M') {
      var bn = [[86, 'p1'], [112, 'p3d'], [138, 'p6']], f1 = wv(138, 2.5, 2, 1), f2 = wv(184, 2.5, 2, 1), pv = top; bn.forEach(function (b, j) { var f = j === 2 ? f1 : wv(b[0], 2.5, 2, 1); Bd(pv, f, b[1]); pv = f; });
      Bd(f1, f2, 'pf'); pv = f2; [[208, 'p6'], [236, 'p3d'], [262, 'p6'], [310, 'p3d']].forEach(function (b) { var f = wv(b[0], 2.5, 2, 1); Bd(pv, f, b[1]); pv = f; });
      E.push({ k: 'w', fn: function (t) { var X1 = -6 + 580 * ease((t - 2.02) / .85), d = '', g = '', x, j; for (j = 0; j <= 30; j++) { x = -6 + (X1 + 6) * j / 30; d += (j ? 'L' : 'M') + x.toFixed(1) + ' ' + f1(x).toFixed(1); g = 'L' + (x + 7 * Math.sin(j)).toFixed(1) + ' ' + f2(x).toFixed(1) + g; } return d + g + 'Z'; }, a: 2, b: 2.05, c: 'or' });
      for (i = 0; i < 80; i++) { var x0 = 3 + i * 7, dx = 2.4 * Math.sin(i * 1.7); F('M' + x0 + ' ' + f1(x0).toFixed(1) + 'q' + dx.toFixed(1) + ' 23 0 46', -1, 0, 'fi'); }
      [86, 112, 208, 236, 262].forEach(function (y) { Lf(wv(y, 2.5, 2, 1), 'ti'); }); Lf(f1, ''); Lf(f2, '');
      vallee(150, 3.05, 3.7, 300);
      ['M120 52L112 96L126 138L118 186L130 240', 'M300 52L308 92L294 138L304 186L292 246', 'M462 52L454 100L468 138L458 186L470 232'].forEach(function (d, j) { L(d, .95 + j * .06, 1.5, '', j === 1 ? 3.1 : null); FL(d, 1.2 + j * .1, 1.7, 2.9); });
      Wv(function (t) { var y = 11 + 24 * (.5 - .5 * Math.cos((t - 3) * 6.283)), d = '', g = '', x; for (x = -6; x <= 566; x += 13) { if (x > 208 && x < 392) continue; d += (d ? (x === 397 || Math.abs(x - 397) < 7 ? 'M' : 'L') : 'M') + x + ' ' + (f1(x) + y).toFixed(1); } return d; }, 3.3, 3.6, 'ec');
    } else if (ty === 'N') {
      /* la défense en coupe : axe courbe, demi-largeur, cornets emboîtés */
      var ax = function (u) { var v = 1 - u; return [v * v * 40 + 2 * v * u * 300 + u * u * 516, v * v * 116 + 2 * v * u * 196 + u * u * 40]; }, la = function (u) { return 42 * Math.pow(Math.max(0, 1 - u), .5) * (1 - .18 * u); };
      var bordN = function (u, h) { var a = ax(u - .004), b = ax(u + .004), m = ax(u), dx = b[0] - a[0], dy = b[1] - a[1], q = Math.sqrt(dx * dx + dy * dy); return [m[0] - dy / q * h, m[1] + dx / q * h]; };
      var cornet = function (ap, pente) { var g = '', d = '', j, u, h, p; for (j = 0; j <= 40; j++) { u = ap * (1 - j / 40); h = pente ? pente * (ap - u) : la(u); if (pente && h > la(u) - 2.4) break; p = bordN(u, h); d += 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); p = bordN(u, -h); g = 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + g; } return 'M' + (g + d).slice(1); };
      var dent = cornet(1), pulpe = cornet(.34, 116) + 'Z';
      Fp('M-6 -6H84C108 74 108 170 80 306H-6Z', 'p2', -1, 0, null, true); F('M84 -6C108 74 108 170 80 306', -1, 0, 'ti');
      Fp(dent + 'Z', 'p3', -1, 0, null, true); Fp(pulpe, 'p6', .9, 1.4, null, true); F(pulpe, .9, 1.4); L(dent, .05, .9, 'sf');
      for (i = 0; i < 7; i++) L(cornet(.94 - i * .085, 116), 1.95 + i * .11, 2.3 + i * .11, i === 6 ? 'cn' : 'ti');
      pts(96, 134, 34, 22, 18, 1.1, 1.8);
      var ce = [388, 222], rr = 62; F('M' + bordN(.56, la(.56) + 6).join(' ') + 'L' + bordN(.56, -la(.56) - 6).join(' '), 2.9, 3.2, 'da'); F('M' + bordN(.56, la(.56) + 6).join(' ') + 'L' + (ce[0] - 30) + ' ' + (ce[1] - rr + 8), 2.9, 3.2, 'ti');
      Fp('M' + (ce[0] - rr) + ' ' + ce[1] + 'a' + rr + ' ' + rr + ' 0 1 0 ' + 2 * rr + ' 0a' + rr + ' ' + rr + ' 0 1 0 ' + (-2 * rr) + ' 0Z', 'p7', 2.95, 3.25, null, true); E.push({ k: 'f', r: [ce[0], ce[1], rr - 5], a: 2.95, b: 3.25, c: 'di' }); R(ce[0], ce[1], rr, 2.95, 3.25, 'so');
      for (i = 0; i < 44; i++) [1, -1].forEach(function (sg) { var d = '', j, r, a; for (j = 0; j <= 8; j++) { r = 10 + (rr - 15) * j / 8; a = i / 44 * 6.2832 + sg * 1.15 * (j / 8); d += (j ? 'L' : 'M') + (ce[0] + r * Math.cos(a)).toFixed(1) + ' ' + (ce[1] + r * Math.sin(a)).toFixed(1); } F(d, 3.15 + i * .008, 3.45 + i * .008, 'sc'); });
      R(ce[0], ce[1], 2.4, 3.1, 3.3, 'pt');
    } else if (ty === 'O') {
      S = wv(26, 3, 5); Bd(S, K(300), 'pw'); Lf(S, 'ti');
      var do_ = function (x) { return 236 - 112 * Math.pow(Math.sin(Math.PI * cl((x - 60) / 440)), .62); }, arc = function (a, b, e0, e1) { var d = '', j, x; for (j = 0; j <= 30; j++) { x = a + (b - a) * j / 30; d += (j ? 'L' : 'M') + x.toFixed(1) + ' ' + (do_(x) - e0 - (e1 - e0) * j / 30).toFixed(1); } return d; };
      var bande = function (a, b, i0, i1, o0, o1) { var g = arc(b, a, i1, i0).replace('M', 'L'); return arc(a, b, o0, o1) + g + 'Z'; };
      Fp('M60 236C130 270 430 270 500 236L488 214C400 236 160 236 72 214Z', 'p1', -1, 0, null, true); Fp(bande(60, 500, -14, -14, 0, 0) , 'p6', -1, 0, null, true); Fp(arc(66, 494, -14, -14) + 'L500 240C430 268 130 268 60 240Z', 'p1', -1, 0, null, true); F(arc(66, 494, -14, -14), -1, 0, 'ti'); F('M60 236C130 270 430 270 500 236', -1, 0);
      Fp('M496 226C520 206 548 212 552 226C552 242 520 248 494 240Z', 'p1', -1, 0, null, true); F('M496 226C520 206 548 212 552 226C552 242 520 248 494 240', -1, 0); R(536, 222, 1.8, -1, 0, 'pt');
      Fp('M400 250C420 276 400 296 372 298C372 282 366 268 356 258Z', 'p1', -1, 0, null, true); F('M400 250C420 276 400 296 372 298C372 282 366 268 356 258', -1, 0);
      for (i = 0; i < 5; i++) { var a0 = 428 - i * 84, b0 = Math.max(62, a0 - 104), pq = bande(Math.min(496, a0 + 66), b0 + 60, 0, 1, 3, 9); F(pq, -1, 0, 'bl'); }
      loupe(404, do_(404) - 3, 428, 98, 62, 1, 1.35);
      F(tranche(428, 98, 61, 132, 159), 1.1, 1.45, 'pe'); for (i = 0; i < 8; i++) F(tranche(428, 98, 61, 44 + i * 11, 55 + i * 11), 1.35 + i * .16, 1.65 + i * .16, i % 2 ? 'bl b2' : 'bl');
      [[404, 62, 15, 5], [450, 80, 19, 6], [398, 96, 17, 5], [440, 112, 22, 6], [420, 126, 13, 3.6]].forEach(function (b, j) { F(tache(b[0], b[1], b[2], b[3], j), 2.1 + j * .13, 2.5 + j * .13, 'br'); });
      R(428, 98, 62, 1, 1.35, 'so'); [400, 428, 456].forEach(function (x) { FL('M' + x + ' 152V136', 1.3, 1.7, 2.9); });
      F('M196 200L226 164L330 160L368 192L344 234L222 238Z', 3.02, 3.35, 'bl pq'); [[236, 184, 24, 9], [300, 178, 28, 9], [264, 212, 30, 11], [330, 208, 20, 9], [222, 214, 13, 7]].forEach(function (b, j) { F(tache(b[0], b[1], b[2], b[3], j), 3.15 + j * .06, 3.5 + j * .06, 'br'); });
    }
    return E;
  }

  /* ——— le montage ——— */
  function el(tag, at, par) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (par) par.appendChild(e); return e; }
  var UID = 0, ICI = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
  /* les lavis : une teinte d'aquarelle par roche */
  var LAV = { p1: '#F0DC9C', p1b: '#F2C4B4', p2: '#B7D0E2', p3: '#F6C8B0', p3d: '#D6C6E8', p4: '#AFD3B8', p5: '#D2E6D6', p6: '#F4CCD0', p7: '#E8D096', pw: '#B0DDE6', ci: '#E3EDEF', pf: '#8FA9BC' };
  /* la légende : pour chaque type de coupe, les roches dans l'ordre, avec leur teinte naturelle */
  var SED = '#DAD5C1', GNE = '#C7BCB8', SCH = '#A8B2AB', CAL = '#E4E2D8', GRA = '#DCC3BA', MER = '#A9CBD2', SAB = '#DED5BB', ARG = '#BFC2B8';
  var LEG = {
    K: [['p1', 'Lave rhyolitique', '#CFC3B8'], ['p3d', 'Cendres et laves anciennes', '#A6A5A3'], ['p2', 'Socle', '#C2C4BC'], ['p6', 'Magma riche en silice', '#E2B79A']],
    L: [['p1', 'Sédiments', SED], ['p1b', 'Gneiss', GNE], ['p6', 'Anorthosite : roche de feldspath', '#B4B9BA']],
    M: [['p1', 'Sédiments', SED], ['p3d', 'Bancs de fer : hématite, magnétite', '#8E9096'], ['p6', 'Jaspe', '#C9A596'], ['pf', 'Crocidolite', '#8FA9BC']],
    N: [['p2', 'Os de la mâchoire', '#D3D2C8'], ['p3', 'Dentine', '#EFE6D0'], ['p6', 'Pulpe', '#E3BFB6'], ['p7', 'Cément', '#D2C4A6']],
    O: [['pw', 'Eau de mer', MER], ['p6', 'Os de la carapace', '#E2DCCB'], ['p1', 'Corps', '#C6CBB6']],
    A: [['p1', 'Sédiments', SED], ['p2', 'Croûte : granite et gneiss', GRA], ['p1b', 'Croûte profonde', GNE], ['p3', 'Manteau : péridotite', '#A9B588'], ['p4', 'Kimberlite', '#8C9AA1']],
    B: [['p2', 'Schiste', SCH], ['p1', 'Quartzite', SED], ['p5', 'Calcaire, puis marbre', CAL], ['p1b', 'Gneiss', GNE], ['p3', 'Roche en fusion partielle', '#D6B9AF']],
    C: [['p1', 'Sédiments', SED], ['p5', 'Calcaire', CAL], ['p2', 'Schiste noir', '#9AA19F'], ['p1b', 'Gneiss', GNE], ['p6', 'Granite', GRA]],
    D: [['p1', 'Roches de couverture', SED], ['p2', 'Schiste', SCH], ['p6', 'Granite et pegmatite', GRA]],
    E: [['p3d', 'Basalte', '#8F9498'], ['p1', 'Sédiments', SED]],
    F: [['p1', 'Grès', SAB], ['p5', 'Calcaire', CAL], ['p2', 'Argile', ARG]],
    G: [['pw', 'Eau de mer', MER], ['p1', 'Manteau de l’huître', '#E3D4CC'], ['p2', 'Coquille', '#C9CCC6']],
    H: [['pw', 'Eau de mer', MER], ['p3d', 'Fond marin', '#B9BDB8'], ['p6', 'Rocher', '#B3B1AD']],
    I: [['p7', 'Tronc du conifère', '#C8BA9F'], ['p2', 'Sol de la forêt', '#A9AF9F'], ['p3', 'Sable', SAB], ['p1', 'Argile', ARG], ['p5', 'Craie', CAL]],
    J: [['pw', 'Eau de mer', MER], ['p3d', 'Vase', '#9EA39E'], ['p3', 'Sable', SAB], ['p1', 'Argile', ARG], ['p1b', 'Schiste bitumineux', '#8B8F8E']]
  };
  /* les cristaux dessinés à l'encre : la forme réelle de chaque espèce, en faces [ombre 0 à 3, points] */
  var HAB = { 'diamant': 'octa', 'spinelle': 'octa', 'peridot': 'ortho', 'rubis': 'baril', 'saphir': 'baril', 'grenat': 'dodeca', 'escarboucle': 'dodeca', 'demantoide': 'dodeca', 'tanzanite': 'ortho', 'emeraude': 'prisme', 'aigue-marine': 'prisme', 'cristal-de-roche': 'pointe', 'citrine': 'pointe', 'amethyste': 'pointe', 'tourmaline': 'tri', 'topaze': 'ortho', 'alexandrite': 'ortho', 'pierre-de-lune': 'ortho', 'zircon': 'tetra', 'jade': 'bloc', 'lapis-lazuli': 'bloc', 'saphir-padparadscha': 'baril', 'tsavorite': 'dodeca', 'rhodolite': 'dodeca', 'spessartite': 'dodeca', 'iolite': 'ortho', 'sphene': 'ortho', 'oeil-de-tigre': 'bloc', 'jaspe': 'bloc', 'marcassite': 'cube', 'hematite': 'bloc', 'rhodochrosite': 'bloc', 'oeil-de-chat': 'ortho', 'morganite': 'prisme', 'heliodore': 'prisme', 'tourmaline-paraiba': 'tri', 'rubellite': 'tri', 'kunzite': 'ortho', 'labradorite': 'ortho', 'obsidienne': 'eclat' };
  var NHAB = { octa: 'octaèdre', baril: 'tonnelet hexagonal', dodeca: 'dodécaèdre rhomboïdal', prisme: 'prisme hexagonal', pointe: 'prisme et pyramide', tri: 'prisme strié', ortho: 'prisme orthorhombique', tetra: 'prisme quadratique', bloc: 'masse compacte', cube: 'cube', eclat: 'éclat, sans cristal' };
  var NPR = { 'labradorite': 'prisme triclinique', 'pierre-de-lune': 'prisme monoclinique', 'kunzite': 'prisme monoclinique', 'sphene': 'cristal monoclinique' };
  function forme(h) {
    var dn = function (p, dy) { return [p[0], p[1] + dy]; }, f = [], st = '';
    if (h === 'octa') { var T = [0, -1], B = [0, 1], L = [-.84, -.04], Rr = [.84, .1], Fv = [-.14, .22]; f = [[0, [T, L, Fv]], [1, [T, Fv, Rr]], [2, [B, L, Fv]], [3, [B, Fv, Rr]]]; }
    else if (h === 'dodeca') { var v = [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3 - Math.PI / 2; return [.9 * Math.cos(a), .9 * Math.sin(a)]; }), C = [-.04, .06]; f = [[0, [v[5], v[0], v[1], C]], [3, [v[1], v[2], v[3], C]], [1, [v[3], v[4], v[5], C]]]; }
    else if (h === 'baril') { var ws = [[-1, .24], [-.36, .52], [.36, .52], [1, .24]], cs = [-1, -.42, .5, 1], sh = [[1, 0, 2], [1, 0, 3], [2, 1, 3]]; for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) f.push([sh[r][c], [[cs[c] * ws[r][1], ws[r][0]], [cs[c + 1] * ws[r][1], ws[r][0]], [cs[c + 1] * ws[r + 1][1], ws[r + 1][0]], [cs[c] * ws[r + 1][1], ws[r + 1][0]]]]); }
    else if (h === 'tetra') { var P = [0, -1], l = [-.5, -.46], m = [-.06, -.3], rr = [.5, -.46], Bp = [0, 1], d = .84; f = [[0, [P, l, m]], [2, [P, m, rr]], [1, [l, m, dn(m, d), dn(l, d)]], [3, [m, rr, dn(rr, d), dn(m, d)]], [2, [dn(l, d), dn(m, d), Bp]], [3, [dn(m, d), dn(rr, d), Bp]]]; }
    else if (h === 'ortho') { var a = [-.5, -.7], ff = [-.3, -.56], e = [.26, -.56], dd = [.5, -.7], r1 = [-.36, -.98], r2 = [.2, -.98], q = 1.42; f = [[0, [r1, r2, e, ff]], [1, [r1, a, ff]], [2, [r2, dd, e]], [2, [a, ff, dn(ff, q), dn(a, q)]], [1, [ff, e, dn(e, q), dn(ff, q)]], [3, [e, dd, dn(dd, q), dn(e, q)]]]; }
    else if (h === 'pointe' || h === 'tri') { var w = h === 'tri' ? .34 : .5, ap = [0, h === 'tri' ? -.98 : -1], y0 = h === 'tri' ? -.74 : -.42, a2 = [-w, y0], f2 = [-w * .56, y0 + .13], e2 = [w * .46, y0 + .13], d2 = [w, y0], q2 = (h === 'tri' ? .92 : .86) - y0 - .13; f = [[1, [ap, a2, f2]], [0, [ap, f2, e2]], [2, [ap, e2, d2]], [2, [a2, f2, dn(f2, q2), dn(a2, q2 - .1)]], [1, [f2, e2, dn(e2, q2), dn(f2, q2)]], [3, [e2, d2, dn(d2, q2 - .1), dn(e2, q2)]]];
      if (h === 'tri') [-.12, .02, .1].forEach(function (x) { st += 'M' + x + ' ' + (y0 + .2) + 'V' + (y0 + .1 + q2); }); }
    else if (h === 'prisme') { var a3 = [-.5, -.78], b3 = [-.22, -.92], c3 = [.28, -.92], d3 = [.5, -.78], e3 = [.22, -.64], f3 = [-.28, -.64], q3 = 1.5; f = [[0, [a3, b3, c3, d3, e3, f3]], [2, [a3, f3, dn(f3, q3), dn(a3, q3)]], [1, [f3, e3, dn(e3, q3), dn(f3, q3)]], [3, [e3, d3, dn(d3, q3), dn(e3, q3)]]]; }
    else if (h === 'eclat') { f = [[1, [[-.9, .2], [-.3, -.7], [.5, -.62], [.2, .1], [-.3, .5]]], [3, [[.5, -.62], [.95, .1], [.2, .1]]], [2, [[.2, .1], [.95, .1], [.3, .66], [-.3, .5]]]]; st = 'M-.62 .12Q-.3 -.12 -.14 -.5M-.4 .28Q0 0 .14 -.52M-.14 .34Q.14 .1 .32 -.4'; }
    else if (h === 'cube') { var q0 = [-.78, -.5], q1 = [.3, -.5], q2 = [.3, .78], q3 = [-.78, .78], ox = .46, oy = -.36, sh2 = function (p) { return [p[0] + ox, p[1] + oy]; }; f = [[1, [q0, q1, q2, q3]], [0, [q0, sh2(q0), sh2(q1), q1]], [3, [q1, sh2(q1), sh2(q2), q2]]]; [-.3, .05, .4].forEach(function (y) { st += 'M-.7 ' + y + 'H.22'; }); }
    else if (h === 'bloc') { var o = [[-.86, -.2], [-.5, -.72], [.12, -.86], [.74, -.52], [.9, .1], [.56, .7], [-.2, .84], [-.78, .44]], k1 = [-.18, -.22], k2 = [.3, .2]; f = [[0, [o[0], o[1], o[2], k1]], [1, [o[2], o[3], o[4], k2, k1]], [2, [o[0], k1, k2, o[6], o[7]]], [3, [o[4], o[5], o[6], k2]]]; }
    else return null;
    return { f: f, st: st };
  }
  /* les repères : noms fléchés [x, y, texte, de, à, côté] et horizons de profondeur [y, texte, de, à], suivis par la caméra */
  var NOT = {
    K: [[128, 274, 'Chambre magmatique', .2, 1.1], [172, 170, 'Cheminée', 1.1, 1.9], [300, 158, 'Coulée pâteuse', 1.7, 2.2], [346, 172, 'Bordure vitreuse, sans cristaux', 2.5, 3.1], [444, 190, 'Éclats à cassure courbe', 3.5, 4]],
    L: [[330, 260, 'Magma', .5, 1.1], [300, 244, 'Cristaux de feldspath', 1.7, 2.1], [350, 134, 'Lamelles : environ 0,0001 mm', 2.8, 3.1, 1], [388, 84, 'Réflexions successives', 3.6, 4, 1]],
    M: [[330, 160, 'Lit de fibres bleues', .3, 1], [304, 112, 'Eaux chargées de silice', 1.3, 2.05], [180, 160, 'Fer oxydé : du bleu au doré', 2.35, 3.05], [430, 160, 'Reflet mobile', 3.5, 4]],
    N: [[60, 70, 'Mâchoire', .3, 1], [330, 130, 'Défense', .5, 1], [104, 134, 'Cavité de la pulpe', 1.4, 2], [250, 142, 'Couches de croissance', 2.5, 3.05], [410, 206, 'Lignes de Schreger', 3.6, 4]],
    O: [[200, 128, 'Plaques imbriquées', .3, 1], [428, 146, 'Peau : elle produit la kératine', 1.4, 2.05], [374, 84, 'Kératine et pigments', 2.4, 3.05, 1], [356, 180, 'Vue par transparence', 3.5, 4]],
    A: [[150, 158, 'Moho : limite croûte–manteau', -1, 2.1], [290, 246, 'Zone de stabilité', 1.2, 2.1], [300, 170, 'Cheminée de kimberlite', 2.5, 4], [420, 44, 'Diamants libérés par l’érosion', 3.5, 4]],
    B: [[84, 168, 'Compression', 1.1, 2.1], [280, 118, 'Charnière du pli', 1.7, 3.1], [204, 190, 'Cristaux dans la roche transformée', 2.4, 3.1], [440, 60, 'Alluvions', 3.4, 4]],
    C: [[330, 276, 'Intrusion granitique', .5, 1.1], [286, 216, 'Fracture', 1.2, 2], [230, 187, 'Fluides hydrothermaux', 1.6, 2.6, 1], [300, 150, 'Filon minéralisé', 2.3, 4]],
    D: [[330, 270, 'Magma granitique', .5, 1.6], [330, 270, 'Granite', 1.8, 4]],
    E: [[150, 82, 'Bulle de gaz dans la lave', .4, 1], [392, 66, 'Eaux chargées de silice', 1.2, 2.1], [304, 150, 'Dépôts successifs de silice', 2.3, 4, 1]],
    F: [[226, 26, 'Eaux de pluie', .2, 1], [284, 96, 'Infiltration par les fissures', 1.1, 2], [410, 36, 'Évaporation', 2.1, 2.9, 1], [292, 180, 'Dépôt dans les fissures', 2.4, 4]],
    G: [[280, 190, 'Corps étranger', 1.9, 2.15], [300, 174, 'Couches de nacre', 2.3, 3.1], [304, 184, 'Perle', 3.3, 4]],
    H: [[280, 240, 'Fixation de la larve', .95, 1.5], [280, 206, 'Squelette calcaire', 1.7, 3], [300, 130, 'Polypes', 3.3, 4]],
    I: [[132, 120, 'Coulée de résine', .4, 1.2], [300, 190, 'Enfouissement sous les sédiments', 1.6, 2.6], [164, 244, 'Résine fossilisée : ambre', 2.4, 3.1], [450, 138, 'Rejeté par la mer Baltique', 3.5, 4, 1]],
    J: [[346, 250, 'Dépôt dans la vase', 1.3, 2], [344, 170, 'Compaction', 2.1, 3], [344, 258, 'Jais', 3.3, 4]]
  };
  var HOR = { K: [[282, '5 km', -1, 1.2]], L: [[52, '0 km', -1, 3], [232, '15 km', -1, 3]], A: [[52, '0 km', -1, 4], [92, '10 km', -1, 4], [158, '35 km', -1, 4], [246, '170 km', -1, 4]], B: [[168, '25 km', 1.6, 3.1]], C: [[52, '0 km', -1, 3], [162, '4 km', -1, 3], [270, '8 km', -1, 3]], D: [[52, '0 km', -1, 3], [276, '10 km', -1, 3]], F: [[52, '0 m', -1, 4], [214, '30 m', -1, 4]] };
  /* la vraie pierre brute, rendue en volume une fois par pierre et par angle */
  var M3 = null, VUES = {};
  function vues(nom) {
    if (!nom || !window.TAOAPierre3D) return null; if (VUES[nom]) return VUES[nom];
    try { M3 = M3 || window.TAOAPierre3D.creer(); if (!M3 || M3.noms.indexOf(nom) < 0) return null; var c = document.createElement('canvas'); c.width = c.height = 380;
      VUES[nom] = [.5, 2.3, 4.1].map(function (a) { M3.dessiner(c, nom, 0, a, 2, .78); return c.toDataURL('image/png'); }); } catch (err) { return null; }
    return VUES[nom];
  }
  function motifs() {
    if (document.getElementById('fo-defs')) return;
    var h = function (id, w, hh, c) { return '<pattern id="fo-' + id + '" width="' + w + '" height="' + hh + '" patternUnits="userSpaceOnUse">' + c + '</pattern>'; }, st = 'fill="none" stroke="#26221E" stroke-width=".42" stroke-opacity=".26"', pt = 'fill="#26221E" fill-opacity=".34"';
    var d = document.createElement('div'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    d.innerHTML = '<svg id="fo-defs" width="0" height="0" aria-hidden="true"><defs>' +
      h('p1', 6, 6, '<path d="M-1 7L7 -1" ' + st + '/>') + h('p1b', 10, 10, '<path d="M-1 11L11 -1" ' + st + '/>') + h('p2', 7, 7, '<path d="M-1 -1L8 8" ' + st + '/>') +
      h('p3', 14, 14, '<g ' + pt + '><circle cx="2" cy="3" r=".55"/><circle cx="9" cy="1.5" r=".5"/><circle cx="6" cy="8" r=".55"/><circle cx="12" cy="10.5" r=".5"/><circle cx="2.5" cy="12" r=".5"/></g>') +
      h('p3d', 9, 9, '<g ' + pt + '><circle cx="1.5" cy="2" r=".6"/><circle cx="6" cy="1" r=".5"/><circle cx="4" cy="5.5" r=".6"/><circle cx="8" cy="7" r=".5"/><circle cx="1.5" cy="7.5" r=".5"/></g>') +
      h('ph', 1.6, 1.6, '<path d="M-1 2.6L2.6 -1" fill="none" stroke="#26221E" stroke-width=".22" stroke-opacity=".6"/>') + h('p4', 5, 5, '<path d="M-1 6L6 -1M-1 -1L6 6" ' + st + '/>') +
      h('p5', 22, 9, '<path d="M0 .5H22M0 5H22" ' + st + '/><path d="M6 .5V5M17 5V9.5" ' + st + ' opacity=".55"/>') +
      h('p6', 16, 16, '<path d="M2 3l3 1M10 2l-1 3M13 9l2-2M5 10l2 2M9 13h3M1 14l1-3M7 6l2 1" ' + st + '/>') +
      h('p7', 5, 40, '<path d="M1.5 0V40M4 6V30" ' + st + '/>') +
      h('pf', 3, 40, '<path d="M1.5 0V40" ' + st + '/>') + h('pw', 26, 9, '<path d="M2 2.5h9M15 7h8" ' + st + '/>') +
      '<pattern id="fo-gn" width="300" height="300" patternUnits="userSpaceOnUse"><image href="' + ICI + 'lavis.webp" width="300" height="300" preserveAspectRatio="none"/></pattern>' +
      '<linearGradient id="fo-gch" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0" stop-color="#F0C46E" stop-opacity="0"/><stop offset="1" stop-color="#F0C46E" stop-opacity=".24"/></linearGradient></defs></svg>';
    document.body.appendChild(d);
  }
  function monter(box) {
    var s = box.dataset.s, rc = RECITS[s]; box.classList.add('fo-ok'); if (!rc) { var sec = box.closest('section'); if (sec) sec.hidden = true; return; }
    var E = scene(rc[0], s, rc[2]), svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': 'Coupe animée : ' + T[rc[0]].toLowerCase() });
    box.style.setProperty('--fo-c', box.dataset.c || '#888');
    var nv = document.querySelector('.sl-v'), nom = nv ? nv.textContent : '';
    box.innerHTML = '<p class="fo-t"><b class="fo-n"></b><span>' + T[rc[0]] + '</span><button type="button" class="fo-g" aria-expanded="false"><i>Ouvrir la planche</i><i>Fermer</i></button></p><div class="fo-v"><b class="fo-z"></b></div><aside class="fo-p"><dl class="fo-m"><div><dt>Profondeur</dt><dd></dd></div><div><dt>Température</dt><dd></dd></div><div><dt>Pression</dt><dd></dd></div><div class="fo-du"><dt>Temps</dt><dd></dd></div></dl><figure class="fo-pt"></figure><div class="fo-lg"><span>Légende</span><ul></ul></div><p class="fo-f"><span>Composition</span><b></b></p><p class="fo-no">Coupe schématique, échelle non respectée · ordres de grandeur</p></aside><ol class="fo-ol">' + rc[1].map(function (t, i) { return '<li><button type="button" data-k="' + i + '"><span>' + (i + 1) + '</span>' + t + '</button></li>'; }).join('') + '</ol><button type="button" class="fo-r">Rejouer</button>';
    box.querySelector('.fo-n').textContent = nom;
    box.querySelector('.fo-v').appendChild(svg); motifs(); var uid = 'fo-g' + (++UID);
    el('defs', {}, svg).innerHTML = '<radialGradient id="' + uid + '"><stop offset="0" style="stop-color:var(--fo-c);stop-opacity:.42"/><stop offset="1" style="stop-color:var(--fo-c);stop-opacity:0"/></radialGradient>';
    var im = null, nc = 0, hab = HAB[s], fm = forme(hab), tn = {}, lg = box.querySelector('.fo-lg ul'), zo = box.querySelector('.fo-z');
    (LEG[rc[0]] || []).forEach(function (l) { tn[l[0]] = l[2]; var li = document.createElement('li'); li.innerHTML = '<svg viewBox="0 0 30 16" aria-hidden="true"><rect width="30" height="16" fill="' + l[2] + '"/><rect width="30" height="16" fill="url(#fo-' + l[0] + ')"/><rect x=".25" y=".25" width="29.5" height="15.5" fill="none" stroke="#26221E" stroke-width=".5"/></svg>'; li.appendChild(document.createTextNode(l[1])); lg.appendChild(li); });
    if (nom) { var lp = document.createElement('li'); lp.innerHTML = '<i></i>'; lp.appendChild(document.createTextNode(nom + (hab ? ' · ' + (NPR[s] || NHAB[hab]) : ''))); lg.appendChild(lp); }
    var fv = box.querySelector('.fo-v'), reps = (NOT[rc[0]] || []).map(function (n) { var b = document.createElement('span'); b.className = 'fo-nt' + (n[5] ? ' g' : ''); b.textContent = n[2]; fv.appendChild(b); return { n: b, x: n[0], y: n[1], a: n[3], b: n[4], g: n[5] }; })
      .concat((HOR[rc[0]] || []).map(function (n) { var b = document.createElement('span'); b.className = 'fo-ax'; b.textContent = n[1]; fv.appendChild(b); return { n: b, x: null, y: n[0], a: n[2], b: n[3] }; }));
    E.forEach(function (e) {
      if (e.c === 'bd' && LAV[e.pat]) { e.n2 = el('path', { 'class': 'lv' }, svg); e.n2.style.fill = e.n2.style.stroke = tn[e.pat] || LAV[e.pat]; if (e.d) e.n2.setAttribute('d', e.d); }
      if (e.k === 'c' && im) { e.n = el('g', { 'class': 'cr c3' }, svg); var q = e.r * 1.55; el('ellipse', { cx: 0, cy: q * .62, rx: q * .62, ry: q * .16 }, e.n); el('image', { href: im[nc++ % im.length], x: -q, y: -q, width: 2 * q, height: 2 * q }, e.n); e.rot = (e.rot % 50) - 25; }
      else if (e.k === 'c' && fm) { e.n = el('g', { 'class': 'cr cd' }, svg); var rq = e.r * 1.25, P2 = function (p) { return (p[0] * rq).toFixed(2) + ' ' + (p[1] * rq).toFixed(2); };
        fm.f.forEach(function (fa) { var dq = 'M' + fa[1].map(P2).join('L') + 'Z'; el('path', { d: dq, 'class': 'f' + fa[0] }, e.n); if (fa[0] === 3) el('path', { d: dq, 'class': 'fh' }, e.n).style.fill = 'url(#fo-ph)'; });
        if (fm.st) el('path', { d: fm.st, 'class': 'fs', transform: 'scale(' + rq + ')' }, e.n); e.rot = hab === 'octa' || hab === 'dodeca' ? (e.rot % 30) - 15 : (e.rot % 60) - 30; }
      else if (e.k === 'c') { e.n = el('g', { 'class': 'cr' }, svg); var r = e.r; el('path', { d: 'M0 ' + (-r) + 'L' + .55 * r + ' ' + (-.45 * r) + 'V' + .45 * r + 'L0 ' + r + 'L' + (-.55 * r) + ' ' + .45 * r + 'V' + (-.45 * r) + 'Z' }, e.n); el('path', { d: 'M0 ' + (-r) + 'L' + .55 * r + ' ' + (-.45 * r) + 'V' + .45 * r + 'L0 ' + r + 'L' + .2 * r + ' ' + .45 * r + 'V' + (-.45 * r) + 'Z', 'class': 'om' }, e.n); el('path', { d: 'M0 ' + (-r) + 'L' + (-.55 * r) + ' ' + (-.45 * r) + 'V' + .45 * r + 'L0 ' + r + 'L' + (-.2 * r) + ' ' + .45 * r + 'V' + (-.45 * r) + 'Z', 'class': 'lu' }, e.n); el('path', { d: 'M0 ' + (-r) + 'L' + (-.2 * r) + ' ' + (-.45 * r) + 'V' + .45 * r + 'L0 ' + r + 'M0 ' + (-r) + 'L' + .2 * r + ' ' + (-.45 * r) + 'V' + .45 * r + 'L0 ' + r + 'M' + (-.55 * r) + ' ' + (-.45 * r) + 'H' + .55 * r + 'M' + (-.55 * r) + ' ' + .45 * r + 'H' + .55 * r, 'class': 'ar' }, e.n); }
      else if (e.t) { e.n = el('text', { x: e.t[0], y: e.t[1], 'class': e.c, 'text-anchor': e.t[3] === 'm' ? 'middle' : e.t[3] === 'e' ? 'end' : 'start' }, svg); e.n.textContent = e.t[2]; }
      else if (e.r) e.n = el('circle', { cx: e.r[0], cy: e.r[1], r: e.r[2], 'class': e.c }, svg);
      else { e.n = el('path', { 'class': (e.k === 'fl' ? 'fl ' : '') + e.c }, svg); if (e.d) e.n.setAttribute('d', e.d); if (e.k === 'l') { e.n.setAttribute('pathLength', 1); e.n.setAttribute('stroke-dasharray', 1); } }
      if (e.pat) e.n.style.fill = e.pat === 'ci' ? 'none' : 'url(#' + (e.pat === 'G' ? uid : 'fo-' + e.pat) + ')';
    });
    el('rect', { x: 0, y: 0, width: W, height: H, 'class': 'gn' }, svg).style.fill = 'url(#fo-gn)';
    var lis = [].slice.call(box.querySelectorAll('.fo-ol li')), st = { T: 0, on: false, pk: -1 };
    /* les instruments : mesures du temps en cours, chemin profondeur–température, composition */
    var ms = MES[s] || MES[rc[0]], du = DUR[s] || DUR[rc[0]], cam = CAM[rc[0]], dd = box.querySelectorAll('.fo-m dd'), vivant = 'GHIJNO'.indexOf(rc[0]) >= 0; if (rc[0] === 'N') box.classList.add('fo-na');
    box.querySelector('.fo-f b').textContent = FORM[s] || ''; if (vivant) box.classList.add('fo-vi');
    var tM = 0, dM = 0; ms.forEach(function (m) { tM = Math.max(tM, m[1]); dM = Math.max(dM, m[0]); });
    var beau = function (v) { var p = Math.pow(10, Math.floor(Math.log10(v))), q = v / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 4 ? 4 : q <= 5 ? 5 : 10) * p; }; tM = beau(tM * 1.08); dM = beau(Math.max(dM, .01) * 1.1);
    var px = function (c) { return 46 + c / tM * 196; }, py = function (d) { return 16 + d / dM * 128; };
    var g = el('svg', { viewBox: '0 0 260 178', role: 'img', 'aria-label': 'Chemin de la pierre : profondeur et température à chaque temps' }), pt = box.querySelector('.fo-pt'); pt.appendChild(g); pt.insertAdjacentHTML('beforeend', '<figcaption>Chemin de la pierre · profondeur et température</figcaption>');
    var tx = function (x, y, t, a) { var e = el('text', { x: x, y: y, 'text-anchor': a || 'middle' }, g); e.textContent = t; return e; };
    [0, .5, 1].forEach(function (u) { el('path', { d: 'M' + px(tM * u) + ' 16V144', 'class': u ? 'gr' : 'ax' }, g); el('path', { d: 'M46 ' + py(dM * u) + 'H242', 'class': u ? 'gr' : 'ax' }, g); tx(px(tM * u), 158, fr(tM * u)); tx(40, py(dM * u) + 3, u ? fProf(dM * u).replace(' km', '').replace(' m', '') : '0', 'end'); });
    tx(242, 172, 'température, °C', 'end'); tx(46, 9, 'profondeur, ' + (dM >= 1 ? 'km' : 'm'), 'start');
    if (s === 'diamant') { var lim = function (c) { return (19.4 + c / 40) * 3.3; }; el('path', { d: 'M' + px(400) + ' ' + py(lim(400)) + 'L' + px(tM) + ' ' + py(lim(tM)), 'class': 'li' }, g); tx(px(430), py(lim(430)) - 5, 'graphite', 'start'); tx(px(430), py(lim(430)) + 13, 'diamant', 'start'); }
    var trace = el('path', { 'class': 'ch' }, g), nums = ms.map(function (m, i) { var c = el('circle', { cx: px(m[1]), cy: py(m[0]), r: 2.2, 'class': 'et' }, g); return c; }), point = el('circle', { r: 4.2, 'class': 'pc' }, g);
    var cour = function (t) { var k = Math.min(3, Math.floor(t)), u = ease((t - k) / .6), a = ms[k - 1] || ms[k], b = ms[k]; return [0, 1, 2].map(function (i) { return a[i] == null || b[i] == null ? b[i] : a[i] + (b[i] - a[i]) * u; }); };
    function instruments(t) {
      var k = Math.min(3, Math.floor(t)), v = cour(t), d = 'M' + px(ms[0][1]).toFixed(1) + ' ' + py(ms[0][0]).toFixed(1), i;
      dd[0].textContent = fProf(v[0]); dd[1].textContent = fTemp(v[1]); dd[2].textContent = fPres(v[2]); if (dd[3].textContent !== du[k]) dd[3].textContent = du[k];
      for (i = 1; i < k; i++) d += 'L' + px(ms[i][1]).toFixed(1) + ' ' + py(ms[i][0]).toFixed(1); if (k > 0) d += 'L' + px(v[1]).toFixed(1) + ' ' + py(v[0]).toFixed(1);
      trace.setAttribute('d', d); point.setAttribute('cx', px(v[1]).toFixed(1)); point.setAttribute('cy', py(v[0]).toFixed(1)); nums.forEach(function (c, j) { c.style.opacity = j <= k ? 1 : .25; });
      /* la caméra */
      var c0 = cam[k - 1] || [280, 150, 1], c1 = cam[k], w = ease((t - k) / .42), cx = c0[0] + (c1[0] - c0[0]) * w, cy = c0[1] + (c1[1] - c0[1]) * w, z = 1 + (c0[2] + (c1[2] - c0[2]) * w - 1) * .62, vw = W / z, vh = H / z;
      var zt = '× ' + fr(z, 1); if (zo.textContent !== zt) zo.textContent = zt;
      var vx = Math.max(0, Math.min(W - vw, cx - vw / 2)), vy = Math.max(0, Math.min(H - vh, cy - vh / 2));
      if (st.fk !== k || !st.fw) { st.fk = k; st.fw = fv.clientWidth; } var fw = st.fw;
      reps.forEach(function (q) { var sx = q.x == null ? 0 : (q.x - vx) / vw, sy = (q.y - vy) / vh, ok = t >= q.a && t < q.b && sy > .05 && sy < .95 && (q.x == null || (sx > .04 && sx < .96)); q.n.style.opacity = ok ? 1 : 0; if (ok) { if (q.x != null) { if (q.wk !== k + '/' + fw) { q.wk = k + '/' + fw; q.w = q.n.offsetWidth; } q.n.classList.toggle('g', q.g && sx * fw > q.w ? true : (1 - sx) * fw < q.w + 4 && sx > .5); } q.n.style.left = (sx * 100).toFixed(2) + '%'; q.n.style.top = (sy * 100).toFixed(2) + '%'; } });
      svg.setAttribute('viewBox', Math.max(0, Math.min(W - vw, cx - vw / 2)).toFixed(1) + ' ' + Math.max(0, Math.min(H - vh, cy - vh / 2)).toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1));
    }
    function rendu(t) {
      E.forEach(function (e) {
        var p = e.a < 0 ? 1 : ease((t - e.a) / Math.max(.01, e.b - e.a)), out = e.o == null ? 1 : 1 - cl((t - e.o) / .45), tr = '';
        if (e.mv) { var m = ease((t - e.mv[2]) / (e.mv[3] - e.mv[2])); tr = 'translate(' + (e.mv[0] * m).toFixed(1) + ' ' + (e.mv[1] * m).toFixed(1) + ')'; }
        if (e.k === 'c') { e.n.setAttribute('transform', 'translate(' + (e.x + (e.mv ? e.mv[0] * ease((t - e.mv[2]) / (e.mv[3] - e.mv[2])) : 0)).toFixed(1) + ' ' + (e.y + (e.mv ? e.mv[1] * ease((t - e.mv[2]) / (e.mv[3] - e.mv[2])) : 0)).toFixed(1) + ') rotate(' + e.rot + ') scale(' + Math.max(.001, p).toFixed(3) + ')'); e.n.style.opacity = out; return; }
        if (tr) e.n.setAttribute('transform', tr);
        if (e.k === 'l') { if (p >= 1) e.n.removeAttribute('stroke-dasharray'); else { e.n.setAttribute('stroke-dasharray', 1); e.n.setAttribute('stroke-dashoffset', (1 - p).toFixed(3)); } e.n.style.opacity = p > 0 ? out : 0; }
        else if (e.k === 'w') { var dd2 = e.fn(t); e.n.setAttribute('d', dd2); e.n.style.opacity = p * out; if (e.n2) { e.n2.setAttribute('d', dd2); e.n2.style.opacity = p * out; } }
        else if (e.k === 'fl') { e.n.style.opacity = p * out; e.n.setAttribute('stroke-dashoffset', (-t * 26).toFixed(1)); }
        else { e.n.style.opacity = p * out; if (e.n2) e.n2.style.opacity = p * out; }
      });
      var k = Math.min(3, Math.floor(t)); if (k !== st.pk) { st.pk = k; lis.forEach(function (li, i) { li.className = i === k ? 'on' : i < k ? 'vu' : ''; }); }
      box.classList.toggle('fo-fin', t >= 4); instruments(Math.min(t, 3.999));
    }
    var t0 = 0, base = 0;
    function pas(now) { if (!st.on || !box.isConnected) { st.on = false; return; } st.T = Math.min(4, base + (now - t0) / 1000 / PAS); rendu(st.T); if (st.T < 4) requestAnimationFrame(pas); else st.on = false; }
    function jouer(de) { base = de; t0 = performance.now(); if (!st.on) { st.on = true; requestAnimationFrame(pas); } }
    var calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* la vue en grand : la planche quitte la notice et occupe tout l'écran ; Échap ou « Fermer » la remet à sa place */
    var place = null, gb = box.querySelector('.fo-g');
    function grand(oui) {
      if (oui === !!place) return; st.fw = 0;
      if (oui) { place = document.createComment('fo'); box.parentNode.insertBefore(place, box); document.body.appendChild(box); box.classList.add('fo-gd'); document.documentElement.classList.add('fo-ou'); }
      else { box.classList.remove('fo-gd'); document.documentElement.classList.remove('fo-ou'); if (place.isConnected) place.parentNode.replaceChild(box, place); else box.remove(); place = null; }
      gb.setAttribute('aria-expanded', oui ? 'true' : 'false'); if (oui) { gb.focus(); if (calme) rendu(4); else jouer(0); }
    }
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && place) grand(false); });
    box.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) { if (!place && ev.target.closest('.fo-v')) grand(true); return; } if (b === gb) { grand(!place); return; } if (b.classList.contains('fo-r')) { if (calme) rendu(4); else jouer(0); return; } var k = +b.dataset.k; if (calme) { st.on = false; rendu(k + .999); } else jouer(k); });
    box._fo = { t: function (v) { st.on = false; st.T = v; rendu(v); }, grand: grand };
    if (calme || window.FO_T != null) { rendu(window.FO_T != null ? window.FO_T : 4); return; }
    rendu(0);
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (r) { if (r[0].isIntersecting) { io.disconnect(); jouer(0); } }, { threshold: .45 }); io.observe(box.querySelector('.fo-v')); } else jouer(0);
  }
  function tout() { [].forEach.call(document.querySelectorAll('.fo:not(.fo-ok)'), monter); }
  window.TAOAFormation = { a: function (s) { return !/[?&]fo=0/.test(location.search) && !!RECITS[s]; }, tout: tout, t: function (v) { [].forEach.call(document.querySelectorAll('.fo.fo-ok'), function (b) { if (b._fo) b._fo.t(v); }); }, grand: function (oui) { var b = document.querySelector('.fo.fo-ok'); if (b && b._fo) b._fo.grand(oui); } };
  new MutationObserver(tout).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') tout(); else document.addEventListener('DOMContentLoaded', tout);
})();
