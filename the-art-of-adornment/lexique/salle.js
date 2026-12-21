/* The Art of Adornment · Encyclopédie, « la salle de lecture » (?en=e, 21 décembre 2026).
   Un outil de recherche de référence : recherche plein texte surlignée, facettes, index, notice normalisée
   (vedette, catégorie, équivalent anglais, étymologie, définition, renvois, iconographie, citation), visionneuse à loupe et réseau des renvois.
   Données : lexique.json (textes), mots/mots.json (objets du Met, cartels), mots/termes.json (catégorie grammaticale, terme anglais). */
(function () {
  'use strict';
  const V = (new URLSearchParams(location.search).get('en') || '').toLowerCase();
  if (V !== 'e') return;
  const H = document.documentElement; H.classList.add('en', 'en-e');

  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const plain = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const slug = s => plain(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const FAM = ['Les notions', 'Les formes', 'Les matières', 'Les techniques', 'La taille', 'Styles et époques'];
  const MAJ = '21 décembre 2026';

  Promise.all(['lexique.json', 'mots/mots.json', 'mots/termes.json'].map(u => fetch(u).then(r => r.json()))).then(([D, IM, TE]) => {
    const mots = D.mots.slice().sort((a, b) => a.n.localeCompare(b.n, 'fr'));
    const by = {};
    mots.forEach((m, i) => { m.s = slug(m.n); m.i = i; m.id = 'ENC-' + String(i + 1).padStart(3, '0'); m.im = IM[m.s] || null; m.te = TE[m.s] || {}; by[m.s] = m; });
    const PL = window.TAOAPlanche;
    /* les renvois, rangés comme dans un thésaurus */
    const part = (m, lab) => { const r = (m.v || '').match(new RegExp(lab + '\\s*:\\s*([^.]*)')); return r ? r[1].split(/,\s*/).map(x => x.trim()).filter(Boolean) : []; };
    mots.forEach(m => {
      m.ta = [...new Set([...part(m, 'Voir aussi'), ...part(m, 'Dans l’encyclopédie')].map(slug).filter(k => by[k] && k !== m.s))];
      m.pi = part(m, 'Pierres'); m.li = part(m, 'Sur l’atlas');
      m.q = plain([m.n, m.e, m.te.en, m.f, ...m.t, m.v].join(' '));
    });
    mots.forEach(m => m.ta.forEach(k => { const o = by[k]; if (!o.ta.includes(m.s)) o.ta.push(m.s); }));
    const pid = new Set(D.pierres.map(p => slug(p.n)));
    const cnt = (arr) => { const c = {}; arr.forEach(x => c[x] = (c[x] || 0) + 1); return Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr')); };
    const PIS = cnt(mots.flatMap(m => m.pi)).slice(0, 14), LIS = cnt(mots.flatMap(m => m.li)).slice(0, 14);
    const vis = (m, cls) => m.im ? `<img class="${cls || ''}" src="mots/${m.s}.webp" width="${m.im.w}" height="${m.im.h}" alt="${esc(m.im.t)}" decoding="async">`
      : PL && PL.has(m.s) ? `<span class="sl-gv ${cls || ''}">${PL.planche(m.s)}</span>` : `<span class="sl-md ${cls || ''}"><span>${esc(m.n[0])}</span></span>`;

    /* ---------- la charpente ---------- */
    const sec = document.getElementById('encyclopedie');
    const root = el('div', 'sl');
    root.innerHTML = `
      <header class="sl-hd">
        <div class="sl-ti"><p class="sl-k">The Art of Adornment · Encyclopédie de la parure</p><h2>Les mots de la <i>parure</i></h2></div>
        <dl class="sl-st"><div><dt>${mots.length}</dt><dd>notices</dd></div><div><dt>${mots.filter(m => m.im).length}</dt><dd>objets reproduits</dd></div><div><dt>${mots.reduce((a, m) => a + m.ta.length, 0) / 2 | 0}</dt><dd>renvois</dd></div><div><dt>${FAM.length}</dt><dd>domaines</dd></div></dl>
      </header>
      <div class="sl-app">
        <aside class="sl-l">
          <label class="sl-q"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.2"/><line x1="13" y1="13" x2="18" y2="18" stroke="currentColor" stroke-width="1.2"/></svg><input type="search" placeholder="Un mot, une pierre, un lieu…" aria-label="Chercher dans l’encyclopédie" autocomplete="off"><kbd>/</kbd></label>
          <div class="sl-fc">
            <p class="sl-fh">Domaine</p><div class="sl-ch" data-k="f">${FAM.map(f => `<button data-v="${esc(f)}">${esc((x => x[0].toUpperCase() + x.slice(1))(f.replace(/^(Les|La) /, '')))}<span>${mots.filter(m => m.f === f).length}</span></button>`).join('')}</div>
            <details><summary class="sl-fh">Pierres citées</summary><div class="sl-ch" data-k="pi">${PIS.map(([p, n]) => `<button data-v="${esc(p)}">${esc(p)}<span>${n}</span></button>`).join('')}</div></details>
            <details><summary class="sl-fh">Lieux de l’atlas</summary><div class="sl-ch" data-k="li">${LIS.map(([p, n]) => `<button data-v="${esc(p)}">${esc(p)}<span>${n}</span></button>`).join('')}</div></details>
          </div>
          <p class="sl-nb"></p>
          <ol class="sl-rs" role="listbox" aria-label="Résultats"></ol>
        </aside>
        <article class="sl-c" aria-live="polite"></article>
        <aside class="sl-r">
          <div class="sl-vw"><div class="sl-ob"></div><div class="sl-lp" aria-hidden="true"></div><p class="sl-vh">Survolez l’objet pour l’examiner à la loupe</p></div>
          <div class="sl-nw"><p class="sl-fh">Le réseau des renvois</p><svg class="sl-g" viewBox="0 0 400 270"></svg></div>
        </aside>
      </div>`;
    sec.appendChild(root);
    const $ = s => root.querySelector(s);
    const inp = $('.sl-q input'), rs = $('.sl-rs'), nb = $('.sl-nb'), cc = $('.sl-c'), ob = $('.sl-ob'), lp = $('.sl-lp'), vw = $('.sl-vw'), g = $('.sl-g');

    /* ---------- la recherche ---------- */
    const F = { f: new Set(), pi: new Set(), li: new Set() };
    let cur = null, hits = [], sel = 0;
    const mark = (txt, q) => { if (!q) return esc(txt); const p = plain(txt); let out = '', i = 0, j; while ((j = p.indexOf(q, i)) >= 0) { out += esc(txt.slice(i, j)) + '<mark>' + esc(txt.slice(j, j + q.length)) + '</mark>'; i = j + q.length; } return out + esc(txt.slice(i)); };
    const snip = (m, q) => { const T = m.t.join(' '); if (!q) return esc(T.split(/(?<=[.;])\s/)[0]).slice(0, 150); const p = plain(T), j = p.indexOf(q); if (j < 0) return esc((m.te.en && plain(m.te.en).includes(q) ? 'angl. ' + m.te.en : T).slice(0, 120)); const a = Math.max(0, T.lastIndexOf(' ', Math.max(0, j - 50)) + 1); return (a ? '… ' : '') + mark(T.slice(a, j + q.length + 70), q) + ' …'; };
    function run() {
      const q = plain(inp.value.trim());
      hits = mots.filter(m => (!q || m.q.includes(q)) && (!F.f.size || F.f.has(m.f)) && [...F.pi].every(p => m.pi.includes(p)) && [...F.li].every(p => m.li.includes(p)));
      if (q) hits.sort((a, b) => (plain(b.n).startsWith(q) - plain(a.n).startsWith(q)) || (plain(b.n).includes(q) - plain(a.n).includes(q)) || a.i - b.i);
      nb.innerHTML = `<b>${hits.length}</b> notice${hits.length > 1 ? 's' : ''}${q || F.f.size || F.pi.size || F.li.size ? ' · <button class="sl-rz">tout effacer</button>' : ' · ordre alphabétique'}`;
      let L = '', h = '';
      hits.forEach((m, i) => { const l = plain(m.n)[0].toUpperCase(); if (!q && l !== L) { L = l; h += `<li class="sl-lt" aria-hidden="true">${l}</li>`; }
        h += `<li role="option" data-s="${m.s}" class="${m === cur ? 'on' : ''}"><span class="sl-rt"><b>${mark(m.n, q)}</b><i>${esc(m.te.g || '')}</i></span><span class="sl-rf">${esc(m.f)}</span>${q ? `<span class="sl-rx">${snip(m, q)}</span>` : ''}</li>`; });
      rs.innerHTML = h || '<li class="sl-no">Aucune notice ne répond à cette recherche.<br>Essayez un mot anglais, une pierre ou un lieu.</li>';
      sel = Math.max(0, hits.indexOf(cur));
    }
    inp.addEventListener('input', () => { run(); if (hits[0] && inp.value.trim()) open(hits[0], 0, 1); });
    root.querySelectorAll('.sl-ch').forEach(c => c.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const S = F[c.dataset.k], v = b.dataset.v; S.has(v) ? S.delete(v) : S.add(v); b.classList.toggle('on'); run(); }));
    nb.addEventListener('click', e => { if (!e.target.closest('.sl-rz')) return; inp.value = ''; Object.values(F).forEach(S => S.clear()); root.querySelectorAll('.sl-ch button.on').forEach(b => b.classList.remove('on')); run(); });
    rs.addEventListener('click', e => { const li = e.target.closest('li[data-s]'); if (li) open(by[li.dataset.s]); });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== inp) { e.preventDefault(); inp.focus(); inp.select(); return; }
      if (document.activeElement === inp && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); sel = Math.max(0, Math.min(hits.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); if (hits[sel]) open(hits[sel], 0, 1); }
      if (document.activeElement === inp && e.key === 'Enter' && hits[sel]) { inp.blur(); open(hits[sel]); }
      if (document.activeElement !== inp && cur && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) open(mots[(cur.i + (e.key === 'ArrowRight' ? 1 : mots.length - 1)) % mots.length]);
    });

    /* ---------- la notice ---------- */
    const chip = k => { const o = by[k]; return `<a href="#mot-${k}" data-s="${k}" class="sl-ta"><span class="sl-tv">${vis(o)}</span>${esc(o.n)}</a>`; };
    const cite = m => `« ${m.n} », dans <i>The Art of Adornment. Encyclopédie de la parure</i>, notice ${m.id}, mise à jour le ${MAJ}. En ligne : https://adornment.art/lexique/#mot-${m.s}`;
    function notice(m) {
      const im = m.im;
      return `
        <nav class="sl-br"><span>Encyclopédie</span><span>${esc(m.f)}</span><span>${esc(m.n)}</span></nav>
        <div class="sl-id"><span>Notice ${m.id}</span><span>Mise à jour le ${MAJ}</span></div>
        <h3 class="sl-v">${esc(m.n)}</h3>
        <p class="sl-gr"><i>${esc(m.te.g || '')}</i>${m.te.en ? `<span><abbr title="anglais">angl.</abbr> <b>${esc(m.te.en)}</b></span>` : ''}<span class="sl-dm">${esc(m.f)}</span></p>
        <figure class="sl-mf">${vis(m)}</figure>
        ${m.e ? `<section class="sl-s"><h4>Étymologie</h4><p class="sl-et">${esc(m.e[0].toUpperCase() + m.e.slice(1))}.</p></section>` : ''}
        <section class="sl-s"><h4>Définition</h4><p class="sl-df">${esc(m.t[0])}</p>${m.t.slice(1).map(p => `<p class="sl-tx">${esc(p)}</p>`).join('')}</section>
        ${m.ta.length || m.pi.length || m.li.length ? `<section class="sl-s sl-rv"><h4>Renvois</h4><table>
          ${m.ta.length ? `<tr><th><abbr title="termes associés">TA</abbr></th><td class="sl-tas">${m.ta.map(chip).join('')}</td></tr>` : ''}
          ${m.pi.length ? `<tr><th>Pierres</th><td>${m.pi.map(p => pid.has(slug(p)) ? `<a href="#pierre-${slug(p)}">${esc(p)}</a>` : esc(p)).join(' · ')}</td></tr>` : ''}
          ${m.li.length ? `<tr><th>Atlas</th><td>${m.li.map(p => `<a href="../#atlas" class="sl-at">${esc(p)}</a>`).join(' · ')}</td></tr>` : ''}</table></section>` : ''}
        ${im ? `<section class="sl-s sl-ic"><h4>Iconographie</h4><dl>
          <dt>Objet</dt><dd><i>${esc(im.t)}</i></dd>
          ${im.c ? `<dt>Culture</dt><dd>${esc(im.c)}</dd>` : ''}${im.d ? `<dt>Date</dt><dd>${esc(im.d)}</dd>` : ''}${im.m ? `<dt>Matériaux</dt><dd>${esc(im.m)}</dd>` : ''}${im.x ? `<dt>Dimensions</dt><dd>${esc(im.x)}</dd>` : ''}
          <dt>Conservation</dt><dd>The Metropolitan Museum of Art, New York${im.dp ? ', ' + esc(im.dp) : ''}, inv. ${esc(im.a)}</dd>
          <dt>Provenance</dt><dd>${esc(im.cr)}</dd><dt>Droits</dt><dd>Domaine public (Open Access) · <a href="${esc(im.u)}" target="_blank" rel="noopener">fiche du musée ↗</a></dd></dl></section>`
          : PL && PL.has(m.s) ? `<section class="sl-s sl-ic"><h4>Iconographie</h4><p class="sl-tx">Planche gravée pour la revue : coupe d’une pierre taillée en brillant, la partie décrite en or.</p></section>` : ''}
        <section class="sl-s sl-ci"><h4>Citer cette notice</h4><p class="sl-cf">${cite(m)}</p><div class="sl-bt"><button data-a="cite">Copier la citation</button><button data-a="lien">Copier le lien</button><button data-a="print">Imprimer</button></div></section>
        <nav class="sl-pn"><a href="#mot-${mots[(m.i + mots.length - 1) % mots.length].s}" data-s="${mots[(m.i + mots.length - 1) % mots.length].s}">← ${esc(mots[(m.i + mots.length - 1) % mots.length].n)}</a><a href="#mot-${mots[(m.i + 1) % mots.length].s}" data-s="${mots[(m.i + 1) % mots.length].s}">${esc(mots[(m.i + 1) % mots.length].n)} →</a></nav>`;
    }
    cc.addEventListener('click', e => {
      const a = e.target.closest('a[data-s]'); if (a) { e.preventDefault(); open(by[a.dataset.s]); return; }
      const b = e.target.closest('button[data-a]'); if (!b) return;
      if (b.dataset.a === 'print') return print();
      const t = b.dataset.a === 'cite' ? cc.querySelector('.sl-cf').textContent : 'https://adornment.art/lexique/#mot-' + cur.s;
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { b.dataset.ok = '1'; const o = b.textContent; b.textContent = 'Copié'; setTimeout(() => { b.textContent = o; delete b.dataset.ok; }, 1400); }, () => {});
    });

    /* ---------- la visionneuse et sa loupe ---------- */
    function viewer(m) {
      ob.innerHTML = vis(m, 'sl-big') + `<p class="sl-cp">${m.im ? `<i>${esc(m.im.t)}</i>${m.im.c ? ', ' + esc(m.im.c) : ''}${m.im.d ? ', ' + esc(m.im.d) : ''}` : esc(m.n)}</p>`;
      vw.classList.toggle('zm', !!m.im); lp.style.backgroundImage = m.im ? `url(mots/${m.s}.webp)` : '';
      vw.classList.remove('in'); void vw.offsetWidth; vw.classList.add('in');
    }
    vw.addEventListener('mousemove', e => {
      const im = ob.querySelector('img'); if (!im) return; const r = im.getBoundingClientRect(), v = vw.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) { vw.classList.remove('lo'); return; }
      const Z = Math.max(2.2, cur.im.w / r.width * .9);
      vw.classList.add('lo'); lp.style.left = (e.clientX - v.left) + 'px'; lp.style.top = (e.clientY - v.top) + 'px';
      lp.style.backgroundSize = (r.width * Z) + 'px ' + (r.height * Z) + 'px';
      lp.style.backgroundPosition = `${-(x * r.width * Z - 95)}px ${-(y * r.height * Z - 95)}px`;
    });
    vw.addEventListener('mouseleave', () => vw.classList.remove('lo'));

    /* ---------- le réseau des renvois : le mot au centre, ses termes associés autour, les suivants en écho ---------- */
    function graph(m) {
      const W = 400, Hh = 270, cx = W / 2, cy = Hh / 2, A = m.ta.map(k => by[k]);
      const P = {}; P[m.s] = [cx, cy];
      A.forEach((o, i) => { const a = -Math.PI / 2 + (i + .5) / A.length * Math.PI * 2; P[o.s] = [cx + Math.cos(a) * 132, cy + Math.sin(a) * 88]; });
      const B = []; A.forEach(o => o.ta.forEach(k => { if (!P[k] && !B.includes(k)) B.push(k); }));
      B.slice(0, 14).forEach((k, i, arr) => { const a = -Math.PI / 2 + (i + .5) / arr.length * Math.PI * 2 + .2; P[k] = [cx + Math.cos(a) * 186, cy + Math.sin(a) * 122]; });
      let e = '', n = '';
      Object.keys(P).forEach(k => by[k].ta.forEach(j => { if (P[j] && k < j) { const one = k === m.s || j === m.s; e += `<line x1="${P[k][0].toFixed(1)}" y1="${P[k][1].toFixed(1)}" x2="${P[j][0].toFixed(1)}" y2="${P[j][1].toFixed(1)}" class="${one ? 'g1' : 'g2'}"/>`; } }));
      Object.entries(P).forEach(([k, [x, y]]) => { const lv = k === m.s ? 0 : m.ta.includes(k) ? 1 : 2; n += `<g class="n${lv}" data-s="${k}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle r="${lv === 0 ? 5 : lv === 1 ? 3.4 : 2}"/><text y="${lv === 0 ? -11 : -8}" text-anchor="middle">${esc(by[k].n)}</text></g>`; });
      g.innerHTML = e + n;
    }
    g.addEventListener('click', e => { const t = e.target.closest('g[data-s]'); if (t) open(by[t.dataset.s]); });

    /* ---------- ouvrir une notice ---------- */
    function open(m, quiet, keepFocus) {
      if (!m) return; cur = m;
      cc.classList.remove('in'); void cc.offsetWidth; cc.innerHTML = notice(m); cc.classList.add('in'); cc.scrollTop = 0;
      viewer(m); graph(m);
      rs.querySelectorAll('li[data-s]').forEach(li => { const on = li.dataset.s === m.s; li.classList.toggle('on', on); if (on && !quiet) li.scrollIntoView({ block: 'nearest' }); });
      sel = Math.max(0, hits.indexOf(m));
      if (!quiet) history.replaceState(null, '', '#mot-' + m.s);
      if (!keepFocus && document.activeElement === inp) inp.blur();
    }
    window.addEventListener('hashchange', () => { const k = location.hash.replace('#mot-', ''); if (by[k] && by[k] !== cur) open(by[k], 1); });
    run();
    const h0 = location.hash.replace('#mot-', ''), d = new Date(), ill = mots.filter(m => m.im);
    open(by[h0] || by[new URLSearchParams(location.search).get('jour')] || ill[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % ill.length], 1);
    window.SL_OPEN = k => open(by[k]); window.SL_Q = q => { inp.value = q; inp.dispatchEvent(new Event('input')); };
    H.classList.add('en-ok');
  });
})();
