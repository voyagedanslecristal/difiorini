/* The Art of Adornment · LES IMAGES DANS L'ORDRE DE LA LECTURE, sur téléphone, 23 décembre 2026.
   (Laura-Rachel : « sur la version mobile plein d'éléments n'apparaissent pas ».) Au montage, la page est encore très courte : la frise, l'atlas, le cabinet, la paroi des mains se croyaient tous
   à portée d'écran et chargeaient ensemble, plus de 40 Mo ; sur le réseau d'un téléphone, les images du haut attendaient derrière celles du bas.
   TAOA_PRES(bloc, marge, faire) : « faire » attend que la page ait sa vraie hauteur et que le bloc soit à moins de « marge » du bas de l'écran.
   Au repos (page chargée, personne ne défile), les blocs se préparent tout de même, un par un, de haut en bas. À l'ordinateur, « faire » part aussitôt. */
(function () {
  'use strict';
  var B = window.TAOA, L = [], tm = 0, calme = 0, der = Date.now();
  var petit = matchMedia('(max-width:760px)').matches;
  window.TAOA_PRES = function (bloc, marge, faire) {
    if (!petit || !B || !B.host) return faire();
    L.push({ b: bloc, m: marge, f: faire }); if (!tm) tm = setInterval(voir, 250); voir();
  };
  function haut(o) { return o.b.getBoundingClientRect().top; }
  function part(o) { L.splice(L.indexOf(o), 1); der = Date.now(); if (!L.length) { clearInterval(tm); tm = 0; } o.f(); }
  function voir() {
    if (!L.length || !B.host.querySelector('.pied') || document.documentElement.scrollHeight < innerHeight * 6) return;
    var V = L.filter(function (o) { return o.b.isConnected && o.b.getClientRects().length; });
    V.filter(function (o) { var r = o.b.getBoundingClientRect(); return r.top < innerHeight + o.m && r.bottom > -o.m; }).forEach(part);
    /* au repos : le premier bloc encore à venir, quatre secondes après le précédent */
    if (document.readyState !== 'complete' || Date.now() - Math.max(der, calme) < 4000) return;
    V = V.filter(function (o) { return L.indexOf(o) >= 0; }).sort(function (a, b) { return haut(a) - haut(b); }); if (V[0]) part(V[0]);
  }
  addEventListener('scroll', function () { calme = Date.now(); if (L.length) voir(); }, { passive: true });
})();
