/* The Art of Adornment · LES FEUILLES VOLANTES (voir volantes.css) : dans la barre de gauche (fil.js), les deux visites indépendantes prennent la place des rubriques dès qu'on y arrive. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]vl=([0-3])/) || [])[1] || '0', H = document.documentElement, B = window.TAOA; if (!B || !B.host || V === '0') return;
  if (V !== '2') H.classList.add('vl-f'); if (V === '1') return; H.classList.add('vl-b');
  var N = [['.vtb', { fr: 'Voyage dans un tableau', en: 'Into a Painting', it: 'Viaggio in un quadro', zh: '走进一幅画' }], ['.vit', { fr: 'Cabinet de curiosités', en: 'Cabinet of Curiosities', it: 'Gabinetto delle curiosità', zh: '珍奇柜' }]], ax, P = [], trait, cle = '', ici = -1;
  function el(s) { return B.host.querySelector('.pv-ct ' + s); }
  function pose() {
    var a = document.querySelector('.fv-a'), c = B.lang() + innerWidth + 'x' + innerHeight; if (!a || !a.offsetHeight || (a === ax && c === cle)) return; ax = a; cle = c; ici = -1;
    a.querySelectorAll('.vl-n,.vl-r').forEach(function (x) { x.remove(); }); trait = a.appendChild(document.createElement('div')); trait.className = 'vl-r'; var y = 0;
    P = N.map(function (n) { var p = a.appendChild(document.createElement('p')); p.className = 'vl-n'; p.appendChild(document.createElement('span')).textContent = n[1][B.lang()] || n[1].en; p.style.top = y + 'px'; var h = p.offsetHeight, o = { p: p, y: y, h: h }; y += h + 44; p.addEventListener('click', function () { scrollBy({ top: el(n[0]).getBoundingClientRect().top - 60, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }); return o; });
  }
  function pas() {
    requestAnimationFrame(pas); if (!P.length) return; var i = -1, m = innerHeight * .45; N.forEach(function (n, k) { var e = el(n[0]); if (e && e.getBoundingClientRect().top <= m) i = k; }); if (i === ici) return; ici = i;
    H.classList.toggle('vl-ici', i >= 0); P.forEach(function (o, k) { o.p.classList.toggle('on', k === i); }); if (i >= 0) trait.style.transform = 'translate(0,' + P[i].y + 'px) scaleY(' + P[i].h + ')';
  }
  setInterval(pose, 700); pose(); pas();
})();
