/* La frise · les décors de chaque époque, à gauche et à droite, comme au théâtre (proposition, ?decor=5).
   Ce sont de vraies maquettes découpées : celles d'Eugène Cicéri, peintre décorateur de l'Opéra de Paris (1813-1890),
   aquarelles et gouaches découpées conservées au Metropolitan Museum of Art (domaine public). Chaque pièce garde son
   contour net, celui des ciseaux, sans aucun fondu : la Préhistoire, l'entrée d'une grotte (357849) ; l'Antiquité, palmiers
   et tente, arbre (387300) devant un temple en ruine (359052) ; le Moyen Âge, une galerie gothique peinte (387290) ;
   la Renaissance, les pins parasols (387352) ; le Grand Siècle, le rideau de scène (387324) ; les Lumières, un bosquet
   en fleurs (387312).
   Quand une époque arrive, ses pièces glissent chacune de son côté hors de la coulisse et s'arrêtent au bord de la scène ;
   quand elle s'achève, elles y retournent pendant que les suivantes entrent. Elles restent pleines, jamais transparentes. */
(function () {
  'use strict';
  var m = /[?&]decor=(\d)/.exec(location.search), V = m ? +m[1] : 0; if (V !== 5) return;
  // f : fichier · s : côté (g, d) · p : plan (0 devant) · h : hauteur, part de la scène · o : part de la largeur laissée en coulisse
  // b : pied, part de la hauteur · t : pièce suspendue (elle descend des cintres, son haut reste hors champ)
  var C = {
    0: [{ f: 'prehistoire-g', s: 'g', p: 0, h: .981, o: .12, b: .87, t: 1 }, { f: 'prehistoire-d', s: 'd', p: 0, h: 1.048, o: .225, b: .862, t: 1 }],
    1: [{ f: 'antiquite-g', s: 'g', p: 0, h: .77, o: .22, b: .87 }, { f: 'antiquite-d2', s: 'd', p: 1, h: .60, o: .30, b: .84 },
        { f: 'antiquite-d', s: 'd', p: 0, h: .68, o: .32, b: .87 }],
    2: [{ f: 'moyenage-g', s: 'g', p: 0, h: .74, o: .28, b: .87 }, { f: 'moyenage-d', s: 'd', p: 0, h: .74, o: .28, b: .87 }],
    3: [{ f: 'renaissance-g', s: 'g', p: 0, h: .84, o: .34, b: .87 }, { f: 'renaissance-d', s: 'd', p: 0, h: .76, o: .36, b: .87 }],
    4: [{ f: 'grandsiecle-g', s: 'g', p: 0, h: 1.03, o: .06, b: .865, t: 1 }, { f: 'grandsiecle-d', s: 'd', p: 0, h: 1.03, o: .06, b: .865, t: 1 }],
    5: [{ f: 'lumieres-g', s: 'g', p: 0, h: .86, o: .25, b: .87 }, { f: 'lumieres-d', s: 'd', p: 0, h: .74, o: .30, b: .87 }]
  };
  var CLAIR = { 0: 'gd', 4: 'gd' };                       // pièces sombres qui montent derrière un titre (g : l'époque, d : la date) : il passe en clair
  var IN = 3400, OUT = 2600, LAG = 420;                    // durées de la glissade (ms) et retard d'un plan sur l'autre
  function cla(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function doux(u) { u = Math.pow(cla(u), .82); return u * u * u * (u * (u * 6 - 15) + 10); }   // départ et arrivée sans à-coup
  function now() { return window.__dclk != null ? window.__dclk : performance.now(); }
  var css = document.createElement('style'), TM = 'linear-gradient(180deg,transparent 0,#000 30%,#000 74%,transparent 100%)',
    TL = 'linear-gradient(90deg,transparent 0,transparent 27%,#000 37%,#000 63%,transparent 73%,transparent 100%)';
  css.textContent = '.zdec5{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}' +
    '.zdec5 img{position:absolute;left:0;top:0;display:block;will-change:transform;visibility:hidden;user-select:none;-webkit-user-drag:none;' +
    'filter:drop-shadow(1px 2px 1.5px rgba(46,34,22,.26))}' +
    // la brume du bas de la frise ne passe plus devant le pied des pièces
    '.zst.zdk .zrs{-webkit-mask-image:' + TM + ',' + TL + '!important;mask-image:' + TM + ',' + TL + '!important;-webkit-mask-composite:source-in!important;mask-composite:intersect!important}' +
    '.zst .zht b,.zst .zht small,.zst .zhy .odo,.zst .zhy small{transition:color 1.1s,text-shadow 1.1s}' +
    '.zst.zdkg .zht b,.zst.zdkd .zhy .odo{color:#FBF4E6!important;text-shadow:0 1px 2px rgba(24,16,8,.55),0 0 9px rgba(24,16,8,.38)}' +
    '.zst.zdkg .zht small,.zst.zdkd .zhy small{color:#FBF4E6!important;text-shadow:0 1px 2px rgba(24,16,8,.6),0 0 7px rgba(24,16,8,.45)}';
  document.head.appendChild(css);
  var box = null, L = [], cur = -1, tone = '', mist = 0;
  function build(S) {
    box = document.createElement('div'); box.className = 'zdec5';
    S.insertBefore(box, S.querySelector('.zly') || null);
    Object.keys(C).forEach(function (k) {
      C[k].forEach(function (c) {
        var im = new Image(); im.decoding = 'async'; im.alt = ''; im.src = 'd/m-' + c.f + '.webp';
        im.style.zIndex = 5 - c.p; box.appendChild(im);
        L.push({ k: +k, c: c, el: im, v: 0, v0: 0, t0: -1e9, to: 0, d: IN });
      });
    });
  }
  function frame() {
    requestAnimationFrame(frame);
    var st = window.__zst && window.__zst(); if (!st || !st.on || !st.s || !st.k || !st.k.length) return;
    if (!box) build(st.s);
    var W = st.s.clientWidth, H = st.s.clientHeight, z = st.z, K = st.k, t = now(), k, act = -1;
    for (k = 0; k < K.length; k++) if (z >= K[k].z - 1.6) act = k;          // l'époque en scène
    if (act !== cur) {
      L.forEach(function (q) {
        var to = q.k === act ? 1 : 0; if (to === q.to) return;
        q.to = to; q.v0 = q.v; q.d = to ? IN : OUT;
        q.t0 = t + (to ? (1 - q.c.p) * LAG + (q.c.s === 'd' ? 160 : 0) : q.c.p * 200);   // le fond d'abord à l'entrée, le devant d'abord à la sortie
      });
      cur = act;
    }
    var u0 = Math.min(1, W / (1.62 * H)), cl = '', vu = 0;                           // cadre étroit : les pièces se réduisent pour rester au bord
    L.forEach(function (q) {
      var c = q.c, el = q.el, u = (t - q.t0) / q.d;
      q.v = u <= 0 ? q.v0 : q.v0 + (q.to - q.v0) * doux(u);
      if (!el.naturalWidth || q.v < .002 || !K[q.k]) { if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden'; return; }
      vu = 1; if (CLAIR[q.k] && q.v > .55) cl = CLAIR[q.k];
      var a = K[q.k].z, b = q.k < K.length - 1 ? K[q.k + 1].z : a + 30, x = cla((z - a + 1.6) / Math.max(.6, b - a)),
        h = H * c.h * u0, w = h * el.naturalWidth / el.naturalHeight, vis = w * (1 - c.o),
        run = vis + 24,                                               // la course depuis la coulisse : la pièce part entièrement cachée
        drift = (c.p ? 6 : 14) * x * W / 1440,                        // on avance : les pièces s'écartent à peine
        off = (1 - q.v) * run + drift,
        sc = 1 + (c.p ? .015 : .03) * x,
        X = c.s === 'g' ? -w * c.o - off : W - vis + off, Y = c.t ? H * (c.b - c.h) * u0 : H * c.b - h;
      el.style.width = w.toFixed(1) + 'px'; el.style.height = h.toFixed(1) + 'px';
      el.style.transformOrigin = (c.s === 'g' ? '0%' : '100%') + (c.t ? ' 0%' : ' 100%');
      el.style.transform = 'translate3d(' + X.toFixed(2) + 'px,' + Y.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
      if (el.style.visibility !== 'visible') el.style.visibility = 'visible';
    });
    var S = st.s; if (vu !== mist) { mist = vu; S.classList.toggle('zdk', !!vu); }
    if (cl !== tone) { tone = cl; S.classList.toggle('zdkg', cl.indexOf('g') >= 0); S.classList.toggle('zdkd', cl.indexOf('d') >= 0); }
  }
  requestAnimationFrame(frame);
})();
