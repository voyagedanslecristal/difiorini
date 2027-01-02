/* Le Fil des âges · les images dans l'ordre du voyage (23 décembre 2026 au téléphone, 29 décembre partout, quand le voyage est passé de soixante-dix à cent soixante-dix-neuf dates).
   L'image d'une œuvre n'est demandée qu'à son approche : une quinzaine de pas devant soi, un peu moins derrière ; quand on vole vers une époque ou une œuvre, celles de l'arrivée partent les premières.
   Au téléphone, l'œuvre paraît d'abord dans sa vignette (a/v/), puis prend sa pleine finesse quand on est près d'elle.
   Les pièces du décor se chargent de proche en proche, à partir de l'endroit où l'on est, cinquante pas devant soi. */
(function () {
  'use strict';
  var TEL = matchMedia('(max-width:760px)').matches, SITE = !!window.FRISE_SITE, A = [], EC = 0, PR = 0, TR = 0, vu = true, MAX = TEL ? 3 : 6, LOIN = TEL ? 11 : 16;
  window.FRISE_IMG = function (e) { return TEL ? 'a/v/' + e.replace(/\.\w+$/, '.webp') : 'a/' + e; };
  /* une pièce du décor : poser(), qui lance son chargement, attend son tour ; z() : sa place dans le voyage */
  window.FRISE_TOUR = function (im, src, z) { if (!TEL && !SITE) { im.src = src; return; } A.push({ z: z, f: function (fin) { im.addEventListener('load', fin); im.addEventListener('error', fin); im.src = src; } }); };
  if (!TEL && !SITE) return;
  /* l'œuvre entière, décodée avant de paraître ; si le réseau flanche, on redemandera */
  function met(o, src, n) {
    return function (fin) {
      var im = o.n.querySelector('img'), g = new Image(); if (!im) return fin();
      g.onload = function () { (g.decode ? g.decode() : Promise.resolve()).then(null, function () { }).then(function () { im.src = src; im.style.opacity = ''; fin(); }); };
      g.onerror = function () { setTimeout(function () { o._im = n - 1; }, 4000); fin(); }; g.src = src;
    };
  }
  function ecart(d) { return d < 0 ? -d * 2.5 : d; }
  if (window.IntersectionObserver) new IntersectionObserver(function (l) { vu = l[l.length - 1].isIntersecting; }).observe(document.documentElement);
  function tour() {
    var st = window.__zst && window.__zst(), c; if (!st || !st.it || !st.it.length) return;
    if (!st.it._o) { st.it._o = 1; st.it.forEach(function (o) { var im = o.n.querySelector('img'); o._im = 0; if (im) { im.style.opacity = 0; im.style.transition = 'opacity .3s'; } }); }
    TR++; c = st.va && Date.now() - st.va[1] < 5000 ? st.va[0] : st.z;
    while (EC < MAX) {
      var b = null, bd = 1e9, f = null;
      st.it.forEach(function (o) {
        if (o.pl || !o.e) return; var d = ecart(o.z - c), n = TEL && !o._im ? 1 : 2; if (o._im >= n || d > (n === 1 ? 26 : LOIN)) return;
        d = n === 1 ? d * .5 : TEL ? d + 1 : d; if (d < bd) { bd = d; b = [o, n]; }
      });
      /* au téléphone, le décor tout proche passe avant les vignettes : la scène s'ouvre entière */
      A.forEach(function (q) { var d = ecart(q.z() - c); if (TEL && d < 5) d *= .1; if (d < bd && d < 50) { bd = d; b = q; } });
      if (!b || !vu && bd > 12) return;
      if (b.length) { b[0]._im = b[1]; f = met(b[0], b[1] === 1 ? window.FRISE_IMG(b[0].e) : 'a/' + b[0].e, b[1]); } else { A.splice(A.indexOf(b), 1); f = b.f; if (bd < .5) { PR++; f = (function (g) { return function (fin) { g(function () { PR--; fin(); }); }; })(b.f); } }
      EC++; f((function () { var k = 0; return function () { if (!k) { k = 1; EC--; } }; })());
    }
  }
  setInterval(tour, 120);
  /* le décor de l'ouverture est-il là ? (rideau.js) */
  window.FRISE_PRETE = function () { var st = window.__zst && window.__zst(); return !!st && TR > 2 && !PR && !A.some(function (q) { return ecart(q.z() - st.z) < 5; }); };
})();
