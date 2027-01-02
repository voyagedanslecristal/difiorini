/* The Art of Adornment · les liens des parties en plus, en verre (Laura-Rachel, 2 janvier 2027, 15 h 14 : « pour les liens qui sont sur les parties en plus, remets partout des liens en verre »).
   « Tout voir », sous le Cabinet, est revenu à son lien souligné (18 h 30 : « tout voir du cabinet mieux avant »).
   « Tout le lexique » et « Lire la notice » prennent la vitre des autres boutons : la recette d'atlas-une.js (TAOA_VERRE), ses mesures, ses mots, sa flèche. */
(function () {
  'use strict';
  var B = window.TAOA, W = window.TAOA_VERRE; if (!B || !B.host || !W) return;
  var n = W.n, H = 'html #host#host#host ', L = ['.up-pi .lp-hd .up-to', '.up-pi .lp-tx a'], Q = L.map(function (x) { return H + x; }).join();
  function tous(x, f) { return L.map(function (q) { return H + q + (x || ''); }).join() + f; }
  var s = document.createElement('style');
  s.textContent = L.map(function (x) { var q = H + x; return W(q) + W.mots(q, 18.5) + W.fleche(q); }).join('') +
    tous('', '{box-sizing:border-box;display:inline-flex!important;flex-flow:row nowrap!important;align-items:center;justify-content:center;width:auto;min-width:0;height:' + n(50) + ';margin:0;padding:0 ' + n(24) + ' 0 ' + n(26) + ';text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}') +
    tous(' span', '{all:unset}') + tous(' em', '{all:unset;display:inline!important;font:italic 400 1.13em/1 "EB Garamond","Noto Serif SC",Georgia,serif!important}') + tous('::after', '{transform:none;transition:none}') + tous(':focus-visible', '{outline:1px solid #8A6224;outline-offset:3px}') +
    H + '.up-pi .lp-tx a{margin-top:' + n(16) + '}' +
    '@media (max-width:760px){' + tous('', '{height:46px;padding:0 18px 0 20px;font-size:16.5px}') + tous('::after', '{width:20px;height:7px;margin-left:12px}') + H + '.up-pi .lp-hd .up-to{margin-top:6px}' + H + '.up-pi .lp-tx a{margin-top:14px}}';
  document.head.appendChild(s);
  /* les mots : le premier en romain, la suite en italique, sans la flèche écrite ; --vz défait l'agrandissement de la page */
  function poser() {
    f = 0; L.forEach(function (x) { [].forEach.call(B.host.querySelectorAll(x), function (a) {
      var t = a.textContent.replace(/[\s\u00a0]*→\s*$/, ''); if (!a.querySelector('span') || t !== a.textContent) a.innerHTML = W.dit(t);
      if (a.offsetWidth) { var z = (a.getBoundingClientRect().width / a.offsetWidth || 1).toFixed(3); if (a.style.getPropertyValue('--vz') !== z) a.style.setProperty('--vz', z); }
    }); });
  }
  var f = 0; function bientot() { if (!f) f = requestAnimationFrame(poser); }
  new MutationObserver(bientot).observe(B.host, { childList: true, subtree: true, characterData: true }); addEventListener('resize', bientot); poser();
})();
