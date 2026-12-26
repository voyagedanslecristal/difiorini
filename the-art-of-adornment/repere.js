/* The Art of Adornment · LE REPÈRE, dans la marge de gauche (26 décembre 2026).
   Laura-Rachel : « un truc pro ». Les seuls codes de la revue : filet, encre, le rouge du menu, Caslon et Garamond italique. Rien d'autre ne change.
   ?rp=1 le titre courant : la rubrique, l'encart, un filet rouge qui avance avec la lecture, puis la rubrique suivante.
   ?rp=2 la règle : une échelle graduée comme celle du lexique, cinq divisions, un index rouge qui descend avec la page. */
(function () {
  'use strict';
  var B = window.TAOA, RP = (location.search.match(/[?&]rp=([12])/) || [])[1]; if (!B || !B.host || !RP) return;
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
    H.style.setProperty('--mg', Math.round(q('.mj', L[0].el).getBoundingClientRect().left) + 'px');
    var s = lg + L.map(function (p) { return p.n; }).join(); if (s === sig) return; sig = s; der = '';
    if (box) box.remove(); box = document.createElement('nav'); box.className = 'repe-b'; box.setAttribute('aria-label', { fr: 'Repère de lecture', en: 'Where you are', it: 'Dove siete', zh: '当前位置' }[lg] || '');
    var k, x, g = ''; for (k = 0; k <= 50; k++) g += '<i' + (k % 10 ? '' : ' class="g"') + '></i>';
    x = RP === '1' ? '<div class="tc"><b></b><em></em><i class="f"><s></s></i><button type="button"></button></div>'
      : '<div class="rgl"><div class="gr">' + g + '</div>' + L.map(function (p, k) { return '<button type="button" style="--k:' + k + '">' + p.n + '</button>'; }).join('') + '<div class="ix"><s></s><b></b><em></em></div></div>';
    box.innerHTML = '<div>' + x + '</div>'; document.body.appendChild(box);
    [].forEach.call(box.querySelectorAll('button'), function (b, n) { b.onclick = function () { var k = RP === '1' ? Math.min(4, ici + 1) : n % 5; scrollTo({ top: P[k].el.getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }); }; });
  }
  var ici = 0;
  function pas() {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, T = P.map(function (p) { return p.el.getBoundingClientRect().top; }), v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6;
    var vis = H.classList.contains('nv-une') && T[0] < h * .6 && fin > h * .55; H.classList.toggle('repe-vu', vis); if (!vis) return;
    var i = 0, j = -1, d = ''; T.forEach(function (t, k) { if (t < m) i = k; }); ici = i;
    P[i].e.forEach(function (e, k) { if (e.el.getBoundingClientRect().top < h * .5) j = k; });
    var f = cl((m - T[i]) / Math.max(1, (i < 4 ? T[i + 1] : fin) - T[i])), A = box.children, s = i + '|' + j;
    box.style.setProperty('--f', f.toFixed(4)); box.style.setProperty('--x', ((i + f) / 5).toFixed(4));
    if (s !== der) { der = s; [].forEach.call(A, function (a) { ecrire(q('b', a), P[i].n); ecrire(q('em', a), j < 0 ? '' : P[i].e[j].n);
      if (RP === '1') { var u = q('button', a); ecrire(u, i < 4 ? P[i + 1].n : ''); u.style.visibility = i < 4 ? '' : 'hidden'; } }); }
    /* la frise et la grande peinture, à fond perdu, passent devant le repère : jamais de texte sur une image */
    ['.tf iframe', '.vtb'].forEach(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); if (!r || r.left > 4) return; var a = Math.max(0, r.top), b = Math.min(h, r.bottom); if (b > a) d += 'M0 ' + a.toFixed(1) + 'H300V' + b.toFixed(1) + 'H0z'; });
    A[0].style.clipPath = d ? 'path(evenodd,"M0 0H300V' + h + 'H0z' + d + '")' : 'none';
  }
  setInterval(lire, 700); lire(); pas();
})();
