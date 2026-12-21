/* La définition du mot du jour, dans un encadré flottant (demande de Laura-Rachel, 21 décembre 2026).
   Un clic sur le mot du jour de la ligne de tête (.mjx, motjour.js) ouvre sa notice du lexique au lieu de quitter la une.
   Propositions : ?md=1 la fiche, 2 l'étiquette de joaillier, 3 le verre fumé, 4 le cartel, 5 la page du dictionnaire ;
   puis, autour du verre fumé qu'elle a aimé : 6 la taille émeraude, 7 le verre gravé, 8 la lame de verre, 9 la lumière du joaillier ;
   puis, « élégant et simple » : a le verre nu, b suspendu au filet, c le verre clair ;
   puis, « encore plus élégant, avec tous les éléments » : d la notice, e la marge des pierres, f le verre clair complet ;
   puis « propose mieux » : g la double page, h la pierre posée sur le verre, i le verre poli ;
   puis, à partir du verre nu : j la brume (le verre sans bords), k le grand mot qui déborde, l les pierres éclairées ;
   puis « pas de petits traits ni d'icônes inutiles, mille fois mieux » : la notice par la seule typographie, sur le verre fumé du 3,
   m la notice (sans cadre, suspendue au filet de tête, le texte sur l'axe de la page), q la même dans le cadre d'or du 3,
   t à la place du titre (le logo s'efface, une bande du même verre prend sa place entre le filet de tête et la barre des rubriques).
   Dans ces trois-là, un mot de « Voir aussi » s'ouvre dans le même verre ; ?mot=<nom> force le mot montré (essais). */
(function () {
  var H = document.documentElement, MD = (location.search.match(/[?&]md=([1-9a-mqt])/) || [])[1] || 'm';
  var LEX = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/lexique/';
  var DATA = null, box = null, ouvert = false;
  var TY = /[mqt]/.test(MD), duJour = '', courant = '', y0 = 0, clavier = false, FORCE = decodeURIComponent((location.search.match(/[?&]mot=([^&]+)/) || [])[1] || '');
  H.classList.add('mdq-' + MD);
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function charge(fn) {
    if (DATA) return fn(DATA);
    fetch(LEX + 'lexique.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; fn(d); }).catch(function () {});
  }
  /* « Voir aussi : A, B. Pierres : C, D. » : des liens vers le lexique, et les pierres dessinées */
  function renvois(v, d) {
    var P = {}, M = {}, out = { txt: '', pierres: [] };
    d.pierres.forEach(function (p) { P[slug(p.n)] = p; }); d.mots.forEach(function (m) { M[slug(m.n)] = m; });
    out.txt = (v || '').split(/\.\s*/).filter(Boolean).map(function (part) {
      var k = part.indexOf(':'); if (k < 0) return esc(part);
      var lab = part.slice(0, k).trim(), l = part.slice(k + 1).split(/,\s*/).map(function (w) {
        w = w.trim(); var s = slug(w);
        if (lab === 'Pierres' && P[s]) { out.pierres.push(P[s]); return '<a href="' + LEX + '#pierre-' + s + '">' + esc(w) + '</a>'; }
        if (M[s]) return '<a href="' + LEX + '#mot-' + s + '">' + esc(w) + '</a>';
        return esc(w);
      });
      return '<span class="md-lab">' + esc(lab) + '</span> ' + l.join(', ');
    }).join('<br>');
    return out;
  }
  function gemmes(ps, w) {
    var G = window.TAOAGemme; if (!G || !ps.length) return '';
    return '<div class="md-gm">' + ps.map(function (p) { var c = (p.pl.match(/#[0-9A-Fa-f]{6}/) || [])[0], f = (p.pl.split(',')[0] || '').trim();
      return '<a href="' + LEX + '#pierre-' + slug(p.n) + '" title="' + esc(p.n) + '">' + G.gemme(c, f, w) + '<span>' + esc(p.n) + '</span></a>'; }).join('') + '</div>';
  }
  function contenu(m, d) {
    var r = renvois(m.v, d), i = d.mots.slice().sort(function (a, b) { return a.n.localeCompare(b.n, 'fr'); }).indexOf(m) + 1, n = d.mots.length;
    var lien = '<a class="md-to" href="' + LEX + '#mot-' + slug(m.n) + '">Lire dans le lexique →</a>', fe = '<button class="md-x" type="button" aria-label="Fermer">×</button>';
    var et = m.e ? '<div class="md-et">' + esc(m.e) + '</div>' : '', fa = '<div class="md-fa">' + esc(m.f) + '</div>', tx = m.t.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    var va = r.txt ? '<p class="md-va">' + r.txt + '</p>' : '';
    if (MD === '2') return '<div class="md-tag"><i class="md-oe"></i>' + fe + '<div class="md-k">Le mot du jour</div><h3>' + esc(m.n) + '</h3>' + et + fa + tx + gemmes(r.pierres, 34) + va + lien + '</div>';
    if (MD === '4') return fe + '<div class="md-c1"><div class="md-no">N° ' + i + ' <span>/ ' + n + '</span></div><h3>' + esc(m.n) + '</h3>' + et + fa + gemmes(r.pierres, 40) + '</div><div class="md-c2">' + tx + va + lien + '</div>';
    if (MD === '5') return '<div class="md-run"><span>Lexique</span><span>' + esc(m.n) + '</span><span>' + i + '</span></div>' + fe + '<h3>' + esc(m.n) + '</h3>' + et + fa + '<div class="md-tx">' + tx + '</div>' + gemmes(r.pierres, 44) + va + lien;
    if (/[jkl]/.test(MD)) {
      var pj = (va ? va.replace('<p class="md-va">', '<p class="md-va md-pv">') : '') + '<div class="md-bas">' + lien.replace('Lire dans le lexique →', 'Le lexique →') + '</div>';
      var kj = '<div class="md-hd"><span>Le mot du jour</span><span>' + esc(m.f) + '</span></div>';
      return fe + kj + '<h3>' + esc(m.n) + '</h3>' + et + '<i class="md-tr"></i>' + tx + gemmes(r.pierres, MD === 'l' ? 44 : 34) + pj;
    }
    if (/[ghi]/.test(MD)) {
      var hd2 = '<div class="md-hd"><span>Le mot du jour</span><span>' + esc(m.f) + '</span></div>', pied2 = (va ? va.replace('<p class="md-va">', '<p class="md-va md-pv">') : '') + '<div class="md-bas">' + lien.replace('Lire dans le lexique →', 'Le lexique →') + '</div>';
      if (MD === 'g') return fe + '<div class="md-c1">' + hd2 + '<h3>' + esc(m.n) + '</h3>' + et + '<i class="md-tr"></i>' + gemmes(r.pierres, 46) + '</div><div class="md-c2">' + tx + pied2 + '</div>';
      if (MD === 'h') return (r.pierres.length ? gemmes(r.pierres, 74).replace('md-gm', 'md-gm md-pose') : '') + fe + hd2.replace('class="md-hd"', 'class="md-hd md-hc"') + '<h3>' + esc(m.n) + '</h3>' + et + '<i class="md-tr"></i>' + tx + pied2;
      return fe + hd2 + '<h3>' + esc(m.n) + '</h3>' + et + '<i class="md-tr"></i>' + tx + gemmes(r.pierres, 40) + pied2;
    }
    if (/[def]/.test(MD)) {
      var hd = '<div class="md-hd"><span>Le mot du jour</span><span>' + esc(m.f) + '</span></div>', ti = '<h3>' + esc(m.n) + '</h3>' + et + '<i class="md-tr"></i>';
      var pied = (va ? va.replace('<p class="md-va">', '<p class="md-va md-pv">') : '') + '<div class="md-bas">' + lien.replace('Lire dans le lexique →', 'Le lexique →') + '</div>';
      if (MD === 'e') return fe + '<div class="md-c1">' + hd + ti + tx + '</div><div class="md-c2">' + gemmes(r.pierres, 30) + '</div><div class="md-c3">' + pied + '</div>';
      return fe + hd + ti + tx + gemmes(r.pierres, MD === 'f' ? 32 : 28) + pied;
    }
    if (/[abc]/.test(MD)) return fe + '<h3>' + esc(m.n) + '</h3>' + (MD === 'c' ? '<i class="md-tr"></i>' : '') + et + tx + lien.replace('Lire dans le lexique →', 'Le lexique →');
    if (MD === '8') return fe + '<div class="md-c1"><div class="md-k">Le mot du jour</div><h3>' + esc(m.n) + '</h3>' + et + fa + '</div><div class="md-c2">' + tx + '</div><div class="md-c3">' + gemmes(r.pierres, 40) + va + lien + '</div>';
    if (MD === '7') return '<div class="md-gh" aria-hidden="true">' + esc(m.n) + '</div>' + fe + '<div class="md-k">Le mot du jour</div><h3>' + esc(m.n) + '</h3>' + et + fa + tx + gemmes(r.pierres, 42) + va + lien;
    return fe + '<div class="md-k">Le mot du jour</div><h3>' + esc(m.n) + '</h3>' + et + fa + tx + gemmes(r.pierres, MD === '3' ? 42 : 36) + va + lien;
  }
  function place(a) {
    if (!box || MD === '5') return;
    var r = a.getBoundingClientRect(), w = box.offsetWidth, x = r.left + (MD === '2' ? r.width / 2 - 40 : -8), y = r.bottom + (MD === '2' ? 34 : MD === 'b' ? 13 : 22);
    if (MD === '8') { var hd = document.querySelector('.hd-1'), hb = hd && hd.getBoundingClientRect(); if (hb && hb.width > 500) { x = hb.left; w = hb.width; box.style.width = w + 'px'; } y = r.bottom + 14; }
    x = Math.max(12, Math.min(x, innerWidth - w - 12));
    box.style.left = (x + scrollX) + 'px'; box.style.top = (y + scrollY) + 'px';
    box.style.setProperty('--ax', (r.left + r.width / 2 - x) + 'px');
    if (MD === '2') { var fil = document.querySelector('.md-fil'); if (fil) { var x0 = r.left + r.width / 2, y0 = r.bottom + 4, x1 = x + 40 + 20, y1 = y + 22, mx = (x0 + x1) / 2;
      fil.style.left = scrollX + 'px'; fil.style.top = scrollY + 'px'; fil.setAttribute('width', innerWidth); fil.setAttribute('height', y1 + 10);
      fil.innerHTML = '<path d="M' + x0 + ' ' + y0 + ' C' + (x0 - 6) + ' ' + (y0 + 26) + ',' + (mx + 8) + ' ' + (y1 - 30) + ',' + x1 + ' ' + y1 + '"/><circle cx="' + x0 + '" cy="' + y0 + '" r="1.6"/>'; } }
  }
  /* la taille émeraude : le contour à pans coupés et ses gradins, dessinés à la taille de l'encadré */
  function facettes(b) {
    var W = b.offsetWidth, h = b.offsetHeight, c = 30, o = function (d) { var k = c - d * .41; return [[k + d, d], [W - k - d, d], [W - d, k + d], [W - d, h - k - d], [W - k - d, h - d], [k + d, h - d], [d, h - k - d], [d, k + d]]; };
    var poly = function (d, op) { return '<polygon points="' + o(d).map(function (q) { return q.join(','); }).join(' ') + '" stroke-opacity="' + op + '"/>'; };
    var A = o(.5), B = o(14), lignes = A.map(function (q, i) { return '<line x1="' + q[0] + '" y1="' + q[1] + '" x2="' + B[i][0] + '" y2="' + B[i][1] + '"/>'; }).join('');
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'md-fc'); s.setAttribute('viewBox', '0 0 ' + W + ' ' + h);
    s.innerHTML = poly(.5, .95) + poly(7, .45) + poly(14, .7) + lignes; b.insertBefore(s, b.firstChild);
    b.style.clipPath = 'polygon(' + o(0).map(function (q) { return q[0] + 'px ' + q[1] + 'px'; }).join(',') + ')';
  }
  /* ——— m, q, t : la notice par la seule typographie (aucun filet ajouté, aucun pictogramme) ——— */
  function renv2(v, d) {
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
    var R = renv2(m.v, d).map(function (r) { return '<dt>' + esc(r.lab) + '</dt><dd>' + r.items.map(function (x) {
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
  function placeT(a) {
    if (!box) return;
    var hr = a.parentNode, z = hr && hr.offsetWidth ? hr.getBoundingClientRect().width / hr.offsetWidth : 1, r = a.getBoundingClientRect(), tel = innerWidth <= 760;
    var u = tel ? 1 : Math.max(.9, Math.min(1.3, z / 1.2)), bande = (MD === 't' || MD === 'q') && !tel, plaque = bande && MD === 'q'; /* q : la même composition dans une plaque de verre encadrée, posée dans la place du titre */
    H.classList.toggle('mdq-bande', bande); H.classList.toggle('mdq-pan', !bande && !tel); box.classList.toggle('mdt', bande); box.classList.toggle('mdm', MD === 'm' || (MD === 't' && !bande)); box.classList.toggle('mt-tel', tel);
    box.style.fontSize = ((tel ? 17 : 18) * u) + 'px';
    var filet = tel ? r.bottom + 12 : r.top + r.height / 2 + 17.2 * z, hd2 = document.querySelector('nav.glass-nav .hd-2'), h2 = hd2 && hd2.getBoundingClientRect();
    if (bande) {
      var W = document.documentElement.clientWidth;
      var fp = filet + scrollY; /* la barre des rubriques est fixe, la ligne de tête défile : on compose comme en haut de page */
      var hb = Math.max(190, (h2 && h2.height ? h2.top : fp + 216 * u) - fp - 1), cd = Math.max(r.left, W - (h2 && h2.width ? h2.right : W - r.left));
      if (plaque) { /* la plaque flotte dans la place du titre : un peu d'air au-dessus et au-dessous, le texte reste sur les axes de la page */
        var mg = Math.round(9 * u), px = 1.75 * parseFloat(box.style.fontSize); /* le cadre s'aligne sur la colonne, comme le filet de tête et les filets des rubriques */
        box.style.left = (r.left + scrollX) + 'px'; box.style.width = (W - r.left - cd) + 'px'; box.style.top = (fp + mg) + 'px'; box.style.height = (hb - 2 * mg) + 'px';
        box.style.setProperty('--cx', px + 'px'); box.style.setProperty('--cd', px + 'px');
      } else {
        box.style.left = scrollX + 'px'; box.style.width = W + 'px'; box.style.top = fp + 'px'; box.style.height = hb + 'px';
        box.style.setProperty('--cx', r.left + 'px'); box.style.setProperty('--cd', cd + 'px');
      }
    } else {
      box.style.height = ''; box.style.width = '';
      var pl = parseFloat(getComputedStyle(box).paddingLeft) || 0, w = box.offsetWidth, x = tel ? 12 : Math.max(8, Math.min(r.left - pl, innerWidth - w - 8));
      box.style.left = (x + scrollX) + 'px'; box.style.top = (filet + (MD === 'q' && !tel ? 6 * u : 0) + scrollY) + 'px';
    }
    box.classList.remove('mt-lg'); ajuste();
  }
  function montre(m, d) {
    courant = m.n; box.setAttribute('aria-label', m.n); box.innerHTML = noticeT(m, d);
    box.querySelector('.mt-x').addEventListener('click', ferme); cascade();
  }
  function ouvreT(a, m, d) {
    if (box) { box.remove(); box = null; }
    duJour = FORCE ? m.n : (a.querySelector('b') || a).textContent.trim();
    box = document.createElement('aside'); box.className = 'md mty md' + MD; box.lang = 'fr'; box.setAttribute('role', 'dialog');
    document.body.appendChild(box); montre(m, d); placeT(a); ouvert = true; y0 = scrollY;
    box.addEventListener('click', function (ev) {
      var l = ev.target.closest && ev.target.closest('a[data-mot]'); if (!l) return; ev.preventDefault();
      var n = d.mots.filter(function (x) { return slug(x.n) === l.getAttribute('data-mot'); })[0]; if (!n) return;
      box.classList.add('mt-ch');
      setTimeout(function () { if (!box) return; montre(n, d); placeT(a); box.classList.remove('mt-ch'); }, 260);
    });
    H.classList.add('mdq-ouv'); box.tabIndex = -1; if (clavier) try { box.focus({ preventScroll: true }); } catch (e) {} /* au clavier seulement : à la souris, rien ne prend le foyer */
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (box) box.classList.add('on'); }); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (box && ouvert) placeT(a); });
  }
  function ferme() {
    H.classList.remove('mdq-ouv'); H.classList.remove('mdq-bande'); H.classList.remove('mdq-pan');
    if (TY && clavier && box && box.contains(document.activeElement)) { var lien = document.querySelector('a.mjx'); if (lien) try { lien.focus({ preventScroll: true }); } catch (e) {} }
    if (!box) return; ouvert = false; var b = box, f = document.querySelector('.md-fil'), v = document.querySelector('.md-voile');
    b.classList.remove('on'); if (f) f.classList.remove('on'); if (v) v.classList.remove('on');
    setTimeout(function () { if (!ouvert) { b.remove(); if (f) f.remove(); if (v) v.remove(); if (box === b) box = null; } }, TY ? 700 : 420);
  }
  function ouvre(a) {
    var mot = (a.querySelector('b') || a).textContent.trim();
    charge(function (d) {
      var m = d.mots.filter(function (x) { return FORCE ? slug(x.n) === slug(FORCE) : x.n === mot; })[0]; if (!m) { location.href = a.href; return; }
      if (TY) { ouvreT(a, m, d); return; }
      if (box) { box.remove(); box = null; } document.querySelectorAll('.md-fil,.md-voile').forEach(function (e) { e.remove(); });
      if (MD === '5') { var v = document.createElement('div'); v.className = 'md-voile'; document.body.appendChild(v); v.addEventListener('click', ferme); }
      if (MD === '2') { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'md-fil'); document.body.appendChild(s); }
      box = document.createElement('aside'); box.className = 'md md' + MD + (/[36789a-l]/.test(MD) ? ' mdv' : '') + (/[ghi]/.test(MD) ? ' mdp' : '') + (/[jkl]/.test(MD) ? ' mdn' : ''); box.lang = 'fr'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', m.n);
      box.innerHTML = contenu(m, d); document.body.appendChild(box);
      box.querySelector('.md-x').addEventListener('click', ferme);
      place(a); ouvert = true;
      if (MD === '6') facettes(box);
      if (/[ghijkl]/.test(MD)) box.querySelectorAll(':scope > *, :scope > .md-c1 > *, :scope > .md-c2 > *').forEach(function (e, i) { e.style.setProperty('--i', i); });
      if (MD === '9') box.addEventListener('mousemove', function (e) { var b = box.getBoundingClientRect(); box.style.setProperty('--mx', (e.clientX - b.left) + 'px'); box.style.setProperty('--my', (e.clientY - b.top) + 'px'); });
      requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('on'); document.querySelectorAll('.md-fil,.md-voile').forEach(function (e) { e.classList.add('on'); }); }); });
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
      if (ouvert && TY && box && courant !== duJour && DATA) { var j = DATA.mots.filter(function (x) { return x.n === duJour; })[0]; if (j) { box.classList.add('mt-ch'); setTimeout(function () { if (!box) return; montre(j, DATA); placeT(a); box.classList.remove('mt-ch'); }, 260); return; } }
      if (ouvert) ferme(); else { clavier = ev.detail === 0; ouvre(a); } return; }
    /* un clic à côté ferme la notice, et ne fait que cela : il n'ouvre pas en plus l'essai ou le lien qui se trouve dessous */
    if (ouvert && box && !box.contains(ev.target)) { if (TY) { ev.preventDefault(); ev.stopPropagation(); } ferme(); }
  }, true);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && ouvert) ferme(); });
  addEventListener('resize', function () { var a = document.querySelector('a.mjx'); if (a && ouvert) (TY ? placeT : place)(a); });
  document.addEventListener('mouseover', function (e) { if (ouvert && TY && e.target.closest && e.target.closest('nav.glass-nav .hd-2 a[data-sec]')) ferme(); });
  addEventListener('scroll', function () { if (ouvert && TY && Math.abs(scrollY - y0) > 90) ferme(); }, { passive: true });
  window.__md = function () { var a = document.querySelector('a.mjx'); if (a) ouvre(a); };
})();
