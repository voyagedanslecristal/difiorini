/* The Art of Adornment · Encyclopédie, l’en-tête de catalogue (22 décembre 2026).
   Trois essais, tout sur le lin, sans emblème ni aplat sombre, posés sur la même grille que les trois volets :
     ?et=a  le titre, puis la notice : on arrive sur l’ouvrage et sa fiche ; dès qu’on ouvre un mot, le titre se range
            dans l’angle et l’en-tête devient la notice du mot, avec ses champs de catalogue ;
     ?et=b  l’index : les vedettes toujours sous les yeux, la recherche et les domaines les éclairent ;
     ?et=c  la page de titre : un seul grand titre, qui se range dans la barre de recherche quand la page descend.
   Sans ?et=, rien ne change. salle.js appelle TAOAEntete(racine, fonctions) et envoie « sl-liste » et « sl-notice ». */
(function () {
  'use strict';
  const V = (new URLSearchParams(location.search).get('et') || '').toLowerCase();
  if (!/^[abc]$/.test(V)) return;
  const H = document.documentElement; H.classList.add('et', 'et-' + V);
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const el = (t, c, h) => { const e = document.createElement(t); e.className = c; if (h != null) e.innerHTML = h; return e; };
  const TITRE = 'Encyclopédie de la parure', SOUS = 'Les mots du bijou, ses formes, ses matières et ses techniques', DIR = 'Laura-Rachel Dubos di Fiorini';

  window.TAOAEntete = (root, A) => {
    const { mots, by, FAM, ill, esc } = A, $ = s => root.querySelector(s), app = $('.sl-app');
    const nom = f => f.replace(/^(Les|La) /, '').replace(/^./, c => c.toUpperCase());
    const nren = mots.reduce((a, m) => a + m.ta.length, 0) / 2 | 0, cotes = `${mots[0].id} à ${mots[mots.length - 1].id}`;
    const champ = (k, v, c) => v ? `<div${c ? ` class="${c}"` : ''}><dt>${k}</dt><dd>${v}</dd></div>` : '';
    const lien = m => `<a href="#mot-${m.s}" data-s="${m.s}">${esc(m.n)}</a>`;

    /* ---------- la barre de la maison ---------- */
    const bar = el('div', 'et-bar', `
      <nav aria-label="The Art of Adornment"><a href="../">La revue</a><a href="#encyclopedie" aria-current="page">Encyclopédie</a><a href="#pierres">Lexique des pierres</a><a href="../#atlas">Atlas</a></nav>
      <a class="et-wm" href="../">The Art of Adornment</a>
      <div class="et-ou"><button data-a="carnet">Mon carnet <span></span></button><button data-a="citer">Citer</button><button data-a="aide">Aide</button></div>`);

    /* ---------- l’en-tête ---------- */
    const hd = el('header', 'et-hd');
    const ouvrage = champ('Direction', DIR) + champ('Édition', `En ligne, ${A.maj}`) + champ('Étendue', `${mots.length} notices, ${ill.length} objets, ${nren} renvois`) + champ('Langues', 'Français, équivalents anglais') + champ('Cotes', cotes);
    if (V === 'a') hd.innerHTML = `
      <h1 class="et-t"><a href="#encyclopedie">${TITRE}</a></h1><p class="et-st">${SOUS}</p>
      <div class="et-c1"><nav class="et-vo" aria-label="Notices voisines"></nav></div>
      <div class="et-c2"><h2 class="et-v"></h2><p class="et-gr"></p></div>
      <dl class="et-c3">${ouvrage}</dl>`;
    if (V === 'b') {
      let L = '';
      hd.innerHTML = `
      <div class="et-b1"><h1 class="et-t">Encyclopédie<br>de la parure</h1><p class="et-ap"></p></div>
      <div class="et-b2">
        <nav class="et-dm" aria-label="Domaines"><button data-f="" class="on">Tous les domaines <span>${mots.length}</span></button>${FAM.map(f => `<button data-f="${esc(f)}">${esc(nom(f))} <span>${mots.filter(m => m.f === f).length}</span></button>`).join('')}</nav>
        <ol class="et-ix">${mots.map(m => { const l = m.n.normalize('NFD')[0].toUpperCase(), i = l !== L; L = l; return `<li${i ? ` data-l="${l}"` : ''}>${lien(m)}</li>`; }).join('')}</ol>
      </div>`;
    }
    if (V === 'c') hd.innerHTML = `
      <h1 class="et-t">${TITRE}</h1><p class="et-st">${SOUS}</p>
      <dl class="et-md">${champ('Cotes', cotes)}${champ('Étendue', `${mots.length} notices, ${ill.length} objets reproduits, ${nren}&nbsp;renvois`)}${champ('Domaines', FAM.map((f, i) => i ? nom(f).toLowerCase() : nom(f)).join(', '))}${champ('Langues', 'Français, avec les équivalents anglais')}${champ('Édition', `${DIR}, dir.<br>En ligne, ${A.maj}`)}</dl>`;

    /* ---------- le registre : la recherche, collée en haut, alignée sur les trois volets ---------- */
    const rg = el('div', 'et-rg', `
      <div class="et-g1"><span class="et-lb">Rechercher</span><a class="et-rt" href="#encyclopedie" tabindex="-1">${TITRE}</a></div>
      <div class="et-g2"><p class="et-nb" aria-live="polite"></p></div>
      <div class="et-g3"></div>`);
    app.before(bar, hd, rg);
    const q = $('.sl-q'), inp = q.querySelector('input'), rt = rg.querySelector('.et-rt'), g3 = rg.querySelector('.et-g3');
    rg.querySelector('.et-g2').prepend(q); if (V !== 'b') g3.append($('.sl-az'));
    inp.placeholder = 'Un mot, une pierre, une matière, un lieu';
    $('.sl-sc').before(el('p', 'sl-fh et-ch', 'Chercher dans'));
    const inis = new Set(mots.map(m => m.n.normalize('NFD')[0].toUpperCase()));

    /* ---------- les gestes ---------- */
    const accueil = () => { H.classList.remove('et-no'); if (V === 'a') { hd.querySelector('.et-c3').innerHTML = ouvrage; rt.textContent = TITRE; anime(); } };
    const anime = () => { if (calme) return; hd.classList.remove('va'); void hd.offsetWidth; hd.classList.add('va'); };
    const haut = () => scrollTo({ top: root.getBoundingClientRect().top + scrollY, behavior: calme ? 'auto' : 'smooth' });
    root.addEventListener('click', e => {
      const b = e.target.closest('.et-ou button'); if (b) return b.dataset.a === 'citer' ? A.onglet('citer') : A[b.dataset.a]();
      if (e.target.closest('.et-ef')) { A.effacer(); return inp.focus(); }
      const a = e.target.closest('.et-hd a[data-s],.et-rg a[data-s]'); if (a) { e.preventDefault(); A.ouvrir(by[a.dataset.s]); return; }
      const d = e.target.closest('.et-dm button'); if (d) A.domaine(d.dataset.f);
      if (e.target.closest('.et-rt')) { e.preventDefault(); haut(); }
      else if (e.target.closest('.et-t a,.et-bar [aria-current]')) { e.preventDefault(); accueil(); haut(); history.replaceState(null, '', '#encyclopedie'); }
    });

    /* ---------- la liste change : le compte, le carnet, l’index qui s’éclaire ---------- */
    root.addEventListener('sl-liste', e => {
      const { hits, terms, F, seul, carnet } = e.detail, filtre = terms.length || seul || Object.values(F).some(S => S.size);
      rg.querySelector('.et-nb').innerHTML = `${hits.length} notice${hits.length > 1 ? 's' : ''}${filtre ? ` sur ${mots.length}<button class="et-ef">Effacer</button>` : ''}`;
      const c = bar.querySelector('[data-a=carnet]'); c.lastElementChild.textContent = carnet; c.setAttribute('aria-pressed', seul);
      requestAnimationFrame(() => root.querySelectorAll('.et-g3 .sl-az button').forEach(b => { b.hidden = !inis.has(b.textContent); }));
      if (V === 'b') {
        const ok = new Set(hits.map(m => m.s)); hd.classList.toggle('et-fi', !!filtre);
        hd.querySelectorAll('.et-ix a').forEach(a => a.classList.toggle('ok', ok.has(a.dataset.s)));
        hd.querySelectorAll('.et-dm button').forEach(b => b.classList.toggle('on', b.dataset.f ? F.f.has(b.dataset.f) : !F.f.size));
      }
    });

    /* ---------- la notice change ---------- */
    const lig = m => m.im ? [m.im.t, m.im.c, m.im.d].filter(Boolean).join(', ').replace(/, Art /, ', art ') : '';
    const vois = m => [mots[(m.i + mots.length - 1) % mots.length], mots[(m.i + 1) % mots.length]];
    const dire = m => { hd.querySelector('.et-ap').innerHTML = `<b>${esc(m.n)}</b> <i>${esc(m.te.g || '')}</i><span>${esc(lig(m) || m.f)}</span>`; };
    const vedette = m => {   /* une ligne si le mot tient au grand corps, deux lignes sinon ; jamais coupé */
      const h = hd.querySelector('.et-v'); h.textContent = m.n; const cs = getComputedStyle(h.parentNode), W = h.parentNode.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const max = Math.min(152, innerWidth * .0935); h.classList.remove('deux'); h.style.whiteSpace = 'nowrap'; h.style.display = 'inline-block'; h.style.fontSize = '100px';
      let fs = Math.min(max, 99 * W / h.offsetWidth);
      if (/[ -]/.test(m.n) && fs < max * .66) { h.classList.add('deux'); h.style.whiteSpace = 'normal'; h.style.display = ''; fs = max * .66; h.style.fontSize = fs + 'px'; while (h.scrollWidth > W + 1 && fs > 30) h.style.fontSize = (fs -= 2) + 'px'; }
      h.style.fontSize = fs + 'px'; h.style.display = '';
    };
    const autorite = m => {
      const [p, n] = vois(m); vedette(m);
      hd.querySelector('.et-gr').innerHTML = `<i>${esc(m.te.g || '')}</i>${m.te.en ? `<span>angl.</span> <b lang="en">${esc(m.te.en)}</b>` : ''}`;
      hd.querySelector('.et-vo').innerHTML = `<p>Notice ${m.i + 1} sur ${mots.length}</p><p><span>Précédente</span>${lien(p)}</p><p><span>Suivante</span>${lien(n)}</p>`;
      hd.querySelector('.et-c3').innerHTML = champ('Cote', m.id) + champ('Domaine', esc(m.f)) + champ('Objet', esc(lig(m)))
        + champ('Voir aussi', m.ta.slice(0, 5).map(k => lien(by[k])).join(', ')) + champ('Pierres', esc(m.pi.join(', ')))
        + (m.te.bnf ? champ('BnF, Rameau', `<a class="et-x" href="https://catalogue.bnf.fr/ark:/12148/${m.te.bnf[1]}" target="_blank" rel="noopener">${esc(m.te.bnf[0])}</a>`) : '');
      rt.textContent = m.n; H.classList.add('et-no'); anime();
    };
    let premier = true;
    root.addEventListener('sl-notice', e => {
      const m = e.detail, arrivee = premier && !location.hash.startsWith('#mot-'); premier = false;
      if (V === 'a' && !arrivee) autorite(m);
      if (V === 'b') {
        hd.querySelectorAll('.et-ix a').forEach(a => a.toggleAttribute('aria-current', a.dataset.s === m.s)); dire(m);
        const [p, n] = vois(m); g3.innerHTML = `<p class="et-pg">Notice ${m.i + 1} sur ${mots.length}<span>${lien(p)}${lien(n)}</span></p>`;
      }
    });
    if (V === 'a') { let t; const re = () => H.classList.contains('et-no') && vedette(A.cur()); addEventListener('resize', () => { clearTimeout(t); t = setTimeout(re, 120); }); document.fonts && document.fonts.ready.then(re); }

    /* l’index : au survol d’un mot, son objet se montre dans la visionneuse, le temps du survol */
    if (V === 'b') {
      const ix = hd.querySelector('.et-ix'); let vu = null, t;
      ix.addEventListener('mouseover', e => { const a = e.target.closest('a'); if (!a || a === vu) return; vu = a; const m = by[a.dataset.s]; dire(m); clearTimeout(t); t = setTimeout(() => A.apercu(m), 90); });
      ix.addEventListener('mouseleave', () => { clearTimeout(t); if (vu) { vu = null; dire(A.cur()); A.apercu(); } });
    }

    /* ---------- la page descend : le titre courant prend place dans le registre ---------- */
    const t = hd.querySelector('.et-t'); let M = null, prevu = false;
    const mesure = () => {
      const fs = parseFloat(getComputedStyle(t).fontSize), f2 = parseFloat(getComputedStyle(rt).fontSize); hd.style.setProperty('--k', (f2 / fs).toFixed(4));
      if (V !== 'c') return;
      t.style.transform = ''; const R = root.getBoundingClientRect(), a = t.getBoundingClientRect(), b = rt.getBoundingClientRect(), g = rg.getBoundingClientRect();
      M = { y: a.top - R.top, k: f2 / fs, by: b.top - g.top };
    };
    const suit = () => {
      prevu = false; const s = Math.max(0, -root.getBoundingClientRect().top), S = hd.offsetTop + hd.offsetHeight, p = Math.min(1, s / S);
      H.classList.toggle('et-bas', s >= S - 1);
      if (V !== 'c' || calme || innerWidth <= 1100) return;
      const e = p * p * (3 - 2 * p), y = M.y + (M.by - M.y) * e;   /* où le titre doit être dans la fenêtre */
      t.style.transform = p ? `translateY(${(y - (M.y - s)).toFixed(2)}px) scale(${(1 + (M.k - 1) * e).toFixed(4)})` : '';
      hd.style.setProperty('--fo', Math.max(0, 1 - p * 2.4).toFixed(3)); rg.style.setProperty('--fl', Math.max(0, 1 - p * 3).toFixed(3));
    };
    const demande = () => { if (!prevu) { prevu = true; requestAnimationFrame(suit); } }, refait = () => { mesure(); suit(); };
    addEventListener('scroll', demande, { passive: true }); addEventListener('resize', refait);
    if (document.fonts) document.fonts.ready.then(refait);
    requestAnimationFrame(() => { refait(); H.classList.add('et-la'); });
  };
})();
