/* Les langues de la barre du haut, sur ordinateur (31 décembre 2026) : « FR » seul et un chevron ; les autres langues descendent dessous au clic. Voir langues.css.
   Les boutons d'origine restent dans .tb-l : le sommaire, le menu du téléphone et le pied de page cliquent dessus. */
(function () {
  var H = document.documentElement, g = document.querySelector('nav.tb .hd-1 .tb-l'); if (!g) return;
  var m = document.createElement('span'), t = document.createElement('button');
  m.className = 'lg-m'; m.id = 'lg-m'; [].slice.call(g.querySelectorAll('button')).forEach(function (b) { m.appendChild(b); });
  t.type = 'button'; t.className = 'lg-t'; t.setAttribute('aria-expanded', 'false'); t.setAttribute('aria-controls', 'lg-m');
  t.innerHTML = '<span></span><svg width="9" height="6" viewBox="0 0 9 6" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><path d="M.7.8 4.5 4.8 8.3.8"/></svg>';
  g.appendChild(t); g.appendChild(m); H.classList.add('lgu');
  /* « Votre compte », à gauche de la langue, qui reste au bord de la fenêtre (choix de Laura-Rachel, 1er janvier 2027) */
  var c = document.createElement('a'), C = { fr: 'Votre compte', en: 'Your account', it: 'Il tuo account', zh: '我的账户' };
  c.className = 'cp-h'; c.href = (window.TAOA_BASE || '') + '/votre-compte/'; g.insertBefore(c, t);
  var N = { fr: 'Langues', en: 'Languages', it: 'Lingue', zh: '语言' };
  function mot() { var b = m.querySelector('.on'); if (!b) return; t.firstChild.textContent = b.textContent; c.textContent = C[b.dataset.l] || C.en; g.setAttribute('aria-label', N[b.dataset.l]); t.setAttribute('aria-label', N[b.dataset.l] + ' : ' + b.textContent); dispatchEvent(new Event('resize')); }
  function ouvre(o) { g.classList.toggle('lg-o', o); t.setAttribute('aria-expanded', o ? 'true' : 'false'); }
  t.addEventListener('click', function () { ouvre(!g.classList.contains('lg-o')); });
  m.addEventListener('click', function (e) { ouvre(false); if (e.detail === 0 && m.contains(document.activeElement)) t.focus(); });
  document.addEventListener('click', function (e) { if (!g.contains(e.target)) ouvre(false); });
  g.addEventListener('keydown', function (e) { if (e.key === 'Escape' && g.classList.contains('lg-o')) { e.stopPropagation(); ouvre(false); t.focus(); } });
  g.addEventListener('focusout', function (e) { if (e.relatedTarget && !g.contains(e.relatedTarget)) ouvre(false); });
  addEventListener('scroll', function () { ouvre(false); }, { passive: true });
  new MutationObserver(mot).observe(H, { attributes: true, attributeFilter: ['lang'] }); mot();
})();
