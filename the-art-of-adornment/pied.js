/* Le pied de page de la une, détaché du reste (demande de Laura-Rachel, 22 décembre 2026). Propositions, inactives sans ?pp= :
   ?pp=1 le couchant : la page finit sur la mer de Kensett ; ADORNMENT se lève de l'horizon, les liens sont sur l'eau
   ?pp=2 Madame X : fond cornaline, la figure de Sargent s'appuie sur le mot ADORNMENT
   ?pp=3 le lapis : fond lapis, le collier de Sithathoryounet descend sur le mot
   ?pp=4 la plume : fond émeraude, les rubriques en grand, la plume de diamants signe « Écrit à Paris »
   Sans aucune image (sa demande du 22 décembre, 20 h 21 : « pas d'extrait d'image ») :
   ?pp=5 le grand mot : fond lapis, ADORNMENT d'un bord à l'autre de l'écran, posé tout en bas de la page
   ?pp=6 le croisement : fond émeraude, les noms des rubriques, immenses, se croisent quand on descend
   ?pp=8 l'achevé : fond améthyste, tout est centré et se resserre, comme la dernière page d'un livre
   Les liens reprennent ceux du pied d'origine (.pv-ft) : un clic ici déclenche le clic là-bas. Styles : pied.css. */
(function () {
  var M = (location.search.match(/[?&]pp=([1-68])/) || [])[1]; if (!M) return;
  var root = document.documentElement, host = document.getElementById('host'), D = 'une/', P = null, sig = '';
  root.classList.add('pp-on');
  function q(s, r) { return (r || document).querySelector(s); }
  function $(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var SAV = { fr: ['Savoirs', 'Encyclopédie', 'Lexique des pierres'], en: ['Reference', 'Encyclopaedia', 'Lexicon of stones'], it: ['Saperi', 'Enciclopedia', 'Lessico delle pietre'], zh: ['知识', '百科', '宝石词典'] };
  var OEUVRE = {
    1: ['John Frederick Kensett, ', 'Sunset on the Sea', ', 1872'],
    2: ['John Singer Sargent, ', 'Madame X', ', 1883–1884'],
    3: ['Collier et pectoral de la princesse Sithathoryounet, vers 1887–1878 av. J.-C', '', ''],
    4: ['', '', '']
  };
  var OEUVRE_EN = { 3: ['Necklace and pectoral of Princess Sithathoryunet, ca. 1887–1878 BCE', '', ''] };

  function construire() {
    var ft = q('.pv-ft', host), m = q('nav .tt-m') || q('.tt-m'), s = q('nav .tt-ms') || q('.tt-ms');
    if (!ft || !m || !s || !root.classList.contains('nv-une')) { if (P) P.hidden = true; return; }
    var l = (window.TAOA && window.TAOA.lang()) || 'fr', k = l + ft.textContent; if (P && k === sig) { P.hidden = false; return; }
    sig = k; if (P) P.remove();
    var cols = $('.pv-cap', ft).map(function (c) { return { t: c.textContent, a: $('a', c.nextElementSibling) }; });
    var tous = $('a', ft), sv = SAV[l] || SAV.en, base = (window.TAOA_BASE || '') + '/lexique/';
    /* « À propos » et « Contact » mènent aux parties posées au-dessus du pied (apropos.js) */
    var AN = {}; if (cols[1]) { AN[tous.indexOf(cols[1].a[0])] = '#a-propos'; AN[tous.indexOf(cols[1].a[2])] = '#contact'; }
    function lien(a) { var n = AN[tous.indexOf(a)]; if (n) return '<li><a href="' + n + '">' + esc(a.textContent) + '</a></li>'; return '<li><a href="' + esc(a.getAttribute('href') || '#') + '" data-i="' + tous.indexOf(a) + '">' + esc(a.textContent) + '</a></li>'; }
    function col(c, cl) { return '<div class="pp-c ' + cl + '"><h2>' + esc(c.t) + '</h2><ul>' + c.a.map(lien).join('') + '</ul></div>'; }
    var savoirs = '<div class="pp-c pp-sv"><h2>' + sv[0] + '</h2><ul><li><a href="' + base + '#encyclopedie">' + sv[1] + '</a></li><li><a href="' + base + 'pierres/">' + sv[2] + '</a></li></ul></div>';
    var tag = (q('.pv-ft .pv-dim', host) || { textContent: '' }).textContent.replace(/[{}]/g, '').trim();
    var bl = $('.pv-bl span', host).map(function (x) { return x.textContent; }), cr = (q('.cr', host) || { textContent: '' }).textContent;
    var o = (l !== 'fr' && OEUVRE_EN[M]) || OEUVRE[M] || ['', '', ''], oe = o[0] || o[1] ? '<span class="pp-oe">' + o[0] + (o[1] ? '<i>' + o[1] + '</i>' : '') + o[2] + '.</span> ' : '';
    var svg = function (e, c, a) { return '<svg class="' + c + '" viewBox="' + e.getAttribute('viewBox') + '" ' + a + '>' + e.innerHTML + '</svg>'; };
    var img = { 1: '<img class="pp-mer" src="' + D + 'pied-couchant.webp" width="3719" height="2501" alt="">', 2: '<img class="pp-x" src="' + D + 'pied-gautreau.webp" width="1160" height="2400" alt="">', 3: '<img class="pp-col" src="' + D + 'pectoral.webp" width="2000" height="1429" alt="">', 4: '<img class="pp-pl" src="' + D + 'v-plume.webp" width="319" height="830" alt="">' }[M];
    function sansImage() {
      var tete = '<div class="pp-h">' + svg(s, 'pp-ms', 'aria-hidden="true"') + '<p class="pp-tag">' + esc(tag) + '</p></div>', mot = '<div class="pp-m"><div class="pp-mi">' + svg(m, 'pp-w', 'role="img" aria-label="The Art of Adornment"') + '</div></div>';
      var n = function (r) { return '<div class="pp-n">' + (r ? col(cols[0], 'pp-ru') : '') + savoirs + col(cols[1], 'pp-re') + col(cols[2], 'pp-ed') + '</div>'; };
      var b = '<div class="pp-b"><span>' + esc(bl[0] || '') + '</span><p>' + esc(cr) + '</p><span class="pp-pa">' + esc(bl[1] || '') + '</span></div>';
      var un = function (a) { return lien(a).replace(/^<li>|<\/li>$/g, ''); }, R = cols[0].a.slice(0, 5);
      if (M === '5') return n(1) + b + tete + mot;
      if (M === '6') return '<div class="pp-t">' + tete + mot + '</div><div class="pp-x5">' + [R.slice(0, 3), R.slice(3)].map(function (g, i) { return '<div class="pp-l" style="--s:' + (i ? 1 : -1) + '">' + g.map(un).join(' ') + '</div>'; }).join('') + '</div>' + n(0) + b;
      var pt = '<span class="pp-pt"> · </span>', J = function (A) { return A.join(pt); };
      return '<div class="pp-ach">' + svg(s, 'pp-ms', 'aria-hidden="true"') + mot + '<p class="pp-tag">' + esc(tag) + '</p><p class="pp-g1">' + J(R.slice(0, 3).map(un)) + '</p><p class="pp-g1 pp-g2">' + J(R.slice(3).map(un)) + '</p><p class="pp-g3">' + J(['<a href="' + base + '#encyclopedie">' + sv[1] + '</a>', '<a href="' + base + 'pierres/">' + sv[2] + '</a>', un(cols[1].a[1])]) + '</p><p class="pp-g3">' + J([un(cols[1].a[0]), un(cols[1].a[2]), un(cols[0].a[5])]) + '</p><p class="pp-g3">' + J(cols[2].a.map(un)) + '</p><p class="pp-fin">' + esc(cr) + '</p><p class="pp-pa">' + esc(bl[0] || '') + pt + esc(bl[1] || '') + '</p></div>';
    }
    P = document.createElement('footer'); P.className = 'pp pp-' + M; P.lang = l === 'zh' ? 'zh-Hans' : l;
    if (+M > 4) P.innerHTML = sansImage(); else P.innerHTML = (M === '1' ? img : '') +
      '<div class="pp-t"><div class="pp-h">' + svg(s, 'pp-ms', 'aria-hidden="true"') + '<p class="pp-tag">' + esc(tag) + '</p></div><div class="pp-m"><div class="pp-mi">' + svg(m, 'pp-w', 'role="img" aria-label="The Art of Adornment"') + '</div></div>' + (M === '2' || M === '3' ? img : '') + (M === '2' ? '<div class="pp-m pp-av" aria-hidden="true"><div class="pp-mi">' + svg(m, 'pp-w', '') + '</div></div>' : '') + '</div>' +
      '<div class="pp-n">' + col(cols[0], 'pp-ru') + savoirs + col(cols[1], 'pp-re') + col(cols[2], 'pp-ed') + '</div>' +
      '<div class="pp-b"><span>' + esc(bl[0] || '') + '</span><p>' + oe + esc(cr) + '</p><span class="pp-pa">' + (M === '4' ? img : '') + esc(bl[1] || '') + '</span></div>';
    P.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-i]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      var L = { English: 'en', 'Français': 'fr', Italiano: 'it', '中文': 'zh' }[a.textContent], lb = L && q('nav.tb .tb-l button[data-l="' + L + '"]');
      if (lb) { e.preventDefault(); lb.click(); return; } /* au pied d'origine, les langues ne répondaient pas */
      var v = $('.pv-ft a', host)[+a.dataset.i]; if (v) { e.preventDefault(); v.click(); }
    });
    host.parentNode.insertBefore(P, host.nextSibling); placer();
  }
  /* tout suit la descente, rien n'est retenu : --p va de 0 (le pied paraît) à 1 (on est en bas) */
  function placer() {
    if (!P || P.hidden) return;
    var r = P.getBoundingClientRect(), H = innerHeight, W = r.width;
    if (M === '1') { /* l'horizon du tableau tombe au pied du mot ; la mer couvre les liens */
      var h = q('.pp-m', P).getBoundingClientRect().bottom - r.top, z = .7173, k = Math.max(W / 3719, (r.height - h) / (2501 * (1 - z)), h / (2501 * z)), i = q('.pp-mer', P), w = 3719 * k;
      i.style.width = w + 'px'; i.style.height = 2501 * k + 'px'; i.style.top = h - 2501 * z * k + 'px'; i.style.left = -Math.max(0, Math.min(w - W, w * .465 - W / 2)) + 'px';
    }
    var p = Math.max(0, Math.min(1, (H - r.top) / Math.min(r.height, H))); if (matchMedia('(prefers-reduced-motion:reduce)').matches) p = 1;
    p = Math.min(1, p * 1.12); P.style.setProperty('--p', (1 - Math.pow(1 - p, 2)).toFixed(4));
  }
  var tk = 0; function plus() { if (!tk) tk = requestAnimationFrame(function () { tk = 0; placer(); }); }
  addEventListener('scroll', plus, { passive: true }); addEventListener('resize', plus);
  var to = 0; function veille() { if (!to) to = setTimeout(function () { to = 0; construire(); }, 120); }
  new MutationObserver(veille).observe(host, { childList: true, subtree: true });
  new MutationObserver(veille).observe(root, { attributes: true, attributeFilter: ['class', 'lang'] }); veille();
  addEventListener('load', plus);
})();
