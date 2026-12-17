/* Couche d'essai de l'aperçu : images du Met, propositions à cocher, fonds clairs.
   Elle habille la page que compose perspectives.js, sans y toucher. */
(function () {
  var B = window.TAOA; if (!B) return;
  var host = B.host, nav = B.nav, root = document.documentElement, menu = nav.querySelector('.hd-m');
  function L() { return B.lang(); }
  var SITE = 'https://difiorini.com/the-art-of-adornment/';
  var MET = 'The Metropolitan Museum of Art, New York';
  var AUTHOR = 'Laura-Rachel Dubos di Fiorini';
  var VALID = [2, 3, 4, 5, 6, 9, 10, 16, 22, 23, 24, 27, 28, 34, 39, 40];   /* mise en ligne du 15 décembre : le validé, sans les blocs encore en travail (chiffres, frise, atlas, phrase) */   /* base du 12 décembre, puis la sélection envoyée le même jour, sur fond lin */

  /* une image par essai : œuvres du domaine public, collection en accès libre du Met.
     [fichier, point d'intérêt gardé au cadrage] */
  var IM = {
    'public-luxury': ['met-public-luxury.jpg', '50% 25%'], 'art-deco-india': ['met-art-deco-india.jpg', '40% 22%'], 'archive': ['met-archive.jpg', '50% 45%'],
    'lab-grown': ['met-lab-grown.jpg', '50% 30%'], 'forever': ['met-forever.jpg', '50% 80%'], 'inclusion': ['met-inclusion.jpg', '50% 60%'],
    'trust': ['met-trust.jpg', '50% 6%'], 'rarity': ['met-rarity.jpg', '50% 40%'], 'gold': ['met-gold.jpg', '50% 40%'],
    'icon': ['met-icon.jpg', '50% 68%'], 'hand': ['met-hand.jpg', '50% 26%'], 'time': ['met-time.jpg', '50% 55%'],
    'virtues': ['met-virtues.jpg', '50% 12%'], 'self-purchase': ['met-self-purchase.jpg', '50% 16%'], 'purpose': ['met-purpose.jpg', '50% 55%']
  };
  var HERO = { 'public-luxury': ['met-hero.jpg', '50% 16%'] };
  /* cartels : [auteur (ou [français, anglais]), [titre, date] en français, [titre, date] du catalogue du musée] */
  var WK = {
    'public-luxury': ['Franz Xaver Winterhalter', ['L’Impératrice Eugénie', '1854'], ['The Empress Eugénie', '1854']],
    'art-deco-india': ['Nanha', ['L’Empereur Shah Jahan et son fils Dara Shikoh', 'vers 1620'], ['The Emperor Shah Jahan with his Son Dara Shikoh', 'ca. 1620']],
    'archive': [['Maître P.R.K.', 'Master P.R.K.'], ['Projet de pendentif à l’Amour', '1609'], ['Design for a Pendant with Cupid', '1609']],
    'lab-grown': ['', ['Broche en plume de paon', 'dernier quart du XIXe siècle'], ['Peacock feather brooch', 'last quarter of the 19th century']],
    'forever': ['', ['Pectoral et collier de Sithathoryunet', 'vers 1887-1878 av. J.-C.'], ['Pectoral and Necklace of Sithathoryunet', 'ca. 1887–1878 B.C.']],
    'inclusion': ['', ['Pendentif-amulette, sphère de cristal de roche', 'IVe-Ve siècle'], ['Rock Crystal Amuletic Sphere Pendant', '4th–5th century']],
    'trust': ['Petrus Christus', ['Un orfèvre dans son atelier', '1449'], ['A Goldsmith in his Shop', '1449']],
    'rarity': ['Nicolas Antoine Taunay', ['Grand Collier en Brillants des Srs Boehmer et Bassange', 'vers 1785'], ['Grand Collier en Brillants des Srs Boehmer et Bassange', 'ca. 1785']],
    'gold': ['', ['Couronne de lierre en or, art grec', 'IVe-IIIe siècle av. J.-C.'], ['Wreath of ivy and berries, Greek', '4th–3rd century BCE']],
    'icon': ['Wetherell & Janaway', ['Montre', 'vers 1790'], ['Watch', 'ca. 1790']],
    'hand': ['Charles Sprague Pearce', ['Le Joaillier arabe', 'vers 1882'], ['The Arab Jeweler', 'ca. 1882']],
    'time': ['George Harrison', ['Boîtier de montre', 'vers 1770'], ['Watch case', 'ca. 1770']],
    'virtues': ['', ['Broche aux saphirs et aux grenats, Angleterre ou France', '1250-1300'], ['Ring Brooch, British or French', '1250–1300']],
    'self-purchase': ['Jean Auguste Dominique Ingres', ['La Princesse de Broglie', '1851-1853'], ['Princesse de Broglie', '1851–53']],
    'purpose': ['', ['Collier de coquillages, Venado Beach', 'Ve-Xe siècle'], ['Shell Necklace, Venado Beach', '5th–10th century']]
  };
  /* 30 : une pierre par rubrique */
  var RB = { heritage: '#1E5B48', diamonds: '#1F3F7C', markets: '#A12C1C', maisons: '#5B3A7A', clients: '#9A5A12' };
  /* 34 : la phrase mise en exergue, [paragraphe, phrase, nombre de phrases du paragraphe en français] ;
     une traduction qui découpe ce paragraphe autrement n'affiche pas d'exergue */
  var XG = { 'public-luxury': [13, 4, 6], 'art-deco-india': [2, 6, 7], 'archive': [5, 4, 7], 'lab-grown': [2, 5, 6], 'forever': [8, 5, 6], 'inclusion': [6, 4, 5], 'trust': [7, 4, 6], 'rarity': [1, 2, 5], 'gold': [7, 4, 6], 'icon': [7, 5, 7], 'hand': [7, 3, 7], 'time': [5, 5, 6], 'virtues': [7, 5, 6], 'self-purchase': [6, 5, 6], 'purpose': [12, 3, 5] };

  /* textes de la couche, dans les quatre langues */
  var TX = {
    fr: { figs: 'En chiffres', next: 'À lire ensuite', share: 'Partager', copy: 'Copier le lien', copied: 'Lien copié', mail: 'Courriel',
      gal: 'Galerie', prev: 'Précédent', nxt: 'Suivant', som: 'Sommaire', find: 'Rechercher dans la revue', close: 'Fermer', none: 'Aucun essai ne correspond.',
      res: function (n) { return n + (n > 1 ? ' essais' : ' essai'); }, by: 'Par', role: 'Directrice créative et stratégique, historienne de l’art et du bijou.',
      at: 'Atlas', ph: 'La phrase', atz: 'Vue d’ensemble', atv: ['Visite', 'Pause'], lp: 'Passez la loupe sur l’œuvre', fw: 'Survolez l’année, l’œuvre paraît', fw2: 'Survolez la phrase, l’œuvre paraît', sca: ['L’échelle couvre ', ' ans', 'Toute l’échelle'],
      atd: [['la', 'Los Angeles', 'États-Unis', 'Le Gemological Institute of America naît en 1931.', 'trust'], ['kc', 'Kansas City', 'États-Unis', 'En 1912, les joailliers américains arrêtent ici la liste officielle des pierres de naissance.', 'virtues'], ['ny', 'New York', 'États-Unis', 'En 1969, Aldo Cipullo conçoit pour Cartier un jonc d’or que l’on visse au poignet.', 'icon'], ['co', 'Colombie', 'Amérique du Sud', 'Son émeraude se reconnaît à ses cavités à trois phases, où flottent une bulle de gaz et un cristal de sel.', 'inclusion'], ['bz', 'Bizmoune', 'Maroc', 'Une grotte proche d’Essaouira a livré trente-trois coquillages percés, vieux d’au moins cent quarante-deux mille ans.', 'purpose'], ['lo', 'Londres', 'Royaume-Uni', 'Retaillé en 1852, le Koh-i-Noor passe de 186 à 105 carats.', 'gold'], ['pa', 'Paris', 'France', 'Le 19 octobre 2025, huit joyaux de la Couronne quittent la galerie d’Apollon par une fenêtre.', 'public-luxury'], ['ge', 'Genève', 'Suisse', 'En 1973, Cartier rachète aux enchères, pour la première fois, l’une de ses propres créations.', 'archive'], ['ki', 'Kimberley', 'Afrique du Sud', 'Le De Beers, diamant jaune de 234,65 carats, sort de terre en 1888.', 'art-deco-india'], ['bw', 'Botswana', 'Afrique australe', 'Les défenseurs de la pierre naturelle rappellent que le diamant a financé les écoles et les hôpitaux du pays.', 'lab-grown'], ['su', 'Sungir', 'Russie', 'Un homme et deux enfants reposent depuis quelque trente-quatre mille ans, couverts de milliers de perles d’ivoire de mammouth.', 'purpose'], ['pt', 'Patiala', 'Inde', 'En 1925, le maharajah Bhupinder Singh fait porter rue de la Paix des coffres entiers de pierres de son trésor.', 'art-deco-india'], ['mo', 'Mogok', 'Birmanie', 'Ses rubis sont nés du soulèvement de l’Himalaya, voici quelques dizaines de millions d’années.', 'time'], ['ar', 'Argyle', 'Australie', 'La mine a fourni plus de neuf diamants roses sur dix entre 1983 et sa fermeture en 2020.', 'rarity'], ['jp', 'Japon', 'Asie de l’Est', 'Ses trésors nationaux vivants ont servi de modèle au titre français de maître d’art, créé en 1994.', 'hand']],
      more: ['Toutes les dates', 'Réduire'],
      fz: 'Repères', vwr: 'Lire l’essai', vwz: 'Agrandir l’image', rpo: 'Autres rubriques', sc: ['Carte de partage', 'Image affichée quand le lien de l’essai est partagé sur LinkedIn, sur WhatsApp ou par courriel.'],
      fzd: [['−142\u202f000', 'À Bizmoune, trente-trois coquillages percés, les plus anciennes parures connues.', 'purpose'], ['1530', 'François Ier déclare inaliénables huit joyaux de la Couronne.', 'public-luxury'], ['1772', 'Lavoisier soumet des diamants au feu et les regarde disparaître.', 'forever'], ['1887', 'La République disperse aux enchères les diamants de la Couronne.', 'public-luxury'], ['1919', 'Cartier met en vente la Tank, fabriquée à six exemplaires.', 'icon'], ['1924', 'La justice française juge que les perles de culture sont bien des perles.', 'trust'], ['1928', 'Le grand collier de Patiala est achevé : 2\u202f930 diamants, près de mille carats.', 'art-deco-india'], ['1933', 'Van Cleef & Arpels dépose le brevet du serti mystérieux.', 'hand'], ['1947', 'Frances Gerety écrit pour De Beers « A\u00a0Diamond Is\u00a0Forever ».', 'forever'], ['1968', 'L’Alhambra naît chez Van Cleef & Arpels.', 'virtues'], ['1983', 'Cartier décide de constituer la collection de ses propres créations.', 'archive'], ['2003', 'Le processus de Kimberley certifie l’origine des diamants bruts.', 'inclusion'], ['2025', 'Huit joyaux de la Couronne quittent la galerie d’Apollon par une fenêtre.', 'public-luxury']],
      nl: ['La lettre de The Art of Adornment', 'Les nouveaux essais de la revue, dans votre boîte aux lettres.', 'Votre adresse électronique', 'S’inscrire', 'Exemple', 'Formulaire d’exemple : aucune adresse n’est enregistrée pour l’instant.'],
      cr: 'Images : ' + MET + ', et collections citées en légende. Œuvres du domaine public, sauf licence indiquée.',
      foot: ['La revue', 'À propos', 'Tous les essais', 'Contact', 'Éditions'],
      fg: [['142 000', 'ans', 'l’âge des plus anciennes parures connues', 'purpose'], ['88', 'M€', 'l’estimation des huit joyaux dérobés au Louvre', 'public-luxury'], ['22', 'm', 'le côté du cube que formerait tout l’or jamais extrait', 'gold'], ['1', 'milliard d’années', 'l’âge d’un diamant naturel', 'lab-grown']] },
    en: { figs: 'In figures', next: 'Read next', share: 'Share', copy: 'Copy link', copied: 'Link copied', mail: 'Email',
      gal: 'Gallery', prev: 'Previous', nxt: 'Next', som: 'Contents', find: 'Search the review', close: 'Close', none: 'No essay matches.',
      res: function (n) { return n + (n > 1 ? ' essays' : ' essay'); }, by: 'By', role: 'Creative and strategic director, historian of art and jewellery.',
      at: 'Atlas', ph: 'The line', atz: 'Whole map', atv: ['Tour', 'Pause'], lp: 'Move the loupe over the work', fw: 'Hover the year to see the work', fw2: 'Hover the line to see the work', sca: ['The scale spans ', ' years', 'Whole scale'],
      atd: [['la', 'Los Angeles', 'United States', 'The Gemological Institute of America was born here in 1931.', 'trust'], ['kc', 'Kansas City', 'United States', 'In 1912, American jewellers fixed the official list of birthstones here.', 'virtues'], ['ny', 'New York', 'United States', 'In 1969, Aldo Cipullo conceived for Cartier a gold bangle that is screwed onto the wrist.', 'icon'], ['co', 'Colombia', 'South America', 'Its emerald is recognised by its three-phase cavities, in which a gas bubble and a salt crystal float.', 'inclusion'], ['bz', 'Bizmoune', 'Morocco', 'A cave near Essaouira yielded thirty-three pierced shells, at least one hundred and forty-two thousand years old.', 'purpose'], ['lo', 'London', 'United Kingdom', 'Recut here in 1852, the Koh-i-Noor went from 186 to 105 carats.', 'gold'], ['pa', 'Paris', 'France', 'On 19 October 2025, eight of the French Crown Jewels left the Galerie d’Apollon through a window.', 'public-luxury'], ['ge', 'Geneva', 'Switzerland', 'In 1973, Cartier bought back at auction here, for the first time, one of its own creations.', 'archive'], ['ki', 'Kimberley', 'South Africa', 'The De Beers, a yellow diamond of 234.65 carats, was brought out of the ground here in 1888.', 'art-deco-india'], ['bw', 'Botswana', 'Southern Africa', 'Defenders of the natural stone recall that diamonds have paid for schools and hospitals here.', 'lab-grown'], ['su', 'Sungir', 'Russia', 'A man and two children have lain here for some thirty-four thousand years, covered with thousands of mammoth-ivory beads.', 'purpose'], ['pt', 'Patiala', 'India', 'In 1925, Maharaja Bhupinder Singh had whole chests of stones from his treasury carried to the rue de la Paix.', 'art-deco-india'], ['mo', 'Mogok', 'Burma', 'Its rubies were born of the uplift of the Himalayas, some tens of millions of years ago.', 'time'], ['ar', 'Argyle', 'Australia', 'The mine supplied more than nine pink diamonds in ten between 1983 and its closure in 2020.', 'rarity'], ['jp', 'Japan', 'East Asia', 'Its Living National Treasures served as the model for the French title of maître d’art, created in 1994.', 'hand']],
      more: ['All the dates', 'Show fewer'],
      fz: 'Milestones', vwr: 'Read the essay', vwz: 'Enlarge the image', rpo: 'Other sections', sc: ['Share card', 'The image shown when the essay’s link is shared on LinkedIn, on WhatsApp or by email.'],
      fzd: [['−142,000', 'At Bizmoune, thirty-three pierced shells, the oldest known adornments.', 'purpose'], ['1530', 'Francis I declares eight Crown jewels inalienable.', 'public-luxury'], ['1772', 'Lavoisier subjects diamonds to fire and watches them disappear.', 'forever'], ['1887', 'The Republic disperses the Crown diamonds at auction.', 'public-luxury'], ['1919', 'Cartier puts the Tank on sale, made in six examples.', 'icon'], ['1924', 'French justice rules that cultured pearls are indeed pearls.', 'trust'], ['1928', 'The great Patiala necklace is completed: 2,930 diamonds, nearly a thousand carats.', 'art-deco-india'], ['1933', 'Van Cleef & Arpels files the patent for the Mystery Set.', 'hand'], ['1947', 'Frances Gerety writes “A\u00a0Diamond Is\u00a0Forever” for De Beers.', 'forever'], ['1968', 'The Alhambra is born at Van Cleef & Arpels.', 'virtues'], ['1983', 'Cartier decides to assemble a collection of its own creations.', 'archive'], ['2003', 'The Kimberley Process certifies the origin of rough diamonds.', 'inclusion'], ['2025', 'Eight Crown jewels leave the Galerie d’Apollon through a window.', 'public-luxury']],
      nl: ['The Art of Adornment letter', 'New essays from the review, in your inbox.', 'Your email address', 'Subscribe', 'Sample', 'Sample form: no address is recorded yet.'],
      cr: 'Images: ' + MET + ', and collections named in the captions. Public-domain works, unless a licence is given.',
      foot: ['The review', 'About', 'All essays', 'Contact', 'Editions'],
      fg: [['142,000', 'years', 'the age of the oldest known adornments', 'purpose'], ['€88', 'm', 'the estimated value of the eight jewels stolen from the Louvre', 'public-luxury'], ['22', 'm', 'the side of the cube all the gold ever mined would form', 'gold'], ['1', 'billion years', 'the age of a natural diamond', 'lab-grown']] },
    it: { figs: 'In cifre', next: 'Da leggere poi', share: 'Condividi', copy: 'Copia il link', copied: 'Link copiato', mail: 'E-mail',
      gal: 'Galleria', prev: 'Precedente', nxt: 'Successivo', som: 'Sommario', find: 'Cerca nella rivista', close: 'Chiudi', none: 'Nessun saggio corrisponde.',
      res: function (n) { return n + (n > 1 ? ' saggi' : ' saggio'); }, by: 'Di', role: 'Direttrice creativa e strategica, storica dell’arte e del gioiello.',
      at: 'Atlante', ph: 'La frase', atz: 'Vista d’insieme', atv: ['Visita', 'Pausa'], lp: 'Passate la lente sull’opera', fw: 'Passate sull’anno, l’opera appare', fw2: 'Passate sulla frase, l’opera appare', sca: ['La scala copre ', ' anni', 'Tutta la scala'],
      atd: [['la', 'Los Angeles', 'Stati Uniti', 'Il Gemological Institute of America vi nasce nel 1931.', 'trust'], ['kc', 'Kansas City', 'Stati Uniti', 'Nel 1912 i gioiellieri americani vi fissano l’elenco ufficiale delle pietre di nascita.', 'virtues'], ['ny', 'New York', 'Stati Uniti', 'Nel 1969 Aldo Cipullo vi concepisce per Cartier un bracciale d’oro che si avvita al polso.', 'icon'], ['co', 'Colombia', 'America del Sud', 'Il suo smeraldo si riconosce dalle cavità a tre fasi, in cui galleggiano una bolla di gas e un cristallo di sale.', 'inclusion'], ['bz', 'Bizmoune', 'Marocco', 'Una grotta presso Essaouira ha restituito trentatré conchiglie forate, vecchie di almeno centoquarantaduemila anni.', 'purpose'], ['lo', 'Londra', 'Regno Unito', 'Ritagliato qui nel 1852, il Koh-i-Noor passa da 186 a 105 carati.', 'gold'], ['pa', 'Parigi', 'Francia', 'Il 19 ottobre 2025 otto gioielli della Corona lasciano la Galleria di Apollo da una finestra.', 'public-luxury'], ['ge', 'Ginevra', 'Svizzera', 'Nel 1973 Cartier vi riacquista all’asta, per la prima volta, una delle proprie creazioni.', 'archive'], ['ki', 'Kimberley', 'Sudafrica', 'Il De Beers, diamante giallo di 234,65 carati, vi viene estratto nel 1888.', 'art-deco-india'], ['bw', 'Botswana', 'Africa australe', 'I difensori della pietra naturale ricordano che qui il diamante ha finanziato scuole e ospedali.', 'lab-grown'], ['su', 'Sungir', 'Russia', 'Un uomo e due bambini vi riposano da circa trentaquattromila anni, coperti di migliaia di perline d’avorio di mammut.', 'purpose'], ['pt', 'Patiala', 'India', 'Nel 1925 il maharaja Bhupinder Singh fa portare in rue de la Paix interi forzieri di pietre del suo tesoro.', 'art-deco-india'], ['mo', 'Mogok', 'Birmania', 'I suoi rubini sono nati dal sollevamento dell’Himalaya, alcune decine di milioni di anni fa.', 'time'], ['ar', 'Argyle', 'Australia', 'La miniera ha fornito più di nove diamanti rosa su dieci tra il 1983 e la chiusura nel 2020.', 'rarity'], ['jp', 'Giappone', 'Asia orientale', 'I suoi Tesori nazionali viventi hanno fatto da modello al titolo francese di maître d’art, creato nel 1994.', 'hand']],
      more: ['Tutte le date', 'Riduci'],
      fz: 'Cronologia', vwr: 'Leggi il saggio', vwz: 'Ingrandisci l’immagine', rpo: 'Altre rubriche', sc: ['Scheda di condivisione', 'L’immagine mostrata quando il link del saggio viene condiviso su LinkedIn, su WhatsApp o per e-mail.'],
      fzd: [['−142.000', 'A Bizmoune, trentatré conchiglie forate, i più antichi ornamenti conosciuti.', 'purpose'], ['1530', 'Francesco I dichiara inalienabili otto gioielli della Corona.', 'public-luxury'], ['1772', 'Lavoisier sottopone dei diamanti al fuoco e li guarda scomparire.', 'forever'], ['1887', 'La Repubblica disperde all’asta i diamanti della Corona.', 'public-luxury'], ['1919', 'Cartier mette in vendita il Tank, prodotto in sei esemplari.', 'icon'], ['1924', 'La giustizia francese stabilisce che le perle coltivate sono vere perle.', 'trust'], ['1928', 'La grande collana di Patiala è terminata: 2.930 diamanti, quasi mille carati.', 'art-deco-india'], ['1933', 'Van Cleef & Arpels deposita il brevetto del Serti Mystérieux.', 'hand'], ['1947', 'Frances Gerety scrive per De Beers «A\u00a0Diamond Is\u00a0Forever».', 'forever'], ['1968', 'L’Alhambra nasce da Van Cleef & Arpels.', 'virtues'], ['1983', 'Cartier decide di costituire una collezione delle proprie creazioni.', 'archive'], ['2003', 'Il Processo di Kimberley certifica l’origine dei diamanti grezzi.', 'inclusion'], ['2025', 'Otto gioielli della Corona lasciano la Galleria di Apollo da una finestra.', 'public-luxury']],
      nl: ['La lettera di The Art of Adornment', 'I nuovi saggi della rivista, nella vostra casella.', 'Il vostro indirizzo e-mail', 'Iscriviti', 'Esempio', 'Modulo di esempio: per ora nessun indirizzo viene registrato.'],
      cr: 'Immagini: ' + MET + ', e collezioni citate nelle didascalie. Opere di pubblico dominio, salvo licenza indicata.',
      foot: ['La rivista', 'Chi siamo', 'Tutti i saggi', 'Contatti', 'Edizioni'],
      fg: [['142.000', 'anni', 'l’età dei più antichi ornamenti conosciuti', 'purpose'], ['88', 'mln €', 'la stima degli otto gioielli rubati al Louvre', 'public-luxury'], ['22', 'm', 'il lato del cubo che formerebbe tutto l’oro mai estratto', 'gold'], ['1', 'miliardo di anni', 'l’età di un diamante naturale', 'lab-grown']] },
    zh: { figs: '数字', next: '延伸阅读', share: '分享', copy: '复制链接', copied: '已复制', mail: '邮件',
      gal: '图集', prev: '上一页', nxt: '下一页', som: '目录', find: '搜索本刊', close: '关闭', none: '没有相符的文章。',
      res: function (n) { return n + ' 篇文章'; }, by: '撰文', role: '创意与战略总监，艺术与珠宝史学者。',
      at: '地图', ph: '一句话', atz: '全图', atv: ['导览', '暂停'], lp: '将放大镜移到作品上', fw: '将指针移到年份上，作品即现', fw2: '将指针移到句子上，作品即现', sca: ['刻度跨越 ', ' 年', '全部刻度'],
      atd: [['la', '洛杉矶', '美国', '1931年，美国宝石学院在此诞生。', 'trust'], ['kc', '堪萨斯城', '美国', '1912年，美国珠宝商协会在此确定了生辰石的官方名单。', 'virtues'], ['ny', '纽约', '美国', '1969年，阿尔多·西普洛在此为卡地亚构思了一只要拧紧在手腕上的金手镯。', 'icon'], ['co', '哥伦比亚', '南美洲', '这里的祖母绿可凭三相包裹体辨认，一个气泡和一粒盐晶悬浮在液体之中。', 'inclusion'], ['bz', '比兹穆纳', '摩洛哥', '索维拉附近的洞穴出土了三十三枚穿孔贝壳，至少有十四万二千年的历史。', 'purpose'], ['lo', '伦敦', '英国', '1852年，“光之山”钻石在此重新切磨，从186克拉减到105克拉。', 'gold'], ['pa', '巴黎', '法国', '2025年10月19日，八件法国王冠珠宝经由一扇窗户离开了阿波罗长廊。', 'public-luxury'], ['ge', '日内瓦', '瑞士', '1973年，卡地亚在此的拍卖会上第一次购回自己的作品。', 'archive'], ['ki', '金伯利', '南非', '重234.65克拉的黄钻“戴比尔斯”1888年在此出土。', 'art-deco-india'], ['bw', '博茨瓦纳', '南部非洲', '天然钻石的捍卫者提醒人们，钻石在这里资助了学校和医院。', 'lab-grown'], ['su', '松吉尔', '俄罗斯', '大约三万四千年来，一名男子和两个孩子安息于此，身上覆盖着数千颗猛犸象牙珠。', 'purpose'], ['pt', '帕蒂亚拉', '印度', '1925年，布平德·辛格大君命人把整箱整箱出自其宝库的宝石送到和平街。', 'art-deco-india'], ['mo', '抹谷', '缅甸', '这里的红宝石诞生于喜马拉雅山的隆起，距今数千万年。', 'time'], ['ar', '阿盖尔', '澳大利亚', '该矿在1983年至2020年关闭期间，供应了全世界十分之九以上的粉钻。', 'rarity'], ['jp', '日本', '东亚', '法国1994年设立的“艺术大师”称号，仿照的正是日本的“人间国宝”。', 'hand']],
      more: ['全部年份', '收起'],
      fz: '年表', vwr: '阅读文章', vwz: '放大图片', rpo: '其他栏目', sc: ['分享卡片', '在领英、WhatsApp 或电子邮件中分享文章链接时显示的图片。'],
      fzd: [['14.2万年前', '比兹穆纳洞穴出土三十三枚穿孔贝壳，为已知最古老的饰物。', 'purpose'], ['1530', '弗朗索瓦一世宣布八件王冠珠宝不可转让。', 'public-luxury'], ['1772', '拉瓦锡将钻石置于火中，看着它们消失。', 'forever'], ['1887', '共和国将王冠钻石拍卖散尽。', 'public-luxury'], ['1919', '卡地亚发售Tank腕表，仅制作六枚。', 'icon'], ['1924', '法国法院裁定养殖珍珠确为珍珠。', 'trust'], ['1928', '帕蒂亚拉大项链完成：2930颗钻石，近千克拉。', 'art-deco-india'], ['1933', '梵克雅宝为隐秘式镶嵌申请专利。', 'hand'], ['1947', '弗朗西丝·格瑞蒂为戴比尔斯写下“A\u00a0Diamond Is\u00a0Forever”。', 'forever'], ['1968', 'Alhambra四叶草在梵克雅宝诞生。', 'virtues'], ['1983', '卡地亚决定建立自家作品的典藏。', 'archive'], ['2003', '金伯利进程开始认证毛坯钻石的来源。', 'inclusion'], ['2025', '八件王冠珠宝从阿波罗长廊的窗口离开。', 'public-luxury']],
      nl: ['The Art of Adornment 通讯', '本刊新文章，直达您的邮箱。', '您的电子邮箱', '订阅', '示例', '示例表单：目前不会保存任何地址。'],
      cr: '图片：纽约大都会艺术博物馆及图注所列藏品机构。除注明许可者外，均为公有领域作品。',
      foot: ['关于本刊', '简介', '全部文章', '联系', '语言版本'],
      fg: [['14.2', '万年', '已知最古老饰物的年代', 'purpose'], ['8800', '万欧元', '卢浮宫失窃的八件珠宝的估值', 'public-luxury'], ['22', '米', '迄今开采的全部黄金所能铸成的立方体边长', 'gold'], ['10', '亿年', '一颗天然钻石的年龄', 'lab-grown']] }
  };
  function tx() { return TX[L()] || TX.en; }

  /* ---------- outils ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function ty(s) { return (s || '').replace(/'/g, '’').replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« '); }
  function norm(s) { return (s || '').replace(/[’']/g, "'").replace(/[   \s]+/g, ' ').trim(); }
  function pic(slug, big) { var d = (big && HERO[slug]) || IM[slug], im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = big ? d[0].replace('met-', 'grand-') : d[0]; im.style.objectPosition = d[1]; return im; }
  function work(slug) { var w = WK[slug]; if (!w) return null; var fr = L() === 'fr', a = w[0], t = fr ? w[1] : w[2]; if (a && a.pop) a = fr ? a[0] : a[1]; return { a: a, t: t[0], d: t[1] }; }
  function cartel(slug) { var w = work(slug); return w ? (w.a ? w.a + ', ' : '') + w.t + ', ' + w.d : ''; }
  function cartelNode(slug, cls) { var w = work(slug), s = el('span', cls); if (!w) return s; if (w.a) s.appendChild(document.createTextNode(w.a + ', ')); s.appendChild(el('i', '', w.t)); s.appendChild(put(el('span'), ', ' + w.d)); return s; }
  function credit(slug) { var c = cartel(slug); return (c ? c + ' · ' : '') + MET; }
  /* texte posé dans un élément, les quantièmes en exposant (XIXe siècle, François Ier) */
  function put(node, text) {
    var re = /\b([XVI]{1,5})(er|e)\b/g, last = 0, m; node.textContent = '';
    while ((m = re.exec(text))) { node.appendChild(document.createTextNode(text.slice(last, m.index) + m[1])); node.appendChild(el('sup', '', m[2])); last = m.index + m[0].length; }
    node.appendChild(document.createTextNode(text.slice(last))); return node;
  }
  function rubric(key) { var a = nav.querySelector('.hd-2 a[data-sec="' + key + '"]'); return a ? a.textContent : ''; }
  function openSlug(slug) { vwClose(); rpClose(); var p = host.querySelector('.pv') || host, a = el('a'); a.dataset.slug = slug; a.href = '#'; a.style.display = 'none'; p.appendChild(a); a.click(); if (a.parentNode) a.parentNode.removeChild(a); }
  function zoomOf(ct) { var r = ct.getBoundingClientRect(); return ct.offsetWidth ? r.width / ct.offsetWidth : 1; }
  function sents(p, zh) {
    p = (p || '').replace(/\*/g, '').replace(/\s+/g, ' ').trim(); if (!p) return [];
    if (zh) return p.match(/[^。！？]+[。！？]+[”’」』]?|[^。！？]+$/g) || [];
    var out = [], re = /[.!?»]\s+(?=[A-ZÀÂÉÈÊÎÔÛÇ«“"])/g, last = 0, m;
    while ((m = re.exec(p))) { out.push(p.slice(last, m.index + 1)); last = m.index + m[0].length; }
    out.push(p.slice(last)); return out.filter(Boolean);
  }
  function sget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function sset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* les essais, lus dans les mêmes fichiers que la page */
  var DATA = {}, LOADING = {};
  function load(lang, cb) {
    if (DATA[lang]) { if (cb) cb(); return; }
    if (LOADING[lang]) return; LOADING[lang] = 1;
    fetch('perspectives-' + lang + '.txt').then(function (r) { return r.text(); }).then(function (t) {
      var by = {}, order = [];
      t.split(/^=== /m).slice(1).forEach(function (blk) {
        var ln = blk.split('\n'), slug = ln[0].trim(), e = { slug: slug }, i = 1;
        for (; i < ln.length && ln[i].trim(); i++) { var m = ln[i].match(/^(\w+):\s*(.*)$/); if (m) e[m[1]] = m[2]; }
        e.paras = ln.slice(i).join('\n').split(/\nrefs:/)[0].split(/\n\s*\n/).map(function (x) { return x.replace(/\*/g, '').replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x && !/^fig: /.test(x); });
        by[slug] = e; order.push(slug);
      });
      DATA[lang] = { by: by, order: order }; if (cb) cb();
    }).catch(function () { LOADING[lang] = 0; });
  }
  function curSlug(ar) {
    var d = DATA[L()]; if (!d) return '';
    var t = ar.querySelector('.pv-at'), n = norm(t && t.textContent), i;
    for (i = 0; i < d.order.length; i++) if (norm(d.by[d.order[i]].title) === n) return d.order[i];
    var nx = ar.querySelector('.pv-pn a.pv-nx'), pv = ar.querySelector('.pv-pn a:not(.pv-nx)'), o = d.order;
    if (nx) return o[(o.indexOf(nx.dataset.slug) - 1 + o.length) % o.length];
    if (pv) return o[(o.indexOf(pv.dataset.slug) + 1) % o.length];
    return '';
  }

  /* ---------- état : le validé est acquis ; trois blocs se choisissent entre plusieurs dessins, la grande carte reçoit des ajouts ---------- */
  var BG = { lin: ['#F4EFE6', '#E8E1D4', 'Lin'] };
  var UNE = [19, 18, 28], OPENING = [23, 33, 36];
  var on = {}, bg = 'lin', ri = '', isOpen = window.innerWidth > 900;
  VALID.forEach(function (k) { on[k] = 1; });
  /* [clé, intitulé du panneau, mot de la ligne à copier, [lettre, nom] des dessins (le premier est celui retenu le 12 décembre), sélecteur du bloc] */
  var BLOCKS = [
    ['fg', 'En chiffres', 'chiffres', [['c', 'Retenu'], ['p', 'Gaufrage'], ['m', 'Fenêtres'], ['n', 'Un à la fois']], '.fg'],
    ['fz', 'Frise', 'frise', [['w', 'Gaufrage et épingles d’or'], ['t', 'Fenêtre et échelle'], ['u', 'Sous la loupe'], ['v', 'Collier de dates']], '.fz'],
    ['at', 'Atlas', 'atlas', [['b', 'Retenu']], '.at'],
    ['ph', 'La phrase', 'phrase', [['a', 'Retenue'], ['p', 'Gaufrage'], ['q', 'Passe-partout'], ['r', 'Herbier'], ['s', 'Affiche'], ['t', 'Sanguine'], ['u', 'Manuscrit'], ['v', 'Éros'], ['w', 'Objet'], ['x', 'Légende'], ['m', 'Sous la lumière']], '.ph']
  ];
  var ATXN = ['Trame', 'Coordonnées', 'Zoom', 'Visite guidée', 'Vignette', 'Relief de plâtre', 'Épingles d’or', 'Médaillon'];   /* ajouts à la grande carte, à cocher */
  var VAR = { fg: 'p', fz: 'w', at: 'b', ph: 'p' }, ATX = {}, FZX = {}, FZXN = ['Curseur à glisser', 'Chiffres qui roulent', 'Lecture seule', 'Image vivante'];
  function fzxList() { return [1, 2, 3, 4].filter(function (k) { return FZX[k]; }); }
  function blockOf(k) { return BLOCKS.filter(function (x) { return x[0] === k; })[0]; }
  ('').split(',').forEach(function (p) { var m = p.split(':'), b = blockOf(m[0]); if (b && b[3].some(function (o) { return o[0] === m[1]; })) VAR[m[0]] = m[1]; });
  (sget('taoa-atx') || '').split(',').forEach(function (k) { if (+k >= 1 && +k <= ATXN.length) ATX[+k] = 1; });
  if (!sget('taoa-atx6')) { ATX[6] = ATX[7] = 1; sset('taoa-atx6', '1'); sset('taoa-atx', ATXN.map(function (n, i) { return i + 1; }).filter(function (k) { return ATX[k]; }).join(',')); }
  /* réglages de toute la page : étoiles du fond, forme de la souris, animation des images au survol */
  var GOPT = [['st', 'Étoiles', 'étoiles', [['0', 'Sans'], ['a', 'Devinées'], ['b', 'Plus présentes']]], ['cu', 'Souris', 'souris', [['0', 'Normale'], ['a', 'Losange'], ['b', 'Anneau'], ['c', 'Brillant'], ['d', 'Étoile']]], ['im', 'Images au survol', 'images', [['0', 'Rien'], ['a', 'Loupe'], ['b', 'Onde'], ['c', 'Filet d’or'], ['d', 'Éclats']]]];
  var GSET = { st: '0', cu: '0', im: '0' };
  ('').split(',').forEach(function (p) { var m = p.split(':'); GOPT.forEach(function (g) { if (g[0] === m[0] && g[3].some(function (o) { return o[0] === m[1]; })) GSET[m[0]] = m[1]; }); });
  function atxList() { return ATXN.map(function (n, i) { return i + 1; }).filter(function (k) { return ATX[k]; }); }
  function nameOf(k) { var b = blockOf(k), o = b[3].filter(function (x) { return x[0] === VAR[k]; })[0]; return o ? o[1] : ''; }
  isOpen = false;
  var VLINE = 'Validé : ' + VALID.join(' · ') + ' · fond lin';

  /* ---------- barre et panneau ---------- */
  var bar = el('div', 'tr'); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Dessins à comparer');
  function chips(label, items, cls) { return '<div class="tr-g' + (cls ? ' ' + cls : '') + '"><i>' + label + '</i>' + items.join('') + '</div>'; }
  function btn(attr, val, text, style) { return '<button type="button" ' + attr + '="' + val + '"' + (style ? ' style="' + style + '"' : '') + '>' + text + '</button>'; }
  function row() { return '<div class="tr-r">' + [].join.call(arguments, '') + '</div>'; }
  function vchips(b) {                                          /* la lettre seule sur téléphone, où le nom du dessin choisi suit l'intitulé */
    if (b[0] === 'at') return chips(b[1] + '<em data-nm="at"></em>', b[3].map(function (o) { return btn('data-v', 'at:' + o[0], '<b>' + o[0].toUpperCase() + '</b><span class="tr-bn"> · ' + o[1] + '</span>'); }), 'nw') + chips('Carte B, avec', ATXN.map(function (n, i) { return btn('data-x', i + 1, '<b>' + (i + 1) + '</b><span class="tr-bn"> · ' + n + '</span>'); }), 'nw ck');
    return chips(b[1] + '<em data-nm="' + b[0] + '"></em>', b[3].map(function (o) { return btn('data-v', b[0] + ':' + o[0], '<b>' + o[0].toUpperCase() + '</b><span class="tr-bn"> · ' + o[1] + '</span>'); }), 'nw');
  }
  bar.innerHTML = '<div class="tr-b"><span class="tr-s"></span><button type="button" class="tr-c">Copier</button><button type="button" class="tr-o"></button></div><div class="tr-p">' +
    '<div class="tr-r tr-4">' + BLOCKS.map(vchips).join('') + GOPT.map(function (g) { return chips(g[1], g[3].map(function (o) { return btn('data-g', g[0] + ':' + o[0], o[0] === '0' ? o[1] : '<b>' + o[0].toUpperCase() + '</b><span class="tr-bn"> · ' + o[1] + '</span>'); }), 'nw'); }).join('') + '</div><div class="tr-vl"></div></div>';
  bar.querySelector('.tr-vl').textContent = VLINE;
  bar.style.display = 'none';
  document.body.appendChild(bar);
  var pg = el('div', 'pg'); document.body.appendChild(pg);
  function size() { root.style.setProperty('--trh', '0px'); }
  function panel() { bar.classList.toggle('open', isOpen); bar.querySelector('.tr-o').textContent = isOpen ? 'Replier ▾' : 'Propositions ▴'; size(); }
  bar.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return; var d = b.dataset;
    if (b.classList.contains('tr-o')) { isOpen = !isOpen; sset('taoa-pan', isOpen ? '1' : '0'); panel(); hero(); return; }
    if (b.classList.contains('tr-c')) {                        /* la ligne à envoyer : le validé et le dessin choisi pour chaque bloc */
      var line = VLINE + ' | Choix : ' + chosen();
      var done = function () { b.textContent = 'Copié'; setTimeout(function () { b.textContent = 'Copier'; }, 1600); };
      var plan2 = function () {                               /* presse-papiers refusé : copie par champ provisoire, sinon la ligne reste sélectionnée */
        var ok = false, ta = document.createElement('textarea'); ta.value = line; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-99px;top:0;width:1px;height:1px;opacity:0';
        document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (x) {} ta.remove();
        if (ok) { done(); return; }
        try { var sl = bar.querySelector('.tr-s'), rg = document.createRange(), se = window.getSelection(); rg.selectNodeContents(sl); se.removeAllRanges(); se.addRange(rg); } catch (x) {}
      };
      try { navigator.clipboard.writeText(line).then(done, plan2); } catch (x) { plan2(); }
      return;
    }
    if (d.v) {                                                 /* un dessin choisi : le bloc se recompose et la page s'y rend */
      var m = d.v.split(':'), blk = blockOf(m[0]); if (!blk) return;
      VAR[m[0]] = m[1]; sset('taoa-var', Object.keys(VAR).map(function (k) { return k + ':' + VAR[k]; }).join(','));
      apply(); reveal('front', blk[4]); return;
    }
    if (d.g) { var mg = d.g.split(':'); GSET[mg[0]] = mg[1]; sset('taoa-glb', Object.keys(GSET).map(function (k) { return k + ':' + GSET[k]; }).join(',')); apply(); return; }
    if (d.y) { var ky = +d.y; if (FZX[ky]) delete FZX[ky]; else FZX[ky] = 1; sset('taoa-fzx', fzxList().join(',')); apply(); reveal('front', '.fz'); return; }
    if (d.x) {                                                 /* un ajout coché ou décoché sur la grande carte */
      var kx = +d.x; if (ATX[kx]) delete ATX[kx]; else ATX[kx] = 1; sset('taoa-atx', atxList().join(','));
      apply(); reveal('front', '.at');
    }
  });
  function chosen() { return BLOCKS.map(function (b) { var s2 = b[2] + ' ' + VAR[b[0]].toUpperCase(), xl = atxList(); if (b[0] === 'at' && VAR.at === 'b' && xl.length) s2 += ' avec ' + xl.join(', '); if (b[0] === 'fz' && fzxList().length) s2 += ' avec ' + fzxList().join(', '); return s2; }).join(' · ') + ' · ' + GOPT.map(function (g) { return g[2] + ' ' + (GSET[g[0]] === '0' ? 'sans' : GSET[g[0]].toUpperCase()); }).join(' · '); }
  /* où regarder pour chaque proposition : à la une, dans un essai, ou sur la page en cours */
  var WHERE = { 16: ['front', '.pv-lr'], 21: ['front', '.fg'], 26: ['front', '.pv-ix .pv-sec'], 29: ['front', '.gl'], 25: ['', '.nl'], 32: ['', '.wm'], 38: ['front', '.fz'], 40: ['essay', '.shc'], 41: ['front', '.at'], 42: ['front', '.ph'], 22: ['essay', ''], 24: ['essay', '.rl'], 27: ['essay', '.pv-am'], 34: ['essay', '.xg'], 35: ['essay', '.sg'] };
  var revealId = 0;
  ['wheel', 'touchstart', 'keydown'].forEach(function (k) { window.addEventListener(k, function () { revealId++; }, { passive: true }); });   /* la main reprise, plus de recalage */
  function reveal(where, sel) {
    vwClose(); rpClose();
    var art = isArt(), tries = 0, fixes = 0, id = ++revealId;
    if (where === 'front' && art) { var f = host.querySelector('.pv-nv a[data-front]'); if (f) f.click(); }
    if (where === 'essay' && !art) { var l = host.querySelector('.pv-lw a[data-slug]'), dd = DATA[L()]; openSlug(l ? l.dataset.slug : dd ? dd.order[0] : 'public-luxury'); }
    if (!sel) { window.scrollTo(0, 0); return; }
    (function go() {
      if (id !== revealId) return;
      var e = host.querySelector(sel), r = e && e.getBoundingClientRect();
      if (r && r.height && (where === '' || (where === 'essay') === isArt())) {
        if (Math.abs(r.top - 150) > 6) window.scrollTo(0, Math.max(0, r.top + window.scrollY - 150));
        if (++fixes < 6) setTimeout(go, 200);                  /* la page finit de se mettre en place : on recale */
        return;
      }
      if (++tries < 16) setTimeout(go, 150);
    })();
  }

  /* ---------- outils des dessins animés ---------- */
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FINE = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var LAY = [];                                                /* mesures à refaire quand la fenêtre change ; chacune se retire quand son bloc a disparu */
  function relay() { LAY = LAY.filter(function (fn) { return fn(); }); }
  /* le bloc entre à l'écran : son entrée se joue une fois */
  function seen(node, fn, ratio) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: ratio || .3 });
    io.observe(node);
  }
  /* le bloc « tourne » (classe run) tant qu'il est à l'écran et que la souris n'y est pas */
  function live(box) {
    var vis = !('IntersectionObserver' in window), hov = false;
    function up() { box.classList.toggle('run', vis && !hov && !RM); }
    if (!vis) { var io = new IntersectionObserver(function (es) { if (!box.isConnected) { io.disconnect(); return; } vis = es[0].isIntersecting; up(); }, { threshold: .45 }); io.observe(box); }
    box.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse') { hov = true; up(); } });
    box.addEventListener('pointerleave', function () { hov = false; up(); });
    up();
  }
  /* lecture automatique : un pas toutes les ms millisecondes passées à tourner */
  function every(box, ms, step) {
    var acc = 0, last = Date.now(), st = { off: false, reset: function () { acc = 0; } };
    var t = setInterval(function () {
      var now = Date.now(), dt = Math.min(400, now - last); last = now;
      if (!box.isConnected || st.off) { clearInterval(t); return; }
      if (!box.classList.contains('run') || document.hidden) return;
      acc += dt; if (acc >= ms) { acc = 0; step(); }
    }, 200);
    return st;
  }
  /* un nombre qui se compte en gardant son écriture : « 142 000 », « €88 », « 14.2 » */
  function countUp(node, label, dur) {
    var m = (label || '').match(/^(\D*)(\d[\d\s\u00a0\u202f.,]*\d|\d)(\D*)$/), tn = node.firstChild;
    if (RM || !m || !tn || tn.nodeType !== 3) return;
    var sep = (m[2].match(/\D/) || [''])[0], parts = sep ? m[2].split(sep) : [m[2]];
    var dec = sep && parts.length === 2 && parts[1].length !== 3 ? parts[1].length : 0;   /* « 14.2 » : une décimale ; « 142.000 » : des milliers */
    var target = dec ? parseFloat(parts[0] + '.' + parts[1]) : parseInt(parts.join(''), 10), t0 = 0;
    function fmt(v) { if (dec) return v.toFixed(dec).replace('.', sep); var s2 = String(Math.round(v)); return sep ? s2.replace(/\B(?=(\d{3})+$)/g, sep) : s2; }
    function fr(now) {
      if (!t0) t0 = now; var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      if (!node.isConnected) return; tn.nodeValue = p < 1 ? m[1] + fmt(target * e) + m[3] : label; if (p < 1) requestAnimationFrame(fr);
    }
    tn.nodeValue = m[1] + fmt(0) + m[3]; requestAnimationFrame(fr);
  }
  /* bandeau en pleine largeur d'écran ; --hrx donne la marge qui remet son contenu sur la colonne */
  function wide(h, ct) {
    var z = zoomOf(ct), r = ct.getBoundingClientRect(), pl = parseFloat(getComputedStyle(ct).paddingLeft) || 0, left = r.left + pl * z;
    h.style.width = (document.documentElement.clientWidth / z) + 'px'; h.style.marginLeft = (-left / z) + 'px'; h.style.setProperty('--hrx', (left / z) + 'px');
  }
  function wides() { var ct = host.querySelector('.pv-ct'); if (ct) [].forEach.call(ct.querySelectorAll('[data-wide]'), function (h) { wide(h, ct); }); }
  function nn2(i) { return ('0' + i).slice(-2); }

  /* ---------- habillages ; tous peuvent être rejoués sans dommage ---------- */
  function foot() {
    var f = host.querySelector('.pv-ft'); if (!f || f.children.length < 4) return;
    if (!f.dataset.tr) {
      f.dataset.tr = '1'; var c = f.children, t = tx().foot, bl = f.nextElementSibling; while (bl && !bl.classList.contains('pv-bl')) bl = bl.nextElementSibling;
      c[2].innerHTML = '<div class="pv-cap"></div><div class="pv-fl"><a></a><br><a></a><br><a></a></div>';
      c[2].querySelector('.pv-cap').textContent = t[0]; [].forEach.call(c[2].querySelectorAll('a'), function (a, i) { a.textContent = t[i + 1]; });
      c[3].innerHTML = '<div class="pv-cap"></div><div class="pv-fl"><a>English</a> · <a>Français</a><br><a>Italiano</a> · <a>中文</a></div>';
      c[3].querySelector('.pv-cap').textContent = t[4];
      if (bl && bl.firstElementChild) bl.firstElementChild.textContent = '© The Art of Adornment';
    }
    if (!f.parentNode.querySelector('.cr')) f.parentNode.insertBefore(el('div', 'cr', tx().cr), f.nextSibling);
  }
  function thumb(a, cls) { var s = el('span', cls); s.appendChild(pic(a.dataset.slug)); a.insertBefore(s, a.firstChild); }
  function thumbs() {
    [].forEach.call(host.querySelectorAll('.pv-rs'), function (sec) {
      [].forEach.call(sec.querySelectorAll('.pv-c3 a[data-slug]'), function (a, i) { if (!a.querySelector('.ti') && IM[a.dataset.slug]) { thumb(a, 'ti'); if (i) a.classList.add('hti'); } });
    });
    [].forEach.call(host.querySelectorAll('.pv-cds a.pv-cd[data-slug]'), function (a) { if (!a.querySelector('.ti') && IM[a.dataset.slug]) thumb(a, 'ti'); });
    [].forEach.call(host.querySelectorAll('.pv-ob a[data-slug]'), function (a) { if (!a.querySelector('.oi') && IM[a.dataset.slug]) thumb(a, 'oi'); });
  }
  /* chaque élément porte sa rubrique, pour la couleur de sa pierre (30) */
  function tagRubrics() {
    var d = DATA[L()]; if (!d) return;
    [].forEach.call(host.querySelectorAll('a.pv-cd[data-slug]:not([data-rb]),.pv-c3 a[data-slug]:not([data-rb]),a.rl-c:not([data-rb]),a.fg-c:not([data-rb]),a.gl-c:not([data-rb]),a.fz-c:not([data-rb]),.hr-l a:not([data-rb])'), function (a) { var e = d.by[a.dataset.slug]; if (e) a.dataset.rb = e.rubric; });
    [].forEach.call(host.querySelectorAll('.pv-rs:not([data-rb])'), function (s) { var h = s.querySelector('[id^="pv-s-"]'); if (h) s.dataset.rb = h.id.slice(5); });
    [].forEach.call(host.querySelectorAll('.hr:not([data-rb]),.dp:not([data-rb]),.pv-lw:not([data-rb])'), function (h) {
      var s = h.dataset.of || (h.querySelector('a[data-slug]') || {}).dataset; if (s && s.slug) s = s.slug; if (typeof s === 'string' && d.by[s]) h.dataset.rb = d.by[s].rubric;
    });
  }
  /* un bloc dont le dessin a changé se recompose */
  function stale(ct, sel, key) { var o = ct.querySelector(sel); if (!o) return false; if (o.dataset.v === VAR[key]) return true; o.remove(); return false; }
  function figures() {
    var ct = host.querySelector('.pv-ct'), d = DATA[L()], first = ct && ct.querySelector('.pv-rs'); if (!first || !d || ct.querySelector('.pv-ar') || stale(ct, '.fg', 'fg')) return;
    if (VAR.fg === 'm' || VAR.fg === 'n' || VAR.fg === 'p') { figT(ct, first, d, VAR.fg); return; }
    if (VAR.fg === 'l') { figL(ct, first, d); return; }
    if ('efgh'.indexOf(VAR.fg) >= 0) { figNew(ct, first, d, VAR.fg); return; }
    var t = tx(), fg = el('div', 'fg'), hd = el('div', 'pv-sec pv-cap'), g = el('div', 'fg-g'); fg.dataset.v = VAR.fg;
    hd.appendChild(el('span', 'pv-sl', t.figs)); fg.appendChild(hd); fg.appendChild(el('div', 'fg-k', t.figs));
    t.fg.forEach(function (x) {
      var e = d.by[x[3]], a = el('a', 'fg-c'), n = el('div', 'fg-n', x[0]); a.dataset.slug = x[3]; a.href = '#';
      n.appendChild(el('small', '', x[1])); a.appendChild(n); a.appendChild(el('div', 'fg-l', x[2])); if (e) a.appendChild(el('div', 'fg-e', ty(e.title))); g.appendChild(a);
    });
    fg.appendChild(g); ct.insertBefore(fg, first.nextSibling);
    if ('ijk'.indexOf(VAR.fg) >= 0) seen(fg, function () { [].forEach.call(fg.querySelectorAll('.fg-n'), function (nb, i) { setTimeout(function () { countUp(nb, x0(nb), 1300); }, i * 120); }); }, .3);
  }
  function x0(nb) { if (!nb.dataset.t) nb.dataset.t = nb.firstChild.nodeValue; return nb.dataset.t; }
  /* En chiffres, série du 12 décembre au soir : affiches (e), grand chiffre (f), registre (g), encre (h) */
  var fgI = 0;
  function fgShow(box, i, count) {
    var xs = box.querySelectorAll('.fg-x'), n = xs.length; if (!n) return; fgI = (i + n) % n;
    [].forEach.call(xs, function (x, k) { x.classList.toggle('on', k === fgI); });
    [].forEach.call(box.querySelectorAll('.fg-c'), function (a, k) { a.classList.toggle('on', k === fgI); });
    var nb = xs[fgI].querySelector('.fg-n'); if (count && nb) countUp(nb, nb.dataset.t, 800);
  }
  /* le nombre et son unité ; l'unité reste sur la ligne quand les deux sont courts (« 88 M€ ») */
  function fgNum(x) { var n = el('div', 'fg-n', x[0]); n.dataset.t = x[0]; n.appendChild(el('small', '', x[1])); if (x[0].length <= 4 && x[1].length <= 3) n.classList.add('il'); return n; }
  function figNew(ct, first, d, v) {
    var t = tx(), fg = el('div', 'fg'), hd = el('div', 'pv-sec pv-cap'), g = el('div', 'fg-g'), inn = fg, stage = null; fg.dataset.v = v;
    hd.appendChild(el('span', 'pv-sl', t.figs)); fg.appendChild(hd);
    if (v === 'f' || v === 'h') { fg.dataset.wide = '1'; inn = el('div', 'fg-in'); fg.appendChild(inn); inn.appendChild(el('div', 'fg-k', t.figs)); }
    if (v === 'f') { stage = el('div', 'fg-big'); inn.appendChild(stage); }
    t.fg.forEach(function (x, i) {
      var e = d.by[x[3]], a = el('a', 'fg-c'), tt = e ? ty(e.title) : ''; a.dataset.slug = x[3]; a.href = '#'; a.dataset.i = i; a.style.setProperty('--i', i);
      if (v === 'e') {
        var im = el('span', 'fg-im'); if (IM[x[3]]) im.appendChild(pic(x[3])); a.appendChild(im);
        if (e) a.appendChild(el('span', 'fg-rk', rubric(e.rubric)));
        a.appendChild(fgNum(x)); a.appendChild(el('div', 'fg-l', x[2])); a.appendChild(el('div', 'fg-e', tt)); a.title = cartel(x[3]);
      } else if (v === 'f') {
        var sx = el('div', 'fg-x'); sx.appendChild(fgNum(x)); stage.appendChild(sx);
        a.appendChild(el('span', 'fg-ix', nn2(i + 1))); a.appendChild(el('span', 'fg-l', x[2])); a.appendChild(el('span', 'fg-e', tt)); a.appendChild(el('i', 'fg-pb'));
      } else if (v === 'g') {
        a.appendChild(fgNum(x)); a.appendChild(el('div', 'fg-l', x[2]));
        var ee = el('div', 'fg-e'); if (e) ee.appendChild(el('span', 'fg-rk', rubric(e.rubric))); ee.appendChild(el('span', 'fg-et', tt)); a.appendChild(ee);
        var th = el('span', 'fg-th'); if (IM[x[3]]) th.appendChild(pic(x[3])); a.appendChild(th);
        a.appendChild(el('span', 'fg-ar', '→'));
      } else {
        a.appendChild(fgNum(x)); a.appendChild(el('div', 'fg-l', x[2])); a.appendChild(el('div', 'fg-e', tt));
      }
      g.appendChild(a);
    });
    inn.appendChild(g);
    ct.insertBefore(fg, first.nextSibling);
    if (v === 'f') {                                           /* le grand chiffre tourne seul ; une ligne survolée prend la main */
      fgShow(fg, fgI, false); live(fg);
      var pick = function (ev) { var a = ev.target.closest && ev.target.closest('.fg-c'); if (a && +a.dataset.i !== fgI) fgShow(fg, +a.dataset.i, true); };
      g.addEventListener('mouseover', pick); g.addEventListener('focusin', pick);
      g.addEventListener('animationend', function (ev) { if (ev.target.classList && ev.target.classList.contains('fg-pb')) fgShow(fg, fgI + 1, true); });
    }
    seen(fg, function () {                                     /* à l'entrée à l'écran : les cartes se posent, les nombres se comptent */
      fg.classList.add('in');
      if (v === 'f') { var nb = fg.querySelector('.fg-x.on .fg-n'); if (nb) countUp(nb, nb.dataset.t, 1300); return; }
      [].forEach.call(fg.querySelectorAll('.fg-n'), function (nb, i) { setTimeout(function () { countUp(nb, nb.dataset.t, 1300); }, i * 120); });
    }, .3);
  }
  /* ===== série « effet » : poussière de diamant, traversée, globe, kaléidoscope ===== */
  var GLB = [];
  function cv(w, h, z) { var c = document.createElement('canvas'), r = (window.devicePixelRatio || 1) * (z || 1); c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.width = w + 'px'; c.style.height = h + 'px'; c._r = r; return c; }
  function loop(node, fn) { var vis = false; if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }, { threshold: .05 }).observe(node); else vis = true; var was = false; (function fr(t) { if (node.isConnected) was = true; else if (was) return; if (was && vis) fn(t || 0); requestAnimationFrame(fr); })(0); }
  /* les chiffres naissent d'une poussière de points, qui s'écarte sous le pointeur */
  function figL(ct, first, d) {
    var t = tx(), fg = el('div', 'fg'), inn = el('div', 'fg-in'), g = el('div', 'fg-g'), cells = []; fg.dataset.v = 'l'; fg.dataset.wide = '1';
    inn.appendChild(el('div', 'fg-k', t.figs));
    t.fg.forEach(function (x) { var e = d.by[x[3]], a = el('a', 'fg-c'), w = el('div', 'fg-w'); a.dataset.slug = x[3]; a.href = '#'; a.setAttribute('aria-label', x[0] + ' ' + x[1]); a.appendChild(w); a.appendChild(el('div', 'fg-u', x[1])); a.appendChild(el('div', 'fg-l', x[2])); if (e) a.appendChild(el('div', 'fg-e', ty(e.title))); g.appendChild(a); cells.push([w, x[0]]); });
    inn.appendChild(g); fg.appendChild(inn); ct.insertBefore(fg, first.nextSibling); wide(fg, ct);
    var z = zoomOf(ct), go = false, mx = -999, my = -999, all = [];
    var build = function () {
      all = cells.map(function (c) {
        var W = c[0].clientWidth, H = c[0].clientHeight || 124, can = cv(W, H, z), r = can._r, o = document.createElement('canvas'), oc = o.getContext('2d'); c[0].textContent = ''; c[0].appendChild(can); o.width = can.width; o.height = can.height;
        var f = '400 100px "Libre Caslon Display","EB Garamond","Noto Serif SC",serif'; oc.font = f; var fs = Math.min(118, 100 * W * .96 / oc.measureText(c[1]).width) * r; oc.font = f.replace('100px', fs + 'px'); oc.textBaseline = 'alphabetic'; oc.fillStyle = '#fff'; oc.fillText(c[1], 0, can.height * .86);
        var px = oc.getImageData(0, 0, o.width, o.height).data, st = Math.max(2, Math.round(2.4 * r)), ps = [];
        for (var y = 0; y < o.height; y += st) for (var x = (y / st % 2) * st / 2 | 0; x < o.width; x += st) if (px[(y * o.width + x) * 4 + 3] > 120) ps.push({ tx: x, ty: y, x: Math.random() * o.width, y: Math.random() * o.height * 3 - o.height, vx: 0, vy: 0, s: Math.random() });
        return { can: can, g: can.getContext('2d'), ps: ps, r: r, st: st };
      });
    };
    build(); LAY.push(function () { if (!fg.isConnected) return false; build(); return true; });
    seen(fg, function () { go = true; }, .35);
    fg.addEventListener('pointermove', function (ev) { mx = ev.clientX; my = ev.clientY; }); fg.addEventListener('pointerleave', function () { mx = my = -999; });
    loop(fg, function (tm) {
      all.forEach(function (A) {
        var b = A.can.getBoundingClientRect(), k = A.can.width / b.width, cx = (mx - b.left) * k, cy = (my - b.top) * k, R = 46 * A.r, g2 = A.g; g2.clearRect(0, 0, A.can.width, A.can.height);
        A.ps.forEach(function (p) {
          if (go || RM) { p.vx += (p.tx - p.x) * .028; p.vy += (p.ty - p.y) * .028; }
          var dx = p.x - cx, dy = p.y - cy, dd = dx * dx + dy * dy; if (dd < R * R) { var f2 = (1 - Math.sqrt(dd) / R) * 2.4 * A.r; p.vx += dx / (Math.sqrt(dd) + .1) * f2; p.vy += dy / (Math.sqrt(dd) + .1) * f2; }
          p.vx *= .86; p.vy *= .86; p.x += p.vx; p.y += p.vy;
          var tw = .62 + .38 * Math.sin(tm / 520 + p.s * 40); g2.fillStyle = p.s > .93 ? 'rgba(232,120,96,' + tw + ')' : 'rgba(243,236,221,' + tw + ')';
          g2.fillRect(p.x, p.y, A.st * .62, A.st * .62);
        });
      });
    });
  }
  /* frise en images : cimaise (m), grand format (n) ; frise typographique : ligne claire (o) */
  var FZIM = [['met-purpose.jpg', '50% 55%'], ['met-public-luxury.jpg', '50% 25%'], ['met-forever.jpg', '50% 85%'], ['met-hero.jpg', '0% 60%'], ['met-icon.jpg', '50% 68%'], ['met-trust.jpg', '60% 30%'], ['met-art-deco-india.jpg', '40% 42%'], ['met-hand.jpg', '50% 30%'], ['met-forever.jpg', '50% 25%'], ['met-virtues.jpg', '50% 12%'], ['met-archive.jpg', '50% 45%'], ['met-inclusion.jpg', '50% 60%'], ['met-public-luxury.jpg', '20% 70%']];
  function fzImg(x, t) { var q = FZIM[t.fzd.indexOf(x)] || FZIM[0], im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = q[0]; im.style.objectPosition = q[1]; return im; }
  function friseM(f, d, items, t, v) {
    var n = items.length;
    if (v === 'm') {
      var s = strip(f, t.fz);
      items.forEach(function (x, i) {
        var a = el('a', 'fz-m'), im = el('span', 'fz-mi'); a.href = '#'; a.dataset.slug = x[2]; im.appendChild(fzImg(x, t)); a.appendChild(im);
        a.appendChild(el('span', 'fz-my', x[0])); a.appendChild(el('span', 'fz-ml')); a.appendChild(put(el('span', 'fz-mt'), ty(x[1]))); a.appendChild(el('span', 'fz-me', ty(d.by[x[2]].title))); s.appendChild(a);
      });
      return null;
    }
    var G = v !== 'o'; if (G) f.dataset.g = '1';
    if (!fzTouch) fzI = G ? 6 : 8;
    var pk = function (i) { fzI = (i + n) % n; [].forEach.call(f.querySelectorAll('[data-i]'), function (e) { var o = +e.dataset.i === fzI; e.classList.toggle('on', o); if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', o ? 'true' : 'false'); }); };
    var wrap = el('div', G ? 'fz-gf' : 'fz-lc'), txt = el('div', 'fz-gt'), nav = el('div', 'fz-gn'), pics = el('div', 'fz-gi'), hT = 0;
    items.forEach(function (x, i) {
      var c = fzCard(x, i, n, d.by[x[2]], t, G), b = el('button', 'fz-gk', x[0].replace(/\u202f/g, '\u00a0')); c.dataset.i = i; if (Array.from(x[0]).length > 5) c.classList.add('lg'); txt.appendChild(c); b.type = 'button'; b.dataset.i = i; nav.appendChild(b);
      if (G) { var p = el('span', 'fz-gp'); p.dataset.i = i; p.appendChild(fzImg(x, t)); pics.appendChild(p); }
    });
    if (G) { wrap.appendChild(pics); wrap.appendChild(txt); f.appendChild(wrap); f.appendChild(nav); } else { wrap.appendChild(nav); wrap.appendChild(txt); f.appendChild(wrap); }
    nav.addEventListener('click', function (ev) { var b = ev.target.closest('.fz-gk'); if (b) { fzTouch = true; pk(+b.dataset.i); } });
    f.addEventListener('pointerdown', function () { fzTouch = true; });
    if (FINE) nav.addEventListener('mouseover', function (ev) { var b = ev.target.closest('.fz-gk'); if (!b) return; clearTimeout(hT); hT = setTimeout(function () { fzTouch = true; pk(+b.dataset.i); }, 80); });
    var stop = function () {};
    arrows(f, function (dir) { fzTouch = true; stop(); pk(fzI + dir); });
    if (!G) return function () { pk(fzI); };
    var labels = items.map(function (x) { return x[0]; }), od = null, base = pk, qi = function (i) { return FZIM[t.fzd.indexOf(items[i])] || FZIM[0]; }, post2 = null;
    if (v === 'p') {                                           /* la loupe du joaillier : un cercle grossissant suit le pointeur sur l'œuvre */
      var lens = el('div', 'fz-lp'), lin = el('div', 'fz-lpi'), lim = new Image(), MAG = 2.3; lim.alt = ''; lin.appendChild(lim); lens.appendChild(lin); pics.appendChild(lens); pics.appendChild(el('span', 'fz-lh', t.lp));
      pk = function (i) { base(i); var q = qi(fzI); lim.src = q[0]; lim.style.objectPosition = q[1]; };
      var mv = function (ev) {
        var r = pics.getBoundingClientRect(), z = r.width / pics.offsetWidth || 1, x = (ev.clientX - r.left) / z, y = (ev.clientY - r.top) / z, R = lens.offsetWidth / 2;
        if (ev.pointerType === 'touch') y -= R * .9;
        lens.style.transform = 'translate(' + (x - R).toFixed(1) + 'px,' + (y - R).toFixed(1) + 'px)'; lin.style.width = pics.offsetWidth + 'px'; lin.style.height = pics.offsetHeight + 'px';
        lin.style.transform = 'translate(' + (R - x * MAG).toFixed(1) + 'px,' + (R - (ev.pointerType === 'touch' ? y + R * .9 : y) * MAG).toFixed(1) + 'px) scale(' + MAG + ')'; pics.classList.add('lz'); pics.classList.add('ld');
      };
      pics.addEventListener('pointermove', mv); pics.addEventListener('pointerdown', mv);
      pics.addEventListener('pointerleave', function () { pics.classList.remove('lz'); }); pics.addEventListener('pointerup', function (ev) { if (ev.pointerType === 'touch') pics.classList.remove('lz'); });
    }
    if (v === 'q') {                                           /* la fenêtre : l'année en très grand, taillée dans l'œuvre ; au survol l'œuvre entière paraît */
      wrap.textContent = ''; wrap.className = 'fz-fw';
      var stg = el('div', 'fz-fs'), bgl = el('span', 'fz-fb'), bim = new Image(), yr = el('div', 'fz-fy', ' '), cap = el('div', 'fz-fc'), cn = el('span', 'fz-qn'), cx = el('p', 'fz-qx'), first = true; bim.alt = '';
      bgl.appendChild(bim); stg.appendChild(bgl); stg.appendChild(yr); cap.appendChild(cn); cap.appendChild(cx); cap.appendChild(el('span', 'fz-fh', t.fw)); wrap.appendChild(stg); wrap.appendChild(cap);
      var fitQ = function () { if (!odC) odC = document.createElement('canvas').getContext('2d'); odC.font = '700 100px "Libre Caslon Text","EB Garamond","Noto Serif SC",serif'; var w = odC.measureText(labels[fzI]).width || 200, W = stg.clientWidth; if (W) yr.style.fontSize = Math.min(352, W * .985 / (w * .972) * 100).toFixed(1) + 'px'; };
      var showQ = function () { var x = items[fzI], q = qi(fzI); yr.firstChild.nodeValue = x[0]; yr.style.backgroundImage = 'url(' + q[0] + ')'; yr.style.backgroundPosition = q[1]; bim.src = q[0]; bim.style.objectPosition = q[1]; cn.textContent = nn2(fzI + 1) + ' / ' + nn2(n); put(cx, ty(x[1])); fitQ(); };
      pk = function (i) { base(i); if (first) { first = false; showQ(); return; } stg.classList.add('sw'); setTimeout(function () { showQ(); stg.classList.remove('sw'); }, 260); };
      stg.addEventListener('click', function () { stg.classList.toggle('op'); });
      LAY.push(function () { if (!stg.isConnected) return false; fitQ(); return true; });
    }
    if (v === 'r') {                                           /* les volets : l'œuvre en six panneaux qui pivotent l'un après l'autre, comme un retable que l'on ouvre */
      pics.textContent = ''; pics.className = 'fz-vl'; var turn = 0, sl = [];
      for (var k = 0; k < 6; k++) { var sv = el('span', 'fz-vs'), fa = el('i'), fb = el('i'); sv.style.setProperty('--i', k); fa.style.backgroundPositionX = fb.style.backgroundPositionX = (k * 20) + '%'; sv.appendChild(fa); sv.appendChild(fb); pics.appendChild(sv); sl.push([sv, fa, fb]); }
      var cur = -1;
      pk = function (i) {
        base(i); if (fzI === cur) return; var q = qi(fzI), init = cur < 0; cur = fzI; if (!init) turn++;
        sl.forEach(function (a) { a[turn % 2 ? 2 : 1].style.backgroundImage = 'url(' + q[0] + ')'; a[0].style.setProperty('--vr', (turn * 180) + 'deg'); });
      };
      pics.addEventListener('click', function () { fzTouch = true; pk(fzI + 1 >= n ? 0 : fzI + 1); });
    }
    if (v === 's') {                                           /* l'échelle vraie : la règle des années à proportion du temps, qui se resserre ou s'élargit jusqu'à la date choisie */
      nav.textContent = ''; nav.className = 'fz-rl';
      var ys = items.map(function (x) { return FZY[t.fzd.indexOf(x)]; }), sep = (labels[0].match(/\d(\D)\d{3}$/) || [])[1] || '', inf = el('div', 'fz-ri'), il = el('span', '', ' '), ib = el('button', '', t.sca[2]);
      var sepT = sep === '\u202f' ? '\u00a0' : sep, fy = function (val) { var a = String(Math.abs(Math.round(val))); if (a.length > 4 && sepT) a = a.replace(/\B(?=(\d{3})+$)/g, sepT); return (val < 0 ? '−' : '') + a; };
      nav.appendChild(el('i', 'fz-rll'));
      var tk = []; for (var k2 = 0; k2 < 28; k2++) { var ti = el('i', 'fz-rt'), ts = el('span', '', ' '); ti.appendChild(ts); nav.appendChild(ti); tk.push([ti, ts.firstChild]); }
      var mk = items.map(function (x, i) { var b = el('button', 'fz-rm'); b.type = 'button'; b.dataset.i = i; b.appendChild(el('span', '', x[0].replace(/\u202f/g, '\u00a0'))); nav.appendChild(b); return b; });
      ib.type = 'button'; inf.appendChild(il); inf.appendChild(ib); f.appendChild(inf);
      var full = { c: (ys[0] + ys[n - 1]) / 2 - (ys[n - 1] - ys[0]) * .03, s: (ys[n - 1] - ys[0]) * 1.22 }, cw = { c: full.c, s: full.s }, fr0 = null, to = null, t0 = 0, rf = 0;
      var win = function (i) { if (!i) return full; var p = i > 0 ? ys[i] - ys[i - 1] : 1e9, nx = i < n - 1 ? ys[i + 1] - ys[i] : 1e9, sp = Math.max(26, 5.2 * Math.min(p, nx)); return { c: ys[i] + (i === 0 ? sp * .3 : i === n - 1 ? -sp * .3 : 0), s: sp }; };
      var render = function () {
        var W = nav.clientWidth || 1, a = cw.c - cw.s / 2, raw = cw.s / (W < 520 ? 4.5 : 9), pw = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), m = raw / pw, step = Math.max(1, (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * pw), v0 = Math.ceil(a / step) * step;
        tk.forEach(function (q, j) { var val = v0 + j * step, x = (val - a) / cw.s; if (x > 1.01) { q[0].style.opacity = '0'; return; } q[0].style.opacity = ''; q[0].style.left = (x * 100).toFixed(3) + '%'; var lb = fy(val); if (q[1].nodeValue !== lb) q[1].nodeValue = lb; });
        var kept = [], order = mk.map(function (b, i) { return i; }).sort(function (p, q) { return Math.abs(p - fzI) - Math.abs(q - fzI); });
        order.forEach(function (i) {
          var x = (ys[i] - a) / cw.s, b = mk[i], px = x * W, hw = (i === 0 ? 40 : 24), out = x < -.02 || x > 1.02; b.style.left = (x * 100).toFixed(3) + '%'; b.style.visibility = out ? 'hidden' : '';
          var clash = out || kept.some(function (kx) { return Math.abs(kx[0] - px) < kx[1] + hw; }); b.classList.toggle('hl', clash); if (!clash) kept.push([px, hw]);
        });
        var sg = cw.s, r2 = Math.pow(10, Math.max(0, Math.floor(Math.log(sg) / Math.LN10) - 1)), lbl = t.sca[0] + fy(Math.round(sg / r2) * r2) + t.sca[1]; if (il.firstChild.nodeValue !== lbl) il.firstChild.nodeValue = lbl;
      };
      var step2 = function (now) {
        rf = 0; if (!nav.isConnected) return; if (!t0) t0 = now; var p = Math.min(1, (now - t0) / 1500), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        var sN = fr0.s * Math.pow(to.s / fr0.s, e); cw.s = sN; cw.c = Math.abs(fr0.s - to.s) < 1e-6 ? fr0.c + (to.c - fr0.c) * e : to.c + (fr0.c - to.c) * (sN - to.s) / (fr0.s - to.s);
        render(); if (p < 1) rf = requestAnimationFrame(step2);
      };
      var aim = function (w) { fr0 = { c: cw.c, s: cw.s }; to = w; t0 = 0; if (RM) { cw = { c: w.c, s: w.s }; render(); } else if (!rf) rf = requestAnimationFrame(step2); };
      var started = false; pk = function (i) { base(i); if (started) aim(win(fzI)); else render(); };
      ib.addEventListener('click', function () { aim(full); });
      var dgS = null;
      nav.addEventListener('pointerdown', function (ev) { dgS = { x: ev.clientX, c: cw.c, mv: false }; });
      nav.addEventListener('pointermove', function (ev) {
        if (!dgS) return; var dx = ev.clientX - dgS.x; if (!dgS.mv && Math.abs(dx) < 5) return; if (!dgS.mv) { dgS.mv = true; nav.classList.add('drag'); try { nav.setPointerCapture(ev.pointerId); } catch (x) {} if (rf) { cancelAnimationFrame(rf); rf = 0; } }
        cw.c = dgS.c - dx / nav.getBoundingClientRect().width * cw.s; var best = 0; ys.forEach(function (y, i) { if (Math.abs(y - cw.c) < Math.abs(ys[best] - cw.c)) best = i; }); if (best !== fzI) base(best); render();
      });
      var upS = function () { if (!dgS) return; var m2 = dgS.mv; dgS = null; nav.classList.remove('drag'); if (m2) { fzTouch = true; aim(win(fzI)); } };
      nav.addEventListener('pointerup', upS); nav.addEventListener('pointercancel', upS);
      nav.addEventListener('click', function (ev) { var b = ev.target.closest('.fz-rm'); if (b) { fzTouch = true; pk(+b.dataset.i); } });
      post2 = function () { render(); seen(nav, function () { started = true; setTimeout(function () { aim(win(fzI)); }, 500); }, .6); LAY.push(function () { if (!nav.isConnected) return false; render(); return true; }); };
    }
    if (post2) return function () { pk(fzI); post2(); };
    if (FZX[2]) {                                              /* l'année roule comme un compteur d'une date à l'autre */
      od = odoBuild(labels); var hold = el('div', 'fz-go'); hold.appendChild(od); wrap.insertBefore(hold, txt); wrap.classList.add('wo');
      pk = function (i) { base(i); odoSet(od, labels[fzI], false); };
      LAY.push(function () { if (!od.isConnected) return false; odoSet(od, labels[fzI], true); return true; });
    }
    if (FZX[1]) {                                              /* la ligne des années se parcourt en glissant, l'image aussi */
      var near = function (ev) { var best = 0, bd = 1e9; [].forEach.call(nav.children, function (b, i) { var r = b.getBoundingClientRect(), dd = Math.abs(ev.clientX - (r.left + r.width / 2)); if (dd < bd) { bd = dd; best = i; } }); return best; }, dn = false, sx = null;
      nav.classList.add('dr');
      nav.addEventListener('pointerdown', function (ev) { dn = true; stop(); fzTouch = true; try { nav.setPointerCapture(ev.pointerId); } catch (x) {} pk(near(ev)); });
      nav.addEventListener('pointermove', function (ev) { if (dn) { var i = near(ev); if (i !== fzI) pk(i); } });
      nav.addEventListener('pointerup', function () { dn = false; }); nav.addEventListener('pointercancel', function () { dn = false; });
      pics.addEventListener('pointerdown', function (ev) { sx = ev.clientX; }); pics.addEventListener('pointerup', function (ev) { if (sx != null && Math.abs(ev.clientX - sx) > 36) { stop(); fzTouch = true; pk(Math.max(0, Math.min(n - 1, fzI + (ev.clientX < sx ? 1 : -1)))); } sx = null; });
    }
    if (FZX[4] && !RM) {                                       /* l'image respire et suit le pointeur */
      pics.classList.add('lv');
      wrap.addEventListener('pointermove', function (ev) { var r = pics.getBoundingClientRect(); pics.style.setProperty('--px', ((ev.clientX - r.left) / r.width - .5).toFixed(3)); pics.style.setProperty('--py', ((ev.clientY - r.top) / r.height - .5).toFixed(3)); });
      wrap.addEventListener('pointerleave', function () { pics.style.setProperty('--px', 0); pics.style.setProperty('--py', 0); });
    }
    if (FZX[3] && !RM) {                                       /* la frise avance seule, une barre rouge marque le temps */
      var pb = el('i', 'fz-pb'); pics.appendChild(pb); f.classList.add('au'); live(f);
      var kick = function () { pb.style.animation = 'none'; pb.getBoundingClientRect(); pb.style.animation = ''; }, pk0 = pk;
      pk = function (i) { pk0(i); kick(); if (au) au.reset(); };
      var au = every(f, 4600, function () { pk(fzI + 1 >= n ? 0 : fzI + 1); }); stop = function () { au.off = true; f.classList.remove('au'); };
    }
    return function () { pk(fzI); };
  }
  /* la traversée : les dates viennent du fond et passent, on avance dans le temps */
  function friseL(f, ct, d, items, t) {
    var n = items.length, st = el('div', 'fz-tn'), pos = 0, tg = 0, raf = 0, stop = function () {};
    if (!fzTouch) fzI = 0; pos = tg = fzI;
    var els = items.map(function (x, i) { var c = fzCard(x, i, n, d.by[x[2]], t, true); c.dataset.i = i; st.appendChild(c); return c; });
    f.appendChild(st);
    var draw = function () {
      var W = st.clientWidth;
      els.forEach(function (c, i) {
        var dd = i - pos, s, op, x;
        if (dd < 0) { s = 1 - dd * 2.4; op = Math.max(0, 1 + dd * 1.6); x = 0; } else { s = 1 / (1 + dd * 1.15); op = dd < .5 ? 1 : Math.max(0, .62 - dd * .1); x = (i % 2 ? 1 : -1) * W * .36 * (1 - s) * (dd < 1 ? dd : 1); }
        c.style.transform = 'translate(-50%,-50%) translate(' + x.toFixed(1) + 'px,' + (-(1 - s) * 96).toFixed(1) + 'px) scale(' + s.toFixed(3) + ')'; c.style.opacity = op.toFixed(2); c.style.zIndex = String(100 - Math.round(Math.abs(dd) * 4)); c.classList.toggle('on', Math.abs(dd) < .5); c.style.pointerEvents = op > .1 ? '' : 'none';
      });
    };
    var fr = function () { raf = 0; if (!st.isConnected) return; pos += (tg - pos) * .075; if (Math.abs(tg - pos) < .002) pos = tg; draw(); if (pos !== tg) raf = requestAnimationFrame(fr); };
    var go = function (i) { fzI = tg = Math.max(0, Math.min(n - 1, i)); if (RM) { pos = tg; draw(); } else if (!raf) raf = requestAnimationFrame(fr); };
    st.addEventListener('click', function (ev) { var c = ev.target.closest('.fz-q'); if (c && !c.classList.contains('on')) { ev.preventDefault(); ev.stopPropagation(); stop(); fzTouch = true; go(+c.dataset.i); } }, true);
    st.addEventListener('wheel', function (ev) { if (Math.abs(ev.deltaX) > Math.abs(ev.deltaY) && Math.abs(ev.deltaX) > 12) { ev.preventDefault(); stop(); go(fzI + (ev.deltaX > 0 ? 1 : -1)); } }, { passive: false });
    var sx = null; st.addEventListener('pointerdown', function (ev) { sx = ev.clientX; }); st.addEventListener('pointerup', function (ev) { if (sx != null && Math.abs(ev.clientX - sx) > 40) { stop(); fzTouch = true; go(fzI + (ev.clientX < sx ? 1 : -1)); } sx = null; });
    arrows(f, function (dir) { stop(); fzTouch = true; go(fzI + dir); });
    var au = every(f, 3600, function () { go(fzI + 1 >= n ? 0 : fzI + 1); }); stop = function () { au.off = true; }; live(f);
    return function () { draw(); LAY.push(function () { if (!st.isConnected) return false; draw(); return true; }); };
  }
  /* le globe : les terres en points sur une sphère qui tourne, se saisit et se rend au lieu choisi */
  function globe(box, m, keys, ct) {
    m.textContent = ''; var S = 0, can = null, g2 = null, lam = -ATC[atK][1] * Math.PI / 180, phi = .32, tl = lam, drag = null, idle = true, hit = [];
    var size = function () { S = Math.min(m.clientWidth, 520); can = cv(S, S, zoomOf(ct)); g2 = can.getContext('2d'); m.textContent = ''; m.appendChild(can); };
    LAY.push(function () { if (!box.isConnected) return false; size(); return true; });
    var aim = function () { var c = ATC[atK]; tl = -c[1] * Math.PI / 180; var d2 = tl - lam; lam += Math.round(d2 / (2 * Math.PI)) * 2 * Math.PI; };
    box._aim = function () { idle = false; aim(); };
    var pr = function (lo, la) { var a = lo + lam, cl = Math.cos(la), x = cl * Math.sin(a), zc = cl * Math.cos(a), y = Math.sin(la); return [x, y * Math.cos(phi) - zc * Math.sin(phi), y * Math.sin(phi) + zc * Math.cos(phi)]; };
    m.addEventListener('pointerdown', function (ev) { drag = { x: ev.clientX, y: ev.clientY, l: lam, p: phi, mv: 0 }; idle = false; if (box._au) box._au.off = true; try { m.setPointerCapture(ev.pointerId); } catch (x) {} });
    m.addEventListener('pointermove', function (ev) { if (!drag) return; var k = 2.2 / (S * zoomOf(ct)); drag.mv += Math.abs(ev.movementX) + Math.abs(ev.movementY); lam = tl = drag.l + (ev.clientX - drag.x) * k; phi = Math.max(-.9, Math.min(.9, drag.p + (ev.clientY - drag.y) * k)); });
    m.addEventListener('pointerup', function (ev) {
      if (drag && drag.mv < 6) { var b = can.getBoundingClientRect(), x = (ev.clientX - b.left) / b.width * can.width, y = (ev.clientY - b.top) / b.height * can.height, best = null; hit.forEach(function (h) { var dd = Math.hypot(h[1] - x, h[2] - y); if (dd < 22 * can._r && (!best || dd < best[1])) best = [h[0], dd]; }); if (best) { atShow(box, best[0]); aim(); } }
      drag = null;
    });
    loop(box, function () {
      if (!S || !can) { if (m.clientWidth) size(); else return; }
      if (idle && !RM) { lam += .0022; tl = lam; } else if (!drag) lam += (tl - lam) * .06;
      var W = can.width, R = W * .46, c = W / 2, r = can._r, ink = '38,34,30'; g2.clearRect(0, 0, W, W);
      var gr = g2.createRadialGradient(c - R * .35, c - R * .4, R * .1, c, c, R); gr.addColorStop(0, 'rgba(255,252,245,.9)'); gr.addColorStop(1, 'rgba(' + ink + ',.07)'); g2.fillStyle = gr; g2.beginPath(); g2.arc(c, c, R, 0, 7); g2.fill();
      g2.strokeStyle = 'rgba(' + ink + ',.5)'; g2.lineWidth = r; g2.stroke();
      g2.fillStyle = 'rgba(' + ink + ',.62)';
      GLB.forEach(function (p) { var q = pr(p[0], p[1]); if (q[2] > 0) { var s2 = (1 + 1.5 * q[2]) * r; g2.fillRect(c + R * q[0] - s2 / 2, c - R * q[1] - s2 / 2, s2, s2); } });
      hit = [];
      keys.forEach(function (k) { var a = ATC[k], q = pr(a[1] * Math.PI / 180, a[0] * Math.PI / 180); if (q[2] <= .05) return; var x = c + R * q[0], y = c - R * q[1], on2 = k === atK, s2 = (on2 ? 8 : 4.6) * r; hit.push([k, x, y]);
        g2.save(); g2.translate(x, y); g2.rotate(Math.PI / 4); g2.fillStyle = '#A12C1C'; g2.fillRect(-s2 / 2, -s2 / 2, s2, s2); if (on2) { g2.strokeStyle = 'rgba(' + ink + ',.9)'; g2.lineWidth = r; g2.strokeRect(-s2 / 2 - 3 * r, -s2 / 2 - 3 * r, s2 + 6 * r, s2 + 6 * r); } g2.restore(); });
    });
    live(box); box._au = every(box, 5200, function () { atShow(box, keys[(keys.indexOf(atK) + 1) % keys.length]); box._aim(); });
  }
  /* le kaléidoscope : l'œuvre de l'essai démultipliée en miroirs qui tournent, la phrase au centre */
  function phL(ct, rs, d, list) {
    if (!list.length) return; var t = tx(), box = el('div', 'ph'), inn = el('div', 'ph-in'), bd = el('div', 'ph-b'), a = el('a', 'ph-a'), top = el('div', 'ph-top'), can = document.createElement('canvas'), img = null, mxk = 0;
    box.dataset.v = 'l'; box.dataset.wide = '1'; if (!phTouch) phK = 'trust'; if (list.indexOf(phK) < 0) phK = list[0];
    var set = function (slug) { phShow(box, slug); var im = pic(slug); im.onload = function () { img = im; }; if (im.complete && im.naturalWidth) img = im; bd.classList.remove('sw'); bd.getBoundingClientRect(); bd.classList.add('sw'); };
    arrows(box, function (dir) { phTouch = true; set(list[(list.indexOf(phK) + dir + list.length) % list.length]); });
    top.appendChild(el('span', 'ph-k0', t.ph)); top.appendChild(box.querySelector('.gl-n'));
    bd.appendChild(el('blockquote', 'ph-q')); a.href = '#'; a.appendChild(el('span', 'ph-k')); a.appendChild(el('span', 'ph-t')); a.appendChild(el('span', 'ph-l', t.vwr + ' →')); bd.appendChild(a);
    box.appendChild(can); inn.appendChild(top); inn.appendChild(bd); box.appendChild(inn); rs[0].parentNode.insertBefore(box, rs[0]); wide(box, ct); set(phK);
    box.addEventListener('pointermove', function (ev) { mxk = ev.clientX / window.innerWidth - .5; });
    var g2 = can.getContext('2d'), N = 14;
    loop(box, function (tm) {
      var b = box.getBoundingClientRect(), W = Math.round(b.width * .6), H = Math.round(b.height * .6); if (can.width !== W || can.height !== H) { can.width = W; can.height = H; }
      if (!img) return; var R = Math.hypot(W, H) / 2 + 4, an = Math.PI / N, tt = RM ? 0 : tm / 1000, sc = R * 1.5 / img.naturalHeight;
      for (var i = 0; i < 2 * N; i++) {
        g2.save(); g2.translate(W / 2, H / 2); g2.rotate(i * an + tt * .02); if (i % 2) g2.scale(1, -1);
        g2.beginPath(); g2.moveTo(0, 0); g2.lineTo(R, -.5); g2.lineTo(R * Math.cos(an), R * Math.sin(an) + .8); g2.closePath(); g2.clip();
        g2.rotate(tt * .05 + mxk * .9); g2.scale(sc, sc); g2.drawImage(img, -img.naturalWidth * (.42 + .1 * Math.sin(tt * .11)), -img.naturalHeight * (.5 + .12 * Math.cos(tt * .083)));
        g2.restore();
      }
    });
  }
  /* bande horizontale : flèches, clavier, accroche carte par carte */
  function strip(box, label) {
    var t = tx(), n = el('div', 'gl-n'), pb = el('button', '', '←'), nb = el('button', '', '→'), s = el('div', 'gl-s');
    pb.type = nb.type = 'button'; pb.setAttribute('aria-label', t.prev); nb.setAttribute('aria-label', t.nxt); n.appendChild(pb); n.appendChild(nb); box.appendChild(n);
    s.tabIndex = 0; s.setAttribute('role', 'group'); s.setAttribute('aria-label', label); box.appendChild(s);
    function step(dir) { var c = s.firstElementChild, w = (c ? c.offsetWidth : 240) + (parseFloat(getComputedStyle(s).columnGap) || 22), per = Math.max(1, Math.floor(s.clientWidth / w)); s.scrollTo({ left: s.scrollLeft + dir * per * w, behavior: 'smooth' }); }
    function edge() { pb.disabled = s.scrollLeft < 4; nb.disabled = s.scrollLeft > s.scrollWidth - s.clientWidth - 4; }
    pb.addEventListener('click', function () { step(-1); }); nb.addEventListener('click', function () { step(1); });
    s.addEventListener('keydown', function (ev) { if (ev.key === 'ArrowRight') { ev.preventDefault(); step(1); } else if (ev.key === 'ArrowLeft') { ev.preventDefault(); step(-1); } });
    s.addEventListener('scroll', edge, { passive: true }); setTimeout(edge, 80);
    return s;
  }
  function gallery() {
    var ct = host.querySelector('.pv-ct'), d = DATA[L()]; if (!ct || !d || ct.querySelector('.gl')) return;
    var rs = ct.querySelectorAll('.pv-rs'); if (!rs.length || ct.querySelector('.pv-ar')) return;
    var t = tx(), g = el('div', 'gl'), hd = el('div', 'pv-sec pv-cap'); hd.appendChild(el('span', 'pv-sl', t.gal)); g.appendChild(hd);
    var s = strip(g, t.gal);
    d.order.forEach(function (slug) {
      if (!IM[slug]) return; var e = d.by[slug], a = el('a', 'gl-c'); a.dataset.slug = slug; a.href = '#';
      var w = el('span', 'gl-i'); w.appendChild(pic(slug)); a.appendChild(w);
      a.appendChild(el('span', 'gl-k', rubric(e.rubric))); a.appendChild(el('span', 'gl-e', ty(e.title))); a.appendChild(cartelNode(slug, 'gl-w')); s.appendChild(a);
    });
    var after = rs[Math.min(3, rs.length - 1)]; after.parentNode.insertBefore(g, after.nextSibling);
  }
  /* 38 : la frise, les dates qui jalonnent les essais ; quatre dessins : bandeau (a), chronologie (b), règle (c), deux registres (d) */
  var fzI = 0;
  function fzShow(box, i) {
    var n = box.querySelectorAll('.fz-x').length; if (!n) return; fzI = (i + n) % n;
    [].forEach.call(box.querySelectorAll('.fz-k'), function (b, k) { b.setAttribute('aria-pressed', k === fzI ? 'true' : 'false'); });
    [].forEach.call(box.querySelectorAll('.fz-x'), function (e, k) { e.classList.toggle('on', k === fzI); });
  }
  function frise() {
    var ct = host.querySelector('.pv-ct'), d = DATA[L()]; if (!ct || !d || ct.querySelector('.pv-ar')) return;
    var oldF = ct.querySelector('.fz'); if (oldF && (oldF.dataset.x || '') !== fzxList().join(' ')) oldF.remove();
    if (stale(ct, '.fz', 'fz')) return;
    var rs = ct.querySelectorAll('.pv-rs'); if (!rs.length) return;
    var t = tx(), v = VAR.fz, f = el('div', 'fz'), hd = el('div', 'pv-sec pv-cap'); f.dataset.v = v; f.dataset.x = fzxList().join(' '); hd.appendChild(el('span', 'pv-sl', t.fz)); f.appendChild(hd);
    var items = t.fzd.filter(function (x) { return d.by[x[2]]; }), post = null;
    if ('tuvw'.indexOf(v) >= 0) post = friseT(f, d, items, t, v);
    else if ('mnopqrs'.indexOf(v) >= 0) post = friseM(f, d, items, t, v);
    else if (v === 'l') post = friseL(f, ct, d, items, t);
    else if ('efg'.indexOf(v) >= 0) post = friseNew(f, ct, d, v, items, t);
    else if (v === 'c') {                                           /* la règle : toutes les années sur une ligne, une date détaillée dessous */
      arrows(f, function (dir) { fzShow(f, fzI + dir); });
      var r = el('div', 'fz-r'), dd = el('div', 'fz-d');
      items.forEach(function (x, i) {
        var e = d.by[x[2]], k = el('button', 'fz-k'), en = el('div', 'fz-x'), lk = el('a', 'fz-a');
        k.type = 'button'; k.dataset.i = i; k.appendChild(el('span', 'fz-ky', x[0].replace(/\u202f/g, '\u00a0'))); r.appendChild(k);
        en.dataset.rb = e.rubric; en.appendChild(el('div', 'fz-y', x[0])); en.appendChild(put(el('p', 'fz-t'), ty(x[1])));
        lk.href = '#'; lk.dataset.slug = x[2]; lk.appendChild(el('span', 'fz-ak', rubric(e.rubric))); lk.appendChild(el('span', 'fz-at', ty(e.title))); lk.appendChild(el('span', 'fz-al', t.vwr + ' →'));
        en.appendChild(lk); dd.appendChild(en);
      });
      var pick = function (ev) { var k = ev.target.closest && ev.target.closest('.fz-k'); if (k) fzShow(f, +k.dataset.i); };
      r.addEventListener('click', pick); r.addEventListener('mouseover', pick);
      f.appendChild(r); f.appendChild(dd); fzShow(f, fzI);
    } else {
      var sA = 'aijk'.indexOf(v) >= 0, s = sA ? strip(f, t.fz) : f.appendChild(el('div', 'fz-s'));
      items.forEach(function (x, i) {
        var a = el('a', 'fz-c'); a.dataset.slug = x[2]; a.href = '#'; a.style.setProperty('--gc', (i + 1) + ' / span 2');
        var bd = el('span', 'fz-b'); bd.appendChild(put(el('span', 'fz-t'), ty(x[1]))); bd.appendChild(el('span', 'fz-e', ty(d.by[x[2]].title)));
        a.title = ty(d.by[x[2]].title); a.appendChild(el('span', 'fz-y', x[0])); a.appendChild(el('span', 'fz-l')); a.appendChild(bd); s.appendChild(a);
      });
      if (v === 'k' && !RM) { live(f); var auK = every(f, 3800, function () { var nb = f.querySelector('.gl-n button:last-child'); if (nb.disabled) s.scrollTo({ left: 0, behavior: 'smooth' }); else nb.click(); }); f.addEventListener('pointerdown', function () { auK.off = true; }); }
      if (!sA) {                                               /* sur téléphone la liste s'ouvre à la demande */
        var mb = el('button', 'fz-more', t.more[0]); mb.type = 'button'; mb.setAttribute('aria-expanded', 'false');
        mb.addEventListener('click', function () { var o = f.classList.toggle('all'); mb.textContent = t.more[o ? 1 : 0]; mb.setAttribute('aria-expanded', o ? 'true' : 'false'); });
        f.appendChild(mb);
      }
    }
    var after = rs[Math.min(1, rs.length - 1)]; after.parentNode.insertBefore(f, after.nextSibling);
    if (post) post();
  }
  /* ----- frise, série du 12 décembre au soir : compteur (e), lames (f), collier (g) ----- */
  var fzTouch = false, FZY = [-142000, 1530, 1772, 1887, 1919, 1924, 1928, 1933, 1947, 1968, 1983, 2003, 2025];   /* les années en nombres, dans l'ordre de fzd */
  /* la date choisie : sa fiche, son repère */
  function fzPick(f, i) {
    var xs = f.querySelectorAll('.fz-q'), n = xs.length; if (!n) return 0; fzI = Math.max(0, Math.min(n - 1, i));
    [].forEach.call(xs, function (e, k) { e.classList.toggle('on', k === fzI); });
    [].forEach.call(f.querySelectorAll('.fz-k2,.fz-b2'), function (b) { var o = +b.dataset.i === fzI; b.classList.toggle('on', o); if (b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    return fzI;
  }
  /* fiche d'une date : rang, année (au besoin), texte, lien vers l'essai */
  /* la frise compacte : l'année taillée dans l'œuvre (t, v) ou l'œuvre sous une loupe fixe (u), au-dessus d'une règle à l'échelle vraie qui se trace, plonge et se laisse glisser */
  function friseT(f, d, items, t, v) {
    var n = items.length, U = v === 'u', BD = v === 'v';
    var lab = items.map(function (x) { return x[0].replace(/ /g, ' '); }), ys = items.map(function (x) { return FZY[t.fzd.indexOf(x)]; }), qi = function (i) { return FZIM[t.fzd.indexOf(items[i])] || FZIM[0]; };
    if (!fzTouch) fzI = 6; f.dataset.t = v;
    var top = el('div', 'ft-top' + (U ? ' ft-u' : '')), cap = el('div', 'ft-c'), cn = el('span', 'ft-n'), cx = el('p', 'ft-x'), yr, stg, bim, la, lb, cur = 0;
    cap.appendChild(cn); cap.appendChild(cx);
    if (U) {
      yr = el('div', 'ft-uy', ' '); stg = el('div', 'ft-ul'); la = new Image(); lb = new Image(); la.alt = lb.alt = ''; stg.appendChild(la); stg.appendChild(lb); stg.appendChild(el('i', 'ft-gl'));
      top.appendChild(yr); top.appendChild(stg); top.appendChild(cap);
      stg.addEventListener('pointermove', function (ev) { if (ev.pointerType === 'touch') return; var r = stg.getBoundingClientRect(); stg.style.setProperty('--lx', (-((ev.clientX - r.left) / r.width - .5) * 46).toFixed(1) + '%'); stg.style.setProperty('--ly', (-((ev.clientY - r.top) / r.height - .5) * 46).toFixed(1) + '%'); stg.classList.add('zm'); });
      stg.addEventListener('pointerleave', function () { stg.classList.remove('zm'); });
    } else {
      stg = el('div', 'ft-st'); var bgl = el('span', 'ft-sb'); bim = new Image(); bim.alt = ''; bgl.appendChild(bim); yr = el('div', 'ft-y', ' '); stg.appendChild(bgl); stg.appendChild(yr); cap.appendChild(el('span', 'ft-h', t.fw));
      top.appendChild(stg); top.appendChild(cap);
      stg.addEventListener('click', function () { stg.classList.toggle('op'); });
    }
    f.appendChild(top);
    var fit = function () { if (U) return; if (!odC) odC = document.createElement('canvas').getContext('2d'); odC.font = '700 100px "Libre Caslon Text","EB Garamond","Noto Serif SC",serif'; var w = odC.measureText(items[fzI][0]).width || 200, W = stg.clientWidth; if (W) yr.style.fontSize = Math.min(stg.clientHeight * 1.3, W * .985 / (w * .972) * 100).toFixed(1) + 'px'; };
    var show = function () {
      var x = items[fzI], q = qi(fzI); cn.textContent = nn2(fzI + 1) + ' / ' + nn2(n); put(cx, ty(x[1])); yr.firstChild.nodeValue = lab[fzI];
      if (U) { yr.classList.toggle('lg', Array.from(x[0]).length > 5); var nx = cur ? la : lb, old = cur ? lb : la; cur = 1 - cur; nx.src = q[0]; nx.style.objectPosition = q[1]; nx.classList.add('on'); old.classList.remove('on'); }
      else { yr.style.backgroundImage = 'url(' + q[0] + ')'; yr.style.backgroundPosition = q[1]; bim.src = q[0]; bim.style.objectPosition = q[1]; stg.classList.remove('op'); fit(); }
    };
    /* la règle */
    var rw = el('div', 'ft-rw'), nav = el('div', 'ft-r pre' + (BD ? ' bd' : '')), minor = el('i', 'ft-mn'), ret = el('i', 'ft-ret'), rs = el('span', '', ' '), med = el('div', 'ft-md'), mim = new Image(), inf = el('div', 'fz-ri'), il = el('span', '', ' '), ib = el('button', '', t.sca[2]);
    var sep = (items[0][0].match(/\d(\D)\d{3}$/) || [])[1] || '', sepT = sep === ' ' ? ' ' : sep, fy = function (val) { var a = String(Math.abs(Math.round(val))); if (a.length > 4 && sepT) a = a.replace(/\B(?=(\d{3})+$)/g, sepT); return (val < 0 ? '−' : '') + a; };
    mim.alt = ''; med.appendChild(mim); med.appendChild(el('i', 'ft-gl')); ret.appendChild(rs); nav.appendChild(el('i', 'ft-l')); nav.appendChild(minor);
    var tk = []; for (var k2 = 0; k2 < 28; k2++) { var ti = el('i', 'ft-t'), ts = el('span', '', ' '); ti.appendChild(ts); nav.appendChild(ti); tk.push([ti, ts.firstChild]); }
    var mk = items.map(function (x, i) { var b = el('button', 'ft-m'), g = el('i'); b.type = 'button'; b.dataset.i = i; if (BD) { var q = qi(i); g.style.backgroundImage = 'url(' + q[0] + ')'; g.style.backgroundPosition = q[1]; } b.appendChild(g); b.appendChild(el('span', '', lab[i])); nav.appendChild(b); return b; });
    nav.appendChild(ret); rw.appendChild(nav); rw.appendChild(med); if (U) rw.appendChild(el('i', 'ft-stem')); f.appendChild(rw); ib.type = 'button'; inf.appendChild(il); inf.appendChild(ib); f.appendChild(inf);
    var full = { c: (ys[0] + ys[n - 1]) / 2 - (ys[n - 1] - ys[0]) * .03, s: (ys[n - 1] - ys[0]) * 1.22 }, cw = { c: full.c, s: full.s }, fr0 = null, to = null, t0 = 0, rf = 0, dur = 1500;
    var gap = function (i) { return Math.min(i > 0 ? ys[i] - ys[i - 1] : 1e12, i < n - 1 ? ys[i + 1] - ys[i] : 1e12); };
    var win = function (i) { if (!i) return U ? { c: ys[0], s: (ys[1] - ys[0]) * 2.3 } : full; var sp = Math.max(26, 5.2 * gap(i)); return { c: ys[i] + (!U && i === n - 1 ? -sp * .3 : 0), s: sp }; };
    var render = function () {
      var W = nav.clientWidth || 1, a = cw.c - cw.s / 2, raw = cw.s / (W < 520 ? 4.5 : 9), pw = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), m = raw / pw, step = Math.max(1, (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * pw), v0 = Math.ceil(a / step) * step;
      tk.forEach(function (q, j) { var val = v0 + j * step, x = (val - a) / cw.s; if (x > 1.01) { q[0].style.opacity = '0'; return; } q[0].style.opacity = ''; q[0].style.left = (x * 100).toFixed(3) + '%'; var lb2 = fy(val); if (q[1].nodeValue !== lb2) q[1].nodeValue = lb2; });
      minor.style.backgroundSize = (step / 5 / cw.s * W).toFixed(3) + 'px 100%'; minor.style.backgroundPositionX = ((v0 - a) / cw.s * W).toFixed(2) + 'px';
      var kept = [], order = mk.map(function (b, i) { return i; }).sort(function (p, q) { return Math.abs(p - fzI) - Math.abs(q - fzI); });
      order.forEach(function (i) {
        var x = (ys[i] - a) / cw.s, b = mk[i], px = x * W, hw = (i === 0 ? 40 : BD ? 30 : 24), out = x < -.04 || x > 1.04; b.style.left = (x * 100).toFixed(3) + '%'; b.style.visibility = out ? 'hidden' : '';
        var clash = out || kept.some(function (kx) { return Math.abs(kx[0] - px) < kx[1] + hw; }); b.classList.toggle('hl', clash); if (!clash) kept.push([px, hw]);
      });
      var sg = cw.s, r2 = Math.pow(10, Math.max(0, Math.floor(Math.log(sg) / Math.LN10) - 1)), lbl = t.sca[0] + fy(Math.round(sg / r2) * r2) + t.sca[1]; if (il.firstChild.nodeValue !== lbl) il.firstChild.nodeValue = lbl;
    };
    var step2 = function (now) {
      rf = 0; if (!nav.isConnected) return; if (!t0) t0 = now; var p = Math.min(1, (now - t0) / dur), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      var sN = fr0.s * Math.pow(to.s / fr0.s, e); cw.s = sN; cw.c = Math.abs(fr0.s - to.s) < 1e-6 ? fr0.c + (to.c - fr0.c) * e : to.c + (fr0.c - to.c) * (sN - to.s) / (fr0.s - to.s);
      render(); if (p < 1) rf = requestAnimationFrame(step2);
    };
    var aim = function (w, ms) { fr0 = { c: cw.c, s: cw.s }; to = w; t0 = 0; dur = ms || 1500; if (RM) { cw = { c: w.c, s: w.s }; render(); } else if (!rf) rf = requestAnimationFrame(step2); };
    var first = true, sT = 0, started = false, hv = -1;
    var sel = function (i) {
      fzI = (i + n) % n; mk.forEach(function (b, k) { var o = k === fzI; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o ? 'true' : 'false'); }); med.classList.remove('on');
      if (first || RM) { first = false; show(); } else { top.classList.add('sw'); clearTimeout(sT); sT = setTimeout(function () { show(); top.classList.remove('sw'); }, 260); }
    };
    var pk = function (i) { sel(i); if (started) aim(win(fzI)); else render(); };
    ib.addEventListener('click', function () { aim(full, 1900); });
    var dgS = null, moved = false;
    var unhov = function () { nav.classList.remove('hov'); med.classList.remove('on'); if (hv >= 0) mk[hv].classList.remove('hv'); hv = -1; };
    nav.addEventListener('pointerdown', function (ev) { dgS = { x: ev.clientX, c: cw.c, mv: false }; moved = false; });
    nav.addEventListener('pointermove', function (ev) {
      var r = nav.getBoundingClientRect(), W = nav.offsetWidth || 1, z = r.width / W || 1;
      if (dgS) {
        var dx = ev.clientX - dgS.x; if (!dgS.mv && Math.abs(dx) < 5) return; if (!dgS.mv) { dgS.mv = moved = true; unhov(); nav.classList.add('drag'); try { nav.setPointerCapture(ev.pointerId); } catch (x) {} if (rf) { cancelAnimationFrame(rf); rf = 0; } }
        cw.c = dgS.c - dx / r.width * cw.s; var best = 0; ys.forEach(function (y, i) { if (Math.abs(y - cw.c) < Math.abs(ys[best] - cw.c)) best = i; }); if (best !== fzI) sel(best); render(); return;
      }
      if (ev.pointerType === 'touch' || !started) return;
      var x = (ev.clientX - r.left) / z, a = cw.c - cw.s / 2, near = -1, bd = 26;
      mk.forEach(function (b, i) { if (b.style.visibility === 'hidden') return; var dd = Math.abs((ys[i] - a) / cw.s * W - x); if (dd < bd) { bd = dd; near = i; } });
      var sx = near >= 0 ? (ys[near] - a) / cw.s * W : x, q10 = Math.pow(10, Math.max(0, Math.floor(Math.log(cw.s) / Math.LN10) - 2)), lbT = fy(Math.round((a + x / W * cw.s) / q10) * q10);
      nav.classList.add('hov'); ret.style.transform = 'translateX(' + sx.toFixed(1) + 'px)'; ret.classList.toggle('sn', near >= 0); if (rs.firstChild.nodeValue !== lbT) rs.firstChild.nodeValue = lbT;
      if (near !== hv) {
        if (hv >= 0) mk[hv].classList.remove('hv'); hv = near; if (hv >= 0) mk[hv].classList.add('hv');
        if (hv >= 0 && hv !== fzI && !BD) { var q = qi(hv); mim.src = q[0]; mim.style.objectPosition = q[1]; med.style.left = Math.max(66, Math.min(W - 66, sx)).toFixed(1) + 'px'; med.classList.add('on'); } else med.classList.remove('on');
      }
    });
    nav.addEventListener('pointerleave', function () { if (!dgS) unhov(); });
    var upS = function () { if (!dgS) return; var m2 = dgS.mv; dgS = null; nav.classList.remove('drag'); if (m2) { fzTouch = true; aim(win(fzI), 900); } };
    nav.addEventListener('pointerup', upS); nav.addEventListener('pointercancel', upS);
    nav.addEventListener('click', function (ev) { if (moved) { moved = false; return; } var b = ev.target.closest('.ft-m'), i = b ? +b.dataset.i : hv; if (i >= 0) { fzTouch = true; pk(i); unhov(); } });
    arrows(f, function (dir) { fzTouch = true; pk(fzI + dir); });
    f.addEventListener('pointerdown', function () { fzTouch = true; });
    /* l'entrée : la ligne se trace sur toute l'échelle, les graduations se lèvent une à une, les dates tombent, puis la règle plonge vers la date choisie */
    var intro = function () {
      if (RM) { nav.classList.remove('pre'); started = true; aim(win(fzI)); return; }
      var a = cw.c - cw.s / 2; tk.forEach(function (q) { q[0].style.transitionDelay = (300 + parseFloat(q[0].style.left || 0) * 9).toFixed(0) + 'ms'; });
      mk.forEach(function (b, i) { b.style.transitionDelay = (700 + (ys[i] - a) / cw.s * 900 + (i ? i * 45 : 0)).toFixed(0) + 'ms'; });
      nav.classList.remove('pre');
      setTimeout(function () { tk.forEach(function (q) { q[0].style.transitionDelay = ''; }); mk.forEach(function (b) { b.style.transitionDelay = ''; }); started = true; aim(win(fzI), 2300); }, 2500);
    };
    return function () { pk(fzI); fit(); render(); seen(nav, intro, .8); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fit(); }); LAY.push(function () { if (!nav.isConnected) return false; fit(); render(); return true; }); };
  }

  /* En chiffres, 13 décembre : les nombres taillés dans l'œuvre de leur essai, tous sur une ligne (m), ou un seul à la fois, en très grand (n) */
  function figT(ct, first, d, v) {
    var t = tx(), fg = el('div', 'fg'), hd = el('div', 'pv-sec pv-cap'); fg.dataset.v = v; hd.appendChild(el('span', 'pv-sl', t.figs)); fg.appendChild(hd);
    var cvs = function () { if (!odC) odC = document.createElement('canvas').getContext('2d'); odC.font = '700 100px "Libre Caslon Text","EB Garamond","Noto Serif SC",serif'; return odC; };
    var items = t.fg.filter(function (x) { return d.by[x[3]]; }), im = function (x) { return IM[x[3]] || FZIM[0]; };
    if (v === 'm' || v === 'p') {
      var g = el('div', 'fm-g'), cols = items.map(function (x) {
        var a = el('a', 'fm-c'), st = el('span', 'fm-s'), bg = el('span', 'fm-b'), n = el('span', 'fm-n', x[0].replace(/ /g, ' ')), q = im(x), bi = new Image(); bi.alt = ''; bi.src = q[0]; bi.style.objectPosition = q[1];
        a.href = '#'; a.dataset.slug = x[3]; n.style.backgroundImage = 'url(' + q[0] + ')'; n.style.backgroundPosition = q[1]; bg.appendChild(bi); st.appendChild(bg); st.appendChild(n); a.appendChild(st);
        a.appendChild(el('span', 'fm-u', x[1])); a.appendChild(el('span', 'fm-l', x[2])); a.appendChild(el('span', 'fm-e', ty(d.by[x[3]].title))); g.appendChild(a); return [a, n, x[0]];
      });
      fg.appendChild(g);
      var fit = function () {
        if (!g.isConnected) return false; var W = g.clientWidth, c = cvs(), ws = cols.map(function (q) { return c.measureText(q[2]).width * .975; }), phone = W < 620;
        if (phone) { cols.forEach(function (q, i) { q[1].style.fontSize = Math.min(96, (W - 22) / 2 * .98 / ws[i] * 100).toFixed(1) + 'px'; q[0].style.width = ''; }); return true; }
        var gap = 34, mn = 150, lo = 30, hi = 190; for (var k = 0; k < 18; k++) { var f = (lo + hi) / 2, sum = gap * (cols.length - 1); ws.forEach(function (w) { sum += Math.max(mn, w * f / 100 + 4); }); if (sum > W) hi = f; else lo = f; }
        cols.forEach(function (q, i) { q[1].style.fontSize = lo.toFixed(1) + 'px'; q[0].style.width = Math.max(mn, ws[i] * lo / 100 + 4).toFixed(1) + 'px'; }); return true;
      };
      ct.insertBefore(fg, first.nextSibling); fit(); LAY.push(fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      seen(fg, function () { fg.classList.add('in'); cols.forEach(function (q, i) { setTimeout(function () { countUp(q[1], q[1].firstChild.nodeValue, 1500); }, 150 + i * 160); }); }, .4);
      return;
    }
    /* n : un nombre à la fois, les quatre en onglets dessous, qui se relaient */
    var top = el('a', 'fn-top'), st2 = el('span', 'fn-s'), bg2 = el('span', 'fn-b'), b2 = new Image(), num = el('span', 'fn-n', ' '), cap = el('span', 'fn-c'), un = el('span', 'fn-u'), lb = el('span', 'fn-l'), es = el('span', 'fn-e'), tabs = el('div', 'fn-t'), cur = 0, sT = 0;
    b2.alt = ''; bg2.appendChild(b2); st2.appendChild(bg2); st2.appendChild(num); cap.appendChild(un); cap.appendChild(lb); cap.appendChild(es); top.href = '#'; top.appendChild(st2); top.appendChild(cap); fg.appendChild(top);
    var bt = items.map(function (x, i) { var b = el('button', 'fn-k'); b.type = 'button'; b.dataset.i = i; b.appendChild(el('i')); b.appendChild(el('b', '', x[0].replace(/ /g, ' '))); b.appendChild(el('span', '', x[1])); tabs.appendChild(b); return b; });
    fg.appendChild(tabs);
    var fit2 = function () { if (!fg.isConnected) return false; var w = cvs().measureText(items[cur][0]).width * .975, W = st2.clientWidth; if (W) num.style.fontSize = Math.min(st2.clientHeight * 1.3, W * .985 / w * 100).toFixed(1) + 'px'; return true; };
    var show = function (first1) {
      var x = items[cur], q = im(x); num.firstChild.nodeValue = x[0].replace(/ /g, ' '); num.style.backgroundImage = 'url(' + q[0] + ')'; num.style.backgroundPosition = q[1]; b2.src = q[0]; b2.style.objectPosition = q[1];
      un.textContent = x[1]; lb.textContent = x[2]; es.textContent = ty(d.by[x[3]].title); top.dataset.slug = x[3]; fit2(); if (!first1) countUp(num, num.firstChild.nodeValue, 1100);
    };
    var pk = function (i, first1) { cur = (i + items.length) % items.length; bt.forEach(function (b, k) { b.classList.toggle('on', k === cur); b.setAttribute('aria-pressed', k === cur ? 'true' : 'false'); }); if (first1 || RM) { show(first1); return; } top.classList.add('sw'); clearTimeout(sT); sT = setTimeout(function () { show(); top.classList.remove('sw'); }, 260); };
    tabs.addEventListener('click', function (ev) { var b = ev.target.closest('.fn-k'); if (b) { au.reset(); pk(+b.dataset.i); } });
    ct.insertBefore(fg, first.nextSibling); pk(0, true); LAY.push(fit2); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit2);
    live(fg); var au = every(fg, 5600, function () { pk(cur + 1); });
    seen(fg, function () { countUp(num, num.firstChild.nodeValue, 1500); }, .4);
  }
  /* La phrase, 13 décembre : sous la lumière (m), fenêtre (n), à la loupe (o) */
  function phT(ct, rs, d, list, v) {
    var t = tx(), box = el('div', 'ph'), hd = el('div', 'pv-sec pv-cap'), w = el('div', 'pt-w pt-' + v), q = el('blockquote', 'pt-q'), a = el('a', 'ph-a'), ly = null, o = null, lens = null, lq = null, hov = false;
    box.dataset.v = v; hd.appendChild(el('span', 'pv-sl', t.ph)); box.appendChild(hd);
    list = list.filter(function (s) { return IM[s]; });
    if (v === 'm') { ly = el('span', 'pt-i'); ly.appendChild(new Image()); ly.firstChild.alt = ''; w.appendChild(q); w.appendChild(ly); o = el('div', 'pt-q pt-o'); o.setAttribute('aria-hidden', 'true'); w.appendChild(o); }
    else if (v === 'n') { ly = el('span', 'pt-i'); ly.appendChild(new Image()); ly.firstChild.alt = ''; w.appendChild(ly); w.appendChild(q); w.appendChild(el('span', 'pt-h', t.fw2)); }
    else { w.appendChild(q); lens = el('div', 'pt-l'); lq = el('div', 'pt-q pt-lq'); lq.setAttribute('aria-hidden', 'true'); lens.appendChild(lq); lens.appendChild(el('i', 'ft-gl')); w.appendChild(lens); }
    a.href = '#'; a.appendChild(el('span', 'ph-k')); a.appendChild(el('span', 'ph-t')); box.appendChild(w); box.appendChild(a);
    var show = function (slug) {
      var txt = phOf(slug); if (!txt) return; phK = slug; var e = d.by[slug], im = IM[slug]; txt = txt.replace(/ ([^  ]+)$/, ' $1');
      box.dataset.rb = e.rubric; q.textContent = txt; if (o) o.textContent = txt; if (lq) lq.textContent = txt;
      if (ly) { ly.firstChild.src = im[0]; ly.firstChild.style.objectPosition = im[1]; } if (v === 'n') { q.style.backgroundImage = 'url(' + im[0] + ')'; q.style.backgroundPosition = im[1]; }
      a.dataset.slug = slug; a.querySelector('.ph-k').textContent = rubric(e.rubric); a.querySelector('.ph-t').textContent = ty(e.title);
    };
    var sw = function (slug) { if (RM) { show(slug); return; } w.classList.add('sw'); setTimeout(function () { show(slug); w.classList.remove('sw'); }, 300); };
    arrows(box, function (dir) { phTouch = true; sw(list[(list.indexOf(phK) + dir + list.length) % list.length]); });
    rs[0].parentNode.insertBefore(box, rs[0]); show(list.indexOf(phK) >= 0 ? phK : list[list.length - 1]);
    var at = function (x, y) { w.style.setProperty('--mx', x.toFixed(1) + 'px'); w.style.setProperty('--my', y.toFixed(1) + 'px'); };
    var mv = function (ev) {
      var r = w.getBoundingClientRect(), z = r.width / w.offsetWidth || 1, x = (ev.clientX - r.left) / z, y = (ev.clientY - r.top) / z; hov = true;
      if (v === 'm') at(x, y);
      if (v === 'o') { var R = lens.offsetWidth / 2, M = 1.75; lens.style.transform = 'translate(' + (x - R).toFixed(1) + 'px,' + (y - R).toFixed(1) + 'px)'; lq.style.width = q.offsetWidth + 'px'; lq.style.transform = 'translate(' + (R - (x - q.offsetLeft) * M).toFixed(1) + 'px,' + (R - (y - q.offsetTop) * M).toFixed(1) + 'px) scale(' + M + ')'; w.classList.add('lz'); }
    };
    if (v !== 'n') { w.addEventListener('pointermove', mv); w.addEventListener('pointerdown', mv); w.addEventListener('pointerleave', function () { hov = false; w.classList.remove('lz'); }); }
    else w.addEventListener('click', function () { w.classList.toggle('op'); });
    if (v === 'm') { at(w.offsetWidth * .5, w.offsetHeight * .5); if (!RM) loop(w, function (ms) { if (hov) return; var W = w.offsetWidth, H = w.offsetHeight; at(W * (.5 + .4 * Math.sin(ms / 2900)), H * (.5 + .34 * Math.sin(ms / 1900 + 1))); }); }
  }

  /* La phrase, série d'après ses planches : gaufrage (p), passe-partout (q), herbier (r), affiche (s), sanguine (t), manuscrit (u), éros (v), objet (w), légende (x) */
  function phS(ct, rs, d, list, v) {
    var t = tx(), box = el('div', 'ph'), hd = el('div', 'pv-sec pv-cap'), card = el('div', 'ps pz-' + v), top = el('div', 'ps-t'), tl = el('span'), q = el('blockquote', 'ps-q'), a = el('a', 'ph-a ps-a'), q2 = null, im1 = null, im2 = null, big = null, tp = null;
    box.dataset.v = v; hd.appendChild(el('span', 'pv-sl', t.ph)); box.appendChild(hd); list = list.filter(function (s) { return IM[s]; });
    var svgEl = function (cls, vb, inner) { var s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('class', cls); s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true'); s.innerHTML = inner; return s; };
    var SW = '<path pathLength="1" d="M6 13C80 2 190 2 254 10C200 9 152 14 122 22C113 12 140 7 151 17C157 25 171 25 178 21"/>';
    top.appendChild(tl); top.appendChild(el('span', '', t.ph)); card.appendChild(top);
    if (v === 'r') { im1 = new Image(); im1.alt = ''; im1.src = 'met-archive.jpg'; var g1 = el('span', 'ps-g'); g1.appendChild(im1); card.appendChild(g1); }
    if (v === 'v') { big = el('div', 'ps-big', ' '); card.appendChild(big); im1 = new Image(); im2 = new Image(); im1.alt = im2.alt = ''; }
    if (v === 'w' || v === 'x') { im1 = new Image(); im1.alt = ''; var g2 = el('span', 'ps-g'); g2.appendChild(im1); if (v === 'x') g2.appendChild(el('i', 'ft-gl')); card.appendChild(g2); }
    if (v === 'q') { var win = el('div', 'ps-win'); win.appendChild(q); card.appendChild(win); }
    else if (v === 'x') { var sv = svgEl('ps-ring', '0 0 400 400', '<defs><path id="taoa-ring" d="M200 200m-172 0a172 172 0 1 1 344 0a172 172 0 1 1-344 0"/></defs><text><textPath href="#taoa-ring" lengthAdjust="spacing"> </textPath></text>'); tp = sv.querySelector('textPath'); card.appendChild(sv); q.className = 'ps-q ps-sr'; card.appendChild(q); }
    else card.appendChild(q);
    if (v === 'w' || v === 'u') { q2 = el('div', 'ps-q ps-q2'); q2.setAttribute('aria-hidden', 'true'); card.appendChild(q2); }
    if (v === 'r' || v === 'u') card.appendChild(svgEl('ps-f', '0 0 260 28', SW));
    if (v === 't') card.appendChild(svgEl('ps-f', '0 0 262 60', '<path pathLength="1" d="M8 30C40 4 92 4 112 30C132 56 184 56 204 30C184 4 132 4 112 30C92 56 40 56 8 30M204 30C224 26 240 28 256 32"/>'));
    a.href = '#'; a.appendChild(el('span', 'ph-k')); a.appendChild(el('span', 'ph-t')); card.appendChild(a); if (v === 'r') card.appendChild(el('span', 'ps-ast', '⁂'));
    box.appendChild(card);
    var fill = function (node, txt) {
      var ws = txt.split(' '), lc = -1; ws.forEach(function (w, i) { if (/[,;:]$/.test(w) && i < ws.length - 1) lc = i; }); var from = lc >= 0 && ws.length - lc - 1 <= 9 && ws.length - lc - 1 >= 2 ? lc + 1 : Math.max(0, ws.length - 3);
      node.textContent = ''; ws.forEach(function (w, i) { var s = el('span', i >= from ? 'w e' : 'w', w); if (v === 'v' && i === 1 && im1) node.appendChild(im1); if (v === 'v' && i === Math.floor(ws.length * .45) && im2) node.appendChild(im2); node.appendChild(s); node.appendChild(document.createTextNode(' ')); });
    };
    var fitBig = function () { if (!big || !card.isConnected) return !!card.isConnected; if (!odC) odC = document.createElement('canvas').getContext('2d'); odC.font = '300 100px Outfit,sans-serif'; var s = big.firstChild.nodeValue, w = odC.measureText(s).width * 1.05 + 4, W = big.clientWidth; if (W) big.style.fontSize = Math.min(210, W / w * 100).toFixed(1) + 'px'; return true; };
    var show = function (slug) {
      var txt = phOf(slug); if (!txt) return; phK = slug; var e = d.by[slug], im = IM[slug], rb = rubric(e.rubric);
      box.dataset.rb = e.rubric; fill(q, txt); if (q2) fill(q2, txt); tl.textContent = rb;
      if (v === 'w' || v === 'x') { im1.src = im[0]; im1.style.objectPosition = im[1]; }
      if (v === 'v') { var o2 = IM[list[(list.indexOf(slug) + 3) % list.length]]; im1.src = im[0]; im1.style.objectPosition = im[1]; im2.src = o2[0]; im2.style.objectPosition = o2[1]; big.firstChild.nodeValue = rb.toUpperCase(); fitBig(); }
      if (tp) { var s2 = txt.toUpperCase() + '  ◆  '; tp.textContent = s2; tp.setAttribute('textLength', '1068'); tp.parentNode.style.fontSize = Math.min(15.5, 1068 / (s2.length * .78)).toFixed(2) + 'px'; }
      a.dataset.slug = slug; a.querySelector('.ph-k').textContent = rb; a.querySelector('.ph-t').textContent = ty(e.title);
    };
    var sw = function (slug) { if (RM) { show(slug); return; } card.classList.add('sw'); card.classList.remove('in'); setTimeout(function () { show(slug); card.classList.remove('sw'); void card.offsetWidth; card.classList.add('in'); }, 320); };
    arrows(box, function (dir) { phTouch = true; sw(list[(list.indexOf(phK) + dir + list.length) % list.length]); });
    rs[0].parentNode.insertBefore(box, rs[0]); show(list.indexOf(phK) >= 0 ? phK : list[list.length - 1]);
    if (big) { LAY.push(fitBig); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitBig); }
    card.addEventListener('pointermove', function (ev) { if (ev.pointerType === 'touch') return; var r = card.getBoundingClientRect(), x = ((ev.clientX - r.left) / r.width - .5) * 2, y = ((ev.clientY - r.top) / r.height - .5) * 2; card.style.setProperty('--px', x.toFixed(3)); card.style.setProperty('--py', y.toFixed(3)); });
    card.addEventListener('pointerleave', function () { card.style.removeProperty('--px'); card.style.removeProperty('--py'); });
    seen(card, function () { card.classList.add('in'); }, .35);
  }

  function fzCard(x, i, n, e, t, year) {
    var en = el('div', 'fz-q'), lk = el('a', 'fz-qa'); en.dataset.rb = e.rubric;
    en.appendChild(el('div', 'fz-qn', nn2(i + 1) + ' / ' + nn2(n))); if (year) en.appendChild(el('div', 'fz-qy', x[0])); en.appendChild(put(el('p', 'fz-qx'), ty(x[1])));
    lk.href = '#'; lk.dataset.slug = x[2]; lk.appendChild(el('span', 'fz-qk', rubric(e.rubric))); lk.appendChild(el('span', 'fz-qt', ty(e.title))); lk.appendChild(el('span', 'fz-ql', t.vwr + ' →'));
    en.appendChild(lk); return en;
  }
  /* compteur : une case par signe ; les chiffres roulent sur leur bobine, les autres signes se fondent */
  var odC = null, odM = {};
  function odoW(ch) {
    if (odM[ch] != null) return odM[ch];
    if (!odC) odC = document.createElement('canvas').getContext('2d');
    odC.font = '400 200px "Libre Caslon Display","EB Garamond","Noto Serif SC",serif';
    return (odM[ch] = Math.ceil(odC.measureText(ch).width / 200 * 1000) / 1000);
  }
  function odoBuild(labels) {
    var n = 0, o = el('div', 'od'); labels.forEach(function (l) { n = Math.max(n, Array.from(l).length); }); o.setAttribute('aria-hidden', 'true');
    for (var j = 0; j < n; j++) { var c = el('span', 'od-c'), r = el('span', 'od-r'), g = el('span', 'od-g'); for (var k = 0; k < 10; k++) r.appendChild(el('span', '', String(k))); g.appendChild(document.createTextNode('')); c.appendChild(r); c.appendChild(g); c.style.setProperty('--j', n - 1 - j); o.appendChild(c); }
    return o;
  }
  function odoSet(o, label, fast) {
    var cs = o.children, n = cs.length, ch = Array.from(label), off = n - ch.length; o._lb = label; o.classList.toggle('fast', !!fast);
    for (var j = 0; j < n; j++) {
      var c = cs[j], x = j >= off ? ch[j - off] : '', dg = x.length === 1 && x >= '0' && x <= '9';
      c.classList.toggle('dg', dg); c.classList.toggle('no', !x);
      if (dg) c.firstChild.style.transform = 'translateY(' + (-x * 10) + '%)'; else if (x) c.lastChild.firstChild.nodeValue = x;
      c.style.width = x ? odoW(x) + 'em' : '0';
    }
  }
  function friseNew(f, ct, d, v, items, t) {
    var n = items.length, go = function () {}, stop = function () {}, post = null;
    var ys = items.map(function (x) { return FZY[t.fzd.indexOf(x)]; });
    if (!fzTouch) fzI = v === 'e' ? 0 : Math.min(n - 1, 6);
    f.addEventListener('pointerdown', function () { fzTouch = true; }); f.addEventListener('keydown', function () { fzTouch = true; });
    if (v === 'e') {
      /* le compteur : l'année en très grand, qui roule d'une date à l'autre ; un curseur à faire glisser sous la ligne du temps */
      var labels = items.map(function (x) { return x[0]; }), o = odoBuild(labels), box = el('div', 'fz-o'), oc = el('div', 'fz-oc'), on0 = el('div', 'fz-on');
      var sc = el('div', 'fz-sc'), si = el('div', 'fz-si'), pr = el('i', 'fz-pr'), hdl = el('i', 'fz-hd'), drag = false;
      si.appendChild(el('i', 'fz-tr'));
      items.forEach(function (x, i) {
        oc.appendChild(fzCard(x, i, n, d.by[x[2]], t, false));
        var k = el('span', 'fz-k2'); k.dataset.i = i; k.style.left = (i / (n - 1) * 100) + '%'; if (!i) k.classList.add('fi'); if (i === n - 1) k.classList.add('la'); k.appendChild(el('span', '', x[0].replace(/\u202f/g, '\u00a0'))); si.appendChild(k);
      });
      on0.appendChild(o); box.appendChild(oc); box.appendChild(on0); f.appendChild(box);
      si.appendChild(pr); si.appendChild(hdl); sc.appendChild(si); f.appendChild(sc);
      sc.tabIndex = 0; sc.setAttribute('role', 'slider'); sc.setAttribute('aria-valuemin', '1'); sc.setAttribute('aria-valuemax', String(n)); sc.setAttribute('aria-label', t.fz);
      var sep = (labels[0].match(/\d(\D)\d{3}$/) || [])[1] || '';
      var yfmt = function (val) { var a = String(Math.abs(Math.round(val))); if (a.length > 4 && sep) a = a.replace(/\B(?=(\d{3})+$)/g, sep); return (val < 0 ? '−' : '') + a; };
      var place = function (p) { var pc = (p / (n - 1) * 100) + '%'; pr.style.width = pc; hdl.style.left = pc; };
      var frac = function (ev) { var r = si.getBoundingClientRect(); return Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * (n - 1); };
      go = function (i) { i = fzPick(f, (i + n) % n); sc.classList.remove('drag'); place(i); odoSet(o, labels[i], false); sc.setAttribute('aria-valuenow', String(i + 1)); sc.setAttribute('aria-valuetext', labels[i].replace(/\u202f/g, ' ')); };
      var move = function (ev) {
        var p = frac(ev), i = Math.min(n - 2, Math.floor(p)), fr = p - i; place(p); fzPick(f, Math.round(p));
        odoSet(o, fr < .03 ? labels[i] : fr > .97 ? labels[i + 1] : yfmt(ys[i] + (ys[i + 1] - ys[i]) * fr), true);
      };
      sc.addEventListener('pointerdown', function (ev) { if (ev.button) return; drag = true; stop(); sc.classList.add('drag'); try { sc.setPointerCapture(ev.pointerId); } catch (x) {} move(ev); ev.preventDefault(); });
      sc.addEventListener('pointermove', function (ev) { if (drag) move(ev); });
      sc.addEventListener('pointerup', function (ev) { if (!drag) return; drag = false; go(Math.round(frac(ev))); });
      sc.addEventListener('pointercancel', function () { if (drag) { drag = false; go(fzI); } });
      var fit = function () { var mx = 1; labels.forEach(function (l) { var w = 0; Array.from(l).forEach(function (c) { w += odoW(c); }); mx = Math.max(mx, w); }); o.style.setProperty('--odw', (mx * 1.012).toFixed(3)); };
      post = function () { fit(); go(fzI); LAY.push(function () { if (!o.isConnected) return false; fit(); odoSet(o, o._lb || labels[fzI], true); return true; }); };
    } else if (v === 'f') {
      /* les lames : treize bandes, celle que l'on touche s'ouvre et les autres se serrent */
      var lm = el('div', 'fz-lm'), hT = 0;
      items.forEach(function (x, i) {
        var b = el('div', 'fz-b2'), p = el('div', 'fz-bp');
        b.dataset.i = i; b.tabIndex = 0; b.setAttribute('role', 'button'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', x[0].replace(/\u202f/g, ' '));
        b.appendChild(el('span', 'fz-by', x[0].replace(/\u202f/g, '\u00a0'))); p.appendChild(fzCard(x, i, n, d.by[x[2]], t, true)); b.appendChild(p); lm.appendChild(b);
      });
      f.appendChild(lm);
      go = function (i) { fzPick(f, (i + n) % n); };
      lm.addEventListener('click', function (ev) { var b = ev.target.closest('.fz-b2'); if (b && !ev.target.closest('a')) go(+b.dataset.i); });
      if (FINE) lm.addEventListener('mouseover', function (ev) { var b = ev.target.closest('.fz-b2'); if (!b) return; clearTimeout(hT); hT = setTimeout(function () { fzTouch = true; go(+b.dataset.i); }, 70); });
      lm.addEventListener('keydown', function (ev) { if (ev.target.classList.contains('fz-b2') && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); go(+ev.target.dataset.i); } });
      post = function () { go(fzI); };
    } else {
      /* le collier : les dates enfilées sur un fil que l'on fait glisser ; la date choisie pend au creux */
      var th = el('div', 'fz-th'), svg = document.createElementNS(SVGNS, 'svg'), pa = document.createElementNS(SVGNS, 'path'), cd = el('div', 'fz-cd');
      svg.setAttribute('aria-hidden', 'true'); svg.appendChild(pa); th.appendChild(svg);
      var stones = items.map(function (x, i) {
        var b = el('button', 'fz-s2'); b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-label', x[0].replace(/\u202f/g, ' '));
        b.appendChild(el('i')); b.appendChild(el('span', 'fz-sy', x[0].replace(/\u202f/g, '\u00a0'))); th.appendChild(b);
        cd.appendChild(fzCard(x, i, n, d.by[x[2]], t, true)); return b;
      });
      f.appendChild(th); f.appendChild(cd);
      var pos = fzI, vel = 0, tg = fzI, raf = 0, W = 0, S = 0, gap = 1, dg = null, lastT = 0;
      var yAt = function (x) { var u = (Math.max(-30, Math.min(W + 30, x)) + 30) / (W + 60); return 12 + 4 * S * u * (1 - u); };
      var draw = function () {
        var cx = W / 2, sw = Math.max(-24, Math.min(24, -vel * 62));
        stones.forEach(function (b, i) {
          var dd = i - pos, x = cx + dd * gap, near = Math.max(0, 1 - Math.abs(dd)), op = Math.max(0, Math.min(1, (cx + 8 - Math.abs(x - cx)) / 70));
          b.style.transform = 'translate(' + x.toFixed(1) + 'px,' + yAt(x).toFixed(1) + 'px) rotate(' + sw.toFixed(2) + 'deg)';
          b.style.opacity = op.toFixed(2); b.style.visibility = op > .02 ? '' : 'hidden';
          b.style.setProperty('--s', (9 + 15 * near * near).toFixed(1) + 'px'); b.style.setProperty('--n', near.toFixed(2));
        });
      };
      var geo = function () {
        W = th.clientWidth; if (!W) return; S = Math.max(40, Math.min(96, W * .085)); gap = W / (W > 900 ? 7.2 : W > 600 ? 5.2 : 3.3);
        th.style.height = (S + 74) + 'px'; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (S + 74)); pa.setAttribute('d', 'M-30 12Q' + (W / 2) + ' ' + (12 + 2 * S) + ' ' + (W + 30) + ' 12'); draw();
      };
      var frame = function (now) {
        raf = 0; if (!th.isConnected) return;
        var steps = lastT ? Math.max(1, Math.min(4, Math.round((now - lastT) / 16.7))) : 1; lastT = now;
        while (steps--) { if (dg) vel *= .8; else { vel += (tg - pos) * .075; vel *= .78; pos += vel; } }
        if (!dg && Math.abs(tg - pos) < .002 && Math.abs(vel) < .002) { pos = tg; vel = 0; }
        draw(); if (dg || pos !== tg || vel) raf = requestAnimationFrame(frame); else lastT = 0;
      };
      var kick = function () { if (!raf) raf = requestAnimationFrame(frame); };
      go = function (i) { tg = fzPick(f, Math.max(0, Math.min(n - 1, i))); if (RM) { pos = tg; vel = 0; draw(); } else kick(); };
      th.addEventListener('pointerdown', function (ev) { if (ev.button) return; stop(); dg = { x: ev.clientX, p: pos, moved: false, id: ev.pointerId }; });
      th.addEventListener('pointermove', function (ev) {
        if (!dg) return; var dx = ev.clientX - dg.x; if (!dg.moved && Math.abs(dx) < 5) return;
        if (!dg.moved) { dg.moved = true; th.classList.add('drag'); try { th.setPointerCapture(dg.id); } catch (x) {} }
        var np = Math.max(-.4, Math.min(n - .6, dg.p - dx / zoomOf(ct) / gap)); vel = np - pos; pos = np; fzPick(f, Math.round(pos)); kick();
      });
      var up = function () { if (!dg) return; var m = dg.moved; dg = null; th.classList.remove('drag'); if (m) go(Math.round(pos + vel * 5)); else kick(); };
      th.addEventListener('pointerup', up); th.addEventListener('pointercancel', up);
      th.addEventListener('click', function (ev) { var b = ev.target.closest('.fz-s2'); if (b) { stop(); go(+b.dataset.i); } });
      post = function () { fzPick(f, fzI); geo(); LAY.push(function () { if (!th.isConnected) return false; geo(); return true; }); };
    }
    arrows(f, function (dir) { stop(); go(v === 'g' ? fzI + dir : (fzI + dir + n) % n); });
    if (v !== 'f') {                                           /* la frise avance seule tant qu'on n'y touche pas */
      var au = every(f, v === 'e' ? 4200 : 4600, function () { go(fzI + 1 >= n ? 0 : fzI + 1); });
      stop = function () { au.off = true; }; f.addEventListener('keydown', stop); live(f);
    }
    return post;
  }
  /* flèches d'un bloc que l'on parcourt pas à pas */
  function arrows(box, step) {
    var t = tx(), n = el('div', 'gl-n'), pb = el('button', '', '←'), nb = el('button', '', '→');
    pb.type = nb.type = 'button'; pb.setAttribute('aria-label', t.prev); nb.setAttribute('aria-label', t.nxt); n.appendChild(pb); n.appendChild(nb); box.appendChild(n);
    pb.addEventListener('click', function () { step(-1); }); nb.addEventListener('click', function () { step(1); });
    box.addEventListener('keydown', function (ev) { if (ev.key === 'ArrowRight') { ev.preventDefault(); step(1); } else if (ev.key === 'ArrowLeft') { ev.preventDefault(); step(-1); } });
  }
  /* 41 : l'atlas, les lieux que traversent les essais (terres : Natural Earth, positions calculées dans la même projection) */
  var AT = { x: 30, w: 940, h: 435, pt: { la: [160.9, 142.9], kc: [228.4, 126.6], ny: [282.9, 121.4], co: [263.9, 234.9], bz: [445.6, 150.6], lo: [467.8, 82.4], pa: [478.8, 95.6], ge: [492.5, 108], ki: [536.7, 345.3], bw: [534.7, 324.2], su: [569, 73.1], pt: [673.7, 154.9], mo: [731.7, 178.9], ar: [821.8, 306.4], jp: [831.3, 135.9] } };   /* Londres et Genève écartés de Paris de quelques unités, pour rester lisibles à cette échelle */
  var SVGNS = 'http://www.w3.org/2000/svg', atK = 'pa', atLoad = 0, LAND = '', DOTS = '', GRAT = '', atTour = null, atZ = false;
  /* latitude et longitude de chaque point ; un pays n'est donné qu'au degré */
  var ATR = { lo: [473.2, 87.3], ge: [487.9, 103.9] };
  var ATC = { la: [34.052, -118.244], kc: [39.1, -94.579], ny: [40.713, -74.006], co: [5, -74, 1], bz: [31.665, -9.574], lo: [51.507, -.128], pa: [48.857, 2.352], ge: [46.204, 6.143], ki: [-28.738, 24.764], bw: [-22, 24, 1], su: [56.176, 40.502], pt: [30.34, 76.386], mo: [22.917, 96.5], ar: [-16.712, 128.397], jp: [36, 138, 1] };
  function atCo(k) {
    var c = ATC[k], lg = L(); if (!c) return '';
    var dm = function (v) { var a = Math.abs(v), dg = Math.floor(a), mn = Math.round((a - dg) * 60); if (mn === 60) { dg++; mn = 0; } return dg + '°' + (c[2] ? '' : '\u00a0' + nn2(mn) + '′'); };
    if (lg === 'zh') return (c[0] >= 0 ? '北纬 ' : '南纬 ') + dm(c[0]) + '\u2002·\u2002' + (c[1] >= 0 ? '东经 ' : '西经 ') + dm(c[1]);
    return dm(c[0]) + '\u00a0' + (c[0] >= 0 ? 'N' : 'S') + '\u2002·\u2002' + dm(c[1]) + '\u00a0' + (c[1] >= 0 ? 'E' : lg === 'en' ? 'W' : 'O');
  }
  var ATLB = { la: 'l', kc: 't', ny: 'r', co: 'r', bz: 'l', lo: 'l', pa: 'l', ge: 'r', ki: 'r', bw: 'l', su: 'r', pt: 'r', mo: 'r', ar: 'r', jp: 'r' };   /* côté où s'écrit le nom sur la grande carte */
  /* le contour des terres se charge comme les essais, à la première demande, puis gagne chaque carte en attente */
  function atFill() {
    if (LAND) {                                                /* trois tracés : le contour des terres, leur trame de points, le graticule */
      [['[data-land]', LAND], ['[data-dots]', DOTS], ['[data-grat]', GRAT]].forEach(function (q) {
        if (q[1]) [].forEach.call(document.querySelectorAll('.at ' + q[0]), function (g) { if (!g.firstChild) { var p = document.createElementNS(SVGNS, 'path'); p.setAttribute('d', q[1]); g.appendChild(p); } });
      });
      return;
    }
    if (atLoad) return; atLoad = 1;
    fetch('atlas.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      var ln = t.trim().split('\n'); if (ln[0].charAt(0) !== 'M') throw 0; LAND = ln[0]; DOTS = ln[1] || ''; GRAT = ln[2] || ''; GLB = (ln[3] || '').split(' ').map(function (p) { var q = p.split(','); return [q[0] / 10 * Math.PI / 180, q[1] / 10 * Math.PI / 180]; }); atFill();
    }).catch(function () { atLoad = 0; });
  }
  /* ----- ajouts à la grande carte : 1 trame, 2 coordonnées, 3 zoom, 4 visite guidée, 5 vignette ----- */
  /* la carte glisse et grossit jusqu'au lieu choisi, ou revient à la vue d'ensemble */
  function atFly(box) {
    var m = box.querySelector('.at-m'), w = box.querySelector('.at-w'), p = AT.pt[atK]; if (!m || !w || !p) return;
    var z = atZ && ATX[3] ? (window.innerWidth < 700 ? 2.5 : 2.15) : 1, W = m.clientWidth, H = m.clientHeight, big = window.innerWidth >= 1100;
    var px = (p[0] - AT.x) / AT.w * W, py = p[1] / AT.h * H;
    var x = Math.min(0, Math.max(W - W * z, (big ? .6 : .5) * W - px * z)), y = Math.min(0, Math.max(H - H * z, (big ? .44 : .5) * H - py * z));
    w.style.transform = z === 1 ? '' : 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + z + ')';
    m.style.setProperty('--z', z); box.classList.toggle('zm', z !== 1);
    /* de près, Londres et Genève reprennent leur place exacte, écartée de Paris sur la vue d'ensemble */
    [].forEach.call(w.querySelectorAll('.at-p'), function (b) { var q = (z !== 1 && ATR[b.dataset.k]) || AT.pt[b.dataset.k]; b.style.left = ((q[0] - AT.x) / AT.w * 100) + '%'; b.style.top = (q[1] / AT.h * 100) + '%'; });
  }
  /* le trajet d'un lieu au suivant se trace, puis s'efface */
  function atRoute(box, a, b) {
    var p = box.querySelector('.at-rt'), A = AT.pt[a], Z = AT.pt[b]; if (!p || !A || !Z || RM || a === b) return;
    var dx = Z[0] - A[0], dy = Z[1] - A[1], d = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(64, d * .2), sg = dx >= 0 ? 1 : -1;
    p.setAttribute('d', 'M' + A[0] + ' ' + A[1] + 'Q' + ((A[0] + Z[0]) / 2 + sg * dy / d * k).toFixed(1) + ' ' + ((A[1] + Z[1]) / 2 - sg * dx / d * k).toFixed(1) + ' ' + Z[0] + ' ' + Z[1]);
    p.style.transition = 'none'; p.style.strokeDashoffset = '1'; p.style.opacity = '1'; p.getBoundingClientRect();
    p.style.transition = 'stroke-dashoffset 1.15s cubic-bezier(.4,0,.2,1),opacity .9s ease 2.8s'; p.style.strokeDashoffset = '0'; p.style.opacity = '0';
  }
  function atBar(box) { if (box._au) box._au.reset(); }       /* le compte de la visite repart avec la barre de temps de la fiche */
  function atPlay(box, play) {
    atTour = !!play; box.classList.toggle('tour', atTour);
    var b = box.querySelector('.at-tb'); if (b) { b.setAttribute('aria-pressed', atTour ? 'true' : 'false'); b.lastChild.firstChild.nodeValue = tx().atv[atTour ? 1 : 0]; }
    if (atTour) atBar(box);
  }
  /* un lieu choisi : au survol la fiche seule change ; au clic, aux flèches et en visite, la carte s'y rend */
  function atSel(box, k, how) {
    var prev = atK; atShow(box, k); if (box._aim && how !== 'hover') { if (box._au) box._au.off = true; box._aim(); } if (how === 'hover' || box.dataset.v !== 'b') return;
    if (ATX[4]) { atRoute(box, prev, atK); atBar(box); }
    if (ATX[3]) { atZ = true; atFly(box); }
  }
  function atSvg() { var svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('viewBox', AT.x + ' 0 ' + AT.w + ' ' + AT.h); svg.setAttribute('aria-hidden', 'true'); return svg; }
  function atPos(node, k) { var p = AT.pt[k]; node.style.left = ((p[0] - AT.x) / AT.w * 100) + '%'; node.style.top = (p[1] / AT.h * 100) + '%'; }
  function atList() { var d = DATA[L()]; return tx().atd.filter(function (x) { return d && d.by[x[4]] && AT.pt[x[0]]; }); }
  function atShow(box, k) {
    if (!box.querySelector('.at-e[data-k="' + k + '"]')) { var f = box.querySelector('.at-e'); if (!f) return; k = f.dataset.k; }
    atK = k;
    [].forEach.call(box.querySelectorAll('.at-p,.at-i'), function (b) { b.setAttribute('aria-pressed', b.dataset.k === k ? 'true' : 'false'); });
    [].forEach.call(box.querySelectorAll('.at-e'), function (e) { e.classList.toggle('on', e.dataset.k === k); });
    var md = box.querySelector('.at-mdl'), en2 = box.querySelector('.at-e[data-k="' + k + '"]'), q = en2 && IM[en2.dataset.sg];
    if (md && q && AT.pt[k]) { atPos(md, k); md.classList.toggle('dn', AT.pt[k][1] / AT.h < .34); var im = md.querySelector('img'); if (im.getAttribute('src') !== q[0]) { im.src = q[0]; im.style.objectPosition = q[1]; md.classList.remove('sw'); void md.offsetWidth; md.classList.add('sw'); } }
  }
  /* quatre dessins : carte et fiche (a), grande carte annotée (b), carte et index (c), fiches à petite carte (d) */
  function atlas() {
    var ct = host.querySelector('.pv-ct'), d = DATA[L()]; if (!ct || !d || ct.querySelector('.pv-ar')) return;
    var old = ct.querySelector('.at'), xk = atxList().join(' ');
    if (old && (old.dataset.v !== VAR.at || (old.dataset.x || '') !== xk)) { old.remove(); old = null; }   /* dessin ou ajouts changés : la carte se recompose */
    if (!old) {
      var rs = ct.querySelectorAll('.pv-rs'), list = atList(); if (!rs.length || !list.length) return;
      var t = tx(), v = VAR.at, box = el('div', 'at'), hd = el('div', 'pv-sec pv-cap'); box.dataset.v = v; if (v === 'b') box.dataset.x = xk; hd.appendChild(el('span', 'pv-sl', t.at)); box.appendChild(hd);
      if (v === 'd') {
        var s = strip(box, t.at), keep = document.createElementNS(SVGNS, 'svg'), sym = document.createElementNS(SVGNS, 'symbol');
        keep.setAttribute('width', '0'); keep.setAttribute('height', '0'); keep.setAttribute('aria-hidden', 'true'); keep.style.position = 'absolute';
        sym.id = 'taoa-land'; sym.setAttribute('viewBox', AT.x + ' 0 ' + AT.w + ' ' + AT.h); sym.setAttribute('data-land', ''); keep.appendChild(sym); box.appendChild(keep);
        list.forEach(function (x) {
          var e = d.by[x[4]], a = el('a', 'at-c'), mm = el('span', 'at-cm'), mb = el('span', 'at-cb'), svg = atSvg(), u = document.createElementNS(SVGNS, 'use'), pt = el('i', 'at-cp');
          a.href = '#'; a.dataset.slug = x[4]; a.dataset.rb = e.rubric; u.setAttribute('href', '#taoa-land'); svg.appendChild(u); mb.appendChild(svg); atPos(pt, x[0]); mb.appendChild(pt); mm.appendChild(mb); a.appendChild(mm);
          a.appendChild(el('span', 'at-cn', x[1])); a.appendChild(el('span', 'at-cr', x[2])); a.appendChild(el('span', 'at-ct', x[3])); a.appendChild(el('span', 'at-ce', ty(e.title)));
          s.appendChild(a);
        });
      } else {
        var keys = list.map(function (x) { return x[0]; }), isB = v === 'b';
        arrows(box, function (dir) { if (isB && ATX[4]) atPlay(box, false); atSel(box, keys[(keys.indexOf(atK) + dir + keys.length) % keys.length], 'step'); });
        var g = el('div', 'at-g'), m = el('div', 'at-m'), svg2 = atSvg(), dd = el('div', 'at-d'), ix = v === 'c' ? el('div', 'at-ix') : null, wr = m;
        if (isB) {                                             /* la grande carte tient dans une enveloppe qui glisse et grossit ; ses couches se posent dans l'ordre */
          wr = el('div', 'at-w'); m.appendChild(wr);
          ['grat', 'land', 'dots'].forEach(function (k) { if ((k === 'grat' && !ATX[2]) || (k === 'dots' && !ATX[1])) return; var gg = document.createElementNS(SVGNS, 'g'); gg.setAttribute('data-' + k, ''); svg2.appendChild(gg); });
          if (ATX[4]) { var rt = document.createElementNS(SVGNS, 'path'); rt.setAttribute('class', 'at-rt'); rt.setAttribute('pathLength', '1'); svg2.appendChild(rt); }
        } else svg2.setAttribute('data-land', '');
        wr.appendChild(svg2);
        list.forEach(function (x, i) {
          var e = d.by[x[4]], b = el('button', 'at-p'), en = el('div', 'at-e'), lk = el('a', 'at-a');
          b.type = 'button'; b.dataset.k = x[0]; b.dataset.rb = e.rubric; b.setAttribute('aria-label', x[1]); atPos(b, x[0]); b.style.setProperty('--d', i); en.dataset.sg = x[4];
          if (v === 'b') { var lb = el('span', 'at-lb', x[1]); lb.dataset.s = ATLB[x[0]] || 'r'; b.appendChild(lb); } else b.title = x[1];
          wr.appendChild(b);
          if (ix) { var ib = el('button', 'at-i'); ib.type = 'button'; ib.dataset.k = x[0]; ib.dataset.rb = e.rubric; ib.appendChild(el('span', 'at-in', x[1])); ib.appendChild(el('span', 'at-ir', x[2])); ix.appendChild(ib); }
          /* toutes les fiches occupent la même case : le bloc garde la hauteur de la plus longue */
          en.dataset.k = x[0]; en.dataset.rb = e.rubric;
          en.appendChild(el('div', 'at-n', ('0' + (i + 1)).slice(-2) + ' / ' + ('0' + list.length).slice(-2)));
          en.appendChild(el('div', 'at-pl', x[1])); en.appendChild(el('div', 'at-rg', x[2])); if (isB && ATX[2]) en.appendChild(el('div', 'at-co', atCo(x[0]))); en.appendChild(el('p', 'at-tx', x[3]));
          lk.href = '#'; lk.dataset.slug = x[4];
          if (isB && ATX[5] && IM[x[4]]) { var th = el('span', 'at-th'); th.appendChild(pic(x[4])); lk.appendChild(th); lk.classList.add('wt'); }
          lk.appendChild(el('span', 'at-ak', rubric(e.rubric))); lk.appendChild(el('span', 'at-at', ty(e.title))); lk.appendChild(el('span', 'at-al', t.vwr + ' →'));
          en.appendChild(lk); dd.appendChild(en);
        });
        var pick = function (ev) { var b = ev.target.closest && ev.target.closest('.at-p,.at-i'); if (!b) return; if (ev.type === 'click' && isB && ATX[4]) atPlay(box, false); atSel(box, b.dataset.k, ev.type === 'click' ? 'click' : 'hover'); };
        m.addEventListener('click', pick); m.addEventListener('mouseover', pick);
        if (isB && ATX[3]) { var zo = el('button', 'at-zo', t.atz); zo.type = 'button'; g.appendChild(zo); zo.addEventListener('click', function (ev) { ev.stopPropagation(); if (ATX[4]) atPlay(box, false); atZ = false; atFly(box); }); }
        if (isB && ATX[4]) {                                   /* la visite : un bouton près des flèches, une barre de temps sur la fiche, un pas toutes les six secondes */
          var nv = box.querySelector('.gl-n'), tb = el('button', 'at-tb'), ts = el('span'); tb.type = 'button'; ts.appendChild(document.createTextNode(t.atv[0])); tb.appendChild(el('i', 'at-ti')); tb.appendChild(ts); nv.insertBefore(tb, nv.firstChild);
          tb.addEventListener('click', function () { atPlay(box, !atTour); });
          live(box);
          box._au = every(box, 6500, function () { if (atTour) atSel(box, keys[(keys.indexOf(atK) + 1) % keys.length], 'step'); });
        }
        if (ix) { ix.addEventListener('click', pick); ix.addEventListener('mouseover', pick); g.appendChild(ix); }
        if (isB && ATX[8]) { var md = el('div', 'at-mdl'), mi = new Image(); mi.alt = ''; md.appendChild(el('i', 'at-mds')); var mc = el('span', 'at-mdc'); mc.appendChild(mi); mc.appendChild(el('i', 'ft-gl')); md.appendChild(mc); wr.appendChild(md); }
        g.appendChild(m); g.appendChild(dd); box.appendChild(g);
        atShow(box, atK);
        if (isB) seen(m, function () { box.classList.add('in'); }, .35);
        if (v === 'l') globe(box, m, keys, ct);
      }
      var after = rs[Math.min(2, rs.length - 1)]; after.parentNode.insertBefore(box, after.nextSibling);
      if (v === 'b' && ATX[4]) atPlay(box, atTour == null ? !RM : atTour);
      if (v === 'b' && ATX[3]) { atFly(box); LAY.push(function () { if (!box.isConnected) return false; atFly(box); return true; }); }
    }
    if (on[41]) atFill();
  }
  /* 42 : la phrase, tirée d'un essai, en grand sur la une */
  var phK = 'purpose';
  function phOf(slug) {
    var d = DATA[L()], e = d && d.by[slug], x = XG[slug]; if (!e || !x || !e.paras || !e.paras[x[0]]) return '';
    var ss = sents(e.paras[x[0]], L() === 'zh'); return ss.length === x[2] && ss[x[1]] ? ty(ss[x[1]]) : '';
  }
  function phShow(box, slug) {
    var d = DATA[L()], q = phOf(slug); if (!q) return; phK = slug; var e = d.by[slug], a = box.querySelector('.ph-a'), im = box.querySelector('.ph-i');
    if ('efgh'.indexOf(box.dataset.v) >= 0) { phShowNew(box, slug, q, e); return; }
    box.dataset.rb = e.rubric; box.querySelector('.ph-q').textContent = q.replace(/ ([^ \u00a0]+)$/, '\u00a0$1');   /* le dernier mot ne reste jamais seul sur sa ligne */
    a.dataset.slug = slug; a.querySelector('.ph-k').textContent = rubric(e.rubric); a.querySelector('.ph-t').textContent = ty(e.title);
    if (im && IM[slug]) { var w = el('span', 'ph-im'); w.appendChild(pic(slug)); im.innerHTML = ''; im.appendChild(w); im.appendChild(cartelNode(slug, 'ph-w')); }
  }
  /* quatre dessins : centrée (a), monumentale (b), avec l'œuvre de l'essai (c), en italique avec sa marge (d) */
  function phrase() {
    var ct = host.querySelector('.pv-ct'), d = DATA[L()]; if (!ct || !d || ct.querySelector('.pv-ar') || stale(ct, '.ph', 'ph')) return;
    var rs = ct.querySelectorAll('.pv-rs'); if (!rs.length) return;
    var v = VAR.ph, list = d.order.filter(function (s) { return phOf(s) && ((v !== 'c' && v !== 'e') || IM[s]); }); if (!list.length) return;
    if ('pqrstuvwx'.indexOf(v) >= 0) { phS(ct, rs, d, list, v); return; }
    if ('mno'.indexOf(v) >= 0) { phT(ct, rs, d, list, v); return; }
    if (v === 'l') { phL(ct, rs, d, list.filter(function (x) { return IM[x]; })); return; }
    var t = tx(), box = el('div', 'ph'), hd = el('div', 'pv-sec pv-cap'), g = el('div', 'ph-g'), bd = el('div', 'ph-b'), a = el('a', 'ph-a'), nw = 'efgh'.indexOf(v) >= 0;
    box.dataset.v = v; hd.appendChild(el('span', 'pv-sl', t.ph)); box.appendChild(hd);
    if (nw && !phTouch) phK = PHD[v];                          /* chaque nouveau dessin s'ouvre sur la phrase qui lui va le mieux */
    arrows(box, function (dir) { phTouch = true; phShow(box, list[(list.indexOf(phK) + dir + list.length) % list.length]); });
    if (v === 'c') g.appendChild(el('div', 'ph-i'));
    bd.appendChild(el(v === 'h' ? 'div' : 'blockquote', 'ph-q')); a.href = '#'; a.appendChild(el('span', 'ph-k')); a.appendChild(el('span', 'ph-t')); a.appendChild(el('span', 'ph-l', t.vwr + ' →')); bd.appendChild(a);
    if (nw) phBuild(box, v, list, t, bd, g); else { g.appendChild(bd); box.appendChild(g); }
    rs[0].parentNode.insertBefore(box, rs[0]);
    phShow(box, list.indexOf(phK) >= 0 ? phK : list[list.length - 1]);
    if (nw) {
      seen(box, function () { box.classList.add('in'); }, .35);
      if (v === 'h') LAY.push(function () { if (!box.isConnected) return false; phFit(box, false); return true; });
    }
  }
  /* ----- la phrase, série du 12 décembre au soir : clair-obscur (e), deux temps (f), anthologie (g), inscription (h) ----- */
  var phTouch = false, PHD = { e: 'self-purchase', f: 'hand', g: 'forever', h: 'purpose' }, GM = { fr: '«', it: '«', en: '“', zh: '「' };
  function phBuild(box, v, list, t, bd, g) {
    var d = DATA[L()], nv = box.querySelector('.gl-n'), top = el('div', 'ph-top'), inn = el('div', 'ph-in');
    if (v === 'e') {                                           /* l'œuvre de l'essai à droite, fondue dans l'encre ; la phrase à gauche */
      box.dataset.wide = '1';
      var bgd = el('div', 'ph-bg'); bgd.appendChild(el('div', 'ph-ly')); bgd.appendChild(el('div', 'ph-ly')); box.appendChild(bgd);
      top.appendChild(el('span', 'ph-k0', t.ph)); top.appendChild(nv); inn.appendChild(top); inn.appendChild(bd); inn.appendChild(el('div', 'ph-w')); box.appendChild(inn);
    } else if (v === 'g') {                                    /* bandeau d'encre : la phrase et, à droite, l'index des essais ; un titre survolé donne sa phrase */
      box.dataset.wide = '1';
      var ix = el('div', 'ph-ix'), hT = 0; ix.setAttribute('role', 'group'); ix.setAttribute('aria-label', t.ph);
      list.forEach(function (slug, i) { var b = el('button', 'ph-i'); b.type = 'button'; b.dataset.slug = slug; b.appendChild(el('span', 'ph-n', nn2(i + 1))); b.appendChild(el('span', 'ph-it', ty(d.by[slug].title))); ix.appendChild(b); });
      var pk = function (slug) { if (slug && slug !== phK) { phTouch = true; phShow(box, slug); } };
      ix.addEventListener('click', function (ev) { var b = ev.target.closest('.ph-i'); if (b) pk(b.dataset.slug); });
      ix.addEventListener('focusin', function (ev) { var b = ev.target.closest('.ph-i'); if (b) pk(b.dataset.slug); });
      if (FINE) ix.addEventListener('mouseover', function (ev) { var b = ev.target.closest('.ph-i'); if (!b) return; clearTimeout(hT); hT = setTimeout(function () { pk(b.dataset.slug); }, 90); });
      top.appendChild(el('span', 'ph-k0', t.ph)); top.appendChild(nv);
      bd.insertBefore(top, bd.firstChild); bd.insertBefore(el('span', 'ph-gm', GM[L()] || '«'), bd.firstChild);
      inn.appendChild(bd); inn.appendChild(ix); box.appendChild(inn);
    } else { g.appendChild(bd); box.appendChild(g); }
  }
  /* la phrase en deux temps : coupée à la virgule la plus proche du milieu */
  function phSplit(q) {
    var re = L() === 'zh' ? /[，；：]/g : /[,;:]\s/g, m, best = -1, mid = q.length / 2;
    while ((m = re.exec(q))) { var at = m.index + 1; if (at > q.length * .22 && at < q.length * .8 && (best < 0 || Math.abs(at - mid) < Math.abs(best - mid))) best = at; }
    if (best < 0) { best = q.lastIndexOf(' ', Math.round(mid * 1.1)); if (best < 1) return [q, '']; }
    return [q.slice(0, best).trim(), q.slice(best).trim()];
  }
  /* mots posés un à un (les signes en chinois) ; le dernier mot ne reste jamais seul */
  function phWords(node, text, i0) {
    var zh = L() === 'zh', ws = zh ? Array.from(text) : text.split(' ').filter(Boolean);
    if (!zh && ws.length > 2) { var last = ws.pop(); ws[ws.length - 1] += '\u00a0' + last; }
    ws.forEach(function (w, k) { var sp = el('span', 'w', w); sp.style.setProperty('--i', i0 + k); node.appendChild(sp); if (!zh && k < ws.length - 1) node.appendChild(document.createTextNode(' ')); });
    return i0 + ws.length;
  }
  /* l'inscription : la phrase répartie en lignes de capitales, chacune ajustée à la largeur de la colonne */
  function phFit(box, anim) {
    var q = box.querySelector('.ph-q'), text = q && q._tx, W = q ? q.clientWidth : 0; if (!text || !W) return;
    var lg = L(), zh = lg === 'zh', ws = zh ? Array.from(text) : text.split(' ').filter(Boolean), n = ws.length, LS = zh ? .04 : .014;
    if (!odC) odC = document.createElement('canvas').getContext('2d');
    odC.font = '400 100px "Libre Caslon Display","EB Garamond","Noto Serif SC",serif';
    var mw = function (x) { return odC.measureText(zh ? x : x.toLocaleUpperCase(lg)).width + LS * 100 * Array.from(x).length; };
    var spw = zh ? 0 : mw(' '), pre = [0], i, j, c; for (i = 0; i < n; i++) pre.push(pre[i] + mw(ws[i]));
    var lw = function (a, b) { return pre[b] - pre[a] + spw * (b - a - 1); }, T = lw(0, n);
    var Ht = Math.max(190, Math.min(330, W * .31)), k0 = Math.round(Math.sqrt(Ht * T / (109 * W))), best = null;
    var bad = function (x) { return /^[，。、；：！？」』”’,.;:!?»)]/.test(x); };
    var weak = function (x) { return !zh && x.replace(/[’'][^’']*$/, '').length <= 3 && !/[,.;:!?»]$/.test(x); };   /* un article ou une préposition ne finit pas une ligne, si le partage le permet */
    for (var k = Math.max(1, k0 - 1); k <= k0 + 1; k++) {
      if (k > n || (k > 1 && n / k < (zh ? 3 : 1.6))) continue;
      var avg = T / k, dp = [], bk = [];                       /* partage en k lignes aux largeurs les plus égales */
      for (c = 0; c <= k; c++) { dp.push([]); bk.push([]); for (j = 0; j <= n; j++) dp[c].push(Infinity); }
      dp[0][0] = 0;
      for (c = 1; c <= k; c++) for (j = c; j <= n; j++) for (i = c - 1; i < j; i++) {
        if (dp[c - 1][i] === Infinity) continue;
        var w = lw(i, j), cost = dp[c - 1][i] + (w - avg) * (w - avg) + (j - i < 2 && n > 2 * k ? avg * avg : 0) + (bad(ws[i]) ? 9 * avg * avg : 0) + (j < n && weak(ws[j - 1]) ? .045 * avg * avg : 0);
        if (cost < dp[c][j]) { dp[c][j] = cost; bk[c][j] = i; }
      }
      if (dp[k][n] === Infinity) continue;
      var cuts = [n]; for (c = k, j = n; c > 0; c--) { j = bk[c][j]; cuts.unshift(j); }
      var sz = [], H = 0, mn = 1e9, mx = 0; for (c = 0; c < k; c++) { var z = 100 * W / lw(cuts[c], cuts[c + 1]); sz.push(z); H += z * 1.09; mn = Math.min(mn, z); mx = Math.max(mx, z); }
      var score = (H > Ht ? 1.7 : 1) * Math.abs(H - Ht) / Ht + 1.1 * (mx / mn - 1) + (mx > 168 ? 1 : 0);
      if (!best || score < best.score) best = { score: score, cuts: cuts, sz: sz };
    }
    if (!best) return;
    var key = best.cuts.join(',') + '|' + Math.round(W) + '|' + Math.round(best.sz[0] * 4); if (q._fk === key && !anim) return; q._fk = key;
    q.textContent = ''; q.classList.toggle('sw', !!anim);
    best.sz.forEach(function (z, r) { var ln = el('div', 'ph-ln', ws.slice(best.cuts[r], best.cuts[r + 1]).join(zh ? '' : ' ')); ln.style.fontSize = (z * .99).toFixed(2) + 'px'; ln.style.setProperty('--i', r); q.appendChild(ln); });
    /* la mesure réelle de chaque ligne corrige le dernier écart : toutes finissent au même aplomb */
    var zm = q.getBoundingClientRect().width / W || 1, rg = document.createRange();
    [].forEach.call(q.children, function (ln) { rg.selectNodeContents(ln); var real = rg.getBoundingClientRect().width / zm, fs = parseFloat(ln.style.fontSize); if (real > 10) ln.style.fontSize = (fs * (W - .6) / (real - LS * fs)).toFixed(2) + 'px'; });
  }
  function phShowNew(box, slug, q, e) {
    var v = box.dataset.v, a = box.querySelector('.ph-a'), qn = box.querySelector('.ph-q'), n = Array.from(q).length * (L() === 'zh' ? 2.1 : 1); box.dataset.rb = e.rubric;   /* un signe chinois tient la place de deux lettres */
    a.dataset.slug = slug; a.querySelector('.ph-k').textContent = rubric(e.rubric); a.querySelector('.ph-t').textContent = ty(e.title);
    box.style.setProperty('--fs', n <= 64 ? 1.36 : n <= 96 ? 1.2 : n <= 128 ? 1.06 : n <= 146 ? 1 : .93);   /* une phrase courte se compose plus grand */
    if (v === 'f') {                                           /* deux temps : le premier à l'encre, le second en rouge, les mots posés un à un */
      var pt = phSplit(q), i0; qn.textContent = ''; qn.classList.remove('go');
      var p1 = el('span', 'ph-p1'), p2 = el('span', 'ph-p2'); i0 = phWords(p1, pt[0], 0); qn.appendChild(p1); if (pt[1]) { phWords(p2, pt[1], i0 + 3); qn.appendChild(p2); }
      qn.getBoundingClientRect(); if (box.classList.contains('in') || RM) qn.classList.add('go'); else seen(box, function () { qn.classList.add('go'); }, .4);
    } else if (v === 'h') { qn._tx = q; qn.setAttribute('aria-label', q); phFit(box, true); }
    else {
      qn.textContent = q.replace(/ ([^ \u00a0]+)$/, '\u00a0$1');
      var bdy = box.querySelector('.ph-b'); bdy.classList.remove('sw'); bdy.getBoundingClientRect(); bdy.classList.add('sw');
    }
    if (v === 'e') {                                           /* l'image suivante monte en fondu sur la précédente */
      var lys = box.querySelectorAll('.ph-ly'), cur = box.querySelector('.ph-ly.on'), nx = cur === lys[0] ? lys[1] : lys[0];
      if (!cur || cur.dataset.of !== slug) { nx.textContent = ''; nx.dataset.of = slug; if (IM[slug]) nx.appendChild(pic(slug)); nx.classList.add('on'); if (cur) cur.classList.remove('on'); }
      var wn = box.querySelector('.ph-w'), cn = cartelNode(slug, 'ph-wc'); wn.textContent = ''; wn.appendChild(cn); wn.appendChild(document.createTextNode(' · ' + MET));
    }
    if (v === 'g') [].forEach.call(box.querySelectorAll('.ph-i'), function (b) { b.setAttribute('aria-pressed', b.dataset.slug === slug ? 'true' : 'false'); });
  }
  function letter() {
    var f = host.querySelector('.pv-ft'); if (!f || f.parentNode.querySelector('.nl')) return;
    var t = tx().nl, nl = el('div', 'nl'); nl.appendChild(el('div', 'nl-t', t[0])); nl.appendChild(el('div', 'nl-s', t[1]));
    var fm = el('form'), inp = el('input'), b = el('button', '', t[3]), note = el('div', 'nl-x', t[4]);
    inp.type = 'email'; inp.placeholder = t[2]; inp.setAttribute('aria-label', t[2]); inp.autocomplete = 'email'; b.type = 'submit';
    fm.appendChild(inp); fm.appendChild(b); fm.addEventListener('submit', function (ev) { ev.preventDefault(); note.textContent = t[5]; });
    nl.appendChild(fm); nl.appendChild(note); f.parentNode.insertBefore(nl, f);
  }
  function fitWm() { var w = host.querySelector('.wm'), s = w && w.firstChild; if (!s || !on[32]) return; s.style.fontSize = '60px'; var cw = w.clientWidth, sw = s.offsetWidth; if (cw && sw) s.style.fontSize = (Math.floor(6000 * cw / sw) / 100) + 'px'; }
  function wordmark() {
    var bl = host.querySelector('.pv-bl'); if (!bl) return;
    if (!bl.parentNode.querySelector('.wm')) { var w = el('div', 'wm'); w.appendChild(el('span', '', 'The Art of Adornment')); bl.parentNode.insertBefore(w, bl.nextSibling); }
    fitWm();
  }

  /* ---------- grandes images : une, ouverture des essais ---------- */
  function isArt() { return !!host.querySelector('.pv-ar'); }
  /* couverture : l'en-tête se pose sur l'image de une */
  function overActive() { return !isArt() && !!on[28]; }
  /* image en pleine largeur d'écran, tenue dans la hauteur de l'écran : le titre se lit sans faire défiler.
     Elle se cale sous l'en-tête, ou monte jusqu'en haut de l'écran quand l'en-tête se pose dessus (couverture). */
  function bleed(h, ct, tall) {
    var z = zoomOf(ct), r = ct.getBoundingClientRect(), pl = parseFloat(getComputedStyle(ct).paddingLeft) || 0, left = r.left + pl * z;
    h.style.width = (document.documentElement.clientWidth / z) + 'px'; h.style.marginLeft = (-left / z) + 'px'; h.style.setProperty('--hrx', (left / z) + 'px');
    var over = overActive(), top = over ? 0 : parseFloat(getComputedStyle(ct).getPropertyValue('--pv-top')) || nav.getBoundingClientRect().height;
    var small = window.innerWidth <= 900, free = window.innerHeight - top - bar.offsetHeight;   /* ce qui reste visible au-dessus du panneau d'essai */
    var tb = h.querySelector('.hr-b'), need = (tb ? tb.offsetHeight : 260) * z + 40 * z + (over ? nav.getBoundingClientRect().height + 30 : 70);   /* la place que demande le texte posé sur l'image */
    var vis = Math.max(small ? 320 : 400, need, Math.min(860, small && !tall && !over ? Math.min(free, window.innerHeight * .72) : free));
    h.style.height = (vis / z) + 'px'; h.style.marginTop = '';
    var gap = h.getBoundingClientRect().top + window.scrollY - top;
    if (gap > .5 && gap < 400) h.style.marginTop = (-gap / z) + 'px';
  }
  function unbleed(h) { h.style.width = ''; h.style.marginLeft = ''; h.style.height = ''; h.style.marginTop = ''; h.style.removeProperty('--hrx'); }
  /* diptyque : même largeur d'écran, toujours sous l'en-tête ; en colonne sur téléphone */
  function bleedDp(d, ct) {
    var z = zoomOf(ct), r = ct.getBoundingClientRect(), pl = parseFloat(getComputedStyle(ct).paddingLeft) || 0, left = r.left + pl * z;
    d.style.width = (document.documentElement.clientWidth / z) + 'px'; d.style.marginLeft = (-left / z) + 'px'; d.style.setProperty('--hrx', (left / z) + 'px');
    var top = parseFloat(getComputedStyle(ct).getPropertyValue('--pv-top')) || nav.getBoundingClientRect().height;
    var inn = d.querySelector('.dp-in'), need = (inn ? inn.offsetHeight : 320) * z + 90 * z;
    d.style.height = window.innerWidth <= 900 ? '' : (Math.max(400, need, Math.min(780, window.innerHeight - top - bar.offsetHeight)) / z) + 'px'; d.style.marginTop = '';
    var gap = d.getBoundingClientRect().top + window.scrollY - top;
    if (gap > .5 && gap < 120) d.style.marginTop = (-gap / z) + 'px';
  }
  function zoomBtn(slug) {
    var b = el('button', 'zb'); b.type = 'button'; b.dataset.zoom = slug; b.setAttribute('aria-label', tx().vwz);
    b.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5"/></svg>'; return b;
  }
  /* 36 : l'œuvre en regard du texte, sur la moitié gauche de l'écran, immobile pendant la lecture */
  function regBox(slug) {
    var r = el('div', 'rg'), st = el('div', 'rg-s'), i = el('div', 'rg-i'), c = cartelNode(slug, 'rg-c'); r.dataset.of = slug;
    i.appendChild(pic(slug)); i.appendChild(zoomBtn(slug)); st.appendChild(i); c.appendChild(document.createTextNode('. ' + MET + '.')); st.appendChild(c); r.appendChild(st); return r;   /* la colonne suit la hauteur de l'essai, l'œuvre y reste collée sans déborder sur le pied de page */
  }
  function fitRg(rg, ct, ar) {
    var st = rg.firstElementChild;
    if (window.innerWidth < 1000) { rg.removeAttribute('style'); st.removeAttribute('style'); return; }
    var z = zoomOf(ct), r = ct.getBoundingClientRect(), cs = getComputedStyle(ct), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0, left = r.left + pl * z;
    var w1 = (ct.clientWidth - pl - pr - 56) * .92 / 1.92, nh = nav.getBoundingClientRect().height, top0 = parseFloat(cs.getPropertyValue('--pv-top')) || nh;
    rg.style.width = (left / z + w1) + 'px'; rg.style.marginLeft = (-left / z) + 'px'; rg.style.setProperty('--hrx', (left / z) + 'px');
    st.style.top = (nh / z) + 'px'; st.style.height = (Math.max(260, window.innerHeight - nh - bar.offsetHeight) / z) + 'px';
    var gap = ar.getBoundingClientRect().top + window.scrollY - top0; rg.style.marginTop = gap > .5 && gap < 120 ? (-gap / z) + 'px' : '';
  }
  function heroBox(cls, slug, k, t, s, link) {
    var h = el('div', 'hr ' + cls); h.dataset.of = slug; h.appendChild(pic(slug, true));
    if (link) { var a = el('a', 'hr-go'); a.dataset.slug = slug; a.href = '#'; a.setAttribute('aria-label', t); h.appendChild(a); } else h.appendChild(zoomBtn(slug));
    var b = el('div', 'hr-b'), tb = el('div', 'hr-t');
    tb.appendChild(el('div', 'hr-k', k)); tb.appendChild(el(link ? 'div' : 'h1', 'hr-h', t)); tb.appendChild(el('div', 'hr-s', s)); b.appendChild(tb); h.appendChild(b);
    h.appendChild(put(el('div', 'hr-c'), credit(slug))); return h;
  }
  /* la une : un seul essai, quatre œuvres qui se succèdent en fondu. [fichier, point d'intérêt, cartel fr, en, it, zh, point d'intérêt sur téléphone] */
  var UNES = [
    ['une-alma.jpg', '82% 0%', ['Lawrence Alma-Tadema, La Rencontre d’Antoine et Cléopâtre, 1885 · Collection particulière', 'Lawrence Alma-Tadema, The Meeting of Antony and Cleopatra, 1885 · Private collection', 'Lawrence Alma-Tadema, L’incontro di Antonio e Cleopatra, 1885 · Collezione privata', '劳伦斯·阿尔玛-塔德玛，《安东尼与克莱奥帕特拉的会面》，1885年 · 私人收藏']],
    ['une-rubens.jpg', '62% 0%', ['Pierre Paul Rubens, Le Couronnement de Marie de Médicis à Saint-Denis, 1622-1625 · Musée du Louvre, Paris', 'Peter Paul Rubens, The Coronation of Marie de’ Medici at Saint-Denis, 1622–1625 · Musée du Louvre, Paris', 'Pieter Paul Rubens, L’incoronazione di Maria de’ Medici a Saint-Denis, 1622-1625 · Museo del Louvre, Parigi', '彼得·保罗·鲁本斯，《玛丽·德·美第奇在圣但尼加冕》，1622–1625年 · 卢浮宫博物馆，巴黎']],
    ['une-cosimo.jpg', '42% 0%', ['Piero di Cosimo, Portrait de femme, dit de Simonetta Vespucci, vers 1490 · Musée Condé, Chantilly', 'Piero di Cosimo, Portrait of a Woman, said to be Simonetta Vespucci, c. 1490 · Musée Condé, Chantilly', 'Piero di Cosimo, Ritratto di donna, detto di Simonetta Vespucci, 1490 circa · Musée Condé, Chantilly', '皮耶罗·迪·科西莫，《女子肖像》（传为西莫内塔·韦斯普奇），约1490年 · 孔代博物馆，尚蒂伊'], '52% 0%'],
    ['une-tiepolo.jpg', '36% 0%', ['Giambattista Tiepolo, Le Banquet de Cléopâtre, 1743-1744 · National Gallery of Victoria, Melbourne', 'Giambattista Tiepolo, The Banquet of Cleopatra, 1743–1744 · National Gallery of Victoria, Melbourne', 'Giambattista Tiepolo, Il banchetto di Cleopatra, 1743-1744 · National Gallery of Victoria, Melbourne', '詹巴蒂斯塔·提埃波罗，《克莱奥帕特拉的宴会》，1743–1744年 · 维多利亚国立美术馆，墨尔本']]
  ], uneI = 0, uneT = 0, uneHold = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  function uneLg() { return Math.max(0, ['fr', 'en', 'it', 'zh'].indexOf(L())); }
  function unePic(i) { var d = UNES[i], im = new Image(); im.alt = d[2][uneLg()]; im.decoding = 'async'; im.src = d[0]; im.style.objectPosition = (window.innerWidth <= 900 && d[3]) || d[1]; return im; }
  function uneCap(h, i) {
    var c = h.querySelector('.hr-c'), d = UNES[i]; put(c, d[2][uneLg()]);
    [].forEach.call(h.querySelectorAll('.hr-n button'), function (b, k) { b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  }
  function uneGo(h, i) {
    var im = unePic(i), q = h._q = (h._q || 0) + 1;
    function show() {
      if (h._q !== q || !h.isConnected) return; uneI = i; im.className = 'hr-in'; var sl = h.querySelector('.hr-sl'); sl.appendChild(im); uneCap(h, i); unePlan();
      setTimeout(function () { while (sl.firstChild !== im && im.parentNode === sl) sl.removeChild(sl.firstChild); }, 2100);
    }
    (im.decode ? im.decode() : Promise.resolve()).then(show, function () { if (h._q === q) unePlan(); });
  }
  function unePlan() {
    clearTimeout(uneT); if (uneHold) return;
    uneT = setTimeout(function () { var h = host.querySelector('.hr-f'); if (!h || document.hidden || !h.offsetParent) { unePlan(); return; } uneGo(h, (uneI + 1) % UNES.length); }, 6500);
  }
  function uneBox(h) {
    var sl = el('div', 'hr-sl'), o = h.querySelector('img'), n = el('div', 'hr-n'); h.replaceChild(sl, o); sl.appendChild(unePic(uneI));
    UNES.forEach(function (d, i) { var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', d[2][uneLg()]); b.addEventListener('click', function (e) { e.stopPropagation(); uneHold = true; uneGo(h, i); }); n.appendChild(b); });
    h.appendChild(n); uneCap(h, uneI); unePlan(); return h;
  }
  /* couverture : les autres titres de une, repris au bas de l'image */
  function coverLines(h) {
    var b = h.querySelector('.hr-b'); if (!b || b.querySelector('.hr-l')) return;
    var cards = host.querySelectorAll('.pv-cds a.pv-cd[data-slug]'); if (!cards.length) return;
    var l = el('div', 'hr-l');
    [].slice.call(cards, 0, 4).forEach(function (c) {
      var a = el('a'), k = c.querySelector('.pv-cap.pv-r'), t = c.querySelector('.pv-hl'); a.dataset.slug = c.dataset.slug; a.href = '#';
      a.appendChild(el('span', 'hr-lk', k ? k.textContent : '')); a.appendChild(el('span', 'hr-lt', t ? t.textContent : '')); l.appendChild(a);
    });
    b.appendChild(l);
  }
  function dipBox(slug, k, t, s, m) {
    var d = el('div', 'dp'), tb = el('div', 'dp-t'), inn = el('div', 'dp-in'), mm = el('div', 'dp-m'); d.dataset.of = slug;
    inn.appendChild(el('div', 'dp-k', k)); inn.appendChild(el('h1', 'dp-h', t)); inn.appendChild(el('p', 'dp-s', s));
    mm.appendChild(el('span', 'by', tx().by + ' ' + AUTHOR + ' · ')); mm.appendChild(document.createTextNode(m)); inn.appendChild(mm);
    tb.appendChild(inn); d.appendChild(tb);
    var f = el('figure', 'dp-i'); f.appendChild(pic(slug)); f.appendChild(zoomBtn(slug)); var cc = el('figcaption', 'dp-c'), c1 = cartel(slug); if (c1) cc.appendChild(put(el('span'), c1)); cc.appendChild(el('span', '', MET)); f.appendChild(cc); d.appendChild(f); return d;
  }
  function hero() {
    var ct = host.querySelector('.pv-ct'); if (!ct) return;
    var gr = ct.querySelector('.pv-gr'), lw = host.querySelector('.pv-lw'), ar = ct.querySelector('.pv-ar');
    if (gr && lw) {
      var h = ct.querySelector('.hr-f'), la = lw.querySelector('a[data-slug]'), slug = la && la.dataset.slug;
      if (!h && slug && IM[slug]) {
        var k = lw.querySelector('.pv-r'), t = lw.querySelector('.pv-lh'), sd = lw.querySelector('.pv-sd .pv-w') || lw.querySelector('.pv-sd');
        h = heroBox('hr-f', slug, k ? k.textContent : '', t ? t.textContent : '', sd ? sd.textContent : '', true); uneBox(h); ct.insertBefore(h, gr);
      }
      if (h) {
        coverLines(h);
        if (on[19] && window.innerWidth > 900) { if (h.parentNode !== gr) gr.insertBefore(h, gr.firstChild); unbleed(h); }
        else { if (h.parentNode !== ct) ct.insertBefore(h, gr); if (on[18] || on[19] || on[28]) bleed(h, ct, !!on[28]); }
      }
    }
    if (ar) {
      var as = curSlug(ar); if (!as || !IM[as]) return;
      var ak = ar.querySelector('.pv-r'), at = ar.querySelector('.pv-at'), ad = ar.querySelector('.pv-asd'), am = ar.querySelector('.pv-am .pv-dim');
      var kk = ak ? ak.textContent : '', tt = at ? at.textContent : '', ss = ad ? ad.textContent : '';
      var ah = ct.querySelector('.hr-a'), dp = ct.querySelector('.dp');
      if (!ah) { ah = heroBox('hr-a', as, kk, tt, ss, false); ct.insertBefore(ah, ar); }
      if (!dp) { dp = dipBox(as, kk, tt, ss, am ? am.textContent : ''); ct.insertBefore(dp, ar); }
      var rg = ct.querySelector('.rg'); if (!rg) { rg = regBox(as); ct.insertBefore(rg, ar); }
      if (on[23]) bleed(ah, ct, false);
      if (on[33]) bleedDp(dp, ct);
      if (on[36]) fitRg(rg, ct, ar);
    }
  }
  /* l'exergue forme un bloc serré aux lignes égales : nombre de mots par ligne (de signes en chinois) ; si le texte change, la coupe se fait seule */
  var XL = { 'public-luxury': { fr: '33334', en: '34234', it: '32334', zh: '10 3 10 8' },
    'art-deco-india': { fr: '3452', en: '334', it: '3342', zh: '969' },
    'archive': { fr: '423', en: '423', it: '325', zh: '10 9' },
    'lab-grown': { fr: '5241', en: '23231', it: '52212', zh: '10 8 5' },
    'forever': { fr: '3443', en: '563', it: '32332', zh: '4 7 10 11' },
    'inclusion': { fr: '43532', en: '332342', it: '32442', zh: '10 8 10 3' },
    'trust': { fr: '343', en: '333', it: '433', zh: '95' },
    'rarity': { fr: '3333', en: '4334', it: '2334', zh: '10 10' },
    'gold': { fr: '433', en: '433', it: '433', zh: '689' },
    'icon': { fr: '3532322', en: '444334', it: '353233', zh: '10 10 10 6 7' },
    'hand': { fr: '435', en: '354', it: '435', zh: '7 11' },
    'time': { fr: '33222', en: '3423', it: '23222', zh: '5975' },
    'virtues': { fr: '434344', en: '56445', it: '334332', zh: '10 10 7 9' },
    'self-purchase': { fr: '3433', en: '243', it: '43312', zh: '10 7' },
    'purpose': { fr: '44332', en: '6343', it: '5434', zh: '11 4 11' } };
  function vers(slug, q) {
    var b = el('blockquote', 'xg'), t = el('span', 'xg-t'), zh = L() === 'zh', c = (XL[slug] || {})[L()] || '', u = zh ? Array.from(q.trim()) : q.trim().split(/[ \n]+/), n = (c.indexOf(' ') < 0 ? c.split('') : c.split(' ')).map(Number), i = 0;
    b.setAttribute('aria-hidden', 'true'); b.appendChild(t);
    if (n.reduce(function (a, x) { return a + x; }, 0) !== u.length) { t.className += ' xg-w'; t.textContent = q; return b; }
    n.forEach(function (k) {
      var l = u.slice(i, i + k).join(zh ? '' : ' '), m = /^(.*?)([.,，。])$/.exec(l), s = el('span', 'xg-l', m ? m[1] : l); i += k;
      if (m) s.appendChild(el('span', 'xg-p', m[2])); t.appendChild(s); t.appendChild(document.createTextNode(' '));
    });
    return b;
  }
  /* la marge : l'exergue reste présent du paragraphe qui précède à celui qui suit ; sans place à gauche, il revient en retrait dans le texte */
  var xro = null, xrt = null;
  function marge() {
    var t = host.querySelector('.pv-ar .pv-tx'), x = t && t.querySelector('.xg'); if (!x) return;
    if (window.ResizeObserver && xrt !== t) { if (xro) xro.disconnect(); xrt = t; xro = new ResizeObserver(function () { marge(); }); xro.observe(t); }
    var r = t.getBoundingClientRect(), z = r.width / (t.offsetWidth || 1) || 1, ok = r.left >= 245;
    t.classList.toggle('xg-m', ok); if (!ok) return; r = t.getBoundingClientRect();
    var p = x.previousElementSibling, n = x.nextElementSibling, q = n && n.nextElementSibling;
    var a = (p && p.tagName === 'P' ? p : n).getBoundingClientRect(), e = (q && q.tagName === 'P' ? q : n).getBoundingClientRect(), gap = (r.left < 330 ? 36 : 50) * z, w = Math.min(r.left - gap - 16, 320 * z), top = Math.max(146, innerHeight * .23);
    var v = { '--xt': (a.top - r.top) / z + 'px', '--xh': (e.bottom - a.top) / z + 'px', '--xg': gap / z + 'px', '--xw': w / z + 'px', '--xf': Math.min(28.35, w / z / 9).toFixed(2) + 'px', '--xs': top / z + 'px' };
    for (var k in v) if (x.style.getPropertyValue(k) !== v[k]) x.style.setProperty(k, v[k]);
  }
  window.addEventListener('resize', function () { marge(); });
  function article() {
    var ar = host.querySelector('.pv-ar'); root.classList.toggle('art', !!ar); if (!ar) { root.style.removeProperty('--pgc'); return; }
    var d = DATA[L()], slug = curSlug(ar); if (!d || !slug) return;
    var e = d.by[slug], t = tx(), txb = ar.querySelector('.pv-tx'), am = ar.querySelector('.pv-am'), rf = ar.querySelector('.pv-rf');
    ar.dataset.rb = e.rubric; root.style.setProperty('--pgc', on[30] ? RB[e.rubric] || '#A12C1C' : '#A12C1C');
    if (txb && IM[slug] && !ar.querySelector('.ah') && !ar.querySelector('.pv-fg')) {
      var f = el('figure', 'ah'); f.appendChild(pic(slug)); f.appendChild(put(el('figcaption'), credit(slug) + '.')); ar.insertBefore(f, txb);
    }
    if (am && !am.querySelector('.by')) am.insertBefore(el('span', 'by', t.by + ' ' + AUTHOR), am.firstChild);
    if (am && !am.querySelector('.sh')) {
      var u = SITE + slug, ti = ty(e.title), sh = el('span', 'sh');
      sh.appendChild(el('b', '', t.share));
      var cp = el('button', '', t.copy); cp.type = 'button';
      cp.addEventListener('click', function () { try { navigator.clipboard.writeText(u).then(function () { cp.textContent = t.copied; }, function () {}); } catch (x) {} });
      sh.appendChild(cp);
      [['LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(u)], ['X', 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(ti)], [t.mail, 'mailto:?subject=' + encodeURIComponent(ti) + '&body=' + encodeURIComponent(u)]].forEach(function (x) { var a = el('a', '', x[0]); a.href = x[1]; a.target = '_blank'; a.rel = 'noopener'; sh.appendChild(a); });
      am.appendChild(sh);
    }
    /* 34 : l'exergue, en italique dans la marge, accompagne le paragraphe d'où il est tiré */
    if (txb && !txb.querySelector('.xg') && XG[slug]) {
      var x = XG[slug], ps = [].filter.call(txb.children, function (c) { return c.tagName === 'P'; }), ss = sents(e.paras[x[0]], L() === 'zh');
      if (ps.length === e.paras.length && ss.length === x[2] && ss[x[1]]) { txb.insertBefore(vers(slug, ty(ss[x[1]])), ps[x[0]]); marge(); }
    }
    /* 35 : la signature ferme l'essai, après les sources */
    if (!ar.querySelector('.sg')) {
      var sg = el('div', 'sg'), who = el('div'), lk = el('a', '', 'difiorini.com');
      who.appendChild(el('div', 'sg-n', AUTHOR)); who.appendChild(el('div', 'sg-r', t.role)); sg.appendChild(who);
      lk.href = 'https://difiorini.com'; lk.target = '_blank'; lk.rel = 'noopener'; sg.appendChild(lk);
      var anchor = rf || txb; if (anchor) anchor.parentNode.insertBefore(sg, anchor.nextSibling);
    }
    /* 40 : la carte qui accompagne le lien de l'essai quand il est partagé */
    if (!ar.querySelector('.shc')) {
      var sc = el('div', 'shc'), sch = el('div', 'pv-sec pv-cap'), post = el('div', 'shc-p'), card = el('div', 'shc-i'), bx = el('div', 'shc-b'), meta = el('div', 'shc-m');
      sch.appendChild(el('span', 'pv-sl', t.sc[0])); sc.appendChild(sch);
      card.appendChild(pic(slug)); card.appendChild(el('span', 'shc-w', 'The Art of Adornment'));
      bx.appendChild(el('span', 'shc-k', rubric(e.rubric))); bx.appendChild(el('span', 'shc-t', ty(e.title))); card.appendChild(bx);
      meta.appendChild(el('b', '', ty(e.title) + ' · The Art of Adornment')); meta.appendChild(el('span', '', 'voyagedanslecristal.github.io'));
      post.appendChild(card); post.appendChild(meta); sc.appendChild(post); sc.appendChild(el('div', 'shc-n', t.sc[1]));
      var after = ar.querySelector('.sg') || rf || txb; if (after) after.parentNode.insertBefore(sc, after.nextSibling);
    }
    if (!ar.querySelector('.rl')) {
      var o = d.order, list = o.filter(function (s) { return s !== slug && d.by[s].rubric === e.rubric; }), i = o.indexOf(slug);
      for (var n = 1; list.length < 3 && n < o.length; n++) { var s2 = o[(i + n) % o.length]; if (s2 !== slug && list.indexOf(s2) < 0) list.push(s2); }
      var rl = el('div', 'rl'), hd = el('div', 'pv-sec pv-cap'); hd.appendChild(el('span', 'pv-sl', t.next)); rl.appendChild(hd);
      var g = el('div', 'rl-g');
      list.slice(0, 3).forEach(function (s) {
        var e2 = d.by[s], a = el('a', 'rl-c'); a.dataset.slug = s; a.href = '#';
        if (IM[s]) { var w = el('span'); w.appendChild(pic(s)); a.appendChild(w); }
        a.appendChild(el('div', 'rl-k', rubric(e2.rubric))); a.appendChild(el('div', 'rl-t', ty(e2.title))); a.appendChild(el('div', 'rl-d', ty(e2.dek))); g.appendChild(a);
      });
      rl.appendChild(g); ar.appendChild(rl);
    }
  }
  var LANG = '', sl = el('span', 'hd-sl'), heroT = 0, wasSc = false;
  (function () { var b = nav.querySelector('.hd-s'); if (b) b.appendChild(sl); })();
  function dress() {
    if (LANG !== L()) { LANG = L(); mgSec = ''; root.classList.toggle('zh', LANG === 'zh'); sl.textContent = tx().som; }
    if (!DATA[L()]) { load(L(), dress); }
    foot(); thumbs(); figures(); frise(); atlas(); phrase(); gallery(); letter(); wordmark(); hero(); wides(); article(); tagRubrics(); scrolled();
    if (rp.classList.contains('open')) { if (rpLang !== L()) rpOpen(rpSec); navMark(); }
    clearTimeout(heroT); heroT = setTimeout(function () { hero(); wides(); }, 340);   /* l'en-tête finit de se déployer : les grandes images se recalent */
  }

  /* ---------- 20 : menu déroulant ---------- */
  var mg = el('div', 'mg'), mgT = 0, mgSec = '';
  nav.appendChild(mg);
  function mgShow(sec) {
    var d = DATA[L()]; if (!on[20] || !d || window.innerWidth <= 900 || rp.classList.contains('open')) return;
    if (sec !== mgSec) {
      mgSec = sec; mg.innerHTML = ''; var g = el('div', 'mg-g');
      d.order.filter(function (s) { return d.by[s].rubric === sec; }).slice(0, 3).forEach(function (s) {
        var e = d.by[s], c = el('div', 'mg-c'); c.setAttribute('role', 'link'); c.tabIndex = 0; c.dataset.open = s; c.dataset.rb = e.rubric;
        if (IM[s]) c.appendChild(pic(s)); c.appendChild(el('div', 'mg-t', ty(e.title))); c.appendChild(el('div', 'mg-d', ty(e.dek))); g.appendChild(c);
      });
      mg.appendChild(g);
    }
    mg.classList.add('open'); scrolled();
  }
  function mgHide() { if (mg.classList.contains('open')) { mg.classList.remove('open'); scrolled(); } }
  nav.addEventListener('mouseover', function (ev) {
    var a = ev.target.closest && ev.target.closest('.hd-2 a'); clearTimeout(mgT);
    if (a && a.dataset.sec) mgT = setTimeout(function () { mgShow(a.dataset.sec); }, 110);
    else if (a || (ev.target.closest && ev.target.closest('.hd-1'))) mgT = setTimeout(mgHide, 160);
  });
  nav.addEventListener('mouseleave', function () { clearTimeout(mgT); mgT = setTimeout(mgHide, 200); });
  nav.addEventListener('focusin', function (ev) { var a = ev.target.closest && ev.target.closest('.hd-2 a'); if (a && a.dataset.sec) mgShow(a.dataset.sec); });
  function mgGo(ev) { var c = ev.target.closest && ev.target.closest('.mg-c'); if (!c || (ev.type === 'keydown' && ev.key !== 'Enter')) return; mgHide(); openSlug(c.dataset.open); window.scrollTo(0, 0); }
  mg.addEventListener('click', mgGo); mg.addEventListener('keydown', mgGo);
  nav.addEventListener('click', function (ev) { if (ev.target.closest && ev.target.closest('.hd-2 a,.hd-t')) mgHide(); setTimeout(scrolled, 0); });

  /* ---------- 31 : sommaire et recherche plein écran ---------- */
  var so = el('div', 'so'), soBack = null; so.setAttribute('role', 'dialog'); so.setAttribute('aria-modal', 'true'); document.body.appendChild(so);
  function fold(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/’/g, "'"); }
  function foldMap(s) { var f = '', map = []; for (var i = 0; i < s.length; i++) { var c = fold(s[i]); for (var j = 0; j < c.length; j++) { f += c[j]; map.push(i); } } return [f, map]; }
  function search(query) {
    var d = DATA[L()], toks = fold(query).split(/\s+/).filter(Boolean), out = [];
    d.order.forEach(function (slug, pos) {
      var e = d.by[slug]; if (!e.hay) e.hay = [fold(ty(e.title)), fold(ty(e.dek)), fold(ty(e.standfirst)), fold(ty(e.paras.join(' ')))];
      var score = 0, ok = toks.every(function (k) { var s = (e.hay[0].indexOf(k) >= 0 ? 8 : 0) + (e.hay[1].indexOf(k) >= 0 ? 3 : 0) + (e.hay[2].indexOf(k) >= 0 ? 2 : 0) + (e.hay[3].indexOf(k) >= 0 ? 1 : 0); score += s; return s > 0; });
      if (ok) out.push([score, -pos, slug]);
    });
    return [out.sort(function (a, b) { return b[0] - a[0] || b[1] - a[1]; }).map(function (x) { return x[2]; }), toks];
  }
  /* l'extrait : le passage où le mot paraît, le mot surligné */
  function excerpt(e, toks) {
    var out = el('span', 'so-e'), srcs = [ty(e.paras.join(' ')), ty(e.standfirst), ty(e.dek)], i, k;
    for (i = 0; i < srcs.length; i++) {
      var fm = foldMap(srcs[i]), at = -1, len = 0;
      for (k = 0; k < toks.length && at < 0; k++) { at = fm[0].indexOf(toks[k]); len = toks[k].length; }
      if (at < 0) continue;
      var a = fm[1][at], b = fm[1][at + len - 1] + 1, from = Math.max(0, a - 80), to = Math.min(srcs[i].length, b + 120);
      while (from > 0 && /\S/.test(srcs[i][from - 1])) from--; while (to < srcs[i].length && /\S/.test(srcs[i][to])) to++;
      out.appendChild(document.createTextNode((from > 0 ? '… ' : '') + srcs[i].slice(from, a))); out.appendChild(el('mark', '', srcs[i].slice(a, b)));
      out.appendChild(document.createTextNode(srcs[i].slice(b, to) + (to < srcs[i].length ? ' …' : ''))); return out;
    }
    out.textContent = ty(e.dek); return out;
  }
  function soFill(body, query) {
    var t = tx(), d = DATA[L()]; body.innerHTML = ''; query = (query || '').trim();
    if (!query) {
      body.appendChild(el('div', 'so-h', t.som));
      var g = el('div', 'so-g'), cols = {};
      d.order.forEach(function (slug) {
        var e = d.by[slug], c = cols[e.rubric];
        if (!c) { c = cols[e.rubric] = el('div', 'so-col'); c.dataset.rb = e.rubric; c.appendChild(el('h3', '', rubric(e.rubric))); g.appendChild(c); }
        var a = el('a'); a.dataset.open = slug; a.href = '#'; a.appendChild(el('span', 'so-t', ty(e.title))); a.appendChild(el('span', 'so-d', ty(e.dek))); c.appendChild(a);
      });
      body.appendChild(g); return;
    }
    var r = search(query), list = el('div', 'so-r');
    body.appendChild(el('div', 'so-n', r[0].length ? t.res(r[0].length) : t.none));
    r[0].forEach(function (slug) {
      var e = d.by[slug], a = el('a'), w = el('span'); a.dataset.open = slug; a.dataset.rb = e.rubric; a.href = '#';
      if (IM[slug]) a.appendChild(pic(slug)); else a.appendChild(el('span'));
      w.appendChild(el('span', 'so-k', rubric(e.rubric))); w.appendChild(el('span', 'so-t', ty(e.title))); w.appendChild(excerpt(e, r[1])); a.appendChild(w); list.appendChild(a);
    });
    body.appendChild(list);
  }
  function lock() { root.style.overflow = so.classList.contains('open') || vw.classList.contains('open') || rp.classList.contains('open') ? 'hidden' : ''; }
  function soClose() { if (!so.classList.contains('open')) return; so.classList.remove('open'); lock(); if (soBack && soBack.focus) soBack.focus(); }
  function soOpen() {
    if (!DATA[L()]) { load(L(), soOpen); return; }
    var t = tx(), inn = el('div', 'so-in'), top = el('div', 'so-top'), x = el('button', 'so-x', t.close), q = el('input', 'so-q'), body = el('div');
    so.innerHTML = ''; so.setAttribute('aria-label', t.som);
    top.appendChild(el('div', 'so-w', 'The Art of Adornment')); x.type = 'button'; x.addEventListener('click', soClose); top.appendChild(x); inn.appendChild(top);
    q.type = 'search'; q.placeholder = t.find; q.setAttribute('aria-label', t.find); q.autocomplete = 'off'; q.spellcheck = false; inn.appendChild(q); inn.appendChild(body); so.appendChild(inn);
    q.addEventListener('input', function () { soFill(body, q.value); });
    q.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); var a = body.querySelector('.so-r a'); if (a) a.click(); } });
    soFill(body, ''); soBack = document.activeElement; so.classList.add('open'); so.scrollTop = 0; lock(); q.focus();
  }
  so.addEventListener('click', function (ev) { var a = ev.target.closest && ev.target.closest('a[data-open]'); if (!a) return; ev.preventDefault(); soClose(); openSlug(a.dataset.open); window.scrollTo(0, 0); });
  document.addEventListener('keydown', function (ev) {
    if (vw.classList.contains('open')) {
      if (ev.key === 'Escape') vwClose(); else if (ev.key === 'ArrowRight') vwShow(vwAt + 1); else if (ev.key === 'ArrowLeft') vwShow(vwAt - 1);
      return;
    }
    if (ev.key === 'Escape') { if (so.classList.contains('open')) soClose(); else rpClose(); }
  });
  nav.addEventListener('click', function (ev) {
    var t = ev.target.closest && ev.target.closest('[data-find]'); if (!t || !on[31]) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); menu.classList.remove('open'); soOpen();
  }, true);

  /* ---------- 37 : visionneuse plein écran ---------- */
  var vw = el('div', 'vw'), vwAt = 0, vwBack = null, vwEl = null; vw.setAttribute('role', 'dialog'); vw.setAttribute('aria-modal', 'true'); document.body.appendChild(vw);
  function vwList() { var d = DATA[L()]; return d ? d.order.filter(function (k) { return IM[k]; }) : []; }
  function vwBuild() {
    var t = tx(), top = el('div', 'vw-top'), st = el('div', 'vw-st'), cap = el('div', 'vw-c'), o = { n: el('span', 'vw-n'), x: el('button', 'vw-x', t.close), pb: el('button', 'vw-a', '←'), nb: el('button', 'vw-a', '→'), fig: el('figure', 'vw-f'), im: new Image(),
      ca: el('span', 'vw-ca'), ct: el('span', 'vw-ct'), cd: el('span', 'vw-cd'), lk: el('a', 'vw-l'), k: el('span', 'vw-lk'), lt: el('span', 'vw-lt'), lr: el('span', 'vw-lr', t.vwr + ' →') };
    vw.innerHTML = ''; vw.setAttribute('aria-label', t.vwz);
    o.x.type = o.pb.type = o.nb.type = 'button'; o.pb.setAttribute('aria-label', t.prev); o.nb.setAttribute('aria-label', t.nxt);
    o.x.addEventListener('click', vwClose); o.pb.addEventListener('click', function () { vwShow(vwAt - 1); }); o.nb.addEventListener('click', function () { vwShow(vwAt + 1); });
    top.appendChild(o.n); top.appendChild(o.x); o.fig.appendChild(o.im); st.appendChild(o.pb); st.appendChild(o.fig); st.appendChild(o.nb);
    o.lk.href = '#'; o.lk.appendChild(o.k); o.lk.appendChild(o.lt); o.lk.appendChild(o.lr);
    cap.appendChild(o.ca); cap.appendChild(o.ct); cap.appendChild(o.cd); cap.appendChild(o.lk);
    vw.appendChild(top); vw.appendChild(st); vw.appendChild(cap); vwEl = o; vwEl.lang = L();
  }
  function vwShow(i) {
    var list = vwList(), d = DATA[L()]; if (!list.length) return; if (!vwEl || vwEl.lang !== L()) vwBuild();
    vwAt = (i + list.length) % list.length; var slug = list[vwAt], e = d.by[slug], w = work(slug), o = vwEl;
    o.n.textContent = (vwAt < 9 ? '0' : '') + (vwAt + 1) + ' / ' + list.length;
    o.im.src = IM[slug][0].replace('met-', 'grand-'); o.im.alt = cartel(slug);
    o.ca.textContent = w && w.a ? w.a : ''; o.ct.textContent = w ? w.t : ''; put(o.cd, (w ? w.d + ' · ' : '') + MET);
    o.lk.dataset.open = slug; o.lk.dataset.rb = e.rubric; o.k.textContent = rubric(e.rubric); o.lt.textContent = ty(e.title);
  }
  function vwOpen(slug) {
    if (!DATA[L()]) { load(L(), function () { vwOpen(slug); }); return; }
    var i = vwList().indexOf(slug); vwBack = document.activeElement; vw.classList.add('open'); lock(); vwShow(i < 0 ? 0 : i); vwEl.x.focus();
  }
  function vwClose() { if (!vw.classList.contains('open')) return; vw.classList.remove('open'); lock(); if (vwBack && vwBack.focus) vwBack.focus(); }
  vw.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[data-open]');
    if (a) { ev.preventDefault(); var to = a.dataset.open; vwClose(); openSlug(to); window.scrollTo(0, 0); return; }
    if (ev.target === vw || ev.target.classList.contains('vw-st') || ev.target.classList.contains('vw-f')) vwClose();
  });
  /* ce qui ouvre la visionneuse : les boutons d'agrandissement, les images de la galerie, la figure de l'essai */
  document.addEventListener('click', function (ev) {
    var t = ev.target; if (!on[37] || !t.closest) return;
    var z = t.closest('[data-zoom]'), g = !z && t.closest('.gl-i'), f = !z && !g && (t.closest('#host .ah') || (t.tagName === 'IMG' && t.closest('#host .pv-ar .pv-fg'))), slug = '';
    if (z) slug = z.dataset.zoom; else if (g) { var c = g.closest('[data-slug]'); slug = c ? c.dataset.slug : ''; } else if (f) { var ar = host.querySelector('.pv-ar'); slug = ar ? curSlug(ar) : ''; }
    if (!slug) return; ev.preventDefault(); ev.stopPropagation(); vwOpen(slug);
  }, true);

  /* ---------- 39 : pages de rubrique ---------- */
  var rp = el('div', 'rp'), rpSec = '', rpLang = ''; document.body.appendChild(rp);
  function navMark() { [].forEach.call(nav.querySelectorAll('.hd-2 a'), function (a) { a.classList.toggle('on', a.dataset.sec === rpSec); }); }
  function rpPlace() { if (!rp.classList.contains('open')) return; rp.style.top = Math.round(nav.getBoundingClientRect().height) + 'px'; rp.style.setProperty('--hx', getComputedStyle(nav).getPropertyValue('--hx') || '16px'); }
  function rpClose() {
    if (!rp.classList.contains('open')) return; rp.classList.remove('open'); rpSec = ''; lock();
    window.dispatchEvent(new Event('scroll'));                 /* l'en-tête retrouve la rubrique de la page */
  }
  function rpOpen(sec) {
    var d = DATA[L()]; if (!d) { load(L(), function () { rpOpen(sec); }); return; }
    var list = d.order.filter(function (k) { return d.by[k].rubric === sec; }); if (!list.length) return;
    var t = tx(), inn = el('div', 'rp-in'), hd = el('header', 'rp-h'), lead = d.by[list[0]], la = el('a', 'rp-l'), li = el('span', 'rp-li'), lx = el('span', 'rp-lx'), g = el('div', 'rp-g'), ot = el('nav', 'rp-o');
    hd.appendChild(el('div', 'rp-k', t.res(list.length))); hd.appendChild(el('h1', 'rp-t', rubric(sec))); inn.appendChild(hd);
    la.dataset.open = lead.slug; la.href = '#'; if (IM[lead.slug]) li.appendChild(pic(lead.slug, true)); la.appendChild(li);
    lx.appendChild(el('span', 'rp-lt', ty(lead.title))); lx.appendChild(el('span', 'rp-ls', ty(lead.standfirst || lead.dek))); lx.appendChild(el('span', 'rp-lr', t.vwr + ' →')); la.appendChild(lx); inn.appendChild(la);
    list.slice(1).forEach(function (k) {
      var e = d.by[k], a = el('a', 'rp-c'), ci = el('span', 'rp-ci'); a.dataset.open = k; a.href = '#'; if (IM[k]) ci.appendChild(pic(k)); a.appendChild(ci);
      a.appendChild(el('span', 'rp-ct', ty(e.title))); a.appendChild(el('span', 'rp-cd', ty(e.dek))); g.appendChild(a);
    });
    inn.appendChild(g);
    ot.appendChild(el('span', '', t.rpo));
    [].forEach.call(nav.querySelectorAll('.hd-2 a[data-sec]'), function (a) { if (a.dataset.sec === sec) return; var o = el('a', '', a.textContent); o.dataset.sec = a.dataset.sec; o.dataset.rb = a.dataset.sec; o.href = '#'; ot.appendChild(o); });
    inn.appendChild(ot);
    vwClose(); soClose(); window.scrollTo(0, 0);
    rpSec = sec; rpLang = L(); rp.dataset.rb = sec; rp.setAttribute('aria-label', rubric(sec)); rp.innerHTML = ''; rp.appendChild(inn); rp.classList.add('open'); rp.scrollTop = 0; lock();
    scrolled(); rpPlace(); navMark(); setTimeout(function () { rpPlace(); navMark(); }, 320);
  }
  rp.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a'); if (!a) return; ev.preventDefault();
    if (a.dataset.open) { var to = a.dataset.open; rpClose(); openSlug(to); window.scrollTo(0, 0); } else if (a.dataset.sec) rpOpen(a.dataset.sec);
  });
  nav.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('.hd-2 a,.hd-m a,a.hd-t'); if (!a) return;
    if (a.dataset.sec && on[39]) { ev.preventDefault(); ev.stopImmediatePropagation(); menu.classList.remove('open'); mgHide(); rpOpen(a.dataset.sec); return; }
    rpClose();                                                 /* « À la une » ou le titre : la une reprend */
  }, true);

  /* ---------- peinture, défilement, application ---------- */
  function paint() {
    var v = BG[bg]; root.classList.toggle('fx', !!v);
    if (v) { root.style.setProperty('--pp', v[0]); root.style.setProperty('--mt', v[1]); } else { root.style.removeProperty('--pp'); root.style.removeProperty('--mt'); }
  }
  function scrolled() {
    /* en-tête replié : la classe nav-scrolled prévient la page, qui garde alors sa marge haute au lieu de sauter */
    var sc = window.scrollY > 140; nav.classList.toggle('sc', sc); nav.classList.toggle('nav-scrolled', sc);
    if (sc !== wasSc) { wasSc = sc; if (on[36] && isArt()) { setTimeout(hero, 20); setTimeout(hero, 300); } }   /* l'œuvre en regard suit la hauteur de l'en-tête */
    if (on[22] && root.classList.contains('art')) { var m = document.documentElement.scrollHeight - window.innerHeight; pg.style.width = (m > 0 ? Math.min(100, 100 * window.scrollY / m) : 0) + '%'; }
    /* couverture : l'en-tête se pose sur l'image en haut de page et reprend le papier dès que la page défile */
    var ov = overActive() && !rp.classList.contains('open'), h = ov && host.querySelector('.hr-f'); root.classList.toggle('ovh', !!h);
    nav.classList.toggle('ov', !!h && window.scrollY < 28 && !menu.classList.contains('open') && !mg.classList.contains('open'));
  }
  /* les étoiles du fond : un point d'or s'allume puis s'éteint, à intervalle régulier, hors du module pour ne rien recomposer */
  var sky = el('div', 'sky'), skyN = 0, skyC = [];
  document.body.appendChild(sky);
  setInterval(function () {
    if (GSET.st === '0' || RM || document.hidden) return;
    if (!skyC.length) { for (var i = 0; i < 24; i++) skyC.push(i); skyC.sort(function () { return Math.random() - .5; }); }
    var c = skyC.pop(), s = el('i'); s.style.left = ((c % 6 + .12 + Math.random() * .76) / 6 * 100).toFixed(2) + '%'; s.style.top = ((Math.floor(c / 6) + .12 + Math.random() * .76) / 4 * 100).toFixed(2) + '%';
    s.style.setProperty('--z', (.7 + Math.random() * .6).toFixed(2)); if (skyN++ % 3 === 0) s.className = 'r'; sky.appendChild(s); setTimeout(function () { s.remove(); }, 4300);
  }, 640);
  /* la souris : une forme dessinée, pleine sur ce qui se clique */
  (function () {
    var A = '%23A12C1C', K = '%2326221E', C = '%23F6F0E4', G = '%23B08A3C';
    var svg = function (b) { return "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E" + b + "%3C/svg%3E\") 16 16"; };
    var p = function (d, st, f, w) { return "%3Cpath d='" + d + "' fill='" + (f || 'none') + "' stroke='" + st + "' stroke-width='" + (w || 1.3) + "' stroke-linejoin='round'/%3E"; };
    var c = function (r, st, f, w) { return "%3Ccircle cx='16' cy='16' r='" + r + "' fill='" + (f || 'none') + "' stroke='" + st + "' stroke-width='" + (w || 1.3) + "'/%3E"; };
    var LZ = 'M16 6 26 16 16 26 6 16Z', BR = 'M11 4h10l7 7v10l-7 7H11l-7-7V11Z', BT = 'M12.5 8.5h7l4 4v7l-4 4h-7l-4-4v-7Z', BL = 'M11 4l1.5 4.5M21 4l-1.5 4.5M28 11l-4.500 1.5M28 21l-4.500-1.5M21 28l-1.5-4.500M11 28l1.5-4.500M4 21l4.500-1.5M4 11l4.500 1.5', ST = 'M16 2.500Q17.3 14.700 29.500 16 17.300 17.300 16 29.500 14.700 17.300 2.500 16 14.700 14.700 16 2.500Z';
    var defs = {
      a: [p(LZ, C, 'none', 3.4) + p(LZ, A) + c(1.3, 'none', A, 0), p(LZ, C, 'none', 3.4) + p(LZ, A, A)],
      b: [c(9.5, C, 'none', 3.4) + c(9.5, K, 'none', 1.2) + c(1.4, 'none', K, 0), c(11, C, 'none', 3.4) + c(11, A, A + "' fill-opacity='.22", 1.3) + c(1.6, 'none', A, 0)],
      c: [p(BR, C, 'none', 3.2) + p(BR, K, C + "' fill-opacity='.55", 1) + p(BT, K, 'none', .9) + p(BL, K, 'none', .8), p(BR, C, 'none', 3.2) + p(BR, A, C + "' fill-opacity='.7", 1.1) + p(BT, A, A + "' fill-opacity='.3", .9) + p(BL, A, 'none', .8)],
      d: [p(ST, C, 'none', 3) + p(ST, K, K, .6), p(ST, C, 'none', 3) + p(ST, A, G, .9)]
    }, css = '';
    Object.keys(defs).forEach(function (k) {
      css += 'html.cu-' + k + ',html.cu-' + k + ' #host,html.cu-' + k + ' #host *{cursor:' + svg(defs[k][0]) + ',auto}';
      css += 'html.cu-' + k + ' #host a,html.cu-' + k + ' #host a *,html.cu-' + k + ' #host button,html.cu-' + k + ' #host button *,html.cu-' + k + ' #host [role=button],html.cu-' + k + ' #host .ft-st,html.cu-' + k + ' #host .ft-r,html.cu-' + k + ' #host .ft-r *,html.cu-' + k + ' #host [data-slug],html.cu-' + k + ' #host [data-slug] *{cursor:' + svg(defs[k][1]) + ',pointer}';
    });
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  })();
  (function () { var rs2 = document.createElementNS(SVGNS, 'svg'); rs2.setAttribute('width', '0'); rs2.setAttribute('height', '0'); rs2.style.cssText = 'position:absolute;left:-9px;top:-9px';
    rs2.innerHTML = '<filter id="taoa-rel" x="-4%" y="-6%" width="108%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="3" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0" result="n0"/><feGaussianBlur in="n0" stdDeviation=".9" result="na"/><feGaussianBlur in="SourceAlpha" stdDeviation="1.9" result="sa"/><feComposite in="na" in2="sa" operator="arithmetic" k1="0.62" k2="0" k3="0.5" k4="0" result="h"/><feDiffuseLighting in="h" surfaceScale="3.6" diffuseConstant="1.19" lighting-color="#FCF8F0" result="lit"><feDistantLight azimuth="225" elevation="54"/></feDiffuseLighting><feComposite in="lit" in2="SourceAlpha" operator="in" result="land"/><feGaussianBlur in="SourceAlpha" stdDeviation="2.200" result="sb"/><feOffset in="sb" dx="2.600" dy="3.200" result="so"/><feFlood flood-color="#6A5843" flood-opacity=".4"/><feComposite in2="so" operator="in" result="sh"/><feGaussianBlur in="SourceAlpha" stdDeviation=".8" result="hb"/><feOffset in="hb" dx="-1.200" dy="-1.400" result="ho"/><feFlood flood-color="#FFFFFF" flood-opacity=".95"/><feComposite in2="ho" operator="in" result="hl"/><feMerge><feMergeNode in="sh"/><feMergeNode in="hl"/><feMergeNode in="land"/></feMerge></filter>';
    document.body.appendChild(rs2);
    var cr = document.createElementNS(SVGNS, 'svg'); cr.setAttribute('width', '0'); cr.setAttribute('height', '0'); cr.style.cssText = 'position:absolute;left:-9px;top:-9px';
    cr.innerHTML = '<filter id="taoa-cray" x="-3%" y="-10%" width="106%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.35" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 3.4 0 0 0 -.95" result="ga"/><feComposite in="d" in2="ga" operator="in"/></filter><filter id="taoa-ink" x="-3%" y="-10%" width="106%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="2" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter>';
    document.body.appendChild(cr); })();
  /* les images au survol : loupe, onde, filet d'or ou éclats, joués dans un calque posé sur la page */
  (function () {
    if (!FINE) return;
    var ov = el('div', 'fxo'), cur = null, mode = '', raf = 0, lens = null, lim = null, tm = [];
    document.body.appendChild(ov);
    var fs = document.createElementNS(SVGNS, 'svg'); fs.setAttribute('width', '0'); fs.setAttribute('height', '0'); fs.style.cssText = 'position:absolute;left:-9px;top:-9px';
    fs.innerHTML = '<filter id="taoa-onde" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.024" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
    document.body.appendChild(fs); var tb = fs.querySelector('feTurbulence'), dm = fs.querySelector('feDisplacementMap');
    var stop = function () { if (!cur) return; if (mode === 'b') cur.style.filter = ''; cur = null; cancelAnimationFrame(raf); tm.forEach(clearTimeout); tm = []; ov.className = 'fxo'; ov.textContent = ''; lens = null; };
    var place = function () { var r = cur.getBoundingClientRect(); ov.style.left = r.left + 'px'; ov.style.top = r.top + 'px'; ov.style.width = r.width + 'px'; ov.style.height = r.height + 'px'; return r; };
    var star = 'M10 0Q10.900 9.100 20 10 10.900 10.900 10 20 9.100 10.900 0 10 9.100 9.100 10 0Z';
    var start = function (im) {
      stop(); mode = GSET.im; if (mode === '0') return; cur = im; var r = place(); ov.className = 'fxo on m' + mode;
      if (mode === 'a') { lens = el('div', 'fxl'); lim = new Image(); lim.alt = ''; lim.src = im.currentSrc || im.src; var cs = getComputedStyle(im); lim.style.objectFit = cs.objectFit; lim.style.objectPosition = cs.objectPosition; lens.appendChild(lim); lens.appendChild(el('i', 'ft-gl')); ov.appendChild(lens); }
      if (mode === 'b') { im.style.filter = 'url(#taoa-onde)'; var t0 = performance.now(); (function go(now) { if (cur !== im) return; var p = Math.min(1, (now - t0) / 1700), e = 1 - p; dm.setAttribute('scale', (34 * e * e).toFixed(2)); tb.setAttribute('baseFrequency', (.008 + .004 * p).toFixed(4) + ' ' + (.024 - .01 * p).toFixed(4)); if (p < 1) raf = requestAnimationFrame(go); else im.style.filter = ''; })(t0); }
      if (mode === 'c') { ov.innerHTML = '<svg><rect class="f1" x="9.500" y="9.500" width="' + Math.max(1, r.width - 19) + '" height="' + Math.max(1, r.height - 19) + '" pathLength="1"/><rect class="f2" x="14.500" y="14.500" width="' + Math.max(1, r.width - 29) + '" height="' + Math.max(1, r.height - 29) + '" pathLength="1"/></svg>'; }
      if (mode === 'd') { for (var i = 0; i < 6; i++) (function (i) { tm.push(setTimeout(function () { if (cur !== im) return; var s = el('span', 'fxs'), z = 12 + Math.random() * 16; s.style.left = (8 + Math.random() * 84) + '%'; s.style.top = (8 + Math.random() * 84) + '%'; s.style.width = s.style.height = z.toFixed(0) + 'px'; s.innerHTML = '<svg viewBox="0 0 20 20"><path d="' + star + '"/></svg>'; ov.appendChild(s); }, i * 230)); })(i); }
    };
    host.addEventListener('pointerover', function (ev) {
      var im = ev.target; if (ev.pointerType !== 'mouse' || !im || im.tagName !== 'IMG' || im === cur) return; if (im.closest('.fz,.at,.ph,.fg') || im.getBoundingClientRect().width < 150) return; start(im);
    });
    host.addEventListener('pointerout', function (ev) { if (cur && ev.target === cur) stop(); });
    host.addEventListener('pointermove', function (ev) {
      if (!cur || mode !== 'a' || !lens) return; var r = place(), R = 74, M = 1.9, x = ev.clientX - r.left, y = ev.clientY - r.top;
      lens.style.transform = 'translate(' + (x - R).toFixed(1) + 'px,' + (y - R).toFixed(1) + 'px)'; lim.style.width = r.width + 'px'; lim.style.height = r.height + 'px'; lim.style.transform = 'translate(' + (R - x * M).toFixed(1) + 'px,' + (R - y * M).toFixed(1) + 'px) scale(' + M + ')'; lens.classList.add('on');
    });
    window.addEventListener('scroll', stop, { passive: true });
  })();

  function apply() {
    for (var i = 2; i <= 42; i++) root.classList.toggle('i' + i, !!on[i]);
    UNE.forEach(function (k) { root.classList.toggle('u' + k, !!on[k]); });
    paint();
    [].forEach.call(bar.querySelectorAll('.tr-p button[data-v]'), function (b) { var m = b.dataset.v.split(':'); b.setAttribute('aria-pressed', VAR[m[0]] === m[1] ? 'true' : 'false'); });
    [].forEach.call(bar.querySelectorAll('.tr-p button[data-g]'), function (b) { var m = b.dataset.g.split(':'); b.setAttribute('aria-pressed', GSET[m[0]] === m[1] ? 'true' : 'false'); });
    GOPT.forEach(function (g) { g[3].forEach(function (o) { root.classList.toggle(g[0] + '-' + o[0], GSET[g[0]] === o[0]); }); });
    [].forEach.call(bar.querySelectorAll('.tr-p button[data-x]'), function (b) { b.setAttribute('aria-pressed', ATX[+b.dataset.x] ? 'true' : 'false'); });
    [].forEach.call(bar.querySelectorAll('.tr-p button[data-y]'), function (b) { b.setAttribute('aria-pressed', FZX[+b.dataset.y] ? 'true' : 'false'); });
    BLOCKS.forEach(function (b) { var e = bar.querySelector('em[data-nm="' + b[0] + '"]'), xl = atxList(); if (e) e.textContent = ' · ' + nameOf(b[0]); });
    bar.querySelector('.tr-s').textContent = 'Choix : ' + chosen();
    dress(); B.align(); scrolled();
    setTimeout(function () { B.align(); window.dispatchEvent(new Event('resize')); hero(); wides(); fitWm(); size(); scrolled(); }, 70);
  }
  new MutationObserver(dress).observe(host, { childList: true, subtree: true });
  window.addEventListener('scroll', scrolled, { passive: true });
  window.addEventListener('resize', function () { setTimeout(function () { hero(); wides(); relay(); fitWm(); size(); scrolled(); rpPlace(); }, 90); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitWm(); hero(); wides(); odM = {}; relay(); });
  panel(); apply();
})();
