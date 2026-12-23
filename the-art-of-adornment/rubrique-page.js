/* The Art of Adornment · les pages de rubrique (Héritage vivant, Gemmes, Marchés, Maisons, Homo adornatus).
   Propositions du 23 décembre 2026, inactives sans le paramètre :
   ?rq=1 les planches (l'œuvre de chaque essai en très grand, devant le nom de la rubrique)
   ?rq=2 le tableau (la peinture de la rubrique entière, une figure passe devant les lettres)
   ?rq=3 les frises d'images (toutes les illustrations de chaque essai, bord à bord)
   essai.js ouvre et ferme la page (.rp) ; ce fichier en recompose le contenu. Toujours en clair, jamais en mode soir. Styles : rubrique-page.css. */
(function () {
  'use strict';
  var B = window.TAOA, m = location.search.match(/[?&]rq=([123])/), V = m && +m[1], rp = document.querySelector('.rp'); if (!V || !B || !rp || !window.MutationObserver) return;
  var root = document.documentElement, R = 'rubrique/', D = 'une/', calme = matchMedia('(prefers-reduced-motion:reduce)').matches, petit = matchMedia('(max-width:760px)');
  root.classList.add('rq' + V);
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
  /* ?rq=2 : la peinture, sa hauteur relative, le cadre de la figure détourée [x, y, l, h], la hauteur du nom ; puis les mêmes pour le téléphone */
  var TB = {
    heritage: ['rubens', 1526 / 2800, [.74209, .18304, .18735, .2394], .15, 'rubens', 927 / 1700, [.74209, .18304, .18735, .2394], .13, ['Pierre Paul Rubens, Le Couronnement de Marie de Médicis à Saint-Denis, 1622-1625 · Musée du Louvre, Paris', 'Peter Paul Rubens, The Coronation of Marie de’ Medici at Saint-Denis, 1622–1625 · Musée du Louvre, Paris']],
    diamonds: ['lavoisier', 1880 / 2800, [.38464, .15532, .1525, .21702], .075, 'lavoisier', 2258 / 1700, [.38353, .26838, .15322, .10995], .15, ['Jacques Louis David, Antoine Laurent Lavoisier et son épouse, 1788 · ' + MET, 'Jacques Louis David, Antoine Laurent Lavoisier and His Wife, 1788 · ' + MET]],
    markets: ['vermeer', 1880 / 2800, [.69071, .15213, .17214, .22021], .078, 'vermeer', 1922 / 1700, [.69059, .16441, .17259, .13108], .085, ['Johannes Vermeer, La Femme à la balance, vers 1664 · National Gallery of Art, Washington', 'Johannes Vermeer, Woman Holding a Balance, c. 1664 · National Gallery of Art, Washington']],
    maisons: ['pearce', 1880 / 2800, [.375, .15266, .21286, .21968], .05, 'pearce', 2213 / 1700, [.37412, .12291, .21386, .11357], .035, ['Charles Sprague Pearce, Le Joaillier arabe, vers 1882 · ' + MET, 'Charles Sprague Pearce, The Arab Jeweler, c. 1882 · ' + MET]],
    clients: ['cosimo', 1873 / 2800, [.32026, .10909, .46502, .40045], .05, 'cosimo', 1137 / 1700, [.32026, .10909, .46502, .40045], .07, ['Piero di Cosimo, Portrait de femme, dit de Simonetta Vespucci, vers 1490 · Musée Condé, Chantilly', 'Piero di Cosimo, Portrait of a Woman, said to be Simonetta Vespucci, c. 1490 · Musée Condé, Chantilly']]
  };
  var UI = { fr: ['Lire l’essai', '% min de lecture', 'Les autres rubriques'], en: ['Read the essay', '% min read', 'The other sections'], it: ['Leggi il saggio', '% min di lettura', 'Le altre rubriche'], zh: ['阅读文章', '阅读 % 分钟', '其他栏目'] };
  var DATA = {}, lang = 'fr', io = null;
  function $(q, r) { return [].slice.call((r || rp).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ty(s) { s = String(s || '').replace(/'/g, '’').replace('Art déco', 'Art\u00a0déco'); return lang === 'fr' ? s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s; }
  function sup(s) { return esc(s).replace(/\b([IVX]+)e\b/g, '$1<sup>e</sup>'); }
  function leg(s) { return sup(ty(s)).replace(/\[([^\]]+)\]\([^)\s]*(?:\([^)]*\)[^)\s]*)*\)/g, '$1').replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  function load(l, cb) {
    if (DATA[l]) return cb();
    fetch('perspectives-' + l + '.txt').then(function (r) { return r.text(); }).then(function (t) {
      var by = {}; t.replace(/\r/g, '').split(/^=== */m).slice(1).forEach(function (b) {
        var L = b.split('\n'), e = { figs: [] }, i = 1; for (; i < L.length && L[i].trim(); i++) { var x = L[i].match(/^(\w+):\s*(.*)$/); if (x) e[x[1]] = x[2]; }
        var z = L.slice(i).join('\n').split(/\nrefs:/)[0]; z.replace(/^fig: ([^|\n]+?) *\| *(.*)$/gm, function (a, f, c) { e.figs.push([f, c]); });
        z = z.replace(/^(fig|quote): .*$/gm, ''); e.min = Math.max(2, Math.round(l === 'zh' ? z.replace(/\s/g, '').length / 420 : z.split(/\s+/).length / 230)); by[L[0].trim()] = e;
      }); DATA[l] = by; cb();
    });
  }
  function ct(e) { var c = CT[e][lang === 'fr' ? 0 : 1]; return '<b>' + sup(c[0]) + '</b><br>' + sup(c[1]); }
  function lien(e, c, h) { return '<a class="' + c + '" data-open="' + e + '" href="' + (window.TAOA_BASE || '') + '/' + e + '">' + h + '</a>'; }
  function oeuvre(e) { var o = OE[e], c = CT[e][lang === 'fr' ? 0 : 1]; return '<span class="rq-o g-' + o[4] + '" style="--r:' + (o[1] / o[2]).toFixed(4) + ';--hh:' + o[3] + '"><img src="' + o[0] + '" width="' + o[1] + '" height="' + o[2] + '" decoding="async"' + ' alt="' + esc(c.join(', ')) + '"></span>'; }
  /* le nom de la rubrique, en lettres qui tiennent exactement la largeur ; deux lignes au téléphone s'il a deux mots */
  function nom(n, une) {
    var i = 0, z = lang === 'zh', L = petit.matches && !z && !une ? n.split(' ') : [n];
    return '<h1 class="rq-n" aria-label="' + esc(n) + '">' + L.map(function (w) { return '<span class="rq-m" aria-hidden="true"><span>' + w.toLocaleUpperCase(z ? 'zh' : lang).split('').map(function (c) { return '<i style="--i:' + i++ + '">' + (c === ' ' ? '&nbsp;' : esc(c)) + '</i>'; }).join('') + '</span></span>'; }).join('') + '</h1>';
  }
  function tenir() {
    $('.rq-m').forEach(function (l) { var s = l.firstChild, W = l.clientWidth; if (!W) return; s.style.fontSize = '100px'; var w = s.getBoundingClientRect().width, mx = lang === 'zh' ? (petit.matches ? 130 : 260) : 900; var fs = Math.min(mx, 100 * W / w * .995); s.style.fontSize = fs.toFixed(2) + 'px'; if (l === l.parentNode.firstChild) rp.querySelector('.rq').style.setProperty('--fa', (/[À-Ý]/.test(s.textContent) ? fs * .2 : 0).toFixed(1) + 'px'); });
  }
  function meta(e) { return '<span class="rq-k">' + UI[lang][1].replace('%', DATA[lang][e].min) + '</span>'; }
  function texte(e) { var d = DATA[lang][e]; return '<h2 class="rq-t">' + esc(ty(d.title)) + '</h2><p class="rq-s">' + esc(ty(d.standfirst || d.dek)) + '</p><span class="rq-l"><u>' + UI[lang][0] + '</u>' + meta(e) + '</span>'; }

  function planches(k, n) {
    return '<header class="rq-h">' + nom(n) + '</header>' + ES[k].map(function (e, i) {
      return lien(e, 'rq-p' + (i % 2 ? ' inv' : '') + (i ? '' : ' un ' + OE[e][4] + (n.length > 10 ? ' l' : '')), '<span class="rq-pi">' + oeuvre(e) + '</span><span class="rq-px">' + (i ? '' : '<span class="rq-ph">' + esc(B.ph(k, lang)) + '</span>') + texte(e) + '<span class="rq-c">' + ct(e) + '</span></span>');
    }).join('');
  }
  function tableau(k, n) {
    var t = TB[k], p = petit.matches ? 4 : 0, f = t[p + 2], M = 'url(une-' + t[0] + '-tete.webp)', src = 'une-' + t[p] + (p ? '-m' : '') + '.webp';
    /* la figure repasse devant les lettres : la même peinture, découpée au contour de la figure */
    var mk = '-webkit-mask:' + M + ' ' + (f[0] / (1 - f[2]) * 100).toFixed(3) + '% ' + (f[1] / (1 - f[3]) * 100).toFixed(3) + '%/' + (f[2] * 100).toFixed(3) + '% ' + (f[3] * 100).toFixed(3) + '% no-repeat;'; mk += mk.replace('-webkit-', '');
    return '<header class="rq-tb" style="--tr:' + (1 / t[p + 1]).toFixed(4) + ';--ty:' + t[p + 3] * 100 + '%"><img src="' + src + '" alt="' + esc(t[8][lang === 'fr' ? 0 : 1]) + '">' + nom(n, 1) + '<img class="fg" src="' + src + '" alt="" aria-hidden="true" style="' + mk + '"></header>' +
      '<div class="rq-sb"><p class="rq-ph">' + esc(B.ph(k, lang)) + '</p><p class="rq-cr">' + esc(t[8][lang === 'fr' ? 0 : 1]).replace(' · ', '<br>') + '</p></div><div class="rq-3">' + ES[k].map(function (e) {
        var d = DATA[lang][e]; return lien(e, 'rq-e', '<span class="rq-ei">' + oeuvre(e) + '</span><h2 class="rq-t">' + esc(ty(d.title)) + '</h2><p class="rq-s">' + esc(ty(d.dek)) + '</p><span class="rq-l"><u>' + UI[lang][0] + '</u>' + meta(e) + '</span><span class="rq-c">' + ct(e) + '</span>');
      }).join('') + '</div>';
  }
  var DEJA = /india-a1|virtues-l1/;   /* l'œuvre de l'essai, déjà détourée en tête de frise */
  function frises(k, n) {
    return '<header class="rq-h">' + nom(n) + '<p class="rq-ph">' + esc(B.ph(k, lang)) + '</p></header>' + ES[k].map(function (e, i) {
      var d = DATA[lang][e];
      return '<section class="rq-f">' + lien(e, 'rq-fx', '<h2 class="rq-t">' + esc(ty(d.title)) + '</h2><span class="rq-fs"><p class="rq-s">' + esc(ty(d.standfirst || d.dek)) + '</p><span class="rq-l"><u>' + UI[lang][0] + '</u>' + meta(e) + '</span></span>') +
        '<div class="rq-b"><div>' + lien(e, 'rq-bo', oeuvre(e) + '<span class="rq-c">' + ct(e) + '</span>') + d.figs.filter(function (f) { return !DEJA.test(f[0]); }).map(function (f) { return lien(e, 'rq-bi', '<img src="' + f[0] + '" width="1280" height="800" decoding="async"' + (i ? ' loading="lazy"' : '') + ' alt=""><span class="rq-c">' + leg(f[1]) + '</span>'); }).join('') + '</div></div></section>';
    }).join('');
  }
  function autres(k) { return '<nav class="rq-a" aria-label="' + UI[lang][2] + '">' + $('.hd-2 a[data-sec]', B.nav).filter(function (a) { return a.dataset.sec !== k; }).map(function (a) { return '<a href="#" data-sec="' + a.dataset.sec + '">' + esc(a.textContent) + '</a>'; }).join('') + '</nav>'; }

  function composer() {
    var inn = rp.querySelector('.rp-in'), k = rp.dataset.rb; if (!inn || inn.dataset.rq || !ES[k]) return; inn.dataset.rq = V;
    var l = B.lang(); if (!UI[l]) l = 'en'; inn.style.visibility = 'hidden';
    load(l, function () {
      if (!document.contains(inn)) return; lang = l; var a = B.nav.querySelector('.hd-2 a[data-sec="' + k + '"]'), n = a ? a.textContent : rp.getAttribute('aria-label');
      inn.className = 'rp-in rq rq-v' + V + (l === 'zh' ? ' zh' : ''); inn.lang = l === 'zh' ? 'zh-Hans' : l; inn.innerHTML = [0, planches, tableau, frises][V](k, n) + autres(k); inn.style.visibility = '';
      tenir(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(tenir);
      if (calme || !window.IntersectionObserver) return inn.classList.add('fixe');
      if (io) io.disconnect(); io = new IntersectionObserver(function (z) { z.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('vu'); io.unobserve(x.target); } }); }, { root: rp, rootMargin: '0px 0px -12% 0px' });
      $('.rq-n,.rq-p,.rq-e,.rq-f,.rq-tb').forEach(function (x) { io.observe(x); }); $('.rq-b').forEach(function (b) { ['pointerdown', 'wheel', 'touchstart'].forEach(function (v) { b.addEventListener(v, function (e) { if (v !== 'wheel' || Math.abs(e.deltaX) > Math.abs(e.deltaY)) b.dataset.main = 1; }, { passive: true }); }); }); glisser();
    });
  }
  /* au défilement : l'œuvre de la planche avance un peu moins vite que son texte ; les frises d'images glissent de côté, à la main dès qu'on les touche */
  var f = 0;
  function glisser() {
    f = 0; if (calme || !rp.classList.contains('open')) return; var H = rp.clientHeight, t0 = rp.getBoundingClientRect().top;
    if (V === 1 && !petit.matches) $('.rq-pi').forEach(function (p, i) { var r = p.parentNode.getBoundingClientRect(), c = (r.top + r.height / 2 - t0 - H / 2) / H; p.style.transform = 'translateY(' + (Math.max(-1, Math.min(1, i ? c : Math.min(0, c))) * 34).toFixed(1) + 'px)'; });
    if (V === 3) $('.rq-b').forEach(function (b, i) { if (b.dataset.main) return; var r = b.getBoundingClientRect(), c = Math.max(0, Math.min(1, (t0 + H - r.top) / (H + r.height))), x = Math.min(b.scrollWidth - b.clientWidth, petit.matches ? 260 : 620); b.scrollLeft = x * Math.max(0, c - .28) / .72; });
  }
  rp.addEventListener('scroll', function () { if (!f) f = requestAnimationFrame(glisser); }, { passive: true });
  var larg = 0; addEventListener('resize', function () { if (!rp.classList.contains('open')) return; var p = petit.matches; if (larg !== p) { larg = p; var i = rp.querySelector('.rp-in'); if (i) { delete i.dataset.rq; composer(); } } else tenir(); }); larg = petit.matches;
  new MutationObserver(composer).observe(rp, { childList: true }); composer();
  function ouverte() { root.classList.toggle('rq-on', rp.classList.contains('open')); } new MutationObserver(ouverte).observe(rp, { attributes: true, attributeFilter: ['class'] }); ouverte();
})();
