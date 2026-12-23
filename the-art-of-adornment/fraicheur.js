/* The Art of Adornment · LA PAGE TOUJOURS À JOUR, 22 décembre 2026.
   Un téléphone garde longtemps un onglet ouvert et le remontre tel quel. Quand on revient sur la une, on relit l'adresse du site :
   si un fichier y porte un numéro de version (?v=) que cette page n'a pas, elle se recharge, une seule fois par version.
   23 décembre : on relit aussi à chaque ouverture, car le téléphone peut rouvrir la page gardée en mémoire sans rien demander au site. */
(function () {
  if (!window.fetch) return;
  var DIR = (window.TAOA_BASE || '') + '/', dernier = 0;
  /* 23 décembre : un essai aussi, tant que la lecture n'est pas commencée (en haut de page, de jour) */
  function surLaUne() { var c = document.documentElement.classList; return location.pathname.replace(/\/$/, '') === (window.TAOA_BASE || '') || c.contains('lc-on') && !c.contains('lc-soir') && scrollY < 200; }
  function voir() {
    if (document.visibilityState === 'hidden' || !surLaUne() || Date.now() - dernier < 20000) return;
    dernier = Date.now();
    /* « reload » : la réponse fraîche remplace aussi celle que le navigateur gardait */
    fetch(DIR, { cache: 'reload' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (h) {
      var L = h.match(/(?:src|href)="[^"]+\?v=\d+"/g) || [];
      var neuf = L.filter(function (x) { return !document.querySelector('[' + x + ']'); }).join();
      if (!neuf || !surLaUne()) return;
      try { if (sessionStorage.getItem('taoa-maj') === neuf) return; sessionStorage.setItem('taoa-maj', neuf); } catch (e) { return; }
      /* un essai passe par l'adresse « ?p= » (404.html), que le navigateur garde à part : on la rafraîchit aussi */
      var ch = location.pathname.slice((window.TAOA_BASE || '').length), va = function () { location.reload(); };
      if (ch.length > 1) fetch(DIR + '?p=' + encodeURIComponent(ch), { cache: 'reload' }).then(va, va); else va();
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', voir);
  window.addEventListener('pageshow', function (e) { if (e.persisted) voir(); });
  voir(); setTimeout(voir, 2500);   /* un essai n'est monté qu'un peu après l'ouverture */
})();
