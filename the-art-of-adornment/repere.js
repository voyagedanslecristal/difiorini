/* The Art of Adornment · LE REPÈRE, dans la marge de gauche (26 décembre 2026) : un objet, pas une liste. Rien d'autre ne change dans la page.
   ?rp=1 le signet : un ruban de soie pend de la barre ; sa couleur et son nom changent là où passe le bord de la rubrique suivante.
   ?rp=2 le sautoir : un rang de perles descend avec la page, une pierre par rubrique.
   ?rp=3 la miniature : un ovale peint, le tableau de la rubrique, que la rubrique suivante recouvre en montant. */
(function () {
  'use strict';
  var B = window.TAOA, RP = (location.search.match(/[?&]rp=([123])/) || [])[1]; if (!B || !B.host || !RP) return;
  var H = document.documentElement, host = B.host, large = matchMedia('(min-width:901px)'); H.classList.add('repe', 'repe' + RP);
  /* la barre du haut et le repère changent de rubrique au même moment */
  window.TAOA_SEUIL = function () { return large.matches ? innerHeight * .45 : B.nav.getBoundingClientRect().height + 110; };
  var R = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], EN = [
    ['heritage', '.tf', { fr: 'Le Fil des âges', en: 'The Thread of Ages', it: 'Il filo delle età', zh: '时光之线' }],
    ['diamonds', '.up-pi', { fr: 'Lexique des pierres', en: 'Lexicon of Stones', it: 'Lessico delle pietre', zh: '宝石词汇' }],
    ['markets', '.tg-at', { fr: 'Atlas de la parure', en: 'Atlas of Adornment', it: 'Atlante dell’ornamento', zh: '装饰地图集' }],
    ['maisons', '.iv', { fr: 'Entretiens', en: 'Interviews', it: 'Interviste', zh: '影像访谈' }],
    ['clients', '.phr', { fr: 'À quoi sert un bijou ?', en: 'What Is a Jewel For?', it: 'A che serve un gioiello?', zh: '珠宝何用？' }],
    ['clients', '.vtb', { fr: 'Voyage dans un tableau', en: 'Into a Painting', it: 'Viaggio in un quadro', zh: '走进一幅画' }],
    ['clients', '.vit', { fr: 'Cabinet de curiosités', en: 'Cabinet of Curiosities', it: 'Gabinetto delle curiosità', zh: '珍奇柜' }]];
  function q(s, r) { return (r || document).querySelector(s); }
  function cl(t) { return Math.max(0, Math.min(1, t)); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent.trim() : ''; }
  function ecrire(e, t) { if (e.textContent !== t) e.textContent = t; }
  var P = [], box, sig = '', der = '';

  /* relu quand la une se recompose ou change de langue */
  function lire() {
    if (!q('.pv-ct', host)) return; var lg = B.lang(), L = [];
    R.forEach(function (r) { var e = q('.pv-ct > .pv-rs[data-rb="' + r + '"]', host); if (e) L.push({ el: e, n: nom(r), e: EN.filter(function (x) { return x[0] === r; }).map(function (x) { return { el: q('.pv-ct ' + x[1], host), n: x[2][lg] || x[2].en }; }).filter(function (x) { return x.el; }) }); });
    var mj = L[0] && q('.mj', L[0].el); if (L.length < 5 || !mj) return; P = L;
    var s = lg + L.map(function (p) { return p.n; }).join(); if (s === sig) return; sig = s; der = '';
    if (box) box.remove(); box = document.createElement('nav'); box.className = 'repe-b'; box.setAttribute('aria-label', { fr: 'Repère de lecture', en: 'Where you are', it: 'Dove siete', zh: '当前位置' }[lg] || '');
    var noms = '<div class="rn"><button type="button"><b></b><em></em></button></div>';
    box.innerHTML = RP === '1' ? '<div class="ru">' + L.map(function (p, k) { return '<button type="button" class="c" data-r="' + R[k] + '"><span><b>' + p.n + '</b><em></em></span></button>'; }).join('') + '</div>'
      : RP === '2' ? '<i class="fil"></i>' + L.map(function (p, k) { return '<button type="button" class="pi" data-r="' + R[k] + '" aria-label="' + p.n + '"></button>'; }).join('') + noms + noms.replace('rn', 'rn rni')
      : '<div class="ov">' + L.map(function (p, k) { return '<button type="button" class="c" data-r="' + R[k] + '" aria-label="' + p.n + '"></button>'; }).join('') + '</div>' + noms + noms.replace('rn', 'rn rni');
    document.body.appendChild(box);
    [].forEach.call(box.querySelectorAll('[data-r]'), function (b, i) { b.onclick = function () { scrollTo({ top: P[i].el.getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }); }; });
  }
  function sol(r) { return r.bottom - r.height * .132; }
  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, T = P.map(function (p) { return p.el.getBoundingClientRect().top; }), v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6;
    var vis = H.classList.contains('nv-une') && T[0] < h * .6 && fin > h * .55; H.classList.toggle('repe-vu', vis); if (!vis) return;
    var i = 0, d = ''; P.forEach(function (p, k) { if (RP === '3' ? bord(p.el) < h * .47 : T[k] < m) i = k; });
    var J = P.map(function (p) { var j = -1; p.e.forEach(function (e, k) { var r = e.el.getBoundingClientRect(); if (r.top < h * .5 && !(RP === '2' && e.el.matches('.tf'))) j = k; }); return j; }), s = i + '|' + J;
    if (s !== der) { der = s;
      if (RP === '1') [].forEach.call(box.querySelectorAll('.c'), function (c, k) { var e = q('em', c); if (J[k] >= 0) ecrire(e, P[k].e[J[k]].n); c.classList.toggle('en', J[k] >= 0); });
      [].forEach.call(box.querySelectorAll('.rn'), function (n) { ecrire(q('b', n), P[i].n); if (J[i] >= 0) ecrire(q('em', n), P[i].e[J[i]].n); n.classList.toggle('en', J[i] >= 0); });
      [].forEach.call(box.querySelectorAll('[data-r]'), function (c, k) { c.classList.toggle('on', k === i); }); }
    box.style.setProperty('--nh', Math.round(B.nav.getBoundingClientRect().bottom) + 'px');
    /* le bord de chaque rubrique traverse l'objet à l'endroit exact où il traverse la page */
    if (RP !== '2') { var o = box.firstChild, ob = o.getBoundingClientRect(); [].forEach.call(o.children, function (c, k) {
      var a = k ? bord(P[k].el) - ob.top : 0, z = k < 4 ? bord(P[k + 1].el) - ob.top : ob.height; a = Math.max(0, Math.min(ob.height, a)); z = Math.max(a, Math.min(ob.height, z));
      c.style.visibility = z > a ? 'visible' : 'hidden'; c.style.clipPath = 'inset(' + a.toFixed(1) + 'px 0 ' + (ob.height - z).toFixed(1) + 'px 0)'; if (RP === '1') c.style.setProperty('--t', Math.max(30, a + 26).toFixed(1) + 'px'); }); }
    else { var x = 0, g; for (var k = 1; k < 5; k++) { g = cl((h - T[k]) / (h * .75)); x += g * g * (3 - 2 * g); }
      var f = cl((m - T[i]) / Math.max(1, (i < 4 ? T[i + 1] : fin) - T[i])); box.style.setProperty('--x', (x + (f - .5) * .12).toFixed(4)); box.style.setProperty('--i', i); box.style.setProperty('--v', cl(1.75 - Math.abs(i - x) * 4).toFixed(3)); }
    if (RP === '1') return;
    ['.tf iframe', '.vtb'].forEach(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); if (!r || r.left > 4) return; var a = Math.max(0, r.top), b = Math.min(h, x === '.vtb' ? r.bottom : sol(r)); if (b > a) d += 'M0 ' + a.toFixed(1) + 'H200V' + b.toFixed(1) + 'H0z'; });
    var A = box.querySelectorAll('.rn'); A[1].style.clipPath = d ? 'path("' + d + '")' : 'inset(100%)'; A[0].style.clipPath = d ? 'path(evenodd,"M0 0H200V' + h + 'H0z' + d + '")' : 'none';
  }
  function bord(e) { return (q(':scope > .gp-fe', e) || e).getBoundingClientRect().top; }
  setInterval(lire, 700); lire(); pas();
})();
