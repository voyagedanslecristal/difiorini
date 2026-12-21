/* La frise · les décors de chaque époque, à gauche et à droite, comme au théâtre (proposition, ?decor=5).
   Ce sont de vrais décors découpés : les maquettes d'Eugène Cicéri, peintre décorateur de l'Opéra de Paris (1813-1890),
   aquarelles et gouaches découpées conservées au Metropolitan Museum of Art (domaine public). Chaque pièce a été détourée
   de son carton de montage : la Préhistoire, l'entrée d'une grotte (357849) ; l'Antiquité, palmiers, tente et arbres (387300) devant
   un temple en ruine (359052) ; le Moyen Âge, une galerie gothique peinte (387290) et une arche au lierre (358941) ;
   la Renaissance, les pins parasols (387352) ; le Grand Siècle, le rideau de scène (387324) ; les Lumières, un bosquet
   en fleurs (387312).
   Quand une époque arrive, ses châssis glissent lentement hors des coulisses, le plus lointain d'abord ; quand elle
   s'achève, ils y retournent pendant que les suivants entrent. Pendant qu'on avance, ils s'écartent à peine, les plans
   de devant plus que ceux du fond : on entre dans le décor. */
(function () {
  'use strict';
  var m = /[?&]decor=(\d)/.exec(location.search), V = m ? +m[1] : 0; if (V !== 5) return;
  // f : fichier · s : côté (g, d) · p : plan (0 devant) · h : hauteur, part de la scène · o : part de la largeur laissée en coulisse · b : pied, part de la hauteur
  var C = {
    0: [{ f: 'prehistoire-g', s: 'g', p: 0, h: .98, o: .22, b: .94 }, { f: 'prehistoire-d', s: 'd', p: 0, h: .98, o: .36, b: .94 }],
    1: [{ f: 'antiquite-g', s: 'g', p: 0, h: .90, o: .16, b: .915 }, { f: 'antiquite-d2', s: 'd', p: 1, h: .62, o: .34, b: .80 },
        { f: 'antiquite-d', s: 'd', p: 0, h: .86, o: .40, b: .915 }],
    2: [{ f: 'moyenage-g', s: 'g', p: 0, h: 1.0, o: .26, b: .93 }, { f: 'moyenage-d', s: 'd', p: 0, h: .94, o: .10, b: .93 }],
    3: [{ f: 'renaissance-g', s: 'g', p: 0, h: .98, o: .22, b: .925 }, { f: 'renaissance-d', s: 'd', p: 0, h: .98, o: .14, b: .925 }],
    4: [{ f: 'grandsiecle-g', s: 'g', p: 0, h: .98, o: .14, b: .95 }, { f: 'grandsiecle-d', s: 'd', p: 0, h: .98, o: .14, b: .95 }],
    5: [{ f: 'lumieres-g', s: 'g', p: 0, h: .92, o: .14, b: .92 }, { f: 'lumieres-d', s: 'd', p: 0, h: .92, o: .16, b: .92 }]
  };
  var IN = 3400, OUT = 2600, LAG = 420;                    // durées de la glissade (ms) et retard d'un plan sur l'autre
  function cla(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function doux(u) { u = Math.pow(cla(u), .82); return u * u * u * (u * (u * 6 - 15) + 10); }   // départ et arrivée sans à-coup
  function now() { return window.__dclk != null ? window.__dclk : performance.now(); }
  var css = document.createElement('style');
  css.textContent = '.zdec5{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1;' +
    '-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,.06) 0,rgba(0,0,0,.22) 7%,#000 25%,#000 84%,transparent 95%);' +
    'mask-image:linear-gradient(180deg,rgba(0,0,0,.06) 0,rgba(0,0,0,.22) 7%,#000 25%,#000 84%,transparent 95%)}' +
    '.zdec5 img{position:absolute;left:0;top:0;display:block;will-change:transform,opacity;opacity:0;user-select:none;-webkit-user-drag:none}';
  document.head.appendChild(css);
  var box = null, L = [], cur = -1;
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
    L.forEach(function (q) {
      var c = q.c, el = q.el, u = (t - q.t0) / q.d;
      q.v = u <= 0 ? q.v0 : q.v0 + (q.to - q.v0) * doux(u);
      if (!el.naturalWidth || q.v < .002 || !K[q.k]) { if (el.style.opacity !== '0') el.style.opacity = '0'; return; }
      var a = K[q.k].z, b = q.k < K.length - 1 ? K[q.k + 1].z : a + 30, x = cla((z - a + 1.6) / Math.max(.6, b - a)),
        h = H * c.h, w = h * el.naturalWidth / el.naturalHeight, vis = w * (1 - c.o),
        run = vis * .92 + 40,                                         // la course depuis la coulisse
        drift = (c.p ? 10 : 26) * x * W / 1440,                       // on avance : les plans s'écartent, ceux de devant davantage
        off = (1 - q.v) * run + drift,
        sc = 1 + (c.p ? .025 : .055) * x,
        X = c.s === 'g' ? -w * c.o - off : W - vis + off, Y = H * c.b - h;
      el.style.width = w.toFixed(1) + 'px'; el.style.height = h.toFixed(1) + 'px';
      el.style.transformOrigin = (c.s === 'g' ? '0%' : '100%') + ' 100%';
      el.style.transform = 'translate3d(' + X.toFixed(2) + 'px,' + Y.toFixed(2) + 'px,0) scale(' + sc.toFixed(4) + ')';
      el.style.opacity = (cla(q.v * 1.9) * (c.p ? .82 : 1)).toFixed(3);
    });
  }
  requestAnimationFrame(frame);
})();
