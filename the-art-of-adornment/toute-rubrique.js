/* The Art of Adornment · à l'ordinateur, sous les trois articles de chaque grande rubrique, à droite : le lien vers toute la rubrique
   (demande de Laura-Rachel, 2 janvier 2027 : « en bas à droite un lien comme TOUT LE LEXIQUE flèche qui indique TOUTE LA RUBRIQUE ou semblable »).
   Essais : ?tr=1 le jumeau de « Tout le lexique » · 2 petites capitales et filet jusqu'au bord, comme au téléphone · 3 « Entrer dans la rubrique » · 4 « La rubrique Gemmes ». Sans ?tr=, rien.
   Le téléphone a déjà le sien (articles-mobile.js). Styles : toute-rubrique.css. parties.js compte ce lien comme dernier mot de la partie (BAS). */
(function () {
  'use strict';
  var B = window.TAOA, m = /[?&]tr=([1-4])/.exec(location.search), V = m ? +m[1] : 0, f = 0; if (!V || !B || !B.host || !window.MutationObserver) return;
  /* romain puis italique, comme les titres de la revue ; % = le nom de la rubrique */
  var T = {
    fr: ['Toute la rubrique', 'Toute la rubrique', 'Entrer <em>dans la rubrique</em>', 'La rubrique <em>%</em>'],
    en: ['The whole section', 'The whole section', 'Enter <em>the section</em>', 'The section <em>%</em>'],
    it: ['Tutta la sezione', 'Tutta la sezione', 'Entrare <em>nella sezione</em>', 'La sezione <em>%</em>'],
    zh: ['查看整个栏目', '查看整个栏目', '进入栏目', '%栏目']
  };
  document.documentElement.classList.add('tqr', 'tqr-' + V);
  function poser() {
    f = 0;
    [].forEach.call(B.host.querySelectorAll('.n-rk'), function (r) {
      if (r.querySelector('.tqr-l')) return;
      var l = (r.closest('[lang]') || document.documentElement).lang.slice(0, 2), t = r.querySelector('.mj'), b = document.createElement('button');
      b.type = 'button'; b.className = 'tqr-l';
      b.innerHTML = '<span class="tqr-m">' + (T[l] || T.en)[V - 1].replace('%', t ? t.getAttribute('aria-label') || t.textContent : '') + '</span><i aria-hidden="true">' + (V === 1 ? '→' : '') + '</i>';
      if (V !== 4 && t) b.setAttribute('aria-label', b.firstChild.textContent + ' : ' + (t.getAttribute('aria-label') || t.textContent));
      b.addEventListener('click', function (e) { e.stopPropagation(); if (B.rubrique) B.rubrique(r.dataset.r); });
      (r.querySelector('.n-rb') || r).appendChild(b);
    });
  }
  new MutationObserver(function () { if (!f) f = requestAnimationFrame(poser); }).observe(B.host, { childList: true, subtree: true }); poser();
})();
