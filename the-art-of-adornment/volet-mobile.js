/* The Art of Adornment · ce qui s'ouvre au téléphone quand on touche une rubrique dans la barre du haut
   (Laura-Rachel, 30 décembre 2026 : « pas beau sur mobile les menus qui s'ouvrent »). Styles : volet-mobile.css.
   Le volet prend tout l'écran sous la barre ; le nom touché vient au milieu de la barre et porte le trait ; glisser du doigt passe à la rubrique voisine.
   « Le grand tableau », choisi le 30 décembre 2026 : la peinture de la rubrique sort de l'ombre, comme dans le menu de l'ordinateur (une-plus.js), puis le nom, la phrase et les trois essais.
   Peintures : volet/<rubrique>.webp, recadrées en hauteur d'après menu-<rubrique>.jpg. ?vo=0 rend l'ancien volet.
   Au-dessus de 900 px, rien : l'ordinateur garde son menu (une-plus.js). Les essais viennent de perspectives-<langue>.txt. */
(function () {
  'use strict';
  var B = window.TAOA; if (/[?&]vo=0(&|$)/.test(location.search) || !B || !B.nav) return;
  var nav = B.nav, H = document.documentElement, bar = nav.querySelector('.hd-2'), petit = matchMedia('(max-width:900px)'), calme = matchMedia('(prefers-reduced-motion:reduce)'); if (!bar) return;
  var OR = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'];
  var UI = { fr: ['Toute la rubrique', 'Fermer'], en: ['The whole section', 'Close'], it: ['Tutta la sezione', 'Chiudi'], zh: ['查看整个栏目', '关闭'] };
  var ES = {}, f = null, ou = '', t0 = 0;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function lg() { var l = B.lang(); return UI[l] ? l : 'en'; }
  function ty(s, l) { s = String(s || '').replace(/'/g, '’'); return l === 'fr' ? s.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : s; }
  function lien(k) { return bar.querySelector('a[data-sec="' + k + '"]'); }

  /* les essais, dans l'ordre du fichier : [identifiant, titre] */
  function essais(l, cb) {
    var e = ES[l]; if (e && e.ok) return cb(); if (e) return e.w.push(cb); e = ES[l] = { ok: false, w: [cb], r: {} };
    fetch('perspectives-' + l + '.txt').then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) {
      t.replace(/\r/g, '').split(/^=== */m).slice(1).forEach(function (b) {
        var L = b.split('\n'), m = {}; for (var i = 1; i < L.length && L[i].trim(); i++) { var x = L[i].match(/^(\w+):\s*(.*)$/); if (x) m[x[1]] = x[2]; }
        if (m.rubric && m.title) (e.r[m.rubric] = e.r[m.rubric] || []).push([L[0].trim(), ty(m.title, l)]);
      });
      e.ok = true; e.w.forEach(function (g) { g(); });
    }).catch(function () { delete ES[l]; });
  }

  function page(k, l) {
    var n = lien(k).textContent.trim(), u = UI[l], d = document.createElement('div'); d.className = 'vo-p'; d.dataset.k = k;
    d.innerHTML = '<span class="vo-im"><img src="volet/' + k + '.webp" alt="" decoding="async"></span><div class="vo-t"><h2>' + esc(n) + '</h2><p class="vo-ph">' + esc(B.ph ? B.ph(k, l) : '') + '</p>' +
      '<div class="vo-es">' + ((ES[l] && ES[l].r[k]) || []).map(function (e, i) { return '<a href="#" data-e="' + esc(e[0]) + '" style="--i:' + i + '"><b>' + esc(e[1]) + '</b></a>'; }).join('') + '</div></div>' +
      '<div class="vo-b"><a href="#" data-r="' + k + '">' + u[0] + '</a><button type="button" class="vo-x">' + u[1] + '<i></i><i></i></button></div>';
    return d;
  }

  function place() {
    var r = bar.getBoundingClientRect(), haut = nav.classList.contains('ov'); f.classList.toggle('vo-haut', haut);
    f.style.setProperty('--nb', Math.round(r.bottom) + 'px'); f.style.zIndex = (parseInt(getComputedStyle(nav).zIndex, 10) || 60) - 1;
  }
  function milieu(a) { var r = a.getBoundingClientRect(), b = bar.getBoundingClientRect(); bar.scrollTo({ left: bar.scrollLeft + r.left - b.left - (b.width - r.width) / 2, behavior: calme.matches ? 'auto' : 'smooth' }); }
  function marque(k) { OR.forEach(function (x) { var a = lien(x); if (a) { a.classList.toggle('vo-on', x === k); if (k) a.setAttribute('aria-expanded', x === k); else a.removeAttribute('aria-expanded'); } }); }

  function ouvrir(k) {
    var l = lg(); if (!f) faire();
    var avant = ou; ou = k;
    essais(l, function () {
      if (ou !== k) return;
      var neuf = page(k, l), vieux = f.querySelector('.vo-p:not(.vo-s)'), s = avant ? (OR.indexOf(k) > OR.indexOf(avant) ? 1 : -1) : 0;
      f.lang = l === 'zh' ? 'zh-Hans' : l; f.setAttribute('aria-label', lien(k).textContent.trim()); f.style.setProperty('--s', s); place();
      if (vieux) { if (s) { vieux.classList.add('vo-s'); vieux.inert = true; setTimeout(function () { vieux.remove(); }, 460); } else vieux.remove(); }
      neuf.classList.toggle('vo-v', !!s); f.appendChild(neuf);
      clearTimeout(t0); f.style.display = 'block'; void f.offsetWidth; f.classList.add('on'); H.classList.add('vo-ouv'); marque(k); milieu(lien(k));
      /* les voisines sont prêtes avant qu'on les demande */
      OR.forEach(function (x) { new Image().src = 'volet/' + x + '.webp'; });
    });
  }
  function fermer() {
    if (!ou) return; ou = ''; marque(''); H.classList.remove('vo-ouv'); if (!f) return; f.classList.remove('on'); clearTimeout(t0); t0 = setTimeout(function () { f.style.display = 'none'; f.innerHTML = ''; }, calme.matches ? 0 : 420);
  }
  /* ouvrir un essai : le même chemin que dans le menu (menu-mobile.js) */
  function essai(e) { if (B.rub) B.rub(); var h = document.getElementById('host'), p = h && (h.querySelector('.pv') || h); if (!p) return; var a = document.createElement('a'); a.dataset.slug = e; a.href = '#'; a.style.display = 'none'; p.appendChild(a); a.click(); a.remove(); scrollTo(0, 0); }

  function faire() {
    f = document.createElement('div'); f.className = 'vo vo-1'; f.setAttribute('role', 'dialog'); document.body.appendChild(f);
    var x0, y0, sens = -1, dx = 0;
    f.addEventListener('touchstart', function (e) { sens = e.touches.length === 1 ? 0 : -1; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; }, { passive: true });
    f.addEventListener('touchmove', function (e) {
      var x = e.touches[0].clientX - x0, y = e.touches[0].clientY - y0, p = f.querySelector('.vo-p:not(.vo-s)');
      if (!sens && (Math.abs(x) > 8 || Math.abs(y) > 8)) sens = Math.abs(x) > Math.abs(y) * 1.2 ? 1 : 2;
      if (sens === 2 && p && p.scrollHeight > p.clientHeight + 1) return; e.preventDefault();
      if (sens === 1) dx = x; else if (sens === 2 && y < -56) { sens = -1; fermer(); }   /* pousser le volet vers le haut le referme */
    }, { passive: false });
    f.addEventListener('touchend', function () { if (sens === 1 && Math.abs(dx) > 44) { var k = OR[OR.indexOf(ou) + (dx < 0 ? 1 : -1)]; if (k) ouvrir(k); } sens = -1; });
  }

  /* pris avant tout le monde, sur window : lecture.js ouvrirait l'ancien volet, et le mot du jour réagit à l'endroit touché, même recouvert */
  addEventListener('click', function (e) {
    var t = e.target; if (!petit.matches || !t.closest) return;
    if (f && ou && f.contains(t)) {
      e.preventDefault(); e.stopImmediatePropagation(); var a = t.closest('a,button'); if (!a) return;
      if (a.dataset.e) { fermer(); return essai(a.dataset.e); }
      if (a.dataset.r) { var o = nav.querySelector('.hd-m a[data-sec="' + a.dataset.r + '"]'); fermer(); return o && o.click(); }
      return fermer();
    }
    var b = t.closest('nav.tb .hd-2 a'); if (b && b.dataset.sec) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); e.stopImmediatePropagation(); return b.dataset.sec === ou ? fermer() : ouvrir(b.dataset.sec); }
    if (ou && nav.contains(t)) fermer();
  }, true);
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && ou) { var a = lien(ou); fermer(); a.focus({ preventScroll: true }); } });
  addEventListener('scroll', function () { if (ou && f) place(); }, { passive: true });
  addEventListener('resize', function () { if (ou) { if (petit.matches) place(); else fermer(); } });
  new MutationObserver(function (l) { if (ou && (H.classList.contains('mtl-ouv') || l.some(function (x) { return x.attributeName === 'lang'; }))) fermer(); }).observe(H, { attributes: true, attributeFilter: ['lang', 'class'] });   /* le menu s'ouvre, la langue change : le volet se retire */
})();
