/* The Art of Adornment · atlas, 21 décembre : propositions demandées par Laura-Rachel.
   ?ep=1..3  la frise des époques (en haut) · ?rg=1..3  la frise du temps (en bas) · ?al=1..2  le coin d'informations sous le globe.
   Dans la une, le titre « Atlas » est porté par la page (atlas-une.js) : celui du cadre s'efface. */
(function () {
  'use strict';
  var q = location.search, H = document.documentElement;
  ['ep', 'rg', 'al'].forEach(function (k) { var m = q.match(new RegExp('[?&]' + k + '=([0-9a-z]+)')); if (m) H.classList.add('v21-' + k + m[1]); });
  /* le coin d'informations vit dans le globe (ombre) : son style y est posé */
  var AL = {
    /* 1 · aéré : la ligne du lieu en italique, deux colonnes larges, un papier calme sous le texte */
    '1': '.hl.alm{column-gap:30px!important;row-gap:16px!important;padding:22px 30px 20px!important;margin-left:-30px;max-width:400px!important;background:radial-gradient(closest-side,rgba(244,239,230,.94) 62%,rgba(244,239,230,0))!important;grid-template-columns:auto 34px auto!important}' +
      '.hl.alm .al-h{gap:10px!important;align-items:center!important}.hl.alm .al-h b,.hl.alm .al-h{font:italic 400 17px/1.2 "EB Garamond","Noto Serif SC",serif!important;letter-spacing:0!important;text-transform:none!important;color:#3E362E!important}' +
      '.hl.alm .al-c{gap:8px!important}.hl.alm .al-c em{font-size:19px!important;margin-bottom:6px!important}' +
      '.hl.alm .al-c>span{font:500 9px/1.5 Outfit,"Noto Serif SC",sans-serif!important;letter-spacing:.2em!important;color:#7A7066!important}.hl.alm .al-c b{font:400 15px/1 "EB Garamond",serif!important;letter-spacing:.02em!important;font-variant-numeric:oldstyle-nums;color:#26221E!important;margin-left:6px;text-transform:none!important}' +
      '.hl.alm .al-s{grid-column:1!important}.hl.alm .al-f{grid-column:2!important;justify-self:center;opacity:.45!important}.hl.alm .al-m{grid-column:3!important;column-gap:12px!important;row-gap:8px!important}.hl.alm .al-p{max-width:120px!important;font:500 9px/1.5 Outfit,sans-serif!important;letter-spacing:.2em!important;color:#7A7066!important}',
    /* 2 · une ligne d'almanach : le lieu et l'heure, puis le soleil et la lune côte à côte, filets fins */
    '2': '.hl.alm{display:flex!important;flex-wrap:wrap;align-items:baseline!important;column-gap:0!important;row-gap:12px!important;padding:18px 28px!important;margin-left:-28px;background:radial-gradient(closest-side,rgba(244,239,230,.94) 66%,rgba(244,239,230,0))!important;max-width:560px!important}' +
      '.hl.alm .al-h{flex:0 0 100%;padding-bottom:12px;border-bottom:1px solid rgba(38,34,30,.16);font:italic 400 18px/1.2 "EB Garamond","Noto Serif SC",serif!important;letter-spacing:0!important;text-transform:none!important;color:#26221E!important;gap:10px!important;align-items:center!important}.hl.alm .al-h b{font:inherit!important;letter-spacing:0!important;text-transform:none!important}' +
      '.hl.alm .al-c{flex-direction:row!important;align-items:baseline!important;gap:16px!important;display:flex!important}.hl.alm .al-c em{font-size:17px!important;margin:0!important}' +
      '.hl.alm .al-c>span,.hl.alm .al-p{font:500 8.5px/1 Outfit,sans-serif!important;letter-spacing:.2em!important;color:#7A7066!important}.hl.alm .al-c b{font:400 15px/1 "EB Garamond",serif!important;font-variant-numeric:oldstyle-nums;letter-spacing:0!important;color:#26221E!important;margin-left:5px;text-transform:none!important}' +
      '.hl.alm .al-f{display:none!important}.hl.alm .al-s{flex:0 0 100%}.hl.alm .al-m svg{align-self:center;width:18px!important;height:18px!important}'
  };
  var m = q.match(/[?&]al=([12])/), css = m ? AL[m[1]] : '';
  if (css) (function pose() {
    var h = document.querySelector('#host .tg-h'), r = h && h.shadowRoot;
    if (!r || !r.querySelector('style')) { setTimeout(pose, 300); return; }
    if (!r.getElementById('v21-al')) { var s = document.createElement('style'); s.id = 'v21-al'; s.textContent = css; r.appendChild(s); }
  })();
})();
