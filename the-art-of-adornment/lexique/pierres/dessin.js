/* The Art of Adornment · Lexique des pierres, trois directions de design à l'essai (28 décembre 2026) :
   ?ds=1 l'index en pierres, ?ds=2 le nuancier, ?ds=3 la grande pierre. Sans le paramètre, rien ne change. Styles : dessin.css. */
(function () {
  'use strict';
  const D = (location.search.match(/[?&]ds=([1-3])/) || [])[1]; if (!D) return;
  const H = document.documentElement, root = document.getElementById('cb'), large = window.matchMedia('(min-width:1101px)'); H.classList.add('ds', 'ds-' + D);
  const COULEURS = [
    ['Rouges', 'rubis spinelle grenat rubellite rhodolite escarboucle corail jaspe'], ['Roses', 'tourmaline morganite rhodochrosite kunzite'], ['Orangées', 'saphir-padparadscha cornaline spessartite ambre topaze citrine heliodore oeil-de-chat'],
    ['Vertes', 'peridot demantoide sphene tsavorite emeraude malachite jade chrysoprase alexandrite heliotrope'], ['Bleues', 'tourmaline-paraiba turquoise aigue-marine zircon saphir tanzanite iolite lapis-lazuli labradorite calcedoine'],
    ['Violette', 'amethyste'], ['Blanches', 'diamant cristal-de-roche pierre-de-lune opale perle nacre ivoire'], ['Brunes', 'agate sardoine oeil-de-tigre ecaille'], ['Noires', 'jais onyx obsidienne hematite marcassite']];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  function pret() {
    const CB = window.CB, P = CB.P, by = {}; P.forEach(p => { by[p.s] = p; });
    const $ = q => root.querySelector(q), img = p => p.d3 ? `<img src="v/${p.s}.webp" alt="" width="144" height="144">` : '<i class="d-v"></i>';
    const teintes = () => { const c = getComputedStyle(root).getPropertyValue('--cb-c'); return c; };
    if (D !== '2') root.querySelectorAll('.et-ix a').forEach(a => { a.innerHTML = img(by[a.dataset.s]) + '<span>' + a.innerHTML + '</span>'; });
    if (D === '2') {
      const vues = new Set(COULEURS.flatMap(c => c[1].split(' '))), reste = P.filter(p => !vues.has(p.s)).map(p => p.s); if (reste.length) COULEURS[8][1] += ' ' + reste.join(' ');
      const ix = $('.et-ix'); ix.innerHTML = COULEURS.map(([t, l]) => l.split(' ').filter(s => by[s]).map((s, i) => `<li${i ? '' : ` data-t="${t}"`}><a href="#pierre-${s}" data-s="${s}">${img(by[s])}<span>${esc(by[s].n)}</span></a></li>`).join('')).join('');
      $('.cb-le').textContent = 'Les cinquante-sept pierres, rangées par couleur';
    }
    if (D === '2' && !large.matches) { let deja = null; try { deja = sessionStorage.getItem('cb-ordre'); } catch (e) {} const co = $('.tl-m [data-m=co]'); if (!deja && co) co.click(); }
    let hero, bande;
    if (D === '3' && large.matches) {
      hero = document.createElement('section'); hero.className = 'd-h'; hero.setAttribute('aria-label', 'La pierre');
      hero.innerHTML = '<p class="d-ti">Lexique des pierres</p><b class="d-n" aria-hidden="true"></b><div class="d-st"></div><div class="d-g"></div><div class="d-x"></div>';
      $('.et-bar').after(hero); hero.querySelector('.d-st').append($('.cb-st')); hero.querySelector('.d-g').append($('.cb-rg'), $('.cb-jo'));
      bande = document.createElement('nav'); bande.className = 'd-b'; bande.setAttribute('aria-label', 'Toutes les pierres, de la plus dure à la plus tendre'); let g = null;
      bande.innerHTML = '<ol>' + P.map(p => { const k = p.h0 == null ? '' : String(Math.floor(p.hm + .001)), n = k !== g; g = k; return `<li${n && k ? ` data-l="${k}"` : ''}><a href="#pierre-${p.s}" data-s="${p.s}">${img(p)}<span>${esc(p.n)}</span></a></li>`; }).join('') + '</ol>';
      hero.after(bande); $('.et-rg').after($('.et-hd'));
      const b = document.createElement('button'); b.className = 'd-ix'; b.textContent = 'Toutes les pierres'; b.setAttribute('aria-expanded', 'false'); $('.et-g1').prepend(b);
      b.addEventListener('click', e => { e.stopPropagation(); const o = H.classList.toggle('d-ouvert'); b.setAttribute('aria-expanded', o); if (o) monter(); });
      const monter = () => scrollTo({ top: bande.offsetTop + bande.offsetHeight, behavior: 'smooth' });
      /* une recherche ouvre l'index, où les réponses s'éclairent */
      $('.sl-q input').addEventListener('input', e => { const o = !!e.target.value.trim(); if (o && !H.classList.contains('d-ouvert')) monter(); H.classList.toggle('d-ouvert', o); b.setAttribute('aria-expanded', o); });
      bande.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation(); }, { passive: true });
    }
    function suit() {
      const p = CB.cur(); if (!p) return;
      const v = root.querySelector('.sl-c .sl-v'); if (v) v.style.setProperty('--w', p.n.length);
      if (!hero) return;
      const n = hero.querySelector('.d-n'); n.textContent = p.n; n.style.fontSize = '100px'; const w = n.offsetWidth; n.style.fontSize = Math.min(300, 100 * (hero.clientWidth - 80) / w) + 'px';
      const t = p.t[0], i = t.search(/[.!?](\s|$)/);
      hero.querySelector('.d-x').innerHTML = `<small>${esc(p.esp)}${p.dur ? ' · dureté ' + esc(p.dur) : ''}</small><p>${esc(i > 0 ? t.slice(0, i + 1) : t)}</p>`;
      bande.querySelectorAll('a').forEach(a => a.dataset.s === p.s ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      const ici = bande.querySelector('[aria-current]'); if (ici) bande.scrollTo({ left: ici.parentNode.offsetLeft + ici.offsetWidth / 2 - bande.clientWidth / 2, behavior: suit.vu ? 'smooth' : 'instant' }); suit.vu = 1;
      H.classList.remove('d-ouvert');
    }
    root.addEventListener('cb:notice', suit); suit(); if (document.fonts) document.fonts.ready.then(() => { suit.vu = 0; suit(); });
    addEventListener('resize', suit);
  }
  if (window.CB) pret(); else root.addEventListener('cb:pret', pret, { once: true });
})();
