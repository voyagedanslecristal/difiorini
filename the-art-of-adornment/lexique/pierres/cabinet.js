/* The Art of Adornment · Lexique des pierres, « le cabinet des pierres » (22 décembre 2026).
   Une page à part, dans la langue de la salle de lecture de l’encyclopédie (mêmes classes .sl-, styles ../salle.css) :
   - l’en-tête choisi pour l’encyclopédie (../entete.css) : l’index des pierres, par dureté, qui s’éclaire avec la recherche ;
   - recherche plein texte, facettes à compteurs (système cristallin, gisements), tris (dureté, A–Z, espèce) ;
   - notice normalisée en trois onglets : Notice (définition, fiche minéralogique, joyau, gisements, renvois), Données (export JSON), Citer ;
   - visionneuse : la pierre en trois dimensions (../pierre3d.js), du brut au poli, que l’on fait tourner à la main ;
   - l’échelle de Mohs, où chaque pierre a sa place.
   Données : ../lexique.json (textes), donnees.json (identifiants, terme anglais, composition, indice, densité). */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const slug = s => plain(s).replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const num = s => parseFloat(String(s).replace(',', '.'));
  const MAJ = '22 décembre 2026', MAJISO = '2026-12-22', BASE = 'https://adornment.art/lexique/pierres/', TI = 'The Art of Adornment. Lexique des pierres';
  const root = document.getElementById('cb'); if (!root) return;
  const MOTEUR = window.TAOAPierre3D ? window.TAOAPierre3D.creer() : null;
  const CLASSES = ['Pierres précieuses', 'Pierres fines', 'Gemmes organiques', 'Nom ancien'];

  Promise.all(['../lexique.json', 'donnees.json'].map(u => fetch(u + '?v=2800').then(r => r.json()))).then(([D, X]) => {
    const mots = {}; D.mots.forEach(m => { mots[m.n] = slug(m.n); });
    /* ---------- les notices ---------- */
    const P = D.pierres.map((p, i) => {
      const s = slug(p.n), x = X[s] || {}, a = p.m.split(' · '), pl = p.pl.split(',').map(v => v.trim());
      const du = (p.m.match(/dureté ([\d,]+)(?: à ([\d,]+))?/) || []), sy = (p.m.match(/système (.+)$/) || [])[1] || '';
      const g = p.g || '', part = k => ((g.match(new RegExp(k + ' : ([^.]+)\\.')) || [])[1] || '').split(/,\s*/).map(v => v.trim()).filter(Boolean);
      const o = { n: p.n, s, i, id: x.id || 'PIE-' + String(i + 1).padStart(3, '0'), en: x.en || '', f: x.f || '', ir: x.ir || '', d: x.d || '',
        esp: a[0], cl: cap(a[1] || ''), sy: /roche|organique/.test(sy) ? '' : sy, t: p.t, j: p.j || '',
        h0: du[1] ? num(du[1]) : null, h1: du[2] ? num(du[2]) : (du[1] ? num(du[1]) : null), dur: du[1] ? (du[2] ? du[1] + ' à ' + du[2] : du[1]) : '',
        taille: pl[0] || '', brut: pl[1] || '', gis: part('Gisements'), atl: part('Sur l’atlas'), enc: part('Dans l’encyclopédie').filter(k => mots[k]), d3: !!(MOTEUR && MOTEUR.noms.includes(p.n)) };
      o.hm = o.h0 == null ? -1 : (o.h0 + o.h1) / 2;
      o.txt = plain([o.n, o.n.replace(/œ/gi, 'oe'), o.en, o.esp, o.cl, o.sy, o.t.join(' '), o.j, o.gis.join(' '), o.atl.join(' '), o.taille, o.brut, o.f].join(' '));
      return o;
    });
    const by = {}; P.forEach(p => { by[p.s] = p; });
    P.forEach(p => { p.meme = P.filter(q => q !== p && q.esp === p.esp).map(q => q.s); });
    const url = p => BASE + '#pierre-' + p.s;
    const SYS = [...new Set(P.map(p => p.sy).filter(Boolean))];
    const GIS = (() => { const c = {}; P.forEach(p => p.gis.forEach(g => { c[g] = (c[g] || 0) + 1; })); return Object.keys(c).filter(k => c[k] > 1).sort((a, b) => c[b] - c[a] || a.localeCompare(b, 'fr')); })();

    /* ---------- le bâti ---------- */
    const IX = P.slice().sort((a, b) => a.n.localeCompare(b.n, 'fr'));   /* l’index du téléphone et son repère en marge */
    const rep = p => plain(p.n).replace('œ', 'o')[0].toUpperCase();
    /* v/ : la vignette de chaque pierre polie, tirée du moteur (pierre3d.js), angle .6, inclinaison .8 */
    const lp = q => `<a href="#pierre-${q.s}" data-s="${q.s}">${esc(q.n)}</a>`;
    const palier = p => p.h0 == null ? '–' : String(Math.floor(p.hm + .001));   /* le degré de dureté, qui tient lieu d’initiale */
    root.innerHTML = `
      <div class="et-bar">
        <nav aria-label="Ouvrages"><a href="../">Encyclopédie</a><a href="./" aria-current="page">Lexique des pierres</a></nav>
        <a class="et-wm" href="../../" aria-label="The Art of Adornment, retour à l’accueil">The Art <i>of</i> Adornment</a>
        <div class="et-ou"><button data-a="citer">Citer</button><button data-a="aide">Aide</button></div>
      </div>
      <header class="et-hd">
        <div class="et-b1"><h1 class="et-t">Lexique <br>des pierres</h1><p class="et-ap"></p></div>
        <div class="et-b2">
          <nav class="et-dm" aria-label="Classes"><button data-f="" class="on">Toutes les pierres <span>${P.length}</span></button>${CLASSES.map(c => `<button data-f="${esc(c)}">${esc(cap(c.replace('Pierres ', '').replace('Gemmes ', '')))} <span>${P.filter(p => p.cl === c).length}</span></button>`).join('')}</nav>
          <ol class="et-ix" style="--r7:${Math.ceil(P.length / 6)};--r5:${Math.ceil(P.length / 5)}">${P.map((p, i) => { const k = palier(p); return `<li${!i || palier(P[i - 1]) !== k ? ` data-l="${k}"` : ''}>${lp(p)}</li>`; }).join('')}</ol>
          <p class="cb-le">En marge, la dureté sur l’échelle de Mohs, de la plus dure à la plus tendre</p>
        </div>
      </header>
      <div class="et-rg">
        <div class="et-g1"><span class="et-lb">Rechercher</span><a class="et-rt" href="#" tabindex="-1">Lexique des pierres</a></div>
        <div class="et-g2"><label class="sl-q"><input type="search" placeholder="Une pierre, une espèce, un gisement" aria-label="Chercher dans le lexique des pierres" autocomplete="off"></label><p class="et-nb" aria-live="polite"></p></div>
        <div class="et-g3"></div>
      </div>
      <div class="cb-to">
        <nav class="et-dm" aria-label="Classes"><button data-f="" class="on">Toutes <span>${P.length}</span></button>${CLASSES.map(c => `<button data-f="${esc(c)}">${esc(cap(c.replace('Pierres ', '').replace('Gemmes ', '')))} <span>${P.filter(p => p.cl === c).length}</span></button>`).join('')}</nav>
        <ol>${IX.map((p, i) => `<li${!i || rep(IX[i - 1]) !== rep(p) ? ` data-l="${rep(p)}"` : ''}>${lp(p)}</li>`).join('')}</ol>
      </div>
      <nav class="cb-pb" aria-label="Parcourir"></nav>
      <div class="sl-app">
        <aside class="sl-l">
          <div class="sl-fc">
            <details data-k="sy" open><summary class="sl-fh">Système cristallin</summary><div class="sl-ch" data-k="sy">${SYS.map(c => `<button data-v="${esc(c)}">${esc(c)}<span></span></button>`).join('')}</div></details>
            <details data-k="gi"><summary class="sl-fh">Gisements</summary><div class="sl-ch" data-k="gi">${GIS.map(c => `<button data-v="${esc(c)}">${esc(c)}<span></span></button>`).join('')}</div></details>
          </div>
          <div class="sl-nb"><div class="sl-tr">Tri <button data-v="dur" class="on">Dureté</button><button data-v="az">A–Z</button><button data-v="esp">Espèce</button></div></div>
          <ol class="sl-rs" role="listbox" aria-label="Résultats"></ol>
        </aside>
        <article class="sl-c" aria-live="polite"></article>
        <aside class="sl-r">
          <div class="sl-vt cb-vt"><button data-e="0">Le brut</button><button data-e=".6">La taille</button><button data-e="1">Le poli</button><button data-a="jouer" class="cb-jo"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z"/></svg>Animer</button></div>
          <div class="sl-vw cb-vw"><div class="cb-pl" aria-hidden="true"><span></span><span></span></div><div class="sl-ob"><div class="cb-st"><canvas class="cb-cv" aria-label="La pierre en trois dimensions"></canvas></div>
            <div class="cb-rg"><input type="range" min="0" max="1000" value="1000" aria-label="Du brut au poli"><div><span>brut</span><span>taille</span><span>poli</span></div></div>
            <p class="sl-cp"></p></div></div>
          <div class="sl-nw cb-mo"><p class="sl-fh">L’échelle de Mohs</p><div class="cb-ms"></div></div>
        </aside>
      </div>
      <div class="sl-ai" hidden role="dialog" aria-label="Raccourcis du clavier"><div><p class="sl-fh">Raccourcis du clavier</p><dl>
        <dt><kbd>/</kbd></dt><dd>Chercher</dd><dt><kbd>↑</kbd> <kbd>↓</kbd></dt><dd>Parcourir les résultats</dd><dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>Notice précédente, suivante</dd>
        <dt><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd></dt><dd>Le brut, la taille, le poli</dd><dt><kbd>Espace</kbd></dt><dd>Du brut au poli</dd><dt><kbd>Échap</kbd></dt><dd>Fermer, effacer la recherche</dd></dl>
        <p class="sl-an">Faites tourner la pierre en la tirant avec la souris ou le doigt. Dans la recherche, plusieurs mots se cumulent.</p></div></div>`;
    const $ = q => root.querySelector(q), $$ = q => [...root.querySelectorAll(q)];
    const inp = $('.sl-q input'), rs = $('.sl-rs'), cc = $('.sl-c'), cv = $('.cb-cv'), rg = $('.cb-rg input'), st = $('.cb-st');
    let cur = null, vu = null, tab = 'notice', tri = 'dur', list = P.slice();
    const F = { cl: new Set(), sy: new Set(), gi: new Set() };


    /* ---------- la recherche, les facettes, les tris ---------- */
    const ok = (p, sauf) => { const q = plain(inp.value).split(/\s+/).filter(Boolean);
      return q.every(w => p.txt.includes(w)) && (sauf === 'cl' || !F.cl.size || F.cl.has(p.cl)) && (sauf === 'sy' || !F.sy.size || F.sy.has(p.sy)) && (sauf === 'gi' || !F.gi.size || p.gis.some(g => F.gi.has(g))); };
    const hl = (t) => { const q = plain(inp.value).split(/\s+/).filter(w => w.length > 1); if (!q.length) return esc(t); const pt = plain(t); let o = '', i = 0;
      while (i < t.length) { const w = q.find(w => pt.startsWith(w, i)); if (w) { o += '<mark>' + esc(t.substr(i, w.length)) + '</mark>'; i += w.length; } else o += esc(t[i++]); } return o; };
    function run() {
      list = P.filter(p => ok(p));
      list.sort(tri === 'az' ? (a, b) => a.n.localeCompare(b.n, 'fr') : tri === 'esp' ? (a, b) => a.esp.localeCompare(b.esp, 'fr') || b.hm - a.hm : (a, b) => a.i - b.i);
      $$('.sl-ch').forEach(g => { const k = g.dataset.k; g.querySelectorAll('button').forEach(b => { const v = b.dataset.v, n = P.filter(p => ok(p, k) && (k === 'gi' ? p.gis.includes(v) : p[k] === v)).length; b.querySelector('span').textContent = n; b.setAttribute('aria-pressed', F[k].has(v)); b.classList.toggle('z', !n); }); });
      const filtre = !!(inp.value.trim() || F.cl.size || F.sy.size || F.gi.size), bons = new Set(list.map(p => p.s));
      $('.et-nb').innerHTML = `${list.length} notice${list.length > 1 ? 's' : ''}${filtre ? ` sur ${P.length}<button class="et-ef" data-a="raz">Effacer</button>` : ''}`;
      $('.et-hd').classList.toggle('et-fi', filtre); $$('.cb-to a').forEach(a => a.classList.toggle('ok', bons.has(a.dataset.s))); $('.cb-to').classList.toggle('et-fi', filtre); $('.cb-to').classList.toggle('tx', !!inp.value.trim()); $$('.et-ix a').forEach(a => a.classList.toggle('ok', bons.has(a.dataset.s)));
      $$('.et-dm button').forEach(b => b.classList.toggle('on', b.dataset.f ? F.cl.has(b.dataset.f) : !F.cl.size));
      let h = '', g = null;
      list.forEach(p => {
        const k = tri === 'az' ? plain(p.n)[0].toUpperCase() : tri === 'esp' ? p.esp : (p.h0 == null ? 'Hors échelle' : 'Dureté ' + palier(p));
        if (k !== g) { g = k; h += `<li class="sl-lt${tri === 'az' ? '' : ' sl-lw'}" aria-hidden="true">${esc(k)}</li>`; }
        h += `<li role="option" data-s="${p.s}"${p === cur ? ' class="on"' : ''}><span class="sl-th">${p.d3 ? `<img src="v/${p.s}.webp" alt="" width="40" height="40">` : ''}</span><span class="sl-ri"><span class="sl-rt"><b>${hl(p.n)}</b><i>${esc(p.dur)}</i></span><span class="sl-rf">${hl(p.esp)}</span></span></li>`;
      });
      rs.innerHTML = h || '<li class="sl-lt sl-lw">Aucune pierre ne répond à cette recherche.</li>';
    }

    /* ---------- la notice ---------- */
    const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : '';
    const CIT = {
      iso: p => `«&nbsp;${esc(p.n)}&nbsp;». Dans : <i>${TI}</i> [en ligne]. Notice ${p.id}, mise à jour le ${MAJ}. Disponible à l’adresse : ${url(p)}`,
      chi: p => `<i>${TI}</i>, s.v. «&nbsp;${esc(p.n)}&nbsp;», notice ${p.id}, dernière modification le ${MAJ}, ${url(p)}.`,
      bib: p => `@incollection{aoa-pierre-${p.s},\n  title     = {${p.n}},\n  booktitle = {${TI}},\n  number    = {${p.id}},\n  year      = {2026},\n  url       = {${url(p)}},\n  urldate   = {${MAJISO}},\n  language  = {french}\n}`,
      ris: p => ['TY  - ENCYC', 'TI  - ' + p.n, 'T2  - ' + TI, 'M1  - ' + p.id, 'PY  - 2026', 'DA  - 2026/12/22', 'LA  - fr', 'KW  - ' + p.esp, 'UR  - ' + url(p), 'ER  - '].join('\n') + '\n'
    };
    const fiche = p => ({ identifiant: p.id, permalien: url(p), vedette: p.n, equivalent_anglais: p.en || null, classe: p.cl, espece: p.esp, composition: p.f || null, systeme_cristallin: p.sy || null,
      durete_mohs: p.h0 == null ? null : (p.h0 === p.h1 ? p.h0 : [p.h0, p.h1]), indice_de_refraction: p.ir || null, densite: p.d || null, taille_usuelle: p.taille || null, forme_brute: p.brut || null,
      definition: p.t, joyau: p.j || null, gisements: p.gis, lieux_de_l_atlas: p.atl, termes_de_l_encyclopedie: p.enc, meme_espece: p.meme.map(k => by[k].n), langue: 'fr', mise_a_jour: MAJISO });
    const regle = p => { if (p.h0 == null) return ''; const x = v => ((v - 1) / 9 * 100).toFixed(2) + '%';
      return `<div class="cb-rl" role="img" aria-label="Dureté ${esc(p.dur)} sur l’échelle de Mohs"><i></i>${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => `<s style="left:${x(v)}"><span>${v}</span></s>`).join('')}<b style="left:${x(p.h0)};width:calc(${x(p.h1)} - ${x(p.h0)})"></b></div>`; };
    function corps(p) {
      if (tab === 'donnees') { const f = fiche(p);
        return `<section class="sl-s sl-dn"><h4>Fiche</h4><dl>${row('Identifiant', f.identifiant)}${row('Permalien', `<a href="${f.permalien}">${f.permalien}</a>`)}${row('Vedette', esc(f.vedette))}${row('Équivalent anglais', esc(f.equivalent_anglais))}${row('Classe', esc(f.classe))}${row('Espèce', esc(f.espece))}${row('Composition', esc(f.composition))}${row('Système cristallin', esc(f.systeme_cristallin))}${row('Dureté de Mohs', esc(p.dur))}${row('Indice de réfraction', esc(f.indice_de_refraction))}${row('Densité', esc(f.densite))}${row('Taille usuelle', esc(f.taille_usuelle))}${row('Forme brute', esc(f.forme_brute))}${row('Gisements', esc(f.gisements.join(' ; ')))}${row('Lieux de l’atlas', esc(f.lieux_de_l_atlas.join(' ; ')))}${row('Langue', 'français')}${row('Mise à jour', f.mise_a_jour)}</dl></section>
          <section class="sl-s"><h4>Export</h4><div><pre class="sl-js">${esc(JSON.stringify(f, null, 2))}</pre><div class="sl-bt"><button data-a="json">Télécharger la fiche (.json)</button><button data-a="cjson">Copier</button></div></div></section>`; }
      if (tab === 'citer') return `
          <section class="sl-s sl-ci"><h4>ISO 690</h4><div><p class="sl-cf">${CIT.iso(p)}</p><div class="sl-bt"><button data-a="cp">Copier</button></div></div></section>
          <section class="sl-s sl-ci"><h4>Chicago</h4><div><p class="sl-cf">${CIT.chi(p)}</p><div class="sl-bt"><button data-a="cp">Copier</button></div></div></section>
          <section class="sl-s sl-ci"><h4>BibTeX</h4><div><pre class="sl-cf sl-js">${esc(CIT.bib(p))}</pre><div class="sl-bt"><button data-a="cp">Copier</button></div></div></section>
          <section class="sl-s sl-ci"><h4>Zotero, EndNote</h4><div><p class="sl-tx sl-t0">Le fichier RIS s’ouvre dans tous les logiciels de bibliographie.</p><div class="sl-bt"><button data-a="ris">Télécharger (.ris)</button><button data-a="lien">Copier le permalien</button><button data-a="print">Imprimer la notice</button></div></div></section>`;
      return `
        <section class="sl-s"><h4>Définition</h4><div><p class="sl-df">${esc(p.t[0])}</p>${p.t.slice(1).map(t => `<p class="sl-tx">${esc(t)}</p>`).join('')}</div></section>
        ${window.TAOAFormation && TAOAFormation.a(p.s) ? `<section class="sl-s cb-fo"><h4>Formation</h4><div class="fo" data-s="${p.s}" data-n="${p.d3 ? p.n : ''}" data-c="${p.d3 ? 'rgb(' + MOTEUR.couleur(p.n).map(v => Math.round(255 * Math.pow(Math.min(1, v), 1 / 2.2))).join(',') + ')' : '#888'}"></div></section>` : ''}
        ${p.h0 != null || p.f ? `<section class="sl-s sl-ic cb-fm"><h4>Fiche minéralogique</h4><dl>
          ${row('Espèce', esc(p.esp))}${row('Classe', esc(p.cl))}${row('Composition', esc(p.f))}${row('Système cristallin', esc(cap(p.sy)))}
          ${row('Dureté de Mohs', p.h0 == null ? '' : `<span class="cb-dv">${esc(p.dur)}</span>${regle(p)}`)}${row('Indice de réfraction', esc(p.ir))}${row('Densité', esc(p.d))}
          ${row('Taille usuelle', esc(cap(p.taille)))}${row('Forme brute', esc(cap(p.brut)))}</dl></section>` : ''}
        ${p.j ? `<section class="sl-s"><h4>Joyau</h4><p class="sl-et">${esc(p.j)}</p></section>` : ''}
        ${p.gis.length || p.atl.length || p.enc.length || p.meme.length ? `<section class="sl-s sl-rv"><h4>Renvois</h4><table>
          ${p.gis.length ? `<tr><th>Gisements</th><td>${p.gis.map(esc).join(' · ')}</td></tr>` : ''}
          ${p.atl.length ? `<tr><th>Atlas</th><td>${p.atl.map(a => `<a href="../../#atlas" class="sl-at">${esc(a)}</a>`).join(' · ')}</td></tr>` : ''}
          ${p.enc.length ? `<tr><th>Encyclopédie</th><td>${p.enc.map(k => `<a href="../#mot-${mots[k]}">${esc(k)}</a>`).join(' · ')}</td></tr>` : ''}
          ${p.meme.length ? `<tr><th>Même espèce</th><td>${p.meme.map(k => lp(by[k])).join(' · ')}</td></tr>` : ''}</table></section>` : ''}`;
    }
    /* les pierres gardées par le lecteur, dans son navigateur : elles paraissent au carnet de son espace (votre-compte/) */
    const gardees = () => { try { return (localStorage.getItem('taoa-pierres') || '').split(',').filter(Boolean); } catch (x) { return []; } };
    function notice(p) {
      const k = list.indexOf(p), L = k < 0 ? P : list, j = k < 0 ? p.i : k, a = L[(j + L.length - 1) % L.length], b = L[(j + 1) % L.length];
      return `
        <nav class="sl-br"><span>Lexique des pierres</span><span>${esc(p.cl)}</span><span>${esc(p.n)}</span></nav>
        <div class="sl-id"><span>Notice ${p.id}</span><span>Mise à jour le ${MAJ}</span><div class="sl-ac"><button data-a="garde" aria-pressed="${gardees().includes(p.s)}" title="Garder dans le carnet"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 1.5h9v13l-4.5-3.2-4.5 3.2z"/></svg>${gardees().includes(p.s) ? 'Dans le carnet' : 'Garder'}</button><button data-a="lien" title="Copier le permalien">Permalien</button><button data-a="print" title="Imprimer la notice">Imprimer</button></div></div>
        <h3 class="sl-v">${esc(p.n)}</h3>
        <p class="sl-gr"><i>${esc(p.esp)}</i>${p.en ? `<span><abbr title="anglais">angl.</abbr> <b lang="en">${esc(p.en)}</b></span>` : ''}<span class="sl-dm">${esc(p.cl)}</span></p>
        <div class="sl-tabs" role="tablist">${[['notice', 'Notice'], ['donnees', 'Données'], ['citer', 'Citer']].map(([k, t]) => `<button role="tab" data-t="${k}" aria-selected="${tab === k}">${t}</button>`).join('')}</div>
        <figure class="sl-mf cb-mf"></figure>
        <div class="sl-bd">${corps(p)}</div>
        <nav class="sl-pn"><a href="#pierre-${a.s}" data-s="${a.s}"><small>Notice précédente</small>← ${esc(a.n)}</a><a href="#pierre-${b.s}" data-s="${b.s}"><small>Notice suivante</small>${esc(b.n)} →</a></nav>`;
    }

    /* ---------- l’échelle de Mohs : chaque pierre à sa place ---------- */
    function mohs() {
      const W = 420, x = v => 14 + (v - 1) / 9 * (W - 28), rangs = [[], [], [], []];
      const Q = P.filter(p => p.h0 != null).sort((a, b) => a.hm - b.hm);
      let h = `<svg viewBox="0 0 ${W} 118" role="img" aria-label="Les pierres sur l’échelle de Mohs"><path d="M${x(1)} 78H${x(10)}" class="ax"/>`;
      for (let v = 1; v <= 10; v++) h += `<path d="M${x(v)} 74v8" class="ax"/><text x="${x(v)}" y="95" class="nu">${v}</text>`;
      [['ongle', 2.5], ['verre', 5.5], ['acier', 6.5]].forEach(([t, v]) => { h += `<path d="M${x(v)} 99v6" class="rf"/><text x="${x(v)}" y="114" class="rt">${t}</text>`; });
      Q.forEach(p => { let r = 0; while (rangs[r] && rangs[r].length && x(p.hm) - rangs[r][rangs[r].length - 1] < 9) r++; if (!rangs[r]) rangs[r] = []; rangs[r].push(x(p.hm)); p._r = r; });
      const pas = Math.min(10, 46 / Math.max(1, rangs.filter(r => r.length).length - 1));   /* les pierres de même dureté s’empilent sans sortir du cadre */
      Q.forEach(p => { const r = p._r; h += `<g class="pt" data-s="${p.s}"><title>${esc(p.n)}, dureté ${esc(p.dur)}</title><path d="M${x(p.h0)} 78H${x(p.h1)}" class="et"/><circle cx="${x(p.hm)}" cy="${66 - r * pas}" r="3.4"/></g>`; });
      h += `<text class="nm" y="14"></text></svg>`; $('.cb-ms').innerHTML = h;
    }
    function mohsSel(p) { $$('.cb-ms .pt').forEach(g => g.classList.toggle('on', g.dataset.s === p.s)); const t = $('.cb-ms .nm'); if (!t) return;
      if (p.h0 == null) { t.textContent = ''; return; } const W = 420, x = 14 + (p.hm - 1) / 9 * (W - 28); t.textContent = p.n + ' · ' + p.dur; t.setAttribute('x', Math.max(60, Math.min(W - 60, x))); }

    /* ---------- la visionneuse : la pierre, du brut au poli ---------- */
    const V = { t: 1, but: 1, jeu: 0, ang: .6, vit: .35, inc: .72, tire: false, vu: 0, sale: true, der: 0 };
    const horloge = () => window.LP_CLOCK != null ? window.LP_CLOCK : performance.now() / 1000;
    function taille() { const r = st.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), w = Math.max(120, Math.min(900, Math.round(Math.min(r.width, r.height) * d))); if (cv.width !== w) { cv.width = cv.height = w; V.sale = true; } }
    function etape() { const e = V.t < .04 ? 0 : V.t < .8 ? .6 : 1; $$('.cb-vt [data-e]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.e === e)); rg.value = Math.round(V.t * 1000); rg.style.setProperty('--v', (V.t * 100).toFixed(1) + '%'); }
    function image() {
      requestAnimationFrame(image); const q = vu || cur; if (!q || !q.d3 || document.hidden) return;
      const T = horloge(), dt = Math.min(.1, Math.max(0, T - V.der)); V.der = T;
      if (V.jeu) { V.t = Math.min(1, V.t + dt / 9); if (V.t >= 1) { V.jeu = 0; root.classList.remove('cb-j'); } etape(); V.sale = true; }
      else if (Math.abs(V.but - V.t) > .001) { V.t += (V.but - V.t) * Math.min(1, dt * 3.2); if (Math.abs(V.but - V.t) < .004) V.t = V.but; etape(); V.sale = true; }
      if (!V.tire && V.vit) { V.ang += V.vit * dt; V.sale = true; }
      if (!V.sale) return; V.sale = false;
      MOTEUR.dessiner(cv, q.n, vu ? 1 : V.t, V.ang, 2, V.inc);
    }
    function aller(t) { V.jeu = 0; root.classList.remove('cb-j'); V.but = t; }
    function jouer() { if (V.jeu) { V.jeu = 0; root.classList.remove('cb-j'); V.but = V.t; return; } V.t = V.but = 0; V.jeu = 1; root.classList.add('cb-j'); etape(); }
    if (MOTEUR) {
      st.addEventListener('pointerdown', e => { V.tire = true; V.x = e.clientX; V.y = e.clientY; st.setPointerCapture(e.pointerId); st.classList.add('tire'); });
      st.addEventListener('pointermove', e => { if (!V.tire) return; V.ang += (e.clientX - V.x) * .011; V.inc = Math.max(.05, Math.min(1.45, V.inc - (e.clientY - V.y) * .008)); V.x = e.clientX; V.y = e.clientY; V.sale = true; });
      const fin = () => { V.tire = false; st.classList.remove('tire'); }; st.addEventListener('pointerup', fin); st.addEventListener('pointercancel', fin);
      rg.addEventListener('input', () => { V.jeu = 0; root.classList.remove('cb-j'); V.t = V.but = rg.value / 1000; etape(); V.sale = true; });
      new ResizeObserver(taille).observe(st); requestAnimationFrame(image);
    } else root.classList.add('cb-sans');
    /* sous 1100 px la colonne de droite disparaît : la pierre passe dans la notice */
    const etroit = window.matchMedia('(max-width:1100px)');
    function loger() { const mf = cc.querySelector('.cb-mf'), ob = $('.sl-vw .sl-ob') || null, bloc = root.querySelector('.cb-bl');
      if (etroit.matches && mf && !mf.firstChild) { const d = bloc || Object.assign(document.createElement('div'), { className: 'cb-bl' }); if (!bloc) { d.append($('.cb-pl'), $('.cb-vt'), st, $('.cb-rg'), $('.sl-cp')); } mf.append(d); }
      else if (!etroit.matches && bloc) { $('.sl-r').prepend($('.cb-vt')); $('.cb-vw').prepend($('.cb-pl')); ob.append(st, $('.cb-rg'), $('.sl-cp')); bloc.remove(); }
      taille(); V.sale = true; }
    etroit.addEventListener('change', loger);

    /* ---------- la pierre montrée : celle de la notice, ou celle que l’on survole dans l’index ---------- */
    function montrer(p) {
      root.classList.toggle('cb-n3', !p.d3);
      $('.sl-cp').innerHTML = p.d3 ? `<i>${esc(p.n)}</i>, ${esc(p.taille)}<small>Brut : ${esc(p.brut)}<br>À faire tourner à la main</small>` : `<i>${esc(p.n)}</i><small>Un nom ancien, sans pierre qui lui réponde seule</small>`;
      root.style.setProperty('--cb-c', p.d3 ? 'rgb(' + MOTEUR.couleur(p.n).map(v => Math.round(255 * Math.pow(Math.min(1, v), 1 / 2.2))).join(',') + ')' : 'transparent');
      $('.cb-pl').innerHTML = `<span>${p.id}</span><span>${esc(p.esp)}</span>`;
      mohsSel(p); V.sale = true;
      $('.et-ap').innerHTML = `<b>${esc(p.n)}</b>, <i>${esc(p.esp.toLowerCase())}</i>. ${esc(p.t.join(' '))}`;
    }
    function registre(p) {
      const a = P[(p.i + P.length - 1) % P.length], b = P[(p.i + 1) % P.length];
      $('.et-g3').innerHTML = `<p class="et-pg">Notice ${p.i + 1} sur ${P.length}<span>${lp(a)}${lp(b)}</span></p>`;
      $('.cb-pb').innerHTML = `<button data-a="liste"><b>Index</b><b>Fermer</b></button><p>Notice ${p.i + 1} sur ${P.length}</p><a href="#pierre-${a.s}" data-s="${a.s}" aria-label="Notice précédente, ${esc(a.n)}">←</a><a href="#pierre-${b.s}" data-s="${b.s}" aria-label="Notice suivante, ${esc(b.n)}">→</a>`;
      $$('.cb-to a').forEach(x => x.classList.toggle('on', x.dataset.s === p.s));
      $$('.et-ix a').forEach(x => { if (x.dataset.s === p.s) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
    }
    if (window.matchMedia('(hover:hover)').matches) { const ix = $('.et-ix'); let t;   /* au doigt, pas de survol : la définition bougerait sous le doigt */
      ix.addEventListener('mouseover', e => { const a = e.target.closest('a'); if (!a || !cur) return; clearTimeout(t); const p = by[a.dataset.s]; if (p !== (vu || cur)) t = setTimeout(() => { vu = p === cur ? null : p; montrer(p); }, 90); });
      ix.addEventListener('mouseleave', () => { clearTimeout(t); if (vu) { vu = null; montrer(cur); } }); }

    /* la page descend : le titre courant prend place dans le registre */
    { let prevu = false; const suit = () => { prevu = false; document.documentElement.classList.toggle('et-bas', $('.et-hd').getBoundingClientRect().bottom <= 1); };
      addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(suit); } }, { passive: true }); suit();
      $('.et-rt').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }); }

    /* ---------- ouvrir une notice ---------- */
    function open(p, quiet) {
      const bloc = root.querySelector('.cb-bl'); if (bloc) root.appendChild(bloc);   /* garde la pierre pendant que la notice est réécrite */
      cur = p; cc.innerHTML = notice(p); cc.scrollTop = 0; cc.classList.remove('in'); void cc.offsetWidth; cc.classList.add('in');
      if (bloc) cc.querySelector('.cb-mf').append(bloc); else loger();
      $$('.sl-rs li[data-s]').forEach(li => li.classList.toggle('on', li.dataset.s === p.s));
      const li = rs.querySelector('li.on'); if (li && li.scrollIntoView) { const a = li.getBoundingClientRect(), b = rs.getBoundingClientRect(); if (a.top < b.top || a.bottom > b.bottom) rs.scrollTop += a.top - b.top - b.height / 3; }
      vu = null; montrer(p); registre(p);
      V.t = V.but = 1; V.jeu = 0; root.classList.remove('cb-j'); V.inc = .72; etape(); V.sale = true; if (!p.d3) cv.getContext('2d').clearRect(0, 0, cv.width, cv.height);
      document.title = p.n + ' · Lexique des pierres · The Art of Adornment';
      if (!quiet) history.replaceState(null, '', '#pierre-' + p.s);
      root.dispatchEvent(new Event('cb:notice'));   /* telephone.js */
    }
    /* ---------- le téléphone : la notice d’abord ; le registre ouvre l’index, tout entier sur un écran ---------- */
    const petit = window.matchMedia('(max-width:760px)');
    const feuille = oui => { document.documentElement.classList.toggle('cb-lo', oui); if (!oui && petit.matches && $('.cb-to').classList.contains('et-fi')) { inp.value = ''; Object.values(F).forEach(s => s.clear()); run(); } };
    function choisir(p) { open(p); if (petit.matches) { feuille(false); const h = $('.et-hd'); scrollTo(0, h.offsetTop + h.offsetHeight); } }
    petit.addEventListener('change', () => feuille(false));
    const voisin = d => { const L = list.length ? list : P, k = L.indexOf(cur); open(L[((k < 0 ? 0 : k + d) + L.length) % L.length]); };

    /* ---------- les gestes ---------- */
    const dl = (name, type, txt) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
    const copy = (t, b) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { const o = b.textContent; b.dataset.ok = '1'; b.textContent = 'Copié'; setTimeout(() => { b.textContent = o; delete b.dataset.ok; }, 1400); }, () => {});
    inp.addEventListener('input', run);
    root.addEventListener('click', e => {
      const t = e.target, li = t.closest('.sl-rs li[data-s]'), ln = t.closest('a[data-s]'), pt = t.closest('.cb-ms .pt'), b = t.closest('button');
      if (li) return choisir(by[li.dataset.s]);
      if (ln && by[ln.dataset.s]) { e.preventDefault(); return choisir(by[ln.dataset.s]); }
      if (pt) return open(by[pt.dataset.s]);
      if (t.closest('.sl-ai') && !t.closest('.sl-ai>div')) { $('.sl-ai').hidden = true; return; }
      if (!b) return;
      if (b.dataset.t) { tab = b.dataset.t; cc.querySelectorAll('.sl-tabs button').forEach(x => x.setAttribute('aria-selected', x.dataset.t === tab)); cc.querySelector('.sl-bd').innerHTML = corps(cur); return; }
      if (b.dataset.e != null) return aller(+b.dataset.e);
      if (b.closest('.et-dm')) { const v = b.dataset.f, deja = F.cl.has(v); F.cl.clear(); if (v && !deja) F.cl.add(v); run(); return; }
      if (b.closest('.sl-ch')) { const k = b.closest('.sl-ch').dataset.k, v = b.dataset.v; F[k].has(v) ? F[k].delete(v) : F[k].add(v); run(); return; }
      if (b.closest('.sl-tr')) { tri = b.dataset.v; $$('.sl-tr button').forEach(x => x.classList.toggle('on', x === b)); run(); return; }
      const a = b.dataset.a;
      if (a === 'jouer') jouer();
      else if (a === 'liste') feuille(!document.documentElement.classList.contains('cb-lo'));
      else if (a === 'citer') { tab = 'citer'; open(cur, 1); $('.et-rg').scrollIntoView({ behavior: 'smooth' }); }
      else if (a === 'raz') { inp.value = ''; Object.values(F).forEach(s => s.clear()); run(); if (!petit.matches) inp.focus(); }
      else if (a === 'aide') $('.sl-ai').hidden = false;
      else if (a === 'garde') { const g = gardees(), on = !g.includes(cur.s); try { localStorage.setItem('taoa-pierres', (on ? [...g, cur.s] : g.filter(k => k !== cur.s)).join(',')); } catch (x) { return; } b.setAttribute('aria-pressed', on); b.lastChild.textContent = on ? 'Dans le carnet' : 'Garder'; }
      else if (a === 'lien') copy(url(cur), b);
      else if (a === 'print') window.print();
      else if (a === 'json') dl('pierre-' + cur.s + '.json', 'application/json', JSON.stringify(fiche(cur), null, 2));
      else if (a === 'cjson') copy(JSON.stringify(fiche(cur), null, 2), b);
      else if (a === 'ris') dl('pierre-' + cur.s + '.ris', 'application/x-research-info-systems', CIT.ris(cur));
      else if (a === 'cp') copy(b.closest('section').querySelector('.sl-cf').textContent, b);
    });
    document.addEventListener('keydown', e => {
      const dans = e.target === inp;
      if (e.key === 'Escape') { if (!$('.sl-ai').hidden) $('.sl-ai').hidden = true; else if (dans) { inp.value = ''; run(); inp.blur(); } return; }
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target.matches && e.target.matches('input[type=range]'))) return;
      if (dans) { if (e.key === 'ArrowDown' || e.key === 'Enter') { e.preventDefault(); if (list[0]) open(list.includes(cur) && e.key !== 'Enter' ? list[(list.indexOf(cur) + 1) % list.length] : list[0]); if (e.key === 'Enter') inp.blur(); } return; }
      if (e.key === '/') { e.preventDefault(); inp.focus(); inp.select(); }
      else if (e.key === '?') $('.sl-ai').hidden = false;
      else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); voisin(1); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); voisin(-1); }
      else if (e.key === '1') aller(0); else if (e.key === '2') aller(.6); else if (e.key === '3') aller(1);
      else if (e.key === ' ') { e.preventDefault(); jouer(); }
    });
    window.addEventListener('hashchange', () => { const k = location.hash.replace('#pierre-', ''); if (by[k] && by[k] !== cur) open(by[k], 1); });

    mohs(); run();
    const h0 = location.hash.replace('#pierre-', '');
    open(by[h0] || P[1] || P[0], !by[h0]);
    window.CB = { P, cur: () => cur, ouvrir: s => open(by[s], 1), open: s => open(by[s]), t: v => { V.jeu = 0; V.t = V.but = v; etape(); V.sale = true; }, ang: a => { V.ang = a; V.vit = 0; V.sale = true; }, tab: t => { tab = t; open(cur, 1); }, q: v => { inp.value = v; run(); }, jouer };
    root.dispatchEvent(new Event('cb:pret'));
  });
})();
