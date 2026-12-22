/* À tour de rôle (22 décembre 2026) : à chaque tableau de la une, un autre essai prend le titre ; la bande des quatre essais reste au pied, en retrait.
   Les tableaux et leur passage sont ceux de la une (une.js), jamais l'effet du menu (« je ne veux pas qu'on ait le même effet que quand on passe sur le menu »).
   Grand écran seulement. Styles : bande.css. Essais : ?hbi=0 à 4 tient un essai (0 = la une) ; ?ps=b le passage en rideau. */
(function () {
  var q = new URLSearchParams(location.search), host = document.getElementById('host'), root = document.documentElement;
  if (!host) return;
  root.classList.add('bd'); if (q.get('ps') === 'b') root.classList.add('bd-b');
  var tenu = q.has('hbi'), cur = tenu ? +q.get('hbi') : 0, bande = null, survol = false;
  function grand() { return innerWidth > 900; }
  function montrer(i) {
    var hr = host.querySelector('.hr.hr-f'), l = hr && hr.querySelector('.hr-l'), tx = hr && hr.querySelector('.hr-t'), go = hr && hr.querySelector('.hr-go'); if (!l || !tx) return;
    var as = l.querySelectorAll('a[data-slug]'); if (!grand()) i = 0; cur = i % (as.length + 1); var a = cur ? as[cur - 1] : null;
    /* deux textes superposés, pour passer de l'un à l'autre en fondu */
    var et = tx.querySelectorAll('.bd-et'), vu = tx.querySelector('.bd-et.on');
    if (a && !(vu && vu.dataset.s === a.dataset.slug)) {
      if (et.length < 2) { for (var k = et.length; k < 2; k++) { var d = document.createElement('div'); d.className = 'bd-et'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<div class="hr-k"></div><div class="hr-h"></div><div class="hr-s"></div>'; tx.appendChild(d); } et = tx.querySelectorAll('.bd-et'); }
      var n = et[0] === vu ? et[1] : et[0], cd = host.querySelector('.pv-cds a.pv-cd[data-slug="' + a.dataset.slug + '"] .pv-sf');
      n.dataset.s = a.dataset.slug; n.children[0].textContent = a.querySelector('.hr-lk').textContent; n.children[1].textContent = a.querySelector('.hr-lt').textContent; n.children[2].textContent = cd ? cd.textContent : '';
      void n.offsetWidth; n.classList.add('on');
    }
    if (vu && !(a && vu.dataset.s === a.dataset.slug)) vu.classList.remove('on');
    hr.classList.toggle('bd-es', !!a); [].forEach.call(as, function (x) { x.classList.toggle('on', x === a); });
    /* un clic sur la une ouvre l'essai affiché */
    if (go) { if (!go.dataset.une) go.dataset.une = go.dataset.slug; go.dataset.slug = a ? a.dataset.slug : go.dataset.une; }
  }
  function poser() {
    var l = host.querySelector('.hr.hr-f .hr-l'); if (!l || l === bande) return; bande = l; survol = false;
    [].forEach.call(l.querySelectorAll('a[data-slug]'), function (a, i) { function va() { if (!grand()) return; survol = true; if (cur === i + 1) return; montrer(i + 1); if (window.TAOA_UNE) TAOA_UNE.suivant(); }
      a.addEventListener('mouseenter', va); a.addEventListener('focus', va); });
    l.addEventListener('mouseleave', function () { survol = false; }); l.addEventListener('focusout', function (e) { if (!l.contains(e.relatedTarget)) survol = false; });
    montrer(cur);
  }
  /* une.js prévient quand un tableau en remplace un autre de lui-même */
  addEventListener('une-tableau', function (e) { if (e.detail && e.detail.seul && !tenu && !survol) montrer(cur + 1); });
  addEventListener('resize', function () { if (!grand() && cur) montrer(0); });
  /* tant que la souris tient un titre, le tableau ne change pas */
  window.TAOA_UNE_TENUE = function () { return survol; };
  new MutationObserver(poser).observe(host, { childList: true, subtree: true }); poser();
})();
