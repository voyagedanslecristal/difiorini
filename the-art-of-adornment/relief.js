/* The Art of Adornment · LE RELIEF DES ŒUVRES, TENU PAR LE DÉFILEMENT, 1er janvier 2027.
   (Laura-Rachel, avec une vidéo de son écran : « regarde quand on se descend ou monte, l'image sursaute ».)
   Sur ordinateur, les œuvres des rubriques et d'Opinion, et les grands mots derrière elles, ont chacun leur petit mouvement. Un script le calculait après coup, avec une demi-seconde de retard : les images traînaient, puis rattrapaient la page. De plus, une œuvre qui passait sous la souris immobile grandissait d'un coup.
   1. Le navigateur tient lui-même ces mouvements, dans le même geste que la page (glisse.js). Mêmes distances qu'avant.
   2. Le survol ne compte que si la main a bougé : défiler sous une souris immobile ne change plus rien. TAOA_RELIEF.survol(bloc, clef, dire).
   ?gl=0 : l'ancien mouvement. Sans animations liées au défilement (Safari avant 26), les œuvres des rubriques restent simplement en place. */
(function () {
  'use strict';
  var GL = window.TAOA_GLISSE, calme = matchMedia('(prefers-reduced-motion:reduce)').matches, fin = matchMedia('(hover:hover)').matches;
  function lie() { return !!(GL && GL.ok && !calme && innerWidth > 760); }
  function $(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  var droite = function (t) { return t; }, M = [], der = -1e9;
  /* la place d'un bloc dans la page, sans les décalages en cours de ses parents (parties.js) */
  function place(e) { var q = e.getBoundingClientRect(), o = 0; for (var x = e; x && x !== document.body; x = x.parentElement) if (x._gl) o += GL.dec(x) * (x.getBoundingClientRect().width / (x.offsetWidth || 1) || 1); return { T: q.top - o + scrollY, h: q.height }; }
  function tenir() {
    f = 0; var U = document.querySelector('.nv .n-rk'); if (!U) return;
    if (!lie()) { M.forEach(function (e) { GL && GL.non(e, 'relief'); }); M = []; return; }
    var H = innerHeight, N = []; der = scrollY; U = parseFloat(getComputedStyle(U).getPropertyValue('--u')) || 1;
    function va(e, de, a, s0, s1) { if (!e) return; N.push([e, de * U, a * U, s0, s1]); }
    $('.nv .n-rk').forEach(function (rk) { var p = place(rk), c = p.T + p.h / 2, haut = [22, 40, 30]; if (!p.h) return;
      va(rk.querySelector('.ca'), 110, 0, p.T - H, p.T - H * .38);
      if (!rk.classList.contains('up-h')) return;
      /* ± 12 px et non plus 44 : au-delà, le blanc au-dessus du titre ne valait plus celui du bas de la partie d'avant (respiration.css) */
      va(rk.querySelector('.mj'), 12, -12, c - 1.5 * H, c + .5 * H);
      $('.es', rk).forEach(function (x, i) { if (haut[i]) va(x.querySelector('.im'), -haut[i], haut[i], c - 1.5 * H, c + .5 * H); }); });
    var op = document.querySelector('.nv .op0'), nav = document.querySelector('nav.tb'); if (op) { var t = place(op).T - (nav ? nav.offsetHeight : 90);
      va(op.querySelector('.mot'), 0, 86, t, t + H); va(op.querySelector('.o-couronne'), 0, -34, t, t + H); va(op.querySelector('.o-montre'), 0, -70, t, t + H); }
    M.forEach(function (e) { if (!N.some(function (n) { return n[0] === e; })) GL.non(e, 'relief'); });
    N.forEach(function (n) { GL.va(n[0], 'relief', 'transform', n[1], n[2], n[3], n[4], droite, true); }); M = N.map(function (n) { return n[0]; });
  }
  var f = 0; function bientot() { if (!f) f = requestAnimationFrame(tenir); }
  if (GL && GL.ok) { if (window.ResizeObserver) new ResizeObserver(bientot).observe(document.body); addEventListener('resize', bientot); addEventListener('scroll', function () { if (Math.abs(scrollY - der) > innerHeight * .5) bientot(); }, { passive: true }); }

  /* la main : après un défilement, rien ne compte tant que la souris n'a pas bougé d'au moins 3 px */
  var px = null, py = 0, sx = null, sy = 0, S = [];
  function dire(s, k) { if (s.k === k) return; s.k = k; s.d(k); }
  function reel(e) { if (sx !== null) { if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) < 3) return false; sx = null; } return true; }
  if (fin) {
    addEventListener('scroll', function () { if (px !== null) { sx = px; sy = py; } }, { passive: true });
    addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; px = e.clientX; py = e.clientY; if (!reel(e)) return;
      S = S.filter(function (s) { return s.b.isConnected; }); S.forEach(function (s) { dire(s, s.b.contains(e.target) ? s.c(e.target) : ''); }); }, { passive: true, capture: true });
    document.documentElement.addEventListener('mouseleave', function () { S.forEach(function (s) { dire(s, ''); }); });
  }
  window.TAOA_RELIEF = { lie: lie, ancien: /[?&]gl=0/.test(location.search), tenir: bientot, reel: reel, survol: function (b, c, d) { S.push({ b: b, c: c, d: d, k: '' }); } };
})();
