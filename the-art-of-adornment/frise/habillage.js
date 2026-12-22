/* The Art of Adornment · la frise : habillage à l'essai (?hb=1, 2 ou 3 dans l'adresse ; sans ce paramètre, rien ne change).
   22 décembre, demande de Laura-Rachel : d'autres emplacements pour le titre LA FRISE ; les infos de gauche (époque) et de droite (date)
   plus visibles ; la plaque de verre du bas détachée, vraiment en verre, et facile à parcourir.
   1 : le titre dans le ciel, au milieu ; 2 : le titre gravé dans le sol, au départ du voyage ; 3 : le titre sur la plaque de verre.
   La plaque : les dix époques en onglets (survoler un onglet montre ses œuvres, un clic y mène), les œuvres de l'époque en grand avec leur année,
   une flèche à chaque bout pour passer d'une œuvre à la suivante. Tout est à part : temps.js garde ses propres éléments, simplement masqués. */
(function () {
  'use strict';
  var HB = (location.search.match(/[?&]hb=([1-3])/) || [])[1]; if (!HB || !window.__zst) return;
  var de = document.documentElement, TIT = { fr: 'La frise', en: 'Timeline', it: 'La linea del tempo', zh: '年表' };
  var LG = (location.search.match(/[?&]l=([a-z]{2})/) || [])[1] || (de.lang || 'fr').slice(0, 2); if (!TIT[LG]) LG = 'fr';
  de.classList.add('hb', 'hb' + HB);
  var OR = '#9C7C46', ORV = '#7C5E2C', ENC = '#2A241E', GAR = '"EB Garamond",serif', COR = '"Cormorant Garamond",serif', OUT = 'Outfit,sans-serif', CAS = '"Libre Caslon Display","Noto Serif SC",serif';
  var css = document.createElement('style');
  css.textContent =
    /* les infos des coins : plus grandes, plus encrées (le halo de lin de decors.js reste) */
    'html.hb .zst .zht{left:56px!important;top:30px!important}' +
    'html.hb .zst .zht b{font:500 clamp(22px,2.15vw,35px)/1.12 ' + COR + '!important;font-style:normal!important;letter-spacing:.2em!important;text-transform:uppercase!important;padding:0!important}' +
    'html.hb .zst .zht small{margin-top:13px!important;font:500 clamp(10.5px,.82vw,13px)/1 ' + OUT + '!important;font-variant:normal!important;letter-spacing:.2em!important;text-transform:uppercase!important}' +
    'html.hb .zst .zhy{right:56px!important;top:18px!important}' +
    'html.hb .zst .zhy .odo{font-size:clamp(46px,5.1vw,84px)!important;font-weight:500!important;letter-spacing:.005em!important}' +
    'html.hb .zst .zhy small{margin-top:9px!important;font:500 clamp(10.5px,.82vw,13px)/1 ' + OUT + '!important;font-variant:normal!important;letter-spacing:.2em!important;text-transform:uppercase!important}' +
    'html.hb .zst .zhy small b{font:inherit!important;letter-spacing:.08em!important}' +
    'html.hb .zst .zht sup,.hbk sup{font-size:.62em;line-height:0;position:relative;top:-.5em;vertical-align:baseline;text-transform:lowercase;letter-spacing:0;margin:0 .22em 0 .03em}' +
    'html.hb .zst .zair{height:17%!important;min-height:150px!important}' +
    /* la ligne d'origine, masquée : la plaque la remplace */
    'html.hb .zst .zsl,html.hb .zst .znv,html.hb .zst .zdb,html.hb .zst .zdock,html.hb .zst .zcn,html.hb .zst .zslt,html.hb .zst .zdband,html.hb .zst canvas.zbar{display:none!important}' +
    'html.hb .zst .zhi{bottom:calc(var(--hbb,166px) + 18px)!important}' +
    /* la plaque de verre : détachée du bord, le paysage se voit au travers. Deux verres l'un dans l'autre : le chant poli (.hbr), où le paysage reste net et clair,
       et la face dépolie (.hbv), en retrait de quelques points, où il se trouble */
    '.hbk{position:absolute;z-index:910;left:50%;bottom:28px;transform:translateX(-50%);box-sizing:border-box;width:min(calc(100% - 128px),1240px);height:138px;border-radius:36px;display:flex;align-items:stretch}' +
    '.hbk>*{opacity:0;transition:opacity .9s}.hbk.pret>*{opacity:1}' +
    '.hbk .hbr{position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-sizing:border-box;border:1px solid rgba(255,255,255,.82);' +
    'background:linear-gradient(180deg,rgba(255,255,255,.5) 0,rgba(226,240,236,.2) 22%,rgba(226,240,236,.12) 70%,rgba(255,255,255,.36) 100%);' +
    '-webkit-backdrop-filter:blur(1.5px) saturate(1.2) brightness(1.12);backdrop-filter:blur(1.5px) saturate(1.2) brightness(1.12);' +
    'box-shadow:inset 0 1.5px 0 rgba(255,255,255,.98),inset 0 -1.5px 0 rgba(255,255,255,.6),0 46px 62px -30px rgba(58,42,20,.7),0 18px 30px -16px rgba(58,42,20,.42),0 2px 5px rgba(58,42,20,.16)}' +
    '.hbk .hbv{position:absolute;inset:7px;border-radius:29px;pointer-events:none;' +
    'background:linear-gradient(180deg,rgba(255,255,255,.34) 0,rgba(255,255,255,.12) 32%,rgba(255,255,255,.07) 64%,rgba(255,255,255,.2) 100%);' +
    '-webkit-backdrop-filter:blur(9px) saturate(1.04);backdrop-filter:blur(9px) saturate(1.04);' +
    'box-shadow:inset 0 0 0 1px rgba(255,255,255,.62),inset 0 -20px 24px -20px rgba(112,84,44,.24),inset 0 18px 24px -20px rgba(255,255,255,.55),0 0 0 1px rgba(112,84,44,.07)}' +
    /* le reflet : une lumière en biais sur la face */
    '.hbk .hbv::before{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(108deg,rgba(255,255,255,.3) 0,rgba(255,255,255,.04) 16%,rgba(255,255,255,0) 30%,rgba(255,255,255,0) 70%,rgba(255,255,255,.08) 86%,rgba(255,255,255,.22) 100%)}' +
    '.hbk button{font:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;color:inherit;-webkit-tap-highlight-color:transparent}' +
    /* les flèches */
    '.hbk .hba{position:relative;z-index:1;flex:0 0 46px;width:46px;height:46px;align-self:center;margin:0 16px;border-radius:50%;font:300 32px/40px ' + COR + ';color:' + ENC + ';text-align:center;' +
    'background:rgba(255,255,255,.36);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 8px 16px -10px rgba(58,42,20,.55);transition:background .3s,transform .3s}' +
    '.hbk .hba:hover{background:rgba(255,255,255,.78);transform:scale(1.06)}' +
    '.hbk .hbm{position:relative;z-index:1;flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:2px 0 0}' +
    /* les époques, en onglets */
    '.hbk .hbe{display:flex;justify-content:space-between;align-items:center;height:30px}' +
    '.hbk .hbe button{flex:0 0 auto;padding:7px 10px 6px;border-radius:999px;font:500 var(--hbf,11px)/1 ' + OUT + ';letter-spacing:.15em;text-transform:uppercase;white-space:nowrap;color:rgba(42,36,30,.8);transition:color .3s,background .3s,box-shadow .3s}' +
    '.hbk .hbe button:hover,.hbk .hbe button.pv{color:' + ENC + ';background:rgba(255,255,255,.38)}' +
    '.hbk .hbe button.on{color:' + ENC + ';font-weight:600;background:rgba(255,255,255,.74);box-shadow:inset 0 0 0 1px rgba(255,255,255,.95),0 6px 14px -8px rgba(58,42,20,.5)}' +
    '.hbk .hbe.sr button{padding:7px 6px 6px;letter-spacing:.1em}.hbk .hbe.sr2 button{padding:7px 3px 6px;letter-spacing:.07em}' +
    '.hbk .hbe .hbq{display:none}' +
    /* les œuvres de l'époque, en grand, chacune avec son année */
    '.hbk .hbw{position:relative;display:flex;justify-content:center;align-items:flex-end;gap:var(--hbg,14px);height:84px;margin-top:5px;transition:opacity .26s}' +
    '.hbk .hbw.chg{opacity:0}' +
    '.hbk .hbi{position:relative;display:none;flex:0 0 var(--hbw,58px);width:var(--hbw,58px);height:80px;text-align:center}' +
    '.hbk .hbi.vu{display:block}' +
    '.hbk .hbi img{position:absolute;left:50%;bottom:22px;max-width:calc(100% - 4px);height:46px;width:auto;max-height:46px;object-fit:contain;transform:translateX(-50%);transform-origin:50% 100%;transition:transform .4s cubic-bezier(.2,.7,.2,1);filter:drop-shadow(0 5px 5px rgba(58,42,20,.24))}' +
    '.hbk .hbi .hby{position:absolute;left:50%;bottom:33px;transform:translateX(-50%);font:500 23px/1 ' + COR + ';font-style:normal;font-variant-numeric:lining-nums;letter-spacing:.02em;white-space:nowrap;color:' + ENC + ';transition:transform .4s cubic-bezier(.2,.7,.2,1)}' +
    '.hbk .hbi .hbx{position:absolute;left:50%;bottom:1px;transform:translateX(-50%);white-space:nowrap;display:block}' +
    '.hbk .hbi small{font:500 13.5px/1 ' + GAR + ';font-variant-numeric:lining-nums;letter-spacing:.03em;color:rgba(42,36,30,.78);transition:color .3s}' +
    '.hbk .hbi.pl small,.hbk .hbi em{display:none}' +
    '.hbk .hbi:hover img{transform:translateX(-50%) translateY(-3px) scale(1.14)}' +
    '.hbk .hbi:hover .hby{transform:translateX(-50%) scale(1.1)}' +
    '.hbk .hbi:hover small{color:' + ENC + '}' +
    '.hbk .hbi.cur::before{content:"";position:absolute;left:-3px;right:-3px;top:2px;bottom:-5px;border-radius:15px;background:rgba(255,255,255,.66);box-shadow:inset 0 0 0 1px rgba(255,255,255,.95),0 8px 16px -10px rgba(58,42,20,.55)}' +
    '.hbk .hbi.cur img{transform:translateX(-50%) scale(1.1)}' +
    '.hbk .hbi.cur small{color:' + ENC + '}' +
    /* une époque de une à trois dates : chacune s'écrit en toutes lettres, l'année puis son titre */
    '.hbk .hbw.lg{align-items:center;gap:var(--hbg,44px)}' +
    '.hbk .hbw.lg .hbi{flex:0 1 auto;width:auto;height:68px;align-items:center;gap:18px;padding:0 22px 0 18px;text-align:left}' +
    '.hbk .hbw.lg .hbi.vu{display:flex}' +
    '.hbk .hbw.lg .hbi img{position:relative;left:auto;bottom:auto;transform:none;height:54px;max-height:54px;max-width:96px}' +
    '.hbk .hbw.lg .hbi:hover img{transform:scale(1.08)}.hbk .hbw.lg .hbi.cur img{transform:none}' +
    '.hbk .hbw.lg .hbi .hby{display:none}' +
    '.hbk .hbw.lg .hbi .hbx{position:relative;left:auto;bottom:auto;transform:none}' +
    '.hbk .hbw.lg .hbi small{display:block;font:500 26px/1 ' + COR + ';font-variant-numeric:lining-nums;letter-spacing:.03em;color:' + ENC + '}' +
    '.hbk .hbw.lg .hbi em{display:block;margin-top:6px;font:italic 400 15.5px/1.15 ' + GAR + ';color:rgba(42,36,30,.84)}' +
    '.hbk .hbw.lg .hbi.cur::before{left:0;right:0;top:0;bottom:0;border-radius:18px}' +
    /* le nom de l'œuvre survolée, au-dessus de la plaque */
    '.hbtip{position:absolute;z-index:912;left:0;bottom:calc(var(--hbb,166px) + 10px);transform:translateX(-50%);padding:9px 17px 10px;border-radius:14px;white-space:nowrap;pointer-events:none;font:italic 400 16px/1.2 ' + GAR + ';color:' + ENC + ';' +
    'background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.5));-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 14px 26px -16px rgba(58,42,20,.6);opacity:0;transition:opacity .25s}' +
    '.hbtip.on{opacity:1}.hbtip b{font:500 11px/1 ' + OUT + ';font-style:normal;letter-spacing:.16em;margin-right:12px;color:#5A4A38}' +
    /* le titre : 1 dans le ciel, 3 sur la plaque (2 : gravé dans le sol par temps.js) */
    '.hbt1{position:absolute;z-index:900;left:50%;top:22px;transform:translateX(-50%);margin:0;font:400 clamp(34px,3.8vw,62px)/1 ' + CAS + ';letter-spacing:.016em;text-transform:uppercase;white-space:nowrap;color:' + OR + ';pointer-events:none;' +
    'text-shadow:0 0 14px rgba(247,243,235,.95),0 0 40px rgba(247,243,235,.8)}' +
    'html.hb1 .zpil{top:clamp(66px,calc(3.8vw + 44px),106px)!important}' +
    'html.hb3 .hbk{width:min(calc(100% - 128px),1500px)}' +
    '.hbk .hbt3{position:relative;z-index:1;flex:0 0 auto;align-self:center;margin:3px 2px 0 42px;font:400 clamp(28px,2.7vw,44px)/1 ' + CAS + ';letter-spacing:.016em;text-transform:uppercase;white-space:nowrap;color:' + ORV + ';text-shadow:0 1px 0 rgba(255,255,255,.55),0 0 14px rgba(255,255,255,.5)}' +
    '@media (max-width:1460px){html.hb3 .hbk .hbt3{margin-left:30px}html.hb3 .hbk .hba{margin:0 9px}}' +
    /* au téléphone : l'époque entre deux flèches, ses œuvres dessous, sur deux rangs quand elles sont nombreuses */
    '@media (max-width:760px){' +
    'html.hb .zst .zht{left:18px!important;top:20px!important}html.hb .zst .zht b{font-size:17px!important;letter-spacing:.16em!important}html.hb .zst .zht small{font-size:9.5px!important;margin-top:7px!important;letter-spacing:.14em!important}' +
    'html.hb .zst .zhy{right:18px!important;top:12px!important}html.hb .zst .zhy .odo{font-size:42px!important}html.hb .zst .zhy small{font-size:9.5px!important;margin-top:5px!important;letter-spacing:.12em!important}' +
    'html.hb1 .zst .zht{top:64px!important}html.hb1 .zst .zhy{top:56px!important}.hbt1{top:14px;font-size:30px}html.hb1 .zpil{top:52px!important}' +
    'html.hb .zst .zhi{bottom:calc(var(--hbb,150px) + 12px)!important}html.hb3 .hbk{width:calc(100% - 20px)}' +
    '.hbk{width:calc(100% - 20px);bottom:12px;height:auto;min-height:118px;border-radius:28px;padding:8px 0 10px}.hbk .hbv{inset:5px;border-radius:23px}.hbk .hba{display:none}.hbk .hbm{padding:0 14px}' +
    '.hbk .hbe{justify-content:center;gap:4px;height:34px}.hbk .hbe button{display:none;font-size:11.5px;padding:8px 14px 7px}.hbk .hbe button.on{display:block}' +
    '.hbk .hbe .hbq{display:block;font:300 28px/26px ' + COR + ';width:40px;height:32px;padding:0;color:' + ENC + ';background:none;box-shadow:none}' +
    '.hbk .hbw{height:auto;min-height:62px;margin-top:2px;flex-wrap:wrap;align-items:center;row-gap:4px}.hbk .hbi{height:50px}.hbk .hbi img{height:40px;max-height:40px;bottom:5px}.hbk .hbi .hby{bottom:16px;font-size:17px}.hbk .hbi .hbx{display:none}' +
    '.hbk .hbi.cur::before{top:0;bottom:0;left:-1px;right:-1px;border-radius:12px}' +
    '.hbk .hbw.lg{gap:8px;flex-wrap:nowrap}.hbk .hbw.lg .hbi{flex:1 1 0;min-width:0;height:auto;min-height:58px;flex-direction:column;justify-content:center;gap:3px;padding:6px 4px;text-align:center}' +
    '.hbk .hbw.lg .hbi img{height:34px;max-height:34px}.hbk .hbw.lg .hbi .hbx{display:block;white-space:normal}.hbk .hbw.lg .hbi small{font-size:19px}.hbk .hbw.lg .hbi em{font-size:12.5px;margin-top:3px}' +
    '.hbk .hbt3{position:absolute;left:22px;top:15px;margin:0;font-size:21px;text-shadow:none}html.hb3 .hbk .hbe{justify-content:flex-end}' +
    '.hbtip{display:none}}';
  document.head.appendChild(css);

  var S = null, K = null, EB = [], IB = [], TIP = null, W3 = null, T1 = null, ek = -1, pk = -1, cur = -2, lastW = 0, sh = -1, tq = 0, ti = 0;
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* les siècles en chiffres romains gardent leur « e » en exposant, même en capitales */
  function ord(t) { return esc(t).replace(/(^|[^A-Za-zÀ-ÿ])([IVX]{2,}|[VX])e(?![A-Za-zÀ-ÿ])/g, '$1$2<sup>e</sup>').replace(/(^|[^A-Za-zÀ-ÿ])Ier(?![A-Za-zÀ-ÿ])/g, '$1I<sup>er</sup>'); }
  function nom(k) { var b = window.__zst().k[k].n.querySelector('b'); return (b ? b.textContent : '').replace(/^(la |le |les |l[’'])\s*/i, ''); }
  function titre() { var t = TIT[LG]; if (T1) T1.textContent = t; if (W3) W3.textContent = t; if (HB === '2') grave(t); }
  /* 2 : le titre, préparé une fois comme les dates gravées (creux sombre, lèvre claire dessous) ; temps.js le couche sur le sol au départ */
  function grave(t) {
    var f = '400 440px ' + CAS, go = function () {
      var q = document.createElement('canvas'), g = q.getContext('2d'), tx = t.toUpperCase(), LS = 'letterSpacing' in g; g.font = f; if (LS) g.letterSpacing = '10px';
      var w = g.measureText(tx).width - (LS ? 10 : 0); q.width = Math.ceil(w + 60); q.height = 452; q._wy = w; g = q.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = f; if (LS) g.letterSpacing = '10px';
      [[7, 'rgba(255,250,236,.85)'], [0, 'rgb(108,80,40)']].forEach(function (p) { g.fillStyle = p[1]; g.fillText(tx, q.width / 2 + (LS ? 5 : 0), 372 + p[0]); });
      window.ZTSOL = { c: q, z: 0, a: .94 }; place();
    };
    if (document.fonts && document.fonts.load) document.fonts.load(f, t.toUpperCase()).then(go, go); else go();
  }
  /* 2 : où le titre se couche. Son bord proche se pose au-dessus de l'invitation et de la plaque, quelle que soit la hauteur de l'écran ; sa largeur et
     sa profondeur sont choisies à l'écran (un peu moins de la moitié de la scène, des lettres qui gardent leur dessin), puis traduites en profondeur */
  function place() {
    var T = window.ZTSOL; if (!T || !S) return;
    var st = window.__zst(), W = S.clientWidth, H = S.clientHeight, tel = !!window.FRISE_SITE && W <= 760, cam = tel ? [.3, .33] : (window.ZPAY && window.ZPAY.cam) || [.5, .37],
      k = st.o.zfoc === 'grand' ? 1.05 : st.o.zfoc === 'longue' ? 2.8 : 1.7, VY = H * cam[0], CH = H * cam[1], hi = S.querySelector('.zhi'), top = H - (window.ZBAS || 178) - 66;
    if (hi) { var r = hi.getBoundingClientRect(), rs = S.getBoundingClientRect(); if (r.height > 4 && r.top - rs.top > VY) top = r.top - rs.top - 26; }
    var yN = Math.min(VY + CH * .795, top), sN = Math.max(.2, (yN - VY) / CH), wN = Math.min(800, Math.max(W * .477, Math.min(240, W * .7))), sF = Math.max(sN * .56, sN - wN / 7.3 / CH), dN = k / sN - k, dF = k / sF - k;
    T.z = (st.mn != null ? st.mn : -.3) + dN; T.wa = wN / sN; T.dl = dF - dN; dispatchEvent(new Event('scroll'));
  }
  /* l'époque et sa période, en haut à gauche : temps.js les écrit en texte brut à chaque changement d'époque, on y remet les exposants */
  function coin() {
    var h = S.querySelector('.zht'); if (!h) return;
    var fix = function () { [h.firstChild, h.lastChild].forEach(function (n) { if (!n || n.nodeType !== 1) return; var t = n.textContent, m = ord(t); if (n._t !== t && m !== esc(t)) { n.innerHTML = m; } n._t = n.textContent; }); };
    fix(); if (window.MutationObserver) new MutationObserver(fix).observe(h, { childList: true, subtree: true, characterData: true });
  }
  function build() {
    var st = window.__zst(), o = st.o, D = window.__D || []; S = st.s;
    /* la ligne dessinée par temps.js (trait, bornes, année courante, infobulle) laisse la place */
    o.zbar = 'sans'; o.zlbd = 'sans'; o.zlcur = 'sans'; o.zltt = 'sans'; o.zlqdock = 'sans'; o.zlcn = 'sans';
    K = el('div', 'hbk zlnv');
    K.appendChild(el('i', 'hbr')); K.appendChild(el('i', 'hbv'));
    if (HB === '3') { W3 = el('b', 'hbt3'); K.appendChild(W3); }
    var bp = el('button', 'hba hbp', '&#8249;'), bn = el('button', 'hba hbn', '&#8250;'), M = el('div', 'hbm'), E = el('div', 'hbe'), Wk = el('div', 'hbw');
    bp.type = bn.type = 'button'; bp.setAttribute('aria-label', 'Œuvre précédente'); bn.setAttribute('aria-label', 'Œuvre suivante');
    bp.onclick = function (e) { e.stopPropagation(); if (window.__fstep) window.__fstep(-1); }; bn.onclick = function (e) { e.stopPropagation(); if (window.__fstep) window.__fstep(1); };
    /* le voyage jusqu'à une époque ou une œuvre : la fonction de temps.js elle-même (ses boutons d'origine, eux, lisent la place de la souris sur l'ancienne ligne) */
    var va = function (z) { var t = window.__zst(); if (t.go) t.go(z); };
    var qp = el('button', 'hbq', '&#8249;'), qn = el('button', 'hbq', '&#8250;'); qp.type = qn.type = 'button'; qp.setAttribute('aria-label', 'Époque précédente'); qn.setAttribute('aria-label', 'Époque suivante');
    qp.onclick = function (e) { e.stopPropagation(); if (ek > 0) va(st.k[ek - 1].z + .02); }; qn.onclick = function (e) { e.stopPropagation(); if (st.k[ek + 1]) va(st.k[ek + 1].z + .02); };
    E.appendChild(qp);
    st.k.forEach(function (q, k) {
      var b = el('button', '', ord(nom(k))); b.type = 'button';
      b.onclick = function (e) { e.stopPropagation(); va(q.z + .02); };
      /* un court délai : traverser la rangée des onglets pour aller vers une œuvre ne change pas la rangée du dessous */
      b.onmouseenter = function () { clearTimeout(tq); clearTimeout(ti); ti = setTimeout(function () { pk = k; montre(); }, 130); };
      b.onmouseleave = function () { clearTimeout(ti); };
      E.appendChild(b); EB.push(b);
    });
    E.appendChild(qn);
    st.it.forEach(function (it, q) {
      var d = D[it.i] || {}, im = it.n.querySelector('img'), cp = st.cap && st.cap[it.i], tl = cp ? cp[1] : '', b = el('button', 'hbi' + (it.pl ? ' pl' : '')); b.type = 'button'; b._k = it.k;
      b.setAttribute('aria-label', (d.y || '') + (tl ? ' · ' + tl : ''));
      if (it.pl || !im) { var yy = el('i', 'hby'); yy.textContent = d.y || ''; b.appendChild(yy); }
      else { var i2 = el('img', ''); i2.alt = ''; i2.draggable = false; i2.decoding = 'async'; i2.src = im.getAttribute('src'); b.appendChild(i2); }
      var x = el('span', 'hbx'), y = el('small', ''), t = el('em', ''); y.textContent = d.y || ''; t.textContent = tl; x.appendChild(y); x.appendChild(t); b.appendChild(x);
      b.onclick = function (e) { e.stopPropagation(); va(it.z); };
      b.onmouseenter = function () { if (!Wk.classList.contains('lg')) tip(b, d.y || '', tl); };
      b.onmouseleave = function () { if (TIP) TIP.classList.remove('on'); };
      Wk.appendChild(b); IB.push(b);
    });
    M.appendChild(E); M.appendChild(Wk); K.appendChild(bp); K.appendChild(M); K.appendChild(bn); K._w = Wk; K._e = E;
    K.addEventListener('mouseleave', function () { clearTimeout(ti); clearTimeout(tq); tq = setTimeout(function () { pk = -1; montre(); }, 280); if (TIP) TIP.classList.remove('on'); });
    K.addEventListener('mouseenter', function () { clearTimeout(tq); });
    S.appendChild(K);
    if (HB === '1') { T1 = el('p', 'hbt1'); S.appendChild(T1); }
    titre(); coin();
    requestAnimationFrame(function () { K.classList.add('pret'); });
    addEventListener('resize', function () { lastW = 0; if (HB === '2') setTimeout(place, 120); });
    addEventListener('message', function (e) { var d = e.data; if (d && d.frise === 'lang' && TIT[d.l]) { LG = d.l; titre(); lastW = 0; } });
    (function tick() { suit(); requestAnimationFrame(tick); })();
  }
  function tip(b, y, t) {
    if (!TIP) { TIP = el('div', 'hbtip'); S.appendChild(TIP); }
    TIP.innerHTML = ''; var a = el('b', ''); a.textContent = y; TIP.appendChild(a); TIP.appendChild(document.createTextNode(t || ''));
    var r = b.getBoundingClientRect(), rs = S.getBoundingClientRect(), hw = TIP.offsetWidth / 2 + 12, x = r.left + r.width / 2 - rs.left; TIP.style.left = Math.round(Math.max(hw, Math.min(rs.width - hw, x))) + 'px'; TIP.classList.add('on');
  }
  /* l'époque montrée dans la plaque : celle dont on survole l'onglet, sinon celle qu'on traverse */
  function montre() {
    var k = pk >= 0 ? pk : ek; EB.forEach(function (b, q) { b.classList.toggle('pv', q === pk && pk !== ek); });
    if (k === sh || k < 0) return; var prem = sh < 0; sh = k;
    var go = function () { var n = 0; IB.forEach(function (b) { var v = b._k === sh; b.classList.toggle('vu', v); if (v) n++; }); mesure(n); K._w.classList.remove('chg'); };
    if (prem) go(); else { K._w.classList.add('chg'); setTimeout(go, 230); }
  }
  /* la largeur des vignettes et leur écart, selon le nombre d'œuvres de l'époque et la place ; le corps des onglets, s'ils ne tiennent pas */
  function mesure(n) {
    var w = K._w, tel = innerWidth <= 760, lg = n <= 3; w.classList.toggle('lg', lg);
    if (lg) { w.style.removeProperty('--hbw'); w.style.removeProperty('--hbg'); }
    else {
      var av = w.clientWidth, rg = tel && n > 10 ? 2 : 1, pr = Math.ceil(n / rg), mx = tel ? 46 : 62, gm = tel ? 3 : 4;
      var bw = Math.max(18, Math.min(mx, Math.floor((av - (pr - 1) * gm) / Math.max(1, pr)))), g = pr > 1 ? Math.max(gm, Math.min(tel ? 12 : (n <= 8 ? 64 : 30), (av - pr * bw) / (pr - 1) - (rg > 1 ? .6 : 0))) : 0;
      w.style.setProperty('--hbw', bw + 'px'); w.style.setProperty('--hbg', (Math.floor(g * 10) / 10) + 'px');
    }
    bas();
    var E = K._e, f = 11, trop = function () { return E.scrollWidth > E.clientWidth + 1; }, corps = function (v) { f = v; E.style.setProperty('--hbf', v + 'px'); };
    E.classList.remove('sr', 'sr2'); if (tel) { E.style.removeProperty('--hbf'); return; }
    corps(11); if (trop()) corps(10.5); if (trop()) E.classList.add('sr'); if (trop()) corps(10); if (trop()) E.classList.add('sr2'); while (f > 8.5 && trop()) corps(f - .5);
  }
  /* la place que la plaque prend au bas de la scène : temps.js y range le cartel, l'invitation se pose juste au-dessus */
  function bas() {
    var r = K.getBoundingClientRect(), rs = S.getBoundingClientRect(), h = Math.round(rs.bottom - r.top); if (!(h > 0)) return;
    if (window.ZBAS !== h + 12) { window.ZBAS = h + 12; S.style.setProperty('--hbb', h + 'px'); dispatchEvent(new Event('scroll')); if (HB === '2') setTimeout(place, 60); }
  }
  function suit() {
    var st = window.__zst(); if (!st.on) return; var z = st.z, ke = 0, c = -1;
    st.k.forEach(function (o) { if (z >= o.z - .3) ke = o.k; });
    st.it.forEach(function (o, q) { if (o.z <= z + .05) c = q; });
    if (st.nr != null && st.nr >= 0) c = st.nr;
    if (ke !== ek) { ek = ke; EB.forEach(function (b, q) { b.classList.toggle('on', q === ke); }); montre(); }
    if (c !== cur) { cur = c; IB.forEach(function (b, q) { b.classList.toggle('cur', q === c); }); }
    if (innerWidth !== lastW) { lastW = innerWidth; var n = 0; IB.forEach(function (b) { if (b._k === sh) n++; }); if (sh >= 0) mesure(n); }
  }
  var n0 = 0; (function att() { var st = window.__zst(); if (st && st.on && st.s && st.it && st.it.length && st.s.querySelector('button.zsl')) build(); else if (n0++ < 200) setTimeout(att, 100); })();
})();
