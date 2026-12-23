/* La une à tour de rôle (22 décembre 2026) : cinq essais, cinq tableaux. Chaque tableau parle du sujet de son essai (une.js, champ e) ;
   quand le tableau change, le titre change avec lui. Le passage est celui de la une, jamais l'effet du menu
   (« je ne veux pas qu'on ait le même effet que quand on passe sur le menu »).
   Styles : bande.css. Captures : ?hbi=0 à 4 tient un essai. Dessins de la bande : ?bv=a (sommaire resserré), c (les rubriques seules), d (les cinq tableaux entiers, en petit), e (une seule ligne de titres). */
(function () {
  var q = new URLSearchParams(location.search), host = document.getElementById('host'), root = document.documentElement;
  if (!host || !window.TAOA_UNE) return;
  var bv = /^[acde]$/.test(q.get('bv') || '') ? q.get('bv') : 'a';
  root.classList.add('bd', 'bd-' + bv);
  var bande = null, survol = false;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  /* un titre sur deux lignes : à la virgule s'il y en a une, sinon au plus égal */
  function deux(t) {
    var e = el('span', 'hr-lt'), m = /^(.+?[,:]) (.+)$/.exec(t), a, b;
    if (m) { a = m[1]; b = m[2]; } else { var w = t.split(' '), best = 1e9; for (var i = 1; i < w.length; i++) { var x = w.slice(0, i).join(' '), y = w.slice(i).join(' '), d = Math.max(x.length, y.length); if (d < best) { best = d; a = x; b = y; } } }
    if (!b) { e.textContent = t; return e; }
    e.appendChild(el('span', 'bd-l', a)); e.appendChild(document.createTextNode(' ')); e.appendChild(el('span', 'bd-l', b)); return e;
  }
  /* d : le tableau entier de chaque essai, en petit, à ses vraies proportions ; au doigt, un premier appui le montre en grand */
  function vignette(a, s) {
    [['g', TAOA_UNE.oeuvre(s, true)], ['p', TAOA_UNE.oeuvre(s, false)]].forEach(function (x) { var im = new Image(); im.alt = ''; im.className = 'bd-' + x[0]; im.decoding = 'async'; im.loading = 'lazy'; im.src = 'une/mini-' + x[1] + '.webp'; a.appendChild(im); });
    a.addEventListener('click', function (e) { if (matchMedia('(hover:none)').matches && !a.classList.contains('on')) { e.preventDefault(); e.stopPropagation(); TAOA_UNE.montrer(s); } });
  }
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
      if (bv === 'd') { vignette(a, s); l.appendChild(a); } else { a.appendChild(el('span', 'hr-lk', de[s][0])); a.appendChild(bv === 'e' ? el('span', 'hr-lt', de[s][1]) : deux(de[s][1])); l.appendChild(a); }
      function va() { if (matchMedia('(hover:none)').matches) return; survol = true; if (TAOA_UNE.essai() !== s) TAOA_UNE.montrer(s); }
      a.addEventListener('mouseenter', va); a.addEventListener('focus', va);
    });
    l.addEventListener('mouseleave', function () { survol = false; }); l.addEventListener('focusout', function (e) { if (!l.contains(e.relatedTarget)) survol = false; });
    montrer(TAOA_UNE.essai()); tenir();
  }
  /* e : les titres tiennent toujours sur une ligne, dans toutes les langues ; le corps se règle sur la place disponible */
  function tenir() {
    if (bv !== 'e' || !bande || innerWidth <= 900) return; bande.style.setProperty('--bde', 1); var t = 0, n = bande.children.length;
    [].forEach.call(bande.querySelectorAll('.hr-lt'), function (x) { t += x.scrollWidth; }); if (t) bande.style.setProperty('--bde', Math.min(1, (bande.clientWidth - 18 * (n - 1)) / t).toFixed(3));
  }
  addEventListener('resize', tenir); if (document.fonts && document.fonts.ready) document.fonts.ready.then(tenir);
  addEventListener('une-tableau', function (e) { montrer(e.detail.essai); });
  /* tant que la souris tient un titre, le tableau ne change pas */
  window.TAOA_UNE_TENUE = function () { return survol; };
  new MutationObserver(poser).observe(host, { childList: true, subtree: true }); poser();
})();
