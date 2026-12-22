/* The Art of Adornment · la une : la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). Rien ne s'affiche sans ?iv= tant qu'elle n'a pas choisi :
   ?iv=1 le face-à-face : deux portraits détourés entrent de chaque côté et se rejoignent devant le grand mot
   ?iv=2 la fenêtre : le tableau de Filippo Lippi coupe le mot en deux, ENTRE | TIENS, INTER | VIEWS
   ?iv=3 le grand écran : le même tableau filmé de près, d'un regard à l'autre
   La carte mène à entretiens/ (page « bientôt »). Aucun nom d'invité tant que rien n'est tourné. Styles : entretiens.css.
   Images : The Metropolitan Museum of Art, domaine public (32.100.67, 50.135.3, 89.15.19). */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]iv=([1-3])/) || [])[1] || '', B = window.TAOA; if (!V || !B || !B.host) return;
  var host = B.host, D = 'entretiens/', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var UI = {
    fr: { m: 'ENTRETIENS', k: 'Interviews filmées', b: 'Bientôt', p: 'Des acteurs et des penseurs du marché du luxe, filmés en conversation.',
      c1: '<b>Domenico Ghirlandaio</b> Portrait d’homme', c2: '<b>Piero del Pollaiuolo</b> Portrait de femme, vers 1480', c3: '<b>Fra Filippo Lippi</b> Portrait de femme avec un homme à une fenêtre, vers 1440' },
    en: { m: 'INTERVIEWS', k: 'Filmed interviews', b: 'Coming soon', p: 'People who shape the luxury market, and people who think about it, filmed in conversation.',
      c1: '<b>Domenico Ghirlandaio</b> Portrait of a Man', c2: '<b>Piero del Pollaiuolo</b> Portrait of a Woman, ca. 1480', c3: '<b>Fra Filippo Lippi</b> Portrait of a Woman with a Man at a Casement, ca. 1440' },
    it: { m: 'INTERVISTE', k: 'Interviste filmate', b: 'Prossimamente', p: 'Protagonisti e pensatori del mercato del lusso, filmati in conversazione.',
      c1: '<b>Domenico Ghirlandaio</b> Ritratto d’uomo', c2: '<b>Piero del Pollaiuolo</b> Ritratto di donna, 1480 circa', c3: '<b>Fra Filippo Lippi</b> Ritratto di donna con un uomo alla finestra, 1440 circa' },
    zh: { m: '对谈', k: '影像访谈', b: '即将推出', p: '与奢侈品市场的参与者和思考者对谈，以影像记录。',
      c1: '<b>多梅尼科·吉兰达约</b> 《男子肖像》', c2: '<b>皮耶罗·德尔·波拉约洛</b> 《女子肖像》，约1480年', c3: '<b>菲利波·利皮</b> 《窗边的女子与男子》，约1440年' }
  };
  function lettres(t) { return t.split('').map(function (c) { return '<i>' + c + '</i>'; }).join(''); }
  function img(n, w, h, c) { return '<img class="' + c + '" src="' + D + n + '.webp" width="' + w + '" height="' + h + '" alt="" loading="lazy" decoding="async">'; }
  function carte(l) {
    var u = UI[l] || UI.en, n = u.m.length, d = Math.ceil(n / 2), tx = '<span class="iv-tx"><span class="iv-k">' + u.k + '</span><span class="iv-p">' + u.p + '</span><span class="iv-b">' + u.b + '</span></span>', h;
    if (V === '1') h = '<span class="iv-m" aria-hidden="true">' + lettres(u.m) + '</span>' + tx + img('homme', 952, 1200, 'iv-h') + img('femme', 738, 1200, 'iv-f') + '<span class="iv-c iv-c1">' + u.c1 + '</span><span class="iv-c iv-c2">' + u.c2 + '</span>';
    else if (V === '2') h = '<span class="iv-m iv-g" aria-hidden="true">' + lettres(u.m.slice(0, d)) + '</span>' + img('fenetre', 2414, 3751, 'iv-t') + '<span class="iv-m iv-d" aria-hidden="true">' + lettres(u.m.slice(d)) + '</span>' + tx + '<span class="iv-c">' + u.c3 + '</span>';
    else h = '<span class="iv-ec">' + img('fenetre', 2414, 3751, 'iv-t') + '<span class="iv-m" aria-hidden="true">' + lettres(u.m) + '</span></span>' + tx + '<span class="iv-c">' + u.c3 + '</span>';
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
