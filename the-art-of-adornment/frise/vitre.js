/* The Art of Adornment · Le Fil des âges : LES BIJOUX SUR LA VITRE (?vt=4 ; sans ce paramètre, rien ne change).
   27 décembre 2026, Laura-Rachel : « le verre initial était très bien, il faut juste l'améliorer » ; « il faut que le fil des âges soit à gauche, un peu plus petit, et le voyager
   dans le temps et voir en immersion soit bien plus visible » ; puis « ultra laid » et « pas beau du tout » devant des boutons en relief et devant des mots posés dans une boîte.
   Le verre est celui du 23 décembre, au trait près (habillage.js) : sa matière, son arête, son épaisseur, et le titre dont les pieds se voient au travers.
   Les bijoux ne sont plus DANS la vitre : ils sont debout dessus, sur la ligne du titre, l'un après l'autre, d'une époque à la suivante ; leurs années sont dans le verre.
   La suite glisse avec le voyage ; la main la tire, une flèche en montre la page suivante, un clic mène à l'œuvre, le nom d'une œuvre s'écrit sous elle quand la main s'y pose.
   Les deux actions tiennent sur un seul verre, à plat, en haut à droite du paysage : « Voyager dans le temps », et « Voir en immersion » dans une pastille d'encre.
   La même composition au téléphone, plus petite.
   habillage.js garde la main sur la scène, le titre et le verre ; il appelle gauche() (la place et le corps du titre, ce que les bijoux demandent au-dessus du verre), plaque()
   (la hauteur de la vitre), pose() (mise en place), suit() (à chaque image) et titre() (autre langue). */
(function () {
  'use strict';
  if (!/[?&]vt=4/.test(location.search) || !/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, GAR = '"EB Garamond","Noto Serif SC",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif', OUT = 'Outfit,"Noto Sans SC",sans-serif', MO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sm(a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  de.classList.add('so', 'vt');
  /* où chaque bijou touche la vitre, en centièmes de sa largeur : son ombre de contact est là, et pas sous toute l'image (calculé sur les vignettes) */
  var AP = {}; 'bizmoune-2:22-53 ur-2:37-60 collier-2:8-92 menat:4-19 tout:26-69 belier:10-42 torque:31-71 or-2:10-90 diademe:4-96 heracles:33-71 resille:31-67 auguste:26-74 fibule-ailee:30-74 monnaies-2:48-73 cristal:27-69 fibule-ansee:15-81 byzance:24-65 bracelet-byzance:21-63 coquilles:32-61 viking:34-64 fatimide:47-53 kiev:32-69 marguerite:1-86 broche-anneau:28-72 bague:19-32 amor-2:36-63 paul2-2:34-83 bona:43-62 idia:28-79 neptune:24-83 pichler-2:28-72 reine:30-71 montre-2:24-75 tassie:24-75 cummings:38-60 saulini:49-63 deuil-2:30-66 fontenay:36-58 castellani-2:35-70 corsage:53-89 marcus:49-57 hauser:22-76'.split(' ').forEach(function (t) { t = t.split(/[:-](?=\d+(?:-\d+)?$|\d+$)/); var m = t[t.length - 1], n = t.slice(0, -2).join('-') || t[0]; AP[n] = [+t[t.length - 2] / 100, +m / 100]; });
  /* le verre des deux actions : une feuille claire, à plat, qui laisse passer le paysage ; et ce verre sur la nuit étoilée de la dernière époque */
  var VC = 'background:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,.36));-webkit-backdrop-filter:blur(10px) saturate(1.5) brightness(1.05);backdrop-filter:blur(10px) saturate(1.5) brightness(1.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 14px 26px -18px rgba(60,44,20,.55),0 1px 3px rgba(60,44,20,.12)',
    VN = 'background:linear-gradient(180deg,rgba(226,234,255,.3),rgba(206,218,250,.16));box-shadow:inset 0 0 0 1px rgba(236,242,255,.55),0 14px 26px -18px rgba(6,10,26,.8)';
  var BO = ['html.vt .bd-im button.zvyb', 'html.vt .bd-im button.zim', 'html.vt button.zso', 'html.vt button.oex'];
  function B(q, i) { return (i || BO).map(function (b) { return b + q; }).join(','); }
  var SEUL = BO.slice(2), css = el('style'); css.textContent =
    'html.vt .hbk>.hbm,html.vt .hbk>.hba,html.vt .hbk>.dhy,html.vt .hbk>.hbinv,html.vt .dhb>.dhn,html.vt .dhb>.dhpb,html.vt .dhb>.dhl{display:none!important}' +
    'html.vt .hbk{padding:0!important;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    /* l'époque et ses dates, sous le titre ; ce qui s'en va est parti avant que la suite n'arrive */
    '.vt-e{position:absolute;inset:0}.vt-e button{margin:0;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.vt-e button:focus{outline:none}.vt-e button:focus-visible{outline:1px solid #8A6224;outline-offset:4px;border-radius:3px}' +
    'html.vt .vt-k,.vt-d{position:absolute;left:0;top:0;margin:0;white-space:nowrap;opacity:0;visibility:hidden;transition:opacity .16s ease,visibility 0s .16s}html.vt .vt-k.la,.vt-d.la{opacity:1;visibility:visible;transition:opacity .34s ease .15s}' +
    'html.vt .vt-k{font:400 24px/1 ' + CAS + ';letter-spacing:.015em;color:#1E1711}html.vt .vt-k::after{content:"";position:absolute;inset:-8px -8px}.vt-d{font:italic 400 16.5px/1 ' + GAR + ';color:#86591A;pointer-events:none}' +
    '.vt-e sup{font-size:.6em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;margin:0 .06em 0 .02em}.vt-s{display:inline-block;width:0;height:0;vertical-align:baseline}' +
    /* la suite des œuvres */
    '.vt-b,.vt-y{position:absolute;left:0;top:0;width:0;height:0;will-change:transform}.vt-y{transition:opacity .26s ease .13s}.vt-e.nm>.vt-y,.vt-e.nm.te>.vt-d{opacity:0;transition:opacity .12s ease}.vt-y>*{position:absolute;left:0;top:0;margin:0;white-space:nowrap}' +
    'html.vt .vt-j{position:absolute;left:0;display:block;touch-action:pan-y}.vt-j>*{position:absolute;left:0;top:0;margin:0;white-space:nowrap;pointer-events:none}.vt-j img{transform-origin:50% 100%;filter:drop-shadow(0 2px 2px rgba(58,42,20,.3));-webkit-user-drag:none}' +
    '.vt-j u{border-radius:50%;background:radial-gradient(closest-side,rgba(70,48,18,.5),rgba(70,48,18,.2) 55%,rgba(70,48,18,0))}' +
    /* une date dont l'œuvre n'a pas d'image libre : son année, debout sur la vitre, dans les lettres du titre */
    '.vt-j i{font:400 34px/1 ' + CAS + ';font-style:normal;letter-spacing:.01em;font-variant-numeric:lining-nums;color:#BCA173;transform-origin:50% 100%}' +
    '.vt-y small,.vt-y b{pointer-events:none;opacity:0;visibility:hidden}.vt-y small{font:italic 400 16.5px/1 ' + GAR + ';color:#86591A}.vt-y b{font:400 19.5px/1 ' + CAS + ';letter-spacing:.015em;font-variant-numeric:lining-nums;color:#1E1711}.vt-y b s{text-decoration:none;font:400 .86em/1 ' + GAR + ';letter-spacing:0}' +
    /* le nom de l'époque qui vient, dans le verre, juste avant ses œuvres */
    'html.vt .vt-n{font:400 19px/1 ' + CAS + ';letter-spacing:.02em;color:#1E1711;opacity:0;visibility:hidden}.vt-e.te .vt-n{display:none!important}' +
    /* le nom de l'œuvre que l'on touche s'écrit sous elle, à la place des années ; elles s'en vont avant qu'il n'arrive, il s'en va avant qu'elles ne reviennent */
    '.vt-o{position:absolute;left:0;top:0;margin:0;pointer-events:none;white-space:nowrap;font:italic 400 17px/1 ' + GAR + ';color:#2A2119;opacity:0;transition:opacity .12s ease}.vt-e.nm>.vt-o{opacity:1;transition:opacity .26s ease .13s}.vt-o small{font-size:1em;margin-left:.5em;color:#86591A}' +
    /* les deux flèches */
    'html.vt .vt-f{position:absolute;top:0;width:36px;height:100%;opacity:.85;transition:opacity .3s}html.vt .vt-f::before{content:"";position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-5px 0 0 -7px;border:solid #5B4B36;border-width:1.3px 1.3px 0 0;transform:rotate(45deg);transition:border-color .3s}html.vt .vt-f.p::before{margin-left:-3px;transform:rotate(-135deg)}html.vt .vt-f:hover::before{border-color:#1E1711}html.vt .vt-f.bout{opacity:0;pointer-events:none}' +
    /* les deux actions, sur un seul verre */
    '.bd-im{position:fixed;z-index:1100;right:28px;top:26px;border-radius:30px;padding:5px;' + VC + '}html.imm .bd-im{display:none}.bd-im .zpil{position:static!important;transform:none!important;display:flex!important;align-items:center;gap:0}' +
    B('') + '{position:relative;isolation:auto;box-sizing:border-box;display:flex;align-items:center;justify-content:center;margin:0;border:0;opacity:1;transform:none;cursor:pointer;overflow:visible;white-space:nowrap;height:44px;padding:1px 26px 0 23px;border-radius:22px;font:500 13px/1 ' + OUT + ';letter-spacing:.15em;text-transform:uppercase;color:#1E1711;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;-webkit-tap-highlight-color:transparent;transition:color .3s,background-color .3s,opacity .6s}' +
    B(':hover') + '{color:#8A6224;background:none}html.vt .bd-im button.zim{padding:1px 25px 0;color:#F7F0E2;background:#211A14}html.vt .bd-im button.zim:hover{color:#fff;background:#4A3A28}html.vt .bd-im button.zvyb.zap{color:#8A6224;background:none;box-shadow:none;transform:none}.bd-im .zvyb svg{display:none}' +
    B(' kbd') + '{font:italic 400 15px/1 ' + GAR + ';letter-spacing:0;text-transform:none;color:inherit;background:none;border:0;box-shadow:none;padding:0;margin:-2px 0 0 .75em;opacity:.7}html.vt.zvoy .bd-im button.zim{display:none}html.vt.zvoy .bd-im button.zvyb{padding:1px 24px 0}' +
    /* « Sortir », et « Fermer » quand on regarde une œuvre de près (oeuvre.js) : le même verre, à la même place */
    B('', SEUL) + '{position:fixed;right:28px;top:26px;height:54px;padding:1px 28px 0;border-radius:27px;' + VC + '}' + B(':hover', SEUL) + '{' + VC + '}html.vt button.zso{display:none}html.vt.imm button.zso{display:flex}html.vt.imm.calme button.zso{opacity:0}' +
    'html.vt.nui .bd-im,html.vt.nui button.zso,html.vt.nui button.oex{' + VN + '}html.vt.nui .bd-im button.zvyb,html.vt.nui button.zso,html.vt.nui button.oex{color:#FBF5E9}html.vt.nui .bd-im button.zim{color:#1B1712;background:#F6EEDD}html.vt.nui .bd-im button.zim:hover{color:#1B1712;background:#fff}' +
    '@media (max-width:760px){.bd-im{right:12px;top:12px;padding:4px}' + B('') + '{height:36px;padding:1px 18px 0;font-size:11px;letter-spacing:.14em}html.vt .bd-im button.zim{padding:1px 18px 0}' + B('', SEUL) + '{right:12px;top:12px;height:44px;padding:1px 20px 0}}' +
    '@media (min-width:761px) and (max-width:1100px){' + B('', BO.slice(0, 2)) + '{height:40px;font-size:12px;letter-spacing:.13em;padding:1px 20px 0 18px}html.vt .bd-im button.zim{padding:1px 20px 0}}';
  d.head.appendChild(css);

  window.__socle = function (A) {
    var K = A.K, GL = K.querySelector('.dhv'), E = el('div', 'vt-e'), R = el('div', 'vt-b'), Y = el('div', 'vt-y'), OE = el('p', 'vt-o', '<span></span><small></small>'), IM = el('div', 'bd-im'),
      st0 = window.__zst(), D = window.__D || [], n = st0.k.length, NP = st0.it.length, NB = [], DT = [], NX = [], OB = [], PRE = [], PAR = [], X = [], OF = [],
      W = 0, HK = 60, HJ = 82, s = 1, tel = false, GA = 36, L0 = 0, L1 = 0, P = 88, N = 7, yB = 45, ck = '', nm = -2, cu = -1, ov = -1, off = null, va = 0, oav = 0, bouge = -1e4, gel = false, mx = 0, my = 0, dr = null, tn = null, tL = 0, tP = -1e4, t0 = 0, dt = 16, nu = false, NUIT = 171.75, wt = 0;
    K.appendChild(E); E.appendChild(R); E.appendChild(Y); E.appendChild(OE); d.body.appendChild(IM); A.pp(IM); E.setAttribute('role', 'group');
    st0.it.forEach(function (o, j) { if (PRE[o.k] == null) { PRE[o.k] = j; PAR[o.k] = 0; } PAR[o.k]++; });
    function nomEp(k) { var t = A.nom(k); return A.ord(t.charAt(0).toUpperCase() + t.slice(1)); }
    function an(j) { return String((D[st0.it[j].i] || {}).y || '').replace(/^-/, '\u2212'); }
    function nomDe(j) { var q = window.__zst(), c = q.cap && q.cap[q.it[j].i]; return c ? c[1] : ''; }
    st0.k.forEach(function (_, k) {
      var b = el('button', 'vt-k'), p = el('p', 'vt-d'), q = el('button', 'vt-n'); b.type = q.type = 'button'; b.onclick = q.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) vaEpoque(k); };
      E.appendChild(b); E.appendChild(p); if (k) Y.appendChild(q); NB.push(b); DT.push(p); NX.push(q);
    });
    /* les œuvres : les images de la scène, déjà là */
    st0.it.forEach(function (o, j) {
      var im = o.n.querySelector('img'), b = el('button', 'vt-j'), y = an(j), pl = o.pl || !im, u = el('u'), q = el(pl ? 'i' : 'img'); b.type = 'button'; b.setAttribute('aria-label', nomDe(j) + ', ' + y);
      if (pl) q.textContent = y; else { q.alt = ''; q.draggable = false; q.decoding = 'async'; q.src = im.getAttribute('src'); var f = q.src.split('/').pop().replace(/\.\w+$/, ''); b._a = AP[f.replace(/^c-/, '')] || [.02, .98]; }
      b._q = q; b._u = u; b._pl = pl; b._g = el('small'); b._n = el('b'); if (!pl) { b._g.textContent = y; b._n.innerHTML = y.replace('\u2212', '<s>\u2212</s>'); }
      b.appendChild(u); b.appendChild(q); Y.appendChild(b._g); Y.appendChild(b._n); R.appendChild(b); OB.push(b); b._e = b._h = b._o = 0;
      b.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) vaOeuvre(j); };
      b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') ov = j; }); b.addEventListener('pointerleave', function () { if (ov === j) ov = -1; });
      b.onfocus = function () { if (b.matches(':focus-visible')) ov = j; }; b.onblur = function () { if (ov === j) ov = -1; };
    });
    var FP = el('button', 'vt-f p'), FN = el('button', 'vt-f n'); [[FP, -1, 'Œuvres précédentes'], [FN, 1, 'Œuvres suivantes']].forEach(function (a) { a[0].type = 'button'; a[0].setAttribute('aria-label', a[2]); a[0].onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 400) page(a[1]); }; E.appendChild(a[0]); });

    /* ——— où l'on est ——— */
    function epo(z) { var q = window.__zst(), k = 0; while (k < n - 1 && z >= q.k[k + 1].z - .3) k++; return k; }
    /* le rang de l'œuvre où l'on est ; devant le titre d'une époque, la suite est déjà rangée sur sa première œuvre */
    function rang(z) {
      var q = window.__zst(), it = q.it, j, e; if (z <= it[0].z) return 0;
      for (j = 0; j < NP - 1; j++) if (z < it[j + 1].z) { e = it[j + 1].k !== it[j].k ? Math.min(it[j + 1].z, q.k[it[j + 1].k].z) : it[j + 1].z; return j + cl((z - it[j].z) / Math.max(.01, e - it[j].z), 0, 1); }
      return NP - 1;
    }
    function vaEpoque(k) { var q = window.__zst(); if (!q.k[k]) return; gel = true; tn = { j: PRE[k], k: k, z: q.k[k].z + .02, y: q.z, t: t0 }; A.va(tn.z); }
    function vaOeuvre(j) { var q = window.__zst(), o = q.it[j]; if (!o) return; gel = true; tn = { j: j, k: o.k, z: o.z, y: q.z, t: t0 }; A.va(o.z); }
    /* au téléphone, la première fois, une phrase dit comment voyager ; elle s'en va au premier pas */
    function invite(st) { var h = invite.h || (invite.h = d.querySelector('.zhi')); if (invite.f || !tel || (h && h.classList.contains('off')) || st.z > st.mn + 1.2) { invite.f = 1; return ''; } return A.mots().tel; }
    /* une flèche tourne la page : la suite des œuvres de l'époque, puis l'époque d'après */
    function page(v) {
      var j = Math.round(tn ? tn.j : va), k = st0.it[j].k, a = PRE[k], z = a + PAR[k] - 1, p = Math.max(1, N - 2), t;
      if (v > 0) { t = j + p; if (t > z) { if (k < n - 1) vaEpoque(k + 1); else vaOeuvre(NP - 1); } else vaOeuvre(t); }
      else if (j > a) vaOeuvre(Math.max(a, j - p)); else if (k) vaOeuvre(Math.max(PRE[k - 1], a - p)); else vaOeuvre(0);
    }
    /* les dates de chaque époque, celles du voyage lui-même (temps.js) ; l'Atlas écrit les siennes de la même façon */
    var BD = [[0, -3000], [-3000, 476], [476, 1492], [1492, 1600], [1600, 1715], [1715, 1789], [1789, 1914], [1910, 1940], [1945, 1975], [1975, 0]];
    function dates(k) { var b = BD[k], m = A.mots(), g = function (v) { return (v < 0 ? '\u2212' : '') + Math.abs(v); }; return !b[0] ? m.avt.replace('#', g(b[1])) : !b[1] ? m.dep.replace('#', g(b[0])) : g(b[0]) + ' \u2013 ' + g(b[1]); }
    function vers(v, c, tau) { return MO ? c : v + (c - v) * (1 - Math.exp(-dt / tau)); }
    function ligne(e) { var q = el('s', 'vt-s'); e.appendChild(q); var y = q.offsetTop + q.offsetHeight; e.removeChild(q); return y; }      // la ligne de base d'un mot, depuis le haut de sa boîte
    function larg(e) { return e.getBoundingClientRect().width; }
    function pose1(e, x, y) { e.style.left = x.toFixed(2) + 'px'; e.style.top = y.toFixed(2) + 'px'; }

    /* ——— la mise en place ——— */
    function cle() { return [innerWidth, innerHeight, K.clientWidth, A.mots().fri, d.fonts ? d.fonts.status : ''].join('|'); }
    /* la place du titre, et ce que les bijoux demandent au-dessus du verre ; w1 : la largeur du titre à 100 pixels */
    function gauche(t, b, w1) {
      var L = K.clientWidth, F; tel = t; W = L; s = t ? .62 : cl(Math.min(innerHeight / 1262, L / 1000), .62, 1.12);
      F = t ? Math.min(28, 54 * L / w1, innerHeight * .043) : cl(Math.min(innerHeight * .0476, L * .049), 30, 68); GA = t ? 14 : Math.round(36 * Math.max(.7, Math.min(1, L / 1100))); HJ = t ? cl(innerHeight * .068, 40, 50) : 82 * s; wt = F * w1 / 100;
      return { x: GA, corps: F, haut: HJ + (t ? 1 : 3) };
    }
    function plaque(p) { ck = ''; HK = tel ? 40 : Math.round(29 + 31 * s); return HK; }
    function pose() {
      var c = cle(), k, j, q, o, r, w, h, a, z, f, fa, x, tb, yo; if (c === ck || K.offsetParent === null) return; ck = c; nm = -2; off = null; W = K.clientWidth;
      oav = 0; tb = A.titreBoite().right - K.getBoundingClientRect().left; L0 = tb + (tel ? 10 : 34 + 22 * s); L1 = W - (tel ? 8 : 44); N = Math.max(1, tel ? Math.floor((L1 - L0) / 50) : Math.round((L1 - L0) / (88 * Math.max(.74, s)))); P = (L1 - L0) / N;
      yB = HK - (tel ? 12 : 9 + 6 * s); f = tel ? 17 : 14.5 + 9.5 * s; fa = tel ? 13.5 : 13 + 3.5 * s;
      /* l'époque et ses dates, sur la ligne des années, à l'aplomb du titre */
      NB.forEach(function (e, i) {
        e.innerHTML = nomEp(i); DT[i].innerHTML = dates(i); e.style.fontSize = f + 'px'; DT[i].style.fontSize = fa + 'px'; w = larg(e) + f * .5 + larg(DT[i]); h = (L0 - GA - (tel ? 6 : 30)) / w; if (h < 1) { e.style.fontSize = f * h + 'px'; DT[i].style.fontSize = fa * h + 'px'; }
        pose1(e, GA, yB - ligne(e)); pose1(DT[i], GA + larg(e) + f * .48, yB - ligne(DT[i]));
      });
      /* une œuvre par case, toutes les cases égales ; entre deux époques, une case pour le nom de celle qui vient (au téléphone, la place est aux bijoux : pas de case vide) ; au repos, rien n'est jamais à demi entré */
      for (j = 0; j < NP; j++) {
        q = OB[j]; o = st0.it[j]; k = o.k; X[j] = (tel ? j : j + k) * P;
        q.style.width = P.toFixed(2) + 'px'; q.style.height = (HJ + HK).toFixed(1) + 'px'; q.style.top = (-HJ).toFixed(1) + 'px'; q.style.left = (X[j] - P / 2).toFixed(2) + 'px'; yo = HJ + (tel ? 2 : 3);
        if (q._pl) { q._q.style.fontSize = Math.min(tel ? 19 : 32 * s, P / 2.75).toFixed(1) + 'px'; w = larg(q._q) / (q._s || 1); pose1(q._q, (P - w) / 2, HJ + 1 - ligne(q._q)); q._u.style.display = 'none'; }
        else {
          /* à surface égale : un diadème long, une fibule haute et une bague ont la même présence ; l'œuvre où l'on est grandit d'un huitième sans sortir de sa place */
          r = o.r ? 1 / o.r : 1; z = HJ / 1.13 - 2; w = Math.sqrt(HJ * HJ * .54 * r); if (w > P * .93 / 1.1) w = P * .93 / 1.1; h = w / r; if (h > z) { h = z; w = h * r; } if (w > P * .93 / 1.1) { w = P * .93 / 1.1; h = w / r; }
          q._q.style.width = w.toFixed(1) + 'px'; q._q.style.height = h.toFixed(1) + 'px'; pose1(q._q, (P - w) / 2, yo - h);
          a = q._a; z = Math.max((a[1] - a[0]) * w * 1.35 + 10 * s, 16 * s); q._u.style.width = z.toFixed(1) + 'px'; q._u.style.height = (8 * Math.max(.8, s)).toFixed(1) + 'px'; pose1(q._u, (P - w) / 2 + (a[0] + a[1]) / 2 * w - z / 2, yo - 5.5 * Math.max(.8, s));
          q._g.style.fontSize = fa + 'px'; q._n.style.fontSize = fa * 1.18 + 'px'; w = larg(q._n); if (w > P * .98) q._n.style.fontSize = (fa * 1.18 * P * .98 / w).toFixed(2) + 'px'; [q._g, q._n].forEach(function (e) { pose1(e, X[j] - larg(e) / 2, yB - ligne(e)); });
        }
        q._s = 0; q._l = q._pl ? 0 : larg(q._n);
        if (!tel && j && j === PRE[k]) { a = NX[k]; a.innerHTML = nomEp(k); z = tel ? 13.5 : 13 + 6 * s; a.style.fontSize = z + 'px'; w = larg(a); r = 2 * P - (OB[j - 1]._l + q._l) / 2 - (tel ? 26 : 18); if (w > r) { a.style.fontSize = (z * r / w).toFixed(2) + 'px'; w = larg(a); } a._l = w / 2; a._x = X[j] - P + (OB[j - 1]._l - q._l) / 4; pose1(a, a._x - a._l, yB - ligne(a)); a._o = 0; }
      }
      /* la place de la suite pour chaque œuvre : une époque commence toujours au bord ; l'œuvre où l'on est passe ensuite au deuxième rang, et la suite glisse ; à la fin, elle s'arrête sur la dernière */
      c = N > 2 ? 1 : 0; for (j = 0; j < NP; j++) { k = st0.it[j].k; OF[j] = Math.min(X[j] - L0 - (Math.min(j - PRE[k], c) + .5) * P, X[NP - 1] + P / 2 - L1); }
      E.classList.toggle('te', tel); FP.style.display = FN.style.display = tel ? 'none' : ''; FP.style.left = (L0 - 38).toFixed(1) + 'px'; FN.style.left = (W - 42) + 'px'; [FP, FN].forEach(function (e) { e.style.height = (2 * (HK - yB) + 12) + 'px'; e.style.top = (yB - (HK - yB) - 11) + 'px'; });
    }
    function ofs(v) { var a = Math.floor(cl(v, 0, NP - 1)), b = Math.min(NP - 1, a + 1); return OF[a] + (OF[b] - OF[a]) * (v - a); }
    function pres(o) { var b = 0, e = 1e9, j, r; for (j = 0; j < NP; j++) { r = Math.abs(OF[j] - o); if (r < e - .5) { e = r; b = j; } } return b; }

    /* la part visible d'une case, qui suit ce qu'elle doit être ; et ce que l'on règle d'un mot ou d'une image, seulement quand il change */
    function la(q, x) { var b = Math.min(cl((x - L0) / (P * .36), 0, 1), cl((L1 - x) / (P * .36), 0, 1)), o = Math.min(b, vers(q._o, b < 1 ? 0 : 1, b < 1 ? 60 : 90)); return q._o = o < .01 ? 0 : o > .99 ? 1 : o; }
    function mot(e, o) { o = o.toFixed(2); if (e._v !== o) { e._v = o; e.style.opacity = o; e.style.visibility = o > 0 ? 'visible' : 'hidden'; } }
    function suit(st) {
      var j, k, q, x, o, e, h, c, v, w;
      /* la place du verre d'en haut, relue de temps en temps : aucune œuvre ne s'arrête derrière lui (temps.js) */
      if (t0 - tP > 400) { tP = t0; q = IM.getBoundingClientRect(); if (q.width) window.ZPLA = [q.left - 12, q.bottom + (tel ? 8 : 14)]; }
      /* lâchée ou touchée, la suite attend le paysage là où on l'a menée ; s'il s'arrête en route, elle le rejoint */
      if (tn) { if (Math.abs(st.z - tn.y) > .002) { tn.y = st.z; tn.t = t0; } if (Math.abs(st.z - tn.z) < .1 || t0 - tn.t > 700) tn = null; }
      v = dr && dr.on ? pres(dr.o) : tn ? tn.j : rang(st.z); va = v; x = dr && dr.on ? dr.o : ofs(v); if (off === null || dr && dr.on) off = x; else { off = vers(off, x, 130); if (Math.abs(off - x) < .05) off = x; }
      c = dr && dr.on ? st0.it[v].k : tn ? tn.k : epo(st.z);
      if (c !== cu) { cu = c; for (k = 0; k < n; k++) { NB[k].classList.toggle('la', k === c); DT[k].classList.toggle('la', k === c); } }
      q = 'translate3d(' + (-off).toFixed(2) + 'px,0,0)'; if (R._t !== q) { R._t = q; R.style.transform = Y.style.transform = q; }
      /* une case entière est là, ou n'y est pas : elle arrive et s'en va d'un souffle, jamais coupée au bord */
      if (Math.abs(off - oav) > .03 * dt) bouge = t0; oav = off; w = gel || t0 - bouge < 120 ? -1 : ov;
      for (j = 0; j < NP; j++) {
        q = OB[j]; o = la(q, X[j] - off); mot(q, o); e = q._e = o ? vers(q._e, cl(1 - Math.abs(j - v), 0, 1), 80) : 0; h = q._h = o ? vers(q._h, w === j ? 1 : 0, 80) : 0;
        if (o) { x = 1 + .13 * Math.max(sm(.2, 1, e), sm(0, 1, h) * .8); if (Math.abs(x - q._s) > .0006) { q._s = x; q._q.style.transform = 'scale(' + x.toFixed(4) + ')'; } }
        if (!q._pl) { mot(q._g, o * (1 - sm(.5, .7, e))); mot(q._n, o * sm(.72, .92, e)); }
      }
      for (k = 1; k < n && !tel; k++) { q = NX[k]; x = q._x - off; mot(q, la(q, x)); if (q._o) { x = 'translateX(' + (cl(x, L0 + q._l - 4, Math.max(L0 + q._l - 4, L1 + (tel ? -3 : 2) - q._l)) - x).toFixed(1) + 'px)'; if (q._t !== x) { q._t = x; q.style.transform = x; } } }
      FP.classList.toggle('bout', v < .5); FN.classList.toggle('bout', v > NP - 1.5);
      /* sous la main, le nom ; sans la main, celui d'une date dont l'œuvre n'a pas d'image, quand on est devant elle */
      j = Math.round(v); sous(invite(st) ? -3 : w >= 0 && OB[w]._o > .6 ? w : OB[j]._pl && OB[j]._e > .8 && !(dr && dr.on) ? j : -1);
    }
    function sous(j) {
      if (j >= 0 && !nomDe(j)) j = -1; if (j === nm) return; if (j !== -1) {
        var z = tel ? 13.5 : 13 + 4 * s, l = tel ? GA + larg(NB[cu]) + 12 : L0 - 4, r = L1 + (tel ? -3 : 2), w, sa = j < 0 || OB[j]._pl; OE.firstChild.textContent = j < 0 ? A.mots().tel : nomDe(j); OE.lastChild.textContent = sa ? '' : an(j); OE.lastChild.style.display = sa ? 'none' : ''; OE.style.fontSize = z + 'px'; w = larg(OE);
        if (w > r - l) { z = Math.max(tel ? 11 : 12.5, z * (r - l) / w); OE.style.fontSize = z.toFixed(2) + 'px'; w = larg(OE); }
        /* encore trop long, sur un téléphone : le nom sans son lieu d'origine */
        if (w > r - l && /,/.test(OE.firstChild.textContent)) { OE.firstChild.textContent = nomDe(j).split(',')[0]; w = larg(OE); }
        pose1(OE, cl((j < 0 ? L1 : X[j] - ofs(va)) - w / 2, l, Math.max(l, r - w)), yB - ligne(OE));
      }
      nm = j; E.classList.toggle('nm', j !== -1);
    }

    /* ——— la main : elle tire la suite, qui continue un peu sur sa lancée ——— */
    function prend(x) { dr = { x: x, o0: off, o: off, on: false, v: 0, xa: x, ta: performance.now() }; }
    function tire(x) { var t = performance.now(), e = t - dr.ta; if (Math.abs(x - dr.x) > 5) dr.on = true; if (e > 0) { dr.v += ((x - dr.xa) / e - dr.v) * Math.min(1, e / 50); dr.xa = x; dr.ta = t; } dr.o = cl(dr.o0 - (x - dr.x), OF[0] - 40, OF[NP - 1] + 40); }
    function lache(non) { if (!dr) return; var o = dr; dr = null; if (!non && o.on) { tL = Date.now(); if (performance.now() - o.ta > 90) o.v = 0; vaOeuvre(pres(o.o - o.v * 260)); } }
    function px(e) { return e.clientX - K.getBoundingClientRect().left; }
    K.addEventListener('pointerdown', function (e) { if (e.button || off === null) return; prend(px(e)); dr.id = e.pointerId; });
    K.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) > 3) { mx = e.clientX; my = e.clientY; gel = false; } if (!dr) return; tire(px(e)); if (dr.on && !dr.cap) { dr.cap = 1; ov = -1; try { K.setPointerCapture(dr.id); } catch (_) { } } });
    K.addEventListener('pointerup', function () { lache(); }); K.addEventListener('pointercancel', function () { lache(true); }); K.addEventListener('pointerleave', function () { if (dr && !dr.on) dr = null; });
    K.addEventListener('click', function (e) { e.stopPropagation(); });
    /* au téléphone, la page garde le doigt, pour défiler librement : elle nous passe un simple toucher (un clic) et, par __verre, le glissé commencé sur la vitre ou sur les bijoux */
    window.__verre = function (t, x, y) {
      if (K.offsetParent === null || off === null) return false; var r = K.getBoundingClientRect();
      if (t === 'pris') { if (x < r.left || x > r.right || y < r.top - HJ || y > r.bottom) return false; prend(x - r.left); return true; }
      if (dr) { if (t === 'tire') tire(x - r.left); else if (t === 'leve' && dr.on) lache(); else dr = null; } return true;
    };
    return { plaque: plaque, gauche: gauche, mots: function () { return ''; }, pose: pose, titre: function () { ck = ''; nm = -2; },
      suit: function (st, t) { dt = MO ? 1e4 : cl(t - t0, 0, 70) || 0; t0 = t; var u = st.z > NUIT; if (u !== nu) { nu = u; de.classList.toggle('nui', u); }
        /* en immersion, aucune œuvre ne s'arrête derrière « Sortir » */
        if (t - tP > 400 && de.classList.contains('imm')) { tP = t; var so = d.querySelector('button.zso'), r = so && so.getBoundingClientRect(); if (r && r.width) window.ZPLA = [r.left - 12, r.bottom + (innerWidth <= 760 ? 8 : 14)]; }
        if (K.offsetParent !== null) { if (ck && cle() === ck) suit(st); else pose(); } } };
  };
})();
