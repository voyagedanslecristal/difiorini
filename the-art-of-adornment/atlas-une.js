/* The Art of Adornment · l'atlas de la une.
   Rétablit l'atlas validé avec Laura-Rachel le 17 décembre (148 lieux, Atlas en italique et sa phrase, les époques,
   l'index des lieux, la date en tête de fiche, la règle du temps, « Voir de près », les planètes, les dessins des lieux).
   Il vit dans sa propre page (atlas/), montrée dans un cadre à la place du globe des quinze lieux du 15 décembre.
   ?atlas=15 remontre l'ancien globe (globe.js), pour comparer. */
/* LE VERRE DES BOUTONS. 1er janvier 2027, Laura-Rachel : « Les boutons de verre doivent tous avoir le même style » ; carrés, sans bords arrondis ; puis, après neuf tours, « Verre seul et flèche », 18 h 33.
   Une seule recette, celle du Fil des âges (frise/verre.js, frise/vitre.js : VC) et du Voyage (voyage-verre.js) : une vitre plate et transparente, sans reflet, un trait de lumière au bord,
   sans ombre (« Verre clair », 2 janvier 2027). Les mots sont écrits comme les titres de la revue, romain puis italique (W.dit) ; une flèche fine les suit (W.fleche), sauf pour sortir. Le cadre de l'atlas la lit ici
   (parent.TAOA_VERRE), pour « Voir … de près », « Revenir au globe » et « Sortir ». À l'écran : 50 px de haut, mots de 18,5 px ; au téléphone 46 et 16,5. --vz défait l'agrandissement de la page. */
window.TAOA_VERRE = (function () {
  'use strict';
  function n(v) { return 'calc(' + v + 'px/var(--vz,1))'; }
  /* 2 janvier 2027, Laura-Rachel : « Verre clair » (11 h 03), puis « plus verre, plus transparents, plus beaux » (11 h 32). Une vraie vitre : on voit à travers ; sa tranche prend la lumière en haut et à gauche,
     s'ombre d'un rien de vert en bas et à droite ; un fil de lumière en fait le tour. Aucun reflet en travers (11 h 50 : « non pas de reflet »). Jamais plus blanche que le papier : elle se lirait comme une carte.
     c : une carte ou une image passe derrière les mots, elle s'y éclaircit */
  var U = n(.75), BD = 'linear-gradient(90deg,rgba(255,255,255,.85),#fff 22%,rgba(255,255,255,.72) 55%,rgba(255,255,255,.72)) 0 0/100% ' + U + ' no-repeat,linear-gradient(90deg,rgba(255,255,255,.7),rgba(255,255,255,.7) 50%,#fff 72%,rgba(255,255,255,.75)) 0 100%/100% ' + U + ' no-repeat,linear-gradient(rgba(255,255,255,.9),rgba(255,255,255,.75)) 0 0/' + U + ' 100% no-repeat,linear-gradient(rgba(255,255,255,.75),rgba(255,255,255,.9)) 100% 0/' + U + ' 100% no-repeat,' +
    'linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,0)) 0 0/100% 6px no-repeat,linear-gradient(90deg,rgba(255,255,255,.4),rgba(255,255,255,0)) 0 0/6px 100% no-repeat,linear-gradient(0deg,rgba(84,92,70,.15),rgba(84,92,70,0)) 0 100%/100% 6px no-repeat,linear-gradient(270deg,rgba(84,92,70,.10),rgba(84,92,70,0)) 100% 0/6px 100% no-repeat';
  function W(q, c) { var v = c ? 'blur(2.5px) saturate(1.5)' : 'blur(2px) saturate(1.1)';
    return q + '{border:0!important;border-radius:0!important;background:' + BD + (c ? ',linear-gradient(rgba(255,252,244,.34),rgba(255,252,244,.34))' : '') + '!important;background-color:rgba(255,255,255,.05)!important;-webkit-backdrop-filter:' + v + '!important;backdrop-filter:' + v + '!important;box-shadow:0 9px 16px -11px rgba(62,54,34,.24)!important;transition:background-color .35s}' + q + '::before{content:none!important}@media (hover:hover){' + q + ':hover{background-color:rgba(255,255,255,.3)!important}}'; }
  W.n = n;
  /* les mots : Caslon, et l'italique de Garamond */
  W.mots = function (q, c) { return q + '{font:400 ' + n(c) + '/1 "Libre Caslon Display","Noto Serif SC",Georgia,serif;letter-spacing:0;text-transform:none;white-space:nowrap;color:#171412}' + q.split(',').map(function (x) { return x + ' em'; }).join() + '{font:italic 400 1.13em/1 "EB Garamond","Noto Serif SC",Georgia,serif;letter-spacing:0;color:inherit}'; };
  /* la flèche, après les mots ; r : elle revient, avant eux */
  W.fleche = function (q, r) { return q + '::after{content:"";flex:none;position:relative;inset:auto;width:' + n(22) + ';height:' + n(8) + ';margin:0 0 0 ' + n(18) + ';background:currentColor;-webkit-mask:' + W.fl + ' 50%/contain no-repeat;mask:' + W.fl + ' 50%/contain no-repeat' + (r ? ';order:-1;transform:scaleX(-1);margin:0 ' + n(18) + ' 0 0' : '') + '}'; };
  W.fl = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 26 9\' fill=\'none\' stroke=\'%23000\' stroke-width=\'1.05\'%3E%3Cpath d=\'M0 4.5H25.4M21.9 1L25.4 4.5L21.9 8\'/%3E%3C/svg%3E")';
  /* « Voyager dans le temps » : le premier mot en romain, la suite en italique ; le chinois reste droit */
  W.dit = function (t) { t = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); return '<span>' + t.replace(/^(\S+) (.+)$/, '$1 <em>$2</em>') + '</span>'; };
  /* 2 janvier 2027, 12 h 02, Laura-Rachel : « je préfère le lien comme vers les pierres, fais comme ça » : le dessin de « Tout le lexique » (une-plus.css, .up-to), son filet rouge toujours là */
  W.lien = function (q) { return q + '{appearance:none;background:none;border:0;border-bottom:1px solid #A12C1C;border-radius:0;margin:0;padding:' + n(6) + ' 0;font:400 ' + n(12.6) + '/1 Outfit,"Noto Sans SC",sans-serif;letter-spacing:.2em;text-transform:uppercase;white-space:nowrap;color:#171412;cursor:pointer;position:relative;transition:color .25s}' + q + ' em{font-style:normal}' + q + '::after{content:"\\00a0→"}' + q + '::before{content:"";position:absolute;inset:-12px -8px}@media (hover:hover){' + q + ':hover{color:#A12C1C}}'; };
  return W;
})();
(function () {
  'use strict';
  var DIR = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/', Q = '?v=1950';
  if (/[?&]atlas=15\b/.test(location.search)) { var g = document.createElement('script'); g.src = DIR + 'globe.js?v=1250'; document.head.appendChild(g); return; }
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver || !window.postMessage) return;
  var pastille = null, host = B.host, box, hd, fr, io, lang = '', on = false;
  function L() { return B.lang ? B.lang() : 'en'; }
  function make() {
    if (!document.getElementById('at-une-css')) { var s = document.createElement('style'); s.id = 'at-une-css'; s.textContent = 'html.at-im{overflow:hidden!important}html.at-im body{visibility:hidden}.tg-at iframe.at-plein{visibility:visible;position:fixed!important;inset:0!important;z-index:2147483000!important;width:calc(100vw*var(--at-z,1))!important;max-width:none;height:calc(100dvh*var(--at-z,1))!important;margin:0!important;padding:0;border:0;background:#F1EBDE!important;mix-blend-mode:normal!important;transform:none}.tg-at iframe:fullscreen{mix-blend-mode:normal!important}.tg-at iframe:-webkit-full-screen{mix-blend-mode:normal!important}.tg-at iframe::backdrop{background:#F1EBDE}' +
      '.tg.tg-at{position:relative;margin:0 0 34px}.tg-at[class*=at-l] .at-hd{z-index:2}@media (max-width:759px){.tg-at .at-lt{font-size:40px!important;white-space:nowrap}.tg-at .at-ls{font-size:19px!important;margin-top:12px!important}.tg-at[class*=at-l] .at-hd{padding-top:34px!important;margin-bottom:-6px!important}}.tg-at.at-l2 .at-lt{color:#BEA476}.tg-at .at-ls{margin:22px 0 0;font:italic 400 23px/1.3 "EB Garamond","Noto Serif SC",serif;color:#62584E}.tg-at.at-l7 .at-ls,.tg-at.at-la .at-ls,.tg-at.at-l9 .at-ls,.tg-at.at-l1 .at-ls,.tg-at.at-l6 .at-ls{text-align:center}.tg-at[class*=at-l] .at-hd{margin-bottom:-36px!important}.tg-at.at-l3 .at-hd,.tg-at.at-l4 .at-hd{margin-bottom:-62px!important}.tg-at .at-lr{display:flex;justify-content:space-between;margin:0;font:400 calc(var(--at-w,1166px)*.077)/.9 "Libre Caslon Display","EB Garamond",serif;color:#BEA476;letter-spacing:0}.tg-at .at-lr i{font-style:normal}.tg-at .at-lr b{width:.18em}.tg-at .at-lm{font-size:127px}.tg-at.at-l7 .at-hd,.tg-at.at-la .at-hd{padding-top:64px;margin-bottom:-30px}.tg-at .at-lv{margin:0;font:400 calc(var(--at-w,1166px)*.121)/.9 "Libre Caslon Display","EB Garamond",serif;color:#BEA476;letter-spacing:-.01em;white-space:nowrap}.tg-at.at-l8 .at-hd{padding-top:60px;margin-bottom:-26px}.tg-at .at-lx{margin:0;text-align:center;font:400 46px/1 "Libre Caslon Display","EB Garamond",serif;color:#26221E;letter-spacing:.14em;text-transform:uppercase}.tg-at .at-lx em{font:italic 400 .8em/1 "EB Garamond",serif;text-transform:none;letter-spacing:.02em;color:#A8884E;margin:0 .1em}.tg-at.at-l9 .at-hd{padding-top:64px;margin-bottom:-30px}.tg-at[class*=at-l] .at-hd{padding:54px 0 0;margin:0 0 -44px;pointer-events:none}.tg-at .at-lt{margin:0;font:400 58px/1.05 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;color:#26221E;letter-spacing:-.005em}.tg-at .at-lt em{font:italic 400 1.02em/1 "EB Garamond","Noto Serif SC",serif}.tg-at .at-lc{font-size:74px;line-height:.9;color:#C9B28A;letter-spacing:.34em;text-align:center;padding-left:.34em}.tg-at .at-lo{margin:0 0 16px;font:500 10.5px/1 Outfit,"Noto Serif SC",sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#A12C1C}.tg-at.at-l3 .at-lt{font-size:46px}.tg-at.at-l4 .at-hd,.tg-at.at-l6 .at-hd{text-align:center}.tg-at.at-l3 .at-hd,.tg-at.at-l4 .at-hd{margin-bottom:-62px}.tg-at.at-l4 .at-lt,.tg-at.at-l6 .at-lt{font-size:52px}.tg-at .at-hd{position:relative;padding:calc(var(--at-fs,238px)*.16) 0 0;margin:0 0 calc(var(--at-fs,238px)*-.12);pointer-events:none}.tg-at iframe{position:relative;z-index:1}.tg-at.at-t1 .at-hd{padding:10px 0 0;margin:0 0 -10px}.tg-at.at-t2 .at-hd{padding:60px 0 0;margin:0 0 -6px}.tg-at .at-h{margin:0;font-weight:400}.tg-at.at-t1 svg{display:block;width:100%;height:auto;overflow:visible}.tg-at.at-t1 text.w{font:400 92px "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;letter-spacing:.5em;fill:#26221E}.tg-at.at-t1 text.g{font:400 13px "EB Garamond",serif;fill:#86652A}.tg-at .at-sc{display:flex;height:6px;border:1px solid #26221E;box-sizing:border-box}.tg-at .at-sc i{flex:1 1 0}.tg-at .at-sc i:nth-child(odd){background:#26221E}.tg-at .at-lg{display:flex;justify-content:space-between;margin:9px 0 0;font:400 13px/1 "EB Garamond",serif;color:#86652A}.tg-at .at-lg em{font-style:normal;flex:0 0 0;white-space:nowrap;display:flex;justify-content:center}.tg-at .at-lg em:first-child{justify-content:flex-start}.tg-at .at-lg em:last-child{justify-content:flex-end}.tg-at.at-t2 .at-h{margin:44px 0 20px;text-align:center;font:400 calc(var(--at-w,1166px)*.066)/1 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;letter-spacing:.62em;text-indent:.62em;color:#26221E}.tg-at .at-ft{margin:26px 0 0}.tg-at.at-t3 .at-hd{position:absolute;left:0;right:0;top:0;padding:0;margin:0;z-index:0}.tg-at.at-t3{padding-top:10px}.tg-at.at-t3 .at-h{font:italic 400 calc(var(--at-w,1166px)*.36)/.8 "EB Garamond","Noto Serif SC",serif;letter-spacing:-.02em;color:#D8C6A4;text-align:right;padding:calc(var(--at-w,1166px)*.075) calc(var(--at-w,1166px)*.03) 0 0;white-space:nowrap}.tg-at .at-mj{display:flex;justify-content:space-between;margin:0;font:400 var(--at-fs,238px)/.8 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;color:var(--at-c,#D0BB96);letter-spacing:0}.tg-at .at-mj i{font-style:normal}.tg-at iframe{display:block;width:100%;height:1300px;border:0;background:transparent}@media (max-width:560px){.tg.tg-at{margin-bottom:26px}}'; document.head.appendChild(s); }
    box = document.createElement('div'); box.className = 'tg tg-at'; box.id = 'atlas';
    /* 21 décembre (Laura-Rachel) : « Atlas » s'écrit comme les titres des rubriques, en grandes capitales sur toute la largeur */
    hd = document.createElement('div'); hd.className = 'at-hd'; hd.innerHTML = '<h2 class="at-mj" aria-label="Atlas"></h2>'; box.appendChild(hd);
    /* 1er janvier 2027, Laura-Rachel : « sur le globe ces deux liens doivent être comme pour la frise, en haut à droite » : « Voyager dans le temps » et « Voir en immersion » sur une seule pastille
       de verre, à la hauteur du titre (au téléphone, sur la ligne au-dessus de la frise). Le cadre (atlas/immersion.js) en donne les mots et fait ce qu'ils demandent */
    /* 152px : le milieu de la phrase sous le titre, où se centrent les deux vitres. 1er janvier, 18 h 32, Laura-Rachel : « le lien ne doit pas être superposé sur la tranche, juste le titre » */
    var ps = document.createElement('style'), A = '.tg-at .at-ps', W = window.TAOA_VERRE, n = W.n;
    var BT = A + ' button';
    ps.textContent = A + '{position:absolute;z-index:3;right:var(--at-pr,0px);top:calc(152px - 12.8px/var(--vz,1));display:grid;grid-auto-flow:column;grid-auto-columns:auto;gap:' + n(44) + ';transition:opacity .5s}' + A + '[hidden]{display:none}' +
      W.lien(BT) + BT + '{-webkit-tap-highlight-color:transparent}' + A + '.bl button{color:#23385C}' +
      BT + ':focus{outline:none}' + BT + ':focus-visible{outline:1px solid #8A6224;outline-offset:3px}' +
      A + '.tl{top:auto;margin-top:46px}@media (max-width:760px){' + A + '{gap:12px;justify-content:space-between}' + A + '.tl{margin-top:58px;width:calc(100% - 2*var(--at-pr,0px))}' + BT + '{font-size:11px;letter-spacing:.16em}}@media (max-width:379px){' + BT + '{font-size:10px;letter-spacing:.13em}}'; document.head.appendChild(ps);
    ps = pastille = document.createElement('div'); ps.className = 'at-ps' + (/[12]/.test(window.TAOA_EV) ? ' bl' : ''); ps.hidden = true; ps.innerHTML = '<button type="button"></button><button type="button"></button>'; box.appendChild(ps);
    [0, 1].forEach(function (i) { ps.children[i].addEventListener('click', function () { var w = fr.contentWindow; if (i) plY = scrollY; try { w.TAOA_ACT(i); } catch (e) {} }); });
    fr = document.createElement('iframe'); fr.title = 'Atlas'; fr.setAttribute('loading', 'lazy'); fr.setAttribute('allow', 'fullscreen'); fr.setAttribute('allowfullscreen', ''); fr.setAttribute('allowtransparency', 'true'); box.appendChild(fr); reserve();
    if (window.TAOA_PRES && matchMedia('(max-width:760px)').matches) TAOA_PRES(box, 2600, load); else if (window.IntersectionObserver) { io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) load(); }, { rootMargin: '1200px 0px' }); io.observe(box); } else load();
  }
  function load() { if (on) return; on = true; if (io) { io.disconnect(); io = null; } var xp = (location.search.match(/[?&](ep|rg|al|tt|ci|tl|fz|bg|vp|fy|lb)=[0-9a-z]+/g) || []).map(function (x) { return x.slice(1); }).join('&'); if (TV !== 'L' && !/[?&]tl=/.test(location.search)) xp += (xp ? '&' : '') + 'tl=0'; fr.src = DIR + 'atlas/?une=1&v=4232' + (/[12]/.test(window.TAOA_EV) ? '&encre=bleu' : window.TAOA_EV === '4' ? '&encre=noir' : '') + (xp ? '&' + xp : ''); fr.addEventListener('load', langue); }
  /* 30 décembre 2026 (« les parties qui sautent ») : en se préparant, l'atlas annonçait cinq hauteurs de suite (917, 925, 979, 1 518, 1 566 px au téléphone) et la suite de la page sautait à chacune.
     Sa hauteur finale lui est réservée d'avance (celle de la dernière visite, sinon celle mesurée pour cette largeur). Une fois calme, il prend sa hauteur exacte, hors de l'écran si l'on peut ; ensuite, il la change comme avant */
  var haut = 0, dit = 0, calmeT = 0, pose = false, bouge = 0, ne = 0; addEventListener('scroll', function () { bouge = Date.now(); }, { passive: true });
  function cle() { return 'taoa-atlas-h-' + innerWidth + '-' + L(); }
  function reserve() { var v = 0; try { v = +localStorage.getItem(cle()) || 0; } catch (e) {} if (!(v > 600 && v < 3000)) { var w = innerWidth; v = w <= 760 ? 1572 : w < 1200 ? 994 : 1101; } met(v); }
  function met(v) { if (haut === v) return; haut = v; fr.style.height = v + 'px'; }
  function hauteur(v) {
    if (!ne) ne = Date.now(); dit = v; if (pose) { met(v); return retient(); }
    if (v > haut) met(v); clearTimeout(calmeT); calmeT = setTimeout(regle, 9000);
  }
  function retient() { try { localStorage.setItem(cle(), String(haut)); } catch (e) {} }
  function regle() {
    if (dit < haut * .95 && Date.now() - ne < 40000) { calmeT = setTimeout(regle, 2000); return; }   /* il n'a pas fini de se préparer */
    var r = box.getBoundingClientRect(), d = Math.abs(dit - haut);
    if (d > 1 && !(r.top > innerHeight || r.bottom < 0 && Date.now() - bouge > 500)) { calmeT = setTimeout(regle, 700); return; }   /* il est à l'écran : on attend qu'il n'y soit plus */
    var n = box.nextElementSibling, y = n && n.getBoundingClientRect().top; met(dit); if (r.bottom < 0 && n) { y = n.getBoundingClientRect().top - y; if (Math.abs(y) > 1) window.scrollBy({ top: y, behavior: 'instant' }); }
    pose = true; retient();
  }
  /* une main posée sur l'atlas (une fiche ouverte, une liste) : il prend tout de suite la hauteur qu'il demande */
  addEventListener('blur', function () { if (box && document.activeElement === fr && !pose && dit) { clearTimeout(calmeT); pose = true; } });
  /* 1er janvier 2027, Laura-Rachel : « l'image animée du globe est coupée sur la droite, elle doit aller jusqu'au bord extrême de l'écran » : une toile, du bord droit du cadre au bord de l'écran,
     où l'atlas (atlas/v21.js) dessine la suite de son ciel. Le cadre ne change pas de largeur : rien d'autre ne bouge */
  var toile = null;
  window.TAOA_BORD = {
    echelle: function () { return fr.getBoundingClientRect().width / (fr.contentWindow.innerWidth || 1) || 1; },
    large: function () { return im || document.fullscreenElement || innerWidth < 760 ? 0 : Math.max(0, document.documentElement.clientWidth - fr.getBoundingClientRect().right); },
    cache: function () { if (toile) toile.style.display = 'none'; },
    toile: function (haut, h, W, H, av) {   /* av : de combien elle entre dans le cadre, le temps du raccord (V21BORD) */
      var w = this.large(); if (!w) { this.cache(); return null; }
      if (!toile) { toile = document.createElement('canvas'); toile.className = 'at-bord'; toile.setAttribute('aria-hidden', 'true'); toile.style.cssText = 'position:absolute;z-index:1;pointer-events:none;max-width:none'; }
      if (toile.parentNode !== box) box.appendChild(toile);
      var z = fr.getBoundingClientRect().width / (fr.offsetWidth || 1) || 1, k = this.echelle() / z, s = toile.style, v = { display: 'block', left: (fr.offsetLeft + fr.offsetWidth + (Math.floor(fr.getBoundingClientRect().right * devicePixelRatio) / devicePixelRatio - fr.getBoundingClientRect().right) / z - (av || 0) * k).toFixed(3) + 'px', top: (fr.offsetTop + haut * k).toFixed(1) + 'px', width: (w / z + 1 + (av || 0) * k).toFixed(1) + 'px', height: (h * k).toFixed(1) + 'px', mixBlendMode: getComputedStyle(fr).mixBlendMode };
      for (var n in v) if (toile['_' + n] !== v[n] || n === 'display' && s.display !== 'block') s[n] = toile['_' + n] = v[n];
      if (toile.width !== W || toile.height !== H) { toile.width = W; toile.height = H; }
      return toile.getContext('2d');
    }
  };
  function langue() { if (fr && fr.contentWindow) fr.contentWindow.postMessage({ taoaAtlas: 'l', l: L() }, location.origin); }
  window.addEventListener('message', function (ev) {
    if (ev.origin !== location.origin || !fr || ev.source !== fr.contentWindow || !ev.data) return;
    var d = ev.data;
    if (d.taoaAtlas === 'h' && d.h > 200 && !im) hauteur(d.h);
    if (d.taoaAtlas === 'act' && pastille) { [0, 1].forEach(function (i) { var b = pastille.children[i], t = String(d.t[i] || ''); if (b.textContent !== t) b.innerHTML = window.TAOA_VERRE.dit(t); }); pastille.hidden = !d.t[0]; pastille.classList.toggle('tl', !!d.tl); pastille.style.setProperty('--vz', (fr.getBoundingClientRect().width / (fr.offsetWidth || 1) || 1).toFixed(3)); pastille.style.setProperty('--at-pr', Math.max(0, box.clientWidth - fr.offsetLeft - fr.offsetWidth) + 'px'); }   /* ses mots suivent la langue, et le voyage en cours */
    if (d.taoaAtlas === 'y') plY = scrollY;
    if (d.taoaAtlas === 'im') immersion(!!d.on);
    if (d.taoaAtlas === 'w') { var dy = +d.dy || 0, dx = +d.dx || 0; if (dy || dx) window.scrollBy({ left: dx, top: dy, behavior: d.doux ? 'smooth' : 'auto' }); }   /* la molette sur l'atlas fait défiler la page */
    if (d.taoaAtlas === 'e' && /^[a-z0-9-]{1,80}$/.test(d.slug)) { var t = document.createElement('a'); t.href = DIR + d.slug; t.dataset.slug = d.slug; t.style.display = 'none'; host.appendChild(t); t.click(); if (t.parentNode) t.parentNode.removeChild(t); }
  });
  /* 31 décembre, Laura-Rachel : « un bouton qui permet de voir en plus grand (comme pour la frise) » (atlas/immersion.js). Là où le navigateur n'ouvre pas le vrai plein écran à une page
     (iPhone), le cadre passe devant toute la page, sans quitter sa place (le déplacer le rechargerait) ; une cale garde sa hauteur dessous, et la sortie rend la page exactement où elle était */
  var im = false, imY = 0, cale = null;
  function immersion(v) {
    if (v !== im) {
      var de = document.documentElement; im = v;
      if (v) {
        imY = fr.getBoundingClientRect().top; cale = document.createElement('div'); cale.style.height = fr.offsetHeight + 'px'; box.insertBefore(cale, fr);
        de.classList.add('at-im'); fr.classList.add('at-plein'); if (fr.showPopover) { fr.setAttribute('popover', 'manual'); try { fr.showPopover(); } catch (e) {} }
        var z = fr.getBoundingClientRect().width / de.clientWidth || 1; if (Math.abs(z - 1) > .02) fr.style.setProperty('--at-z', (1 / z).toFixed(4));
      } else {
        try { if (fr.hidePopover && fr.hasAttribute('popover')) fr.hidePopover(); } catch (e) {} fr.removeAttribute('popover'); fr.style.removeProperty('--at-z');
        fr.classList.remove('at-plein'); de.classList.remove('at-im'); if (cale) { cale.remove(); cale = null; }
        var n = 0; (function k() { var d = fr.getBoundingClientRect().top - imY; if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: 'instant' }); if (++n < 6) requestAnimationFrame(k); })();
      }
    }
    fr.contentWindow.postMessage({ taoaAtlas: 'im', on: im }, location.origin);
  }
  /* le vrai plein écran fait parfois remonter la page : elle est rendue où elle était */
  var plY = 0; document.addEventListener('fullscreenchange', function () { if (document.fullscreenElement || !plY) return; var y = plY, n = 0; plY = 0; (function k() { if (Math.abs(scrollY - y) > 1) window.scrollTo({ top: y, behavior: 'instant' }); if (++n < 40) requestAnimationFrame(k); })(); });
  /* la une se recompose à chaque changement de langue et à chaque retour d'un essai : le cadre, gardé entier, y reprend sa place */
  function ensure() {
    var ct = host.querySelector('.pv-ct'); if (!ct || ct.querySelector('.pv-ar')) return; var rs = ct.querySelectorAll('.pv-rs'); if (rs.length < 3) return;
    if (!box) make();
    var ok = false; for (var n = rs[2].nextElementSibling; n && !n.classList.contains('pv-rs'); n = n.nextElementSibling) if (n === box) { ok = true; break; }
    if (!ok) rs[2].parentNode.insertBefore(box, rs[2].nextSibling);
    var l = L(); if (l !== lang) { lang = l; if (on) langue(); }
    titre();
  }
  /* le titre. Sans ?tt= : grandes capitales comme les rubriques. ?tt=1 le méridien (le mot sur un arc gradué en longitudes) ·
     ?tt=2 la planche (une échelle gravée ouvre et ferme l'atlas, comme le bord d'une carte) · ?tt=3 le globe passe devant (grand italique derrière le globe) */
  var TT = { fr: 'Atlas', en: 'Atlas', it: 'Atlante', zh: '地图集' }, TL = (location.search.match(/[?&]tl=([0-9a])/) || [])[1] || (!/[?&](tt=[1-3]|ep=[4-9])/.test(location.search) ? '2' : ''), TV = TL && TL !== '0' ? 'L' :   /* 22 décembre, Laura-Rachel : « garde le titre actuel, mais passe-le en beige » (« Atlas de la parure », ?tl=2, par défaut) ; « les lieux où… » en sous-titre, juste en dessous */
     /[?&]ep=[4-9]/.test(location.search) ? '0' : (location.search.match(/[?&]tt=([1-3])/) || [])[1] || '';   /* ep=4, 5 : le mot ATLAS est dans le cadre, derrière les époques */
  var CI = /[?&]ci=1/.test(location.search) && window.innerWidth >= 760;   /* 22 décembre : le ciel ne déborde plus (il gênait la lecture) */   /* validé le 22 décembre : le ciel sort du cadre */ if (CI) setInterval(function () { if (box) titre(); }, 500);
  function meridien(up) {
    var cx = 600, R = 1500, cy = 200 + Math.sqrt(R * R - 540 * 540), A = Math.asin(540 / R), P = function (r, f) { return (cx + r * Math.sin(f)).toFixed(1) + ' ' + (cy - r * Math.cos(f)).toFixed(1); };
    var arc = function (r) { return 'M' + P(r, -A) + 'A' + r + ' ' + r + ' 0 0 1 ' + P(r, A); }, s = '<svg viewBox="0 0 1200 236" aria-hidden="true"><defs><path id="at-arc" d="' + arc(R) + '"/></defs>';
    s += '<path d="' + arc(R - 30) + '" fill="none" stroke="#26221E" stroke-width="1"/><path d="' + arc(R - 39) + '" fill="none" stroke="rgba(38,34,30,.45)" stroke-width=".6"/>';
    for (var d = -180; d <= 180; d += 5) { var f = d / 180 * A, big = d % 30 === 0; s += '<path d="M' + P(R - 30, f) + 'L' + P(R - (big ? 39 : d % 10 ? 33 : 36), f) + '" stroke="#26221E" stroke-width="' + (big ? 1 : .6) + '"/>';
      if (big) s += '<text class="g" transform="translate(' + P(R - 52, f) + ') rotate(' + (f * 180 / Math.PI).toFixed(2) + ')" text-anchor="middle">' + Math.abs(d) + '°</text>'; }
    return s + '<text class="w" text-anchor="middle"><textPath href="#at-arc" startOffset="50%">' + up + '</textPath></text></svg>';
  }
  function titre() {
    if (!hd) return; var lg = L(), w = TT[lg] || 'Atlas', up = w.toLocaleUpperCase(lg), key = TV + w;
    if (hd.dataset.w !== key) {
      hd.dataset.w = key; box.classList.toggle('at-t' + TV, !!TV);
      if (TV === '1') hd.innerHTML = '<h2 class="at-h" aria-label="' + w + '">' + meridien(up) + '</h2>';
      else if (TV === '2') { var g = ''; for (var i = 0; i < 36; i++) g += '<i></i>'; var lb = ['180°', '120°', '60°', '0°', '60°', '120°', '180°'].map(function (x) { return '<em>' + x + '</em>'; }).join('');
        hd.innerHTML = '<span class="at-sc">' + g + '</span><span class="at-lg">' + lb + '</span><h2 class="at-h">' + up + '</h2>'; if (!box.querySelector('.at-ft')) { var ft = document.createElement('span'); ft.className = 'at-sc at-ft'; ft.innerHTML = g; box.appendChild(ft); } }
      else if (TV === 'L') { var f = lg === 'fr';                                     /* 22 décembre : « ATLAS trop grand… d'autres mots ou phrases » ; en-têtes légers ?tl=1…6 */
        box.classList.add('at-l' + TL);
        hd.innerHTML = TL === '1' ? '<h2 class="at-lt at-lc">' + up + '</h2>'
          : TL === '2' ? '<h2 class="at-lt">' + ({ fr: 'Atlas <em>de la</em> parure', it: 'Atlante <em>dell’</em>ornamento', zh: '装饰地图集' }[lg] || 'Atlas <em>of</em> Adornment') + '</h2>'
          : TL === '3' ? '<p class="at-lo">' + w + '</p><h2 class="at-lt">' + (f ? 'Les lieux où la parure a fait l’histoire' : 'The places where adornment made history') + '</h2>'
          : TL === '4' ? '<p class="at-lo">' + w + '</p><h2 class="at-lt"><em>' + (f ? 'Le tour du monde de la parure' : 'Around the world of adornment') + '</em></h2>'
          : TL === '7' ? '<h2 class="at-lr" aria-label="Atlas de la parure">' + (function (t) { return t.split('').map(function (c) { return c === ' ' ? '<b></b>' : '<i>' + c + '</i>'; }).join(''); })(f ? 'ATLAS DE LA PARURE' : 'ATLAS OF ADORNMENT') + '</h2>'
          : TL === '8' ? '<h2 class="at-lv">' + (f ? 'Atlas de la parure' : 'Atlas of Adornment') + '</h2>'
          : TL === '9' ? '<h2 class="at-lx"><span>Atlas</span> <em>' + (f ? 'de la' : 'of') + '</em> <span>' + (f ? 'parure' : 'Adornment') + '</span></h2>'
          : TL === 'a' ? '<h2 class="at-lr at-lm" aria-label="' + w + '">' + (function (t) { return t.split('').map(function (c) { return c === ' ' ? '<b></b>' : '<i>' + c + '</i>'; }).join(''); })(up) + '</h2>'
          : TL === '5' ? '<h2 class="at-lt">' + (f ? 'La parure, <em>lieu par lieu</em>' : 'Adornment, <em>place by place</em>') + '</h2>'
          : '<h2 class="at-lt"><em>' + (f ? 'Géographie de la parure' : 'A geography of adornment') + '</em></h2>';
        if (TL !== '3' && TL !== '4') hd.innerHTML += '<p class="at-ls">' + ({ fr: 'Les lieux où la parure a fait l’histoire', it: 'I luoghi in cui l’ornamento ha fatto la storia', zh: '饰物书写历史的地方' }[lg] || 'The places where adornment made history') + '</p>'; }
      else if (TV === '0') hd.innerHTML = '';
      else if (TV === '3') hd.innerHTML = '<h2 class="at-h">' + w + '</h2>';
      else hd.innerHTML = '<h2 class="at-mj" aria-label="' + w + '">' + up.split('').map(function (c) { return '<i>' + c + '</i>'; }).join('') + '</h2>';
    }
    var m = host.querySelector('.n-rk .mj.n1') || host.querySelector('.n-rk .mj'); if (!m) return; var fs = getComputedStyle(m).fontSize;
    if (box.style.getPropertyValue('--at-fs') !== fs) box.style.setProperty('--at-fs', fs);
    if (CI && fr) {                                                              /* ?ci=1 : le cadre va d'un bord de l'écran à l'autre, son contenu garde les marges de la page ; le ciel peut sortir */
      var rb = box.getBoundingClientRect(), z = rb.width / (box.offsetWidth || 1) || 1, vw = document.documentElement.clientWidth, pl = Math.max(0, rb.left / z), wd = vw / z;
      var a1 = wd.toFixed(1) + 'px', a2 = (-pl).toFixed(1) + 'px'; if (fr.style.width !== a1) { fr.style.width = a1; fr.style.maxWidth = 'none'; } if (fr.style.marginLeft !== a2) fr.style.marginLeft = a2;
      try { var de = fr.contentDocument && fr.contentDocument.documentElement; if (de) { var p1 = pl.toFixed(1) + 'px', p2 = Math.max(0, wd - pl - box.offsetWidth).toFixed(1) + 'px'; if (de.style.getPropertyValue('--v21-pl') !== p1) de.style.setProperty('--v21-pl', p1); if (de.style.getPropertyValue('--v21-pr') !== p2) de.style.setProperty('--v21-pr', p2); } } catch (e) {}
    }
    var bw = box.clientWidth + 'px'; if (box.style.getPropertyValue('--at-w') !== bw) box.style.setProperty('--at-w', bw);
  }
  window.addEventListener('resize', function () { setTimeout(titre, 300); });
  new MutationObserver(ensure).observe(host, { childList: true, subtree: true }); ensure();
})();
