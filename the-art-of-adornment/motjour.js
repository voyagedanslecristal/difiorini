/* Le mot du jour, dans la ligne de tête de la une (choisi par Laura-Rachel le 21 décembre 2026) :
   en haut à gauche, en face des langues, la date, l'intitulé (« Extrait de l'Encyclopédie ») et le mot ; un filet très fin dessous, d'un bord à l'autre ;
   le logo descend un peu pour laisser de l'air. Il remplace la feuille du mot du jour (.gp-mot, parties.js), masquée dans motjour.css. */
(function () {
  var H = document.documentElement; H.classList.add('mj-on');
  var MOIS = {
    fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']
  };
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function txt(e, s) { var q = e.querySelector(s); return q ? q.textContent : ''; }
  function langue() { var l = (H.lang || 'fr').slice(0, 2); try { l = localStorage.getItem('taoa-lang') || l; } catch (e) {} return l; }
  function laDate() {
    var d = new Date(), l = langue(), j = d.getDate(), m = d.getMonth(), y = d.getFullYear();
    if (l === 'zh') return y + '年' + (m + 1) + '月' + j + '日';
    if (l === 'en') return MOIS.en[m] + ' ' + j + ', ' + y;
    if (l === 'it') return j + ' ' + MOIS.it[m] + ' ' + y;
    return j + (j === 1 ? 'er' : '') + ' ' + MOIS.fr[m] + ' ' + y;
  }
  /* l'intitulé, choisi par Laura-Rachel le 23 décembre 2026 à la place de « Le mot du jour » (les autres propositions : commit e86d1c1) */
  var INTITULE = { fr: 'Extrait de l’Encyclopédie', en: 'From the Encyclopaedia', it: 'Dall’Enciclopedia', zh: '百科选条' };
  var cle = '';
  function pose() {
    var src = document.querySelector('.up-mj'), hr = document.querySelector('.pv-ct > .hr'); if (!src || !hr) return;
    var m = { h: src.getAttribute('href'), k: INTITULE[langue()] || txt(src, '.up-k'), n: txt(src, 'b') }, k = m.h + '|' + m.k + '|' + langue();
    var a = hr.querySelector(':scope > .mjx');
    if (a && k === cle) { place(); return; }
    if (!a) { a = document.createElement('a'); a.className = 'mjx'; hr.appendChild(a); }
    cle = k; a.href = m.h;
    a.innerHTML = '<span class="mjx-d">' + esc(laDate()) + '</span><span class="mjx-k">' + esc(m.k) + '</span><b lang="fr">' + esc(m.n) + '</b>';
    place();
  }
  /* aligné sur la barre, à la hauteur des langues ; la une est zoomée : on ramène les mesures de l'écran à ses pixels */
  function place() {
    var a = document.querySelector('.pv-ct > .hr > .mjx'), hr = document.querySelector('.pv-ct > .hr'), hd = document.querySelector('.hd-1'); if (!a || !hr || !hd) return;
    var r = hr.getBoundingClientRect(), z = r.width / (hr.offsetWidth || r.width) || 1, b = hd.getBoundingClientRect(), l = document.querySelector('.hd-1 .tb-l'), lr = l && l.getBoundingClientRect();
    if (!b.width || r.top < -5) return;
    /* « Sommaire » et la langue sur la même ligne, aux deux bords de la fenêtre : le filet va de l'un à l'autre, la date et le mot sont au milieu (logo.css) */
    var so = document.querySelector('.hd-1 .hd-s'), sr = so && so.getBoundingClientRect();
    if (innerWidth > 900 && sr && sr.width && lr && lr.width && Math.abs(sr.top + sr.height / 2 - lr.top - lr.height / 2) < 8) b = { left: sr.left, width: lr.right - sr.left };
    a.style.left = ((b.left - r.left) / z) + 'px';
    a.style.top = (lr && lr.height ? (lr.top + lr.height / 2 - r.top) / z : 14) + 'px';
    a.style.setProperty('--mt-w', (b.width / z) + 'px');
  }
  window.TAOA_MOTJOUR = place;
  setInterval(pose, 700);
  /* à l'ouverture, le mot se pose dès qu'il est connu, sans attendre le prochain tour */
  var tot = setInterval(function () { pose(); if (document.querySelector('.pv-ct > .hr > .mjx') || performance.now() > 15000) clearInterval(tot); }, 60); addEventListener('resize', place);
})();
