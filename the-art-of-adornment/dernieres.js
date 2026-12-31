/* « Dernières publications » (31 décembre 2026) : la bande des cinq essais de la une dit ce qu'elle est et se présente mieux.
   Essais : ?dp=1 le rang, ?dp=2 le sommaire, ?dp=3 la table. Sans ?dp=, rien ne change. Styles : dernieres.css. Après bande.js. */
(function () {
  var host = document.getElementById('host'), root = document.documentElement, v = new URLSearchParams(location.search).get('dp');
  if (!host || !v || !/^[1-9]$/.test(v)) return;
  root.classList.add('dq', 'dq' + v);
  var PARU = { fr: 'Vient de paraître', en: 'Just published', it: 'Appena pubblicato', zh: '新近刊出' };
  var MOTS = { fr: 'Dernières publications', en: 'Latest publications', it: 'Ultime pubblicazioni', zh: '最新刊文' };
  function lg() { return window.TAOA && TAOA.lang ? TAOA.lang() : 'fr'; }
  function poser() {
    var hr = host.querySelector('.hr.hr-f'), l = hr && hr.querySelector('.hr-l'); if (!l || !l.querySelector('a[data-slug]')) return;
    root.style.setProperty('--dqm', '"' + (PARU[lg()] || PARU.fr) + '"');
    var e = hr.querySelector('.dq-e'), mot = MOTS[lg()] || MOTS.fr;
    if (!e) { e = document.createElement('div'); e.className = 'dq-e'; e.appendChild(document.createElement('span')); l.parentNode.insertBefore(e, l); }
    if (e.firstChild.textContent !== mot) { e.firstChild.textContent = mot; setTimeout(function () { dispatchEvent(new Event('resize')); }, 60); }
    hr.style.setProperty('--dqh', l.offsetHeight + 'px');
    /* le chapeau de chaque essai, sous son titre (le sommaire, la table) */
    [].forEach.call(l.querySelectorAll('a[data-slug]'), function (a, i) {
      var s = a.querySelector('.dq-s'); if (s && s.firstChild.textContent) return;
      var cd = host.querySelector('.pv-cds a.pv-cd[data-slug="' + a.dataset.slug + '"] .pv-sf'), cx = hr.querySelector('.hr-t > .hr-s .hr-cx'), t = cd ? cd.textContent : i === 0 && cx ? cx.textContent : '';
      if (!s) { s = document.createElement('span'); s.className = 'dq-s'; s.appendChild(document.createElement('span')); a.appendChild(s); }
      if (t) s.firstChild.textContent = t;
    });
  }
  addEventListener('resize', function () { setTimeout(poser, 120); });
  new MutationObserver(poser).observe(host, { childList: true, subtree: true }); poser();
})();
