/* The Art of Adornment · le lexique des pierres après Gemmes : propositions de design (21 décembre 2026).
   Par défaut l'échelle de dureté (?lp=2, choisie le 21 décembre) ; ?lp=1 la planche, 3 l'index, 4 la pierre en vedette, 0 le bandeau d'avant.
   Les pierres sont des rendus en 3D (lexique/pierres/*.webp, fond transparent, ombre portée comprise).
   Ne touche qu'à l'intérieur de .up-pi (le bandeau construit par une-plus.js) ; le mot du jour reste tel quel. Styles : pierres.css. */
(function () {
  'use strict';
  /* choisi le 21 décembre 2026 : l'échelle de dureté (2) ; ?lp=0 rend le bandeau d'avant, ?lp=1, 3, 4 les autres propositions */
  var V = (location.search.match(/[?&]lp=([0-4])/) || [])[1] || '2'; if (V === '0') return;
  var BASE = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/lexique/';
  var RANG = ['Diamant', 'Rubis', 'Saphir', 'Émeraude', 'Spinelle', 'Aigue-marine', 'Tourmaline', 'Améthyste', 'Grenat', 'Opale', 'Turquoise', 'Lapis-lazuli', 'Perle'];
  var DATA = null;
  var LG = { fr: ['Dureté, échelle de Mohs', 'La plus dure', 'La plus tendre'], en: ['Hardness, Mohs scale', 'The hardest', 'The softest'],
    it: ['Durezza, scala di Mohs', 'La più dura', 'La più tenera'], zh: ['莫氏硬度', '最硬', '最软'] };
  function lg() { var l = window.TAOA && window.TAOA.lang ? window.TAOA.lang() : 'en'; return LG[l] || LG.en; }
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function img(n, c) { return '<img class="lp-im' + (c ? ' ' + c : '') + '" src="' + BASE + 'pierres/' + slug(n) + '.webp" alt="" decoding="async">'; }
  function dur(p) { var m = p.m.match(/dureté ([0-9,]+)(?: à ([0-9,]+))?/); if (!m) return null; var a = parseFloat(m[1].replace(',', '.')), b = m[2] ? parseFloat(m[2].replace(',', '.')) : a; return { a: a, b: b, t: m[2] ? m[1] + '–' + m[2] : m[1] }; }
  function famille(p) { return p.m.split(' · ')[0]; }
  function phrase(p) { var t = p.t[0] || ''; var i = t.search(/[.!?](\s|$)/); return i > 0 ? t.slice(0, i + 1) : t; }

  function construire() {
    var pi = document.querySelector('.up-pi'), rg = pi && pi.querySelector('.up-rg'); if (!rg || rg.classList.contains('lp-rg')) return;
    if (!DATA) { if (DATA === null) { DATA = 0; fetch(BASE + 'lexique.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; construire(); }); } return; }
    document.documentElement.classList.add('lp', 'lp-' + V);
    var P = {}; DATA.pierres.forEach(function (p) { P[p.n] = p; });
    var L = RANG.filter(function (n) { return P[n]; }).map(function (n) { var p = P[n]; return { n: n, p: p, d: dur(p), h: BASE + '#pierre-' + slug(n) }; });
    var h = '';
    if (V === '1') {
      h = L.map(function (x) { return '<a href="' + x.h + '"><span class="lp-s">' + img(x.n) + '</span><b>' + esc(x.n) + '</b><small>' + esc(x.d ? x.d.t : '') + '</small></a>'; }).join('');
    } else if (V === '2') {
      /* l'échelle de Mohs, de 10 à 2 : chaque pierre posée sur sa dureté ; les pierres de même dureté se rangent côte à côte */
      var lo = 3, hi = 10, X = function (v) { return (hi - v) / (hi - lo) * 100; }, G = {};
      L.forEach(function (x) { var v = Math.round(((x.d.a + x.d.b) / 2) * 2) / 2; (G[v] = G[v] || []).push(x); });
      var ticks = ''; for (var k = hi; k >= lo; k--) ticks += '<i style="left:' + X(k) + '%"><em>' + k + '</em></i>';
      for (var k2 = hi - .5; k2 > lo; k2--) ticks += '<i class="lp-mi" style="left:' + X(k2) + '%"></i>';
      var st = Object.keys(G).map(function (v) { var g = G[v]; return '<div class="lp-gr" style="left:' + X(+v) + '%">' + g.map(function (x) { return '<a href="' + x.h + '">' + img(x.n) + '<b>' + esc(x.n) + '</b></a>'; }).join('') + '</div>'; }).join('');
      h = '<div class="lp-ech">' + st + '<div class="lp-rl">' + ticks + '</div><div class="lp-lg"><span>' + lg().map(esc).join('</span><span>') + '</span></div></div>';
    } else if (V === '3') {
      h = '<p class="lp-ix">' + L.map(function (x, i) { return '<a href="' + x.h + '" data-i="' + i + '">' + img(x.n) + '<b>' + esc(x.n) + '</b></a>'; }).join(' ') + '</p>' +
        '<div class="lp-dt">' + L.map(function (x, i) { return '<span data-i="' + i + '"><em>' + esc(famille(x.p)) + '</em>, dureté ' + esc(x.d ? x.d.t : '') + '. ' + esc(phrase(x.p)) + '</span>'; }).join('') + '</div>';
    } else {
      h = '<div class="lp-ve"><div class="lp-sc">' + L.map(function (x, i) { return '<figure data-i="' + i + '">' + img(x.n) + '</figure>'; }).join('') + '</div>' +
        '<div class="lp-tx">' + L.map(function (x, i) { return '<div data-i="' + i + '"><b>' + esc(x.n) + '</b><em>' + esc(famille(x.p)) + ' · dureté ' + esc(x.d ? x.d.t : '') + '</em><p>' + esc(phrase(x.p)) + '</p><a href="' + x.h + '">Lire la notice →</a></div>'; }).join('') + '</div>' +
        '<ol class="lp-li">' + L.map(function (x, i) { return '<li><a href="' + x.h + '" data-i="' + i + '"><span>' + esc(x.d ? x.d.t : '') + '</span>' + esc(x.n) + '</a></li>'; }).join('') + '</ol></div>';
    }
    rg.innerHTML = h; rg.classList.add('lp-rg');
    /* les calques (parties.js) mesurent les blocs : on leur signale la nouvelle hauteur */
    [60, 600, 1500].forEach(function (t) { setTimeout(function () { window.dispatchEvent(new Event('resize')); }, t); });
    if (V === '3' || V === '4') {
      var cur = 0, auto = true, sel = function (i) { cur = i; [].forEach.call(pi.querySelectorAll('[data-i]'), function (e) { e.classList.toggle('on', +e.dataset.i === i); }); };
      sel(0);
      if (window.LP_T) clearInterval(window.LP_T);
      pi.addEventListener('mouseover', function (e) { var a = e.target.closest && e.target.closest('a[data-i]'); if (a) { auto = false; sel(+a.dataset.i); } });
      pi.addEventListener('mouseleave', function () { auto = true; });
      if (V === '4') window.LP_T = setInterval(function () { if (auto && !window.LP_STOP) sel((cur + 1) % L.length); }, 4200);
      window.LP_SEL = sel;
    }
  }
  new MutationObserver(construire).observe(document.documentElement, { childList: true, subtree: true });
  construire();
})();
