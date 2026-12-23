/* « À propos » et « Contact » ont leur page, a-propos/ (demande de Laura-Rachel du 22 décembre 2026 : une partie distincte).
   Ici, les liens qui y mènent : ceux du pied de page, et deux lignes dans le menu du téléphone. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  var P = (window.TAOA_BASE || '') + '/a-propos/', T = { fr: ['À propos', 'Contact'], en: ['About', 'Contact'], it: ['Profilo', 'Contatti'], zh: ['简介', '联系'] };
  var A = { 'À propos': 1, 'About': 1, 'Chi siamo': 1, '简介': 1 }, C = { 'Contact': 1, 'Contatti': 1, '联系': 1 };
  function liens() {
    /* le pied de page écrit ces deux liens sans adresse (essai.js), ou avec les ancres #a-propos et #contact */
    document.querySelectorAll('.pv-ft a:not([href]),a[href="#a-propos"],a[href="#contact"]').forEach(function (a) {
      var t = a.textContent.trim(), h = a.getAttribute('href'); if (h === '#contact' || (!h && C[t])) a.setAttribute('href', P + '#contact'); else if (h === '#a-propos' || (!h && A[t])) a.setAttribute('href', P);
    });
    var m = document.querySelector('nav.tb .hd-m'), l = B.lang(); if (!T[l]) l = 'en'; if (!m) return;
    var v = m.querySelectorAll('.ap-xm'), fin = m.querySelector('.tb-l'); if (v.length === 2 && v[0].textContent === T[l][0] && v[1].nextElementSibling === fin) return;
    v.forEach(function (a) { a.remove(); });
    T[l].forEach(function (n, i) { var a = document.createElement('a'); a.className = 'ap-xm'; a.href = P + (i ? '#contact' : ''); a.textContent = n; m.insertBefore(a, fin); });
  }
  var t = 0; function dem() { if (!t) t = setTimeout(function () { t = 0; liens(); }, 80); }
  var o = new MutationObserver(dem); o.observe(document.body, { childList: true, subtree: true }); liens();
})();
