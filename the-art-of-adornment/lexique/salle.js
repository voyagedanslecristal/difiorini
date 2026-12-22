/* The Art of Adornment · Encyclopédie, « la salle de lecture » (21 décembre 2026, deuxième état, en ligne).
   Un outil de recherche de référence :
   - l’en-tête (choisi par Laura-Rachel le 22 décembre 2026) est l’index : tous les mots restent sous les yeux, la recherche, les domaines
     et les facettes y laissent en noir ceux qui répondent, et le survol d’un mot montre son objet et sa définition ; dessin dans entete.css ;
   - recherche plein texte (plusieurs termes, "expression exacte", champ au choix), extraits surlignés ;
   - facettes à compteurs vivants : domaine, époque de l’objet, pierres citées, lieux de l’atlas ; tris ; carnet personnel ;
   - notice normalisée en trois onglets : Notice (vedette, étymologie, définition aux renvois actifs, renvois, cartel en français),
     Données (la fiche champ par champ, export JSON), Citer (ISO 690, Chicago, BibTeX, RIS) ;
   - visionneuse à loupe, table d’examen plein écran (zoom, déplacement, échelle en centimètres, comparaison de deux objets) ;
   - réseau des renvois ; ambiances de lecture (?fd=1 à 5 : lin, vergé, écrin, nuit, indigo).
   Données : lexique.json (textes), mots/mots.json (objets du Met), mots/cartels.json (cartels en français, années, échelle),
   mots/termes.json (catégorie grammaticale, terme anglais). */
(function () {
  'use strict';
  const QS = new URLSearchParams(location.search);
  /* en ligne depuis le 21 décembre 2026 : la salle de lecture est l’encyclopédie ; ?en=a à d rouvrent les essais d’encyclo.js, ?en=0 l’ancienne page */
  if (!['', 'e'].includes((QS.get('en') || '').toLowerCase())) return;
  const H = document.documentElement; H.classList.add('en', 'en-e', 'et', 'et-m');
  if (QS.get('ix') === '2') H.classList.add('ix2');   /* essai, à retirer après le choix */
  const LS = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const slug = s => plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const norm = s => ' ' + plain(s).replace(/[^a-z0-9]+/g, ' ').trim();
  const FAM = ['Les notions', 'Les formes', 'Les matières', 'Les techniques', 'La taille', 'Styles et époques'];
  const EPO = [['Antiquité', -9999, 476], ['Moyen Âge', 476, 1492], ['Temps modernes', 1492, 1789], ['XIXᵉ siècle', 1789, 1900], ['XXᵉ siècle', 1900, 9999]];
  const FONDS = [['1', 'Lin'], ['2', 'Vergé'], ['3', 'Écrin'], ['4', 'Nuit'], ['5', 'Indigo']];
  const MAJ = '21 décembre 2026', MAJISO = '2026-12-21', BASE = 'https://adornment.art/lexique/';

  /* ---------- l’ambiance de lecture ---------- */
  function fond(v) { FONDS.forEach(([k]) => H.classList.toggle('sl-f' + k, k === v)); document.querySelectorAll('.sl-am button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); }
  /* Laura-Rachel garde le lin (21 décembre 2026) : les autres fonds ne s’ouvrent plus que par ?fd= */
  const fd0 = QS.get('fd') || '1'; H.classList.add('sl-f' + (FONDS.some(f => f[0] === fd0) ? fd0 : '1'));

  Promise.all(['lexique.json', 'mots/mots.json', 'mots/termes.json', 'mots/cartels.json'].map(u => fetch(u).then(r => r.json()))).then(([D, IM, TE, CA]) => {
    const mots = D.mots.slice().sort((a, b) => a.n.localeCompare(b.n, 'fr'));
    const by = {};
    mots.forEach((m, i) => {
      m.s = slug(m.n); m.i = i; m.te = TE[m.s] || {}; m.id = m.te.id || 'ENC-' + String(i + 1).padStart(3, '0');
      m.im = IM[m.s] ? Object.assign({}, IM[m.s], CA[m.s] || {}) : null; by[m.s] = m;
      const y = m.im && m.im.y; m.yr = y ? (y[0] + y[1]) / 2 : null; m.ep = m.yr == null ? null : EPO.find(e => m.yr >= e[1] && m.yr < e[2])[0];
    });
    const PL = window.TAOAPlanche;
    /* les renvois, rangés comme dans un thésaurus */
    const part = (m, lab) => { const r = (m.v || '').match(new RegExp(lab + '\\s*:\\s*([^.]*)')); return r ? r[1].split(/,\s*/).map(x => x.trim()).filter(Boolean) : []; };
    mots.forEach(m => {
      m.ta = [...new Set([...part(m, 'Voir aussi'), ...part(m, 'Dans l’encyclopédie')].map(slug).filter(k => by[k] && k !== m.s))];
      m.pi = part(m, 'Pierres'); m.li = part(m, 'Sur l’atlas');
      const im = m.im || {};
      m.Q = { ved: norm([m.n, m.te.en].join(' ')), def: norm([m.e, ...m.t].join(' ')), obj: norm([im.t, im.c, im.d, im.m, im.cr, im.dp, im.a].join(' ')) };
      m.Q.tout = [m.Q.ved, m.Q.def, m.Q.obj, norm(m.f + ' ' + m.v)].join(' ');
    });
    mots.forEach(m => m.ta.forEach(k => { const o = by[k]; if (!o.ta.includes(m.s)) o.ta.push(m.s); }));
    const pid = new Set(D.pierres.map(p => slug(p.n)));
    const top = arr => { const c = {}; arr.forEach(x => c[x] = (c[x] || 0) + 1); return Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr')).slice(0, 14).map(x => x[0]); };
    const GR = [['f', 'Domaine', FAM, m => [m.f], null], ['ep', 'Époque de l’objet', EPO.map(e => e[0]), m => m.ep ? [m.ep] : []], ['pi', 'Pierres citées', top(mots.flatMap(m => m.pi)), m => m.pi], ['li', 'Lieux de l’atlas', top(mots.flatMap(m => m.li)), m => m.li]];
    const vis = (m, cls) => m.im ? `<img class="${cls || ''}" src="mots/${m.s}.webp" width="${m.im.w}" height="${m.im.h}" alt="${esc(m.im.t)}" decoding="async" draggable="false">`
      : PL && PL.has(m.s) ? `<span class="sl-gv ${cls || ''}">${PL.planche(m.s)}</span>` : `<span class="sl-md ${cls || ''}"><span>${esc(m.n[0])}</span></span>`;
    const ill = mots.filter(m => m.im);
    const pt = m => m.im ? `<img src="mots/v/${m.s}.webp" alt="" loading="lazy" decoding="async">` : vis(m);
    let carnet = (LS.get('taoa-carnet') || '').split(',').filter(k => by[k]);

    /* ---------- la charpente ---------- */
    const lettre = m => plain(m.n)[0].toUpperCase(), court = f => cap(f.replace(/^(Les|La) /, '')), lien = m => `<a href="#mot-${m.s}" data-s="${m.s}">${esc(m.n)}</a>`;
    const sec = document.getElementById('encyclopedie');
    const root = el('div', 'sl');
    root.innerHTML = `
      <header class="et-hd" style="${[7, 6, 5, 4, 3, 2].map(c => { const r = Math.ceil(mots.length / c); return `--r${c}:${r};--l${c}:${Math.floor((r * 26 - 79) / 23.8)}`; }).join(';')}">
        <div class="et-b1"><h1 class="et-t">Encyclopédie <br>de la parure</h1><p class="et-ap"></p></div>
        <div class="et-b2">
          <nav class="et-dm" aria-label="Domaines"><button data-f="">Tous les domaines <span>${mots.length}</span></button>${FAM.map(f => `<button data-f="${esc(f)}">${esc(court(f))} <span>${mots.filter(m => m.f === f).length}</span></button>`).join('')}</nav>
          <ol class="et-ix" aria-label="Index des mots">${mots.map((m, i) => { const l = lettre(m); return `<li${i && l === lettre(mots[i - 1]) ? '' : ` data-l="${l}"`}>${lien(m)}</li>`; }).join('')}</ol>
          <p class="et-xp"></p>
        </div>
      </header>
      <div class="et-rg">
        <div class="et-g1"><span class="et-lb">Rechercher</span><a class="et-rt" href="#encyclopedie" tabindex="-1">Encyclopédie de la parure</a></div>
        <div class="et-g2"><label class="sl-q"><input type="search" placeholder="${innerWidth > 760 ? 'Un mot, une pierre, une matière, un lieu' : 'Un mot, une pierre, un lieu'}" aria-label="Chercher dans l’encyclopédie" autocomplete="off"></label><p class="et-nb" aria-live="polite"></p></div>
        <div class="et-g3"><p class="et-pg"></p></div>
      </div>
      <nav class="et-pb" aria-label="Parcourir"><button aria-expanded="false">Index</button><p></p><a>←</a><a>→</a></nav>
      <div class="sl-app">
        <aside class="sl-l">
          <p class="sl-fh et-ch">Chercher dans</p>
          <div class="sl-sc" role="radiogroup" aria-label="Champ de la recherche">${[['tout', 'Partout'], ['ved', 'Vedettes'], ['def', 'Définitions'], ['obj', 'Objets']].map(([k, n], i) => `<button role="radio" data-v="${k}" aria-checked="${!i}">${n}</button>`).join('')}</div>
          <div class="sl-fc"></div>
          <div class="sl-nb"><p></p><div class="sl-tr">Tri <button data-v="az" class="on">A–Z</button><button data-v="dom">Domaine</button><button data-v="chr">Chronologie</button></div></div>
          <ol class="sl-rs" role="listbox" aria-label="Résultats"></ol>
        </aside>
        <article class="sl-c" aria-live="polite"></article>
        <aside class="sl-r">
          <div class="sl-vt"><button data-a="loupe" aria-pressed="true">Loupe</button><button data-a="exam">Table d’examen <kbd>E</kbd></button><button data-a="comp">Comparer</button></div>
          <div class="sl-vw"><div class="sl-ob"></div><div class="sl-lp" aria-hidden="true"></div></div>
          <div class="sl-nw"><p class="sl-fh">Le réseau des renvois</p><svg class="sl-g" viewBox="0 0 400 250"></svg></div>
        </aside>
      </div>
      <div class="sl-ex" hidden role="dialog" aria-label="Table d’examen"></div>
      <div class="sl-ai" hidden role="dialog" aria-label="Raccourcis du clavier"><div><p class="sl-fh">Raccourcis du clavier</p><dl>
        <dt><kbd>/</kbd></dt><dd>Chercher</dd><dt><kbd>↑</kbd> <kbd>↓</kbd></dt><dd>Parcourir les résultats</dd><dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>Notice précédente, suivante</dd>
        <dt><kbd>E</kbd></dt><dd>Ouvrir la table d’examen</dd><dt><kbd>C</kbd></dt><dd>Citer la notice</dd><dt><kbd>D</kbd></dt><dd>Voir les données</dd><dt><kbd>S</kbd></dt><dd>Garder dans le carnet</dd>
        <dt><kbd>+</kbd> <kbd>−</kbd> <kbd>0</kbd></dt><dd>Zoom de la table d’examen</dd><dt><kbd>Échap</kbd></dt><dd>Fermer</dd></dl>
        <p class="sl-an">Dans la recherche, plusieurs mots se cumulent ; les guillemets cherchent une «&nbsp;expression exacte&nbsp;».</p></div></div>`;
    sec.appendChild(root);
    const $ = s => root.querySelector(s);
    const inp = $('.sl-q input'), rs = $('.sl-rs'), cc = $('.sl-c'), ob = $('.sl-ob'), lp = $('.sl-lp'), vw = $('.sl-vw'), g = $('.sl-g'), fc = $('.sl-fc'), hd = $('.et-hd'), rg = $('.et-rg'), ix = $('.et-ix'), bar = document.querySelector('.et-bar'), pb = $('.et-pb'), petit = matchMedia('(max-width:760px)'), ex = $('.sl-ex'), ai = $('.sl-ai');
    fond(fd0);

    /* ---------- la recherche ---------- */
    const F = { f: new Set(), ep: new Set(), pi: new Set(), li: new Set() };
    let cur = null, hits = [], sel = 0, scope = 'tout', tri = 'az', seul = false, tab = 'notice', terms = [];
    const parse = q => { const t = []; q.replace(/"([^"]+)"|«\s*([^»]+?)\s*»|(\S+)/g, (a, b, c, d) => { const x = norm(b || c || d); if (x.length > 1) t.push(x); }); return t; };
    const mark = (txt, ts) => { if (!ts.length) return esc(txt); const p = plain(txt); const cuts = []; ts.forEach(Q => { const q = Q.slice(1); let i = 0, j; while ((j = p.indexOf(q, i)) >= 0) { if (!j || !/[a-z0-9]/.test(p[j - 1])) cuts.push([j, j + q.length]); i = j + q.length; } }); if (!cuts.length || p.length !== txt.length) return esc(txt); cuts.sort((a, b) => a[0] - b[0]); let out = '', i = 0; cuts.forEach(([a, b]) => { if (a < i) return; out += esc(txt.slice(i, a)) + '<mark>' + esc(txt.slice(a, b)) + '</mark>'; i = b; }); return out + esc(txt.slice(i)); };
    const snip = (m, ts) => {
      const T = m.t.join(' '), p = plain(T), hit = ts.map(t => p.search(new RegExp('(^|[^a-z0-9])' + t.slice(1).replace(/ /g, '[^a-z0-9]+')))).filter(j => j >= 0)[0], q = ' ';
      if (hit != null && p.length === T.length) { const j = hit, a = Math.max(0, T.lastIndexOf(' ', Math.max(0, j - 46)) + 1); return (a ? '… ' : '') + mark(T.slice(a, j + q.length + 64), ts) + ' …'; }
      if (m.im && ts.some(t => m.Q.obj.includes(t))) return '<em>Objet</em> ' + mark([m.im.t, m.im.c, m.im.d, m.im.m].filter(Boolean).join(', '), ts);
      if (m.te.en && ts.some(t => norm(m.te.en).includes(t))) return '<em>angl.</em> ' + mark(m.te.en, ts);
      return esc(T.slice(0, 110)) + ' …';
    };
    const pass = (m, skip) => terms.every(t => m.Q[scope].includes(t)) && (!seul || carnet.includes(m.s)) && GR.every(([k, , , get]) => k === skip || !F[k].size || (k === 'f' || k === 'ep' ? get(m).some(v => F[k].has(v)) : [...F[k]].every(v => get(m).includes(v))));
    function facets() {
      const open = {}; fc.querySelectorAll('details').forEach(d => open[d.dataset.k] = d.open);
      fc.innerHTML = GR.slice(1).map(([k, lab, vals, get], gi) => {   /* le domaine se choisit dans l’en-tête */
        const pool = mots.filter(m => pass(m, k));
        const chips = vals.map(v => { const n = pool.filter(m => get(m).includes(v)).length, on = F[k].has(v); return `<button data-v="${esc(v)}" class="${on ? 'on' : ''}"${!n && !on ? ' disabled' : ''}>${esc(v)}<span>${n}</span></button>`; }).join('');
        return `<details data-k="${k}"${(k in open ? open[k] : !gi) || F[k].size ? ' open' : ''}><summary class="sl-fh">${lab}${F[k].size ? `<b>${F[k].size}</b>` : ''}</summary><div class="sl-ch" data-k="${k}">${chips}</div></details>`;
      }).join('');
    }
    const cmp = { az: (a, b) => a.i - b.i, dom: (a, b) => FAM.indexOf(a.f) - FAM.indexOf(b.f) || a.i - b.i, chr: (a, b) => (a.yr == null) - (b.yr == null) || (a.yr || 0) - (b.yr || 0) || a.i - b.i };
    const head = { az: lettre, dom: m => m.f, chr: m => m.ep || 'Sans objet daté' };
    function run() {
      terms = parse(inp.value);
      hits = mots.filter(m => pass(m));
      hits.sort(cmp[tri]);
      if (terms.length && tri === 'az') { const q = terms[0].slice(1); hits.sort((a, b) => (plain(b.n).startsWith(q) - plain(a.n).startsWith(q)) || (plain(b.n).includes(q) - plain(a.n).includes(q)) || a.i - b.i); }
      const filt = terms.length || seul || Object.values(F).some(S => S.size);
      const sortie = seul && carnet.length ? '<button class="sl-xp" data-f="txt">Copier la bibliographie</button><button class="sl-xp" data-f="ris">Exporter (.ris)</button>' : '';
      $('.sl-nb p').innerHTML = sortie; $('.et-xp').innerHTML = seul && !carnet.length ? 'Le carnet est vide : « Garder » y ajoute une notice.' : sortie;
      entete(filt);
      let L = '', h = '';
      hits.forEach(m => { const l = head[tri](m); if (!(terms.length && tri === 'az') && l !== L) { L = l; h += `<li class="sl-lt${tri === 'az' ? '' : ' sl-lw'}" data-l="${esc(l)}" aria-hidden="true">${esc(l)}</li>`; }
        h += `<li role="option" data-s="${m.s}" class="${m === cur ? 'on' : ''}"><span class="sl-th">${pt(m)}</span><span class="sl-ri"><span class="sl-rt"><b>${mark(m.n, terms)}</b><i>${esc(m.te.g || '')}</i>${carnet.includes(m.s) ? '<u title="Dans le carnet"></u>' : ''}</span><span class="sl-rf">${esc(tri === 'chr' && m.im ? [m.im.c, m.im.d].filter(Boolean).join(', ') || m.f : m.f)}</span>${terms.length ? `<span class="sl-rx">${snip(m, terms)}</span>` : ''}</span></li>`; });
      rs.innerHTML = h || `<li class="sl-no">${seul && !carnet.length ? 'Le carnet est vide.<br>Gardez une notice avec le signet, ou la touche S.' : 'Aucune notice ne répond à cette recherche.<br>Essayez un mot anglais, une pierre, un matériau ou un lieu.'}</li>`;
      sel = Math.max(0, hits.indexOf(cur));
      facets();
    }
    inp.addEventListener('input', () => { run(); if (hits[0] && terms.length && !petit.matches) open(hits[0], 0, 1); });
    $('.sl-sc').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; scope = b.dataset.v; $('.sl-sc').querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', x === b)); run(); });
    $('.sl-tr').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tri = b.dataset.v; $('.sl-tr').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); run(); rs.scrollTop = 0; });
    fc.addEventListener('click', e => {
      const b = e.target.closest('.sl-ch button'); if (!b) return; const S = F[b.parentNode.dataset.k], v = b.dataset.v; S.has(v) ? S.delete(v) : S.add(v); run();
    });
    const dl = (name, type, txt) => { const a = el('a'); a.href = URL.createObjectURL(new Blob([txt], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
    const copy = (t, b) => (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { const o = b.textContent; b.dataset.ok = '1'; b.textContent = 'Copié'; setTimeout(() => { b.textContent = o; delete b.dataset.ok; }, 1400); }, () => {});
    root.addEventListener('click', e => {
      const x = e.target.closest('.sl-xp'); if (!x) return; const L = mots.filter(m => carnet.includes(m.s));
      x.dataset.f === 'ris' ? dl('carnet-encyclopedie-de-la-parure.ris', 'application/x-research-info-systems', L.map(m => CIT.ris(m)).join('\n')) : copy(L.map(m => CIT.iso(m).replace(/<[^>]+>/g, '')).join('\n'), x);
    });
    rs.addEventListener('click', e => { const li = e.target.closest('li[data-s]'); if (li) open(by[li.dataset.s]); });

    /* ---------- la notice ---------- */
    const url = m => BASE + '#mot-' + m.s;
    const TI = 'The Art of Adornment. Encyclopédie de la parure';
    const CIT = {
      iso: m => `«&nbsp;${esc(m.n)}&nbsp;». Dans : <i>${TI}</i> [en ligne]. Notice ${m.id}, mise à jour le ${MAJ}. Disponible à l’adresse : ${url(m)}`,
      chi: m => `<i>${TI}</i>, s.v. «&nbsp;${esc(m.n)}&nbsp;», notice ${m.id}, dernière modification le ${MAJ}, ${url(m)}.`,
      bib: m => `@incollection{aoa-${m.s},\n  title     = {${m.n}},\n  booktitle = {The Art of Adornment. Encyclopédie de la parure},\n  number    = {${m.id}},\n  year      = {2026},\n  url       = {${url(m)}},\n  urldate   = {${MAJISO}},\n  language  = {french}\n}`,
      ris: m => ['TY  - ENCYC', 'TI  - ' + m.n, 'T2  - The Art of Adornment. Encyclopédie de la parure', 'M1  - ' + m.id, 'PY  - 2026', 'DA  - 2026/12/21', 'LA  - fr', ...[...m.ta.map(k => by[k].n), ...m.pi].map(k => 'KW  - ' + k), 'UR  - ' + url(m), 'ER  - '].join('\n') + '\n'
    };
    const fiche = m => { const im = m.im; return {
      identifiant: m.id, permalien: url(m), vedette: m.n, categorie: m.te.g || null, equivalent_anglais: m.te.en || null, domaine: m.f, etymologie: m.e || null, definition: m.t,
      termes_associes: m.ta.map(k => ({ vedette: by[k].n, identifiant: by[k].id })), pierres: m.pi, lieux: m.li,
      objet: im ? { titre: im.t, origine: im.c || null, date: im.d || null, annees: im.y || null, materiaux: im.m, dimensions: im.x || null, conservation: 'The Metropolitan Museum of Art, New York', departement: im.dp, inventaire: im.a, acquisition: im.cr, droits: 'Domaine public (Open Access, CC0)', source: im.u } : null,
      langue: 'fr', mise_a_jour: MAJISO }; };
    /* dans le texte, les autres vedettes deviennent des renvois actifs */
    const VED = mots.filter(m => m.n.length >= 5 && !['table', 'couronne', 'parure'].includes(m.s)).sort((a, b) => b.n.length - a.n.length);
    const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    function liens(txt, m) {
      const used = new Set(); let parts = [txt];
      VED.forEach(o => { if (o === m) return; const re = new RegExp('(^|[^\\p{L}])(' + reEsc(o.n) + 's?)(?![\\p{L}-])', 'iu');
        for (let i = 0; i < parts.length; i++) { if (typeof parts[i] !== 'string' || used.has(o.s)) continue; const r = parts[i].match(re); if (!r) continue; const a = r.index + r[1].length; used.add(o.s); parts.splice(i, 1, parts[i].slice(0, a), { o, t: r[2] }, parts[i].slice(a + r[2].length)); } });
      return parts.map(p => typeof p === 'string' ? esc(p) : `<a href="#mot-${p.o.s}" data-s="${p.o.s}" class="sl-il">${esc(p.t)}</a>`).join('');
    }
    const chip = k => { const o = by[k]; return `<a href="#mot-${k}" data-s="${k}" class="sl-ta"><span class="sl-tv">${pt(o)}</span>${esc(o.n)}</a>`; };
    const row = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : '';
    function corps(m) {
      const im = m.im;
      if (tab === 'donnees') { const f = fiche(m), o = f.objet || {};
        return `<section class="sl-s sl-dn"><h4>Fiche</h4><dl>${row('Identifiant', f.identifiant)}${row('Permalien', `<a href="${f.permalien}">${f.permalien}</a>`)}${row('Vedette', esc(f.vedette))}${row('Catégorie', esc(f.categorie))}${row('Équivalent anglais', esc(f.equivalent_anglais))}${row('Domaine', esc(f.domaine))}${row('Étymologie', esc(f.etymologie))}${row('Termes associés', f.termes_associes.map(t => `${esc(t.vedette)} <small>${t.identifiant}</small>`).join(' ; '))}${row('Pierres', esc(f.pierres.join(' ; ')))}${row('Lieux', esc(f.lieux.join(' ; ')))}${row('Langue', 'français')}${row('Mise à jour', f.mise_a_jour)}</dl></section>
          ${im ? `<section class="sl-s sl-dn"><h4>Objet reproduit</h4><dl>${row('Titre', esc(o.titre))}${row('Origine, auteur', esc(o.origine))}${row('Date', esc(o.date))}${row('Années', o.annees ? o.annees.join(' / ') : '')}${row('Matériaux', esc(o.materiaux))}${row('Dimensions', esc(o.dimensions))}${row('Conservation', esc(o.conservation + ', ' + o.departement))}${row('Inventaire', esc(o.inventaire))}${row('Acquisition', esc(o.acquisition))}${row('Droits', o.droits)}${row('Source', `<a href="${esc(o.source)}" target="_blank" rel="noopener">${esc(o.source)}</a>`)}</dl></section>` : ''}
          <section class="sl-s"><h4>Export</h4><div><pre class="sl-js">${esc(JSON.stringify(f, null, 2))}</pre><div class="sl-bt"><button data-a="json">Télécharger la fiche (.json)</button><button data-a="cjson">Copier</button></div></div></section>`; }
      if (tab === 'citer') return `
          <section class="sl-s sl-ci"><h4>ISO 690</h4><div><p class="sl-cf" data-f="iso">${CIT.iso(m)}</p><div class="sl-bt"><button data-a="cp">Copier</button></div></div></section>
          <section class="sl-s sl-ci"><h4>Chicago</h4><div><p class="sl-cf" data-f="chi">${CIT.chi(m)}</p><div class="sl-bt"><button data-a="cp">Copier</button></div></div></section>
          <section class="sl-s sl-ci"><h4>BibTeX</h4><div><pre class="sl-cf sl-js" data-f="bib">${esc(CIT.bib(m))}</pre><div class="sl-bt"><button data-a="cp">Copier</button></div></div></section>
          <section class="sl-s sl-ci"><h4>Zotero, EndNote</h4><div><p class="sl-tx sl-t0">Le fichier RIS s’ouvre dans tous les logiciels de bibliographie.</p><div class="sl-bt"><button data-a="ris">Télécharger (.ris)</button><button data-a="lien">Copier le permalien</button><button data-a="print">Imprimer la notice</button></div></div></section>
          ${im ? `<section class="sl-s sl-ci"><h4>Crédit de l’image</h4><div><p class="sl-cf" data-f="img"><i>${esc(im.t)}</i>${im.c ? ', ' + esc(im.c) : ''}${im.d ? ', ' + esc(im.d) : ''}. ${esc(im.m)}. New York, The Metropolitan Museum of Art, inv. ${esc(im.a)}. Domaine public.</p><div class="sl-bt"><button data-a="cp">Copier</button></div></div></section>` : ''}`;
      return `
        ${m.e ? `<section class="sl-s"><h4>Étymologie</h4><p class="sl-et">${esc(cap(m.e))}.</p></section>` : ''}
        <section class="sl-s"><h4>Définition</h4><div><p class="sl-df">${liens(m.t[0], m)}</p>${m.t.slice(1).map(p => `<p class="sl-tx">${liens(p, m)}</p>`).join('')}</div></section>
        ${m.ta.length || m.pi.length || m.li.length ? `<section class="sl-s sl-rv"><h4>Renvois</h4><table>
          ${m.ta.length ? `<tr><th>Termes associés</th><td class="sl-tas">${m.ta.map(chip).join('')}</td></tr>` : ''}
          ${m.pi.length ? `<tr><th>Pierres</th><td>${m.pi.map(p => pid.has(slug(p)) ? `<a href="pierres/#pierre-${slug(p)}">${esc(p)}</a>` : esc(p)).join(' · ')}</td></tr>` : ''}
          ${m.li.length ? `<tr><th>Atlas</th><td>${m.li.map(p => `<a href="../#atlas" class="sl-at">${esc(p)}</a>`).join(' · ')}</td></tr>` : ''}</table></section>` : ''}
        ${im ? `<section class="sl-s sl-ic"><h4>Objet reproduit</h4><dl>
          ${row('Désignation', `<i>${esc(im.t)}</i>`)}${row('Origine, auteur', esc(im.c))}${row('Date', esc(im.d))}${row('Matériaux', esc(im.m))}${row('Dimensions', esc(im.x))}
          ${row('Conservation', `New York, The Metropolitan Museum of Art, ${esc(im.dp)}`)}${row('Inventaire', esc(im.a))}${row('Acquisition', esc(im.cr))}
          ${row('Droits', `Domaine public (Open Access) · <a href="${esc(im.u)}" target="_blank" rel="noopener">notice du musée ↗</a>`)}</dl></section>`
          : PL && PL.has(m.s) ? `<section class="sl-s sl-ic"><h4>Figure</h4><p class="sl-tx sl-t0">Planche gravée pour la revue : coupe d’une pierre taillée en brillant, la partie décrite en or.</p></section>` : ''}`;
    }
    const voisins = m => [mots[(m.i + mots.length - 1) % mots.length], mots[(m.i + 1) % mots.length]];
    function notice(m) {
      const [p, n] = voisins(m), on = carnet.includes(m.s);
      return `
        <nav class="sl-br"><span>Encyclopédie</span><span>${esc(m.f)}</span><span>${esc(m.n)}</span></nav>
        <div class="sl-id"><span>Notice ${m.id}</span><span>Mise à jour le ${MAJ}</span><div class="sl-ac"><button data-a="garde" aria-pressed="${on}" title="Garder dans le carnet (S)"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 1.5h9v13l-4.5-3.2-4.5 3.2z"/></svg>${on ? 'Dans le carnet' : 'Garder'}</button><button data-a="lien" title="Copier le permalien">Permalien</button><button data-a="print" title="Imprimer la notice">Imprimer</button></div></div>
        <h3 class="sl-v">${esc(m.n)}</h3>
        <p class="sl-gr"><i>${esc(m.te.g || '')}</i>${m.te.en ? `<span><abbr title="anglais">angl.</abbr> <b lang="en">${esc(m.te.en)}</b></span>` : ''}<span class="sl-dm">${esc(m.f)}</span></p>
        <div class="sl-tabs" role="tablist">${[['notice', 'Notice'], ['donnees', 'Données'], ['citer', 'Citer']].map(([k, t]) => `<button role="tab" data-t="${k}" aria-selected="${tab === k}">${t}</button>`).join('')}</div>
        <figure class="sl-mf">${vis(m)}</figure>
        <div class="sl-bd">${corps(m)}</div>
        <nav class="sl-pn"><a href="#mot-${p.s}" data-s="${p.s}"><small>Notice précédente</small>← ${esc(p.n)}</a><a href="#mot-${n.s}" data-s="${n.s}"><small>Notice suivante</small>${esc(n.n)} →</a></nav>`;
    }
    function setTab(t) { tab = t; cc.querySelectorAll('.sl-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t)); const bd = cc.querySelector('.sl-bd'); bd.innerHTML = corps(cur); bd.classList.remove('in'); void bd.offsetWidth; bd.classList.add('in'); }
    function garde() { if (!cur) return; carnet.includes(cur.s) ? carnet = carnet.filter(k => k !== cur.s) : carnet.push(cur.s); LS.set('taoa-carnet', carnet.join(',')); const b = cc.querySelector('[data-a=garde]'), on = carnet.includes(cur.s); b.setAttribute('aria-pressed', on); b.lastChild.textContent = on ? 'Dans le carnet' : 'Garder'; run(); }
    cc.addEventListener('click', e => {
      const a = e.target.closest('a[data-s]'); if (a) { e.preventDefault(); open(by[a.dataset.s]); return; }
      const t = e.target.closest('.sl-tabs button'); if (t) return setTab(t.dataset.t);
      const b = e.target.closest('button[data-a]'); if (!b) return; const A = b.dataset.a;
      if (A === 'print') return print();
      if (A === 'garde') return garde();
      if (A === 'lien') return copy(url(cur), b);
      if (A === 'ris') return dl('aoa-' + cur.s + '.ris', 'application/x-research-info-systems', CIT.ris(cur));
      if (A === 'json') return dl('aoa-' + cur.s + '.json', 'application/json', JSON.stringify(fiche(cur), null, 2));
      if (A === 'cjson') return copy(JSON.stringify(fiche(cur), null, 2), b);
      if (A === 'cp') return copy(b.closest('section').querySelector('.sl-cf').textContent, b);
    });

    /* ---------- la visionneuse et sa loupe ---------- */
    let loupe = true;
    function viewer(m) {
      const im = m.im;
      ob.innerHTML = vis(m, 'sl-big') + `<p class="sl-cp">${im ? `<i>${esc(im.t)}</i>${im.c ? ', ' + esc(im.c) : ''}${im.d ? ', ' + esc(im.d) : ''}<small>${esc(im.m)}${im.L ? ' · ' + String(im.L).replace('.', ',') + ' cm' : ''}</small>` : esc(m.n)}</p>`;
      vw.classList.toggle('zm', !!im); lp.style.backgroundImage = im ? `url(mots/${m.s}.webp)` : '';
      $('.sl-vt').classList.toggle('off', !im);
      vw.classList.remove('in'); void vw.offsetWidth; vw.classList.add('in');
    }
    vw.addEventListener('mousemove', e => {
      const im = ob.querySelector('img'); if (!im || !loupe) return; const r = im.getBoundingClientRect(), v = vw.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) { vw.classList.remove('lo'); return; }
      const Z = Math.max(2.2, cur.im.w / r.width * .9);
      vw.classList.add('lo'); lp.style.left = (e.clientX - v.left) + 'px'; lp.style.top = (e.clientY - v.top) + 'px';
      lp.style.backgroundSize = (r.width * Z) + 'px ' + (r.height * Z) + 'px';
      lp.style.backgroundPosition = `${-(x * r.width * Z - 105)}px ${-(y * r.height * Z - 105)}px`;
    });
    vw.addEventListener('mouseleave', () => vw.classList.remove('lo'));
    vw.addEventListener('click', () => { if (cur && cur.im) exam([cur]); });
    $('.sl-vt').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !cur.im) return; if (b.dataset.a === 'loupe') { loupe = !loupe; b.setAttribute('aria-pressed', loupe); vw.classList.remove('lo'); } else exam([cur], b.dataset.a === 'comp'); });

    /* ---------- la table d’examen : zoom, déplacement, échelle, comparaison ---------- */
    let EX = null;
    const nice = cm => { const c = [.1, .2, .5, 1, 2, 5, 10, 20]; return c.reduce((a, b) => Math.abs(b - cm) < Math.abs(a - cm) ? b : a); };
    function exam(list, pick) {
      EX = { P: list.map(m => ({ m, z: 1, x: 0, y: 0 })), pick: !!pick, clair: EX ? EX.clair : true, act: 0 };
      ex.hidden = false; H.classList.add('sl-exo'); draw();
    }
    function draw() {
      ex.classList.toggle('cl', EX.clair); ex.classList.toggle('pk', EX.pick); ex.classList.toggle('duo', EX.P.length > 1);
      const same = EX.P.length > 1 && EX.P.every(p => p.m.im.L);
      ex.innerHTML = `
        <div class="sl-eb"><span class="sl-en">${EX.P.map(p => esc(p.m.n)).join(' <i>et</i> ')}</span>
          <button data-a="zo" title="Réduire (−)">−</button><button data-a="z0" title="Vue entière (0)">Vue entière</button><button data-a="zi" title="Agrandir (+)">+</button>
          ${same ? '<button data-a="same">À la même échelle</button>' : ''}<button data-a="pick" aria-pressed="${EX.pick}">Comparer</button>${EX.P.length > 1 ? '<button data-a="solo">Un seul objet</button>' : ''}
          <button data-a="clair" aria-pressed="${EX.clair}">Fond clair</button><button data-a="close">Fermer <kbd>Échap</kbd></button></div>
        <div class="sl-es">${EX.P.map((p, i) => `<div class="sl-ep" data-i="${i}"><img src="mots/${p.m.s}.webp" alt="${esc(p.m.im.t)}" draggable="false"><div class="sl-ec"><b>${esc(p.m.n)}</b><i>${esc(p.m.im.t)}</i>${[p.m.im.c, p.m.im.d].filter(Boolean).map(esc).join(', ')}<small>${esc(p.m.im.m)} · ${esc(p.m.im.x || 'dimensions non communiquées')} · New York, The Metropolitan Museum of Art, inv. ${esc(p.m.im.a)}</small></div>${p.m.im.L ? '<div class="sl-er"><i></i><span></span></div>' : ''}<div class="sl-ez"></div></div>`).join('')}</div>
        <div class="sl-ek"><p>Choisir l’objet à comparer</p><div>${ill.map(m => `<button data-s="${m.s}" title="${esc(m.n)}"${EX.P.some(p => p.m === m) ? ' class="on"' : ''}><img src="mots/v/${m.s}.webp" alt="" loading="lazy"><span>${esc(m.n)}</span></button>`).join('')}</div></div>`;
      EX.P.forEach((p, i) => place(i));
      ex.querySelectorAll('.sl-ep img').forEach((im, i) => im.complete ? place(i) : im.addEventListener('load', () => place(i)));
    }
    function place(i) {
      const p = EX.P[i], pane = ex.querySelector(`.sl-ep[data-i="${i}"]`); if (!pane) return; const im = pane.querySelector('img');
      im.style.transform = `translate(${p.x}px,${p.y}px) scale(${p.z})`;
      pane.querySelector('.sl-ez').textContent = Math.round(p.z * 100) + ' %';
      const r = pane.querySelector('.sl-er'); if (!r || !im.offsetWidth) return;
      const pxcm = Math.max(im.offsetWidth, im.offsetHeight) * p.z / p.m.im.L, cm = nice(110 / pxcm);
      r.firstChild.style.width = (cm * pxcm) + 'px'; r.lastChild.textContent = '≈ ' + (cm < 1 ? cm * 10 + ' mm' : cm + ' cm');
    }
    const base = i => { const im = ex.querySelector(`.sl-ep[data-i="${i}"] img`); return Math.max(im.offsetWidth, im.offsetHeight) / EX.P[i].m.im.L; };
    function zoom(i, f, cx, cy) { const p = EX.P[i], z = Math.max(.3, Math.min(8, p.z * f)), k = z / p.z; p.x = cx - (cx - p.x) * k; p.y = cy - (cy - p.y) * k; p.z = z; place(i); }
    ex.addEventListener('wheel', e => { const pane = e.target.closest('.sl-ep'); if (!pane) return; e.preventDefault(); const r = pane.getBoundingClientRect(); zoom(+pane.dataset.i, Math.exp(-e.deltaY * .0016), e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); }, { passive: false });
    let drag = null;
    ex.addEventListener('pointerdown', e => { const pane = e.target.closest('.sl-ep'); if (!pane || e.target.closest('button')) return; const i = +pane.dataset.i; EX.act = i; drag = { i, x: e.clientX - EX.P[i].x, y: e.clientY - EX.P[i].y }; pane.setPointerCapture(e.pointerId); pane.classList.add('dg'); });
    ex.addEventListener('pointermove', e => { if (!drag) return; const p = EX.P[drag.i]; p.x = e.clientX - drag.x; p.y = e.clientY - drag.y; place(drag.i); });
    ex.addEventListener('pointerup', () => { if (drag) ex.querySelectorAll('.sl-ep').forEach(p => p.classList.remove('dg')); drag = null; });
    ex.addEventListener('dblclick', e => { const pane = e.target.closest('.sl-ep'); if (!pane) return; const i = +pane.dataset.i, p = EX.P[i]; if (p.z > 1.05) { p.z = 1; p.x = p.y = 0; place(i); } else { const r = pane.getBoundingClientRect(); zoom(i, 2.5, e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); } });
    const exAll = f => EX.P.forEach((p, i) => f(p, i));
    function exDo(a) {
      if (a === 'close') { ex.hidden = true; H.classList.remove('sl-exo'); EX.P = []; return; }
      if (a === 'zi' || a === 'zo') return exAll((p, i) => zoom(i, a === 'zi' ? 1.4 : 1 / 1.4, 0, 0));
      if (a === 'z0') return exAll((p, i) => { p.z = 1; p.x = p.y = 0; place(i); });
      if (a === 'same') { const b = EX.P.map((p, i) => base(i)), t = Math.min(...b); return exAll((p, i) => { p.z = t / b[i]; p.x = p.y = 0; place(i); }); }
      if (a === 'clair') EX.clair = !EX.clair; if (a === 'pick') EX.pick = !EX.pick; if (a === 'solo') EX.P = [EX.P[0]];
      draw();
    }
    ex.addEventListener('click', e => {
      const k = e.target.closest('.sl-ek button'); if (k) { const m = by[k.dataset.s]; if (m === EX.P[0].m) return; EX.P = [EX.P[0], { m, z: 1, x: 0, y: 0 }]; EX.pick = false; draw(); if (EX.P.every(p => p.m.im.L)) requestAnimationFrame(() => exDo('same')); return; }
      const b = e.target.closest('.sl-eb button'); if (b) exDo(b.dataset.a);
    });

    /* ---------- le réseau des renvois : le mot au centre, ses termes associés autour, les suivants en écho ---------- */
    function graph(m) {
      const W = 400, Hh = 250, cx = W / 2, cy = Hh / 2 + 4, A = m.ta.map(k => by[k]);
      const P = {}; P[m.s] = [cx, cy];
      A.forEach((o, i) => { const a = -Math.PI / 2 + (i + .5) / A.length * Math.PI * 2; P[o.s] = [cx + Math.cos(a) * 128, cy + Math.sin(a) * 78]; });
      const B = []; A.forEach(o => o.ta.forEach(k => { if (!P[k] && !B.includes(k)) B.push(k); }));
      B.slice(0, 12).forEach((k, i, arr) => { const a = -Math.PI / 2 + (i + .5) / arr.length * Math.PI * 2 + .2; P[k] = [cx + Math.cos(a) * 180, cy + Math.sin(a) * 112]; });
      let e = '', n = '';
      Object.keys(P).forEach(k => by[k].ta.forEach(j => { if (P[j] && k < j) { const one = k === m.s || j === m.s; e += `<line x1="${P[k][0].toFixed(1)}" y1="${P[k][1].toFixed(1)}" x2="${P[j][0].toFixed(1)}" y2="${P[j][1].toFixed(1)}" class="${one ? 'g1' : 'g2'}"/>`; } }));
      const T = Object.entries(P).map(([k, [x, y]]) => { const lv = k === m.s ? 0 : m.ta.includes(k) ? 1 : 2, w = by[k].n.length * (lv === 0 ? 9.6 : lv === 1 ? 7 : 6) / 2 + 4, h = lv === 0 ? 20 : 14, up = lv === 0 || y <= cy; return { k, lv, x, y, w, h, tx: Math.max(w - 14, Math.min(W + 14 - w, x)), ty: up ? y - (lv === 0 ? 11 : 8) : y + (lv === 1 ? 17 : 14), up }; });
      for (let it = 0; it < 30; it++) T.forEach(a => T.forEach(b => { if (a === b || b.lv < a.lv || (b.lv === a.lv && a.k > b.k)) return; if (Math.abs(a.tx - b.tx) < a.w + b.w && Math.abs(a.ty - b.ty) < (a.h + b.h) / 2) b.ty += (b.ty >= a.ty ? 1 : -1) * 3; }));
      T.forEach(t => { n += `<g class="n${t.lv}" data-s="${t.k}"><circle cx="${t.x.toFixed(1)}" cy="${t.y.toFixed(1)}" r="${t.lv === 0 ? 5 : t.lv === 1 ? 3.4 : 2}"/><text x="${t.tx.toFixed(1)}" y="${t.ty.toFixed(1)}" text-anchor="middle">${esc(by[t.k].n)}</text></g>`; });
      g.innerHTML = e + n || '';
      $('.sl-nw').classList.toggle('vide', !A.length);
    }
    g.addEventListener('click', e => { const t = e.target.closest('g[data-s]'); if (t) open(by[t.dataset.s]); });

    /* ---------- ouvrir une notice ---------- */
    /* le mot choisi entre dans la partie visible de la liste ; la page, elle, ne bouge pas */
    function montre(li) {
      const R = rs.getBoundingClientRect(), L = li.getBoundingClientRect(), bas = Math.min(R.bottom, innerHeight);
      if (bas - R.top < L.height) return;
      if (L.top < R.top) rs.scrollTop += L.top - R.top - 8; else if (L.bottom > bas) rs.scrollTop += L.bottom - bas + 8;
    }
    function open(m, quiet, keepFocus) {
      if (!m) return; cur = m;
      cc.classList.remove('in'); void cc.offsetWidth; cc.innerHTML = notice(m); cc.classList.add('in'); cc.scrollTop = 0;
      viewer(m); graph(m);
      rs.querySelectorAll('li[data-s]').forEach(li => { const on = li.dataset.s === m.s; li.classList.toggle('on', on); if (on && !quiet) montre(li); });
      sel = Math.max(0, hits.indexOf(m));
      if (!quiet) history.replaceState(null, '', '#mot-' + m.s);
      if (!keepFocus && document.activeElement === inp) inp.blur();
      ix.querySelectorAll('a').forEach(a => a.dataset.s === m.s ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      const V = voisins(m), rang = `Notice ${m.i + 1} sur ${mots.length}`;
      dire(m); $('.et-pg').innerHTML = `${rang}<span>${V.map(lien).join('')}</span>`;
      pb.querySelector('p').textContent = rang; pb.querySelectorAll('a').forEach((a, i) => { a.href = '#mot-' + V[i].s; a.dataset.s = V[i].s; a.setAttribute('aria-label', `Notice ${i ? 'suivante' : 'précédente'}, ${V[i].n}`); });
      if (petit.matches && !quiet && !keepFocus) {   /* téléphone : l’index se referme sur la notice, qui se lit depuis son début */
        const lo = H.classList.contains('et-lo'); feuille(false); const y = Math.round(hd.getBoundingClientRect().bottom + scrollY); if (lo || scrollY > y) scrollTo({ top: y, behavior: 'instant' });
      }
    }
    window.addEventListener('hashchange', () => { const k = location.hash.replace('#mot-', ''); if (by[k] && by[k] !== cur) open(by[k], 1); });
    ai.addEventListener('click', () => ai.hidden = true);
    document.addEventListener('keydown', e => {
      const typing = document.activeElement === inp;
      if (e.key === 'Escape') { if (H.classList.contains('et-lo')) feuille(false); else if (!ai.hidden) ai.hidden = true; else if (!ex.hidden) exDo('close'); else if (typing) inp.blur(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!ex.hidden) { if (e.key === '+' || e.key === '=') exDo('zi'); if (e.key === '-') exDo('zo'); if (e.key === '0') exDo('z0'); return; }
      if (e.key === '/' && !typing) { e.preventDefault(); inp.focus(); inp.select(); return; }
      if (typing) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, Math.min(hits.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); if (hits[sel]) open(hits[sel], 0, 1); }
        if (e.key === 'Enter' && hits[0]) { inp.blur(); open(petit.matches ? hits[0] : hits[sel]); }
        return;
      }
      if (!cur) return; const k = e.key.toLowerCase();
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') open(mots[(cur.i + (e.key === 'ArrowRight' ? 1 : mots.length - 1)) % mots.length]);
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { const i = hits.indexOf(cur) + (e.key === 'ArrowDown' ? 1 : -1); if (hits[i]) { e.preventDefault(); open(hits[i]); } }
      else if (e.key === '?') ai.hidden = false;
      else if (k === 'e' && cur.im) exam([cur]);
      else if (k === 'c') setTab('citer'); else if (k === 'd') setTab('donnees'); else if (k === 'n') setTab('notice'); else if (k === 's') garde();
    });

    /* ---------- l’en-tête : l’index des mots, puis le registre de recherche, collé en haut quand la page descend ---------- */
    const calme = matchMedia('(prefers-reduced-motion:reduce)').matches, haut = () => scrollTo({ top: 0, behavior: calme ? 'auto' : 'smooth' });
    function entete(filt) {   /* la liste a changé : le compte, le carnet, les mots qui répondent */
      $('.et-nb').innerHTML = `${hits.length} notice${hits.length > 1 ? 's' : ''}${filt ? `<span> sur ${mots.length}</span><button class="et-ef">Effacer</button>` : ''}`;
      const c = bar.querySelector('[data-a=carnet]'), ok = new Set(hits.map(m => m.s)); c.lastElementChild.textContent = carnet.length; c.setAttribute('aria-pressed', seul);
      hd.classList.toggle('et-fi', !!filt); hd.classList.toggle('et-tx', !!terms.length); ix.querySelectorAll('a').forEach(a => a.classList.toggle('ok', ok.has(a.dataset.s)));
      hd.querySelectorAll('.et-dm button').forEach(b => { const on = b.dataset.f ? F.f.has(b.dataset.f) : !F.f.size; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    }
    function dire(m) { $('.et-ap').innerHTML = `<b>${esc(m.n)}</b> <i>${esc(m.te.g || '')}</i> ${esc(m.t.join(' ')).replace(/(av|apr)\. J\.-C\./g, '<span class="et-in">$&</span>')}`; }
    bar.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (b) { if (b.dataset.a === 'aide') ai.hidden = false; else if (b.dataset.a === 'citer') setTab('citer'); else { seul = !seul; run(); if (petit.matches) feuille(seul); } }
      else if (e.target.closest('[aria-current]')) { e.preventDefault(); haut(); }
    });
    rg.addEventListener('click', e => {
      if (e.target.closest('.et-ef')) { efface(); if (!petit.matches) inp.focus({ preventScroll: true }); }
      else if (e.target.closest('.et-rt')) { e.preventDefault(); haut(); }
      else { const a = e.target.closest('a[data-s]'); if (a) { e.preventDefault(); open(by[a.dataset.s]); } }
    });
    hd.addEventListener('click', e => {
      const d = e.target.closest('.et-dm button'), a = e.target.closest('a[data-s]');
      if (d) { const f = d.dataset.f, on = F.f.has(f); F.f.clear(); if (f && !on) F.f.add(f); run(); }   /* un second clic relâche le domaine */
      if (a) { e.preventDefault(); clearTimeout(tm); vu = null; open(by[a.dataset.s]); }
    });
    /* téléphone : le registre « Index, Notice n sur 53, ←, → » reste en haut ; l’index s’ouvre par-dessus la notice et se referme sur le mot choisi */
    const efface = () => { inp.value = ''; seul = false; Object.values(F).forEach(S => S.clear()); run(); };
    function feuille(oui) {
      if (oui === H.classList.contains('et-lo')) return;
      H.classList.toggle('et-lo', oui); $('.sl-app').inert = oui; const b = pb.querySelector('button'); b.textContent = oui ? 'Fermer' : 'Index'; b.setAttribute('aria-expanded', oui);
      if (!oui && hd.classList.contains('et-fi')) efface();
    }
    pb.addEventListener('click', e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); open(by[a.dataset.s]); } else if (e.target.closest('button')) feuille(!H.classList.contains('et-lo')); });
    petit.addEventListener('change', () => feuille(false));
    /* au survol d’un mot, son objet et sa définition se montrent, le temps du survol ; à la souris seulement, un doigt ouvre le mot */
    let vu = null, tm;
    const survol = e => { const a = e.target.closest('a'); if (!a || a.dataset.s === vu) return; vu = a.dataset.s; const m = by[vu]; dire(m); clearTimeout(tm); tm = setTimeout(() => viewer(m), 90); };
    const quitte = () => { clearTimeout(tm); if (vu && vu !== cur.s) { dire(cur); viewer(cur); } vu = null; };
    if (matchMedia('(hover:hover)').matches) { ix.addEventListener('mouseover', survol); ix.addEventListener('mouseleave', quitte); ix.addEventListener('focusin', survol); ix.addEventListener('focusout', quitte); }
    /* le titre s’aligne au trait près sur la marge ; quand l’en-tête sort par le haut, il prend place dans le registre */
    const ti = $('.et-t'), cx = document.createElement('canvas').getContext('2d'); let prevu = false;
    const cale = () => { const cs = getComputedStyle(ti); cx.font = `100px ${cs.fontFamily}`; ti.style.marginLeft = (cx.measureText('E').actualBoundingBoxLeft / 100 * parseFloat(cs.fontSize)).toFixed(2) + 'px'; };
    const suit = () => { prevu = false; H.classList.toggle('et-bas', hd.getBoundingClientRect().bottom <= 1); };
    addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(suit); } }, { passive: true });
    addEventListener('resize', () => { cale(); suit(); }); if (document.fonts) document.fonts.ready.then(cale); cale(); suit();

    run();
    const h0 = location.hash.replace('#mot-', ''), d = new Date();
    open(by[h0] || by[QS.get('jour')] || ill[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % ill.length], 1);
    window.SL = { open: k => open(by[k]), q: q => { inp.value = q; inp.dispatchEvent(new Event('input')); }, tab: setTab, exam: (a, b) => { exam([by[a]].concat(b ? [by[b]] : [])); if (b) requestAnimationFrame(() => exDo('same')); }, ex: exDo, fond };
    H.classList.add('en-ok');
  });
})();
