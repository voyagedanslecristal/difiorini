/* Le mot du jour : où le placer ? (propositions du 21 décembre 2026, inactives sans ?mj=)
   ?mj=1 la ligne de tête : en haut de la une, à gauche, en face des langues, avec la date
   ?mj=2 sous l'Encyclopédie : une ligne en italique sous les liens Encyclopédie et Lexique, à droite de la barre
   ?mj=3 sous les pierres : dans le bandeau du lexique, une seule ligne, plus de feuille à part
   ?mj=4 l'envoi : à la fin de la page, entre le grand ADORNMENT et le colophon
   ?mj=5 au colophon : une colonne du pied de page
   Par défaut rien ne change : le mot du jour reste sur sa feuille, après le bandeau du lexique. */
(function () {
  var V = (location.search.match(/[?&]mj=([1-5])/) || [])[1]; if (!V) return;
  var H = document.documentElement; H.classList.add('mj-on', 'mj-' + V);
  /* ligne de tête : plus d'air entre la ligne et le logo (?mt=1 le logo descend, 2 le filet de tête, 3 le bandeau) */
  var MT = (location.search.match(/[?&]mt=([1-3])/) || [])[1]; if (V === '1' && MT) H.classList.add('mt-' + MT);
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(e, s) { var q = e.querySelector(s); return q ? q.textContent : ''; }
  function phrase(t) { var m = t.match(/^[^.]*\./); return m ? m[0] : t; }
  var fait = false;
  function pose() {
    if (fait) return;
    var src = document.querySelector('.up-mj'); if (!src) return;
    var hr = document.querySelector('.pv-ct > .hr'), hd = document.querySelector('.hd-1');
    var m = { h: src.getAttribute('href'), k: txt(src, '.up-k'), n: txt(src, 'b'), e: txt(src, 'i'), t: txt(src, '.up-mt'), l: txt(src, '.up-to') };
    var d = new Date(), date = d.getDate() + (d.getDate() === 1 ? 'er' : '') + ' ' + MOIS[d.getMonth()] + ' ' + d.getFullYear();
    var a = document.createElement('a'); a.className = 'mjx'; a.href = m.h; a.lang = 'fr';
    if (V === '1') {
      if (!hr || !hd) return;
      a.innerHTML = '<span class="mjx-d">' + esc(date) + '</span><span class="mjx-k">' + esc(m.k) + '</span><b>' + esc(m.n) + '</b>';
      hr.appendChild(a);
      if (MT === '3') { var bd = document.createElement('div'); bd.className = 'mt-bd'; bd.setAttribute('aria-hidden', 'true'); hr.insertBefore(bd, a); }
    } else if (V === '2') {
      if (!hr || !hd) return;
      a.innerHTML = '<span class="mjx-k">' + esc(m.k) + '</span><b>' + esc(m.n) + '</b><i>' + esc(phrase(m.t)) + '</i>';
      hr.appendChild(a);
    } else if (V === '3') {
      var st = document.querySelector('.up-pi .up-st'); if (!st) return;
      a.innerHTML = '<span class="mjx-k">' + esc(m.k) + '</span><b>' + esc(m.n) + '</b><i>' + esc(phrase(m.t)) + '</i><span class="mjx-to">' + esc(m.l) + '</span>';
      st.appendChild(a);
    } else if (V === '4') {
      var ft = document.querySelector('.pv-ct > .pv-ft'); if (!ft) return;
      a.innerHTML = '<span class="mjx-k">' + esc(m.k) + '</span><b>' + esc(m.n) + '</b><i>' + esc(m.t) + '</i><span class="mjx-to">' + esc(m.l) + '</span>';
      ft.parentNode.insertBefore(a, ft);
    } else if (V === '5') {
      var f2 = document.querySelector('.pv-ct > .pv-ft'); if (!f2) return;
      var c = document.createElement('div'); c.className = 'mjx-col';
      a.innerHTML = '<b>' + esc(m.n) + '</b><i>' + esc(phrase(m.t)) + '</i><span class="mjx-to">' + esc(m.l) + '</span>';
      c.innerHTML = '<div class="pv-cap">' + esc(m.k) + '</div>'; c.appendChild(a); f2.appendChild(c);
    }
    fait = true; place(); setTimeout(function () { dispatchEvent(new Event('resize')); }, 60);
  }
  /* 1 et 2 : posés sur la une, alignés sur la barre */
  function place() {
    var a = document.querySelector('.mjx'), hr = document.querySelector('.pv-ct > .hr'), hd = document.querySelector('.hd-1'); if (!a || !hr || !hd || (V !== '1' && V !== '2')) return;
    /* la une est zoomée : on ramène les mesures de l'écran aux pixels de la une */
    var r = hr.getBoundingClientRect(), z = r.width / (hr.offsetWidth || r.width) || 1, b = hd.getBoundingClientRect(), x = document.querySelector('.hd-1 .tb-x'), l = document.querySelector('.hd-1 .tb-l');
    if (V === '1') { var lr = l && l.getBoundingClientRect(); a.style.left = ((b.left - r.left) / z) + 'px'; a.style.top = (lr && lr.height ? (lr.top + lr.height / 2 - r.top) / z : 14) + 'px'; a.style.setProperty('--mt-w', (b.width / z) + 'px'); }
    else { var xr = x && x.getBoundingClientRect(); a.style.right = ((r.right - b.right) / z) + 'px'; a.style.top = (((xr && xr.height ? xr.bottom : b.bottom) - r.top) / z + 22) + 'px'; }
  }
  var n = 0, iv = setInterval(function () { pose(); if (fait || ++n > 120) clearInterval(iv); }, 250);
  addEventListener('resize', place);
})();
