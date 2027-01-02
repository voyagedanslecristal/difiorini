/* The Art of Adornment · LA PAGE TOUJOURS À JOUR, 22 décembre 2026.
   Un téléphone garde longtemps un onglet ouvert et le remontre tel quel. Quand on revient sur la une, on relit l'adresse du site :
   si un fichier y porte un numéro de version (?v=) que cette page n'a pas, elle se recharge, une seule fois par version.
   23 décembre : on relit aussi à chaque ouverture, car le téléphone peut rouvrir la page gardée en mémoire sans rien demander au site. */
(function () {
  if (!window.fetch) return;
  var DIR = (window.TAOA_BASE || '') + '/', dernier = 0;
  /* 23 décembre : un essai aussi, tant que la lecture n'est pas commencée (en haut de page, de jour) */
  function surLaUne() { var c = document.documentElement.classList; return location.pathname.replace(/\/$/, '') === (window.TAOA_BASE || '') || c.contains('lc-on') && !c.contains('lc-soir') && scrollY < 200; }
  /* 30 décembre 2026 (« les parties qui sautent ») : jamais pendant qu'on lit. La page ne se recharge que si l'on est encore tout en haut, ou au retour sur l'onglet, avant d'avoir bougé */
  function voir(retour) {
    var y0 = scrollY;
    if (document.visibilityState === 'hidden' || !surLaUne() || Date.now() - dernier < 20000) return;
    dernier = Date.now();   /* TAOA_FRAIS : le voile de l'arrivée (index.html) attend un peu cette réponse ; si la page doit se recharger, c'est avant de paraître */
    /* « reload » : la réponse fraîche remplace aussi celle que le navigateur gardait */
    var lue = window.TAOA_LUE || fetch(DIR, { cache: 'reload' }).then(function (r) { return r.ok ? r.text() : ''; }); window.TAOA_LUE = null;
    lue.then(function (h) {
      var L = h.match(/(?:src|href)="[^"]+\?v=\d+"/g) || [];
      var neuf = L.filter(function (x) { return !document.querySelector('[' + x + ']'); }).join();
      if (!neuf || !surLaUne()) { window.TAOA_FRAIS = 1; return; }
      if (retour === true ? Math.abs(scrollY - y0) > 4 : scrollY > 4) { window.TAOA_FRAIS = 1; return; }
      try { if (sessionStorage.getItem('taoa-maj') === neuf) { window.TAOA_FRAIS = 1; return; } sessionStorage.setItem('taoa-maj', neuf); } catch (e) { window.TAOA_FRAIS = 1; return; }
      /* un essai passe par l'adresse « ?p= » (404.html), que le navigateur garde à part : on la rafraîchit aussi */
      var ch = location.pathname.slice((window.TAOA_BASE || '').length), va = function () { location.reload(); };
      if (ch.length > 1) fetch(DIR + '?p=' + encodeURIComponent(ch), { cache: 'reload' }).then(va, va); else va();
    }).catch(function () { window.TAOA_FRAIS = 1; });
  }
  document.addEventListener('visibilitychange', function () { voir(true); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) voir(true); });
  voir(); setTimeout(voir, 2500);   /* un essai n'est monté qu'un peu après l'ouverture */
})();
