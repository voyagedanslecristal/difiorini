/* À tour de rôle (choisi par Laura-Rachel le 22 décembre 2026) : la une passe d'un essai à l'autre, chacun avec le tableau de sa rubrique ;
   la bande des quatre essais reste au pied, en retrait. Grand écran seulement. Styles : bande.css. Essai : ?hbi=0 à 4 tient un essai (0 = la une). */
(function () {
  var q = new URLSearchParams(location.search), host = document.getElementById('host');
  if (!host) return;
  document.documentElement.classList.add('bd');
  var tenu = q.has('hbi'), n = +(q.get('hbi') || 0);
  /* La une passe d'elle-même d'un essai à l'autre, par la bande « comme le menu » (bandeM, une-plus.js). La souris sur un titre prend la main. */
  var pt = 0, pl = null, pn = 0;
  function tour() {
    var hr = host.querySelector('.hr.hr-f'), l = hr && hr.querySelector('.hr-l'); if (!l) return; if (l === pl) return; pl = l; pn = 0;
    var as = l.querySelectorAll('a[data-slug]'), nav = document.querySelector('nav.tb');
    function va(i) { pn = i; if (i) as[i - 1].dispatchEvent(new Event('mouseenter')); else l.dispatchEvent(new Event('mouseleave')); }
    function suite() { clearInterval(pt); if (tenu || matchMedia('(prefers-reduced-motion:reduce)').matches) return; pt = setInterval(function () {
      if (!l.isConnected || document.hidden || innerWidth <= 900 || scrollY > 400 || l.matches(':hover') || l.contains(document.activeElement) || nav.classList.contains('lc-ouv')) return; va((pn + 1) % (as.length + 1)); }, 7000); }
    l.addEventListener('mouseleave', function (e) { if (e.isTrusted) { pn = 0; suite(); } });
    if (tenu) setTimeout(function () { va(n); }, 1200); suite();
  }
  new MutationObserver(tour).observe(host, { childList: true, subtree: true }); tour();
})();
