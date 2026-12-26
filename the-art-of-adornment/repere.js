/* The Art of Adornment · LE REPÈRE, à gauche (26 décembre 2026) : du verre, comme la définition du jour et la barre du haut. Aucun filet, aucune icône.
   ?rp=1 la vitre fumée : un pan de verre sur toute la hauteur, les cinq rubriques ; celle où l'on est s'éclaire, s'ouvre et nomme son encart.
   ?rp=2 la barre claire : le même pan, dans le verre clair et l'encre de la barre du haut, dont il est le retour.
   ?rp=3 la plaque : une seule petite plaque de verre fumé, le nom de la rubrique et celui de l'encart. */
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
    H.style.setProperty('--mg', Math.round(q('.mj', L[0].el).getBoundingClientRect().left) + 'px');
    var s = lg + L.map(function (p) { return p.n; }).join(); if (s === sig) return; sig = s; der = '';
    if (box) box.remove(); box = document.createElement('nav'); box.className = 'repe-b'; box.setAttribute('aria-label', { fr: 'Repère de lecture', en: 'Where you are', it: 'Dove siete', zh: '当前位置' }[lg] || '');
    box.innerHTML = RP === '3' ? '<div class="pq"><b></b><em></em></div>'
      : '<div class="ra"><i class="lu"></i>' + L.map(function (p) { return '<button type="button"><span><b>' + p.n + '</b><em></em></span></button>'; }).join('') + '</div>';
    document.body.appendChild(box); lu = null;
    [].forEach.call(box.querySelectorAll('button'), function (b, k) { b.onclick = function () { scrollTo({ top: P[k].el.getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }); }; });
  }
  var lu = null, avant = 0;
  function pas(t) {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, T = P.map(function (p) { return p.el.getBoundingClientRect().top; }), v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6;
    var vis = H.classList.contains('nv-une') && T[0] < h * .6 && fin > h * .55; H.classList.toggle('repe-vu', vis); if (!vis) { lu = null; return; }
    var i = 0, j = -1; T.forEach(function (t, k) { if (t < m) i = k; });
    P[i].e.forEach(function (e, k) { if (e.el.getBoundingClientRect().top < h * .5) j = k; });
    box.style.setProperty('--nh', Math.round(B.nav.getBoundingClientRect().bottom) + 'px');
    var s = i + '|' + j, b = box.querySelectorAll('button');
    if (s !== der) { der = s;
      if (RP === '3') { var pq = box.firstChild; pq.classList.remove('va'); void pq.offsetWidth; pq.classList.add('va'); ecrire(q('b', pq), P[i].n); ecrire(q('em', pq), j < 0 ? '' : P[i].e[j].n); }
      else [].forEach.call(b, function (c, k) { c.classList.toggle('on', k === i); c.classList.toggle('en', k === i && j >= 0); if (k === i && j >= 0) ecrire(q('em', c), P[i].e[j].n); }); }
    if (RP === '3') return;
    /* la lumière glisse d'un nom à l'autre */
    var y = b[i].offsetTop, z = b[i].offsetHeight, a = Math.min(1, ((t || 0) - avant) / 130); avant = t || 0;
    if (!lu) lu = [y, z]; else { lu[0] += (y - lu[0]) * a; lu[1] += (z - lu[1]) * a; }
    var e = box.querySelector('.lu'); e.style.transform = 'translateY(' + lu[0].toFixed(1) + 'px)'; e.style.height = lu[1].toFixed(1) + 'px';
  }
  setInterval(lire, 700); lire(); pas();
})();
