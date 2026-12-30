/* The Art of Adornment · Opinion sur téléphone (demande de Laura-Rachel, 30 décembre 2026 :
   « plus élégante, plus immersive, plus impressionnante », la liste des trois textes sous les œuvres ne plaisait pas).
   Son choix du 30 décembre : « Un seul titre » (les trois œuvres restent ensemble, un seul titre centré à la fois, qui change avec l'œuvre). C'est la présentation par défaut.
   ?om=0 rend l'ancienne liste · essais gardés : ?om=2 l'œuvre en grand · ?om=3 le mot traversé · ?om=4 le mot en trois.
   Apparition du titre et du sous-titre, à l'essai (30 décembre 2026) : ?oa=1 l'encre gagne · ?oa=2 derrière le trait · ?oa=3 sous le doigt · ?oa=4 du lointain. Sans ?oa=, rien ne change.
   Au-dessus de 760 px, rien ne change. Le bloc d'origine reste dans la page (caché) : ses boutons ouvrent toujours les essais.
   Styles : opinion-mobile.css. */
(function () {
  'use strict';
  var B = window.TAOA, m = /[?&]om=([0-4])/.exec(location.search), V = m ? +m[1] : 1; if (!V || !B || !B.host || !window.MutationObserver) return;
  var root = document.documentElement, petit = matchMedia('(max-width:760px)'), host = B.host, K = ['gold', 'self', 'icon'], IO = { gold: '.o-couronne', self: '.o-rembrandt', icon: '.o-montre' };
  var ma = /[?&]oa=([1-4])/.exec(location.search), OA = V === 1 && ma ? +ma[1] : 0;
  root.classList.add('om', 'om-' + V); if (OA) root.classList.add('oa', 'oa-' + OA);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function poser(op) {
    var q = op.querySelector(':scope > .q13'); if (!q) return;
    var Bt = K.map(function (k) { return q.querySelector('.n-tx[data-k=' + k + ']'); }), Im = K.map(function (k) { return q.querySelector(IO[k]); }), L = [].slice.call(q.querySelectorAll('.mot i'));
    if (Bt.indexOf(null) >= 0 || Im.indexOf(null) >= 0 || !L.length) return;
    var sig = Bt.map(function (b) { return b.textContent; }).join('|'), anc = op.querySelector(':scope > .om-b'); if (anc && anc._sig === sig) return; if (anc) { anc._fin && anc._fin(); anc.remove(); }
    var mot = (q.querySelector('.mot').getAttribute('aria-label') || '');
    function txt(n, c) { var b = Bt[n], g = function (s) { var e = b.querySelector(s); return e ? esc(e.textContent) : ''; }; return '<button type="button" class="om-tx ' + (c || '') + '" data-n="' + n + '"><span class="om-r">' + g('.r') + '</span><span class="om-t">' + g('.t') + '</span><span class="om-d">' + g('.d') + '</span></button>'; }
    function img(n) { var i = Im[n]; return '<img class="om-o om-' + K[n] + '" data-n="' + n + '" src="' + esc(i.getAttribute('src')) + '" width="' + i.width + '" height="' + i.height + '" alt="' + esc(i.alt) + '" decoding="async">'; }
    function lettres(a, b) { return L.slice(a, b).map(function (i) { return '<i class="' + i.className.replace(/[^g123 ]/g, '') + '">' + esc(i.textContent) + '</i>'; }).join(''); }
    var tirets = '<div class="om-ti" aria-hidden="true"><i></i><i></i><i></i></div>', h, o = document.createElement('div'); o.className = 'om-b'; o._sig = sig;
    if (V === 1 || V === 2) h = '<div class="om-sc"><h2 class="om-mot" aria-label="' + esc(mot) + '">' + lettres(0) + '</h2>' + img(0) + img(1) + img(2) + '</div><div class="om-pl">' + txt(0) + txt(1) + txt(2) + '</div>' + tirets;
    else if (V === 3) h = '<div class="om-sc"><h2 class="om-mot" aria-label="' + esc(mot) + '">' + lettres(0) + '</h2><div class="om-df">' + [0, 1, 2].map(function (n) { return '<div class="om-pn"><div class="om-pi">' + img(n) + '</div>' + txt(n) + '</div>'; }).join('') + '</div></div>' + tirets;
    else {
      /* le mot se partage en trois, à la mesure de ses lettres : OP · INI · ON */
      var c1 = L.filter(function (i) { return i.classList.contains('g1'); }).length, c2 = c1 + L.filter(function (i) { return i.classList.contains('g2'); }).length, C = [[0, c1], [c1, c2], [c2, L.length]];
      h = '<h2 class="om-vh" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">' + esc(mot) + '</h2>' + [0, 1, 2].map(function (n) { return '<div class="om-s" data-n="' + n + '"><div class="om-l" aria-hidden="true">' + lettres(C[n][0], C[n][1]) + '</div><div class="om-pi">' + img(n) + '</div>' + txt(n) + '</div>'; }).join('');
    }
    o.innerHTML = h; op.appendChild(o);
    var k = -1, vu = false, suite = 0, PAS = OA ? 4800 : 3400, REPOS = 7000, T = [].slice.call(o.querySelectorAll('.om-tx')), O = [].slice.call(o.querySelectorAll('.om-o')), D = [].slice.call(o.querySelectorAll('.om-ti i')), stop = [];
    var pl = o.querySelector('.om-pl'), ts = 0;
    /* l'essai qui part garde la classe « sort » le temps de sa sortie ; data-p : sa place à gauche ou à droite de celui qui est en scène */
    function place(n) { T.forEach(function (x, j) { x.classList.toggle('sort', k >= 0 && j === k && k !== n); x.dataset.p = [0, 1, -1][(j - n + 3) % 3]; }); clearTimeout(ts); ts = setTimeout(function () { T.forEach(function (x) { x.classList.remove('sort'); }); }, 950); }
    function va(n) { if (OA) place(n); k = n; o.dataset.k = K[n]; T.forEach(function (x) { x.classList.toggle('on', +x.dataset.n === n); }); O.forEach(function (x) { x.classList.toggle('on', +x.dataset.n === n); }); D.forEach(function (x, j) { x.classList.toggle('on', j === n); }); }
    function ouvrir(n) { Bt[n].click(); }
    o.addEventListener('click', function (e) { var t = e.target.closest('.om-tx,.om-o'); if (!t) return; ouvrir(+t.dataset.n); });
    if (V < 3) {
      /* une œuvre prend son tour, son titre vient avec elle ; le doigt glisse pour passer à la suivante */
      va(0); var x0 = null, y0 = 0;
      if (OA) {
        /* la première apparition attend que le texte soit sous les yeux */
        var la = function () { o.classList.add('vu'); suite = Date.now() + PAS; };
        if (window.IntersectionObserver) { var ia = new IntersectionObserver(function (l) { if (l[l.length - 1].isIntersecting) { la(); ia.disconnect(); } }, { threshold: .6 }); ia.observe(pl); stop.push(function () { ia.disconnect(); }); } else la();
        stop.push(function () { clearTimeout(ts); });
      }
      if (OA === 3) {
        /* le texte suit le doigt */
        o.addEventListener('touchmove', function (e) { if (x0 == null) return; var t = e.touches[0], dx = t.clientX - x0; if (!o.classList.contains('dr')) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(t.clientY - y0)) return; o.classList.add('dr'); } suite = Date.now() + REPOS; pl.style.setProperty('--dx', dx.toFixed(1) + 'px'); }, { passive: true });
        var fin = function () { if (!o.classList.contains('dr')) return; o.classList.remove('dr'); o.classList.add('lib'); pl.style.setProperty('--dx', '0px'); setTimeout(function () { o.classList.remove('lib'); }, 700); };
        o.addEventListener('touchend', fin, { passive: true }); o.addEventListener('touchcancel', function () { x0 = null; fin(); }, { passive: true });
      }
      o.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      o.addEventListener('touchend', function (e) { if (x0 == null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null; if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return; suite = Date.now() + REPOS; o.dataset.sens = dx < 0 ? '1' : '-1'; va((k + (dx < 0 ? 1 : 2)) % 3); }, { passive: true });
      if (window.IntersectionObserver) { var io = new IntersectionObserver(function (l) { var v = l[l.length - 1].isIntersecting; if (v && !vu) suite = Date.now() + PAS; vu = v; }, { threshold: .45 }); io.observe(o.querySelector('.om-sc')); stop.push(function () { io.disconnect(); }); } else vu = true;
      var t1 = setInterval(function () { if (!vu || !petit.matches || document.hidden || Date.now() < suite) return; suite = Date.now() + PAS; o.dataset.sens = '1'; va((k + 1) % 3); }, 100); stop.push(function () { clearInterval(t1); });
    } else if (V === 3) {
      /* les œuvres se suivent sous le doigt ; derrière elles, le mot, immense, se laisse traverser d'un bout à l'autre */
      var df = o.querySelector('.om-df'), mt = o.querySelector('.om-mot'), f3 = 0, touche = 0;
      var maj = function () { f3 = 0; var w = df.clientWidth, mx = df.scrollWidth - w, p = mx > 0 ? df.scrollLeft / mx : 0, W = mt.scrollWidth, pad = w * .05; mt.style.transform = 'translate3d(' + (pad - p * (W - w + 2 * pad)).toFixed(1) + 'px,0,0)'; var n = Math.round(p * 2); if (n !== k) va(n); };
      df.addEventListener('scroll', function () { if (!f3) f3 = requestAnimationFrame(maj); }, { passive: true });
      df.addEventListener('touchstart', function () { touche = 1; suite = Date.now() + REPOS; }, { passive: true }); df.addEventListener('touchend', function () { touche = 0; suite = Date.now() + REPOS; }, { passive: true });
      addEventListener('resize', maj); stop.push(function () { removeEventListener('resize', maj); }); va(0); maj(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(maj);
      if (window.IntersectionObserver) { var io3 = new IntersectionObserver(function (l) { var v = l[l.length - 1].isIntersecting; if (v && !vu) suite = Math.max(suite, Date.now() + PAS); vu = v; }, { threshold: .45 }); io3.observe(df); stop.push(function () { io3.disconnect(); }); } else vu = true;
      var t3 = setInterval(function () { if (!vu || touche || !petit.matches || document.hidden || Date.now() < suite) return; suite = Date.now() + PAS + 600; var n = (k + 1) % 3; df.scrollTo({ left: n * df.clientWidth, behavior: 'smooth' }); }, 100); stop.push(function () { clearInterval(t3); });
    } else {
      /* trois scènes l'une sous l'autre : les lettres glissent lentement derrière l'œuvre et passent à l'encre quand la scène est au milieu de l'écran */
      var S = [].slice.call(o.querySelectorAll('.om-s')), f4 = 0;
      var pas = function () { f4 = 0; if (!petit.matches) return; var H = innerHeight; S.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.bottom < -200 || r.top > H + 200) return; var c = (r.top + r.height * .42 - H * .5) / H; s.style.setProperty('--p', Math.max(-1, Math.min(1, c)).toFixed(4)); s.classList.toggle('on', Math.abs(c) < .3); }); };
      var dem = function () { if (!f4) f4 = requestAnimationFrame(pas); };
      addEventListener('scroll', dem, { passive: true }); addEventListener('resize', dem); stop.push(function () { removeEventListener('scroll', dem); removeEventListener('resize', dem); }); pas();
    }
    o._fin = function () { stop.forEach(function (s) { s(); }); };
  }
  var f = 0; function tout() { f = 0; [].forEach.call(host.querySelectorAll('.op0'), poser); }
  new MutationObserver(function () { if (!f) f = requestAnimationFrame(tout); }).observe(host, { childList: true, subtree: true }); tout();
})();
