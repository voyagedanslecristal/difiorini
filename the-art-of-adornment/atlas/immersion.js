/* The Art of Adornment · l'Atlas de la parure : LA VUE EN GRAND, 31 décembre 2026.
   Laura-Rachel : « garde la disposition initiale, qui était plus claire, mais propose un bouton qui permet de voir en plus grand (comme pour la frise) ».
   Même bouton et mêmes mots que la frise (frise/immersion.js) : « Voir en immersion », puis « Sortir » en haut à droite, ou Échap.
   L'atlas prend tout l'écran : la terre au milieu, aussi grande que l'écran le permet, le lieu à gauche, la frise en bas.
   À l'ordinateur, le vrai plein écran du navigateur ; ailleurs (iPhone, refus), la revue fait passer le cadre devant toute la page (atlas-une.js). */
(function () {
  'use strict';
  var d = document, de = d.documentElement, P = window.parent; if (P === window || !/[?&]une=1/.test(location.search)) return;
  var W = P.TAOA_VERRE, n; if (!W) return; n = W.n;   /* le verre des boutons, le même partout (atlas-une.js) */
  var doigt = matchMedia('(hover:none)').matches, on = false, tv = 0;
  var T = { fr: ['Voir en immersion', 'Immersion', 'Sortir', 'Échap'], en: ['Immersive view', 'Immersion', 'Exit', 'Esc'], it: ['Vista immersiva', 'Immersione', 'Esci', 'Esc'], zh: ['沉浸观看', '沉浸', '退出', 'Esc'] };
  function el(t, c) { var e = d.createElement(t); if (c) e.className = c; return e; }
  function lg() { return (de.lang || 'fr').slice(0, 2); }
  var G = 'html.imm #host .tg.mp-atw', css = el('style'); css.id = 'at-imm'; css.textContent =
    '#host .tg>button.aim{appearance:none;display:inline-flex;align-items:center;border:0;margin:0;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent;font:500 9.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.17em;text-transform:uppercase;color:#F6F0E4;background:#1F2B4D;border-radius:20px;padding:9px 16px 8px;transition:background .3s;position:absolute;z-index:9;left:var(--aim-x,0);top:var(--aim-y,0)}' +
    '#host .tg>button.aim:hover{background:#7C5E2C}#host .tg>button.aim::after{content:"";position:absolute;inset:-9px}#host .tg>button.aim:focus-visible{outline:1px solid #7C5E2C;outline-offset:4px}' +
    '#host .tg:has(>.mp-ix.open)>button.aim,html.imm #host .tg>button.aim{display:none}' +
    '.aso{position:fixed!important;z-index:1200;right:'+n(28)+';top:'+n(26)+';height:'+n(50)+';padding:0 '+n(26)+';box-sizing:border-box;display:none;align-items:center;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}'+W('.aso',1)+W.mots('.aso',18.5) +
    'html.imm .aso{display:inline-flex}html.imm:has(.mp-ix.open) .aso{display:none}.aso::after{content:"";position:absolute;inset:-8px}.aso:focus-visible{outline:1px solid #7C5E2C;outline-offset:3px}.aso kbd{font:italic 400 '+n(16)+'/1 "EB Garamond","Noto Serif SC",serif;letter-spacing:0;margin:-2px 0 0 .8em;opacity:.72}' +
    '.avo{position:fixed;inset:0;z-index:1190;pointer-events:none;opacity:0;background:#EFE8DA;transition:opacity .7s ease}.avo.on{opacity:1;transition:opacity .2s ease}@media (prefers-reduced-motion:reduce){.avo,.avo.on{transition:none!important}}' +
    'html::backdrop{background:#EFE8DA}html.imm[data-une],html.imm[data-une] body{background:#F1EBDE!important}' +
    /* ordinateur : tout tient dans l'écran, rien ne défile */
    '@media (min-width:760px){html.imm,html.imm body{height:100%;overflow:hidden!important}' +
    'html.imm #host,html.imm #host .pv,html.imm #host .pv-fr,html.imm #host .pv-sh,html.imm #host .pv-ct{position:static!important;transform:none!important}' +
    G + '{position:fixed!important;inset:0;margin:0!important;z-index:5;zoom:1}' + G + '>.pv-cap,' + G + '>.mp-erp{display:none!important}' +
    G + '>.tg-h{position:absolute!important;inset:0 0 140px!important;margin:0!important}' +
    G + '>.mp-era.v19{position:absolute!important;left:48px;right:48px;bottom:2px;margin:0!important}' +
    G + '>.mp-rule.v19{left:48px!important;top:auto!important;bottom:176px}' +
    G + '>.gl-n{top:auto!important;bottom:167px;right:44px}' + G + '>.mp-ixb{top:auto;bottom:calc(167px + var(--aim-i,0px));right:252px;translate:0 0}' +
    G + '>.mp-ix{inset:0;padding:84px 48px 48px}' + G + '>.mp-ix .mp-ixc{top:34px;right:48px}}' +
    /* téléphone : la terre d'abord, la frise dessous, puis le lieu ; la vue défile en elle-même */
    '@media (max-width:759px){html.imm body{overflow:hidden!important}html.imm #host{position:fixed;inset:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:0 0 40px;box-sizing:border-box}' +
    G + '{margin:0 20px!important}' + G + '>.mp-ix{position:fixed;inset:0}' + '.aso{right:12px;top:12px;height:46px;padding:0 20px;font-size:16.5px}}';
  /* 1er janvier 2027 : hors de la vue, les deux liens sont sur la pastille de verre de la revue, à la hauteur du titre (atlas-une.js) ; la place de l'ancienne ligne reste mesurée */
  css.textContent += 'html:not(.imm) #host .tg>.mp-rule.v19 .mp-voy{visibility:hidden}#host .tg>button.aim{display:none!important}';
  d.head.appendChild(css);
  /* le globe et la fiche vivent dans leur propre racine */
  var DED = ':host(.imm) .z,:host(.imm) #atlas{height:100%!important}' +
    '@media (min-width:760px){:host(.imm) .atl{position:absolute!important;inset:0;display:block!important}' +
    ':host(.imm) #atlas #stage#stage{position:absolute!important;inset:0;width:auto;height:auto!important;margin:0!important}' +
    ':host(.imm) #atlas #card{position:absolute!important;left:48px;top:calc(50% - 26px);translate:0 -50%;width:var(--cw);margin:0!important;padding:0!important;z-index:3!important;height:auto!important;max-height:100%}' +
    ':host(.imm){--cw:clamp(236px,24vw,400px)}:host(.imm) #atlas #card #nc{height:auto!important;min-height:0!important}:host(.imm) #atlas #nc #mp-ai{flex:0 0 auto;width:92%!important;height:auto!important;aspect-ratio:800/380;margin-top:22px!important}' +
    ':host(.imm.court) #atlas #nc #mp-ai{display:none!important}:host(.imm.serre) #atlas #nc#nc .nt{font-size:16.5px!important;line-height:1.4!important;margin-top:22px!important}:host(.imm.serre) #atlas #nc#nc #mp-ai{margin:12px auto 0!important;width:76%!important}' +
    /* le ciel s'éteint derrière le texte */
    ':host(.imm) #atlas #stage#stage{-webkit-mask-image:linear-gradient(to right,transparent calc(38px + var(--cw)),#000 calc(118px + var(--cw)));mask-image:linear-gradient(to right,transparent calc(38px + var(--cw)),#000 calc(118px + var(--cw)))}' +
    /* l'heure, le soleil et la lune : une colonne à droite de la terre */
    ':host(.imm) #atlas #stage#stage .hlw{left:auto!important;right:48px!important;bottom:120px!important;width:max-content!important;border:0!important;padding:0!important}' +
    ':host(.imm) #atlas #stage#stage .hl.alm{border:0!important;height:auto!important}' +
    ':host(.imm) #atlas #stage#stage .v21l{display:flex!important;flex-direction:column!important;align-items:flex-end!important;gap:13px!important}' +
    ':host(.imm) #atlas #stage#stage .tools{right:38px!important;bottom:62px!important}' +
    ':host(.imm) #atlas #mp-czb#mp-czb{left:auto!important;right:48px!important;top:auto!important;bottom:70px!important;translate:none!important;transform:none!important}:host(.imm) #atlas #nc .nn{white-space:normal!important;overflow-wrap:break-word}:host(.imm) #atlas #nc .v21v,:host(.imm) #atlas #nc .v21v *{white-space:normal!important}}' +
    /* tablette tenue droite : la terre en haut, le lieu et l'heure dessous */
    '@media (min-width:760px) and (max-aspect-ratio:1/1){:host(.imm) #atlas #stage#stage{inset:20px 0 auto!important;height:68vw!important;-webkit-mask-image:none;mask-image:none}:host(.imm){--cw:46vw}:host(.imm) #atlas #card{top:calc(20px + 65vw);translate:none}:host(.imm) #atlas #stage#stage .hlw{bottom:-210px!important}:host(.imm) #atlas #stage#stage .tools{bottom:-262px!important}:host(.imm) #atlas #mp-czb#mp-czb{bottom:14px!important}}' +
    '@media (max-width:759px){:host(.imm) .z,:host(.imm) #atlas{height:auto!important}:host(.imm) #atlas #stage#stage{height:540px!important}}';
  /* « il faut qu'on comprenne que c'est un bouton pour cliquer » (Voir Paris de près) : la plaque de verre posée sur le bas de la carte gravée, choisie par Laura-Rachel le 1er janvier 2027
     devant la même sous la carte et les lettres cerclées d'un trait. Sans la gravure (petits écrans, vue en grand), elle suit le texte */
  var VP = '#atlas #nc#nc .v21v', CB = '#atlas #mp-czb#mp-czb#mp-czb';
  function fort(s) { return s.replace(/;/g, '!important;').replace(/\}/g, '!important}'); }
  DED += W(VP, 1) + fort(W.mots(VP + ' .vm', 18.5)) + W.fleche(VP) + VP + ' .vm{border:0!important;padding:0!important;margin:0!important}' +
    VP + '{position:relative;z-index:2;cursor:pointer;display:flex!important;align-items:center;justify-content:center;gap:0!important;box-sizing:border-box;height:' + n(50) + ';padding:0 ' + n(24) + ' 0 ' + n(26) + '!important;margin-top:calc(-17px - 50px/var(--vz,1))!important;margin-bottom:22px!important}' + VP + '[hidden]{display:none!important}' +
    /* sans cela, Chromium repeint la carte masquée, nette, par-dessus le verre */ '#atlas #nc #mp-ai{isolation:isolate}' +
    VP + ':focus-visible,' + CB + ':focus-visible{outline:1px solid #8A6224;outline-offset:3px}' +
    /* « Revenir au globe » */
    W(CB, 1) + fort(W.mots(CB + ' .t', 18.5)) + W.fleche(CB, 1) + CB + '{gap:0!important;height:' + n(50) + '!important;padding:0 ' + n(26) + ' 0 ' + n(24) + '!important}' + CB + ' .i{display:none!important}' + CB + ' .t{border:0!important;padding:0!important}' +
    /* un nom long (Faubourg Saint-Honoré) : lettres et marges plus serrées, pour tenir dans la colonne */
    VP + '.lg{padding:0 14px!important}' + VP + '.lg .vm{font-size:16px!important}' + VP + '.lg::after{margin-left:10px;width:20px;height:7px}' +
    /* au téléphone, et dans la vue en grand, la taille que la frise prend au téléphone */
    ':host(.imm) ' + VP + '{height:46px;padding:0 20px!important;margin:-46px auto 0!important}:host(.imm) ' + VP + ' .vm{font-size:16.5px!important}:host(.imm.court) ' + VP + '{margin-top:16px!important}:host(.imm) ' + CB + '{height:46px!important;padding:0 20px!important}:host(.imm) ' + CB + ' .t{font-size:16.5px!important}' +
    '@media (max-width:759px){#atlas #nc#nc .nn{white-space:normal!important}' + VP + '{height:46px;padding:0 20px!important;margin-top:-60px!important}' + VP + ' .vm,' + CB + ' .t{font-size:16.5px!important}' + CB + '{height:46px!important;padding:0 20px!important}}';
  function hote() { return d.querySelector('#host .tg-h'); }
  function dedans() { try { var z = (frameElement.getBoundingClientRect().width / innerWidth || 1).toFixed(3); if (de.style.getPropertyValue('--vz') !== z) de.style.setProperty('--vz', z); } catch (e) {} var h = hote(), r = h && h.shadowRoot; if (!r) return; h.classList.toggle('imm', on); if (!r.getElementById('at-imm')) { var s = el('style'); s.id = 'at-imm'; s.textContent = DED; r.appendChild(s); } }

  var B = el('button', 'aim'), S = el('button', 'aso'), V = el('i', 'avo'), mt = ''; B.type = S.type = 'button';
  function ecris() { var m = T[lg()] || T.fr, b = m[innerWidth < 760 ? 1 : 0]; if (mt === b) return; mt = b; B.textContent = b; B.setAttribute('aria-label', m[0]); S.innerHTML = '<span>' + m[2] + '</span>' + (doigt ? '' : '<kbd>' + m[3] + '</kbd>'); S.setAttribute('aria-label', m[2]); }
  d.body.appendChild(V); d.body.appendChild(S);
  /* sa place : à la suite de « Voyager dans le temps », sur la même ligne ; au téléphone, au bout de cette ligne */
  function pose() {
    ecris(); dedans(); if (on) return tient(); var tg = d.querySelector('#host .tg'), v = tg && tg.querySelector('.mp-voy'); if (!v || on) return;
    if (B.parentNode !== tg) tg.appendChild(B); var a = tg.getBoundingClientRect(), b = v.getBoundingClientRect(); if (!b.width) return;
    var x = innerWidth < 760 ? a.width - B.offsetWidth : b.right - a.left + 30, c = B.getBoundingClientRect(), y = (parseFloat(B.style.getPropertyValue('--aim-y')) || 0) + b.top + b.height / 2 - c.top - c.height / 2; x = x.toFixed(0) + 'px'; y = y.toFixed(1) + 'px';
    if (B.style.getPropertyValue('--aim-x') !== x) B.style.setProperty('--aim-x', x); if (B.style.getPropertyValue('--aim-y') !== y) B.style.setProperty('--aim-y', y);
  }
  /* dans la vue : la gravure ne vient que s'il y a la place ; l'index se cale sur la ligne des flèches */
  function tient() {
    var h = hote(), r = h && h.shadowRoot, c = r && r.getElementById('card'), tg = d.querySelector('#host .tg'); if (!c || innerWidth < 760) return;
    var w = c.offsetWidth, t = r.querySelector('#nc .nn'), k = t ? t.textContent + innerWidth + 'x' + innerHeight : ''; if (h.__k !== k) { h.__k = k; h.classList.remove('serre', 'court'); var trop = function () { var q = h.getBoundingClientRect(); return [].some.call(r.querySelectorAll('#nc .nt,#nc #mp-ai,#nc .v21v'), function (e) { var u = e.getBoundingClientRect(); return u.height && u.bottom > q.bottom - (innerHeight < innerWidth ? 58 : 66); }) || c.getBoundingClientRect().top < q.top + 8; }; { if (trop()) h.classList.add('serre'); if (trop()) h.classList.add('court'); } }
    var i = tg.querySelector('.mp-ixb'), f = tg.querySelector('.gl-n'); if (i && f) { var a = i.getBoundingClientRect(), b = f.getBoundingClientRect(), e = a.top + a.height / 2 - b.top - b.height / 2; if (Math.abs(e) > .6) tg.style.setProperty('--aim-i', ((parseFloat(tg.style.getPropertyValue('--aim-i')) || 0) + e).toFixed(1) + 'px'); }
  }
  /* les mots des deux liens, donnés à la revue quand ils changent, et rappelés de temps en temps (la pastille peut naître après) */
  var dit = '', nd = 0;
  function annonce() { var v = d.querySelector('#host .tg .mp-voy'), m = T[lg()] || T.fr; if (!v) return; var t = [v.textContent, m[innerWidth < 760 ? 1 : 0]], k = t.join('|'); if (k === dit && ++nd % 8) return; dit = k; P.postMessage({ taoaAtlas: 'act', t: t, tl: innerWidth < 760 }, location.origin); }
  window.TAOA_ACT = function (i) { if (i) entre(); else { var v = d.querySelector('#host .tg .mp-voy'); if (v) v.click(); } };
  /* les mots de ces deux boutons, écrits comme les autres : le premier en romain, la suite en italique, chaque fois que l'atlas les change */
  function epele(r) { var v = r.querySelector('#nc .v21v'), b = r.querySelector('#mp-czb .t'); if (v && v.textContent.trim() && !v.querySelector('.vm')) { v.innerHTML = W.dit(v.textContent.trim()); v.firstChild.className = 'vm'; } if (b && b.textContent && !b.querySelector('span')) b.innerHTML = W.dit(b.textContent); }
  var vus = null;
  function veille(r) { if (vus === r || !window.MutationObserver) return; vus = r; new MutationObserver(function () { epele(r); }).observe(r, { childList: true, subtree: true, characterData: true }); }
  function serre() { var h = hote(), r = h && h.shadowRoot, v = r && r.querySelector('.v21v'), c = v && r.getElementById('nc'), t = v && v.textContent + c.clientWidth + on; if (r) { veille(r); epele(r); } if (!v || !v.offsetWidth || v.__t === t) return; v.__t = t; v.classList.remove('lg'); v.classList.toggle('lg', v.offsetWidth > c.clientWidth - 2); }
  setInterval(function () { pose(); annonce(); serre(); }, 250);
  function brume() { V.classList.add('on'); clearTimeout(tv); tv = setTimeout(leve, 2200); }
  function leve() { clearTimeout(tv); V.classList.remove('on'); }
  function regle(v) {
    if (v === on) return; on = window.__IMM = v; de.classList.toggle('imm', v); dedans(); mt = ''; ecris();
    dispatchEvent(new Event('resize')); setTimeout(function () { dispatchEvent(new Event('resize')); }, 120); setTimeout(leve, 420);
    if (v) setTimeout(function () { S.focus({ preventScroll: true }); }, 450); else { var h = d.getElementById('host'); h.scrollTop = 0; pose(); }
  }
  function vrai() { return d.fullscreenElement === de || d.webkitFullscreenElement === de; }
  function dis(v) { P.postMessage({ taoaAtlas: 'im', on: v }, location.origin); }
  function entre() {
    if (on) return; brume(); P.postMessage({ taoaAtlas: 'y' }, location.origin); var rq = !doigt && (de.requestFullscreen || de.webkitRequestFullscreen);
    if (rq && (d.fullscreenEnabled || d.webkitFullscreenEnabled)) { var p; try { p = rq.call(de); } catch (e) { p = null; } if (p && p.catch) p.catch(function () { dis(true); }); return; }
    setTimeout(function () { dis(true); }, 210);
  }
  function sort() { if (!on) return; brume(); if (vrai()) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else setTimeout(function () { dis(false); }, 210); }
  function fsc() { regle(vrai()); }
  d.addEventListener('fullscreenchange', fsc); d.addEventListener('webkitfullscreenchange', fsc);
  addEventListener('message', function (e) { if (e.origin === location.origin && e.source === P && e.data && e.data.taoaAtlas === 'im') regle(!!e.data.on); });
  S.addEventListener('click', function (e) { e.stopPropagation(); sort(); });
  addEventListener('keydown', function (e) { if (e.key !== 'Escape' || !on || vrai()) return; if (d.querySelector('.mp-ix.open')) return; e.preventDefault(); sort(); });
})();
