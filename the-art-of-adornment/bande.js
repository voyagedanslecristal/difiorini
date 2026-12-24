/* La une à tour de rôle (22 décembre 2026) : cinq essais, cinq tableaux. Chaque tableau parle du sujet de son essai (une.js, champ e) ;
   quand le tableau change, le titre change avec lui. Le passage est celui de la une, jamais l'effet du menu
   (« je ne veux pas qu'on ait le même effet que quand on passe sur le menu »).
   Styles : bande.css. Captures : ?hbi=0 à 4 tient un essai. La bande : la catégorie et le titre de chaque essai, sur une ligne (choisi le 23 décembre). */
(function () {
  var host = document.getElementById('host'), root = document.documentElement;
  if (!host || !window.TAOA_UNE) return;
  root.classList.add('bd'); var essaiEt = /[?&]et=([67])/.exec(location.search); var ef = /[?&]ef=([12])/.exec(location.search); if (ef) root.classList.add('ef' + ef[1]); if (essaiEt) root.classList.add('et' + essaiEt[1]);
  var bande = null, survol = false;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function montrer(slug) {
    var hr = host.querySelector('.hr.hr-f'), l = hr && hr.querySelector('.hr-l'), tx = hr && hr.querySelector('.hr-t'), go = hr && hr.querySelector('.hr-go'); if (!l || !tx) return;
    var as = l.querySelectorAll('a[data-slug]'), a = [].filter.call(as, function (x) { return x.dataset.slug === slug; })[0] || as[0], une = a === as[0];
    /* deux textes superposés, pour passer de l'un à l'autre en fondu */
    var et = tx.querySelectorAll('.bd-et'), vu = tx.querySelector('.bd-et.on');
    if (!une && !(vu && vu.dataset.s === slug)) {
      if (et.length < 2) { for (var k = et.length; k < 2; k++) { var d = el('div', 'bd-et'); d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<div class="hr-k"></div><div class="hr-h"></div><div class="hr-s"></div>'; tx.appendChild(d); } et = tx.querySelectorAll('.bd-et'); }
      var n = et[0] === vu ? et[1] : et[0], cd = host.querySelector('.pv-cds a.pv-cd[data-slug="' + slug + '"] .pv-sf');
      n.dataset.s = slug; n.children[0].textContent = a.dataset.k; n.children[1].textContent = a.dataset.t; n.children[2].textContent = cd ? cd.textContent : '';
      void n.offsetWidth; n.classList.add('on');
    }
    if (vu && (une || vu.dataset.s !== slug)) vu.classList.remove('on');
    hr.classList.toggle('bd-es', !une); [].forEach.call(as, function (x) { x.classList.toggle('on', x === a); });
    if (go) go.dataset.slug = a.dataset.slug;   /* un clic sur la une ouvre l'essai affiché */
  }
  function poser() {
    var hr = host.querySelector('.hr.hr-f'), l = hr && hr.querySelector('.hr-l'), go = hr && hr.querySelector('.hr-go'); if (!l || l === bande) return;
    var ordre = TAOA_UNE.essais, de = {}, tk = hr.querySelector('.hr-t > .hr-k'), th = hr.querySelector('.hr-t > .hr-h');
    [].forEach.call(l.querySelectorAll('a[data-slug]'), function (a) { de[a.dataset.slug] = [a.querySelector('.hr-lk').textContent, a.querySelector('.hr-lt').textContent]; });
    var lead = host.querySelector('.pv-lw a[data-slug]'), ls = lead ? lead.dataset.slug : go ? go.dataset.slug : ordre[0]; if (th) de[ls] = [tk ? tk.textContent : '', th.textContent];
    bande = l; survol = false; l.textContent = '';
    /* l'essai de tête d'abord, puis les autres dans l'ordre des tableaux */
    [ls].concat(ordre.filter(function (s) { return s !== ls && de[s]; })).forEach(function (s) {
      if (!de[s]) return; var a = el('a'); a.href = '#'; a.dataset.slug = s; a.dataset.k = de[s][0]; a.dataset.t = de[s][1]; a.setAttribute('aria-label', de[s][0] + ', ' + de[s][1]);
      a.appendChild(el('span', 'hr-lk', de[s][0])); a.appendChild(el('span', 'hr-lt', de[s][1])); l.appendChild(a);
      function va() { if (matchMedia('(hover:none)').matches) return; survol = true; if (TAOA_UNE.essai() !== s) TAOA_UNE.montrer(s); }
      a.addEventListener('mouseenter', va); a.addEventListener('focus', va);
    });
    l.addEventListener('mouseleave', function () { survol = false; }); l.addEventListener('focusout', function (e) { if (!l.contains(e.relatedTarget)) survol = false; });
    montrer(TAOA_UNE.essai()); tenir();
  }
  /* les titres tiennent toujours sur une ligne, dans toutes les langues ; le corps se règle sur la place disponible */
  function tenir() {
    if (!bande) return; bande.style.setProperty('--bde', 1); if (innerWidth <= 1040) return; var t = 0, n = bande.children.length;
    function large() { t = 0; [].forEach.call(bande.children, function (x) { t += x.offsetWidth; }); return bande.clientWidth - 18 * (n - 1) - t; }
    for (var k = 1; large() < 0 && k > .6;) { k -= .02; bande.style.setProperty('--bde', k.toFixed(2)); }
  }
  addEventListener('resize', tenir); if (document.fonts && document.fonts.ready) document.fonts.ready.then(tenir);
  addEventListener('une-tableau', function (e) { montrer(e.detail.essai); });
  /* tant que la souris tient un titre, le tableau ne change pas */
  window.TAOA_UNE_TENUE = function () { return survol; };
  new MutationObserver(poser).observe(host, { childList: true, subtree: true }); poser();
})();
