/* The Art of Adornment · Le Fil des âges : LA VUE IMMERSIVE, 24 décembre 2026.
   Laura-Rachel : « il faut une option pour voir la frise de façon immersive, puis pour sortir de la frise immersive ».
   Un bouton, dans la plaque au téléphone, au bout de la ligne sous la plaque à l'ordinateur : le paysage prend alors tout l'écran, sans titre, sans plaque, sans menu.
   Il ne reste sur lui qu'un mot, « Sortir », en haut à droite ; à l'ordinateur il s'efface quand la souris se repose, et Échap referme aussi.
   À l'ordinateur, c'est le vrai plein écran du navigateur. Au doigt, l'iPhone ne l'ouvre qu'aux vidéos : la revue fait passer le cadre devant toute la page (frise.js).
   On entre et on sort par une brume, de la couleur de celle du paysage : le changement de taille ne se voit pas. ?im=1 : le cadre seul, déjà ouvert (pour les essais). */
(function () {
  'use strict';
  var d = document, de = d.documentElement, P = window.parent, seul = P === window, doigt = matchMedia('(hover:none)').matches;
  if (!/[?&]hb=8/.test(location.search) || !window.__zst) return;
  var T = { fr: ['Voir en immersion', 'Immersion', 'Sortir', 'Échap'], en: ['Immersive view', 'Immersion', 'Exit', 'Esc'], it: ['Vista immersiva', 'Immersione', 'Esci', 'Esc'], zh: ['沉浸观看', '沉浸', '退出', 'Esc'] };
  var LG = (location.search.match(/[?&]l=([a-z]{2})/) || [])[1] || 'fr';
  /* le premier mot en romain, la suite en italique, comme les titres */
  function dit(t) { return '<span>' + t.replace(/^(\S+) (.+)$/, '$1 <em>$2</em>') + '</span>'; }
  function mots() { return T[LG] || T.fr; }
  function el(t, c) { var e = d.createElement(t); if (c) e.className = c; return e; }
  var css = el('style'); css.textContent =
    'button.zim,.hbk button.zim{display:inline-flex;align-items:center;justify-content:center;border:0;margin:0;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent;font:500 10px/1 Outfit,sans-serif;letter-spacing:.17em;text-transform:uppercase;color:#F6F0E4;background:#2A241E;border-radius:20px;padding:8px 16px 7px;transition:background .3s,color .3s}' +
    'button.zim:hover,.hbk button.zim:hover{background:#7C5E2C}' +
    /* au téléphone : dans la plaque, au bout du premier rang ; la zone qui répond au doigt est plus haute que le bouton */
    '.hbk .hbm button.zim{position:absolute;right:10px;top:2px;height:22px;padding:1px 12px 0;font-size:8.5px;letter-spacing:.14em}.hbm .zim::after{content:"";position:absolute;left:-8px;right:-10px;top:-11px;bottom:-5px}' +
    /* la vue ouverte : le bandeau s'en va, la scène prend tout */
    /* sous la scène, la couleur du papier : le cadre est transparent, et ce que le navigateur met derrière un plein écran est noir */
    'html.imm{background:#E9DFCB!important}' +
    'html.imm .dhb,html.imm .dht{display:none!important}' +
    '.zso{position:fixed;z-index:1200;right:14px;top:14px;display:none;align-items:center;gap:10px;border:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;font:500 10.5px/1 Outfit,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#2A241E;padding:13px 17px 12px;border-radius:24px;' +
    'background:rgba(250,247,240,.6);-webkit-backdrop-filter:blur(9px) saturate(1.15);backdrop-filter:blur(9px) saturate(1.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),inset 0 -2px 0 rgba(200,216,206,.55),0 8px 18px -12px rgba(60,44,22,.6);transition:opacity .6s,background .3s}' +
    'html.imm .zso{display:inline-flex}.zso:hover{background:rgba(253,251,246,.92)}.zso::after{content:"";position:absolute;inset:-8px}' +
    '.zso kbd{font:500 8.5px/1 Outfit,sans-serif;letter-spacing:.14em;opacity:.62}' +
    'html.imm.calme .zso{opacity:0}html.imm.calme,html.imm.calme *{cursor:none!important}' +
    '.zvo{position:fixed;inset:0;z-index:1190;pointer-events:none;opacity:0;background:#EDE5D5;transition:opacity .75s ease}.zvo.on{opacity:1;transition:opacity .2s ease}' +
    'html::backdrop{background:#E9DFCB}@media (prefers-reduced-motion:reduce){.zvo,.zvo.on{transition:none}}';
  d.head.appendChild(css);
  var B = el('button', 'zim'), S = el('button', 'zso'), V = el('i', 'zvo'), on = false, f0 = -1, tv = 0, tc = 0; B.type = S.type = 'button';
  function ecris() {
    var m = mots(), kb = !doigt && !seul ? '<kbd>' + m[3] + '</kbd>' : '';
    B._l = [m[0], m[1]]; B.innerHTML = dit(m[0]); B.setAttribute('aria-label', m[0]); S.innerHTML = '<span>' + m[2] + '</span>' + kb; S.setAttribute('aria-label', m[2]); pose();
  }
  d.body.appendChild(V); d.body.appendChild(S);
  /* sa place : la plaque au téléphone, la ligne sous la plaque ailleurs. Au téléphone, le libellé se raccourcit si les deux ne tiennent pas sur le rang */
  function pose() {
    var tel = innerWidth <= 760, M = d.querySelector('.hbk .hbm'), z = window.__zpil; if (!M || !B._l) return;
    if (tel && !window.__socle) { if (B.parentNode !== M) M.appendChild(B); var E = M.querySelector('.hbe'); B.textContent = B._l[0]; if (E && B.offsetWidth && B.offsetLeft < E.offsetLeft + E.offsetWidth + 6) B.textContent = B._l[1]; }
    else if (z) { if (B.parentNode !== z) z.appendChild(B); var t = B._l[tel && !window.__socle ? 1 : 0]; if (B.textContent !== t) B.innerHTML = dit(t); }
  }
  /* la brume : la couleur de celle du paysage où l'on est */
  function brume() { var c = window.ZPAY && window.ZPAY.br; V.style.background = c ? 'rgb(' + c + ')' : ''; V.classList.add('on'); clearTimeout(tv); tv = setTimeout(leve, 2600); }
  function leve() { clearTimeout(tv); V.classList.remove('on'); }
  /* où l'on est du voyage : la scène change de hauteur, la longueur du défilement aussi ; on garde la même part */
  function part() { var m = de.scrollHeight - innerHeight; return m > 0 ? scrollY / m : 0; }
  function regle(v) {
    if (v === on) return; on = window.__IMM = v; de.classList.toggle('imm', v); de.classList.remove('calme');
    if (window.__hbRe) window.__hbRe(); dispatchEvent(new Event('resize'));
    var f = f0, n = 0; (function k() { if (f >= 0) scrollTo(0, Math.round(f * (de.scrollHeight - innerHeight))); if (++n < 14) requestAnimationFrame(k); else { f0 = -1; setTimeout(leve, 160); } })();
    if (window.__voy) window.__voy(false); if (v) bouge(); else pose();
  }
  function vrai() { return d.fullscreenElement === de || d.webkitFullscreenElement === de; }
  function entre() {
    if (on) return; f0 = part(); brume();
    var rq = !doigt && (de.requestFullscreen || de.webkitRequestFullscreen);
    if (rq && (seul || d.fullscreenEnabled || d.webkitFullscreenEnabled)) { var p; try { p = rq.call(de); } catch (e) { p = null; } if (p && p.catch) p.catch(fenetre); return; }
    setTimeout(fenetre, 210);
  }
  /* sans vrai plein écran : la revue fait passer le cadre devant toute la page, et le dit */
  function fenetre() { if (seul) regle(true); else P.postMessage({ frise: 'im', on: true }, '*'); }
  function sort() {
    if (!on) return; f0 = part(); brume();
    if (vrai()) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    setTimeout(function () { if (seul) regle(false); else P.postMessage({ frise: 'im', on: false }, '*'); }, 210);
  }
  function fsc() { if (f0 < 0) f0 = part(); regle(vrai()); }
  d.addEventListener('fullscreenchange', fsc); d.addEventListener('webkitfullscreenchange', fsc);
  addEventListener('message', function (e) { var m = e.data; if (!m || e.source !== P) return; if (m.frise === 'im') { if (f0 < 0) f0 = part(); regle(!!m.on); } else if (m.frise === 'lang' && T[m.l]) { LG = m.l; ecris(); } });
  B.addEventListener('click', function (e) { e.stopPropagation(); entre(); }); S.addEventListener('click', function (e) { e.stopPropagation(); sort(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && on && !vrai()) { e.preventDefault(); sort(); } });
  /* à l'ordinateur, « Sortir » et le curseur s'effacent quand la souris se repose trois secondes : il n'y a plus que le paysage */
  function bouge() { if (doigt) return; de.classList.remove('calme'); clearTimeout(tc); if (on) tc = setTimeout(function () { if (on && !S.matches(':hover,:focus-visible')) de.classList.add('calme'); }, 3200); }
  addEventListener('mousemove', bouge, { passive: true }); addEventListener('keydown', bouge); addEventListener('resize', pose);
  window.__imm = { entre: entre, sort: sort };
  var n = 0; (function att() { var ici = d.querySelector('.hbk .hbm'); if (ici && !B._l) { ecris(); if (d.fonts && d.fonts.ready) d.fonts.ready.then(pose); if (seul && /[?&]im=1/.test(location.search)) regle(true); } else if (ici) pose(); if (!B.parentNode && n++ < 3e3) setTimeout(att, n < 300 ? 100 : 400); /* 29 déc. : sur un réseau lent, le bouton attend sa place aussi longtemps qu'il faut ; 30 déc. : jusqu'à ce qu'il y soit vraiment (au téléphone, la plaque pouvait être là avant l'endroit où il se pose) */ })();
})();
