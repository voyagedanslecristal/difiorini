/* The Art of Adornment · les grandes rubriques de la une sur téléphone, à l'essai (23 décembre 2026).
   Inactif sans l'adresse ?rm=1 à 4, et sans effet au-dessus de 760 px. Styles : rubriques-mobile.css.
   1 la une de la rubrique · 2 le titre qui s'allume · 3 à tour de rôle · 4 la nature morte */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]rm=([1-4])(?!\d)/) || [])[1], B = window.TAOA; if (!V || !B || !B.host || !window.MutationObserver) return;
  var petit = matchMedia('(max-width:760px)'), calme = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement, host = B.host;
  root.classList.add('rm', 'rm' + V);
  /* la place réelle du bijou dans son image transparente de 1400 × 933 : gauche, haut, droite, bas */
  var BJ = { 'lab-grown': [540, 51, 858, 881], forever: [154, 76, 1246, 856], inclusion: [362, 66, 1037, 866], gold: [170, 71, 1230, 861], icon: [416, 66, 984, 866], time: [395, 71, 1005, 861], virtues: [414, 71, 985, 861], purpose: [151, 186, 1248, 746] };
  function $(q, r) { return [].slice.call(r.querySelectorAll(q)); }
  function choisir(rk, k) { if (rk.dataset.act === String(k)) return; rk.dataset.act = k; $('.es', rk).forEach(function (e, j) { e.classList.toggle('rm-on', j === k); }); $('.mj i', rk).forEach(function (i) { i.classList.toggle('rm-on', i.classList.contains('f' + k)); }); }
  function poser(rk) {
    if (rk.dataset.rm) return; var es = $('.es', rk), ca = rk.querySelector('.ca'), L = $('.mj i:not(.sp)', rk); if (!es.length || !ca || !L.length) return; rk.dataset.rm = V;
    L.forEach(function (i, j) { i.classList.add('f' + Math.min(es.length - 1, Math.floor((j + .5) / L.length * es.length))); });
    es.forEach(function (e) {
      var b = BJ[e.dataset.e], im = e.querySelector('.im'), g = im && im.querySelector('img'); if (!g) return; var w = b ? b[2] - b[0] : 3, h = b ? b[3] - b[1] : 2;
      im.style.setProperty('--r', (w / h).toFixed(4));
      if (b) { im.style.setProperty('--iw', (1400 / w * 100).toFixed(2) + '%'); im.style.setProperty('--ix', (-b[0] / w * 100).toFixed(2) + '%'); im.style.setProperty('--iy', (-b[1] / h * 100).toFixed(2) + '%'); }
    });
    rk.classList.toggle('rm-ph', !es[0].querySelector('.im.jo')); rk.classList.toggle('rm-3ph', !rk.querySelector('.im.jo'));
    if (V === '2') {
      var at = 0, voir = function () { at = 0; if (!petit.matches) return; var c = ca.getBoundingClientRect(), m = c.left + c.width / 2, best = 0, bd = 1e9; es.forEach(function (e, j) { var r = e.getBoundingClientRect(), d = (r.left + r.width / 2 - m) / r.width; if (Math.abs(d) < bd) { bd = Math.abs(d); best = j; } e.style.setProperty('--d', Math.min(1, Math.abs(d)).toFixed(3)); }); choisir(rk, best); };
      ca.addEventListener('scroll', function () { if (!at) at = requestAnimationFrame(voir); }, { passive: true }); addEventListener('resize', voir); voir();
      choisir(rk, 0);
    }
    if (V === '3') {
      var vu = 0, touche = 0, x0 = null, y0 = 0; choisir(rk, 0);
      /* une seule touche ouvre l'essai, comme partout au téléphone ; son œuvre prend aussitôt la scène */
      ca.addEventListener('click', function (e) { var k = es.indexOf(e.target.closest('.es')); if (k < 0) return; touche = 1; choisir(rk, k); }, true);
      ca.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      ca.addEventListener('touchend', function (e) { if (x0 == null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null; if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return; touche = 1; choisir(rk, (+rk.dataset.act + (dx < 0 ? 1 : es.length - 1)) % es.length); }, { passive: true });
      if (window.IntersectionObserver) new IntersectionObserver(function (l) { vu = l[l.length - 1].isIntersecting; }, { threshold: .6 }).observe(ca);
      if (!calme) { var tm = setInterval(function () { if (!document.contains(rk) || touche) return clearInterval(tm); if (vu && petit.matches && !document.hidden) choisir(rk, (+rk.dataset.act + 1) % es.length); }, 4200); }
    }
  }
  var f = 0; function tout() { f = 0; $('.n-rk', host).forEach(poser); }
  new MutationObserver(function () { if (!f) f = requestAnimationFrame(tout); }).observe(host, { childList: true, subtree: true }); tout();
})();
