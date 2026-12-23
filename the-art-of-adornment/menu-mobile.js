/* The Art of Adornment · le menu du téléphone, choisi par Laura-Rachel le 23 décembre 2026.
   Une feuille de lin qui prend tout l'écran : les cinq rubriques en grandes capitales, toutes de la même taille, et un bijou à côté de chaque nom,
   dans la place que ses lettres laissent libre : il n'en couvre jamais une.
   Les liens restent ceux du menu d'origine (.hd-m), que ce fichier relit à chaque ouverture : rien à tenir à jour ici. Styles : menu-mobile.css.
   Sans effet au-dessus de 900 px. ?mt=0 rend la liste d'origine. */
(function () {
  'use strict';
  var B = window.TAOA; if (/[?&]mt=0(&|$)/.test(location.search) || !B || !B.nav) return;
  var nav = B.nav, root = document.documentElement, burger = nav.querySelector('.hd-b'), src = nav.querySelector('.hd-m'); if (!burger || !src) return;
  var petit = matchMedia('(max-width:900px)'), calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var BJ = { heritage: 'v-fermail', diamonds: 'v-plume', markets: 'couronne', maisons: 'montre', clients: 'v-intaille' };
  var OR = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var UI = { fr: ['Menu', 'Fermer le menu', 'Rechercher', 'Langue'], en: ['Menu', 'Close the menu', 'Search', 'Language'], it: ['Menu', 'Chiudi il menu', 'Cerca', 'Lingua'], zh: ['菜单', '关闭菜单', '搜索', '语言'] };
  var LG = [['en', 'EN'], ['fr', 'FR'], ['it', 'IT'], ['zh', '中文']];
  /* essais du 23 décembre, après-midi : ?mt=a un seul bijou, en majesté ; ?mt=b le sommaire, typographie seule ; ?mt=c le voile : on voit la page derrière, voile d'encre sur le tableau de la une, voile de lin ailleurs ; ?mt=d le ciel de Paris en direct, celui du pied de page (PP_CIEL, pied.js), derrière les mêmes mots */
  var ES = (location.search.match(/[?&]mt=([abcd])(&|$)/) || [])[1] || '';
  var f = null, ouvert = false;
  function $(q, r) { return [].slice.call((r || f).querySelectorAll(q)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function lg() { var l = B.lang(); return UI[l] ? l : 'en'; }
  function lien(q) { return src.querySelector(q); }

  function composer() {
    var l = lg(), u = UI[l], logo = nav.querySelector('.hd-t svg.tt-p') || nav.querySelector('.hd-t svg.tt-c'), loupe = nav.querySelector('.hd-s2 svg');
    var petits = [].slice.call(src.querySelectorAll('a')).filter(function (a) { return !a.dataset.sec; });
    /* les deux ouvrages de référence d'abord, puis la une et les pages de la revue */
    var refs = petits.filter(function (a) { return a.classList.contains('tb-xm'); }), pages = petits.filter(function (a) { return !a.classList.contains('tb-xm'); });
    function li(a) { return '<a href="' + esc(a.getAttribute('href')) + '" data-i="' + petits.indexOf(a) + '">' + esc(a.textContent) + '</a>'; }
    f.lang = l === 'zh' ? 'zh-Hans' : l; f.setAttribute('aria-label', u[0]);
    f.innerHTML = '<div class="mtl-h"><button type="button" class="mtl-x" aria-label="' + u[1] + '"><i></i><i></i></button><a class="mtl-l" href="./" aria-label="The Art of Adornment">' + (logo ? logo.outerHTML : 'The Art of Adornment') + '</a><button type="button" class="mtl-f" aria-label="' + u[2] + '">' + (loupe ? loupe.outerHTML : '') + '</button></div>' + (ES === 'd' ? '<p class="mtl-ci"></p>' : '') +
      '<nav class="mtl-r">' + OR.map(function (k, i) {
        var a = lien('a[data-sec="' + k + '"]'); if (!a) return ''; var n = a.textContent.trim();
        if (ES) return '<a class="mtl-n" style="--i:' + i + '" data-k="' + k + '" href="' + esc(a.getAttribute('href')) + '"><b>' + esc(n) + '</b>' + (ES !== 'a' ? '<em>' + esc(B.ph ? B.ph(k, l) : '') + '</em>' : '') + '</a>';
        return '<a class="mtl-n mtl-' + k + '" style="--i:' + i + '" data-k="' + k + '" href="' + esc(a.getAttribute('href')) + '" aria-label="' + esc(n) + '"><span class="mtl-w" aria-hidden="true">' + n.toLocaleUpperCase(l).split(' ').map(function (w) { return '<span class="mtl-m"><span>' + esc(w) + '</span></span>'; }).join('') + '</span><img src="menu/b-' + BJ[k] + '.webp" alt=""></a>';
      }).join('') + (ES === 'a' ? '<img class="mtl-o" src="une/v-plume.webp" alt="">' : '') + '</nav>' +
      '<div class="mtl-b"><div class="mtl-e">' + refs.map(li).join('') + '</div><div class="mtl-p">' + pages.map(li).join('') + '</div>' +
      '<div class="mtl-g" role="group" aria-label="' + u[3] + '">' + LG.map(function (x) { return '<button type="button" data-l="' + x[0] + '"' + (x[0] === l ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + x[1] + '</button>'; }).join('') + '</div>' + '</div>';
    f._p = petits; tenir(); if (ES === 'd' && window.PP_CIEL && ouvert) PP_CIEL.ouvrir(f);
  }
  /* une seule taille pour tous les noms, un mot par ligne : le mot le plus long tient la largeur, et le tout tient la hauteur.
     Le bijou se met au milieu de l'espace libre, au bout de la ligne la plus courte du nom, aussi grand que la place le permet. PEN : son inclinaison, en degrés. */
  var PEN = { diamonds: 52 };
  function tenir() {
    if (!f || ES) return; var r = f.querySelector('.mtl-r'), N = $('.mtl-n'), S = $('.mtl-m>span'); if (!r || !r.clientWidth || !S.length) return;
    var W = r.clientWidth, H = r.clientHeight, zh = lg() === 'zh', LI = zh ? 1.06 : .9, EC = zh ? .3 : .5;
    f.style.setProperty('--fs', '100px'); f.style.setProperty('--li', LI);
    var T = S.map(function (x) { return x.getBoundingClientRect().width / 100; }), mx = Math.max.apply(null, T);
    var F = Math.min(W * .97 / mx, zh ? W * .17 : 999, H / (S.length * LI + (N.length - 1) * EC)); f.style.setProperty('--fs', F.toFixed(2) + 'px');
    var ec = (H - S.length * LI * F) / Math.max(1, N.length - 1), n = 0;
    N.forEach(function (a) {
      var L = $('.mtl-m', a), t = L.map(function () { return T[n++] * F; }), m = t.indexOf(Math.min.apply(null, t)), im = a.querySelector('img');
      function poser() {
        if (!im.naturalWidth) return; var w = im.naturalWidth / im.naturalHeight, g = (PEN[a.dataset.k] || 0) * Math.PI / 180, bw = Math.sin(g) + w * Math.cos(g), bh = Math.cos(g) + w * Math.sin(g);
        var li = LI * F, libre = Math.min(W * .4, W - t[m] - 14), h = Math.min(libre / bw, (li + Math.min(ec, li) * (L.length > 1 ? (m || a !== N[0] ? .56 : .1) : .62)) / bh);
        /* dans un nom de deux mots, le bijou s'écarte de la ligne longue */
        var y = (m + .5) * li + (L.length > 1 ? (m ? 1 : -1) * Math.max(0, h * bh - li * .92) / 2 : 0);
        im.style.height = h.toFixed(1) + 'px'; im.style.left = Math.min(W - h * bw / 2, t[m] + (W - t[m]) * .56).toFixed(1) + 'px'; im.style.top = y.toFixed(1) + 'px'; im.style.rotate = (PEN[a.dataset.k] || 0) + 'deg';
      }
      if (im.complete) poser(); im.onload = poser;
    });
  }

  function faire() {
    f = document.createElement('div'); f.className = 'mtl' + (ES ? ' mtl-s ' + { a: 'mtl-maj', b: 'mtl-som', c: 'mtl-voi', d: 'mtl-voi mtl-cie' }[ES] : ''); f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.tabIndex = -1; document.body.appendChild(f);
    /* pris avant tout le monde, sur window : le mot du jour (motdef.js) réagit à l'endroit touché, même recouvert par le menu */
    addEventListener('click', function (e) {
      if (!ouvert || !f.contains(e.target)) return; e.stopImmediatePropagation();
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; var t = e.target.closest('a,button'); if (!t) return;
      if (t.dataset.l) { var b = nav.querySelector('.tb-l button[data-l="' + t.dataset.l + '"]'); if (b) b.click(); return setTimeout(function () { f.classList.add('mtl-fixe'); composer(); var o = f.querySelector('.mtl-g .on'); if (o) o.focus({ preventScroll: true }); }, 140); }
      e.preventDefault();
      if (t.classList.contains('mtl-x')) return fermer(true);
      if (t.classList.contains('mtl-f')) { fermer(); var s = nav.querySelector('.hd-s2'); return s && s.click(); }
      var o = t.classList.contains('mtl-l') ? lien('a[data-front]') : t.dataset.k ? lien('a[data-sec="' + t.dataset.k + '"]') : f._p[+t.dataset.i];
      if (o) o.click(); fermer();
    }, true);
    f.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); return fermer(true); } if (e.key !== 'Tab') return;
      var l = $('a,button'), d = l[0], z = l[l.length - 1], a = document.activeElement; if (e.shiftKey && (a === d || a === f)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && a === z) { e.preventDefault(); d.focus(); }
    });
    /* la page ne défile pas dessous */
    function tient(e) { if (f.scrollHeight <= f.clientHeight + 1) e.preventDefault(); }
    f.addEventListener('wheel', tient, { passive: false });
    f.addEventListener('touchmove', tient, { passive: false });
  }
  function ouvrir() {
    if (!f) faire(); clearTimeout(f._t); ouvert = true; f.classList.remove('mtl-fixe'); if (ES === 'c') { var rp = document.querySelector('.rp.open'), pp = document.querySelector('.pp:not([hidden])'), ci = pp && !rp && pp.getBoundingClientRect().top < innerHeight * .5; f.classList.toggle('mtl-enc', root.classList.contains('lc-soir') || ci || !rp && nav.classList.contains('ov') && scrollY < innerHeight * .45); f.classList.toggle('mtl-flou', root.classList.contains('lc-soir')); root.classList.toggle('mtl-net', f.classList.contains('mtl-enc')); } f.style.display = 'flex'; composer(); f.scrollTop = 0; void f.offsetWidth; f.classList.add('on'); root.classList.add('mtl-ouv'); burger.setAttribute('aria-expanded', 'true'); f.focus({ preventScroll: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(tenir);
  }
  function fermer(rendre) {
    if (!ouvert) return; if (ES === 'd' && window.PP_CIEL) PP_CIEL.fermer(); ouvert = false; f.classList.remove('on'); root.classList.remove('mtl-ouv'); burger.setAttribute('aria-expanded', 'false'); f._t = setTimeout(function () { f.style.display = 'none'; }, calme ? 0 : 420); if (rendre) burger.focus({ preventScroll: true });
  }
  root.classList.add('mtl-act');
  if (ES === 'd') burger.addEventListener('pointerdown', function () { if (petit.matches && window.PP_CIEL) PP_CIEL.pret(); });
  addEventListener('click', function (e) { if (!petit.matches || !e.target.closest || !e.target.closest('nav.tb .hd-b')) return; e.preventDefault(); e.stopImmediatePropagation(); ouvrir(); }, true);
  /* après un changement de langue, apropos.js rend ses deux liens au menu d'origine un peu plus tard : la feuille se relit */
  var rl = 0; new MutationObserver(function () { if (ouvert && f && !rl) rl = setTimeout(function () { rl = 0; if (ouvert && src.querySelectorAll('a').length !== f._p.length + OR.length) { f.classList.add('mtl-fixe'); composer(); } }, 60); }).observe(src, { childList: true, subtree: true });
  addEventListener('resize', function () { if (!ouvert) return; if (!petit.matches) fermer(); else tenir(); });
  /* les images sont là avant qu'on ouvre */
  function pre() { OR.forEach(function (k) { new Image().src = 'menu/b-' + BJ[k] + '.webp'; }); }
  if (petit.matches) { if (document.readyState === 'complete') setTimeout(pre, 1500); else addEventListener('load', function () { setTimeout(pre, 1500); }); }
})();
