/* The Art of Adornment · la une : la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). Rien ne s'affiche sans ?iv= tant qu'elle n'a pas choisi.
   Quatrième série (« Propose mieux »). Refusés avant : les portraits, les fauteuils, la loupe, la pièce vide, puis quatre cartes de lettres seules.
   ?iv=r « Regards » : le mot épelé en pierres, comme sur une bague acrostiche (rubis, émeraude, grenat, améthyste, rubis, diamant, saphir)
   ?iv=t « Tête-à-tête » : un bracelet d'or achéménide dont les deux têtes se font face ; la caméra recule quand on descend
   ?iv=d le diamant de lecture : un diamant brut se taille en triangle, le bouton de lecture, entre les deux moitiés du mot
   Les pierres sont rendues en direct par lexique/pierre3d.js. La carte mène à entretiens/ (page « bientôt »). Aucun nom d'invité tant que rien n'est tourné.
   Styles : entretiens.css. Pour filmer : window.IV_T (secondes) fixe l'horloge, window.IV_IMAGE() redessine. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]iv=([rtd])/) || [])[1] || '', B = window.TAOA; if (!V || !B || !B.host) return;
  var host = B.host, D = 'entretiens/', calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var PIERRES = ['Rubis', 'Émeraude', 'Grenat', 'Améthyste', 'Rubis', 'Diamant', 'Saphir'], FR = PIERRES;
  var UI = {
    fr: { k: 'Interviews filmées', b: 'Bientôt', p: 'Des acteurs et des penseurs du marché du luxe, filmés en conversation.',
      n: FR, no: 'Comme sur les bagues acrostiches du XIXe siècle, l’initiale de chaque pierre épelle le mot.',
      t0: 'TÊTE-À-TÊTE', t: ['TÊTE', 'TÊTE'], c: ['Art achéménide', 'Bracelet à têtes de chèvre, or, VIe–IVe siècle av. J.-C.'], d: ['ENTRE', 'TIENS'] },
    en: { k: 'Filmed interviews', b: 'Coming soon', p: 'People who shape the luxury market, and people who think about it, filmed in conversation.',
      n: ['Ruby', 'Emerald', 'Garnet', 'Amethyst', 'Ruby', 'Diamond', 'Sapphire'], no: 'As on nineteenth-century acrostic rings, the initial of each stone spells the word.',
      t0: 'TÊTE-À-TÊTE', t: ['TÊTE', 'TÊTE'], c: ['Achaemenid', 'Bracelet with goat’s head terminals, gold, 6th–4th century BCE'], d: ['INTER', 'VIEWS'] },
    it: { k: 'Interviste filmate', b: 'Prossimamente', p: 'Protagonisti e pensatori del mercato del lusso, filmati in conversazione.',
      n: FR, no: 'Come negli anelli acrostici dell’Ottocento, l’iniziale di ogni pietra, in francese, compone la parola.',
      t0: 'TÊTE-À-TÊTE', t: ['TÊTE', 'TÊTE'], c: ['Arte achemenide', 'Bracciale con teste di capra, oro, VI–IV secolo a.C.'], d: ['INTER', 'VISTE'] },
    zh: { k: '影像访谈', b: '即将推出', p: '与奢侈品市场的参与者和思考者对谈，以影像记录。',
      n: FR, no: '如同十九世纪的藏头戒指，每颗宝石法文名的首字母拼出这个词。',
      t0: '面对面', t: ['面', '面'], c: ['阿契美尼德王朝', '山羊首金手镯，公元前六至四世纪'], d: ['对', '谈'] }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function lettres(t) { return t.split('').map(function (c) { return '<i>' + c + '</i>'; }).join(''); }
  function mot(t, c) { return '<span class="iv-m' + (c ? ' ' + c : '') + '" aria-hidden="true">' + lettres(t) + '</span>'; }
  function carte(l) {
    var u = UI[l] || UI.en, h, k = '<span class="iv-k">' + u.k + '</span>', p = '<span class="iv-p">' + u.p + '</span>', b = '<span class="iv-b">' + u.b + '</span>', tx = '<span class="iv-tx">' + k + p + b + '</span>';
    if (V === 'r') h = '<span class="iv-ac" aria-hidden="true">' + PIERRES.map(function (n, i) { return '<span class="iv-c" style="--i:' + i + '"><b class="iv-l">' + n.charAt(0).normalize('NFD').charAt(0) + '</b><span class="iv-s"><canvas data-n="' + n + '"></canvas></span><span class="iv-n"><i>' + esc(u.n[i].charAt(0)) + '</i>' + esc(u.n[i].slice(1)) + '</span></span>'; }).join('') + '</span><span class="iv-li" aria-hidden="true">' + u.n.map(function (n) { return '<span><i>' + esc(n.charAt(0)) + '</i>' + esc(n.slice(1)) + '</span>'; }).join(' · ') + '</span><span class="iv-no">' + u.no + '</span>' + tx;
    else if (V === 't') h = '<span class="iv-sc">' + mot(u.t0, 'iv-m0') + mot(u.t[0], 'iv-m1') + '<span class="iv-br"><img src="' + D + 'bracelet.webp" alt="" decoding="async"></span>' + mot(u.t[1], 'iv-m2') +
      '<span class="iv-g">' + k + p + '</span><span class="iv-dr">' + b + '<span class="iv-ca"><b>' + u.c[0] + '</b>' + u.c[1] + '</span></span></span>';
    else h = '<span class="iv-sc">' + mot(u.d[0], 'iv-m1') + '<span class="iv-s"><canvas data-n="Trillion"></canvas></span>' + mot(u.d[1], 'iv-m2') + '</span>' + tx;
    return '<a class="iv-in" href="' + D + '" aria-label="' + u.k + '. ' + u.p + ' ' + u.b + '"><i class="iv-z"></i>' + h + '</a>';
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
  /* le mouvement suit le défilement, sans jamais le retenir : --iv va de 0 (la carte arrive) à 1 (elle est au milieu de l'écran) ; --ip va de 0 à 1 sur toute la traversée, .5 au milieu */
  var IP = .5;
  function suit() {
    var e = host.querySelector('.iv > .iv-in'); if (!e) return; var r = e.getBoundingClientRect(), H = innerHeight;
    var z = e.querySelector('.iv-z').getBoundingClientRect().width / 100 || 1; e.style.setProperty('--ivz', z.toFixed(4)); e.style.setProperty('--q', (r.width / z / 100).toFixed(4) + 'px');
    if (r.bottom < -200 || r.top > H + 200) return;
    var p = calme ? .5 : Math.max(0, Math.min(1, (H - r.top) / (H + r.height))), t = Math.min(1, p * 2);
    IP = p; e.style.setProperty('--iv', (1 - Math.pow(1 - t, 2)).toFixed(4)); e.style.setProperty('--ip', p.toFixed(4));
  }
  /* ——— les pierres, rendues en direct ——— */
  var M = null, sans = false, vu = false, raf = 0, tour = 0;
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function temps() { return window.IV_T != null ? window.IV_T : performance.now() / 1000; }
  /* l'ombre de la pierre sur le papier, dessinée dans la toile elle-même (un filtre CSS sur ces toiles efface d'autres parties de la page) */
  function ombre(c) { var x = c.getContext('2d'), w = c.width; x.save(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,255,255,.05)'; x.fillRect(0, 0, w, w); x.globalCompositeOperation = 'destination-over'; x.shadowColor = 'rgba(66,44,18,.42)'; x.shadowBlur = w * .045; x.shadowOffsetY = w * .028; x.drawImage(c, 0, 0); x.restore(); }
  function toile(c) { var w = c.getBoundingClientRect().width, px = Math.max(64, Math.min(680, Math.round(w * Math.min(2, window.devicePixelRatio || 1)))); if (Math.abs(c.width - px) > 2) c.width = c.height = px; }
  function image() {
    raf = 0; var e = host.querySelector('.iv > .iv-in'), C = e && e.querySelectorAll('canvas'); if (!C || !C.length) return;
    if (!M && !sans) { if (!window.TAOAPierre3D) { if (document.readyState === 'complete') sans = true; else { boucle(); return; } } else { M = window.TAOAPierre3D.creer(); if (!M) sans = true; } }
    /* sans WebGL2 : les mêmes pierres, en images fixes */
    if (!M) { [].forEach.call(C, function (c) { var im = new Image(); im.alt = ''; im.src = D + 'p-' + c.dataset.n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() + '.webp'; c.parentNode.replaceChild(im, c); }); return; }
    var T = temps(), film = window.IV_T != null, i; tour++;
    if (V === 'r') {
      /* toutes les onze secondes, le mot s'épelle : chaque pierre tourne à son tour et sa lettre s'encre */
      var cy = (T - 1.2) / 11, ph = (cy - Math.floor(cy)) * 11, nb = Math.floor(cy);
      for (i = 0; i < C.length; i++) {
        var c = C[i], col = c.parentNode.parentNode, u = (ph - i * .34) / 1.15, on = (u > 0 && u < 1 && !calme) || col.matches(':hover');
        if (col.classList.contains('on') !== on) col.classList.toggle('on', on);
        if (!film && (tour + i) % 2 && c.dataset.ok) continue;
        toile(c); M.dessiner(c, c.dataset.n, 1, i * 1.9 + (calme ? 0 : T * .2 + 1.5 * (nb + ease(u))), 2, .26 + .05 * Math.sin(T * .5 + i)); ombre(c); c.dataset.ok = 1;
      }
    } else {
      var c0 = C[0], k = calme ? 1 : ease((IP - .1) / .34), s = calme ? 0 : Math.sin(T * .8) * .07 * k, sur = e.matches(':hover') ? 1 : 0;
      toile(c0); M.dessiner(c0, 'Trillion', k, -(1 - k) * 2.6 + s * (1 + sur), 2, .16 + .3 * (1 - k) + .06 * Math.sin(T * .53) * k); ombre(c0); c0.dataset.ok = 1;
    }
    boucle();
  }
  function boucle() { if (!raf && vu && V !== 't' && !document.hidden && window.IV_T == null) raf = requestAnimationFrame(image); }
  window.IV_IMAGE = image;
  addEventListener('scroll', suit, { passive: true }); addEventListener('resize', suit); document.addEventListener('visibilitychange', boucle);
  var a = 0; new MutationObserver(function () { if (!a) a = requestAnimationFrame(function () { a = 0; pose(); }); }).observe(host, { childList: true, subtree: true });
  pose();
})();
