/* Le Fil des âges · les images dans l'ordre du voyage, sur téléphone (23 décembre 2026).
   Les œuvres paraissent d'abord dans leur vignette (a/v/, moins d'un méga-octet pour toutes, au lieu de dix) ; chacune prend sa pleine finesse quand le voyage approche d'elle.
   Les pièces du décor se chargent époque après époque, à partir de celle où l'on est. À l'ordinateur, rien ne change. */
(function () {
  'use strict';
  var TEL = matchMedia('(max-width:760px)').matches, A = [], EC = 0, vu = true, MAX = 3;
  window.FRISE_IMG = function (e) { return TEL ? 'a/v/' + e.replace(/\.\w+$/, '.webp') : 'a/' + e; };
  /* une pièce du décor : poser(), qui lance son chargement, attend son tour ; z() : sa place dans le voyage */
  window.FRISE_TOUR = function (im, src, z) { if (!TEL) { im.src = src; return; } A.push({ z: z, d: 1, f: function (fin) { im.addEventListener('load', fin); im.addEventListener('error', fin); im.src = src; } }); };
  if (!TEL) return;
  function net(o) {                                       // l'œuvre entière, décodée avant de prendre la place de sa vignette
    var im = o.n.querySelector('img'), g = new Image(); if (!im || !im.dataset.g) return null; var s = im.dataset.g; delete im.dataset.g;
    return function (fin) { g.onload = function () { (g.decode ? g.decode() : Promise.resolve()).then(null, function () {}).then(function () { im.src = s; fin(); }); }; g.onerror = fin; g.src = s; };
  }
  if (window.IntersectionObserver) new IntersectionObserver(function (l) { vu = l[l.length - 1].isIntersecting; }).observe(document.documentElement);
  setInterval(function () {
    var st = window.__zst && window.__zst(), z; if (!st || !st.it || !st.it.length) return; z = st.z;
    if (!st.it._o) { st.it._o = 1; st.it.forEach(function (o) { A.push({ o: o, z: function () { return o.z; } }); }); }
    while (EC < MAX && A.length) {
      /* le plus proche devant soi d'abord ; ce qui est derrière compte triple. Hors de l'écran, seulement les alentours */
      var b = null, bd = 1e9; A.forEach(function (q) { var d = q.z() - z; d = d < 0 ? -d * 3 : d; if (d < bd) { bd = d; b = q; } });
      if (!b || !vu && bd > 12) return; A.splice(A.indexOf(b), 1);
      var f = b.o ? net(b.o) : b.f; if (!f) continue; EC++; f((function () { var k = 0; return function () { if (!k) { k = 1; EC--; } }; })());
    }
  }, 120);
})();
