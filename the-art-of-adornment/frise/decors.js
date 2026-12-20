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
})();
