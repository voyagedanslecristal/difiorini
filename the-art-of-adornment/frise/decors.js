/* La frise · les décors de chaque époque, à gauche et à droite, comme au théâtre (propositions, ?decor=1, 2 ou 3).
   Les décors sont de vrais projets de scène, tous du Metropolitan Museum of Art, domaine public :
   la Préhistoire, la grotte de Vulcain de Stefano della Bella (1637) ; l'Antiquité, le temple égyptien de La Flûte enchantée de Schinkel (gravé en 1847) ;
   le Moyen Âge, un cloître au clair de lune (Italie, vers 1830) ; la Renaissance, la galerie à arcades de Paolo Landriani ;
   le Grand Siècle, le palais aux cariatides de Burnacini pour Il Pomo d'Oro (1668) ; les Lumières, la galerie aux miroirs de Giuseppe Galli Bibiena ;
   le XIXe siècle, la salle des étoiles de la Reine de la Nuit de Schinkel. Pour les trois époques sans décor libre de droits, des panneaux de verre gravé.
   1 · Le changement à vue : de chaque côté, le décor de l'époque glisse depuis la coulisse quand elle approche, puis s'efface pour le suivant, comme les machines de Torelli.
   2 · La gravure : un seul décor de chaque côté, à l'encre sépia, qui monte du sol et se fond dans le papier.
   3 · L'avant-scène : le décor entier encadre la scène, sur les côtés et en haut, et laisse le centre aux œuvres ; on y entre, puis on le traverse. */
(function () {
  'use strict';
  var m = /[?&]decor=(\d)/.exec(location.search), V = m ? +m[1] : 0; if (!V) return;
  if (V === 4) return chassis();
  var N = ['prehistoire', 'antiquite', 'moyenage', 'renaissance', 'grandsiecle', 'lumieres', 'xixe', 'artdeco', 'trente', 'present'];
  function src(k, s) { return 'd/' + N[k] + (s ? '-' + s : '') + (k > 6 ? '.png' : '.webp'); }
  function cla(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function sm(a, b, x) { x = cla((x - a) / (b - a)); return x * x * (3 - 2 * x); }
  var css = document.createElement('style');
  css.textContent = '.zdec{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}' +
    '.zdec i{position:absolute;display:block;background-repeat:no-repeat;will-change:transform,opacity;opacity:0}' +
    '.zdec i.ml{mix-blend-mode:multiply}' +
    
    '.zdec[data-v="2"] i{filter:grayscale(1) sepia(.6) contrast(.95)}' +
    
    '.zdec i.f{left:0;right:0;top:0;bottom:9%;background:none!important;-webkit-mask-image:linear-gradient(180deg,#000 72%,transparent);mask-image:linear-gradient(180deg,#000 72%,transparent);transform-origin:50% 60%}.zdec i.f b{position:absolute;inset:0;background-size:cover;background-position:50% 40%;background-image:inherit;-webkit-mask-image:linear-gradient(90deg,#000,#000 11%,transparent 31%,transparent 69%,#000 89%,#000),linear-gradient(180deg,#000,#000 7%,transparent 27%);mask-image:linear-gradient(90deg,#000,#000 11%,transparent 31%,transparent 69%,#000 89%,#000),linear-gradient(180deg,#000,#000 7%,transparent 27%)}';
  document.head.appendChild(css);
  var box = null, E = [], ar = {};
  function mk(cls, url) { var i = document.createElement('i'); i.className = cls; i.style.backgroundImage = 'url(' + url + ')'; box.appendChild(i); return i; }
  function load(u) { if (ar[u]) return; ar[u] = 1; var im = new Image(); im.onload = function () { ar[u] = im.naturalWidth / im.naturalHeight; }; im.src = u; }
  function build(S) {
    box = document.createElement('div'); box.className = 'zdec'; box.dataset.v = V;
    var ly = S.querySelector('.zly'); S.insertBefore(box, ly || null);
    for (var k = 0; k < N.length; k++) {
      var g = src(k, 'g'), d = src(k, 'd'), ml = ''; load(g); load(d);
      var e = { k: k, g: g, d: d, P: [] };
      if (V === 1 || V === 2 || k > 6) e.P.push([mk('g' + ml, g), mk('d' + ml, d), 0]);
      else { load(src(k)); e.F = mk('f', src(k)); var bb = document.createElement('b'); bb.style.backgroundImage = 'url(' + src(k) + ')'; e.F.appendChild(bb); }
      E.push(e);
    }
  }
  function frame() {
    requestAnimationFrame(frame);
    var st = window.__zst && window.__zst(); if (!st || !st.on || !st.s || !st.k || !st.k.length) return;
    if (!box) build(st.s);
    var W = st.s.clientWidth, H = st.s.clientHeight, z = st.z, K = st.k, fl = H * .80, tp = H * .10;
    E.forEach(function (e) {
      var a = K[e.k].z, b = e.k < K.length - 1 ? K[e.k + 1].z : a + 30, x = z - a,
        pin = sm(-.55, .35, x), pout = sm(b - a - .95, b - a - .4, x), vis = pin > .001 && pout < .999;
      if (e.F) {
        if (!vis) { e.F.style.opacity = 0; return; }
        var s3 = 1.35 - .35 * pin + .06 * cla(x / Math.max(.5, b - a)) + .9 * pout * pout;
        e.F.style.opacity = (.9 * pin * (1 - pout)).toFixed(3);
        e.F.style.transform = 'scale(' + s3.toFixed(4) + ')';
        return;
      }
      e.P.forEach(function (p) {
        var j = p[2], hgt = (fl - tp) * .98, rg = ar[e.g] > 0 ? ar[e.g] : .45, rd = ar[e.d] > 0 ? ar[e.d] : .45;
        if (!vis) { p[0].style.opacity = p[1].style.opacity = 0; return; }
        var dl = 0, pi = sm(-.55 + dl, .35 + dl, x), po = pout,
          wg = hgt * rg, wd = hgt * rd, cap = W * .25;
        wg = Math.min(wg, cap); wd = Math.min(wd, cap);
        var inset = 0, sc = 1 + .12 * cla(x / Math.max(.5, b - a)) + .5 * po, out = (1 - pi) * (wg + inset + 40) + po * W * .18,
          op = (V === 2 ? .78 : 1) * Math.min(1, pi * 1.4) * (1 - po), top = fl - hgt, rise = V === 2 ? (1 - pi) * H * .12 : 0;
        [[p[0], wg, inset - out, rg, 0], [p[1], wd, W - wd - inset + out, rd, 1]].forEach(function (q) {
          var el = q[0], w = q[1];
          el.style.width = w.toFixed(1) + 'px'; el.style.height = hgt.toFixed(1) + 'px'; el.style.left = '0px'; el.style.top = '0px';
          el.style.backgroundSize = 'auto 100%';
          el.style.backgroundPosition = q[4] ? '100% 0' : '0 0';
          el.style.transformOrigin = (q[4] ? '100%' : '0%') + ' 100%';
          el.style.transform = 'translate3d(' + q[2].toFixed(1) + 'px,' + (top + rise).toFixed(1) + 'px,0) scale(' + sc.toFixed(4) + ')';
          el.style.opacity = op.toFixed(3); el.style.zIndex = 3 - j;
        });
      });
    });
  }
  requestAnimationFrame(frame);

  /* 4 · Les châssis découpés : chaque époque a ses éléments de décor peints, détourés un à un dans des aquarelles du Met
     (domaine public), posés sur des plans différents. Quand l'époque arrive, ils sortent des coulisses, de gauche et de droite,
     le plus lointain d'abord ; quand elle s'achève, ils y repartent pendant que les suivants entrent. */
  function chassis() {
    // f: fichier, s: côté, p: plan (0 devant), h: hauteur (part de la scène), o: part de la largeur cachée en coulisse, b: pied (part de la hauteur)
    var C = {
      1: [{ f: 'antiquite-l2', s: 'l', p: 2, h: .44, o: .30, b: .80 }, { f: 'antiquite-l1', s: 'l', p: 0, h: .96, o: .06, b: .95 },
          { f: 'antiquite-r1', s: 'r', p: 0, h: .92, o: .02, b: .93 }],
      2: [{ f: 'moyenage-l2', s: 'l', p: 2, h: .34, o: .02, b: .70 }, { f: 'moyenage-l1', s: 'l', p: 0, h: 1.04, o: .12, b: .97 },
          { f: 'moyenage-r1', s: 'r', p: 0, h: 1.04, o: .14, b: .97 }],
      5: [{ f: 'lumieres-l1', s: 'l', p: 0, h: .94, o: .10, b: .93 }, { f: 'lumieres-r2', s: 'r', p: 1, h: .66, o: .22, b: .86 }]
    };
    var st0 = document.createElement('style');
    st0.textContent = '.zdec4{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}' +
      '.zdec4 img{position:absolute;left:0;top:0;display:block;will-change:transform,opacity;opacity:0;transform-origin:50% 100%;user-select:none}' +
      '.zdec4 img.p0{filter:drop-shadow(14px 10px 14px rgba(70,52,30,.16))}.zdec4 img.p1{filter:drop-shadow(9px 7px 10px rgba(70,52,30,.12))}';
    document.head.appendChild(st0);
    var box = null, L = [];
    function build(S) {
      box = document.createElement('div'); box.className = 'zdec4';
      S.insertBefore(box, S.querySelector('.zly') || null);
      Object.keys(C).forEach(function (k) {
        C[k].forEach(function (c) {
          var im = new Image(); im.decoding = 'async'; im.alt = ''; im.className = 'p' + c.p; im.src = 'd/f-' + c.f + '.webp';
          im.style.zIndex = 5 - c.p; box.appendChild(im); L.push({ k: +k, c: c, el: im });
        });
      });
    }
    function frame() {
      requestAnimationFrame(frame);
      var st = window.__zst && window.__zst(); if (!st || !st.on || !st.s || !st.k || !st.k.length) return;
      if (!box) build(st.s);
      var W = st.s.clientWidth, H = st.s.clientHeight, z = st.z, K = st.k;
      L.forEach(function (q) {
        var c = q.c, el = q.el, k = q.k; if (!el.naturalWidth || !K[k]) { el.style.opacity = 0; return; }
        var a = K[k].z, b = k < K.length - 1 ? K[k + 1].z : a + 30, x = z - a, len = Math.max(.6, b - a),
          dl = c.p * .12,                                   // le plus lointain entre d'abord
          pin = sm(-.75 + (2 - c.p) * .1, .3 + (2 - c.p) * .1, x), pout = sm(len - 1.0 + dl, len - .35 + dl, x);
        if (pin < .001 || pout > .999) { el.style.opacity = 0; return; }
        var h = Math.min(H * c.h, H * (c.b - (c.s === 'r' ? .17 : .12))), w = h * el.naturalWidth / el.naturalHeight, cap = W * (c.p ? .27 : .24) / (1 - c.o);
        if (w > cap) { h *= cap / w; w = cap; }
        var vis = w * (1 - c.o), run = vis + 60 + c.p * 20,
          drift = (c.p === 0 ? 26 : c.p === 1 ? 12 : 5) * cla(x / len),      // parallaxe : les plans de devant s'écartent davantage
          e = 1 - pin, e2 = e * e * (3 - 2 * e) * .15 + e * .85,
          off = e2 * run + pout * pout * run * 1.1 + drift,
          sc = 1 + .05 * (2 - c.p) * cla(x / len),
          X = c.s === 'l' ? -w * c.o - off : W - vis + off, Y = H * c.b - h;
        el.style.width = w.toFixed(1) + 'px'; el.style.height = h.toFixed(1) + 'px';
        el.style.transformOrigin = (c.s === 'l' ? '0%' : '100%') + ' 100%';
        el.style.transform = 'translate3d(' + X.toFixed(1) + 'px,' + Y.toFixed(1) + 'px,0) scale(' + sc.toFixed(4) + ')';
        el.style.opacity = Math.min(1, pin * 2.2) * (1 - pout * pout) + '';
      });
    }
    requestAnimationFrame(frame);
  }
})();
