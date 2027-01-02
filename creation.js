/* Création enrichie (2 janvier 2027) : tout ce que les pages de Création disent en plus des images. Français et anglais ; l'italien et le chinois prennent l'anglais tant qu'ils ne sont pas traduits.
   Les faits viennent des documents du site : présentation de Voyage, direction créative du Labyrinthe, Journal de la Cosmogonie, extraits des conférences, invitation Ukiyo-e, articles de presse. */
window.CREA_PLUS = (function () {
  /* espaces insécables devant la ponctuation haute, en français */
  const t = (fr, en) => ({ fr: fr.replace(/ ([:;])/g, "\u00a0$1").replace(/(\d) /g, "$1\u00a0"), en });
  const P = {
    "Voyage through the Diamond Realm": { s: "voyage-through-the-diamond-realm", r: [
      t("Film de vingt minutes, en triptyque et en cinq chapitres : géologie, diamants du désert, des rivières, des glaces et du cosmos.", "A twenty-minute film in triptych and in five chapters: geology, then desert, river, ice and cosmic diamonds."),
      t("Première à Frieze Masters, Regent’s Park, Londres, du 15 au 19 octobre 2025.", "Premiere at Frieze Masters, The Regent’s Park, London, 15 to 19 October 2025."),
      t("India Art Fair 2026, avec une œuvre de l’artiste Lakshmi Madhavan.", "India Art Fair 2026, with a work by the artist Lakshmi Madhavan.")] },
    "Art Book on the Origins of Diamonds": { s: "art-book-on-the-origins-of-diamonds", r: [
      t("Coffret réunissant deux volumes : le livre d’art et son carnet.", "A slipcase holding two volumes: the art book and its notebook."),
      t("Reliure en toile, gaufrage à sec, dorure or et argent.", "Cloth binding, blind embossing, gold and silver foil."),
      t("Cinq chapitres : géologie, fluorescence, glace, rivières et déserts.", "Five chapters: geology, fluorescence, ice, rivers and deserts.")] },
    "ORIGIN Brand Identity": { s: "origin-brand-identity", r: [
      t("Plateforme de marque et brand book.", "Brand platform and brand book."),
      t("Langage photographique, films et motion design.", "Photographic language, films and motion design."),
      t("Livre, carnet d’art et expérience numérique consacrée à chaque diamant.", "Book, art notebook and a digital experience devoted to each diamond.")] },
    "ORIGIN Christmas Campaign": { s: "origin-christmas-campaign", r: [
      t("Trois animations et cinq affiches.", "Three animations and five posters."),
      t("Un paysage par pays d’origine, du Botswana au Canada.", "One landscape for each country of origin, from Botswana to Canada.")] },
    "Diamond Cutting & Polishing Films": { s: "diamond-cutting-and-polishing-films", r: [
      t("Cinq films, un par pays : Belgique, Botswana, Inde, Namibie, Afrique du Sud.", "Five films, one for each country: Belgium, Botswana, India, Namibia, South Africa.")] },
    "Mythological Labyrinth Metaverse": { s: "mythological-labyrinth", r: [
      t("Trois mondes principaux et un quatrième, inversé.", "Three principal worlds and a fourth, inverted."),
      t("Une progression par énigmes, d’une porte à la suivante.", "A progression through enigmas, from one door to the next."),
      t("Onze dessins d’architecture et de paysage.", "Eleven drawings of architecture and landscape.")] },
    "The Panther Myth Film": { s: "the-panther-myth", r: [
      t("Film en triptyque, en trois mouvements liés.", "A triptych film in three interrelated movements."),
      t("Performance captée à Marrakech.", "Performance captured in Marrakech.")] },
    "Living Heritage Tarot": { s: "living-heritage-tarot", r: [
      t("Un jeu fondé sur une recherche consacrée au tarot philosophique de la Renaissance italienne.", "A game founded on research into the philosophical tarot of the Italian Renaissance.")] },
    "Living Heritage Cosmogony": { s: "living-heritage-cosmogony", r: [
      t("Version bêta ouverte aux premiers voyageurs le 15 décembre 2023.", "Beta version opened to its first travellers on 15 December 2023."),
      t("Un journal, Living Heritage Cosmogony Times, prolonge la visite.", "A newspaper, Living Heritage Cosmogony Times, extends the visit.")] },
    "Living Heritage Conferences": { s: "living-heritage-conferences", r: [
      t("Un cycle de quatre conférences, chacune accompagnée de son dossier de recherche.", "A cycle of four conferences, each with its own research dossier.")] },
    "Ukiyo-e: Art & Philosophy Conference": { s: "ukiyo-e-conference", r: [
      t("8 décembre 2021, manufacture historique de l’Imprimerie du Marais, Paris.", "8 December 2021, historic manufactory of the Imprimerie du Marais, Paris."),
      t("Conférence de Cyrille Vigneron et de Sophie Basch, suivie d’une cérémonie de l’origata par Emiko Oguri.", "Lecture by Cyrille Vigneron and Sophie Basch, followed by an origata ceremony by Emiko Oguri.")] }
  };
  const MOTS = {
    projet: t("Le projet", "The project"), maison: t("Maison", "House"), annee: t("Année", "Year"), nature: t("Nature", "Nature"), lieux: t("Lieux", "Places"), role: t("Mission", "Role"), reperes: t("Repères", "Key facts"), voir: t("À découvrir", "To explore"),
    vign: t("Vignettes", "Cards"), liste: t("Liste", "List"), aff: t("Affichage", "Display"), titre: t("Projet", "Project"),
    dec: t("Découvrir le projet", "Discover the project"), prec: t("Précédent", "Previous"), suiv: t("Suivant", "Next"), tous: t("Tous les projets", "All projects"),
    mission: t("La mission", "The assignment"), presse: t("Presse", "Press"), etapes: t("Les étapes", "The venues"), films: t("Les films", "The films"),
    index: t("Index des textes", "Index of texts"), texte: t("Texte", "Text"), oeuvre: t("Œuvre", "Work"), paru: t("Publication", "Publication"), lecture: t("Lecture", "Reading"), min: t("min", "min"), pdf: t("livre", "book"),
    cycle: t("Le cycle de Hong Kong", "The Hong Kong cycle"), lire: t("Lire les extraits", "Read the excerpts"), conf: t("Conférence", "Conference"), invit: t("Voir l’invitation", "View the invitation"), prog: t("Le japonisme à l’Imprimerie du Marais", "Japonism at the Imprimerie du Marais"),
    cartes: t("Jeu de cartes", "Card game"), jardins: t("Les mondes et leurs jardins", "The worlds and their gardens"), iles: t("Les lieux de la cosmogonie", "The places of the cosmogony"), journal: t("Lire le journal", "Read the newspaper"), dossier: t("Lire la direction créative", "Read the creative direction")
  };
  const VILLES = { fr: { "London": "Londres", "India": "Inde", "Shanghai": "Shanghai", "Geneva": "Genève", "Antwerp": "Anvers", "Namibia": "Namibie", "South Africa": "Afrique du Sud", "USA": "États-Unis", "Belgium": "Belgique", "Desert Diamonds": "Diamants du désert", "River Diamonds": "Diamants des rivières" }, it: { "London": "Londra", "Geneva": "Ginevra", "Antwerp": "Anversa", "South Africa": "Sudafrica", "Paris": "Parigi", "USA": "Stati Uniti" }, zh: { "London": "伦敦", "India": "印度", "Shanghai": "上海", "Los Angeles": "洛杉矶", "New York": "纽约", "USA": "美国", "Geneva": "日内瓦", "Paris": "巴黎", "Antwerp": "安特卫普", "Botswana": "博茨瓦纳", "Namibia": "纳米比亚", "South Africa": "南非", "Canada": "加拿大", "Sierra Leone": "塞拉利昂", "Marrakech": "马拉喀什", "Hong Kong": "香港" } };
  /* ce que comprend une mission, par discipline */
  const MISSION = {
    "Writing": { i: t("Un texte engage la parole d’une Maison. Chacun procède d’une recherche menée sur les œuvres et les sources.", "A text commits the voice of a Maison. Each one proceeds from research into the works and their sources."), l: [
      [t("Critique et essai", "Criticism and essay"), t("Lecture d’une œuvre ou d’un artiste, située dans son histoire et dans la nôtre.", "The reading of a work or an artist, placed in its history and in our own.")],
      [t("Texte de pièce et de collection", "Texts for pieces and collections"), t("Notice, récit ou poème établi à partir du bijou, de son époque et de ses symboles.", "A notice, narrative or poem drawn from the jewel, its period and its symbols.")],
      [t("Livre", "Book"), t("Plan, recherche et rédaction complète, jusqu’à la relecture des épreuves.", "Structure, research and full writing, through to the reading of proofs.")],
      [t("Voix de film", "Film narration"), t("Narration écrite pour l’image, à la mesure du montage.", "Narration written for the image, to the measure of the edit.")]] },
    "Film": { i: t("Une seule direction conduit le film, de la recherche au montage final.", "A single direction carries the film, from research to final cut."), l: [
      [t("Recherche et écriture", "Research and writing"), t("Sources, concept, scénario et narration.", "Sources, concept, script and narration.")],
      [t("Direction et prise de vue", "Direction and cinematography"), t("Découpage, cadre et lumière, sur les lieux mêmes du récit.", "Shot breakdown, framing and light, in the places where the story unfolds.")],
      [t("Montage", "Editing"), t("Rythme, voix, musique et sous-titres, jusqu’à la copie finale.", "Rhythm, voice, music and subtitles, through to the final copy.")],
      [t("Motion design", "Motion design"), t("Storyboard, direction artistique et animation.", "Storyboard, art direction and animation.")]] },
    "Editorial": { i: t("Le texte, l’image et l’objet sont conçus ensemble, du premier mot à la reliure.", "Text, image and object are conceived together, from the first word to the binding."), l: [
      [t("Recherche et rédaction", "Research and writing"), t("Chapitrage, sources, textes et légendes.", "Chapters, sources, texts and captions.")],
      [t("Illustration et iconographie", "Illustration and picture research"), t("Dessins originaux, choix et agencement des images.", "Original drawings, selection and arrangement of images.")],
      [t("Mise en page", "Layout"), t("Grille, typographie et composition de chaque double page.", "Grid, typography and composition of every spread.")],
      [t("Fabrication", "Production"), t("Choix des papiers, des toiles, des gaufrages et des dorures.", "Choice of papers, cloths, embossing and foils.")]] },
    "Brand Identity": { i: t("Une identité repose sur une plateforme, dont chaque prise de parole procède ensuite.", "An identity rests on a platform, from which every expression then proceeds."), l: [
      [t("Plateforme de marque", "Brand platform"), t("Récit, piliers, ton et vocabulaire, réunis dans un brand book.", "Narrative, pillars, tone and vocabulary, gathered in a brand book.")],
      [t("Langage visuel", "Visual language"), t("Photographie, couleurs, typographie et règles d’usage.", "Photography, colours, typography and rules of use.")],
      [t("Contenus", "Content"), t("Films, campagnes, publications et animations.", "Films, campaigns, publications and animations.")],
      [t("Expérience numérique", "Digital experience"), t("Parcours et écrans qui accompagnent le produit jusqu’au client.", "Journeys and screens that accompany the product to its client.")]] },
    "Digital Worlds": { i: t("Un monde numérique se conçoit comme un récit : il possède une géographie, des règles et une mémoire.", "A digital world is conceived as a narrative: it has a geography, rules and a memory."), l: [
      [t("Récit", "Narrative"), t("Mythes fondateurs, mondes, étapes et énigmes.", "Founding myths, worlds, stages and enigmas.")],
      [t("Cartographie", "Cartography"), t("Plan d’ensemble, lieux et passages de l’un à l’autre.", "Overall plan, places and the passages between them.")],
      [t("Dessin d’architecture", "Architectural drawing"), t("Vues de chaque lieu, remises aux équipes de production.", "Views of each place, handed to the production teams.")],
      [t("Direction de production", "Production direction"), t("Atmosphères, lumières et matières suivies jusqu’à l’ouverture.", "Atmospheres, light and materials followed through to the opening.")]] },
    "Conferences": { i: t("Une conférence porte la recherche devant un public, avec l’exigence d’une publication.", "A conference carries research before an audience, with the rigour of a publication."), l: [
      [t("Recherche", "Research"), t("Thème, sources et dossier remis à la Maison.", "Theme, sources and a dossier handed to the Maison.")],
      [t("Programme", "Programme"), t("Déroulé, intervenants et articulation des propos.", "Sequence, speakers and the articulation of their subjects.")],
      [t("Supports", "Materials"), t("Présentation, invitation et imprimés.", "Presentation, invitation and printed matter.")],
      [t("Événement", "Event"), t("Choix du lieu, scénographie et conduite de la soirée.", "Choice of venue, staging and direction of the evening.")]] },
    "Installation": { i: t("Le film et l’espace naissent d’un même récit ; le visiteur entre dans une histoire.", "Film and space arise from a single narrative; the visitor steps into a story."), l: [
      [t("Concept et recherche", "Concept and research"), t("Récit, références et manifeste.", "Narrative, references and manifesto.")],
      [t("Parcours", "Visitor journey"), t("Seuil, entrée, temps du film et retour.", "Threshold, entrance, the time of the film and the return.")],
      [t("Film", "Film"), t("Écriture, image et montage pour plusieurs écrans.", "Writing, image and editing for several screens.")],
      [t("Scénographie", "Scenography"), t("Volumes, matières, lumière et son.", "Volumes, materials, light and sound.")]] }
  };
  const ECRIT = t("Quatorze textes consacrés à la peinture, à l’architecture et au bijou. Parus dans Bilan Magazine, réunis dans L’Île de l’Art ou écrits pour Cartier, ils abordent chaque œuvre par son histoire, ses symboles et ce qu’elle éclaire du présent.", "Fourteen texts devoted to painting, architecture and the jewel. Published in Bilan Magazine, gathered in L’Île de l’Art or written for Cartier, they approach each work through its history, its symbols and the light it casts on the present.");
  /* minutes de lecture, à 230 mots la minute */
  const MIN = { pollock: 11, gericault: 15, dali: 19, basquiat: 9, bruegel: 6, monet: 6, turrell: 14, "de-maria": 33, boccaccino: 5, panther: 4, magician: 5, brooch: 2 };
  const CONFS = [
    { img: "conf-1.jpg", pdf: "lhc-conference-1-excerpts.pdf", n: t("Hong Kong, ville, centre et cercle", "Hong Kong: City, Centre and Circle"), p: [t("Yin et yang : la nature et le bâti", "Yin and yang: nature and building"), t("Le mythe de l’île, une odyssée vers le symbole du centre", "The island myth, an odyssey to the symbolism of the centre"), t("La cosmogonie chinoise, symbolique du carré et du cercle", "Chinese cosmogony, the symbolism of square and circle"), t("Le bauhinia, symbolique de la fleur", "The bauhinia, the symbolism of the flower")] },
    { img: "conf-2.jpg", pdf: "lhc-conference-2-excerpts.pdf", n: t("La lumière cachée du féminin", "Hidden Light of the Feminine"), p: [t("Le féminin au prisme des caractères chinois", "Femininity through the prism of Chinese characters"), t("Bestiaire du féminin", "Bestiary of the feminine"), t("Le mythe de l’androgyne", "The myth of the androgyne"), t("Parures chinoises, le non finito de la féminité", "Chinese adornments, the non finito of femininity")] },
    { img: "conf-3.jpg", pdf: "lhc-conference-3-excerpts.pdf", n: t("Bâtir des ponts par-dessus des frontières floues", "The Art of Building Bridges over Blurred Borders"), p: [t("L’expérience des frontières floues", "The experience of blurred borders"), t("Histoire et héritage des miroirs chinois", "History and heritage of Chinese mirrors"), t("L’art de bâtir des ponts", "The art of building bridges")] },
    { img: "conf-4.jpg", pdf: "lhc-conference-4-excerpts.pdf", n: t("Comme le soleil, comme la lune, comme l’eau, comme l’or", "Like the Sun, Like the Moon, Like Water, Like Gold"), p: [t("Un portrait de la lune", "A portrait of the moon"), t("Le flux éternel de l’eau", "The eternal flow of water"), t("Symbolique du miroir", "Symbolism of the mirror"), t("L’équilibre mère-fille", "The mother-daughter equilibrium"), t("Les forces opposées", "Opposite forces")] }];
  const UKIYO = [
    [t("18 h à 19 h 30", "6 to 7.30 pm"), t("De l’art de l’ukiyo-e au paradigme du monde flottant ; le japonisme et la révolution de l’optique", "From the art of ukiyo-e to the paradigm of the floating world; Japonism and the revolution of optics"), t("Cyrille Vigneron, président de Cartier et auteur ; Sophie Basch, professeur à la Sorbonne et membre de l’Institut universitaire de France", "Cyrille Vigneron, CEO of Cartier and author; Sophie Basch, professor at the Sorbonne and member of the Institut universitaire de France")],
    [t("20 h à 20 h 20", "8 to 8.20 pm"), t("L’origata, art ancestral de la cérémonie du cadeau", "Origata, the ancestral art of the gift ceremony"), t("Emiko Oguri, artiste", "Emiko Oguri, artist")],
    [t("Dès 20 h", "From 8 pm"), t("Dîner dans la manufacture, atelier dorure", "Dinner in the manufactory, gilding workshop"), null]];
  const ETAPES = [
    [t("Octobre 2025", "October 2025"), t("Londres, Frieze Masters", "London, Frieze Masters"), t("Première de l’installation, dans Regent’s Park, du 15 au 19 octobre.", "Premiere of the installation, in The Regent’s Park, 15 to 19 October.")],
    [t("2026", "2026"), t("Inde, India Art Fair", "India, India Art Fair"), t("L’installation accueille une œuvre tissée en kasavu de l’artiste Lakshmi Madhavan.", "The installation hosts a work woven in kasavu by the artist Lakshmi Madhavan.")]];
  const PRESSE = [
    ["The Art Newspaper", "Diamonds as old as Earth itself go on show at Frieze Masters", t("15 octobre 2025", "15 October 2025"), "press-01-art-newspaper.jpg"],
    ["Perfect", "Perfect & De Beers Celebrate Frieze Masters in Style", t("24 octobre 2025", "24 October 2025"), "press-04-perfect.jpg"],
    ["STIRworld", "A Voyage through the Diamond Realm", t("Février 2026", "February 2026"), "press-06-stirworld.jpg"],
    ["Platform", "Voyage Through the Diamond Realm", t("India Art Fair", "India Art Fair"), "press-07-platform.jpg"],
    ["Only Natural Diamonds", "De Beers Debuts a New Diamond Exhibition at Frieze Masters", t("Octobre 2025", "October 2025"), "press-02-only-natural-diamonds.jpg"],
    ["European Business Magazine", "Voyage Through the Diamond Realm Debuts At Frieze Masters, Marking An Inaugural Partnership", t("17 octobre 2025", "17 October 2025"), "press-08-european-business.jpg"]];
  const MONDES = [
    [t("Amour : le jardin suspendu", "Love: the suspended garden"), t("Cinq étapes, dont trois visibles et deux accessibles par une énigme ; au terme, une crypte ouverte sur le ciel.", "Five stages, three of them visible and two reached by solving an enigma; at the end, a crypt open to the sky.")],
    [t("Beauté : le jardin flottant", "Beauty: the floating garden"), t("Deux plateformes, les beautés façonnées par l’homme et celles du cosmos, puis une pagode dont les cinq étages suivent les degrés de la beauté enseignés par Diotime dans le Banquet de Platon.", "Two platforms, the beauties made by humankind and those of the cosmos, then a pagoda whose five floors follow the degrees of beauty taught by Diotima in Plato’s Symposium.")],
    [t("Fertilité : le jardin des délices", "Fertility: the garden of delights"), t("Une île née des eaux primordiales ; les animaux boivent à une même source, au fond de laquelle s’ouvre une crypte.", "An island born of the primordial waters; animals drink from a single spring, in whose depths a crypt opens.")],
    [t("Les trois autres mondes", "The three other worlds"), t("La panthère, puis le magicien et l’alchimiste ; enfin le monde inversé, salle d’attente entre deux passages.", "The panther, then the magician and the alchemist; finally the inverted world, a waiting room between two passages.")]];
  const ILES = [
    [t("Suirencha", "Suirencha"), t("Une maison de thé japonaise, sur l’eau, où se tient la cérémonie du thé.", "A Japanese tea house on the water, where the tea ceremony is held.")],
    [t("Le jardin de Nefertoum", "The Garden of Nefertum"), t("Un jardin botanique de plus de cinq cents espèces, sous le nom du dieu égyptien des artisans.", "A botanical garden of more than five hundred species, named after the Egyptian god of artisans.")],
    [t("Le volcan d’or", "The Golden Volcano"), t("Un chemin de quête inspiré d’un texte indien ancien, où se rencontrent des artisans.", "A path of quest inspired by an ancient Indian text, where artisans are met.")],
    [t("L’île de la féminité", "The Island of Femininity"), t("Un lieu d’expositions et de performances, sous le signe de la lune.", "A place for exhibitions and performances, under the sign of the moon.")],
    [t("La forêt du printemps éternel", "The Forest of Eternal Spring"), t("Un lieu de réflexion, qui accueille artistes, botanistes et philosophes.", "A place for reflection, which gathers artists, botanists and philosophers.")],
    [t("Le musée des profondeurs", "The Deep Dive Museum"), t("Un musée sous la mer, accessible depuis l’île centrale.", "A museum beneath the sea, reached from the central island.")]];
  return { P, MOTS, VILLES, MISSION, ECRIT, MIN, CONFS, UKIYO, ETAPES, PRESSE, MONDES, ILES };
})();
