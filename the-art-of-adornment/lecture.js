/* The Art of Adornment · LA LECTURE VALIDÉE par Laura-Rachel le 18 décembre 2026 (51 à 66). À conserver.
   Dans l'essai : l'œuvre entière traverse le titre, la première phrase en majesté, l'œuvre qui se colore au fil de la lecture, l'année et les références en marge,
   l'exergue qui s'encre, l'en-tête qui s'efface, la lecture du soir, l'essai suivant en scène, la phrase à envoyer en carte.
   Autour de la une : le menu ouvert sur les œuvres, toute la revue d'un regard, la recherche par les œuvres.
   Bloc autonome : il habille les pages que composent perspectives.js et essai.js, sans rien retirer à la frise ni à l'atlas. Styles : lecture.css. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver || !window.CSS || !CSS.supports('translate', '1px')) return;
  var host = B.host, nav = B.nav, root = document.documentElement, body = document.body, D = 'une/', fin = matchMedia('(hover:hover)').matches, calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ORD = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], ES = { heritage: ['public-luxury', 'art-deco-india', 'archive'], diamonds: ['lab-grown', 'forever', 'inclusion'], markets: ['trust', 'rarity', 'gold'], maisons: ['icon', 'hand', 'time'], clients: ['virtues', 'self-purchase', 'purpose'] }, KE = [];
  ORD.forEach(function (r) { KE = KE.concat(ES[r]); });
  /* l'œuvre de chaque essai : [image, largeur, hauteur, hauteur à l'ouverture, hauteur sur téléphone (en vw), posée au sol, titre clair sur l'œuvre, hauteur en fin d'essai, gravure] */
  var OE = {
    'public-luxury': ['eugenie.webp', 1247, 1351, 640, 86, 1, 0, 372], 'art-deco-india': ['patiala.webp', 1101, 1203, 620, 84, 1, 0, 340], archive: ['r-archive.jpg', 1400, 933, 430, 57, 0, 0, 240, 1],
    'lab-grown': ['v-plume.webp', 319, 830, 620, 100, 0, 1, 340], forever: ['pectoral.webp', 2000, 1429, 470, 62, 0, 0, 270], inclusion: ['cristal.webp', 1119, 1326, 540, 80, 0, 0, 300],
    trust: ['r-trust.jpg', 1400, 933, 440, 57, 0, 1, 240], rarity: ['r-rarity.jpg', 1400, 933, 430, 57, 0, 0, 240, 1], gold: ['couronne.webp', 1936, 1443, 500, 62, 0, 0, 250],
    icon: ['montre.webp', 1031, 1453, 560, 80, 0, 0, 320], hand: ['r-hand.jpg', 1400, 933, 440, 57, 0, 1, 240], time: ['v-urne.webp', 611, 790, 560, 80, 0, 1, 310],
    virtues: ['v-intaille.webp', 571, 790, 540, 80, 0, 1, 300], 'self-purchase': ['rembrandt.webp', 1300, 1787, 640, 84, 1, 1, 372], purpose: ['coquillages.webp', 1624, 829, 340, 46, 0, 0, 180]
  };
  /* les appels de référence : [paragraphe, repère dans la phrase (ou rang de la phrase ; -1 : fin du paragraphe), rang de la référence]. Seulement là où le texte nomme l'auteur ou l'objet. */
  var RF = {
    'public-luxury': [[3, 'Plin', 1], [4, 'Cic', 0], [6, 1, 2], [7, 'Bernard', 3], [14, 'Altagamma', 7]], 'art-deco-india': [[0, -1, 5], [8, 'Patiala', 6]], archive: [[3, 'Hobsbawm', 0], [1, 'Cartier', 4], [6, 'Windsor', 2], [8, 'Jacqueau', 7]],
    'lab-grown': [[3, 'Voltaire', 0], [4, 'Rousseau', 1], [9, 'Hume', 2], [10, '2019', 4]], forever: [[0, 'Lavoisier', 0], [2, 'Tennant', 1], [6, '1887', 5], [7, 'Gerety', 7]], inclusion: [[0, 'Pearson', 3], [3, 'Gübelin', 0], [9, 'Koivula', 2]],
    trust: [[0, 'Plant', 5], [3, 'Boutan', 1], [4, 'Verneuil', 0]], rarity: [[0, -1, 4], [2, 'Smith', 0], [7, 'Argyle', 5]], gold: [[0, 'Atahualpa', 3], [1, '2025', 2], [3, 'Koh-i-Noor', 1], [4, 'Hope', 4], [4, '2007', 0]],
    icon: [[0, '1917', 0], [3, 1, 4], [4, 'Alhambra', 5], [5, 'Belting', 1], [6, 'Cipullo', 6]], hand: [[0, 'Prosp', 0], [2, '1933', 2], [4, '2010', 3], [5, '1994', 4]], time: [[5, 'Rosa', 0]], virtues: [[2, 'Marbod', 0], [5, 'Kunz', 2]],
    'self-purchase': [[0, 'Payn', 2], [2, 'Metropolitan', 3], [5, 'Illouz', 0]], purpose: [[0, 'Bizmoune', 5], [3, 'Stiner', 1], [9, 'Gennep', 0]]
  };
  var UI = {
    fr: { soir: 'Lire le soir', jour: 'Lire le jour', enc: 'Encore {n} min', en1: 'Encore une minute', lu: 'Essai lu', une: 'À la une', ens: 'ENSUITE', ca: 'En faire une carte', sv: 'Enregistrer l’image', se: 'Envoyer', co: 'Copier la phrase', cd: 'Phrase copiée', fe: 'Fermer', q: 'Que cherchez-vous ?', ex: 'Quinze essais. Par exemple', all: 'Tous les essais', ref: 'Référence', no: 'Aucun essai pour « {q} ».', rs: function (n, q) { return ['', 'Un', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze', 'Treize', 'Quatorze', 'Quinze'][n] + (n > 1 ? ' essais' : ' essai') + ' pour « ' + q + ' »'; }, sg: ['Cartier', 'émeraude', 'Louvre', 'Inde', 'perle'], g: ['« ', ' »'], ph: { heritage: 'Des œuvres que l’on garde, et qui nous regardent.', diamonds: 'Les profondeurs de la terre, ramenées à la lumière.', markets: 'Ce que vaut la beauté, une fois pesée.', maisons: 'L’art de guider une Maison à travers le temps.', clients: 'Ce que le corps confie au bijou.' } },
    en: { soir: 'Read by night', jour: 'Read by day', enc: '{n} min left', en1: 'One minute left', lu: 'Essay read', une: 'Front page', ens: 'NEXT', ca: 'Make a card of it', sv: 'Save the image', se: 'Send', co: 'Copy the line', cd: 'Line copied', fe: 'Close', q: 'What are you looking for?', ex: 'Fifteen essays. For instance', all: 'All essays', ref: 'Reference', no: 'No essay for “{q}”.', rs: function (n, q) { return ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen'][n] + (n > 1 ? ' essays' : ' essay') + ' for “' + q + '”'; }, sg: ['Cartier', 'emerald', 'Louvre', 'India', 'pearl'], g: ['“', '”'], ph: { heritage: 'Works that we keep, and that keep watch over us.', diamonds: 'The depths of the earth, brought back to the light.', markets: 'What beauty is worth, once it has been weighed.', maisons: 'The art of guiding a Maison through time.', clients: 'What the body confides to the jewel.' } },
    it: { soir: 'Leggere di sera', jour: 'Leggere di giorno', enc: 'Ancora {n} min', en1: 'Ancora un minuto', lu: 'Saggio letto', une: 'Prima pagina', ens: 'DOPO', ca: 'Farne una cartolina', sv: 'Salvare l’immagine', se: 'Inviare', co: 'Copiare la frase', cd: 'Frase copiata', fe: 'Chiudere', q: 'Che cosa cercate?', ex: 'Quindici saggi. Per esempio', all: 'Tutti i saggi', ref: 'Riferimento', no: 'Nessun saggio per «{q}».', rs: function (n, q) { return ['', 'Un', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei', 'Sette', 'Otto', 'Nove', 'Dieci', 'Undici', 'Dodici', 'Tredici', 'Quattordici', 'Quindici'][n] + (n > 1 ? ' saggi' : ' saggio') + ' per «' + q + '»'; }, sg: ['Cartier', 'smeraldo', 'Louvre', 'India', 'perla'], g: ['«', '»'], ph: { heritage: 'Opere che custodiamo, e che ci guardano.', diamonds: 'Le profondità della terra, riportate alla luce.', markets: 'Quanto vale la bellezza, una volta pesata.', maisons: 'L’arte di guidare una Maison attraverso il tempo.', clients: 'Ciò che il corpo confida al gioiello.' } },
    zh: { soir: '夜间阅读', jour: '日间阅读', enc: '还剩 {n} 分钟', en1: '还剩一分钟', lu: '已读完', une: '首页', ens: '下一篇', ca: '制成卡片', sv: '保存图片', se: '发送', co: '复制此句', cd: '已复制', fe: '关闭', q: '您想找什么？', ex: '共十五篇文章。例如', all: '全部文章', ref: '参考文献', no: '没有与“{q}”相关的文章。', rs: function (n, q) { return '“' + q + '”：' + n + ' 篇文章'; }, sg: ['卡地亚', '祖母绿', '卢浮宫', '印度', '珍珠'], g: ['“', '”'], ph: { heritage: '我们守护的作品，也在凝视我们。', diamonds: '大地深处，重见光明。', markets: '美，一经称量，价值几何。', maisons: '引领世家穿越时间的艺术。', clients: '身体向珠宝倾诉的一切。' } }
  };
  /* le titre en deux ou trois lignes quand la coupe naturelle ne suffit pas */
  var LG = { 'lab-grown': { fr: ['Le diamant', 'de synthèse,', 'nouvelle querelle du luxe'], en: ['The Synthetic', 'Diamond', 'and the New Quarrel over Luxury'], it: ['Il diamante', 'sintetico,', 'nuova disputa sul lusso'] }, time: { fr: ['Le temps', 'des pierres,', 'le temps des Maisons'], en: ['The Time', 'of Stones,', 'the Time of Maisons'], it: ['Il tempo', 'delle pietre,', 'il tempo delle Maison'] }, trust: { fr: ['La confiance,', 'monnaie des pierres'], en: ['Trust,', 'the Currency of Stones'], it: ['La fiducia,', 'moneta delle pietre'] }, inclusion: { fr: ['L’inclusion,', 'éloge du défaut'], en: ['The Inclusion,', 'in Praise of the Flaw'], it: ['L’inclusione,', 'elogio del difetto'] }, 'art-deco-india': { zh: ['装饰艺术', '欠印度的一笔债'], fr: ['Ce que l’Art déco', 'doit à l’Inde'], en: ['What Art Deco', 'Owes to India'], it: ['Ciò che l’Art déco', 'deve all’India'] }, forever: { zh: ['当真', '永恒吗？'], fr: ['Éternel,', 'vraiment\u00a0?'], en: ['Forever,', 'Really?'], it: ['Eterno,', 'davvero?'] }, rarity: { zh: ['稀有', '之后的稀有'], fr: ['La rareté', 'après la rareté'], en: ['Rarity', 'after Rarity'], it: ['La rarità', 'dopo la rarità'] }, archive: { fr: ['L’archive,', 'matière première'], en: ['The Archive', 'as Raw Material'], it: ['L’archivio,', 'materia prima'] }, 'public-luxury': { fr: ['Le joyau,', 'luxe public'], en: ['The Jewel', 'as Public Luxury'], it: ['Il gioiello,', 'lusso pubblico'] }, gold: { zh: ['黄金', '永不消亡'], fr: ['L’or ne', 'meurt jamais'], en: ['Gold', 'Never Dies'], it: ['L’oro non', 'muore mai'] }, purpose: { zh: ['珠宝', '有什么用？'], fr: ['À quoi sert', 'un bijou\u00a0?'], en: ['What Is', 'a Jewel For?'], it: ['A che cosa', 'serve un gioiello?'] }, hand: { zh: ['手的', '知识'], fr: ['La main', 'qui sait'], en: ['The Hand', 'That Knows'], it: ['La mano', 'che sa'] }, virtues: { zh: ['宝石', '之“德”'], fr: ['Les vertus', 'des pierres'], en: ['The Virtues', 'of Stones'], it: ['Le virtù', 'delle pietre'] }, 'self-purchase': { zh: ['送自己', '一件珠宝'], fr: ['S’offrir', 'un bijou'], en: ['Buying', 'a Jewel', 'for Oneself'], it: ['Regalarsi', 'un gioiello'] }, icon: { zh: ['一件经典', '的诞生'], fr: ['Naissance', 'd’une icône'], en: ['The Birth', 'of an Icon'], it: ['Nascita', 'di un’icona'] } };

  var DATA = {}, WAIT = {}, lang = 'en', cur = null, vole = null, nuit = false, y0 = 0;
  function $(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function q1(q, r) { return (r || document).querySelector(q); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ty(s) { s = String(s || '').replace(/'/g, '’'); return lang === 'fr' ? s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s; }
  function sup(s) { return esc(s).replace(/\b([IVX]+)e\b/g, '$1<sup>e</sup>'); }
  function ri(s) { return sup(ty(s)).replace(/\[([^\]]+)\]\([^)\s]*(?:\([^)]*\)[^)\s]*)*\)/g, '$1').replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  function nu(s) { return ty(s).replace(/\[([^\]]+)\]\([^)\s]*\)+/g, '$1').replace(/\*/g, ''); }
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  B.ph = function (r, l) { return ((UI[l] || UI.en).ph || {})[r] || ''; };
  [].forEach.call(document.querySelectorAll('.n-rk .m-ph'), function (x) { if (!x.textContent) x.textContent = B.ph(x.closest('.n-rk').dataset.r, B.lang()); });
  function nom(r) { var a = q1('.hd-2 a[data-sec="' + r + '"]', nav); return a ? a.textContent : r; }
  function src(e) { return D + OE[e][0]; }
  function classe(e) { return OE[e][8] ? 'mul' : /webp$/.test(OE[e][0]) ? 'jo' : ''; }
  function im(e, x) { return '<img class="' + classe(e) + '" src="' + src(e) + '" width="' + OE[e][1] + '" height="' + OE[e][2] + '" decoding="async" alt=""' + (x || '') + '>'; }
  function norm(s) { return (s || '').replace(/[’']/g, "'").replace(/[\u00a0\u202f\s]+/g, ' ').trim(); }

  function load(l, cb) {
    if (DATA[l]) return cb(); if (WAIT[l]) { WAIT[l].push(cb); return; } WAIT[l] = [cb];
    fetch('perspectives-' + l + '.txt').then(function (r) { return r.text(); }).then(function (t) {
      var by = {}; t.replace(/\r/g, '').split(/^=== */m).slice(1).forEach(function (b) {
        var L = b.split('\n'), e = {}, i = 1; for (; i < L.length && L[i].trim(); i++) { var m = L[i].match(/^(\w+):\s*(.*)$/); if (m) e[m[1]] = m[2]; }
        var z = L.slice(i).join('\n').split(/\nrefs:\s*\n/); e.paras = z[0].split(/\n\s*\n/).map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(function (x) { return x && !/^(fig|quote): /.test(x); }); e.refs = (z[1] || '').split('\n').filter(function (x) { return /^- /.test(x); }).map(function (x) { return x.slice(2).trim(); }); by[L[0].trim()] = e;
      });
      DATA[l] = by; var w = WAIT[l]; WAIT[l] = null; w.forEach(function (f) { f(); });
    }).catch(function () { WAIT[l] = null; });
  }
  function langue() { var l = B.lang(); return UI[l] ? l : 'en'; }
  function slugDe(ar) { var h = norm((q1('.pv-at', ar) || {}).textContent), d = DATA[lang]; for (var i = 0; i < KE.length; i++) if (d[KE[i]] && norm(ty(d[KE[i]].title)) === h) return KE[i]; return ''; }
  function aller(e) { if (B.rub) B.rub(); var p = q1('.pv', host) || host, a = document.createElement('a'); a.dataset.slug = e; a.href = '#'; a.style.display = 'none'; p.appendChild(a); a.click(); if (a.parentNode) a.remove(); scrollTo(0, 0); }

  /* ---------- l'ouverture ---------- */
  function coupe(e, t) {
    var l = LG[e] && LG[e][lang]; if (l && norm(l.join(lang === 'zh' ? '' : ' ')) === norm(t)) return l;
    if (lang === 'zh') { var m = t.search(/[，：,:]/); if (m > 0) return [t.slice(0, m + 1), t.slice(m + 1)]; var k = Math.ceil(t.length / 2); return t.length < 5 ? ['', t] : [t.slice(0, k), t.slice(k)]; }
    var w = t.split(' '), b = 1, best = 1e9; for (var i = 1; i < w.length; i++) { var d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length * .8); if (d < best) { best = d; b = i; } } return [w.slice(0, b).join(' '), w.slice(b).join(' ')];
  }
  function ouverture(e, E, cap) {
    var t = ty(E.title), L = coupe(e, t), n = L.length, li = function () { return L.map(function (x, i) { return '<span class="' + (i === n - 1 ? 'ld' : 'ls') + '"><i>' + esc(x) + '</i></span>'; }).join(''); }, o = OE[e];
    return '<div class="lc-ou' + (e === 'archive' ? ' pale' : '') + '" data-e="' + e + '"><span class="lc-k">' + esc(nom(E.rubric)) + '</span><div class="lc-t de" role="heading" aria-level="1" aria-label="' + esc(t) + '">' + li() + '</div>' + im(e).replace('class="', 'class="lc-oe ').replace('alt=""', 'alt="' + esc(cap.replace(/<br>/g, ', ').replace(/<[^>]+>/g, '')) + '"' + (/^(self-purchase|virtues|art-deco-india)$/.test(e) ? '' : ' data-zoom="' + e + '"')) + '<div class="lc-t dv" aria-hidden="true">' + li() + '</div>' + (o[6] ? '<div class="lc-mk" aria-hidden="true"><div class="lc-t">' + li() + '</div></div>' : '') + '<p class="lc-s">' + ri(E.standfirst) + '</p><p class="lc-c">' + cap + '</p></div>';
  }
  var navH = 185, Z = 1;
  /* la hauteur de l'en-tête déployé, même lorsqu'il est replié ou en train de s'ouvrir */
  function haut() { var sc = nav.classList.contains('sc'), ns = nav.classList.contains('nav-scrolled'), ov = nav.classList.contains('ov'), oh = root.classList.contains('ovh'), h; root.classList.add('lc-fixe'); root.classList.remove('ovh'); nav.classList.remove('sc', 'nav-scrolled', 'ov'); h = nav.offsetHeight; if (sc) nav.classList.add('sc'); if (ns) nav.classList.add('nav-scrolled'); if (ov) nav.classList.add('ov'); if (oh) root.classList.add('ovh'); void nav.offsetHeight; root.classList.remove('lc-fixe'); return h; }
  function mesurer() {
    if (!cur || !document.contains(cur.o)) return; var ctn = q1('.pv-ct', host), r = ctn.getBoundingClientRect(), W = root.clientWidth, H = innerHeight, o = cur.o, ou = o.firstChild; Z = ctn.offsetWidth ? r.width / ctn.offsetWidth : 1; var cs = getComputedStyle(ctn), pl = parseFloat(cs.paddingLeft) * Z, cw = r.width - pl - parseFloat(cs.paddingRight) * Z, fl = W <= 760 || W <= 1020 && H > W; root.classList.toggle('lc-fl', fl);
    navH = haut(); root.style.setProperty('--lc-z', Z);
    var u = fl ? W / 1440 : Math.min(cw / 1284, Math.max(.7, (H - navH) / 650)); [cur.o, cur.s, cur.p].forEach(function (n) { if (!n) return; n.style.setProperty('--u', u.toFixed(4) + 'px'); n.style.zoom = Math.abs(Z - 1) > .002 ? (1 / Z).toFixed(5) : ''; n.style.setProperty('--ml', -(n === cur.p ? n.parentNode.getBoundingClientRect().left + parseFloat(getComputedStyle(n.parentNode).paddingLeft) * Z : r.left + pl).toFixed(2) + 'px'); n.style.setProperty('--vw', W + 'px'); });
    body.style.setProperty('--lcu', u.toFixed(4) + 'px');
    o.style.marginTop = '0px'; var y = o.getBoundingClientRect().top + scrollY; o.style.marginTop = (navH - y) + 'px';
    var hh = fl ? 0 : Math.max(470 * u, Math.min(H - navH - 14, 790 * u)); bd.style.setProperty('--lcw', cw + 'px'); ou.style.height = fl ? '' : hh + 'px'; var X = OE[ou.dataset.e], ow = ou.clientWidth, g = q1('.lc-oe', ou), T = $('.lc-t', ou), L = $('.lc-t.de span i', ou), n = L.length;
    T.forEach(function (t) { t.style.fontSize = '100px'; }); var ws = L.map(function (i) { return i.offsetWidth; }), ls = Math.max.apply(0, ws.slice(0, -1).concat([1])), ld = ws[n - 1], lh = lang === 'zh' ? 1.12 : .98, fs;
    var R = X[1] / X[2], h, w, x, top;
    if (!fl) {
      fs = Math.min(250 * u, ow * (n > 2 ? .56 : .6) / ls * 100, ow * (n > 2 ? .97 : .9) / ld * 100, (hh * .72 - 14 * u) / (n * lh)); h = Math.min(X[3] * u, hh - (X[5] ? 12 : 34) * u); w = h * R;
      var bout = ls * fs / 100; x = Math.max(440 * u - (X[5] ? 0 : w * .08), bout - w * .16); x = Math.min(x, ow - w - 188 * u); if (x < bout * .55) x = Math.min(bout * .72, ow - w); top = X[5] ? hh - h : Math.max(8, Math.min((hh - h) * .42, hh - h - 20));
      if (!X[5] && /webp$/.test(X[0])) top = Math.min(top, fs * lh * (n - 1) * (R > 1.7 ? .98 : .62)); if (/jpg$/.test(X[0])) top = Math.max(top, Math.min(fs * lh * (n - 1) * (X[8] ? .62 : .9), hh - h - 30 * u));
      var ac = /^[ÀÂÉÈÊÎÔÛÙ]/.test(L[0].textContent) ? fs * .1 : 0; T.forEach(function (t) { t.style.fontSize = fs + 'px'; t.style.lineHeight = lh; t.style.top = 12 * u + ac + 'px'; }); q1('.lc-s', ou).style.paddingTop = '';
    } else {
      fs = Math.min(21.5 * W / 100, ow * .8 / ls * 100, ow / ld * 100); h = X[4] * W / 100; w = h * R; if (w > ow) { w = ow; h = w / R; } top = 54 + (n - 1) * fs * lh - fs * (X[8] ? .34 : /jpg$/.test(X[0]) ? -.04 : X[5] ? -.42 : .34); x = Math.min(ow - w, Math.max(0, (ow - w) * .62));
      T.forEach(function (t) { t.style.fontSize = fs + 'px'; t.style.lineHeight = lh; t.style.top = '54px'; }); q1('.lc-s', ou).style.paddingTop = Math.max(top + h, 54 + n * fs * lh) + 22 + 'px';
    }
    g.style.height = h + 'px'; g.style.width = w + 'px'; g.style.left = x + 'px'; g.style.top = top + 'px';
    var mk = q1('.lc-mk', ou); if (mk) { var m = 'url("' + new URL(src(ou.dataset.e), document.baseURI).href + '") ' + x + 'px ' + top + 'px/' + w + 'px ' + h + 'px no-repeat'; mk.style.webkitMask = mk.style.mask = m; }
    if (cur.s) { var mt = q1('.lc-mt', cur.s), nx = mt.children.length, F = 250 * u; mt.style.fontSize = F + 'px'; var tw = 0; $('i', mt).forEach(function (i) { tw += i.offsetWidth; }); if (tw > mt.clientWidth * .96) mt.style.fontSize = F * mt.clientWidth * .94 / tw + 'px'; }
    marges();
  }
  /* la marge : l'œuvre à droite, l'année à gauche ; sans place, elles rejoignent le texte */
  function marges() {
    var t = cur && cur.t; if (!t) return; var r = t.getBoundingClientRect(), W = root.clientWidth, d = W - r.right, g = r.left; t.classList.toggle('lc-mg', g >= 245); t.classList.toggle('lc-md', d >= 236); root.classList.toggle('lc-large', d >= 236);
    t.style.setProperty('--gx', Math.min(54, g * .16) / Z + 'px'); t.style.setProperty('--gw', Math.min(250, d - 54 - 22) / Z + 'px'); var s = Math.min(210, d - 110); doe.style.width = s + 'px'; doe.style.height = s * 1.3 + 'px'; doe.style.left = r.right + (d - s) / 2 + 'px';
  }

  /* ---------- le texte ---------- */
  function finPhrase(s, i) { for (; i < s.length; i++) { if (/[。！？]/.test(s[i])) { while (/[”’」』）]/.test(s[i + 1] || '')) i++; return i + 1; } if (/[.!?]/.test(s[i])) { if (/[.]/.test(s[i]) && /(^|[\s\u00a0.(])[A-ZÀ-Ü]$/.test(s.slice(0, i))) continue; var j = i + 1; while (/[\u00a0\u202f ]?[»”’")\]]/.test(s.slice(j, j + 2)) && /[»”’")\]]/.test(s.slice(j, j + 2))) j += /[»”’")\]]/.test(s[j]) ? 1 : 2; if (j >= s.length || (/\s/.test(s[j]) && /[A-ZÀ-Ü«“"‘(]/.test(s.slice(j).trim()[0] || 'A'))) return j; } } return s.length; }
  function lieu(p, n) { var w = document.createTreeWalker(p, 4), t; while ((t = w.nextNode())) { if (t.parentNode.closest('.lc-n,.lc-ap,.lc-an')) continue; if (n <= t.length) return [t, n]; n -= t.length; } return null; }
  function texteDe(p) { var w = document.createTreeWalker(p, 4), t, s = ''; while ((t = w.nextNode())) if (!t.parentNode.closest('.lc-n,.lc-ap,.lc-an')) s += t.data; return s; }
  function texte(E, e, t) {
    var u = UI[lang], P = $('p', t).filter(function (p) { return p.parentNode === t; }); if (P.length !== E.paras.length) return;
    var p0 = P[0], s0 = texteDe(p0), k = finPhrase(s0, 0), ph = s0.slice(0, k).trim();
    /* les références */
    var C = []; (RF[e] || []).forEach(function (x) {
      var p = P[x[0]], s = p && texteDe(p), a = 0, r = E.refs[x[2]]; if (!p || !r) return;
      if (typeof x[1] === 'number') { if (x[1] < 0) a = s.length; else { for (var i = 0; i <= x[1] && a < s.length; i++) a = finPhrase(s, a); } } else { var i0 = norm(s).length === s.trim().length ? s.indexOf(x[1]) : s.indexOf(x[1]); if (i0 < 0) { if (lang !== 'zh') return; a = s.length; } else a = finPhrase(s, i0); }
      if (x[0] === 0 && a <= k) a = s.length; C.push([x[0], a, r, p]);
    });
    C.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).forEach(function (c, i) { c.n = i + 1; }); C.slice().reverse().forEach(function (c) {
      var z = lieu(c[3], c[1]); if (!z) return; var b = document.createElement('a'), n = document.createElement('span'), id = 'lcn' + c.n; b.href = '#' + id; b.setAttribute('role', 'button'); b.className = 'lc-ap'; b.textContent = c.n; b.setAttribute('aria-label', u.ref + ' ' + c.n); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', id); n.className = 'lc-n'; n.id = id; n.innerHTML = ri(c[2]);
      var g = document.createRange(); g.setStart(z[0], z[1]); g.insertNode(b); b.parentNode.insertBefore(document.createTextNode('\u2060'), b); c[3].appendChild(n); note(b, n, c[3]);
    });
    /* la première phrase en majesté */
    if (ph.length > 8 && k < s0.length - 20) {
      var z1 = lieu(p0, k), g1 = document.createRange(), w1 = document.createElement('span'); if (z1) { g1.setStart(p0, 0); g1.setEnd(z1[0], z1[1]); w1.className = 'lc-p0'; w1.appendChild(g1.extractContents()); p0.insertBefore(w1, p0.firstChild); var nx = w1.nextSibling; if (nx && nx.nodeType === 3) nx.data = nx.data.replace(/^\s+/, '');
        var m = document.createElement('p'); m.className = 'lc-ph' + (ph.length > 150 ? ' tl' : ph.length > 92 ? ' l' : ''); var mots = lang === 'zh' ? ph.split('') : ph.split(' '); m.innerHTML = mots.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join(lang === 'zh' ? '' : ' '); var bx = document.createElement('div'); bx.className = 'lc lc-pb'; bx.appendChild(m); t.parentNode.insertBefore(bx, t); cur.p = bx; p0.classList.add('lc-p1');
        var f = p0.previousElementSibling; if (f && f.classList.contains('tfig')) t.insertBefore(p0, f); }
    }
    /* les années, hors de la place de l'exergue */
    var vu = {}; P.forEach(function (p, i) { var x = q1('.xg', t), a = x && x.previousElementSibling, b = x && x.nextElementSibling, c = b && b.nextElementSibling; if (x && (p === a || p === b || p === c)) return; var y = (texteDe(p).match(/(^|[^\d.,])(1[0-9]{3}|20[0-2][0-9])(?![\d])/g) || []).map(function (z) { return z.slice(-4); }).filter(function (z) { return !vu[z]; })[0]; if (!y) return; vu[y] = 1; var s = document.createElement('span'); s.className = 'lc-an'; s.setAttribute('aria-hidden', 'true'); s.textContent = y; p.insertBefore(s, p.firstChild); p.classList.add('lc-ay'); });
    exergue(t);
  }
  function note(b, n, p) {
    var f = false; function on(v) { if (v && cur.t.classList.contains('lc-md')) { var a = b.getBoundingClientRect(), c = p.getBoundingClientRect(); n.style.top = (a.top - c.top) / Z - 6 + 'px'; } else n.style.top = ''; n.classList.toggle('on', v); b.setAttribute('aria-expanded', v); root.classList.toggle('lc-note', !!q1('.lc-n.on', cur.t)); }
    b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') on(true); }); b.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && !f) on(false); }); b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); f = !f; on(f); });
  }
  /* l'exergue s'encre mot à mot ; essai.js le compose, il peut arriver après nous */
  function exergue(t) {
    var x = q1('.xg', t); if (!x || x.dataset.lc) return; x.dataset.lc = '1'; x.removeAttribute('aria-hidden'); var w = document.createTreeWalker(q1('.xg-t', x), 4), N = [], n; while ((n = w.nextNode())) N.push(n); var q = N.map(function (z) { return z.data; }).join('').replace(/\s+/g, ' ').trim();
    N.forEach(function (z) { if (!z.data.trim()) return; var f = document.createDocumentFragment(); (lang === 'zh' ? z.data.split('') : z.data.split(/( )/)).forEach(function (m) { if (!m.trim()) return f.appendChild(document.createTextNode(m)); var i = document.createElement('i'); i.className = 'lc-m'; i.textContent = m; f.appendChild(i); }); z.parentNode.replaceChild(f, z); });
    $('.xg-l,.xg-p', x).forEach(function (l) { l.setAttribute('aria-hidden', 'true'); }); var b = document.createElement('button'); b.type = 'button'; b.className = 'lc-cb'; b.textContent = UI[lang].ca; b.addEventListener('click', function () { carte(q); }); q1('.xg-t', x).appendChild(b);
  }

  /* ---------- la suite ---------- */
  function suite(e, ar) {
    var L = $('.rl a[data-slug]', ar).map(function (a) { return a.dataset.slug; }).filter(function (x) { return OE[x]; }).slice(0, 3); if (L.length < 3) return null; var d = DATA[lang], s = document.createElement('div'); s.className = 'lc lc-su';
    s.innerHTML = '<div class="lc-sc"><div class="lc-mt" aria-hidden="true">' + UI[lang].ens.split('').map(function (c, i) { return '<i style="--i:' + i + '">' + c + '</i>'; }).join('') + '</div><div class="lc-s3">' + L.map(function (x) { return '<button type="button" tabindex="-1" aria-hidden="true" data-v="' + x + '">' + im(x, ' loading="lazy" style="--h:' + OE[x][7] + ';--r:' + (OE[x][1] / OE[x][2]).toFixed(3) + (OE[x][5] ? '' : ';--b:18') + '"') + '</button>'; }).join('') + '</div></div><div class="lc-t3">' + L.map(function (x) { return '<a href="' + window.TAOA_BASE + '/' + x + '" data-v="' + x + '"><span>' + esc(nom(d[x].rubric)) + '</span><b>' + esc(ty(d[x].title)) + '</b><em>' + esc(nu(d[x].dek)) + '</em></a>'; }).join('') + '</div>';
    [$('.lc-s3 button', s), $('.lc-t3 a', s)].forEach(function (G) { G.forEach(function (x, i) { x.addEventListener('click', function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); ev.stopPropagation(); aller(x.dataset.v); }); x.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse') s.dataset.s = i; }); x.addEventListener('pointerleave', function () { delete s.dataset.s; }); }); }); return s;
  }

  /* ---------- la page ---------- */
  var doe = document.createElement('div'); doe.className = 'lc lc-do'; doe.innerHTML = '<img class="g0" alt=""><img class="g1" alt="">'; doe.setAttribute('aria-hidden', 'true'); body.appendChild(doe);
  var bd = document.createElement('div'); bd.className = 'lc lc-bd'; bd.innerHTML = '<div><b></b><span></span></div>'; body.appendChild(bd); if (window.ResizeObserver) new ResizeObserver(function () { root.style.setProperty('--lc-nh', nav.offsetHeight + 'px'); }).observe(nav);
  function quitter() { if (!cur) return; cur = null; nuit = false; root.classList.remove('lc-on', 'lc-bas', 'lc-lit', 'lc-note', 'lc-nuit', 'lc-soir', 'lc-voile', 'lc-large'); root.style.removeProperty('--lc-l'); bc.classList.remove('on'); carteFin(); if (!root.classList.contains('nv-une')) teinte(0); }
  /* le soir : derrière chaque essai, une œuvre liée à son sujet (une/so-<essai>.webp, .lc-ciel dans lecture.css), chargée quand on demande le soir. Originaux de musée en grande définition : la première série, tirée des illustrations de 1280 px, était floue sur un écran Retina. Un nouvel essai a besoin de la sienne, et d'une ligne ici : son crédit, ou la figure de l'essai qui le donne déjà */
  var SOIRS = {
    'public-luxury': { fr: "Giovanni Paolo Panini, La Rome antique, 1757, détail. The Metropolitan Museum of Art, New York.", en: "Giovanni Paolo Panini, Ancient Rome, 1757, detail. The Metropolitan Museum of Art, New York.", it: "Giovanni Paolo Panini, Roma antica, 1757, particolare. The Metropolitan Museum of Art, New York.", zh: "乔瓦尼·保罗·帕尼尼，《古罗马》，1757年，局部。大都会艺术博物馆，纽约。" },
    'art-deco-india': { fr: "Le durbar de l’empereur Akbar Shah II, Inde, 1820-1830, détail. The Metropolitan Museum of Art, New York.", en: "Durbar of Emperor Akbar Shah II, India, 1820–30, detail. The Metropolitan Museum of Art, New York.", it: "Il durbar dell’imperatore Akbar Shah II, India, 1820-1830, particolare. The Metropolitan Museum of Art, New York.", zh: "《阿克巴·沙二世皇帝的杜尔巴》，印度，1820至1830年，局部。大都会艺术博物馆，纽约。" },
    'archive': { fr: "Le sanctuaire d’Itsukushima, à Miyajima, paravent japonais, première moitié du XVIIe siècle, détail. The Metropolitan Museum of Art, New York.", en: "The shrine of Itsukushima, at Miyajima, Japanese screen, first half of the 17th century, detail. The Metropolitan Museum of Art, New York.", it: "Il santuario di Itsukushima, a Miyajima, paravento giapponese, prima metà del XVII secolo, particolare. The Metropolitan Museum of Art, New York.", zh: "宫岛严岛神社，日本屏风，17世纪上半叶，局部。大都会艺术博物馆，纽约。" },
    'lab-grown': { fr: "Peter van der Doort, Le Laboratoire de l’alchimiste, gravure pour l’Amphitheatrum de Heinrich Khunrath, détail. The Metropolitan Museum of Art, New York.", en: "Peter van der Doort, The Alchemist’s Laboratory, engraving for Heinrich Khunrath’s Amphitheatrum, detail. The Metropolitan Museum of Art, New York.", it: "Peter van der Doort, Il laboratorio dell’alchimista, incisione per l’Amphitheatrum di Heinrich Khunrath, particolare. The Metropolitan Museum of Art, New York.", zh: "彼得·范德多尔特，《炼金术士的实验室》，海因里希·昆拉特著作插图版画，局部。大都会艺术博物馆，纽约。" },
    'forever': 'forever-d1',
    'inclusion': { fr: "Atelier des Castrucci, paysage en pierres dures, XVIIe siècle, détail. The Metropolitan Museum of Art, New York.", en: "Castrucci workshop, landscape in hardstones, 17th century, detail. The Metropolitan Museum of Art, New York.", it: "Bottega dei Castrucci, paesaggio in pietre dure, XVII secolo, particolare. The Metropolitan Museum of Art, New York.", zh: "卡斯特鲁奇工坊，硬石镶嵌风景，17世纪，局部。大都会艺术博物馆，纽约。" },
    'trust': 'trust-f5',
    'rarity': { fr: "Samuel Bourne, Le col de Manirung, Himalaya, années 1860, détail. The Metropolitan Museum of Art, New York.", en: "Samuel Bourne, The Manirung Pass, Himalayas, 1860s, detail. The Metropolitan Museum of Art, New York.", it: "Samuel Bourne, Il passo di Manirung, Himalaya, anni 1860, particolare. The Metropolitan Museum of Art, New York.", zh: "塞缪尔·伯恩，《马尼朗山口》，喜马拉雅，19世纪60年代，局部。大都会艺术博物馆，纽约。" },
    'gold': { fr: "Nicolas Poussin, Midas se lavant à la source du Pactole, vers 1627, détail. The Metropolitan Museum of Art, New York.", en: "Nicolas Poussin, Midas Washing at the Source of the Pactolus, c. 1627, detail. The Metropolitan Museum of Art, New York.", it: "Nicolas Poussin, Mida si lava alla sorgente del Pattolo, 1627 circa, particolare. The Metropolitan Museum of Art, New York.", zh: "尼古拉·普桑，《迈达斯在帕克托洛斯河源头洗浴》，约1627年，局部。大都会艺术博物馆，纽约。" },
    'icon': 'icon-i2',
    'hand': { fr: "J. R. Lucotte, L’atelier du fourbisseur, planche de l’Encyclopédie de Diderot et d’Alembert, 1765, détail. The Metropolitan Museum of Art, New York.", en: "J. R. Lucotte, The swordmaker’s workshop, plate from Diderot and d’Alembert’s Encyclopédie, 1765, detail. The Metropolitan Museum of Art, New York.", it: "J. R. Lucotte, La bottega dello spadaio, tavola dell’Encyclopédie di Diderot e d’Alembert, 1765, particolare. The Metropolitan Museum of Art, New York.", zh: "J. R. 吕科特，《制剑工坊》，狄德罗与达朗贝尔《百科全书》图版，1765年，局部。大都会艺术博物馆，纽约。" },
    'time': 'time-k3',
    'virtues': { fr: "Piero di Cosimo, Portrait de femme, dit de Simonetta Vespucci, vers 1490. Musée Condé, Chantilly.", en: "Piero di Cosimo, Portrait of a Woman, said to be Simonetta Vespucci, c. 1490. Musée Condé, Chantilly.", it: "Piero di Cosimo, Ritratto di donna, detto di Simonetta Vespucci, 1490 circa. Musée Condé, Chantilly.", zh: "皮耶罗·迪·科西莫，《女子肖像》，约1490年。孔代博物馆，尚蒂伊。" },
    'self-purchase': { fr: "Alfred Stevens, La Robe japonaise, vers 1872, détail. The Metropolitan Museum of Art, New York.", en: "Alfred Stevens, The Japanese Robe, c. 1872, detail. The Metropolitan Museum of Art, New York.", it: "Alfred Stevens, La veste giapponese, 1872 circa, particolare. The Metropolitan Museum of Art, New York.", zh: "阿尔弗雷德·史蒂文斯，《日本长袍》，约1872年，局部。大都会艺术博物馆，纽约。" },
    'purpose': { fr: "Théodore Caruelle d’Aligny, Paysage avec une grotte, détail. The Metropolitan Museum of Art, New York.", en: "Théodore Caruelle d’Aligny, Landscape with a Cave, detail. The Metropolitan Museum of Art, New York.", it: "Théodore Caruelle d’Aligny, Paesaggio con una grotta, particolare. The Metropolitan Museum of Art, New York.", zh: "泰奥多尔·卡吕埃尔·达利尼，《有洞穴的风景》，局部。大都会艺术博物馆，纽约。" }
  };
  var mtc = q1('meta[name="theme-color"]', document), tcj = mtc ? mtc.content : '';
  var ciel = document.createElement('div'); ciel.className = 'lc-ciel'; ciel.setAttribute('aria-hidden', 'true'); body.insertBefore(ciel, body.firstChild);
  function peindre() {
    if (!cur || !(cur.e in SOIRS) || ciel.dataset.e === cur.e) return; var e = cur.e, u = D + 'so-' + e + (matchMedia('(max-width:760px)').matches ? '-m' : '') + '.webp?v=2970', i = new Image(); ciel.dataset.e = e; ciel.classList.remove('la'); ciel.style.backgroundImage = '';
    ciel._i = i; i.onload = function () { if (ciel.dataset.e !== e) return; ciel.style.backgroundImage = 'url(' + u + ')'; ciel.classList.add('la'); }; i.src = u;
  }
  function creditSoir(ar, e, l) {
    var x = SOIRS[e], f = typeof x === 'string' && q1('img[src*="art-' + x + '.jpg"]', ar), c = f && f.closest('figure') && q1('figcaption', f.closest('figure')), t = x && typeof x === 'object' ? x[l] || x.en : c ? c.textContent.trim() : '';
    return t ? '<span class="lc-cn">' + ({ fr: 'Au fond, teinté de bleu : ', it: 'Sullo sfondo, virato in blu: ', zh: '背景（蓝色调）：' }[l] || 'Background, tinted blue: ') + esc(t) + '</span>' : '';
  }
  /* la peinture de nuit se voit à l'ouverture, et là où l'on a demandé le soir (y0) ; elle se voile, sans disparaître, pendant la lecture */
  function voile(y, H) { var v = function (d, m) { return m + cl((d - H * .12) / (H * .7)) * (.8 - m); }; root.style.setProperty('--lc-vo', Math.min(v(y, .1), v(Math.abs(y - y0), .42)).toFixed(3)); root.classList.toggle('lc-voile', y > 40); }
  function teinte(t) { var x = function (a, c) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (c[i] - v) * t); }).join(',') + ')'; }; var s = root.classList.contains('lc-nuit') && cur, p = s ? 'rgb(12,25,36)' : x([239, 229, 211], [231, 218, 194]); root.style.setProperty('--pp', p); root.style.setProperty('--lc-mo', s ? 'rgb(92,120,136)' : x([220, 204, 176], [205, 184, 148])); if (mtc) mtc.content = s ? p : tcj; }
  function monter() {
    var ar = q1('.pv-ar', host); if (!ar) return quitter(); var l = langue(); if (!DATA[l]) return load(l, monter);
    if (cur && cur.ar === ar && document.contains(cur.o)) { if (cur.t) exergue(cur.t); if (!cur.s) { cur.s = suite(cur.e, ar); if (cur.s) { ar.parentNode.insertBefore(cur.s, ar.nextSibling); mesurer(); } } soir(ar); return; }
    lang = l; var e = slugDe(ar); if (!e) return quitter(); if (cur && cur.e !== e) nuit = false; var E = DATA[l][e], t = q1('.pv-tx', ar), c = B.cartel && B.cartel(e, l); if (!t || !c) return;
    cur = { ar: ar, e: e, t: t }; var cap = sup(c[0]) + '<br>' + sup(c[1]) + (c[2] ? '<br>' + c[2] : '') + creditSoir(ar, e, l);
    var o = document.createElement('div'); o.className = 'lc lc-op'; o.lang = l === 'zh' ? 'zh-Hans' : l; o.innerHTML = ouverture(e, E, cap); cur.o = o; ar.parentNode.insertBefore(o, ar); root.classList.add('lc-on'); root.classList.toggle('lc-nuit', nuit); root.classList.toggle('lc-soir', nuit); if (nuit) peindre();
    texte(E, e, t); cur.m = parseInt((q1('.pv-dim', ar) || {}).textContent, 10) || 4; cur.s = suite(e, ar); if (cur.s) ar.parentNode.insertBefore(cur.s, ar.nextSibling); soir(ar);
    q1('b', bd).textContent = ty(E.title); bd.lang = o.lang; $('img', doe).forEach(function (i) { i.src = src(e); i.className = i.className.slice(0, 2) + (OE[e][8] ? ' mul' : ''); });
    mesurer(); entree(o.firstChild); lire(); [60, 300, 700, 1400].forEach(function (d) { setTimeout(function () { if (cur && cur.o === o && (Math.abs(o.getBoundingClientRect().top + scrollY - navH) > 1 || Math.abs(haut() - navH) > 1)) { mesurer(); if (o.vise) o.vise(); } }, d); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (cur && cur.o === o) mesurer(); });
  }
  function entree(ou) {
    var v = vole; vole = null; if (!v || v.e !== ou.dataset.e || calme) { if (v) v.n.remove(); ou.classList.add('en'); return; }
    var g = q1('.lc-oe', ou); ou.classList.add('en', 'vo'); g.style.visibility = 'hidden'; var vi = ou.parentNode.vise = function () { var r = g.getBoundingClientRect(); ['left', 'top', 'width', 'height'].forEach(function (p) { v.n.style[p] = r[p] + 'px'; }); }; requestAnimationFrame(function () { requestAnimationFrame(vi); }); setTimeout(function () { g.style.visibility = ''; ou.parentNode.vise = null; v.n.style.transition = 'opacity .25s'; v.n.style.opacity = 0; setTimeout(function () { v.n.remove(); }, 280); }, 1180);
  }
  /* une-blocs.js prévient : l'essai s'ouvre depuis l'œuvre, qui vole jusqu'à sa place */
  B.vole = function (e, r, s) { if (calme || !OE[e]) return; var n = new Image(); n.className = 'lc-vol' + (OE[e][8] ? ' mul' : ''); n.alt = ''; n.src = src(e); ['left', 'top', 'width', 'height'].forEach(function (p) { n.style[p] = r[p] + 'px'; }); body.appendChild(n); vole = { e: e, n: n }; setTimeout(function () { if (vole && vole.n === n) { n.remove(); vole = null; } }, 4000); };
  /* les pages de rubrique (.rp) et la recherche (.so) s'ouvrent par-dessus l'essai : elles ne sont jamais de nuit (demande du 23 décembre) */
  function hors() { return !!document.querySelector('.rp.open,.so.open'); }
  var gu = 0; function guetter() {
    if (gu) return; gu = new MutationObserver(function () { if (!nuit || root.classList.contains('lc-nuit') !== hors()) return; net(); lire(); });
    [].forEach.call(document.querySelectorAll('.rp,.so'), function (x) { gu.observe(x, { attributes: true, attributeFilter: ['class'] }); });
  }
  var tn = 0; function net() { root.classList.add('lc-net'); clearTimeout(tn); tn = setTimeout(function () { root.classList.remove('lc-net'); }, 900); }
  /* du jour au soir d'un seul geste : on attend que l'image soit prête, puis toute la page passe ensemble (fondu du navigateur, ou d'un coup s'il ne sait pas). Jamais couche par couche : la planche claire restait visible derrière le texte */
  function passer(b) {
    var va = !nuit, fait = false;
    function pose() {
      if (!document.contains(b)) return; nuit = va; y0 = scrollY; guetter(); net(); root.classList.toggle('lc-nuit', nuit); root.classList.toggle('lc-soir', nuit); b.textContent = nuit ? UI[lang].jour : UI[lang].soir; lire();
    }
    function go() {
      if (fait) return; fait = true; b._p = 0; if (!document.contains(b)) return;
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) { root.classList.add('lc-fondu'); var f = function () { root.classList.remove('lc-fondu'); }; document.startViewTransition(pose).finished.then(f, f); } else pose();
    }
    if (b._p) return; b._p = 1; if (!va) return go();
    peindre(); var i = ciel._i; if (!i) return go(); setTimeout(go, 2500); (i.decode ? i.decode() : Promise.resolve()).then(go, go);
  }
  function soir(ar) { if (q1('.lc-so', ar)) return; var b = document.createElement('button'); b.type = 'button'; b.className = 'lc-so'; b.textContent = nuit ? UI[lang].jour : UI[lang].soir; b.addEventListener('click', function () { passer(b); }); ['pointerenter', 'touchstart', 'focus'].forEach(function (v) { b.addEventListener(v, peindre, { passive: true }); }); ar.insertBefore(b, ar.firstChild); }
  var tq = 0; function dem() { if (!tq) tq = requestAnimationFrame(lire); }
  function lire() {
    tq = 0; if (!cur || !cur.t || !document.contains(cur.t)) return; var H = innerHeight, c = cur.t.getBoundingClientRect(), l = cl((H * .55 - c.top) / Math.max(1, c.height - H * .1)), y = scrollY, u = UI[lang], n = Math.ceil(cur.m * (1 - l));
    if (nuit) { root.classList.toggle('lc-nuit', !hors()); voile(y, H); }   /* la suite et le pied de page restent dans la nuit (demande du 23 décembre) ; les rubriques, jamais */
    root.style.setProperty('--lc-l', l.toFixed(4)); root.classList.toggle('lc-lit', c.top < H * .5 && c.bottom > H * .62); teinte(cl(y / Math.max(1, root.scrollHeight - H)));

    root.classList.toggle('lc-bas', y >= H * .7);   /* le menu reste en haut ; la barre de lecture vient dessous */
    q1('span', bd).textContent = l >= .99 ? u.lu : n <= 1 ? u.en1 : u.enc.replace('{n}', n);
    $('.lc-ay', cur.t).forEach(function (p) { if (p.classList.contains('vu')) return; var r = p.getBoundingClientRect(); if (r.top < H * .8) p.classList.add('vu'); }); if (cur.s && cur.s.getBoundingClientRect().top < H * .8) cur.s.classList.add('vu');
    var A = [[cur.p && $('i', cur.p), cur.p, .9, .42]], x = q1('.xg-t', cur.t); if (x) A.push([$('.lc-m', x), q1('.xg', cur.t), .66, .3]); A.forEach(function (z) { if (!z[0] || !z[0].length) return; var q = calme ? 1 : cl((H * z[2] - z[1].getBoundingClientRect().top) / (H * z[3])); z[0].forEach(function (i, k) { i.classList.toggle('on', q * z[0].length > k + .2); }); });
  }
  addEventListener('scroll', dem, { passive: true }); var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { mesurer(); dem(); }, 90); });

  /* ---------- la carte ---------- */
  var bc = document.createElement('button'); bc.type = 'button'; bc.className = 'lc-bc'; body.appendChild(bc); var ca = document.createElement('div'); ca.className = 'lc lc-ca'; ca.setAttribute('role', 'dialog'); ca.setAttribute('aria-modal', 'true'); ca.innerHTML = '<div class="cf"><img alt=""><div class="cb"><button type="button" class="se"></button><a class="sv" download="the-art-of-adornment.png"></a><button type="button" class="cq"></button><button type="button" class="cz"></button></div></div>'; body.appendChild(ca);
  var phq = '', blob = null, url = '';
  function carteFin() { if (!ca.classList.contains('on')) return; ca.classList.remove('on'); root.style.overflow = ''; }
  function img(s) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = s; }); }
  function carte(q) {
    if (!cur) return; phq = q; blob = null; var e = cur.e, u = UI[lang], T = ty(DATA[lang][e].title), O = OE[e]; bc.classList.remove('on'); q1('.se', ca).textContent = u.se; q1('.sv', ca).textContent = u.sv; q1('.cq', ca).textContent = u.co; q1('.cz', ca).textContent = u.fe; ca.setAttribute('aria-label', u.ca);
    var f = "'Libre Caslon Display','EB Garamond','Noto Serif SC','Songti SC',serif";
    Promise.all([img(src(e)), document.fonts ? document.fonts.load('60px "Libre Caslon Display"') : 0, document.fonts ? document.fonts.load('24px Outfit') : 0]).then(function (r) {
      var W = 1080, H = 1350, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = W; c.height = H; x.fillStyle = '#EFE5D3'; x.fillRect(0, 0, W, H); x.fillStyle = '#26221E'; x.textBaseline = 'alphabetic';
      var M = lang === 'zh' ? q.split('') : q.split(' '), sep = lang === 'zh' ? '' : ' ', fs = 106, L; for (; fs > 40; fs -= 2) { x.font = '400 ' + fs + 'px ' + f; L = []; var o = ''; M.forEach(function (m) { var n = o ? o + sep + m : m; if (x.measureText(n).width > W - 180 && o) { L.push(o); o = m; } else o = n; }); L.push(o); if (L.length * fs * 1.16 <= 600) break; }
      L.forEach(function (l, i) { x.fillText(l, 90, 90 + fs * .86 + i * fs * 1.16); });
      var haut = 90 + L.length * fs * 1.16 + 40, bas = H - 190, hm = Math.min(O[5] ? 620 : 520, H - 150 - haut), wm = hm * O[1] / O[2]; if (wm > 640) { wm = 640; hm = wm * O[2] / O[1]; }
      if (r[0]) { x.save(); if (O[8]) x.globalCompositeOperation = 'multiply'; else if (/webp$/.test(O[0])) { x.shadowColor = 'rgba(84,58,22,.3)'; x.shadowBlur = 30; x.shadowOffsetY = 26; } x.drawImage(r[0], W - 90 - wm, bas - hm, wm, hm); x.restore(); }
      x.fillStyle = '#62584E'; x.font = "400 27px Outfit,'Noto Sans SC',sans-serif"; x.fillText('Laura-Rachel Dubos di Fiorini', 90, H - 112); x.fillText(T, 90, H - 74);
      var s = q1('.tt-c'); if (s) { var v = s.getAttribute('viewBox').split(' ').map(Number), k = 340 / v[2]; x.save(); x.translate(W - 90 - 340, H - 74 - v[3] * k + 2); x.scale(k, k); x.fillStyle = '#26221E'; $('path', s).forEach(function (p) { x.fill(new Path2D(p.getAttribute('d'))); }); x.restore(); }
      c.toBlob(function (bl) { if (!bl || !cur) return; blob = bl; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(bl); q1('img', ca).src = url; q1('img', ca).alt = q; var a = q1('.sv', ca); a.href = url; a.download = 'the-art-of-adornment-' + e + '.png'; var ok = false; try { ok = navigator.canShare && navigator.canShare({ files: [new File([bl], a.download, { type: 'image/png' })] }); } catch (z) {} q1('.se', ca).style.display = ok ? '' : 'none'; ca.classList.add('on'); root.style.overflow = 'hidden'; q1('.cz', ca).focus({ preventScroll: true }); }, 'image/png');
    });
  }
  q1('.se', ca).addEventListener('click', function () { try { navigator.share({ files: [new File([blob], 'the-art-of-adornment-' + cur.e + '.png', { type: 'image/png' })], text: 'https://difiorini.com/the-art-of-adornment/' + cur.e }).catch(function () {}); } catch (z) {} });
  q1('.cq', ca).addEventListener('click', function () { var b = q1('.cq', ca), g = UI[lang].g; try { navigator.clipboard.writeText(g[0] + phq + g[1] + ' Laura-Rachel Dubos di Fiorini, ' + ty(DATA[lang][cur.e].title) + ', The Art of Adornment. https://difiorini.com/the-art-of-adornment/' + cur.e).then(function () { b.textContent = UI[lang].cd; setTimeout(function () { b.textContent = UI[lang].co; }, 1600); }, function () {}); } catch (z) {} });
  q1('.cz', ca).addEventListener('click', carteFin); ca.addEventListener('click', function (e) { if (e.target === ca) carteFin(); });
  function choix() { var s = getSelection(); if (!s.rangeCount) return ''; var f = s.getRangeAt(0).cloneContents(); $('.lc-ap,.lc-n,.lc-an,.xg', f).forEach(function (x) { x.remove(); }); return f.textContent.replace(/[ \n\t]+/g, ' ').trim(); }
  document.addEventListener('selectionchange', function () { if (!cur) return; var s = getSelection(), n = s.anchorNode && (s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement), t = s.isCollapsed ? '' : choix(); if (t.length < (lang === 'zh' ? 5 : 12) || t.length > 280 || !n || !n.closest('.pv-tx,.lc-pb')) return bc.classList.remove('on'); var r = s.getRangeAt(0).getBoundingClientRect(); bc.textContent = UI[lang].ca; bc.classList.add('on'); bc.style.left = Math.max(12, Math.min(root.clientWidth - bc.offsetWidth - 12, r.left + r.width / 2 - bc.offsetWidth / 2)) + 'px'; bc.style.top = r.bottom + scrollY + 14 + 'px'; });
  bc.addEventListener('pointerdown', function (e) { e.preventDefault(); }); bc.addEventListener('click', function () { var t = choix(); getSelection().removeAllRanges(); if (t) carte(t); });

  /* ---------- toute la revue d'un regard ; la recherche ---------- */
  function pan(c) { var n = document.createElement('div'); n.className = 'lc lc-pl ' + c; n.setAttribute('role', 'dialog'); n.setAttribute('aria-modal', 'true'); n.setAttribute('inert', ''); body.appendChild(n); return n; }
  var mur = pan('lc-mur'), ch = pan('lc-ch'), back = null;
  function ouvrir(n) { if (!n.classList.contains('on')) back = back || document.activeElement; n.style.setProperty('--u', (root.clientWidth <= 760 ? root.clientWidth / 1440 : Math.min(1.18, root.clientWidth / 1440, innerHeight / 800)).toFixed(4) + 'px'); n.lang = lang === 'zh' ? 'zh-Hans' : lang; n.removeAttribute('inert'); n.scrollTop = 0; n.classList.add('on'); root.style.overflow = 'hidden'; }
  function fermer() { var o = false; [mur, ch].forEach(function (n) { if (n.classList.contains('on')) { o = true; n.classList.remove('on', 'pret'); n.setAttribute('inert', ''); } }); if (o) { root.style.overflow = ''; if (back && back.focus) back.focus({ preventScroll: true }); back = null; } return o; }
  function ouvre(e, i) { if (B.rub) B.rub(); var r = i.getBoundingClientRect(), c = { left: r.left, top: r.top, width: r.width, height: r.height }; back = null; fermer(); if (root.classList.contains('nv-une') && B.une) { B.une(e, c); } else aller(e); }
  function murs() {
    lang = langue(); load(lang, function () { var d = DATA[lang], i = 0; mur.setAttribute('aria-label', UI[lang].all); mur.innerHTML = '<button type="button" class="fer">' + UI[lang].fe + '</button><div class="in"><div class="g5">' + ORD.map(function (r) { return '<div class="c5"><b>' + esc(nom(r)) + '</b>' + ES[r].map(function (e) { return '<button type="button" data-v="' + e + '" style="--i:' + i++ + '">' + im(e) + '<span>' + esc(ty(d[e].title)) + '</span></button>'; }).join('') + '</div>'; }).join('') + '</div></div>'; ouvrir(mur); setTimeout(function () { mur.classList.add('pret'); }, 1300); q1('.fer', mur).focus({ preventScroll: true }); });
  }
  function fold(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase(); }
  function chercher() {
    lang = langue(); load(lang, function () { var u = UI[lang]; ch.setAttribute('aria-label', u.q); ch.innerHTML = '<button type="button" class="fer">' + u.fe + '</button><div class="in"><input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" spellcheck="false" placeholder="' + u.q + '" aria-label="' + u.q + '"><div class="mt"><span aria-live="polite">' + u.ex + '</span>' + u.sg.map(function (q) { return '<button type="button" data-q="' + q + '">' + q + '</button>'; }).join('') + '<button type="button" class="all">' + u.all + '</button></div><div class="re"></div></div>';
      var I = q1('input', ch); I.addEventListener('input', function () { resultats(I.value); }); I.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = q1('.re button', ch); if (a) a.click(); } }); $('[data-q]', ch).forEach(function (b) { b.addEventListener('click', function () { I.value = b.dataset.q; resultats(I.value); I.focus(); }); }); ouvrir(ch); I.focus({ preventScroll: true }); });
  }
  function resultats(v) {
    var d = DATA[lang], u = UI[lang], z = q1('.re', ch), n = q1('.mt span', ch), q = fold(v.trim()); z.innerHTML = ''; if (q.length < (lang === 'zh' ? 1 : 2)) { n.textContent = u.ex; return; }
    var re = new RegExp((lang === 'zh' ? '()' : '(^|[^a-z0-9])') + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), R = KE.map(function (e) { var E = d[e]; if (!E.h) { E.x = nu(E.paras.join(' ')); E.h = fold(ty(E.title) + ' ' + nu(E.dek) + ' ' + nu(E.standfirst || '')); E.f = fold(E.x); } var a = re.test(E.h), b = re.exec(E.f); return { e: e, v: (a ? 100 : 0) + (b ? E.f.split(q).length : 0), m: b }; }).filter(function (x) { return x.v; }).sort(function (a, b) { return b.v - a.v; });
    n.textContent = R.length ? u.rs(R.length, v.trim()) : u.no.replace('{q}', v.trim());
    R.forEach(function (r) {
      var E = d[r.e], x = E.x, t = esc(nu(E.dek)); if (r.m && E.f.length === x.length) { var a = r.m.index + r.m[1].length, g = finAvant(x, a), f = finPhrase(x, a), s0 = x.slice(g, a), s2 = x.slice(a + q.length, f); if (s0.length > 80) s0 = '… ' + s0.slice(lang === 'zh' ? s0.length - 30 : s0.indexOf(' ', s0.length - 76) + 1); if (s2.length > 80) s2 = s2.slice(0, lang === 'zh' ? 34 : s2.lastIndexOf(' ', 76)) + ' …'; t = esc(s0) + '<mark>' + esc(x.slice(a, a + q.length)) + '</mark>' + esc(s2); }
      z.insertAdjacentHTML('beforeend', '<button type="button" data-v="' + r.e + '">' + im(r.e) + '<h4>' + esc(ty(E.title)) + '</h4><p>' + t + '</p></button>');
    });
  }
  function finAvant(s, a) { for (var i = a - 1; i > 0; i--) if (/[。！？]/.test(s[i]) || /[.!?]/.test(s[i]) && /\s/.test(s[i + 1] || '')) return i + (/[。！？]/.test(s[i]) ? 1 : 2); return 0; }
  [mur, ch].forEach(function (n) { n.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.classList.contains('fer')) return fermer(); if (b.classList.contains('all')) { ch.classList.remove('on'); ch.setAttribute('inert', ''); return murs(); } if (b.dataset.v) ouvre(b.dataset.v, q1('img', b)); }); });
  addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (ca.classList.contains('on')) carteFin(); else if (fermer()) e.stopImmediatePropagation(); }, true);
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return; if (t.closest('nav.tb [data-find]')) { e.preventDefault(); e.stopImmediatePropagation(); q1('.hd-m', nav).classList.remove('open'); q1('.hd-b', nav).setAttribute('aria-expanded', 'false'); return chercher(); }
    var a = t.closest('.pv-ft a'); if (a && Object.keys(UI).some(function (l) { return UI[l].all === a.textContent.trim(); }) || a && a.dataset.lcAll) { e.preventDefault(); e.stopImmediatePropagation(); murs(); }
  }, true);
  /* le lien « Tous les essais » du pied de page */
  function pied() { var a = $('.pv-ft .pv-fl a', host).filter(function (x) { return !x.dataset.slug && !x.getAttribute('href') && Object.keys(UI).some(function (l) { return UI[l].all === x.textContent.trim(); }); })[0]; if (a) { a.setAttribute('href', '#'); a.dataset.lcAll = '1'; } }

  /* ---------- le menu s'ouvre sur les œuvres ---------- */
  var fe = document.createElement('div'); fe.className = 'lc lc-fe'; nav.appendChild(fe); var fK = '', fT = 0;
  function feu(r) {
    if (!r) { fK = ''; fe.classList.remove('on'); nav.classList.remove('lc-ouv'); return; } if (r === fK) return; var l = langue(); load(l, function () { lang = l; var d = DATA[l], u = UI[l]; fK = r; fe.style.setProperty('--u', (root.clientWidth <= 760 ? root.clientWidth / 1440 : Math.min(1.1, root.clientWidth / 1440, innerHeight / 800)).toFixed(4) + 'px'); fe.lang = l === 'zh' ? 'zh-Hans' : l;
      fe.innerHTML = '<div class="fi"><button type="button" class="fp" data-sec7="' + r + '">' + esc(u.ph[r]) + '</button>' + ES[r].map(function (e) { return '<button type="button" data-v="' + e + '">' + im(e) + '<b>' + esc(ty(d[e].title)) + '</b></button>'; }).join('') + '</div>'; fe.classList.add('on'); nav.classList.add('lc-ouv'); });
  }
  nav.addEventListener('mouseover', function (e) { if (!fin || root.clientWidth <= 900) return; var a = e.target.closest('.hd-2 a'); if (a && a.dataset.sec) { clearTimeout(fT); fT = setTimeout(function () { feu(a.dataset.sec); }, fK ? 60 : 130); } else if (a || e.target.closest('.hd-1')) { clearTimeout(fT); fT = setTimeout(function () { feu(''); }, 180); } else clearTimeout(fT); });
  nav.addEventListener('mouseleave', function () { clearTimeout(fT); fT = setTimeout(function () { feu(''); }, 220); });
  nav.addEventListener('focusin', function (e) { var a = e.target.closest('.hd-2 a'); if (a && a.dataset.sec && a.matches(':focus-visible') && root.clientWidth > 900) feu(a.dataset.sec); });
  nav.addEventListener('keydown', function (e) { if (e.key === 'Escape') feu(''); });
  /* tablette, au doigt : une première touche ouvre le menu, la seconde mène à la rubrique ; au téléphone, la page de la rubrique s'ouvre tout de suite */
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !nav.contains(e.target)) return; var a = e.target.closest('.hd-2 a'), b = e.target.closest('.lc-fe button'); if (b) { e.preventDefault(); e.stopImmediatePropagation(); if (b.dataset.sec7) { var x = q1('.hd-2 a[data-sec="' + b.dataset.sec7 + '"]', nav); feu(''); passe = true; if (x) x.click(); passe = false; return; } var i = q1('img', b), r = i.getBoundingClientRect(), c = { left: r.left, top: r.top, width: r.width, height: r.height }; feu(''); if (B.rub) B.rub(); if (root.classList.contains('nv-une') && B.une) return B.une(b.dataset.v, c); return aller(b.dataset.v); }
    if (!a) return feu(''); if (!passe && a.dataset.sec && !fin && root.clientWidth > 900 && fK !== a.dataset.sec) { e.preventDefault(); e.stopImmediatePropagation(); return feu(a.dataset.sec); } feu('');
  }, true); var passe = false;
  document.addEventListener('pointerdown', function (e) { if (fK && !nav.contains(e.target)) feu(''); }); addEventListener('scroll', function () { if (fK && !fin) feu(''); }, { passive: true });

  function tout() { pied(); monter(); }
  new MutationObserver(tout).observe(host, { childList: true, subtree: true }); tout();
})();
