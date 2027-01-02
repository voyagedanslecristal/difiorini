/* The Art of Adornment · les pages de rubrique (Héritage vivant, Gemmes, Marchés, Maisons, Homo adornatus) : « l'œuvre en majesté ».
   En tête, à part : le nom de la rubrique sur toute la largeur et sa phrase, fermés par un filet (Laura-Rachel, 2 janvier 2027).
   Dessous, l'œuvre de chaque essai en très grand ; aucune ne passe devant les lettres.
   essai.js ouvre et ferme la page (.rp) ; ce fichier en recompose le contenu. Toujours en clair, jamais en mode soir. Styles : rubrique-page.css.
   Un nouvel essai : l'ajouter à ES, son œuvre à OE, son cartel à CT (français, anglais) et à CX (italien, chinois) ; sans œuvre, la page d'origine reste affichée. */
(function () {
  'use strict';
  var B = window.TAOA, rp = document.querySelector('.rp'); if (!B || !rp || !window.MutationObserver) return;
  var root = document.documentElement, R = 'rubrique/', D = 'une/', calme = matchMedia('(prefers-reduced-motion:reduce)').matches, petit = matchMedia('(max-width:760px)');
  root.classList.add('rqm');
  var ES = { heritage: ['public-luxury', 'art-deco-india', 'archive'], diamonds: ['lab-grown', 'forever', 'inclusion'], markets: ['trust', 'rarity', 'gold'], maisons: ['icon', 'hand', 'time'], clients: ['virtues', 'self-purchase', 'purpose'] };
  /* l'œuvre entière de chaque essai : fichier, largeur, hauteur, hauteur sur la planche (en centièmes de la colonne de la page), genre : d détourée, s détourée et posée sur un filet, t tableau entier */
  var OE = {
    'public-luxury': [D + 'eugenie.webp', 1247, 1351, 58, 's'], 'art-deco-india': [D + 'patiala.webp', 1101, 1203, 52, 's'], archive: [R + 'archive.webp', 0, 0, 60, 'd'],
    'lab-grown': [D + 'v-plume.webp', 319, 830, 62, 'd'], forever: [D + 'pectoral.webp', 2000, 1429, 43, 'd'], inclusion: [D + 'cristal.webp', 1119, 1326, 50, 'd'],
    trust: [R + 'trust.webp', 0, 0, 56, 't'], rarity: [R + 'rarity.webp', 0, 0, 56, 'd'], gold: [D + 'couronne.webp', 1936, 1443, 43, 'd'],
    icon: [D + 'montre.webp', 1031, 1453, 60, 'd'], hand: ['une-pearce-m.webp', 1700, 2213, 58, 't'], time: [D + 'v-urne.webp', 611, 790, 54, 'd'],
    virtues: [D + 'v-intaille.webp', 571, 790, 51, 'd'], 'self-purchase': [D + 'rembrandt.webp', 1300, 1787, 60, 's'], purpose: [D + 'coquillages.webp', 1624, 829, 29, 'd']
  };
  OE.archive[1] = 1147; OE.archive[2] = 1640; OE.rarity[1] = 1240; OE.rarity[2] = 1503; OE.trust[1] = 1679; OE.trust[2] = 1960;
  var MET = 'The Metropolitan Museum of Art, New York';
  var CT = {
    'public-luxury': [['Franz Xaver Winterhalter', 'L’Impératrice Eugénie, 1854, détail'], ['Franz Xaver Winterhalter', 'The Empress Eugénie, 1854, detail']], 'art-deco-india': [['Bhupinder Singh, maharajah de Patiala', 'photographie anonyme, 1911, détail'], ['Bhupinder Singh, Maharaja of Patiala', 'anonymous photograph, 1911, detail']],
    archive: [['Maître P.R.K.', 'Projet de pendentif à l’Amour, 1609'], ['Master P.R.K.', 'Design for a Pendant with Cupid, 1609']], 'lab-grown': [['Broche en plume de paon', 'dernier quart du XIXe siècle'], ['Peacock feather brooch', 'last quarter of the 19th century']],
    forever: [['Pectoral et collier de Sithathoryunet', 'vers 1887-1878 av. J.-C.'], ['Pectoral and Necklace of Sithathoryunet', 'ca. 1887–1878 B.C.']], inclusion: [['Pendentif-amulette, sphère de cristal de roche', 'IVe-Ve siècle'], ['Rock Crystal Amuletic Sphere Pendant', '4th–5th century']],
    trust: [['Petrus Christus', 'Un orfèvre dans son atelier, 1449'], ['Petrus Christus', 'A Goldsmith in his Shop, 1449']], rarity: [['Nicolas Antoine Taunay', 'Grand Collier en Brillants des Srs Boehmer et Bassange, vers 1785'], ['Nicolas Antoine Taunay', 'Grand Collier en Brillants des Srs Boehmer et Bassange, ca. 1785']],
    gold: [['Couronne de lierre en or, art grec', 'IVe-IIIe siècle av. J.-C.'], ['Wreath of ivy and berries, Greek', '4th–3rd century BCE']], icon: [['Wetherell & Janaway', 'Montre, vers 1790'], ['Wetherell & Janaway', 'Watch, ca. 1790']],
    hand: [['Charles Sprague Pearce', 'Le Joaillier arabe, vers 1882'], ['Charles Sprague Pearce', 'The Arab Jeweler, ca. 1882']], time: [['Francis Perigal', 'Montre à répétition, Londres, vers 1770'], ['Francis Perigal', 'Repeating watch, London, ca. 1770']],
    virtues: [['Portrait d’homme, intaille sur améthyste', 'Rome, vers 50-40 av. J.-C.'], ['Portrait of a man, amethyst intaglio', 'Roman, ca. 50–40 BCE']], 'self-purchase': [['Rembrandt', 'Homme au turban, 1632, détail'], ['Rembrandt', 'Man in Oriental Costume, 1632, detail']],
    purpose: [['Collier de coquillages, Venado Beach', 'Ve-Xe siècle'], ['Shell Necklace, Venado Beach', '5th–10th century']]
  };
  /* les mêmes légendes en italien, puis en chinois */
  var CX = {
    'public-luxury': [['Franz Xaver Winterhalter', 'L’imperatrice Eugenia, 1854, particolare'], ['弗朗茨·克萨韦尔·温特哈尔特', '《欧仁妮皇后》，1854年，局部']],
    'art-deco-india': [['Bhupinder Singh, maharaja di Patiala', 'fotografia anonima, 1911, particolare'], ['帕蒂亚拉大君布平德尔·辛格', '佚名摄影，1911年，局部']],
    'archive': [['Maestro P.R.K.', 'Progetto di pendente con Amore, 1609'], ['P.R.K. 大师', '《丘比特吊坠设计图》，1609年']],
    'lab-grown': [['Spilla a piuma di pavone', 'ultimo quarto del XIX secolo'], ['孔雀羽毛胸针', '十九世纪最后二十五年']],
    'forever': [['Pettorale e collana di Sithathoryunet', '1887-1878 a.C. circa'], ['西特哈托尔尤内特的胸饰与项链', '约公元前1887至1878年']],
    'inclusion': [['Pendente-amuleto, sfera di cristallo di rocca', 'IV-V secolo'], ['水晶球护身符吊坠', '四至五世纪']],
    'trust': [['Petrus Christus', 'Un orafo nella sua bottega, 1449'], ['彼得鲁斯·克里斯蒂', '《店铺中的金匠》，1449年']],
    'rarity': [['Nicolas Antoine Taunay', 'Grand Collier en Brillants des Srs Boehmer et Bassange, 1785 circa'], ['尼古拉·安托万·陶奈', '《博默与巴桑热的钻石大项链》，约1785年']],
    'gold': [['Corona d’edera in oro, arte greca', 'IV-III secolo a.C.'], ['金质常春藤冠，希腊', '公元前四至三世纪']],
    'icon': [['Wetherell & Janaway', 'Orologio, 1790 circa'], ['Wetherell & Janaway', '怀表，约1790年']],
    'hand': [['Charles Sprague Pearce', 'Il gioielliere arabo, 1882 circa'], ['查尔斯·斯普拉格·皮尔斯', '《阿拉伯珠宝匠》，约1882年']],
    'time': [['Francis Perigal', 'Orologio a ripetizione, Londra, 1770 circa'], ['Francis Perigal', '报时怀表，伦敦，约1770年']],
    'virtues': [['Ritratto virile, intaglio su ametista', 'Roma, 50-40 a.C. circa'], ['男子肖像，紫水晶凹雕', '罗马，约公元前50至40年']],
    'self-purchase': [['Rembrandt', 'Uomo in costume orientale, 1632, particolare'], ['伦勃朗', '《着东方服饰的男子》，1632年，局部']],
    'purpose': [['Collana di conchiglie, Venado Beach', 'V-X secolo'], ['贝纳多海滩贝壳项链', '五至十世纪']]
  };
  function cartel(e) { var x = CX[e]; return lang === 'fr' ? CT[e][0] : x && lang === 'it' ? x[0] : x && lang === 'zh' ? x[1] : CT[e][1]; }
  var UI = { fr: ['Lire l’essai', '% min de lecture', 'Les autres rubriques'], en: ['Read the essay', '% min read', 'The other sections'], it: ['Leggi il saggio', '% min di lettura', 'Le altre rubriche'], zh: ['阅读文章', '阅读 % 分钟', '其他栏目'] };
  var DATA = {}, lang = 'fr', io = null;
  function $(q, r) { return [].slice.call((r || rp).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ty(s) { s = String(s || '').replace(/'/g, '’').replace('Art déco', 'Art\u00a0déco'); return lang === 'fr' ? s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s; }
  function sup(s) { return esc(s).replace(/\b([IVX]+)e\b/g, '$1<sup>e</sup>'); }
  function load(l, cb, non) {
    if (DATA[l]) return cb();
    fetch('perspectives-' + l + '.txt').then(function (r) { return r.text(); }).then(function (t) {
      var by = {}; t.replace(/\r/g, '').split(/^=== */m).slice(1).forEach(function (b) {
        var L = b.split('\n'), e = {}, i = 1; for (; i < L.length && L[i].trim(); i++) { var x = L[i].match(/^(\w+):\s*(.*)$/); if (x) e[x[1]] = x[2]; }
        var z = L.slice(i).join('\n').split(/\nrefs:/)[0];
        z = z.replace(/^(fig|quote): .*$/gm, ''); e.min = Math.max(2, Math.round(l === 'zh' ? z.replace(/\s/g, '').length / 420 : z.split(/\s+/).length / 230)); by[L[0].trim()] = e;
      }); DATA[l] = by; cb();
    }).catch(non);
  }
  function ct(e) { var c = cartel(e); return '<b>' + sup(c[0]) + '</b><br>' + sup(c[1]); }
  function lien(e, c, h) { return '<a class="' + c + '" data-open="' + e + '" href="' + (window.TAOA_BASE || '') + '/' + e + '">' + h + '</a>'; }
  function oeuvre(e) { var o = OE[e], c = cartel(e); return '<span class="rq-o g-' + o[4] + '" style="--r:' + (o[1] / o[2]).toFixed(4) + ';--hh:' + o[3] + '"><img src="' + o[0] + '" width="' + o[1] + '" height="' + o[2] + '" decoding="async"' + ' alt="' + esc(c.join(', ')) + '"></span>'; }
  /* le nom de la rubrique, en lettres qui tiennent exactement la largeur ; deux lignes au téléphone s'il a deux mots */
  function nom(n) {
    var i = 0, z = lang === 'zh', L = petit.matches && RT === '0' && !z ? n.split(' ') : [n];
    return '<h1 class="rq-n" aria-label="' + esc(n) + '">' + L.map(function (w) { return '<span class="rq-m" aria-hidden="true"><span>' + w.toLocaleUpperCase(z ? 'zh' : lang).split('').map(function (c) { return '<i style="--i:' + i++ + '">' + (c === ' ' ? '&nbsp;' : esc(c)) + '</i>'; }).join('') + '</span></span>'; }).join('') + '</h1>';
  }
  function tenir() {
    $('.rq-m').forEach(function (l) { var s = l.firstChild, W = l.clientWidth; if (!W) return; s.style.fontSize = '100px'; var w = s.getBoundingClientRect().width, mx = lang === 'zh' ? (petit.matches ? 130 : 260) : 900; var fs = Math.min(RT !== '0' ? (petit.matches ? 50 : W * .0895) : mx, 100 * W / w * .995); s.style.fontSize = fs.toFixed(2) + 'px'; if (l === l.parentNode.firstChild) rp.querySelector('.rq').style.setProperty('--fa', (/[À-Ý]/.test(s.textContent) ? fs * .2 : 0).toFixed(1) + 'px'); });
  }
  function meta(e) { return '<span class="rq-k">' + UI[lang][1].replace('%', DATA[lang][e].min) + '</span>'; }
  function texte(e) { var d = DATA[lang][e]; return '<h2 class="rq-t">' + esc(ty(d.title)) + '</h2><p class="rq-s">' + esc(ty(d.standfirst || d.dek)) + '</p><span class="rq-l"><u>' + UI[lang][0] + '</u>' + meta(e) + '</span>'; }

  /* deux pages à comparer, dans le dessin d'À propos et de l'Encyclopédie (nom, bande entre deux filets, colonnes) : ?rt=6 tout en colonnes, 7 l'en-tête puis les grandes œuvres */
  var PR = {
    heritage: ['Cette rubrique étudie la transmission des joyaux : trésors publics, commandes princières, archives des Maisons. Elle examine ce qu’une époque conserve, et ce qu’elle doit à celles qui la précèdent.', 'This section studies how jewels are handed down: public treasures, princely commissions, the archives of the Maisons. It examines what an age preserves, and what it owes to those before it.', 'Questa rubrica studia la trasmissione dei gioielli: tesori pubblici, committenze principesche, archivi delle Maison. Esamina ciò che un’epoca conserva e ciò che deve a quelle che l’hanno preceduta.', '本栏目研究珠宝的传承：公共珍藏、王室定制与世家档案，并考察一个时代保存了什么，又从前代承继了什么。'],
    diamonds: ['Cette rubrique traite des pierres : leur formation, leurs inclusions, leur synthèse. L’analyse gemmologique rejoint l’histoire des idées que les gemmes ont suscitées.', 'This section is devoted to stones: their formation, their inclusions, their synthesis. Gemmological analysis meets the history of the ideas that gems have inspired.', 'Questa rubrica è dedicata alle pietre: la formazione, le inclusioni, la sintesi. L’analisi gemmologica incontra la storia delle idee che le gemme hanno suscitato.', '本栏目论述宝石：其形成、内含物与人工合成，并将宝石学分析与宝石所引发的思想史相结合。'],
    markets: ['Cette rubrique analyse la formation de la valeur. Elle étudie l’expertise des pierres, les critères de leur rareté et le devenir des métaux précieux.', 'This section analyses how value is formed. It studies the appraisal of stones, the criteria of their rarity and the afterlife of precious metals.', 'Questa rubrica analizza la formazione del valore. Studia la perizia delle pietre, i criteri della loro rarità e il destino dei metalli preziosi.', '本栏目分析价值的形成，研究宝石的鉴定、稀有性的标准以及贵金属的流转。'],
    maisons: ['Cette rubrique étudie les Maisons de joaillerie dans la durée : la naissance de leurs modèles, la transmission des savoir-faire, le rapport qu’elles entretiennent avec leur histoire.', 'This section studies the jewellery Maisons over time: the birth of their designs, the handing down of craft, and their relationship with their own history.', 'Questa rubrica studia le Maison di gioielleria nel tempo: la nascita dei modelli, la trasmissione dei mestieri, il rapporto con la propria storia.', '本栏目从长时段研究珠宝世家：经典款式的诞生、技艺的传承，以及世家与自身历史的关系。'],
    clients: ['Cette rubrique aborde la parure par celles et ceux qui la portent. Anthropologie, croyances et usages sociaux éclairent les raisons de s’orner, de la Préhistoire à nos jours.', 'This section approaches adornment through those who wear it. Anthropology, belief and social custom shed light on the reasons for adorning oneself, from prehistory to the present.', 'Questa rubrica affronta l’ornamento attraverso chi lo indossa. Antropologia, credenze e usi sociali illuminano le ragioni dell’ornarsi, dalla preistoria a oggi.', '本栏目从佩戴者出发探讨装饰，以人类学、信仰与社会习俗阐明从史前至今人们装饰自身的缘由。']
  }, LB = { fr: ['Rubrique', '% essais', 'Présentation', 'Dans cette rubrique'], en: ['Section', '% essays', 'Introduction', 'In this section'], it: ['Rubrica', '% saggi', 'Presentazione', 'In questa rubrica'], zh: ['栏目', '% 篇文章', '简介', '本栏文章'] };
  function pres(k) { return '<h2 class="rq-lb">' + LB[lang][2] + '</h2><p class="rq-pt">' + esc(ty(PR[k][['fr', 'en', 'it', 'zh'].indexOf(lang)])) + '</p>'; }
  var RT = (/[?&]rt=([67])/.exec(location.search) || [])[1] || '0';
  function som(k) { return '<nav class="rq-som">' + ES[k].map(function (e) { var d = DATA[lang][e]; return lien(e, 'rq-sl', '<span class="rq-st">' + esc(ty(d.title)) + '</span><span class="rq-sd">' + esc(ty(d.dek)) + '</span>'); }).join('') + '</nav>'; }
  function planches(k, n) {
    var ph = esc(B.ph(k, lang)), q = LB[lang];
    if (RT !== '0') {
      var hd = '<header class="rq-h">' + nom(n) + '<div class="rq-bd"><span>' + q[0] + '</span><em>' + ph + '</em><span>' + q[1].replace('%', ES[k].length) + '</span></div>';
      if (RT === '6') return hd + '</header><div class="rq-co"><section class="rq-pr">' + pres(k) + '</section>' + ES[k].map(function (e) { return lien(e, 'rq-k6', oeuvre(e) + '<span class="rq-c">' + ct(e) + '</span>' + texte(e)); }).join('') + '</div>';
      hd += '<div class="rq-d7"><section class="rq-pr">' + pres(k) + '</section><section class="rq-ds"><h2 class="rq-lb">' + q[3] + '</h2>' + som(k) + '</section></div>';
    }
    return (hd || '<header class="rq-h">' + nom(n) + '<p class="rq-ph">' + ph + '</p>') + '</header><div class="rq-f">' + ES[k].map(function (e, i) {
      return lien(e, 'rq-p' + (i % 2 ? ' inv' : ''), '<span class="rq-pi">' + oeuvre(e) + '</span><span class="rq-px">' + texte(e) + '<span class="rq-c">' + ct(e) + '</span></span>');
    }).join('') + '</div>';
  }
  function autres(k) { return '<nav class="rq-a" aria-label="' + UI[lang][2] + '">' + $('.hd-2 a[data-sec]', B.nav).filter(function (a) { return a.dataset.sec !== k; }).map(function (a) { return '<a href="#" data-sec="' + a.dataset.sec + '">' + esc(a.textContent) + '</a>'; }).join('') + '</nav>'; }

  function composer() {
    var inn = rp.querySelector('.rp-in'), k = rp.dataset.rb; if (!inn || inn.dataset.rq || !ES[k]) return; inn.dataset.rq = 1;
    var l = B.lang(); if (!UI[l]) l = 'en'; inn.style.visibility = 'hidden';
    load(l, function () {
      if (!document.contains(inn)) return; lang = l; var a = B.nav.querySelector('.hd-2 a[data-sec="' + k + '"]'), n = a ? a.textContent : rp.getAttribute('aria-label');
      inn.className = 'rp-in rq rq-v1 rt' + RT + (RT !== '0' ? ' cat' : '') + (l === 'zh' ? ' zh' : ''); inn.lang = l === 'zh' ? 'zh-Hans' : l; inn.innerHTML = planches(k, n) + autres(k); inn.style.visibility = '';
      tenir(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(tenir);
      if (calme || !window.IntersectionObserver) return inn.classList.add('fixe');
      if (io) io.disconnect(); io = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('vu'); io.unobserve(x.target); } }); }, { root: rp, rootMargin: '0px 0px -12% 0px' });
      $('.rq-n,.rq-p').forEach(function (x) { io.observe(x); }); glisser();
    }, function () { inn.style.visibility = ''; });
  }
  /* au défilement : l'œuvre de la planche avance un peu moins vite que son texte */
  var f = 0;
  function glisser() {
    f = 0;
    if (calme || !rp.classList.contains('open')) return; var H = rp.clientHeight, t0 = rp.getBoundingClientRect().top;
    if (!petit.matches) $('.rq-pi').forEach(function (p, i) { var r = p.parentNode.getBoundingClientRect(), c = (r.top + r.height / 2 - t0 - H / 2) / H; p.style.transform = 'translateY(' + (Math.max(-1, Math.min(1, i ? c : Math.min(0, c))) * 34).toFixed(1) + 'px)'; });
  }
  rp.addEventListener('scroll', function () { if (!f) f = requestAnimationFrame(glisser); }, { passive: true });
  var larg = 0; addEventListener('resize', function () { if (!rp.classList.contains('open')) return; var p = petit.matches; if (larg !== p) { larg = p; var i = rp.querySelector('.rp-in'); if (i) { delete i.dataset.rq; composer(); } } else tenir(); }); larg = petit.matches;
  /* les textes se chargent dès que la main approche du menu, la page s'ouvre alors sans attendre */
  ['pointerover', 'touchstart', 'focusin'].forEach(function (v) { B.nav.addEventListener(v, function () { var l = B.lang(); load(UI[l] ? l : 'en', function () {}, function () {}); }, { once: true, passive: true }); });
  new MutationObserver(composer).observe(rp, { childList: true }); composer();
  function ouverte() { root.classList.toggle('rq-on', rp.classList.contains('open')); } new MutationObserver(ouverte).observe(rp, { attributes: true, attributeFilter: ['class'] }); ouverte();
})();
