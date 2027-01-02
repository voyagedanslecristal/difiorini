/* The Art of Adornment · les articles des grandes rubriques sur téléphone.
   2 janvier 2027, Laura-Rachel : « il faut que ce soit UX friendly », « il faut voir tous les articles » : les trois articles sont visibles d'emblée, chacun avec son œuvre ;
   plus de défilé ni de glissement ; toucher l'œuvre ou le texte ouvre l'article. ?ta=b : les trois en grand (essai). Remplace « Le sommaire » du 30 décembre.
   Styles : articles-mobile.css. Au-dessus de 760 px, rien. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver) return;
  var root = document.documentElement, petit = matchMedia('(max-width:760px)'), host = B.host;
  root.classList.add('ra', /[?&]ta=b/.test(location.search) ? 'ra-tb' : 'ra-ta');
  /* les tableaux clairs en bas à droite : la référence y est à l'encre */
  var CL = { archive: 1, rarity: 1 };
  function $(q, r) { return [].slice.call(r.querySelectorAll(q)); }
  function poser(rk) {
    if (rk.dataset.ra || !rk.dataset.rm || !rk._rmVa) return; var es = $('.es', rk); if (!es.length) return; rk.dataset.ra = '1'; es[0].classList.add('ra-un');
    /* la référence de l'œuvre (auteur, titre, date), dans le visuel, en bas à droite (30 décembre) */
    es.forEach(function (e) {
      var c = e.querySelector('.ct'), im = e.querySelector('.im'), h = e.querySelector('h4'), a = h && (h.querySelector('a') || h);
      if (c && im && !im.querySelector('.ra-ct')) { var sp = document.createElement('span'); sp.className = 'ra-ct' + (CL[e.dataset.e] || im.classList.contains('jo') ? ' cl' : ''); sp.innerHTML = c.innerHTML.replace(/av\. J/g, 'av.\u00a0J').replace(/ (si[eè]cle|century)/g, '\u00a0$1').replace(/([\wÀ-ÿ]+\.?-[\wÀ-ÿ]+\.?)(?![^<]*>)/g, '<span class="ins">$1</span>'); im.appendChild(sp); }
      if (h) { h.classList.toggle('ra-lo', h.textContent.trim().length > 27); /* « Art déco » ne se coupe pas */ if (!a.children.length) a.textContent = a.textContent.replace(/Art (d[ée]co)/gi, function (x) { return x.replace(' ', '\u00a0'); }); }
      /* toute la place de l'article ouvre l'article */
      e.addEventListener('click', function (v) { if (!petit.matches || v.target.closest('a,button,.im')) return; var l = e.querySelector('h4 a'); if (l) l.click(); });
    });
    var mb = rk.querySelector('.m-su button'); if (mb && petit.matches) mb.textContent = mb.textContent.replace(/\s*→\s*$/, '');
    /* les lettres du grand titre suivent l'article que l'on regarde */
    rk.dataset.raF = '1'; rk._rmVa(0, true); var f = 0;
    var pas = function () { f = 0; if (!petit.matches || !document.contains(rk)) return; var H = innerHeight, r = rk.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return; var k = 0, d = 1e9; es.forEach(function (e, j) { var b = e.getBoundingClientRect(), x = Math.abs((b.top + b.bottom) / 2 - H * .55); if (x < d) { d = x; k = j; } }); rk._rmVa(k, true); };
    addEventListener('scroll', function () { if (!f) f = requestAnimationFrame(pas); }, { passive: true }); pas();
  }
  var f0 = 0; function tout() { f0 = 0; var reste = 0; $('.n-rk', host).forEach(function (rk) { poser(rk); if (!rk.dataset.ra) reste = 1; }); if (reste) setTimeout(function () { if (!f0) f0 = requestAnimationFrame(tout); }, 120); }
  new MutationObserver(function () { if (!f0) f0 = requestAnimationFrame(tout); }).observe(host, { childList: true, subtree: true }); tout();
})();
