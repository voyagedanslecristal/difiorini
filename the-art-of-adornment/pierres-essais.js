/* Encart du lexique des pierres sur la page principale : essais du 28 décembre 2026, deuxième série, sans effet sans le paramètre.
   ?ec=4 l'index, ?ec=5 les sept cases, ?ec=6 le grand titre. Se pose sur la scène de pierres.js. Styles : pierres-essais.css. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]ec=([456])/) || [])[1]; if (!V) return;
  var H = document.documentElement; H.classList.add('ec', 'ec-' + V); window.LP_ZO = 1.42;
  /* de la plus dure à la plus tendre, dans l'ordre de la page du lexique */
  if (V === '4') window.LP_RANG = ['Diamant', 'Rubis', 'Saphir', 'Saphir padparadscha', 'Alexandrite', 'Œil-de-chat', 'Spinelle', 'Topaze', 'Émeraude', 'Aigue-marine', 'Morganite', 'Héliodore', 'Zircon', 'Tourmaline', 'Tsavorite', 'Spessartite', 'Rhodolite', 'Tourmaline Paraíba', 'Rubellite', 'Iolite', 'Améthyste', 'Citrine', 'Cristal de roche', 'Grenat', 'Œil-de-tigre', 'Agate', 'Onyx', 'Cornaline', 'Péridot', 'Démantoïde', 'Calcédoine', 'Chrysoprase', 'Sardoine', 'Héliotrope', 'Jaspe', 'Kunzite', 'Jade', 'Tanzanite', 'Pierre de lune', 'Marcassite', 'Labradorite', 'Opale', 'Hématite', 'Turquoise', 'Lapis-lazuli', 'Sphène', 'Obsidienne', 'Malachite', 'Rhodochrosite', 'Corail', 'Perle', 'Nacre', 'Jais', 'Ivoire', 'Écaille', 'Ambre', 'Escarboucle'];
  if (V === '5') window.LP_RANG = ['Diamant', 'Rubis', 'Saphir', 'Émeraude', 'Améthyste', 'Opale', 'Perle'];
  function monter() {
    var rg = document.querySelector('.up-pi .up-rg.lp-rg'); if (!rg || rg.dataset.ec || !rg.querySelector('.lp-ec')) return; rg.dataset.ec = V;
    var ec = rg.querySelector('.lp-ec'), gn = rg.querySelector('.lp-gn'), li = [].slice.call(ec.children), tm = 0;
    var suivre = function () { rg.style.setProperty('--i', Math.max(0, li.findIndex(function (l) { return l.firstChild.classList.contains('on'); }))); };
    suivre(); new MutationObserver(suivre).observe(gn, { childList: true, characterData: true, subtree: true });
    /* la souris qui s'arrête sur un nom montre sa pierre ; le clic aussi, et « Lire la notice » ouvre la page */
    if (matchMedia('(hover:hover)').matches) li.forEach(function (l, i) {
      l.addEventListener('mouseenter', function () { clearTimeout(tm); tm = setTimeout(function () { if (!l.firstChild.classList.contains('on')) window.LP_SEL(i); }, 160); });
      l.addEventListener('mouseleave', function () { clearTimeout(tm); });
    });
  }
  new MutationObserver(monter).observe(H, { childList: true, subtree: true }); monter();
})();
