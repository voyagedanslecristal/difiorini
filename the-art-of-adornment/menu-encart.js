/* The Art of Adornment · les encarts des rubriques au survol du menu, sur grand écran : trois propositions du 31 décembre 2026 (?me=1, 2 ou 3 ; styles : menu-encart.css).
   La base reste « le tableau de la rubrique » (une-plus.js, mondes()) ; sans ?me=, rien ne change. */
(function () {
  var V = +((location.search.match(/[?&]me=([123])/) || [])[1] || 0), root = document.documentElement, nav = document.querySelector('nav.tb');
  if (!V || !nav || !root.classList.contains('up-mnj')) return;
  root.classList.add('me', 'me' + V);
  var DEK = {}, bg = nav.querySelector('.tj-bg');
  function langue() { var l = (root.lang || 'fr').slice(0, 2); return /^(fr|en|it|zh)$/.test(l) ? l : 'fr'; }
  /* la phrase courte de chaque essai (dek), déjà écrite dans les textes de la revue */
  function deks(l, cb) {
    if (DEK[l]) return cb(DEK[l]);
    fetch('perspectives-' + l + '.txt').then(function (r) { return r.text(); }).then(function (t) {
      var d = {}; t.replace(/\r/g, '').split(/^=== */m).slice(1).forEach(function (b) { var m = b.match(/^dek:\s*(.*)$/m); if (m) d[b.split('\n')[0].trim()] = m[1].replace(/'/g, '’').replace(/ ([?!:;»])/g, '\u00a0$1'); }); DEK[l] = d; cb(d);
    }).catch(function () {});
  }
  function mk(t, c, p) { var e = document.createElement(t); e.className = c; if (p) p.appendChild(e); return e; }
  function lettres(b) { var t = b.textContent; b.textContent = ''; mk('span', 'me-t', b).textContent = t; }

  /* 1 · le grand nom, derrière la figure découpée */
  var nom = V === 1 ? mk('div', 'me-nom', bg) : null;
  function grand(r, t) {
    var im = bg.querySelector('img[data-r="' + r + '"]:not(.me-fig)');
    if (im && !(im.nextElementSibling && im.nextElementSibling.classList.contains('me-fig'))) { var f = new Image(); f.alt = ''; f.className = 'me-fig'; f.dataset.r = r; f.src = 'menu-' + r + '-fig.webp'; im.after(f); }
    nom.innerHTML = ''; var s = mk('span', '', nom); s.textContent = t; caler();
  }
  /* le haut de chaque figure dans son tableau, et la largeur et la hauteur du tableau */
  var TETE = { heritage: [.2317, 1900, 946], diamonds: [.2459, 2400, 1572], markets: [.2411, 1776, 1974], maisons: [.2752, 2400, 1514], clients: [.251, 2400, 1927] };
  /* le nom prend la largeur du menu, sans dépasser une part de la hauteur ; la tête monte jusqu'au milieu des lettres, jamais plus haut : le nom reste lisible */
  function caler() {
    var s = nom && nom.firstChild, fi = nav.querySelector('.lc-fe .fi'); if (!s || !fi) return;
    var r = fi.getBoundingClientRect(), n = nav.getBoundingClientRect(), tn = parseFloat(nav.style.getPropertyValue('--tjn')), h = parseFloat(nav.style.getPropertyValue('--tjh')) - tn, une = nav.classList.contains('tj-une'), im = bg.querySelector('img.on'), T = im && TETE[im.dataset.r];
    nom.style.left = (r.left - n.left) + 'px'; s.style.letterSpacing = ''; s.style.fontSize = '100px'; var f = Math.min(100 * r.width / s.getBoundingClientRect().width, h * .4); s.style.fontSize = f.toFixed(1) + 'px';
    /* un nom court s'espace comme ADORNMENT, jusqu'au bord droit du menu */
    var lt = Array.from(s.textContent).length, reste = r.width - s.getBoundingClientRect().width; if (lt > 4 && reste > 1) s.style.letterSpacing = 'calc(-.012em + ' + (reste / (lt - .8)).toFixed(2) + 'px)';
    var haut = (une ? tn : 0) + h * .02 + (/[ÀÈÉÊÌÒÙ]/.test(s.textContent.toUpperCase()) ? f * .1 : 0); nom.style.top = haut.toFixed(1) + 'px'; if (!T) return;
    /* le tableau entier, posé sur le bas de l'encart, à la taille qui amène le haut de la tête au milieu des lettres : le visage reste libre au-dessus des titres */
    var cible = haut + f * .6 - (une ? tn : 0), y = (cible - T[0] * h) / (1 - T[0]), H = h - y;
    [im, im.nextElementSibling].forEach(function (x) { if (!x) return; [['top', y + (une ? tn : 0)], ['height', H], ['width', H * T[1] / T[2]]].forEach(function (p) { x.style.setProperty(p[0], p[1].toFixed(1) + 'px', 'important'); }); });
  }
  if (V === 1) { addEventListener('resize', caler); if (document.fonts) document.fonts.ready.then(caler); }

  /* 3 · l'œuvre de chaque essai, au passage sur son titre */
  var sc = V === 3 ? mk('div', 'me-sc', bg) : null, GRAV = { archive: 1, rarity: 1 };
  function scene(b) {
    var e = b && b.dataset.v; nav.classList.toggle('me-vu', !!e); if (!sc) return;
    Array.prototype.forEach.call(sc.children, function (x) { x.classList.toggle('on', x.dataset.e === e); });
  }
  function oeuvres(fi) {
    sc.innerHTML = '';
    fi.querySelectorAll('button[data-v]').forEach(function (b) {
      var e = b.dataset.v, i = b.querySelector('img'), jo = /webp/.test(i.src), d = mk('div', 'me-o ' + (GRAV[e] ? 'grav' : jo ? 'jo' : 'tabl'), sc), m = new Image(); d.dataset.e = e; m.alt = ''; m.src = jo && !GRAV[e] ? i.src : 'grand-' + e + '.jpg'; d.appendChild(m);
    });
  }

  function habille() {
    var fi = nav.querySelector('.lc-fe .fi'); if (!fi || !fi.dataset.tj || fi.dataset.me) return; fi.dataset.me = '1'; nav.classList.remove('me-vu');
    var h = fi.querySelector('.tj-h'), l = langue();
    fi.querySelectorAll('button[data-v]').forEach(function (b) {
      var t = b.querySelector('b'); lettres(t);
      b.addEventListener('mouseenter', function () { scene(b); }); b.addEventListener('focus', function () { scene(b); });
    });
    fi.addEventListener('mouseleave', function () { scene(null); });
    if (V === 1) grand(fi.dataset.r, h.textContent); if (V === 3) oeuvres(fi);
    deks(l, function (d) { fi.querySelectorAll('button[data-v]').forEach(function (b) { if (d[b.dataset.v] && !b.querySelector('.me-d')) mk('span', 'me-d', b).textContent = d[b.dataset.v]; }); });
  }
  new MutationObserver(habille).observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-tj'] });
})();
