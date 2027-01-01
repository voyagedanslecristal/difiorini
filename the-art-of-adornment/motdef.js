/* La définition du mot du jour, dans une plaque de verre fumé (choisie par Laura-Rachel le 22 décembre 2026, sans cadre).
   Un clic sur le mot du jour de la ligne de tête (.mjx, motjour.js) ouvre sa notice du lexique au lieu de quitter la une :
   le logo s'efface et la plaque se pose à sa place, entre le filet de tête et la barre des rubriques.
   Un mot de « Voir aussi » s'ouvre dans le même verre. ?mot=<nom> force le mot montré (essais).
   Les autres propositions restent dans l'historique (commit 62514bd). */
(function () {
  var H = document.documentElement;
  var LEX = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/lexique/';
  var DATA = null, box = null, ouvert = false;
  var duJour = '', courant = '', y0 = 0, clavier = false, FORCE = decodeURIComponent((location.search.match(/[?&]mot=([^&]+)/) || [])[1] || '');
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function charge(fn) {
    if (DATA) return fn(DATA);
    fetch(LEX + 'lexique.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; fn(d); }).catch(function () {});
  }
  /* « Voir aussi : A, B. Pierres : C, D. » : les renvois, en texte seul */
  function renvois(v, d) {
    var P = {}, M = {}; d.pierres.forEach(function (p) { P[slug(p.n)] = 1; }); d.mots.forEach(function (m) { M[slug(m.n)] = 1; });
    return (v || '').split(/\.\s*/).filter(Boolean).map(function (part) {
      var k = part.indexOf(':'); if (k < 0) return { lab: '', items: [{ w: part.trim() }] };
      var lab = part.slice(0, k).trim();
      return { lab: lab, items: part.slice(k + 1).split(/,\s*/).map(function (w) { w = w.trim(); var g = slug(w);
        return { w: w, m: lab === 'Voir aussi' && M[g] ? g : '', h: lab === 'Pierres' && P[g] ? LEX + '#pierre-' + g : '' }; }) };
    });
  }
  function noticeT(m, d) {
    var lab = m.n === duJour ? ((document.querySelector('a.mjx .mjx-k') || {}).textContent || 'Le mot du jour') : 'Le lexique';
    var R = renvois(m.v, d).map(function (r) { return '<dt>' + esc(r.lab) + '</dt><dd>' + r.items.map(function (x) {
      return x.m ? '<a href="' + LEX + '#mot-' + x.m + '" data-mot="' + x.m + '">' + esc(x.w) + '</a>' : x.h ? '<a href="' + x.h + '">' + esc(x.w) + '</a>' : esc(x.w); }).join(', ') + '</dd>'; }).join('');
    return '<div class="mt-a"><div class="mt-k">' + esc(lab) + '</div><h3 class="mt-w">' + esc(m.n) + '</h3><p class="mt-f">' + esc(m.f) + '</p></div>' +
      '<div class="mt-t">' + (m.e ? '<p class="mt-e">' + esc(m.e) + '</p>' : '') + m.t.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div class="mt-b">' + (R ? '<dl class="mt-r">' + R + '</dl>' : '') + '<div class="mt-p"><a class="mt-l" href="' + LEX + '#mot-' + slug(m.n) + '">Lire la notice</a><button class="mt-x" type="button">Fermer</button></div></div>';
  }
  /* le mot tient sur une ligne : on réduit son corps s'il le faut, et il ne passe à la ligne qu'en dernier recours */
  function ajuste() {
    var h = box && box.querySelector('.mt-w'); if (!h) return; h.style.fontSize = ''; h.style.whiteSpace = 'nowrap'; h.style.marginLeft = ''; h.classList.remove('mt-2l');
    var bande = box.classList.contains('mdt'), max = parseFloat(getComputedStyle(h).fontSize), c = max, sort = function () { return h.scrollWidth > h.clientWidth + 1; };
    /* l'italique déborde à gauche : on ramène l'encre de la première lettre sur l'axe du texte */
    var cv = ajuste.cv || (ajuste.cv = document.createElement('canvas').getContext('2d')), corps = function (v) { c = v; h.style.fontSize = c + 'px';
      try { var cs = getComputedStyle(h); cv.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; h.style.marginLeft = (cv.measureText(h.textContent).actualBoundingBoxLeft || 0).toFixed(1) + 'px'; } catch (e) {} };
    corps(max);
    while (sort() && c > max * (bande ? .62 : .7)) corps(c - 1);
    if (sort()) { /* deux lignes : le plus grand corps où le plus long de ses mots tient */
      h.style.whiteSpace = 'normal'; h.classList.add('mt-2l'); corps(max * (bande ? .58 : .8));
      while (sort() && c > max * .4) corps(c - 1);
    }
    /* dans la bande, la notice ne descend pas sous la ligne du bas (le mot, le lien) : son corps se resserre un peu pour les plus longues */
    var t = box.querySelector('.mt-t'), l = box.querySelector('.mt-l'); if (!t) return; t.style.fontSize = ''; t.style.paddingTop = '';
    if (bande && l) { lignes(); var bas = function () { return ligne(t.lastElementChild, true) > ligne(l) + .5; };
      if (bas() && !box.classList.contains('mt-lg')) { box.classList.add('mt-lg'); ajuste(); return; } /* d'abord une colonne plus large (le mot se recale), puis un corps un peu plus petit */
      var k = parseFloat(getComputedStyle(t).fontSize), kmin = k * .84;
      while (bas() && k > kmin) { k -= .25; t.style.fontSize = k + 'px'; lignes(); } }
  }
  function ligne(e, fin) { if (!e) return 0; var i = document.createElement('span'); i.style.cssText = 'display:inline-block;width:0;height:0'; if (fin) e.appendChild(i); else e.insertBefore(i, e.firstChild); var y = i.getBoundingClientRect().bottom; i.remove(); return y; }
  /* la bande se compose sur deux lignes de base : en haut la famille, le début de la notice et le premier renvoi ; en bas le mot, le lien et « Fermer » */
  function lignes() {
    var q = function (g) { return box.querySelector(g); }, t = q('.mt-t'), b = q('.mt-b'), f = q('.mt-f'), w = q('.mt-w'), l = q('.mt-l'); if (!t || !b || !f || !w || !l) return;
    t.style.paddingTop = ''; b.style.paddingTop = ''; b.style.paddingBottom = '';
    var haut = ligne(f), cs = getComputedStyle(t), cb = getComputedStyle(b), d1 = haut - ligne(q('.mt-t p')), dd = q('.mt-r dd'), d2 = dd ? haut - ligne(dd) : 0;
    t.style.paddingTop = Math.max(0, parseFloat(cs.paddingTop) + d1) + 'px'; b.style.paddingTop = Math.max(0, parseFloat(cb.paddingTop) + d2) + 'px';
    b.style.paddingBottom = Math.max(0, parseFloat(cb.paddingBottom) + ligne(l) - ligne(w, true)) + 'px';
  }
  function cascade() {
    var i = 0; box.querySelectorAll('.mt-k,.mt-w,.mt-f,.mt-t p,.mt-r dt,.mt-l').forEach(function (e) { e.style.setProperty('--i', i); if (e.tagName === 'DT' && e.nextElementSibling) e.nextElementSibling.style.setProperty('--i', i); i++; });
    var x = box.querySelector('.mt-x'); if (x) x.style.setProperty('--i', i - 1);
  }
  function place(a) {
    if (!box) return;
    var hr = a.parentNode, z = hr && hr.offsetWidth ? hr.getBoundingClientRect().width / hr.offsetWidth : 1, r = a.getBoundingClientRect(), tel = innerWidth <= 760;
    var u = tel ? 1 : Math.max(.9, Math.min(1.3, z / 1.2)); /* l'échelle de la une */
    H.classList.toggle('mdq-bande', !tel); box.classList.toggle('mdt', !tel); box.classList.toggle('mt-tel', tel);
    box.style.fontSize = ((tel ? 17 : 18) * u) + 'px';
    if (tel) { box.style.height = ''; box.style.width = ''; box.style.left = (12 + scrollX) + 'px'; box.style.top = (r.bottom + 12 + scrollY) + 'px'; }
    else { /* la plaque suit la colonne de la page, avec un peu d'air au-dessus et au-dessous ; la barre des rubriques est fixe, la ligne de tête défile : on compose comme en haut de page */
      var hd2 = document.querySelector('nav.glass-nav .hd-2'), h2 = hd2 && hd2.getBoundingClientRect(), W = document.documentElement.clientWidth;
      var haut = r.top + r.height / 2 + 17.2 * z + scrollY, h = Math.max(190, (h2 && h2.height ? h2.top : haut + 216 * u) - haut - 1), mg = Math.round(9 * u);
      var cd = Math.max(r.left, W - (h2 && h2.width ? h2.right : W - r.left));
      /* la date est au milieu depuis le 1er janvier 2027 : la gauche vient de la barre des rubriques, non de la date */
      var cg = h2 && h2.width ? h2.left : r.left; cd = h2 && h2.width ? W - h2.right : cd;
      box.style.left = (cg + scrollX) + 'px'; box.style.width = (W - cg - cd) + 'px'; box.style.top = (haut + mg) + 'px'; box.style.height = (h - 2 * mg) + 'px';
    }
    box.classList.remove('mt-lg'); ajuste();
  }
  function montre(m, d) {
    courant = m.n; box.setAttribute('aria-label', m.n); box.innerHTML = noticeT(m, d);
    box.querySelector('.mt-x').addEventListener('click', ferme); cascade();
  }
  function pose(a, m, d) {
    if (box) { box.remove(); box = null; }
    duJour = FORCE ? m.n : (a.querySelector('b') || a).textContent.trim();
    box = document.createElement('aside'); box.className = 'md mty'; box.lang = 'fr'; box.setAttribute('role', 'dialog');
    document.body.appendChild(box); montre(m, d); place(a); ouvert = true; y0 = scrollY;
    box.addEventListener('click', function (ev) {
      var l = ev.target.closest && ev.target.closest('a[data-mot]'); if (!l) return; ev.preventDefault();
      var n = d.mots.filter(function (x) { return slug(x.n) === l.getAttribute('data-mot'); })[0]; if (!n) return;
      box.classList.add('mt-ch');
      setTimeout(function () { if (!box) return; montre(n, d); place(a); box.classList.remove('mt-ch'); }, 260);
    });
    H.classList.add('mdq-ouv'); box.tabIndex = -1; if (clavier) try { box.focus({ preventScroll: true }); } catch (e) {} /* au clavier seulement : à la souris, rien ne prend le foyer */
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (box) box.classList.add('on'); }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (box && ouvert) place(a); });
  }
  function ferme() {
    H.classList.remove('mdq-ouv'); H.classList.remove('mdq-bande');
    if (clavier && box && box.contains(document.activeElement)) { var lien = document.querySelector('a.mjx'); if (lien) try { lien.focus({ preventScroll: true }); } catch (e) {} }
    if (!box) return; ouvert = false; var b = box; b.classList.remove('on');
    setTimeout(function () { if (!ouvert) { b.remove(); if (box === b) box = null; } }, 700);
  }
  function ouvre(a) {
    var mot = (a.querySelector('b') || a).textContent.trim();
    charge(function (d) {
      var m = d.mots.filter(function (x) { return FORCE ? slug(x.n) === slug(FORCE) : x.n === mot; })[0]; if (!m) { location.href = a.href; return; }
      pose(a, m, d);
    });
  }
  /* Le lien du logo (a.hd-t, dans la barre fixe) recouvre toute la ligne de tête : un clic de souris sur le mot du jour tombait sur lui.
     On reconnaît donc le mot par sa place à l'écran (« Le mot du jour » et le mot, avec un peu de marge). */
  function surMot(ev) {
    var a = document.querySelector('a.mjx'); if (!a || !a.getClientRects().length || (box && box.contains(ev.target))) return null;
    var r = a.getBoundingClientRect(), k = (a.querySelector('.mjx-k') || a).getBoundingClientRect(), b = (a.querySelector('b') || a).getBoundingClientRect();
    var x0 = (k.width ? Math.min(k.left, b.left) : b.left) - 8, x1 = Math.max(k.right, b.right) + 10;
    return ev.clientX >= x0 && ev.clientX <= x1 && ev.clientY >= r.top - 8 && ev.clientY <= r.bottom + 8 ? a : null;
  }
  document.addEventListener('mousemove', function (ev) { var a = document.querySelector('a.mjx'); if (a) a.classList.toggle('mjx-h', !!surMot(ev)); }, { passive: true });
  document.addEventListener('click', function (ev) {
    var a = (ev.target.closest && ev.target.closest('a.mjx')) || surMot(ev);
    if (a) { ev.preventDefault(); ev.stopPropagation();
      if (ouvert && box && courant !== duJour && DATA) { var j = DATA.mots.filter(function (x) { return x.n === duJour; })[0]; if (j) { box.classList.add('mt-ch'); setTimeout(function () { if (!box) return; montre(j, DATA); place(a); box.classList.remove('mt-ch'); }, 260); return; } }
      if (ouvert) ferme(); else { clavier = ev.detail === 0; ouvre(a); } return; }
    /* un clic à côté ferme la notice, et ne fait que cela : il n'ouvre pas en plus l'essai ou le lien qui se trouve dessous */
    if (ouvert && box && !box.contains(ev.target)) { ev.preventDefault(); ev.stopPropagation(); ferme(); }
  }, true);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && ouvert) ferme(); });
  addEventListener('resize', function () { var a = document.querySelector('a.mjx'); if (a && ouvert) place(a); });
  document.addEventListener('mouseover', function (e) { if (ouvert && e.target.closest && e.target.closest('nav.glass-nav .hd-2 a[data-sec]')) ferme(); });
  addEventListener('scroll', function () { if (ouvert && Math.abs(scrollY - y0) > 90) ferme(); }, { passive: true });
})();
