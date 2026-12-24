/* The Art of Adornment · Lexique des pierres, la navigation au téléphone (23 décembre 2026, choix de Laura-Rachel).
   - le registre collé en haut nomme la pierre consultée (son nom ouvre l’index), avec la recherche et les flèches ;
   - la page s’ouvre sur le lexique entier, toutes les pierres sous les yeux ; toucher une pierre ouvre sa notice ;
   - l’index se lit de quatre façons (A–Z, couleur, dureté, famille) et les pierres se suivent ensuite dans l’ordre choisi ;
   - la touche « retour » du téléphone ramène à l’écran précédent, lexique ou notice, à l’endroit où on l’avait laissé ;
   - pierres/ et pierres/#index ouvrent le lexique, pierres/#pierre-… la notice.
   Rien ne change au-dessus de 760 px. Les notices viennent de cabinet.js (window.CB, événement « cb:notice »). */
(function () {
  'use strict';
  const petit = window.matchMedia('(max-width:760px)'), H = document.documentElement, root = document.getElementById('cb');
  const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const COULEURS = [
    ['Rouges', 'rubis spinelle grenat rubellite rhodolite escarboucle corail jaspe'], ['Roses', 'tourmaline morganite rhodochrosite kunzite'], ['Jaunes, orangées', 'ambre citrine topaze heliodore spessartite cornaline saphir-padparadscha oeil-de-chat'],
    ['Vertes', 'emeraude peridot demantoide tsavorite sphene alexandrite jade malachite chrysoprase heliotrope'], ['Bleues', 'saphir aigue-marine lapis-lazuli tanzanite turquoise zircon tourmaline-paraiba iolite calcedoine labradorite'],
    ['Violette', 'amethyste'], ['Blanches', 'cristal-de-roche diamant pierre-de-lune opale perle nacre ivoire'], ['Brunes', 'agate sardoine oeil-de-tigre ecaille'], ['Noires, grises', 'jais onyx obsidienne hematite marcassite']];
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
    let mode = 'az', ouvert = false, lue = !!by[location.hash.replace('#pierre-', '')];   /* lue : une notice a été ouverte, on la marque en rouge */
    try { mode = MODES.some(m => m[0] === sessionStorage.getItem('cb-ordre')) ? sessionStorage.getItem('cb-ordre') : 'az'; } catch (e) {}
    const ordre = () => mode === 'az' ? az : groupes[mode].flatMap(g => g[1]);
    const voisines = p => { const L = ordre(), k = L.indexOf(p); return [L[(k + L.length - 1) % L.length], L[(k + 1) % L.length]]; };

    /* ---------- le registre et l’index ---------- */
    const barre = document.createElement('nav'); barre.className = 'tl-b'; barre.setAttribute('aria-label', 'Parcourir le lexique');
    const ix = document.createElement('div'); ix.className = 'tl-ix'; ix.hidden = true; ix.tabIndex = -1; ix.setAttribute('role', 'region'); ix.setAttribute('aria-label', 'Les pierres');
    ix.innerHTML = `<label class="tl-q">${LOUPE}<input type="search" placeholder="Une pierre, un pays, une couleur" aria-label="Chercher dans le lexique des pierres" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search"></label>
      <div class="tl-m" role="group" aria-label="Ranger les pierres par">${MODES.map(([k, t]) => `<button data-m="${k}">${t}</button>`).join('')}</div><div class="tl-l"></div>`;
    root.querySelector('.cb-pb').after(barre, ix);
    const champ = ix.querySelector('input'), liste = ix.querySelector('.tl-l');
    const lien = (p, h) => `<a href="#pierre-${p.s}" data-s="${p.s}"${p.n.length > 15 ? ' class="lg"' : ''}${lue && p === CB.cur() ? ' aria-current="true"' : ''}>${h || esc(p.n)}</a>`;
    const vign = p => p.d3 ? `<img src="v/${p.s}.webp" alt="" width="40" height="40">` : '<span class="tl-v"></span>';

    /* essais du 24 décembre, « on a l’impression d’être bloqué » : ?rt=1 la bande des pierres (défaut), ?rt=2 les voisines en bas, ?rt=3 la fiche posée sur le lexique, ?rt=0 l’ancien registre */
    const RT = (location.search.match(/[?&]rt=([0-3])/) || [])[1] || '1'; H.classList.add('rt-' + RT);
    const bas = document.createElement('nav'); bas.className = 'tl-bas'; bas.setAttribute('aria-label', 'Autres pierres'); if (RT === '2') root.append(bas);
    let rangee = '';
    function bande(p) {
      if (!barre.querySelector('.tl-fr') || rangee !== mode) {
        barre.innerHTML = `<div class="tl-ht"><button data-tl="index"><i>←</i>Toutes les pierres</button><button data-tl="chercher" aria-label="Chercher">${LOUPE}</button></div><div class="tl-fr">${ordre().map(q => `<a href="#pierre-${q.s}" data-s="${q.s}">${vign(q)}<span>${esc(q.n)}</span></a>`).join('')}</div>`;
      }
      const neuve = rangee !== mode; rangee = mode;
      const fr = barre.querySelector('.tl-fr'); fr.querySelectorAll('a').forEach(a => a.dataset.s === p.s ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      const ici = fr.querySelector('[aria-current]'); if (ici) fr.scrollTo({ left: ici.offsetLeft + ici.offsetWidth / 2 - fr.clientWidth / 2, behavior: neuve ? 'instant' : 'smooth' });
    }
    function registre() {
      const p = CB.cur(), [a, b] = voisines(p);
      if (RT === '1') bande(p);
      else if (RT === '2') {
        barre.innerHTML = `<button data-tl="index"><i>←</i>Toutes les pierres</button><button data-tl="chercher" aria-label="Chercher">${LOUPE}</button>`;
        bas.innerHTML = `<a href="#pierre-${a.s}" data-s="${a.s}" aria-label="Pierre précédente, ${esc(a.n)}"><i>←</i>${vign(a)}<span${a.n.length > 11 ? ' class="lg"' : ''}>${esc(a.n)}</span></a><a href="#pierre-${b.s}" data-s="${b.s}" aria-label="Pierre suivante, ${esc(b.n)}"><span${b.n.length > 11 ? ' class="lg"' : ''}>${esc(b.n)}</span>${vign(b)}<i>→</i></a>`;
      } else if (RT === '3') barre.innerHTML = `<button data-tl="index" aria-label="Fermer la fiche, revenir au lexique"><b>Lexique des pierres</b><small>${P.length} pierres</small></button><button data-tl="chercher" aria-label="Chercher">${LOUPE}</button><button data-tl="index" class="tl-x">Fermer<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4 16 16M16 4 4 16"/></svg></button>`;
      else
      barre.innerHTML = `<button data-tl="index" aria-label="${esc(p.n)}, revenir au lexique"><small>Lexique</small><span>${esc(p.n)}</span></button><button data-tl="chercher" aria-label="Chercher">${LOUPE}</button><a href="#pierre-${a.s}" data-s="${a.s}" aria-label="Pierre précédente, ${esc(a.n)}">←</a><a href="#pierre-${b.s}" data-s="${b.s}" aria-label="Pierre suivante, ${esc(b.n)}">→</a>`;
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
        liste.innerHTML = az.map((p, i) => `<div${!i || i === m || rep(az[i - 1]) !== rep(p) ? ` data-l="${rep(p)}"` : ''}>${lien(p, vign(p) + esc(p.n))}</div>`).join('');
      } else {
        const G = groupes[mode]; liste.className = 'tl-l tl-g tl-' + mode; liste.style.setProperty('--n', G.reduce((s, g) => s + Math.ceil(g[1].length / 2), 0));
        liste.innerHTML = G.map(([t, L]) => `<section><h2>${t}</h2><div>${L.map(p => lien(p, mode === 'co' ? vign(p) + esc(p.n) : '')).join('')}</div></section>`).join('');
      }
    }
    function montrer(oui, chercher) {
      ouvert = oui; ix.hidden = !oui; H.classList.toggle('tl-o', oui);
      if (oui) { champ.value = ''; dessiner(); document.title = 'Lexique des pierres · The Art of Adornment';
        ix.style.minHeight = `calc(100svh - ${Math.round(debut())}px)`; if (chercher) champ.focus({ preventScroll: true }); }
    }

    /* ---------- l’historique : chaque pierre ouverte est une page que « retour » retrouve ---------- */
    const y = () => Math.round(window.scrollY), debut = () => { const h = root.querySelector('.et-hd'); return h.offsetTop + h.offsetHeight; };
    const retenir = () => history.replaceState({ ...history.state, y: y() }, '');
    const ICI = location.pathname + location.search;
    function index(chercher) { retenir(); history.pushState({ tl: 'index', y: 0 }, '', ICI); montrer(true, chercher); scrollTo(0, 0); }
    function choisir(p) {
      lue = true; retenir(); montrer(false);
      history.pushState({ y: debut() }, '', '#pierre-' + p.s);
      CB.ouvrir(p.s); scrollTo(0, debut());
    }
    window.addEventListener('popstate', e => {
      if (!petit.matches) return;
      const s = e.state || {}, k = location.hash.replace('#pierre-', '');
      const lexique = !by[k]; montrer(lexique);
      if (!lexique) CB.ouvrir(k);
      if (s.y != null) scrollTo(0, s.y);
    });

    root.addEventListener('click', e => {
      if (!petit.matches) return;
      const a = e.target.closest('a[data-s]'), b = e.target.closest('[data-tl],[data-m]');
      if (a && by[a.dataset.s]) { e.preventDefault(); e.stopPropagation(); return choisir(by[a.dataset.s]); }
      if (!b) return;
      e.stopPropagation();
      if (b.dataset.m) { mode = b.dataset.m; try { sessionStorage.setItem('cb-ordre', mode); } catch (x) {} dessiner(); registre(); }
      else index(b.dataset.tl === 'chercher');
    }, true);
    champ.addEventListener('input', dessiner);
    champ.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { const a = champ.value.trim() && liste.querySelector('a[data-s]'); champ.blur(); if (a && liste.querySelectorAll('a').length === 1) choisir(by[a.dataset.s]); } });

    function adapter() {
      H.classList.toggle('tl', petit.matches);
      history.scrollRestoration = petit.matches ? 'manual' : 'auto';
      if (petit.matches) registre(); else { if (ouvert) montrer(false); CB.ouvrir(CB.cur().s); }
    }
    if (document.fonts) document.fonts.ready.then(() => { if (petit.matches) { rangee = ''; registre(); } });   /* les noms changent de largeur avec leur police : la bande se recentre */
    root.addEventListener('cb:notice', () => { if (petit.matches) registre(); });
    petit.addEventListener('change', adapter);
    if (petit.matches) adapter();
    if (petit.matches) { const s = history.state || {};
      if (!by[location.hash.replace('#pierre-', '')]) { history.replaceState({ tl: 'index', y: s.y || 0 }, '', ICI); montrer(true); }
      if (s.y) scrollTo(0, s.y); }
  }
  if (window.CB) pret(); else root.addEventListener('cb:pret', pret, { once: true });
})();
