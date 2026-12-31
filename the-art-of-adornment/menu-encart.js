/* The Art of Adornment · les encarts des rubriques au survol du menu, sur grand écran : « le texte en colonne à gauche », choisi par Laura-Rachel le 31 décembre 2026 (styles : menu-encart.css).
   La base reste « le tableau de la rubrique » (une-plus.js, mondes()). Ici : la phrase de chaque essai sous son titre, et le titre survolé qui s'éclaire. ?me=0 rend l'encart d'avant. */
(function () {
  var root = document.documentElement, nav = document.querySelector('nav.tb');
  if (!nav || !root.classList.contains('up-mnj') || /[?&]me=0(&|$)/.test(location.search)) return;
  root.classList.add('me');
  var DEK = {};
  function langue() { var l = (root.lang || 'fr').slice(0, 2); return /^(fr|en|it|zh)$/.test(l) ? l : 'fr'; }
  /* la phrase courte de chaque essai (dek), déjà écrite dans les textes de la revue */
  function deks(l, cb) {
    if (DEK[l]) return cb(DEK[l]);
    fetch('perspectives-' + l + '.txt').then(function (r) { return r.text(); }).then(function (t) {
      var d = {}; t.replace(/\r/g, '').split(/^=== */m).slice(1).forEach(function (b) { var m = b.match(/^dek:\s*(.*)$/m); if (m) d[b.split('\n')[0].trim()] = m[1].replace(/'/g, '’').replace(/ ([?!:;»])/g, '\u00a0$1'); }); DEK[l] = d; cb(d);
    }).catch(function () {});
  }
  function mk(c, p, t) { var e = document.createElement('span'); e.className = c; e.textContent = t; p.appendChild(e); }
  function habille() {
    var fi = nav.querySelector('.lc-fe .fi'); if (!fi || !fi.dataset.tj || fi.dataset.me) return; fi.dataset.me = '1';
    var bs = fi.querySelectorAll('button[data-v]');
    bs.forEach(function (b) { var t = b.querySelector('b'), x = t.textContent; t.textContent = ''; mk('me-t', t, x); });
    deks(langue(), function (d) { bs.forEach(function (b) { if (d[b.dataset.v] && !b.querySelector('.me-d')) mk('me-d', b, d[b.dataset.v]); }); });
  }
  new MutationObserver(habille).observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-tj'] });
})();
