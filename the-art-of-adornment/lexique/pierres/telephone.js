/* The Art of Adornment · Lexique des pierres, la navigation au téléphone (23 décembre 2026, à l’approbation de Laura-Rachel).
   - le registre collé en haut nomme les pierres : ?nav=1 les deux voisines de part et d’autre de l’index, comme les titres courants
     d’un dictionnaire ; ?nav=2 la pierre consultée, la recherche et les flèches ;
   - l’index se lit de quatre façons (A–Z, couleur, dureté, famille) et les pierres se suivent ensuite dans l’ordre choisi ;
   - la touche « retour » du téléphone ferme l’index, puis ramène à la notice précédente, à l’endroit où on l’avait laissée ;
   - pierres/#index ouvre directement l’index.
   Rien ne change au-dessus de 760 px. Les notices viennent de cabinet.js (window.CB, événement « cb:notice »). */
(function () {
  'use strict';
  const petit = window.matchMedia('(max-width:760px)'), H = document.documentElement, root = document.getElementById('cb');
  const essai = (location.search.match(/[?&]nav=([12])/) || [])[1] || '1';
  const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const COULEURS = [
    ['Rouges', 'rubis spinelle grenat escarboucle corail tourmaline'], ['Jaunes, orangées', 'ambre citrine topaze cornaline'],
    ['Vertes', 'emeraude peridot demantoide jade malachite alexandrite'], ['Bleues', 'saphir aigue-marine lapis-lazuli tanzanite turquoise zircon'],
    ['Violette', 'amethyste'], ['Blanches', 'cristal-de-roche diamant pierre-de-lune opale perle'], ['Noires, rubanées', 'jais onyx agate']];
  const FAMILLES = [['Pierres précieuses', 'Précieuses'], ['Pierres fines', 'Fines'], ['Gemmes organiques', 'Organiques'], ['Nom ancien', 'Nom ancien']];
  const MODES = [['az', 'A–Z'], ['co', 'Couleur'], ['du', 'Dureté'], ['fa', 'Famille']];
  const LOUPE = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M12.6 12.6 17 17"/></svg>';

  function pret() {
    const CB = window.CB, P = CB.P, by = {}; P.forEach(p => { by[p.s] = p; });
    const az = P.slice().sort((a, b) => a.n.localeCompare(b.n, 'fr'));
    const groupes = {
      co: COULEURS.map(([t, l]) => [t, l.split(' ').map(s => by[s]).filter(Boolean)]),
      du: (() => { const G = new Map(); P.slice().sort((a, b) => b.hm - a.hm).forEach(p => { const k = p.h0 == null ? 'Hors échelle' : p.hm < 5 ? 'Moins de 5' : String(Math.floor(p.hm)); G.has(k) || G.set(k, []); G.get(k).push(p); }); return [...G]; })(),
      fa: FAMILLES.map(([c, t]) => [t, az.filter(p => p.cl === c)])
    };
    /* une pierre ajoutée au lexique sans couleur attribuée reste accessible */
    { const vues = new Set(groupes.co.flatMap(g => g[1])), reste = az.filter(p => !vues.has(p)); if (reste.length) groupes.co.push(['Autres', reste]); }
    const teinte = {}; groupes.co.forEach(([t, L]) => L.forEach(p => { teinte[p.s] = plain(t); }));
    let mode = 'az', ouvert = false;
    try { mode = MODES.some(m => m[0] === sessionStorage.getItem('cb-ordre')) ? sessionStorage.getItem('cb-ordre') : 'az'; } catch (e) {}
    const ordre = () => mode === 'az' ? az : groupes[mode].flatMap(g => g[1]);
    const voisines = p => { const L = ordre(), k = L.indexOf(p); return [L[(k + L.length - 1) % L.length], L[(k + 1) % L.length]]; };

    /* ---------- le registre et l’index ---------- */
    const barre = document.createElement('nav'); barre.className = 'tl-b'; barre.setAttribute('aria-label', 'Parcourir le lexique');
    const ix = document.createElement('div'); ix.className = 'tl-ix'; ix.hidden = true; ix.tabIndex = -1; ix.setAttribute('role', 'dialog'); ix.setAttribute('aria-label', 'Index des pierres');
    ix.innerHTML = `<div class="tl-t"><p>Index <i>des ${P.length} pierres</i></p><button data-tl="fermer">Fermer</button></div>
      <label class="tl-q">${LOUPE}<input type="search" placeholder="Une pierre, un pays, une couleur" aria-label="Chercher dans le lexique des pierres" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search"></label>
      <div class="tl-m" role="group" aria-label="Ranger les pierres par">${MODES.map(([k, t]) => `<button data-m="${k}">${t}</button>`).join('')}</div><div class="tl-l"></div>`;
    root.querySelector('.cb-pb').after(barre, ix);
    const champ = ix.querySelector('input'), liste = ix.querySelector('.tl-l');
    const lien = (p, h) => `<a href="#pierre-${p.s}" data-s="${p.s}"${p === CB.cur() ? ' aria-current="true"' : ''}>${h || esc(p.n)}</a>`;
    const vign = p => p.d3 ? `<img src="v/${p.s}.webp" alt="" width="40" height="40">` : '<span class="tl-v"></span>';

    function registre() {
      const p = CB.cur(), [a, b] = voisines(p);
      barre.innerHTML = essai === '1'
        ? `<a href="#pierre-${a.s}" data-s="${a.s}" aria-label="Pierre précédente, ${esc(a.n)}"><i>←</i><span>${esc(a.n)}</span></a><button data-tl="index" aria-haspopup="dialog">Index</button><a href="#pierre-${b.s}" data-s="${b.s}" aria-label="Pierre suivante, ${esc(b.n)}"><span>${esc(b.n)}</span><i>→</i></a>`
        : `<button data-tl="index" aria-haspopup="dialog" aria-label="${esc(p.n)}, choisir une autre pierre"><span>${esc(p.n)}</span></button><button data-tl="chercher" aria-label="Chercher">${LOUPE}</button><a href="#pierre-${a.s}" data-s="${a.s}" aria-label="Pierre précédente, ${esc(a.n)}">←</a><a href="#pierre-${b.s}" data-s="${b.s}" aria-label="Pierre suivante, ${esc(b.n)}">→</a>`;
      const pn = root.querySelector('.sl-pn');   /* au pied de la notice : les deux mêmes voisines, et l’index */
      if (pn) { pn.classList.add('tl-p'); pn.innerHTML = [a, b].map((q, i) => `<a href="#pierre-${q.s}" data-s="${q.s}">${vign(q)}<small>${i ? 'Suivante' : 'Précédente'}</small>${esc(q.n)}</a>`).join('') + `<button data-tl="index">Toutes les pierres</button>`; }
    }
    function dessiner() {
      const q = plain(champ.value).split(/[\s,]+/).filter(Boolean);
      ix.classList.toggle('tx', !!q.length);
      ix.querySelectorAll('.tl-m button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === mode));
      if (q.length) {
        const nom = p => plain(p.n).startsWith(q[0]) ? 0 : plain(p.n).includes(q[0]) ? 1 : 2;
        const L = az.filter(p => q.every(w => (p.txt + ' ' + teinte[p.s]).includes(w))).sort((a, b) => nom(a) - nom(b));
        /* ce qui a répondu, quand ce n’est pas le nom : le gisement, le lieu, l’espèce */
        const dit = p => { const g = [...p.gis, ...p.atl].find(v => q.some(w => plain(v).includes(w))); return nom(p) < 2 || !g ? p.esp : g; };
        liste.className = 'tl-l tl-r';
        liste.innerHTML = L.length ? L.map(p => lien(p, `${vign(p)}<b>${esc(p.n)}</b><small>${esc(dit(p))}</small>`)).join('') : '<p>Aucune pierre ne répond à cette recherche.</p>';
      } else if (mode === 'az') {
        const m = Math.ceil(az.length / 2), rep = p => plain(p.n)[0].toUpperCase();
        liste.className = 'tl-l tl-az'; liste.style.setProperty('--n', m);
        liste.innerHTML = az.map((p, i) => `<div${!i || i === m || rep(az[i - 1]) !== rep(p) ? ` data-l="${rep(p)}"` : ''}>${lien(p)}</div>`).join('');
      } else {
        const G = groupes[mode]; liste.className = 'tl-l tl-g tl-' + mode; liste.style.setProperty('--n', G.reduce((s, g) => s + Math.ceil(g[1].length / 2), 0));
        liste.innerHTML = G.map(([t, L]) => `<section><h2>${t}</h2><div>${L.map(p => lien(p, mode === 'co' ? vign(p) + esc(p.n) : '')).join('')}</div></section>`).join('');
      }
    }
    function montrer(oui, chercher) {
      ouvert = oui; ix.hidden = !oui; H.classList.toggle('tl-o', oui);
      if (oui) { champ.value = ''; dessiner(); ix.scrollTop = 0; if (chercher) champ.focus(); else ix.focus({ preventScroll: true }); }
    }

    /* ---------- l’historique : chaque pierre ouverte est une page que « retour » retrouve ---------- */
    const y = () => Math.round(window.scrollY), debut = () => { const h = root.querySelector('.et-hd'); return h.offsetTop + h.offsetHeight; };
    const retenir = () => history.replaceState({ ...history.state, y: y() }, '');
    function index(chercher) { retenir(); history.pushState({ tl: 'index' }, ''); montrer(true, chercher); }
    function choisir(p) {
      const deIndex = ouvert && history.state && history.state.tl === 'index';
      if (deIndex && p === CB.cur()) return history.back();
      if (!deIndex) retenir();
      montrer(false);
      history[deIndex ? 'replaceState' : 'pushState']({ y: debut() }, '', '#pierre-' + p.s);
      CB.ouvrir(p.s); scrollTo(0, debut());
    }
    window.addEventListener('popstate', e => {
      if (!petit.matches) return;
      const s = e.state || {}, k = location.hash.replace('#pierre-', '');
      if (s.tl === 'index' || location.hash === '#index') return montrer(true);
      montrer(false);
      if (by[k] && by[k] !== CB.cur()) CB.ouvrir(k);
      if (s.y != null) scrollTo(0, s.y);
    });

    root.addEventListener('click', e => {
      if (!petit.matches) return;
      const a = e.target.closest('a[data-s]'), b = e.target.closest('[data-tl],[data-m]');
      if (a && by[a.dataset.s]) { e.preventDefault(); e.stopPropagation(); return choisir(by[a.dataset.s]); }
      if (!b) return;
      e.stopPropagation();
      if (b.dataset.m) { mode = b.dataset.m; try { sessionStorage.setItem('cb-ordre', mode); } catch (x) {} dessiner(); ix.scrollTop = 0; registre(); }
      else if (b.dataset.tl === 'fermer') history.back();
      else index(b.dataset.tl === 'chercher');
    }, true);
    champ.addEventListener('input', dessiner);
    champ.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { const a = champ.value.trim() && liste.querySelector('a[data-s]'); champ.blur(); if (a && liste.querySelectorAll('a').length === 1) choisir(by[a.dataset.s]); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && ouvert) { e.stopPropagation(); history.back(); } }, true);

    function adapter() {
      H.classList.toggle('tl', petit.matches); H.classList.toggle('tl-2', essai === '2');
      history.scrollRestoration = petit.matches ? 'manual' : 'auto';
      if (petit.matches) registre(); else { if (ouvert) montrer(false); CB.ouvrir(CB.cur().s); }
    }
    root.addEventListener('cb:notice', () => { if (petit.matches) registre(); });
    petit.addEventListener('change', adapter);
    if (petit.matches) adapter();
    if (petit.matches && location.hash === '#index') {   /* on arrive droit sur l’index ; le fermer montre la notice */
      history.replaceState({ y: 0 }, '', '#pierre-' + CB.cur().s); history.pushState({ tl: 'index' }, ''); montrer(true);
    } else if (petit.matches && history.state && history.state.tl === 'index') montrer(true);
    else if (petit.matches && history.state && history.state.y) scrollTo(0, history.state.y);
  }
  if (window.CB) pret(); else root.addEventListener('cb:pret', pret, { once: true });
})();
