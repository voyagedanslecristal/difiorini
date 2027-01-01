/* The Art of Adornment · la référence de l'œuvre (auteur, titre, date) dans les grandes rubriques, à l'ordinateur
   (demande de Laura-Rachel, 1er janvier 2027 : « une autre façon plus discrète et élégante de montrer le titre de l'œuvre (peut-être dans l'œuvre elle-même, en bas à droite) »).
   ?rf=1 dans l'œuvre, en bas à droite (comme au téléphone, articles-mobile.js) · ?rf=0 l'ancienne, sous le chapeau.
   Styles : reference.css. Sous 1280 px, rien : les vignettes sont trop petites, l’ancienne reste sous le chapeau, et le téléphone garde la sienne (articles-mobile.js). */
(function () {
  'use strict';
  var B = window.TAOA, m = /[?&]rf=([01])/.exec(location.search), V = m ? +m[1] : 1; if (!V || !B || !B.host || !window.MutationObserver) return;
  /* les tableaux clairs dans ce coin : la référence y est à l'encre */
  var CL = { archive: 1, rarity: 1 }, f = 0;
  document.documentElement.classList.add('rf', 'rf-' + V);
  function poser() {
    f = 0;
    [].forEach.call(B.host.querySelectorAll('.n-rk .es'), function (e) {
      var c = e.querySelector('.ct'), im = e.querySelector('.im'); if (!c || !im || im.querySelector('.rf-ct')) return;
      var s = document.createElement('span'); s.className = 'rf-ct' + (CL[e.dataset.e] || im.classList.contains('jo') ? ' cl' : '');
      s.innerHTML = c.innerHTML.replace(/(vers|ca\.) (?=\d)/g, '$1\u00a0').replace(/, (\d{4})/g, ',\u00a0$1').replace(/av\. J/g, 'av.\u00a0J').replace(/ (si[eè]cle|century|av\.|et Bassange|J\.-C|B\.?C)/g, '\u00a0$1').replace(/([\wÀ-ÿ]+\.?-[\wÀ-ÿ]+\.?)(?![^<]*>)/g, '<span class="ins">$1</span>');
      im.appendChild(s);
    });
  }
  new MutationObserver(function () { if (!f) f = requestAnimationFrame(poser); }).observe(B.host, { childList: true, subtree: true }); poser();
})();
