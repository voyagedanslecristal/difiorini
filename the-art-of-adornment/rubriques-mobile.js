/* The Art of Adornment · les grandes rubriques de la une sur téléphone (choix de Laura-Rachel, 23 décembre 2026).
   Une seule scène par rubrique : l'œuvre change d'elle-même ou d'un glissement du doigt, les trois titres restent lisibles dessous.
   Sans effet au-dessus de 760 px. ?rm=0 rend l'ancien défilement. Styles : rubriques-mobile.css. */
(function () {
  'use strict';
  var B = window.TAOA; if (/[?&]rm=0/.test(location.search) || !B || !B.host || !window.MutationObserver) return;
  var petit = matchMedia('(max-width:760px)'), root = document.documentElement, host = B.host;
  root.classList.add('rm3');
  /* la place réelle du bijou dans son image transparente de 1400 × 933 : gauche, haut, droite, bas */
  var BJ = { 'lab-grown': [540, 51, 858, 881], forever: [154, 76, 1246, 856], inclusion: [362, 66, 1037, 866], gold: [170, 71, 1230, 861], icon: [416, 66, 984, 866], time: [395, 71, 1005, 861], virtues: [414, 71, 985, 861], purpose: [151, 186, 1248, 746] };
  function $(q, r) { return [].slice.call(r.querySelectorAll(q)); }
  function choisir(rk, k) { if (rk.dataset.act === String(k)) return; rk.dataset.act = k; $('.es', rk).forEach(function (e, j) { e.classList.toggle('rm-on', j === k); }); $('.mj i', rk).forEach(function (i) { i.classList.toggle('rm-on', i.classList.contains('f' + k)); }); }
  function poser(rk) {
    if (rk.dataset.rm) return; var es = $('.es', rk), ca = rk.querySelector('.ca'), L = $('.mj i:not(.sp)', rk); if (!es.length || !ca || !L.length) return; rk.dataset.rm = '1';
    L.forEach(function (i, j) { i.classList.add('f' + Math.min(es.length - 1, Math.floor((j + .5) / L.length * es.length))); });
    es.forEach(function (e) {
      var b = BJ[e.dataset.e], im = e.querySelector('.im'), g = im && im.querySelector('img'); if (!g) return; var w = b ? b[2] - b[0] : 3, h = b ? b[3] - b[1] : 2;
      im.style.setProperty('--r', (w / h).toFixed(4));
      if (b) { im.style.setProperty('--iw', (1400 / w * 100).toFixed(2) + '%'); im.style.setProperty('--ix', (-b[0] / w * 100).toFixed(2) + '%'); im.style.setProperty('--iy', (-b[1] / h * 100).toFixed(2) + '%'); }
    });
    rk.classList.toggle('rm-photo', !!rk.querySelector('.es .im:not(.jo)')); /* un tableau en pleine largeur donne la hauteur de la scène */
    {
      /* le rythme (Laura-Rachel, 24 décembre : « elles doivent défiler moins vite », après 1,2 s la veille) : une œuvre toutes les 2,8 s ;
         après un geste du doigt, l'œuvre choisie reste un peu, puis le défilé reprend */
      var PREM = 1400, PAS = 7000, REPOS = 5000, vu = 0, suite = 0, x0 = null, y0 = 0; choisir(rk, 0);
      /* pour articles-mobile.js (essais de présentation, ?ra=) : choisir une œuvre de l'extérieur ; fixe = true : le défilé s'arrête ; un nombre : il attend ce temps-là (ms) */
      rk._rmVa = function (k, fixe) { suite = fixe === true ? Infinity : Date.now() + (fixe || REPOS); choisir(rk, k); };
      /* une seule touche ouvre l'essai, comme partout au téléphone ; son œuvre prend aussitôt la scène */
      ca.addEventListener('click', function (e) { var k = es.indexOf(e.target.closest('.es')); if (k < 0 || rk.dataset.raF) return; suite = Date.now() + REPOS; choisir(rk, k); }, true);
      ca.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      ca.addEventListener('touchend', function (e) { if (x0 == null || rk.dataset.raF) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null; if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return; suite = Date.now() + REPOS; choisir(rk, (+rk.dataset.act + (dx < 0 ? 1 : es.length - 1)) % es.length); }, { passive: true });
      if (window.IntersectionObserver) new IntersectionObserver(function (l) { var v = l[l.length - 1].intersectionRatio >= .29; if (v && !vu) suite = Math.max(suite, Date.now() + PREM); vu = v; }, { threshold: .3 }).observe(ca);
      /* les trois images se chargent dès que la rubrique approche ; on ne passe jamais à une image qui n'est pas encore là */
      var IM = es.map(function (e) { return e.querySelector('.im img'); });
      if (window.IntersectionObserver) { var ap = new IntersectionObserver(function (l) { if (!l[l.length - 1].isIntersecting || !petit.matches) return; ap.disconnect(); IM.forEach(function (g) { if (g) g.loading = 'eager'; }); }, { rootMargin: '1400px 0px' }); ap.observe(ca); }
      /* le défilé a lieu aussi quand le téléphone demande de réduire les animations (24 décembre : « les articles et images ne défilent toujours pas ») : les œuvres se remplacent alors en fondu, sans glisser */
      var tm = setInterval(function () { if (!document.contains(rk)) return clearInterval(tm); if (!vu || rk.dataset.raF || !petit.matches || document.hidden || Date.now() < suite) return; var k = (+rk.dataset.act + 1) % es.length, g = IM[k]; if (g && !(g.complete && g.naturalWidth)) return; suite = Date.now() + PAS; choisir(rk, k); }, 60);
    }
  }
  /* 30 décembre 2026 (« quand on glisse vers le bas, il faut que le titre disparaisse légèrement derrière l'image, le même effet que sur la version web ») :
     à mesure que la rubrique monte dans l'écran, le grand titre descend peu à peu derrière l'œuvre (--rt, de 0 à 1) ; son haut reste toujours visible */
  var fg = 0; function glisse() { fg = 0; if (!petit.matches) return; var H = innerHeight; $('.n-rk', host).forEach(function (rk) { var r = rk.getBoundingClientRect(); if (r.bottom < -50 || r.top > H + 50) return; var q = Math.max(0, Math.min(1, (H * .66 - r.top) / (H * .52))); rk.style.setProperty('--rt', (q * q * (3 - 2 * q)).toFixed(3)); }); }
  addEventListener('scroll', function () { if (!fg) fg = requestAnimationFrame(glisse); }, { passive: true }); addEventListener('resize', glisse);
  var f = 0; function tout() { f = 0; $('.n-rk', host).forEach(poser); glisse(); }
  new MutationObserver(function () { if (!f) f = requestAnimationFrame(tout); }).observe(host, { childList: true, subtree: true }); tout();
})();
