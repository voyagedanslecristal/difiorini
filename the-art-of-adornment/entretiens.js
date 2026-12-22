/* The Art of Adornment · la une : la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). Rien ne s'affiche sans ?iv= tant qu'elle n'a pas choisi.
   Troisième série, graphique, sans image (« fais des propositions graphiques ») ; portraits, fauteuils, loupe et pièce vide ont été refusés :
   ?iv=1 les guillemets : deux guillemets géants s'ouvrent quand on descend
   ?iv=2 le générique : les lignes défilent comme à la fin d'un film
   ?iv=3 les deux voix : deux grands mots se croisent et se surimpriment
   ?iv=4 le faisceau : une lumière de projecteur balaie le mot
   La carte mène à entretiens/ (page « bientôt »). Aucun nom d'invité tant que rien n'est tourné. Styles : entretiens.css. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]iv=([1-4])/) || [])[1] || '', B = window.TAOA; if (!V || !B || !B.host) return;
  var host = B.host, D = 'entretiens/', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var UI = {
    fr: { m: 'ENTRETIENS', k: 'Interviews filmées', b: 'Bientôt', p: 'Des acteurs et des penseurs du marché du luxe, filmés en conversation.', g: ['«', '»'], v: ['ACTEURS', 'PENSEURS'],
      l: [['Une série d’', 'Entretiens filmés'], ['avec', 'Les acteurs du luxe'], ['et', 'Ceux qui le pensent'], ['à l’écran', 'Bientôt']] },
    en: { m: 'INTERVIEWS', k: 'Filmed interviews', b: 'Coming soon', p: 'People who shape the luxury market, and people who think about it, filmed in conversation.', g: ['“', '”'], v: ['MAKERS', 'THINKERS'],
      l: [['A series of', 'Filmed interviews'], ['with', 'The makers of luxury'], ['and', 'Those who think about it'], ['on screen', 'Coming soon']] },
    it: { m: 'INTERVISTE', k: 'Interviste filmate', b: 'Prossimamente', p: 'Protagonisti e pensatori del mercato del lusso, filmati in conversazione.', g: ['«', '»'], v: ['ATTORI', 'PENSATORI'],
      l: [['Una serie di', 'Interviste filmate'], ['con', 'I protagonisti del lusso'], ['e', 'Chi lo pensa'], ['sullo schermo', 'Prossimamente']] },
    zh: { m: '对谈', k: '影像访谈', b: '即将推出', p: '与奢侈品市场的参与者和思考者对谈，以影像记录。', g: ['「', '」'], v: ['参与者', '思考者'],
      l: [['系列', '影像访谈'], ['对话', '奢侈品市场的参与者'], ['与', '思考者'], ['银幕', '即将推出']] }
  };
  function lettres(t) { return t.split('').map(function (c) { return '<i>' + c + '</i>'; }).join(''); }
  function mot(t, c) { return '<span class="iv-m' + (c ? ' ' + c : '') + '" aria-hidden="true">' + lettres(t) + '</span>'; }
  function carte(l) {
    var u = UI[l] || UI.en, h, i, k = '<span class="iv-k">' + u.k + '</span>', p = '<span class="iv-p">' + u.p + '</span>', b = '<span class="iv-b">' + u.b + '</span>', tx = '<span class="iv-tx">' + k + p + b + '</span>';
    if (V === '1') h = '<span class="iv-q iv-q1" aria-hidden="true">' + u.g[0] + '</span><span class="iv-q iv-q2" aria-hidden="true">' + u.g[1] + '</span><span class="iv-ce">' + mot(u.m) + tx + '</span>';
    else if (V === '2') h = '<span class="iv-ge" aria-hidden="true"><span class="iv-gl">' + u.l.map(function (x) { return '<span class="iv-r"><i>' + x[0] + '</i><b>' + x[1] + '</b></span>'; }).join('') + '</span></span>';
    else if (V === '3') h = '<span class="iv-cr">' + mot(u.v[0], 'iv-v1') + mot(u.v[1], 'iv-v2') + '</span>' + tx;
    else h = '<span class="iv-fa">' + mot(u.m) + '<span class="iv-lu">' + mot(u.m) + '</span></span>' + tx;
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
  /* le mouvement suit le défilement, sans jamais le retenir : --iv va de 0 (la carte arrive) à 1 (elle est au milieu de l'écran) ; --ip va de 0 à 1 sur toute la traversée, .5 au milieu */
  function suit() {
    var e = host.querySelector('.iv > .iv-in'); if (!e) return; var r = e.getBoundingClientRect(), H = innerHeight;
    var z = e.querySelector('.iv-z').getBoundingClientRect().width / 100 || 1; e.style.setProperty('--ivz', z.toFixed(4)); e.style.setProperty('--q', (r.width / z / 100).toFixed(4) + 'px');
    if (r.bottom < -200 || r.top > H + 200) return;
    var p = calme ? .5 : Math.max(0, Math.min(1, (H - r.top) / (H + r.height))), t = Math.min(1, p * 2);
    e.style.setProperty('--iv', (1 - Math.pow(1 - t, 2)).toFixed(4)); e.style.setProperty('--ip', p.toFixed(4));
  }
  addEventListener('scroll', suit, { passive: true }); addEventListener('resize', suit);
  var a = 0; new MutationObserver(function () { if (!a) a = requestAnimationFrame(function () { a = 0; pose(); }); }).observe(host, { childList: true, subtree: true });
  pose();
})();
