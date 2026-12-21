/* The Art of Adornment · le lexique des pierres après Gemmes : propositions du 21 décembre 2026 (deuxième série).
   Chaque pierre est montrée par une œuvre du Metropolitan Museum of Art (domaine public, Open Access), détourée, jamais recadrée :
   lexique/oeuvres/<pierre>.webp. Inactif sans ?lp= : ?lp=5 le rang des treize, 6 le défilé, 7 l'œuvre en regard.
   Ne touche qu'à l'intérieur de .up-pi (le bandeau construit par une-plus.js). Styles : pierres.css. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]lp=([5-7])/) || [])[1]; if (!V) return;
  var BASE = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/lexique/';
  /* pierre, largeur/hauteur de l'image, œuvre, date et lieu, numéro d'objet au Met */
  var O = [
    ['Diamant', 1100 / 1056, 'Broche à nœud, argent et diamants', 'XVIIIᵉ siècle', 206846],
    ['Rubis', 915 / 431, 'Bague jumelle, or émaillé, rubis et émeraude', 'seconde moitié du XVIᵉ siècle', 206153],
    ['Saphir', 758 / 432, 'Bague d’or au saphir', 'Angleterre, XIVᵉ siècle', 469948],
    ['Émeraude', 747 / 580, 'Bague d’or à l’émeraude', 'Grèce, vers 330–300 av. J.-C.', 253536],
    ['Spinelle', 1, 'Fermail d’or, spinelles et saphirs', 'Allemagne, vers 1340–1349', 477239],
    ['Aigue-marine', 703 / 1100, 'Intaille au portrait de Julia Domna, béryl', 'Rome, vers 200–210', 251870],
    ['Tourmaline', 1001 / 734, 'Pendentif aux deux crocodiles, or et tourmaline', 'Coclé, Panama, 950–1100', 312920],
    ['Améthyste', 1100 / 758, 'Bague d’or à l’améthyste', 'Chypre, IIIᵉ–IIᵉ siècle av. J.-C.', 243486],
    ['Grenat', 776 / 886, 'Bague d’or au grenat cabochon', 'Grèce, IIᵉ–Iᵉʳ siècle av. J.-C.', 257661],
    ['Opale', 887 / 1100, 'Broche à l’opale, or et émail, Marcus & Co.', 'New York, vers 1900', 657716],
    ['Turquoise', 585 / 1100, 'Pendentif au poisson, turquoise et or', 'Égypte, vers 1878–1749 av. J.-C.', 546742],
    ['Lapis-lazuli', 714 / 1100, 'Intaille au Sérapis trônant, lapis-lazuli', 'Rome, IIᵉ siècle', 248220],
    ['Perle', 577 / 1100, 'Pendentif à la sirène, perle baroque et or émaillé, Reinhold Vasters', 'vers 1870–1895', 207253]
  ];
  var DATA = null;
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function img(o) { return '<img class="lp-im" src="' + BASE + 'oeuvres/' + slug(o[0]) + '.webp" alt="' + esc(o[2]) + '" decoding="async" style="aspect-ratio:' + o[1].toFixed(3) + '">'; }
  function phrase(p) { var t = (p && p.t[0]) || ''; var i = t.search(/[.!?](\s|$)/); return i > 0 ? t.slice(0, i + 1) : t; }
  function lien(o) { return BASE + '#pierre-' + slug(o[0]); }
  function cartel(o) { return '<em>' + esc(o[2]) + '</em><small>' + esc(o[3]) + ' · The Metropolitan Museum of Art</small>'; }

  function construire() {
    var pi = document.querySelector('.up-pi'), rg = pi && pi.querySelector('.up-rg'); if (!rg || rg.classList.contains('lp-rg')) return;
    if (!DATA) { if (DATA === null) { DATA = 0; fetch(BASE + 'lexique.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; construire(); }); } return; }
    document.documentElement.classList.add('lp', 'lp-' + V);
    var P = {}; DATA.pierres.forEach(function (p) { P[p.n] = p; });
    var h = '';
    if (V === '5') {
      /* le rang des treize : toutes les œuvres sur une même ligne de sol ; au survol, le cartel de l'œuvre */
      h = '<div class="lp-rang">' + O.map(function (o, i) { return '<a href="' + lien(o) + '" data-i="' + i + '" style="--r:' + o[1].toFixed(3) + '"><span class="lp-f">' + img(o) + '</span><b>' + esc(o[0]) + '</b></a>'; }).join('') + '</div>' +
        '<div class="lp-ct">' + O.map(function (o, i) { return '<span data-i="' + i + '">' + cartel(o) + '</span>'; }).join('') + '</div>';
    } else if (V === '6') {
      /* le défilé : les noms en très grand, dans la teinte des titres de rubrique, les œuvres passent devant ; la bande glisse lentement */
      var un = O.map(function (o) { return '<a href="' + lien(o) + '"><b>' + esc(o[0]) + '</b><span class="lp-f">' + img(o) + '</span><i>' + cartel(o) + '</i></a>'; }).join('');
      h = '<div class="lp-def"><div class="lp-bd">' + un + un + '</div></div>';
    } else {
      /* l'œuvre en regard : une grande œuvre, le nom de la pierre, sa notice ; les treize noms en ligne dessous */
      h = '<div class="lp-reg"><div class="lp-sc">' + O.map(function (o, i) { return '<figure data-i="' + i + '">' + img(o) + '</figure>'; }).join('') + '</div>' +
        '<div class="lp-tx">' + O.map(function (o, i) { return '<div data-i="' + i + '"><b>' + esc(o[0]) + '</b><p>' + esc(phrase(P[o[0]])) + '</p><span class="lp-ca">' + cartel(o) + '</span></div>'; }).join('') + '</div></div>' +
        '<p class="lp-nm">' + O.map(function (o, i) { return '<a href="' + lien(o) + '" data-i="' + i + '">' + esc(o[0]) + '</a>'; }).join(' ') + '</p>';
    }
    rg.innerHTML = h; rg.classList.add('lp-rg');
    [60, 600, 1500].forEach(function (t) { setTimeout(function () { window.dispatchEvent(new Event('resize')); }, t); });
    if (V === '5' || V === '7') {
      var cur = -1, auto = V === '7', sel = function (i) { cur = i; [].forEach.call(pi.querySelectorAll('[data-i]'), function (e) { e.classList.toggle('on', +e.dataset.i === i); }); };
      if (V === '7') sel(0);
      if (window.LP_T) clearInterval(window.LP_T);
      pi.addEventListener('mouseover', function (e) { var a = e.target.closest && e.target.closest('a[data-i]'); if (a) { auto = false; sel(+a.dataset.i); } });
      pi.addEventListener('mouseleave', function () { if (V === '7') auto = true; else sel(-1); });
      if (V === '7') window.LP_T = setInterval(function () { if (auto && !window.LP_STOP) sel((cur + 1) % O.length); }, 4600);
      window.LP_SEL = sel;
    }
  }
  new MutationObserver(construire).observe(document.documentElement, { childList: true, subtree: true });
  construire();
})();
