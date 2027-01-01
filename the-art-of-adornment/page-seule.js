/* The Art of Adornment · un encart de la une, seul sur sa page (atlas-de-la-parure/, fil-des-ages/ ; <html data-pg>). Styles : page-seule.css.
   Le script de l'encart (atlas-une.js, frise.js) est celui de la une : cette page lui tend le même objet TAOA, la langue, la barre et le titre. */
(function () {
  'use strict';
  var D = document.documentElement, PG = D.getAttribute('data-pg'), host = document.getElementById('host'), sh = host.querySelector('.pv-sh'), lang = '';
  window.TAOA_BASE = location.pathname.replace(/\/(atlas-de-la-parure|fil-des-ages)(\/.*)?$/, '');
  /* la une, le nom de la page, son titre écrit, sa ligne */
  var UNE = { fr: 'À la une', en: 'Front page', it: 'Prima pagina', zh: '头版' }, T = {
    atlas: { fr: ['Atlas de la parure'], en: ['Atlas of Adornment'], it: ['Atlante dell’ornamento'], zh: ['装饰地图集'] },
    frise: { fr: ['Le Fil des âges', 'Le Fil <em>des</em> âges', 'La parure, de la préhistoire à nos jours'], en: ['The Thread of Ages', 'The Thread <em>of</em> Ages', 'Adornment, from prehistory to today'],
      it: ['Il filo dei secoli', 'Il filo <em>dei</em> secoli', 'L’ornamento, dalla preistoria a oggi'], zh: ['岁月之线', '岁月之线', '从史前到今天的饰物'] }
  }[PG];
  /* la langue : celle déjà choisie sur la revue, sinon celle du navigateur, comme sur la une */
  try { var k = localStorage.getItem('taoa-lang'); if (UNE[k]) lang = k; } catch (e) {}
  if (!lang) { lang = (navigator.language || 'en').slice(0, 2).toLowerCase(); if (!UNE[lang]) lang = 'en'; }
  function q(s) { return document.querySelector(s); }
  function mots() {
    var t = T[lang], h = q('.ps-te'); D.lang = lang === 'zh' ? 'zh-Hans' : lang; document.title = t[0] + ' · The Art of Adornment';
    q('.b nav').innerHTML = '<a href="../">' + UNE[lang] + '</a><a href="#" aria-current="page">' + t[0] + '</a>';
    [].forEach.call(document.querySelectorAll('.lg button'), function (b) { b.setAttribute('aria-pressed', b.dataset.l === lang ? 'true' : 'false'); });
    if (h) { h.children[0].innerHTML = t[1]; h.children[1].textContent = t[2]; }
  }
  q('.lg').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; lang = b.dataset.l; try { localStorage.setItem('taoa-lang', lang); } catch (x) {} mots();
    host.appendChild(document.createComment('')).remove();   /* l'encart relit la langue quand la page bouge, comme à la une */
  });
  q('.b nav').addEventListener('click', function (e) { if (e.target.closest('a[aria-current]')) { e.preventDefault(); scrollTo(0, 0); } });
  /* entre le téléphone et l'ordinateur, la colonne de 720 px se met à la largeur de l'écran (fit() de perspectives.js) */
  function mesure() {
    sh.style.setProperty('--zs', Math.max(.72, Math.min(1.06, (innerWidth - 20) / 720)).toFixed(3));
    sh.style.setProperty('--z', getComputedStyle(sh).zoom || 1);
  }
  mots(); mesure(); addEventListener('resize', mesure);
  /* la frise prend ce que la barre de la une lui laisse. Ici, rien ne reste en haut : elle prend ce qui reste sous le titre, pour tenir entière dans le premier écran. Au téléphone, la hauteur de la une */
  var y = 0, barre = { getBoundingClientRect: function () {
    if (innerWidth <= 760) return { bottom: 51 }; var s = q('.tf-sp');
    if (!D.classList.contains('tf-im')) { var r = (s || sh).getBoundingClientRect(); if (r.width) y = r.top + scrollY + (s ? 0 : 130); }
    return { bottom: Math.round(Math.min(y, Math.max(48, innerHeight - 650))) };   /* fenêtre basse : 650 px au moins, sinon les boutons couvrent le premier texte */
  } };
  window.TAOA = { host: host, lang: function () { return lang; } }; if (PG === 'frise') {
    window.TAOA.nav = barre;
    var refait = function () { dispatchEvent(new Event('resize')); }; if (document.fonts && document.fonts.ready) document.fonts.ready.then(refait); addEventListener('load', refait);
  }
})();
