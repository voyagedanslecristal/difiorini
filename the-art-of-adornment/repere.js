/* The Art of Adornment · LE REPÈRE, à gauche (27 décembre 2026) : des lettres et du papier. Aucune barre, aucun filet, aucune icône.
   ?rp=1 la colonne : le nom de la rubrique descend en capitales espacées sur toute la hauteur ; la rubrique suivante le recouvre là où elle commence.
   ?rp=3 la vitre : les cinq noms, en sable, et une vitre qui glisse sur celui où l'on est.
   ?rp=4 le chapitre : un grand chiffre, le nom de la rubrique, celui de l'encart. */
(function () {
  'use strict';
  var B = window.TAOA, RP = (location.search.match(/[?&]rp=([1-4])/) || [])[1]; if (!B || !B.host || !RP) return;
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
    /* l'axe du repère : au milieu de la marge libre, ou, si les feuilles touchent presque le bord, entre leur bord et le texte */
    var mg = mj.getBoundingClientRect().left, fe = q('.up-pi .gp-fe, .tg-at .gp-fe', host), fl = fe ? fe.getBoundingClientRect().left : 0;
    H.style.setProperty('--cx', Math.round(fl > 40 ? fl / 2 : fl + (mg - fl) * .38) + 'px');
    var s = lg + L.map(function (p) { return p.n; }).join(); if (s === sig) return; sig = s; der = '';
    if (box) box.remove(); box = document.createElement('nav'); box.className = 'repe-b'; box.setAttribute('aria-label', { fr: 'Repère de lecture', en: 'Where you are', it: 'Dove siete', zh: '当前位置' }[lg] || '');
    var noms = L.map(function (p) { return '<button type="button"><span><b>' + p.n + '</b><em></em></span></button>'; }).join('');
    box.innerHTML = RP === '1' ? '<div class="co">' + L.map(function (p) { return '<button type="button" aria-label="' + p.n + '">' + [].map.call(p.n.toUpperCase(), function (c) { return '<b>' + (c === ' ' ? '&nbsp;' : c) + '</b>'; }).join('') + '</button>'; }).join('') + '</div>'
      : RP === '2' ? '<div class="wh">' + noms + '</div>'
      : RP === '3' ? '<div class="vi"><div class="nm">' + noms + '</div><i class="ve"></i><div class="nm lo" aria-hidden="true">' + noms.replace(/<button/g, '<button tabindex="-1"') + '</div></div>'
      : '<div class="nu"><strong></strong><b></b><em></em></div>';
    document.body.appendChild(box); lu = null;
    [].forEach.call(box.querySelectorAll('button'), function (b, k) { b.onclick = function () { scrollTo({ top: P[k % 5].el.getBoundingClientRect().top + scrollY - 20, behavior: 'smooth' }); }; });
  }
  var lu = null, avant = 0;
  function bord(e) { return (q(':scope > .gp-fe', e) || e).getBoundingClientRect().top; }
  function pas(t) {
    requestAnimationFrame(pas); if (!box || !P.length || !large.matches) return;
    var h = innerHeight, m = h * .45, T = P.map(function (p) { return p.el.getBoundingClientRect().top; }), v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 1e6;
    var vis = H.classList.contains('nv-une') && T[0] < h * .6 && fin > h * .55; H.classList.toggle('repe-vu', vis); if (!vis) { lu = null; return; }
    var i = 0, j = -1, d = '', nh = Math.round(B.nav.getBoundingClientRect().bottom), b = box.querySelectorAll('button'), a = Math.min(1, ((t || 0) - avant) / 150); avant = t || 0;
    T.forEach(function (t, k) { if (t < m) i = k; });
    P[i].e.forEach(function (e, k) { if (e.el.getBoundingClientRect().top < h * .5) j = k; });
    box.style.setProperty('--nh', nh + 'px');
    var s = i + '|' + j;
    if (s !== der) { der = s;
      if (RP === '4') { var n = box.firstChild, c = n.dataset.i !== '' + i; n.dataset.i = i; if (c) { n.classList.remove('va'); void n.offsetWidth; n.classList.add('va'); } ecrire(q('strong', n), i + 1); ecrire(q('b', n), P[i].n); ecrire(q('em', n), j < 0 ? '' : P[i].e[j].n); }
      else [].forEach.call(b, function (c, k) { var x = k % 5, e = q('em', c); c.classList.toggle('on', x === i); c.classList.toggle('en', x === i && j >= 0); if (e && x === i && j >= 0) ecrire(e, P[i].e[j].n); }); }
    if (RP === '1') [].forEach.call(b, function (c, k) { var y = k ? bord(P[k].el) - nh : 0, z = k < 4 ? bord(P[k + 1].el) - nh : h - nh; y = Math.max(0, Math.min(h - nh, y)); z = Math.max(y, Math.min(h - nh, z));
      c.style.visibility = z > y ? '' : 'hidden'; c.style.clipPath = 'inset(' + y.toFixed(1) + 'px 0 ' + (h - nh - z).toFixed(1) + 'px 0)'; });
    if (RP === '2') { var x = 0; for (var k = 1; k < 5; k++) { var g = cl((h * .85 - T[k]) / (h * .6)); x += g * g * (3 - 2 * g); }
      [].forEach.call(b, function (c, k) { var u = k - x, w = Math.abs(u); c.style.transform = 'rotate(' + (u * 17).toFixed(2) + 'deg)'; c.style.opacity = Math.max(0, w < 1 ? 1 - .45 * w : .55 * (1 - (w - 1) / 1.6)).toFixed(3); c.style.visibility = w > 2.5 ? 'hidden' : ''; }); }
    if (RP === '3') { var sp = b[i].firstChild, Y = b[i].offsetTop + sp.offsetTop - 22, Z = sp.offsetHeight + 44; if (!lu) lu = [Y, Z]; else { lu[0] += (Y - lu[0]) * a; lu[1] += (Z - lu[1]) * a; }
      var ve = q('.ve', box), o = box.firstChild.offsetHeight; ve.style.transform = 'translateY(' + lu[0].toFixed(1) + 'px)'; ve.style.height = lu[1].toFixed(1) + 'px';
      q('.lo', box).style.clipPath = 'inset(' + lu[0].toFixed(1) + 'px 0 ' + (o - lu[0] - lu[1]).toFixed(1) + 'px 0)'; q('.nm', box).style.clipPath = 'path(evenodd,"M0 0H200V' + o + 'H0zM0 ' + lu[0].toFixed(1) + 'H200V' + (lu[0] + lu[1]).toFixed(1) + 'H0z")'; }
    /* la frise et la grande peinture, à fond perdu, passent devant le repère : jamais de lettres sur une image */
    ['.tf iframe', '.vtb'].forEach(function (x) { var e = q(x, host), r = e && e.getBoundingClientRect(); if (!r || r.left > 4) return; var a = Math.max(0, r.top), b = Math.min(h, r.bottom); if (b > a) d += 'M0 ' + a.toFixed(1) + 'H400V' + b.toFixed(1) + 'H0z'; });
    box.style.clipPath = d ? 'path(evenodd,"M0 0H400V' + h + 'H0z' + d + '")' : 'none';
  }
  setInterval(lire, 700); lire(); pas();
})();
