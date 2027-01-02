/* The Art of Adornment · le lexique des pierres après Gemmes : les pierres en 3D, du brut au poli (21 décembre 2026).
   Moteur : lexique/pierre3d.js (rendu en direct ; chaque pierre tourne sur elle-même, brute, puis taillée facette après facette, puis polie).
   La scène est le dessin retenu par Laura-Rachel (21 décembre), par défaut ; ?lp=r montre la rivière, ?lp=0 l'ancien bandeau :
   - ?lp=s la scène : une grande pierre devant son nom en très grand, elle suit le curseur ; l'échelle des treize pierres sert de sommaire ;
   - ?lp=r la rivière : les treize pierres traversent la page avec le défilement, brutes à droite, polies à gauche, les noms passent derrière.
   Le titre est redessiné (LEXIQUE des PIERRES, dans l'esprit du logo). Ne touche qu'à l'intérieur de .up-pi. Styles : pierres.css. */
(function () {
  'use strict';
  var V = (location.search.match(/[?&]lp=([sr0])/) || [])[1] || 's'; if (V === '0') return;
  var BASE = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/lexique/';
  var RANG = ['Diamant', 'Rubis', 'Saphir', 'Émeraude', 'Spinelle', 'Aigue-marine', 'Tourmaline', 'Améthyste', 'Grenat', 'Opale', 'Turquoise', 'Lapis-lazuli', 'Perle'];
  var DATA = null, MOTEUR = null, scene = null;
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function phrase(p) { var t = (p && p.t[0]) || ''; var i = t.search(/[.!?](\s|$)/); return i > 0 ? t.slice(0, i + 1) : t; }
  function lien(n) { return BASE + 'pierres/#pierre-' + slug(n); }
  function formes(p) { var a = (p.pl || '').split(','); return { taille: (a[0] || '').trim(), brut: (a[1] || '').trim() }; }
  function dur(p) { var m = p.m.match(/dureté ([0-9,]+)(?: à ([0-9,]+))?/); return m ? (m[2] ? m[1] + '–' + m[2] : m[1]) : ''; }
  /* ce qu'est la pierre, en une ligne sous son nom (téléphone) : « Corindon, pierre précieuse » */
  var SING = { 'pierres précieuses': 'pierre précieuse', 'pierres fines': 'pierre fine', 'gemmes organiques': 'gemme organique' };
  function famille(p) { var q = p.m.split(' · '); return q[0] + ', ' + (SING[q[1]] || q[1]); }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function rgb(c, k) { return 'rgb(' + c.map(function (v) { return Math.round(255 * Math.pow(Math.min(1, v * (k || 1)), 1 / 2.2)); }).join(',') + ')'; }

  /* 30 décembre 2026 (« les parties qui sautent ») : le bandeau attend ses données ; sa place lui est gardée dès le début (sa hauteur à la dernière visite, sinon celle mesurée), pour que la suite de la page ne descende pas d'un coup */
  function cleH() { return 'taoa-lexique-h-' + innerWidth + '-' + (document.documentElement.lang || ''); }
  function garder(pi) { if (pi._lpG) return; pi._lpG = 1; var v = 0; try { v = +localStorage.getItem(cleH()) || 0; } catch (e) {} if (!(v > 300 && v < 1500)) v = innerWidth <= 760 ? 799 : 667; pi.style.boxSizing = 'border-box'; pi.style.minHeight = v + 'px'; }
  function rendre(pi) { pi.style.minHeight = pi.style.boxSizing = ''; setTimeout(function () { try { if (pi.isConnected && pi.offsetHeight) localStorage.setItem(cleH(), String(pi.offsetHeight)); } catch (e) {} }, 4000); }
  function construire() {
    var pi = document.querySelector('.up-pi'), rg = pi && pi.querySelector('.up-rg'), hd = pi && pi.querySelector('.up-hd'); if (!rg || rg.classList.contains('lp-rg')) return;
    if (!window.TAOAPierre3D) return; garder(pi);
    if (!DATA) { if (DATA === null) { DATA = 0; fetch(BASE + 'lexique.json').then(function (r) { return r.json(); }).then(function (d) { DATA = d; construire(); }).catch(function () { rendre(pi); }); } return; }
    if (!MOTEUR) MOTEUR = window.TAOAPierre3D.creer(); if (!MOTEUR) { rendre(pi); return; }
    document.documentElement.classList.add('lp', 'lp-' + V);
    var P = {}; DATA.pierres.forEach(function (p) { P[p.n] = p; });
    var L = RANG.filter(function (n) { return P[n]; });
    /* les mots de l'interface suivent la langue du bandeau (les noms et les notices du lexique restent en français, comme sa page) */
    var nmEl = hd && hd.querySelector('.up-nm'), titre = nmEl ? nmEl.textContent.trim() : 'Lexique des pierres', mots = titre.split(/\s+/);
    var T = ({ Lexicon: ['Rough', 'Cut', 'Polished', 'Read the entry', 'Turn it with your finger'], Lessico: ['Il grezzo', 'Il taglio', 'La politura', 'Leggi la voce', 'Falla girare con il dito'], Lexique: ['Le brut', 'La taille', 'Le poli', 'Lire la notice', 'Tournez-la du doigt'] })[mots[0]] || ['原石', '切割', '抛光', '阅读词条', '用手指转动'];
    /* le titre : LEXIQUE des PIERRES, capitales Caslon et « des » en italique, comme THE ART of ADORNMENT */
    /* essais de titre du bandeau (22 décembre) : ?lt=1 à gauche comme la page du lexique, ?lt=2 centré en colonne, ?lt=3 dans la scène ; 2 janvier 2027 : 4, à gauche comme l'Atlas, en ligne */
    var LT = (location.search.match(/[?&]lt=([0-4])/) || [])[1] || '4'; if (LT !== '0') document.documentElement.classList.add('lt-' + LT);
    if (hd && !hd.classList.contains('lp-hd')) {
      var ss = hd.querySelector('.up-ss'), to = hd.querySelector('.up-to');
      hd.classList.add('lp-hd');
      hd.innerHTML = '<h3 class="lp-h">' + (mots.length === 3 ? '<span>' + esc(mots[0]) + '</span> <em>' + esc(mots[1]) + '</em> <span>' + esc(mots[2]) + '</span>' : '<span>' + esc(titre) + '</span>') + '</h3><p class="lp-ss">' + (ss ? esc(ss.textContent) : '') + '</p>' + (to ? to.outerHTML : '');
    }
    var h = '';
    if (V === 's') {
      h = '<div class="lp-sn"><b class="lp-gn" aria-hidden="true"></b><span class="lp-p"><canvas data-px="460"></canvas></span><small class="lp-gs">' + T[4] + '</small>' +
        '<div class="lp-et"><span>' + T[0] + '</span><span>' + T[1] + '</span><span>' + T[2] + '</span><i></i></div>' +
        '<div class="lp-tx">' + L.map(function (n, i) { var f = formes(P[n]); return '<div data-i="' + i + '"><em>' + esc(f.brut) + ', puis ' + esc(f.taille) + '</em><span class="lp-fa">' + esc(famille(P[n])) + '</span><p>' + esc(phrase(P[n])) + '</p><a href="' + lien(n) + '">' + T[3] + ' →</a></div>'; }).join('') + '</div></div>' +
        '<ol class="lp-ec">' + L.map(function (n, i) { return '<li><a href="' + lien(n) + '" data-i="' + i + '"><span>' + esc(dur(P[n])) + '</span><img src="' + BASE + 'pierres/v/' + slug(n) + '.webp" alt="" width="40" height="40" loading="lazy"><i class="lp-v"><img src="' + BASE + 'pierres/v/r/' + slug(n) + '.webp" alt="" width="240" height="240" loading="lazy"></i><b>' + esc(n) + '</b></a></li>'; }).join('') + '</ol>';
    } else {
      h = '<div class="lp-rv"><div class="lp-nb" aria-hidden="true">' + L.map(function (n) { return '<b>' + esc(n) + '</b>'; }).join('') + '</div>' +
        '<div class="lp-tr">' + L.map(function (n, i) { return '<a href="' + lien(n) + '" data-i="' + i + '"><span class="lp-p"><canvas data-n="' + esc(n) + '" data-px="270"></canvas></span><b>' + esc(n) + '</b><small>dureté ' + esc(dur(P[n])) + '</small></a>'; }).join('') + '</div></div>';
    }
    rg.innerHTML = h; rg.classList.add('lp-rg'); rendre(pi);
    [60, 600, 1500].forEach(function (t) { setTimeout(function () { window.dispatchEvent(new Event('resize')); }, t); });
    lancer(pi, L);
  }

  function lancer(pi, L) {
    if (scene) scene.fin = true;
    var S = scene = { fin: false, vu: false, cur: 0, dep: 0, mx: 0, my: 0, ax: 0, ay: 0, ang: null, inc: .72, va: .5, vi: 0, tire: false, main: false, lache: -99, px: 0, py: 0, der: null };
    var C = [].slice.call(pi.querySelectorAll('canvas')), dpr = Math.min(2, window.devicePixelRatio || 1);
    C.forEach(function (c) { c.width = c.height = Math.min(820, Math.round((innerWidth < 761 ? Math.min(280, +c.dataset.px) : +c.dataset.px) * dpr)); });
    var horloge = function () { return window.LP_CLOCK != null ? window.LP_CLOCK : performance.now() / 1000; };
    var gn = pi.querySelector('.lp-gn'), et = pi.querySelector('.lp-et'), sn = pi.querySelector('.lp-sn');
    /* la couleur du nom géant : plus claire que le grège, à peine teintée par sa pierre (1er janvier, choix de Laura-Rachel : « clair, à peine teinté »).
       Calcul en OKLCH : même clarté et même force pour toutes, et la teinte exacte de la pierre ; fondue dans le crème,
       elle virait au saumon pour les rouges et les violets, au gris pour les bleus. Les pierres sans couleur restent ivoire. */
    function nom(c) {
      var q = function (a, b, d) { return Math.cbrt(a * c[0] + b * c[1] + d * c[2]); },
        l = q(.4122214708, .5363325363, .0514459929), m = q(.2119034982, .6806995451, .1073969566), s = q(.0883024619, .2817188376, .6299787005),
        x = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, y = .0259040371 * l + .7827717662 * m - .808675766 * s, r = Math.sqrt(x * x + y * y);
      if (r < .04) return '#F5EEE0';
      var L = .935, C = .024; x *= C / r; y = y * C / r + .004;   /* un rien de crème, pour rester dans les tons du papier */
      l = Math.pow(L + .3963377774 * x + .2158037573 * y, 3); m = Math.pow(L - .1055613458 * x - .0638541728 * y, 3); s = Math.pow(L - .0894841775 * x - 1.291485548 * y, 3);
      return rgb([4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s].map(function (v) { return Math.max(0, v); }));
    }
    function teinte(n) { var c = MOTEUR.couleur(n); pi.style.setProperty('--lp-c', rgb(c, 1.1)); pi.style.setProperty('--lp-n', nom(c)); }
    function sel(i, t) {
      if (i !== S.cur) { S.inc = .72; S.va = .5; S.vi = 0; S.main = false; }
      S.cur = i; S.dep = t; [].forEach.call(pi.querySelectorAll('[data-i]'), function (e) { e.classList.toggle('on', +e.dataset.i === i); });
      if (gn) { gn.textContent = L[i]; gn.style.fontSize = '100px'; var w = gn.offsetWidth, W = sn.clientWidth || sn.parentNode.clientWidth; gn.style.fontSize = Math.min(250, 100 * W * .985 / w) + 'px'; }
      teinte(L[i]);
    }
    pi.addEventListener('mousemove', function (e) { var r = pi.getBoundingClientRect(); S.mx = (e.clientX - r.left) / r.width * 2 - 1; S.my = (e.clientY - r.top) / r.height * 2 - 1; });
    pi.addEventListener('mouseleave', function () { S.mx = S.my = 0; });
    if (V === 's') {
      sel(0, horloge());
      pi.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.lp-ec a[data-i]'); if (a && !e.metaKey && !e.ctrlKey) { e.preventDefault(); sel(+a.dataset.i, horloge()); S.vu = true; } });
      window.addEventListener('resize', function () { if (!S.fin) sel(S.cur, S.dep); });
    }
    /* la pierre se prend en main (23 décembre) : on la fait tourner dans tous les sens, elle suit un peu le geste, garde son élan, puis reprend sa rotation.
       La molette et le défilement vertical au doigt restent à la page. */
    var pr0 = V === 's' && pi.querySelector('.lp-p'), INC = function (v) { return Math.max(.02, Math.min(3.1, v)); };
    if (pr0) {
      pr0.classList.add('lp-main');
      pr0.addEventListener('pointerdown', function (e) {
        if (e.button) return; if (e.pointerType === 'mouse') e.preventDefault();
        S.ang += S.ax * .9; S.inc = INC(S.inc - S.ay * .28); S.ax = S.ay = 0; S.tire = S.main = true; S.va = S.vi = 0;
        S.k = e.pointerType === 'touch' ? 1.35 : 1; S.x = S.x0 = e.clientX; S.y = S.y0 = e.clientY; S.tm = performance.now(); try { pr0.setPointerCapture(e.pointerId); } catch (err) { /* pointeur déjà relâché */ } pr0.classList.add('tire');
      });
      pr0.addEventListener('pointermove', function (e) {
        if (!S.tire) return; var n = performance.now(), dt = Math.max(8, n - S.tm) / 1000, da = (e.clientX - S.x) * .011 * S.k, di = -(e.clientY - S.y) * .009 * S.k;
        if (Math.abs(e.clientX - S.x0) > 24) pi.classList.add('lp-vu'); S.ang += da; S.inc = INC(S.inc + di); S.va += (da / dt - S.va) * .4; S.vi += (di / dt - S.vi) * .4; S.x = e.clientX; S.y = e.clientY; S.tm = n;
      });
      var lacher = function () { if (!S.tire) return; S.tire = false; S.lache = horloge(); pr0.classList.remove('tire'); if (performance.now() - S.tm > 90) S.va = S.vi = 0; S.va = Math.max(-9, Math.min(9, S.va)); S.vi = Math.max(-5, Math.min(5, S.vi)); };
      pr0.addEventListener('pointerup', lacher); pr0.addEventListener('pointercancel', lacher); pr0.addEventListener('lostpointercapture', lacher);
    }
    /* la règle graduée du téléphone : le doigt glisse sur l'échelle et les pierres passent l'une après l'autre */
    var ec = pi.querySelector('.lp-ec');
    if (ec) {
      var glisse = false, viser = function (x) { var q = ec.getBoundingClientRect(), i = Math.max(0, Math.min(L.length - 1, Math.floor((x - q.left) / q.width * L.length))); if (i !== S.cur) sel(i, horloge()); };
      ec.addEventListener('pointerdown', function (e) { if (innerWidth > 760 || e.button) return; glisse = true; viser(e.clientX); });
      ec.addEventListener('pointermove', function (e) { if (glisse) viser(e.clientX); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { ec.addEventListener(n, function () { glisse = false; }); });
    }
    var DUR = 13, tr = pi.querySelector('.lp-tr'), nb = pi.querySelector('.lp-nb'), A = tr ? [].slice.call(tr.children) : [];
    function fixe(i) {
      var g = pi.querySelectorAll('.lp-ec .lp-v img')[i]; if (!g) return; S.fixe = i; var m = new Image();
      m.onload = function () { if (S.fixe !== i || S.cur !== i) return; var c = C[0], x = c.getContext('2d'), k = Math.min(c.width / m.naturalWidth, c.height / m.naturalHeight) * .8, w = m.naturalWidth * k, h = m.naturalHeight * k; x.clearRect(0, 0, c.width, c.height); x.drawImage(m, (c.width - w) / 2, (c.height - h) / 2, w, h); }; m.src = g.src;
    }
    function image() {
      if (S.fin || !document.body.contains(pi)) return; requestAnimationFrame(image);
      var r = pi.getBoundingClientRect(), vis = r.bottom > 0 && r.top < innerHeight; if (!vis && window.LP_CLOCK == null) return;
      var T = horloge(); if (!S.vu) { S.vu = true; S.dep = T; }
      S.ax += ((S.main ? 0 : S.mx) - S.ax) * .06; S.ay += ((S.main ? 0 : S.my) - S.ay) * .06;
      if (V === 's') {
        var dt = S.der == null ? 0 : Math.max(0, Math.min(.1, T - S.der)); S.der = T; if (S.ang == null) S.ang = T * .5;
        if (S.tire) S.dep += dt;
        else { S.ang += S.va * dt; S.va += (.5 - S.va) * Math.min(1, dt * 1.5); if (S.vi) { S.inc = INC(S.inc + S.vi * dt); S.vi *= Math.max(0, 1 - dt * 3); if (Math.abs(S.vi) < .01) S.vi = 0; } }
        /* le déplacement, retenu comme par un ressort */
        var gx = S.tire ? S.x - S.x0 : 0, gy = S.tire ? S.y - S.y0 : 0, gl = Math.sqrt(gx * gx + gy * gy), gk = gl ? 46 * (1 - Math.exp(-gl / 260)) / gl : 0;
        S.px += (gx * gk - S.px) * Math.min(1, dt * 9); S.py += (gy * gk - S.py) * Math.min(1, dt * 9);
        if (pr0) pr0.style.transform = Math.abs(S.px) + Math.abs(S.py) > .1 ? 'translate3d(' + S.px.toFixed(1) + 'px,' + S.py.toFixed(1) + 'px,0)' : '';
        var u = T - S.dep; if (u > DUR && !S.tire && T - S.lache > 8) { sel((S.cur + 1) % L.length, T); u = 0; }
        var t = ease((u - 1.4) / 6);
        if (et) { et.style.setProperty('--lp-t', t.toFixed(3)); et.dataset.e = t < .04 ? 0 : t < .72 ? 1 : 2; }
        /* le moteur ne répond plus (carte graphique reprise par le navigateur) : au bout d'une seconde, l'image de la pierre tient sa place jusqu'à son retour */
        if (MOTEUR.dessiner(C[0], L[S.cur], t, S.ang + S.ax * .9, 2, S.inc - S.ay * .28) !== false) S.panne = S.fixe = null;
        else { S.panne = S.panne || T; if (T - S.panne > 1 && S.fixe !== S.cur) fixe(S.cur); }
      } else {
        /* la rivière : la piste glisse vers la gauche avec le défilement ; la pierre est taillée à mesure qu'elle traverse l'écran */
        var W = innerWidth, pr = window.LP_PROG != null ? window.LP_PROG : Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height)));
        var larg = tr.scrollWidth, x = W * .62 - pr * (larg - W * .1);
        tr.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
        if (nb) nb.style.transform = 'translate3d(' + (-(nb.scrollWidth - W) * (1 - pr)).toFixed(1) + 'px,0,0)';
        A.forEach(function (a, i) {
          var q = a.getBoundingClientRect(); if (q.right < -40 || q.left > W + 40) return; var cx = (q.left + q.right) / 2;
          var t = ease((W * .86 - cx) / (W * .58)); a.classList.toggle('poli', t > .85);
          MOTEUR.dessiner(C[i], L[i], t, T * .5 + i * .8, 2, .72);
        });
      }
    }
    requestAnimationFrame(image);
    window.LP_SEL = function (i) { sel(i, horloge()); }; window.LP_ETAT = function () { return { ang: S.ang, inc: S.inc, va: S.va, x: S.px, y: S.py, cur: L[S.cur] }; };
  }
  new MutationObserver(construire).observe(document.documentElement, { childList: true, subtree: true });
  construire();
})();
