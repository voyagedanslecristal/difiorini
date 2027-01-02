/* The Art of Adornment · les pages de rubrique (Héritage vivant, Gemmes, Marchés, Maisons, Homo adornatus) : « les grandes images » (choix de Laura-Rachel, 2 janvier 2027).
   En tête, à part : le nom de la rubrique et sa présentation, fermés par un filet. Puis le dernier essai en grand, puis tous les autres, trois par ligne.
   Faite pour des centaines d'essais : recherche et thèmes à partir de dix, vingt-quatre à la fois. ?rd=120 la montre avec 120 entrées factices.
   essai.js ouvre et ferme la page (.rp) ; ce fichier en recompose le contenu. Toujours en clair, jamais en mode soir. Styles : rubrique-page.css.
   Un nouvel essai entre ici de lui-même, en tête, dès qu'il est dans perspectives-<langue>.txt avec ses images met-<essai>.jpg et grand-<essai>.jpg.
   Lignes facultatives du .txt : theme: (sinon TH) et date: AAAA-MM-JJ (le plus récent d'abord). */
(function () {
  'use strict';
  var B = window.TAOA, rp = document.querySelector('.rp'); if (!B || !rp || !window.MutationObserver) return;
  var root = document.documentElement, calme = matchMedia('(prefers-reduced-motion:reduce)').matches, petit = matchMedia('(max-width:760px)');
  root.classList.add('rqm');
  var ES = { heritage: ['public-luxury', 'art-deco-india', 'archive'], diamonds: ['lab-grown', 'forever', 'inclusion'], markets: ['trust', 'rarity', 'gold'], maisons: ['icon', 'hand', 'time'], clients: ['virtues', 'self-purchase', 'purpose'] };
  var UI = { fr: ['Lire l’essai', '% min de lecture', 'Les autres rubriques'], en: ['Read the essay', '% min read', 'The other sections'], it: ['Leggi il saggio', '% min di lettura', 'Le altre rubriche'], zh: ['阅读文章', '阅读 % 分钟', '其他栏目'] };
  var DATA = {}, lang = 'fr', io = null;
  function $(q, r) { return [].slice.call((r || rp).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ty(s) { s = String(s || '').replace(/'/g, '’').replace('Art déco', 'Art\u00a0déco'); return lang === 'fr' ? s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s; }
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
  function lien(e, c, h) { return '<a class="' + c + '" data-open="' + e + '" href="' + (window.TAOA_BASE || '') + '/' + e + '">' + h + '</a>'; }
  /* le nom de la rubrique, en capitales, réduit s'il ne tient pas dans sa colonne */
  function nom(n) {
    var i = 0, z = lang === 'zh';
    return '<h1 class="rq-n" aria-label="' + esc(n) + '">' + '<span class="rq-m" aria-hidden="true"><span>' + n.toLocaleUpperCase(z ? 'zh' : lang).split('').map(function (c) { return '<i style="--i:' + i++ + '">' + (c === ' ' ? '&nbsp;' : esc(c)) + '</i>'; }).join('') + '</span></span></h1>';
  }
  function tenir() {
    $('.rq-m').forEach(function (l) { var t = l.firstChild, W = l.clientWidth; if (!W) return; t.style.fontSize = '100px'; var fs = Math.min(petit.matches ? 50 : W * .083, 100 * W / t.getBoundingClientRect().width * .995); t.style.fontSize = fs.toFixed(2) + 'px'; rp.querySelector('.rq').style.setProperty('--fa', (/[À-Ý]/.test(t.textContent) ? fs * .2 : 0).toFixed(1) + 'px'); });
  }
  function meta(e) { return '<span class="rq-k">' + UI[lang][1].replace('%', DATA[lang][e].min) + '</span>'; }
  function texte(e) { var d = DATA[lang][e]; return '<h2 class="rq-t">' + esc(ty(d.title)) + '</h2><p class="rq-s">' + esc(ty(d.standfirst || d.dek)) + '</p><span class="rq-l"><u>' + UI[lang][0] + '</u>' + meta(e) + '</span>'; }

  /* la présentation de chaque rubrique : français, anglais, italien, chinois */
  var PR = {
    heritage: ['Cette rubrique étudie la transmission des joyaux : trésors publics, commandes princières, archives des Maisons. Elle examine ce qu’une époque conserve, et ce qu’elle doit à celles qui la précèdent.', 'This section studies how jewels are handed down: public treasures, princely commissions, the archives of the Maisons. It examines what an age preserves, and what it owes to those before it.', 'Questa rubrica studia la trasmissione dei gioielli: tesori pubblici, committenze principesche, archivi delle Maison. Esamina ciò che un’epoca conserva e ciò che deve a quelle che l’hanno preceduta.', '本栏目研究珠宝的传承：公共珍藏、王室定制与世家档案，并考察一个时代保存了什么，又从前代承继了什么。'],
    diamonds: ['Cette rubrique traite des pierres : leur formation, leurs inclusions, leur synthèse. L’analyse gemmologique rejoint l’histoire des idées que les gemmes ont suscitées.', 'This section is devoted to stones: their formation, their inclusions, their synthesis. Gemmological analysis meets the history of the ideas that gems have inspired.', 'Questa rubrica è dedicata alle pietre: la formazione, le inclusioni, la sintesi. L’analisi gemmologica incontra la storia delle idee che le gemme hanno suscitato.', '本栏目论述宝石：其形成、内含物与人工合成，并将宝石学分析与宝石所引发的思想史相结合。'],
    markets: ['Cette rubrique analyse la formation de la valeur. Elle étudie l’expertise des pierres, les critères de leur rareté et le devenir des métaux précieux.', 'This section analyses how value is formed. It studies the appraisal of stones, the criteria of their rarity and the afterlife of precious metals.', 'Questa rubrica analizza la formazione del valore. Studia la perizia delle pietre, i criteri della loro rarità e il destino dei metalli preziosi.', '本栏目分析价值的形成，研究宝石的鉴定、稀有性的标准以及贵金属的流转。'],
    maisons: ['Cette rubrique étudie les Maisons de joaillerie dans la durée : la naissance de leurs modèles, la transmission des savoir-faire, le rapport qu’elles entretiennent avec leur histoire.', 'This section studies the jewellery Maisons over time: the birth of their designs, the handing down of craft, and their relationship with their own history.', 'Questa rubrica studia le Maison di gioielleria nel tempo: la nascita dei modelli, la trasmissione dei mestieri, il rapporto con la propria storia.', '本栏目从长时段研究珠宝世家：经典款式的诞生、技艺的传承，以及世家与自身历史的关系。'],
    clients: ['Cette rubrique aborde la parure par celles et ceux qui la portent. Anthropologie, croyances et usages sociaux éclairent les raisons de s’orner, de la Préhistoire à nos jours.', 'This section approaches adornment through those who wear it. Anthropology, belief and social custom shed light on the reasons for adorning oneself, from prehistory to the present.', 'Questa rubrica affronta l’ornamento attraverso chi lo indossa. Antropologia, credenze e usi sociali illuminano le ragioni dell’ornarsi, dalla preistoria a oggi.', '本栏目从佩戴者出发探讨装饰，以人类学、信仰与社会习俗阐明从史前至今人们装饰自身的缘由。']
  };
  var FAUX = +(/[?&]rd=(\d+)/.exec(location.search) || [])[1] || 0, PAS = 24, SEUIL = 10;
  /* le thème de chaque essai, dans le même ordre de langues */
  var TH = {
    'public-luxury': ['Trésors publics', 'Public treasures', 'Tesori pubblici', '公共珍藏'], 'art-deco-india': ['Commandes', 'Commissions', 'Committenze', '定制'], archive: ['Archives', 'Archives', 'Archivi', '档案'],
    'lab-grown': ['Synthèse', 'Synthesis', 'Sintesi', '合成'], forever: ['Histoire des idées', 'History of ideas', 'Storia delle idee', '思想史'], inclusion: ['Gemmologie', 'Gemmology', 'Gemmologia', '宝石学'],
    trust: ['Expertise', 'Appraisal', 'Perizia', '鉴定'], rarity: ['Rareté', 'Rarity', 'Rarità', '稀有'], gold: ['Métaux précieux', 'Precious metals', 'Metalli preziosi', '贵金属'],
    icon: ['Créations', 'Designs', 'Creazioni', '创作'], hand: ['Savoir-faire', 'Craft', 'Saper fare', '技艺'], time: ['Patrimoine', 'Heritage', 'Patrimonio', '传承'],
    virtues: ['Croyances', 'Beliefs', 'Credenze', '信仰'], 'self-purchase': ['Usages sociaux', 'Social customs', 'Usi sociali', '社会习俗'], purpose: ['Origines', 'Origins', 'Origini', '起源']
  };
  var CA = {
    fr: { der: 'Dernière parution', tous: 'Tous les essais', ch: 'Rechercher', plus: 'Afficher la suite', sur: '%a sur %b', zero: 'Aucun essai ne correspond à cette recherche.' },
    en: { der: 'Latest publication', tous: 'All essays', ch: 'Search', plus: 'Show more', sur: '%a of %b', zero: 'No essay matches this search.' },
    it: { der: 'Ultima pubblicazione', tous: 'Tutti i saggi', ch: 'Cercare', plus: 'Mostrare altri', sur: '%a su %b', zero: 'Nessun saggio corrisponde a questa ricerca.' },
    zh: { der: '最新刊出', tous: '全部文章', ch: '搜索', plus: '显示更多', sur: '%a / %b', zero: '没有符合搜索的文章。' }
  };
  function li() { return Math.max(0, ['fr', 'en', 'it', 'zh'].indexOf(lang)); }
  function plat(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase(); }
  /* les essais d'une rubrique, le plus récent d'abord */
  function liste(k) {
    var D = DATA[lang], s = Object.keys(D).filter(function (e) { return D[e].rubric === k && ES[k].indexOf(e) < 0; }).reverse().concat(ES[k].filter(function (e) { return D[e]; })), th = s.map(theme);
    var r = s.map(function (e, i) { return { e: e, d: D[e], t: th[i], n: i }; }).sort(function (a, b) { return String(b.d.date || '').localeCompare(String(a.d.date || '')) || a.n - b.n; });
    if (FAUX) for (var x = Object.keys(D), i = r.length; i < FAUX; i++) { var e = x[(i * 7) % x.length]; r.push({ e: e, d: D[e], t: th[(i * 5 + (i >> 2)) % th.length], n: i }); }
    return r;
  }
  function theme(e) { return DATA[lang][e].theme || (TH[e] || [])[li()] || ''; }
  function photo(e, g) { return '<span class="rq-fo"><img src="' + (g ? 'grand-' : 'met-') + e + '.jpg" alt="" decoding="async"' + (g ? '' : ' loading="lazy"') + '></span>'; }
  function carte(x) { return lien(x.e, 'rq-kt', photo(x.e) + '<span class="rq-st">' + esc(ty(x.d.title)) + '</span><span class="rq-sd">' + esc(ty(x.d.dek)) + '</span>'); }
  function revue(k, n) {
    var c = CA[lang], L = liste(k), g = L.length >= SEUIL, u = L[0], T = [];
    L.forEach(function (x) { if (x.t && T.indexOf(x.t) < 0) T.push(x.t); });
    function b(v, t, on) { return '<button type="button" class="rq-bt" data-v="' + esc(v) + '" aria-pressed="' + !!on + '">' + esc(t) + '</button>'; }
    var outils = g ? '<div class="rq-ou"><div class="rq-ot">' + b('', c.tous, 1) + T.map(function (x) { return b(x, x); }).join('') + '</div><label class="rq-ch"><input type="search" placeholder="' + c.ch + '" aria-label="' + c.ch + '" autocomplete="off" spellcheck="false"></label></div>' : '';
    return '<header class="rq-h">' + nom(n) + '<p class="rq-pt">' + esc(ty(PR[k][li()])) + '</p></header>' +
      lien(u.e, 'rq-un', photo(u.e, 1) + '<span class="rq-dx"><span class="rq-lb">' + c.der + '</span>' + texte(u.e) + '</span>') +
      '<section class="rq-ca' + (g ? ' g' : '') + '">' + outils + '<div class="rq-li" aria-live="polite"></div>' + '</section>';
  }
  /* la liste et ses gestes */
  function catalogue(k) {
    var c = CA[lang], L = liste(k).slice(1), z = rp.querySelector('.rq-li'), s = { q: '', t: '', n: PAS };
    L.forEach(function (x) { x.p = plat([x.d.title, x.d.dek, x.d.standfirst, x.t].join(' ')); });
    function peint() {
      var m = plat(s.q).split(/\s+/).filter(Boolean), r = L.filter(function (x) { return (!s.t || x.t === s.t) && m.every(function (w) { return x.p.indexOf(w) >= 0; }); });
      z.classList.toggle('deux', r.length === 2);
      z.innerHTML = r.slice(0, s.n).map(carte).join('') + (r.length ? '' : '<p class="rq-ze">' + c.zero + '</p>') + (r.length > s.n ? '<div class="rq-su"><button type="button" class="rq-pl">' + c.plus + '</button><span>' + c.sur.replace('%a', s.n).replace('%b', r.length) + '</span></div>' : '');
    }
    function haut() { var r = rp.querySelector('.rq-ca').getBoundingClientRect().top - rp.getBoundingClientRect().top; if (r < 0) rp.scrollTop += r; }
    rp.querySelector('.rq-ca').addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.classList.contains('rq-pl')) { var n = s.n; s.n += PAS; peint(); var a = z.querySelectorAll('a')[n]; if (a) a.focus({ preventScroll: true }); return; }
      [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); s.t = b.dataset.v; s.n = PAS; peint(); haut();
    });
    var i = rp.querySelector('.rq-ch input'); if (i) { i.addEventListener('input', function () { s.q = i.value; s.n = PAS; peint(); haut(); }); i.addEventListener('keydown', function (ev) { if (ev.key !== 'Escape') ev.stopPropagation(); }); }
    peint();
  }
  function autres(k) { return '<nav class="rq-a" aria-label="' + UI[lang][2] + '">' + $('.hd-2 a[data-sec]', B.nav).filter(function (a) { return a.dataset.sec !== k; }).map(function (a) { return '<a href="#" data-sec="' + a.dataset.sec + '">' + esc(a.textContent) + '</a>'; }).join('') + '</nav>'; }

  function composer() {
    var inn = rp.querySelector('.rp-in'), k = rp.dataset.rb; if (!inn || inn.dataset.rq || !ES[k]) return; inn.dataset.rq = 1;
    var l = B.lang(); if (!UI[l]) l = 'en'; inn.style.visibility = 'hidden';
    load(l, function () {
      if (!document.contains(inn)) return; lang = l; var a = B.nav.querySelector('.hd-2 a[data-sec="' + k + '"]'), n = a ? a.textContent : rp.getAttribute('aria-label');
      inn.className = 'rp-in rq' + (l === 'zh' ? ' zh' : ''); inn.lang = l === 'zh' ? 'zh-Hans' : l; inn.innerHTML = revue(k, n) + autres(k); catalogue(k); inn.style.visibility = '';
      tenir(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(tenir);
      if (calme || !window.IntersectionObserver) return inn.classList.add('fixe');
      if (io) io.disconnect(); io = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('vu'); io.unobserve(x.target); } }); }, { root: rp, rootMargin: '0px 0px -12% 0px' });
      $('.rq-n').forEach(function (x) { io.observe(x); });
    }, function () { inn.style.visibility = ''; });
  }
  var larg = 0; addEventListener('resize', function () { if (!rp.classList.contains('open')) return; var p = petit.matches; if (larg !== p) { larg = p; var i = rp.querySelector('.rp-in'); if (i) { delete i.dataset.rq; composer(); } } else tenir(); }); larg = petit.matches;
  /* les textes se chargent dès que la main approche du menu, la page s'ouvre alors sans attendre */
  ['pointerover', 'touchstart', 'focusin'].forEach(function (v) { B.nav.addEventListener(v, function () { var l = B.lang(); load(UI[l] ? l : 'en', function () {}, function () {}); }, { once: true, passive: true }); });
  new MutationObserver(composer).observe(rp, { childList: true }); composer();
  function ouverte() { root.classList.toggle('rq-on', rp.classList.contains('open')); } new MutationObserver(ouverte).observe(rp, { attributes: true, attributeFilter: ['class'] }); ouverte();
})();
