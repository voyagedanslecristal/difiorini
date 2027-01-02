/* The Art of Adornment · à l'ordinateur, sous les trois articles de chaque grande rubrique, à droite : « Toute la rubrique »
   (demande de Laura-Rachel, 2 janvier 2027 : « en bas à droite un lien comme TOUT LE LEXIQUE flèche qui indique TOUTE LA RUBRIQUE ou semblable »).
   « Petites capitales et filet », choisi par elle le 2 janvier à 12 h 15 : les lettres du téléphone, le filet (noir, rouge au survol) sort par le bord de la fenêtre.
   Le téléphone a déjà le sien (articles-mobile.js). Styles : toute-rubrique.css. parties.js compte ce lien comme dernier mot de la partie (BAS). */
(function () {
  'use strict';
  var B = window.TAOA, f = 0; if (!B || !B.host || !window.MutationObserver) return;
  var T = { fr: 'Toute la rubrique', en: 'The whole section', it: 'Tutta la sezione', zh: '查看整个栏目' };
  document.documentElement.classList.add('tqr');
  function poser() {
    f = 0;
    [].forEach.call(B.host.querySelectorAll('.n-rk'), function (r) {
      if (r.querySelector('.tqr-l')) return;
      var l = (r.closest('[lang]') || document.documentElement).lang.slice(0, 2), t = r.querySelector('.mj'), b = document.createElement('button');
      b.type = 'button'; b.className = 'tqr-l'; b.innerHTML = '<span class="tqr-m">' + (T[l] || T.en) + '</span><i aria-hidden="true"></i>';
      if (t) b.setAttribute('aria-label', b.textContent + ' : ' + (t.getAttribute('aria-label') || t.textContent));
      b.addEventListener('click', function (e) { e.stopPropagation(); if (B.rubrique) B.rubrique(r.dataset.r); });
      (r.querySelector('.n-rb') || r).appendChild(b);
    });
  }
  new MutationObserver(function () { if (!f) f = requestAnimationFrame(poser); }).observe(B.host, { childList: true, subtree: true }); poser();
})();
