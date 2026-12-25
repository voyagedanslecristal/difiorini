/* The Art of Adornment · le retour à la revue, depuis l’Encyclopédie et le Lexique des pierres.
   Demande de Laura-Rachel, 25 décembre 2026 : « il faut un moyen de retourner sur la page d’accueil qui soit facilement compréhensible ».
   Propositions, rien sans le paramètre : ?rv=1 le lien en tête de la barre, ?rv=2 la ligne au-dessus de la page, toujours visible, ?rv=3 le menu de la revue sous la barre.
   Au téléphone, les trois ont la même ligne en haut de page et « Accueil » dans la barre qui reste à l’écran. Styles : retour.css. */
(() => {
  const n = (location.search.match(/[?&]rv=([123])/) || [])[1]; if (!n) return;
  const H = document.documentElement, dansPierres = /\/pierres\//.test(location.pathname), ACC = dansPierres ? '../../' : '../';
  H.classList.add('rv', 'rv-' + n);
  const lien = (c, t) => { const a = document.createElement('a'); a.className = c; a.href = ACC; a.innerHTML = t; a.setAttribute('aria-label', 'Retour à l’accueil de The Art of Adornment'); return a; };
  const FL = '<i aria-hidden="true">←</i>';
  const ligne = lien('rv-h', FL + '<span>Retour à l’accueil <em>de The Art of Adornment</em></span>'); document.body.prepend(ligne);
  function poser() {
    const bar = document.querySelector('.et-bar'), g1 = document.querySelector('.et-g1');
    if (bar && !bar.dataset.rv) {
      bar.dataset.rv = 1;
      if (n === '1') bar.querySelector('nav').prepend(lien('rv-l', FL + 'Retour à l’accueil'));
      if (n === '3') {
        const m = document.createElement('nav'); m.className = 'rv-m'; m.setAttribute('aria-label', 'La revue');
        m.append(lien('rv-a', FL + 'Accueil'));
        [['heritage', 'Héritage vivant'], ['diamonds', 'Gemmes'], ['markets', 'Marchés'], ['maisons', 'Maisons'], ['clients', 'Homo adornatus']].forEach(([k, t]) => { const a = document.createElement('a'); a.href = ACC + '#rubrique-' + k; a.textContent = t; m.append(a); });
        bar.after(m);
      }
    }
    if (g1 && n !== '2' && !g1.querySelector('.rv-g')) g1.prepend(lien('rv-g', FL + 'Retour à l’accueil'));
    const pb = document.querySelector('.et-pb'); if (pb && !pb.querySelector('.rv-p')) pb.querySelector('button').after(lien('rv-p', 'Accueil'));
    const ht = document.querySelector('.tl-ht'); if (ht && !ht.querySelector('.rv-p')) ht.insertBefore(lien('rv-p', 'Accueil'), ht.lastElementChild);
    const q = document.querySelector('.tl-q'); if (q && !q.querySelector('.rv-p')) q.append(lien('rv-p', 'Accueil'));
  }
  /* le Lexique des pierres compose sa page, et la barre du téléphone, après coup */
  let prevu = false; new MutationObserver(() => { if (!prevu) { prevu = true; setTimeout(() => { prevu = false; poser(); }, 0); } }).observe(document.body, { childList: true, subtree: true });
  poser();
})();
