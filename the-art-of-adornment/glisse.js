/* The Art of Adornment · LES MOUVEMENTS TENUS PAR LE DÉFILEMENT LUI-MÊME, 30 décembre 2026.
   (Laura-Rachel : « quand on descend, il y a souvent un peu des bugs, les images qui sautent, les parties qui sautent ».)
   Avant, un script lisait le défilement puis déplaçait les parties : sur un téléphone, la page avance sans attendre les scripts, et chaque partie prenait une image ou deux de retard.
   Ici, le navigateur fait avancer le mouvement avec la page, dans le même geste (animations liées au défilement : Safari 26 et suivants, Chrome).
   TAOA_GLISSE.va(e, cle, prop, de, a, s0, s1, courbe) : « prop » va de « de » à « a » pendant que la page défile de s0 à s1 (px) ; rappelée avec les mêmes valeurs, elle ne fait rien ; « plus » : le mouvement s'ajoute à celui de la feuille de style.
   TAOA_GLISSE.non(e, cle) l'enlève. TAOA_GLISSE.H() : une hauteur d'écran qui ne change pas quand la barre du navigateur se replie. TAOA_GLISSE.ok : le navigateur sait le faire. */
(function () {
  'use strict';
  var ok = false, tl = null, tactile = !!(window.matchMedia && matchMedia('(hover:none)').matches);
  try { ok = !!(window.ScrollTimeline && window.CSS && CSS.supports('animation-range', '0px 10px') && !/[?&]gl=0/.test(location.search)); if (ok) tl = new ScrollTimeline({ source: document.documentElement, axis: 'block' }); } catch (e) { ok = false; }
  var L = 0, H0 = 0;
  function H() {
    if (!tactile) return innerHeight; if (L === innerWidth && H0) return H0;
    L = innerWidth; var s = document.createElement('div'); s.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none'; document.documentElement.appendChild(s); H0 = s.offsetHeight || innerHeight; s.remove(); return H0;   /* la fenêtre, barre du navigateur dépliée */
  }
  /* Sur ordinateur la une est agrandie par « zoom », et le navigateur agrandirait aussi les repères en px : là, ils sont donnés en parts de la page, et repris dès que sa longueur change */
  function agrandi(e) { for (var x = e; x && x.nodeType === 1; x = x.parentNode) { var z = parseFloat(getComputedStyle(x).zoom); if (z && Math.abs(z - 1) > .001) return true; } return false; }
  function longueur() { var d = document.documentElement; return Math.max(1, d.scrollHeight - d.clientHeight); }
  var T = [], long0 = 0;
  function lancer(g) {
    var n = 16, K = [], i, o, q, z = agrandi(g.e), m = z ? longueur() : 1, u = z ? '%' : 'px', f = z ? 100 / m : 1; g.z = z;
    for (i = 0; i <= n; i++) { q = (g.de + (g.a - g.de) * g.c(i / n)).toFixed(2) + 'px'; o = { offset: i / n }; o[g.p] = g.p === 'transform' ? 'translateY(' + q + ')' : '0 ' + q; K.push(o); }
    var an = g.e.animate(K, { fill: 'both', easing: 'linear', timeline: tl, rangeStart: (g.s0 * f).toFixed(5) + u, rangeEnd: (Math.max(g.s0 + 1, g.s1) * f).toFixed(5) + u, composite: g.plus ? 'add' : 'replace' });
    if (g.an) g.an.cancel(); g.an = an;
  }
  function va(e, cle, prop, de, a, s0, s1, courbe, plus) {
    var G = e._gl || (e._gl = {}), g = G[cle], v = [prop, de, a].join('|');
    if (g && g.v === v && Math.abs(g.s0 - s0) < .6 && Math.abs(g.s1 - s1) < .6) return;
    if (!g) { g = G[cle] = { e: e }; T.push(g); }
    g.v = v; g.p = prop; g.de = de; g.a = a; g.s0 = s0; g.s1 = s1; g.c = courbe; g.plus = !!plus; try { lancer(g); } catch (x) { non(e, cle); }
  }
  function non(e, cle) { var g = e._gl && e._gl[cle]; if (!g) return; if (g.an) g.an.cancel(); delete e._gl[cle]; T.splice(T.indexOf(g), 1); }
  function revoir() { var l = longueur(); if (l === long0) return; long0 = l; T.forEach(function (g) { if (g.z) lancer(g); }); }
  if (ok && window.ResizeObserver) { new ResizeObserver(revoir).observe(document.body); addEventListener('resize', revoir); addEventListener('scroll', revoir, { passive: true }); }
  /* le décalage vertical en cours (px du bloc), pour mesurer la place de repos */
  function dec(e) { var c = getComputedStyle(e), t = c.translate, m = c.transform, d = 0; if (t && t !== 'none') d += parseFloat(t.split(' ')[1]) || 0; if (m && m !== 'none') d += new DOMMatrixReadOnly(m).m42; return d; }
  function tr(e) { var t = getComputedStyle(e).translate; return t && t !== 'none' ? parseFloat(t.split(' ')[1]) || 0 : 0; }
  window.TAOA_GLISSE = { ok: ok, tactile: tactile, H: H, va: va, non: non, dec: dec, tr: tr };
})();
