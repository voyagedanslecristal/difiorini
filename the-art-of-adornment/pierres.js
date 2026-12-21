/* The Art of Adornment · le lexique des pierres après Gemmes : les pierres en 3D, du brut au poli (21 décembre 2026).
   Moteur : lexique/pierre3d.js (rendu en direct, chaque pierre tourne sur elle-même ; brute, puis taillée facette après facette, puis polie).
   Propositions, inactives sans ?lp= : ?lp=a la pierre en regard, b le rang des treize, c les quatre états.
   Ne touche qu'à l'intérieur de .up-pi (le bandeau construit par une-plus.js). Styles : pierres.css. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]lp=([abc])/) || [])[1]; if (!V) return;
  var BASE = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/lexique/';
  var RANG = ['Diamant', 'Rubis', 'Saphir', 'Émeraude', 'Spinelle', 'Aigue-marine', 'Tourmaline', 'Améthyste', 'Grenat', 'Opale', 'Turquoise', 'Lapis-lazuli', 'Perle'];
  var DATA = null, MOTEUR = null, scene = null;
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function phrase(p) { var t = (p && p.t[0]) || ''; var i = t.search(/[.!?](\s|$)/); return i > 0 ? t.slice(0, i + 1) : t; }
  function lien(n) { return BASE + '#pierre-' + slug(n); }
  function cv(n, px) { return '<span class="lp-p"><canvas data-n="' + esc(n) + '" data-px="' + px + '"></canvas></span>'; }
  /* « taille brillant, octaèdre, teinte … » : la taille et le cristal brut */
  function formes(p) { var a = (p.pl || '').split(','); return { taille: (a[0] || '').trim(), brut: (a[1] || '').trim() }; }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }

  function construire() {
    var pi = document.querySelector('.up-pi'), rg = pi && pi.querySelector('.up-rg'); if (!rg || rg.classList.contains('lp-rg')) return;
    if (!window.TAOAPierre3D) return;
    if (!DATA) { if (DATA === null) { DATA = 0; fetch(BASE + 'lexique.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; construire(); }); } return; }
    if (!MOTEUR) MOTEUR = window.TAOAPierre3D.creer(); if (!MOTEUR) return;
    document.documentElement.classList.add('lp', 'lp-' + V);
    var P = {}; DATA.pierres.forEach(function (p) { P[p.n] = p; });
    var L = RANG.filter(function (n) { return P[n]; }), h = '';
    var noms = '<p class="lp-nm">' + L.map(function (n, i) { return '<a href="' + lien(n) + '" data-i="' + i + '">' + esc(n) + '</a>'; }).join(' ') + '</p>';
    if (V === 'a') {
      h = '<div class="lp-reg"><div class="lp-sc">' + cv(L[0], 330) + '</div>' +
        '<div class="lp-tx">' + L.map(function (n, i) { var f = formes(P[n]); return '<div data-i="' + i + '"><b>' + esc(n) + '</b><span class="lp-et"><i>' + esc(f.brut) + ' brut</i><i>' + esc(f.taille) + '</i></span><p>' + esc(phrase(P[n])) + '</p></div>'; }).join('') + '</div></div>' + noms;
    } else if (V === 'b') {
      h = '<div class="lp-rang">' + L.map(function (n, i) { return '<a href="' + lien(n) + '" data-i="' + i + '">' + cv(n, 118) + '<b>' + esc(n) + '</b></a>'; }).join('') + '</div>';
    } else {
      var E = ['Le brut', 'L’ébauche', 'La taille', 'Le poli'];
      h = '<div class="lp-qe"><div class="lp-ti">' + L.map(function (n, i) { var f = formes(P[n]); return '<div data-i="' + i + '"><b>' + esc(n) + '</b><span>' + esc(f.brut) + ', puis ' + esc(f.taille) + '</span></div>'; }).join('') + '</div>' +
        '<div class="lp-st">' + E.map(function (e, k) { return '<figure>' + cv(L[0], 190) + '<figcaption>' + e + '</figcaption></figure>'; }).join('') + '</div></div>' + noms;
    }
    rg.innerHTML = h; rg.classList.add('lp-rg');
    [60, 600, 1500].forEach(function (t) { setTimeout(function () { window.dispatchEvent(new Event('resize')); }, t); });
    lancer(pi, L);
  }

  /* l'animation : une seule boucle, arrêtée quand le bandeau n'est pas à l'écran */
  function lancer(pi, L) {
    if (scene) scene.fin = true;
    var S = scene = { fin: false, vu: false, t0: 0, cur: 0, dep: 0, sur: -1, surT: 0 };
    var C = [].slice.call(pi.querySelectorAll('canvas[data-n]')), dpr = Math.min(2, window.devicePixelRatio || 1);
    C.forEach(function (c) { var px = +c.dataset.px; c.width = c.height = Math.round(px * dpr); });
    function sel(i, t) { S.cur = i; S.dep = t; [].forEach.call(pi.querySelectorAll('[data-i]'), function (e) { e.classList.toggle('on', +e.dataset.i === i); }); if (V !== 'b') C.forEach(function (c) { c.dataset.n = L[i]; }); }
    var horloge = function () { return window.LP_CLOCK != null ? window.LP_CLOCK : performance.now() / 1000; };
    if (V !== 'b') sel(0, horloge());
    pi.addEventListener('mouseover', function (e) { var a = e.target.closest && e.target.closest('a[data-i]'); if (!a) return; var i = +a.dataset.i; if (V === 'b') { if (S.sur !== i) { S.sur = i; S.surT = horloge(); } } else if (i !== S.cur) sel(i, horloge()); });
    pi.addEventListener('mouseleave', function () { S.sur = -1; });
    var DUR = V === 'a' ? 11.5 : 9;
    function image() {
      if (S.fin || !document.body.contains(pi)) return; requestAnimationFrame(image);
      var r = pi.getBoundingClientRect(), vis = r.bottom > 0 && r.top < innerHeight; if (!vis && window.LP_CLOCK == null) return;
      var T = horloge(); if (!S.vu) { S.vu = true; S.t0 = T; if (V !== 'b') S.dep = T; }
      if (V === 'b') {
        C.forEach(function (c, i) {
          /* à l'arrivée du bandeau, les pierres sont taillées l'une après l'autre, de gauche à droite ; au survol, la pierre repart du brut */
          var d = T - S.t0 - .8 - i * .42, t = ease(d / 4.2);
          if (S.sur === i) t = ease((T - S.surT - .15) / 3.4);
          MOTEUR.dessiner(c, c.dataset.n, t, T * .55 + i * .7, 2);
        });
      } else {
        var u = T - S.dep; if (u > DUR) { sel((S.cur + 1) % L.length, T); u = 0; }
        if (V === 'a') {
          var t = ease((u - 1.3) / 5.2); pi.classList.toggle('lp-poli', t > .8);
          MOTEUR.dessiner(C[0], L[S.cur], t, T * .6, 2);
        } else {
          /* quatre états de la même pierre ; la taille gagne la rangée de gauche à droite */
          var E = [0, .34, .64, 1], k = ease(u / 1.6);
          C.forEach(function (c, j) { MOTEUR.dessiner(c, L[S.cur], E[j] * ease((u - j * .5) / 2.2 + (j ? 0 : 1)), T * .6 + j * .5, 2); });
        }
      }
    }
    requestAnimationFrame(image);
    window.LP_SEL = function (i) { sel(i, horloge()); };
  }
  new MutationObserver(construire).observe(document.documentElement, { childList: true, subtree: true });
  construire();
})();
