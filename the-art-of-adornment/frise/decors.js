/* La frise · les décors de chaque époque (proposition, ?decor=6 ; choix par époque : &dc=abcde…, une lettre par époque).
   Ce sont de vraies maquettes découpées : celles d'Eugène Cicéri, peintre décorateur de l'Opéra de Paris (1813-1890),
   aquarelles et gouaches découpées conservées au Metropolitan Museum of Art (domaine public). Chaque pièce garde son
   contour net, celui des ciseaux, sans aucun fondu.
   On entre dans le décor : les pièces sont plantées en profondeur le long du voyage, comme les plans d'un théâtre
   d'optique. Quand on avance, elles viennent à nous, grandissent, et l'on passe entre elles, sous leurs arches ;
   celles du lointain sont plus pâles, comme dans l'air. Rien ne bouge tout seul : tout suit l'avancée dans le temps. */
(function () {
  'use strict';
  var Q = location.search, m = /[?&]decor=(\d)/.exec(Q); if (m && +m[1] !== 6) return;   // 21 décembre, 19 h 09 : publiés par Laura-Rachel, les décors sont ceux de la frise (?decor=0 les retire)
  var PICK = (/[?&]dc=([a-e]+)/.exec(Q) || [0, ''])[1];
  var KAP = .12, VY = .36, FAR = .2, NET = 1, GR = 1.3;   // GR : les pièces sont posées un peu plus grandes que nature, pour rester nettes en nous dépassant              // perspective, ligne d'horizon, taille où une pièce apparaît, taille où elle a toutes ses couleurs
  // Une pièce : [fichier, x, l, b, r] · x : écart à l'axe (en hauteurs de scène, pièce arrivée devant nous) · l : largeur (idem)
  // b : bas de la pièce (part de la hauteur) · r : 1 = retournée · f : taille où elle sort de l'air (-1 : quand les bords
  // de sa feuille ont quitté l'écran, pour les voûtes et les rideaux) · t : 1 = en frise, prolongée de chaque côté par son reflet
  // · m : taille où elle nous a dépassés (3,2 par défaut) · o : 1 = rideau d'arbres, qui descend dans les dessous quand on l'atteint. Un plan = plusieurs pièces à la même profondeur.
  // · h : 'g' ou 'd' = demi-portique, on n'en montre que la moitié gauche ou droite (la voûte, hors de l'écran, cache la coupe).
  // Un décor : n (nom), pl (ses plans, qui se suivent en profondeur et recommencent).
  var DEC = window.__DECORS || {};
  function cla(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  var BANDE = .3;
  var HAUT = { 'p-358941': 1, 'p-387324': 1 };
  function sm2(x) { return x * x * (3 - 2 * x); }                // une entrée lente, qui s'adoucit au début et à la fin
  var OMB = '';                                          // 22 décembre : plus d'ombre portée, la pièce n'est plus un carton posé devant le ciel
  window.ZLAT = .5;                                      // 21 décembre, 19 h 09 : les œuvres arrivent plus près de l'axe, au milieu du décor
  var BAR = null;                                          // la ligne du bas, sur sa propre toile au-dessus du décor (temps.js l'y dessine)
  window.ZBARC = function (cM) {
    var cv = cM.canvas, S = cv.parentNode; if (!S) return null;
    if (!BAR || BAR.canvas.parentNode !== S) { var b = document.createElement('canvas'); b.className = 'zbar'; S.insertBefore(b, cv.nextSibling); BAR = b.getContext('2d'); }
    var k = BAR.canvas; if (k.width !== cv.width || k.height !== cv.height) { k.width = cv.width; k.height = cv.height; }
    BAR.setTransform(1, 0, 0, 1, 0, 0); BAR.clearRect(0, 0, k.width, k.height); BAR.setTransform(cM.getTransform()); return BAR;
  };
  var css = document.createElement('style');
  css.textContent = '.zdec6{position:absolute;inset:0;pointer-events:none;overflow:hidden}' +   // sans plan propre : pièces et œuvres se rangent ensemble selon leur profondeur
    '.zst .zbar{position:absolute;inset:0;width:100%;height:100%;z-index:904;pointer-events:none}.zst[data-zlumi=ivoire] .zbar{filter:sepia(.07) saturate(1.03) brightness(1.02)}' +
    '.zst .zi img,.zst .zi.k-grav img,.zst .zi:not(.nrf) img{-webkit-box-reflect:below 0 linear-gradient(transparent,transparent)!important}' +   // plus de reflet sous les œuvres : elles sont posées dans le décor
    /* le ciel est la toile de fond du théâtre : un lavis continu, du bleu gris du haut jusqu'au sol, derrière toutes les pièces */
    /* le sol : sous l'horizon, une terre de la couleur de l'époque, où les pièces sont posées */
    '.zst.zdc6::before{background:linear-gradient(180deg,#CBD5E1 0,#D7DEE5 13%,#E3E5E4 25%,#ECE9E2 33%,#EEE8DC 36.5%,var(--sol1,#E6DCC6) 44%,var(--sol2,#CDBD9C) 100%)!important}' +
    '.zst.zdc6 .zel{opacity:.45}' +
    /* 22 décembre : la plaque de verre du bas reste claire quel que soit le décor derrière elle */
    '.zst.zdc6 .zdock{background:linear-gradient(160deg,rgba(251,248,242,.86),rgba(246,242,234,.74) 50%,rgba(251,248,242,.82))!important;-webkit-backdrop-filter:blur(16px) saturate(1.05)!important;backdrop-filter:blur(16px) saturate(1.05)!important}' +
    /* les textes du haut, à gauche et à droite, gardent leur encre et un halo de lin : lisibles sur n'importe quelle pièce */
    'html .zst.zdc6 .zht b,html .zst.zdc6 .zht small,html .zst.zdc6 .zhy .odo,html .zst.zdc6 .zhy .odo *,html .zst.zdc6 .zhy small,html .zst.zdc6 .zhy b{color:#2A241E!important;text-shadow:0 0 3px rgba(247,243,235,.95),0 0 10px rgba(247,243,235,.92),0 0 22px rgba(247,243,235,.85),0 0 40px rgba(247,243,235,.6)!important}' +
    'html .zst.zdc6 .zht::before,html .zst.zdc6 .zhy::before{content:"";position:absolute;inset:-34px -56px;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(242,237,226,.88),rgba(242,237,226,.62) 55%,rgba(242,237,226,0))}' +
    'html .zst.zdc6 .zk b,html .zst.zdc6 .zk p{color:#2A241E!important;text-shadow:0 0 10px rgba(247,243,235,.9),0 0 26px rgba(247,243,235,.7)!important}' +
    '.zdec6 div{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;visibility:hidden;' +
    '}' +
    '.zdec6 i.o{position:absolute;left:4%;right:4%;bottom:-2.5%;height:7%;background:radial-gradient(closest-side,rgba(64,48,32,.42),rgba(64,48,32,.16) 55%,rgba(64,48,32,0))}' +
    '.zdec6 img{position:absolute;left:0;top:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}' +
    '.zdec6 .r img,.zdec6 img.m{transform:scaleX(-1)}.zdec6 .r img.m{transform:none}' +
    '.zdec6 img.m{left:-99.9%}.zdec6 img.m+img.m{left:99.9%}' +
    '.zst.zdk .zrs{display:none!important}' +             // la brume du bas ne passe plus devant les pièces
    '.zst .zht b,.zst .zht small,.zst .zhy .odo,.zst .zhy small{transition:color .7s,text-shadow .7s}' +
    '.zst.zdkg .zht b,.zst.zdkd .zhy .odo{color:#FBF4E6!important;text-shadow:0 1px 2px rgba(24,16,8,.55),0 0 9px rgba(24,16,8,.38)}' +
    '.zst.zdkg .zht small,.zst.zdkd .zhy small{color:#FBF4E6!important;text-shadow:0 1px 2px rgba(24,16,8,.6),0 0 7px rgba(24,16,8,.45)}' +
    '.zst .zk b,.zst .zk p{transition:color .7s,text-shadow .7s}' +
    '.zst.zdkt .zk b,.zst.zdkt .zk p{color:#FBF4E6!important;text-shadow:0 1px 3px rgba(24,16,8,.6),0 0 12px rgba(24,16,8,.45)}';
  document.head.appendChild(css);
  var box = null, L = [], IM = {}, H0 = 0, tone = '', mist = -1, tick = 0, RG = null, RD = null, RT = null;
  function info(f) {                                       // une image : sa taille et une petite carte de ses pleins et de ses tons (pour les titres)
    if (IM[f]) return IM[f];
    var o = IM[f] = { ok: 0, w: 0, h: 0, a: null, l: null }, im = new Image();
    im.onload = function () {
      o.w = im.naturalWidth; o.h = im.naturalHeight; o.ok = 1;
      try {
        var c = document.createElement('canvas'), N = 32; c.width = c.height = N;
        var x = c.getContext('2d'); x.drawImage(im, 0, 0, N, N);
        var d = x.getImageData(0, 0, N, N).data, i; o.a = new Uint8Array(N * N); o.l = new Uint8Array(N * N);
        for (i = 0; i < N * N; i++) { o.a[i] = d[i * 4 + 3]; o.l[i] = (d[i * 4] * 3 + d[i * 4 + 1] * 6 + d[i * 4 + 2]) / 10; }
      } catch (e) { }
    };
    im.src = 'd/' + f + '.webp?v=2'; return o;
  }
  function build(S, K) {
    box = document.createElement('div'); box.className = 'zdec6'; S.classList.add('zdc6');
    S.insertBefore(box, S.querySelector('.zcv') || S.querySelector('.zly') || null);   // sous le dessin de la frise : la barre des vignettes reste devant
    Object.keys(DEC).forEach(function (k) {
      k = +k; if (!K[k] || !DEC[k].length) return;
      var i = PICK.charCodeAt(k) - 97; if (!(i >= 0 && i < DEC[k].length)) i = 0;
      var D = DEC[k][i], z0 = K[k].z, z1 = k < K.length - 1 ? K[k + 1].z : z0 + 24,
        n = D.pl.length, dz = n > 1 ? Math.min(9, (z1 - z0 - 3.3) / (n - 1)) : 0;
      D.pl.forEach(function (st, j) {                     // chaque pièce une seule fois, réparties sur toute l'époque : aucun doublon
        var zp = z0 + .8 + j * dz;
        st.forEach(function (c) { info(c[0]); L.push({ z: zp, c: c, el: null, on: 0, g: k ? z0 - 4 : -1e9 }); });   // g : on ne voit rien d'une époque avant d'en approcher le seuil
      });
    });
  }
  function make(q, H) {                                    // la pièce est posée une fois à sa taille d'arrivée, puis seulement déplacée et agrandie
    var c = q.c, o = IM[c[0]], d = document.createElement('div'), u = 'd/' + c[0] + '.webp?v=2', i, im;
    if (c[4]) d.className = 'r';
    q.bw = c[2] * H; q.bh = q.bw * o.h / o.w;
    d.style.width = (q.bw * GR).toFixed(1) + 'px'; d.style.height = (q.bh * GR).toFixed(1) + 'px';
    for (i = 0; i < (c[6] ? 3 : 1); i++) {                 // une pièce « en frise » se prolonge de chaque côté par son reflet :
      im = new Image(); im.alt = ''; im.decoding = 'async'; im.src = u; if (i) im.className = 'm';   // la forêt, la roche, la mer continuent, on ne voit jamais le bord de la feuille
      d.insertBefore(im, d.firstChild);
    }
    if (c[3] >= .7 && !(c[5] < 0)) { var o = document.createElement('i'); o.className = 'o'; d.insertBefore(o, d.firstChild); }   // posée au sol : son ombre de contact, sous elle
    if (c[9]) { var cp = c[9] === 'g' ? 'inset(-6% 50% -6% -106%)' : 'inset(-6% -106% -6% 50%)'; d.style.webkitClipPath = cp; d.style.clipPath = cp; }   // un demi-portique : on n'en garde qu'un côté
    box.appendChild(d); q.el = d; q.hh = -1;
  }
  function loin(q) {                                       // taille où la pièce sort de l'air ; -1 : quand les bords de sa feuille ont quitté l'écran
    var c = q.c, o = IM[c[0]];
    return c[5] > 0 ? c[5] : c[5] < 0 ? Math.min(.9, Math.max(FAR, 1.8 / c[2], (c[3] + .02) / (c[2] * o.h / o.w))) : FAR;
  }
  function couvre(q, R, W, H) {                            // la pièce passe-t-elle, sombre, derrière ce titre ?
    var o = IM[q.c[0]]; if (!o.a || !R) return 0;
    var n = 0, s = 0, lu = 0, i, j, x, y, u, v;
    for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) {
      x = R.x + R.w * (i + .5) / 4; y = R.y + R.h * (j + .5) / 2; n++;
      u = (x - q.X) / q.Wp; v = (y - q.Y) / q.Hp; if (q.c[4]) u = 1 - u;
      if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
      u = (u * 32 | 0) + (v * 32 | 0) * 32;
      if (o.a[u] > 128) { s++; lu += o.l[u] + (243 - o.l[u]) * q.h; }
    }
    return s / n >= .5 ? (lu / s < 168 ? 2 : 1) : 0;         // 2 : couvert et sombre · 1 : couvert mais clair
  }
  function rect(S, sel) {
    var e = S.querySelector(sel); if (!e) return null;
    var a = e.getBoundingClientRect(), b = S.getBoundingClientRect();
    return a.width ? { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height } : null;
  }
  function titre(S, W, H) {                                // le grand titre d'époque, quand il est à l'écran
    var k = S.querySelectorAll('.zk'), i, e, a, b = S.getBoundingClientRect();
    for (i = 0; i < k.length; i++) {
      e = k[i].firstElementChild || k[i]; if (+getComputedStyle(k[i]).opacity < .4) continue;
      a = e.getBoundingClientRect();
      if (a.width > 40 && a.width < W && a.right > b.left && a.left < b.right) return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
    }
    return null;
  }
  var SOL = [['DED0B8', 'B9A182'], ['E6D6B6', 'CBB085'], ['DAD6BF', 'ABA684'], ['E2D8BA', 'BEAF84'], ['E4DCC6', 'C5B898'], ['E3DAC0', 'C2B690'], ['E9E1D0', 'CFC3AA']], solK = '';
  function hx(c) { return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
  function sol(S, K, z) {                                  // le sol change de terre d'une époque à l'autre, en douceur, au passage du seuil
    var i = 0; while (i < K.length - 1 && i < SOL.length - 1 && z >= K[i + 1].z) i++;
    var j = Math.min(i + 1, SOL.length - 1), t = K[i + 1] ? cla((z - (K[i + 1].z - 3)) / 3) : 0, o = [];
    for (var n = 0; n < 2; n++) { var a = hx(SOL[i][n]), b = hx(SOL[j][n]); o.push('rgb(' + a.map(function (v, m) { return Math.round(v + (b[m] - v) * t); }).join(',') + ')'); }
    var k = o.join(); if (k !== solK) { solK = k; S.style.setProperty('--sol1', o[0]); S.style.setProperty('--sol2', o[1]); }
  }
  function frame() {
    requestAnimationFrame(frame);
    var st = window.__zst && window.__zst(); if (!st || !st.on || !st.s || !st.k || !st.k.length) return;
    var S = st.s, W = S.clientWidth, H = S.clientHeight, z = st.z;
    if (!box) build(S, st.k);
    sol(S, st.k, z);
    if (H !== H0) { L.forEach(function (q) { if (q.el) { box.removeChild(q.el); q.el = null; q.on = 0; } }); H0 = H; }
    if (!(tick++ % 20)) { RG = rect(S, '.zht'); RD = rect(S, '.zhy'); }
    if (!(tick % 3)) RT = titre(S, W, H);
    var vu = 0, tg = 0, td = 0, tt = 0, zg = -1e9, zd = -1e9, zt = -1e9;
    L.forEach(function (q) {
      var d = q.z - z, s = d > -8 ? 1 / (1 + KAP * d) : 9, c = q.c, o = IM[c[0]], gr = c[1] === 0 && c[5] && c[2] >= 1.9, far = gr ? .45 : o.ok ? (c[10] === 'h' ? Math.max(.8, loin(q)) : loin(q)) : 1, mx = c[7] || 3.2, show = s >= far && s < mx && o.ok && z > q.g, t3 = c[6] ? 1 : 0;
      if (show) {
        if (!q.el) make(q, H);
        q.k = s;
        if (c[10] === 'h') q.k = Math.max(s, (H + 30) / q.bh);
        if (gr) q.k = Math.max(s, (W + 12 + .03 * q.bw * s) / q.bw, HAUT[c[0]] ? (H + 24) / q.bh : 0);   // HAUT : le haut de la feuille est droit, il reste hors de l'écran   // un portique n'est jamais plus étroit que l'écran : il vient de loin, entier, sans jamais surgir
        q.Wp = q.bw * q.k; q.Hp = q.bh * q.k;
        q.X = W / 2 + c[1] * H * s - q.Wp / 2; q.Y = (VY + (c[3] - VY) * s) * H - q.Hp;
        var ov = 6 + .015 * q.Wp;                                            // 22 décembre : une pièce de côté reste calée contre le bord de l'écran,
        if (c[1] <= -.12 && q.X > -ov) q.X = -ov;                            // son côté découpé toujours dehors : on ne le voit jamais
        if (c[1] >= .12 && q.X + q.Wp < W + ov) q.X = W + ov - q.Wp;
        if (c[3] >= .7 && q.Y + q.Hp < H + ov) q.Y = H + ov - q.Hp;          // et son pied sous le bord du bas : la découpe du bas ne se voit pas non plus
        /* 22 décembre, 10 h 41 : « les éléments doivent être sur le côté ». Une pièce de côté ne dépasse jamais sa coulisse :
           un tiers de l'écran à gauche, un tiers à droite ; si elle grandit, c'est vers l'extérieur, le milieu reste libre */
        if (c[1] <= -.12 && q.X + q.Wp > BANDE * W) q.X = BANDE * W - q.Wp;
        if (c[1] >= .12 && q.X < (1 - BANDE) * W) q.X = (1 - BANDE) * W;
        if (c[10] === 'h' && q.Y > -ov) q.Y = -ov;                            // une coulisse haute : le haut de sa feuille au-dessus de l'écran
        if (s > 1 && Math.abs(c[1]) >= .12 && c[3] >= .7 && !c[6]) {       // une pièce posée de côté sort par son côté, comme un châssis qu'on tire en coulisse :
          q.X += (c[1] < 0 ? -1 : 1) * 1.1 * H * (s - 1);                 // lentement, sans à-coup       // elle glisse, son pied reste au bord de la scène, on ne la voit jamais coupée par le bas
          if (q.Y > H - .88 * q.Hp) q.Y = H - .88 * q.Hp;
        } else if (s > 1.12 && !(c[1] === 0 && c[2] >= 1.9 && c[3] >= .93))     // une fois dépassés, les terrains du milieu (mer, balustrade) descendent dans les dessous,
          q.Y += (c[3] < .7 ? -1.2 : 1.2) * H * (s - 1.12) * (s - 1.12);  // les pièces suspendues montent dans les cintres ; les portiques, on les traverse
        if (c[8] && s > 1.05) q.Y += 5 * H * Math.pow(s - 1.05, 1.4);       // un rideau d'arbres descend dans les dessous quand on l'atteint
        show = q.X - t3 * q.Wp < W && q.X + q.Wp * (1 + t3) > 0 && q.Y < H && q.Y + q.Hp > 0;
      }
      if (!show) { if (q.on) { q.el.style.visibility = 'hidden'; q.on = 0; } return; }
      vu = 1;
      q.h = .72 * Math.pow(cla((NET - s) / (NET - far)), 1.25);   // le lointain se fond dans l'air sans devenir un fantôme de papier
      q.el.style.transform = 'translate3d(' + q.X.toFixed(2) + 'px,' + q.Y.toFixed(2) + 'px,0) scale(' + (q.k / GR).toFixed(5) + ')';
      q.el.style.zIndex = Math.min(860, 500 - Math.round(d * 30));   // jamais au-dessus des textes, de la plaque de verre ni de la barre         // la même échelle que les œuvres : une arche plus proche passe devant un bijou plus lointain
      if (Math.abs(q.h - q.hh) > .008) {                    // le lointain est plus pâle : toute la pièce s'éclaircit, son contour reste net
        q.hh = q.h;
        q.el.style.filter = (q.h > .004 ? 'contrast(' + ((1 - q.h) / (1 + .78 * q.h)).toFixed(3) + ') brightness(' + (1 + .78 * q.h).toFixed(3) + ') saturate(' + (1 - .4 * q.h).toFixed(3) + ') sepia(' + (.06 * q.h).toFixed(3) + ') ' : '') + OMB;
      }
      q.el.style.opacity = (sm2(cla((s - far) / (gr ? .2 : .14))) * cla((z - q.g) / 1.5)).toFixed(3);   // elle sort de l'air d'une pièce, contour net
      if (!q.on) { q.el.style.visibility = 'visible'; q.on = 1; }
      var a;                                               // la pièce la plus proche derrière chaque titre décide de sa couleur
      if (-d > zg && (a = couvre(q, RG, W, H))) { zg = -d; tg = a; }
      if (-d > zd && (a = couvre(q, RD, W, H))) { zd = -d; td = a; }
      if (RT && -d > zt && (a = couvre(q, RT, W, H))) { zt = -d; tt = a; }
    });
    var t = (tg === 2 ? 'g' : '') + (td === 2 ? 'd' : '') + (tt === 2 ? 't' : '');
    if (vu !== mist) { mist = vu; S.classList.toggle('zdk', !!vu); }
    if (t !== tone) { tone = t; S.classList.toggle('zdkg', t.indexOf('g') >= 0); S.classList.toggle('zdkd', t.indexOf('d') >= 0); S.classList.toggle('zdkt', t.indexOf('t') >= 0); }
  }
  requestAnimationFrame(frame);
})();
