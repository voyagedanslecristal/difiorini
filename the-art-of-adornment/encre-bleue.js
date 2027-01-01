/* The Art of Adornment · L'ENCRE BLEUE DANS LES CADRES (30 décembre 2026). Dans la une, le Fil des âges (frise/) et l'Atlas (atlas/) vivent chacun dans leur cadre ; quand les encarts
   s'écrivent en bleu (encart-verre.js), la une ajoute ?encre=bleu à leur adresse et ce script y relit les feuilles de style à mesure qu'elles arrivent, dans le document et dans la racine
   isolée du globe : chaque encre (noir #26221E, une douzaine de gris bruns) devient bleu nuit, en gardant sa force. Sans ce paramètre, rien : l'atlas à lui seul reste à l'encre noire.
   L'or des points et des filets, le rouge de ce qu'on choisit, les dessins et les paysages ne changent pas. Les mots tracés dans le ciel du globe (globe-ciel.js) prennent TAOA_ENCRE.
   data-mots, sur la balise : seulement les mots, et les ors écrits restent des ors (le Fil des âges). */
(function () {
  'use strict';
  /* 1er janvier 2027 : ?encre=noir fait de même avec le noir des encarts sur fond grège (grege.css) ; les dates dorées, trop pâles sur le grège, s'écrivent en noir aussi */
  var NOIR = /[?&]encre=noir/.test(location.search); if (!NOIR && !/[?&]encre=bleu/.test(location.search)) return;
  window.TAOA_ENCRE = NOIR ? '23,20,18' : '35,56,92'; var MOTS = document.currentScript && document.currentScript.hasAttribute('data-mots');
  var A = NOIR ? [23, 20, 18] : [35, 56, 92], B = NOIR ? [66, 58, 50] : [92, 108, 136], C = /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|rgba?\([^()]*\)/gi, ECRIT = /^(color|-webkit-text-fill-color|caret-color|text-decoration-color)$/, TRAIT = /^(--|fill$|stroke$|background|border|outline|column-rule)/;
  function bleu(t, ecrit) {
    var m, a = null; if (t.charAt(0) === '#') { m = t.slice(1); if (m.length === 3) m = m.replace(/./g, '$&$&'); m = [parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4), 16)]; }
    else { m = t.match(/[\d.]+/g); if (!m || m.length < 3) return t; a = m[3] === undefined ? null : m[3]; m = m.slice(0, 3).map(Number); }
    var r = m[0], g = m[1], b = m[2], L = .3 * r + .59 * g + .11 * b, vif = r - b;
    if (b > r || L > 150 || (r - g > 60 && g < 90)) return t;            /* déjà bleu, clair, ou rouge */
    if (vif > (MOTS ? 60 : ecrit ? 130 : 40)) return t;                              /* l'or : gardé dans les traits et les points, pas dans les mots */
    var k = Math.max(0, Math.min(1, (L - 40) / 125)), c = A.map(function (v, i) { return Math.round(v + (B[i] - v) * k); });
    return a === null ? 'rgb(' + c + ')' : 'rgba(' + c + ',' + a + ')';
  }
  function regle(s) {
    for (var i = 0, n, v, w; i < s.length; i++) { n = s[i]; if (!ECRIT.test(n) && (MOTS || !TRAIT.test(n))) continue; v = s.getPropertyValue(n); if (!v || !/#|rgb/.test(v)) continue;
      w = v.replace(C, function (t) { return bleu(t, ECRIT.test(n) || (n.slice(0, 2) === '--' && /ink|dim/.test(n))); }); if (w !== v) s.setProperty(n, w, s.getPropertyPriority(n)); }
  }
  function liste(R) { for (var i = 0; R && i < R.length; i++) { if (R[i].style) regle(R[i].style); if (R[i].cssRules) liste(R[i].cssRules); } }
  function passe(racine) { var S = racine.styleSheets || []; for (var i = 0; i < S.length; i++) if (!S[i].__bleu) { try { liste(S[i].cssRules); S[i].__bleu = 1; } catch (e) { } } }
  function suis(racine) { passe(racine); new MutationObserver(function () { passe(racine); }).observe(racine, { childList: true, subtree: true }); }
  /* la racine isolée du globe est suivie dès sa naissance : aucune ligne n'a le temps de paraître en noir */
  var at = Element.prototype.attachShadow; if (at) Element.prototype.attachShadow = function (o) { var r = at.call(this, o); suis(r); return r; };
  suis(document); document.addEventListener('load', function (e) { if (e.target && e.target.tagName === 'LINK') passe(document); }, true);
})();
