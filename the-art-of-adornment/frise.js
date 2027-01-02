/* The Art of Adornment · la frise : le voyage dans la profondeur du temps.
   Bloc autonome de la une, posé après la première rubrique. La frise vit dans sa propre page (frise/), montrée dans un cadre
   qui reste à l'écran pendant qu'on fait défiler la revue : le défilement de la page fait avancer dans le temps. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host || !window.MutationObserver || !window.postMessage) return;
  var host = B.host, DIR = (window.TAOA_BASE != null ? window.TAOA_BASE : '/the-art-of-adornment') + '/', Q = '?v=1407';
  var SK = { en: 'Skip The Thread of Ages', fr: 'Passer Le Fil des âges', it: 'Salta Il filo dei secoli', zh: '跳过岁月之线' };
  var UI = { en: ['The Thread of Ages'], fr: ['Le Fil des âges'], it: ['Il filo dei secoli'], zh: ['岁月之线'] };
  /* 1er janvier 2027, Laura-Rachel : « le fil des âges doit être écrit en haut, comme pour les autres ». Le titre et sa ligne se tiennent au-dessus du paysage, écrits et posés comme ceux de l'Atlas ;
     le bord de la vitre passe au bas des lettres (encart-verre.js). Il n'est donc plus répété sous la barre (frise/vitre.js) */
  var TT = { en: ['The Thread <em>of</em> Ages', 'Adornment, <br>from prehistory to today'], fr: ['Le Fil <em>des</em> âges', 'La parure, de la <br>préhistoire à nos jours'], it: ['Il filo <em>dei</em> secoli', 'L’ornamento, dalla <br>preistoria a oggi'], zh: ['岁月之线', '从史前到今天<br>的饰物'] };
  var te, box, sp, fr, sl, sk, lang = '', H = 0, S = 0, Z = true, ready = false, raf = 0, lastY = -1;
  function L() { var l = B.lang ? B.lang() : 'en'; return UI[l] ? l : 'en'; }
  function el(t, c) { var e = document.createElement(t); if (c) e.className = c; return e; }
  function navH() { if (!B.nav) return 0; var b = Math.round(B.nav.getBoundingClientRect().bottom); return b > 0 ? b : innerWidth <= 760 ? 51 : 48; }   /* page rouverte à mi-chemin : le grand en-tête est encore loin au-dessus ; sans cela la frise prenait des milliers de pixels pendant deux secondes */
  /* le cadre occupe tout l'écran sous l'en-tête, d'un bord à l'autre de la fenêtre */
  /* au téléphone, la barre du navigateur se replie et se déploie : on garde la plus petite hauteur vue, pour que rien ne saute */
  var doigt = !!(window.matchMedia && matchMedia('(hover:none)').matches), vw0 = 0, vh0 = 0, nv0 = 0;
  /* 22 décembre : « la frise doit prendre plus de place » : elle occupe tout l'écran sous l'en-tête, d'un bord à l'autre */
  /* 30 décembre : au téléphone, sous le verre, une ligne porte l'invitation puis le titre. Elle prend le vide qui séparait la frise de la suite : le paysage garde sa hauteur, la page sa longueur */
  function plus() { return HB !== '8' || innerWidth > 760 ? 0 : Math.round(30 * Math.max(.8, Math.min(1.1, (rawH() + 28) / 763, (innerWidth - 24) / 416))); }
  function frameH() { return rawH() + plus(); }
  function rawH() {
    if (!doigt) return Math.max(360, innerHeight - navH());
    if (vw0 !== innerWidth) { vw0 = innerWidth; vh0 = innerHeight; nv0 = 0; } vh0 = Math.min(vh0, innerHeight); if (scrollY > 200) nv0 = navH();
    /* 2 janvier : seule sur sa page, au téléphone, la frise tient avec sa barre du bas dans ce qu'on voit, sous l'en-tête et le titre */
    if (document.documentElement.dataset.pg === 'frise' && innerWidth <= 760 && !im) return Math.max(430, vh0 - Math.round(sp.getBoundingClientRect().top + scrollY)) - 30;
    return Math.max(360, vh0 - (nv0 || Math.min(navH(), 51)));
  }
  /* de combien le titre et la phrase mordent sur le paysage, devant lui : un tiers de la hauteur de leurs capitales */
  var MO = .34;
  function derriere() {
    var L = [te.firstChild, te.lastChild]; if (!L[0] || !te.clientWidth) return; var z = parseFloat(te.style.zoom) || 1, c = getComputedStyle(te), w = te.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight);
    L.forEach(function (e) { e.style.fontSize = ''; e.style.marginBottom = '0'; });
    /* 2 janvier, 15 h 12, au téléphone : « le titre devrait être superposé sur l'image, comme pour tous les encarts en plus » : le bord du paysage traverse le pied des lettres, la phrase est sur l'image, à gauche du bouton */
    if (innerWidth <= 759) {
      var t = L[0], k0 = w / t.offsetWidth, b0 = t.querySelector('i'); if (k0 < 1) t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * k0 * .99).toFixed(2) + 'px';
      if (!b0) { b0 = el('i'); b0.style.cssText = 'display:inline-block;width:0;height:0'; t.appendChild(b0); }
      te.style.setProperty('--tfp', ((te.getBoundingClientRect().bottom - b0.getBoundingClientRect().bottom) / z + parseFloat(getComputedStyle(t).fontSize) * (lang === 'zh' ? .8 : .66) * MO).toFixed(1) + 'px'); return;
    }
    te.style.removeProperty('--tfp');
    var g = parseFloat(c.columnGap) || 0, k = (w - g) / (L[0].offsetWidth + L[1].offsetWidth); if (k < 1) L.forEach(function (e) { e.style.fontSize = (parseFloat(getComputedStyle(e).fontSize) * k * .995).toFixed(2) + 'px'; });
    L.forEach(function (e) {
      var b = e.querySelector('i'); if (!b) { b = el('i'); b.style.cssText = 'display:inline-block;width:0;height:0'; e.appendChild(b); }
      var pied = (e.getBoundingClientRect().bottom - b.getBoundingClientRect().bottom) / z, cap = parseFloat(getComputedStyle(e).fontSize) * (lang === 'zh' ? .8 : .66); e.style.marginBottom = (-(pied + cap * MO)).toFixed(2) + 'px';
    });
  }
  function large() {
    var p = box.parentNode; if (!p || !p.offsetWidth) return; var r = p.getBoundingClientRect(), z = r.width / p.offsetWidth, cs = getComputedStyle(p), W = document.documentElement.clientWidth;
    box.style.zoom = Math.abs(z - 1) > .002 ? (1 / z).toFixed(5) : ''; box.style.width = W + 'px'; box.style.marginLeft = -(r.left + parseFloat(cs.paddingLeft) * z).toFixed(2) + 'px';
    box.style.setProperty('--tfx', Math.max(0, r.left + parseFloat(cs.paddingLeft) * z).toFixed(1) + 'px');
    if (te) { te.style.zoom = z.toFixed(5); te.style.paddingLeft = te.style.paddingRight = (Math.max(0, r.left / z + parseFloat(cs.paddingLeft))).toFixed(2) + 'px'; }
    if (te) derriere();
    feuille();
  }
  /* 21 décembre : quand la frise est posée sur une feuille de la une (parties.js), son cadre prend exactement la largeur de la feuille :
     les textes de gauche et de droite, la ligne du bas restent dans la feuille au lieu d'en dépasser. Et la feuille suivante,
     qui remonte sur le bas de celle-ci, ne recouvre plus la ligne du bas : la frise garde une marge sous elle */
  var fe = '';
  function feuille() {
    if (!box || !fr) return; var f = box.querySelector(':scope > .gp-fe.gp-sec'), l = 0, w = 0;
    /* 22 décembre : la frise ne se règle plus sur la largeur de la feuille, elle va d'un bord à l'autre de la fenêtre; la feuille, qui ne se voyait plus qu'en transparence sous elle, s'efface */
    if (f) f.style.visibility = 'hidden';
    if (f && !f._tf && window.ResizeObserver) { f._tf = 1; new ResizeObserver(function () { feuille(); }).observe(f); }
    var k = l + '|' + w; if (k === fe) return; fe = k;
    fr.style.marginLeft = w ? l + 'px' : ''; fr.style.width = w ? w + 'px' : '';
    if (FR === '5') box.style.marginBottom = f ? '44px' : '0';
  }
  function lay() {
    if (!box || !box.parentNode) return; large(); var fh = frameH(), q = plus();
    if (q !== (box._q || 0)) { box._q = q; box.style.setProperty('padding-bottom', q ? '0' : '', q ? 'important' : ''); box.style.setProperty('margin-bottom', q ? Math.round(-.2 * q) + 'px' : '0', q ? 'important' : ''); }
    fr.style.height = fh + 'px'; fr.style.top = (FR === '3' || FR === '5') ? '0' : navH() + 'px'; sp.style.height = (fh + course()) + 'px'; push();
  }
  /* 19 décembre : le voyage se fait toujours en défilant la page, mais sur trois écrans et demi au plus, et non plus sur trente :
     le défilement est rapporté à toute la profondeur du temps, et un lien permet de passer la frise */
  /* 20 décembre : la frise ne retient plus la descente. Elle tient dans un seul écran, que la page dépasse d'un tour de molette ;
     on voyage dans le temps à l'intérieur, en glissant de côté, par la ligne du bas ou les flèches. Le défilement de la page ne la mène plus. */
  var LIBRE = true;
  /* 21 décembre, 10 h 23 : ?fr=5, la molette sur la frise y fait voyager ; aux deux bouts du voyage, ou en dehors, la page défile.
     La frise laisse voir le haut de la suite en dessous, où la molette fait continuer la revue */
  /* 21 décembre : propositions pour avancer sans glisser de côté (?fr=1 elle avance seule, 2 une halte d'un écran, 3 la traversée, 4 les flèches) */
  /* 21 décembre, 12 h 08 : ?fr=5 retenu par Laura-Rachel, c'est désormais la frise du site */
  var FR = (location.search.match(/[?&]fr=([1-5])/) || [])[1] || '5';
  /* 22 décembre : le titre « La frise » passe dans la frise elle-même (?hb=1 dans le ciel, 2 gravé dans le sol, 3 sur la plaque de verre), avec les infos des coins agrandies et la plaque de verre détachée */
  /* 23 décembre : Laura-Rachel retient le titre dans le ciel, c'est désormais la frise du site ; ?hb=2 ou 3 montrent les deux autres essais, ?hb=0 l'habillage d'avant */
  /* le téléphone garde pour l'instant l'habillage d'avant : à la hauteur réelle de son écran, la plaque et le cartel ne laissent plus de place à l'œuvre (?hb=1 l'y montre quand même) */
  /* 23 décembre, 11 h 14 : Laura-Rachel retient « le socle » et le titre « Le Fil des âges ». Plus rien n'est posé sur le paysage, qui s'arrête d'un trait net :
     le titre, en très grand, les époques, les œuvres et la date se tiennent dessous, sur la page, autour d'une seule dalle de verre (habillage.js, ?hb=8).
     C'est désormais la frise du site, à l'ordinateur comme au téléphone ; ?hb=1 montre l'habillage d'avant (le titre dans le ciel), ?hb=0 celui d'avant encore,
     ?hb=4 à 7 et 9 les essais écartés ; ?nt= essaie un autre titre */
  var HB = (location.search.match(/[?&]hb=([0-9])/) || [])[1] || '8'; if (HB === '0') HB = '';
  var HBX = ((location.search.match(/[?&]nt=[^&]*/) || [''])[0] + (location.search.match(/[?&]vr=[12]/) || [''])[0] + (location.search.match(/[?&]vt=0/) || [''])[0]).replace(/\?/g, '&');
  if (FR === '2') LIBRE = false;
  function course() { if (LIBRE) return 0; var fh = frameH(); return ready && Z ? Math.min(Math.max(0, H - fh), Math.round(fh * (FR === '2' ? 1 : 3.5))) : 0; }
  function y0() { return parseFloat(fr.style.top) || navH(); }
  function push() {
    if (FR === '3') return trav();
    if (FR === '5') return cap();
    if (LIBRE) return;
    if (!ready || !Z || !fr.contentWindow) return; var r = sp.getBoundingClientRect(), max = Math.max(0, (H || 0) - frameH()), T = course();
    var y = Math.round(T ? max * Math.max(0, Math.min(1, (y0() - r.top) / T)) : 0); if (y === lastY) return; lastY = y;
    fr.contentWindow.postMessage({ frise: 'y', y: y }, '*');
  }
  /* la traversée : la frise n'est pas retenue ; le temps avance à mesure que son cadre traverse l'écran */
  function trav() {
    if (!ready || !Z || !fr.contentWindow) return; var r = fr.getBoundingClientRect(), vh = innerHeight, n = navH(), max = Math.max(0, (H || 0) - frameH());
    var a = vh * .8, b = n - r.height * .45, p = Math.max(0, Math.min(1, (a - r.top) / (a - b)));
    var y = Math.round(max * p); if (y === lastY) return; lastY = y; fr.contentWindow.postMessage({ frise: 'y', y: y }, '*');
  }
  /* elle avance seule : une œuvre toutes les cinq secondes tant qu'on la voit ; une main posée dessus la suspend un moment */
  var vis = false, rep = 0;
  function auto() {
    if (FR !== '1') return; var r = sp.getBoundingClientRect(); vis = r.top < innerHeight * .5 && r.bottom > innerHeight * .5;
    if (vis && ready && !document.hidden && Date.now() > rep && fr.contentWindow) fr.contentWindow.postMessage({ frise: 'step', dir: 1, loop: 1 }, '*');
  }
  /* la frise prend la molette quand on la voit presque entière */
  var capOn = null;
  function cap() {
    if (!fr.contentWindow) return; var r = fr.getBoundingClientRect(), n = navH(), v = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, n)), on = v > r.height * .8;
    /* la suite qu'on voit sous la frise se montre déjà : le grand titre de la rubrique suivante est révélé sans attendre */
    if (on) { var nx = box.nextElementSibling, rk = nx && nx.querySelector('.n-rk'); if (rk && !rk.classList.contains('vu') && rk.getBoundingClientRect().top < innerHeight) rk.classList.add('vu'); }
    if (on !== capOn) { capOn = on; fr.contentWindow.postMessage({ frise: 'cap', on: on }, '*'); }
  }
  /* 24 décembre, Laura-Rachel : « il faut une option pour voir la frise de façon immersive, puis pour sortir de la frise immersive ».
     La frise la demande (frise/immersion.js) quand le navigateur n'ouvre pas le vrai plein écran à une page : l'iPhone ne l'ouvre qu'aux vidéos. Le cadre passe alors devant tout,
     sans quitter sa place dans la page (le déplacer le rechargerait) : dans la couche du dessus (popover) là où elle existe, sinon en position fixe. Une cale garde sa hauteur dessous,
     et la sortie rend la page exactement où elle était. Android y ajoute le vrai plein écran */
  var im = false, imY = 0, cale = null;
  function immersion(on) {
    if (on !== im && sp) {
      im = on; var de = document.documentElement;
      if (on) {
        imY = fr.getBoundingClientRect().top; cale = el('div'); cale.style.height = sp.style.height; box.insertBefore(cale, sp);
        de.classList.add('tf-im'); box.classList.add('tf-porte'); sp.classList.add('tf-plein');
        if (sp.showPopover) { sp.setAttribute('popover', 'manual'); try { sp.showPopover(); } catch (e) { } }
        if (doigt && /Android/i.test(navigator.userAgent) && sp.requestFullscreen) sp.requestFullscreen({ navigationUI: 'hide' }).catch(function () { });
      } else {
        if (document.fullscreenElement === sp) document.exitFullscreen().catch(function () { });
        try { if (sp.hidePopover && sp.hasAttribute('popover')) sp.hidePopover(); } catch (e) { } sp.removeAttribute('popover');
        sp.classList.remove('tf-plein'); box.classList.remove('tf-porte'); de.classList.remove('tf-im'); if (cale) { cale.remove(); cale = null; }
        vw0 = 0; lay(); var n = 0; (function k() { var d = fr.getBoundingClientRect().top - imY; if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: 'instant' }); if (++n < 6) requestAnimationFrame(k); })();
      }
    }
    fr.contentWindow.postMessage({ frise: 'im', on: im }, '*');
  }
  /* sortie par le système (le geste retour d'Android) : on sort de la vue aussi */
  document.addEventListener('fullscreenchange', function () { if (im && !document.fullscreenElement && /Android/i.test(navigator.userAgent)) immersion(false); });
  var nh = -1;
  function tick() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; var n = navH(); feuille(); if (n !== nh) { nh = n; lay(); } else push(); }); }
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || !d.frise || !fr || e.source !== fr.contentWindow) return;
    if (d.frise === 'size') { H = +d.h || 0; S = +d.s || 0; Z = !!d.z; ready = true; lastY = -1; capOn = null; lay(); }
    /* la molette rendue par la frise : la page défile comme si le cadre n'était pas là */
    else if (d.frise === 'wheel') { var dy = +d.dy || 0; if (dy) window.scrollBy({ top: dy, behavior: d.smooth ? 'smooth' : 'auto' }); }
    else if (d.frise === 'align') { var ra = fr.getBoundingClientRect(); if (Math.abs(ra.top - navH()) > 2) window.scrollTo({ top: Math.round(scrollY + ra.top - navH()), behavior: 'smooth' }); }
    else if (d.frise === 'im') immersion(!!d.on);
    else if (d.frise === 'main') rep = Date.now() + 15000;
    else if (d.frise === 'go') { var r = sp.getBoundingClientRect(); var mx = Math.max(1, H - frameH()); window.scrollTo({ top: Math.round(scrollY + r.top - y0() + course() * Math.min(1, d.y / mx)), behavior: d.smooth ? 'smooth' : 'auto' }); }
  });
  function make() {
    if (!document.getElementById('tf-css')) {
      var s = el('style'); s.id = 'tf-css';
      s.textContent = '.tf{position:relative;margin:0 0 34px;max-width:none}.tf>.pv-sec{margin-left:var(--tfx,0)!important;margin-right:var(--tfx,0)!important}.tf-sp{position:relative}.tf-fr{position:sticky;display:block;width:100%;border:0;background:transparent}' +
        '.tf-sk{display:block;margin:10px var(--tfx,24px) 0 auto;background:none;border:0;border-bottom:1px solid currentColor;padding:6px 0 3px;font:500 10.5px/1 Outfit,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#26221E;cursor:pointer}.tf-sk:hover{color:#A12C1C}' +
        '@media (max-width:560px){.tf{margin-bottom:26px}}' +
        /* 1er janvier, 13 h 28 : « sans le verre, il faut que le fil des âges et la parure de la préhistoire etc. apparaisse à moitié derrière » : le titre et sa phrase, sur une même ligne, passent derrière le haut du paysage (derriere) ; 18 h 34 : « le titre plus petit et par dessus » : il est maintenant devant l’image, entier, le pied des lettres sur elle ; --tfp : ce qui déborde sur l’image */
        '.tf-te{position:relative;box-sizing:border-box;padding-top:26px;display:flex;align-items:flex-end;gap:36px;overflow:hidden;white-space:nowrap;z-index:1;pointer-events:none;--tfp:34px;padding-bottom:var(--tfp);margin-bottom:calc(-1*var(--tfp))}html.tf-im .tf-te{visibility:hidden}.tf-ti{flex:none;margin:0;font:400 56px/1.1 "Libre Caslon Display","EB Garamond","Noto Serif SC",serif;color:#26221E;letter-spacing:-.005em}.tf-ti em{font:italic 400 1.02em/1 "EB Garamond","Noto Serif SC",serif}.tf-st{flex:none;margin:0;font:italic 400 24px/1.3 "EB Garamond","Noto Serif SC",serif;color:#62584E}.tf-st:lang(zh){font-style:normal}.tf-st br{display:none}html.ev-b .tf-ti{color:var(--ev-e,#23385C)}html.ev-b .tf-st{color:var(--ev-e2,#3E5072)}' +
        '@media (max-width:759px){.tf-te{padding-top:13px;padding-bottom:0;gap:7px;--tfp:70px;flex-direction:column;align-items:flex-start}.tf-ti{font-size:36px}.tf-st{font-size:16.5px;line-height:1.22;color:#26221E;white-space:normal;text-wrap:balance;max-width:calc(50vw - 18px)}}' +
        /* le socle : la feuille de la rubrique suivante, qui monte sur la fin de chaque partie, se pose sous la ligne des boutons, au lieu de la couper */
        '.tf.tf-so{padding-bottom:72px}@media (max-width:760px){.tf.tf-so{padding-bottom:20px}}' +
        /* la vue immersive (24 décembre) : le cadre passe devant toute la page. Le reste s'efface, pour qu'on n'en voie rien autour, ni sous les barres du navigateur */
        'html.tf-im{background:#E9DFCB!important}html.tf-im body{visibility:hidden!important}html.tf-im .tf-sp.tf-plein{visibility:visible!important}html.tf-im .tf.tf-porte{transform:none!important;filter:none!important;transition:none!important;opacity:1!important;z-index:2147483000!important}' +
        '.tf-sp.tf-plein{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;background:#E9DFCB!important;z-index:2147483000;touch-action:none;overscroll-behavior:none}' +
        '.tf-sp.tf-plein>.tf-fr{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;margin:0!important;mix-blend-mode:normal!important}' +
        /* 25 décembre, Laura-Rachel : « j'ai un écran noir ». air.css multiplie le cadre avec ce qu'il a derrière lui. En vrai plein écran, c'est le noir du navigateur, et une image
           multipliée par du noir est noire : le cadre s'y pose donc tel quel (dans la page, le bloc de la frise fait groupe à part et la multiplication n'y change rien).
           Deux règles, et non une liste : un navigateur qui ne connaît pas l'un des deux noms jetterait toute la liste */
        'html.nv-une #host .tf iframe.tf-fr:fullscreen{mix-blend-mode:normal!important}html.nv-une #host .tf iframe.tf-fr:-webkit-full-screen{mix-blend-mode:normal!important}.tf-fr::backdrop{background:#E9DFCB}';
      document.head.appendChild(s);
    }
    box = el('div', 'tf'); var hd = el('div', 'pv-sec pv-cap'); sl = el('span', 'pv-sl'); hd.appendChild(sl); box.appendChild(hd); if (HB) hd.style.display = 'none'; if (HB === '8') { te = el('div', 'tf-te'); box.appendChild(te); }
    sp = el('div', 'tf-sp'); fr = el('iframe', 'tf-fr'); fr.title = 'The Art of Adornment'; fr.setAttribute('loading', 'lazy'); fr.setAttribute('scrolling', 'no'); fr.setAttribute('allow', 'fullscreen'); fr.setAttribute('allowfullscreen', '');
    fr.addEventListener('load', function () { if (HB && lang && fr.contentWindow) fr.contentWindow.postMessage({ frise: 'lang', l: lang }, '*'); });      // la langue changée pendant que le cadre se recharge : il la prend en arrivant
    fr.style.height = (innerHeight - navH()) + 'px'; sp.appendChild(fr); box.appendChild(sp);
    /* au doigt : la page défile sans que le cadre la retienne, et chaque toucher est transmis à la frise */
    /* au doigt, un glissé de côté sur la frise la fait voyager ; un glissé vers le haut ou le bas reste à la page */
    if (doigt) { var tx0 = null, ty0 = 0, txl = 0, hz = null;
      /* un doigt posé dans la vitre du bandeau la tient : elle suit le doigt, au lieu de faire voyager la scène */
      var vr = false, verre = function (q, t) { try { var w = fr.contentWindow, r = fr.getBoundingClientRect(); return !!(w && w.__verre && w.__verre(q, t.clientX - r.left, t.clientY - r.top)); } catch (_) { return false; } };
      /* la vue immersive : la page ne bouge plus dessous, le doigt voyage de côté comme de bas en haut ; lâché en mouvement, il laisse un élan qui s'éteint */
      var tyl = 0, ve = 0, tv = 0, el0 = 0, dit = function (v) { if (fr.contentWindow) fr.contentWindow.postMessage({ frise: 'dx', dx: v }, '*'); };
      sp.addEventListener('touchstart', function (e) { if (!im) return; el0++; ve = 0; tv = e.timeStamp; tyl = e.touches[0].clientY; if (e.touches[0].clientX < 18) e.preventDefault(); }, { passive: false });
      sp.addEventListener('touchmove', function (e) {
        if (!im || tx0 == null) return; e.preventDefault(); if (e.touches.length > 1) return; var t = e.touches[0], dx = t.clientX - tx0, dy = t.clientY - ty0;
        if (hz == null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) hz = Math.abs(dx) > Math.abs(dy);
        if (vr) { if (hz) verre('tire', t); } else if (hz != null) { var v = (hz ? txl - t.clientX : tyl - t.clientY) * .5, dt = Math.max(1, e.timeStamp - tv); ve = ve * .6 + v / dt * .4; tv = e.timeStamp; dit(v); } txl = t.clientX; tyl = t.clientY;
      }, { passive: false });
      sp.addEventListener('touchend', function (e) {
        if (!im || vr || hz == null || e.timeStamp - tv > 90 || Math.abs(ve) < .05) return; var g = ++el0, v = Math.max(-.85, Math.min(.85, ve)), t0 = performance.now();
        requestAnimationFrame(function k(t) { if (g !== el0 || !im) return; var dt = Math.min(50, Math.max(0, t - t0)); t0 = t; v *= Math.exp(-dt / 260); if (Math.abs(v) < .006) return; dit(v * dt); requestAnimationFrame(k); });
      }, { passive: true });
      sp.addEventListener('touchstart', function (e) { var t = e.touches[0]; tx0 = txl = t.clientX; ty0 = t.clientY; hz = null; if (vr) verre('non', t); vr = e.touches.length < 2 && verre('pris', t); }, { passive: true });
      sp.addEventListener('touchmove', function (e) { if (tx0 == null || im) return; var t = e.touches[0], dx = t.clientX - tx0, dy = t.clientY - ty0;
        if (hz == null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) hz = Math.abs(dx) > Math.abs(dy) * 1.2;
        if (hz && vr) verre('tire', t); else if (hz && fr.contentWindow) { fr.contentWindow.postMessage({ frise: 'dx', dx: (txl - t.clientX) * 2.2 }, '*'); txl = t.clientX; } }, { passive: true });
      sp.addEventListener('touchend', function (e) { if (vr) verre(hz ? 'leve' : 'non', e.changedTouches[0]); vr = false; tx0 = null; }, { passive: true });
      sp.addEventListener('touchcancel', function (e) { if (vr) verre('non', e.changedTouches[0]); vr = false; tx0 = null; }, { passive: true }); }
    if (doigt) { fr.style.pointerEvents = 'none'; sp.addEventListener('click', function (e) { var r = fr.getBoundingClientRect(); if (fr.contentWindow) fr.contentWindow.postMessage({ frise: 'tap', x: e.clientX - r.left, y: e.clientY - r.top }, '*'); }); }
    sk = el('button', 'tf-sk'); sk.type = 'button'; box.appendChild(sk);
    sk.addEventListener('click', function () { var n = box.nextElementSibling; if (n) window.scrollTo({ top: Math.round(scrollY + n.getBoundingClientRect().top - navH()), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); });
    var go = function () { if (!fr.src) fr.src = DIR + 'frise/' + Q + (FR ? '&fr=' + FR : '') + (!HB && /[?&]tfr=3/.test(location.search) ? '&ti=3&l=' + L() : '') + (HB ? '&hb=' + HB + '&l=' + L() + (+HB >= 4 ? HBX : '') : '') + (/[12]/.test(window.TAOA_EV) ? '&encre=bleu' : window.TAOA_EV === '4' ? '&encre=noir' : ''); };
    if (FR === '3' || FR === '5') fr.style.position = 'relative';
    if (FR === '5') { sk.style.display = 'none'; if (+HB >= 4) box.classList.add('tf-so'); else box.style.marginBottom = '0'; }
    /* le bas de la frise se fond dans la page, sans bord : la suite se devine dessous. Avec le socle, le bas du cadre est déjà le papier de la page :
       ce fondu n'a plus lieu d'être, il coupait le bas des deux boutons et isolait le cadre, où le verre ne trouvait plus rien à flouter */
    if (FR === '5' && !(+HB >= 4)) { var mk = 'linear-gradient(180deg,#000 calc(100% - 14px),transparent)'; fr.style.webkitMaskImage = mk; fr.style.maskImage = mk; }
    if (FR === '1') setInterval(auto, 5000);
    var arme = function () { if (window.IntersectionObserver) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { go(); io.disconnect(); } }, { rootMargin: '1200px 0px' }); io.observe(box); } else go(); };
    if (window.TAOA_PRES && matchMedia('(max-width:760px)').matches) TAOA_PRES(box, 1500, go); else arme();
  }
  function label() {
    var u = UI[lang]; sl.textContent = u[0]; if (te) te.innerHTML = '<h2 class="tf-ti">' + TT[lang][0] + '</h2><p class="tf-st">' + TT[lang][1] + '</p>'; if (te) { large(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(large); } sk.textContent = SK[lang] + ' ↓';
    /* le titre vit dans la frise. Quand la une se recompose, le cadre reprend sa place et se recharge : il repart dans la langue du moment */
    if (HB && fr && fr.getAttribute('src')) {
      var a = fr.getAttribute('src'), n = a.replace(/([?&]l=)[a-z]{2}/, '$1' + lang);
      if (n !== a) { if (fr.contentWindow) fr.removeAttribute('loading'); fr.src = n; } else if (fr.contentWindow) fr.contentWindow.postMessage({ frise: 'lang', l: lang }, '*');
    }
  }
  /* la une se recompose à chaque changement de langue et à chaque retour d'un essai : le bloc, gardé entier, y reprend sa place */
  function ensure() {
    var ct = host.querySelector('.pv-ct'); if (!ct || ct.querySelector('.pv-ar')) return; var rs = ct.querySelectorAll('.pv-rs'); if (rs.length < 2) return;
    if (!box) make();
    var ok = false; for (var n = rs[0].nextElementSibling; n && !n.classList.contains('pv-rs'); n = n.nextElementSibling) if (n === box) { ok = true; break; }
    if (!ok) { rs[0].parentNode.insertBefore(box, rs[0].nextSibling); lastY = -1; lay(); }
    var l = L(); if (l !== lang) { lang = l; label(); }
  }
  new MutationObserver(function () { ensure(); feuille(); }).observe(host, { childList: true, subtree: true });
  window.addEventListener('scroll', tick, { passive: true });
  window.addEventListener('resize', function () { lay(); });
  ensure();
})();
