/* The Art of Adornment · la une : la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). Rien ne s'affiche sans ?iv= tant qu'elle n'a pas choisi :
   ?iv=1 les deux fauteuils : une paire de fauteuils vides se fait face devant le grand mot ; ils se rapprochent quand on descend
   ?iv=2 la loupe : une loupe d'or et d'émail glisse sur le mot et l'agrandit, au rythme du défilement
   ?iv=3 le plateau vide : une pièce au clair de lune, la caméra avance lentement
   Les portraits proposés d'abord ont été refusés le 22 décembre (« pas de portraits »).
   La carte mène à entretiens/ (page « bientôt »). Aucun nom d'invité tant que rien n'est tourné. Styles : entretiens.css.
   Images : The Metropolitan Museum of Art, domaine public (2019.283.15 et .14, 2019.283.104, 2012.203). */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]iv=([1-3])/) || [])[1] || '', B = window.TAOA; if (!V || !B || !B.host) return;
  var host = B.host, D = 'entretiens/', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var UI = {
    fr: { m: 'ENTRETIENS', k: 'Interviews filmées', b: 'Bientôt', p: 'Des acteurs et des penseurs du marché du luxe, filmés en conversation.',
      c1: '<b>Jean-Baptiste I Tilliard</b> Paire de fauteuils à la reine, XVIIIe siècle', c2: '<b>Loupe à deux verres</b> Or, émail et verre, vers 1780', c3: '<b>Vilhelm Hammershøi</b> Clair de lune, Strandgade 30, 1900-1906' },
    en: { m: 'INTERVIEWS', k: 'Filmed interviews', b: 'Coming soon', p: 'People who shape the luxury market, and people who think about it, filmed in conversation.',
      c1: '<b>Jean-Baptiste I Tilliard</b> Pair of armchairs, 18th century', c2: '<b>Reading glass with two lenses</b> Gold, enamel and glass, ca. 1780', c3: '<b>Vilhelm Hammershøi</b> Moonlight, Strandgade 30, 1900–1906' },
    it: { m: 'INTERVISTE', k: 'Interviste filmate', b: 'Prossimamente', p: 'Protagonisti e pensatori del mercato del lusso, filmati in conversazione.',
      c1: '<b>Jean-Baptiste I Tilliard</b> Coppia di poltrone, XVIII secolo', c2: '<b>Lente d’ingrandimento a due vetri</b> Oro, smalto e vetro, 1780 circa', c3: '<b>Vilhelm Hammershøi</b> Chiaro di luna, Strandgade 30, 1900-1906' },
    zh: { m: '对谈', k: '影像访谈', b: '即将推出', p: '与奢侈品市场的参与者和思考者对谈，以影像记录。',
      c1: '<b>让-巴蒂斯特·蒂利亚尔一世</b> 一对扶手椅，18世纪', c2: '<b>双镜片放大镜</b> 金、珐琅、玻璃，约1780年', c3: '<b>威尔汉姆·哈默修伊</b> 《月光，斯特兰德街30号》，1900–1906年' }
  };
  function lettres(t) { return t.split('').map(function (c) { return '<i>' + c + '</i>'; }).join(''); }
  function img(n, w, h, c) { return '<img class="' + c + '" src="' + D + n + '.webp" width="' + w + '" height="' + h + '" alt="" loading="lazy" decoding="async">'; }
  function carte(l) {
    var u = UI[l] || UI.en, mot = '<span class="iv-m" aria-hidden="true">' + lettres(u.m) + '</span>', h,
      tx = '<span class="iv-tx"><span class="iv-k">' + u.k + '</span><span class="iv-p">' + u.p + '</span><span class="iv-b">' + u.b + '</span></span>', c = '<span class="iv-c">' + u['c' + V] + '</span>';
    if (V === '1') h = mot + tx + '<span class="iv-s iv-sg"></span><span class="iv-s iv-sd"></span>' + img('fauteuil-g', 927, 1200, 'iv-g') + img('fauteuil-d', 957, 1200, 'iv-d') + c;
    else if (V === '2') h = mot + tx + '<span class="iv-lo"><span class="iv-v" aria-hidden="true"><span class="iv-vi">' + mot + '</span></span>' + img('loupe', 826, 1452, 'iv-l') + '</span>' + c;
    else h = '<span class="iv-ec">' + img('clair-de-lune', 2400, 1910, 'iv-t') + mot + '</span>' + tx + c;
    return '<a class="iv-in" href="' + D + '" aria-label="' + u.k + '. ' + u.p + ' ' + u.b + '"><i class="iv-z"></i>' + h + '</a>';
  }
  function pose() {
    var hr = host.querySelector('.pv-ct > .pv-rs[data-rb="clients"]'); if (!hr) return;
    var l = B.lang(), e = host.querySelector('.pv-ct > .iv');
    if (e && e.dataset.l === l) return;
    if (!e) { e = document.createElement('div'); e.className = 'iv iv' + V; hr.parentNode.insertBefore(e, hr); }
    var f = e.querySelector('.iv-in'), t = document.createElement('div'); t.innerHTML = carte(l); e.dataset.l = l;
    if (f) e.replaceChild(t.firstChild, f); else e.appendChild(t.firstChild);
    suit();
  }
  /* l'approche suit le défilement, sans jamais le retenir : --iv va de 0 (la carte arrive) à 1 (elle est au milieu de l'écran) */
  function suit() {
    var e = host.querySelector('.iv > .iv-in'); if (!e) return; var r = e.getBoundingClientRect(), H = innerHeight; var z = e.querySelector('.iv-z').getBoundingClientRect().width / 100 || 1; e.style.setProperty('--ivz', z.toFixed(4)); e.style.setProperty('--q', (r.width / z / 100).toFixed(4) + 'px');
    if (r.bottom < -200 || r.top > H + 200) return;
    var t = calme ? 1 : Math.max(0, Math.min(1, (H - r.top) / (H * 0.5 + r.height * 0.5))); e.style.setProperty('--iv', (1 - Math.pow(1 - t, 2)).toFixed(4));
  }
  addEventListener('scroll', suit, { passive: true }); addEventListener('resize', suit);
  var a = 0; new MutationObserver(function () { if (!a) a = requestAnimationFrame(function () { a = 0; pose(); }); }).observe(host, { childList: true, subtree: true });
  pose();
})();
