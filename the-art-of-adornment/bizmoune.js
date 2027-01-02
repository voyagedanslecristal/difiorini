/* The Art of Adornment · la une : « À quoi sert un bijou ? », la paroi des mains et les coquillages de Bizmoune.
   En ligne depuis le 21 décembre 2026 au soir (son oui, donné par carte). Le bloc se tient entre Homo adornatus et la Vitrine (une-blocs.js) ;
   ce script rhabille le bloc .phr que construit la une, et le clic garde l'entrée dans l'essai. Styles : bizmoune.css.

   Ce que l'on voit. Une vraie paroi de mains soufflées à l'ocre (Cueva de las Manos, Patagonie), plus large que l'écran, jamais floutée, jamais dans une boîte :
   la roche tient le milieu, puis s'effrite en plaques, en poussière, jusqu'aux seuls grains d'ocre (poudre()). Elle ne paraît pas en fondu : elle se dépose, main après main.
   Devant elle, les vrais coquillages de Bizmoune (Tritia gibbosula percés et portés, il y a 142 000 ans), détourés un à un dans une/bizmoune/ : une main paraît, puis une seconde,
   un fil fin se tend de l'une à l'autre et les coquillages y glissent un à un, chacun pendu par le bord de sa perforation.
   Derrière elle, le titre dans la voix des rubriques, « les deux lignes » : de grandes capitales tannées réparties sur la colonne des titres, une ligne au-dessus de la paroi,
   l'autre au-dessous ; la roche et le collier passent devant elles, et la phrase vient en chapô sous la seconde. Au défilement, la paroi monte un peu plus vite que la page,
   les lettres un peu moins vite.

   Ce qu'elle a refusé en chemin, à ne pas reproposer : la grotte noire et les très gros plans de coquillages ; les coquillages sur le lin avec un pigment dessiné par le programme
   (halos, nuages, voûtes d'ocre), à toutes les tailles ; le texte en réserve dans l'ocre (« kitsch ») ; toute écriture à la main ; les petites capitales espacées à l'encre,
   le grand italique noir, la phrase en grand titre noir. Ces mises en scène (?bz=…, ?ti=…) ont été retirées du code le 21 décembre 2026 ; l'histoire du dépôt les garde.

   22 décembre 2026 : le bloc est un ajout de la page, il a donc son calque volant (la feuille claire que pose parties.js, comme pour l'atlas).
   En ligne depuis le 22 décembre 2026 à 15 h 40 (son oui par carte : le faisceau large), ses demandes du même jour. La scène tient dans sa feuille ; la paroi n'est éclairée
   que par une flamme, qui longe le collier quand on défile et n'atteint qu'une partie des mains (ce qu'elle n'éclaire pas pâlit en filigrane, rien ne fonce) ; la roche prend
   son relief sous cette lumière rasante, et on le devine dans le papier autour ; le texte est beige.
   ?fl=2 : le faisceau serré, qu'elle n'a pas retenu ; ?fl=0 : la paroi d'avant, éclairée en entier, d'un bord à l'autre de la fenêtre.

   22 décembre 2026 au soir, ses demandes : « les grains d'ocre doivent aller plus loin, comme s'ils étaient étalés un peu partout. Et la flamme doit passer quand la souris passe.
   Le texte doit être beige et passer au noir quand la souris (et la flamme) passent. » Une poudre d'ocre fine est donc étalée sur toute la feuille, plus dense près de la roche,
   clairsemée jusqu'aux bords, et elle garde son ocre hors du faisceau. La souris porte la flamme : dès qu'elle bouge sur la feuille, la flamme vient à elle et la suit, sur la roche
   comme sur le texte ; sans elle (souris ailleurs, écran tactile), la flamme longe le collier au défilement, comme avant. Le texte reste beige et ne passe à l'encre que là où tombe
   la lumière de la flamme que mène la souris. La lueur se peint pour cela sur toute la feuille, d'une seule toile (.bz-lum), et non plus sur la seule bande de la paroi. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  /* HB : hauteur de la bande de paroi dans paroi.webp, large de 3840 */
  var HB = 2000;
  var host = B.host, calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* FL : la flamme (voir « la lueur »), 1 d'office, le faisceau large ; ?fl=2, le faisceau serré ; ?fl=0, sans elle (FL vide).
     souris : un pointeur qui survole ; c'est lui qui mène la flamme, et, sur la grande mise en page, le texte passe à l'encre sous elle (sinon la phrase et les légendes passent à l'encre dès qu'elles sont montées dans l'écran) */
  var FL = (location.search.match(/[?&]fl=([012])/) || [])[1], souris = matchMedia('(hover: hover) and (pointer: fine)').matches;
  FL = FL == null ? '1' : FL === '0' ? '' : FL;
  /* les deux légendes : les coquillages (lieu, âge, crédit) et la paroi (lieu, âge, crédit) */
  var TX = {
    fr: { coq: 'Les coquillages', lieu: 'Grotte de Bizmoune, Essaouira', an: 'il y a 142 000 ans', crc: 'photographies A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', mur: 'La paroi · mains soufflées à l’ocre, Cueva de las Manos, Patagonie, dès 7300 av. J.-C.', crm: 'photographie Pablo A. Gimenez, 2012 (détail retravaillé) · Wikimedia Commons · CC BY-SA 2.0' },
    en: { coq: 'The shells', lieu: 'Bizmoune Cave, Essaouira', an: '142,000 years ago', crc: 'photographs A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', mur: 'The wall · hands stencilled in blown ochre, Cueva de las Manos, Patagonia, from 7300 BC', crm: 'photograph Pablo A. Gimenez, 2012 (detail, reworked) · Wikimedia Commons · CC BY-SA 2.0' },
    it: { coq: 'Le conchiglie', lieu: 'Grotta di Bizmoune, Essaouira', an: '142 000 anni fa', crc: 'fotografie A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', mur: 'La parete · mani soffiate con l’ocra, Cueva de las Manos, Patagonia, dal 7300 a.C.', crm: 'fotografia Pablo A. Gimenez, 2012 (dettaglio rielaborato) · Wikimedia Commons · CC BY-SA 2.0' },
    zh: { coq: '贝壳', lieu: '埃萨维拉，比兹穆恩洞穴', an: '14.2万年前', crc: '摄影 A. Bouzouggar, INSAP · Sehasseh et al., Science Advances, 2021 · CC BY-NC', mur: '岩壁 · 赭石吹绘的手印，巴塔哥尼亚手洞，始于公元前7300年', crm: '摄影 Pablo A. Gimenez，2012（局部，经修改）· Wikimedia Commons · CC BY-SA 2.0' }
  };
  /* La photographie de la paroi (une/bizmoune/paroi.webp, et paroi-m.webp pour les petits écrans) : « Cueva de las Manos (6811931046).jpg », Pablo A. Gimenez, 17 janvier 2012,
     commons.wikimedia.org/wiki/File:Cueva_de_las_Manos_(6811931046).jpg (d'après flickr.com/photos/pag/6811931046), licence CC BY-SA 2.0 (creativecommons.org/licenses/by-sa/2.0) :
     l'auteur et la licence se disent en légende (crm), avec la mention que l'image est un détail retravaillé ; l'image ainsi modifiée reste sous la même licence. */
  /* largeur, hauteur du détourage, puis centre de la perforation (0 à 1) */
  var PP = [[403,545,.332,.677],[400,520,.312,.61],[372,497,.358,.647],[358,478,.5,.5],[349,450,.434,.632],[404,500,.44,.665],[372,488,.364,.638],[398,478,.502,.649],[373,461,.38,.654],[383,495,.372,.66],[403,482,.376,.598],[367,480,.429,.645],[281,402,.5,.5],[341,392,.421,.655],[410,498,.387,.685],[368,500,.5,.5],[440,507,.5,.5],[365,449,.363,.673],[391,495,.368,.656],[311,475,.5,.5],[361,422,.359,.627],[353,428,.385,.627],[359,432,.387,.692],[360,386,.322,.695],[390,448,.348,.659],[372,444,.454,.67],[347,415,.413,.668],[310,366,.412,.721],[328,400,.422,.652],[369,459,.395,.654],[371,421,.401,.713],[338,376,.365,.661]], N = PP.length;
  function L() { var l = B.lang ? B.lang() : 'en'; return TX[l] ? l : 'en'; }
  function q1(q, r) { return (r || document).querySelector(q); }
  function $(q, r) { return [].slice.call((r || document).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = cl(x); return x * x * (3 - 2 * x); }
  function alea(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  var cur = null, raf = 0, tick = null, t0 = performance.now();

  /* la souris (sa demande du 22 décembre au soir : « la flamme doit passer quand la souris passe ») : sa place dans la fenêtre, et si elle a vraiment bougé
     depuis que la page a défilé (on) ; alors la flamme la suit, voir flamme(). Un pointeur immobile sous lequel la page défile ne compte pas : la flamme garde son chemin le long du collier.
     Après un défilement, le navigateur renvoie parfois la même position : ce n'est pas un mouvement. */
  var MS = { x: 0, y: 0, vu: 0, on: 0, sy: 0 };
  if (FL && souris) {
    addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      if (MS.vu && (e.clientX !== MS.x || e.clientY !== MS.y)) { MS.on = 1; MS.sy = window.pageYOffset; }
      MS.x = e.clientX; MS.y = e.clientY; MS.vu = 1;
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function () { MS.on = 0; MS.vu = 0; });
  }

  /* un grand titre comme ceux d'Opinion, des rubriques et de la Vitrine : chaque lettre à part, pour qu'elles se répartissent sur toute la colonne et montent une à une */
  function geant(txt) {
    var l = L(), out = [], T = txt.toLocaleUpperCase(l === 'zh' ? 'zh' : l).replace(/[\s\u00a0\u202f]*([?!:;\uff1f\uff01])/g, '\u0001$1').split(''), k, x;
    /* la ponctuation haute reste attachée à sa lettre (avec son espace fine, en français) : elle ne part pas seule au bout de la colonne */
    for (k = 0; k < T.length; k++) { x = T[k]; if (x === '\u0001' && out.length) { out[out.length - 1] = out[out.length - 1].replace(/<\/i>$/, '<b>' + esc(T[++k] || '') + '</b></i>'); continue; } if (x === '\u0001') continue; out.push(/\s/.test(x) ? '<i class="sp"></i>' : '<i aria-hidden="true">' + esc(x) + '</i>'); }
    return out.join('');
  }
  /* les membres d'une légende ou d'un crédit, entre deux virgules ou deux points médians, chacun dans sa boîte (.bz-m), avec la virgule ou le point qui le suit. À l'ordinateur ces boîtes ne changent rien ;
     sur téléphone, où ces lignes se plient, chaque membre tient d'une pièce : la ligne se coupe entre deux membres, jamais au milieu d'un nom (« Cueva de las / Manos », « Sehasseh / et al. ») */
  function membres(t, deux) {
    var out = '', cur = '', i, ch;
    /* deux : un crédit. Son premier point médian sépare l'auteur de la photographie de la publication et de la licence : sur téléphone, il s'efface (.bz-pc) et la ligne se coupe là (.bz-br) */
    function clos(pm) {
      var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(cur), x = m[2], q; cur = ''; if (!x) { out += esc(m[1] + m[3]); return; }
      if (pm && deux) { deux = 0; q = /^([\s\S]*?)(\s*\u00b7)$/.exec(x); out += esc(m[1]) + '<span class="bz-m">' + esc(q[1]) + '<span class="bz-pc">' + esc(q[2]) + '</span></span><br class="bz-br">' + esc(m[3]); return; }
      out += esc(m[1]) + '<span class="bz-m">' + esc(x) + '</span>' + esc(m[3]);
    }
    for (i = 0; i < t.length; i++) { ch = t.charAt(i); cur += ch; if (ch === '\u00b7') clos(1); else if (ch === '\uff0c' || (ch === ',' && /\s/.test(t.charAt(i + 1)))) clos(0); }
    clos(0); return out;
  }
  function lire(phr) {
    var s = q1('svg.s1', phr) || q1('svg', phr); if (!s) return null;
    var tt = $('text', s).filter(function (t) { return !t.classList.contains('q'); }).map(function (t) { return t.textContent; }).filter(Boolean);
    var q = q1('.q textPath', s), im = q1('image', s);
    return { t: tt.slice(0, 2), q: q ? q.textContent : '', src: im ? (im.getAttribute('href') || im.getAttribute('xlink:href')) : '', b: q1('button', phr) };
  }

  function monte(phr) {
    var d = lire(phr); if (!d || !d.src) return; var l = L(), u = TX[l], mu = u.mur.split(' · ');
    var old = q1('.bz', phr); if (old) old.remove();
    var w = document.createElement('div'); w.className = FL ? 'bz bz-lu' : 'bz'; w.setAttribute('lang', l === 'zh' ? 'zh-Hans' : l);
    /* de l'arrière vers l'avant : les grandes lettres (deMain les écrit), la paroi, le collier et son fil, la phrase ; dessous, les deux légendes, qui nomment les photographes et les licences
       (chacune : son nom, un point, la légende, le crédit ; sur une ligne à l'ordinateur, en cartel sur téléphone, où le point s'efface : bizmoune.css) */
    w.innerHTML = (FL ? '<div class="bz-lum" aria-hidden="true"><canvas class="bz-lm"></canvas></div>' : '') + '<div class="bz-st"><div class="bz-tt"><h2 class="bz-t" aria-label="' + esc(((d.t[0] || '') + ' ' + (d.t[1] || '')).trim()) + '"></h2></div><div class="bz-mur"><canvas class="bz-pm"></canvas></div>'
      + '<div class="bz-pp"><svg class="bz-fl" aria-hidden="true">' + (FL ? '<defs><radialGradient id="bz-gf" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="100"><stop offset="0" stop-color="#4A2F1C"/><stop offset=".4" stop-color="#4A3322"/><stop offset="1" stop-color="#5E4A36"/></radialGradient></defs>' : '') + '<path/></svg></div><div class="bz-bas"><p class="bz-q">' + esc(d.q) + '</p></div></div>'
      + '<div class="bz-ca"><p><b>' + esc(u.coq) + '</b><span class="bz-pt"> · </span><span class="bz-de">' + membres(u.lieu + ', ' + u.an) + '</span><small>' + membres(u.crc, 1) + '</small></p><p><b>' + esc(mu[0]) + '</b><span class="bz-pt"> · </span><span class="bz-de">' + membres(mu.slice(1).join(' · ')) + '</span><small>' + membres(u.crm, 1) + '</small></p></div>';
    if (cur && cur.fin) cur.fin();
    phr.appendChild(w); phr.classList.add('bz-on');
    w.addEventListener('click', function () { if (d.b) d.b.click(); });
    w.setAttribute('role', 'link'); w.tabIndex = 0; w.setAttribute('aria-label', (d.t.join(' ') + ' ' + d.q).trim());
    w.addEventListener('keydown', function (e) { if (e.key === 'Enter' && d.b) d.b.click(); });
    var st = q1('.bz-st', w), pp = q1('.bz-pp', w), base = d.src.replace(/[^\/]*$/, '') + 'bizmoune/';
    /* seuls les coquillages du rang sont chargés (CH) ; les autres détourages restent dans une/bizmoune/ */
    var E = PP.map(function (p, i) { if (CH.indexOf(i) < 0) return null; var im = document.createElement('img'); im.src = base + 'p' + (i < 10 ? '0' : '') + i + '.webp'; im.alt = ''; im.draggable = false; im.decoding = 'async'; pp.appendChild(im); return im; });
    var r = alea(23), J = PP.map(function () { return [r(), r(), r()]; });
    cur = { w: w, st: st, pp: pp, E: E, J: J, d: d, base: base, th: q1('.bz-fl path', w), nv: phr.closest('.nv'), z: 1, W: 0, V: 0 };
    deMain(cur);
    if (!raf) boucle();
  }

  /* la une est agrandie (zoom) : on mesure en unités de la page, et le bloc prend toute la largeur de la fenêtre.
     Avec la flamme, il prend celle de sa feuille de calque, comme parties.js la pose pour les ajouts : la colonne de la page et 48 px de marge de chaque côté (l'atlas, la frise).
     On la calcule, on ne mesure pas la feuille elle-même : pendant qu'elle se dépose, sa place bouge, et la paroi se recalculerait à chaque pas.
     Sur téléphone, la feuille s'arrête à 8 px des bords de l'écran : la paroi, plus large que l'écran, y serait coupée net ; elle garde donc tout l'écran et déborde à peine sa feuille.
     Tant que la feuille se dépose, parties.js agrandit un peu le bloc autour du milieu de son bord haut : on mesure comme s'il était déjà posé. */
  function cadre(c) {
    var p = c.w.parentNode, r = p.getBoundingClientRect(), cw = document.documentElement.clientWidth, x0 = 0, x1 = cw, g = r.left, s = 1, m, q, col;
    if (FL && c.nv) { m = /scale\(([\d.]+)\)/.exec(c.nv.style.transform || ''); s = m && +m[1] || 1; if (s !== 1) { q = c.nv.getBoundingClientRect(); q = q.left + q.width / 2; g = q + (r.left - q) / s; } }
    if (FL && innerWidth > 760 && document.documentElement.classList.contains('gpl') && (col = q1('.pv-ct'))) { col = col.getBoundingClientRect(); x0 = Math.max(0, col.left - 48); x1 = Math.min(cw, col.right + 48); }
    var z = r.width / s / (p.offsetWidth || 1) || 1, W = (x1 - x0) / z, V = (window.TAOA_GLISSE ? TAOA_GLISSE.H() : innerHeight) / z;
    c.w.style.width = W.toFixed(1) + 'px'; c.w.style.marginLeft = ((x0 - g) / z).toFixed(1) + 'px';
    /* la feuille, en hauteur : elle dépasse le bloc en haut et en bas. T : ce qu'il y a de feuille au-dessus du bloc ; Hs : sa hauteur. La lueur de la flamme s'y peint tout entière (tl : sa toile est à retailler,
       et les grains étalés à recalculer). Posée, on la mesure, avec le bloc : ce qui les déplace tous deux (le calque suivant qui monte) ne change pas leur écart.
       Pendant qu'elle se dépose, parties.js la retaille de deux ou trois points à chaque pas : on prend alors d'emblée la taille qu'elle aura une fois posée (36 px de plus que le calque en haut et en bas, comme parties.js la pose),
       pour ne pas retailler la toile en route.
       ig, id : ce dont la feuille est en retrait des bords de la toile, à gauche et à droite, à cet instant. Sur téléphone, elle s'arrête à 8 px des bords de l'écran, et la toile non ;
       et partout, pendant qu'elle se dépose, parties.js ne la replace que de temps en temps, alors que le bloc, lui, est agrandi à chaque image : la toile dépasse alors la feuille
       de quelques points à quelques dizaines. On mesure donc les deux, à chaque image, et le nuanceur ne peint rien hors de la feuille (sur téléphone : pas de grains hors d'elle). */
    if (FL) {
      if (!c.fe || !c.fe.parentNode) c.fe = c.nv && q1(':scope > .gp-fe', c.nv);
      var rb = c.w.getBoundingClientRect(), fe = c.fe && c.fe.offsetHeight ? c.fe : null, rf = fe && fe.getBoundingClientRect(), rn, T, Hs;
      if (fe && s === 1) { T = (rb.top - rf.top) / z; Hs = rf.height / z; }
      else { rn = (c.nv || p).getBoundingClientRect(); T = (rb.top - rn.top) / (z * s) + (fe ? 36 / z : 0); Hs = rn.height / (z * s) + (fe ? 72 / z : 0); }
      c.ig = fe ? Math.max(0, (rf.left - rb.left) / (z * s)) : 0; c.id = fe ? Math.max(0, (rb.right - rf.right) / (z * s)) : 0; if (c.ig < .5) c.ig = 0; if (c.id < .5) c.id = 0;
      if (c.Hs == null || Math.abs(T - c.T) > .75 || Math.abs(Hs - c.Hs) > .75 || Math.abs(W - c.W) > 1) { c.T = T; c.Hs = Hs; c.tl = 1; }
    }
    var ch = Math.abs(W - c.W) > 1 || Math.abs(V - c.V) > 60; c.z = z; c.s = s; if (ch) { c.W = W; c.V = V; } return ch;
  }
  function pose(im, x, y, h, rot, o, zi) { im.style.height = h.toFixed(1) + 'px'; im.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%) rotate(' + rot.toFixed(2) + 'deg)'; im.style.filter = o > .995 ? '' : 'brightness(' + o.toFixed(3) + ')'; if (zi != null) im.style.zIndex = zi; }

  /* ───────── outils : un bruit lisse, la longueur d'une courbe et un point sur elle, l'arrivée des images, l'élan du défilement ───────── */
  function bruitN(graine, nx, ny) { var r = alea(graine), g = [], i; for (i = 0; i < (nx + 2) * (ny + 2); i++) g.push(r()); return function (u, v) { var x = cl(u) * nx * .999, y = cl(v) * ny * .999, a = Math.floor(x), b = Math.floor(y), fx = x - a, fy = y - b, k = b * (nx + 1) + a; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); return (g[k] * (1 - fx) + g[k + 1] * fx) * (1 - fy) + (g[k + nx + 1] * (1 - fx) + g[k + nx + 2] * fx) * fy; }; }
  function longueurs(P) { var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.sqrt(Math.pow(P[i][0] - P[i - 1][0], 2) + Math.pow(P[i][1] - P[i - 1][1], 2))); return L; }
  function surFil(P, L, s) { var a = 0, b = L.length - 1; if (s <= 0 || s >= L[b]) return null; while (b - a > 1) { var m = (a + b) >> 1; if (L[m] <= s) a = m; else b = m; } var f = (s - L[a]) / ((L[b] - L[a]) || 1); return [P[a][0] + (P[b][0] - P[a][0]) * f, P[a][1] + (P[b][1] - P[a][1]) * f]; }
  function chargee(im) { return im.complete && im.naturalWidth > 0; }
  /* tant que les coquillages ne sont pas tous arrivés, on refera le plan à leur arrivée */
  function chargees(c) { var Es = c.E.filter(Boolean), ok = Es.every(chargee); if (!ok && !c.att) { c.att = 1; Es.forEach(function (im) { im.addEventListener('load', function () { if (Es.every(chargee)) c.W = 0; }); }); } return ok; }
  /* l'élan : quand on défile, les coquillages tintent un peu sur leur fil, puis se calment */
  function elan(c, top) { var v = c.eY == null ? 0 : top - c.eY; c.eY = top; if (v > 50) v = 50; if (v < -50) v = -50; c.eV = ((c.eV || 0) - (c.eA || 0) * .07 + v * .016) * .9; c.eA = (c.eA || 0) + c.eV; if (c.eA > 7) c.eA = 7; if (c.eA < -7) c.eA = -7; return calme ? 0 : c.eA; }

  /* ───────── la paroi des mains ─────────
     Une vraie paroi : celle de la Cueva de las Manos, en Patagonie, où l'on a soufflé l'ocre autour des mains posées sur la roche.
     Elle n'est jamais une boîte : la roche tient le milieu, puis se défait en plaques, en poussière, jusqu'aux seuls grains d'ocre, et elle se dépose sur la page main après main.
     Le masque est calculé par points (un point pour un pixel et demi d'écran) : chaque point naît à son heure, à partir de la main la plus proche, puis on tire au sort, contre un grain fixe, s'il porte du pigment.
     SEMIS : le centre des mains dans la photographie (large de 3840), d'où part le dépôt. */
  var SEMIS = [[880,640],[1480,560],[2480,640],[1830,800],[3100,640],[1420,1130],[400,180],[2980,1130],[3340,860],[640,960],[1900,1380],[3500,1100],[2300,400],[960,1300],[2540,1180],[3300,220],[1200,260],[3700,520],[2060,880],[2800,300],[160,700],[3760,1300],[300,1350]];
  /* les mains du bas de la bande (paroi.webp descend jusqu'à 2000) */
  var SEMIS2 = [[2500,1660],[1400,1700],[3500,1640],[1800,1880],[700,1650],[3000,1850]];
  /* le masque de poudre pour une paroi large de Wi et haute de Hm : où il y a de la matière (A), quand elle naît (B), le grain contre lequel on tire (Z), et la teinte d'ocre des grains lointains (tc).
     D : les marges de dispersion (t en haut, b en bas à partir de b0, s sur les côtés entre l et r) et les réglages du contour ; q : le rang de la seconde main du collier */
  function poudre(Wi, Hm, z, tel, fin, D, gl) {
    var mw = Math.round(Wi * z / 1.5), mh = Math.round(Hm * z / 1.5), n = mw * mh, A = new Float32Array(n), Bn = new Float32Array(n), Z = new Float32Array(n), B1 = new Float32Array(n), C1 = new Float32Array(n), Gd = new Uint8Array(n), r = alea(911), k = Wi / mw, x, y, j, i = 0;
    /* la teinte des grains lointains : une image pour la toile 2D ; pour le nuanceur, quatre mesures par point (la nuance de l'ocre ; la profondeur, de -1, loin de la roche, à 1, la roche pleine ; rien ; la part de teinte) */
    var tc = null, tg, tid, TD; if (gl) TD = new Uint8Array(n * 4); else { tc = document.createElement('canvas'); tc.width = mw; tc.height = mh; tg = tc.getContext('2d'); tid = tg.createImageData(mw, mh); TD = tid.data; }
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
      if (gl) { TD[i * 4] = tv * 255; TD[i * 4 + 1] = s <= -1 ? 0 : s >= 1 ? 255 : (s + 1) * 127.5; TD[i * 4 + 3] = ta * .86 * 255; }
      else { TD[i * 4] = 148 + 46 * tv; TD[i * 4 + 1] = 58 + 38 * tv; TD[i * 4 + 2] = 30 + 20 * tv; TD[i * 4 + 3] = ta * .86 * 255; }
    }
    if (tc) tg.putImageData(tid, 0, 0);
    /* quelques grains plus gros, ronds, qui passent le seuil d'un seul tenant ; on ne les voit que là où la poudre est rare */
    var nd = Math.round(n / 52);
    for (j = 0; j < nd; j++) {
      var cx = r() * mw, cy = r() * mh, rd = .6 + 1.5 * Math.pow(r(), 2.4), zd = r() * .9, x0 = Math.max(0, Math.floor(cx - rd)), x1 = Math.min(mw - 1, Math.ceil(cx + rd)), y0 = Math.max(0, Math.floor(cy - rd)), y1 = Math.min(mh - 1, Math.ceil(cy + rd));
      for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) { var d2 = ((x + .5 - cx) * (x + .5 - cx) + (y + .5 - cy) * (y + .5 - cy)) / (rd * rd); if (d2 < 1) { i = y * mw + x; var zz = zd + .22 * d2; if (zz < Z[i]) { Z[i] = zz; Gd[i] = 1; } } }
    }
    var Z4 = null; if (fin) { Z4 = new Float32Array(n * 4); for (i = 0; i < n * 4; i++) Z4[i] = r(); }
    var lw = mw * (fin ? 2 : 1), lh = mh * (fin ? 2 : 1), o = { A: A, B: Bn, Z: Z, Z4: Z4, Gd: Gd, mw: mw, mh: mh, B1: B1, C1: C1, tc: tc, td: TD, lw: lw, lh: lh };
    /* le masque lui-même (D) : une image à quatre canaux pour la toile 2D, où seule l'opacité compte ; un seul canal pour le nuanceur de la lueur */
    if (gl) { o.D = new Uint8Array(lw * lh); o.st = 1; o.of = 0; }
    else { o.mc = document.createElement('canvas'); o.mc.width = lw; o.mc.height = lh; o.mg = o.mc.getContext('2d'); o.id = o.mg.createImageData(lw, lh); o.D = o.id.data; o.st = 4; o.of = 3; }
    return o;
  }

  /* ───────── la lueur ─────────
     Sa demande du 22 décembre 2026 : « quand on défile sur cette image, on doit avoir l'impression d'un faisceau lumineux d'une flamme qui illumine une partie seulement des mains.
     Derrière, il faut sentir comme un relief de paroi de caverne. » Et le bloc est un calque posé, comme l'atlas.
     La paroi est alors peinte par un nuanceur WebGL2, avec les mêmes pièces que la toile 2D (la photographie, le masque de poudre, la teinte des grains lointains) et une lumière :
     dans le faisceau, la matière a ses couleurs, un peu réchauffées, et la lumière rasante accroche le relief de la roche ; hors du faisceau, les mains restent en filigrane dans le calque.
     Rien ne s'assombrit : ce qui n'est pas éclairé pâlit. Autour de la matière, la roche se devine à travers la feuille, ton sur ton, là où passe la lumière.
     Le relief vient de la photographie elle-même (le sombre est creux), à trois échelles : le grain, les éclats, les bosses ; il est calculé une fois, à l'arrivée de l'image.
     Sans WebGL2, ou quand le navigateur l'a coupé, la même flamme est peinte en 2D (lueur2), et on redemande le nuanceur un peu plus tard :
     le 2 janvier 2027, Laura-Rachel a retrouvé la paroi fixe, tout éclairée, sans flamme ni grains (« il y avait une flamme, du mouvement ») ; c'était l'ancien repli, qui durait toute la visite. */
  var VS = '#version 300 es\nin vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  var FN = '#version 300 es\nprecision highp float;uniform sampler2D tP;uniform vec3 uA,uW;in vec2 v;out vec4 o;\n'
    + 'float Y(vec2 u,float l){return dot(textureLod(tP,u,l).rgb,vec3(.3,.59,.11));}\n'
    + 'vec2 G(vec2 u,float s){vec2 e=vec2(s/3840.,s/3840.*uA.x);float l=max(0.,log2(s)+uA.y);return vec2(Y(u+vec2(e.x,0.),l)-Y(u-vec2(e.x,0.),l),Y(u+vec2(0.,e.y),l)-Y(u-vec2(0.,e.y),l))/(2.*s);}\n'
    + 'void main(){vec2 g=G(v,2.5)*uW.x+G(v,8.)*uW.y+G(v,26.)*uW.z;o=vec4(.5+.5*clamp(g*5.,-1.,1.),0.,1.);}';
  var FB = 'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n'
    + 'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}\n';
  /* les grains étalés (sa demande du 22 décembre au soir : « les grains d'ocre doivent aller plus loin, comme s'ils étaient étalés un peu partout ») :
     là où la poudre de la roche s'arrête, des grains d'ocre de trois tailles prennent le relais jusqu'aux bords de la feuille, en traînées et en vides (dr), plus rares à mesure qu'on s'éloigne (fo), absents sous la roche.
     Ils tiennent à la paroi et glissent avec elle. Ils sont calculés une fois, dans une texture (FG) : pour chaque point, sa nuance d'ocre et ce qu'il porte de pigment ; le nuanceur de la lueur n'a plus qu'à les éclairer. */
  var FG = '#version 300 es\nprecision highp float;precision highp int;uniform sampler2D tT;uniform vec4 uB,uO,uG,uE;in vec2 v;out vec4 o;\n' + FB
    /* les tirages se font en entiers : les cases sont trop nombreuses pour le tirage en virgule de h. hs : un tirage pour une case ; H : quatre ; vn : un bruit à la maille de la case */
    + 'float hs(ivec2 q){uint a=uint(q.x)*1597334673u^uint(q.y)*3812015801u;a=(a^(a>>15u))*2246822519u;a^=a>>13u;return float(a)*(1./4294967295.);}\n'
    + 'vec4 H(vec2 p){uvec2 q=uvec2(ivec2(p));uint a=q.x*1597334673u^q.y*3812015801u;a=(a^(a>>15u))*2246822519u;a^=a>>13u;uvec4 r=a*uvec4(1u,2654435761u,3266489917u,668265263u);r^=r>>16u;r*=2246822519u;r^=r>>13u;return vec4(r)*(1./4294967295.);}\n'
    + 'float vn(vec2 p){vec2 i=floor(p),f=p-i;ivec2 q=ivec2(i);return mix(mix(hs(q),hs(q+ivec2(1,0)),f.x),mix(hs(q+ivec2(0,1)),hs(q+ivec2(1,1)),f.x),f.y);}\n'
    /* un grain par case, s'il y en a un (dn : la part des cases qui en portent) : sa place, sa taille (de r0 à r1, en parts de case), sa forme (un ovale tourné au hasard) et sa nuance (k) sont tirées au sort */
    + 'float gr(vec2 p,float s,float dn,float r0,float r1,out float k){vec2 i=floor(p/s),f=p/s-i;vec4 r=H(i+s*91.);vec2 d=f-.5-(r.yz-.5)*(1.-2.*r1);float an=r.w*6.283,cs=cos(an),sn=sin(an),w=uG.w/s;\n'
    + 'd=vec2(cs*d.x-sn*d.y,(sn*d.x+cs*d.y)*(1.+.8*fract(r.z*23.1+r.w)));k=fract(r.w*13.3+r.y*7.7);float rd=mix(r0,r1,fract(r.w*31.7+r.z*3.3));return step(r.x,dn)*(1.-smoothstep(rd-w,rd+w,length(d)));}\n'
    /* p : le point dans la paroi ; sd : sa profondeur, de 1 (la roche pleine) à 0 (son bord) puis au-dessous (de plus en plus loin d'elle, jusqu'aux bords de la feuille) */
    + 'void main(){vec2 p=uB.xy+v*uB.zw,um=p/uO.zw,uc=clamp(um,0.,1.);float sd=texture(tT,uc).g*2.-1.-length((um-uc)*uO.zw)/uE.w,fo=mix(uG.y,1.,exp(-max(.25-sd,0.)*3.2))*(1.-smoothstep(.3,.5,sd));vec2 kk=(p-uE.xy)/uE.zw;float qd=length(kk);\n'
    + 'float dr=smoothstep(.32,.78,n(p/uE.z*1.3+vec2(3.7,9.2))*.5+n(p/uE.z*4.1+vec2(7.1,1.3))*.3+n(p/uE.z*13.+vec2(1.9,4.4))*.2)*(.3+.7*n(kk/max(qd,1e-3)*2.6+vec2(5.,2.)+qd*.35));\n'
    + 'float dn=uG.x*fo*(.1+.9*dr);vec2 pg=p*uG.z;\n'
    /* trois tailles. La poussière : un bruit à la maille du point d'écran, dont on ne garde que les creux (des amas près de la roche, puis des poussières de plus en plus fines) ; des grains ; de rares miettes */
    + 'float s1=max(1.1,2.2*uG.w),du=vn(pg/s1)*.6+vn(pg/(s1*2.1)+17.)*.4,T=.13+.87*pow(.1*dn,.45),a1=(1.-smoothstep(T*.6,T,du))*(.55+.45*vn(pg/(s1*1.6)+31.));\n'
    + 'float k2,k3,a2=gr(pg+7.3,3.4,dn*.2,.14,.3,k2),a3=gr(pg+3.1,9.,dn*.025,.09,.19,k3);\n'
    + 'o=vec4(a3>.3?k3:a2>.3?k2:vn(pg/(s1*2.7)+9.),max(a1,max(a2*(.6+.4*fract(k2*5.3)),a3*(.75+.25*fract(k3*5.3)))),0.,1.);}';
  var FS = '#version 300 es\nprecision highp float;uniform sampler2D tP,tN,tM,tT,tG;uniform vec2 uS,uR;uniform vec3 uF;uniform vec4 uO,uQ,uC,uB,uH;uniform vec3 uI;in vec2 v;out vec4 o;\n' + FB
    /* ps : le point dans la feuille ; p : le même dans la paroi, qui glisse un peu sous la feuille quand on défile ; um : dans le masque de poudre ; u : dans la photographie */
    + 'void main(){vec2 q=vec2(v.x,1.-v.y),ps=q*uS,p=ps-uO.xy,um=p/uO.zw,u=vec2(um.x,p.y/uQ.x);\n'
    + 'float ins=step(0.,um.x)*step(um.x,1.)*step(0.,um.y)*step(um.y,1.);\n'
    /* la matière : la photographie, et la teinte d'ocre des grains lointains (t : la nuance, la profondeur, la part de teinte) */
    + 'vec4 t=texture(tT,clamp(um,0.,1.));vec3 c=mix(texture(tP,u,-.6).rgb,mix(vec3(.58,.227,.118),vec3(.761,.376,.196),t.r),t.a);float M=texture(tM,um).r*ins;\n'
    /* le faisceau : une nappe de lumière au bord irrégulier, qui respire lentement */
    + 'vec2 d=ps-uF.xy;float w=n(p/190.+vec2(uQ.z*.06,-uQ.z*.045))-.5+.5*(n(p/67.-vec2(uQ.z*.1,uQ.z*.035))-.5);\n'
    + 'float e=length(d/uR)*(1.+.2*w),I=uQ.y/(1.+e*e*e);\n'
    /* le relief sous la lumière rasante : r vaut 1 sur une roche plate, plus du côté tourné vers la flamme, moins de l'autre.
       Au-delà de la photographie, la roche continue (la même, en miroir) : où que passe la flamme, on la devine sous la feuille */
    + 'vec2 mm=mod(u,2.),g=(texture(tN,1.-abs(mm-1.)).rg*2.-1.)*sign(1.-mm)*uC.y,l=-d/uF.z;l*=min(1.,2.4/max(length(l),1e-4));\n'
    + 'float r=clamp((1.-dot(g,l))/sqrt(1.+dot(g,g)),0.,2.2);\n'
    + 'float vis=smoothstep(.05,.6,I*(.6+.4*min(r,1.4)));\n'
    + 'vec3 lit=sqrt(c*c*mix(1.,r,.8)*mix(vec3(1.24,.92,.64),vec3(1.16,1.03,.86),smoothstep(.25,.9,I)));\n'
    /* hors du faisceau, la roche pâlit en filigrane ; la poudre d'ocre, elle, garde sa couleur (fa : ce qu'un point a de poudre) */
    + 'float y=dot(c,vec3(.3,.59,.11)),fa=t.a/.86;vec3 gh=mix(mix(mix(vec3(.62,.51,.38),vec3(1.,.97,.9),smoothstep(.08,.85,y)),c,.25),mix(c,vec3(.86,.6,.4),uC.x*.6),fa);\n'
    + 'vec3 col=mix(gh,min(lit+vec3(.1,.06,.02)*min(I*I,1.),1.),vis);float a=M*mix(mix(uC.x,.9,fa),1.,vis);\n'
    /* les grains étalés, sous la matière (tG : leur nuance et leur pigment, calculés une fois) : ils se déposent en s'éloignant des deux mains du collier ; la flamme les avive, mais ils gardent leur ocre sans elle.
       Ils ne sortent pas de la feuille (uI : ce dont elle est en retrait des bords de la toile, à gauche et à droite ; et, hors téléphone, rien n'en sort, uI.z) */
    + 'float de=step(uI.x,ps.x)*step(ps.x,uS.x-uI.y);vec4 U=vec4(0.);if(a<.99&&uB.z>0.){vec2 gq=texture(tG,(p-uB.xy)/uB.zw).rg;float k=gq.r,vg=smoothstep(.04,.55,I);\n'
    + 'float ga=gq.g*(1.-M)*smoothstep(0.,.07,uQ.w-(.1+1.35*min(length(p-uH.xy),length(p-uH.zw))/uO.z+(k-.5)*.12))*mix(.85,1.,vg)*de;\n'
    + 'vec3 gc=k<.6?mix(vec3(.66,.3,.14),vec3(.8,.43,.2),k/.6):mix(vec3(.8,.43,.2),vec3(.84,.57,.29),(k-.6)/.4);\n'
    + 'gc=mix(gc,min(gc*(1.+.25*min(r,1.6)),1.),vg);U=vec4(gc*ga,ga);}\n'
    /* la feuille : la roche devinée au travers, là où passe la lumière, et la lueur chaude de la flamme sur le papier */
    + 'float s=(r-1.)*uC.z*smoothstep(.06,.55,I);\n'
    + 'vec4 B=s<0.?vec4(vec3(.42,.34,.24),1.)*min(-s,.5):vec4(vec3(1.,.98,.93),1.)*min(s*.7,.5);\n'
    + 'float gl=uC.w*min(I*I,1.);vec4 bs=B+vec4(vec3(1.,.78,.48),1.)*gl*(1.-B.a);U+=bs*(1.-U.a);\n'
    + 'o=(vec4(col*a,a)+U*(1.-a))*mix(1.,de,uI.z);}';
  function lueur() {
    /* le nuanceur peint dans une toile à part, hors de la page, et chaque image est copiée dans la toile 2D de la paroi : celle que la page affiche reste la même avec ou sans WebGL2
       (posée telle quelle dans la page, une toile WebGL plus large que l'écran se coupait en défilant sur un écran étroit, dans le navigateur d'essai) */
    /* sans carte graphique (rendu logiciel), le nuanceur ferait saccader toute la page : le navigateur refuse alors le contexte, et la paroi reste peinte en 2D.
       BZ_SW : pour les captures, qui se font sans carte graphique */
    var gc = document.createElement('canvas'), g = gc.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, failIfMajorPerformanceCaveat: !window.BZ_SW }); if (!g) return null;
    function nu(type, src) { var x = g.createShader(type); g.shaderSource(x, src); g.compileShader(x); return g.getShaderParameter(x, g.COMPILE_STATUS) ? x : null; }
    function prog(fs) { var a = nu(g.VERTEX_SHADER, VS), b = nu(g.FRAGMENT_SHADER, fs), x; if (!a || !b) return null; x = g.createProgram(); g.attachShader(x, a); g.attachShader(x, b); g.bindAttribLocation(x, 0, 'a'); g.linkProgram(x); return g.getProgramParameter(x, g.LINK_STATUS) ? x : null; }
    var P = prog(FS), PN = prog(FN), PG = prog(FG), U = {}, UG = {}, ok = { p: 0, m: 0, t: 0, g: 0 }, mk = '', perdu = 0, Bg = [0, 0, 0, 0]; if (!P || !PN || !PG) return null;
    gc.addEventListener('webglcontextlost', function () { perdu = 1; });
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    function tex(i) { var t = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); return t; }
    var tP = tex(0), tN = tex(1), tM = tex(2), tT = tex(3), tG = tex(4);
    'tP tN tM tT tG uS uR uF uO uQ uC uB uH uI'.split(' ').forEach(function (k) { U[k] = g.getUniformLocation(P, k); });
    'tT uB uO uG uE'.split(' ').forEach(function (k) { UG[k] = g.getUniformLocation(PG, k); });
    g.useProgram(PG); g.uniform1i(UG.tT, 3);
    g.useProgram(P); g.uniform1i(U.tP, 0); g.uniform1i(U.tN, 1); g.uniform1i(U.tM, 2); g.uniform1i(U.tT, 3); g.uniform1i(U.tG, 4);
    return {
      perdu: function () { return perdu; },
      /* rendre la carte graphique quand le bloc est remonté (une langue, un retour à la une) : au-delà de seize contextes, le navigateur éteint les plus anciens */
      meurt: function () { var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); },
      /* la photographie, avec ses réductions (pour le relief), puis la pente de la roche dans une texture à mi-taille */
      photo: function (im, rl) {
        var w = im.naturalWidth, h = im.naturalHeight, mx = g.getParameter(g.MAX_TEXTURE_SIZE), src = im;
        if (w > mx) { src = document.createElement('canvas'); src.width = mx; src.height = Math.round(h * mx / w); src.getContext('2d').drawImage(im, 0, 0, src.width, src.height); w = src.width; h = src.height; }
        g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tP); g.pixelStorei(g.UNPACK_ALIGNMENT, 4);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGB8, g.RGB, g.UNSIGNED_BYTE, src); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
        var nw = Math.min(1920, w), nh = Math.round(nw * h / w), fb = g.createFramebuffer();
        g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, tN); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, nw, nh, 0, g.RGBA, g.UNSIGNED_BYTE, null);
        g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tN, 0);
        g.viewport(0, 0, nw, nh); g.useProgram(PN); g.uniform1i(g.getUniformLocation(PN, 'tP'), 0); g.uniform3f(g.getUniformLocation(PN, 'uA'), w / h, Math.log2(w / 3840), 0); g.uniform3f(g.getUniformLocation(PN, 'uW'), rl[0], rl[1], rl[2]);
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.bindFramebuffer(g.FRAMEBUFFER, null); g.deleteFramebuffer(fb); g.useProgram(P); ok.p = 1;
      },
      teinte: function (S) { g.activeTexture(g.TEXTURE3); g.bindTexture(g.TEXTURE_2D, tT); g.pixelStorei(g.UNPACK_ALIGNMENT, 4); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, S.mw, S.mh, 0, g.RGBA, g.UNSIGNED_BYTE, S.td); ok.t = 1; },
      masque: function (S) {
        var k = S.lw + 'x' + S.lh; g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, tM); g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
        if (k !== mk) { g.texImage2D(g.TEXTURE_2D, 0, g.R8, S.lw, S.lh, 0, g.RED, g.UNSIGNED_BYTE, S.D); mk = k; } else g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, S.lw, S.lh, g.RED, g.UNSIGNED_BYTE, S.D); ok.m = 1;
      },
      /* les grains étalés, calculés une fois pour toute la part de paroi que la feuille peut montrer (x0, y0, w, h, dans la paroi), à la finesse e de la toile.
         Sans eux (gd nul), une texture d'un point, vide */
      grains: function (u) {
        var mx = g.getParameter(g.MAX_TEXTURE_SIZE), w = u.gd > 0 ? Math.min(mx, Math.round(u.w * u.e)) : 1, h = u.gd > 0 ? Math.min(mx, Math.round(u.h * u.e)) : 1, fb = g.createFramebuffer();
        g.activeTexture(g.TEXTURE4); g.bindTexture(g.TEXTURE_2D, tG); g.texImage2D(g.TEXTURE_2D, 0, g.RG8, w, h, 0, g.RG, g.UNSIGNED_BYTE, null);
        g.bindFramebuffer(g.FRAMEBUFFER, fb); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, tG, 0);
        g.viewport(0, 0, w, h); g.useProgram(PG); g.uniform4f(UG.uB, u.x0, u.y0, u.w, u.h); g.uniform4f(UG.uO, 0, 0, u.Wi, u.Hm); g.uniform4f(UG.uG, u.gd, u.gf, u.z, .6 * u.z * u.w / w); g.uniform4f(UG.uE, u.cx, u.cy, u.ax, u.ay);
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.bindFramebuffer(g.FRAMEBUFFER, null); g.deleteFramebuffer(fb); g.useProgram(P); Bg = [u.x0, u.y0, u.gd > 0 ? u.w : 0, u.h]; ok.g = 1;
      },
      pret: function () { return ok.p && ok.m && ok.t && ok.g; },
      dessine: function (u, cn, g2) {
        if (gc.width !== cn.width || gc.height !== cn.height) { gc.width = cn.width; gc.height = cn.height; }
        g.viewport(0, 0, gc.width, gc.height);
        g.uniform2f(U.uS, u.W, u.Hs); g.uniform2f(U.uR, u.rx, u.ry); g.uniform3f(U.uF, u.fx, u.fy, u.fz); g.uniform4f(U.uO, u.ox, u.oy, u.Wi, u.Hm); g.uniform4f(U.uQ, u.Hi, u.I, u.t, u.p); g.uniform4f(U.uC, u.gh, u.kr, u.kp, u.gl);
        g.uniform4f(U.uB, Bg[0], Bg[1], Bg[2], Bg[3]); g.uniform4f(U.uH, u.h1[0], u.h1[1], u.h2[0], u.h2[1]); g.uniform3f(U.uI, u.ig, u.id, u.tout);
        g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
        g2.globalCompositeOperation = 'copy'; g2.drawImage(gc, 0, 0); g2.globalCompositeOperation = 'source-over';
      }
    };
  }

  /* ───────── la lueur, sans carte graphique ─────────
     La même flamme, en 2D, quand WebGL2 manque. Trois images toutes prêtes, de la taille de la paroi et de ses grains : base, la roche en filigrane et les grains d'ocre ;
     A et B, la roche éclairée, sa lumière venant de la droite ou de la gauche, et le relief deviné dans le papier. À chaque image, on ne fait que les poser : la base, puis, dans le faisceau,
     A à gauche de la flamme et B à sa droite (la lumière rasante vient donc toujours de la flamme). plat : le nombre de points de la toile, au plus. Mêmes appels que lueur(). */
  function lueur2() {
    function toile(w, h) { var k = document.createElement('canvas'); if (w) { k.width = w; k.height = h; } return k; }
    var im = null, S = null, Q = null, K = null, mk = toile(), mg = mk.getContext('2d'), md = null, base = toile(), A = toile(), B = toile(), ta = toile(), tb = toile(), gn = toile(), pa = null, pb = null, frais = 0, du = 16, fait = -1;
    function cale(k, w, h) { if (k.width !== w || k.height !== h) { k.width = w; k.height = h; } }
    /* les couleurs de la roche, sans son masque : en filigrane (g), éclairée de la droite (a) ou de la gauche (b) ; et le relief du papier (pa, pb). Une fois pour toutes, à la taille du masque (1400 points de large au plus) */
    function cuire(u) {
      var w = Math.min(1400, S.mw * 2), h = Math.round(w * u.Hm / u.Wi), n = w * h, ih = im.naturalHeight * Math.min(1, u.Hm / u.Hi), t = toile(w, h), x = t.getContext('2d', { willReadFrequently: true });
      x.drawImage(im, 0, 0, im.naturalWidth, ih, 0, 0, w, h); var P = x.getImageData(0, 0, w, h).data;
      /* la photographie adoucie, pour les éclats et les bosses de la roche */
      function doux(q) { var p = toile(Math.ceil(w / q), Math.ceil(h / q)), y = toile(w, h), yx; p.getContext('2d').drawImage(t, 0, 0, p.width, p.height); yx = y.getContext('2d', { willReadFrequently: true }); yx.imageSmoothingQuality = 'high'; yx.drawImage(p, 0, 0, w, h); return yx.getImageData(0, 0, w, h).data; }
      var D1 = doux(4), D2 = doux(12), g = x.createImageData(w, h), a = x.createImageData(w, h), b = x.createImageData(w, h), ra = x.createImageData(w, h), rb = x.createImageData(w, h), i, j, o, X, Y;
      function Z(D, q) { return (D[q] * .3 + D[q + 1] * .59 + D[q + 2] * .11) / 255; }
      function pente(j, i, r, D) { var l = j * w, x0 = Math.max(0, i - r), x1 = Math.min(w - 1, i + r); return Z(D, (l + x1) * 4) - Z(D, (l + x0) * 4); }
      function pied(j, i, r, D) { return Z(D, (Math.min(h - 1, j + r) * w + i) * 4) - Z(D, (Math.max(0, j - r) * w + i) * 4); }
      function relief(R, o, r) { var s = (r - 1) * .5; if (s < 0) { R[o] = 107; R[o + 1] = 87; R[o + 2] = 61; R[o + 3] = Math.min(.5, -s) * 255; } else { R[o] = 255; R[o + 1] = 250; R[o + 2] = 237; R[o + 3] = Math.min(.5, s * .7) * 255; } }
      function feu(R, o, c, r) { var m = .2 + .8 * r; R[o] = Math.sqrt(c[0] * c[0] * m * 1.18) * 255 + 12; R[o + 1] = Math.sqrt(c[1] * c[1] * m * 1.01) * 255 + 7; R[o + 2] = Math.sqrt(c[2] * c[2] * m * .8) * 255 + 2; R[o + 3] = 255; }
      var c = [0, 0, 0];
      for (j = 0, i = 0; j < h; j++) { Y = Math.min(S.mh - 1, (j * S.mh / h) | 0) * S.mw; for (X = 0; X < w; X++, i++) {
        o = i * 4; var q = (Y + Math.min(S.mw - 1, (X * S.mw / w) | 0)) * 4, tv = S.td[q] / 255, tA = S.td[q + 3] / 255, fa = Math.min(1, tA / .86);
        c[0] = P[o] / 255 * (1 - tA) + (.58 + .181 * tv) * tA; c[1] = P[o + 1] / 255 * (1 - tA) + (.227 + .149 * tv) * tA; c[2] = P[o + 2] / 255 * (1 - tA) + (.118 + .078 * tv) * tA;
        var gx = pente(j, X, 1, P) + pente(j, X, 3, D1) * .8 + pente(j, X, 9, D2) * .6, gy = pied(j, X, 1, P) + pied(j, X, 3, D1) * .8 + pied(j, X, 9, D2) * .6, nn = Math.sqrt(1 + gx * gx + gy * gy);
        var r1 = Math.max(0, Math.min(2.2, (1 - gx * 1.5 + gy * .3) / nn)), r2 = Math.max(0, Math.min(2.2, (1 + gx * 1.5 + gy * .3) / nn));
        feu(a.data, o, c, r1); feu(b.data, o, c, r2); relief(ra.data, o, r1); relief(rb.data, o, r2);
        var y = c[0] * .3 + c[1] * .59 + c[2] * .11, e = ease((y - .08) / .77), v; v = [.62 + .38 * e, .51 + .46 * e, .38 + .52 * e];
        for (q = 0; q < 3; q++) g.data[o + q] = 255 * ((v[q] * .75 + c[q] * .25) * (1 - fa) + (c[q] * .82 + [.86, .6, .4][q] * .18) * fa);
        g.data[o + 3] = 255 * (.3 + .6 * fa);
      } }
      function fixe(d) { var k = toile(w, h); k.getContext('2d').putImageData(d, 0, 0); return k; }
      K = { g: fixe(g), a: fixe(a), b: fixe(b) }; pa = fixe(ra); pb = fixe(rb);
    }
    /* les grains étalés jusqu'aux bords de la feuille : semés au hasard, plus serrés près de la roche, en traînées et en vides */
    function semer(w, h) {
      cale(gn, w, h); var x = gn.getContext('2d'), r = alea(4177), k = w / Q.w, nu = bruitN(83, 9, 6), nv = bruitN(89, 34, 22), N = Math.round(Q.w * Q.h * Q.z * Q.z / 21 * Q.gd), i, X, Y, px, py, sd, fo, dn, s, v, an; x.clearRect(0, 0, w, h);
      for (i = 0; i < N; i++) {
        X = r(); Y = r(); v = r(); s = r(); an = r(); px = Q.x0 + X * Q.w; py = Q.y0 + Y * Q.h; var ux = cl(px / Q.Wi), uy = cl(py / Q.Hm), hx = px - ux * Q.Wi, hy = py - uy * Q.Hm;
        sd = S.td[(Math.min(S.mh - 1, (uy * S.mh) | 0) * S.mw + Math.min(S.mw - 1, (ux * S.mw) | 0)) * 4 + 1] / 127.5 - 1 - Math.sqrt(hx * hx + hy * hy) / Q.ax;
        fo = (.15 + .85 * Math.exp(-Math.max(.25 - sd, 0) * 3.2)) * (1 - ease((sd - .3) / .2)); dn = fo * (.12 + .88 * ease((nu(X, Y) * .6 + nv(X, Y) * .4 - .34) / .36)); if (r() > dn) continue;
        s = (s < .82 ? .45 + .55 * s : s < .975 ? 1.05 + .5 * v : 1.6 + .9 * v) * k / Q.z; x.fillStyle = 'rgba(' + Math.round(168 + 46 * v) + ',' + Math.round(76 + 62 * v) + ',' + Math.round(36 + 34 * v) + ',' + (.6 + .4 * an).toFixed(2) + ')';
        x.beginPath(); x.ellipse(X * w, Y * h, s, s * (.55 + .45 * v), an * 6.28, 0, 6.29); x.fill();
      }
    }
    /* les trois images, refaites quand la poudre change (pendant que la paroi se dépose) ou que la scène change de taille */
    function composer(u, e) {
      var w = Math.round(Q.w * e), h = Math.round(Q.h * e), k = w / Q.w, X = -Q.x0 * k, Y = -Q.y0 * k, Wi = Q.Wi * k, Hm = Q.Hm * k, ve = ease((u.p - .1) / .6), x;
      if (!K) cuire(u); if (gn.width !== w || gn.height !== h || frais > 1) semer(w, h);
      function pose(cible, teinte, pap) {
        cale(cible, w, h); x = cible.getContext('2d'); x.globalCompositeOperation = 'copy'; x.imageSmoothingQuality = 'high'; x.drawImage(mk, X, Y, Wi, Hm);
        x.globalCompositeOperation = 'source-atop'; x.drawImage(teinte, X, Y, Wi, Hm);
        x.globalCompositeOperation = 'destination-over'; x.globalAlpha = ve; x.drawImage(gn, 0, 0); x.globalAlpha = 1;
        /* au-delà de la photographie, la roche continue, en miroir */
        if (pap) for (var i = -1; i < 2; i++) for (var j = -1; j < 2; j++) { x.setTransform(i ? -1 : 1, 0, 0, j ? -1 : 1, X + (i < 0 ? 0 : i ? 2 * Wi : 0), Y + (j < 0 ? 0 : j ? 2 * Hm : 0)); x.drawImage(pap, 0, 0, Wi, Hm); }
        x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over';
      }
      pose(A, K.a, pa); pose(B, K.b, pb);
      /* la base : le filigrane porte sa propre transparence, il faut donc rogner l'image par le masque, et non la poser dessus */
      cale(base, w, h); x = base.getContext('2d'); x.globalCompositeOperation = 'copy'; x.drawImage(mk, X, Y, Wi, Hm); x.globalCompositeOperation = 'source-in'; x.drawImage(K.g, X, Y, Wi, Hm);
      x.globalCompositeOperation = 'destination-over'; x.globalAlpha = ve; x.drawImage(gn, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; frais = 0; fait = e;
    }
    /* la lumière s'éteint vers le bord comme dans le nuanceur : I = 1 / (1 + e³) */
    function nappe(x, cx, cy, rx, ry, f) { var d = x.createRadialGradient(0, 0, 0, 0, 0, 1), i, e; for (i = 0; i <= 14; i++) { e = i / 14 * 2.7; d.addColorStop(i / 14, f(1 / (1 + e * e * e))); } x.setTransform(rx * 2.7, 0, 0, ry * 2.7, cx, cy); x.fillStyle = d; }
    function couvre(x) { x.fillRect(-9, -9, 18, 18); x.setTransform(1, 0, 0, 1, 0, 0); }
    return {
      plat: 1.6e6,
      perdu: function () { return 0; }, meurt: function () { [base, A, B, ta, tb, gn, mk].forEach(function (k) { k.width = k.height = 0; }); K = null; },
      /* sans carte graphique, chaque image coûte : on laisse à la page deux fois le temps qu'elle a pris */
      repos: function () { return Math.min(120, du * 2); },
      photo: function (i) { im = i; K = null; frais = 2; },
      teinte: function (s) { S = s; K = null; frais = 2; },
      masque: function (s) {
        var n = s.D.length, i, d; if (!md || md.width !== s.lw || md.height !== s.lh) { cale(mk, s.lw, s.lh); md = mg.createImageData(s.lw, s.lh); } d = md.data;
        for (i = 0; i < n; i++) d[i * 4 + 3] = s.D[i]; mg.putImageData(md, 0, 0); frais = frais || 1;
      },
      grains: function (u) { Q = u; frais = 2; },
      pret: function () { return im && S && Q && md; },
      dessine: function (u, cn, g) {
        var t0 = performance.now(), e = cn.width / u.W, w = cn.width, h = cn.height, x, y, fx = u.fx * e, fy = u.fy * e, rx = u.rx * e, ry = u.ry * e, X = Math.round((u.ox + Q.x0) * e), Y = Math.round((u.oy + Q.y0) * e), a = Math.min(1, u.I), k;
        if (frais || fait !== e) composer(u, e);
        g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.save(); if (u.tout) { g.beginPath(); g.rect(u.ig * e, 0, w - (u.ig + u.id) * e, h); g.clip(); }
        g.drawImage(base, X, Y);
        /* le faisceau : B, à droite de la flamme, fondue dans A, à sa gauche ; puis rognées ensemble par la nappe de lumière, au bord irrégulier et qui respire */
        cale(ta, w, h); cale(tb, w, h); x = ta.getContext('2d'); y = tb.getContext('2d');
        y.globalCompositeOperation = 'copy'; y.drawImage(B, X, Y); y.globalCompositeOperation = 'destination-in'; k = y.createLinearGradient(fx - rx * .5, 0, fx + rx * .5, 0); k.addColorStop(0, 'rgba(0,0,0,0)'); k.addColorStop(1, '#000'); y.fillStyle = k; y.fillRect(0, 0, w, h);
        x.globalCompositeOperation = 'copy'; x.drawImage(A, X, Y); x.globalCompositeOperation = 'source-over'; x.drawImage(tb, 0, 0);
        x.globalCompositeOperation = 'destination-in'; nappe(x, fx, fy, rx, ry, function (I) { return 'rgba(0,0,0,' + ease((I * a - .05) / .55).toFixed(3) + ')'; }); couvre(x);
        x.globalCompositeOperation = 'destination-out'; for (k = 0; k < 5; k++) { var an = k * 1.2566 + u.t * (k % 2 ? .05 : -.07) + Math.sin(u.t * .31 + k * 2) * .25; nappe(x, fx + Math.cos(an) * rx * 1.5, fy + Math.sin(an) * ry * 1.5, rx * .3, ry * .36, function (I) { return 'rgba(0,0,0,' + (I * .42 * (I < .06 ? I / .06 : 1)).toFixed(3) + ')'; }); couvre(x); }
        x.globalCompositeOperation = 'source-over';
        /* la lueur chaude de la flamme sur le papier, sous la roche éclairée */
        nappe(g, fx, fy, rx, ry, function (I) { var i = I * a; return 'rgba(255,199,122,' + (u.gl * Math.max(0, i * i - .003)).toFixed(3) + ')'; }); couvre(g);
        g.drawImage(ta, 0, 0); g.restore(); du = du * .7 + Math.min(200, performance.now() - t0) * .3;
      }
    };
  }

  /* ───────── le collier ─────────
     Il tombe « en chute » : les plus grands coquillages au milieu, les plus petits vers les mains ; chacun pend par le bord de sa perforation, là où porte le fil,
     et s'ouvre en éventail avec la courbe. Le fil part léger, presque droit ; les coquillages glissent un à un depuis la première main, le fil se creuse sous leur poids,
     chacun traîne derrière son attache, se balance, puis se pose. */
  /* le bord de la perforation où porte le fil quand le coquillage pend (fractions de l'image) ; 0 : perforation non détourée */
  var RB = [[.279,.733],[.207,.672],[.284,.724],0,[.388,.723],0,[.278,.725],[.504,.802],[.33,.718],[.309,.739],[.273,.679],[.413,.678],0,[.365,.765],[.322,.791],0,0,[.305,.746],[.296,.742],0,[.296,.684],[.302,.719],[.378,.707],[.257,.766],[.284,.726],[.447,.694],[.353,.783],[.373,.819],[.394,.707],[.312,.776],[.359,.803],[.313,.723]];
  /* le collier, de gauche à droite */
  var CH = [27, 23, 28, 30, 4, 8, 9, 2, 1, 18, 6, 17, 25, 20, 26, 13, 31];
  function pendre(i, X, Y, h, bal) {
    var p = PP[i], w = h * p[0] / p[1], rb = RB[i] || [p[2], p[3]], vx = (.5 - rb[0]) * w, vy = (.5 - rb[1]) * h, d = Math.sqrt(vx * vx + vy * vy), r = 90 - Math.atan2(vy, vx) * 180 / Math.PI + bal, a = (90 + bal) * Math.PI / 180;
    return [X + d * Math.cos(a), Y + d * Math.sin(a), r];
  }

  /* ───────── la scène : d'une main à l'autre ─────────
     Tout suit une seule avancée p, de 0 à 1 en DUR secondes, que le défilement déclenche : la première ligne du titre monte à l'arrivée ; une main paraît dans sa poudre, puis une seconde (.08) ;
     le fil part de la première paume et rejoint l'autre (.15 à .31), un nœud à chaque bout ; les coquillages glissent un à un (.23 à .69) ; la foule des mains se dépose (.42 à .85), les légendes viennent (.45 à .75) ;
     la seconde ligne monte (.58 à .84), puis la phrase (.8 à 1). Avec les mouvements réduits, tout est posé d'emblée. */
  function deMain(c) {
    var G = null, cn = q1('.bz-pm', c.w), mur = q1('.bz-mur', c.w), h2 = q1('.bz-t', c.w), qu = q1('.bz-q', c.w), bas = q1('.bz-bas', c.w), ca = q1('.bz-ca', c.w), der = -1, mi = null, im = new Image(), pret = 0, DUR = 7.2;
    var g1 = null, g2 = null, L1 = [], L2 = [], vu1 = -9, vu2 = -9;
    /* la toile de la lueur, sur toute la feuille */
    var lum = q1('.bz-lum', c.w), lm = q1('.bz-lm', c.w), lg = lm && lm.getContext('2d');
    /* la lueur : le nuanceur, s'il y a WebGL2 ; sinon la paroi est peinte en 2D, tout entière éclairée. lv : la dernière image peinte.
       RG, ses réglages : rl, le poids des trois échelles du relief ; gh, ce qu'il reste des mains hors du faisceau ; kr, le relief sur la roche ; kp, le relief deviné dans le papier ;
       gl, la lueur chaude sur le papier ; R, le rayon du faisceau en part de la largeur (?fl=2 : serré, deux ou trois mains à la fois) ; ry, son aplatissement ; fz, la hauteur de la flamme devant la paroi ;
       gd, ce qu'il y a de grains d'ocre étalés sur la feuille ; gf, ce qu'il en reste au plus loin de la roche */
    var RG = { rl: [1, 1.6, 2.4], gh: .3, kr: 1, kp: .5, gl: .16, R: FL === '2' ? .135 : .19, ry: .82, fz: .5, gd: 1, gf: .08 }, LU = FL ? lueur() || lueur2() : null, gf = q1('#bz-gf', c.w), sale = 1, lv = null, gs = 1;
    /* quand le navigateur coupe le nuanceur (carte graphique réinitialisée, sortie de veille, trop de contextes dans la page), la dernière image reste posée, et on le remplace aussitôt ;
       s'il est refusé, la flamme en 2D prend le relais, et on le redemande de plus en plus tard, six fois au plus */
    var rt = 0, rn = 0;
    function change(n) { LU = n; c.tl = 1; gs = 1; sale = 1; lv = null; der = -1; mi = null; if (pret) LU.photo(im, RG.rl); if (G) LU.teinte(G.S); }
    function veille(t) {
      var n;
      if (LU.perdu()) { if (rn < 6 && (n = lueur())) { rn++; change(n); } else change(lueur2()); rt = t + 3000; return; }
      if (!LU.plat || rn >= 6) return; if (!rt) rt = t + 3000;
      if (t > rt) { rn++; rt = t + 3000 * Math.pow(2, rn); if ((n = lueur())) { LU.meurt(); change(n); } }
    }
    c.fin = function () { if (LU) LU.meurt(); };
    /* le texte à la lueur (sa demande du 22 décembre au soir : « le texte doit être beige et passer au noir quand la souris (et la flamme) passent ») :
       avec une souris, chaque lettre du titre, la phrase et les légendes portent une nappe d'encre que le script tient sous la flamme (bizmoune.css, .bz-lf) ; quand la souris mène la flamme,
       le texte est donc noir là où tombe sa lumière, beige ailleurs. Tant que la flamme suit son chemin le long du collier, sans la souris, tout le texte reste beige.
       Depuis le 31 décembre (« ce texte doit devenir noir quand on passe dessus », puis « ou rendre rouge ocre », choisi), l'encre part de la flamme et gagne tout le texte, et elle a le rouge ocre de la paroi, même quand les autres encarts sont à l'encre bleue.
       LT : ces textes et leur place dans la scène ; lt : la dernière nappe posée.
       Sans souris, rien de cela : le titre reste beige, la phrase et les légendes passent à l'encre dès qu'elles sont montées dans l'écran (.mid).
       Il en va de même sur la mise en page étroite, celle du téléphone (.bz-te), même avec une souris (une fenêtre d'ordinateur resserrée) : le texte y est petit devant le faisceau, la flamme
       n'en noircissait que des moitiés de phrase (sa capture du 23 décembre : « sur mobile cela apparaît bizarrement »), et ce qu'on voit dans une fenêtre étroite doit être ce que montre un téléphone. */
    var LT = FL && souris && window.CSS && CSS.supports && (CSS.supports('background-clip', 'text') || CSS.supports('-webkit-background-clip', 'text')) && !matchMedia('(forced-colors: active)').matches ? [] : null, lt = null, np = '', nf = -1, so = null, ko = 1;
    var NS = 'http://www.w3.org/2000/svg', om = document.createElementNS(NS, 'path'), fs = q1('.bz-fl', c.w); om.setAttribute('class', 'bz-om'); c.th.parentNode.insertBefore(om, c.th);
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('400 80px "Libre Caslon Display"'), document.fonts.load('italic 400 80px "EB Garamond"'), document.fonts.load('500 12px Outfit')]).then(function () { c.W = 0; }, function () {});
    im.decoding = 'async'; im.onload = function () { pret = 1; der = -1; if (LU) { LU.photo(im, RG.rl); sale = 1; } };
    var paroi = function () { im.src = c.base + (document.documentElement.clientWidth * (window.devicePixelRatio || 1) > 1500 ? 'paroi.webp' : 'paroi-m.webp'); }; if (window.TAOA_PRES) TAOA_PRES(c.w, 1500, paroi); else paroi();
    var g0 = document.createElement('canvas').getContext('2d');
    /* les capitales de Caslon : leur hauteur, et où tombe leur ligne de pied dans une ligne haute d'un cadratin */
    function metr() { g0.font = '400 100px "Libre Caslon Display"'; var m = g0.measureText('H'), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent; return { cap: (m.actualBoundingBoxAscent || 70) / 100, bl: a > 0 && d >= 0 ? ((100 - a - d) / 2 + a) / 100 : .83 }; }
    function lettres(g) { return g ? $('i', g).filter(function (x) { return !x.classList.contains('sp'); }) : []; }
    function nat(g) { g.style.fontSize = '100px'; g.style.width = 'max-content'; var w = g.offsetWidth; g.style.width = ''; return w || 100; }
    /* le grand titre, dans la voix des rubriques : deux lignes de capitales, chacune répartie sur toute la colonne */
    function tete() {
      var t0 = c.d.t[0] || '', t1 = c.d.t[1] || ''; if (g1) return;
      /* un titre venu d'une seule pièce (le chinois) : on le coupe après son sujet, sinon avant ses deux derniers mots */
      if (!t1) { var mz = t0.match(/^(\u73e0\u5b9d)(.+)$/) || t0.match(/^(.+?)\s+(\S+\s+\S+)$/); if (mz) { t0 = mz[1]; t1 = mz[2]; } }
      h2.innerHTML = '<span class="bz-g bz-l1">' + geant(t0) + '</span><span class="bz-g bz-l2">' + geant(t1) + '</span>';
      g1 = q1('.bz-l1', h2); g2 = q1('.bz-l2', h2); L1 = lettres(g1); L2 = lettres(g2);
    }
    /* pose le titre et la phrase pour une paroi haute de Hi, et rend où tombe la paroi et la hauteur de la scène */
    function dispose(W, V, tel, Hi, cw, M) {
      var Dt = Hi * (tel ? .18 : .3), b0 = Hi * (tel ? .585 : .6), Db = Hi * (tel ? .2 : .32), Hm = Math.round(b0 + Db), y0 = V * .032, x0 = (W - cw) / 2, n1 = nat(g1), n2 = nat(g2);
      /* une ligne de deux ou trois signes (le chinois) ne s'écartèle pas d'un bord à l'autre de la colonne : elle se tient au milieu */
      function place(g, f, y) { var peu = g.children.length <= 3; g.style.fontSize = f.toFixed(1) + 'px'; g.style.left = x0.toFixed(1) + 'px'; g.style.width = cw.toFixed(1) + 'px'; g.style.top = (y - M.bl * f).toFixed(1) + 'px'; g.style.justifyContent = peu ? 'center' : ''; g.style.columnGap = peu ? '.4em' : ''; }
      /* chaque ligne tient la largeur de la colonne dans son espacement naturel : la seconde, plus courte, est donc plus grande (le mot « bijou » porte le titre).
         L'une au-dessus de la paroi, l'autre au-dessous ; la roche et le collier passent entre elles, devant elles */
      var haut = tel ? .25 : .66, fz = Math.min(cw * .93 / n1 * 100, V * .2), fz2 = Math.min(cw * .93 / n2 * 100, fz * 1.3, V * .25);
      var yb = Math.max(y0 + M.cap * fz, Dt * haut), yM = Math.max(0, yb - Dt * haut), yb2 = yM + b0 + Db * (tel ? .55 : .28) + M.cap * fz2, yq = yb2 + Math.max(18, fz2 * .27);
      place(g1, fz, yb); place(g2, fz2, yb2);
      qu.style.maxWidth = (tel ? W * .86 : cw).toFixed(0) + 'px';
      bas.style.top = yq.toFixed(0) + 'px';
      return { Dt: Dt, b0: b0, Db: Db, Hm: Hm, yM: Math.round(yM), yq: yq, H: Math.round(Math.max(yM + Hm, yq + bas.offsetHeight + 8)) };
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
      var W = c.W, V = c.V, tel = W < 700, i, Wi, Hi, P; chargees(c); tete();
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
      var D = { t: Dt, b0: b0, b: Db, l: oc + W * (FL ? .025 : -.02), r: oc + W * (FL ? .975 : 1.02), s: Ds, q: tel ? 3 : 4, e: 2.6, g: .5, m: .5, k: .6, st: .3 };
      /* avec la lueur, la paroi se peint dans la toile de la feuille (toile()) ; sinon dans la sienne, qui glisse avec elle */
      var e = Math.min(Math.min(2, window.devicePixelRatio || 1) * c.z, 3840 / Wi);
      if (LU) { mur.style.display = 'none'; cn.width = cn.height = 1; }
      else { mur.style.display = ''; mur.style.top = yM + 'px'; mur.style.width = Wi.toFixed(1) + 'px'; mur.style.height = Hm + 'px'; cn.width = Math.round(Wi * e); cn.height = Math.round(Hm * e); cn.style.width = Wi.toFixed(1) + 'px'; cn.style.height = Hm + 'px'; }
      c.st.style.height = H + 'px'; if (ca) ca.style.width = tel ? '' : cw.toFixed(0) + 'px';
      /* la mise en page étroite (.bz-te) : le texte ne suit pas la flamme, il se lit dès qu'il est à l'écran, comme sur téléphone */
      var lf = !!LT && !tel; c.w.classList.toggle('bz-te', tel); c.w.classList.toggle('bz-lf', lf); if (lf) c.w.classList.remove('mid');
      var h = tel ? W * .105 : Math.min(V * .096, W * .06), A1 = [ax, yM + pa[1] / 3840 * Wi], A2 = [bx, yM + pb[1] / 3840 * Wi], fl = Hi * (tel ? .09 : .19);
      q1('.bz-fl', c.w).setAttribute('viewBox', '0 0 ' + W.toFixed(0) + ' ' + H);
      var Lf = longueurs(chemin(A1, A2, fl)), Lt = Lf[Lf.length - 1], nt = CH.length + 2, K;
      do { nt -= 2; K = chute(nt, h); } while (K.len > Lt * .8 && nt > 5);
      K.forEach(function (s) { s.af = Lt / 2 - K.len / 2 + s.d; });
      var bo = Math.max(h * .5, (Lt - K.len) / 2 * .8);
      for (i = 0; i < N; i++) if (c.E[i]) c.E[i].style.display = 'none'; K.forEach(function (s) { c.E[s.i].style.display = ''; });
      var cle = [Math.round(Wi), Hm, c.z.toFixed(3), Math.round(oc), Math.round(W), Math.round(Dt)].join('/'), Sm = G && G.cle === cle ? G.S : poudre(Wi, Hm, c.z, tel, (window.devicePixelRatio || 1) >= 1.5, D, !!LU);
      G = { H: H, yM: yM, Hm: Hm, Hi: Hi, Wi: Wi, h: h, K: K, fu: .07, b1: bo, b2: bo, A1: A1, A2: A2, fl: fl, oc: oc, amp: W * (tel ? .02 : .012), pv: Math.min(22, V * .024), S: Sm, cle: cle, D: D, e: e, g: cn.getContext('2d'), tel: tel, dl: .2 / Math.max(1, K.length - 1),
        /* où commence la phrase et où finissent les légendes, dans la scène (pour .mid) */
        yq: P.yq, bas: H + (ca ? ca.offsetHeight + 16 : 0),
        /* pour les grains étalés : le milieu de la roche et ses demi-axes, et les deux mains du collier, dans la paroi */
        cx: oc + W / 2, cy: (Dt + b0) / 2, ax: W * .36, ay: (b0 - Dt) / 2 + Hi * .1, h1: [ax, pa[1] / 3840 * Wi], h2: [bx, pb[1] / 3840 * Wi] }; der = -1; mi = null;
      if (LU) { LU.teinte(Sm); sale = 1; gs = 1; }
      mesure();
    }
    /* la toile de la lueur : toute la feuille, à la finesse de l'écran (huit millions de points au plus) */
    function toile() {
      var e = Math.min(2, window.devicePixelRatio || 1) * c.z, m = Math.sqrt((LU.plat || 8e6) / (c.W * c.Hs)); if (e > m) e = m;
      lum.style.top = (-c.T).toFixed(1) + 'px'; lum.style.height = c.Hs.toFixed(1) + 'px'; lm.width = Math.round(c.W * e); lm.height = Math.round(c.Hs * e); c.tl = 0; sale = 1; gs = 1;
    }
    /* où se tient chaque texte dans la scène (le coin de sa boîte), pour y poser la nappe d'encre. On remonte de parent en parent (offsetLeft, offsetTop) : ces mesures ne voient
       ni les lettres qui montent ni le titre qui glisse. Dans Safari, sous les deux zooms de la page, ces places sont comptées 1,32 fois trop loin (les tailles, elles, sont justes) :
       une sonde posée à 1000 px dans la scène donne l'échelle (ko), quelle qu'elle soit. */
    function ou(e) { var x = 0, y = 0; while (e && e !== c.st && e !== c.w) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } if (e === c.w) { x -= c.st.offsetLeft; y -= c.st.offsetTop; } return [x / ko, y / ko]; }
    function mesure() {
      if (!LT) return; LT.forEach(function (o) { if (o.v) o.e.style.backgroundImage = ''; }); LT.length = 0; lt = null; if (G.tel) return;
      if (!so) { so = document.createElement('b'); so.setAttribute('aria-hidden', 'true'); so.style.cssText = 'position:absolute;left:1000px;top:0;width:0;height:0;visibility:hidden;pointer-events:none'; c.st.appendChild(so); }
      ko = so.offsetLeft / 1000; if (!(ko > .2 && ko < 5)) ko = 1;
      L1.concat(L2).forEach(function (e) { var q = ou(e); LT.push({ e: e, x: q[0], y: q[1], w: e.offsetWidth, h: e.offsetHeight, g: 1 }); });
      [qu].concat(ca ? $('p', ca) : []).forEach(function (e) { var q = ou(e); LT.push({ e: e, x: q[0], y: q[1], w: e.offsetWidth, h: e.offsetHeight, g: 0 }); });
    }
    /* la nappe d'encre : pleine au cœur du faisceau, elle s'efface vers son bord, comme la lumière sur la roche ; dy : ce dont les grandes lettres ont glissé (la profondeur) */
    function encre(dy) {
      if (!LT) return;
      var fx = c.fx, fy = c.fy, fi = c.fi * c.fm, fn = c.fn || 0, R = c.fr * 1.45, Ry, i, o, x, y, ex, ey, v, k, f;
      /* l'encre gagne tout le texte (fn : de 0, la nappe de la flamme, à 1, le bloc entier). Une fois qu'elle a tout gagné, elle ne suit plus la souris : rien à repeindre */
      R += (c.W * 2.6 - R) * fn * fn; Ry = R * RG.ry; if (fn >= 1) { fx = c.W / 2; fy = G.H / 2; dy = 0; }
      if (lt && Math.abs(fx - lt[0]) < .5 && Math.abs(fy - lt[1]) < .5 && Math.abs(fi - lt[2]) < .01 && Math.abs(dy - lt[3]) < .5 && R === lt[4]) return; lt = [fx, fy, fi, dy, R];
      if (Math.abs(fi - nf) >= .01) { nf = fi; np = []; for (k = 0; k <= 10; k++) { f = k < 2 ? k * .58 : .58 + (k - 1) * .42 / 9; np.push('rgba(' + '146,56,24' + ',' + ((f <= .58 ? 1 : 1 - ease((f - .58) / .42)) * fi).toFixed(3) + ') ' + (f * 100).toFixed(1) + '%'); } np = np.join(','); }
      for (i = 0; i < LT.length; i++) {
        o = LT[i]; x = fx - o.x; y = fy - o.y - (o.g ? dy : 0); ex = Math.max(0, -x, x - o.w) / R; ey = Math.max(0, -y, y - o.h) / Ry;
        /* hors de portée de la flamme : le texte garde son beige, rien à peindre */
        v = fi > .01 && ex * ex + ey * ey < 1 ? 'radial-gradient(ellipse ' + R.toFixed(0) + 'px ' + Ry.toFixed(0) + 'px at ' + x.toFixed(1) + 'px ' + y.toFixed(1) + 'px,' + np + ')' : 'none';
        if (v !== o.v) { o.v = v; o.e.style.backgroundImage = v; }
      }
    }
    /* le masque à l'heure p, pour les points de ia à ib : la part de matière de chacun, tirée contre son grain */
    function masque(p, ia, ib) {
      var S = G.S, D = S.D, st = S.st, of = S.of, A = S.A, Bn = S.B, Z = S.Z, Z4 = S.Z4, Gd = S.Gd, B1 = S.B1, C1 = S.C1, mw = S.mw, lg = mw * 2 * st, inv = 1 / .17, i, v, a, a1, o, k, zc;
      for (i = ia; i < ib; i++) {
        a = 0; v = (p - Bn[i]) * inv; if (v > 0) { a = A[i]; if (v < 1) a *= v * v * (3 - 2 * v); }
        v = (p - B1[i]) * inv; if (v > 0) { a1 = C1[i]; if (v < 1) a1 *= v * v * (3 - 2 * v); if (a1 > a) a = a1; }
        if (!Z4) { o = i * st + of; if (a <= 0) D[o] = 0; else if (a >= .999) D[o] = 255; else { a = (a - Z[i]) * 5; D[o] = a <= 0 ? 0 : a >= 1 ? 255 : a * 255; } continue; }
        o = (((i / mw) | 0) * 4 * mw + (i % mw) * 2) * st + of;
        if (a <= 0) D[o] = D[o + st] = D[o + lg] = D[o + lg + st] = 0; else if (a >= .999) D[o] = D[o + st] = D[o + lg] = D[o + lg + st] = 255;
        else if (Gd[i]) { v = (a - Z[i]) * 5; D[o] = D[o + st] = D[o + lg] = D[o + lg + st] = v <= 0 ? 0 : v >= 1 ? 255 : v * 255; }
        else { zc = Z[i] * .4; for (k = 0; k < 4; k++) { v = (a - zc - Z4[i * 4 + k] * .6) * 5; D[o + (k & 1) * st + (k >> 1) * lg] = v <= 0 ? 0 : v >= 1 ? 255 : v * 255; } }
      }
    }
    /* le masque posé dans la toile : la roche ne paraît que là où il y a de la matière, et les grains lointains prennent la teinte de l'ocre */
    function poser() {
      var S = G.S, g = G.g, cw = cn.width, ch = cn.height;
      if (LU) { LU.masque(S); sale = 1; return; }
      S.mg.putImageData(S.id, 0, 0);
      g.globalCompositeOperation = 'copy'; g.imageSmoothingEnabled = true; g.drawImage(S.mc, 0, 0, cw, ch);
      g.globalCompositeOperation = 'source-in'; g.drawImage(im, 0, 0, im.naturalWidth, im.naturalHeight * Math.min(1, G.Hm / G.Hi), 0, 0, cw, ch);
      g.globalCompositeOperation = 'source-atop'; g.drawImage(S.tc, 0, 0, cw, ch);
      g.globalCompositeOperation = 'source-over';
    }
    /* repeindre la paroi à l'heure p. Sur un écran dense, le calcul du masque est long (quatre grains par point) : il se fait en deux moitiés, sur deux images de suite,
       pour qu'aucune image ne fasse attendre le collier. D'un seul tenant quand il faut la paroi tout de suite (premier dépôt, changement de taille) */
    function peindre(p, vite) {
      var S = G.S, n = S.A.length, m;
      if (mi) { masque(mi.p, mi.m, n); poser(); der = mi.p; mi = null; return; }
      if (!S.Z4 || vite) { masque(p, 0, n); poser(); der = p; return; }
      m = (S.mh >> 1) * S.mw; masque(p, 0, m); mi = { p: p, m: m };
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
        if (FL) { c.E[i].style.filter = eclaire(a[0], a[1], S.hh, omb); continue; }
        c.E[i].style.filter = 'drop-shadow(0 ' + (S.hh * .11).toFixed(1) + 'px ' + (S.hh * .1).toFixed(1) + 'px rgba(40,14,5,' + omb.toFixed(2) + ')) drop-shadow(0 ' + (S.hh * .025).toFixed(1) + 'px ' + (S.hh * .025).toFixed(1) + 'px rgba(30,10,4,' + (omb + .04).toFixed(2) + '))';
      }
      /* le fil : la courbe même, de la première paume jusqu'où il est arrivé */
      var x1 = P[0][0] - ox, y1 = P[0][1], x2 = P[n][0] - ox, y2 = P[n][1], d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1), kn = '';
      for (k = 1; k <= n && Lg[k] < bout; k++) d += 'L' + (P[k][0] - ox).toFixed(1) + ' ' + P[k][1].toFixed(1);
      if (jet < 1) { var q = surFil(P, Lg, Math.max(.5, Math.min(Lt - .5, bout))); if (q) d += 'L' + (q[0] - ox).toFixed(1) + ' ' + q[1].toFixed(1); } else d += 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      /* ni nœud ni bout qui pend (sa demande du 1er janvier 2027 : « le fil doit être moins kitch, plus élégant ») : la courbe se prolonge d'elle-même un peu au-delà de chaque paume
         et s'y efface dans la lumière, sans qu'on voie où elle finit. fu : de chaque côté, où le fil a disparu et où il est entier (le bord du premier et du dernier coquillage) */
      var f1 = ease((p - .11) / .08), ex = G.fu, j, g = G.fl * (.08 + .92 * ease(w)), av1 = '', av2 = '', Lx = x2 - x1;
      function hors(u) { return (x1 + Lx * u).toFixed(1) + ' ' + (y1 + (y2 - y1) * u + g * 4 * u * (1 - u)).toFixed(1); }
      for (j = 6; j > 0; j--) av1 += (j === 6 ? 'M' : 'L') + hors(-ex * j / 6); if (jet >= 1) for (j = 1; j <= 6; j++) av2 += 'L' + hors(1 + ex * j / 6);
      d = av1 + 'L' + d.slice(1) + av2; var fg = x1 - Lx * ex, fd = x2 + Lx * ex, mq = 'linear-gradient(90deg,transparent ' + fg.toFixed(0) + 'px,rgba(0,0,0,.6) ' + (fg + (x1 + G.b1 - fg) * .5).toFixed(0) + 'px,#000 ' + (x1 + G.b1).toFixed(0) + 'px,#000 ' + (x2 - G.b2).toFixed(0) + 'px,rgba(0,0,0,.6) ' + (fd - (fd - x2 + G.b2) * .5).toFixed(0) + 'px,transparent ' + fd.toFixed(0) + 'px)';
      if (mq !== c.mq) { c.mq = mq; fs.style.webkitMaskImage = mq; fs.style.maskImage = mq; }
      c.th.setAttribute('d', d); om.setAttribute('d', d); c.th.style.opacity = om.style.opacity = f1.toFixed(3);
    }
    /* la flamme longe le collier quand on défile : devant la première main quand le bloc arrive, au milieu quand il est tout entier à l'écran, devant la seconde quand il s'en va.
       Elle suit avec un peu de retard et s'allume avec la première main. (fx, fy) : sa place dans la scène ; fr : le rayon de sa nappe ; fi : sa force */
    function flamme(dt, kk, ox, p, mx, my) {
      var s = cl((kk - .2) / .6), u = .4 * s + .6 * ease(s), X = G.A1[0] + (G.A2[0] - G.A1[0]) * u - ox, Y = G.A1[1] + (G.A2[1] - G.A1[1]) * u + G.fl * 2 * u * (1 - u) - G.h * .1, k, v = 5.5;
      /* la souris a bougé sur la feuille (mx, my : sa place dans la scène) : la flamme vient à elle et la suit de près, où qu'elle aille, sur la roche, le titre, la phrase ou les légendes.
         Si la page défile ensuite d'un quart d'écran sans que la souris bouge, ou si la souris quitte la feuille, la flamme reprend son chemin */
      if (MS.on && Math.abs(window.pageYOffset - MS.sy) > innerHeight * .22) MS.on = 0;
      var ms = MS.on && mx >= 0 && mx <= c.W && my >= Math.min(-c.T, LT && LT.length ? LT[0].y : 0) && my <= c.Hs - c.T ? 1 : 0; if (ms) { X = mx; Y = my; v = 11; }
      /* fm : la flamme est à la souris (de 0 à 1, en un quart de seconde) ; c'est alors seulement que le texte passe à l'encre sous elle (encre()) */
      if (c.fx == null || calme || (window.BZ_T != null && !window.BZ_F)) { c.fx = X; c.fy = Y; c.fm = ms; } else { k = 1 - Math.exp(-dt * v); c.fx += (X - c.fx) * k; c.fy += (Y - c.fy) * k; c.fm += (ms - c.fm) * (1 - Math.exp(-dt * 6)); if (Math.abs(ms - c.fm) < .004) c.fm = ms; }
      /* fn : l'encre qui gagne, en trois quarts de seconde ; quand la souris s'en va, tout le texte s'éclaircit ensemble, et la nappe ne se resserre qu'une fois effacée */
      if (calme || (window.BZ_T != null && !window.BZ_F)) c.fn = ms; else if (ms) c.fn = Math.min(1, (c.fn || 0) + dt / .75); else if (c.fm <= .01) c.fn = 0;
      c.fr = c.W * (G.tel ? RG.R * 1.55 : RG.R); c.fi = calme ? 1 : ease(p / .07);
      if (gf) { gf.setAttribute('cx', c.fx.toFixed(1)); gf.setAttribute('cy', c.fy.toFixed(1)); gf.setAttribute('r', (c.fr * 1.7).toFixed(1)); }
    }
    /* un coquillage sous la flamme : plus vif et plus chaud dans le faisceau, et son ombre part à l'opposé de la lumière, plus longue et plus douce quand la flamme est loin */
    function eclaire(x, y, hh, omb) {
      var dx = x - c.fx, dy = y - c.fy, dd = Math.sqrt(dx * dx + dy * dy) || 1, e = Math.sqrt(dx * dx + dy * dy / (RG.ry * RG.ry)) / c.fr, I = c.fi / (1 + e * e * e), lo = Math.min(1, dd / (c.fr * 1.1)), ux = dx / dd * lo, uy = dy / dd * lo;
      return 'brightness(' + (.95 + .17 * I).toFixed(3) + ') saturate(' + (.8 + .5 * I).toFixed(2) + ') drop-shadow(' + (ux * hh * .14).toFixed(1) + 'px ' + (uy * hh * .14 + hh * .045).toFixed(1) + 'px ' + (hh * (.06 + .07 * lo)).toFixed(1) + 'px rgba(40,14,5,' + (omb * (.5 + .5 * I)).toFixed(2) + ')) drop-shadow(' + (ux * hh * .03).toFixed(1) + 'px ' + (uy * hh * .03 + hh * .015).toFixed(1) + 'px ' + (hh * .025).toFixed(1) + 'px rgba(30,10,4,' + (omb * (.6 + .4 * I) + .04).toFixed(2) + '))';
    }
    /* comme les titres de rubrique : les lettres montent une à une à l'arrivée ; la seconde ligne attend que la paroi soit venue, et la phrase vient à la fin */
    function monter(Ls, k0) { var n = Ls.length, j, k; for (j = 0; j < n; j++) { k = ease(cl(k0 * 1.7 - j / n * .7)); Ls[j].style.transform = k >= 1 ? '' : 'translateY(' + ((1 - k) * .28).toFixed(3) + 'em)'; Ls[j].style.opacity = k >= 1 ? '' : k.toFixed(3); } }
    function ecrire(p, top, V) {
      var arr = calme ? 1 : cl(Math.max(p / .16, (V * .96 - top) / (V * .42))), a2 = calme ? 1 : cl(Math.max((p - .58) / .26, G.tel ? c.lu : 0));
      if (Math.abs(arr - vu1) > .0005) { vu1 = arr; monter(L1, arr); }
      if (L2.length && Math.abs(a2 - vu2) > .0005) { vu2 = a2; monter(L2, a2); }
      bas.style.opacity = calme ? 1 : ease(Math.max((p - .8) / .2, G.tel ? c.lu : 0)).toFixed(3);
    }
    c.f = function (t) {
      if (LU) veille(t);
      if (cadre(c) || !G) plan();
      if (LU && c.tl) toile();
      /* les grains étalés se recalculent quand la paroi ou la toile ont changé : toute la part de paroi que la feuille peut montrer, avec ce dont elle glisse au défilement. Moins de grains sur téléphone, où ils pèsent davantage */
      if (LU && gs) { LU.grains({ x0: G.oc - G.amp - 2, y0: -c.T - G.yM - G.pv - 2, w: c.W + 2 * G.amp + 4, h: c.Hs + 2 * G.pv + 4, e: lm.width / c.W, Wi: G.Wi, Hm: G.Hm, cx: G.cx, cy: G.cy, ax: G.ax, ay: G.ay, gd: RG.gd * (G.tel ? .75 : 1), gf: RG.gf, z: c.z }); gs = 0; sale = 1; }
      var W = c.W, V = c.V, rs = c.st.getBoundingClientRect(), top = rs.top / c.z, kk = cl((V - top) / (V + G.H)), cible = calme ? 1 : cl((V * .64 - top) / (V * .5)), el = elan(c, top), p;
      /* le souffle suit le défilement, mais à son pas : même si l'on arrive vite, tout vient à son tour */
      if (c.av == null) { c.av = cible >= 1 && top < -G.H * .5 ? 1 : 0; c.avT = t; }
      /* sur téléphone la page file plus vite que le souffle : la scène va deux fois plus vite, et tout texte arrivé dans l'écran paraît aussitôt, sans attendre que le collier soit posé
         (lu : depuis combien de temps la phrase est à l'écran ; 23 décembre, « sur mobile plein d'éléments n'apparaissent pas ») */
      var dt = Math.max(0, Math.min(.25, (t - c.avT) / 1000)), pas = dt / DUR * (G.tel ? 2 : 1); if (G.tel) c.lu = top + G.yq < V * 1.05 ? Math.min(1, (c.lu || 0) + dt / .6) : 0; c.avT = t; c.av += Math.max(-pas * 3, Math.min(pas, cible - c.av)); p = calme ? 1 : c.av;
      if (window.BZ_P != null) p = window.BZ_P;
      /* la poudre se repeint une image sur deux environ (le collier, lui, bouge à chaque image) : la toile est grande, surtout sur un écran dense */
      if (pret && (mi || der < 0 || Math.abs(p - der) > .004 || (p >= 1 && der < 1) || (p <= 0 && der > 0))) peindre(p, der < 0);
      if (ca) ca.style.opacity = ease(Math.max((p - .45) / .3, G.tel ? c.lu : 0)).toFixed(3);
      /* la profondeur : au défilement, la paroi et son collier montent un peu plus vite que la page, les grandes lettres un peu moins vite ; la roche glisse ainsi devant elles */
      var py = calme ? 0 : (kk - .5) * 2, oy = -py * G.pv, ox = G.oc + py * G.amp; mur.style.transform = 'translate3d(' + (-ox).toFixed(1) + 'px,' + oy.toFixed(1) + 'px,0)'; c.pp.style.transform = 'translate3d(0,' + oy.toFixed(1) + 'px,0)';
      if (g1) g1.style.transform = 'translate3d(0,' + (py * G.pv * .6).toFixed(1) + 'px,0)'; if (g2) g2.style.transform = 'translate3d(0,' + (py * G.pv * .6).toFixed(1) + 'px,0)';
      if (FL) { flamme(dt, kk, ox, p, (MS.x - rs.left) / (c.z * c.s), (MS.y - rs.top) / (c.z * c.s)); encre(py * G.pv * .6); }
      ecrire(p, top, V); tendu(t, p, ox, el);
      if (LU && LU.pret()) {
        /* la flamme tremble à peine : sa force, sa place et son rayon bougent d'un rien, à des rythmes qui ne tombent jamais ensemble.
           La paroi est repeinte quand la flamme s'est déplacée ou que la poudre a changé ; pour le seul tremblement, une image sur deux suffit */
        var fk = calme ? 0 : 1, R = c.fr, fx = c.fx, fy = c.fy + c.T, wx = -ox, wy = c.T + G.yM + oy;
        if (!lv || t - lv[3] >= (LU.plat ? LU.repos() : 0) && (sale || Math.abs(fx - lv[0]) > .4 || Math.abs(fy - lv[1]) > .4 || Math.abs(c.fi - lv[2]) > .004 || (fk && Math.abs(t - lv[3]) > 30) || Math.abs(wx - lv[4]) > .2 || Math.abs(wy - lv[5]) > .2 || p !== lv[6] || Math.abs(c.ig - lv[7]) > .3 || Math.abs(c.id - lv[8]) > .3)) {
          /* dans la toile de la feuille : (wx, wy), le coin de la paroi, qui glisse un peu quand on défile ; la flamme ; les deux mains d'où partent les grains étalés */
          LU.dessine({ W: W, Hs: c.Hs, ox: wx, oy: wy, Wi: G.Wi, Hm: G.Hm, Hi: G.Hi, p: p, I: c.fi * (1 + fk * (.05 * Math.sin(t / 97) + .035 * Math.sin(t / 41 + 1.3) + .03 * Math.sin(t / 233 + .7))), t: fk * t / 1000,
            fx: fx + fk * R * (.035 * Math.sin(t / 1310) + .012 * Math.sin(t / 487 + 1)), fy: fy + fk * R * (.03 * Math.cos(t / 1730 + 2) + .01 * Math.sin(t / 391)), fz: R * RG.fz,
            rx: R * (1 + fk * .02 * Math.sin(t / 131 + 2)), ry: R * RG.ry, gh: RG.gh, kr: RG.kr, kp: RG.kp, gl: RG.gl, h1: G.h1, h2: G.h2, ig: c.ig, id: c.id, tout: G.tel ? 0 : 1 }, lm, lg);
          sale = 0; lv = [fx, fy, c.fi, t, wx, wy, p, c.ig, c.id];
        }
      }
      /* sans souris, ou sur la mise en page étroite : pas de survol. La phrase et les légendes passent à l'encre dès que la phrase est montée dans l'écran, et le restent tant que les légendes s'y lisent
         (le grand titre reste beige). Jusqu'au 23 décembre, c'était « quand le bloc tient le milieu de l'écran » : sur téléphone, les légendes redevenaient beiges au moment où on les lisait */
      if (FL && (!souris || G.tel)) c.w.classList.toggle('mid', top + G.yq < V * .86 && top + G.bas > V * .14);
    };
  }

  function boucle() { raf = requestAnimationFrame(function (now) { raf = 0; if (cur && cur.f && document.contains(cur.w)) { var r = cur.w.getBoundingClientRect(); if (r.bottom > -300 && r.top < innerHeight + 300 || !cur.vu) { cur.vu = 1; cur.f(window.BZ_T != null ? window.BZ_T : now - t0); } } boucle(); }); }
  window.TAOABiz = { pas: function (ms) { if (cur && cur.f) cur.f(ms); } };   /* pour les captures : avancer l'horloge à la main */

  /* le calque qui porte la paroi est marqué pour bizmoune.css (bz-nv) ; avec la flamme, bz-cq : la scène tient dans sa feuille et se dépose avec elle */
  function voir() { var p = q1('.nv .phr', host); if (!p) return; var nv = p.closest('.nv'); nv.classList.add('bz-nv'); if (FL) nv.classList.add('bz-cq'); if (!q1('.bz', p) && q1('svg', p)) monte(p); }
  new MutationObserver(function () { clearTimeout(tick); tick = setTimeout(voir, 60); }).observe(host, { childList: true, subtree: true });
  voir();
})();
