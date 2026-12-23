/* The Art of Adornment · la une : « Orfèvres en la matière », la carte des entretiens filmés, entre Maisons et Homo adornatus (demande de Laura-Rachel, 22 décembre 2026).
   Son choix du 23 décembre 2026 (« Orfevres en la matiere ok ») : la notice de catalogue, dans l'esprit de l'en-tête de l'Encyclopédie, avec ce titre.
   Sa règle pour cette carte : aucune illustration, la typographie du site seule. Le titre reste en français dans toutes les langues, comme « Maisons ».
   Un calque volant, comme tous les ajouts (parties.js, estFeuille). La carte mène à entretiens/ (page « bientôt »).
   Aucun nom d'invité, aucune citation, aucune date tant que rien n'est tourné. Styles : entretiens.css. */
(function () {
  'use strict';
  var B = window.TAOA; if (!B || !B.host) return;
  var host = B.host, D = 'entretiens/', NOM = 'Orfèvres en la matière', TITRE = 'Orfèvres <br>en la matière';
  /* k : la petite ligne ; s : la phrase ; b : bientôt ; u : la série ; p : l'étiquette ; r : les rubriques */
  var UI = {
    fr: { k: 'Entretiens filmés', s: 'Les acteurs et les penseurs du marché du luxe s’expriment devant la caméra.', b: 'Bientôt', u: 'Une série de The Art of Adornment', p: 'Nouvelle série', r: [['Sujet', 'Le marché du luxe'], ['Invités', 'Ses acteurs et ses penseurs'], ['Parution', 'Bientôt']] },
    en: { k: 'Filmed interviews', s: 'The players and the thinkers of the luxury market speak on camera.', b: 'Coming soon', u: 'A series by The Art of Adornment', p: 'New series', r: [['Subject', 'The luxury market'], ['Guests', 'Its players and its thinkers'], ['Release', 'Coming soon']] },
    it: { k: 'Interviste filmate', s: 'I protagonisti e i pensatori del mercato del lusso si raccontano davanti alla telecamera.', b: 'Prossimamente', u: 'Una serie di The Art of Adornment', p: 'Nuova serie', r: [['Tema', 'Il mercato del lusso'], ['Ospiti', 'I suoi protagonisti e i suoi pensatori'], ['Uscita', 'Prossimamente']] },
    zh: { k: '影像访谈', s: '奢侈品市场的从业者与思想者，在镜头前畅谈。', b: '即将推出', u: 'The Art of Adornment 系列', p: '全新系列', r: [['主题', '奢侈品市场'], ['嘉宾', '它的从业者与思想者'], ['上线', '即将推出']] }
  };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function carte(l) {
    var u = UI[l] || UI.en, t = '<span class="iv-t" lang="fr">' + TITRE + '</span>', k = '<span class="iv-l">' + esc(u.k) + '</span>';
    var h = '<span class="iv-e">' + k + '<span class="iv-bx">' + esc(u.p) + '</span></span><span class="iv-g"><span class="iv-c1">' + t + '<span class="iv-u">' + esc(u.u) + '</span></span><span class="iv-c2">' +
      u.r.map(function (x, i) { return '<span class="iv-r"><span class="iv-rk">' + esc(x[0]) + '</span><span class="iv-rv' + (i === 2 ? ' iv-rg' : '') + '">' + esc(x[1]) + '</span></span>'; }).join('') + '</span></span>';
    return '<a class="iv-in" href="' + D + '" aria-label="' + esc(NOM + ' : ' + u.k + '. ' + u.s + ' ' + u.b) + '"><i class="iv-z"></i>' + h + '</a>';
  }
  function pose() {
    var hr = host.querySelector('.pv-ct > .pv-rs[data-rb="clients"]'); if (!hr) return;
    var l = B.lang(), e = host.querySelector('.pv-ct > .iv');
    if (e && e.dataset.l === l) return;
    if (!e) { e = document.createElement('div'); e.className = 'iv iv-vb'; hr.parentNode.insertBefore(e, hr); }
    var f = e.querySelector('.iv-in'), t = document.createElement('div'); t.innerHTML = carte(l); e.dataset.l = l; e.lang = l === 'zh' ? 'zh-Hans' : l;
    if (f) e.replaceChild(t.firstChild, f); else e.appendChild(t.firstChild);
    larg = 0; suit();
  }
  /* --ft : le corps du titre, réduit s'il le faut pour tenir dans sa colonne (mesuré à 100 px ; la une est agrandie par « zoom », dont la sonde iv-z donne la valeur) */
  var larg = 0;
  function suit() {
    var e = host.querySelector('.iv > .iv-in'); if (!e) return; var r = e.getBoundingClientRect(); if (!r.width) return;
    var z = e.querySelector('.iv-z').getBoundingClientRect().width / 100 || 1, W = r.width / z;
    if (Math.abs(W - larg) <= .5) return; larg = W;
    var t = e.querySelector('.iv-t'), c = t.parentNode, d = c.clientWidth - parseFloat(getComputedStyle(c).paddingRight);
    t.style.cssText = 'width:max-content;white-space:nowrap;font-size:100px'; var w = t.getBoundingClientRect().width / z; t.style.cssText = '';
    e.style.setProperty('--ft', Math.min(innerWidth <= 760 ? 44 : 56, 100 * d / w).toFixed(2) + 'px');
  }
  var f = 0; function plus() { if (!f) f = requestAnimationFrame(function () { f = 0; suit(); }); }
  addEventListener('resize', plus); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { larg = 0; suit(); });
  var a = 0; new MutationObserver(function () { if (!a) a = requestAnimationFrame(function () { a = 0; pose(); plus(); }); }).observe(host, { childList: true, subtree: true });
  pose();
})();
