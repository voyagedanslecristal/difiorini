/* The Art of Adornment · les articles des grandes rubriques sur téléphone : essais de présentation
   (demande de Laura-Rachel, 30 décembre 2026 : « de meilleures façons de présenter les articles, plus beau et plus facile à naviguer »).
   Son choix du 30 décembre : « Le sommaire », repris à sa demande (sans chiffres, l'œuvre suit le doigt, toucher un titre change l'œuvre, « Lire l'article »). C'est la présentation par défaut.
   ?ra=0 rend l'ancienne liste · essais gardés : ?ra=1 un seul titre · ?ra=3 les trois vignettes · ?ra=4 trois scènes.
   S'appuie sur rubriques-mobile.js (l'œuvre en scène, le doigt, le rythme). Styles : articles-mobile.css. Au-dessus de 760 px, rien. */
(function () {
  'use strict';
  var B = window.TAOA, m = /[?&]ra=([0-4])/.exec(location.search), V = m ? +m[1] : 2; if (!V || !B || !B.host || !window.MutationObserver) return;
  var root = document.documentElement, petit = matchMedia('(max-width:760px)'), host = B.host;
  root.classList.add('ra', 'ra-' + V);
  /* ?li=1 ou 2 : la page entière recomposée autour des liens (Laura-Rachel, 30 décembre, 16 h 10 : « propose mieux », après des soulignés, des boutons et des traits). 1 la grande page · 2 une seule ligne */
  var LV = +((/[?&]li=([12])/.exec(location.search) || [])[1] || 1); if (V === 2) root.classList.add('li-' + LV);
  var CL = { archive: 1, rarity: 1 };
  function $(q, r) { return [].slice.call(r.querySelectorAll(q)); }
  function poser(rk) {
    if (rk.dataset.ra || !rk.dataset.rm || !rk._rmVa) return; var ca = rk.querySelector('.ca'), es = $('.es', rk); if (!ca || !es.length) return; rk.dataset.ra = '1';
    var suivre = [];
    function act() { return +rk.dataset.act || 0; }
    if (V === 1) {
      /* trois tirets, comme sous la une : on voit où l'on est, on touche pour passer */
      var ti = document.createElement('div'); ti.className = 'ra-ti'; ti.innerHTML = es.map(function (e, j) { return '<button type="button" data-k="' + j + '" aria-label="' + (j + 1) + ' / ' + es.length + '"><i></i></button>'; }).join(''); ca.appendChild(ti);
      ti.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); rk._rmVa(+b.dataset.k); }, true);
      suivre.push(function (k) { $('button', ti).forEach(function (b, j) { b.classList.toggle('on', j === k); }); });
    }
    if (V === 2) {
      /* le sommaire, repris le 30 décembre (« plus immersif, pas nécessairement de 1, 2, 3 » ; glisser l'image ; toucher un titre change l'image ; « lire l'article » apparaît) */
      var n = es.length, IMG = es.map(function (e) { return e.querySelector('.im'); }), P = es.map(function (e) { return e.querySelector(':scope > div > p'); }), lg = (root.lang || 'en').slice(0, 2), LI = { fr: 'Lire l’article', en: 'Read the article', it: 'Leggi l’articolo', zh: '阅读文章' }[lg] || 'Read the article';
      /* le chapeau et « Lire l'article » ont chacun leur entrée ; le cartel de l'œuvre (son auteur) se lit sous elle, comme dans Opinion la rubrique */
      P.forEach(function (p) { if (p && !p.querySelector('.ra-li')) { var t = document.createElement('span'); t.className = 'ra-tx'; while (p.firstChild) t.appendChild(p.firstChild); p.appendChild(t); var l = document.createElement('span'); l.className = 'ra-li'; l.innerHTML = '<i></i>'; l.firstChild.textContent = LI; l.appendChild(document.createTextNode(' →')); p.appendChild(l); } });
      var H4 = es.map(function (e) { return e.querySelector('h4'); }), S = .66;
      /* la référence de l'œuvre (auteur, titre, date), dans le visuel, en bas à droite (Laura-Rachel, 30 décembre) : elle se glisse avec lui. CL : les tableaux clairs dans ce coin, où elle est à l'encre */
      es.forEach(function (e, j) { var c = e.querySelector('.ct'), im = IMG[j]; if (!c || !im || im.querySelector('.ra-ct')) return; var sp = document.createElement('span'); sp.className = 'ra-ct' + (CL[e.dataset.e] || im.classList.contains('jo') ? ' cl' : ''); sp.innerHTML = c.innerHTML.replace(/([\wÀ-ÿ]+\.?-[\wÀ-ÿ]+\.?)(?![^<]*>)/g, '<span class="ins">$1</span>'); im.appendChild(sp); });
      /* les deux liens : le premier mot en romain, la suite en italique, puis la flèche */
      var mots = function (t) { var i = t.indexOf(' '), e = document.createElement('span'), q = document.createElement('span'); e.className = 'ra-mo'; q.className = 'ra-it'; if (i < 0) e.textContent = t; else { e.textContent = t.slice(0, i + 1); q.textContent = t.slice(i + 1); e.appendChild(q); } return e; };
      var ecrit = function (l, t) { var f = document.createElement('i'); f.className = 'ra-fl'; l.textContent = ''; l.appendChild(mots(t)); l.appendChild(f); };
      $('.ra-li', rk).forEach(function (l) { ecrit(l, LI); });
      var mb = rk.querySelector('.m-su button'); if (mb && !mb.querySelector('.ra-fl')) ecrit(mb, mb.textContent.replace(/\s*→\s*$/, ''));
      /* les œuvres sont côte à côte sur une même ligne : celle d'avant à gauche, la suivante à droite ; celle qui change de côté le fait sans traverser l'écran */
      var place = function (k) { IMG.forEach(function (im, j) { var r = (j - k + n) % n, c = r === 0 ? 'ra-c' : r === 1 ? 'ra-d' : 'ra-g', a = im.dataset.ra; if (a === c) return; if (a && a !== 'ra-c' && c !== 'ra-c') { im.classList.add('ra-saut'); setTimeout(function () { im.classList.remove('ra-saut'); }, 60); } if (a) im.classList.remove(a); im.classList.add(c); im.dataset.ra = c; }); };
      /* le titre en scène est en grand, les deux autres réduits (même composition, à l'échelle) ; la hauteur totale ne bouge jamais */
      /* « Art déco » ne se coupe pas */ H4.forEach(function (h) { var a = h.querySelector('a') || h; if (!a.children.length) a.textContent = a.textContent.replace(/Art (d[ée]co)/gi, function (x) { return x.replace(' ', '\u00a0'); }); });
      H4.forEach(function (h) { h.classList.toggle('ra-lg', h.textContent.trim().length > 30); });
      if (LV === 1) {
        /* les deux autres essais, sous le lien : on touche, ils viennent en scène */
        var au = document.createElement('div'); au.className = 'ra-au'; au.innerHTML = '<button type="button"></button><button type="button"></button>'; ca.appendChild(au); [].forEach.call(au.children, function (b) { b.style.fontFamily = getComputedStyle(H4[0]).fontFamily; });
        var ecrits = -1, autres = function (k) { [1, 2].forEach(function (d, i) { var b = au.children[i], q = (k + d) % n; b.dataset.k = q; b.textContent = H4[q] ? H4[q].textContent.trim() : ''; b.hidden = d >= n; }); if (petit.matches) { var h = au.offsetHeight; if (h > hm) { hm = h; au.style.minHeight = h + 'px'; } } }, hm = 0;
        var fixer = function () { if (!petit.matches || !H4[0]) return; hm = 0; au.style.minHeight = ''; for (var q = 0; q < n; q++) autres(q); autres(act()); }; if (document.fonts && document.fonts.ready) document.fonts.ready.then(fixer); var lz = innerWidth; addEventListener('resize', function () { if (innerWidth !== lz) { lz = innerWidth; fixer(); } });
        suivre.push(function (k) { if (ecrits === k) return; if (ecrits < 0) autres(k); else { au.classList.add('ch'); setTimeout(function () { autres(act()); au.classList.remove('ch'); }, 360); } ecrits = k; });
        au.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.preventDefault(); e.stopPropagation(); rk._rmVa(+b.dataset.k, 9000); });
      }
      if (LV === 2 && mb) {
        /* « Lire l'article » se tient au pied, en face de « Toute la rubrique » ; il ouvre l'essai en scène */
        var ar = document.createElement('button'); ar.type = 'button'; ar.className = 'ra-art'; ecrit(ar, LI); mb.parentNode.insertBefore(ar, mb);
        ar.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); avant = act(); var a = es[act()].querySelector('h4 a'); if (a) a.click(); });
        suivre.push(function (k) { ar.setAttribute('aria-label', LI + ' : ' + H4[k].textContent.trim()); ar.classList.remove('ra-lu'); void ar.offsetWidth; ar.classList.add('ra-lu'); });
      }
      var mes = function () { if (!petit.matches || LV === 1) { /* à l'ordinateur, rien de tout cela : on rend aux textes leur mise en page */ P.forEach(function (p) { if (p) p.style.height = ''; }); H4.forEach(function (h) { h.style.marginBottom = ''; }); ca.style.paddingBottom = ''; return; } var k = act(), H = P.map(function (p) { var t = p && p.querySelector('.ra-tx'); return t ? t.offsetHeight : 0; }), T = H4.map(function (h) { return h.offsetHeight; }), tot = function (q) { return H[q] + T[q] * (1 - S); }, mx = Math.max.apply(0, es.map(function (e, q) { return tot(q); }));
        P.forEach(function (p, j) { if (p) p.style.height = (j === k ? H[j] : 0) + 'px'; }); H4.forEach(function (h, j) { h.style.marginBottom = (j === k ? 0 : -T[j] * (1 - S)).toFixed(1) + 'px'; }); ca.style.setProperty('padding-bottom', (mx - tot(k)).toFixed(1) + 'px', 'important'); };
      suivre.push(place, mes); addEventListener('resize', mes); if (document.fonts && document.fonts.ready) document.fonts.ready.then(mes); if (petit.addEventListener) petit.addEventListener('change', mes);
      /* l'œuvre suit le doigt ; rubriques-mobile.js décide au lâcher si l'on passe à la suivante */
      var x0 = null, y0 = 0, sens = 0, avant = 0;
      ca.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; sens = 0; avant = act(); rk._rmVa(avant, 60000); /* rien ne change tout seul sous le doigt */ }, { passive: true, capture: true });
      ca.addEventListener('mousedown', function () { avant = act(); }, true);
      ca.addEventListener('touchmove', function (e) { if (x0 == null || sens < 0) return; var dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0; if (!sens) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; sens = Math.abs(dx) > Math.abs(dy) * 1.2 ? 1 : -1; if (sens < 0) return; ca.classList.add('ra-dr'); } ca.style.setProperty('--dx', dx.toFixed(1) + 'px'); }, { passive: true });
      var fin = function () { x0 = null; ca.classList.remove('ra-dr'); ca.style.setProperty('--dx', '0px'); rk._rmVa(act(), 6000); };
      ca.addEventListener('touchend', fin, { passive: true }); ca.addEventListener('touchcancel', fin, { passive: true });
      /* toucher un titre met son œuvre en scène et ouvre son chapeau ; l'essai s'ouvre par « Lire l'article », par l'œuvre, ou en touchant de nouveau le titre en scène */
      ca.addEventListener('click', function (e) { if (!petit.matches) return; var d = e.target.closest('.es > div'), k = d ? es.indexOf(d.parentNode) : -1; if (k < 0 || k === avant) return; e.preventDefault(); e.stopPropagation(); rk._rmVa(k, 9000); }, true);
/* à l'arrivée de la rubrique : l'œuvre se pose, puis le cartel et les trois titres montent l'un après l'autre ; ensuite l'œuvre fait un pas de côté, on comprend qu'elle se glisse */
      var entrer = function () { ca.classList.add('ra-vu', 'ra-en'); setTimeout(function () { ca.classList.remove('ra-en'); }, 1900); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; setTimeout(function () { if (x0 != null) return; ca.style.setProperty('--dx', '-58px'); setTimeout(function () { if (x0 == null) ca.style.setProperty('--dx', '0px'); }, 430); }, 1500); rk._rmVa(act(), 3600); };
      if (window.IntersectionObserver) { var io = new IntersectionObserver(function (l) { if (l[l.length - 1].intersectionRatio < .3 || !petit.matches) return; io.disconnect(); entrer(); }, { threshold: .3 }); io.observe(ca); } else ca.classList.add('ra-vu');
    }
    if (V === 3) {
      /* les trois œuvres en petit, toujours là : on touche celle que l'on veut voir */
      var vg = document.createElement('div'); vg.className = 'ra-vg';
      es.forEach(function (e, j) { var im = e.querySelector('.im'), b = document.createElement('button'); b.type = 'button'; b.dataset.k = j; b.className = 'ra-v' + (im.classList.contains('jo') ? ' jo' : ''); b.setAttribute('style', im.getAttribute('style') || ''); var g = im.querySelector('img'), c = new Image(); c.alt = ''; c.decoding = 'async'; c.src = g.getAttribute('src'); b.appendChild(c); b.setAttribute('aria-label', e.querySelector('h4') ? e.querySelector('h4').textContent : ''); vg.appendChild(b); });
      ca.appendChild(vg);
      vg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); rk._rmVa(+b.dataset.k); }, true);
      suivre.push(function (k) { $('button', vg).forEach(function (b, j) { b.classList.toggle('on', j === k); }); });
    }
    if (V === 4) {
      /* trois scènes l'une sous l'autre : rien ne défile tout seul, les lettres du grand titre suivent la scène que l'on regarde */
      rk._rmVa(0, true); var f = 0;
      var pas = function () { f = 0; if (!petit.matches || !document.contains(rk)) return; var H = innerHeight, r = rk.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return; var best = 0, d = 1e9; es.forEach(function (e, j) { var b = e.querySelector('.im').getBoundingClientRect(), x = Math.abs((b.top + b.bottom) / 2 - H * .46); if (x < d) { d = x; best = j; } }); if (best !== act()) rk._rmVa(best, true); };
      addEventListener('scroll', function () { if (!f) f = requestAnimationFrame(pas); }, { passive: true }); pas();
    }
    var maj = function () { var k = act(); suivre.forEach(function (s) { s(k); }); }; maj();
    new MutationObserver(maj).observe(rk, { attributes: true, attributeFilter: ['data-act'] });
  }
  var f0 = 0; function tout() { f0 = 0; var reste = 0; $('.n-rk', host).forEach(function (rk) { poser(rk); if (!rk.dataset.ra) reste = 1; }); if (reste) setTimeout(function () { if (!f0) f0 = requestAnimationFrame(tout); }, 120); }
  new MutationObserver(function () { if (!f0) f0 = requestAnimationFrame(tout); }).observe(host, { childList: true, subtree: true }); tout();
})();
