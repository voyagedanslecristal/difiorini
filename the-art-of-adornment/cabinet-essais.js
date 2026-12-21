/* Le cabinet de curiosités : d'autres orientations (propositions du 21 décembre 2026). Montées par cabinet.js quand ?cb= vaut 4, 5 ou 6 ;
   rien ne s'exécute sans cela. Styles : cabinet-essais.css.
   ?cb=4 le tableau : « Un orfèvre dans sa boutique » de Petrus Christus (1449, Met, domaine public). On promène une loupe sur le tableau ;
         treize curiosités y sont à trouver. Au clic, le tableau grandit jusqu'à remplir l'écran et l'on voyage d'un détail à l'autre,
         une feuille de calque donnant l'explication. Images : cabinet/orfevre/ (tableau-m et tableau-g, plus deux photographies de détail
         du Met recalées sur le tableau, etageres et tete, qui prennent le relais de près). */
(function () {
  /* ═════════ ?cb=4 · le tableau ═════════ */
  var D4 = 'cabinet/orfevre/', PW = 3159, PH = 3671;
  /* les photographies de détail : taille, et matrice qui les pose sur le tableau (en pixels du tableau) */
  var DET = { etageres: [2861, 3722, [0.442545, -0.002997, 0.002997, 0.442545, 1916.028, 588.253]], tete: [2444, 2761, [0.410165, -0.00101, 0.00101, 0.410165, 1327.187, 929.797]] };
  /* clef, centre et demi-axes de la zone (pixels du tableau), largeur de tableau montrée de près, photographie de détail, textes : nom, accroche, explication.
     L'ordre est celui de la promenade : des étagères au comptoir. */
  var T = [
    ['aureole', 1834, 1466, 250, 300, 1500, 'tete', {
      fr: ['L\'auréole disparue', 'On l\'a longtemps pris pour un saint.', 'Longtemps, une auréole a entouré cette tête : on voyait en lui saint Éloi, patron des orfèvres. Elle avait été ajoutée après coup, et les restaurateurs l\'ont retirée. C\'est peut-être le portrait d\'un orfèvre de Bruges, Willem van Vleuten, qui travaillait pour le duc de Bourgogne.'],
      en: ['The vanished halo', 'He was long taken for a saint.', 'For a long time a halo surrounded this head, and he was seen as Saint Eligius, patron of goldsmiths. It had been added later, and conservators removed it. This may be the portrait of a Bruges goldsmith, Willem van Vleuten, who worked for the Duke of Burgundy.'] }],
    ['coco', 2187, 1486, 115, 270, 1400, 'etageres', {
      fr: ['La coupe en noix de coco', 'Un fruit des Indes que l\'on croyait antidote.', 'Derrière l\'orfèvre, cette coupe sombre est une noix de coco, cerclée et montée sur pied en métal doré. Le fruit venait de si loin qu\'on lui prêtait des vertus : boire dans la noix passait pour protéger du poison.'],
      en: ['The coconut cup', 'A fruit from the Indies, believed to be an antidote.', 'Behind the goldsmith, this dark cup is a coconut shell, banded and set on a foot of gilded metal. The fruit came from so far away that it was credited with powers: drinking from the shell was thought to protect against poison.'] }],
    ['cristal', 2440, 1561, 150, 180, 1400, 'etageres', {
      fr: ['Le cristal et le porphyre', 'La matière avant le bijou.', 'Un bloc de cristal de roche et une plaque de porphyre, dressés contre le mur. L\'orfèvre ne montre pas seulement des objets finis : il expose aussi ses matières brutes, prêtes à être taillées.'],
      en: ['Crystal and porphyry', 'The material before the jewel.', 'A block of rock crystal and a slab of porphyry, propped against the wall. The goldsmith does not only display finished pieces: he also shows his raw materials, ready to be cut.'] }],
    ['corail', 2689, 1594, 95, 170, 1400, 'etageres', {
      fr: ['Le corail', 'Une branche rouge contre le mauvais œil.', 'Cette branche de corail attend d\'être taillée en grains ou montée telle quelle. On prêtait au corail le pouvoir de détourner le mauvais sort : on en pendait au cou des enfants, et les peintres du temps en mettent souvent un rameau au cou de l\'Enfant Jésus.'],
      en: ['The coral', 'A red branch against the evil eye.', 'This branch of coral is waiting to be cut into beads or mounted as it is. Coral was believed to turn bad luck away: it was hung around children\'s necks, and painters of the time often show a sprig of it on the Christ Child.'] }],
    ['langues', 2685, 1311, 60, 95, 1400, 'etageres', {
      fr: ['Les langues de serpent', 'Des dents de requin pour trahir le poison.', 'Ces deux pointes grises sont des dents de requin fossiles. On les prenait pour des langues de serpent changées en pierre, et l\'on croyait qu\'elles changeaient de couleur à l\'approche d\'un poison. Les princes en faisaient suspendre sur leur table, à portée des plats.'],
      en: ['The serpents\' tongues', 'Shark teeth to betray poison.', 'These two grey points are fossil shark teeth. They were taken for serpents\' tongues turned to stone and were believed to change colour when poison came near. Princes had them hung on their tables, within reach of the dishes.'] }],
    ['broches', 2493, 1261, 165, 115, 1400, 'etageres', {
      fr: ['Les broches', 'Trois bijoux épinglés, prêts à partir.', 'Or, perles et pierres de couleur : trois broches sont épinglées sur un carré sombre, celle du milieu avec sa pendeloque. À la cour de Bourgogne, hommes et femmes en portaient au vêtement et au chapeau ; le fiancé en a une sur le sien.'],
      en: ['The brooches', 'Three jewels pinned up, ready to go.', 'Gold, pearls and coloured stones: three brooches are pinned to a dark square, the middle one with its pendant drop. At the Burgundian court, men and women wore them on their clothes and hats; the fiancé has one on his.'] }],
    ['patenotre', 2548, 1036, 470, 120, 1500, 'etageres', {
      fr: ['Le rang de grains', 'Corail, cristal et ambre sur un fil rouge.', 'Tendus sous l\'étagère, ces grains de corail, de cristal de roche et d\'ambre sont sans doute ceux d\'un chapelet, que l\'on appelait alors patenôtre. On le portait au cou ou à la ceinture, pour se parer autant que pour prier.'],
      en: ['The string of beads', 'Coral, crystal and amber on a red thread.', 'Stretched below the shelf, these beads of coral, rock crystal and amber are probably those of a rosary, then called a paternoster. It was worn at the neck or the belt, as much for adornment as for prayer.'] }],
    ['bagues', 2860, 1915, 200, 185, 1150, 'etageres', {
      fr: ['Le coffret de bagues', 'Des bagues enfilées sur des rouleaux.', 'Dans ce coffret doublé de rouge, les bagues sont enfilées par rangs sur trois rouleaux : c\'est ainsi qu\'un orfèvre rangeait et présentait son stock. L\'anneau que le maître est en train de peser en vient peut-être.'],
      en: ['The box of rings', 'Rings threaded on rolls.', 'In this red-lined box, the rings are threaded in rows on three rolls: this is how a goldsmith stored and showed his stock. The ring the master is weighing may have come from it.'] }],
    ['perles', 2448, 1832, 275, 150, 1400, 'etageres', {
      fr: ['Les perles et les pierres', 'Au choix du client, avant la monture.', 'Deux sachets ouverts : dans l\'un, des semences de perles ; dans l\'autre, des pierres rouges et bleues, sans doute rubis et saphirs, mêlées de perles. Rien n\'est encore monté : on choisissait d\'abord ses pierres, le bijou se dessinait ensuite autour d\'elles.'],
      en: ['Pearls and stones', 'The client\'s choice, before the setting.', 'Two open pouches: one holds seed pearls; the other red and blue stones, probably rubies and sapphires, mixed with pearls. Nothing is set yet: the stones were chosen first, and the jewel was then designed around them.'] }],
    ['miroir', 2855, 2626, 200, 475, 1750, '', {
      fr: ['Le miroir', 'Il montre ce que le tableau ne peut pas montrer.', 'Ce miroir bombé reflète la rue devant l\'échoppe : des maisons, et deux passants élégants, l\'un avec un faucon au poing. Ils se tiennent là où nous sommes. On y a vu une leçon : dehors l\'oisiveté et l\'orgueil, dedans le travail et la juste mesure.'],
      en: ['The mirror', 'It shows what the picture cannot.', 'This convex mirror reflects the street in front of the shop: houses, and two elegant passers-by, one with a falcon on his fist. They stand where we stand. Some have read a lesson in it: idleness and pride outside, work and fair measure within.'] }],
    ['pieces', 2366, 3105, 485, 185, 1750, '', {
      fr: ['Les poids et les pièces d\'or', 'Des monnaies de trois pays sur un comptoir.', 'Une pile de poids emboîtés dans leur boîte, et des pièces d\'or venues de plusieurs pays : on y a reconnu des florins de Mayence, des pièces anglaises et des cavaliers d\'or du duc de Bourgogne. À Bruges, où se croisent les marchands de toute l\'Europe, l\'orfèvre doit connaître toutes les monnaies.'],
      en: ['The weights and the gold coins', 'Coins from three countries on one counter.', 'A set of nested weights in its box, and gold coins from several countries: florins from Mainz, English coins and gold “riders” of the Duke of Burgundy have been identified. In Bruges, where merchants from all over Europe met, a goldsmith had to know every currency.'] }],
    ['balance', 1808, 2766, 215, 395, 1750, '', {
      fr: ['La balance et l\'anneau', 'L\'or se vend au poids.', 'L\'orfèvre tient sa petite balance du bout des doigts. Dans un plateau, un anneau d\'or serti d\'une pierre rouge ; dans l\'autre, un poids. L\'or se payait au poids, et la pesée se faisait sous les yeux du client. Les deux fiancés regardent : c\'est sans doute leur alliance.'],
      en: ['The scales and the ring', 'Gold is sold by weight.', 'The goldsmith holds his small balance with his fingertips. In one pan lies a gold ring set with a red stone; in the other, a weight. Gold was paid for by weight, and the weighing was done before the client\'s eyes. The couple look on: it is probably their wedding ring.'] }],
    ['ceinture', 843, 3200, 430, 390, 1750, '', {
      fr: ['La ceinture de mariée', 'Elle sort du tableau.', 'Cette ceinture rouge est un cadeau de noces : elle annonce le mariage du couple qui se tient derrière l\'orfèvre. Le peintre la laisse dépasser du comptoir, vers nous, comme si l\'on pouvait la prendre.'],
      en: ['The bridal girdle', 'It comes out of the picture.', 'This red girdle is a wedding gift: it announces the marriage of the couple standing behind the goldsmith. The painter lets it hang over the edge of the counter, towards us, as if we could pick it up.'] }]
  ];
  /* où se pose la feuille pour chaque curiosité, et où vient la curiosité à l'écran (fractions de la largeur et de la hauteur du bloc) :
     g ou d, la feuille à gauche ou à droite ; h, m ou b, en haut, au milieu ou en bas. Le but : ne jamais couper un visage ni cacher l'objet. */
  var POSE = { coco: ['gb', .668, .3], cristal: ['gb', .668, .3], corail: ['gb', .72, .28], langues: ['gh', .78, .52], broches: ['gh', .7, .56], patenotre: ['gh', .668, .56], bagues: ['gb', .668, .5], perles: ['gb', .668, .42], ceinture: ['dm', .332, .5] };
  /* là où la loupe se pose quand on survole un nom de la liste, si ce n'est pas le centre de la zone */
  var LOUPE = { pieces: [2700, 3170], balance: [1700, 3040], miroir: [2850, 2690] };
  var UI4 = {
    fr: { t: 'Cabinet', l: 'Cabinet de curiosités', e: 'Chez l\'orfèvre · Bruges, 1449', h: 'Treize curiosités dans un tableau', i: 'Promenez la loupe sur le tableau et cliquez sur ce qui vous intrigue.', it: 'Touchez dans le tableau ce qui vous intrigue.', n: 'Curiosité {i} sur {n}', vu: '{i} sur {n} vues', p: 'Précédente', s: 'Suivante', x: 'Revenir au tableau entier',
      a: 'Un orfèvre dans sa boutique, tableau de Petrus Christus, 1449', c: 'Petrus Christus, Un orfèvre dans sa boutique, 1449. The Metropolitan Museum of Art, New York.' },
    en: { t: 'Cabinet', l: 'Cabinet of curiosities', e: 'At the goldsmith\'s · Bruges, 1449', h: 'Thirteen curiosities in one painting', i: 'Move the lens over the painting and click whatever intrigues you.', it: 'Touch whatever intrigues you in the painting.', n: 'Curiosity {i} of {n}', vu: '{i} of {n} seen', p: 'Previous', s: 'Next', x: 'Back to the whole painting',
      a: 'A Goldsmith in his Shop, painting by Petrus Christus, 1449', c: 'Petrus Christus, A Goldsmith in his Shop, 1449. The Metropolitan Museum of Art, New York.' }
  };

  function tableau(B) {
    var v = B.v, q1 = B.q1, $ = B.$, esc = B.esc, nb = B.nb, ty = B.ty, L = B.L, u = {}, N = T.length;
    Object.keys(UI4[L]).forEach(function (k) { u[k] = ty(UI4[L][k]); if (L === 'fr') u[k] = nb(u[k]); });
    function tx(i) { var t = T[i][7][L].map(ty); return L === 'fr' ? t.map(nb) : t; }
    var el = document.createElement('div'); el.className = 'cbt';
    var h = '<div class="cbt-sc"><div class="cbt-tb"><div class="cbt-pl" role="img" aria-label="' + esc(u.a) + '" style="width:' + PW + 'px;height:' + PH + 'px"><img class="cbt-im" src="' + D4 + 'tableau-m.webp" width="' + PW + '" height="' + PH + '" alt="" decoding="async" draggable="false">';
    Object.keys(DET).forEach(function (k) { var d = DET[k]; h += '<img class="cbt-dt" data-d="' + k + '" width="' + d[0] + '" height="' + d[1] + '" alt="" decoding="async" draggable="false" style="width:' + d[0] + 'px;height:' + d[1] + 'px;transform:matrix(' + d[2].join(',') + ')">'; });
    h += '<svg class="cbt-an" viewBox="0 0 ' + PW + ' ' + PH + '" aria-hidden="true">' + T.map(function (t, i) { var e = 'cx="' + t[1] + '" cy="' + t[2] + '" rx="' + t[3] + '" ry="' + t[4] + '"'; return '<g data-i="' + i + '"><ellipse class="a" ' + e + '/><ellipse class="b" ' + e + '/></g>'; }).join('') + '</svg></div></div>';
    h += '<div class="cbt-co"><p class="cbt-ey">' + esc(u.e) + '</p><h3>' + esc(u.h) + '</h3><p class="cbt-in">' + esc(window.matchMedia && matchMedia('(hover: none)').matches ? u.it : u.i) + '</p><ol class="cbt-li">' + T.map(function (t, i) { return '<li style="--i:' + i + '"><button type="button" data-i="' + i + '" data-cb="1"><i></i>' + esc(tx(i)[0]) + '</button></li>'; }).join('') + '</ol><p class="cbt-vu" aria-live="polite"></p><p class="cb-cr">' + esc(u.c) + '</p></div>';
    h += '<div class="cbt-lp" aria-hidden="true"></div><div class="cbt-eq" aria-hidden="true"><b></b><span></span></div></div>';
    el.innerHTML = h; B.wr.appendChild(el);
    /* la feuille de calque de l'explication, posée sur le tableau agrandi */
    var fi = document.createElement('div'); fi.className = 'cb-fi cbt-fi'; fi.setAttribute('role', 'dialog'); fi.setAttribute('aria-label', u.l); fi.hidden = true;
    fi.innerHTML = '<div class="cb-fe"></div><button type="button" class="cb-x" aria-label="' + esc(u.x) + '"></button><div class="cb-tx"><p class="cb-no"></p><h3></h3><p class="cb-ac"></p><p class="cb-ex"></p><p class="cb-nv"><button type="button" class="cb-pr">' + esc(u.p) + '</button><button type="button" class="cb-su">' + esc(u.s) + '</button></p></div>';
    v.appendChild(fi);
    /* le bloc passe devant la feuille de calque de la partie précédente, dont le bas déborde sur lui : de près, le tableau la couvre */
    if (v.parentElement && v.parentElement.classList.contains('nv')) v.parentElement.style.zIndex = '20';

    var sc = q1('.cbt-sc', el), tb = q1('.cbt-tb', el), pl = q1('.cbt-pl', el), im = q1('.cbt-im', el), lp = q1('.cbt-lp', el), eq = q1('.cbt-eq', el), co = q1('.cbt-co', el);
    var cur = -1, act = -1, vu = {}, gros = false, tact = false, M = 2.05;
    function base() { var k = B.kz(), a = v.getBoundingClientRect(), r = tb.getBoundingClientRect(); return { x: (r.left - a.left) / k, y: (r.top - a.top) / k, w: r.width / k, W: a.width / k, H: a.height / k }; }
    function repos() { var b = base(); pl.style.transform = 'scale(' + (b.w / PW) + ')'; }
    /* de près : la curiosité vient au milieu de la partie libre de l'écran (la feuille tient le côté gauche), sans jamais montrer le bord du tableau */
    function pose(i) { return POSE[T[i][0]] || ['gm', .668, .5]; }
    function viser(i) { var t = T[i], b = base(), po = pose(i), etroit = b.W < 760, S = b.W / (etroit ? t[5] * .62 : t[5]), X = (etroit ? .5 : po[1]) * b.W - t[1] * S, Y = (etroit ? .27 : po[2]) * b.H - t[2] * S;
      X = Math.min(0, Math.max(b.W - PW * S, X)); Y = PH * S > b.H ? Math.min(0, Math.max(b.H - PH * S, Y)) : (b.H - PH * S) / 2;
      pl.style.transform = 'translate(' + (X - b.x) + 'px,' + (Y - b.y) + 'px) scale(' + S + ')'; }
    /* la grande image et les détails ne se chargent qu'à la première approche */
    function charger() { if (gros) return; gros = true; var g = new Image(); g.onload = function () { im.src = g.src; lp.style.backgroundImage = 'url(' + g.src + ')'; }; g.src = D4 + 'tableau-g.webp';
      $('.cbt-dt', el).forEach(function (d) { d.src = D4 + d.dataset.d + '.webp'; }); }
    function sous(e) { var r = pl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * PW, y = (e.clientY - r.top) / r.height * PH, m = -1, dm = tact ? 2.6 : 1.5;
      T.forEach(function (t, i) { var a = (x - t[1]) / t[3], b = (y - t[2]) / t[4], d = a * a + b * b; if (d < dm) { dm = d; m = i; } }); return m; }
    function allumer(i) { if (i === act) return; act = i; $('.cbt-an g', el).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === i); }); $('.cbt-li button', el).forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); });
      if (i >= 0) { var t = tx(i); q1('b', eq).textContent = t[0]; q1('span', eq).textContent = t[1]; } }
    /* la loupe se pose sur un point de l'écran ; en vol, elle glisse d'une curiosité à l'autre (quand on parcourt la liste) */
    function poser(cx, cy, vol) {
      var k = B.kz(), a = sc.getBoundingClientRect(), r = pl.getBoundingClientRect(), d = lp.offsetWidth, x = (cx - a.left) / k, y = (cy - a.top) / k, w = r.width / k * M, bas = y + d / 2 + 14;
      lp.classList.toggle('cbt-vol', !!vol); eq.classList.toggle('cbt-vol', !!vol);
      lp.style.transform = 'translate(' + (x - d / 2) + 'px,' + (y - d / 2) + 'px)'; lp.style.backgroundSize = w + 'px auto';
      lp.style.backgroundPosition = (d / 2 - (cx - r.left) / k * M) + 'px ' + (d / 2 - (cy - r.top) / k * M) + 'px';
      /* l'étiquette sous la loupe, ou au-dessus quand le sol est trop près */
      if (bas + eq.offsetHeight > sc.offsetHeight - 6) bas = y - d / 2 - 14 - eq.offsetHeight;
      eq.style.transform = 'translate(' + x + 'px,' + bas + 'px) translateX(-50%)'; lp.classList.add('on');
    }
    function loupe(e) { if (cur >= 0 || tact) return; charger(); allumer(sous(e)); poser(e.clientX, e.clientY); eq.classList.toggle('on', act >= 0); }
    var tl = 0;
    function montrer(i) { if (cur >= 0 || tact) return; clearTimeout(tl); charger(); allumer(i); var r = pl.getBoundingClientRect(), t = LOUPE[T[i][0]] || [T[i][1], T[i][2]]; poser(r.left + t[0] / PW * r.width, r.top + t[1] / PH * r.height, lp.classList.contains('on')); eq.classList.add('on'); }
    function quitter() { clearTimeout(tl); tl = setTimeout(function () { if (cur < 0) { sansLoupe(); allumer(-1); } }, 140); }
    function sansLoupe() { lp.classList.remove('on'); eq.classList.remove('on'); }
    pl.addEventListener('mousemove', loupe); pl.addEventListener('mouseenter', function (e) { clearTimeout(tl); loupe(e); });
    pl.addEventListener('mouseleave', function () { sansLoupe(); if (cur < 0) allumer(-1); });
    pl.addEventListener('touchstart', function () { tact = true; sansLoupe(); }, { passive: true });
    pl.addEventListener('click', function (e) { e.stopPropagation(); var i = sous(e); if (i >= 0 && i !== cur) ouvrir(i); else if (cur >= 0) fermer(); else if (tact) { el.classList.add('cbt-tous'); setTimeout(function () { el.classList.remove('cbt-tous'); }, 2600); } });
    $('.cbt-li button', el).forEach(function (b) { var i = +b.dataset.i;
      b.addEventListener('mouseenter', function () { montrer(i); }); b.addEventListener('mouseleave', quitter);
      b.addEventListener('focus', function () { montrer(i); }); b.addEventListener('blur', quitter);
      b.addEventListener('click', function (e) { e.stopPropagation(); ouvrir(i); }); });
    function compte() { var n = Object.keys(vu).length; q1('.cbt-vu', el).textContent = n ? u.vu.replace('{i}', n).replace('{n}', N) : ''; $('.cbt-li button', el).forEach(function (b) { b.classList.toggle('vu', !!vu[b.dataset.i]); }); }
    function remplir(i) { var t = tx(i); q1('.cb-no', fi).textContent = u.n.replace('{i}', i + 1).replace('{n}', N); q1('h3', fi).textContent = t[0]; q1('.cb-ac', fi).textContent = t[1]; q1('.cb-ex', fi).textContent = t[2]; }
    function details(i) { var d = i >= 0 ? T[i][6] : ''; $('.cbt-dt', el).forEach(function (e) { e.classList.toggle('on', e.dataset.d === d); }); }
    function ouvrir(i) {
      charger(); sansLoupe(); var premier = cur < 0, po = pose(i)[0], cl = 'cb-fi cbt-fi cbt-' + po.charAt(0) + ' cbt-' + po.charAt(1); cur = i; vu[i] = 1; compte(); allumer(-1);
      if (premier) { fi.className = cl; remplir(i); fi.hidden = false; void fi.offsetWidth; v.classList.add('cbt-z');
        /* le bloc vient entier à l'écran avant qu'on y entre */
        var r = v.getBoundingClientRect(), d = 0; if (r.top < 160 || r.bottom > innerHeight - 6) d = r.top - 48; if (Math.abs(d) > 2) scrollBy({ top: d, behavior: 'smooth' });
        setTimeout(function () { var x = q1('.cb-x', fi); if (x && cur >= 0) x.focus({ preventScroll: true }); }, 900);
      } else if (fi.className.indexOf(cl) < 0) {
        /* la feuille change de place : elle s'efface, et revient là où elle ne gêne pas quand le voyage s'achève */
        fi.classList.add('cbt-ch'); setTimeout(function () { if (cur !== i) return; fi.className = cl + ' cbt-ch cbt-fx'; remplir(i); void fi.offsetWidth; fi.className = cl; }, 360);
      } else { fi.classList.add('cb-tr'); setTimeout(function () { if (cur === i) remplir(i); fi.classList.remove('cb-tr'); }, 300); }
      viser(i); details(i);
    }
    function fermer() { if (cur < 0) return; cur = -1; v.classList.remove('cbt-z'); repos(); details(-1); setTimeout(function () { if (cur < 0) fi.hidden = true; }, 900); }
    function pas(d) { if (cur >= 0) ouvrir((cur + d + N) % N); }
    q1('.cb-x', fi).addEventListener('click', function (e) { e.stopPropagation(); fermer(); }); q1('.cb-pr', fi).addEventListener('click', function (e) { e.stopPropagation(); pas(-1); }); q1('.cb-su', fi).addEventListener('click', function (e) { e.stopPropagation(); pas(1); });
    fi.addEventListener('click', function (e) { e.stopPropagation(); });
    addEventListener('keydown', function (e) { if (cur < 0) return; if (e.key === 'Escape') fermer(); if (e.key === 'ArrowRight') pas(1); if (e.key === 'ArrowLeft') pas(-1); });
    function taille() { pl.classList.add('cbt-sans'); if (cur >= 0) viser(cur); else repos(); void pl.offsetWidth; pl.classList.remove('cbt-sans'); }
    addEventListener('resize', taille); taille();
    /* le tableau entre en glissant quand on arrive */
    function arrive() { var r = sc.getBoundingClientRect(), vh = innerHeight; if (r.top < vh * .74 && r.bottom > 0) { el.classList.add('cbt-la'); if (r.top < vh * .5) charger(); } else if (r.top > vh * 1.05) el.classList.remove('cbt-la'); }
    addEventListener('scroll', arrive, { passive: true }); arrive(); compte();
    window.CT_OUVRIR = function (k) { T.forEach(function (t, i) { if (t[0] === k) ouvrir(i); }); }; window.CT_FERMER = fermer; window.CT_PAS = pas; window.CT_LA = function (b) { el.classList.toggle('cbt-la', !!b); };
    window.CT_POINT = function (k) { var r = pl.getBoundingClientRect(), t = T.filter(function (t) { return t[0] === k; })[0]; return [r.left + t[1] / PW * r.width, r.top + t[2] / PH * r.height]; };
  }

  window.CB_ESSAIS = function (B) { var f = { '4': tableau }[B.V]; if (f) f(B); };
})();
