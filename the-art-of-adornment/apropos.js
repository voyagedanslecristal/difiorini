/* « À propos » et « Contact » ont chacun leur page, a-propos/ et contact/ (demandes de Laura-Rachel des 22 et 23 décembre 2026 : une partie distincte, puis deux pages distinctes).
   Ici, les liens qui y mènent : ceux du pied de page, et deux lignes dans le menu du téléphone. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  var P = (window.TAOA_BASE || '') + '/a-propos/', PC = (window.TAOA_BASE || '') + '/contact/', T = { fr: ['À propos', 'Contact'], en: ['About', 'Contact'], it: ['Profilo', 'Contatti'], zh: ['简介', '联系'] };
  var A = { 'À propos': 1, 'About': 1, 'Chi siamo': 1, '简介': 1 }, C = { 'Contact': 1, 'Contatti': 1, '联系': 1 };
  function liens() {
    /* le pied de page écrit ces deux liens sans adresse (essai.js), ou avec les ancres #a-propos et #contact */
    document.querySelectorAll('.pv-ft a:not([href]),a[href="#a-propos"],a[href="#contact"]').forEach(function (a) {
      var t = a.textContent.trim(), h = a.getAttribute('href'); if (h === '#contact' || (!h && C[t])) a.setAttribute('href', PC); else if (h === '#a-propos' || (!h && A[t])) a.setAttribute('href', P);
    });
    var m = document.querySelector('nav.tb .hd-m'), l = B.lang(); if (!T[l]) l = 'en'; if (!m) return;
    var v = m.querySelectorAll('.ap-xm'), fin = m.querySelector('.tb-l'); if (v.length === 2 && v[0].textContent === T[l][0] && v[1].nextElementSibling === fin) return;
    v.forEach(function (a) { a.remove(); });
    T[l].forEach(function (n, i) { var a = document.createElement('a'); a.className = 'ap-xm'; a.href = i ? PC : P; a.textContent = n; m.insertBefore(a, fin); });
  }
  var t = 0; function dem() { if (!t) t = setTimeout(function () { t = 0; liens(); }, 80); }
  var o = new MutationObserver(dem); o.observe(document.body, { childList: true, subtree: true }); liens();
})();
