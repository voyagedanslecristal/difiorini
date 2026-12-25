/* The Art of Adornment · le retour à la revue, depuis l’Encyclopédie et le Lexique des pierres (choisi par Laura-Rachel le 25 décembre 2026).
   Une ligne au-dessus de la page, qui ne la quitte pas ; au téléphone, elle ouvre la page, puis « Accueil » prend le relais dans la barre qui reste à l’écran. Styles : retour.css. */
(() => {
  if (!document.documentElement.classList.contains('et') && !document.getElementById('cb')) return;   /* les anciens essais (?en=) gardent leur en-tête */
  const ACC = /\/pierres\//.test(location.pathname) ? '../../' : '../';
  document.documentElement.classList.add('rv');
  const lien = (c, t) => { const a = document.createElement('a'); a.className = c; a.href = ACC; a.innerHTML = t; a.setAttribute('aria-label', 'Accueil, retour à The Art of Adornment'); return a; };
  const ligne = lien('rv-h', '<i aria-hidden="true">←</i>Retour à l’accueil de The Art of Adornment'); ligne.removeAttribute('aria-label'); document.body.prepend(ligne);
  function poser() {
    const mettre = (s, f) => { const e = document.querySelector(s); if (e && !e.querySelector('.rv-p')) f(e, lien('rv-p', 'Accueil')); };
    mettre('.et-pb', (e, a) => e.querySelector('button').after(a));
    mettre('.tl-ht', (e, a) => e.insertBefore(a, e.lastElementChild));
    mettre('.tl-q', (e, a) => e.append(a));
  }
  /* le Lexique des pierres compose sa page, et la barre du téléphone, après coup */
  let prevu = false; new MutationObserver(() => { if (!prevu) { prevu = true; setTimeout(() => { prevu = false; poser(); }, 0); } }).observe(document.body, { childList: true, subtree: true });
  poser();
})();
