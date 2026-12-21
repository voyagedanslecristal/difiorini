/* La définition du mot du jour, dans un encadré flottant (demande de Laura-Rachel, 21 décembre 2026).
   Un clic sur le mot du jour de la ligne de tête (.mjx, motjour.js) ouvre sa notice du lexique au lieu de quitter la une.
   Propositions : ?md=1 la fiche, 2 l'étiquette de joaillier, 3 le verre fumé, 4 le cartel, 5 la page du dictionnaire ;
   puis, autour du verre fumé qu'elle a aimé : 6 la taille émeraude, 7 le verre gravé, 8 la lame de verre, 9 la lumière du joaillier ;
   puis, « élégant et simple » : a le verre nu, b suspendu au filet, c le verre clair ;
   puis, « encore plus élégant, avec tous les éléments » : d la notice, e la marge des pierres, f le verre clair complet ;
   puis « propose mieux » : g la double page, h la pierre posée sur le verre, i le verre poli ;
   puis, à partir du verre nu : j la brume (le verre sans bords), k le grand mot qui déborde, l les pierres éclairées. */
(function () {
  var H = document.documentElement, MD = (location.search.match(/[?&]md=([1-9a-l])/) || [])[1] || '1';
  var LEX = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/lexique/';
  var DATA = null, box = null, ouvert = false;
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
  function ferme() {
    if (!box) return; ouvert = false; var b = box, f = document.querySelector('.md-fil'), v = document.querySelector('.md-voile');
    b.classList.remove('on'); if (f) f.classList.remove('on'); if (v) v.classList.remove('on');
    setTimeout(function () { if (!ouvert) { b.remove(); if (f) f.remove(); if (v) v.remove(); if (box === b) box = null; } }, 420);
  }
  function ouvre(a) {
    var mot = (a.querySelector('b') || a).textContent.trim();
    charge(function (d) {
      var m = d.mots.filter(function (x) { return x.n === mot; })[0]; if (!m) { location.href = a.href; return; }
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
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a.mjx');
    if (a) { ev.preventDefault(); if (ouvert) ferme(); else ouvre(a); return; }
    if (ouvert && box && !box.contains(ev.target)) ferme();
  }, true);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && ouvert) ferme(); });
  addEventListener('resize', function () { var a = document.querySelector('a.mjx'); if (a && ouvert) place(a); });
  window.__md = function () { var a = document.querySelector('a.mjx'); if (a) ouvre(a); };
})();
