/* The Art of Adornment · LA UNE VALIDÉE par Laura-Rachel le 18 décembre 2026. À conserver.
   Opinion (Rembrandt, la couronne, la montre), les cinq rubriques, la phrase autour du collier, la vitrine et le pied de page ;
   un clic sur une œuvre ouvre l'essai : l'œuvre grandit, l'ouverture du texte paraît à côté.
   Bloc autonome : il habille la une que compose perspectives.js, sans y toucher. Styles : une.css. Images : une/. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver || !window.CSS || !CSS.supports('translate', '1px')) return;
  var host = B.host, root = document.documentElement, body = document.body, D = 'une/', fin = matchMedia('(hover:hover)').matches, calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var KL = 'nv k1 k2 k3 k4 k7 k8 k18 k19 k21 k24 k25 k27 k29 k35 k36 k37 k43 k44 k45 k46 k49 k33 k50';
  var ORD = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], FORM = { heritage: 'F23', clients: 'F23', diamonds: 'A31', maisons: 'A31', markets: 'F21' };
  var ES = { heritage: ['public-luxury', 'art-deco-india', 'archive'], diamonds: ['lab-grown', 'forever', 'inclusion'], markets: ['trust', 'rarity', 'gold'], maisons: ['icon', 'hand', 'time'], clients: ['virtues', 'self-purchase', 'purpose'] };
  var KE = [], RB = {}; ORD.forEach(function (r) { ES[r].forEach(function (e) { KE.push(e); RB[e] = r; }); });
  var IMG = { 'public-luxury': 'r-saint-denis.jpg', 'art-deco-india': 'h-art-deco-india.jpg', archive: 'r-archive.jpg', trust: 'r-trust.jpg', rarity: 'r-rarity.jpg', hand: 'r-hand.jpg', 'self-purchase': 'h-self-purchase.jpg' };
  /* le bijou qui traverse chaque nom : [image, largeur, x, y, la lettre par langue] */
  var VJ = { heritage: ['couronne', 196, -50, -74, { fr: 7, en: 6, it: 7, zh: 2 }], diamonds: ['v-fermail', 192, -47, -66, { fr: 2, en: 2, it: 2, zh: 1 }, { en: -88, zh: -88 }], markets: ['v-paon', 150, -50, -78, { fr: 4, en: 4, it: 4, zh: 2 }], maisons: ['v-cox', 112, -50, -52, { fr: 5, en: 5, it: 5, zh: 1 }], clients: ['v-plume', 56, -50, -68, { fr: 6, en: 6, it: 6, zh: 2 }] };
  var VIT = [['gold', 'couronne', 300, 1936, 1443], ['inclusion', 'cristal', 262, 1119, 1326], ['time', 'v-urne', 300, 611, 790], ['forever', 'pectoral', 330, 2000, 1429], ['virtues', 'v-intaille', 270, 571, 790], ['icon', 'montre', 310, 1031, 1453], ['purpose', 'coquillages', 196, 1624, 829], ['lab-grown', 'v-plume', 340, 319, 830]];
  /* cartels : [gras, suite] en français, puis d'après le catalogue du musée */
  var CT = {
    'public-luxury': [['Pierre Paul Rubens', 'Le Couronnement de Marie de Médicis à Saint-Denis (détail), 1622-1625'], ['Peter Paul Rubens', 'The Coronation of Marie de’ Medici at Saint-Denis (detail), 1622–1625']],
    'art-deco-india': [['Bhupinder Singh, maharajah de Patiala', 'photographie anonyme, 1911'], ['Bhupinder Singh, Maharaja of Patiala', 'anonymous photograph, 1911']],
    archive: [['Maître P.R.K.', 'Projet de pendentif à l’Amour, 1609'], ['Master P.R.K.', 'Design for a Pendant with Cupid, 1609']],
    'lab-grown': [['Broche en plume de paon', 'dernier quart du XIXe siècle'], ['Peacock feather brooch', 'last quarter of the 19th century']],
    forever: [['Pectoral et collier de Sithathoryunet', 'vers 1887-1878 av. J.-C.'], ['Pectoral and Necklace of Sithathoryunet', 'ca. 1887–1878 B.C.']],
    inclusion: [['Pendentif-amulette, sphère de cristal de roche', 'IVe-Ve siècle'], ['Rock Crystal Amuletic Sphere Pendant', '4th–5th century']],
    trust: [['Petrus Christus', 'Un orfèvre dans son atelier, 1449'], ['Petrus Christus', 'A Goldsmith in his Shop, 1449']],
    rarity: [['Nicolas Antoine Taunay', 'Grand Collier en Brillants des Srs Boehmer et Bassange, vers 1785'], ['Nicolas Antoine Taunay', 'Grand Collier en Brillants des Srs Boehmer et Bassange, ca. 1785']],
    gold: [['Couronne de lierre en or, art grec', 'IVe-IIIe siècle av. J.-C.'], ['Wreath of ivy and berries, Greek', '4th–3rd century BCE']],
    icon: [['Wetherell & Janaway', 'Montre, vers 1790'], ['Wetherell & Janaway', 'Watch, ca. 1790']],
    hand: [['Charles Sprague Pearce', 'Le Joaillier arabe, vers 1882'], ['Charles Sprague Pearce', 'The Arab Jeweler, ca. 1882']],
    time: [['Francis Perigal', 'Montre à répétition, Londres, vers 1770'], ['Francis Perigal', 'Repeating watch, London, ca. 1770']],
    virtues: [['Portrait d’homme, intaille sur améthyste', 'Rome, vers 50-40 av. J.-C.'], ['Portrait of a man, amethyst intaglio', 'Roman, ca. 50–40 BCE']],
    'self-purchase': [['Rembrandt', 'Homme au turban, 1632'], ['Rembrandt', 'Man in Oriental Costume, 1632']],
    purpose: [['Collier de coquillages, Venado Beach', 'Ve-Xe siècle'], ['Shell Necklace, Venado Beach', '5th–10th century']]
  };
  var MET = 'The Metropolitan Museum of Art, New York';
  var UI = {
    fr: { vit: 'Vitrine', v1: 'Les bijoux de la revue', v2: 'Chacun mène à son essai.', un: 'Revenir à la une', li: 'Lire l’essai', pr: 'Essai précédent', su: 'Essai suivant', zo: 'Déplacez-vous sur l’œuvre, cliquez pour revenir', dp: 'Domaine public', tt: 'Toute la rubrique' },
    en: { vit: 'Vitrine', v1: 'The jewels of the review', v2: 'Each one leads to its essay.', un: 'Back to the front page', li: 'Read the essay', pr: 'Previous essay', su: 'Next essay', zo: 'Move over the work, click to return', dp: 'Public domain', tt: 'The whole section' },
    it: { vit: 'Vetrina', v1: 'I gioielli della rivista', v2: 'Ciascuno conduce al suo saggio.', un: 'Torna alla prima pagina', li: 'Leggi il saggio', pr: 'Saggio precedente', su: 'Saggio successivo', zo: 'Spostatevi sull’opera, cliccate per tornare', dp: 'Pubblico dominio', tt: 'Tutta la sezione' },
    zh: { vit: '橱窗', v1: '本刊的珠宝', v2: '每一件都通向一篇文章。', un: '返回首页', li: '阅读文章', pr: '上一篇', su: '下一篇', zo: '移动以细看作品，点击返回', dp: '公有领域', tt: '查看整个栏目' }
  };
  root.classList.add('nv-on');

  var DATA = {}, WAIT = {}, NV = [], T = {}, NOM = {}, lang = 'en', U = 1, Z = 1, op, OP, vit, vt, vw, RK = [], phr;
  function $(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function q1(q, r) { return (r || document).querySelector(q); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function ty(s) { s = String(s || '').replace(/\*/g, '').replace(/'/g, '’'); return lang === 'fr' ? s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s; }
  function sup(s) { return esc(s).replace(/\b([IVX]+)e\b/g, '$1<sup>e</sup>'); }
  function ct(e) { return CT[e][lang === 'fr' ? 0 : 1]; }
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };

  function load(l, cb) {
    if (DATA[l]) return cb(); if (WAIT[l]) { WAIT[l].push(cb); return; } WAIT[l] = [cb];
    fetch('perspectives-' + l + '.txt').then(function (r) { return r.text(); }).then(function (t) {
      var by = {}; t.replace(/\r/g, '').split(/^=== */m).slice(1).forEach(function (b) { var L = b.split('\n'), e = {}; for (var i = 1; i < L.length && L[i].trim(); i++) { var m = L[i].match(/^(\w+):\s*(.*)$/); if (m) e[m[1]] = m[2]; } by[L[0].trim()] = e; });
      DATA[l] = by; WAIT[l].forEach(function (f) { f(); }); WAIT[l] = null;
    }).catch(function () { WAIT[l] = null; });
  }

  /* ---------- les blocs ---------- */
  function nom(k, dev) {
    var s = NOM[k].toLocaleUpperCase(lang === 'zh' ? 'zh' : lang), L = s.split(''), v = VJ[k], n = v[4][lang];
    return '<' + (dev ? 'div' : 'h2') + ' class="mj m-' + k + (L.length > 9 ? ' n2' : ' n1') + '"' + (dev ? '' : ' aria-label="' + esc(NOM[k]) + '"') + '>' + L.map(function (c, i) {
      if (c === ' ') return '<i class="sp" style="--i:' + (i + 1) + '"></i>';
      var j = dev && i + 1 === n; return '<i' + (j ? ' class="ch"' : '') + ' style="--i:' + (i + 1) + '">' + c + (j ? '<img src="' + D + v[0] + '.webp" alt="" style="width:calc(' + v[1] + '*var(--u));transform:translate(' + v[2] + '%,' + (v[5] && v[5][lang] || v[3]) + '%)">' : '') + '</i>';
    }).join('') + '</' + (dev ? 'div' : 'h2') + '>';
  }
  function es(e) {
    var jo = !IMG[e], c = ct(e);
    return '<div class="es" data-e="' + e + '"><span class="im' + (jo ? ' jo' : '') + '"><img src="' + D + (jo ? 't-' + e + '.webp' : IMG[e]) + '" width="1400" height="933" loading="lazy" decoding="async" alt="' + esc(c.join(', ')) + '"></span><div><h4><a href="' + T[e].h + '" data-slug="' + e + '">' + esc(T[e].t) + '</a></h4><p>' + esc(T[e].d) + '</p><span class="ct"><b>' + sup(c[0]) + '</b><br>' + sup(c[1]) + '</span></div></div>';
  }
  function rubrique(k) {
    var f = FORM[k], h = nom(k), c = ES[k].map(es).join('');
    h = '<div class="n-hd">' + h + '<p class="m-ph">' + esc(PH(k)) + '</p></div>'; return '<div class="bk n-rk" data-r="' + k + '">' + (f === 'A31' ? '<div class="n-rb A31"><div class="st bx">' + h + '</div><div class="ca lg">' : '<div class="n-rb F2 ' + (f === 'F23' ? 'F23' : 'ton') + ' st">' + h + '<div class="ca">') + c + '</div><div class="m-seul"><div class="m-su"><span aria-hidden="true">' + ES[k].map(function (e, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</span><button type="button" data-tout="' + k + '">' + UI[lang].tt + ' →</button></div></div></div></div>';
  }
  function PH(k) { return B.ph ? B.ph(k, lang) : ''; }
  function debut(e) { var s = ty((DATA[lang][e] || {}).standfirst), p = s.match(/[^.!?。！？]+[.!?。！？]+\s*/g) || [s], o = p[0], m = lang === 'zh' ? 46 : 128; for (var i = 1; i < p.length && (o + p[i]).trim().length <= m; i++) o += p[i]; return o.trim(); }
  function opinion() {
    var w = NOM.opinion.toLocaleUpperCase(lang), n = w.length;
    var tx = function (k, e) { return '<button type="button" class="n-tx" data-k="' + k + '"><span class="r">' + esc(NOM[RB[e]]) + '</span><span class="t">' + esc(T[e].t) + '</span><span class="d">' + esc(T[e].d) + '</span><span class="f">' + esc(debut(e)) + '</span></button>'; };
    return '<div class="bk op0"><div class="hal"></div><div class="q1a q1d q13 st" data-foc=""><div class="sc"><h2 class="mot" aria-label="' + esc(NOM.opinion) + '">' + w.split('').map(function (c, i) { var t = (i + .5) / n; return '<i class="' + (t < .3 ? 'g1' : t > .7 || n < 3 && i ? 'g3' : 'g2') + '">' + c + '</i>'; }).join('') + '</h2>' +
      '<img class="o-couronne z3" src="' + D + 'couronne.webp" width="1936" height="1443" decoding="async" alt="' + esc(ct('gold').join(', ')) + '"><span class="n-fg"><img class="o-rembrandt z3 ctr" src="' + D + 'rembrandt.webp" width="1300" height="1787" decoding="async" alt="' + esc(ct('self-purchase').join(', ')) + '"></span><img class="o-montre z3" src="' + D + 'montre.webp" width="1031" height="1453" decoding="async" alt="' + esc(ct('icon').join(', ')) + '"></div>' +
      '<div class="n-tr">' + tx('gold', 'gold') + tx('self', 'self-purchase') + tx('icon', 'icon') + '</div></div></div>';
  }
  /* la Sélection : cinq titres, l'œuvre de chacun paraît à côté */
  var SI = { 'public-luxury': 'eugenie.webp', 'art-deco-india': 'patiala.webp', archive: 'r-archive.jpg', 'lab-grown': 'v-plume.webp', forever: 'pectoral.webp', inclusion: 'cristal.webp', trust: 'r-trust.jpg', rarity: 'r-rarity.jpg', gold: 'couronne.webp', icon: 'montre.webp', hand: 'r-hand.jpg', time: 'v-urne.webp', virtues: 'v-intaille.webp', 'self-purchase': 'rembrandt.webp', purpose: 'coquillages.webp' };
  /* dans l'ordre : ceux que ni la une, ni Opinion, ni la rubrique qui suit ne montrent déjà */
  var SEL = ['inclusion', 'rarity', 'time', 'forever', 'purpose', 'hand', 'virtues', 'archive', 'art-deco-india'];
  function selection(L) {
    return '<div class="bk n-sel"><div class="n-sg"><div class="n-sn"><p>' + esc(NOM.sel) + '</p>' + L.map(function (e, i) { return '<a href="' + T[e].h + '" data-s7="' + e + '" class="n7' + (i ? '' : ' on') + '"><span>' + esc(T[e].t) + '</span><span class="m-seul m-v"><img src="' + D + SI[e] + '" loading="lazy" decoding="async" alt=""></span></a>'; }).join('') + '</div><div class="n-si">' + L.map(function (e, i) { return '<img class="' + (i ? '' : 'on ') + (e === 'archive' || e === 'rarity' ? 'mul' : /webp$/.test(SI[e]) ? 'jo' : '') + '" data-i7="' + e + '" src="' + D + SI[e] + '" loading="lazy" decoding="async" alt="">'; }).join('') + '</div></div></div>';
  }
  function selire(n) {
    var A = $('.n-sn a', n), k = 0, pause = 0; if (!A.length) return; function va(e) { A.forEach(function (a, i) { var o = a.dataset.s7 === e; a.classList.toggle('on', o); if (o) k = i; }); $('.n-si img', n).forEach(function (i) { i.classList.toggle('on', i.dataset.i7 === e); }); }
    function ouvre(e) { entrer(e, q1('.es[data-e="' + e + '"] .im img', host), (petit() ? q1('[data-s7="' + e + '"] .m-v img', n) : q1('[data-i7="' + e + '"]', n)).getBoundingClientRect()); }
    A.forEach(function (a) { var e = a.dataset.s7; a.addEventListener('pointerenter', function (ev) { if (ev.pointerType === 'mouse') va(e); }); a.addEventListener('focus', function () { if (a.matches(':focus-visible')) va(e); }); a.addEventListener('click', function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; ev.preventDefault(); ev.stopPropagation(); pause = 1; va(e); ouvre(e); }); });
    $('.n-si img', n).forEach(function (i) { i.addEventListener('click', function () { ouvre(i.dataset.i7); }); });
    n.addEventListener('pointerenter', function () { pause = 1; }); n.addEventListener('pointerleave', function () { pause = 0; });
    var t = setInterval(function () { if (!document.contains(n)) return clearInterval(t); var r = n.getBoundingClientRect(); if (pause || calme || vo || document.hidden || r.bottom < 0 || r.top > innerHeight) return; va(A[(k + 1) % A.length].dataset.s7); }, 3400);
  }
  function petit() { return root.clientWidth <= 760; }
  function deux(s) { if (lang === 'zh') { if (s.length < 9) return [s, '']; var m = s.search(/[，,]/); m = m > 0 ? m + 1 : Math.ceil(s.length / 2); return [s.slice(0, m), s.slice(m)]; } var w = s.split(' '), b = 1, best = 1e9; for (var i = 1; i < w.length; i++) { var d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < best) { best = d; b = i; } } return [w.slice(0, b).join(' '), w.slice(b).join(' ')]; }
  function deuxCourbe(s) { if (lang === 'zh') return deux(s); var w = s.split(' '), o = '', i = 0, m = s.length * .42; while (i < w.length && (o + w[i]).length < m) o += w[i++] + ' '; return [o.trim(), w.slice(i).join(' ')]; }
  function trois(p, t, Q, m) {
    var zh = lang === 'zh', w = zh ? Q.split('') : Q.split(' '), g = zh ? '' : ' ', best = null, bd = 1e9, n = w.length, i, j, L = function (a, b) { return w.slice(a, b).join(g); };
    for (i = 1; i < n - 1; i++) for (j = i + 1; j < n; j++) { var l = [L(0, i), L(i, j), L(j)], d = Math.max(l[0].length, l[1].length * .97, l[2].length * 1.04); if (d < bd) { bd = d; best = l; } }
    return '<svg class="s3" viewBox="0 0 390 356" aria-hidden="true"><defs>' + best.map(function (x, k) { var y = 236 + k * 37; return '<path id="nvc' + k + '" d="M 18 ' + y + ' Q 195 ' + (y + 54) + ' 372 ' + y + '"/>'; }).join('') + '</defs><image href="' + p + '" x="30" y="30" width="330" height="168.5"/><text ' + m + ' x="195" y="52" font-size="22">' + esc(t[0]) + '</text><text ' + m + ' x="195" y="77" font-size="22">' + esc(t[1]) + '</text>' + best.map(function (x, k) { return '<text class="q"><textPath href="#nvc' + k + '" startOffset="50%" ' + m + '>' + esc(x) + '</textPath></text>'; }).join('') + '</svg>';
  }
  function phrase() {
    var Q = NOM.phrase, t = deux(T.purpose.t.replace(/\u00a0(?=[?!])/g, '\u00a0')), c = deuxCourbe(Q), A = 'M 84 60 A 476 468 0 0 0 1036 60', p = D + 'coquillages.webp', m = 'text-anchor="middle"';
    return '<div class="bk phr"><button type="button" data-e="purpose" aria-label="' + esc(Q + ' ' + T.purpose.t) + '"><svg class="s1" viewBox="0 0 1120 560" aria-hidden="true"><defs><path id="nva1" d="' + A + '"/><mask id="nvm1" maskUnits="userSpaceOnUse" x="-60" y="-60" width="1240" height="700"><path class="pt" pathLength="1" d="' + A + '"/></mask></defs><image href="' + p + '" x="165" y="40" width="790" height="403"/><text ' + m + ' x="560" y="96" font-size="46">' + esc(t[0]) + '</text><text ' + m + ' x="560" y="146" font-size="46">' + esc(t[1]) + '</text><g mask="url(#nvm1)"><text class="q"><textPath href="#nva1" startOffset="50%" ' + m + '>' + esc(Q) + '</textPath></text></g></svg>' +
      '<svg class="s2" viewBox="0 0 358 270" aria-hidden="true"><defs><path id="nvb1" d="M 40 40 A 139 158 0 0 0 318 40"/><path id="nvb2" d="M 8 40 A 171 190 0 0 0 350 40"/></defs><image href="' + p + '" x="64" y="30" width="230" height="117.4"/><text ' + m + ' x="179" y="46" font-size="15">' + esc(t[0]) + '</text><text ' + m + ' x="179" y="63" font-size="15">' + esc(t[1]) + '</text><text class="q"><textPath href="#nvb1" startOffset="50%" ' + m + '>' + esc(c[0]) + '</textPath></text><text class="q"><textPath href="#nvb2" startOffset="50%" ' + m + '>' + esc(c[1]) + '</textPath></text></svg>' + trois(p, t, Q, m) + '</button></div>';
  }
  function vitrine() {
    var u = UI[lang];
    return '<div class="bk vit"><div class="st"><h2 class="mj" aria-label="' + u.vit + '">' + u.vit.toLocaleUpperCase(lang).split('').map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</h2></div><div class="n-vw"><div class="vt">' + VIT.map(function (v) { return '<button type="button" data-e="' + v[0] + '" aria-label="' + esc(T[v[0]].t) + '"><span class="m-bj"><img src="' + D + v[1] + '.webp" width="' + v[3] + '" height="' + v[4] + '" loading="lazy" decoding="async" style="--h:calc(' + v[2] + '*var(--u))" alt=""></span><span class="m-seul m-lg">' + esc(T[v[0]].t) + '</span></button>'; }).join('') + '</div></div><div class="vl" aria-live="polite"><p class="on">' + u.v1 + '<small>' + u.v2 + '</small></p>' + VIT.map(function (v) { return '<p data-e="' + v[0] + '">' + esc(T[v[0]].t) + '<small>' + sup(ct(v[0])[0]) + '</small></p>'; }).join('') + '</div></div>';
  }
  function pied() { var m = q1('.tt-m'), s = q1('.tt-ms'); if (!m || !s) return ''; return '<div class="bk pied"><div class="tit"><svg class="ms" viewBox="' + s.getAttribute('viewBox') + '" aria-hidden="true">' + s.innerHTML + '</svg><svg class="m" viewBox="' + m.getAttribute('viewBox') + '" role="img" aria-label="The Art of Adornment">' + m.innerHTML + '</svg><img class="col" src="' + D + 'pectoral.webp" width="2000" height="1429" loading="lazy" decoding="async" alt="' + esc(ct('forever').join(', ')) + '"><span class="n-tg">' + esc(NOM.tag) + '</span></div></div>'; }

  function bloc(h, cls) { var n = document.createElement('div'); n.className = KL + (cls ? ' ' + cls : ''); n.lang = lang === 'zh' ? 'zh-Hans' : lang; n.innerHTML = h; NV.push(n); return n; }
  function apres(a, n) { a.parentNode.insertBefore(n, a.nextSibling); }
  function monter() {
    var ctn = q1('.pv-ct', host); if (!ctn) return;
    if (q1('.pv-ar', ctn)) { root.classList.remove('nv-une'); lin(); if (vo) fermer(true); return; }
    if (q1('.nv', ctn)) return; var rs = $('.pv-rs', ctn), gr = q1('.pv-gr', ctn), lr = q1('.pv-lr', ctn), ft = q1('.pv-ft', ctn); if (rs.length < 5 || !gr || !ft) return;
    var l = B.lang(); if (!UI[l]) l = 'en'; if (!DATA[l]) return load(l, monter);
    lang = l; NV = []; T = {}; NOM = {};
    $('.pv-rs .pv-c3 a[data-slug]', ctn).forEach(function (a) { T[a.dataset.slug] = { t: (q1('.pv-hl', a) || a).textContent, d: (q1('.pv-sf', a) || { textContent: '' }).textContent, h: a.getAttribute('href') }; });
    ORD.forEach(function (r) { var s = q1('#pv-s-' + r + ' .pv-sl', ctn); NOM[r] = s ? (s.getAttribute('aria-label') || s.textContent) : r; });
    NOM.opinion = (q1('.pv-ol', ctn) || { textContent: 'Opinion' }).textContent; NOM.phrase = lr ? q1('.pv-pq', lr).textContent : ty(DATA[l].purpose.quote); NOM.sel = (q1('.pv-ix .pv-sl', ctn) || { textContent: '' }).textContent; NOM.tag = (q1('.pv-tg', ctn) || { textContent: '' }).textContent.replace(/[{}]/g, '').trim();
    for (var i = 0; i < KE.length; i++) if (!T[KE[i]]) { root.classList.remove('nv-on'); return; }
    var haut = $('.hr-f [data-slug]', ctn).map(function (a) { return a.dataset.slug; }).concat(['gold', 'self-purchase', 'icon']), sel = SEL.filter(function (e) { return haut.indexOf(e) < 0; }).slice(0, 5);
    root.classList.add('nv-on', 'nv-une');
    var o = bloc(opinion()); apres(gr, o); if (sel.length) apres(o, bloc(selection(sel)));
    ORD.forEach(function (r) { var p = q1('#pv-s-' + r, ctn); p = p && p.closest('.pv-rs'); if (p) p.appendChild(bloc(rubrique(r))); });
    /* 21 décembre 2026 : « À quoi sert un bijou ? » se tient entre Homo adornatus et la Vitrine (il précédait Maisons) */
    var ph = bloc(phrase()), vb = bloc(vitrine()); ft.parentNode.insertBefore(vb, ft); ft.parentNode.insertBefore(ph, vb);
    var pi = pied(); if (pi) ft.parentNode.insertBefore(bloc(pi, 'nv-pied'), ft);
    var se = q1('.n-sel', ctn); if (se) selire(se.parentNode); op = q1('.op0', o); OP = q1('[data-foc]', o); vit = q1('.vit', ctn); vt = q1('.vt', vit); vw = q1('.n-vw', vit); RK = $('.n-rk', ctn); phr = q1('.phr', ph); tire = null;
    mesurer(); brancher(o); defile(); if (RL) RL.tenir();
    if (!calme && window.IntersectionObserver) { var io = new IntersectionObserver(function (z) { if (z[0].isIntersecting) { o.classList.add('go'); io.disconnect(); } }, { rootMargin: '0px 0px -22% 0px' }); io.observe(op); } else o.classList.add('go');
    if (!fin && window.IntersectionObserver) { var im = new IntersectionObserver(function (z) { z.forEach(function (e) { e.target.classList.toggle('mid', e.isIntersecting); }); }, { rootMargin: '-38% 0px -52% 0px' }); RK.forEach(function (x) { im.observe(x); }); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (document.contains(o)) ajuster(); });
  }

  /* ---------- mesures : les blocs suivent les colonnes de la revue ; hauteur contenue dans l'écran ---------- */
  function mesurer() {
    var ctn = q1('.pv-ct', host); if (!ctn || !NV.length) return; var r = ctn.getBoundingClientRect(); Z = ctn.offsetWidth ? r.width / ctn.offsetWidth : 1; var cs = getComputedStyle(ctn), pl = parseFloat(cs.paddingLeft) * Z, pr = parseFloat(cs.paddingRight) * Z, W = root.clientWidth, cw = r.width - pl - pr, nh = B.nav ? Math.min(112, B.nav.offsetHeight) : 90;
    U = W <= 760 ? W / 1440 : Math.min(cw / 1284, Math.max(.76, (innerHeight - nh + 10) / 735));
    NV.concat([ov]).forEach(function (n) { n.style.setProperty('--u', U.toFixed(4) + 'px'); n.style.setProperty('--vw', W + 'px'); if (n !== ov) { n.style.zoom = Math.abs(Z - 1) > .002 ? (1 / Z).toFixed(5) : ''; n.style.setProperty('--ml', -(r.left + pl).toFixed(2) + 'px'); } });
    ajuster();
  }
  /* un mot trop long pour la colonne se resserre ; la phrase épouse exactement la courbe */
  function ajuster() {
    NV.forEach(function (n) { $('.mj,.mot', n).forEach(function (m) { m.style.fontSize = ''; var w = 0; [].forEach.call(m.children, function (i) { w += i.offsetWidth; }); var W = m.clientWidth; if (w > W * .985) m.style.fontSize = parseFloat(getComputedStyle(m).fontSize) * W * .975 / w + 'px'; }); });
    if (phr) $('svg', phr).forEach(function (s) { $('.q', s).forEach(function (t) { var p = q1('textPath', t); t.style.fontSize = ''; p.removeAttribute('textLength'); var L = q1(p.getAttribute('href'), s).getTotalLength(), big = s.classList.contains('s1'), w = p.getComputedTextLength(); if (!w) return; var fs = parseFloat(getComputedStyle(t).fontSize), max = L * (big ? .985 : .95); if (w > max) { fs *= max / w; t.style.fontSize = fs + 'px'; } else if (big && w > max * .55) { var k = Math.min(1.25, max / w); t.style.fontSize = fs * k + 'px'; } }); });
  }

  /* ---------- le défilement ---------- */
  var tk = 0, tire = null, tP = -1, RL = window.TAOA_RELIEF;
  function mix(a, c, t) { return 'rgb(' + a.map(function (x, i) { return Math.round(x + (c[i] - x) * t); }).join(',') + ')'; }
  function defile() {
    tk = 0; if (!op || !document.contains(op)) return; var H = innerHeight, t = 0, tenu = !!RL && RL.lie();   /* relief.js : le navigateur tient lui-même ces mouvements */
    RK.forEach(function (r, i) { var c = r.getBoundingClientRect(); if (!tenu && c.bottom > -200 && c.top < H + 200) r.style.setProperty('--p', cl((H - c.top) / (H * .62)).toFixed(3)); if (c.top < H * .74) r.classList.add('vu'); t += [0, .1, .1, .25, .25][i] * cl((H - c.top) / (H * .9)); });
    var o = op.getBoundingClientRect(), v = vit.getBoundingClientRect(); if (!tenu && o.bottom > -100 && o.top < H) op.style.setProperty('--sy', cl(((B.nav ? B.nav.offsetHeight : 90) - o.top) / H).toFixed(3));
    t += .3 * cl((H - v.top) / (H * .9));
    var f = phr.getBoundingClientRect(); phr.style.setProperty('--w', calme ? 1 : cl((H * .92 - f.top) / (H * .62)).toFixed(3));
    if (fin) { var d = vt.scrollWidth - root.clientWidth; vt.style.setProperty('--vx', (tire !== null ? tire : -d * cl((H * 1.02 - v.top) / (v.height * 1.02 + 60))).toFixed(1)); }
    if (PP === null) { PP = '#EFE5D3'; tP = -1; }
    t = Math.round(t * 40) / 40; if (t === tP && PP !== '') return; tP = t; /* la teinte du papier : par petits pas, car chaque changement fait repeindre toute la page */ root.style.setProperty('--pp', mix([239, 229, 211], [226, 209, 178], t)); root.style.setProperty('--nv-mo', mix([208, 187, 150], [190, 164, 118], t)); root.style.setProperty('--nv-dk', mix([98, 88, 78], [80, 70, 59], t));
  }
  /* hors de la une, le papier reprend sa teinte */
  var PP = null; function lin() { if (PP === null) return; if (PP) root.style.setProperty('--pp', PP); else root.style.removeProperty('--pp'); root.style.removeProperty('--nv-mo'); root.style.removeProperty('--nv-dk'); PP = null; }
  function dem() { if (!tk) tk = requestAnimationFrame(defile); }
  addEventListener('scroll', dem, { passive: true }); var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { mesurer(); dem(); }, 80); });

  /* ---------- la main ---------- */
  var cx = 0, cy = 0, ax = 0, ay = 0, ra = 0, oB = [0, 0], oA = [0, 0], oE = null, oR = 0;
  function doux() { ax += (cx - ax) * .08; ay += (cy - ay) * .08; if (op) { op.style.setProperty('--mx', ax.toFixed(4)); op.style.setProperty('--my', ay.toFixed(4)); } ra = Math.abs(cx - ax) + Math.abs(cy - ay) > .002 ? requestAnimationFrame(doux) : 0; }
  function ombr() { oA[0] += (oB[0] - oA[0]) * .12; oA[1] += (oB[1] - oA[1]) * .12; if (oE) { oE.style.setProperty('--ox', oA[0].toFixed(3)); oE.style.setProperty('--oy', oA[1].toFixed(3)); } oR = Math.abs(oB[0] - oA[0]) + Math.abs(oB[1] - oA[1]) > .01 ? requestAnimationFrame(ombr) : 0; }
  function brancher(o) {
    var Bt = $('button.n-tx', OP), IO = { gold: '.o-couronne', self: '.o-rembrandt', icon: '.o-montre' }, CL = { gold: 'gold', self: 'self-purchase', icon: 'icon' }, F = OP;
    function va(k) { F.setAttribute('data-foc', k); Bt.forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.k === k); }); }
    Bt.forEach(function (x) {
      var k = x.dataset.k;
      x.addEventListener('click', function (e) { if (fin || petit() || e.detail === 0 || F.getAttribute('data-foc') === k) return entrer(CL[k], q1(IO[k], F)); va(k); });
      if (!RL) { x.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') va(k); }); x.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') va(''); }); }
    });
    $('.sc img', o).forEach(function (i) { var k = i.classList.contains('o-couronne') ? 'gold' : i.classList.contains('o-montre') ? 'icon' : 'self'; i.style.cursor = 'pointer'; i.addEventListener('click', function () { if (fin || petit() || F.getAttribute('data-foc') === k) entrer(CL[k], i); else va(k); }); if (!RL) { i.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') va(k); }); i.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') va(''); }); } });
    /* 1er janvier 2027 : une œuvre qui passe sous la souris pendant le défilement ne grandit plus (relief.js) */
    if (RL) RL.survol(o, function (c) { var x = c.closest('[data-k]'); if (x && Bt.indexOf(x) >= 0) return x.dataset.k; var i = c.closest('.sc img'); return !i ? '' : i.classList.contains('o-couronne') ? 'gold' : i.classList.contains('o-montre') ? 'icon' : 'self'; }, va);
    NV.forEach(function (n) {
      $('.es', n).forEach(function (z) { z.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault(); e.stopPropagation(); entrer(z.dataset.e, q1('img', z)); }); });
      if (fin) n.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || calme) return; oE = n.firstChild; var x = e.clientX / innerWidth * 2 - 1, y = e.clientY / innerHeight * 2 - 1; oB = [x, y]; if (!oR) oR = requestAnimationFrame(ombr); if (n === o) { cx = x; cy = y; if (!ra) ra = requestAnimationFrame(doux); } }, { passive: true });
    });
    RK.forEach(function (k) { var ca = q1('.ca', k), pt = $('.m-su i', k), b = q1('[data-tout]', k); ca.addEventListener('scroll', function () { var w = ca.firstChild.offsetWidth + 16, i = ca.scrollLeft + ca.clientWidth >= ca.scrollWidth - 6 ? pt.length - 1 : Math.round(ca.scrollLeft / w); pt.forEach(function (x, j) { x.classList.toggle('on', i === j); }); }, { passive: true }); b.addEventListener('click', function (e) { e.stopPropagation(); if (B.rubrique) B.rubrique(b.dataset.tout); }); });
    q1('button', phr).addEventListener('click', function () { var im = $('image', phr).filter(function (x) { return x.getBoundingClientRect().width > 0; })[0]; entrer('purpose', q1('[data-e=purpose] .im img', host), im.getBoundingClientRect()); });
    $('button', vt).forEach(function (x) { function sur(k) { $('.vl p', vit).forEach(function (p) { p.classList.toggle('on', (p.dataset.e || '') === k); }); } x.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') sur(x.dataset.e); }); x.addEventListener('focus', function () { sur(x.dataset.e); }); x.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') sur(''); }); x.addEventListener('click', function () { sur(x.dataset.e); entrer(x.dataset.e, q1('img', x)); }); });
    vw.addEventListener('pointerdown', function (e) { if (!fin || e.button) return; act = true; cancelAnimationFrame(rf); x0 = lx = e.clientX; b0 = parseFloat(vt.style.getPropertyValue('--vx') || 0); vx = 0; bg = 0; });
    vw.addEventListener('click', function (e) { if (bg >= 5) { e.stopPropagation(); e.preventDefault(); bg = 0; } }, true); vw.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }
  /* la vitrine se tire à la main */
  var act = false, x0 = 0, lx = 0, b0 = 0, vx = 0, bg = 0, rf = 0; function lim(v) { return Math.max(root.clientWidth - vt.scrollWidth, Math.min(0, v)); }
  addEventListener('pointermove', function (e) { if (!act) return; var d = e.clientX - x0; bg = Math.max(bg, Math.abs(d)); if (bg < 5) return; vw.classList.add('n-ti'); vx = vx * .6 + (e.clientX - lx) * .4; lx = e.clientX; tire = lim(b0 + d); dem(); });
  function lache() { if (!act) return; act = false; if (bg < 5) return; (function g() { vx *= .94; tire = lim(tire + vx); dem(); if (Math.abs(vx) > .3) rf = requestAnimationFrame(g); })(); setTimeout(function () { vw.classList.remove('n-ti'); }, 30); }
  addEventListener('pointerup', lache); addEventListener('pointercancel', lache);

  /* ---------- l'essai s'ouvre ---------- */
  var ov = document.createElement('div'); ov.className = KL + ' nv-ov';
  ov.innerHTML = '<div class="ess" role="dialog" aria-modal="true" inert><button type="button" class="fe2"></button><div class="nm" aria-hidden="true"></div><div class="tx2"><span class="r"></span><h2></h2><p class="sf"></p><p class="c2"></p><a class="lire" href="#"></a><div class="nav2"><button type="button" data-d="-1"><span></span><b></b></button><button type="button" data-d="1"><span></span><b></b></button></div></div><div class="ast"></div></div>';
  body.appendChild(ov);
  var ess = ov.firstChild, vo = null, src = null, cle = '', retour = null;
  function pl(r) { ['left', 'top', 'width', 'height'].forEach(function (p) { vo.style[p] = r[p] + 'px'; }); }
  function entrer(k, im, de) {
    if (vo || !T[k]) return; var c = de || im.getBoundingClientRect(), W = root.clientWidth, H = innerHeight, u = UI[lang], E = DATA[lang][k] || {}, C = ct(k), opa = /jpg$/.test(im.getAttribute('src')), fl = W <= 760;
    src = im; cle = k; if (!ess.classList.contains('on')) retour = document.activeElement; ov.lang = lang === 'zh' ? 'zh-Hans' : lang;
    q1('.fe2', ess).textContent = u.un; q1('.ast', ess).textContent = u.zo; q1('.r', ess).textContent = NOM[RB[k]]; q1('h2', ess).textContent = T[k].t; q1('.sf', ess).textContent = ty(E.standfirst); q1('.c2', ess).innerHTML = sup(C.join(', ').replace(/\.$/, '')) + '. ' + (k === 'art-deco-india' ? u.dp : MET) + '.';
    var a = q1('.lire', ess); a.textContent = u.li; a.href = T[k].h; ess.setAttribute('aria-label', T[k].t);
    $('.nav2 button', ess).forEach(function (x) { var n = KE.length, j = (KE.indexOf(k) + (+x.dataset.d) + n) % n; q1('span', x).textContent = +x.dataset.d < 0 ? u.pr : u.su; q1('b', x).textContent = T[KE[j]].t; });
    vo = new Image(); vo.className = 'vol2'; vo.alt = C.join(', '); vo.src = im.getAttribute('src'); ess.appendChild(vo); pl(c); if (!de) im.style.visibility = 'hidden'; vo._de = de; ess.removeAttribute('inert'); ess.classList.add('on'); ess.scrollTop = 0; root.style.overflow = 'hidden'; void vo.offsetWidth;
    var R = (im.naturalWidth || 3) / (im.naturalHeight || 2), X, Y, w, h, mw, mh;
    if (fl) { mw = W - 48; mh = W * .66; w = Math.min(mw, mh * R); h = w / R; X = (W - w) / 2; Y = opa ? 122 : 84; vo.style.position = 'absolute'; }
    else { var mg = Math.max(60, (W - 1284 * U) / 2), tw = q1('.tx2', ess).offsetWidth; mw = W - 2 * mg - tw - 70; mh = H * .8; w = Math.min(mw, mh * R); h = w / R; X = mg + (mw - w) / 2; Y = (H - h) / 2; if (opa) Y = Math.max(Y, 178 * U); }
    var n = q1('.nm', ess), zn = fl ? W - 48 : W - 2 * Math.max(60, (W - 1284 * U) / 2) - q1('.tx2', ess).offsetWidth - 70, mg2 = fl ? 24 : Math.max(60, (W - 1284 * U) / 2); n.textContent = NOM[RB[k]].toLocaleUpperCase(lang); n.style.fontSize = '100px'; var s = Math.min(100 * zn / n.offsetWidth, fl ? 90 : 230 * U); n.style.fontSize = s + 'px'; n.style.left = mg2 + (zn - n.offsetWidth) / 2 + 'px'; n.style.top = (opa ? Y - s * .78 : Y + h * .1) + 'px';
    pl({ left: X, top: Y, width: w, height: h }); setTimeout(function () { if (!vo) return; ess.classList.add('lu'); q1('.lire', ess).focus({ preventScroll: true }); }, 520);
  }
  function loin() { ess.classList.remove('pr'); if (vo) vo.style.scale = 1; }
  function fermer(vite) {
    if (!vo) return; if (ess.classList.contains('pr')) { loin(); if (!vite) return; } var v = vo, i = src; ess.classList.remove('lu'); ess.setAttribute('inert', ''); v.style.transition = '';
    var rc = v._de || vite || !document.contains(i) ? null : i.getBoundingClientRect(); if (rc && rc.bottom > -200 && rc.top < innerHeight + 200) pl(rc); else v.style.opacity = 0;
    setTimeout(function () { ess.classList.remove('on'); i.style.visibility = ''; root.style.overflow = ''; }, vite ? 60 : 620);
    vo = null; setTimeout(function () { v.remove(); if (!vite && retour && retour.focus) retour.focus({ preventScroll: true }); }, vite ? 700 : 1020);
  }
  function aller(d) {
    if (!vo) return; var k = KE[(KE.indexOf(cle) + d + KE.length) % KE.length], v = vo, i = src, n = q1('.es[data-e="' + k + '"] .im img', host), W = innerWidth; ess.classList.remove('lu'); v.style.transition = 'translate .6s cubic-bezier(.5,0,.6,1),opacity .5s'; v.style.translate = -d * W * .3 + 'px 0'; v.style.opacity = 0; i.style.visibility = '';
    var go = function () { v.remove(); vo = null; entrer(k, n, { left: d > 0 ? W : -W * .5, top: innerHeight * .2, width: W * .45, height: W * .3 }); }; n.loading = 'eager'; setTimeout(function () { if (n.complete && n.naturalWidth) go(); else { var f = 0, g = function () { if (!f) { f = 1; go(); } }; n.addEventListener('load', g, { once: true }); setTimeout(g, 1500); } }, 420);
  }
  /* la page de l'essai : le lien d'origine de la une, que perspectives.js sait suivre */
  B.cartel = function (e, l) { var c = CT[e][l === 'fr' ? 0 : 1]; return [c[0], c[1].replace(/\.$/, /C\.$/.test(c[1]) ? '.' : ''), e === 'art-deco-india' ? UI[l].dp : MET]; };
  B.une = function (e, r) { var i = q1('.es[data-e="' + e + '"] .im img', host); if (!i || !T[e]) { location.href = window.TAOA_BASE + '/' + e; return; } entrer(e, i, r); };
  function lire() { if (B.vole && vo) { var R = vo.getBoundingClientRect(); B.vole(cle, { left: R.left, top: R.top, width: R.width, height: R.height }); } var a = q1('.pv-rs .pv-c3 a[data-slug="' + cle + '"]', host); if (a) a.click(); else location.href = T[cle].h; }
  function vise(e) { var c = vo._c; vo.style.transformOrigin = cl((e.clientX - c.x) / c.w) * 100 + '% ' + cl((e.clientY - c.y) / c.h) * 100 + '%'; }
  q1('.fe2', ess).addEventListener('click', function () { fermer(); });
  q1('.lire', ess).addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); lire(); });
  $('.nav2 button', ess).forEach(function (x) { x.addEventListener('click', function () { aller(+x.dataset.d); }); });
  addEventListener('keydown', function (e) { if (!vo) return; if (e.key === 'Escape') fermer(); else if (!ess.classList.contains('pr')) { if (e.key === 'ArrowRight') aller(1); else if (e.key === 'ArrowLeft') aller(-1); } });
  ess.addEventListener('click', function (e) { if (!vo) return; if (ess.classList.contains('pr')) return loin(); if (e.target !== vo || !ess.classList.contains('lu')) return; var c = vo.getBoundingClientRect(); vo._c = { x: c.left, y: c.top, w: c.width, h: c.height }; vo.style.transition = 'scale .9s cubic-bezier(.3,.1,.2,1),transform-origin .35s ease-out,opacity .5s'; vise(e); ess.classList.add('pr'); vo.style.scale = innerWidth <= 760 ? 2.8 : 2.3; });
  ess.addEventListener('pointermove', function (e) { if (vo && ess.classList.contains('pr')) vise(e); });

  new MutationObserver(monter).observe(host, { childList: true, subtree: true });
  monter();
})();
