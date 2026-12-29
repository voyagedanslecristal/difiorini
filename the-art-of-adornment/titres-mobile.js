/* The Art of Adornment · le jeu de couleurs d'Opinion sur téléphone (demande de Laura-Rachel, 24 décembre 2026).
   Sur ordinateur, la souris passe sur une œuvre et ses lettres vont du beige à l'encre. Au téléphone, sans souris, les trois œuvres prennent leur tour
   toutes les 2,8 s tant que le bloc est à l'écran. Les couleurs changent aussi quand le téléphone demande de réduire les animations.
   Une touche ouvre toujours l'essai. Sans effet au-dessus de 760 px. ?tm=0 l'éteint. Styles : titres-mobile.css. */
(function () {
  'use strict';
  var B = window.TAOA; if (/[?&]tm=0/.test(location.search) || !B || !B.host || !window.MutationObserver || !window.IntersectionObserver) return;
  var petit = matchMedia('(max-width:760px)'), host = B.host, PAS = 2800; document.documentElement.classList.add('tm');
  function poser(op) {
    if (op.dataset.tmp) return; var L = [].slice.call(op.querySelectorAll('.n-tx[data-k]')), sc = op.querySelector('.sc'); if (!L.length || !sc) return; op.dataset.tmp = '1';
    var k = -1, vu = false, suite = 0;
    function va(n) { k = n; op.dataset.tm = L[n].dataset.k; L.forEach(function (x, j) { x.classList.toggle('tm-on', j === n); }); }
    new IntersectionObserver(function (l) { var v = l[l.length - 1].isIntersecting; if (v && !vu) suite = Date.now() + 900; vu = v; }, { threshold: .5 }).observe(sc);
    var t = setInterval(function () { if (!document.contains(op)) return clearInterval(t); if (!vu || !petit.matches || document.hidden || Date.now() < suite) return; suite = Date.now() + PAS; va((k + 1) % L.length); }, 100);
  }
  var f = 0; function tout() { f = 0; [].forEach.call(host.querySelectorAll('.op0'), poser); }
  new MutationObserver(function () { if (!f) f = requestAnimationFrame(tout); }).observe(host, { childList: true, subtree: true }); tout();
})();
