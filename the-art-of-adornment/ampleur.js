/* LA UNE DE L'ORDINATEUR DANS LE STYLE DU TÉLÉPHONE (choisie par Laura-Rachel le 1er janvier 2027) : un seul titre au pied du tableau, une phrase, cinq tirets, « Dernières parutions » ;
   ils remplacent la bande des cinq titres (bande.js, qui change toujours le titre avec le tableau). Styles : ampleur.css.
   ?amp=1 : essai, pas en ligne par défaut : le nom de la rubrique, en grand, derrière la figure ; une-<clé>-devant.webp est ce qui passe devant le mot. ?amp=0 : l'ancienne bande. */
(function () {
  var v = (/[?&]amp=([012])/.exec(location.search) || [0, '2'])[1], host = document.getElementById('host'), nav = document.querySelector('nav.tb'), root = document.documentElement; if (v === '0' || !host || !nav) return;
  var grand = matchMedia('(min-width:1100px),(min-width:1020px) and (orientation:landscape)'), S = ['heritage', 'diamonds', 'markets', 'maisons', 'clients'], K = ['couronne', 'instruments', 'balance', 'artisan', 'bagues'];
  root.classList.add('amp', 'amp-' + v);
  var INTITULE = { fr: 'Dernières parutions', en: 'Latest publications', it: 'Ultime pubblicazioni', zh: '最新刊出' }, toile = document.createElement('canvas').getContext('2d'), cadre = 0;
  function el(t, c) { var e = document.createElement(t); e.className = c; return e; }
  function poser() {
    cadre = 0; var h = host.querySelector('.hr-f'), n = h && h.querySelector('.hr-n'); if (!h || !n) return;
    if (!n.querySelector('.amp-in')) { var s = n.appendChild(el('span', 'amp-in')); s.textContent = INTITULE[window.TAOA ? TAOA.lang() : 'fr'] || INTITULE.fr; }
    /* chaque tiret porte le titre de son essai */
    [].forEach.call(n.querySelectorAll('button'), function (b, i) { var a = h.querySelector('.hr-l a[data-slug="' + TAOA_UNE.essais[i] + '"]'); if (a && a.dataset.t && b.title !== a.dataset.t) { b.title = a.dataset.t; b.setAttribute('aria-label', a.getAttribute('aria-label')); } });
    if (v !== '1' || !grand.matches) return;
    var r = h.getBoundingClientRect(), z = r.width / h.offsetWidth || 1, W = r.width, hw = parseFloat(nav.style.getPropertyValue('--hw')) || Math.min(W - 64, 1284), b = nav.querySelector('.hd-2');
    /* la hauteur du mot : entre la barre des rubriques et le titre ; figée une fois la une dépliée, pour ne pas suivre la barre qui se replie */
    if (nav.classList.contains('ov') && b && scrollY < 4) h._ampy = b.getBoundingClientRect().bottom - r.top;
    var y0 = h._ampy || W * .21;
    [].forEach.call(h.querySelectorAll('.hr-tb'), function (d) {
      var im = d.querySelector('img'), i = +im.dataset.i, mo = d.querySelector('.amp-mot'), dv = d.querySelector('.amp-dv'), a = nav.querySelector('.hd-2 a[data-sec="' + S[i] + '"]'), t = a ? a.textContent.toUpperCase() : ''; if (!t) return;
      if (!mo) { mo = d.appendChild(el('span', 'amp-mot')); mo.setAttribute('aria-hidden', 'true'); dv = d.appendChild(el('i', 'amp-dv')); dv.appendChild(document.createElement('canvas')); mo.style.opacity = 0; }
      /* le mot a la largeur d'ADORNMENT : ses lettres s'espacent pour aller d'un bord à l'autre du journal. Devant la grande tête de Piero di Cosimo, il se pose sur deux lignes. */
      var deux = K[i] === 'bagues' && /\s/.test(t), L = deux ? t.split(/\s+/) : [t], f = hw * (deux ? .102 : .165); toile.font = '400 100px "Libre Caslon Display","Noto Serif SC",serif';
      /* écran bas : le mot rapetisse pour ne jamais toucher le titre de l'essai (mesuré à l'arrivée du tableau) ; trop petit, il s'efface */
      var cle = [W, r.height, y0, t].join(), ti = h.querySelector('.hr-t>.bd-et.on') || h.querySelector('.hr-t>.hr-h'); if (d._cle !== cle) { d._cle = cle; d._libre = ti.getBoundingClientRect().top - r.top - y0; }
      var besoin = hw * (deux ? .034 : .048) + f * (deux ? 1.65 : .76), jeu = Math.min(1, Math.max(0, d._libre - 18) / besoin); f *= jeu; var cache = jeu < .5;
      function large(x) { return toile.measureText(x).width / 100; }
      var lm = Math.max.apply(null, L.map(large)), n = L[L.length - 1].length; if (f * lm > hw) f = hw / lm; var e = Math.min((hw - f * lm) / Math.max(1, n - 1), f * .6);
      if (mo.textContent !== L.join('')) { mo.textContent = ''; L.forEach(function (x) { var b = mo.appendChild(el('b', '')); b.textContent = x; }); }
      mo.style.cssText = (d._pret ? '' : 'opacity:0;') + 'font-size:' + f / z + 'px;letter-spacing:' + e / z + 'px;left:' + (W - hw) / 2 / z + 'px;top:' + (y0 + hw * (deux ? .034 : .048) * jeu - f * .14) / z + 'px' + (cache ? ';display:none' : '');
      if (deux) mo.firstChild.style.letterSpacing = 0;
      peindre(d, mo, dv, im, K[i], z);
    });
  }
  /* la figure est peinte une fois dans une toile, détourée, et le mot ne paraît qu'avec elle : un masque CSS arrive en retard, et le mot passait un instant devant les visages */
  var M = {};
  function masque(k) { return M[k] = M[k] || new Promise(function (ok, non) { var i = new Image(); i.onload = function () { (i.decode ? i.decode().catch(function () {}) : Promise.resolve()).then(function () { ok(i); }); }; i.onerror = function () { delete M[k]; non(); }; i.src = 'une-' + k + '-devant.webp?v=1'; }); }
  function peindre(d, mo, dv, im, k, z) {
    var c = dv.firstChild, w = Math.round(Math.min(2800, parseFloat(im.style.width) * z * Math.min(2, devicePixelRatio || 1))), hh = Math.round(w * parseFloat(im.style.height) / parseFloat(im.style.width)); c.style.cssText = im.style.cssText + ';position:absolute;display:block'; if (!w || c._w === w) return; c._w = w;
    masque(k).then(function (m) { if (!im.complete || !im.naturalWidth) return new Promise(function (ok) { im.addEventListener('load', function () { ok(m); }); }); return m; }).then(function (m) {
      if (c._w !== w) return; c.width = w; c.height = hh; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, w, hh); x.globalCompositeOperation = 'source-in'; x.drawImage(im, 0, 0, w, hh);
      if (!d._pret) { d._pret = 1; requestAnimationFrame(function () { mo.style.opacity = ''; }); }
    }).catch(function () {});
  }
  function bientot() { if (!cadre) cadre = requestAnimationFrame(function () { cadre = requestAnimationFrame(poser); }); }
  new MutationObserver(bientot).observe(host, { childList: true, subtree: true }); new MutationObserver(bientot).observe(nav, { attributes: true, attributeFilter: ['class', 'style'] });
  addEventListener('resize', bientot); addEventListener('une-tableau', bientot); if (document.fonts) { document.fonts.load('400 40px "Libre Caslon Display"').then(bientot, bientot); document.fonts.ready.then(bientot); }
  K.forEach(function (k, i) { if (v === '1' && grand.matches) setTimeout(function () { masque(k).catch(function () {}); }, 1500 + i * 300); });
  bientot(); setTimeout(bientot, 500); setTimeout(bientot, 1600);
})();
