/* The Art of Adornment · la une : « À quoi sert un bijou ? » avec les coquillages de Bizmoune.
   EN LIGNE depuis le 21 décembre 2026 au soir (son oui, donné par carte) : la scène t, la paroi des mains, avec l'écriture « les deux lignes »,
   active sans paramètre. Ce qui suit raconte les essais qui y ont mené ; leurs mises en scène (?bz=1 à 8, a à s) ont été refusées et ne restent
   lisibles par leur paramètre qu'en attendant d'être retirées du code.
   D'abord, le 20 décembre, trois mises en scène dans la grotte (?bz=1 à 3).
   Les trente-deux coquillages sont les vrais (photographies A. Bouzouggar, INSAP, dans Sehasseh et al., Science Advances, 2021, CC BY-NC),
   détourés un à un dans une/bizmoune/, montrés en grand, jamais rognés ni floutés. Le noir n'est jamais une boîte : c'est la roche, à bords de roche.
   1 La bouche de la grotte : une arche de nuit s'ouvre dans le lin ; on y entre au défilement, le collier y tourne en perspective, les coquillages les plus proches en très grand.
   2 Le rang : une faille de nuit traverse toute la page ; le rang passe en très gros plan, le fil dans les perforations, la lumière au centre.
   3 La descente : on descend de cent quarante-deux mille ans, le compteur tourne, et les coquillages attendent au fond, la réponse avec eux.
   Puis, après son refus du noir et des très gros plans, trois mises en scène claires, sur le lin (?bz=4 à 6) :
   4 La phrase enfilée : les mots et les coquillages alternent sur le même fil. 5 Les lettres de nuit : le titre en très grand, le collier posé en travers. 6 à 8 L'ocre soufflée, qu'elle a retenue : le pigment soufflé autour du collier, comme sur une paroi, en guirlande basse et en trois écritures.
   Puis l'ocre en plein écran (?bz=a à d) : a la paroi (titre géant et collier en réserve dans l'ocre), d la phrase en réserve, b le souffle (l'ocre traverse l'écran au défilement et se dépose), c la voûte d'ocre (une arche de pigment où glisse le collier).
   Puis, cette direction lui plaisant, les mêmes plus ramassées et vivantes (?bz=e à h), avec une poussière d'ocre dans l'air qui dérive et s'écarte sous la souris : e la paroi sur une ligne, f le souffle qui écrit le titre, g la voûte basse, h l'horizon (la phrase en réserve sur deux lignes).
   Puis, le texte en réserve dans l'ocre lui paraissant kitsch et l'ocre trop présente (?bz=i, j, k, m) : l'ocre n'est plus qu'un halo léger, le texte est à l'encre et bouge avec le défilement : i le grand titre lettre à lettre, j la phrase qui se lit en défilant, k la phrase qui glisse sur le fil, m la phrase sur la voûte.
   Puis, cette ronde lui paraissant laide et pas du tout immersive (?bz=n, q, o, p) : retour au plein écran. Le collier est plus grand que l'écran, les coquillages en grand, espacés sur leur fil ; le pigment est soufflé en nuage fin (un voile et de la poudre), et c'est le défilement qui l'apporte, d'un bord à l'autre ; le texte est à l'encre, pris dans la scène :
   n le souffle (le titre géant au creux du collier, que le souffle découvre), q la phrase au creux du collier (la phrase en grand, sur trois lignes de plus en plus courtes qui épousent le creux), o entre les mots (le collier passe entre les deux lignes du titre, qui se croisent), p sous la voûte (une arche de pigment d'un bord à l'autre, les coquillages y glissent, le titre tient dessous).
   Puis, toute cette famille (coquillages sur le lin, pigment dessiné par le programme, grandes lettres) lui paraissant laide (?bz=t, r, s) : une matière réelle. Une vraie paroi de mains soufflées à l'ocre
   (Cueva de las Manos, Patagonie ; une/bizmoune/mains.webp, jamais floutée, donnée pour ce qu'elle est en légende), d'un bord à l'autre de l'écran, plus large que lui, qui glisse avec le défilement.
   Elle n'apparaît pas en fondu : elle se dépose en gouttelettes, main après main, comme le pigment soufflé (semis() prépare le masque, peindre() le pose). Les coquillages de Bizmoune passent devant, en relief.
   t d'une main à l'autre (une main paraît, les coquillages au creux de la paume, une seconde main, le fil se tend de l'une à l'autre, les coquillages s'y égrènent, puis toute la foule des mains),
   r la paroi des mains (la phrase sur la roche nue, le rang glisse en bas), s les mains levées (le rang sous le titre, toutes les mains libres, la phrase au pied).
   Le bloc se tient désormais entre Homo adornatus et la Vitrine, comme elle l'a demandé le 21 décembre (une-blocs.js).
   Styles : bizmoune.css. Le clic garde l'entrée dans l'essai de la une. */
(function () {
  'use strict';
  var BZ = (location.search.match(/[?&]bz=([1-8a-km-t])/) || [])[1] || 't';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  /* ?ti=5 à 8 : l'écriture du titre et de la phrase pour la scène t (voir deMain) ; plus d'écriture à la main, ni les essais 1 à 4 (refusés le 21 décembre au soir). Elle a retenu 7, « les deux lignes » (« J'adore »), qui est l'écriture par défaut. HB : hauteur de la bande de paroi dans paroi.webp, large de 3840 */
  var TI = (location.search.match(/[?&]ti=([5-8])/) || [])[1] || '7', HB = 2000;
  var host = B.host, calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TX = {
    fr: { lieu: 'Grotte de Bizmoune, Essaouira', age: 'il y a cent quarante-deux mille ans', cr: 'Les coquillages de Bizmoune · photographies A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', esp: 'Tritia gibbosula, percés et portés', coq: 'Les coquillages', an: 'il y a 142 000 ans', mur: 'La paroi · mains soufflées à l’ocre, Cueva de las Manos, Patagonie, dès 7300 av. J.-C.', crc: 'photographies A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', crm: 'photographie Pablo A. Gimenez, 2012 (détail retravaillé) · Wikimedia Commons · CC BY-SA 2.0', auj: 'aujourd’hui', ans: 'ans', cm: '1 cm' },
    en: { lieu: 'Bizmoune Cave, Essaouira', age: 'one hundred and forty-two thousand years ago', cr: 'The Bizmoune shells · photographs A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', esp: 'Tritia gibbosula, pierced and worn', coq: 'The shells', an: '142,000 years ago', mur: 'The wall · hands stencilled in blown ochre, Cueva de las Manos, Patagonia, from 7300 BC', crc: 'photographs A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', crm: 'photograph Pablo A. Gimenez, 2012 (detail, reworked) · Wikimedia Commons · CC BY-SA 2.0', auj: 'today', ans: 'years', cm: '1 cm' },
    it: { lieu: 'Grotta di Bizmoune, Essaouira', age: 'centoquarantaduemila anni fa', cr: 'Le conchiglie di Bizmoune · fotografie A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', esp: 'Tritia gibbosula, forate e indossate', coq: 'Le conchiglie', an: '142 000 anni fa', mur: 'La parete · mani soffiate con l’ocra, Cueva de las Manos, Patagonia, dal 7300 a.C.', crc: 'fotografie A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', crm: 'fotografia Pablo A. Gimenez, 2012 (dettaglio rielaborato) · Wikimedia Commons · CC BY-SA 2.0', auj: 'oggi', ans: 'anni', cm: '1 cm' },
    zh: { lieu: '埃萨维拉，比兹穆恩洞穴', age: '十四万二千年前', cr: '比兹穆恩贝壳 · 摄影 A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', esp: 'Tritia gibbosula，穿孔佩戴', coq: '贝壳', an: '14.2万年前', mur: '岩壁 · 赭石吹绘的手印，巴塔哥尼亚手洞，始于公元前7300年', crc: '摄影 A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', crm: '摄影 Pablo A. Gimenez，2012（局部，经修改）· Wikimedia Commons · CC BY-SA 2.0', auj: '今天', ans: '年', cm: '1 厘米' }
  };
  /* La photographie de la paroi (une/bizmoune/mains.webp, paroi.webp, paroi-m.webp) : « Cueva de las Manos (6811931046).jpg », Pablo A. Gimenez, 17 janvier 2012,
     commons.wikimedia.org/wiki/File:Cueva_de_las_Manos_(6811931046).jpg (d'après flickr.com/photos/pag/6811931046), licence CC BY-SA 2.0 (creativecommons.org/licenses/by-sa/2.0) :
     l'auteur et la licence se disent en légende (crm), avec la mention que l'image est un détail retravaillé ; l'image ainsi modifiée reste sous la même licence. */
  /* largeur, hauteur du détourage, puis centre de la perforation (0 à 1) */
  var PP = [[403,545,.332,.677],[400,520,.312,.61],[372,497,.358,.647],[358,478,.5,.5],[349,450,.434,.632],[404,500,.44,.665],[372,488,.364,.638],[398,478,.502,.649],[373,461,.38,.654],[383,495,.372,.66],[403,482,.376,.598],[367,480,.429,.645],[281,402,.5,.5],[341,392,.421,.655],[410,498,.387,.685],[368,500,.5,.5],[440,507,.5,.5],[365,449,.363,.673],[391,495,.368,.656],[311,475,.5,.5],[361,422,.359,.627],[353,428,.385,.627],[359,432,.387,.692],[360,386,.322,.695],[390,448,.348,.659],[372,444,.454,.67],[347,415,.413,.668],[310,366,.412,.721],[328,400,.422,.652],[369,459,.395,.654],[371,421,.401,.713],[338,376,.365,.661]], N = PP.length;
  /* où couper la phrase en trois lignes de plus en plus courtes */
  var COUPE = { fr: /^(.+?)\s+(et\s.+?)\s+(qui\s.+)$/, en: /^(.+?)\s+(and\s.+?)\s+(that\s.+)$/, it: /^(.+?)\s+(e\s.+?)\s+(che\s.+)$/, zh: /^(.+?，)(.+)$/ };
  function L() { var l = B.lang ? B.lang() : 'en'; return TX[l] ? l : 'en'; }
  function q1(q, r) { return (r || document).querySelector(q); }
  function $(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = cl(x); return x * x * (3 - 2 * x); }
  function alea(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  /* un profil de roche : bruit fractal, n + 1 valeurs entre −1 et 1 */
  function roche(n, graine, oct) {
    var r = alea(graine), out = [], amp = 1, f = 3, tot = 0, o, i; for (i = 0; i <= n; i++) out[i] = 0;
    for (o = 0; o < (oct || 5); o++) { var g = []; for (i = 0; i <= f + 1; i++) g[i] = r() * 2 - 1; for (i = 0; i <= n; i++) { var x = i / n * f, a = Math.floor(x), u = x - a; u = u * u * (3 - 2 * u); out[i] += amp * (g[a] * (1 - u) + g[a + 1] * u); } tot += amp; amp *= .52; f = Math.round(f * 2.15); }
    return out.map(function (v) { return v / tot; });
  }
  function pl(P) { return P.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(''); }

  var cur = null, raf = 0, tick = null, t0 = performance.now();

  /* un grand titre comme ceux d'Opinion, des rubriques et de la Vitrine : chaque lettre à part, pour qu'elles se répartissent sur toute la colonne et montent une à une */
  function geant(txt) {
    var l = L(), out = [], T = txt.toLocaleUpperCase(l === 'zh' ? 'zh' : l).replace(/[\s\u00a0\u202f]*([?!:;\uff1f\uff01])/g, '\u0001$1').split(''), k, x;
    /* la ponctuation haute reste attachée à sa lettre (avec son espace fine, en français) : elle ne part pas seule au bout de la colonne */
    for (k = 0; k < T.length; k++) { x = T[k]; if (x === '\u0001' && out.length) { out[out.length - 1] = out[out.length - 1].replace(/<\/i>$/, '<b>' + esc(T[++k] || '') + '</b></i>'); continue; } if (x === '\u0001') continue; out.push(/\s/.test(x) ? '<i class="sp"></i>' : '<i aria-hidden="true">' + esc(x) + '</i>'); }
    return out.join('');
  }
  function lire(phr) {
    var s = q1('svg.s1', phr) || q1('svg', phr); if (!s) return null;
    var tt = $('text', s).filter(function (t) { return !t.classList.contains('q'); }).map(function (t) { return t.textContent; }).filter(Boolean);
    var q = q1('.q textPath', s), im = q1('image', s);
    return { t: tt.slice(0, 2), q: q ? q.textContent : '', src: im ? (im.getAttribute('href') || im.getAttribute('xlink:href')) : '', b: q1('button', phr) };
  }

  function monte(phr) {
    var d = lire(phr); if (!d || !d.src) return; var l = L(), u = TX[l];
    var old = q1('.bz', phr); if (old) old.remove();
    var w = document.createElement('div'); w.className = 'bz bz' + BZ + (!(+BZ <= 3) ? ' bzL' : ''); w.setAttribute('lang', l === 'zh' ? 'zh-Hans' : l);
    var ey = '<p class="bz-ey">' + esc(u.lieu) + '<i> · </i><span>' + esc(u.age) + '</span></p>', ti = '<h2 class="bz-t">' + esc(d.t[0] || '') + ' ' + esc(d.t[1] || '') + '</h2>', qu = '<p class="bz-q">' + esc(d.q) + '</p>';
    var fond = '<svg class="bz-fd" aria-hidden="true"></svg>', per = '<div class="bz-pp"><svg class="bz-fl" aria-hidden="true"><path/></svg></div>';
    if (BZ === '1') w.innerHTML = '<div class="bz-st"><div class="bz-in">' + fond + per + '<div class="bz-h">' + ey + ti + qu + '</div></div></div>';
    if (BZ === '2') w.innerHTML = '<div class="bz-st">' + fond + per + '<div class="bz-h">' + ey + ti + '</div>' + qu + '<p class="bz-cm"><b></b>' + esc(u.cm) + '<span>' + esc(u.esp) + '</span></p></div>';
    if (BZ === '3') w.innerHTML = '<div class="bz-st">' + fond + '<div class="bz-h">' + '<p class="bz-ey">' + esc(u.lieu) + '</p>' + ti + '</div><p class="bz-n"><span></span><small>' + esc(u.ans) + '</small></p>' + per + qu + '</div>';
    if (BZ === '4') w.innerHTML = '<div class="bz-st"><div class="bz-h">' + ey + ti + '</div>' + fond + per + '</div>';
    if (BZ === '5') w.innerHTML = '<div class="bz-st">' + ey + fond + per + qu + '</div>';
    if (BZ === '6') w.innerHTML = '<div class="bz-st"><canvas></canvas>' + per + '<div class="bz-h">' + ti + qu + '</div>' + ey + '</div>';
    if (BZ === '7') w.innerHTML = '<div class="bz-st"><canvas></canvas>' + per + '<div class="bz-h">' + ey + ti + '</div></div>';
    if (BZ === '8') w.innerHTML = '<div class="bz-st"><canvas></canvas>' + per + '<div class="bz-h">' + ey + '<h2 class="bz-t">' + esc(d.t[0] || '') + '<br>' + esc(d.t[1] || '') + '</h2>' + qu + '</div></div>';
    var toile0 = '<div class="bz-st"><canvas></canvas>' + per;
    if (BZ === 'a') w.innerHTML = toile0 + '<div class="bz-h">' + qu + ey + '</div></div>';
    if (BZ === 'd') w.innerHTML = toile0 + '<div class="bz-h">' + ti + ey + '</div></div>';
    if (BZ === 'b' || BZ === 'c') w.innerHTML = toile0 + '<div class="bz-h">' + ey + ti + qu + '</div></div>';
    var air0 = '<canvas class="bz-air"></canvas>';
    if (BZ === 'e' || BZ === 'f') w.innerHTML = toile0 + air0 + '<div class="bz-h">' + qu + ey + '</div></div>';
    if (BZ === 'h') w.innerHTML = toile0 + air0 + '<div class="bz-h">' + ti + ey + '</div></div>';
    if (BZ === 'i') w.innerHTML = toile0 + air0 + '<div class="bz-h">' + ey + '<h2 class="bz-gt">' + ((d.t[0] || '') + ' ' + (d.t[1] || '')).split(' ').map(function (m) { return '<span>' + m.split('').map(function (x) { return '<i>' + esc(x) + '</i>'; }).join('') + '</span>'; }).join(' ') + '</h2></div><div class="bz-pd">' + qu + '</div></div>';
    if (BZ === 'j') w.innerHTML = toile0 + air0 + '<div class="bz-h">' + ti + '<p class="bz-q">' + d.q.split(' ').map(function (m) { return '<b>' + esc(m) + '</b>'; }).join(' ') + '</p></div><div class="bz-pd">' + ey + '</div></div>';
    if (BZ === 'k' || BZ === 'm') w.innerHTML = toile0 + air0 + '<div class="bz-h">' + ey + ti + '</div></div>';
    if (BZ === 'g') w.innerHTML = toile0 + air0 + '<div class="bz-h">' + ey + ti + qu + '</div></div>';
    var sc0 = '<canvas class="bz-pl"></canvas>' + per + air0 + '</div>';
    if (BZ === 'n') w.innerHTML = '<div class="bz-st"><div class="bz-h">' + ey + ti + qu + '</div>' + sc0;
    if (BZ === 'q') { var m3 = d.q.match(COUPE[l] || /^$/), l3 = m3 ? m3.slice(1) : lignes(d.q, 3); w.innerHTML = '<div class="bz-st"><div class="bz-h">' + ti + '<p class="bz-q">' + l3.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(' ') + '</p>' + ey + '</div>' + sc0; }
    if (BZ === 'o') w.innerHTML = '<div class="bz-st"><h2 class="bz-t"><span class="bz-l1">' + esc(d.t[0] || '') + '</span> <span class="bz-l2">' + esc(d.t[1] || '') + '</span></h2><div class="bz-pd">' + qu + ey + '</div>' + sc0;
    if (BZ === 'p') w.innerHTML = '<div class="bz-st"><div class="bz-h"><h2 class="bz-t">' + esc(d.t[0] || '') + '<br>' + esc(d.t[1] || '') + '</h2>' + qu + ey + '</div>' + sc0;
    if (BZ === 't') { w.className += ' bzT' + TI; var tout = esc(((d.t[0] || '') + ' ' + (d.t[1] || '')).trim());
      w.innerHTML = '<div class="bz-st"><div class="bz-tt">' + (TI === '8' ? '' : '<h2 class="bz-t" aria-label="' + tout + '"></h2>') + '</div><div class="bz-mur"><canvas class="bz-pm"></canvas></div>' + per + '<div class="bz-bas">' + (TI === '8' ? '<h2 class="bz-t">' + tout + '</h2>' : '') + qu + '</div></div>'; }
    if (BZ === 'r' || BZ === 's') w.innerHTML = '<div class="bz-st"><h2 class="bz-t"><span>' + esc(d.t[0] || '') + '</span> <span>' + esc(d.t[1] || '') + '</span></h2><div class="bz-mur"><canvas class="bz-pm"></canvas>' + (BZ === 's' ? '' : qu) + '</div>' + per + (BZ === 's' ? '<div class="bz-bas">' + qu + '</div>' : '') + '</div>';
    if ('rst'.indexOf(BZ) >= 0) w.insertAdjacentHTML('beforeend', '<div class="bz-ca"><p><b>' + esc(u.coq) + '</b> · ' + esc(u.lieu) + ', ' + esc(u.an) + '<small>' + esc(u.crc) + '</small></p><p><b>' + esc(u.mur.split(' · ')[0]) + '</b> · ' + esc(u.mur.split(' · ').slice(1).join(' · ')) + '<small>' + esc(u.crm) + '</small></p></div>');
    if ('rst'.indexOf(BZ) < 0) w.insertAdjacentHTML('beforeend', '<p class="bz-cr">' + esc(u.cr) + '</p>');
    phr.appendChild(w); phr.classList.add('bz-on');
    w.addEventListener('click', function () { if (d.b) d.b.click(); });
    w.setAttribute('role', 'link'); w.tabIndex = 0; w.setAttribute('aria-label', (d.t.join(' ') + ' ' + d.q).trim());
    w.addEventListener('keydown', function (e) { if (e.key === 'Enter' && d.b) d.b.click(); });
    var st = q1('.bz-st', w), pp = q1('.bz-pp', w), base = d.src.replace(/[^\/]*$/, '') + 'bizmoune/';
    var E = PP.map(function (p, i) { if (BZ === 't' && CH.indexOf(i) < 0) return null; var im = document.createElement('img'); im.src = base + 'p' + (i < 10 ? '0' : '') + i + '.webp'; im.alt = ''; im.draggable = false; im.decoding = 'async'; pp.appendChild(im); return im; });
    var r = alea(23), J = PP.map(function () { return [r(), r(), r()]; });
    cur = { w: w, st: st, pp: pp, E: E, J: J, u: u, d: d, base: base, th: q1('.bz-fl path', w), fd: q1('.bz-fd', w), z: 1, W: 0, V: 0 };
    ({ a: paroi, b: souffle, c: voute, d: paroi, e: ocre2, f: ocre2, g: voute, h: ocre2, i: scene, j: scene, k: scene, m: scene, n: soufflee, o: entre, p: sousVoute, q: soufflee, r: mains, s: mains, t: deMain }[BZ] || [bouche, rang, descente, enfilee, lettres, ocre, ocre, ocre][BZ - 1])(cur);
    if (!raf) boucle();
  }

  /* la une est agrandie (zoom) : on mesure en unités de la page, et le bloc prend toute la largeur de la fenêtre */
  function cadre(c) {
    var p = c.w.parentNode, r = p.getBoundingClientRect(), z = r.width / (p.offsetWidth || 1) || 1, W = document.documentElement.clientWidth / z, V = innerHeight / z;
    c.w.style.width = W.toFixed(1) + 'px'; c.w.style.marginLeft = (-r.left / z).toFixed(1) + 'px';
    var ch = Math.abs(W - c.W) > 1 || Math.abs(V - c.V) > 60; c.z = z; if (ch) { c.W = W; c.V = V; } return ch;
  }
  function pose(im, x, y, h, rot, o, zi) { im.style.height = h.toFixed(1) + 'px'; im.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%) rotate(' + rot.toFixed(2) + 'deg)'; im.style.filter = o > .995 ? '' : 'brightness(' + o.toFixed(3) + ')'; if (zi != null) im.style.zIndex = zi; }
  /* où se trouve la perforation d'un coquillage posé en (x, y), haut de h, tourné de rot degrés */
  function trou(i, x, y, h, rot) { var p = PP[i]; if (p[2] === .5 && p[3] === .5) return null; var w = h * p[0] / p[1], dx = (p[2] - .5) * w, dy = (p[3] - .5) * h, a = rot * Math.PI / 180; return [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)]; }
  function defs(W, H) { return '<filter id="bzb" filterUnits="userSpaceOnUse" x="-120" y="-120" width="' + (W + 240).toFixed(0) + '" height="' + (H + 240) + '"><feGaussianBlur stdDeviation="26"/></filter>' + DEFS; }
  var DEFS =
    '<filter id="bzn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .78  0 0 0 0 .6  0 0 0 0 .42  0 0 0 .55 -.2"/></filter>';

  /* ——— 1 La bouche de la grotte ——— */
  function bouche(c) {
    var G = null, inn = q1('.bz-in', c.w), hd = q1('.bz-h', c.w);
    function arche(cx, fy, a, b, g, ouverte) {
      var n = 170, bz = roche(n, g, 6), gr = roche(n, g + 5, 2), P = [], i;
      for (i = 0; i <= n; i++) { var f = Math.PI * i / n, co = Math.cos(f), si = Math.sin(f), k = 1 + .075 * bz[i] + .085 * gr[i]; P.push([cx - a * (co < 0 ? -1 : 1) * Math.pow(Math.abs(co), .82) * k, fy - b * Math.pow(si, .5) * k]); }
      if (ouverte) return pl(P);
      var m = 120, so = roche(m, g + 9, 6), x0 = P[n][0], x1 = P[0][0]; for (i = 1; i < m; i++) P.push([x0 + (x1 - x0) * i / m, fy + b * .03 * so[i] * Math.sin(Math.PI * i / m) + b * .012 * Math.sin(Math.PI * i / m)]);
      return pl(P) + 'Z';
    }
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, H = Math.round(tel ? V * .92 : Math.min(V * .95, W * .68)); c.st.style.height = H + 'px';
      var cx = W / 2, fy = H * .925, a = W * (tel ? .485 : .455), b = H * .9, D = arche(cx, fy, a, b, 7), h = '';
      [[1.04, 1.045, 41, .42], [1.085, 1.095, 57, .28], [1.14, 1.155, 73, .16]].forEach(function (x) { h += '<path d="' + arche(cx, fy, a * x[0], b * x[1], x[2], 1) + '" fill="none" stroke="#8C6B45" stroke-width="1" opacity="' + x[3] + '"/>'; });
      c.fd.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H); c.fd.innerHTML = '<defs>' + defs(W, H) + '<clipPath id="bzc"><path d="' + D + '"/></clipPath><radialGradient id="bzg" cx="50%" cy="60%" r="64%"><stop offset="0" stop-color="#050302"/><stop offset=".55" stop-color="#100905"/><stop offset="1" stop-color="#2A1A0F"/></radialGradient><linearGradient id="bzs" x1="0" y1="0" x2="0" y2="1"><stop offset=".74" stop-color="#3B2717" stop-opacity="0"/><stop offset="1" stop-color="#5A3E27" stop-opacity=".75"/></linearGradient></defs>' +
        h + '<path d="' + D + '" fill="none" stroke="#7C5B38" stroke-width="34" filter="url(#bzb)" opacity=".2"/><path d="' + D + '" fill="url(#bzg)"/>' +
        '<g clip-path="url(#bzc)"><path d="' + D + '" fill="none" stroke="#8A6444" stroke-width="44" filter="url(#bzb)" opacity=".36"/><rect width="' + W + '" height="' + H + '" fill="url(#bzs)"/><rect width="' + W + '" height="' + H + '" filter="url(#bzn)" opacity=".42"/></g>' +
        '<path d="' + D + '" fill="none" stroke="#F8EED8" stroke-width="1.3" opacity=".85"/>';
      c.pp.style.clipPath = 'path("' + D + '")'; c.pp.style.webkitClipPath = c.pp.style.clipPath;
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      hd.style.top = (fy - b + b * (tel ? .15 : .1)).toFixed(0) + 'px'; hd.style.width = Math.min(a * 1.15, 660).toFixed(0) + 'px'; c.w.style.setProperty('--b', (b / 100).toFixed(2) + 'px');
      inn.style.transformOrigin = '50% ' + (fy / H * 100).toFixed(1) + '%';
      G = { cx: cx, fy: fy, a: a, b: b, H: H, tel: tel };
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var r = c.st.getBoundingClientRect(), V = c.V, top = r.top / c.z, k = ease((V - top) / (V * .9));
      inn.style.transform = 'scale(' + (.86 + .14 * k).toFixed(4) + ')';
      var b = G.b, yF = G.fy - b * (G.tel ? .46 : .5), yN = G.fy - b * .2, q = 1.75, sF = 1 / (1 + 2 * q), Hh = (yN - yF) / (1 - sF), y0 = yN - Hh;
      var Rx = Math.min(b * 1.06, G.a * (G.tel ? 1.5 : 1.08)), hN = Math.min(b * .35, Rx * .4), rot = (calme ? 0 : t / 70000) * 2 * Math.PI + (V - top) / V * .55, T = [], i;
      for (i = 0; i < N; i++) {
        var th = 2 * Math.PI * i / N + rot, Z = Math.cos(th), s = 1 / (1 + q * (1 - Z)), x = G.cx + Rx * Math.sin(th) * s * 1.22, y = y0 + Hh * s, h = hN * s * (PP[i][1] / 480), ro = (c.J[i][0] - .5) * 16 - Math.sin(th) * 10, lum = (s - sF) / (1 - sF);
        pose(c.E[i], x, y, h, ro, .16 + .84 * Math.pow(lum, .7), Math.round(s * 100) + 2); var tr = trou(i, x, y, h, ro); if (tr) T.push(tr);
      }
      c.th.setAttribute('d', pl(T) + 'Z');
      hd.style.opacity = ease((k - .25) / .45).toFixed(3);
    };
  }

  /* une faille de nuit, d'un bord à l'autre de la page : haut et bas en profil de roche */
  function faille(c, H, yh, yb, amp, grad, extra) {
    var W = c.W, n = 220, a = roche(n, 11, 6), b = roche(n, 29, 6), P = [], i;
    for (i = 0; i <= n; i++) P.push([-20 + (W + 40) * i / n, yh + amp * a[i]]);
    var haut = pl(P), Q = []; for (i = n; i >= 0; i--) Q.push([-20 + (W + 40) * i / n, yb + amp * b[i]]);
    var bas = pl(Q), D = haut + bas.replace(/^M/, 'L') + 'Z';
    c.fd.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
    c.fd.innerHTML = '<defs>' + defs(W, H) + '<clipPath id="bzc"><path d="' + D + '"/></clipPath><linearGradient id="bzg" x1="0" y1="0" x2="0" y2="1">' + grad + '</linearGradient></defs>' +
      '<path d="' + D + '" fill="none" stroke="#7C5B38" stroke-width="30" filter="url(#bzb)" opacity=".2"/><path d="' + D + '" fill="url(#bzg)"/>' +
      '<g clip-path="url(#bzc)"><path d="' + haut + '" fill="none" stroke="#8A6444" stroke-width="60" filter="url(#bzb)" opacity=".5"/><path d="' + bas + '" fill="none" stroke="#8A6444" stroke-width="60" filter="url(#bzb)" opacity=".42"/><rect width="' + W + '" height="' + H + '" filter="url(#bzn)" opacity=".4"/>' + (extra || '') + '</g>' +
      '<path d="' + haut + '" fill="none" stroke="#F8EED8" stroke-width="1.3" opacity=".85"/><path d="' + bas + '" fill="none" stroke="#F8EED8" stroke-width="1.3" opacity=".7"/>';
    c.pp.style.clipPath = 'path("' + D + '")'; c.pp.style.webkitClipPath = c.pp.style.clipPath;
    q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
  }

  /* ——— 2 Le rang ——— */
  function rang(c) {
    var G = null, cm = q1('.bz-cm', c.w);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, H = Math.round(tel ? V * .9 : Math.min(V * .9, W * .62)); c.st.style.height = H + 'px';
      faille(c, H, H * .06, H * .94, H * .03, '<stop offset="0" stop-color="#2A1A0F"/><stop offset=".3" stop-color="#0D0704"/><stop offset=".7" stop-color="#070403"/><stop offset="1" stop-color="#22150C"/>');
      var h = Math.min(H * (tel ? .3 : .36), 250), X = [], x = 0, i; for (i = 0; i < N; i++) { var w = h * PP[i][0] / 480 * 1.02; X.push(x + w / 2); x += w; }
      G = { H: H, h: h, X: X, len: x, tel: tel }; c.w.style.setProperty('--b', (H / 100).toFixed(2) + 'px'); cm.firstChild.style.width = (h * .68).toFixed(0) + 'px';
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, r = c.st.getBoundingClientRect(), top = r.top / c.z, off = (V - top) * .85 + (calme ? 0 : t * .024), yc = G.H * (G.tel ? .7 : .66), T = [], i, mg = G.h;
      for (i = 0; i < N; i++) {
        var x = (((G.X[i] - off) % G.len) + G.len) % G.len - mg, d = (x - W / 2) / (W * .58), y = yc - G.H * .03 * d * d + (c.J[i][1] - .5) * G.h * .05, ro = (c.J[i][0] - .5) * 13 - d * 3, h = G.h * PP[i][1] / 480;
        pose(c.E[i], x, y, h, ro, .2 + .8 * Math.max(0, 1 - Math.pow(Math.abs(d), 1.7))); var tr = trou(i, x, y, h, ro); if (tr) T.push(tr);
      }
      T.sort(function (a, b) { return a[0] - b[0]; }); c.th.setAttribute('d', pl(T));
    };
  }

  /* ——— 3 La descente ——— */
  function descente(c) {
    var G = null, nb = q1('.bz-n', c.w), nv = q1('.bz-n span', c.w), qu = q1('.bz-q', c.w), der = -1;
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, cols = tel ? 4 : 8, rows = N / cols, gx = W * (tel ? .9 : .82) / cols, h = Math.min(gx / .8, V * .23), gy = h * 1.02, y1 = V * 1.12, y2 = y1 + rows * gy, H = Math.round(y2 + V * .38); c.st.style.height = H + 'px';
      var st = '', i, n = 200; for (i = 0; i < 11; i++) { var yy = V * .34 + (y1 - V * .3) * i / 10, rr = roche(n, 100 + i * 7, 5), P = []; for (var j = 0; j <= n; j++) P.push([W * j / n, yy + 14 * rr[j]]); st += '<path d="' + pl(P) + '" fill="none" stroke="#C4A067" stroke-width="1" opacity="' + (.07 + .012 * i).toFixed(3) + '"/>'; }
      /* la règle des profondeurs, comme sur un relevé de fouille */
      var xr = W * (tel ? .06 : .07), ya = V * .34, yb = y1 + V * .04; st += '<path d="M' + xr + ' ' + ya + 'V' + yb + '" stroke="#C4A067" stroke-width="1" opacity=".5"/>';
      for (i = 0; i <= 14; i++) { var ty = ya + (yb - ya) * i / 14.2; st += '<path d="M' + xr + ' ' + ty.toFixed(1) + 'h' + (i % 5 ? 7 : 16) + '" stroke="#C4A067" stroke-width="1" opacity=".6"/>'; }
      st += '<text x="' + (xr + 24) + '" y="' + (ya + 4) + '" class="bz-rg">' + esc(c.u.auj) + '</text><text x="' + (xr + 24) + '" y="' + (yb + 4) + '" class="bz-rg">− 142 000</text><path d="M' + xr + ' ' + yb + 'h16" stroke="#C4A067" stroke-width="1" opacity=".9"/>';
      faille(c, H, V * .05, H - V * .05, V * .026, '<stop offset="0" stop-color="#2C1C10"/><stop offset=".14" stop-color="#0E0805"/><stop offset=".86" stop-color="#060302"/><stop offset="1" stop-color="#22150C"/>', st);
      var r = alea(5), P2 = []; for (i = 0; i < N; i++) { var col = i % cols, row = Math.floor(i / cols); P2.push([W / 2 + (col - (cols - 1) / 2 + (r() - .5) * .5 + (row % 2 ? .2 : -.2)) * gx, y1 + (row + .5 + (r() - .5) * .46) * gy, (r() - .5) * 70, .84 + r() * .2]); }
      G = { H: H, h: h, y1: y1, y2: y2, P: P2, ya: ya }; c.w.style.setProperty('--b', (V / 100).toFixed(2) + 'px');
      qu.style.top = (y2 + V * .05).toFixed(0) + 'px';
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var V = c.V, r = c.st.getBoundingClientRect(), top = r.top / c.z, yv = V * .46 - top, ymin = V * .5, ymax = G.y1 - V * .25, y = Math.max(ymin, Math.min(ymax, yv)), p = cl((yv - V * .36) / (ymax - V * .36));
      nb.style.transform = 'translate(-50%,' + y.toFixed(1) + 'px) translateY(-50%)'; nb.style.opacity = ease((yv - V * .2) / (V * .3)).toFixed(3);
      var v = p >= 1 ? 142000 : Math.round(142000 * p / 100) * 100; if (v !== der) { der = v; nv.textContent = '− ' + String(v).replace(/\B(?=(\d{3})+$)/g, '\u2009'); }
      for (var i = 0; i < N; i++) { var b = G.P[i], sy = b[1] + top, o = ease((V * 1.02 - sy) / (V * .42)), fl = calme ? 0 : Math.sin(t / 2300 + i * 1.7) * 1.2; pose(c.E[i], b[0], b[1] + (1 - o) * V * .05, G.h * PP[i][1] / 480 * b[3], b[2] + fl, .08 + .92 * o); }
      qu.style.opacity = ease((V * .95 - (G.y2 + top)) / (V * .3)).toFixed(3);
    };
  }


  /* ——— 4, 5, 6 : en clair, sur le lin ——— */
  /* un coquillage suspendu par sa perforation au point (X, Y) du fil : où poser son centre, et de combien le tourner */
  function pendu(i, X, Y, h, bal) {
    var p = PP[i], w = h * p[0] / p[1], hx = p[2], hy = p[3]; if (hx === .5 && hy === .5) hy = .16;
    var vx = (.5 - hx) * w, vy = (.5 - hy) * h, d = Math.sqrt(vx * vx + vy * vy), r = 90 - Math.atan2(vy, vx) * 180 / Math.PI + bal, a = (90 + bal) * Math.PI / 180;
    return [X + d * Math.cos(a), Y + d * Math.sin(a), r];
  }
  /* un coquillage couché le long du fil, la perforation sur le fil */
  function couche(i, X, Y, h, rot) {
    var p = PP[i], w = h * p[0] / p[1], hx = p[2], hy = p[3]; if (hx === .5 && hy === .5) { hx = .4; hy = .6; }
    var dx = (hx - .5) * w, dy = (hy - .5) * h, a = rot * Math.PI / 180; return [X - (dx * Math.cos(a) - dy * Math.sin(a)), Y - (dx * Math.sin(a) + dy * Math.cos(a))];
  }

  /* 4 La phrase enfilée : les mots et les coquillages alternent sur le même fil ; la phrase est le collier */
  function enfilee(c) {
    var G = null, hd = q1('.bz-h', c.w), cv = document.createElement('canvas').getContext('2d');
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, fs = tel ? W * .082 : Math.min(W * .054, 72), hS = fs * (tel ? 1.15 : 1.3), wS = hS * .66, zh = /[\u4e00-\u9fff]/.test(c.d.q);
      var mots = zh ? c.d.q.match(/.{1,2}/g) : c.d.q.split(' '), n = mots.length, esp = fs * .2, maxW = W * (tel ? .88 : .8), i;
      cv.font = 'italic 400 ' + fs + 'px "EB Garamond", Georgia, serif';
      /* trente-deux coquillages répartis dans les intervalles, avant, entre et après les mots */
      var slots = [], base = Math.floor(N / (n + 1)), reste = N - base * (n + 1); for (i = 0; i <= n; i++) slots.push(base + (i % 2 === 0 && reste-- > 0 ? 1 : 0)); for (i = 1; reste > 0 && i <= n; i += 2) { slots[i]++; reste--; }
      var rows = [[]], x = 0, k = 0, s; function mets(it) { var r = rows[rows.length - 1]; r.push(it); x += it.w + esp; }
      for (s = 0; s < slots[0]; s++) mets({ c: k++, w: wS });
      for (i = 0; i < n; i++) {
        var mw = cv.measureText(mots[i]).width, need = mw + esp + slots[i + 1] * (wS + esp);
        if (x + need > maxW && rows[rows.length - 1].length) { rows.push([]); x = 0; }
        mets({ t: mots[i], w: mw }); for (s = 0; s < slots[i + 1]; s++) mets({ c: k++, w: wS });
      }
      var rowH = fs * 1.15 + hS * 1.12, top = hd.offsetHeight + (tel ? V * .1 : V * .13) + fs * 1.3, H = Math.round(top + rows.length * rowH + V * .02); c.st.style.height = H + 'px';
      var h = '', R = [];
      rows.forEach(function (r, j) {
        var tw = -esp; r.forEach(function (it) { tw += it.w + esp; }); var x0 = (W - tw) / 2, y = top + j * rowH, sag = fs * (.34 + .1 * (j % 2)), g = '';
        function fy(x) { var u = (x - W / 2) / (W / 2); return y + sag * (1 - u * u); }
        var P = []; for (var q = 0; q <= 40; q++) { var xx = -30 + (W + 60) * q / 40; P.push([xx, fy(xx)]); }
        h += '<path class="bz-th" d="' + pl(P) + '"/>';
        var its = []; r.forEach(function (it) { var cx = x0 + it.w / 2; if (it.t != null) { var sl = Math.atan(-2 * sag * ((cx - W / 2) / (W / 2)) / (W / 2)) * 180 / Math.PI; g += '<text x="' + cx.toFixed(1) + '" y="' + (fy(cx) - fs * .2).toFixed(1) + '" font-size="' + fs.toFixed(1) + '" text-anchor="middle" transform="rotate(' + sl.toFixed(2) + ' ' + cx.toFixed(1) + ' ' + fy(cx).toFixed(1) + ')">' + esc(it.t) + '</text>'; } else its.push([it.c, cx]); x0 += it.w + esp; });
        h += '<g class="bz-mt">' + g + '</g>'; R.push({ its: its, fy: fy, dir: j % 2 ? 1 : -1 });
      });
      c.fd.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H); c.fd.innerHTML = h; G = { R: R, hS: hS, top: top, rowH: rowH, g: $('.bz-mt', c.fd) };
      c.w.style.setProperty('--b', (V / 100).toFixed(2) + 'px');
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var V = c.V, top = c.st.getBoundingClientRect().top / c.z;
      G.R.forEach(function (r, j) {
        var yr = G.top + j * G.rowH + top, k = ease((V * 1.0 - yr) / (V * .36)), dx = (1 - k) * c.W * .42 * r.dir;
        G.g[j].setAttribute('transform', 'translate(' + (-dx).toFixed(1) + ' 0)'); G.g[j].style.opacity = k.toFixed(3);
        r.its.forEach(function (it) { var i = it[0], X = it[1] + dx, Y = r.fy(X), bal = calme ? 0 : Math.sin(t / 1500 + i * 1.3) * 2.4 + (1 - k) * 14 * r.dir, p = pendu(i, X, Y, G.hS * PP[i][1] / 480, bal); pose(c.E[i], p[0], p[1], G.hS * PP[i][1] / 480, p[2], 1); c.E[i].style.opacity = Math.min(1, k * 1.6).toFixed(3); });
      });
    };
  }

  /* 5 Les lettres de nuit : le titre en très grand, noir de grotte sur le lin, et le collier posé en travers */
  function lettres(c) {
    var G = null, qu = q1('.bz-q', c.w), ey = q1('.bz-ey', c.w);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, t0 = c.d.t[0] || '', t1 = c.d.t[1] || '', nb = Math.max(t0.length, t1.length, 6), fz = Math.min(W * (tel ? 1.75 : 1.62) / nb, V * .34), top = V * (tel ? .12 : .1) + fz * 1.0, H = Math.round(top + fz * 1.0 + fz * .62 + V * .06); c.st.style.height = H + 'px';
      c.fd.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      c.fd.innerHTML = '<defs><linearGradient id="bzg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E1D11"/><stop offset=".55" stop-color="#140C07"/><stop offset="1" stop-color="#080503"/></linearGradient></defs>' +
        '<text class="bz-gt" x="' + (W / 2) + '" y="' + top.toFixed(0) + '" font-size="' + fz.toFixed(1) + '" text-anchor="middle" fill="url(#bzg)">' + esc(t0) + '</text><text class="bz-gt" x="' + (W / 2) + '" y="' + (top + fz * .98).toFixed(0) + '" font-size="' + fz.toFixed(1) + '" text-anchor="middle" fill="url(#bzg)">' + esc(t1) + '</text>';
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      var cy = top + fz * .28, a = W * (tel ? .46 : .4), b = Math.min(fz * .86, a * .6), per = 2 * Math.PI * Math.sqrt((a * a + b * b) / 2), h = per / N / .8;
      ey.style.top = (top - fz * 1.0 - 30).toFixed(0) + 'px'; qu.style.top = (top + fz * 1.0 + fz * .36).toFixed(0) + 'px';
      G = { cx: W / 2, cy: cy, a: a, b: b, h: Math.min(h, fz * .42), tilt: -7 * Math.PI / 180 }; c.w.style.setProperty('--b', (V / 100).toFixed(2) + 'px');
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var V = c.V, top = c.st.getBoundingClientRect().top / c.z, k = (V - top) / V, ph = k * .55 + (calme ? 0 : t / 120000 * 2 * Math.PI), T = [], i, ct = Math.cos(G.tilt), st = Math.sin(G.tilt), dy = (1 - cl(k)) * V * .06;
      for (i = 0; i < N; i++) {
        var th = 2 * Math.PI * i / N + ph, ex = G.a * Math.cos(th), eyy = G.b * Math.sin(th), X = G.cx + ex * ct - eyy * st, Y = G.cy + ex * st + eyy * ct + dy, tx = -G.a * Math.sin(th), ty = G.b * Math.cos(th), rot = Math.atan2(tx * st + ty * ct, tx * ct - ty * st) * 180 / Math.PI + 90 + (c.J[i][0] - .5) * 18, h = G.h * PP[i][1] / 480, p = couche(i, X, Y, h, rot);
        pose(c.E[i], p[0], p[1], h, rot, 1); T.push([X, Y]);
      }
      c.th.setAttribute('d', pl(T) + 'Z');
    };
  }

  /* 6, 7, 8 L'ocre soufflée : comme sur une paroi, le pigment est soufflé autour du collier, qui garde sa place en réserve.
     Le collier est une guirlande basse, d'un bord à l'autre ; trois écritures : 6 la phrase en grand dans le creux, 7 la phrase qui épouse la courbe, 8 le texte à gauche et le collier qui sort de la page. */
  function ocre(c) {
    var G = null, hd = q1('.bz-h', c.w), cn = q1('canvas', c.w), M = +BZ, fl = q1('.bz-fl', c.w);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, cote = M === 8 && !tel, i;
      var H = Math.round(tel ? V * (M === 7 ? .7 : .66) : M === 6 ? Math.min(V * .66, W * .42) : M === 7 ? Math.min(V * .64, W * .41) : Math.min(V * .47, W * .3)); c.st.style.height = H + 'px';
      var xa = cote ? W * .41 : W * (tel ? .03 : .05), xb = cote ? W * 1.05 : W * (tel ? .97 : .95), y0 = H * (cote ? .1 : tel && M !== 7 ? .42 : M === 6 ? .1 : .07), dep = cote ? H * .56 : tel && M !== 7 ? H * .34 : H * (M === 7 ? .5 : .66), e = M === 6 ? 2.6 : 2.15, n = 200, P = [], L = [0];
      function pt(u) { var v = 2 * u - 1; return [xa + (xb - xa) * u, y0 + dep * (1 - Math.pow(Math.abs(v), e))]; }
      for (i = 0; i <= n; i++) { P.push(pt(i / n)); if (i) L.push(L[i - 1] + Math.sqrt(Math.pow(P[i][0] - P[i - 1][0], 2) + Math.pow(P[i][1] - P[i - 1][1], 2))); }
      var len = L[n], h = Math.min(len / (N + 2) / .6, H * .2), res = h * .6, bas = M === 7 ? h * 2.35 : res, dpr = Math.min(2, window.devicePixelRatio || 1) * c.z;
      cn.width = Math.round(W * dpr); cn.height = Math.round(H * dpr); var g = cn.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      /* l'ocre : une poussière fine, dense au bord de la réserve, qui se perd en s'éloignant */
      var r = alea(77), col = ['#8A3519', '#9C421C', '#7A2C15', '#A8501F', '#8F3A1A', '#6E2712'], nd = Math.round((tel ? 30000 : 95000) * (cote ? .75 : 1)), sp = Math.max(H * .085, W * .028);
      function ga() { return Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r()); }
      for (i = 0; i < nd; i++) {
        var j = Math.floor(r() * n), fr = r(), a0 = P[j], b = P[j + 1], ax = a0[0] + (b[0] - a0[0]) * fr, ay = a0[1] + (b[1] - a0[1]) * fr, tx = b[0] - a0[0], ty = b[1] - a0[1], tl = Math.sqrt(tx * tx + ty * ty) || 1;
        var dessous = r() < .62, typ = r(), d = dessous ? bas + Math.abs(ga()) * sp * (typ < .4 ? .3 : typ < .92 ? 1 : 2.6) : -(res * .95 + Math.abs(ga()) * sp * (typ < .5 ? .16 : M === 6 ? .34 : .6));
        var x = ax - ty / tl * d + ga() * sp * .12, y = ay + tx / tl * d + ga() * sp * .12, bord = Math.min(1, Math.min(x - (cote ? W * .36 : 0), W - x) / (W * .05) + (cote && x > W * .9 ? 1 : 0)); if (bord <= 0) continue;
        g.globalAlpha = (.22 + r() * .55) * Math.min(1, Math.max(0, y) / (H * .06)) * Math.min(1, Math.max(0, H - y) / (H * .08)) * Math.min(1, bord); g.fillStyle = col[Math.floor(r() * col.length)]; g.beginPath(); g.arc(x, y, .32 + r() * r() * r() * 2.1, 0, 6.3); g.fill();
      }
      fl.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      var S = [], sp2 = len / (N + 1), jj = 0; for (i = 0; i < N; i++) { var want = sp2 * (i + 1); while (jj < n - 1 && L[jj + 1] < want) jj++; var f = (want - L[jj]) / ((L[jj + 1] - L[jj]) || 1); S.push([P[jj][0] + (P[jj + 1][0] - P[jj][0]) * f, P[jj][1] + (P[jj + 1][1] - P[jj][1]) * f]); }
      c.th.setAttribute('d', 'M' + (P[0][0] - W * .08).toFixed(1) + ' ' + (P[0][1] - H * .16).toFixed(1) + 'L' + pl(P).slice(1) + 'L' + (P[n][0] + W * .08).toFixed(1) + ' ' + (P[n][1] - H * .16).toFixed(1));
      var old = q1('.bz-qc', fl); if (old) old.remove(); old = q1('defs', fl); if (old) old.remove();
      if (M === 7) {
        /* la phrase suit le collier, juste dessous, dans la même réserve */
        var Q = [], off = h * 1.72; for (i = Math.round(n * .04); i <= n * .96; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n, i + 1)], ux = p1[0] - p0[0], uy = p1[1] - p0[1], ul = Math.sqrt(ux * ux + uy * uy) || 1; Q.push([P[i][0] - uy / ul * off, P[i][1] + ux / ul * off]); }
        var fq = Math.min(W * (tel ? .05 : .0265), 36);
        fl.insertAdjacentHTML('afterbegin', '<defs><path id="bzq" d="' + pl(Q) + '"/></defs>'); fl.insertAdjacentHTML('beforeend', '<text class="bz-qc" font-size="' + fq.toFixed(1) + '"><textPath href="#bzq" startOffset="50%" text-anchor="middle">' + esc(c.d.q) + '</textPath></text>');
        var te = q1('.bz-qc', fl), tp = q1('textPath', te), ql = len * .9, wl = tp.getComputedTextLength ? tp.getComputedTextLength() : 0; if (wl > ql) te.setAttribute('font-size', (fq * ql / wl).toFixed(1));
      }
      c.w.style.setProperty('--b', (H / 100).toFixed(2) + 'px');
      if (cote) { hd.style.width = (W * .3).toFixed(0) + 'px'; hd.style.left = (W * .075).toFixed(0) + 'px'; hd.style.top = '50%'; }
      else { hd.style.left = '50%'; hd.style.width = (W * (tel ? .86 : M === 7 ? .5 : .52)).toFixed(0) + 'px'; hd.style.top = tel && M !== 7 ? (H * .04).toFixed(0) + 'px' : (M === 7 ? y0 + dep * .1 : H * .035).toFixed(0) + 'px'; }
      G = { S: S, h: h, H: H };
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var V = c.V, top = c.st.getBoundingClientRect().top / c.z, k = ease((V - top) / (V * .7));
      c.w.style.setProperty('--k', k.toFixed(3));
      for (var i = 0; i < N; i++) { var s = G.S[i], bal = calme ? 0 : Math.sin(t / 1700 + i * .9) * 2, h = G.h * PP[i][1] / 480, p = pendu(i, s[0], s[1], h, bal + (i - (N - 1) / 2) * -.7); pose(c.E[i], p[0], p[1], h, p[2], 1, i % 2 ? 3 : 2); }
    };
  }

  /* ——— a, b, c, d : l'ocre, en plein écran ——— */
  var OC = ['#8A3519', '#9C421C', '#7A2C15', '#A8501F', '#8F3A1A', '#6E2712'];
  function bruit2(graine) {
    var r = alea(graine), nx = 7, ny = 5, g = [], i; for (i = 0; i < (nx + 2) * (ny + 2); i++) g.push(r());
    return function (u, v) { var x = cl(u) * nx * .999, y = cl(v) * ny * .999, a = Math.floor(x), b = Math.floor(y), fx = x - a, fy = y - b, k = b * (nx + 1) + a; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); return (g[k] * (1 - fx) + g[k + 1] * fx) * (1 - fy) + (g[k + nx + 1] * (1 - fx) + g[k + nx + 2] * fx) * fy; };
  }
  function toile(c, cn, H) { var dpr = Math.min(2, window.devicePixelRatio || 1) * c.z; cn.width = Math.round(c.W * dpr); cn.height = Math.round(H * dpr); var g = cn.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, c.W, H); return g; }
  function grain(g, r, x, y, al) { var s = .32 + Math.pow(r(), 3) * 2.1; g.globalAlpha = al; g.fillStyle = OC[Math.floor(r() * OC.length)]; if (s < .8) g.fillRect(x, y, s * 1.7, s * 1.7); else { g.beginPath(); g.arc(x, y, s, 0, 6.3); g.fill(); } }
  function gauss(r) { return Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r()); }
  function guirlande(xa, xb, y0, dep, e, n) { var P = [], L = [0], i; for (i = 0; i <= n; i++) { var u = i / n, v = 2 * u - 1; P.push([xa + (xb - xa) * u, y0 + dep * (1 - Math.pow(Math.abs(v), e))]); if (i) L.push(L[i - 1] + Math.sqrt(Math.pow(P[i][0] - P[i - 1][0], 2) + Math.pow(P[i][1] - P[i - 1][1], 2))); } return { P: P, L: L, len: L[n] }; }
  function places(C) { var S = [], n = C.P.length - 1, sp = C.len / (N + 1), j = 0, i; for (i = 0; i < N; i++) { var w = sp * (i + 1); while (j < n - 1 && C.L[j + 1] < w) j++; var f = (w - C.L[j]) / ((C.L[j + 1] - C.L[j]) || 1); S.push([C.P[j][0] + (C.P[j + 1][0] - C.P[j][0]) * f, C.P[j][1] + (C.P[j + 1][1] - C.P[j][1]) * f]); } return S; }
  function lignes(q, n) { var w = q.split(' '), out = [], cur = '', cible = q.length / n, i; for (i = 0; i < w.length; i++) { var t = cur ? cur + ' ' + w[i] : w[i]; if (cur && out.length < n - 1 && t.length > cible * 1.08) { out.push(cur); cur = w[i]; } else cur = t; } out.push(cur); return out; }
  function polices(c) { if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('400 80px "Libre Caslon Display"'), document.fonts.load('italic 400 80px "EB Garamond"')]).then(function () { c.W = 0; }, function () {}); }
  function balance(c, S, h, t) { for (var i = 0; i < N; i++) { var s = S[i], bal = calme ? 0 : Math.sin(t / 1700 + i * .9) * 2, hh = h * PP[i][1] / 480, p = pendu(i, s[0], s[1], hh, bal + (i - (N - 1) / 2) * -.7); pose(c.E[i], p[0], p[1], hh, p[2], 1, i % 2 ? 3 : 2); } }

  /* a La paroi : l'ocre couvre tout l'écran ; le titre géant et le collier y restent en réserve, comme au pochoir. d : la phrase en réserve à la place du titre */
  function paroi(c) {
    var G = null, cn = q1('canvas', c.w), pied = q1('.bz-h', c.w), M = BZ; polices(c);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, g0 = document.createElement('canvas').getContext('2d'), i;
      var L = M === 'a' ? [c.d.t[0] || '', c.d.t[1] || ''] : lignes(c.d.q, tel ? 5 : 3), fam = M === 'a' ? '400 FZpx "Libre Caslon Display", "EB Garamond", serif' : 'italic 400 FZpx "EB Garamond", Georgia, serif';
      var fz = M === 'a' ? Math.min(W * (tel ? .2 : .145), V * .27) : Math.min(W * (tel ? .1 : .078), V * .15), lh = fz * (M === 'a' ? .98 : 1.13), mw = 0;
      g0.font = fam.replace('FZ', 100); L.forEach(function (l) { mw = Math.max(mw, g0.measureText(l).width); }); fz = Math.min(fz, W * (tel ? .9 : .8) / mw * 100); lh = fz * (M === 'a' ? .98 : 1.13);
      var yT = V * .13, tb = yT + (L.length - 1) * lh + fz * 1.02, dep = V * (tel ? .12 : .2), y0 = tb + V * .085 - dep * .3, C = guirlande(W * (tel ? .03 : .05), W * (tel ? .97 : .95), y0, dep, 2.15, 200), h = Math.min(C.len / (N + 2) / .6, V * .14);
      var yo = y0 + dep + h * 1.25, H = Math.round(yo + V * .2); c.st.style.height = H + 'px';
      var g = toile(c, cn, H), r = alea(91), n1 = bruit2(3), n2 = bruit2(17), n3 = bruit2(29), nd = Math.round(W * yo * (tel ? .3 : .42)), x, y;
      for (i = 0; i < nd; i++) {
        x = r() * W; y = r() * (yo + V * .1); var u = x / W, hau = ease((y - V * .07 * n2(u, .2)) / (V * .09)), bas = ease((yo + V * .06 * n3(u, .7) - y) / (V * .1)), d = hau * bas * (.42 + .58 * n1(u, y / H));
        if (r() < d) grain(g, r, x, y, .28 + r() * .55);
      }
      /* les réserves : les lettres et la place du collier */
      g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1; g.shadowColor = '#000'; g.shadowBlur = 3; g.fillStyle = '#000'; g.textAlign = 'center'; g.font = fam.replace('FZ', fz.toFixed(1));
      L.forEach(function (l, k) { g.fillText(l, W / 2, yT + fz * .8 + k * lh); });
      g.shadowBlur = 12; g.lineWidth = h * .74; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); C.P.forEach(function (p, k) { if (k % 4 === 0 || k === 200) g[k ? 'lineTo' : 'moveTo'](p[0], p[1] + h * .4); }); g.stroke();
      g.globalCompositeOperation = 'source-over'; g.shadowBlur = 0;
      for (i = 0; i < nd * .012; i++) { x = r() * W; y = V * .1 + r() * (yo - V * .1); grain(g, r, x, y, .25 + r() * .3); }
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H); var P = C.P;
      c.th.setAttribute('d', 'M' + (P[0][0] - W * .08).toFixed(1) + ' ' + (P[0][1] - V * .1).toFixed(1) + 'L' + pl(P).slice(1) + 'L' + (P[200][0] + W * .08).toFixed(1) + ' ' + (P[200][1] - V * .1).toFixed(1));
      pied.style.top = (yo + V * .045).toFixed(0) + 'px'; c.w.style.setProperty('--b', (V / 100).toFixed(2) + 'px');
      G = { S: places(C), h: h };
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var V = c.V, top = c.st.getBoundingClientRect().top / c.z; c.w.style.setProperty('--k', ease((V - top) / (V * .8)).toFixed(3)); balance(c, G.S, G.h, t);
    };
  }

  /* b Le souffle : l'ocre est soufflée pendant que l'on défile ; elle traverse l'écran et se dépose autour du collier */
  function souffle(c) {
    var G = null, cn = q1('canvas', c.w), hd = q1('.bz-h', c.w), der = -1;
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, H = Math.round(V * (tel ? .9 : .94)); c.st.style.height = H + 'px';
      var C = guirlande(W * (tel ? .04 : .13), W * (tel ? .96 : .87), H * .05, H * .74, 2.6, 200), h = Math.min(C.len / (N + 3) / .6, H * .15), res = h * .6, sp = W * (tel ? .075 : .05), n = tel ? 20000 : 62000, r = alea(77), P = C.P, i;
      var g = toile(c, cn, H), X = new Float32Array(n), Y = new Float32Array(n), Sz = new Float32Array(n), Dl = new Float32Array(n), Am = new Float32Array(n), Co = new Uint8Array(n);
      for (i = 0; i < n; i++) {
        var j = Math.floor(r() * 200), fr = r(), a0 = P[j], b = P[j + 1], tx = b[0] - a0[0], ty = b[1] - a0[1], tl = Math.sqrt(tx * tx + ty * ty) || 1, typ = r(), bas = r() < .6, d = bas ? res + Math.abs(gauss(r)) * sp * (typ < .4 ? .3 : typ < .9 ? 1 : 3) : -(res * .95 + Math.abs(gauss(r)) * sp * (typ < .5 ? .2 : .55));
        X[i] = a0[0] + tx * fr - ty / tl * d + gauss(r) * sp * .12; Y[i] = a0[1] + ty * fr + tx / tl * d + gauss(r) * sp * .12; if (Y[i] < H * .07 && Math.abs(d) < res * 1.5) Y[i] = -99;
        Sz[i] = .5 + Math.pow(r(), 3) * 3.4; Dl[i] = X[i] / W * .72 + r() * .16; Am[i] = (r() - .5) * H * .34; Co[i] = Math.floor(r() * OC.length);
      }
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      c.th.setAttribute('d', 'M' + P[0][0].toFixed(1) + ' -40L' + pl(P).slice(1) + 'L' + P[200][0].toFixed(1) + ' -40');
      hd.style.top = (H * (tel ? .2 : .16)).toFixed(0) + 'px'; hd.style.width = (W * (tel ? .7 : .46)).toFixed(0) + 'px'; c.w.style.setProperty('--b', (H / 100).toFixed(2) + 'px');
      G = { S: places(C), h: h, H: H, g: g, n: n, X: X, Y: Y, Sz: Sz, Dl: Dl, Am: Am, Co: Co }; der = -1;
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, top = c.st.getBoundingClientRect().top / c.z, k = calme ? 1 : cl((V - top) / (V * .92)), g = G.g, i, q;
      if (Math.abs(k - der) > .0015) {
        der = k; g.clearRect(0, 0, W, G.H); g.globalAlpha = .62; var sx = -W * .06, cy = G.H * .5;
        for (q = 0; q < OC.length; q++) { g.fillStyle = OC[q]; for (i = 0; i < G.n; i++) { if (G.Co[i] !== q) continue; var e = (k * 1.42 - G.Dl[i]) / .4; if (e <= 0) continue; e = e >= 1 ? 1 : e * e * (3 - 2 * e); var sy = cy + (G.Y[i] - cy) * .2, s = G.Sz[i]; g.fillRect(sx + (G.X[i] - sx) * e, sy + (G.Y[i] - sy) * e + Math.sin(e * Math.PI) * G.Am[i], s, s); } }
      }
      hd.style.opacity = ease((k - .5) / .35).toFixed(3); for (i = 0; i < N; i++) c.E[i].style.opacity = ease((k * 1.3 - i / N * .5) / .3).toFixed(3);
      balance(c, G.S, G.h, t);
    };
  }

  /* c La voûte d'ocre : une grande arche de pigment d'un bord à l'autre, comme la voûte de la grotte ; le collier y glisse quand on défile */
  function voute(c) {
    var G = null, cn = q1('canvas', c.w), hd = q1('.bz-h', c.w);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, H = Math.round(V * (BZ === 'g' ? (tel ? .74 : .7) : tel ? .86 : .92)); c.st.style.height = H + 'px';
      var R = W * (tel ? 1.3 : .95), cx = W / 2, ty = H * .1, cy = ty + R, h = Math.min(2 * Math.PI * R / N * .7, H * .16), A = Math.asin(Math.min(1, (W / 2 + 60) / R)), sp = H * .1, n = tel ? 30000 : 90000, r = alea(53), g = toile(c, cn, H), i;
      for (i = 0; i < n; i++) {
        var th = (r() * 2 - 1) * A, typ = r(), ext = true, rr = ext ? R + h * .1 + Math.abs(gauss(r)) * sp * (typ < .45 ? .3 : typ < .92 ? 1 : 2.4) : R - h * 1.22 - Math.abs(gauss(r)) * sp * (typ < .6 ? .12 : .3), x = cx + rr * Math.sin(th) + gauss(r) * 3, y = cy - rr * Math.cos(th) + gauss(r) * 3;
        if (y < 0 || y > H) continue; grain(g, r, x, y, (.25 + r() * .55) * Math.min(1, y / (H * .05)) * Math.min(1, (H - y) / (H * .12)));
      }
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H); var P = []; for (i = 0; i <= 80; i++) { var a = -A + 2 * A * i / 80; P.push([cx + R * Math.sin(a), cy - R * Math.cos(a)]); } c.th.setAttribute('d', pl(P));
      hd.style.top = (ty + h * 1.25 + H * .1).toFixed(0) + 'px'; hd.style.width = (W * (tel ? .84 : .5)).toFixed(0) + 'px'; c.w.style.setProperty('--b', (H / 100).toFixed(2) + 'px');
      G = { R: R, cx: cx, cy: cy, h: h, A: A, air: BZ === 'g' ? air(c, H, H * .5) : null };
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var V = c.V, top = c.st.getBoundingClientRect().top / c.z, rot = (V - top) / V * .42 + (calme ? 0 : t / 110000), pas = G.h * .88 / G.R; rot = (V - top) / V * .5 - .3 + (calme ? 0 : t / 110000); c.w.style.setProperty('--k', ease((V - top) / (V * .8)).toFixed(3)); if (G.air) G.air(t, top);
      for (var i = 0; i < N; i++) {
        var th = (i - (N - 1) / 2) * pas + rot; if (Math.abs(th) > G.A + .15) { c.E[i].style.opacity = 0; continue; }
        var X = G.cx + G.R * Math.sin(th), Y = G.cy - G.R * Math.cos(th), hh = G.h * PP[i][1] / 480, bal = calme ? 0 : Math.sin(t / 1700 + i * .9) * 2.2, p = pendu(i, X, Y, hh, bal + th * 20); pose(c.E[i], p[0], p[1], hh, p[2], 1, i % 2 ? 3 : 2); c.E[i].style.opacity = 1;
      }
    };
  }

  /* ——— e, f, g, h : l'ocre en plein écran, resserrée et vivante ——— */
  /* la poussière dans l'air : quelques grains plus gros, devant la paroi, qui dérivent, suivent le défilement et s'écartent au passage de la souris, comme sous un souffle */
  function air(c, H, yo) {
    var cn = q1('.bz-air', c.w), g = toile(c, cn, H), W = c.W, tel = W < 700, fin = 'nopq'.indexOf(BZ) >= 0, n = Math.round((tel ? 260 : 820) * (fin ? .5 : 'ijkm'.indexOf(BZ) >= 0 ? .4 : 1)), r = alea(131), A = [], i, mx = -9999, my = -9999;
    for (i = 0; i < n; i++) A.push({ x: r() * W, y: Math.pow(r(), .8) * (yo + c.V * .06), z: .3 + r() * .7, s: fin ? .5 + Math.pow(r(), 3) * 1.1 : .7 + Math.pow(r(), 2) * 2.3, c: OC[Math.floor(r() * OC.length)], p: r() * 6.3, ox: 0, oy: 0 });
    if (!c.airOn) { c.airOn = 1; c.st.addEventListener('mousemove', function (e) { var b = c.st.getBoundingClientRect(); c.mx = (e.clientX - b.left) / c.z; c.my = (e.clientY - b.top) / c.z; }); c.st.addEventListener('mouseleave', function () { c.mx = c.my = -9999; }); c.mx = c.my = -9999; }
    return function (t, top) {
      g.clearRect(0, 0, W, H); mx = c.mx; my = c.my; var dec = (top / c.V - .2) * c.V * .16;
      for (var i = 0; i < n; i++) {
        var a = A[i], x = a.x + (calme ? 0 : Math.sin(t / 4200 * a.z + a.p) * 22 * a.z) + a.ox, y = a.y + (calme ? 0 : Math.cos(t / 5300 + a.p * 1.7) * 12 * a.z) + dec * a.z + a.oy, dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
        if (d2 < 19600) { var d = Math.sqrt(d2) || 1, f = (140 - d) / 140 * 5.5 * a.z; a.ox += dx / d * f; a.oy += dy / d * f; }
        a.ox *= .965; a.oy *= .965;
        g.globalAlpha = .28 + .4 * a.z; g.fillStyle = a.c; g.beginPath(); g.arc(x, y, a.s * (.6 + .5 * a.z), 0, 6.3); g.fill();
      }
    };
  }
  function ocre2(c) {
    var G = null, cn = q1('canvas', c.w), pied = q1('.bz-h', c.w), M = BZ, der = -1; polices(c);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, g0 = document.createElement('canvas').getContext('2d'), i, cas = M !== 'h', t0 = c.d.t[0] || '', t1 = c.d.t[1] || '';
      var L = M === 'h' ? lignes(c.d.q, tel ? 4 : 2) : M === 'e' && !tel ? [t0 + ' ' + t1] : [t0, t1], fam = cas ? '400 FZpx "Libre Caslon Display", "EB Garamond", serif' : 'italic 400 FZpx "EB Garamond", Georgia, serif';
      var fz = M === 'h' ? Math.min(W * (tel ? .1 : .07), V * .135) : M === 'e' && !tel ? Math.min(W * .1, V * .2) : Math.min(W * (tel ? .2 : .125), V * .2), kl = cas ? .98 : 1.1, mw = 0;
      g0.font = fam.replace('FZ', 100); L.forEach(function (l) { mw = Math.max(mw, g0.measureText(l).width); }); fz = Math.min(fz, W * (tel ? .9 : .86) / mw * 100); var lh = fz * kl;
      var yT = V * .075, tb = yT + (L.length - 1) * lh + fz * 1.0, dep = V * (tel ? .08 : .13), y0 = tb + V * .055 - dep * .3, C = guirlande(W * (tel ? .03 : .05), W * (tel ? .97 : .95), y0, dep, 2.15, 200), h = Math.min(C.len / (N + 2) / .6, V * .115);
      var yo = y0 + dep + h * 1.2, H = Math.round(yo + V * .15), Wi = Math.round(W), Hi = H; c.st.style.height = H + 'px';
      /* le pochoir : les lettres et la place du collier */
      var mc = document.createElement('canvas'); mc.width = Wi; mc.height = Hi; var m = mc.getContext('2d'); m.fillStyle = '#fff'; m.strokeStyle = '#fff'; m.shadowColor = '#fff'; m.shadowBlur = 2.5; m.textAlign = 'center'; m.font = fam.replace('FZ', fz.toFixed(1));
      m.lineWidth = fz * (cas ? .018 : .04); m.lineJoin = 'round'; L.forEach(function (l, k) { m.fillText(l, W / 2, yT + fz * .8 + k * lh); m.strokeText(l, W / 2, yT + fz * .8 + k * lh); });
      m.shadowBlur = 10; m.lineWidth = h * .74; m.lineCap = 'round'; m.lineJoin = 'round'; m.beginPath(); C.P.forEach(function (p, k) { if (k % 4 === 0) m[k ? 'lineTo' : 'moveTo'](p[0], p[1] + h * .4); }); m.stroke();
      var D = m.getImageData(0, 0, Wi, Hi).data;
      var r = alea(91), n1 = bruit2(3), n2 = bruit2(17), n3 = bruit2(29), essais = Math.round(W * yo * (tel ? .55 : .8)), X = [], Y = [], S = [], Co = [], Al = [], x, y;
      for (i = 0; i < essais; i++) {
        x = r() * W; y = r() * (yo + V * .1); if (y >= Hi) continue; var u = x / W, hau = ease((y - V * .05 * n2(u, .2)) / (V * .07)), bas = ease((yo + V * .06 * n3(u, .7) - y) / (V * .1)), d = hau * bas * (.42 + .58 * n1(u, y / H));
        if (r() >= d) continue; var a = D[((y | 0) * Wi + (x | 0)) * 4 + 3] / 255; if (r() < a && r() > .012) continue;
        X.push(x); Y.push(y); S.push(.32 + Math.pow(r(), 3) * 2.1); Co.push(Math.floor(r() * OC.length)); Al.push(.28 + r() * .55);
      }
      var n = X.length, g = toile(c, cn, H), Dl = null, Am = null;
      if (M === 'f') { Dl = new Float32Array(n); Am = new Float32Array(n); for (i = 0; i < n; i++) { Dl[i] = X[i] / W * .72 + r() * .16; Am[i] = (r() - .5) * H * .4; } }
      else for (i = 0; i < n; i++) { g.globalAlpha = Al[i]; g.fillStyle = OC[Co[i]]; var s = S[i]; if (s < .8) g.fillRect(X[i], Y[i], s * 1.7, s * 1.7); else { g.beginPath(); g.arc(X[i], Y[i], s, 0, 6.3); g.fill(); } }
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H); var P = C.P;
      c.th.setAttribute('d', 'M' + (P[0][0] - W * .08).toFixed(1) + ' ' + (P[0][1] - V * .1).toFixed(1) + 'L' + pl(P).slice(1) + 'L' + (P[200][0] + W * .08).toFixed(1) + ' ' + (P[200][1] - V * .1).toFixed(1));
      pied.style.top = (yo + V * .03).toFixed(0) + 'px'; c.w.style.setProperty('--b', (V / 100).toFixed(2) + 'px');
      G = { S: places(C), h: h, H: H, g: g, n: n, X: X, Y: Y, Sz: S, Co: Co, Dl: Dl, Am: Am, air: air(c, H, yo) }; der = -1;
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, top = c.st.getBoundingClientRect().top / c.z, i, q;
      if (M === 'f') {
        var k = calme ? 1 : cl((V - top) / (V * .6)), g = G.g;
        if (Math.abs(k - der) > .0015) {
          der = k; g.clearRect(0, 0, W, G.H); g.globalAlpha = .6; var sx = -W * .06, cy = G.H * .45;
          for (q = 0; q < OC.length; q++) { g.fillStyle = OC[q]; for (i = 0; i < G.n; i++) { if (G.Co[i] !== q) continue; var e = (k * 1.42 - G.Dl[i]) / .4; if (e <= 0) continue; e = e >= 1 ? 1 : e * e * (3 - 2 * e); var sy = cy + (G.Y[i] - cy) * .25, s = G.Sz[i] * 1.75; g.fillRect(sx + (G.X[i] - sx) * e, sy + (G.Y[i] - sy) * e + Math.sin(e * Math.PI) * G.Am[i], s, s); } }
        }
        for (i = 0; i < N; i++) c.E[i].style.opacity = ease((k * 1.3 - i / N * .5) / .3).toFixed(3); c.th.style.opacity = ease((k - .2) / .4).toFixed(3); pied.style.opacity = ease((k - .6) / .3).toFixed(3);
      } else c.w.style.setProperty('--k', ease((V - top) / (V * .75)).toFixed(3));
      G.air(t, top); balance(c, G.S, G.h, t);
    };
  }

  /* ——— i, j, k, m : l'ocre discrète, le texte à l'encre, en mouvement ——— */
  /* un halo léger de pigment le long d'une courbe ; cote : 1 dessous, −1 dessus, 0 des deux côtés (surtout dessous) */
  function halo(g, r, P, W, H, res, sp, n, cote, haut) {
    var m = P.length - 1;
    for (var i = 0; i < n; i++) {
      var j = Math.floor(r() * m), fr = r(), a = P[j], b = P[j + 1], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.sqrt(tx * tx + ty * ty) || 1, typ = r(), s = cote || (r() < .78 ? 1 : -1);
      var d = s > 0 ? res + Math.abs(gauss(r)) * sp * (typ < .45 ? .32 : typ < .93 ? 1 : 2.6) : -((haut || res) + Math.abs(gauss(r)) * sp * (typ < .6 ? .2 : .6));
      var x = a[0] + tx * fr - ty / tl * d + gauss(r) * sp * .14, y = a[1] + ty * fr + tx / tl * d + gauss(r) * sp * .14; if (y < 0 || y > H) continue;
      grain(g, r, x, y, (.14 + r() * .36) * Math.min(1, y / (H * .06)) * Math.min(1, (H - y) / (H * .1)) * Math.min(1, Math.min(x + W * .02, W * 1.02 - x) / (W * .07)));
    }
  }
  function scene(c) {
    var G = null, cn = q1('canvas', c.w), hd = q1('.bz-h', c.w), pd = q1('.bz-pd', c.w), fl = q1('.bz-fl', c.w), M = BZ, mots = $('.bz-q b', c.w), lett = $('.bz-gt i', c.w); polices(c);
    function chemin(Q, fq, cls) { var o = q1('.bz-qc', fl); if (o) o.remove(); o = q1('defs', fl); if (o) o.remove(); fl.insertAdjacentHTML('afterbegin', '<defs><path id="bzq" d="' + pl(Q) + '"/></defs>'); fl.insertAdjacentHTML('beforeend', '<text class="bz-qc" font-size="' + fq.toFixed(1) + '"><textPath href="#bzq" startOffset="50%" text-anchor="middle">' + esc(c.d.q) + '</textPath></text>'); return q1('.bz-qc textPath', fl); }
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, r = alea(77), i, H, C, h, g, P, tp = null, len = 0;
      c.w.style.setProperty('--b', (V / 100).toFixed(2) + 'px'); c.w.style.setProperty('--w', (W / 100).toFixed(2) + 'px');
      if (M === 'i' || M === 'j') {
        var y1 = V * .06 + hd.offsetHeight, dep = V * (tel ? .08 : .12), y0 = y1 + V * (M === 'i' ? .03 : .035); C = guirlande(W * (tel ? .03 : .05), W * (tel ? .97 : .95), y0, dep, 2.15, 200); h = Math.min(C.len / (N + 2) / .6, V * .115);
        var yo = y0 + dep + h * 1.22; pd.style.top = (yo + V * .045).toFixed(0) + 'px'; H = Math.round(yo + V * .045 + pd.offsetHeight + V * .03); c.st.style.height = H + 'px'; hd.style.top = (V * .06).toFixed(0) + 'px';
        g = toile(c, cn, H); halo(g, r, C.P, W, H, h * .6, Math.max(V * .05, W * .022), tel ? 9000 : 24000, 0, h * .55);
        P = C.P; c.th.setAttribute('d', 'M' + (P[0][0] - W * .08).toFixed(1) + ' ' + (P[0][1] - V * .1).toFixed(1) + 'L' + pl(P).slice(1) + 'L' + (P[200][0] + W * .08).toFixed(1) + ' ' + (P[200][1] - V * .1).toFixed(1));
        G = { S: places(C), h: h, H: H, air: air(c, H, yo) };
      } else if (M === 'k') {
        H = Math.round(V * (tel ? .76 : .72)); c.st.style.height = H + 'px'; C = guirlande(W * (tel ? .03 : .09), W * (tel ? .97 : .91), H * .06, H * .62, 2.3, 200); h = Math.min(C.len / (N + 3) / .6, H * .15); P = C.P;
        g = toile(c, cn, H); halo(g, r, P, W, H, h * .62, Math.max(H * .07, W * .03), tel ? 9000 : 26000, 1);
        var fq = Math.min(W * (tel ? .046 : .0245), 32), off = h * .52 + fq * .3, Q = []; for (i = 6; i <= 194; i++) { var p0 = P[i - 1], p1 = P[i + 1], ux = p1[0] - p0[0], uy = p1[1] - p0[1], ul = Math.sqrt(ux * ux + uy * uy) || 1; Q.push([P[i][0] + uy / ul * off, P[i][1] - ux / ul * off]); }
        tp = chemin(Q, fq); c.th.setAttribute('d', 'M' + P[0][0].toFixed(1) + ' -40L' + pl(P).slice(1) + 'L' + P[200][0].toFixed(1) + ' -40');
        hd.style.top = (H * (tel ? .2 : .14)).toFixed(0) + 'px'; hd.style.width = (W * (tel ? .7 : .6)).toFixed(0) + 'px';
        G = { S: places(C), h: h, H: H, air: air(c, H, H * .8), tp: tp };
      } else {
        H = Math.round(V * (tel ? .72 : .66)); c.st.style.height = H + 'px'; var R = W * (tel ? 1.3 : .95), cx = W / 2, ty = H * .2, cy = ty + R, A = Math.asin(Math.min(1, (W / 2 + 60) / R)); h = Math.min(2 * Math.PI * R / N * .7, H * .17);
        var fm = Math.min(W * (tel ? .05 : .027), 36), Rt = R + h * .46 + fm * .3; P = []; var Q2 = []; for (i = 0; i <= 120; i++) { var a = -A + 2 * A * i / 120; P.push([cx + R * Math.sin(a), cy - R * Math.cos(a)]); Q2.push([cx + Rt * Math.sin(a), cy - Rt * Math.cos(a)]); }
        g = toile(c, cn, H); halo(g, r, Q2, W, H, 0, H * .08, tel ? 8000 : 22000, -1, fm * 1.5);
        tp = chemin(Q2, fm); c.th.setAttribute('d', pl(P)); hd.style.top = (ty + h * 1.25 + H * .07).toFixed(0) + 'px'; hd.style.width = (W * (tel ? .84 : .7)).toFixed(0) + 'px';
        G = { R: R, cx: cx, cy: cy, h: h, A: A, H: H, air: air(c, H, H * .45), tp: tp, len: 2 * A * Rt };
      }
      fl.setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var V = c.V, top = c.st.getBoundingClientRect().top / c.z, k = ease((V - top) / (V * .75)), i; c.w.style.setProperty('--k', k.toFixed(3)); G.air(t, top);
      if (M === 'm') {
        var pas = G.h * .88 / G.R, rot = (V - top) / V * .5 - .3 + (calme ? 0 : t / 110000);
        for (i = 0; i < N; i++) { var th = (i - (N - 1) / 2) * pas + rot; if (Math.abs(th) > G.A + .15) { c.E[i].style.opacity = 0; continue; } var X = G.cx + G.R * Math.sin(th), Y = G.cy - G.R * Math.cos(th), hh = G.h * PP[i][1] / 480, p = pendu(i, X, Y, hh, (calme ? 0 : Math.sin(t / 1700 + i * .9) * 2.2) + th * 20); pose(c.E[i], p[0], p[1], hh, p[2], 1, i % 2 ? 3 : 2); c.E[i].style.opacity = 1; }
        G.tp.setAttribute('startOffset', (50 + rot * G.R / G.len * 100 * .3).toFixed(2) + '%');
      } else balance(c, G.S, G.h, t);
      if (M === 'k') { var kk = cl((V - top) / (V * .9)); G.tp.setAttribute('startOffset', (50 + (1 - ease(kk)) * 22).toFixed(2) + '%'); G.tp.parentNode.style.opacity = ease((kk - .25) / .4).toFixed(3); }
      if (M === 'j') { var pr = (V * .92 - top) / (V * .5) * mots.length; for (i = 0; i < mots.length; i++) mots[i].style.opacity = (.13 + .87 * cl(pr - i)).toFixed(3); }
      if (M === 'i') { var pl2 = (V * .95 - top) / (V * .45) * lett.length; for (i = 0; i < lett.length; i++) { var e = ease((pl2 - i) / 6); lett[i].style.opacity = e.toFixed(3); lett[i].style.transform = 'translateY(' + ((1 - e) * 26).toFixed(1) + '%)'; } hd.style.transform = 'translate(-50%,' + ((1 - cl((V - top) / V)) * V * .07).toFixed(1) + 'px)'; }
    };
  }

  /* ——— n, q, o, p : le pigment soufflé, en nuage fin ; le texte à l'encre, pris dans la scène ——— */
  function bruitN(graine, nx, ny) { var r = alea(graine), g = [], i; for (i = 0; i < (nx + 2) * (ny + 2); i++) g.push(r()); return function (u, v) { var x = cl(u) * nx * .999, y = cl(v) * ny * .999, a = Math.floor(x), b = Math.floor(y), fx = x - a, fy = y - b, k = b * (nx + 1) + a; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); return (g[k] * (1 - fx) + g[k + 1] * fx) * (1 - fy) + (g[k + nx + 1] * (1 - fx) + g[k + nx + 2] * fx) * fy; }; }
  function longueurs(P) { var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.sqrt(Math.pow(P[i][0] - P[i - 1][0], 2) + Math.pow(P[i][1] - P[i - 1][1], 2))); return L; }
  function surFil(P, L, s) { var a = 0, b = L.length - 1; if (s <= 0 || s >= L[b]) return null; while (b - a > 1) { var m = (a + b) >> 1; if (L[m] <= s) a = m; else b = m; } var f = (s - L[a]) / ((L[b] - L[a]) || 1); return [P[a][0] + (P[b][0] - P[a][0]) * f, P[a][1] + (P[b][1] - P[a][1]) * f]; }
  function percee(i, x, y, h, rot) { var p = PP[i], w = h * p[0] / p[1], hx = p[2], hy = p[3]; if (hx === .5 && hy === .5) hy = .16; var dx = (hx - .5) * w, dy = (hy - .5) * h, a = rot * Math.PI / 180; return [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)]; }
  function chargee(im) { return im.complete && im.naturalWidth > 0; }
  /* les détourages servent de pochoir : tant qu'ils ne sont pas tous arrivés, on refera le plan à leur arrivée */
  function chargees(c) { var Es = c.E.filter(Boolean), ok = Es.every(chargee); if (!ok && !c.att) { c.att = 1; Es.forEach(function (im) { im.addEventListener('load', function () { if (Es.every(chargee)) c.W = 0; }); }); } return ok; }
  /* l'élan : quand on défile, les coquillages tintent un peu sur leur fil, puis se calment */
  function elan(c, top) { var v = c.eY == null ? 0 : top - c.eY; c.eY = top; if (v > 50) v = 50; if (v < -50) v = -50; c.eV = ((c.eV || 0) - (c.eA || 0) * .07 + v * .016) * .9; c.eA = (c.eA || 0) + c.eV; if (c.eA > 7) c.eA = 7; if (c.eA < -7) c.eA = -7; return calme ? 0 : c.eA; }

  /* le dépôt : la poudre d'ocre soufflée le long d'une courbe, dense près du collier, de plus en plus fine au loin ; la silhouette exacte de chaque coquillage y reste en réserve, comme une main négative */
  var bouffee = null;
  function bouf() { if (bouffee) return bouffee; var cv = document.createElement('canvas'); cv.width = cv.height = 96; var g = cv.getContext('2d'), gr = g.createRadialGradient(48, 48, 0, 48, 48, 48), k = 'rgba(' + (window.BZ_C || '166,78,36') + ','; gr.addColorStop(0, k + '1)'); gr.addColorStop(.3, k + '.62)'); gr.addColorStop(.62, k + '.2)'); gr.addColorStop(1, k + '0)'); g.fillStyle = gr; g.fillRect(0, 0, 96, 96); return (bouffee = cv); }
  function depot(c, H, o) {
    var cv = document.createElement('canvas'), g = toile(c, cv, H), W = c.W, r = alea(o.graine || 77), P = o.P, m = P.length - 1, nz = bruitN((o.graine || 77) + 3, 11, 1), nv = o.vol || 0, nb = o.nb || 0, vb = Math.min(nb, o.volB || 0), bf = bouf();
    var LOT = []; for (var z0 = 0; z0 < 24; z0++) LOT.push([]);
    var F = { n: 0, X: new Float32Array(nv), Y: new Float32Array(nv), S: new Float32Array(nv), A: new Float32Array(nv), B: new Float32Array(nv), nb: 0, BX: new Float32Array(vb), BY: new Float32Array(vb), BR: new Float32Array(vb), BA: new Float32Array(vb), BB: new Float32Array(vb) }, i, k, x, y, s;
    for (i = 0; i < o.n + nb; i++) {
      var j = Math.floor(r() * m), fr = r(), a = P[j], b = P[j + 1], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.sqrt(tx * tx + ty * ty) || 1, typ = r(), de = r() < o.dehors, sp = o.sp * (.6 + .8 * nz((j + fr) / m, .5));
      var d = de ? Math.abs(gauss(r)) * sp * (typ < .42 ? (window.BZ_K || .55) : typ < .93 ? 1 : 1.9) : -Math.abs(gauss(r)) * sp * (typ < .6 ? (window.BZ_K || .55) * .6 : .62) * o.dedans;
      x = a[0] + tx * fr - ty / tl * d + gauss(r) * sp * .1; y = a[1] + ty * fr + tx / tl * d + gauss(r) * sp * .1 + o.bas;
      var bord = Math.min(1, Math.max(0, y) / o.fh) * Math.min(1, Math.max(0, H - y) / o.fb);
      if (i < nb) { if (typ >= .9 && de) { d *= .4; x = a[0] + tx * fr - ty / tl * d; y = a[1] + ty * fr + tx / tl * d + o.bas; } var R = sp * (.34 + r() * .5), al = (window.BZ_V || o.voile || .05) * (.5 + r() * .8) * bord; g.globalAlpha = al; g.drawImage(bf, x - R, y - R, 2 * R, 2 * R); if (F.nb < vb) { F.BX[F.nb] = x; F.BY[F.nb] = y; F.BR[F.nb] = R; F.BA[F.nb] = r(); F.BB[F.nb] = r(); F.nb++; } continue; }
      if (r() >= bord) continue;
      s = .36 + Math.pow(r(), 4.2) * (o.gros || 1.15); k = Math.floor(r() * OC.length); LOT[k * 4 + Math.floor(r() * 4)].push(x, y, s);
      if (F.n < nv - (o.passe || 0) && x > -20 && x < W + 20) { F.X[F.n] = x; F.Y[F.n] = y; F.S[F.n] = Math.min(1.7, Math.max(.9, s * 1.4)); F.A[F.n] = r(); F.B[F.n] = r(); F.n++; }
    }
    /* les grains sont peints par lots, une couleur et une force à la fois */
    LOT.forEach(function (q, n) { if (!q.length) return; g.globalAlpha = .34 + (n % 4) * .14; g.fillStyle = OC[n >> 2]; g.beginPath(); for (var j = 0; j < q.length; j += 3) { var e = q[j + 2]; if (e < .9) g.rect(q[j], q[j + 1], e * 1.6, e * 1.6); else { g.moveTo(q[j] + e * .8, q[j + 1]); g.arc(q[j], q[j + 1], e * .8, 0, 6.3); } } g.fill(); });
    for (i = 0; i < (o.passe || 0) && F.n < nv; i++) { F.X[F.n] = W * (1.08 + r() * .5); F.Y[F.n] = H * (.08 + r() * .84); F.S[F.n] = .9 + r() * .7; F.A[F.n] = r(); F.B[F.n] = r(); F.n++; }
    /* un peu de poudre égarée sur toute la scène */
    for (i = 0; i < (o.egare || 0); i++) { x = r() * W; y = r() * H; s = .4 + Math.pow(r(), 4) * 1.5; g.globalAlpha = (.2 + r() * .4) * Math.min(1, y / o.fh) * Math.min(1, (H - y) / o.fb); g.fillStyle = OC[Math.floor(r() * OC.length)]; g.fillRect(x, y, s * 1.5, s * 1.5); }
    if (o.sil) {
      g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1;
      if (o.fil) { g.lineWidth = o.fil; g.lineJoin = 'round'; g.beginPath(); o.sil.forEach(function (q, n) { var t = percee(q[0], q[1], q[2], q[3], q[4]); g[n ? 'lineTo' : 'moveTo'](t[0], t[1]); }); g.stroke(); }
      o.sil.forEach(function (q) { var im = c.E[q[0]]; if (!chargee(im)) return; var w = q[3] * PP[q[0]][0] / PP[q[0]][1]; g.save(); g.translate(q[1], q[2]); g.rotate(q[4] * Math.PI / 180); if (o.marge) { g.shadowColor = '#000'; g.shadowBlur = o.marge; g.drawImage(im, -w / 2, -q[3] / 2, w, q[3]); } g.drawImage(im, -w / 2, -q[3] / 2, w, q[3]); g.drawImage(im, -w / 2, -q[3] / 2, w, q[3]); g.restore(); });
      g.globalCompositeOperation = 'source-over';
    }
    return { cv: cv, F: F };
  }
  /* le souffle : chaque grain part de la bouche du souffleur, à gauche, et vole jusqu'à sa place, les plus proches d'abord ; la poudre posée apparaît à mesure, derrière eux */
  function souffler(g, D, W, H, p) {
    var cv = D.cv, kx = cv.width / W, ch = cv.height; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, H); if (p >= 1) { g.drawImage(cv, 0, 0, W, H); return W * 3; }
    var pp = p * 1.62, xl = (pp - .53) / .62 * W, ep = W * .22, F = D.F, sx = -W * .07, cy = H * .47, nt = 22, lt = 2 * ep / nt, q, i, x0 = Math.min(W, xl - ep);
    /* la poudre posée : entière derrière le souffle, puis de plus en plus légère, par bandes */
    if (x0 > 0) g.drawImage(cv, 0, 0, x0 * kx, ch, 0, 0, x0, H);
    for (i = 0; i < nt; i++) { var xa = xl - ep + i * lt; if (xa >= W || xa + lt <= 0) continue; if (xa < 0) xa = 0; var la = Math.min(lt + .5, W - xa); g.globalAlpha = 1 - (i + .5) / nt; g.drawImage(cv, xa * kx, 0, la * kx, ch, xa, 0, la, H); }
    g.globalAlpha = .84;
    for (q = 0; q < 6; q++) {
      g.fillStyle = OC[q]; g.beginPath();
      for (i = q; i < F.n; i += 6) {
        var X = F.X[i], Y = F.Y[i], hors = X > W * 1.04, e = (pp - (hors ? F.A[i] * 1.05 : X / W * .62 + F.A[i] * .2)) / (hors ? .62 : .42); if (e <= 0) continue;
        var s = F.S[i]; if (e >= 1) { if (!hors && X > xl - ep) g.rect(X, Y, s * .8, s * .8); continue; }
        var v = e * (1 - e), k = e * e * (3 - 2 * e), sy = cy + (Y - cy) * .22;
        g.rect(sx + (X - sx) * k, sy + (Y - sy) * k + Math.sin(e * Math.PI) * (F.B[i] - .5) * H * .38 + Math.sin(e * 9 + F.B[i] * 40) * 5, s * (1 + v * (3 + 5 * F.B[i])), s * .86);
      }
      g.fill();
    }
    return xl;
  }
  function fil(c, d0, pts, d1) { var d = d0, i, n = 0; for (i = 0; i < pts.length; i++) if (pts[i]) { d += (d || n ? 'L' : 'M') + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1); n++; } c.th.setAttribute('d', d + d1); }

  /* n Le souffle : le collier, plus grand que l'écran, pend comme on le porte ; l'ocre soufflée traverse l'écran pendant que l'on défile, passe sur le titre qu'elle découvre et va se poser autour des coquillages */
  function soufflee(c) {
    var G = null, plc = q1('.bz-pl', c.w), hd = q1('.bz-h', c.w), ti = q1('.bz-t', c.w), qu = q1('.bz-q', c.w), ey = q1('.bz-ey', c.w), der = -1, M = BZ; polices(c);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, H = Math.round(V * (tel ? .86 : .76)), cx = W / 2, i; c.st.style.height = H + 'px'; chargees(c);
      var h = tel ? Math.min(W * .19, H * .13) : Math.min(H * .2, W * .1), ax = W * (tel ? .8 : .62), yb = H * (tel ? .76 : .7), e = 2.3, v1 = (W / 2 + h * .3) / ax, D = yb / Math.pow(v1, e), n = 360, P = [];
      for (i = 0; i <= n; i++) { var v = -1.6 + 3.2 * i / n; P.push([cx + ax * v, yb - D * Math.pow(Math.abs(v), e)]); }
      var L = longueurs(P), sp = h * (window.BZ_SP || .74), S = [], sil = [];
      for (i = 0; i < N; i++) { var pt = surFil(P, L, L[n] / 2 + (i - (N - 1) / 2) * sp); if (pt && pt[1] < -h * 1.5) pt = null; S.push(pt); if (pt) { var hh = h * PP[i][1] / 480, a = pendu(i, pt[0], pt[1], hh, 0); sil.push([i, a[0], a[1], hh, a[2]]); } }
      function demi(y) { return ax * Math.pow(Math.max(0, yb - y) / D, 1 / e); }
      var g0 = document.createElement('canvas').getContext('2d'); g0.font = '400 100px "Libre Caslon Display", "EB Garamond", serif'; var mw = g0.measureText(ti.textContent).width || 860;
      var yT = H * (tel ? .3 : .36), fz = H * .17, k, fq; hd.style.width = (W * .96).toFixed(0) + 'px';
      if (M === 'q') {
        /* la phrase en grand, sur trois lignes de plus en plus courtes, qui épousent le creux du collier */
        var sp3 = $('span', qu), ws = sp3.map(function (x) { g0.font = 'italic 400 100px "EB Garamond", Georgia, serif'; return g0.measureText(x.textContent).width || 900; }), y0 = H * (tel ? .16 : .15) + ti.offsetHeight + H * .035, lh; fq = H * .11;
        /* la place libre entre les coquillages, à la hauteur d'une ligne (chaque coquillage compté comme un ovale) */
        var libre = function (ya, yz) { var m = 1e9; sil.forEach(function (q) { var b = q[3] * .5, dy = q[2] < ya ? ya - q[2] : q[2] > yz ? q[2] - yz : 0; if (dy < b) m = Math.min(m, Math.abs(q[1] - cx) - q[3] * .41 * Math.sqrt(1 - dy * dy / (b * b))); }); return m; };
        for (k = 0; k < 8; k++) { lh = fq * 1.1; var mieux = 1e9; ws.forEach(function (w, j) { mieux = Math.min(mieux, 2 * (libre(y0 + j * lh + fq * .32, y0 + j * lh + fq * 1.06) - fq * .24) / w * 100); }); fq = Math.max(tel ? 17 : 24, Math.min(H * .125, fq * .45 + mieux * .55)); }
        qu.style.fontSize = fq.toFixed(1) + 'px'; ti.style.marginBottom = (H * .035).toFixed(0) + 'px'; hd.style.top = (H * (tel ? .16 : .15)).toFixed(0) + 'px'; ey.style.top = (H * .955 - H * (tel ? .16 : .15)).toFixed(0) + 'px';
      } else {
        for (k = 0; k < 3; k++) fz = Math.min(H * .21, 2 * (demi(yT - fz * .3) - h * .5) / mw * 100);
        fq = Math.max(tel ? 15 : 20, Math.min(fz * .29, 32)); var yq = yT + fz * .34, qw = 2 * (demi(yq + fq * 3) - h * .6);
        ti.style.fontSize = fz.toFixed(1) + 'px'; qu.style.fontSize = fq.toFixed(1) + 'px'; qu.style.maxWidth = Math.max(qw, fq * 11).toFixed(0) + 'px'; qu.style.marginTop = (fz * .2).toFixed(0) + 'px'; ey.style.marginBottom = (fz * .12).toFixed(0) + 'px';
        hd.style.top = (yT - fz * .8 - ey.offsetHeight - fz * .12).toFixed(0) + 'px';
      }
      var vis = P.filter(function (p) { return p[1] > -H * .12 && p[0] > -W * .08 && p[0] < W * 1.08; });
      var Dp = depot(c, H, { P: vis, n: tel ? 42000 : 125000, nb: tel ? 1400 : 3200, voile: .04, sp: Math.max(H * .085, W * .036), dehors: .78, dedans: 1, bas: h * .4, fh: H * .07, fb: H * .1, sil: sil, marge: 3, vol: tel ? 12000 : 34000, passe: tel ? 3000 : 9000, graine: 77 });
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H); c.th.setAttribute('d', pl(P.filter(function (p) { return p[1] > -H * .3; })));
      G = { H: H, h: h, S: S, D: Dp, g: toile(c, plc, H), tw: mw * fz / 100 }; der = -1;
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, top = c.st.getBoundingClientRect().top / c.z, p = calme ? 1 : cl((V * .98 - top) / (V * .8)), el = elan(c, top), i;
      if (Math.abs(p - der) > .0008 || (p >= 1 && der < 1)) { der = p; var fx = souffler(G.g, G.D, W, G.H, p); (M === 'q' ? qu : ti).style.setProperty('--m', ((fx + W * .16) / (W * .96) * 100).toFixed(1) + '%'); }
      for (i = 0; i < N; i++) { var s = G.S[i]; if (!s) { c.E[i].style.opacity = 0; continue; } var hh = G.h * PP[i][1] / 480, a = pendu(i, s[0], s[1], hh, (calme ? 0 : Math.sin(t / 1700 + i * .9) * 1.6) + el * Math.sin(i * 1.7 + 1)); pose(c.E[i], a[0], a[1], hh, a[2], 1, i % 2 ? 5 : 4); c.E[i].style.opacity = 1; }
      var o = ease((p - .62) / .3).toFixed(3); if (M !== 'q') qu.style.opacity = o; ey.style.opacity = o;
    };
  }

  /* p Sous la voûte : une arche de pigment d'un bord à l'autre de l'écran, comme la voûte de la grotte ; les coquillages y pendent, en grand, et glissent sur leur fil pendant que l'on défile ; le titre, à l'encre, tient sous l'arche */
  function sousVoute(c) {
    var G = null, plc = q1('.bz-pl', c.w), hd = q1('.bz-h', c.w), ti = q1('.bz-t', c.w), qu = q1('.bz-q', c.w), ey = q1('.bz-ey', c.w), der = -1; polices(c);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, cx = W / 2, i, k; chargees(c);
      var g0 = document.createElement('canvas').getContext('2d'); g0.font = '400 100px "Libre Caslon Display", "EB Garamond", serif'; var mw = Math.max(g0.measureText(c.d.t[0] || '').width, g0.measureText(c.d.t[1] || '').width) || 440;
      var R = W * (tel ? 1.25 : .95), ty = V * .045, cy = ty + R, h = tel ? W * .2 : Math.min(V * .15, W * .096), A = Math.asin(Math.min(1, (W / 2 + h) / R)), fz = tel ? W * .17 : Math.min(V * .185, W * .56 / mw * 100), yt = 0;
      for (k = 0; k < 2; k++) { var xd = Math.min(R * .98, mw * fz / 200 + h * .2); yt = ty + R - Math.sqrt(R * R - xd * xd) + h * .84 + V * .03; }
      var fq = Math.max(tel ? 16 : 20, Math.min(fz * .25, 31)); ti.style.fontSize = fz.toFixed(1) + 'px'; qu.style.fontSize = fq.toFixed(1) + 'px'; qu.style.marginTop = (fz * .2).toFixed(0) + 'px'; ey.style.marginTop = (fz * .2).toFixed(0) + 'px';
      hd.style.width = (W * .96).toFixed(0) + 'px'; hd.style.top = (yt - fz * .12).toFixed(0) + 'px';
      var H = Math.round(yt - fz * .12 + hd.offsetHeight + V * .055); c.st.style.height = H + 'px';
      var P = []; for (i = 0; i <= 90; i++) { var a = -A + 2 * A * i / 90; P.push([cx + R * Math.sin(a), cy - R * Math.cos(a)]); }
      var Dp = depot(c, H, { P: P, n: tel ? 46000 : 140000, nb: tel ? 1500 : 3600, voile: .037, sp: Math.max(V * .075, W * .04), dehors: .36, dedans: 2, bas: h * .1, fh: V * .05, fb: H * .62, vol: tel ? 12000 : 34000, passe: tel ? 3000 : 9000, graine: 53 });
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H); c.th.setAttribute('d', pl(P));
      G = { H: H, h: h, R: R, cx: cx, cy: cy, A: A, pas: h * .84 / R, D: Dp, g: toile(c, plc, H) }; der = -1;
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, top = c.st.getBoundingClientRect().top / c.z, p = calme ? 1 : cl((V * .98 - top) / (V * .8)), el = elan(c, top), rot = calme ? 0 : (V - top) / V * .5 - .3 + t / 110000, i;
      if (Math.abs(p - der) > .0008 || (p >= 1 && der < 1)) { der = p; souffler(G.g, G.D, W, G.H, p); }
      for (i = 0; i < N; i++) {
        var th = (i - (N - 1) / 2) * G.pas + rot; if (Math.abs(th) > G.A + .12) { c.E[i].style.opacity = 0; continue; }
        var X = G.cx + G.R * Math.sin(th), Y = G.cy - G.R * Math.cos(th), hh = G.h * PP[i][1] / 480, a = pendu(i, X, Y, hh, (calme ? 0 : Math.sin(t / 1700 + i * .9) * 2) + th * 20 + el * Math.sin(i * 1.7 + 1)); pose(c.E[i], a[0], a[1], hh, a[2], 1, i % 2 ? 5 : 4); c.E[i].style.opacity = 1;
      }
      var o = ease((p - .5) / .3).toFixed(3); qu.style.opacity = o; ey.style.opacity = o;
    };
  }

  /* o Entre les mots : le collier, en grand, passe entre les deux lignes du titre, d'un bord à l'autre de l'écran, dans un voile d'ocre ; quand on défile, il glisse sur son fil et les deux lignes se croisent */
  function entre(c) {
    var G = null, plc = q1('.bz-pl', c.w), l1 = q1('.bz-l1', c.w), l2 = q1('.bz-l2', c.w), pd = q1('.bz-pd', c.w), qu = q1('.bz-q', c.w), ey = q1('.bz-ey', c.w), der = -1; polices(c);
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, cx = W / 2, i; chargees(c);
      var g0 = document.createElement('canvas').getContext('2d'); g0.font = '400 100px "Libre Caslon Display", "EB Garamond", serif'; var mw = Math.max(g0.measureText(l1.textContent).width, g0.measureText(l2.textContent).width) || 440;
      var fz = tel ? W * .17 : Math.min(V * .185, W * .6 / mw * 100), fq = Math.max(tel ? 16 : 20, Math.min(fz * .25, 31)), h = tel ? W * .2 : Math.min(V * .15, W * .096), sp = h * .84;
      l1.style.fontSize = l2.style.fontSize = fz.toFixed(1) + 'px'; qu.style.fontSize = fq.toFixed(1) + 'px';
      var y1 = V * .055, b1 = y1 + fz * .72, yF = b1 + h * .34, sag = V * .02, y2 = yF + sag + h * .74 - fz * .03, b2 = y2 + fz * .72, yq = b2 + fz * .26;
      ey.style.marginTop = (fz * .16).toFixed(0) + 'px'; l1.style.top = (y1 - fz * .1).toFixed(0) + 'px'; l2.style.top = (y2 - fz * .1).toFixed(0) + 'px'; pd.style.top = yq.toFixed(0) + 'px';
      var H = Math.round(yq + pd.offsetHeight + V * .05); c.st.style.height = H + 'px';
      var n = 200, P = [], xa = cx - W * 1.7, xb = cx + W * 1.7; for (i = 0; i <= n; i++) { var x = xa + (xb - xa) * i / n, u = (x - cx) / (W / 2); P.push([x, yF + sag * (1 - Math.min(1.5, u * u))]); }
      var vis = P.filter(function (p) { return p[0] > -W * .12 && p[0] < W * 1.12; });
      var Dp = depot(c, H, { P: vis, n: tel ? 46000 : 140000, nb: tel ? 1500 : 3600, voile: .036, sp: Math.max(V * .075, W * .04), dehors: .55, dedans: 1.3, bas: h * .2, fh: H * .2, fb: H * .3, vol: tel ? 12000 : 34000, passe: tel ? 3000 : 9000, graine: 59 });
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      G = { H: H, h: h, P: P, L: longueurs(P), sp: sp, course: Math.max(0, N * sp - W) * .9, D: Dp, g: toile(c, plc, H) }; der = -1;
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, top = c.st.getBoundingClientRect().top / c.z, kk = cl((V - top) / (V + G.H)), p = calme ? 1 : cl((V * .98 - top) / (V * .7)), el = elan(c, top), dec = calme ? 0 : (.5 - kk) * G.course, pts = [], Lc = G.L[G.L.length - 1] / 2, i;
      if (Math.abs(p - der) > .0008 || (p >= 1 && der < 1)) { der = p; souffler(G.g, G.D, W, G.H, p); }
      for (i = 0; i < N; i++) {
        var s = surFil(G.P, G.L, Lc + (i - (N - 1) / 2) * G.sp + dec); if (!s || s[0] < -G.h || s[0] > W + G.h) { c.E[i].style.opacity = 0; pts.push(null); continue; }
        var hh = G.h * PP[i][1] / 480, a = pendu(i, s[0], s[1], hh, (calme ? 0 : Math.sin(t / 1700 + i * .9) * 2) + el * Math.sin(i * 1.7 + 1)); pose(c.E[i], a[0], a[1], hh, a[2], 1, i % 2 ? 5 : 4); c.E[i].style.opacity = 1; pts.push(percee(i, a[0], a[1], hh, a[2]));
      }
      var ga = surFil(G.P, G.L, Lc - W * .62), dr = surFil(G.P, G.L, Lc + W * .62); fil(c, 'M' + ga[0].toFixed(1) + ' ' + ga[1].toFixed(1), pts, 'L' + dr[0].toFixed(1) + ' ' + dr[1].toFixed(1));
      var dx = calme ? 0 : (kk - .5) * W * .09; l1.style.transform = 'translateX(' + (-dx).toFixed(1) + 'px)'; l2.style.transform = 'translateX(' + dx.toFixed(1) + 'px)';
    };
  }

  /* ───────── r, s, t : la paroi des mains ─────────
     Une vraie paroi : celle de la Cueva de las Manos, en Patagonie, où l'on a soufflé l'ocre autour des mains posées sur la roche. La photographie tient d'un bord à l'autre de l'écran.
     Elle n'est jamais une boîte : ses bords se défont en gouttelettes, comme le pigment soufflé, et c'est le défilement qui la souffle sur la page, main après main.
     Le masque est calculé par points (un point pour un pixel et demi d'écran) : chaque point naît à son heure, à partir de la main la plus proche, puis on tire au sort, contre un grain fixe, s'il porte du pigment. */
  var SEMIS = [[880,640],[1480,560],[2480,640],[1830,800],[3100,640],[1420,1130],[400,180],[2980,1130],[3340,860],[640,960],[1900,1380],[3500,1100],[2300,400],[960,1300],[2540,1180],[3300,220],[1200,260],[3700,520],[2060,880],[2800,300],[160,700],[3760,1300],[300,1350]];
  /* les mains du bas de la bande, pour la scène t (paroi.webp descend jusqu'à 2000) */
  var SEMIS2 = [[2500,1660],[1400,1700],[3500,1640],[1800,1880],[700,1650],[3000,1850]];
  function semis(Wi, Hm, Hi, z, tel, deux, fin) {
    var mw = Math.round(Wi * z / 1.5), mh = Math.round(Hm * z / 1.5), n = mw * mh, A = new Float32Array(n), Bn = new Float32Array(n), Z = new Float32Array(n), B1 = deux ? new Float32Array(n) : null, C1 = deux ? new Float32Array(n) : null, r = alea(911), k = Wi / mw, x, y, j, i = 0, n5 = bruitN(59, Math.max(3, Math.round(mw / 34)), Math.max(2, Math.round(mh / 34)));
    var bh = tel ? 40 : 60, bb = tel ? 40 : 58, n1 = bruitN(41, 12, 1), n2 = bruitN(43, 14, 1), n3 = bruitN(47, Math.max(3, Math.round(mw / 22)), Math.max(3, Math.round(mh / 22))), n4 = bruitN(53, Math.max(3, Math.round(mw / 110)), Math.max(2, Math.round(mh / 110)));
    var rg = 0, S = SEMIS.map(function (s, q) { var T = .56 * q / (SEMIS.length - 1), R = 0; if (deux) { if (q === 0 || q === (tel ? 3 : 4)) { T = q ? .08 : 0; R = Wi * (tel ? .15 : .118); } else T = .42 + .26 * (rg++) / (SEMIS.length - 3); } return [s[0] / 3840 * Wi, s[1] / 1560 * Hi, T, R]; }), vit = 1 / (Wi * (deux ? (tel ? .5 : .62) : tel ? .42 : .5));
    for (y = 0; y < mh; y++) for (x = 0; x < mw; x++, i++) {
      var X = (x + .5) * k, Y = (y + .5) * k, u = x / mw, v = y / mh, a = Math.min((Y - bh * (.1 + .9 * n1(u, .5))) / bh, (Hm - Y - bb * (.1 + .9 * n2(u, .5))) / bb);
      if (a <= 0) a = 0; else if (a < 1) { a = a * a * (3 - 2 * a); a = Math.min(.985, Math.pow(a, 1.25) * (.66 + .68 * n3(u, v))); } else a = 1;
      A[i] = a; Z[i] = r();
      var b = 9, tw = .8 + .4 * n4(u, v); for (j = 0; j < S.length; j++) { var dx = X - S[j][0], dy = Y - S[j][1], ds = Math.sqrt(dx * dx + dy * dy) * tw, d = S[j][2] + ds * vit; if (S[j][3]) { var qq = ds / (S[j][3] * (.62 + .76 * n5(u, v))); if (qq < 1) { var c1 = qq < .4 ? 1 : 1 - (qq - .4) / .6; if (c1 < 1) { c1 = c1 * c1 * (3 - 2 * c1); c1 = Math.min(.985, Math.pow(c1, 1.5) * (.6 + .8 * n3(u, v))); } c1 = Math.min(c1, a); if (c1 > C1[i]) { C1[i] = c1; B1[i] = S[j][2] + ds * vit; } } continue; } if (d < b) b = d; }
      Bn[i] = b > .83 ? .83 : b; if (deux && !C1[i]) B1[i] = 9;
    }
    /* sur un écran dense, chaque point se divise en quatre gouttelettes, tirées au sort une à une : le grain reste fin */
    var Z4 = null; if (fin) { Z4 = new Float32Array(n * 4); for (i = 0; i < n * 4; i++) Z4[i] = r(); }
    var mc = document.createElement('canvas'); mc.width = mw * (fin ? 2 : 1); mc.height = mh * (fin ? 2 : 1); var mg = mc.getContext('2d');
    return { A: A, B: Bn, Z: Z, Z4: Z4, mw: mw, mh: mh, B1: B1, C1: C1, mc: mc, mg: mg, id: mg.createImageData(mc.width, mc.height) };
  }
  function mains(c) {
    var G = null, cn = q1('.bz-pm', c.w), mur = q1('.bz-mur', c.w), ti = q1('.bz-t', c.w), qu = q1('.bz-q', c.w), bas = q1('.bz-bas', c.w), ca = q1('.bz-ca', c.w), haut = null, der = -1, im = new Image(), pret = 0, M = BZ; polices(c);
    im.decoding = 'async'; im.onload = function () { pret = 1; der = -1; };
    im.src = c.base + (document.documentElement.clientWidth * (window.devicePixelRatio || 1) > 1500 ? 'mains.webp' : 'mains-m.webp');
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, i; chargees(c);
      var g0 = document.createElement('canvas').getContext('2d'); g0.font = '400 100px "Libre Caslon Display", "EB Garamond", serif';
      var mw = tel ? Math.max(g0.measureText(c.d.t[0] || '').width, g0.measureText(c.d.t[1] || '').width) || 440 : g0.measureText(ti.textContent).width || 860;
      var fz = tel ? Math.min(W * .19, W * .88 / mw * 100) : Math.min(V * .21, W * .9 / mw * 100), ht = tel ? fz * 1.98 : fz;
      ti.style.fontSize = fz.toFixed(1) + 'px';
      /* la paroi : plus large que l'écran, pour que les mains soient presque grandeur nature et qu'elle glisse quand on défile */
      /* sur un téléphone, la phrase quitte la roche (r, t) : elle se lit sur le lin, entre le titre et la paroi */
      var fq = tel ? Math.max(16, W * .047) : Math.max(19, Math.min(30, W * .0212)), hq = 0;
      if (M !== 's') {
        if (tel) { if (!haut) { haut = document.createElement('div'); haut.className = 'bz-bas'; c.st.appendChild(haut); } if (qu.parentNode !== haut) haut.appendChild(qu); }
        else if (haut && qu.parentNode === haut) mur.appendChild(qu);
        if (haut) haut.style.display = tel ? '' : 'none';
      }
      qu.style.fontSize = fq.toFixed(1) + 'px'; qu.style.maxWidth = (tel ? W * .86 : fq * 21).toFixed(0) + 'px';
      if (tel && M !== 's') { haut.style.top = (ht + fq * .3).toFixed(0) + 'px'; hq = qu.offsetHeight + fq * .3; }
      var yM = Math.round(tel ? (M === 's' ? ht * .8 : ht + hq - fq * .5) : ht * .54), Hi = tel ? V * (M === 't' ? .56 : .68) : W * 1.25 * 1560 / 3840, Hm = Math.round(tel ? V * (M === 't' ? .52 : .62) : Math.min(V * (M === 's' ? .69 : .73), Hi * (M === 's' ? .85 : .9))), Wi = Hi * 3840 / 1560, H = yM + Hm;
      if (Hi < Hm) { Hi = Hm; Wi = Hi * 3840 / 1560; }
      c.st.style.height = H + 'px'; mur.style.top = yM + 'px'; mur.style.width = Wi.toFixed(1) + 'px'; mur.style.height = Hm + 'px';
      var e = Math.min(Math.min(2, window.devicePixelRatio || 1) * c.z, 3840 / Wi); cn.width = Math.round(Wi * e); cn.height = Math.round(Hm * e); cn.style.width = Wi.toFixed(1) + 'px'; cn.style.height = Hm + 'px';
      /* la phrase, à l'encre, sur la dalle nue de la paroi : elle voyage avec la roche */
      var qx = Wi * .372, qy = Hi * .205;
      var oc = Math.max(0, Math.min(Wi - W, qx - W * (tel ? .5 : .31))), amp = Math.min(oc, Wi - W - oc) * .85;
      if (M === 's') { /* la phrase au pied de la paroi, dans les dernières gouttelettes */ bas.style.top = (yM + Hm - fq * 1.05).toFixed(0) + 'px'; H = Math.round(yM + Hm - fq * 1.05 + bas.offsetHeight + 4); c.st.style.height = H + 'px'; oc = (Wi - W) * .5; amp = (Wi - W) * .4; }
      else if (!tel) { qu.style.left = qx.toFixed(1) + 'px'; qu.style.top = qy.toFixed(1) + 'px'; }
      /* le collier : plus long que l'écran, tendu devant la paroi */
      var h = tel ? W * .19 : M === 's' ? Math.min(V * .088, W * .055) : Math.min(V * .125, W * .08), sp = h * (M === 's' ? .9 : .84), yF = M === 's' ? yM + Hi * (tel ? .12 : .168) : yM + Hm * (tel ? .7 : .69), sag = M === 's' ? V * .012 : V * .06, n = 200, P = [], xa = W / 2 - W * 1.9, xb = W / 2 + W * 1.9;
      for (i = 0; i <= n; i++) { var x = xa + (xb - xa) * i / n, uu = (x - W / 2) / (W / 2); P.push([x, yF + sag * (1 - Math.min(1.6, uu * uu))]); }
      var nt = N;
      if (M === 't') {
        /* d'une main à l'autre : le fil part de la paume d'une main et va jusqu'à la paume d'une autre (coordonnées de la paroi) */
        /* sur un téléphone, les deux mains sont plus proches, pour tenir ensemble à l'écran */
        var pa = window.BZ_A || [925, 660], pb = window.BZ_B || (tel ? [1850, 860] : [3170, 612]), A1 = [pa[0] / 3840 * Wi, yM + pa[1] / 1560 * Hi], A2 = [pb[0] / 3840 * Wi, yM + pb[1] / 1560 * Hi], fl = Hi * (window.BZ_F || (tel ? .1 : .2));
        h = tel ? W * .115 : Math.min(V * .1, W * .062); sp = h * .86; P = [];
        if (tel) { oc = Math.max(0, Math.min(Wi - W, (A1[0] + A2[0]) / 2 - W / 2)); amp = Math.min(amp, W * .03); }
        for (i = 0; i <= n; i++) { var u2 = i / n; P.push([A1[0] + (A2[0] - A1[0]) * u2, A1[1] + (A2[1] - A1[1]) * u2 + fl * 4 * u2 * (1 - u2)]); }
        var Lt = longueurs(P); nt = Math.min(N, Math.max(3, Math.floor(Lt[n] / sp) - 1));
      }
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      var cle = [Math.round(Wi), Hm, Math.round(Hi * 10), c.z.toFixed(3)].join('/'), Sm = G && G.cle === cle ? G.S : semis(Wi, Hm, Hi, c.z, tel, M === 't', (window.devicePixelRatio || 1) >= 1.5);
      G = { H: H, yM: yM, Hm: Hm, Hi: Hi, Wi: Wi, nt: nt, h: h, P: P, L: longueurs(P), sp: sp, course: Math.max(amp * 4.4, W * .16), oc: oc, amp: amp, S: Sm, cle: cle, g: cn.getContext('2d') }; der = -1;
    }
    function peindre(p) {
      var S = G.S, D = S.id.data, A = S.A, Bn = S.B, Z = S.Z, Z4 = S.Z4, B1 = S.B1, C1 = S.C1, n = A.length, mw = S.mw, inv = 1 / .17, i, v, a, a1, o, k, zc;
      for (i = 0; i < n; i++) {
        a = 0; v = (p - Bn[i]) * inv; if (v > 0) { a = A[i]; if (v < 1) a *= v * v * (3 - 2 * v); }
        if (B1) { v = (p - B1[i]) * inv; if (v > 0) { a1 = C1[i]; if (v < 1) a1 *= v * v * (3 - 2 * v); if (a1 > a) a = a1; } }
        if (!Z4) { if (a <= 0) D[i * 4 + 3] = 0; else if (a >= .999) D[i * 4 + 3] = 255; else { a = (a - Z[i]) * 5; D[i * 4 + 3] = a <= 0 ? 0 : a >= 1 ? 255 : a * 255; } continue; }
        o = (((i / mw) | 0) * 4 * mw + (i % mw) * 2) * 4 + 3;
        if (a <= 0) D[o] = D[o + 4] = D[o + mw * 8] = D[o + mw * 8 + 4] = 0; else if (a >= .999) D[o] = D[o + 4] = D[o + mw * 8] = D[o + mw * 8 + 4] = 255;
        else { zc = Z[i] * .4; for (k = 0; k < 4; k++) { v = (a - zc - Z4[i * 4 + k] * .6) * 5; D[o + (k & 1) * 4 + (k >> 1) * mw * 8] = v <= 0 ? 0 : v >= 1 ? 255 : v * 255; } }
      }
      S.mg.putImageData(S.id, 0, 0);
      var g = G.g; g.globalCompositeOperation = 'copy'; g.imageSmoothingEnabled = true; g.drawImage(S.mc, 0, 0, cn.width, cn.height);
      g.globalCompositeOperation = 'source-in'; g.drawImage(im, 0, 0, im.naturalWidth, im.naturalHeight * Math.min(1, G.Hm / G.Hi), 0, 0, cn.width, cn.height); g.globalCompositeOperation = 'source-over';
    }
    /* t D'une main à l'autre : les coquillages tiennent d'abord dans la paume d'une main, tout petits ; le fil part vers une autre main, et ils glissent dessus un à un en grandissant, jusqu'à tendre le collier d'une main à l'autre */
    function tendu(t, p, ox, el) {
      var P = G.P, Lg = G.L, n = P.length - 1, Lt = Lg[n], nt = G.nt, bout = Lt * ease((p - .17) / .22), pts = [], tete = 0, om = .2 + .38 * ease((p - .5) / .25), i, k;
      for (i = 0; i < N; i++) {
        if (i >= nt) { c.E[i].style.opacity = 0; continue; }
        var af = Lt / 2 + (i - (nt - 1) / 2) * G.sp, av = ease((p - .2 - (nt - 1 - i) * .011) / .27), arc = Math.min(af * av, Math.max(0, bout - 4)), gr = .36 + .64 * ease(arc / af), hh = G.h * PP[i][1] / 480 * gr;
        var s = surFil(P, Lg, Math.max(.5, arc)) || P[0], lib = cl(arc / (G.h * .5)), th = i / nt * 6.283 + .6, ry = G.h * .27 * (1 - lib);
        var X = s[0] - ox + Math.cos(th) * ry, Y = s[1] + Math.sin(th) * ry;
        var a = pendu(i, X, Y, hh, ((calme ? 0 : Math.sin(t / 1700 + i * .9) * 2) + el * Math.sin(i * 1.7 + 1)) * lib + (th * 57.3 + 90) * (1 - lib));
        pose(c.E[i], a[0], a[1], hh, a[2], 1, i % 2 ? 5 : 4); c.E[i].style.opacity = ease((p - .1 - i / nt * .05) / .05).toFixed(3);
        c.E[i].style.filter = 'drop-shadow(0 ' + (9 * gr).toFixed(1) + 'px ' + (8 * gr).toFixed(1) + 'px rgba(40,14,5,' + om.toFixed(2) + ')) drop-shadow(0 ' + (2 * gr).toFixed(1) + 'px ' + (2 * gr).toFixed(1) + 'px rgba(30,10,4,' + (om + .04).toFixed(2) + '))';
        if (arc > G.h * .4) { pts.push(percee(i, a[0], a[1], hh, a[2])); if (arc > tete) tete = arc; }
      }
      var fin = surFil(P, Lg, Math.max(.5, Math.min(Lt - .5, bout))) || P[0], d0 = 'M' + (P[0][0] - ox).toFixed(1) + ' ' + P[0][1].toFixed(1), d1 = '';
      for (k = 1; k <= 30; k++) { var q = surFil(P, Lg, Math.max(.5, Math.min(Lt - .5, tete + G.h * .3 + (bout - tete - G.h * .3) * k / 30))); if (q && bout > tete + G.h * .3) d1 += 'L' + (q[0] - ox).toFixed(1) + ' ' + q[1].toFixed(1); }
      if (bout >= Lt - 1) d1 += 'L' + (fin[0] - ox).toFixed(1) + ' ' + fin[1].toFixed(1);
      fil(c, d0, pts, d1); c.th.style.opacity = bout > 1 ? 1 : 0;
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, top = c.st.getBoundingClientRect().top / c.z, kk = cl((V - top) / (V + G.H)), cible = calme ? 1 : cl((V * .64 - top) / (V * .5)), el = elan(c, top), pts = [], Lc = G.L[G.L.length - 1] / 2, i, p;
      /* le souffle suit le défilement, mais à son pas : même si l'on arrive vite, les mains viennent une à une */
      if (c.av == null) { c.av = cible >= 1 && top < -G.H * .5 ? 1 : 0; c.avT = t; }
      var dt = Math.max(0, Math.min(.25, (t - c.avT) / 1000)), pas = dt / (M === 't' ? 6.4 : 4.8); c.avT = t; c.av += Math.max(-pas * 3, Math.min(pas, cible - c.av)); p = calme ? 1 : c.av;
      if (window.BZ_P != null) p = window.BZ_P;
      if (pret && (Math.abs(p - der) > .0015 || (p >= 1 && der < 1))) { der = p; peindre(p); }
      /* les légendes ne nomment la paroi que lorsqu'elle est là */
      if (ca) ca.style.opacity = ease((p - .45) / .3).toFixed(3);
      var ox = G.oc + (calme ? 0 : (kk - .5) * 2 * G.amp); mur.style.transform = 'translate3d(' + (-ox).toFixed(1) + 'px,0,0)';
      ti.style.transform = 'translateX(' + (calme ? 0 : (kk - .5) * W * .028).toFixed(1) + 'px)';
      if (M === 't') { tendu(t, p, ox, el); return; }
      var dec = calme ? 0 : (.5 - kk) * G.course + (1 - ease((p - .4) / .52)) * (W + G.h * 2);
      for (i = 0; i < N; i++) {
        var s = surFil(G.P, G.L, Lc - W / 2 - G.h * .9 + i * G.sp + dec); if (!s || s[0] < -G.h || s[0] > W + G.h) { c.E[i].style.opacity = 0; pts.push(null); continue; }
        var hh = G.h * PP[i][1] / 480, a = pendu(i, s[0], s[1], hh, (calme ? 0 : Math.sin(t / 1700 + i * .9) * 2) + el * Math.sin(i * 1.7 + 1)); pose(c.E[i], a[0], a[1], hh, a[2], 1, i % 2 ? 5 : 4); c.E[i].style.opacity = 1; pts.push(percee(i, a[0], a[1], hh, a[2]));
      }
      var ga = surFil(G.P, G.L, Lc - W * .62), dr = surFil(G.P, G.L, Lc + W * .62); fil(c, 'M' + ga[0].toFixed(1) + ' ' + ga[1].toFixed(1), pts, 'L' + dr[0].toFixed(1) + ' ' + dr[1].toFixed(1)); c.th.style.opacity = ease((p - .3) / .1).toFixed(3);
    };
  }

  /* ───────── t : d'une main à l'autre, reprise du 21 décembre après-midi ─────────
     Elle adore la paroi et demande : des bords qui ne coupent plus net sur les côtés et qui se dispersent longuement en haut et en bas, jusqu'aux seuls grains de poudre d'ocre,
     « plus réparti, plus élégant » ; un fil plus élégant et des coquillages qui tombent mieux ; d'autres écritures du titre et de la phrase (?ti=1 à 4).
     La paroi n'est plus coupée par l'écran : la roche tient le milieu, puis s'effrite en plaques, en poussière, et il ne reste que des grains d'ocre, de plus en plus rares (poudre()).
     Le collier tombe « en chute » : les plus grands coquillages au milieu, les plus petits vers les mains ; chacun pend par le bord de sa perforation, là où porte le fil,
     et s'ouvre en éventail avec la courbe. Le fil part léger, presque droit ; les coquillages glissent un à un depuis la première main, le fil se creuse sous leur poids,
     chacun traîne derrière son attache, se balance, puis se pose.
     Écritures : 1 à la main (le titre manuscrit, qui s'écrit), 2 deux voix (un romain discret puis un très grand italique), 3 la réponse en grand (la phrase devient le titre),
     4 l'inscription (capitales espacées, la phrase écrite à la main au pied de la paroi). */
  /* le bord de la perforation où porte le fil quand le coquillage pend (fractions de l'image) ; 0 : perforation non détourée */
  var RB = [[.279,.733],[.207,.672],[.284,.724],0,[.388,.723],0,[.278,.725],[.504,.802],[.33,.718],[.309,.739],[.273,.679],[.413,.678],0,[.365,.765],[.322,.791],0,0,[.305,.746],[.296,.742],0,[.296,.684],[.302,.719],[.378,.707],[.257,.766],[.284,.726],[.447,.694],[.353,.783],[.373,.819],[.394,.707],[.312,.776],[.359,.803],[.313,.723]];
  /* le collier, de gauche à droite */
  var CH = [27, 23, 28, 30, 4, 8, 9, 2, 1, 18, 6, 17, 25, 20, 26, 13, 31];
  function pendre(i, X, Y, h, bal) {
    var p = PP[i], w = h * p[0] / p[1], rb = RB[i] || [p[2], p[3]], vx = (.5 - rb[0]) * w, vy = (.5 - rb[1]) * h, d = Math.sqrt(vx * vx + vy * vy), r = 90 - Math.atan2(vy, vx) * 180 / Math.PI + bal, a = (90 + bal) * Math.PI / 180;
    return [X + d * Math.cos(a), Y + d * Math.sin(a), r];
  }
  function poudre(Wi, Hm, z, tel, fin, D) {
    var mw = Math.round(Wi * z / 1.5), mh = Math.round(Hm * z / 1.5), n = mw * mh, A = new Float32Array(n), Bn = new Float32Array(n), Z = new Float32Array(n), B1 = new Float32Array(n), C1 = new Float32Array(n), Gd = new Uint8Array(n), r = alea(911), k = Wi / mw, x, y, j, i = 0;
    var tc = document.createElement('canvas'); tc.width = mw; tc.height = mh; var tg = tc.getContext('2d'), tid = tg.createImageData(mw, mh), TD = tid.data;
    function gr(g, pas) { return bruitN(g, Math.max(3, Math.round(mw / pas)), Math.max(3, Math.round(mh / pas))); }
    var nG = bruitN(41, tel ? 3 : 7, tel ? 5 : 3), nM = gr(43, 60), n3 = gr(47, 22), n4 = gr(53, 110), n5 = gr(59, 34), n6 = gr(61, 7), nT = gr(67, 26), nV = bruitN(71, Math.max(8, Math.round(mw / 26)), 2), nH = bruitN(73, 2, Math.max(6, Math.round(mh / 26)));
    var rg = 0, tot = SEMIS.length + SEMIS2.length, S = SEMIS.concat(SEMIS2).map(function (s, q) { var T, R = 0; if (q === 0 || q === D.q) { T = q ? .08 : 0; R = Wi * (tel ? .15 : .14); } else T = .42 + .26 * (rg++) / (tot - 3); return [s[0] / 3840 * Wi, s[1] / 3840 * Wi, T, R]; }), vit = 1 / (Wi * (tel ? .5 : .62));
    /* de la profondeur (1 : la roche pleine, 0 : plus rien) à la part de matière : une longue traîne, où la poudre se fait rare, et des amas, comme le pigment se dépose */
    function couv(s, m) { if (s <= 0) return 0; if (s >= 1) return 1; var a = Math.pow(s, D.e) * m, q = (s - D.k) / (1 - D.k); if (a > 1) a = 1; if (q > 0) { q = q * q * (3 - 2 * q); a += (1 - a) * q; } return a > .985 ? .985 : a; }
    for (y = 0; y < mh; y++) for (x = 0; x < mw; x++, i++) {
      var X = (x + .5) * k, Y = (y + .5) * k, u = x / mw, v = y / mh, s;
      var sv = Math.min(Y / D.t, (D.b0 + D.b - Y) / D.b), sh = Math.min((X - D.l) / D.s, (D.r - X) / D.s), cv = sv > 1 ? 1 : sv, ch = sh > 1 ? 1 : sh, ex = Math.min(sv, sh) - 1;
      s = cv <= 0 || ch <= 0 ? Math.min(cv, ch) : 1 - Math.sqrt((1 - cv) * (1 - cv) + (1 - ch) * (1 - ch)); if (ex > 0) s += ex;
      /* le contour n'est pas un cadre : de grandes langues et des golfes le déplacent */
      s += (nG(u, v) - .5) * D.g + (nM(u, v) - .5) * .22 + D.st * ((nV(u, v) - .5) * (1 - (cv < 0 ? 0 : cv)) + (nH(u, v) - .5) * (1 - (ch < 0 ? 0 : ch)));
      var b = 9, tw = .8 + .4 * n4(u, v), sB = 0, bB = 9;
      for (j = 0; j < S.length; j++) {
        var dx = X - S[j][0], dy = Y - S[j][1], ds = Math.sqrt(dx * dx + dy * dy) * tw, d = S[j][2] + ds * vit;
        /* les deux mains du collier gardent leur halo de pigment, même là où la paroi se défait */
        if (S[j][3]) { var qq = ds / (S[j][3] * (.62 + .76 * n5(u, v))); if (qq < 1) { var e1 = 1.45 * (1 - Math.pow(qq, 1.15)); if (e1 > sB) { sB = e1; bB = d; } } continue; }
        if (d < b) b = d;
      }
      if (sB > s) s = sB;
      var m = (1 - .7 * D.m + 1.4 * D.m * n3(u, v)) * (1 - .5 * D.m + D.m * n6(u, v));
      A[i] = couv(s, m); Z[i] = r();
      C1[i] = sB > 0 ? couv(sB, m) : 0; B1[i] = C1[i] ? bB : 9;
      b += .1 * (1 - (s > 1 ? 1 : s < 0 ? 0 : s)); Bn[i] = b > .83 ? .83 : b;
      /* loin de la roche, la matière prend la teinte de l'ocre : il ne reste que des grains de pigment */
      var ta = (.86 - s) / .5, tv = nT(u, v); ta = ta < 0 ? 0 : ta > 1 ? 1 : ta;
      TD[i * 4] = 148 + 46 * tv; TD[i * 4 + 1] = 58 + 38 * tv; TD[i * 4 + 2] = 30 + 20 * tv; TD[i * 4 + 3] = ta * .86 * 255;
    }
    tg.putImageData(tid, 0, 0);
    /* quelques grains plus gros, ronds, qui passent le seuil d'un seul tenant ; on ne les voit que là où la poudre est rare */
    var nd = Math.round(n / 52);
    for (j = 0; j < nd; j++) {
      var cx = r() * mw, cy = r() * mh, rd = .6 + 1.5 * Math.pow(r(), 2.4), zd = r() * .9, x0 = Math.max(0, Math.floor(cx - rd)), x1 = Math.min(mw - 1, Math.ceil(cx + rd)), y0 = Math.max(0, Math.floor(cy - rd)), y1 = Math.min(mh - 1, Math.ceil(cy + rd));
      for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) { var d2 = ((x + .5 - cx) * (x + .5 - cx) + (y + .5 - cy) * (y + .5 - cy)) / (rd * rd); if (d2 < 1) { i = y * mw + x; var zz = zd + .22 * d2; if (zz < Z[i]) { Z[i] = zz; Gd[i] = 1; } } }
    }
    var Z4 = null; if (fin) { Z4 = new Float32Array(n * 4); for (i = 0; i < n * 4; i++) Z4[i] = r(); }
    var mc = document.createElement('canvas'); mc.width = mw * (fin ? 2 : 1); mc.height = mh * (fin ? 2 : 1); var mg = mc.getContext('2d');
    return { A: A, B: Bn, Z: Z, Z4: Z4, Gd: Gd, mw: mw, mh: mh, B1: B1, C1: C1, mc: mc, mg: mg, id: mg.createImageData(mc.width, mc.height), tc: tc };
  }
  function deMain(c) {
    var G = null, cn = q1('.bz-pm', c.w), mur = q1('.bz-mur', c.w), h2 = q1('.bz-tt .bz-t', c.w), qu = q1('.bz-q', c.w), bas = q1('.bz-bas', c.w), ca = q1('.bz-ca', c.w), der = -1, im = new Image(), pret = 0, DUR = 7.2;
    var coupe = '', g1 = null, g2 = null, sur = null, L1 = [], L2 = [], vu1 = -9, vu2 = -9;
    var NS = 'http://www.w3.org/2000/svg', om = document.createElementNS(NS, 'path'), nd = document.createElementNS(NS, 'path'); om.setAttribute('class', 'bz-om'); nd.setAttribute('class', 'bz-nd'); c.th.parentNode.insertBefore(om, c.th); c.th.parentNode.appendChild(nd);
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('400 80px "Libre Caslon Display"'), document.fonts.load('italic 400 80px "EB Garamond"'), document.fonts.load('500 12px Outfit')]).then(function () { c.W = 0; }, function () {});
    im.decoding = 'async'; im.onload = function () { pret = 1; der = -1; };
    im.src = c.base + (document.documentElement.clientWidth * (window.devicePixelRatio || 1) > 1500 ? 'paroi.webp' : 'paroi-m.webp');
    var g0 = document.createElement('canvas').getContext('2d');
    /* les capitales de Caslon : leur hauteur, et où tombe leur ligne de pied dans une ligne haute d'un cadratin */
    function metr() { g0.font = '400 100px "Libre Caslon Display"'; var m = g0.measureText('H'), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent; return { cap: (m.actualBoundingBoxAscent || 70) / 100, bl: a > 0 && d >= 0 ? ((100 - a - d) / 2 + a) / 100 : .83 }; }
    function lettres(g) { return g ? $('i', g).filter(function (x) { return !x.classList.contains('sp'); }) : []; }
    function nat(g) { g.style.fontSize = '100px'; g.style.width = 'max-content'; var w = g.offsetWidth; g.style.width = ''; return w || 100; }
    /* le grand titre, dans la voix des rubriques : des capitales réparties sur toute la colonne. Sa coupe dépend de l'écriture, et du téléphone */
    function tete(tel) {
      var t0 = c.d.t[0] || '', t1 = c.d.t[1] || '', m6 = t1.match(/^(un|une|uno|una|a|an|il|lo|la)\s+(.+)$/i), cp = TI + (tel ? 't' : ''), s = '';
      if (!h2 || cp === coupe) return; coupe = cp;
      /* un titre venu d'une seule pièce (le chinois) : on le coupe après son sujet, sinon avant ses deux derniers mots */
      if (!t1) { var mz = t0.match(/^(\u73e0\u5b9d)(.+)$/) || t0.match(/^(.+?)\s+(\S+\s+\S+)$/); if (mz) { t0 = mz[1]; t1 = mz[2]; } }
      if (TI === '5') s = tel ? '<span class="bz-g bz-l1">' + geant(t0) + '</span><span class="bz-g bz-l2">' + geant(t1) + '</span>' : '<span class="bz-g bz-l1">' + geant(t0 + ' ' + t1) + '</span>';
      if (TI === '6') s = '<span class="bz-sur">' + esc(m6 ? t0 + ' ' + m6[1] : t0) + '</span><span class="bz-g bz-l1">' + geant(m6 ? m6[2] : t1) + '</span>';
      if (TI === '7') s = '<span class="bz-g bz-l1">' + geant(t0) + '</span><span class="bz-g bz-l2">' + geant(t1) + '</span>';
      h2.innerHTML = s; g1 = q1('.bz-l1', h2); g2 = q1('.bz-l2', h2); sur = q1('.bz-sur', h2); L1 = lettres(g1); L2 = lettres(g2); vu1 = vu2 = -9;
    }
    /* pose le titre et la phrase pour une paroi haute de Hi, et rend où tombe la paroi et la hauteur de la scène */
    function dispose(W, V, tel, Hi, cw, M) {
      var Dt = Hi * (tel ? .18 : .3), b0 = Hi * (tel ? .585 : .6), Db = Hi * (tel ? .2 : .32), Hm = Math.round(b0 + Db), y0 = V * .032, x0 = (W - cw) / 2, yM = 0, fz = 0, yb = 0, yb2 = 0, yq = 0, n1 = g1 ? nat(g1) : 100, n2 = g2 ? nat(g2) : 100;
      /* une ligne de deux ou trois signes (le chinois) ne s'écartèle pas d'un bord à l'autre de la colonne : elle se tient au milieu */
      function place(g, f, y) { var peu = g.children.length <= 3; g.style.fontSize = f.toFixed(1) + 'px'; g.style.left = x0.toFixed(1) + 'px'; g.style.width = cw.toFixed(1) + 'px'; g.style.top = (y - M.bl * f).toFixed(1) + 'px'; g.style.justifyContent = peu ? 'center' : ''; g.style.columnGap = peu ? '.4em' : ''; }
      if (TI === '5') {
        /* une seule ligne (deux au téléphone), haut dans la dispersion : les lettres sont presque à nu, quelques grains passent devant */
        if (g2) { fz = Math.min(cw * .93 / Math.max(n1, n2) * 100, V * .12); yb = y0 + M.cap * fz; yb2 = yb + fz * 1.04; place(g1, fz, yb); place(g2, fz, yb2); yM = Math.max(0, yb2 - Dt * .15); }
        else { fz = Math.min(cw * .93 / n1 * 100, V * .2); yb = Math.max(y0 + M.cap * fz, Dt * .38); place(g1, fz, yb); yM = Math.max(0, yb - Dt * .38); }
        yq = yM + b0 + Db * .56;
      } else if (TI === '6') {
        /* le mot, comme celui d'Opinion : plus étroit que la colonne, et la poudre lui monte aux pieds (le point d'interrogation doit rester lisible) */
        var c6 = tel ? cw : cw * .78; fz = Math.min(c6 * .93 / n1 * 100, cw * .2045, V * .225); var hs = sur ? sur.offsetHeight || 11 : 0;
        if (sur) sur.style.top = y0.toFixed(0) + 'px';
        yb = y0 + hs + Math.max(12, fz * .1) + M.cap * fz; place(g1, fz, yb); g1.style.left = ((W - c6) / 2).toFixed(1) + 'px'; g1.style.width = c6.toFixed(1) + 'px'; yM = Math.max(0, yb - Dt * (tel ? .2 : .6)); yq = yM + b0 + Db * .64;
      } else if (TI === '7') {
        /* deux lignes, chacune à la largeur de la colonne dans son espacement naturel : la seconde, plus courte, est donc plus grande (le mot « bijou » porte le titre).
           L'une au-dessus de la paroi, l'autre au-dessous ; la roche et le collier passent entre elles, devant elles */
        var d7 = tel ? .25 : .66, fz2; fz = Math.min(cw * .93 / n1 * 100, V * .2); fz2 = Math.min(cw * .93 / n2 * 100, fz * 1.3, V * .25);
        yb = Math.max(y0 + M.cap * fz, Dt * d7); yM = Math.max(0, yb - Dt * d7); place(g1, fz, yb);
        yb2 = yM + b0 + Db * (tel ? .55 : .28) + M.cap * fz2; place(g2, fz2, yb2); yq = yb2 + Math.max(18, fz2 * .27);
      } else yq = yM + b0 + Db * .5;
      qu.style.maxWidth = (tel ? W * .86 : Math.min(cw, TI === '5' ? 600 : TI === '6' ? 560 : TI === '7' ? cw : 480)).toFixed(0) + 'px';
      bas.style.top = yq.toFixed(0) + 'px';
      return { Dt: Dt, b0: b0, Db: Db, Hm: Hm, yM: Math.round(yM), H: Math.round(Math.max(yM + Hm, yq + bas.offsetHeight + 8)) };
    }
    function chemin(A1, A2, sag) { var P = [], n = 90, i, u; for (i = 0; i <= n; i++) { u = i / n; P.push([A1[0] + (A2[0] - A1[0]) * u, A1[1] + (A2[1] - A1[1]) * u + sag * 4 * u * (1 - u)]); } return P; }
    /* nt coquillages, pris au milieu de la liste : leur taille vraie, un peu amenuisée vers les mains, et leur place le long du fil (ils se touchent à peine) */
    function chute(nt, h) {
      var d0 = (CH.length - nt) >> 1, K = [], len = 0, k;
      for (k = 0; k < nt; k++) { var id = CH[d0 + k], pos = nt > 1 ? 2 * k / (nt - 1) - 1 : 0, hh = h * PP[id][1] / 480 * (1 - .2 * Math.pow(Math.abs(pos), 1.5)); K.push({ i: id, hh: hh, w: hh * PP[id][0] / PP[id][1] }); }
      for (k = 0; k < nt; k++) { K[k].d = len; if (k < nt - 1) len += (K[k].w + K[k + 1].w) * .5 * .9; }
      K.len = len; return K;
    }
    function plan() {
      var W = c.W, V = c.V, tel = W < 700, i, Wi, Hi, P; chargees(c); tete(tel);
      /* la colonne des grands titres de la page : celle des titres de rubrique */
      var ref = q1('.n-rk .mj', host), cw = tel ? W * .88 : ref && ref.offsetWidth > 300 ? Math.min(ref.offsetWidth, W * .9) : Math.min(1166, W * .84), M = metr();
      /* la paroi : plus large que l'écran, pour que les mains restent grandes ; elle rapetisse si la scène dépasse l'écran */
      if (tel) Hi = V * .56 * HB / 1560; else Hi = W * 1.15 * HB / 3840;
      for (i = 0; i < 4; i++) { P = dispose(W, V, tel, Hi, cw, M); if (tel || P.H <= V * .875 || Hi <= V * .5) break; Hi = Math.max(V * .5, Hi * V * .875 / P.H * .997); }
      Wi = Hi * 3840 / HB;
      /* la roche pleine tient entre Dt et b0 ; au-dessus, au-dessous et sur les côtés, elle se disperse longuement */
      var Dt = P.Dt, b0 = P.b0, Db = P.Db, Hm = P.Hm, yM = P.yM, H = P.H, Ds = W * (tel ? .12 : .2);
      var pa = [925, 660], pb = tel ? [1850, 860] : [3170, 612], ax = pa[0] / 3840 * Wi, bx = pb[0] / 3840 * Wi, oc = (ax + bx) / 2 - W / 2;
      oc = Wi >= W ? Math.max(0, Math.min(Wi - W, oc)) : (Wi - W) / 2;
      /* e : la traîne (plus grand, plus rare) ; g : l'ampleur des langues du contour ; m : le contraste des amas ; k : la profondeur où la roche redevient pleine ; st : les traînées qui tombent */
      var D = { t: Dt, b0: b0, b: Db, l: oc - W * .02, r: oc + W * 1.02, s: Ds, q: tel ? 3 : 4, e: 2.6, g: .5, m: .5, k: .6, st: .3 };
      mur.style.top = yM + 'px'; mur.style.width = Wi.toFixed(1) + 'px'; mur.style.height = Hm + 'px';
      var e = Math.min(Math.min(2, window.devicePixelRatio || 1) * c.z, 3840 / Wi); cn.width = Math.round(Wi * e); cn.height = Math.round(Hm * e); cn.style.width = Wi.toFixed(1) + 'px'; cn.style.height = Hm + 'px';
      c.st.style.height = H + 'px'; if (ca) ca.style.width = tel ? '' : cw.toFixed(0) + 'px';
      var h = tel ? W * .105 : Math.min(V * .096, W * .06), A1 = [ax, yM + pa[1] / 3840 * Wi], A2 = [bx, yM + pb[1] / 3840 * Wi], fl = Hi * (tel ? .09 : .19);
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      var Lf = longueurs(chemin(A1, A2, fl)), Lt = Lf[Lf.length - 1], nt = CH.length + 2, K;
      do { nt -= 2; K = chute(nt, h); } while (K.len > Lt * .8 && nt > 5);
      K.forEach(function (s) { s.af = Lt / 2 - K.len / 2 + s.d; });
      for (i = 0; i < N; i++) if (c.E[i]) c.E[i].style.display = 'none'; K.forEach(function (s) { c.E[s.i].style.display = ''; });
      var cle = [Math.round(Wi), Hm, c.z.toFixed(3), Math.round(oc), Math.round(W), Math.round(Dt)].join('/'), Sm = G && G.cle === cle ? G.S : poudre(Wi, Hm, c.z, tel, (window.devicePixelRatio || 1) >= 1.5, D);
      G = { H: H, yM: yM, Hm: Hm, Hi: Hi, Wi: Wi, h: h, K: K, A1: A1, A2: A2, fl: fl, oc: oc, amp: W * (tel ? .02 : .012), pv: TI === '8' ? 0 : Math.min(22, V * .024), S: Sm, cle: cle, D: D, e: e, g: cn.getContext('2d'), dl: .2 / Math.max(1, K.length - 1) }; der = -1;
    }
    function peindre(p) {
      var S = G.S, D = S.id.data, A = S.A, Bn = S.B, Z = S.Z, Z4 = S.Z4, Gd = S.Gd, B1 = S.B1, C1 = S.C1, n = A.length, mw = S.mw, inv = 1 / .17, i, v, a, a1, o, k, zc;
      for (i = 0; i < n; i++) {
        a = 0; v = (p - Bn[i]) * inv; if (v > 0) { a = A[i]; if (v < 1) a *= v * v * (3 - 2 * v); }
        v = (p - B1[i]) * inv; if (v > 0) { a1 = C1[i]; if (v < 1) a1 *= v * v * (3 - 2 * v); if (a1 > a) a = a1; }
        if (!Z4) { if (a <= 0) D[i * 4 + 3] = 0; else if (a >= .999) D[i * 4 + 3] = 255; else { a = (a - Z[i]) * 5; D[i * 4 + 3] = a <= 0 ? 0 : a >= 1 ? 255 : a * 255; } continue; }
        o = (((i / mw) | 0) * 4 * mw + (i % mw) * 2) * 4 + 3;
        if (a <= 0) D[o] = D[o + 4] = D[o + mw * 8] = D[o + mw * 8 + 4] = 0; else if (a >= .999) D[o] = D[o + 4] = D[o + mw * 8] = D[o + mw * 8 + 4] = 255;
        else if (Gd[i]) { v = (a - Z[i]) * 5; D[o] = D[o + 4] = D[o + mw * 8] = D[o + mw * 8 + 4] = v <= 0 ? 0 : v >= 1 ? 255 : v * 255; }
        else { zc = Z[i] * .4; for (k = 0; k < 4; k++) { v = (a - zc - Z4[i * 4 + k] * .6) * 5; D[o + (k & 1) * 4 + (k >> 1) * mw * 8] = v <= 0 ? 0 : v >= 1 ? 255 : v * 255; } }
      }
      S.mg.putImageData(S.id, 0, 0);
      var g = G.g, cw = cn.width, ch = cn.height;
      g.globalCompositeOperation = 'copy'; g.imageSmoothingEnabled = true; g.drawImage(S.mc, 0, 0, cw, ch);
      g.globalCompositeOperation = 'source-in'; g.drawImage(im, 0, 0, im.naturalWidth, im.naturalHeight * Math.min(1, G.Hm / G.Hi), 0, 0, cw, ch);
      g.globalCompositeOperation = 'source-atop'; g.drawImage(S.tc, 0, 0, cw, ch);
      g.globalCompositeOperation = 'source-over';
    }
    function tendu(t, p, ox, el) {
      var K = G.K, nt = K.length, av = [], rr = [], w = 0, k;
      for (k = 0; k < nt; k++) { rr[k] = (p - .23 - (nt - 1 - k) * G.dl) / .26; av[k] = rr[k] <= 0 ? 0 : rr[k] >= 1 ? 1 : 1 - Math.pow(1 - rr[k], 2.6); w += av[k]; }
      w /= nt;
      var jet = ease((p - .15) / .16), P = chemin(G.A1, G.A2, G.fl * (.08 + .92 * ease(w))), Lg = longueurs(P), n = P.length - 1, Lt = Lg[n], bout = Lt * jet, omb = .16 + .4 * ease((p - .5) / .25), h = G.h;
      for (k = 0; k < nt; k++) {
        var S = K[k], i = S.i, arc = Math.min(S.af * av[k], Math.max(0, bout - h * .3)), s = surFil(P, Lg, Math.max(.5, arc)) || P[0], s2 = surFil(P, Lg, Math.min(Lt - .2, Math.max(.5, arc) + 6)) || P[n], pente = Math.atan2(s2[1] - s[1], s2[0] - s[0]) * 57.3;
        /* le balancier : le coquillage traîne derrière son attache tant qu'il glisse, puis oscille en se posant ; au repos, il s'ouvre en éventail avec la courbe du fil */
        var vi = rr[k] > 0 && rr[k] < 1 ? S.af * 2.6 * Math.pow(1 - rr[k], 1.6) / .26 / DUR : 0, tau = rr[k] >= 1 ? (rr[k] - 1) * .26 * DUR : 0;
        var bal = pente * .55 + Math.min(24, vi * .034) - (rr[k] >= 1 ? 7 * Math.exp(-1.7 * tau) * Math.sin(6.2 * tau) : 0) + (c.J[i][0] - .5) * 7 + (calme ? 0 : Math.sin(t / 1900 + i * 1.3) * 1.4) + el * Math.sin(i * 1.7 + 1);
        var a = pendre(i, s[0] - ox, s[1], S.hh, bal);
        pose(c.E[i], a[0], a[1], S.hh, a[2], 1, 4 + (k % 2)); c.E[i].style.opacity = ease(arc / (h * .8)).toFixed(3);
        c.E[i].style.filter = 'drop-shadow(0 ' + (S.hh * .11).toFixed(1) + 'px ' + (S.hh * .1).toFixed(1) + 'px rgba(40,14,5,' + omb.toFixed(2) + ')) drop-shadow(0 ' + (S.hh * .025).toFixed(1) + 'px ' + (S.hh * .025).toFixed(1) + 'px rgba(30,10,4,' + (omb + .04).toFixed(2) + '))';
      }
      /* le fil : la courbe même, de la première paume jusqu'où il est arrivé */
      var x1 = P[0][0] - ox, y1 = P[0][1], x2 = P[n][0] - ox, y2 = P[n][1], d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1), kn = '';
      for (k = 1; k <= n && Lg[k] < bout; k++) d += 'L' + (P[k][0] - ox).toFixed(1) + ' ' + P[k][1].toFixed(1);
      if (jet < 1) { var q = surFil(P, Lg, Math.max(.5, Math.min(Lt - .5, bout))); if (q) d += 'L' + (q[0] - ox).toFixed(1) + ' ' + q[1].toFixed(1); } else d += 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      /* aux deux paumes, un nœud, et le bout du fil qui retombe, court */
      var f1 = ease((p - .11) / .08), f2 = ease((p - .31) / .1), lb = h * .42;
      if (f1 > 0) { kn += 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'l0 .01'; if (lb) d += 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'c' + (-lb * .3 * f1).toFixed(1) + ' ' + (lb * .22 * f1).toFixed(1) + ' ' + (-lb * .1 * f1).toFixed(1) + ' ' + (lb * .66 * f1).toFixed(1) + ' ' + (-lb * .38 * f1).toFixed(1) + ' ' + (lb * .96 * f1).toFixed(1); }
      if (f2 > 0) { kn += 'M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + 'l0 .01'; if (lb) d += 'M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + 'c' + (lb * .28 * f2).toFixed(1) + ' ' + (lb * .2 * f2).toFixed(1) + ' ' + (lb * .08 * f2).toFixed(1) + ' ' + (lb * .62 * f2).toFixed(1) + ' ' + (lb * .34 * f2).toFixed(1) + ' ' + (lb * .9 * f2).toFixed(1); }
      c.th.setAttribute('d', d); om.setAttribute('d', d); nd.setAttribute('d', kn || 'M0 0'); c.th.style.opacity = om.style.opacity = nd.style.opacity = f1.toFixed(3);
    }
    /* comme les titres de rubrique : les lettres montent une à une à l'arrivée (la seconde ligne des « deux lignes », quand la paroi est venue) ; la phrase vient à la fin */
    function monter(Ls, k0) { var n = Ls.length, j, k; for (j = 0; j < n; j++) { k = ease(cl(k0 * 1.7 - j / n * .7)); Ls[j].style.transform = k >= 1 ? '' : 'translateY(' + ((1 - k) * .28).toFixed(3) + 'em)'; Ls[j].style.opacity = k >= 1 ? '' : k.toFixed(3); } }
    function ecrire(p, top, V) {
      var arr = calme ? 1 : cl(Math.max(p / .16, (V * .96 - top) / (V * .42))), a2 = calme ? 1 : cl(TI === '7' ? (p - .58) / .26 : arr * 1.12 - .12);
      if (Math.abs(arr - vu1) > .0005) { vu1 = arr; monter(L1, arr); if (sur) sur.style.opacity = ease(arr * 1.4).toFixed(3); }
      if (L2.length && Math.abs(a2 - vu2) > .0005) { vu2 = a2; monter(L2, a2); }
      bas.style.opacity = calme ? 1 : ease((p - (TI === '7' ? .8 : .66)) / .2).toFixed(3);
    }
    c.f = function (t) {
      if (cadre(c) || !G) plan();
      var W = c.W, V = c.V, top = c.st.getBoundingClientRect().top / c.z, kk = cl((V - top) / (V + G.H)), cible = calme ? 1 : cl((V * .64 - top) / (V * .5)), el = elan(c, top), p;
      /* le souffle suit le défilement, mais à son pas : même si l'on arrive vite, tout vient à son tour */
      if (c.av == null) { c.av = cible >= 1 && top < -G.H * .5 ? 1 : 0; c.avT = t; }
      var dt = Math.max(0, Math.min(.25, (t - c.avT) / 1000)), pas = dt / DUR; c.avT = t; c.av += Math.max(-pas * 3, Math.min(pas, cible - c.av)); p = calme ? 1 : c.av;
      if (window.BZ_P != null) p = window.BZ_P;
      /* la poudre se repeint une image sur deux environ (le collier, lui, bouge à chaque image) : la toile est grande, surtout sur un écran dense */
      if (pret && (Math.abs(p - der) > .004 || (p >= 1 && der < 1) || (p <= 0 && der > 0))) { der = p; peindre(p); }
      if (ca) ca.style.opacity = ease((p - .45) / .3).toFixed(3);
      /* la profondeur : au défilement, la paroi et son collier montent un peu plus vite que la page, les grandes lettres un peu moins vite ; la roche glisse ainsi devant elles */
      var py = calme ? 0 : (kk - .5) * 2, oy = -py * G.pv, ox = G.oc + py * G.amp; mur.style.transform = 'translate3d(' + (-ox).toFixed(1) + 'px,' + oy.toFixed(1) + 'px,0)'; c.pp.style.transform = 'translate3d(0,' + oy.toFixed(1) + 'px,0)';
      if (g1) g1.style.transform = 'translate3d(0,' + (py * G.pv * .6).toFixed(1) + 'px,0)'; if (g2) g2.style.transform = 'translate3d(0,' + (py * G.pv * .6).toFixed(1) + 'px,0)';
      ecrire(p, top, V); tendu(t, p, ox, el);
    };
  }

  function boucle() { raf = requestAnimationFrame(function (now) { raf = 0; if (cur && cur.f && document.contains(cur.w)) { var r = cur.w.getBoundingClientRect(); if (r.bottom > -300 && r.top < innerHeight + 300 || !cur.vu) { cur.vu = 1; cur.f(window.BZ_T != null ? window.BZ_T : now - t0); } } boucle(); }); }
  window.TAOABiz = { pas: function (ms) { if (cur && cur.f) cur.f(ms); } };   /* pour les captures : avancer l'horloge à la main */

  /* la paroi n'a pas de feuille de vélin derrière elle : le bloc qui la porte est marqué pour bizmoune.css */
  function voir() { var p = q1('.nv .phr', host); if (!p) return; if ('rst'.indexOf(BZ) >= 0) p.closest('.nv').classList.add('bz-nv'); if (!q1('.bz', p) && q1('svg', p)) monte(p); }
  new MutationObserver(function () { clearTimeout(tick); tick = setTimeout(voir, 60); }).observe(host, { childList: true, subtree: true });
  voir();
})();
