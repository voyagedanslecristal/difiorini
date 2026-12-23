/* The Art of Adornment · la une : la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). Rien ne s'affiche sans ?iv= tant qu'elle n'a pas choisi.
   Sixième série (23 décembre). Refusés avant : les portraits, les fauteuils, la loupe, la pièce vide, quatre cartes de lettres seules, les pierres et le bracelet,
   puis les silhouettes dessinées et les tableaux sous un voile sombre (« affreux »). Sa demande : « plus professionnel, plus immersif, qui met en avant que ce sont
   des acteurs et des penseurs qui s'expriment ».
   L'idée : un plan de cinéma, filmé de très près. La voix rendue visible, une matière par voix, et le titre debout à l'horizon, chaque mot s'éclairant quand sa voix parle.
   ?iv=a le sable d'or : deux plaques de laque noire ; le sable y dessine la figure de chaque voix (figures de Chladni, 1787)
   ?iv=b le sable d'encre : le même plan en plein jour, laque ivoire et sable noir
   ?iv=c les ondes : un bassin clair ; chaque voix y fait naître des ondes, qui se croisent sous l'esperluette
   Tout est dessiné en direct par entretiens/voix.js (WebGL2), sans image ni vidéo. La carte mène à entretiens/ (page « bientôt »). Aucun nom d'invité tant que rien n'est tourné.
   Styles : entretiens.css. Pour filmer : window.IV_T (secondes) fixe l'horloge, window.IV_MX et IV_MY la souris, window.IV_IMAGE() redessine. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]iv=([abc])/) || [])[1] || '', B = window.TAOA; if (!V || !B || !B.host) return;
  var host = B.host, D = 'entretiens/', VER = '2860', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var MODE = { a: { matiere: 's', jour: 0 }, b: { matiere: 's', jour: 1 }, c: { matiere: 'e', jour: 1 } }[V];
  var UI = {
    fr: { k: 'Entretiens filmés', t: ['Acteurs', 'penseurs'], p: 'Ceux qui font le marché du luxe et ceux qui le pensent prennent la parole, devant la caméra.', b: 'Bientôt' },
    en: { k: 'Filmed interviews', t: ['Makers', 'thinkers'], p: 'Those who make the luxury market and those who think about it speak, on camera.', b: 'Coming soon' },
    it: { k: 'Interviste filmate', t: ['Protagonisti', 'pensatori'], p: 'Chi fa il mercato del lusso e chi lo pensa prende la parola, davanti alla telecamera.', b: 'Prossimamente' },
    zh: { k: '影像访谈', t: ['从业者', '思想者'], p: '缔造奢侈品市场的人与思考它的人，在镜头前开口。', b: '即将推出' }
  };
  function carte(l) {
    var u = UI[l] || UI.en;
    return '<a class="iv-in" href="' + D + '" aria-label="' + u.k + ' : ' + u.t[0] + ' &amp; ' + u.t[1] + '. ' + u.p + ' ' + u.b + '"><i class="iv-z"></i>' +
      '<span class="iv-fd" aria-hidden="true"><canvas></canvas><span class="iv-h"><i>' + u.k + '</i><b>' + u.t[0] + '</b> <em>&amp;</em> <b>' + u.t[1] + '</b></span></span>' +
      '<span class="iv-tx"><span class="iv-p">' + u.p + '</span><span class="iv-b">' + u.b + '</span></span></a>';
  }
  function pose() {
    var hr = host.querySelector('.pv-ct > .pv-rs[data-rb="clients"]'); if (!hr) return;
    var l = B.lang(), e = host.querySelector('.pv-ct > .iv');
    if (e && e.dataset.l === l) return;
    if (!e) { e = document.createElement('div'); e.className = 'iv iv' + V + (MODE.jour ? ' iv-jour' : ' iv-nuit'); hr.parentNode.insertBefore(e, hr); if (window.IntersectionObserver) new IntersectionObserver(function (x) { vu = x[0].isIntersecting; boucle(); }, { rootMargin: '160px' }).observe(e); else vu = true; }
    var f = e.querySelector('.iv-in'), t = document.createElement('div'); t.innerHTML = carte(l); e.dataset.l = l;
    if (f) e.replaceChild(t.firstChild, f); else e.appendChild(t.firstChild);
    F = null; suit(); boucle();
  }
  /* le mouvement suit le défilement, sans jamais le retenir : IVA va de 0 (la carte arrive) à 1 (elle est bien entrée dans l'écran).
     Le plan (.iv-fd) va d'un bord à l'autre de la feuille posée par parties.js : --fx, --fy, --fw, en pixels de la colonne (la une est agrandie par « zoom ») */
  var IVA = 1, Z = 1, MX = 0, MY = 0, MXc = 0, MYc = 0, PT = null, PF = 0;
  function suit() {
    var e = host.querySelector('.iv > .iv-in'); if (!e) return; var r = e.getBoundingClientRect(), H = innerHeight;
    var z = e.querySelector('.iv-z').getBoundingClientRect().width / 100 || 1; Z = z; e.style.setProperty('--q', (r.width / z / 100).toFixed(4) + 'px');
    var f = e.parentNode.querySelector(':scope > .gp-fe'), a = f && f.getBoundingClientRect(); if (!a || !a.width) a = { left: r.left - 48, top: r.top - 36, width: r.width + 96, height: r.height + 72 };
    e.style.setProperty('--fx', ((a.left - r.left) / z).toFixed(1) + 'px'); e.style.setProperty('--fy', ((a.top - r.top) / z).toFixed(1) + 'px'); e.style.setProperty('--fw', (a.width / z).toFixed(1) + 'px');
    if (r.bottom < -200 || r.top > H + 200) return;
    var p = calme ? 1 : Math.max(0, Math.min(1, (H - r.top) / (H * .62)));
    IVA = 1 - Math.pow(1 - p, 2);
    if (calme || window.IV_T != null) image();
  }
  /* ——— le plan, dessiné en direct ——— */
  var vu = false, raf = 0, charge = 0, F = null, QUAL = 1, der = 0, lent = 0, nb = 0;
  function temps() { return window.IV_T != null ? window.IV_T : performance.now() / 1000; }
  function image() {
    raf = 0; var e = host.querySelector('.iv > .iv-in'), cv = e && e.querySelector('.iv-fd canvas'); if (!cv) return;
    if (!window.TAOAVoix) { if (!charge) { charge = 1; var sc = document.createElement('script'); sc.src = D + 'voix.js?v=' + VER; sc.onload = function () { image(); }; document.head.appendChild(sc); } return; }
    var film = window.IV_T != null, tel = innerWidth <= 760, w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    /* la toile suit l'écran jusqu'à deux pixels par point ; si l'image tarde sur cette machine, elle rapetisse d'elle-même (QUAL), jusqu'à la moitié */
    var k = Math.min(2200 / w, Z * Math.min(2, window.devicePixelRatio || 1)) * QUAL, pw = Math.round(w * k), ph = Math.round(h * k);
    if (Math.abs(cv.width - pw) > 2 || Math.abs(cv.height - ph) > 2) { cv.width = pw; cv.height = ph; }
    if (!F) {
      if (F === 0) return;
      F = window.TAOAVoix.film(cv, { matiere: MODE.matiere, jour: MODE.jour, n: tel ? 15000 : 24000 });
      if (!F) { F = 0; e.parentNode.classList.add('iv-sans'); return; }
      var u = UI[e.parentNode.dataset.l] || UI.en, ecrit = function () { if (F) { F.titre({ mots: u.t, et: '&', sur: u.k }); if (calme || film) image(); } };
      if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("400 40px Outfit"), document.fonts.load("400 100px 'Libre Caslon Display'"), document.fonts.load("italic 400 100px 'EB Garamond'")]).then(ecrit, ecrit); else ecrit();
    }
    if (film) { MX = window.IV_MX || 0; MY = window.IV_MY || 0; } else { MX += (MXc - MX) * .06; MY += (MYc - MY) * .06; PF *= .94; }
    var ok = F.image(calme ? 3 : temps(), { a: IVA, mx: MX, my: MY, ptr: PT && [PT[0], PT[1], Math.min(1, PF)], tout: film || calme });
    if (ok === false && F.perdu()) { F = null; cv.replaceWith(cv.cloneNode(false)); }
    /* la cadence : au-delà de 26 ms par image en moyenne, la toile rapetisse */
    if (!film && !calme) { var n = performance.now(); if (der && n - der < 200) { lent = lent ? lent * .92 + (n - der) * .08 : n - der; if (++nb % 60 === 0) { if (lent > 26 && QUAL > .5) QUAL = Math.max(.5, QUAL * .82); else if (lent < 18 && QUAL < 1) QUAL = Math.min(1, QUAL * 1.1); } } der = n; }
    boucle();
  }
  function boucle() { if (!raf && vu && !calme && !document.hidden && window.IV_T == null) raf = requestAnimationFrame(image); }
  window.IV_IMAGE = image;
  /* la souris déplace la caméra ; sur l'eau, elle fait naître des ondes */
  host.addEventListener('pointermove', function (ev) {
    var e = host.querySelector('.iv > .iv-in .iv-fd'); if (!e || ev.pointerType === 'touch') return; var r = e.getBoundingClientRect();
    if (ev.clientY < r.top - 60 || ev.clientY > r.bottom + 60) { MXc = 0; MYc = 0; PT = null; return; }
    var x = ((ev.clientX - r.left) / r.width - .5) * 2, y = -((ev.clientY - r.top) / r.height - .5) * 2;
    if (PT) PF = Math.min(1.4, PF + (Math.abs(x - PT[0]) + Math.abs(y - PT[1])) * 2.2); PT = [x, y];
    MXc = Math.max(-1, Math.min(1, x)); MYc = Math.max(-1, Math.min(1, y));
  }, { passive: true });
  addEventListener('scroll', suit, { passive: true }); addEventListener('resize', suit); document.addEventListener('visibilitychange', function () { der = 0; boucle(); });
  var a = 0; new MutationObserver(function () { if (!a) a = requestAnimationFrame(function () { a = 0; pose(); }); }).observe(host, { childList: true, subtree: true });
  pose();
})();
