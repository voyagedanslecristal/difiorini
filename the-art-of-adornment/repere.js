/* The Art of Adornment · LE REPÈRE, dans la marge de gauche (26 décembre 2026).
   Laura-Rachel : « je veux juste un repère élégant sur la gauche ». Rien d'autre ne change dans la page.
   Le nom de la rubrique est écrit à la verticale, comme au dos d'un livre ; en descendant, il glisse et laisse la place au suivant.
   À côté, en italique, l'encart que l'on traverse. Encre sur le papier, ivoire sur les images à fond perdu (frise, voyage).
   Au téléphone, pas de marge : la barre du haut suffit. ?rp=1 pour l'essayer. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !/[?&]rp=1/.test(location.search)) return;
  var H = document.documentElement, host = B.host, large = matchMedia('(min-width:901px)'); H.classList.add('repe');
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
    var ol = '<ol>' + L.map(function (p) { return '<li><button type="button"><span>' + p.n + '</span></button><em></em></li>'; }).join('') + '</ol>';
    box.innerHTML = '<div>' + ol + '</div><div class="iv" aria-hidden="true">' + ol.replace(/<button/g, '<button tabindex="-1"') + '</div>'; document.body.appendChild(box);
    [].forEach.call(box.querySelectorAll('button'), function (b, i) { b.onclick = function () { scrollTo({ top: P[i % 5].el.getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }); }; });
  }
  /* le bas du paysage de la frise : dessous, c'est de nouveau du papier, avec son titre et sa vitre */
  function sol(f, r) { return r.bottom - r.height * .132; }
  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, T = P.map(function (p) { return p.el.getBoundingClientRect().top; }), v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6;
    var vis = H.classList.contains('nv-une') && T[0] < h * .6 && fin > h * .55; H.classList.toggle('repe-vu', vis); if (!vis) return;
    var i = 0, y, d = ''; T.forEach(function (t, k) { if (t < m) i = k; });
    var j = -1; P[i].e.forEach(function (e, k) { var r = e.el.getBoundingClientRect(), t = q('iframe', e.el); if (r.top < h * .5 && !(e.el.matches('.tf') && t && sol(t, t.getBoundingClientRect()) < h * .72)) j = k; });
    var A = box.children, li = A[0].firstChild.children, s = i + '|' + j;
    if (s !== der) { der = s; [].forEach.call(A, function (a) { [].forEach.call(a.firstChild.children, function (l, k) { l.classList.toggle('on', k === i); l.classList.toggle('en', k === i && j >= 0); if (k === i && j >= 0) ecrire(l.lastChild, P[i].e[j].n); }); }); }
    /* le ruban des noms : immobile dans une rubrique, il glisse au moment où la suivante entre dans la page */
    var c = [].map.call(li, function (l) { return l.offsetTop + l.firstChild.offsetHeight / 2; }), y = c[0];
    for (var k = 1; k < 5; k++) { var g = cl((h * .8 - T[k]) / (h * .55)); y += (c[k] - c[k - 1]) * g * g * (3 - 2 * g); }
    box.style.setProperty('--y', y.toFixed(1) + 'px');
    ['.tf iframe', '.vtb'].forEach(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); if (!r || r.left > 4) return; var a = Math.max(0, r.top), b = Math.min(h, x === '.vtb' ? r.bottom : sol(e, r)); if (b > a) d += 'M0 ' + a.toFixed(1) + 'H200V' + b.toFixed(1) + 'H0z'; });
    A[1].style.clipPath = d ? 'path("' + d + '")' : 'inset(100%)'; A[0].style.clipPath = d ? 'path(evenodd,"M0 0H200V' + h + 'H0z' + d + '")' : 'none';
  }
  setInterval(lire, 700); lire(); pas();
})();
