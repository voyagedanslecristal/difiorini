/* The Art of Adornment · LA PROMENADE D'UNE RUBRIQUE À L'AUTRE, propositions du 25 décembre 2026, rien ne change sans ?gu= ou ?te=.
   (Laura-Rachel : « comprendre qu'on se promène de Héritage vivant à Gemmes, que les encarts enrichissent chacune de ces sections » ;
   « sur le côté, un truc élégant qui montre qu'on passe de Gemmes à Marchés […] ou des teintes différentes qui montrent où on est ».)
   ?gu=1 le sommaire (les cinq noms dans la marge ; celui où l'on est grandit et ouvre ses encarts)
   ?gu=2 le passage (les noms défilent dans la marge avec la page, l'un chasse l'autre)
   ?gu=3 le plan (une ligne sur toute la hauteur, cinq étapes, les encarts à leur place)
   ?te=1 la teinte dans les grands titres   ?te=2 la tranche (le bord de la page est peint, d'une couleur par rubrique, et défile avec elle)
   Avec un guide, chaque encart porte aussi le nom de la rubrique qu'il prolonge (?eq=0 l'enlève).
   Au téléphone, pas de marge : le guide est une ligne fine sous la barre, en cinq étapes, avec le nom de l'encart que l'on lit. */
(function () {
  'use strict';
  var B = window.TAOA, S = location.search, GU = (S.match(/[?&]gu=([1-3])/) || [])[1] || '', TE = (S.match(/[?&]te=([12])/) || [])[1] || '';
  if (!B || !B.host || !(GU || TE)) return;
  var H = document.documentElement, host = B.host, petit = matchMedia('(max-width:900px)');
  if (GU) H.classList.add('gu', 'gu' + GU); if (TE) H.classList.add('te', 'te' + TE);
  /* la barre du haut et le guide changent de rubrique au même moment */
  window.TAOA_SEUIL = function () { return innerHeight * .45; };
  /* les encarts, dans leur rubrique */
  var EN = [
    ['heritage', '.tf', { fr: 'Le Fil des âges', en: 'The Thread of Ages', it: 'Il filo delle età', zh: '时光之线' }],
    ['diamonds', '.up-pi', { fr: 'Lexique des pierres', en: 'Lexicon of Stones', it: 'Lessico delle pietre', zh: '宝石词典' }],
    ['markets', '.tg-at', { fr: 'Atlas de la parure', en: 'Atlas of Adornment', it: 'Atlante dell’ornamento', zh: '饰物地图集' }],
    ['maisons', '.iv', { fr: 'Agora', en: 'Agora', it: 'Agora', zh: 'Agora' }],
    ['clients', '.phr', { fr: 'À quoi sert un bijou ?', en: 'What Is a Jewel For?', it: 'A che serve un gioiello?', zh: '珠宝何用？' }],
    ['clients', '.vtb', { fr: 'Voyage dans un tableau', en: 'Into a Painting', it: 'Viaggio in un quadro', zh: '走进一幅画' }],
    ['clients', '.vit', { fr: 'Cabinet de curiosités', en: 'Cabinet of Curiosities', it: 'Gabinetto delle curiosità', zh: '珍奇柜' }]
  ];
  var PR = { fr: 'Pour prolonger', en: 'More on', it: 'Per approfondire', zh: '延伸阅读' }, R = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  function q(s, r) { return (r || document).querySelector(s); }
  function el(c, h, t) { var e = document.createElement(t || 'div'); e.className = c; if (h) e.innerHTML = h; return e; }
  function cl(t) { return Math.max(0, Math.min(1, t)); }
  function ease(t) { t = cl(t); return t * t * (3 - 2 * t); }
  function nom(r) { var a = q('.hd-2 a[data-sec="' + r + '"]'); return a ? a.textContent : ''; }
  var P = [], sig = '', box, cs = [], tel;

  function bloc(k) {
    var d = el('gu-c ' + k), h = '';
    P.forEach(function (p, i) {
      h += '<li data-i="' + i + '" style="--c:var(--te-' + p.r + ')">' + (GU === '3' ? '<b class="gu-tr"><s></s></b>' : '') +
        '<button type="button" class="gu-n">' + p.n + '</button><span class="gu-e">' + p.e.map(function (e, j) { return '<button type="button" data-j="' + j + '">' + e.n + '</button>'; }).join('') + '</span></li>'; });
    d.innerHTML = '<ol>' + h + '</ol>'; return d;
  }
  /* relu quand la une se recompose ou change de langue */
  function lire() {
    var ct = q('.pv-ct', host); if (!ct) return; var lg = B.lang(), L = [];
    R.forEach(function (r) { var e = q('.pv-ct > .pv-rs[data-rb="' + r + '"]', host); if (e) L.push({ r: r, el: e, n: nom(r), e: EN.filter(function (x) { return x[0] === r; }).map(function (x) { return { el: q('.pv-ct ' + x[1], host), n: x[2][lg] || x[2].en }; }).filter(function (x) { return x.el; }) }); });
    if (L.length < 5 || L.some(function (p) { return !q('.mj', p.el); })) return;
    P = L; L.forEach(function (p) {
      p.el.dataset.gur = p.r;
      p.e.forEach(function (e) {
        var b = e.el; while (b.parentElement && b.parentElement !== ct) b = b.parentElement; b.dataset.gur = p.r;
        /* le nom de la rubrique, écrit sur son propre papier, juste au-dessus du bord de l'encart ; le tableau et le cabinet, d'un bord à l'autre, le portent sur eux */
        if (GU && !/[?&]eq=0/.test(S)) { var fe = q(':scope > .gp-fe', b), dans = e.el.matches('.vtb,.vit'), k = dans ? e.el : b, t = q(':scope > .gu-l', k), x = PR[lg] + ' <b>' + p.n + '</b>';
          if (!t) { t = el('gu-l' + (dans ? ' dans' : '')); k.appendChild(t); if (getComputedStyle(k).position === 'static') k.style.position = 'relative'; }
          if (t.innerHTML !== x) t.innerHTML = x;
          var mj = q('.mj', p.el), z = k.offsetWidth ? k.getBoundingClientRect().width / k.offsetWidth : 1;
          t.style.setProperty('--gx', e.el.matches('.vtb') ? '1.9vw' : ((mj.getBoundingClientRect().left - k.getBoundingClientRect().left) / z).toFixed(1) + 'px');
          if (!dans) t.style.top = Math.round((b.matches('.tf') ? 0 : fe ? fe.offsetTop : 0) - (petit.matches ? 22 : 40)) + 'px'; }
      });
    });
    H.style.setProperty('--gw', Math.round(q('.mj', L[0].el).getBoundingClientRect().left - 12) + 'px');
    var s = lg + L.map(function (p) { return p.n + p.e.length; }).join(); if (!GU || s === sig) return; sig = s;
    if (box) box.remove(); if (tel) tel.remove();
    box = el('gu-b'); cs = [bloc('gu-enc')]; cs.forEach(function (c) { box.appendChild(c); }); document.body.appendChild(box);
    tel = el('gu-t', '<ol>' + P.map(function (p) { return '<li style="--c:var(--te-' + p.r + ')"><s></s></li>'; }).join('') + '</ol><p></p>'); document.body.appendChild(tel);
    box.addEventListener('click', function (ev) { var b = ev.target.closest('button'); if (!b) return; var p = P[+b.closest('li').dataset.i], c = b.dataset.j ? p.e[+b.dataset.j].el : p.el; scrollTo({ top: c.getBoundingClientRect().top + scrollY - (b.dataset.j ? 40 : 20), behavior: 'smooth' }); });
    dernier = '';
  }
  var dernier = '', TR;
  function tranche() {
    if (TE !== '2' || !P.length) return; var v = q('.pv-ct .vit', host), fin = v ? v.getBoundingClientRect().bottom : 0;
    if (!TR) { TR = el('gu-r', P.map(function (p) { return '<i style="background:var(--te-' + p.r + ')"></i>'; }).join('')); document.body.appendChild(TR); }
    P.forEach(function (p, i) { var fe = q(':scope > .gp-fe', p.el), y = (fe || p.el).getBoundingClientRect().top, n = P[i + 1], b = n ? (q(':scope > .gp-fe', n.el) || n.el).getBoundingClientRect().top : fin, c = TR.children[i], k = Math.round(y + scrollY) + '|' + Math.round(b - y);
      if (c.dataset.k !== k) { c.dataset.k = k; k = k.split('|'); c.style.top = k[0] + 'px'; c.style.height = Math.max(0, k[1]) + 'px'; } });
  }
  function pas() {
    if (!window.GU_STOP) requestAnimationFrame(pas);
    tranche();
    if (!GU || !box || !P.length) return;
    var h = innerHeight, une = H.classList.contains('nv-une'), T = P.map(function (p) { return p.el.getBoundingClientRect().top; }), op = q('.op0', host), ft = q('.pv-ct .vit', host),
      fin = ft ? ft.getBoundingClientRect().bottom : 1e6, deb = op ? op.getBoundingClientRect().top : T[0];
    tel.style.top = Math.round(B.nav.getBoundingClientRect().bottom) + 'px';
    var vis = une && deb < h * .35 && fin > h * .55; H.classList.toggle('gu-vu', vis); if (!vis) return;
    var i = -1, pos = -1; T.forEach(function (t, k) { if (t < h * .45) i = k; pos += ease((h * .85 - t) / (h * .55)); });
    var bas = i < 0 ? 0 : (i < 4 ? T[i + 1] : fin), f = i < 0 ? 0 : cl((h * .45 - T[i]) / Math.max(1, bas - T[i])), j = -1;
    if (i >= 0) P[i].e.forEach(function (e, k) { if (e.el.getBoundingClientRect().top < h * .5) j = k; });
    var s = i + '|' + j; if (s !== dernier) { dernier = s; H.dataset.gui = i;
      cs.forEach(function (c) { [].forEach.call(c.firstChild.children, function (l, k) { l.classList.toggle('on', k === i); l.classList.toggle('su', k < i); [].forEach.call(l.querySelectorAll('.gu-e button'), function (b, m) { b.classList.toggle('on', k === i && m === j); }); }); });
      [].forEach.call(tel.firstChild.children, function (l, k) { l.classList.toggle('on', k === i); l.classList.toggle('su', k < i); }); tel.lastChild.textContent = i >= 0 && j >= 0 ? P[i].e[j].n : ''; tel.classList.toggle('en', j >= 0); }
    cs.concat(tel).forEach(function (c) { c.style.setProperty('--f', f.toFixed(4)); });
    if (GU === '2') cs.forEach(function (c) { [].forEach.call(c.firstChild.children, function (l, k) { var d = k - Math.max(0, pos), a = Math.abs(d); l.style.transform = 'translateY(' + (d * 92 + (d > 0 ? Math.min(1, d) * 34 : 0)).toFixed(1) + 'px)'; l.style.opacity = (a > 1.6 ? 0 : a > 1 ? .5 * (1.6 - a) / .6 : 1 - .5 * a).toFixed(3); l.style.setProperty('--p', ease(1 - a * 1.5).toFixed(3)); }); });
    /* la frise et la grande peinture vont d'un bord à l'autre de l'écran : elles passent devant le guide, qui reparaît après elles */
    if (!petit.matches) { var d = 'M0 0H' + innerWidth + 'V' + h + 'H0z'; ['.tf iframe', '.vtb'].forEach(function (x) { var v = q(x, host), r = v && v.getBoundingClientRect(); if (!r || r.left > 4) return;
      var a = Math.max(0, Math.min(h, r.top)), b = Math.max(a, Math.min(h, r.bottom)); if (b > a) d += 'M0 ' + a.toFixed(1) + 'H' + innerWidth + 'V' + b.toFixed(1) + 'H0z'; });
      cs[0].style.clipPath = 'path(evenodd,"' + d + '")'; }
  }
  setInterval(lire, 700); lire(); pas();
})();
