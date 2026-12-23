/* The Art of Adornment · la une : la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). Rien ne s'affiche sans ?iv= tant qu'elle n'a pas choisi.
   Cinquième série (23 décembre : « plus professionnel, plus immersif, qui met en avant que ce sont des acteurs et des penseurs qui s'expriment »).
   Refusés avant : les portraits, les fauteuils, la loupe, la pièce vide, quatre cartes de lettres seules, puis les pierres et le bracelet.
   ?iv=n le contre-jour : deux personnes se parlent dans le noir, un liseré de lumière sur leurs profils ; celle qui parle lève la main
   ?iv=o derrière le calque : les mêmes, en ombres portées sur la feuille éclairée de dos
   ?iv=s les deux scènes : la boutique de Gersaint (les acteurs) et l'École d'Athènes (les penseurs), en deux plans qui avancent quand on descend
   Les personnes sont dessinées en direct par entretiens/ombres.js (aucun portrait, aucune image). La carte mène à entretiens/ (page « bientôt »).
   Aucun nom d'invité tant que rien n'est tourné. Styles : entretiens.css. Pour filmer : window.IV_T (secondes) fixe l'horloge, window.IV_MX la lampe, window.IV_IMAGE() redessine. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]iv=([nos])/) || [])[1] || '', B = window.TAOA; if (!V || !B || !B.host) return;
  var host = B.host, D = 'entretiens/', VER = '2760', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var UI = {
    fr: { k: 'Entretiens filmés', t: ['Acteurs', 'penseurs'], s: 'du marché du luxe', p: 'Ceux qui font le luxe et ceux qui le pensent prennent la parole, devant la caméra.', b: 'Bientôt',
      a: ['Les acteurs', 'Ceux qui font le marché'], e: ['Les penseurs', 'Ceux qui le pensent'],
      c: ['Antoine Watteau, L’Enseigne de Gersaint, 1720. Berlin, château de Charlottenburg.', 'Raphaël, L’École d’Athènes, 1509-1511. Vatican, chambre de la Signature.'] },
    en: { k: 'Filmed interviews', t: ['Makers', 'thinkers'], s: 'of the luxury market', p: 'Those who make luxury and those who think about it speak, on camera.', b: 'Coming soon',
      a: ['The makers', 'Those who make the market'], e: ['The thinkers', 'Those who think about it'],
      c: ['Antoine Watteau, The Shop Sign of Gersaint, 1720. Berlin, Charlottenburg Palace.', 'Raphael, The School of Athens, 1509–1511. Vatican, Stanza della Segnatura.'] },
    it: { k: 'Interviste filmate', t: ['Protagonisti', 'pensatori'], s: 'del mercato del lusso', p: 'Chi fa il lusso e chi lo pensa prende la parola, davanti alla telecamera.', b: 'Prossimamente',
      a: ['I protagonisti', 'Chi fa il mercato'], e: ['I pensatori', 'Chi lo pensa'],
      c: ['Antoine Watteau, L’insegna di Gersaint, 1720. Berlino, castello di Charlottenburg.', 'Raffaello, La Scuola di Atene, 1509-1511. Vaticano, Stanza della Segnatura.'] },
    zh: { k: '影像访谈', t: ['从业者', '思想者'], s: '奢侈品市场', p: '创造奢侈品的人与思考奢侈品的人，在镜头前开口。', b: '即将推出',
      a: ['从业者', '缔造市场的人'], e: ['思想者', '思考市场的人'],
      c: ['安托万·华托，《热尔桑画店》，1720年。柏林，夏洛滕堡宫。', '拉斐尔，《雅典学院》，1509–1511年。梵蒂冈，签字厅。'] }
  };
  function vue(n, t, c) { return '<span class="iv-v iv-v' + n + '"><img src="' + D + (n === 1 ? 'boutique' : 'ecole') + '.webp?v=' + VER + '" alt="" decoding="async"><span class="iv-vt"><b>' + t[0] + '</b><i>' + t[1] + '</i></span><span class="iv-cr">' + c + '</span></span>'; }
  function carte(l) {
    var u = UI[l] || UI.en, h, k = '<span class="iv-k">' + u.k + '</span>', p = '<span class="iv-p">' + u.p + '</span>', b = '<span class="iv-b">' + u.b + '</span>';
    if (V === 's') h = '<span class="iv-fd">' + vue(1, u.a, u.c[0]) + vue(2, u.e, u.c[1]) + '</span><span class="iv-tx">' + k + p + b + '</span>';
    else h = '<span class="iv-fd" aria-hidden="true"><i class="iv-lu"></i><canvas></canvas></span><span class="iv-bl">' + k + '<span class="iv-h"><b>' + u.t[0] + '</b> <i>&amp;</i> <b>' + u.t[1] + '</b></span><span class="iv-s">' + u.s + '</span>' + p + b + '</span>';
    return '<a class="iv-in" href="' + D + '" aria-label="' + u.k + ' : ' + u.t[0] + ' &amp; ' + u.t[1] + ' ' + u.s + '. ' + u.b + '"><i class="iv-z"></i>' + h + '</a>';
  }
  function pose() {
    var hr = host.querySelector('.pv-ct > .pv-rs[data-rb="clients"]'); if (!hr) return;
    var l = B.lang(), e = host.querySelector('.pv-ct > .iv');
    if (e && e.dataset.l === l) return;
    if (!e) { e = document.createElement('div'); e.className = 'iv iv' + V; hr.parentNode.insertBefore(e, hr); if (window.IntersectionObserver) new IntersectionObserver(function (x) { vu = x[0].isIntersecting; boucle(); }, { rootMargin: '120px' }).observe(e); else vu = true; }
    var f = e.querySelector('.iv-in'), t = document.createElement('div'); t.innerHTML = carte(l); e.dataset.l = l;
    if (f) e.replaceChild(t.firstChild, f); else e.appendChild(t.firstChild);
    suit(); boucle();
  }
  /* le mouvement suit le défilement, sans jamais le retenir : --iv va de 0 (la carte arrive) à 1 (elle est au milieu de l'écran) ; --ip va de 0 à 1 sur toute la traversée, .5 au milieu.
     Le fond de la carte (.iv-fd) couvre exactement la feuille posée par parties.js : --fx, --fy, --fw, --fh, en pixels de la colonne (la une est agrandie par « zoom ») */
  var IVA = 1, Z = 1, MX = 0, MXc = 0;
  function suit() {
    var e = host.querySelector('.iv > .iv-in'); if (!e) return; var r = e.getBoundingClientRect(), H = innerHeight;
    var z = e.querySelector('.iv-z').getBoundingClientRect().width / 100 || 1; Z = z; e.style.setProperty('--ivz', z.toFixed(4)); e.style.setProperty('--q', (r.width / z / 100).toFixed(4) + 'px');
    var f = e.parentNode.querySelector(':scope > .gp-fe'), a = f && f.getBoundingClientRect(); if (!a || !a.width) a = { left: r.left - 48, top: r.top - 36, width: r.width + 96, height: r.height + 72 };
    e.style.setProperty('--fx', ((a.left - r.left) / z).toFixed(1) + 'px'); e.style.setProperty('--fy', ((a.top - r.top) / z).toFixed(1) + 'px'); e.style.setProperty('--fw', (a.width / z).toFixed(1) + 'px'); e.style.setProperty('--fh', (a.height / z).toFixed(1) + 'px');
    if (r.bottom < -200 || r.top > H + 200) return;
    var p = calme ? .5 : Math.max(0, Math.min(1, (H - r.top) / (H + r.height))), t = Math.min(1, p * 2);
    IVA = 1 - Math.pow(1 - t, 2); e.style.setProperty('--iv', IVA.toFixed(4)); e.style.setProperty('--ip', p.toFixed(4));
    if (calme || window.IV_T != null) image();
  }
  /* ——— les deux présences, dessinées en direct ——— */
  var vu = false, raf = 0, tour = 0, charge = 0, QUAL = 1, cout = 0;
  function temps() { return window.IV_T != null ? window.IV_T : performance.now() / 1000; }
  function image() {
    raf = 0; if (V === 's') return; var e = host.querySelector('.iv > .iv-in'), cv = e && e.querySelector('.iv-fd canvas'); if (!cv) return;
    if (!window.TAOAOmbres) { if (!charge) { charge = 1; var sc = document.createElement('script'); sc.src = D + 'ombres.js?v=' + VER; sc.onload = function () { image(); }; document.head.appendChild(sc); } return; }
    var film = window.IV_T != null; tour++;
    if (film || calme || tour % 2 || !cv.dataset.ok) {
      /* la toile n'a pas besoin de tous les pixels de l'écran : une ombre est floue, et le liseré du contre-jour reste fin à 1 700 points de large.
         Si le dessin coûte trop sur cette machine, la toile rapetisse d'elle-même (QUAL), jusqu'à la moitié. */
      var w = cv.clientWidth, h = cv.clientHeight, k = Math.min((V === 'n' ? 1700 : 1200) * QUAL / w, Z * Math.min(2, window.devicePixelRatio || 1)), pw = Math.round(w * k), ph = Math.round(h * k);
      if (!w || !h) return; if (Math.abs(cv.width - pw) > 2 || Math.abs(cv.height - ph) > 2) { cv.width = pw; cv.height = ph; }
      MX = film && window.IV_MX != null ? window.IV_MX : MX + (MXc - MX) * .07; e.style.setProperty('--mx', MX.toFixed(3));
      var t0 = performance.now(); window.TAOAOmbres.dessiner(cv, calme ? 3 : temps(), { a: IVA, mx: MX, tel: innerWidth <= 760, nuit: V === 'n' }); cv.dataset.ok = 1;
      cout = cout ? cout * .9 + (performance.now() - t0) * .1 : performance.now() - t0;
      if (!film && tour % 90 === 1) { if (cout > 16 && QUAL > .5) QUAL = Math.max(.5, QUAL * .8); else if (cout < 5 && QUAL < 1) QUAL = Math.min(1, QUAL * 1.12); }
    }
    boucle();
  }
  function boucle() { if (!raf && vu && V !== 's' && !calme && !document.hidden && window.IV_T == null) raf = requestAnimationFrame(image); }
  window.IV_IMAGE = image;
  /* la lampe suit la souris */
  host.addEventListener('pointermove', function (ev) { var e = host.querySelector('.iv > .iv-in'); if (!e || ev.pointerType === 'touch') return; var r = e.getBoundingClientRect(); if (ev.clientY < r.top - 80 || ev.clientY > r.bottom + 80) { MXc = 0; return; } MXc = Math.max(-1, Math.min(1, ((ev.clientX - r.left) / r.width - .5) * 2)); }, { passive: true });
  addEventListener('scroll', suit, { passive: true }); addEventListener('resize', suit); document.addEventListener('visibilitychange', boucle);
  var a = 0; new MutationObserver(function () { if (!a) a = requestAnimationFrame(function () { a = 0; pose(); }); }).observe(host, { childList: true, subtree: true });
  pose();
})();
