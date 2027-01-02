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
  /* les liens (Laura-Rachel, 30 décembre) : « Les liens face à face », choisi à 16 h 23, après des soulignés, des boutons et des traits : « Lire l'article » et « Toute la rubrique » se répondent au pied, l'encre gagne leurs lettres */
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
      es.forEach(function (e, j) { var c = e.querySelector('.ct'), im = IMG[j]; if (!c || !im || im.querySelector('.ra-ct')) return; var sp = document.createElement('span'); sp.className = 'ra-ct' + (CL[e.dataset.e] || im.classList.contains('jo') ? ' cl' : ''); sp.innerHTML = c.innerHTML.replace(/av\. J/g, 'av.\u00a0J').replace(/ (si[eè]cle|century)/g, '\u00a0$1').replace(/([\wÀ-ÿ]+\.?-[\wÀ-ÿ]+\.?)(?![^<]*>)/g, '<span class="ins">$1</span>'); im.appendChild(sp); });
      /* les deux liens : le premier mot en romain, la suite en italique, puis la flèche */
      var mots = function (t) { var i = t.indexOf(' '), e = document.createElement('span'), q = document.createElement('span'); e.className = 'ra-mo'; q.className = 'ra-it'; if (i < 0) e.textContent = t; else { e.textContent = t.slice(0, i + 1); q.textContent = t.slice(i + 1); e.appendChild(q); } return e; };
      var ecrit = function (l, t) { var f = document.createElement('i'); f.className = 'ra-fl'; l.textContent = ''; l.appendChild(mots(t)); l.appendChild(f); };
      $('.ra-li', rk).forEach(function (l) { ecrit(l, LI); });
      var mb = rk.querySelector('.m-su button'); if (mb && !mb.querySelector('.ra-fl')) ecrit(mb, mb.textContent.replace(/\s*→\s*$/, ''));
      /* les œuvres sont côte à côte sur une même ligne : celle d'avant à gauche, la suivante à droite ; celle qui change de côté le fait sans traverser l'écran */
      var place = function (k) { IMG.forEach(function (im, j) { var r = (j - k + n) % n, c = r === 0 ? 'ra-c' : r === 1 ? 'ra-d' : 'ra-g', a = im.dataset.ra; if (a === c) return; if (a && a !== 'ra-c' && c !== 'ra-c') { im.classList.add('ra-saut'); setTimeout(function () { im.classList.remove('ra-saut'); }, 60); } if (a) im.classList.remove(a); im.classList.add(c); im.dataset.ra = c; }); };
      /* le titre en scène est en grand, les deux autres réduits (même composition, à l'échelle) ; la hauteur totale ne bouge jamais */
      /* « Art déco » ne se coupe pas */ H4.forEach(function (h) { var a = h.querySelector('a') || h; if (!a.children.length) a.textContent = a.textContent.replace(/Art (d[ée]co)/gi, function (x) { return x.replace(' ', '\u00a0'); }); });
      if (mb) {
        /* « Lire l'article » se tient au pied, en face de « Toute la rubrique » ; il ouvre l'essai en scène */
        var ar = document.createElement('button'); ar.type = 'button'; ar.className = 'ra-art'; ecrit(ar, LI); mb.parentNode.insertBefore(ar, mb);
        ar.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); avant = act(); var a = es[act()].querySelector('h4 a'); if (a) a.click(); });
        suivre.push(function (k) { ar.setAttribute('aria-label', LI + ' : ' + H4[k].textContent.trim()); ar.classList.remove('ra-lu'); void ar.offsetWidth; ar.classList.add('ra-lu'); });
      }
      var mes = function () { if (!petit.matches) { /* à l'ordinateur, rien de tout cela : on rend aux textes leur mise en page */ P.forEach(function (p) { if (p) p.style.height = ''; }); H4.forEach(function (h) { h.style.marginBottom = ''; }); ca.style.paddingBottom = ca.style.height = ''; return; } var k = act(), H = P.map(function (p) { var t = p && p.querySelector('.ra-tx'); return t ? t.offsetHeight : 0; }), T = H4.map(function (h) { return h.offsetHeight; }), sup = function (q) { return Math.max(0, T[q] - parseFloat(getComputedStyle(H4[q]).lineHeight)) * (1 - S); } /* un titre réduit sur deux lignes ne laisse pas plus de blanc qu'un titre d'une ligne */, tot = function (q) { return H[q] + sup(q); }, mx = Math.max.apply(0, es.map(function (e, q) { return tot(q); }));
        P.forEach(function (p, j) { if (p) p.style.height = (j === k ? H[j] : 0) + 'px'; }); H4.forEach(function (h, j) { h.style.setProperty('margin-bottom', (j === k ? 0 : -sup(j)).toFixed(1) + 'px', 'important'); }); /* 30 décembre 2026 (« les parties qui sautent ») : la hauteur totale est tenue par le cadre lui-même. Avant, trois durées différentes se compensaient à peu près : à chaque changement d'œuvre, tout ce qui suit la rubrique bougeait de quelques pixels */
        ca.classList.add('ra-me'); /* mesuré sans l'arrivée */ var DV = es.map(function (e) { return e.querySelector(':scope > div'); }), cr = ca.getBoundingClientRect(), z = cr.width / ca.offsetWidth || 1, ht = (DV[0].getBoundingClientRect().top - cr.top) / z + mx; ca.classList.remove('ra-me'); if (!cr.height) return;
        DV.forEach(function (d, j) { ht += parseFloat(getComputedStyle(d).paddingTop) + T[j] - sup(j); }); ht = ht.toFixed(1) + 'px'; if (ca.style.height !== ht) ca.style.setProperty('height', ht, 'important'); };
      suivre.push(place, mes); /* une police arrivée après coup change les lignes : on remesure */ if (window.ResizeObserver) { var ro = new ResizeObserver(function () { mes(); }); H4.concat(P.map(function (p) { return p && p.querySelector('.ra-tx'); })).forEach(function (x) { if (x) ro.observe(x); }); } addEventListener('resize', mes); if (document.fonts && document.fonts.ready) document.fonts.ready.then(mes); if (petit.addEventListener) petit.addEventListener('change', mes);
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
      var entrer = function () { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; setTimeout(function () { if (x0 != null) return; ca.style.setProperty('--dx', '-58px'); setTimeout(function () { if (x0 == null) ca.style.setProperty('--dx', '0px'); }, 430); }, 1500); rk._rmVa(act(), 3600); };
      var venu = 0;
      /* 2 janvier 2027, « une arrivée plus immersive » (choix de Laura-Rachel) : la mise en page reste ; à mesure que la rubrique monte, l'œuvre prend sa place, puis les trois titres sortent de derrière elle l'un après l'autre et l'encre gagne celui de l'œuvre en scène.
         --q, de 0 à 1, pour chaque article ; --w pour l'œuvre. Par défaut, tout suit le doigt ; ?ta=b : tout se joue une seule fois, à l'heure */
      ca.classList.add('ra-vu', 'ra-im'); es[0].classList.add('ra-un'); var SEULE = /[?&]ta=b/.test(location.search), sobre = matchMedia('(prefers-reduced-motion:reduce)').matches, g0 = -1, joue = 0, fa = 0;
      var pose = function (g) { if (g === g0) return; g0 = g; ca.style.setProperty('--w', (1 - Math.pow(1 - Math.min(1, g / .8), 2)).toFixed(4)); es.forEach(function (e, j) { var t = Math.max(0, Math.min(1, (g - .1 - .19 * j) / .5)); e.style.setProperty('--q', (1 - Math.pow(1 - t, 2.2)).toFixed(4)); }); ca.classList.toggle('ra-ar', g >= 1); if (g >= 1 && !venu) { venu = 1; if (petit.matches) entrer(); } };
      var avance = function () { fa = 0; if (!petit.matches || sobre) return pose(1); if (joue) return; var c = ca.getBoundingClientRect(), H = innerHeight, bas = c.top + ca.clientWidth * .667, g = Math.max(0, Math.min(1, (H + 20 - bas) / Math.min(H * .44, 300)));
        /* tant que la rubrique arrive, l'œuvre ne change pas ; elle arrive toujours avec la première */ if (g <= 0) rk._rmVa(0, 2500); else if (g < 1) rk._rmVa(act(), 2500);
        if (!SEULE) return pose(g); if (c.bottom < 0) { joue = 1; return pose(1); } if (g < .42) return pose(0); joue = 1; rk._rmVa(act(), 4200); var t0 = 0, pas = function (t) { if (!t0) t0 = t; var x = Math.min(1, (t - t0) / 2300); pose(x); if (x < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas); };
      addEventListener('scroll', function () { if (!fa) fa = requestAnimationFrame(avance); }, { passive: true }); addEventListener('resize', avance); avance();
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
