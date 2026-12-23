/* Le cabinet de curiosités : d'autres orientations (propositions du 21 décembre 2026). Montées par cabinet.js quand ?cb= vaut 4, 5 ou 6 ;
   rien ne s'exécute sans cela. Styles : cabinet-essais.css.
   ?cb=a, b, c : l'armoire, la devinette et l'étagère dessinée réunies (demande du 22 décembre 2026), le tableau ayant sa propre partie juste avant.
         a la collection : l'armoire et l'étagère côte à côte ; un tiroir s'ouvre sur une curiosité vue de très près, reconnue elle va se poser sur l'étagère.
         b l'armoire au centre : elle mène à la devinette ou à l'étagère. c la devinette ouvre la partie, puis l'objet se range dans l'armoire.
   ?cb=u tout en un (demande du 22 décembre au soir) : l'armoire seule, ses tiroirs s'ouvrent un à un ; on en choisit un au hasard, la curiosité en jaillit
         jusqu'au très gros plan, avec sa question ; « Tout voir » montre l'étagère dessinée ; un clic sur un objet donne sa définition, une seule à la fois. Voir enUn().
         ?ds=1, 2, 3 : l'étagère améliorée (propositions du 23 décembre 2026), voir etagere().
   ?cb=6 devinez : on arrive le nez sur une curiosité, en très gros plan. « Qu'est-ce que c'est ? » : trois réponses, on peut reculer d'un pas
         ou donner sa langue au chat ; puis la caméra recule jusqu'à l'objet entier et la feuille de calque dit ce que c'est.
         Images : cabinet/<clef>-x.webp (détourages en pleine résolution).
   ?cb=5 les suspendus : douze bijoux pendent par un fil aux lettres du grand mot et se balancent, cinq objets sont posés au sol.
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

  /* le tableau quand il a sa propre partie (?cb=a, b, c) */
  var UI4P = {
    fr: { w: 'Voyage', l: 'Voyage dans un tableau', e: 'Histoire de l\'art et joaillerie', h: 'dans un tableau', i: 'Bruges, 1449, chez un orfèvre. Promenez la loupe, puis entrez dans le tableau par le détail qui vous attire.', it: 'Bruges, 1449, chez un orfèvre. Entrez dans le tableau par le détail qui vous attire.', n: 'Étape {i} sur {n}' },
    en: { w: 'Voyage', l: 'Voyage into a painting', e: 'Art history and jewellery', h: 'into a painting', i: 'Bruges, 1449, at a goldsmith\'s. Move the lens around, then enter the painting through the detail that draws you.', it: 'Bruges, 1449, at a goldsmith\'s. Enter the painting through the detail that draws you.', n: 'Stop {i} of {n}' }
  };
  function partieTableau(B) {
    var v = document.createElement('div'), p = UI4P[B.L], U = {}, b = {}; v.className = 'bk vtb';
    if (window.TB_MONTE) { B.v.before(v); if (window.TB_MONTE(v, B)) return; v.className = 'bk vtb'; }                       /* ?tb=1, 2, 3 : le tableau en relief (tableau.js) */
    v.innerHTML = '<div class="st"><h2 class="mj" aria-label="' + B.esc(p.l) + '">' + p.w.toUpperCase().split('').map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</h2></div><div class="cb-wr"></div>';
    B.v.before(v); Object.keys(B).forEach(function (k) { b[k] = B[k]; }); b.v = v; b.wr = B.q1('.cb-wr', v);
    b.kz = function () { return v.getBoundingClientRect().width / v.offsetWidth || 1; };
    Object.keys(UI4[B.L]).forEach(function (k) { U[k] = p[k] || UI4[B.L][k]; }); tableau(b, U);
  }

  window.CT_DATA = { T: T, POSE: POSE };
  function tableau(B, U) {
    var v = B.v, q1 = B.q1, $ = B.$, esc = B.esc, nb = B.nb, ty = B.ty, L = B.L, u = {}, N = T.length;
    U = U || UI4[L]; Object.keys(U).forEach(function (k) { u[k] = ty(U[k]); if (L === 'fr') u[k] = nb(u[k]); });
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

  /* ═════════ ?cb=5 · les suspendus ═════════
     Comme dans les cabinets du XVIe siècle, où les curiosités pendaient du plafond : douze bijoux pendent par un fil aux lettres du grand mot,
     cinq pierres et objets sont posés au sol. Les suspendus se balancent ; la souris les pousse en passant, on peut les tirer et les lâcher,
     et la page qui défile fait courir un souffle. Un clic ouvre la fiche (celle de cabinet.js). */
  /* les suspendus : clef, lettre du mot (0 = C … 6 = T), place dans la largeur de la lettre, trait d'où part le fil (h = le plus haut, b = le plus bas),
     longueur du fil et hauteur de l'objet (unités de la une), point d'accroche sur l'objet (fractions de sa largeur et de sa hauteur),
     et l'angle dont il penche pour que son poids tombe sous le fil (le crâne pend par son anneau, qui n'est pas au milieu) */
  var S5 = [
    ['tigre', 0, .5, 'b', 150, 205, .481, 0, 2.7], ['maison', 1, .08, 'b', 372, 150, .521, 0, -2], ['amants', 1, .35, 'b', 84, 250, .503, 0, 0], ['crane', 1, .95, 'b', 290, 160, .304, 0, 17.9],
    ['neptune', 2, .55, 'b', 44, 232, .542, 0, -.9], ['oeil', 3, .5, 'b', 200, 188, .513, 0, -.8], ['agate', 4, .05, 'b', 402, 150, .491, 0, .8], ['noix', 4, .5, 'b', 96, 196, .495, 0, 1.2],
    ['grenouille', 4, .8, 'b', 262, 122, .514, .036, 0], ['labret', 5, .4, 'b', 60, 150, .521, .109, 0], ['tete', 5, .7, 'b', 390, 142, .618, 0, -9.6], ['berlin', 6, .5, 'b', 150, 250, .543, 0, -4.4]
  ];
  /* les posés : clef, centre (unités depuis le bord gauche de la colonne), hauteur, côté d'où ils entrent */
  var P5 = [['pyrite', 92, 178, -1], ['araignees', 372, 166, -1], ['paesina', 684, 108, -1], ['goa', 968, 148, 1], ['pallasite', 1212, 172, 1]];
  var SOL5 = 742;                                                                       /* le sol, sous la ligne de base du mot */
  var UI5 = {
    fr: { i: 'Douze curiosités pendent aux lettres, cinq sont posées. Poussez-les, tirez-les, lâchez-les : un clic dit ce que c\'est.', c: 'Objets : The Metropolitan Museum of Art, New York, et Wikimedia Commons.' },
    en: { i: 'Twelve curiosities hang from the letters, five stand below. Push them, pull them, let them go: a click tells you what they are.', c: 'Objects: The Metropolitan Museum of Art, New York, and Wikimedia Commons.' }
  };

  function suspendus(B) {
    var v = B.v, q1 = B.q1, $ = B.$, esc = B.esc, nb = B.nb, ty = B.ty, L = B.L, O = B.O, IX = B.IX, D = B.D, mj = B.mj, u = {};
    Object.keys(UI5[L]).forEach(function (k) { u[k] = ty(UI5[L][k]); if (L === 'fr') u[k] = nb(u[k]); });
    function lab(k) { var t = B.tx(O[IX[k]]); return '<span class="cbs-eq"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></span>'; }
    function img(k) { var o = O[IX[k]]; return '<img src="' + D + k + '-s.webp" width="' + o[1] + '" height="' + o[2] + '" alt="" decoding="async" draggable="false">'; }
    /* les fils passent derrière le grand mot : ils sortent des lettres */
    var fl = document.createElement('div'); fl.className = 'cbs-fl'; fl.setAttribute('aria-hidden', 'true'); fl.innerHTML = S5.map(function () { return '<i></i>'; }).join(''); v.insertBefore(fl, v.firstChild);
    var el = document.createElement('div'); el.className = 'cbs';
    el.innerHTML = '<div class="cbs-sc">' + S5.map(function (s, i) { return '<div class="cbs-p" style="z-index:' + (s[4] > 200 ? 3 : 2) + '"><button type="button" class="cbs-o" data-k="' + s[0] + '" data-i="' + i + '" data-cb="1" aria-label="' + esc(B.tx(O[IX[s[0]]])[0]) + '">' + img(s[0]) + lab(s[0]) + '</button></div>'; }).join('') +
      P5.map(function (s) { return '<button type="button" class="cbs-o cbs-po" data-k="' + s[0] + '" data-cb="1" style="--c:' + s[3] + '" aria-label="' + esc(B.tx(O[IX[s[0]]])[0]) + '"><span class="cbs-om"></span>' + img(s[0]) + lab(s[0]) + '</button>'; }).join('') +
      '<span class="cbs-sol"></span></div><p class="cbs-in">' + esc(u.i) + '</p><p class="cb-cr">' + esc(u.c) + '</p>';
    B.wr.appendChild(el);
    var sc = q1('.cbs-sc', el), fils = $('i', fl), bo = $('.cbs-p', sc), po = $('.cbs-po', sc), la = false, tenu = false, vu = false, t0 = 0, raf = 0, pris = null, sx = 0, sy = 0, lastY = scrollY, U = 1;
    var G = 1500, Z = .028;
    var P = S5.map(function (s, i) { var o = O[IX[s[0]]]; return { k: s[0], i: i, li: s[1], fx: s[2], tr: s[3], L0: s[4], h0: s[5], hx: s[6], hy: s[7], r0: s[8] * Math.PI / 180, ar: o[1] / o[2], a: 0, w: 0, b: 0, bw: 0, s: 0, t1: 0, tenu: 0, x: 0, y: 0, f: .5 + (i * 37 % 10) / 14, ph: i * 1.7, f2: fils[i], p: bo[i], o: q1('.cbs-o', bo[i]) }; });
    B.source = function (k) { return q1('.cbs-o[data-k="' + k + '"] img', sc); };
    function kz() { return B.kz(); }
    /* où est l'encre de chaque lettre : on la redessine pour savoir de quel trait part le fil */
    function encre(le, fx, tr, by) {
      var st = getComputedStyle(le), fs = parseFloat(st.fontSize), w = Math.ceil(le.offsetWidth), hh = Math.ceil(fs * 1.3), c = document.createElement('canvas'), x = Math.max(0, Math.min(w - 1, Math.round(fx * w)));
      c.width = w; c.height = hh; var g = c.getContext('2d'); g.font = st.fontStyle + ' ' + st.fontWeight + ' ' + fs + 'px ' + st.fontFamily; g.textBaseline = 'alphabetic'; g.fillText(le.textContent, 0, fs);
      var d; try { d = g.getImageData(x, 0, 1, hh).data; } catch (e) { return null; }
      var runs = [], y0 = -1; for (var y = 0; y < hh; y++) { var on = d[y * 4 + 3] > 120; if (on && y0 < 0) y0 = y; if (!on && y0 >= 0) { runs.push([y0, y]); y0 = -1; } } if (y0 >= 0) runs.push([y0, hh]);
      if (!runs.length) return null; var r = tr === 'h' ? runs[0] : runs[runs.length - 1]; return by - fs + (r[1] - r[0] > 12 ? r[1] - 6 : (r[0] + r[1]) / 2);      /* le fil part de l'intérieur du trait, près de son bord bas */
    }
    function mesure() {
      var k = kz(), a = v.getBoundingClientRect(), le = $('i', mj), pr = document.createElement('span'); if (le.length < 7) return;
      pr.style.cssText = 'display:inline-block;width:0;height:0'; le[0].appendChild(pr); var by = (pr.getBoundingClientRect().bottom - a.top) / k; le[0].removeChild(pr);
      var col = mj.getBoundingClientRect(); U = col.width / k / 1284; var cx = (col.left - a.left) / k;
      sc.style.height = '0px'; var s0 = sc.getBoundingClientRect(), stx = (s0.left - a.left) / k, sty = (s0.top - a.top) / k;
      sc.style.height = Math.max(120, by + SOL5 * U - sty) + 'px'; sx = stx; sy = sty;
      P.forEach(function (p) { var r = le[p.li].getBoundingClientRect(), x = (r.left - a.left) / k + p.fx * r.width / k, y = encre(le[p.li], p.fx, p.tr, by); if (y == null) y = by - 4;
        p.x = x; p.y = y; p.L = p.L0 * U; p.h = p.h0 * U; p.wd = p.h * p.ar; p.le = p.L + p.h * .5;
        p.f2.style.left = x + 'px'; p.f2.style.top = y + 'px'; p.p.style.left = (x - stx) + 'px'; p.p.style.top = (y - sty) + 'px';
        p.o.style.width = p.wd + 'px'; p.o.style.height = p.h + 'px'; p.o.style.left = (-p.hx * p.wd) + 'px'; p.o.style.top = (-p.hy * p.h) + 'px'; p.o.style.transformOrigin = (p.hx * 100) + '% ' + (p.hy * 100) + '%'; p.w0 = Math.sqrt(G / Math.max(60, p.le)); });
      P5.forEach(function (s, i) { var o = O[IX[s[0]]], h = s[2] * U, w = h * o[1] / o[2], b = po[i]; b.style.width = w + 'px'; b.style.height = h + 'px'; b.style.left = (cx - stx + s[1] * U - w / 2) + 'px'; });
      dessine();
    }
    function dessine() { P.forEach(function (p) { var l = p.L * (.12 + .88 * p.s);
      p.f2.style.height = l + 'px'; p.f2.style.transform = 'rotate(' + (-p.a) + 'rad)'; p.f2.style.opacity = p.s > 0 ? 1 : 0;
      p.p.style.transform = 'rotate(' + (-p.a) + 'rad)'; p.o.style.transform = 'translateY(' + l + 'px) rotate(' + (p.r0 - p.b) + 'rad)'; p.o.style.opacity = Math.min(1, p.s * 3.2); p.o.style.setProperty('--r', (p.a + p.b - p.r0) + 'rad'); }); }
    function pas(t) {
      raf = 0; var dt = Math.min(.034, Math.max(.001, (t - t0) / 1000)); t0 = t;
      P.forEach(function (p) {
        if (la && p.s < 1) { if (!p.t1) p.t1 = t + p.i * 85; var q = Math.max(0, Math.min(1, (t - p.t1) / 1500)); p.s = 1 - Math.pow(1 - q, 3); }
        if (pris !== p) { var w0 = p.w0, m = w0 * 1.02, te = p.tenu > t; if (te) p.w *= Math.pow(.0004, dt);
          p.w += (-w0 * w0 * Math.sin(p.a) * (te ? .12 : 1) - 2 * Z * w0 * p.w + .016 * Math.sin(t / 1000 * p.f + p.ph)) * dt; p.w = Math.max(-m, Math.min(m, p.w)); p.a += p.w * dt;
          if (Math.abs(p.a) > 1.2) { p.a = p.a > 0 ? 1.2 : -1.2; p.w *= -.25; } }
        var c = -p.w * .085; p.bw += ((c - p.b) * 70 - p.bw * 9) * dt; p.b += p.bw * dt;
      });
      dessine(); if (vu) raf = requestAnimationFrame(pas);
    }
    function marche() { if (!raf && vu) { t0 = performance.now(); raf = requestAnimationFrame(pas); } }
    /* la souris qui passe pousse ce qu'elle touche */
    var mx = 0, my = 0, mt = 0, vx = 0;
    function pt(e) { var k = kz(), a = v.getBoundingClientRect(); return [(e.clientX - a.left) / k, (e.clientY - a.top) / k]; }
    sc.addEventListener('pointermove', function (e) {
      var q = pt(e), t = performance.now(), d = Math.max(8, t - mt); vx = vx * .5 + (q[0] - mx) / d * 1000 * .5; mx = q[0]; my = q[1]; mt = t; if (pris || e.pointerType === 'touch') return;
      P.forEach(function (p) { if (p.s < 1) return; var l = p.L + p.h * .5, cx = p.x + l * Math.sin(p.a), cy = p.y + l * Math.cos(p.a), r = Math.max(p.wd, p.h) * .46, dx = mx - cx, dy = my - cy;
        if (dx * dx + dy * dy < r * r) { if (Math.abs(vx) > 430) { var cible = Math.max(-p.w0 * .8, Math.min(p.w0 * .8, vx / l)); p.w += (cible - p.w) * .16; } else p.tenu = t + 240; } });       /* vite, on le pousse ; doucement, on le retient du bout du doigt */
    });
    /* on peut aussi en tirer un et le lâcher ; sans bouger, c'est un clic : la fiche */
    P.forEach(function (p) { var x0 = 0, y0 = 0, bouge = false, a0 = 0, ta = 0;
      p.o.addEventListener('pointerdown', function (e) { if (e.button) return; pris = p; x0 = e.clientX; y0 = e.clientY; bouge = false; a0 = p.a; ta = performance.now(); try { p.o.setPointerCapture(e.pointerId); } catch (z) {} p.o.classList.add('cbs-pr'); });
      p.o.addEventListener('pointermove', function (e) { if (pris !== p) return; if (!bouge && Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) < 7) return; bouge = true;
        var q = pt(e), t = performance.now(), c = Math.max(-1.1, Math.min(1.1, Math.atan2(q[0] - p.x, Math.max(20, q[1] - p.y)))), n = p.a + (c - p.a) * .45, d = Math.max(8, t - ta) / 1000; p.w = p.w * .5 + (n - p.a) / d * .5; p.a = n; ta = t; });
      function fin(e) { if (pris !== p) return; pris = null; p.o.classList.remove('cbs-pr'); if (performance.now() - ta > 120) p.w = 0; if (!bouge && e.type === 'pointerup') { B.ouvrir(p.k); } }
      p.o.addEventListener('pointerup', fin); p.o.addEventListener('pointercancel', fin);
      p.o.addEventListener('click', function (e) { e.stopPropagation(); if (e.detail === 0) B.ouvrir(p.k); }); });
    po.forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); B.ouvrir(b.dataset.k); }); });
    /* la page qui défile fait courir un souffle */
    addEventListener('scroll', function () { var d = scrollY - lastY; lastY = scrollY; if (vu && la && Math.abs(d) > 1) P.forEach(function (p) { p.w += Math.max(-90, Math.min(90, d)) * .0009 * (.5 + (p.i * 53 % 10) / 10) * (p.i % 3 === 0 ? -1 : 1); }); arrive(); }, { passive: true });
    function arrive() { var r = sc.getBoundingClientRect(), vh = innerHeight; vu = r.bottom > -200 && r.top < vh + 200;
      if (!la && !tenu && r.top < vh * .62 && r.bottom > 0) { la = true; el.classList.add('cbs-la'); P.forEach(function (p, i) { p.s = 0; p.t1 = 0; p.a = (i % 2 ? -1 : 1) * (.16 + (i * 29 % 10) / 60); p.w = 0; }); }
      else if (la && r.top > vh * 1.05) { la = false; el.classList.remove('cbs-la'); P.forEach(function (p) { p.s = 0; p.t1 = 0; }); dessine(); }
      marche(); }
    var tm = 0; function refaire() { clearTimeout(tm); tm = setTimeout(function () { mesure(); arrive(); }, 60); }
    addEventListener('resize', refaire); addEventListener('load', refaire); if (document.fonts && document.fonts.ready) document.fonts.ready.then(refaire);
    mesure(); arrive();
    window.CS_LA = function (b) { tenu = !b; if (!b) { la = false; el.classList.remove('cbs-la'); P.forEach(function (p) { p.s = 0; p.t1 = 0; }); dessine(); } else arrive(); };
    window.CS_POINT = function (k) { var p = P.filter(function (p) { return p.k === k; })[0], a = v.getBoundingClientRect(), z = kz(); if (!p) { var b = q1('.cbs-po[data-k="' + k + '"]', sc).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; } var l = p.L + p.h * .5; return [a.left + (p.x + l * Math.sin(p.a)) * z, a.top + (p.y + l * Math.cos(p.a)) * z]; };
    window.CS_ETAT = function () { return P.map(function (p) { return [p.k, Math.round(p.x), Math.round(p.y), Math.round(p.L), +p.a.toFixed(3), +p.s.toFixed(2)]; }); };
  }

  /* ═════════ ?cb=6 · devinez ═════════ */
  /* clef, point visé (fractions de l'image), pixels d'image par pixel d'écran au plus près (sur un écran de 1626), les trois réponses, la bonne, largeur de l'image <clef>-x.webp.
     Quinze des dix-sept curiosités : les photographies de la grenouille automate et des cubes de pyrite sont trop petites pour un gros plan. */
  var D6 = [
    ['oeil', .535, .553, .78, { fr: ['L\'enseigne d\'un oculiste', 'Un talisman contre le mauvais œil', 'Le portrait d\'un être aimé, réduit à son regard'], en: ['An oculist\'s shop sign', 'A charm against the evil eye', 'The portrait of a loved one, reduced to a gaze'] }, 2, 2247],
    ['noix', .5, .265, .82, { fr: ['Un moule à hosties', 'Une boule de buis pour prier', 'Le pommeau d\'une crosse d\'évêque'], en: ['A mould for communion wafers', 'A boxwood ball to pray with', 'The knob of a bishop\'s crozier'] }, 1, 2413],
    ['pallasite', .66, .6, .8, { fr: ['Une tranche de météorite', 'Un vitrail miniature', 'De l\'ambre pris dans du plomb'], en: ['A slice of meteorite', 'A miniature stained-glass window', 'Amber caught in lead'] }, 0, 1876],
    ['araignees', .5, .3, .75, { fr: ['Le couvercle d\'une boîte à poisons', 'Une boucle de ceinture', 'Un bijou de nez, qui cachait la bouche'], en: ['The lid of a poison box', 'A belt buckle', 'A nose ornament that hid the mouth'] }, 2, 3329],
    ['agate', .6, .62, .75, { fr: ['Une pierre gravée : le ciel était déjà dans l\'agate', 'Une peinture sur porcelaine', 'Un coquillage sculpté'], en: ['A carved stone: the sky was already in the agate', 'A painting on porcelain', 'A carved shell'] }, 0, 1611],
    ['crane', .47, .44, .8, { fr: ['Une tabatière', 'Une montre', 'Le pommeau d\'une canne de médecin'], en: ['A snuffbox', 'A watch', 'The knob of a physician\'s cane'] }, 1, 1913],
    ['goa', .8, .72, .66, { fr: ['Un brûle-parfum', 'Un encrier de voyage', 'L\'écrin d\'un remède que l\'on râpait dans sa boisson'], en: ['An incense burner', 'A travelling inkwell', 'The case of a remedy that was scraped into a drink'] }, 2, 3286],
    ['paesina', .5, .52, .58, { fr: ['Un paysage peint sur pierre', 'Une pierre que personne n\'a peinte', 'Du bois fossile'], en: ['A landscape painted on stone', 'A stone nobody painted', 'Fossil wood'] }, 1, 1782],
    ['labret', .66, .25, .85, { fr: ['Un bijou de lèvre', 'Une épingle à cheveux', 'Un crochet de ceinture'], en: ['A lip ornament', 'A hairpin', 'A belt hook'] }, 0, 2718],
    ['maison', .62, .58, .7, { fr: ['Un reliquaire de poche', 'Une boîte à senteurs', 'Une bague de mariage'], en: ['A pocket reliquary', 'A scent box', 'A wedding ring'] }, 2, 1204],
    ['neptune', .52, .63, .7, { fr: ['Un monstre taillé dans la nacre', 'Une perle irrégulière, devenue monstre marin', 'Un os de seiche émaillé'], en: ['A monster carved in mother-of-pearl', 'An irregular pearl turned sea monster', 'An enamelled cuttlebone'] }, 1, 1558],
    ['berlin', .5, .9, .7, { fr: ['De la dentelle laquée', 'Du jais de Whitby', 'De la fonte de fer, portée par patriotisme'], en: ['Lacquered lace', 'Whitby jet', 'Cast iron, worn out of patriotism'] }, 2, 2771],
    ['tigre', .48, .88, .7, { fr: ['Des dents de requin', 'Des griffes de tigre', 'De la corne de cerf'], en: ['Shark teeth', 'Tiger claws', 'Stag horn'] }, 1, 2544],
    ['amants', .5, .2, .66, { fr: ['Le grain d\'un chapelet : au dos, une tête de mort', 'Le manche d\'un éventail', 'Un flacon à sels'], en: ['A rosary bead: on the back, a death\'s head', 'The handle of a fan', 'A smelling-salts bottle'] }, 0, 1042],
    ['tete', .5, .63, .65, { fr: ['Une pièce d\'échecs', 'Le bouchon d\'un flacon', 'Un pendentif de verre, porté contre le mauvais sort'], en: ['A chess piece', 'A bottle stopper', 'A glass pendant worn against bad luck'] }, 2, 1407]
  ];
  var UI6 = {
    fr: { l: 'Devinez la curiosité', no: 'Curiosité {i} sur {n}', q: 'Qu\'est-ce que c\'est ?', ai: 'Vous avez le nez sur une curiosité. Promenez la souris pour regarder autour, puis répondez.', at: 'Vous avez le nez sur une curiosité. À vous de dire laquelle.',
      rc: 'Reculer d\'un pas', ch: 'Je donne ma langue au chat', ok: 'Bien vu, et de tout près.', ok2: 'Bien vu, avec un peu de recul.', ko: 'Ce n\'était pas cela.', ab: 'Voici ce que c\'était.',
      sv: 'Curiosité suivante', re: 'Recommencer', sc: 'Reconnues : {a} sur {b}', fin: 'C\'était la dernière.' },
    en: { l: 'Guess the curiosity', no: 'Curiosity {i} of {n}', q: 'What is it?', ai: 'You are nose to nose with a curiosity. Move the mouse to look around, then answer.', at: 'You are nose to nose with a curiosity. Tell us what it is.',
      rc: 'Step back', ch: 'I give up', ok: 'Well spotted, and from up close.', ok2: 'Well spotted, from a step back.', ko: 'Not quite.', ab: 'Here is what it was.',
      sv: 'Next curiosity', re: 'Start again', sc: 'Recognised: {a} of {b}', fin: 'That was the last one.' }
  };

  /* R (facultatif) : la devinette est une couche posée sur l'armoire. { q, ai, at : ses mots ; rg : le bouton qui la quitte ; debut : elle ouvre la partie ;
     suite(n) : la suivante ; trouve(k) : une réponse est donnée ; quitte(k, rect) : on s'en va, rect = la place de l'objet à l'écran, ou null } */
  /* la zone de chaque curiosité donnée en plus fin par <clef>-n.webp : gauche, haut, largeur, hauteur, en parts de l'image entière */
  var NET = {agate:[0.0,0.34897,0.95407,0.58041],amants:[0.0,0.05779,0.98177,0.30464],araignees:[0.18444,0.09568,0.48693,0.43796],berlin:[0.14616,0.73333,0.54601,0.26667],crane:[0.0,0.18085,0.78829,0.5555],goa:[0.51856,0.46145,0.43427,0.53855],grenouille:[0.0,0.08636,0.73546,0.8875],labret:[0.22185,0.0,0.67586,0.53856],maison:[0.0,0.29828,1.0,0.60402],neptune:[0.0,0.47687,0.862,0.32844],noix:[0.02404,0.09055,0.73436,0.37405],oeil:[0.04895,0.37565,0.74989,0.38019],paesina:[0.04433,0.0,0.70314,1.0],pallasite:[0.0629,0.19317,0.92164,0.80683],pyrite:[0.0,0.09524,0.99415,0.56694],tete:[0.0,0.36788,0.85146,0.56189],tigre:[0.09473,0.65696,0.59473,0.34304]};
  function devinez(B, R) {
    var v = B.v, q1 = B.q1, $ = B.$, esc = B.esc, nb = B.nb, ty = B.ty, ex = B.ex, L = B.L, O = B.O, IX = B.IX, D = B.D, N = D6.length, u = {};
    Object.keys(UI6[L]).forEach(function (k) { u[k] = ty(UI6[L][k]); if (L === 'fr') u[k] = nb(u[k]); });
    if (R) ['q', 'ai', 'at', 'ch', 'sv', 'rg'].forEach(function (k) { u[k] = ty(R[k]); if (L === 'fr') u[k] = nb(u[k]); });
    function mots(d) { return d[4][L].map(function (s) { s = ty(s); return L === 'fr' ? nb(s) : s; }); }
    var mm = window.matchMedia, calme = !!(mm && mm('(prefers-reduced-motion: reduce)').matches), doigt = !!(mm && mm('(hover: none)').matches);
    /* le gros plan est dessiné sur une toile qui couvre tout le bloc, devant le grand mot */
    var cv = document.createElement('canvas'); cv.className = 'cbd-cv'; cv.setAttribute('aria-hidden', 'true'); if (R) v.appendChild(cv); else v.insertBefore(cv, B.wr); var g = cv.getContext('2d');
    var el = document.createElement('div'); el.className = R ? 'cbd cbd-su' : 'cbd';
    el.innerHTML = '<div class="cbd-zo"></div><div class="cbd-fi" role="group" aria-label="' + esc(u.l) + '"><div class="cb-fe"></div>' + (R ? '<button type="button" class="cb-x" aria-label="' + esc(L === 'fr' ? 'Fermer' : 'Close') + '"></button>' : '') + '<div class="cbd-in">' +
      '<div class="cbd-a"><p class="cb-no"></p><h3 class="cbd-q">' + u.q.split('|').map(function (l) { return '<span>' + esc(l) + '</span>'; }).join(' ') + '</h3><p class="cbd-ai">' + esc(doigt ? u.at : u.ai) + '</p><div class="cbd-re"></div><p class="cbd-ou"><button type="button" class="cbd-rc">' + esc(u.rc) + '</button><button type="button" class="cbd-ch">' + esc(u.ch) + '</button></p></div>' +
      '<div class="cbd-b" aria-live="polite"><p class="cb-no"></p><p class="cbd-ve"></p><h3></h3><p class="cb-ac"></p><p class="cb-ex"></p><p class="cb-me"></p><p class="cb-ph"></p><p class="cbd-nx">' + (R ? '<button type="button" class="cbd-rg">' + esc(u.rg) + '</button>' : '') + '<button type="button" class="cbd-sv"></button><span class="cbd-sc"></span></p></div>' +
      '</div></div>';
    (R ? v : B.wr).appendChild(el);
    if (v.parentElement && v.parentElement.classList.contains('nv')) v.parentElement.style.zIndex = '20';      /* la feuille de la partie précédente ne passe pas sur le gros plan */
    var fi = q1('.cbd-fi', el), ca = q1('.cbd-a', el), cb = q1('.cbd-b', el), zo = q1('.cbd-zo', el), re = q1('.cbd-re', el);
    var W = 0, Hb = 0, K = 1, Uw = 1, tel = false, AX = 0, AY = 0, RX = 0, RY = 0, RW = 1, RH = 1;
    var n = 0, ph = 0, t = 0, tT = 0, lv = 0, lvT = 0, en = 0, pan = { x: 0, y: 0 }, vise = { x: 0, y: 0 }, sur = false, cur = null, old = null, IM = {}, sale = true, vu = false, raf = 0, t0 = 0, tenu = !!(R && !R.debut), pre = false, joue = 0, trouve = 0, dep = null;
    var T_REC = calme ? .01 : 2.3, T_ENT = calme ? .01 : R ? .8 : 1.5, T_OLD = calme ? .01 : .6;

    /* les images : <clef>-l (1400) arrive vite, <clef>-x (pleine résolution) sert de près */
    function charge(i) { var d = D6[i], k = d[0], o = O[IX[k]]; if (IM[k]) return IM[k];
      var m = IM[k] = { k: k, d: d, o: o, n: null, nq: 0, iw: d[6], ih: d[6] * o[2] / o[1], l: new Image(), x: new Image(), lok: false, xok: false, t0: performance.now() };
      m.l.onload = function () { m.lok = true; sale = true; marche(); };
      m.x.onload = function () { function f() { m.xok = true; sale = true; marche(); if (!doigt) fine(m); } if (m.x.decode) m.x.decode().then(f, f); else f(); };
      m.l.src = D + k + '-l.webp'; if (doigt) apporte(m); else nette(m); return m; }
    /* <clef>-n : la zone qu'on voit de près, en deux fois plus fin (voir outils/hdef.py) ; elle se fond dans l'image dès qu'elle est prête.
       Sur ordinateur elle arrive après la pleine résolution. Au téléphone elle passe avant : téléchargée dès le toucher, décodée seulement une fois
       le gros plan en place, car décoder pendant l'ouverture la ferait saccader ; tout est rendu quand on s'en va */
    function apporte(m) { if (!m.n && NET[m.k]) { m.n = new Image(); m.n.src = D + m.k + '-n.webp'; } }
    function fine(m, puis) { apporte(m); var i = m.n; if (!i) { if (puis) puis(); return; } function f() { if (m.n === i && i.naturalWidth) { m.nok = true; sale = true; marche(); } if (puis) puis(); }
      if (i.decode) i.decode().then(f, f); else if (i.complete) f(); else i.onload = f; }
    function nette(m) { function x() { if (IM[m.k] === m && !m.x.src) m.x.src = D + m.k + '-x.webp'; } if (doigt) { if (!m.nok) fine(m, x); } else x(); }
    function rend(m) { if (!doigt || !m) return; if (m.n) { m.n.onload = null; m.n.removeAttribute('src'); m.n = null; m.nok = false; } m.x.onload = null; m.x.removeAttribute('src'); delete IM[m.k]; }
    /* la caméra : t = 0 le nez dessus, t = 1 l'objet entier posé à côté de la feuille ; le point visé glisse de l'un à l'autre pendant que l'échelle décroît */
    function ee(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
    function elan() { return en * en * (3 - 2 * en); }
    function lucarne() { var z = elan(); g.beginPath(); g.arc(dep.x + (AX - dep.x) * z, dep.y + (AY - dep.y) * z, dep.w * .6 + (Math.hypot(W, Hb) - dep.w * .6) * z * z, 0, 7); g.clip(); }
    function cam(m) { var d = m.d, e = ee(t), sM = Uw / d[3] * Math.pow(.6, lv), sR = Math.min(RW / m.iw, RH / m.ih), q = 1 - Math.pow(1 - en, 3);
      var s = Math.exp(Math.log(sM) * (1 - e) + Math.log(sR) * e) * (1 + .22 * (1 - q)), ax = AX + pan.x * (1 - e), ay = AY + pan.y * (1 - e), bx = RX + (d[1] - .5) * m.iw * sR, by = RY + (d[2] - .5) * m.ih * sR, px = ax + (bx - ax) * e, py = ay + (by - ay) * e;
      /* sortie d'un tiroir (dep) : on est tout de suite de très près. La vue s'ouvre en rond depuis le tiroir (lucarne) ; l'objet entier n'apparaît jamais avant la réponse */
      if (dep && en < 1) { var z = elan(); s = sM * (1 + .1 * (1 - z)); px = dep.x + (ax - dep.x) * z; py = dep.y + (ay - dep.y) * z; }
      return { s: s, x: px - d[1] * m.iw * s, y: py - d[2] * m.ih * s }; }
    function image(m, c, al) {
      var q = m.nok && c.s * K > 1.05 ? m.nq : 0; if (q <= 0 || al <= 0) { toute(m, c, al); return; }
      var z = NET[m.k], x = c.x + z[0] * m.iw * c.s, y = c.y + z[1] * m.ih * c.s, w = z[2] * m.iw * c.s, h = z[3] * m.ih * c.s, b = 1 / K;
      if (q >= 1) { g.save(); g.beginPath(); g.rect(-9, -9, W + 18, Hb + 18); g.rect(x + b, y + b, w - 2 * b, h - 2 * b); g.clip('evenodd'); toute(m, c, al); g.restore(); } else toute(m, c, al);
      var fx = m.n.naturalWidth / w, fy = m.n.naturalHeight / h, x0 = Math.max(0, -x), y0 = Math.max(0, -y), x1 = Math.min(w, W - x), y1 = Math.min(h, Hb - y); if (x1 <= x0 || y1 <= y0) return;
      g.globalAlpha = al * q; g.drawImage(m.n, x0 * fx, y0 * fy, (x1 - x0) * fx, (y1 - y0) * fy, x + x0, y + y0, x1 - x0, y1 - y0); g.globalAlpha = 1; }
    function toute(m, c, al) {
      var im = m.xok ? m.x : m.lok ? m.l : null; if (!im || al <= 0) return;
      if (m.lok && c.s * m.iw * K <= m.l.naturalWidth * 1.12) im = m.l;                                          /* de loin, la petite image suffit et se réduit mieux */
      var fx = im.naturalWidth / m.iw, fy = im.naturalHeight / m.ih, x0 = Math.max(0, -c.x / c.s), y0 = Math.max(0, -c.y / c.s), x1 = Math.min(m.iw, (W - c.x) / c.s), y1 = Math.min(m.ih, (Hb - c.y) / c.s); if (x1 <= x0 || y1 <= y0) return;
      g.globalAlpha = al; g.drawImage(im, x0 * fx, y0 * fy, (x1 - x0) * fx, (y1 - y0) * fy, c.x + x0 * c.s, c.y + y0 * c.s, (x1 - x0) * c.s, (y1 - y0) * c.s); g.globalAlpha = 1; }
    function dessine() { sale = false; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(K, 0, 0, K, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
      if (old) { var q = Math.min(1, old.q), c = old.c, f = 1 - .12 * q * q; image(old.m, { s: c.s * f, x: RX - (RX - c.x) * f, y: RY - (RY - c.y) * f }, 1 - q); }                  /* celle qu'on quitte s'éloigne et s'efface */
      if (cur && ph >= 1 && en > 0) { g.save(); if (dep && en < 1) lucarne(); image(cur, cam(cur), Math.min(1, en * (dep ? 12 : 1.7))); g.restore(); } }
    function pas(now) {
      raf = 0; var dt = Math.min(.05, Math.max(.001, (now - t0) / 1000)), bouge = false; t0 = now;
      if (cur && ph >= 1) {
        if (en < 1 && (cur.xok || (cur.lok && (doigt || dep || now - cur.t0 > 2600)))) { en = Math.min(1, en + dt / T_ENT); bouge = true; if (en >= 1) nette(cur); }
        if (cur.nok && cur.nq < 1 && en >= 1) { cur.nq = Math.min(1, cur.nq + dt / .35); bouge = true; }
        if (t < tT) { t = Math.min(tT, t + dt / T_REC * (presse ? 3 : 1)); bouge = true; if (t >= 1) { cv.classList.add('cbd-pose'); if (presse) setTimeout(sortir, 0); } }
        if (Math.abs(lvT - lv) > .002) { lv += (lvT - lv) * (1 - Math.exp(-dt * 4.2)); bouge = true; }
        /* de près, la vue suit la souris ; sans elle, elle dérive lentement */
        var cx = 0, cy = 0; if (ph === 1 && !calme) { if (sur) { cx = vise.x; cy = vise.y; } else { cx = Math.sin(now / 5200) * 24 * Uw; cy = Math.cos(now / 6900) * 14 * Uw; } }
        if (Math.abs(cx - pan.x) + Math.abs(cy - pan.y) > .06) { var f = 1 - Math.exp(-dt * 4.2); pan.x += (cx - pan.x) * f; pan.y += (cy - pan.y) * f; if (t < 1) bouge = true; }
      }
      if (old) { old.q += dt / T_OLD; bouge = true; if (old.q >= 1) { if (old.m !== cur) { rend(old.m); delete IM[old.m.k]; } old = null; } }
      if (bouge || sale) dessine();
      if (vu && (bouge || (ph === 1 && !calme))) raf = requestAnimationFrame(pas);
    }
    function marche() { if (!raf && vu) { t0 = performance.now(); raf = requestAnimationFrame(pas); } }

    function geo() {
      var k = B.kz(), a = v.getBoundingClientRect(), dpr = window.devicePixelRatio || 1; W = a.width / k; Hb = a.height / k; Uw = W / 1626; tel = W < 760;
      dpr = Math.min(dpr, tel ? Math.min(3, Math.max(2, Math.sqrt(46e5 / (a.width * a.height)))) : 2); K = k * dpr;                      /* au téléphone, la densité réelle de l'écran, dans la limite de ce qu'une toile peut porter */
      var w = Math.round(W * K), h = Math.round(Hb * K); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      var f = fi.getBoundingClientRect(), col = B.mj.getBoundingClientRect();
      if (tel) { var hz = (zo.getBoundingClientRect().bottom - a.top) / k; AX = RX = W / 2; AY = RY = hz * .54; RW = W - 56; RH = hz * .78; Uw = W / 900; }
      else { var l0 = (f.right - a.left) / k, cd = (col.right - a.left) / k + 44 * Uw; AX = l0 + (W - l0) / 2; AY = Hb * .5; RX = l0 + (cd - l0) / 2; RY = Hb * .5; RW = Math.min(700 * Uw, cd - l0 - 60 * Uw); RH = Math.min(Hb * .76, 770 * Uw); }
      sale = true; }
    function hauteur() { fi.style.height = tel ? '' : (fi.classList.contains('cbd-rv') ? cb : ca).offsetHeight + 'px'; }

    /* la feuille : la question et ses trois réponses, puis l'explication */
    function numero(c) { q1('.cb-no', c).textContent = u.no.replace('{i}', n + 1).replace('{n}', N); }
    function remplirA() { numero(ca); re.innerHTML = mots(D6[n]).map(function (s, i) { return '<button type="button" class="cbd-r" data-i="' + i + '"><span>' + esc(s) + '</span></button>'; }).join(''); fi.classList.remove('cbd-dit', 'cbd-rv', 'cbd-max'); }
    function remplirB(i) { var d = D6[n], o = O[IX[d[0]]], tx = B.tx(o), fin = n === N - 1; numero(cb);
      q1('.cbd-ve', cb).textContent = i < 0 ? u.ab : i === d[5] ? (lvT > 0 ? u.ok2 : u.ok) : u.ko;
      q1('h3', cb).textContent = tx[0]; q1('.cb-ac', cb).textContent = tx[1]; q1('.cb-ex', cb).innerHTML = ex(tx[2]); q1('.cb-me', cb).innerHTML = ex(tx[3]).replace(/(\d) (cm|mm)\b/g, '$1\u00a0$2').replace(/ × /g, '\u00a0×\u00a0'); q1('.cb-ph', cb).textContent = (o[3] !== B.MET ? B.u.ph : '') + o[3] + '.';
      q1('.cbd-sv', cb).textContent = fin && !R ? u.re : u.sv; q1('.cbd-sc', cb).textContent = R ? '' : (fin ? u.fin + ' ' : '') + u.sc.replace('{a}', trouve).replace('{b}', joue); }
    function repondre(i) {
      if (ph !== 1 || en < .6) return; ph = 2; var d = D6[n], rb = $('.cbd-r', re); joue++; if (i === d[5]) trouve++; if (R) R.trouve(d[0]);
      if (i >= 0 && i !== d[5]) rb[i].classList.add('cbd-ko'); rb[d[5]].classList.add('cbd-ok'); fi.classList.add('cbd-dit'); remplirB(i);
      setTimeout(function () { tT = 1; lvT = lv; marche(); }, calme ? 0 : 560);                                    /* on voit sa réponse jugée, puis la caméra recule */
      setTimeout(function () { var dedans = fi.contains(document.activeElement); fi.classList.add('cbd-rv'); hauteur(); if (dedans) q1('.cbd-sv', cb).focus({ preventScroll: true }); }, calme ? 0 : 1250);
      if (R) { var ns = R.suite(n); q1('.cbd-sv', cb).hidden = ns < 0; if (ns >= 0) charge(ns); } else if (n + 1 < N) charge(n + 1);
    }
    function suivant() {
      if (ph !== 2 || t < 1) return; old = { m: cur, c: cam(cur), q: 0 }; cv.classList.remove('cbd-pose');
      if (R) n = Math.max(0, R.suite(n)); else if (n === N - 1) { n = 0; joue = 0; trouve = 0; } else n++;
      cur = charge(n); cur.t0 = performance.now(); t = tT = 0; lv = lvT = 0; en = 0; pan.x = pan.y = 0; ph = 1; remplirA(); hauteur(); marche();
    }
    re.addEventListener('click', function (e) { var b = e.target.closest('.cbd-r'); if (b) { e.stopPropagation(); repondre(+b.dataset.i); } });
    q1('.cbd-ch', el).addEventListener('click', function (e) { e.stopPropagation(); repondre(-1); });
    q1('.cbd-rc', el).addEventListener('click', function (e) { e.stopPropagation(); if (ph !== 1) return; lvT = Math.min(2, lvT + 1); if (lvT >= 2) fi.classList.add('cbd-max'); marche(); });
    q1('.cbd-sv', el).addEventListener('click', function (e) { e.stopPropagation(); suivant(); });
    v.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch' || calme) return; sur = true; if (ph !== 1) return;
      if (e.target.closest('.cbd-fi')) { vise.x = vise.y = 0; return; }                                          /* sur la feuille, la vue revient à son cadrage */
      var k = B.kz(), a = v.getBoundingClientRect(), x = (e.clientX - a.left) / k, y = (e.clientY - a.top) / k;
      vise.x = Math.max(-1, Math.min(1, (AX - x) / (W * .5))) * 250 * Uw; vise.y = Math.max(-1, Math.min(1, (AY - y) / (Hb * .5))) * 150 * Uw; });
    v.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') sur = false; });
    /* au doigt, on fait glisser l'image pour regarder autour ; un geste vertical continue de faire défiler la page (touch-action: pan-y) */
    var gl = null;
    zo.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'touch' || calme || ph !== 1) return; gl = { x: e.clientX, y: e.clientY, a: pan.x, b: pan.y }; });
    zo.addEventListener('pointermove', function (e) { if (!gl || e.pointerType !== 'touch') return; var k = B.kz(); sur = true; vise.x = Math.max(-1, Math.min(1, (gl.a + (e.clientX - gl.x) / k) / (300 * Uw))) * 300 * Uw; vise.y = Math.max(-1, Math.min(1, (gl.b + (e.clientY - gl.y) / k) / (180 * Uw))) * 180 * Uw; });
    ['pointerup', 'pointercancel'].forEach(function (n) { zo.addEventListener(n, function () { gl = null; }); });

    function arrive() { var r = v.getBoundingClientRect(), vh = innerHeight; vu = r.bottom > -100 && r.top < vh + 100;
      if (!pre && r.top < vh * 2.4) { pre = true; charge(0); }                                                    /* la première image se charge avant qu'on arrive */
      if (ph === 0 && !tenu && r.top < vh * .66 && r.bottom > 0) { cur = charge(0); cur.t0 = performance.now(); ph = 1; remplirA(); hauteur(); el.classList.add('cbd-la'); }
      marche(); }
    /* la couche s'ouvre sur une curiosité donnée, et se quitte en rendant l'objet là où il se trouve */
    function entrer(k, de) { dep = de || null; presse = false; sur = false; gl = null; D6.forEach(function (d, j) { if (d[0] === k) n = j; }); old = null; cv.classList.remove('cbd-pose'); cur = charge(n); cur.t0 = performance.now(); t = tT = 0; lv = lvT = 0; en = 0; pan.x = pan.y = 0; ph = 1; geo(); remplirA(); hauteur(); geo(); el.classList.add('cbd-la'); sale = true; marche(); }
    var presse = false;                                                                                         /* on a demandé à partir pendant que la caméra recule : elle se hâte, puis on part */
    function sortir() { if (ph < 1) return; var m = cur, k = D6[n][0], r = null; if (ph === 2) { if (t < .98) { presse = true; return; } var s = Math.min(RW / m.iw, RH / m.ih); r = { x: RX - m.iw * s / 2, y: RY - m.ih * s / 2, w: m.iw * s, h: m.ih * s }; }
      presse = false; tenu = true; ph = 0; el.classList.remove('cbd-la'); cv.classList.remove('cbd-pose'); if (r) en = 0; else { old = { m: m, c: cam(m), q: 0 }; en = 0; } if (r) rend(m); sale = true; marche(); R.quitte(k, r); }
    if (R) { q1('.cb-x', fi).addEventListener('click', function (e) { e.stopPropagation(); sortir(); }); q1('.cbd-rg', cb).addEventListener('click', function (e) { e.stopPropagation(); if (R.montre) R.montre(D6[n][0]); else sortir(); });
      v.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ph > 0) sortir(); }); }
    var tm = 0; function refaire() { clearTimeout(tm); tm = setTimeout(function () { geo(); hauteur(); geo(); arrive(); }, 60); }
    addEventListener('scroll', arrive, { passive: true }); addEventListener('resize', refaire); addEventListener('load', refaire); if (document.fonts && document.fonts.ready) document.fonts.ready.then(refaire);
    remplirA(); geo(); hauteur(); geo(); arrive();
    window.CD_REP = repondre; window.CD_SUIV = suivant; window.CD_RECUL = function () { q1('.cbd-rc', el).click(); };
    window.CD_ALLER = function (k) { D6.forEach(function (d, j) { if (d[0] === k) n = j; }); old = null; cv.classList.remove('cbd-pose'); cur = charge(n); cur.t0 = performance.now(); t = tT = 0; lv = lvT = 0; en = 0; ph = 1; remplirA(); hauteur(); el.classList.add('cbd-la'); sale = true; marche(); };
    window.CD_LA = function (b) { tenu = !b; if (!b) { ph = 0; en = 0; el.classList.remove('cbd-la'); sale = true; marche(); } else arrive(); };
    window.CD_ETAT = function () { return { n: n, k: D6[n][0], ph: ph, t: +t.toFixed(3), en: +en.toFixed(2), lv: +lv.toFixed(2), n1: cur ? cur.nq : 0, x: !!(cur && cur.xok), l: !!(cur && cur.lok), W: W, Hb: Hb, A: [AX, AY], R: [RX, RY, RW, RH], bon: D6[n][5], score: [trouve, joue] }; };
    return { entrer: entrer, sortir: sortir, el: el, charge: function (k) { var i = ordre(k); if (i >= 0) charge(i); },
      /* fait dès que la première image de k peut être montrée, ou au plus tard dans ms */
      pret: function (k, ms, fait) { var m = charge(ordre(k)), t1 = performance.now() + ms; (function voir() { if (m.lok || performance.now() > t1) fait(); else setTimeout(voir, 40); })(); } };
  }

  /* ═════════ ?cb=a, b, c · les trois réunis ═════════ */
  var UIR = {
    fr: { a: 'Que croyez-vous|voir ?', b: 'Sauriez-vous|la nommer ?', c: 'De si près,|que voyez-vous ?', ai: 'Promenez la souris pour regarder autour, puis choisissez.', at: 'À vous de choisir.', ch: 'Dites-le-moi', sv: 'Suivante',
      rga: 'La poser sur l\'étagère', rgb: 'La ranger dans l\'armoire', rgf: 'La voir dans l\'armoire',
      g: 'Ouvrez un tiroir', g2: 'Une curiosité vous y attend, vue de si près qu\'il faut la deviner.', d1: 'Une curiosité sur l\'étagère', d: '{n} curiosités sur l\'étagère', d2: 'Chacune vient s\'y poser dès que vous savez ce que c\'est.', d3: 'Cliquez sur l\'une d\'elles pour relire son histoire.', to: 'Tout dévoiler', ra: 'Tout ranger dans l\'armoire',
      nb: ['', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze', 'Treize', 'Quatorze', 'Quinze', 'Seize', 'Dix-sept'],
      cr: 'Cabinet de Melchior Baumgartner, Augsbourg, vers 1655–1659. Étagère dessinée par Thomas Chippendale, 1753. The Metropolitan Museum of Art, New York.' },
    en: { a: 'What do you think|you see?', b: 'Could you|name it?', c: 'So close,|what do you see?', ai: 'Move the mouse to look around, then choose.', at: 'It is for you to choose.', ch: 'Tell me', sv: 'Next',
      rga: 'Set it on the shelf', rgb: 'Put it back in the cabinet', rgf: 'See it in the cabinet',
      g: 'Open a drawer', g2: 'A curiosity awaits, seen so close that you have to guess.', d1: 'One curiosity on the shelf', d: '{n} curiosities on the shelf', d2: 'Each one settles there once you know what it is.', d3: 'Click one of them to read its story again.', to: 'Reveal them all', ra: 'Put them all away',
      nb: ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen'],
      cr: 'Cabinet by Melchior Baumgartner, Augsburg, ca. 1655–59. Shelf drawn by Thomas Chippendale, 1753. The Metropolitan Museum of Art, New York.' }
  };
  function uir(B) { var u = {}, a = UIR[B.L]; Object.keys(a).forEach(function (k) { u[k] = typeof a[k] === 'string' ? B.ty(a[k]) : a[k]; if (B.L === 'fr' && typeof a[k] === 'string') u[k] = B.nb(u[k]); }); return u; }
  var DOIGT = !!(window.matchMedia && matchMedia('(hover: none)').matches);
  /* le bas du menu : une partie s'arrête exactement là, jamais plus bas, pour que la fin de la partie précédente ne dépasse pas en un trait foncé */
  function sousMenu() { var m = document.querySelector('nav.glass-nav'), b = m ? m.getBoundingClientRect().bottom : 0; return b > 20 && b < 140 ? b : 48; }
  function poserHaut(v) { var d = Math.ceil(v.getBoundingClientRect().top - sousMenu()) + 1; if (Math.abs(d) > 1) scrollBy({ top: d, behavior: LENT ? 'auto' : 'smooth' }); }
  var LENT = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* un mouvement qui part d'une transformation et finit à une autre, puis ne laisse rien derrière lui */
  function vole(e, de, a, ms, fin) { var an = e.animate([{ transform: de }, { transform: a }], { duration: LENT ? 1 : ms, easing: 'cubic-bezier(.45,.05,.15,1)', fill: 'both' }); an.onfinish = function () { if (fin) fin(); an.cancel(); }; }
  /* le milieu d'un tiroir dans le bloc, mesuré sans la plongée (offset ne voit pas les transformations) */
  function milieu(B, k) { var mb = B.q1('.cb-v2 .cb-mb', B.v), b = B.q1('.cb-ti[data-k="' + k + '"]', mb), r = B.rel(mb.parentElement);
    return { x: r.x + mb.offsetLeft + b.offsetLeft + b.offsetWidth / 2, y: r.y + mb.offsetTop + b.offsetTop + b.offsetHeight / 2, w: b.offsetWidth, ox: b.offsetLeft + b.offsetWidth / 2, oy: b.offsetTop + b.offsetHeight / 2, mb: mb }; }
  /* on plonge dans le tiroir : l'armoire grandit autour de lui et s'efface, le gros plan prend sa place */
  function plonger(B, G, k) { var m = milieu(B, k); B.q1('.cb-ti[data-k="' + k + '"]', m.mb).classList.add('cb-op'); m.mb.style.transformOrigin = m.ox + 'px ' + m.oy + 'px'; B.v.classList.add('cb-jeu');
    poserHaut(B.v);
    setTimeout(function () { G.entrer(k); }, LENT ? 0 : 520); }
  function revenir(v) { v.classList.add('cb-ret'); v.classList.remove('cb-jeu'); setTimeout(function () { v.classList.remove('cb-ret'); }, 1700); }
  function ordre(k) { for (var i = 0; i < D6.length; i++) if (D6[i][0] === k) return i; return -1; }

  /* on quitte le gros plan : l'armoire revient, l'objet reconnu (r, sa place à l'écran) retourne dans son tiroir, qui se referme */
  function ranger(B, k, r, fin) {
    var v = B.v, m = milieu(B, k), b = B.q1('.cb-ti[data-k="' + k + '"]', m.mb); m.mb.style.transformOrigin = m.ox + 'px ' + m.oy + 'px'; void m.mb.offsetWidth; revenir(v); b.classList.add('cb-op');
    function fini() { b.classList.remove('cb-op'); fin(); }
    if (!r) { setTimeout(fini, 900); return; }
    var im = document.createElement('img'), s = m.w * .5 / r.w; im.className = 'cb-rv'; im.alt = ''; im.src = B.D + k + '-l.webp'; im.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;width:' + r.w + 'px;height:' + r.h + 'px'; v.appendChild(im);
    im.animate([{ opacity: 1 }, { opacity: 1, offset: .86 }, { opacity: 0 }], { duration: LENT ? 1 : 1500, fill: 'both' });
    vole(im, 'none', 'translate(' + (m.x - r.x - r.w * s / 2) + 'px,' + (m.y - r.y - r.h * s / 2) + 'px) scale(' + s + ')', 1500, function () { im.remove(); setTimeout(fini, 260); });
  }

  /* ───── ?cb=b et ?cb=c : l'armoire au centre ; c commence par la devinette ───── */
  function moyeu(B) {
    var u = uir(B), v = B.v, cab = B.cab, faits = {}, der = B.V === 'c' ? 0 : -1; partieTableau(B);
    function suite(n) { for (var i = 1; i <= D6.length; i++) { var j = (n + i) % D6.length; if (!faits[D6[j][0]]) return j; } return -1; }
    var G = devinez(B, { q: u[B.V], ai: u.ai, at: u.at, ch: u.ch, sv: u.sv, rg: u.rgb, debut: B.V === 'c', suite: suite, trouve: function (k) { faits[k] = 1; der = ordre(k); },
      quitte: function (k, r) { ranger(B, k, r, function () { cab.tenir(false); }); } });
    if (B.V === 'c') { v.classList.add('cb-jeu'); cab.tenir(true); }
    var tv = B.q1('.cb-tv', cab.el), jo = document.createElement('button'); jo.type = 'button'; jo.className = 'cb-bt cb-to cb-jo'; jo.textContent = u.jo; tv.insertBefore(jo, tv.firstChild);
    jo.addEventListener('click', function (e) { e.stopPropagation(); if (v.classList.contains('cb-chg') || v.classList.contains('cb-jeu')) return; var j = suite(der); if (j < 0) { faits = {}; j = 0; } if (B.cur() >= 0) B.fermer(); cab.tenir(true); plonger(B, G, D6[j][0]); });
    window.CR_JEU = function () { jo.click(); }; window.CR_SORTIR = G.sortir;
  }

  /* ───── ?cb=a : l'armoire et l'étagère côte à côte ; ce qu'on reconnaît passe de l'une à l'autre ───── */
  function collection(B) {
    var u = uir(B), v = B.v, q1 = B.q1, $ = B.$, la = { grenouille: 1, pyrite: 1 }, n0 = B.O.length; partieTableau(B);   /* ces deux-là n'ont pas de gros plan : elles attendent déjà sur l'étagère */
    var va = document.createElement('div'); va.className = 'cb-va'; B.wr.appendChild(va);
    var cab = B.vueCabinet(B, false, true), eta = B.vueEtagere(B, false); va.appendChild(cab.el); va.appendChild(eta.el);
    var ba = document.createElement('div'); ba.className = 'cb-vb';
    ba.innerHTML = '<div class="cb-vg"><b>' + B.esc(u.g) + '</b><span>' + B.esc(u.g2) + '</span></div><div class="cb-vd" aria-live="polite"><b></b><span></span></div><p class="cb-tv"><button type="button" class="cb-bt"></button></p><p class="cb-cr">' + B.esc(u.cr) + '</p>';
    B.wr.appendChild(ba);
    var bt = q1('.cb-bt', ba), dd = q1('.cb-vd', ba), sur = '', jeu = false, occupe = false;
    function obj(k) { return q1('.cb-o[data-k="' + k + '"]', eta.sc); }
    function nombre() { return Object.keys(la).length; }
    function dire() { var n = nombre(), t = sur && B.tx(B.O[B.IX[sur]]); q1('b', dd).textContent = t ? t[0] : n === 1 ? u.d1 : u.d.replace('{n}', u.nb[n]); q1('span', dd).textContent = t ? t[1] : n > 2 ? u.d3 : u.d2; bt.textContent = n === n0 ? u.ra : u.to; }
    B.O.forEach(function (o) { if (!la[o[0]]) obj(o[0]).classList.add('cb-abs'); });
    B.source = function (k) { return q1('img', obj(k)); }; B.absent = function (k) { return !la[k]; };
    function poser(k, de, ms, fin) { la[k] = 1; dire(); var o = obj(k); o.classList.remove('cb-abs'); if (innerWidth < 760 || !de) { if (fin) fin(); return; }
      var r = B.rel(o), s = de.w / r.w; o.classList.add('cb-vole'); o.style.transformOrigin = '0 0'; q1('img', o).src = B.D + k + '-l.webp';
      vole(o, 'translate(' + (de.x - r.x) + 'px,' + (de.y - r.y) + 'px) scale(' + s + ')', 'none', ms, function () { o.classList.remove('cb-vole'); o.style.transformOrigin = ''; if (fin) fin(); }); }
    function depuis(k) { var m = milieu(B, k), r = B.rel(obj(k)), w = Math.min(m.w * .5, 40); return { x: m.x - w / 2, y: m.y - w * r.h / r.w / 2, w: w }; }
    function suite(n) { for (var i = 1; i <= D6.length; i++) { var j = (n + i) % D6.length; if (!la[D6[j][0]]) return j; } return -1; }
    var att = '';                                                                                                       /* reconnue, pas encore posée */
    function rattrape() { if (att) { poser(att); att = ''; } }
    var G = devinez(B, { q: u.a, ai: u.ai, at: u.at, ch: u.ch, sv: u.sv, rg: u.rga, suite: function (n) { var a = att; if (a) la[a] = 1; var j = suite(n); if (a) delete la[a]; return j; }, trouve: function (k) { rattrape(); att = k; },
      quitte: function (k, r) { var m = milieu(B, k); m.mb.style.transformOrigin = m.ox + 'px ' + m.oy + 'px'; void m.mb.offsetWidth; revenir(v); jeu = false; $('.cb-op', cab.sc).forEach(function (b) { b.classList.remove('cb-op'); });
        if (r && att) { att = ''; eta.sc.classList.add('cb-la'); poser(k, r, 1500); } else rattrape(); } });
    $('.cb-ti', cab.sc).forEach(function (b) { var k = b.dataset.k;
      function ouv(oui) { if (!jeu && !occupe) { fermeInvite(); b.classList.toggle('cb-op', oui); } }
      b.addEventListener('mouseenter', function () { survol = true; ouv(true); }); b.addEventListener('mouseleave', function () { survol = false; ouv(false); }); b.addEventListener('focus', function () { if (b.matches(':focus-visible')) ouv(true); }); b.addEventListener('blur', function () { ouv(false); });
      b.addEventListener('click', function (e) { e.stopPropagation(); if (jeu || occupe) return; if (la[k]) { B.ouvrir(k); return; } if (B.cur() >= 0) B.fermer(); jeu = true; plonger(B, G, k); }); });
    /* sans qu'on y touche, un tiroir s'entrouvre de temps en temps : c'est l'invitation */
    var survol = false, inv = null, pi = 0;
    function fermeInvite() { if (inv) { inv.classList.remove('cb-op'); inv = null; } }
    setInterval(function () { if (jeu || occupe || survol || B.cur() >= 0) { return; } fermeInvite(); for (var i = 0; i < B.SEQ.length; i++) { var k = B.SEQ[pi++ % B.SEQ.length]; if (!la[k]) { inv = cab.tiroir(k); inv.classList.add('cb-op'); break; } } }, 2300);
    B.O.forEach(function (o) { var b = obj(o[0]); if (q1('.cb-eq', b)) return; b.addEventListener('mouseenter', function () { sur = o[0]; dire(); }); b.addEventListener('mouseleave', function () { sur = ''; dire(); }); });
    /* « Tout dévoiler » : les tiroirs s'ouvrent à la file et tout vole vers l'étagère ; le chemin inverse remet tout en place */
    bt.addEventListener('click', function (e) { e.stopPropagation(); if (jeu || occupe) return; if (B.cur() >= 0) B.fermer(); fermeInvite(); occupe = true; var tout = nombre() === n0, l = B.SEQ.filter(function (k) { return tout ? !/^(grenouille|pyrite)$/.test(k) : !la[k]; }), reste = l.length;
      l.forEach(function (k, i) { setTimeout(function () { var ti = cab.tiroir(k); ti.classList.add('cb-op');
        function fin() { ti.classList.remove('cb-op'); if (!--reste) { occupe = false; dire(); } }
        setTimeout(function () {
          if (!tout) { poser(k, depuis(k), 1250); setTimeout(fin, 900); return; }
          var o = obj(k), r = B.rel(o), d = depuis(k); o.classList.add('cb-vole'); o.style.transformOrigin = '0 0';
          vole(o, 'none', 'translate(' + (d.x - r.x) + 'px,' + (d.y - r.y) + 'px) scale(' + (d.w / r.w) + ')', 1100, function () { delete la[k]; o.classList.add('cb-abs'); o.classList.remove('cb-vole'); o.style.transformOrigin = ''; dire(); fin(); });
        }, 220); }, i * 130); }); });
    dire(); window.CR_OUVRIR = function (k) { cab.tiroir(k).click(); }; window.CR_SORTIR = G.sortir; window.CR_TOUT = function () { bt.click(); };
  }

  /* ───── ?cb=v : d'abord la devinette, en grand ; dessous, le cabinet en armoire, avec « Tout voir » qui passe au dessin
     (« la partie voir de près doit être suivie par l'armoire », « on doit avoir une option "tout voir" qui passe au dessin », 22 décembre 2026) ───── */
  function alaSuite(B) {
    var u = uir(B), v = B.v, cab = B.cab, b = {}; partieTableau(B);
    var pr = document.createElement('div'); pr.className = 'cb-pres'; v.insertBefore(pr, v.firstChild); B.tete = B.mj; Object.keys(B).forEach(function (k) { b[k] = B[k]; }); b.v = b.wr = pr;
    if (v.parentElement.classList.contains('nv')) v.parentElement.style.zIndex = '20';
    /* « La voir dans l'armoire » : la page descend, et la curiosité sort de son tiroir (ou s'éclaire sur l'étagère, si c'est le dessin qu'on regarde) */
    function montre(k) { var d = B.dessin(), e = d ? B.eta.sc : cab.sc, r = e.getBoundingClientRect(); if (B.cur() >= 0) B.fermer();
      scrollBy({ top: r.height > innerHeight - 80 ? r.top - 60 : r.top + r.height / 2 - innerHeight / 2 - 20, behavior: LENT ? 'auto' : 'smooth' });
      setTimeout(function () { if (d) { window.CB_SUR(k); setTimeout(function () { window.CB_SUR(''); }, 3600); } else cab.montrer(k); }, LENT ? 0 : 900); }
    devinez(b, { q: u.c, ai: u.ai, at: u.at, ch: u.ch, sv: u.sv, rg: u.rgf, debut: true, suite: function (n) { return (n + 1) % D6.length; }, trouve: function () {}, montre: montre });
    window.CR_MONTRE = montre;
  }

  /* ───── ?cb=u : tout en un. L'armoire seule ; un tiroir, une curiosité, une question ; « Tout voir » : l'étagère et les définitions ───── */
  /* les deux curiosités sans vrai gros plan (photographies plus petites) se devinent d'un peu plus loin */
  var D6U = [
    ['grenouille', .42, .5, .52, { fr: ['Un automate, qui bougeait une fois remonté', 'La boîte à pilules d\'un prince', 'Une broche de chapeau'], en: ['An automaton that moved once wound', 'A prince\'s pill box', 'A hat brooch'] }, 0, 1255],
    ['pyrite', .62, .36, .42, { fr: ['Un presse-papiers d\'acier', 'Une pierre sortie ainsi de terre', 'Le modèle d\'un tailleur de diamants'], en: ['A steel paperweight', 'A stone that came out of the ground this way', 'A diamond cutter\'s model'] }, 1, 855]
  ];
  var UIU = {
    fr: { q: 'De si près,|que voyez-vous ?', ai: 'Promenez la souris pour regarder autour, puis choisissez.', at: 'Glissez le doigt sur l\'image pour regarder autour, puis choisissez.', ch: 'Dites-le-moi', sv: 'Suivante', rg: 'Ouvrir un autre tiroir',
      p: 'Ouvrez un tiroir, au hasard.', s: 'Une curiosité en sortira, vue de si près qu\'il faudra la deviner.', s1: 'Une curiosité découverte. Il en reste seize à trouver.', sn: '{a} curiosités découvertes sur dix-sept.', p1: 'Tous les tiroirs sont ouverts.', s2: 'Les dix-sept curiosités vous attendent sur leur étagère.', ti: 'Ouvrir le tiroir {i}',
      nb: ['', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix', 'Onze', 'Douze', 'Treize', 'Quatorze', 'Quinze', 'Seize', 'Dix-sept'] },
    en: { q: 'So close,|what do you see?', ai: 'Move the mouse to look around, then choose.', at: 'Slide your finger over the picture to look around, then choose.', ch: 'Tell me', sv: 'Next', rg: 'Open another drawer',
      p: 'Open a drawer, any drawer.', s: 'A curiosity will come out, seen so close that you will have to guess.', s1: 'One curiosity found. Sixteen to go.', sn: '{a} curiosities found out of seventeen.', p1: 'Every drawer has been opened.', s2: 'The seventeen curiosities await you on their shelf.', ti: 'Open drawer {i}',
      nb: ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen'] }
  };
  /* ───── l'étagère dessinée de « Tout voir ». ?ds=1 mise en volume au lavis d'encre ; 2 la même, rehaussée de couleurs ;
     3 les curiosités sont gravées comme le meuble : la souris leur rend matière et couleur, et un clic fait entrer dans leur case, avec leur définition ───── */
  var DS = (location.search.match(/[?&]ds=([123])/) || [])[1] || '';
  function etagere(B) {
    var L = B.L, v = B.v, q1 = B.q1, $ = B.$, sc = B.eta.sc, dz = q1('.cb-dz', sc), H = document.documentElement;
    var p = document.createElement('p'); p.className = 'cb-tch'; p.textContent = L === 'fr' ? B.ty('Touchez une curiosité pour savoir ce que c\'est.') : 'Touch a curiosity to learn what it is.'; sc.after(p);   /* téléphone */
    if (!DS) return;
    H.classList.add('cds', 'cds' + DS); dz.src = B.D + 'meuble-' + (DS === '2' ? 2 : 1) + '.webp';
    if (DS !== '3') return;
    var but = {}; $('.cb-o', sc).forEach(function (b) { var k = b.dataset.k, g = document.createElement('img'), im = q1('img', b); but[k] = b;
      g.className = 'cb-gv'; g.alt = ''; g.src = B.D + k + '-g.webp'; g.draggable = false; im.classList.add('cb-vr'); im.after(g);
      b.addEventListener('mouseenter', function (e) { var r = b.getBoundingClientRect(); im.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); im.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }); });
    /* la feuille de la définition */
    var fi = document.createElement('div'); fi.className = 'cb-fi cb-nf'; fi.setAttribute('role', 'dialog'); fi.setAttribute('aria-label', B.u.l); fi.hidden = true;
    fi.innerHTML = '<div class="cb-fe"></div><button type="button" class="cb-x" aria-label="' + B.esc(B.u.x) + '"></button><div class="cb-tx"><p class="cb-no"></p><h3></h3><p class="cb-ac"></p><p class="cb-ex"></p><p class="cb-me"></p><p class="cb-ph"></p><p class="cb-nv"><button type="button" class="cb-pr">' + B.esc(B.u.p) + '</button><button type="button" class="cb-su">' + B.esc(B.u.s) + '</button></p></div>'; v.appendChild(fi);
    var cur = -1, S0 = null, tf = 0;
    function remplir(i) { var o = B.O[i], t = B.tx(o); q1('.cb-no', fi).textContent = B.u.n.replace('{i}', ordreE.indexOf(o[0]) + 1).replace('{n}', B.O.length); q1('h3', fi).textContent = t[0]; q1('.cb-ac', fi).textContent = t[1]; q1('.cb-ex', fi).innerHTML = B.ex(t[2]); q1('.cb-me', fi).innerHTML = B.ex(t[3]); q1('.cb-ph', fi).textContent = (o[3] !== B.MET ? B.u.ph : '') + o[3] + '.'; }
    /* la caméra : l'étagère grandit jusqu'à ce que la case remplisse la partie libre de l'écran */
    function cadre(k) { var b = but[k], tel = innerWidth < 760, W = v.offsetWidth, Hb = tel ? 330 : Math.min(v.offsetHeight, innerHeight / B.kz()), w = b.offsetWidth, h = b.offsetHeight, l0 = tel ? 0 : fi.offsetLeft + fi.offsetWidth, z = Math.min(Hb * (tel ? .66 : .6) / h, (W - l0) * .62 / w, tel ? 6 : 4.6);
      var cx = tel ? W / 2 : l0 + (W - l0) / 2, cy = Hb * (tel ? .54 : .52); Z = [cx - S0.x - (b.offsetLeft + w / 2) * z, cy - S0.y - (b.offsetTop + h / 2) * z, z]; sc.style.transform = 'translate(' + Z[0] + 'px,' + Z[1] + 'px) scale(' + z + ')'; }
    /* le meuble en double définition, chargé à la première case ouverte (ordinateur) */
    function net() { if (dz.dataset.net || innerWidth < 760) return; dz.dataset.net = 1; var g = new Image(); g.src = B.D + 'meuble-1g.webp'; (g.decode ? g.decode() : Promise.resolve()).then(function () { dz.src = g.src; dz.style.clipPath = 'inset(0 0 1.5% 0)'; }).catch(function () {}); }
    /* une fois dans la case, les objets hors de l'écran ne sont plus dessinés */
    var th = 0, Z = [0, 0, 1];
    function alleger() { clearTimeout(th); Object.keys(but).forEach(function (k) { but[k].classList.remove('cb-hors'); }); if (cur < 0) return;
      th = setTimeout(function () { var W = v.offsetWidth, Hb = v.offsetHeight; Object.keys(but).forEach(function (k) { var b = but[k], x = S0.x + Z[0] + b.offsetLeft * Z[2], y = S0.y + Z[1] + b.offsetTop * Z[2]; b.classList.toggle('cb-hors', x + b.offsetWidth * Z[2] < -40 || x > W + 40 || y + b.offsetHeight * Z[2] < -40 || y > Hb + 40); }); }, 850); }
    function eveil(k) { var b = but[k], im = q1('.cb-vr', b); b.classList.add('cb-vif'); if (!im.dataset.l) { im.dataset.l = 1; var g = new Image(); g.onload = function () { im.src = g.src; }; g.src = B.D + k + '-l.webp'; } }
    function aller(k) { var i = B.IX[k], neuf = cur < 0, tel = innerWidth < 760; clearTimeout(tf); if (cur >= 0) but[B.O[cur][0]].classList.remove('cb-ici'); cur = i; but[k].classList.add('cb-ici');
      if (neuf) { S0 = B.rel(sc); fi.hidden = false; remplir(i); void fi.offsetWidth; v.classList.add('cb-case'); var r = v.getBoundingClientRect(); if (r.top < 20 || r.top > 110) scrollBy({ top: r.top - 56, behavior: LENT ? 'auto' : 'smooth' }); }
      else { fi.classList.add('cb-tr'); setTimeout(function () { remplir(i); fi.classList.remove('cb-tr'); if (tel) v.style.minHeight = fi.offsetTop + fi.offsetHeight + 24 + 'px'; }, 300); }
      if (tel) v.style.minHeight = fi.offsetTop + fi.offsetHeight + 24 + 'px';
      net(); alleger(); cadre(k); setTimeout(function () { eveil(k); }, neuf ? 420 : 520); setTimeout(function () { q1('.cb-x', fi).focus({ preventScroll: true }); }, 60); }
    function sortir() { if (cur < 0) return; var b = but[B.O[cur][0]]; cur = -1; v.classList.remove('cb-case'); b.classList.remove('cb-ici'); sc.style.transform = ''; alleger(); v.style.minHeight = ''; tf = setTimeout(function () { fi.hidden = true; }, 700); b.focus({ preventScroll: true }); window.CB_SUR(''); }
    /* de case en case, sans grand saut */
    var ordreE = ['tete', 'maison', 'neptune', 'pyrite', 'berlin', 'labret', 'paesina', 'noix', 'crane', 'oeil', 'pallasite', 'tigre', 'grenouille', 'goa', 'agate', 'araignees', 'amants'];
    function pas(d) { if (cur < 0) return; var j = ordreE.indexOf(B.O[cur][0]); aller(ordreE[(j + d + ordreE.length) % ordreE.length]); }
    q1('.cb-x', fi).addEventListener('click', function (e) { e.stopPropagation(); sortir(); }); q1('.cb-pr', fi).addEventListener('click', function (e) { e.stopPropagation(); pas(-1); }); q1('.cb-su', fi).addEventListener('click', function (e) { e.stopPropagation(); pas(1); });
    v.addEventListener('keydown', function (e) { if (cur < 0) return; if (e.key === 'Escape') { e.stopPropagation(); sortir(); } if (e.key === 'ArrowRight') pas(1); if (e.key === 'ArrowLeft') pas(-1); });
    v.addEventListener('click', function (e) { if (cur >= 0 && !e.target.closest('.cb-nf')) sortir(); }); addEventListener('resize', function () { if (cur >= 0) sortir(); });
    B.ouvrir = function (k) { if (cur >= 0 && B.O[cur][0] === k) sortir(); else aller(k); };
    window.CB_CASE = aller; window.CB_CASE_X = sortir;
  }
  function enUn(B) {
    var L = B.L, u = {}, a = UIU[L], v = B.v, q1 = B.q1, $ = B.$, cab = B.cab, eta = B.eta, vus = {}, jeu = false, survol = false, debut = false, ouverts = [];
    function t(s) { s = B.ty(s); return L === 'fr' ? B.nb(s) : s; }
    Object.keys(a).forEach(function (k) { u[k] = typeof a[k] === 'string' ? t(a[k]) : a[k]; });
    partieTableau(B); if (D6.length === 15) D6.push.apply(D6, D6U);
    /* la phrase d'invitation, sous l'armoire */
    var iv = document.createElement('div'); iv.className = 'cb-iv'; iv.setAttribute('aria-live', 'polite'); iv.innerHTML = '<b></b><span></span>'; q1('.cb-sol', cab.el).after(iv);
    function dire() { var n = Object.keys(vus).length, tout = n === D6.length; q1('b', iv).textContent = tout ? u.p1 : u.p; q1('span', iv).textContent = tout ? u.s2 : !n ? u.s : n === 1 ? u.s1 : u.sn.replace('{a}', u.nb[n]); }
    dire();
    etagere(B);
    var G = devinez(B, { q: u.q, ai: u.ai, at: u.at, ch: u.ch, sv: u.sv, rg: u.rg, suite: function () { return -1; }, trouve: function (k) { vus[k] = 1; dire(); }, quitte: function (k, r) {
      var tel = innerWidth < 760, h0 = v.offsetHeight;
      ranger(B, k, r, function () { jeu = false; });
      if (tel && !LENT) { var h1 = v.offsetHeight; if (h0 > h1 && v.animate) v.animate([{ minHeight: h0 + 'px' }, { minHeight: h0 + 'px', offset: .5 }, { minHeight: h1 + 'px' }], { duration: 1900, easing: 'ease-in-out' }); }      /* au téléphone, la page ne raccourcit qu'une fois remontée : sans cela, elle saute */
      if (v.getBoundingClientRect().top < sousMenu() - 2) poserHaut(v); } });          /* au téléphone, on a pu descendre pour lire : l'armoire revient sous les yeux */
    /* les petites boîtes du haut : chacune est un tiroir. Quatre n'ont pas de curiosité à elles (x1 à x4) ; celle qu'on ouvre prend au hasard une curiosité pas encore vue */
    var mb = q1('.cb-mb', cab.sc);
    [[791.9, 164, 78.6, 47.8], [744.7, 46.6, 39, 48.6], [744.7, 104.8, 39, 47.3], [744.7, 162.6, 39, 48.8]].forEach(function (r, i) { var p = cab.place(r), b = document.createElement('button'); b.type = 'button'; b.className = 'cb-ti cb-pt' + (i ? ' cb-pg' : ''); b.dataset.k = 'x' + (i + 1); b.style.cssText = p[0]; b.innerHTML = '<span class="cb-fa" style="' + p[1] + '"></span>'; mb.appendChild(b); });
    var pg = cab.place([593, 42, 151.7, 175]), po = document.createElement('span'); po.className = 'cb-vtl'; po.style.cssText = pg[0]; po.innerHTML = '<span class="cb-fa" style="' + pg[1] + '"></span>'; mb.appendChild(po);   /* le vantail ouvert, devant les boîtes de gauche */
    function vrai(b) { var k = b.dataset.k; if (B.IX[k] != null) return k; var l = B.SEQ.filter(function (c) { return !vus[c]; }); if (!l.length) l = B.SEQ; var n = l[Math.floor(Math.random() * l.length)]; cab.tiroir(n).dataset.k = k; b.dataset.k = n; return n; }
    function op(k, oui) { cab.tiroir(k).classList.toggle('cb-op', oui); }
    function fermer() { ouverts.forEach(function (o) { clearTimeout(o.t); op(o.k, false); }); ouverts = []; }
    /* un tiroir s'ouvre, reste un instant, se referme */
    function entrouvre(k, ms) { var o = { k: k }; op(k, true); o.t = setTimeout(function () { op(k, false); ouverts.splice(ouverts.indexOf(o), 1); }, ms); ouverts.push(o); }
    function libre() { return !jeu && !survol && !B.dessin() && !v.classList.contains('cb-chg'); }
    function prendre(k) { if (jeu || B.dessin() || v.classList.contains('cb-chg')) return; jeu = true; fermer(); k = vrai(cab.tiroir(k)); G.charge(k); op(k, true);
      poserHaut(v); setTimeout(function () { var d = v.getBoundingClientRect().top - sousMenu(); if (jeu && d > 0 && d < 90) poserHaut(v); }, 1100);      /* un doigt encore en mouvement a pu arrêter la page trop tôt */
      /* le tiroir reste ouvert tant que l'image n'est pas arrivée : jamais d'écran vide */
      setTimeout(function () { G.pret(k, 6000, function () { var m = milieu(B, k); m.mb.style.transformOrigin = m.ox + 'px ' + m.oy + 'px'; v.classList.add('cb-jeu'); G.entrer(k, LENT ? null : { x: m.x, y: m.y, w: m.w * .45 }); }); }, LENT ? 0 : 280); }
    $('.cb-ti', cab.sc).forEach(function (b, i) { b.setAttribute('aria-label', u.ti.replace('{i}', i + 1));
      /* au doigt, pas de survol : iOS le simule au premier toucher, et ce toucher ouvrait le tiroir sans rien en sortir, puis arrêtait la vague */
      if (!DOIGT) b.addEventListener('mouseenter', function () { if (jeu) return; survol = true; fermer(); var k = vrai(b); op(k, true); G.charge(k); }); if (!DOIGT) b.addEventListener('mouseleave', function () { survol = false; if (!jeu) b.classList.remove('cb-op'); });
      b.addEventListener('click', function (e) { e.stopPropagation(); prendre(b.dataset.k); }); });
    /* un clic à côté, sur le meuble, ouvre le tiroir le plus proche : au doigt, les tiroirs sont petits */
    q1('.cb-mb', cab.sc).addEventListener('click', function (e) { var d0 = 1e9, k0 = ''; e.stopPropagation(); $('.cb-ti', cab.sc).forEach(function (b) { var r = b.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)); if (d < d0) { d0 = d; k0 = b.dataset.k; } }); prendre(k0); });
    /* à l'arrivée, les tiroirs s'ouvrent un à un, comme une vague ; ensuite, un de temps en temps, parmi ceux qu'on n'a pas vus.
       Au téléphone, la vague attend que l'armoire soit bien à l'écran et son image chargée, et reprend quand on y revient */
    var pi = 0, rythme = 0, kp = q1('.cb-kp', cab.sc);
    function arrive() { var r = cab.sc.getBoundingClientRect(), h = innerHeight; if (LENT) return;
      if (debut) { if (DOIGT && !jeu && (r.bottom < 0 || r.top > h)) { debut = false; clearInterval(rythme); } return; }
      if (r.top > h * .62 || r.bottom < 0) return; if (DOIGT) { if (r.top + r.height * .6 > h || r.bottom < h * .25) return; if (!kp.complete) { kp.addEventListener('load', arrive, { once: true }); return; } }
      debut = true; ORD.forEach(function (k, i) { setTimeout(function () { if (debut && libre()) entrouvre(k, 1150); }, 250 + i * 240); });
      clearInterval(rythme); rythme = setInterval(tic, 1500); saut = performance.now() + 250 + ORD.length * 240 + 900;
      /* sans souris, rien n'annonce le tiroir qu'on va toucher : les premières images arrivent d'avance, l'une après l'autre */
      if (DOIGT && !avance) { avance = true; var l = B.SEQ.slice(); (function une() { var k = l.shift(); if (!k) return; var im = new Image(); im.onload = im.onerror = une; im.src = B.D + k + '-l.webp'; })(); } }
    var saut = 0, avance = false;
    function tic() { if (performance.now() < saut) return; var r = cab.sc.getBoundingClientRect(); if (!libre() || r.bottom < 0 || r.top > innerHeight) return; for (var i = 0; i < B.SEQ.length; i++) { var k = B.SEQ[pi++ % B.SEQ.length]; if (!vus[k]) { entrouvre(k, 1700); return; } } }
    addEventListener('scroll', arrive, { passive: true }); setTimeout(arrive, 600);
    window.CU_PRENDRE = prendre; window.CR_SORTIR = G.sortir;
  }
  /* l'ordre de la vague : de haut en bas, une fois à gauche, une fois à droite */
  var ORD = ['x2', 'noix', 'x3', 'paesina', 'x4', 'x1', 'tete', 'agate', 'maison', 'araignees', 'labret', 'crane', 'grenouille', 'pyrite', 'pallasite', 'berlin', 'oeil', 'tigre', 'neptune', 'goa', 'amants'];

  window.CB_ESSAIS = function (B) { var f = { '4': tableau, '5': suspendus, '6': devinez, a: collection, b: moyeu, c: moyeu, v: alaSuite, u: enUn }[B.V]; if (f) f(B); };
})();
