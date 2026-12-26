/* The Art of Adornment · Le Fil des âges : LA FRISE SUR VERRE, au pied du paysage (?so=1, 2 ou 3 ; sans ce paramètre, rien ne change).
   26 décembre 2026, Laura-Rachel : « il faut impérativement garder la frise élégante sur verre », puis, devant trois plaques biseautées : « propose plus élégant ».
   Une seule vitre, nue, d'un bord à l'autre : ni biseau, ni perle, ni fil. Le paysage se prolonge derrière elle ; il s'y voit un peu agrandi, comme à travers un verre épais (decors.js, ZVITRE).
   Seule son arête polie prend la lumière, et un éclat y avance avec le voyage. Sur le verre, rien que des mots : le titre, les dix époques, leurs dates.
   1 : LE VERRE CLAIR. Les époques d'une seule écriture ; celle où l'on est, ou celle que l'on montre, grandit, et ses voisines avec elle, comme une onde.
   2 : LE GRAND TITRE. Le titre au milieu, en grand ; dessous, les dix époques et toutes leurs dates.
   3 : LE VERRE DE NUIT. La même vitre, d'un bleu de nuit, aux lettres claires et or.
   habillage.js garde la main sur la scène ; il appelle pose() (mise en place), suit() (à chaque image) et titre() (autre langue). */
(function () {
  'use strict';
  var SO = +((location.search.match(/[?&]so=([1-3])/) || [])[1] || 0); if (!SO || !/[?&]hb=8/.test(location.search)) return;
  var d = document, de = d.documentElement, GAR = '"EB Garamond","Noto Serif SC",Georgia,serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif', BOD = '"Bodoni Moda","EB Garamond",serif',
    CJK = '"Noto Serif SC","Songti SC","STSong","Source Han Serif SC","SimSun",serif', MO = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var GT = SO === 2, NUI = SO === 3, LOUPE = 1.22;      // LOUPE : de combien le verre agrandit ce qui est derrière lui
  function el(t, c, h) { var e = d.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sm(a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function mi(a, b, t) { return a + (b - a) * t; }
  de.classList.add('so', 'so' + SO);
  /* les boutons de verre : « Voir en immersion », « Reprendre la revue », « Sortir », et « Fermer » quand on regarde une œuvre de près (oeuvre.js) */
  function BV(q, h) { return ['.bd-im button.zim', '.bd-im button.zvyb', 'button.zso', 'button.oex'].map(function (b) { return 'html.so' + (h || '') + ' ' + b + q; }).join(','); }
  /* l'arête polie : un trait de lumière, l'épaisseur du verre, et l'ombre fine où la face commence ; e, son épaisseur ; c, m, o : la lumière, le verre, l'ombre */
  function arete(e, c, m, o) { return 'linear-gradient(180deg,rgba(' + c + ') 0,rgba(' + c + ') 1.2px,rgba(' + m[0] + ') 1.2px,rgba(' + m[1] + ') ' + e + 'px,rgba(' + o[0] + ') ' + e + 'px,rgba(' + o[1] + ') ' + (e + 2) + 'px,rgba(' + o[2] + ') ' + (e + 4) + 'px)'; }
  var AC = ['255,255,255,.98', ['255,255,255,.55', '255,255,255,.28'], ['60,42,16,.28', '60,42,16,.06', '60,42,16,0']], AN3 = ['232,240,255,.9', ['176,197,238,.42', '176,197,238,.2'], ['0,0,0,.45', '0,0,0,.12', '0,0,0,0']];
  var FLT = NUI ? 'blur(1.7px) saturate(.7)' : 'blur(1.7px) brightness(1.05) saturate(1.05)', VOI = NUI ? 'linear-gradient(180deg,rgba(17,27,54,.82),rgba(10,17,38,.9))' : 'linear-gradient(180deg,rgba(255,252,244,.26) 0,rgba(255,252,244,.14) 60%,rgba(255,252,244,.26) 100%)';
  /* le petit verre d'en haut est posé tantôt sur un ciel pâle, tantôt sur un feuillage sombre : il rapproche les tons de ce qu'il couvre, sans jamais blanchir ; un reflet le traverse */
  var CLA = 'blur(2.4px) contrast(.5) brightness(1.3) saturate(1.5)', LUI = 'linear-gradient(112deg,rgba(255,255,255,0) 52%,rgba(255,255,255,.42) 52.4%,rgba(255,255,255,.08) 74%,rgba(255,255,255,0) 74.4%)';
  var css = el('style'); css.textContent =
    'html.so.nx[data-dh="8"] .dhb{padding:0!important;background:none!important}html.so .dhb>.dhG,html.so .dhb>.hbk,html.so .dhb>.dhn,html.so .dhb>.dhpb,html.so .dhb>.dhl{display:none!important}' +
    '.bd{--e:' + (NUI ? '#FBF5E8' : '#1E1711') + ';--o:' + (NUI ? '#E3C485' : '#74490F') + ';--t:' + (NUI ? '#E3C485' : '#1E1711') + ';position:relative;width:100%;color:var(--e);cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    /* la vitre : ce qui est derrière, un peu agrandi (les pièces du décor ; le sol l'est par le paysage lui-même), puis le verre, son reflet, son arête et l'éclat qui y court */
    '.bd-v{position:absolute;inset:0;overflow:hidden;pointer-events:none}.bd-m{position:absolute;left:0;bottom:0;width:100%;transform-origin:50% 100%;transform:scale(' + LOUPE + ')}' +
    '.bd-m div{position:absolute;left:0;top:0;transform-origin:0 0;visibility:hidden}.bd-m img{position:absolute;left:0;top:0;width:100%;height:100%;display:block}.bd-m .r img{transform:scaleX(-1)}.bd-m i{display:none}' +
    '.bd-p{position:absolute;inset:0;-webkit-backdrop-filter:' + FLT + ';backdrop-filter:' + FLT + ';background:' + VOI + '}' +
    '.bd-r{position:absolute;left:0;top:7px;bottom:0;width:230px;opacity:' + (NUI ? .5 : 1) + ';transform:translate3d(-400px,0,0)}.bd-r::before{content:"";position:absolute;inset:0;transform:skewX(-22deg);background:linear-gradient(90deg,rgba(255,255,255,0) 0,rgba(255,255,255,.24) .5%,rgba(255,255,255,.05) 66%,rgba(255,255,255,0) 66.4%,rgba(255,255,255,0) 75%,rgba(255,255,255,.15) 75.5%,rgba(255,255,255,.03) 99.5%,rgba(255,255,255,0) 100%)}' +
    '.bd-e{position:absolute;left:0;right:0;top:0;height:14px;background:' + arete(7, AC[0], AC[1], AC[2]) + '}html.so3 .bd-e{background:' + arete(7, AN3[0], AN3[1], AN3[2]) + '}' +
    '.bd-g{position:absolute;left:-260px;top:0;width:520px;height:7px;background:radial-gradient(50% 130% at 50% 0,rgba(255,255,255,1) 0,rgba(255,255,255,.92) 22%,rgba(255,255,255,0) 100%)}html.so3 .bd-g{background:radial-gradient(50% 130% at 50% 0,rgba(255,250,236,1) 0,rgba(255,240,208,.78) 22%,rgba(200,214,248,0) 100%)}' +
    /* le titre, à la manière du logo */
    '.bd-t{position:absolute;left:0;top:0;margin:0;white-space:nowrap;font:400 60px/1 ' + CAS + ';letter-spacing:.03em;color:var(--t);pointer-events:none}' +
    '.bd-t i{font-family:' + BOD + ';font-style:italic;font-size:.9em;letter-spacing:0;margin:0 .05em}.bd-t em{font-family:' + BOD + ';font-style:italic;font-size:.95em;letter-spacing:.02em}.bd-t.cj{font-family:' + CJK + '}' +
    '.bd-t s,.bd-s{display:inline-block;width:0;height:0;vertical-align:baseline;text-decoration:none}' +
    /* l'année où l'on est ; à sa gauche, au départ, comment voyager, puis, pendant que l'on tire la frise, l'œuvre que l'on atteint */
    '.bd-a,.bd-o{position:absolute;margin:0;white-space:nowrap;pointer-events:none}.bd-a{font:400 28px/1 ' + CAS + ';letter-spacing:.02em;color:var(--t);transition:opacity .4s}.bd-a small{font:italic 400 .66em/1 ' + GAR + ';letter-spacing:0;margin-left:.1em}.bd-o{font:italic 400 19px/1 ' + GAR + ';color:var(--o);transition:opacity .35s}' +
    '.bd sup{font-size:.58em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;margin:0 .06em 0 .02em}' +
    /* les époques et leurs dates */
    '.bd-f{position:absolute;inset:0;overflow:hidden}.bd-f.gl{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30px,#000 calc(100% - 30px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 30px,#000 calc(100% - 30px),transparent 100%)}' +
    '.bd-f button{position:absolute;left:0;top:0;margin:0;border:0;padding:0;background:none;cursor:pointer;white-space:nowrap;color:var(--e);transform-origin:0 0;-webkit-tap-highlight-color:transparent;font:' + (SO === 1 ? 'italic 400 56px/1 ' + GAR : '400 52px/1 ' + CAS) + ';letter-spacing:' + (SO === 1 ? '-.002em' : '.012em') + '}' +
    '.bd-f button::after{content:"";position:absolute;inset:-.5em -.16em -.7em}.bd-f button:focus{outline:none}.bd-f button:focus-visible{outline:1px solid var(--o);outline-offset:.2em}' +
    '.bd-d{position:absolute;left:0;top:0;margin:0;white-space:nowrap;pointer-events:none;font:italic 400 17px/1 ' + GAR + ';color:var(--o)}' +
    /* la vue immersive : la même vitre, en petit, dans le paysage, en haut à droite ; pendant le voyage à la molette, elle rend la page ; en immersion, à la même place, elle en fait sortir */
    '.bd-im{position:fixed;z-index:1100;right:34px;top:30px}html.imm .bd-im{display:none}.bd-im .zpil{position:static!important;transform:none!important;display:block!important}' +
    BV('') + '{position:relative;isolation:isolate;display:block;box-sizing:border-box;margin:0;opacity:1;transform:none;cursor:pointer;overflow:visible;font:400 24px/1 ' + CAS + ';letter-spacing:.02em;text-transform:none;white-space:nowrap;-webkit-text-stroke:.25px;padding:25px 30px 21px;border:0;border-radius:0;-webkit-tap-highlight-color:transparent;transition:color .5s,opacity .6s;' +
    (NUI ? 'color:#FBF5E8;background:linear-gradient(180deg,rgba(17,27,54,.8),rgba(10,17,38,.88));-webkit-backdrop-filter:blur(2.4px) saturate(.7);backdrop-filter:blur(2.4px) saturate(.7);box-shadow:0 16px 26px -14px rgba(10,16,34,.6)}'
      : 'color:#1E1711;background:' + LUI + ',linear-gradient(180deg,rgba(255,252,244,.2),rgba(255,252,244,.1) 60%,rgba(255,252,244,.2));-webkit-backdrop-filter:' + CLA + ';backdrop-filter:' + CLA + ';box-shadow:0 16px 26px -14px rgba(60,42,16,.55)}') +
    BV('::before') + '{content:"";position:absolute;left:0;right:0;top:0;height:11px;pointer-events:none;background:' + (NUI ? arete(6, AN3[0], AN3[1], AN3[2]) : arete(6, AC[0], AC[1], AC[2])) + '}' +
    /* au survol, l'éclat court sur l'arête, et le verre s'éclaire */
    BV('::after') + '{content:"";position:absolute;left:0;right:0;top:0;height:6px;pointer-events:none;opacity:0;background:radial-gradient(50% 130% at 50% 0,#fff 0,rgba(255,255,255,.9) 24%,rgba(255,255,255,0) 100%);transition:opacity .4s}' + BV(':hover::after') + '{opacity:1}' +
    BV(':hover') + (NUI ? '{color:#fff!important;background:linear-gradient(180deg,rgba(30,45,86,.82),rgba(16,26,56,.9))!important}' : '{color:#120C07!important;background:' + LUI + ',linear-gradient(180deg,rgba(255,252,244,.46),rgba(255,252,244,.34) 60%,rgba(255,252,244,.46))!important}') +
    /* la nuit étoilée de la dernière époque : le petit verre s'assombrit avec le ciel */
    (NUI ? '' : BV('', '.nui') + '{color:#FBF5E9;background:linear-gradient(112deg,rgba(236,242,255,0) 52%,rgba(236,242,255,.16) 52.4%,rgba(236,242,255,.03) 74%,rgba(236,242,255,0) 74.4%),rgba(20,32,68,.5);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px)}' + BV(':hover', '.nui') + '{color:#fff!important;background:rgba(44,60,108,.6)!important}') +
    BV(' kbd') + '{font:italic 400 17px/1 ' + GAR + ';letter-spacing:0;text-transform:none;color:inherit;background:none;border:0;box-shadow:none;padding:0;margin:0 0 0 .7em;opacity:.7;-webkit-text-stroke:0}' +
    'html.so .bd-im button.zvyb,.bd-im .zvyb svg{display:none}html.so.zvoy .bd-im button.zvyb{display:block}html.so.zvoy .bd-im button.zim{display:none}' +
    'html.so button.zso,html.so button.oex{position:fixed;right:34px;top:30px}html.so button.zso{display:none}html.so.imm button.zso{display:block}html.so.imm.calme button.zso{opacity:0}' +
    '@media (max-width:760px){.bd-im{right:12px;top:12px}' + BV('') + '{font-size:18.5px;padding:18px 19px 15px}html.so button.zso,html.so button.oex{right:12px;top:12px}.bd-g{left:-150px;width:300px}.bd-r{width:120px}}';
  d.head.appendChild(css);

  window.__socle = function (A) {
    var R = el('div', 'bd zlnv'), VT = el('div', 'bd-v', '<div class="bd-m"></div><div class="bd-p"></div><div class="bd-r"></div><div class="bd-e"></div><div class="bd-g"></div>'), BO = VT.children[0], RE = VT.children[2], EC = VT.children[4],
      T = el('h2', 'bd-t'), AN = el('p', 'bd-a'), OE = el('p', 'bd-o'), FR = el('div', 'bd-f'), IM = el('div', 'bd-im'),
      st0 = window.__zst(), n = st0.k.length, NP = st0.it.length, PRE = [], PAR = [], noms = [], NB = [], DT = [], tel = false, bas = false, on = !GT, W = 0, hP = 0, xP = 48, G = 56, g0 = 18.5, y1 = 0, y2 = 0, yT = 0, f1 = 1,
      WN = [], WD = [], HN = 11, HD = 13, SZ = [], PO = [], XL = [], WW = [], gx = -1, uu = -1, off = 0, gl = false, he = -1, hf = 0, sx = -1, dr = null, tn = null, tL = 0, tP = -1e4, pk = '', dt = 16, t0 = 0, dk = '', oe = null, ae = null, lu = -1, nu = false, NUIT = 171.75, k0, i;
    for (i = 0; i < n; i++) { k0 = A.nom(i); noms.push(k0.charAt(0).toUpperCase() + k0.slice(1)); PAR.push(0); PRE.push(-1); } st0.it.forEach(function (o, j) { if (PRE[o.k] < 0) PRE[o.k] = j; PAR[o.k]++; });
    R.appendChild(VT); R.appendChild(T); R.appendChild(OE); R.appendChild(AN); R.appendChild(FR); A.bb.appendChild(R); d.body.appendChild(IM); A.pp(IM); FR.setAttribute('role', 'group');
    noms.forEach(function (t, k) { var b = el('button', '', A.ord(t)), p = el('p', 'bd-d'); b.type = 'button'; b.onclick = function (e) { e.stopPropagation(); if (Date.now() - tL > 500) vaEpoque(k); }; b.onfocus = function () { if (b.matches && b.matches(':focus-visible')) { he = k; fo = k; } }; b.onblur = function () { fo = -1; }; FR.appendChild(b); FR.appendChild(p); NB.push(b); DT.push(p); });
    var fo = -1;

    /* ——— le titre, comme le logo : « THE ART of ADORNMENT » ——— */
    function morceaux(t) {
      if (/[\u2e80-\u9fff\uf900-\ufaff]/.test(t)) return [['c', t]];
      var P = []; t.split(' ').forEach(function (m, j) {
        if (j) P.push(['', ' ']); if (/^(des|du|de|of|dei|della|degli)$/i.test(m)) { P.push(['i', m.toLowerCase()]); return; }
        m = m.toUpperCase(); if (/^[AÂÀ]/.test(m)) { P.push(['em', m[0]]); m = m.slice(1); } P.push(['', m]);
      }); return P;
    }
    function ecritTitre(e) { var P = morceaux(A.titre()); e.innerHTML = P.map(function (p) { return p[0] && p[0] !== 'c' ? '<' + p[0] + '>' + p[1] + '</' + p[0] + '>' : p[1]; }).join('') + '<s></s>'; e.classList.toggle('cj', P[0][0] === 'c'); }
    /* le met à la taille f, la ligne de base en y, à partir de x (ou centré sur x) */
    function metTitre(e, f, x, y, c) { e.style.fontSize = f + 'px'; e.style.left = e.style.top = '0px'; var r = e.getBoundingClientRect(), b = e.lastChild.getBoundingClientRect().bottom - r.top; e.style.left = Math.round(c ? x - r.width / 2 : x) + 'px'; e.style.top = (y - b).toFixed(1) + 'px'; return r.width; }
    function ligne(e) { var q = el('s', 'bd-s'); e.appendChild(q); var y = q.offsetTop + q.offsetHeight; e.removeChild(q); return y; }      // la ligne de base d'un mot, depuis le haut de sa boîte
    function surLigne(e, y) { e.style.top = '0px'; e.style.top = (y - ligne(e)).toFixed(1) + 'px'; }

    /* ——— où l'on est ——— */
    function bornes(k) { var s = window.__zst(); return [k ? s.k[k].z - .3 : s.mn, k < n - 1 ? s.k[k + 1].z - .3 : 181.1]; }
    function epo(z) { var s = window.__zst(), k = 0; while (k < n - 1 && z >= s.k[k + 1].z - .3) k++; return k; }
    /* l'époque ouverte, en continu : la suivante grandit pendant que la précédente se referme, dans l'intervalle vide entre les deux */
    function ouv(z) { var k = epo(z), b = bornes(k); return k < n - 1 ? k + sm(b[1] - 2.6, b[1], z) : k; }
    function rang(z) { var it = window.__zst().it, m = it.length, j; if (z <= it[0].z) return 0; for (j = 0; j < m - 1; j++) if (z < it[j + 1].z) return j + (z - it[j].z) / Math.max(.01, it[j + 1].z - it[j].z); return m - 1; }
    function vaEpoque(k) { var s = window.__zst(); if (!s.k[k]) return; tn = { f: -1, k: k, z: s.k[k].z + .02, y: s.z, t: t0 }; A.va(tn.z); }
    function an(v) { v = Math.round(v || 0); var m = v < 0 ? A.mots().av : v < 1000 ? A.mots().ap : ''; return A.mil(Math.abs(v)) + (m ? ' <small>' + m + '</small>' : ''); }
    function anDe(j) { var s = window.__zst(), y = String((window.__D[s.it[j].i] || {}).y || '').replace(/[\u2212\u2013-]/, '-').replace(/[^\d-]/g, ''); return parseInt(y, 10) || 0; }
    /* arrêté devant une œuvre ou au seuil d'une époque, l'année est la leur, au chiffre près : le défilement s'arrête au point d'écran le plus proche, et l'année qui court tombait un an ou deux à côté de la date gravée au sol */
    function annee(st) {
      var j = Math.round(rang(st.z)), e = Math.abs(st.it[j].z - st.z), k = epo(st.z), f = k ? Math.abs(st.k[k].z - st.z) : 9;
      return e < .15 ? mi(anDe(j), st.yr, sm(.03, .15, e)) : f < .2 ? mi(BD[k][0], st.yr, sm(.05, .2, f)) : st.yr;
    }
    function nomDe(j) { var s = window.__zst(), c = s.cap && s.cap[s.it[j].i]; return c ? c[1] : ''; }
    /* la première fois, une phrase dit comment voyager ; elle s'en va au premier pas */
    function invite(st) { var h = invite.h || (invite.h = d.querySelector('.zhi')); if (invite.f || (h && h.classList.contains('off')) || st.z > st.mn + 1.2) { invite.f = 1; return ''; } return A.mots()[tel ? 'tel' : 'fri']; }
    /* les dates de chaque époque, celles du voyage lui-même (temps.js) ; l'Atlas écrit les siennes de la même façon */
    var BD = [[0, -3000], [-3000, 476], [476, 1492], [1492, 1600], [1600, 1715], [1715, 1789], [1789, 1914], [1910, 1940], [1945, 1975], [1975, 0]];
    function dates(k) { var b = BD[k], m = A.mots(), g = function (v) { return (v < 0 ? '\u2212' : '') + Math.abs(v); }; return !b[0] ? m.avt.replace('#', g(b[1])) : !b[1] ? m.dep.replace('#', g(b[0])) : g(b[0]) + ' \u2013 ' + g(b[1]); }
    function vers(v, c, tau) { return MO ? c : v + (c - v) * (1 - Math.exp(-dt / tau)); }

    /* ——— la mise en place ——— */
    function cle() { return [A.titre(), innerWidth, innerHeight, d.fonts ? d.fonts.status : ''].join('|'); }
    function pose() {
      var H = innerHeight, k = cle(), f, ft, lt, j, m, q; if (k === pk || R.offsetParent === null) return; pk = k; W = innerWidth;      // cachée (en immersion), la frise ne se mesure pas : elle se remettra en place en revenant
      tel = W <= 760; bas = !tel && H <= 800; on = !GT || tel; R.classList.toggle('tel', tel); f = cl(W / 1336, .8, 1.14); xP = tel ? 20 : Math.round(cl(W * .036, 30, 62));
      hP = GT ? (tel ? 126 : bas ? 130 : 154) : tel ? 118 : bas ? 128 : 150; R.style.height = hP + 'px'; BO.style.height = H + 'px'; window.ZVITRE = { h: hP, m: LOUPE, boite: BO };
      /* le titre, et l'année sur la même ligne */
      ecritTitre(T); ft = GT ? (tel ? 28 : (bas ? 37 : 44) * Math.min(f, 1.08)) : tel ? 21 : (bas ? 25 : 29) * Math.min(f, 1.08); yT = GT ? (tel ? 42 : bas ? 51 : 62) : tel ? 36 : bas ? 41 : 49; T.style.fontSize = '100px'; lt = T.getBoundingClientRect().width / 100;
      ft = Math.min(ft, (GT ? W - 2 * xP : tel ? W * .56 : W * .4) / lt); metTitre(T, ft, GT ? W / 2 : xP - ft * .03, yT, GT);
      AN.style.fontSize = (GT ? (tel ? 18 : 24) : ft * .96) + 'px'; AN.style.right = xP + 'px'; AN.innerHTML = an(-142000); if (tel && !GT) { m = W - 2 * xP - T.offsetWidth - 16; q = AN.offsetWidth; if (q > m) AN.style.fontSize = (ft * .96 * m / q).toFixed(2) + 'px'; } surLigne(AN, yT); OE.style.fontSize = (bas ? 17 : 19) + 'px'; OE.textContent = 'x'; surLigne(OE, yT); OE.style.display = tel ? 'none' : ''; oe = ae = null;
      /* les époques : la taille des mots, celle de l'époque ouverte ; jamais plus que la vitre n'en peut porter */
      G = on ? (tel ? (GT ? 27 : 39) : (bas ? 44 : SO === 1 ? 53 : 50) * f) : 20.5 * f; g0 = on ? (tel ? 18 : (bas ? 16.5 : 18.6) * f) : G;
      NB.forEach(function (b, j) { b.innerHTML = A.ord(noms[j]); b.style.fontSize = G + 'px'; DT[j].innerHTML = tel && !j && invite(window.__zst()) ? A.mots().tel.toLowerCase() : dates(j); DT[j].style.fontSize = (tel ? 16 : on ? 17 * Math.min(f, 1.06) : 15.5 * f) + 'px'; DT[j]._i = tel && !j && !!invite(window.__zst()); });
      HN = ligne(NB[0]); HD = ligne(DT[0]); WN = NB.map(function (b) { return b.offsetWidth; }); WD = DT.map(function (b) { return b.offsetWidth; });
      y1 = GT ? (tel ? 82 : bas ? 90 : 107) : tel ? 80 : bas ? 89 : 105.5; y2 = GT ? (tel ? 105 : bas ? 111 : 130) : tel ? 102 : bas ? 111 : 131; f1 = 1;
      if (!tel) { for (j = 0, m = 0; j < n; j++) { q = largeur(j); m = Math.max(m, q); } f1 = Math.min(1, (W - 2 * xP) / m); }
      dk = ''; uu = gx = -1;
      /* la place qu'il faut, l'époque u ouverte, avec les intervalles les plus serrés */
      function largeur(u) { var s = 0, a = 0, k, p; for (k = 0; k < n; k++) { p = on ? g0 + (G - g0) * onde(k - u) : g0; s += Math.max(WN[k] * p / G, on ? 0 : WD[k]) + (k ? 1.12 * Math.sqrt(p * a) : 0); a = p; } return s; }
    }
    function onde(x) { x *= 2.2; return 1 / (1 + x * x); }

    /* la taille et la place de chaque époque ; u, l'époque ouverte. Au téléphone, la frise glisse sous le doigt, l'époque ouverte au milieu */
    function range(u) {
      var k, s = 0, a = 0, w = W - 2 * xP, e, x, c; for (k = 0; k < n; k++) { PO[k] = on ? onde(k - u) : cl(1 - Math.abs(k - u), 0, 1); SZ[k] = (on ? g0 + (G - g0) * PO[k] : g0) * f1; WW[k] = Math.max(WN[k] * SZ[k] / G, on ? 0 : WD[k] * f1); s += WW[k]; if (k) a += Math.sqrt(SZ[k] * SZ[k - 1]); }
      e = tel ? 1.32 : (w - s) / a; x = xP; for (k = 0; k < n; k++) { if (k) x += e * Math.sqrt(SZ[k] * SZ[k - 1]); XL[k] = x; x += WW[k]; } gl = tel; if (!tel) { off = 0; return; }
      k = cl(Math.floor(u), 0, n - 1); c = mi(XL[k] + WW[k] / 2, XL[Math.min(n - 1, k + 1)] + WW[Math.min(n - 1, k + 1)] / 2, u - k); off = cl(W / 2 - c, W - xP - x, 0);
    }
    /* l'éclat, sur l'arête : il avance d'un bout à l'autre du nom de l'époque à mesure qu'on la traverse */
    function xDe(z) { var k = epo(z), b = bornes(k), t = cl((z - b[0]) / (b[1] - b[0]), 0, 1), g = k ? (XL[k] + XL[k - 1] + WW[k - 1]) / 2 : xP, h = k < n - 1 ? (XL[k] + WW[k] + XL[k + 1]) / 2 : XL[k] + WW[k]; return mi(g, h, t) + off; }
    function epoDe(x) { x -= off; for (var k = 0; k < n - 1; k++) if (x < (XL[k] + WW[k] + XL[k + 1]) / 2) return k; return n - 1; }
    /* sous la main : l'œuvre qui est là, dans l'époque montrée */
    function oeuvreDe(x) { var k = epoDe(x), g = k ? (XL[k] + XL[k - 1] + WW[k - 1]) / 2 : xP, h = k < n - 1 ? (XL[k] + WW[k] + XL[k + 1]) / 2 : XL[k] + WW[k]; return PRE[k] + cl(Math.floor((x - off - g) / (h - g) * PAR[k]), 0, PAR[k] - 1); }
    /* au téléphone, la frise suit le doigt d'une époque à l'autre sans à-coup */
    function uDe(f) { var s = window.__zst(), k = s.it[cl(Math.round(f), 0, NP - 1)].k; return cl(k + (PAR[k] > 1 ? cl((f - PRE[k]) / (PAR[k] - 1), 0, 1) - .5 : 0) * .98, 0, n - 1); }

    function suit(st) {
      var u = ouv(st.z), k, o, q, c, x, iv, tx, ta;
      /* la place de la petite vitre d'en haut, relue de temps en temps : aucune œuvre ne s'arrête derrière elle (temps.js) */
      if (t0 - tP > 400) { tP = t0; q = IM.getBoundingClientRect(); if (q.width) window.ZPLA = [q.left - 12, q.bottom + (tel ? 8 : 14)]; }
      /* lâchée ou touchée, la frise attend le paysage là où on l'a menée ; s'il s'arrête en route, elle le rejoint */
      if (tn) { if (Math.abs(st.z - tn.y) > .002) { tn.y = st.z; tn.t = t0; } if (dr && dr.on || Math.abs(st.z - tn.z) < .1 || t0 - tn.t > 700) { tn = null; hf = 700; } else u = tn.k; }
      hf = Math.max(0, hf - dt); o = dr && dr.on && !tel ? dr.xc : dr ? -1 : sx; k = o >= 0 && SZ.length ? epoDe(o) : fo; if (k !== he) { he = k; hf = 700; }
      if (dr && dr.on && tel) u = uDe(dr.f); else if (he >= 0) u = he;
      uu = uu < 0 ? u : vers(uu, u, dr && tel ? 45 : he >= 0 || hf > 0 || tn ? 95 : 40); if (Math.abs(uu - u) < .0008) uu = u; range(uu); if (dr && dr.on && !tel) dr.f = oeuvreDe(dr.xc);
      if (gl !== FR._g) { FR._g = gl; FR.classList.toggle('gl', gl); }
      k = dr && dr.on ? st.it[Math.round(dr.f)].k : tn ? tn.k : epo(st.z);
      x = dr && dr.on && !tel ? dr.xc : he >= 0 ? XL[he] + WW[he] / 2 + off : tn ? XL[k] + WW[k] / 2 + off : xDe(st.z); gx = gx < 0 ? x : vers(gx, x, 130);
      q = [uu.toFixed(4), off.toFixed(1), gx.toFixed(1), k, he].join(); if (q !== dk) {
        dk = q; EC.style.transform = 'translate3d(' + gx.toFixed(1) + 'px,0,0)';
        for (var e = 0; e < n; e++) {
          var s = SZ[e] / G, w = WN[e] * s, xl = XL[e] + (WW[e] - w) / 2 + off, vu = xl + w > -40 && xl < W + 40; NB[e].style.visibility = vu ? 'visible' : 'hidden'; DT[e].style.visibility = vu ? 'visible' : 'hidden'; if (!vu) continue;
          NB[e].style.transform = 'translate(' + xl.toFixed(2) + 'px,' + (y1 - HN * s).toFixed(2) + 'px) scale(' + s.toFixed(5) + ')'; o = on ? sm(0, .5, PO[e]) : e === he || e === k ? 1 : 0; NB[e].style.opacity = mi(NUI ? .84 : .8, 1, o).toFixed(3);
          if (!on) NB[e].style.webkitTextStroke = e === (he >= 0 ? he : k) ? '.45px' : '0px';
          DT[e].style.transform = 'translate(' + cl(xl + w / 2 - WD[e] * f1 / 2, tel ? -1e4 : xP, 1e4).toFixed(2) + 'px,' + (y2 - HD * f1).toFixed(1) + 'px)' + (f1 < 1 ? ' scale(' + f1.toFixed(4) + ')' : ''); if (f1 < 1) DT[e].style.transformOrigin = '0 0'; DT[e].style.opacity = on ? sm(.5, .94, PO[e]).toFixed(3) : e === he || e === k ? 1 : .86;
        }
      }
      iv = invite(st); if (tel && !iv && DT[0]._i && PO[0] < .5) { DT[0]._i = false; DT[0].innerHTML = dates(0); WD[0] = DT[0].offsetWidth; dk = ''; }
      /* l'année qui court ; et, pendant que l'on tire la frise, l'œuvre que l'on atteindra */
      c = dr && dr.on ? Math.round(dr.f) : tn ? tn.f : -1; tx = c >= 0 ? nomDe(c) : iv; ta = an(c >= 0 ? anDe(c) : annee(st)); if (GT) { AN.style.opacity = c >= 0 && !tel ? 1 : 0; }
      if (ta !== ae) { ae = ta; AN.innerHTML = ta; ecritOeuvre(tx, c >= 0); }
      if (tx !== oe) { oe = tx; if (tx) ecritOeuvre(tx, c >= 0); OE.style.opacity = tx ? 1 : 0; }
      x = cl((st.z - st.mn) / (181 - st.mn), 0, 1); lu = lu < 0 ? x : vers(lu, x, 260); RE.style.transform = 'translate3d(' + (mi(.16, .86, lu) * W - 115).toFixed(1) + 'px,0,0)';
    }
    /* à gauche de l'année : l'œuvre que l'on atteint, ou l'invitation ; un nom trop long se resserre un peu, et s'il ne tient vraiment pas, l'année suffit */
    function ecritOeuvre(t, o) {
      if (tel || !t) return; var m = AN.offsetWidth, r = GT && !o ? xP : xP + m + 22, l = (GT ? W / 2 - xP : W - xP) - T.offsetWidth * (GT ? .5 : 1) - (r - xP) - 40, f = bas ? 17 : 19;
      OE.textContent = t; OE.style.right = r + 'px'; OE.style.fontSize = f + 'px'; m = OE.scrollWidth; if (m > l) OE.style.fontSize = f * l / m + 'px'; OE.style.visibility = l > 0 && f * Math.min(1, l / m) >= 13.5 ? '' : 'hidden'; surLigne(OE, yT);
    }

    /* ——— la main ——— */
    function xZ(e) { return e.clientX - R.getBoundingClientRect().left; }
    function prend(x) { var f = rang(window.__zst().z); dr = { x: x, xc: x, on: false, f: f, f0: f }; }
    /* à l'ordinateur, la main parcourt la frise ; au téléphone, le doigt la tire */
    function tire(x) { if (Math.abs(x - dr.x) > 5) dr.on = true; dr.xc = x; if (dr.on && tel) dr.f = cl(dr.f0 - (x - dr.x) / 17, 0, NP - 1); }
    /* lâcher : là où l'on a tiré ; un simple clic : l'époque */
    function lache(non) { if (!dr) return; var o = dr, n, q; dr = null; if (non) return; if (o.on) { tL = Date.now(); n = window.__zst(); q = n.it[Math.round(o.f)]; tn = { f: Math.round(o.f), k: q.k, z: q.z, y: n.z, t: t0 }; A.va(q.z); } else if (o.c) vaEpoque(epoDe(o.x)); }
    R.addEventListener('pointerdown', function (e) { if (e.button) return; prend(xZ(e)); dr.id = e.pointerId; });
    R.addEventListener('pointermove', function (e) { var x = xZ(e); if (e.pointerType === 'mouse') sx = x; if (dr) { tire(x); if (dr.on && !dr.cap) { dr.cap = 1; try { R.setPointerCapture(dr.id); } catch (_) { } } } });
    R.addEventListener('pointerup', function () { lache(); }); R.addEventListener('pointercancel', function () { lache(true); }); R.addEventListener('pointerleave', function () { sx = -1; if (dr && !dr.on) dr = null; });
    R.addEventListener('click', function (e) { e.stopPropagation(); if (Date.now() - tL < 500 || (e.target.closest && e.target.closest('button'))) return; vaEpoque(epoDe(xZ(e))); });
    /* au téléphone, la page garde le doigt, pour défiler librement : elle nous passe un simple toucher (un clic) et, par __verre, le glissé commencé sur la vitre */
    window.__verre = function (t, x, y) {
      if (R.offsetParent === null) return false; var r = R.getBoundingClientRect();
      if (t === 'pris') { if (x < r.left || x > r.right || y < r.top || y > r.bottom) return false; prend(x - r.left); return true; }
      if (dr) { if (t === 'tire') tire(x - r.left); else if (t === 'leve' && dr.on) lache(); else dr = null; } return true;
    };

    return { fond: true, pose: pose, suit: function (st, t) { dt = MO ? 1e4 : cl(t - t0, 0, 70) || 0; t0 = t; var u = st.z > NUIT; if (u !== nu) { nu = u; de.classList.toggle('nui', u); } var v = R.offsetParent !== null, V = window.ZVITRE; if (V && V.h !== (v ? hP : 0)) { V.h = v ? hP : 0; dispatchEvent(new Event('resize')); } if (v) { if (cle() !== pk) pose(); if (W) suit(st); } },      // en immersion, plus de vitre : le paysage reprend ses droits jusqu'en bas
      titre: function () { pk = ''; } };
  };
})();
